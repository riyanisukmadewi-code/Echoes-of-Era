import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCNsjXxEwK6nvcrSmUfnKGGWMc-I8PGj3w",
  authDomain: "echoes-of-era.firebaseapp.com",
  projectId: "echoes-of-era",
  storageBucket: "echoes-of-era.firebasestorage.app",
  messagingSenderId: "318009123006",
  appId: "1:318009123006:web:3b0731383b49b538f0beef"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);