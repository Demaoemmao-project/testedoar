import { app } from "./firebase-config.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

window.saveProfile = async () => {
  const user = auth.currentUser;

  const name = document.getElementById("name").value;
  const file = document.getElementById("photo").files[0];

  let photoURL = "";

  if (file) {
    const storageRef = ref(storage, "users/" + user.uid);
    await uploadBytes(storageRef, file);
    photoURL = await getDownloadURL(storageRef);
  }

  await setDoc(doc(db, "users", user.uid), {
    name,
    photo: photoURL
  });

  alert("Perfil salvo!");
};