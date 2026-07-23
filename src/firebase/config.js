import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey:  "AIzaSyAxkyYciL7EyL9Ynv6DD7tQQF5nUJubF7M",
  authDomain: "wallet-crypto-isaac.firebaseapp.com",
  projectId: "wallet-crypto-isaac",
  storageBucket: "wallet-crypto-isaac.firebasestorage.app",
  messagingSenderId: "1022318335445",
  appId: "1:1022318335445:web:d8da031add17b8730cd95c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;