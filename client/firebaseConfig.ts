// Import Firebase SDKs
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your Firebase web app config (from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyC8M1xI3FtiIc_U_uo5yURc8m0L1xS3k7E",
  authDomain: "budgetra-28b23.firebaseapp.com",
  projectId: "budgetra-28b23",
  storageBucket: "budgetra-28b23.firebasestorage.app",
  messagingSenderId: "654179995887",
  appId: "1:654179995887:web:6ff202ff4bec353c908b1a",
  measurementId: "G-JDD0YLSZPM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services for use throughout your app
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);