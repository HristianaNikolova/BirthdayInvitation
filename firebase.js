
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDq1sEmyA61ePcLA3VmyKFJNyDOc0LgScw",
    authDomain: "birthdayinvitation-42d45.firebaseapp.com",
    projectId: "birthdayinvitation-42d45",
    storageBucket: "birthdayinvitation-42d45.firebasestorage.app",
    messagingSenderId: "1089555307461",
    appId: "1:1089555307461:web:be1a40071d07a6759749ac",
    measurementId: "G-0HC25590L1"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
