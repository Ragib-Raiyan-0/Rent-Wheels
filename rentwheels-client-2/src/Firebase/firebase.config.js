import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDdZ7tJ3pdNvlgrc27THCC7tOCsHMwAX60",
  authDomain: "rentwheel-d6027.firebaseapp.com",
  projectId: "rentwheel-d6027",
  storageBucket: "rentwheel-d6027.appspot.com",
  messagingSenderId: "527367757958",
  appId: "1:527367757958:web:5e8b16684a4d4a3697f107"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };