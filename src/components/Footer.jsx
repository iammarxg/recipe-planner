import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <p>
          {t('footer.text')}{' '}
          <a href="https://www.themealdb.com" target="_blank" rel="noreferrer">
            TheMealDB
          </a>
          {' · '}
          <a href="https://commons.wikimedia.org" target="_blank" rel="noreferrer">
            {t('footer.photos')}
          </a>
        </p>
      </div>
    </footer>
  );
}
