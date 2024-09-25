import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Import Firestore
import { getStorage } from "firebase/storage"; // Import Storage if you use it
import { getAuth } from "firebase/auth"; 
const firebaseConfig = {
  apiKey: "AIzaSyC9aArcdhYZWR5hDZguGWS0qbRM_iYoETw",
  authDomain: "lebwebsite-dd1c2.firebaseapp.com",
  projectId: "lebwebsite-dd1c2",
  storageBucket: "lebwebsite-dd1c2.appspot.com",
  messagingSenderId: "1049158374167",
  appId: "1:1049158374167:web:b07c520ee838789ed61d52",
  measurementId: "G-FHDNGS458Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
// Initialize Firestore and Storage
const db = getFirestore(app);
const storage = getStorage(app); // Add this line if you are using storage

export { app, db, storage ,auth}; // Export db and storage
