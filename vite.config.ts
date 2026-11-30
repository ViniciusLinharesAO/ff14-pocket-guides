/// <reference types="vitest/config" />
import { defineConfig, normalizePath, runnerImport, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const VIRTUAL_ID = 'virtual:guide-index';
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`;

/**
 * Extracts lightweight guide metadata at build/dev time from the guide modules
 * so the initial bundle includes catalog, roulette counts, and search metadata
 * without bundling full mechanic cards, sources, or diagrams.
 */
function guideIndexPlugin(): Plugin {
  let root = '.';
  let watchedFiles = new Set<string>();

  return {
    name: 'guide-index',
    configResolved(config) {
      root = normalizePath(config.root).replace(/\/$/, '');
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
      return undefined;
    },
    async load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return undefined;
      const entry = `${root}/src/content/guide-index-build.ts`;
      const { module, dependencies } = await runnerImport<{ guideIndex: unknown }>(entry, {
        configFile: false,
        plugins: [],
        logLevel: 'silent',
      });
      watchedFiles = new Set(dependencies.map((d) => normalizePath(d)));
      for (const dep of dependencies) {
        this.addWatchFile?.(dep);
      }
      return `export const guideIndex = ${JSON.stringify(module.guideIndex)};`;
    },
    handleHotUpdate({ file, server }) {
      const normalized = normalizePath(file);
      const isGuideDep =
        watchedFiles.has(normalized) ||
        normalized.startsWith(`${root}/src/content/guides/`) ||
        normalized === `${root}/src/content/guide-loaders.ts` ||
        normalized === `${root}/src/content/guide-index-build.ts`;
      if (!isGuideDep) return undefined;
      const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
      if (!mod) return undefined;
      server.moduleGraph.invalidateModule(mod);
      return [mod];
    },
  };
}

// Relative base keeps assets working under a GitHub Pages project subpath
// (https://<user>.github.io/ff14-pocket-guides/) and in local previews.
export default defineConfig({
  base: './',
  plugins: [guideIndexPlugin(), react()],
  test: {
    include: ['src/**/*.test.ts'],
  },
});
