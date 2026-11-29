import type { Expansion } from '../content/types';
import { t } from '../i18n';
import { isUnlocked, setUnlocked, toggleFavorite, update, useStore } from '../state/store';
import { Icon } from './Icon';

export function FavoriteButton({ dutyId, small }: { dutyId: string; small?: boolean }) {
  const fav = useStore((s) => s.favorites.includes(dutyId));
  return (
    <button
      type="button"
      className={`icon-btn${small ? ' sm' : ''} fav${fav ? ' is-on' : ''}`}
      aria-pressed={fav}
      aria-label={fav ? t('favorite.remove') : t('favorite.add')}
      title={fav ? t('favorite.remove') : t('favorite.add')}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        update((s) => toggleFavorite(s, dutyId));
      }}
    >
      <Icon name="star" size={small ? 16 : 18} />
    </button>
  );
}

export function UnlockButton({
  dutyKey,
  expansion,
  name,
  small,
}: {
  dutyKey: string;
  expansion: Expansion;
  name: string;
  small?: boolean;
}) {
  const unlocked = useStore((s) => isUnlocked(s, dutyKey, expansion));
  return (
    <button
      type="button"
      className={`unlock-btn${small ? ' sm' : ''}${unlocked ? ' is-on' : ''}`}
      aria-pressed={unlocked}
      aria-label={t('unlock.toggle', { name })}
      title={unlocked ? t('unlock.unlocked') : t('unlock.locked')}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        update((s) => setUnlocked(s, dutyKey, !unlocked));
      }}
    >
      <Icon name={unlocked ? 'check' : 'lock'} size={small ? 14 : 15} />
      {!small && <span>{unlocked ? t('unlock.unlocked') : t('unlock.locked')}</span>}
    </button>
  );
}
