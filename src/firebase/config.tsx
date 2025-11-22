// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCnuSp6K8bJZsWnT13OPMlZmQaKK8NV-uk",
  authDomain: "resume-builder-be79a.firebaseapp.com",
  projectId: "resume-builder-be79a",
  storageBucket: "resume-builder-be79a.firebasestorage.app",
  messagingSenderId: "929061180954",
  appId: "1:929061180954:web:db3ce357514a7b4eaa23a3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
