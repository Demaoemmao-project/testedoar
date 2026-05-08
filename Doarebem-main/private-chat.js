import { app } from "./firebase-config.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = getFirestore(app);
const auth = getAuth(app);

const params = new URLSearchParams(window.location.search);
const itemId = params.get("id");

window.send = async () => {
  const msg = document.getElementById("msg");

  await addDoc(collection(db, "messages"), {
    text: msg.value,
    itemId,
    user: auth.currentUser.uid,
    created: Date.now()
  });

  msg.value = "";
};

const q = query(collection(db, "messages"), where("itemId", "==", itemId));

onSnapshot(q, snap => {
  const box = document.getElementById("chat-box");
  box.innerHTML = "";

  snap.forEach(doc => {
    box.innerHTML += `<div>${doc.data().text}</div>`;
  });
});