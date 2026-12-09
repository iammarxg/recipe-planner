import useMealViews from '../hooks/useMealViews';
import { useLanguage } from '../contexts/LanguageContext';

// Small "👁 12 views" label used on every dish card and in the meal planner
export default function ViewCount({ idMeal, className = 'views' }) {
  const views = useMealViews(idMeal);
  const { t } = useLanguage();

  let text;
  if (views === 0) text = t('views.zero');
  else if (views === 1) text = t('views.one');
  else text = t('views.many', { count: views });

  return <span className={className}>👁 {text}</span>;
}
