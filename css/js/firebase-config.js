// Import Firebase SDK modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCr1H0zFDnUCe2YWVpqtLA_GDJPSOSbWr0",
  authDomain: "cvbuilder-app-f38d2.firebaseapp.com",
  projectId: "cvbuilder-app-f38d2",
  storageBucket: "cvbuilder-app-f38d2.firebasestorage.app",
  messagingSenderId: "834199460601",
  appId: "1:834199460601:web:50daf3b7291b3c6e9b2028",
  measurementId: "G-S5XW6M1700"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
