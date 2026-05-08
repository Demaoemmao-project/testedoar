import { app } from "./firebase-config.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const auth = getAuth(app);

// trocar telas
window.showLogin = () => {
  document.getElementById("login-box").style.display = "block";
  document.getElementById("register-box").style.display = "none";
};

window.showRegister = () => {
  document.getElementById("login-box").style.display = "none";
  document.getElementById("register-box").style.display = "block";
};

// login
window.doLogin = async () => {
  const email = document.getElementById("login-email").value;
  const pass = document.getElementById("login-pass").value;

  try {
    await signInWithEmailAndPassword(auth, email, pass);
    location.href = "home.html";
  } catch (e) {
    alert(e.message);
  }
};

// cadastro
window.doRegister = async () => {
  const email = document.getElementById("reg-email").value;
  const pass = document.getElementById("reg-pass").value;

  try {
    await createUserWithEmailAndPassword(auth, email, pass);
    alert("Conta criada");
  } catch (e) {
    alert(e.message);
  }
};

// logout
window.doLogout = async () => {
  await signOut(auth);
  location.href = "index.html";
};