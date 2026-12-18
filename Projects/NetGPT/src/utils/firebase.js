
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDJziJS4qVqHKUBBo7vY7mi4nQEYBTOXwo",
    authDomain: "netgpt-9e01b.firebaseapp.com",
    projectId: "netgpt-9e01b",
    storageBucket: "netgpt-9e01b.firebasestorage.app",
    messagingSenderId: "890858912035",
    appId: "1:890858912035:web:fd3826b5cf7ffb295f3496",
    measurementId: "G-MY3BMSHSW1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth()