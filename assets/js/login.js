// Login handling for F1 Blog
function showError(msg) {
  const el = document.getElementById('error');
  if (!el) return;
  el.textContent = msg;
  el.style.color = 'salmon';
}

function clearError() {
  const el = document.getElementById('error');
  if (!el) return;
  el.textContent = '';
}

function login() {
  clearError();
  const user = (document.getElementById('user') || {}).value?.trim() || '';
  const pass = (document.getElementById('pass') || {}).value || '';

  if (!user || !pass) {
    showError('Por favor, introduce usuario y contraseña.');
    return;
  }

  // Credenciales hardcodeadas para la demo
  if (user === 'f1' && pass === '2026') {
    // Successful login -> go to traffic light sequence
    window.location.href = 'trafficlight.html';
  } else {
    showError('Usuario o contraseña incorrectos.');
  }
}

// Allow Enter key to submit
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const active = document.activeElement;
    if (active && (active.id === 'user' || active.id === 'pass')) {
      login();
    }
  }
});

// Clear error when typing
['user','pass'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', clearError);
});
function login() {
  const user = document.getElementById("user").value.trim();
  const pass = document.getElementById("pass").value.trim();
  const error = document.getElementById("error");

  if (user === "f1" && pass === "2026") {
    window.location.href = "trafficlight.html";
  } else {
    error.textContent = "Usuario o contraseña incorrectos";
  }
}

