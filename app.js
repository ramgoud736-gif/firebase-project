// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDHk9_-LEk7EGkG_2yMd3UIremcOazd74c",
  authDomain: "resumematch-ai-88670.firebaseapp.com",
  projectId: "resumematch-ai-88670",
  storageBucket: "resumematch-ai-88670.firebasestorage.app",
  messagingSenderId: "910135820778",
  appId: "1:910135820778:web:56396cb8df9206232eb293",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Function for button click
window.saveData = async function () {
  const name = document.getElementById("name").value;

  await addDoc(collection(db, "users"), {
    name: name
  });

  alert("Data saved successfully!");
};
// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDHk9_-LEk7EGkG_2yMd3UIremcOazd74c",
  authDomain: "resumematch-ai-88670.firebaseapp.com",
  projectId: "resumematch-ai-88670",
  storageBucket: "resumematch-ai-88670.firebasestorage.app",
  messagingSenderId: "910135820778",
  appId: "1:910135820778:web:56396cb8df9206232eb293"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Function for button click
window.saveData = async function () {
  const name = document.getElementById("name").value;

  await addDoc(collection(db, "users"), {
    name: name
  });

  alert("Data saved successfully!");
};

