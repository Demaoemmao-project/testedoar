let users = JSON.parse(localStorage.getItem('users') || '[]');
let donations = JSON.parse(localStorage.getItem('donations') || '[]');

function doRegister() {
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const pass = document.getElementById('reg-pass').value;

  users.push({ name, email, pass });
  localStorage.setItem('users', JSON.stringify(users));

  alert("Conta criada!");
}

function doLogin() {
  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-pass').value;

  const user = users.find(u => u.email === email && u.pass === pass);

  if (!user) return alert("Erro");

  localStorage.setItem('currentUser', JSON.stringify(user));
  window.location.href = "home.html";
}

function doLogout() {
  localStorage.removeItem('currentUser');
  window.location.href = "index.html";
}

function submitDonation() {
  const title = document.getElementById('don-title').value;
  const desc = document.getElementById('don-desc').value;

  donations.push({ title, desc });
  localStorage.setItem('donations', JSON.stringify(donations));

  render();
}

function render() {
  const list = document.getElementById('donations-list');
  if (!list) return;

  list.innerHTML = donations.map(d => `
    <div class="card">
      <h4>${d.title}</h4>
      <p>${d.desc}</p>
    </div>
  `).join('');
}

render();