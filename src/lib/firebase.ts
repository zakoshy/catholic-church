
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "fatima-connect-jaqze",
  appId: "1:1058588993163:web:0322ba5909d01df766168e",
  storageBucket: "fatima-connect-jaqze.firebasestorage.app",
  apiKey: "AIzaSyA4OMC4nd8V-Kl4ADMEhWgKYJm1gTeed4g",
  authDomain: "fatima-connect-jaqze.firebaseapp.com",
  messagingSenderId: "1058588993163"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
