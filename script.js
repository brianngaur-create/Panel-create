const form = document.getElementById('panelForm');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalMsg = document.getElementById('modalMsg');
const resultBox = document.getElementById('resultBox');

// Generate Random String
function randomStr(len) {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let res = '';
  for (let i = 0; i < len; i++) res += chars.charAt(Math.floor(Math.random() * chars.length));
  return res;
}

document.getElementById('btnRandom').onclick = () => {
  document.getElementById('username').value = 'yann_' + randomStr(5);
};

function copy(id) {
  const txt = document.getElementById(id).innerText;
  navigator.clipboard.writeText(txt);
  alert('Tersalin!');
}

document.getElementById('btnClose').onclick = () => modal.classList.add('hidden');

form.onsubmit = async (e) => {
  e.preventDefault();
  const btnSubmit = document.getElementById('btnSubmit');
  btnSubmit.disabled = true;
  btnSubmit.innerText = "Processing...";
  
  const data = {
    username: document.getElementById('username').value,
    ram: document.getElementById('ram').value,
    jenisPanel: document.getElementById('jenisPanel').value,
    password: randomStr(10)
  };
  
  try {
    const res = await fetch('/api/create_panel', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    const result = await res.json();
    
    modal.classList.remove('hidden');
    if (result.status === 'success') {
      modalTitle.innerText = "✅ BERHASIL";
      modalTitle.style.color = "#4ade80";
      modalMsg.innerText = "Akun berhasil dibuat!";
      resultBox.classList.remove('hidden');
      document.getElementById('resUser').innerText = data.username;
      document.getElementById('resPass').innerText = data.password;
    } else {
      modalTitle.innerText = "❌ GAGAL";
      modalTitle.style.color = "#ef4444";
      modalMsg.innerText = result.message;
      resultBox.classList.add('hidden');
    }
  } catch (err) {
    alert("Terjadi kesalahan sistem.");
  } finally {
    btnSubmit.disabled = false;
    btnSubmit.innerText = "Submit";
  }
};