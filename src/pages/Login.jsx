import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import FormField from '../components/FormField';
import Message from '../components/Message';
import { useLanguage } from '../contexts/LanguageContext';
import { validateEmail, firebaseErrorMessage } from '../utils/validation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  // If ProtectedRoute sent the user here, go back to that page after login
  const from = location.state?.from || '/planner';

  function validate() {
    const newErrors = {};
    const emailError = validateEmail(email);
    if (emailError) newErrors.email = emailError;
    if (password === '') newErrors.password = 'errors.passwordRequired';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (error) {
      setFormError(t(firebaseErrorMessage(error.code)));
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-box">
      <h1>{t('login.title')}</h1>
      {location.state?.from && <Message>{t('login.pleaseLogin')}</Message>}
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
          autoComplete="current-password"
        />
        <button type="submit" className="btn btn-full" disabled={submitting}>
          {submitting ? t('login.submitting') : t('login.submit')}
        </button>
      </form>

      <p className="center">
        {t('login.noAccount')} <Link to="/signup">{t('login.signupLink')}</Link>
      </p>
    </section>
  );
}
