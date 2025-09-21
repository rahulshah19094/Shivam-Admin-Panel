// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0dQ-XgYEWWATSO--7XUUkYribyOI7vjg",
  authDomain: "sm-cheats-admin-server.firebaseapp.com",
  databaseURL: "https://sm-cheats-admin-server-default-rtdb.firebaseio.com",
  projectId: "sm-cheats-admin-server",
  storageBucket: "sm-cheats-admin-server.firebasestorage.app",
  messagingSenderId: "1016911008228",
  appId: "1:1016911008228:web:98b3a21d557bb9b9f877f1",
  measurementId: "G-0YT6NHTP81"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };