import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCaMzMMpzcTYI45vqE2e3ZXY6vs3ra-jhU",
  authDomain: "virtual-internship-v2-7531b.firebaseapp.com",
  projectId: "virtual-internship-v2-7531b",
  storageBucket: "virtual-internship-v2-7531b.firebasestorage.app",
  messagingSenderId: "720409701415",
  appId: "1:720409701415:web:b7043b4a41c56ff817f202",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
