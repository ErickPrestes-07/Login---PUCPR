import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvpgVcDkPArCDtrmAoetuLk2preZJ9ctM",
  authDomain: "login-puc-web.firebaseapp.com",
  projectId: "login-puc-web",
  storageBucket: "login-puc-web.firebasestorage.app",
  messagingSenderId: "162379432949",
  appId: "1:162379432949:web:ecd775c7a4fcb2479d16bc",
  measurementId: "G-95P4KV38V0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Inicializa os serviços
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
