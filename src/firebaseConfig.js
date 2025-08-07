// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDFn4xv4zTZldjR4GVWSwBgRWpugK0SumA",
  authDomain: "tomato-fe881.firebaseapp.com",
  projectId: "tomato-fe881",
  storageBucket: "tomato-fe881.firebasestorage.app",
  messagingSenderId: "585812282144",
  appId: "1:585812282144:web:2452e7e700214f5afc6545",
  measurementId: "G-V3JZDSDBQK",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firestore
const db = getFirestore(app);

// Optional: Analytics (only works in browser, not SSR)
const analytics = getAnalytics(app);

// ✅ Export db
export { db };

export const auth = getAuth(app);
