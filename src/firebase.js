import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB7K6vs-Erml6r5F77O4b-SUPYugagJLYU",
  authDomain: "task8-62145.firebaseapp.com",
  projectId: "task8-62145",
  storageBucket: "task8-62145.appspot.com",
  messagingSenderId: "761113862099",
  appId: "1:761113862099:web:94cc8830ec35948fda9926",
  measurementId: "G-5QLC155Z06"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
