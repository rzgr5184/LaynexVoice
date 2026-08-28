import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDwjWNkCR55FwdUpka8jGqNo3JHASwPdcs",
  authDomain: "laynexvoice.firebaseapp.com",
  projectId: "laynexvoice",
  storageBucket: "laynexvoice.firebasestorage.app",
  messagingSenderId: "499429811825",
  appId: "1:499429811825:web:4a617ef8d583da50691dd0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);