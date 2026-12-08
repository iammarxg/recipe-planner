// Form validation helpers. Each one returns a translation key for the error
// message (see src/i18n/translations.js), or '' if the value is valid.

export function validateEmail(email) {
  if (email.trim() === '') return 'errors.emailRequired';
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email.trim())) return 'errors.emailInvalid';
  return '';
}

export function validatePassword(password) {
  if (password === '') return 'errors.passwordRequired';
  if (password.length < 6) return 'errors.passwordShort';
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    return 'errors.passwordLetterNumber';
  }
  return '';
}

// Turns Firebase error codes into translation keys for friendly messages
export function firebaseErrorMessage(code) {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'errors.emailInUse';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'errors.wrongLogin';
    case 'auth/too-many-requests':
      return 'errors.tooManyRequests';
    case 'auth/network-request-failed':
      return 'errors.network';
    default:
      return 'errors.unknown';
  }
}
