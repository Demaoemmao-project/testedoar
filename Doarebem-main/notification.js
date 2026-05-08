import { app } from "./firebase-config.js";

import {
  getFirestore,
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = getFirestore(app);

onSnapshot(collection(db, "notifications"), snap => {
  snap.forEach(doc => {
    alert("🔔 " + doc.data().text);
  });
});