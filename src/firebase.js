import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase config from: Firebase console > Project settings > Your apps > Web app
// (This config is public and safe to keep in the code.)
const firebaseConfig = {
  apiKey: 'AIzaSyBFl-FpEyJtjhC5k1hBbPYHF2kWGo_Ywr4',
  authDomain: 'recipe-planner-59130.firebaseapp.com',
  projectId: 'recipe-planner-59130',
  storageBucket: 'recipe-planner-59130.firebasestorage.app',
  messagingSenderId: '461480053142',
  appId: '1:461480053142:web:3ab8cecc636af2419f75b7',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// Firestore database: user profiles and view counts
export const db = getFirestore(app);
