const toggle = document.getElementById("chat-toggle");
const bot = document.getElementById("chatbot");
const input = document.getElementById("chat-input");
const body = document.getElementById("chat-body");

// abrir/fechar
toggle.onclick = () => {
  bot.style.display = bot.style.display === "flex" ? "none" : "flex";
};

// enviar mensagem
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    const msg = input.value;

    let resposta = "Não entendi 😅";

    if (msg.toLowerCase().includes("doar")) {
      resposta = "Para doar, entre na sua conta e cadastre um item.";
    } else if (msg.toLowerCase().includes("conta")) {
      resposta = "Clique em 'Criar conta' no topo.";
    } else if (msg.toLowerCase().includes("funciona")) {
      resposta = "Você cria uma conta, cadastra um item e ajuda alguém.";
    }

    body.innerHTML += `<div><b>Você:</b> ${msg}</div>`;
    body.innerHTML += `<div><b>Bot:</b> ${resposta}</div>`;

    input.value = "";
    body.scrollTop = body.scrollHeight;
  }
});