// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBiM5hIZ_vKxY2hrOXHeLIgBUypKaPfTZ0",
  authDomain: "email-password-auth-24822.firebaseapp.com",
  projectId: "email-password-auth-24822",
  storageBucket: "email-password-auth-24822.firebasestorage.app",
  messagingSenderId: "665384334746",
  appId: "1:665384334746:web:57810576a4763dfe5d7623"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);


