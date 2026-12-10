
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBXTP_fOdrQn88o2M04cy2Y1aOYitqrlXQ",
  authDomain: "skillswap-98f00.firebaseapp.com",
  projectId: "skillswap-98f00",
  storageBucket: "skillswap-98f00.firebasestorage.app",
  messagingSenderId: "624494577877",
  appId: "1:624494577877:web:07dfc59e23fac6e5703a5c",
  measurementId: "G-JX6YXJXTFZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
