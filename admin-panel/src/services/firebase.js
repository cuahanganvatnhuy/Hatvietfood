import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyB8HJ1QFB9ooGomOpPAnUneop5lq-rDA9I",
  authDomain: "hatvietfood-94fde.firebaseapp.com",
  databaseURL: "https://hatvietfood-94fde-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "hatvietfood-94fde",
  storageBucket: "hatvietfood-94fde.firebasestorage.app",
  messagingSenderId: "711674014647",
  appId: "1:711674014647:web:99dc84fb4caa56527ed632",
  measurementId: "G-XYSH8J1EKP"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

// Initialize Analytics (only in browser)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { auth, db, analytics, app };
