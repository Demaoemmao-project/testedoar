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


window.submitDonation = async () => {
    const title = document.getElementById("don-title").value;
    const desc = document.getElementById("don-desc").value;
    const bairro = document.getElementById("bairro").value;
    
    if (!title || !desc || bairro === "Selecione o Bairro") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    try {
        
        await addDoc(collection(db, "donations"), {
            title: title,
            desc: desc,
            bairro: bairro,
            createdAt: new Date() 
        });

        alert("Doação publicada com sucesso!");

        document.getElementById("don-title").value = "";
        document.getElementById("don-desc").value = "";
        
    } catch (error) {
        console.error("Erro ao salvar:", error);
        alert("Erro ao publicar doação.");
    }
};


const q = query(collection(db, "donations"), orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {
    const list = document.getElementById("donations-list");
    if (!list) return;

    list.innerHTML = "";

    snapshot.forEach((doc) => {
        const d = doc.data();

        list.innerHTML += `
          <div class="card">
            <img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400&h=300&fit=cover" alt="Doação">
            <div class="card-body">
              <h4>${d.title}</h4>
              <p><strong>📍 ${d.bairro}</strong></p>
              <p>${d.desc}</p>
              <div class="card-buttons">
                <button onclick="openChat('${doc.id}')">💬 Conversar</button>
                <button class="btn-secondary" onclick="rateUser('${doc.id}')">⭐ Avaliar</button>
              </div>
            </div>
          </div>
        `;
    });
});


window.openChat = (id) => {
    window.location.href = "chat.html?id=" + id;
};


window.rateUser = async (id) => {
    const stars = prompt("Nota de 1 a 5");
    if (!stars || stars < 1 || stars > 5) return;

    await addDoc(collection(db, "reviews"), {
        itemId: id,
        stars: Number(stars)
    });
    alert("Avaliado!");
};

const editBtn = document.getElementById('edit-profile-btn');
const saveBtn = document.getElementById('save-profile-btn');
const photoBtn = document.getElementById('change-photo-btn');

editBtn?.addEventListener('click', () => {
   
    document.getElementById('profile-name-display').style.display = 'none';
    document.getElementById('profile-email-display').style.display = 'none';
    editBtn.style.display = 'none';

    document.getElementById('profile-name-input').style.display = 'block';
    document.getElementById('profile-email-input').style.display = 'block';
    saveBtn.style.display = 'block';
    photoBtn.style.display = 'flex';

   
    document.getElementById('profile-name-input').value = document.getElementById('profile-name-display').innerText;
    document.getElementById('profile-email-input').value = document.getElementById('profile-email-display').innerText;
});

saveBtn?.addEventListener('click', () => {
    const newName = document.getElementById('profile-name-input').value;
    const newEmail = document.getElementById('profile-email-input').value;

    document.getElementById('profile-name-display').innerText = newName;
    document.getElementById('profile-email-display').innerText = newEmail;

    document.getElementById('profile-name-display').style.display = 'block';
    document.getElementById('profile-email-display').style.display = 'block';
    editBtn.style.display = 'block';

    document.getElementById('profile-name-input').style.display = 'none';
    document.getElementById('profile-email-input').style.display = 'none';
    saveBtn.style.display = 'none';
    photoBtn.style.display = 'none';

    alert("Perfil atualizado com sucesso!");
});