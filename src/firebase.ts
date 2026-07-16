import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCY0fq_uP0USwjesQy0B4Bfpd0FE3SYpV0",
  authDomain: "rajiv-portfolio-13607.firebaseapp.com",
  projectId: "rajiv-portfolio-13607",
  storageBucket: "rajiv-portfolio-13607.firebasestorage.app",
  messagingSenderId: "24066946306",
  appId: "1:24066946306:web:8c1e9812c369c2c3bbfe1b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore Database
export const db = getFirestore(app);

// Firebase Authentication
export const auth = getAuth(app);