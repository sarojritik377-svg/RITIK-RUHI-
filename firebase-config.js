// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBNAsqMmYQ6Im93-JtlbudfYlk0wbmLR58",
  authDomain: "ritik-ruhi-a5729.firebaseapp.com",
  databaseURL: "https://ritik-ruhi-a5729-default-rtdb.firebaseio.com",
  projectId: "ritik-ruhi-a5729",
  storageBucket: "ritik-ruhi-a5729.firebasestorage.app",
  messagingSenderId: "103753609975",
  appId: "1:103753609975:web:32dbc83540bfbd29b899f2",
  measurementId: "G-PJECCN8D31"

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };