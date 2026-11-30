import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from 'react';
import { t } from './i18n';
import { href, parseHash, useHash } from './router';
import { useStore } from './state/store';
import { Icon } from './ui/Icon';
import { SearchBox } from './ui/Search';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Settings } from './pages/Settings';
import { NotFound } from './pages/NotFound';

const DutyPage = lazy(() => import('./pages/DutyPage').then((m) => ({ default: m.DutyPage })));
const Review = lazy(() => import('./pages/Review').then((m) => ({ default: m.Review })));

class RouteErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page">
          <div className="notice notice-empty">
            <Icon name="info" size={22} />
            <div>
              <strong>{t('duty.loadErrorTitle')}</strong>
              <p>{t('duty.loadErrorBody')}</p>
              <button type="button" className="btn" onClick={() => window.location.reload()}>
                {t('duty.retry')}
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function useApplyPrefs() {
  const theme = useStore((s) => s.prefs.theme);
  const density = useStore((s) => s.prefs.density);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.density = density;
    const meta = document.querySelector('meta[name="theme-color"]');
    const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    meta?.setAttribute('content', dark ? '#0d111b' : '#f3f4f8');
  }, [theme, density]);
}

export function App() {
  const hash = useHash();
  const route = parseHash(hash);
  const [searchOpen, setSearchOpen] = useState(false);
  useApplyPrefs();

  // Scroll to top on page change (not on in-page encounter switches).
  const pageKey = route.name === 'duty' ? `duty:${route.id}:${route.difficulty ?? ''}` : route.name;
  const lastPage = useRef(pageKey);
  useEffect(() => {
    if (lastPage.current !== pageKey) {
      window.scrollTo(0, 0);
      lastPage.current = pageKey;
    }
  }, [pageKey]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        const homeSearch = document.querySelector<HTMLInputElement>('.hero .search input');
        if (homeSearch) homeSearch.focus();
        else setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  let page;
  switch (route.name) {
    case 'home':
      page = <Home />;
      break;
    case 'catalog':
      page = <Catalog params={route.params} />;
      break;
    case 'roulette':
      page = <Catalog roulette={route.id} params={new URLSearchParams(hash.split('?')[1] ?? '')} />;
      break;
    case 'duty':
      page = <DutyPage id={route.id} difficulty={route.difficulty} encounter={route.encounter} mechanic={route.mechanic} />;
      break;
    case 'settings':
      page = <Settings />;
      break;
    case 'review':
      page = <Review />;
      break;
    default:
      page = <NotFound />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        {t('app.skip')}
      </a>
      <header className="app-header">
        <a className="brand" href={href.home()} aria-label={t('nav.home')}>
          <Logo />
          <span className="brand-name">{t('app.name')}</span>
        </a>
        <nav className="header-nav">
          {route.name !== 'home' && (
            <button type="button" className="header-search" onClick={() => setSearchOpen(true)}>
              <Icon name="search" size={17} />
              <span className="header-search-text">{t('nav.search')}</span>
              <kbd>/</kbd>
            </button>
          )}
          <a className={`icon-btn${route.name === 'catalog' ? ' is-active' : ''}`} href={href.catalog()} aria-label={t('nav.catalog')} title={t('nav.catalog')}>
            <Icon name="grid" />
          </a>
          <a className={`icon-btn${route.name === 'settings' ? ' is-active' : ''}`} href={href.settings()} aria-label={t('nav.settings')} title={t('nav.settings')}>
            <Icon name="settings" />
          </a>
        </nav>
      </header>

      <main id="main" className="app-main">
        <RouteErrorBoundary key={pageKey}>
          <Suspense
            fallback={
              <div className="page">
                <p className="notice notice-empty" role="status">
                  {t('app.loading')}
                </p>
              </div>
            }
          >
            {page}
          </Suspense>
        </RouteErrorBoundary>
      </main>

      <footer className="app-footer">
        <p>{t('app.disclaimer')}</p>
      </footer>

      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label={t('nav.search')} onMouseDown={() => setSearchOpen(false)}>
          <div className="search-panel" onMouseDown={(e) => e.stopPropagation()}>
            <SearchBox autoFocus large onDone={() => setSearchOpen(false)} />
            <button type="button" className="icon-btn sm search-close" onClick={() => setSearchOpen(false)} aria-label={t('search.close')}>
              <Icon name="close" size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function Logo() {
  // Original mark: a stylised crystal over an arena ring.
  return (
    <svg className="logo" width="26" height="26" viewBox="0 0 32 32" aria-hidden>
      <circle cx="16" cy="18" r="11" className="logo-ring" />
      <path d="M16 3 L21 13 L16 25 L11 13 Z" className="logo-crystal" />
      <path d="M16 3 L16 25 M11 13 L21 13" className="logo-facet" />
    </svg>
  );
}
