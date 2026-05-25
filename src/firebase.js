import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCwMNXOl-HWxx7IWgLnBJ0BCnj7vS4FNqQ",
  authDomain: "farm-material-matching-app.firebaseapp.com",
  databaseURL: "https://farm-material-matching-app-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "farm-material-matching-app",
  storageBucket: "farm-material-matching-app.firebasestorage.app",
  messagingSenderId: "226016757178",
  appId: "1:226016757178:web:c1148d6cac922d0927363",
  measurementId: "G-R380MNQQC"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
export const storage = getStorage(app);