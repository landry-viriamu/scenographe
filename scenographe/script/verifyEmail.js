const token = new URLSearchParams(window.location.search).get("token");
const statusEl = document.getElementById("status");
const btn = document.getElementById("confirm-btn");
const resendBtn = document.getElementById("resend-btn");
const resendEl = document.getElementById("resend");
const resendStatusEl = document.getElementById("resend-status");

// Adaptez ce préfixe à celui déclaré dans app.js (ex: "/api" ou "/api/auth")
const API_BASE = "/api";

let timerId = null;

if (!token) {
  statusEl.textContent = "Lien invalide : jeton manquant.";
  btn.disabled = true;
  resendEl.style.display = "block";
}

btn.addEventListener("click", async () => {
  btn.disabled = true;
  statusEl.textContent = "Validation en cours...";

  try {
    const res = await fetch(`${API_BASE}/verify-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });

    const data = await res.json();

    if (!res.ok) {
      statusEl.textContent = data.error || "Lien invalide ou expiré.";
      resendEl.style.display = "block";
      return;
    }

    statusEl.textContent = data.message || "Votre compte est confirmé.";
    btn.remove();
  } catch {
    statusEl.textContent = "Erreur réseau. Veuillez réessayer.";
    btn.disabled = false;
  }
});

resendBtn.addEventListener("click", async (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();

  if (!email) {
    resendStatusEl.textContent = "Veuillez saisir votre adresse e-mail.";
    return;
  }

  resendBtn.disabled = true;
  resendStatusEl.textContent = "Envoi en cours...";

  try {
    const res = await fetch(`${API_BASE}/resend-verification`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();

    if (!res.ok) {
      resendStatusEl.textContent =
        data.error || "Impossible d'envoyer le lien.";
      resendBtn.disabled = false;
      return;
    }

    resendStatusEl.textContent = data.message;
    startCooldown(60);
  } catch {
    resendStatusEl.textContent = "Erreur réseau. Veuillez réessayer.";
    resendBtn.disabled = false;
  }
});

function startCooldown(seconds = 60) {
  clearInterval(timerId);
  let remaining = seconds;
  resendBtn.disabled = true;
  resendBtn.textContent = `Renvoyer un lien (${remaining}s)`;

  timerId = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(timerId);
      resendBtn.disabled = false;
      resendBtn.textContent = "Renvoyer un lien";
    } else {
      resendBtn.textContent = `Renvoyer un lien (${remaining}s)`;
    }
  }, 1000);
}
