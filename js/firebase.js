import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_API_KEY",
  projectId: "YOUR_API_KEY",
  storageBucket: "YOUR_API_KEY",
  messagingSenderId: "YOUR_API_KEY",
  appId: "YOUR_API_KEY"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

console.log("Firebase initialized for Super Mall");
