// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAyLCa4pHvzgZzmSfbXkSRZWdTw0VmrmYw",
  authDomain: "online-news-portal-main.firebaseapp.com",
  projectId: "online-news-portal-main",
  storageBucket: "online-news-portal-main.firebasestorage.app",
  messagingSenderId: "291504189572",
  appId: "1:291504189572:web:d801ccc10aa1cf1a12d2d1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;