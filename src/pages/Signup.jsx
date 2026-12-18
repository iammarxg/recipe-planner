import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import FormField from '../components/FormField';
import Message from '../components/Message';
import { useLanguage } from '../contexts/LanguageContext';
import NATIONALITIES from '../data/countries';
import { getAllMeals, HALAL_CUISINES } from '../api/mealdb';
import { validateEmail, validatePassword, firebaseErrorMessage } from '../utils/validation';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [nationality, setNationality] = useState('');
  const [favoriteCuisine, setFavoriteCuisine] = useState('');
  const [cuisines, setCuisines] = useState([]);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { signup } = useAuth();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  // Favorite cuisine choices = the cuisines users can browse on the site (the cuisine buttons),
  // keeping only the ones that really have recipes
  useEffect(() => {
    getAllMeals()
      .then((meals) => {
        const withRecipes = new Set(meals.map((m) => m.strArea));
        setCuisines(HALAL_CUISINES.filter((c) => withRecipes.has(c)));
      })
      .catch(() => setCuisines(HALAL_CUISINES));
  }, []);

  function validate() {
    const newErrors = {};
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;
    if (confirm !== password) newErrors.confirm = 'errors.passwordsMatch';
    if (!nationality) newErrors.nationality = 'errors.nationalityRequired';
    if (!favoriteCuisine) newErrors.favoriteCuisine = 'errors.cuisineRequired';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await signup(email.trim(), password, { nationality, favoriteCuisine });
      navigate('/planner');
    } catch (error) {
      setFormError(t(firebaseErrorMessage(error.code)));
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-box">
      <h1>{t('signup.title')}</h1>
      {formError && <Message type="error">{formError}</Message>}

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="email"
          label={t('form.email')}
          type="email"
          value={email}
          onChange={setEmail}
          error={t(errors.email || '')}
          autoComplete="email"
        />
        <FormField
          id="password"
          label={t('form.password')}
          type="password"
          value={password}
          onChange={setPassword}
          error={t(errors.password || '')}
          hint={t('form.passwordHint')}
          autoComplete="new-password"
        />
        <FormField
          id="confirm"
          label={t('form.confirmPassword')}
          type="password"
          value={confirm}
          onChange={setConfirm}
          error={t(errors.confirm || '')}
          autoComplete="new-password"
        />
        <div className="form-field">
          <label htmlFor="nationality">{t('signup.nationality')}</label>
          <select
            id="nationality"
            value={nationality}
            onChange={(e) => setNationality(e.target.value)}
            className={errors.nationality ? 'input-error' : ''}
            aria-invalid={errors.nationality ? 'true' : 'false'}
            aria-describedby={errors.nationality ? 'nationality-error' : undefined}
          >
            <option value="">{t('signup.choose')}</option>
            {NATIONALITIES.map(([english, arabic]) => (
              <option key={english} value={english}>{language === 'ar' ? arabic : english}</option>
            ))}
          </select>
          {errors.nationality && <small id="nationality-error" className="field-error">{t(errors.nationality)}</small>}
        </div>

        <div className="form-field">
          <label htmlFor="favorite-cuisine">{t('signup.favoriteCuisine')}</label>
          <select
            id="favorite-cuisine"
            value={favoriteCuisine}
            onChange={(e) => setFavoriteCuisine(e.target.value)}
            className={errors.favoriteCuisine ? 'input-error' : ''}
            aria-invalid={errors.favoriteCuisine ? 'true' : 'false'}
            aria-describedby={errors.favoriteCuisine ? 'cuisine-error' : undefined}
          >
            <option value="">{t('signup.choose')}</option>
            {cuisines.map((c) => (
              <option key={c} value={c}>{t(c)}</option>
            ))}
          </select>
          {errors.favoriteCuisine && <small id="cuisine-error" className="field-error">{t(errors.favoriteCuisine)}</small>}
        </div>

        <button type="submit" className="btn btn-full" disabled={submitting}>
          {submitting ? t('signup.submitting') : t('signup.submit')}
        </button>
      </form>

      <p className="center">
        {t('signup.haveAccount')} <Link to="/login">{t('signup.loginLink')}</Link>
      </p>
    </section>
  );
}
