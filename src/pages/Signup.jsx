import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import FormField from '../components/FormField';
import Message from '../components/Message';
import { useLanguage } from '../contexts/LanguageContext';
import { validateEmail, validatePassword, firebaseErrorMessage } from '../utils/validation';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { signup } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  function validate() {
    const newErrors = {};
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;
    if (confirm !== password) newErrors.confirm = 'errors.passwordsMatch';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await signup(email.trim(), password);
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
