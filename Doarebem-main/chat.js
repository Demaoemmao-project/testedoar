import { app } from "./firebase-config.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = getFirestore(app);

window.send = async () => {
  const msg = document.getElementById("msg");

  if (!msg.value) return;

  await addDoc(collection(db, "chat"), {
    text: msg.value,
    created: Date.now()
  });

  msg.value = "";
};

const q = query(collection(db, "chat"), orderBy("created"));

onSnapshot(q, snap => {
  const box = document.getElementById("chat-box");
  box.innerHTML = "";

  snap.forEach(doc => {
    box.innerHTML += `<div>💬 ${doc.data().text}</div>`;
  });

  box.scrollTop = box.scrollHeight;
});