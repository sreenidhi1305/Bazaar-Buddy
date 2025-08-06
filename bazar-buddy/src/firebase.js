// REPLACE WITH YOUR FIREBASE CONFIG
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDfDKiI0iN3lLTYtgVY0HC6J8S8pa5HA_4",
  authDomain: "bazarbuddy-35aab.firebaseapp.com",
  projectId: "bazarbuddy-35aab",
  storageBucket: "bazarbuddy-35aab.firebasestorage.app",
  messagingSenderId: "481146742856",
  appId: "1:481146742856:web:172da4586baaa32678107d",
  measurementId: "G-Y27SMP822D"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); // ✅ You were missing this