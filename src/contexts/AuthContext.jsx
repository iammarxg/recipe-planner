import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../firebase';
import { useLanguage } from './LanguageContext';
import { saveProfile, getProfile } from '../api/firestore';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';

const AuthContext = createContext();

// Custom hook so any component can read the logged-in user
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null); // { nationality, favoriteCuisine }
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    // Firebase calls this every time the user logs in or out
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setProfile(currentUser ? await getProfile(currentUser.uid) : null);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Creates the account, then saves the extra sign-up answers (nationality, favorite cuisine)
  const signup = async (email, password, newProfile) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    setProfile(newProfile);
    await saveProfile(result.user.uid, newProfile);
    return result;
  };

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    return signOut(auth);
  };

  const value = { user, profile, signup, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {loading ? <p className="center">{t('loading')}</p> : children}
    </AuthContext.Provider>
  );
}
