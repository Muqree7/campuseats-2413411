// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCPO9uKrZoe9i9S0KK-wEGryY5GI-Qtn-Y",
  authDomain: "campuseats-2413411.firebaseapp.com",
  projectId: "campuseats-2413411",
  storageBucket: "campuseats-2413411.firebasestorage.app",
  messagingSenderId: "702376165593",
  appId: "1:702376165593:web:78528e4c0c21c715bc3ec8"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);