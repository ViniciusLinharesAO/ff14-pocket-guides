import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { hasGuide, search, type SearchHit } from '../content';
import { t } from '../i18n';
import { href, navigate } from '../router';
import { Icon } from './Icon';
import { DifficultyTag } from './bits';

function hitHref(h: SearchHit) {
  if (h.kind === 'duty') return href.duty(h.duty.id, h.variant.difficulty);
  return href.duty(h.duty.id, h.variant.difficulty, h.encounter.id) + (h.kind === 'mechanic' ? `?m=${h.mechanic.id}` : '');
}

/**
 * Search box with an inline result list. Arrow keys move, Enter opens.
 */
export function SearchBox({
  autoFocus,
  onDone,
  large,
}: {
  autoFocus?: boolean;
  onDone?: () => void;
  large?: boolean;
}) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const results = useMemo(() => search(q, 12), [q]);
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const open = (h: SearchHit) => {
    navigate(hitHref(h));
    setQ('');
    onDone?.();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      open(results[active]);
    } else if (e.key === 'Escape') {
      if (q) setQ('');
      else onDone?.();
    }
  };

  const showList = q.trim().length >= 2;

  return (
    <div className={`search${large ? ' is-large' : ''}`}>
      <label className="search-field">
        <Icon name="search" size={large ? 20 : 18} />
        <span className="sr-only">{t('search.label')}</span>
        <input
          ref={inputRef}
          type="search"
          value={q}
          placeholder={t('search.placeholder')}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKey}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={showList && results[active] ? `${listId}-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
        />
        {large && <kbd className="search-kbd">/</kbd>}
      </label>
      {showList && (
        <ul className="search-results" id={listId} role="listbox">
          {results.length === 0 && (
            <li className="search-empty">
              <strong>{t('search.empty', { q })}</strong>
              <span>{t('search.hint')}</span>
            </li>
          )}
          {results.map((h, i) => {
            const hasGuideFlag = hasGuide(h.duty.id, h.variant.difficulty);
            return (
              <li
                key={i}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className={i === active ? 'is-active' : undefined}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  open(h);
                }}
              >
                <span className={`hit-kind kind-${h.kind}`}>{t(`search.kind.${h.kind}`)}</span>
                <span className="hit-main">
                  <span className="hit-title">
                    {h.kind === 'duty' ? h.variant.name : h.kind === 'boss' ? h.encounter.name : h.mechanic.name}
                  </span>
                  <span className="hit-sub">
                    {h.kind === 'duty' ? (
                      <>
                        <DifficultyTag difficulty={h.variant.difficulty} />
                        {t(`type.${h.duty.type}`)} · {t('duty.level', { n: h.variant.level })}
                        {!hasGuideFlag && <em className="hit-noguide"> · {t('search.noGuide')}</em>}
                      </>
                    ) : (
                      <>
                        <DifficultyTag difficulty={h.variant.difficulty} />
                        {h.kind === 'boss' ? h.variant.name : `${h.encounter.name} · ${h.variant.name}`}
                      </>
                    )}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
