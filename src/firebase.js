import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAQa_fDX1fwnkpYZ5xFPH9fKkvoM1UsB_k",
  authDomain: "apk-website-5e72c.firebaseapp.com",
  projectId: "apk-website-5e72c",
  storageBucket: "apk-website-5e72c.firebasestorage.app",
  messagingSenderId: "510797964353",
  appId: "1:510797964353:web:74db83ca561c74670a52c0",
  measurementId: "G-DQER89D5HW"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
