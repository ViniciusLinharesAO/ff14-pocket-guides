import { t } from '../i18n';
import { href } from '../router';

export function NotFound({ title }: { title?: string }) {
  return (
    <div className="page narrow-page">
      <h1>{title ?? t('notFound.title')}</h1>
      <p>
        <a className="btn" href={href.home()}>
          {t('notFound.back')}
        </a>
      </p>
    </div>
  );
}
