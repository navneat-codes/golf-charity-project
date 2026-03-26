import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCBzphpLVVfPjgO5XGXqxdd3DA-mF6kzhc",
  authDomain: "golf-charity-project.firebaseapp.com",
  projectId: "golf-charity-project",
  storageBucket: "golf-charity-project.firebasestorage.app",
  messagingSenderId: "853379699487",
  appId: "1:853379699487:web:07accc1ecea8961422d62a",
  measurementId: "G-82P1FR96ZX",
};

const app = initializeApp(firebaseConfig);

isSupported()
  .then((supported) => {
    if (supported) getAnalytics(app);
  })
  .catch(() => {});

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
