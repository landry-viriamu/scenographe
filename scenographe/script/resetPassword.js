const token = new URLSearchParams(window.location.search).get("token");
const form = document.getElementById("reset-form");
const statusEl = document.getElementById("status");

if (!token) {
  form.hidden = true;
  statusEl.textContent = "Lien invalide : jeton manquant.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const newPassword = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  if (newPassword !== confirm) {
    statusEl.textContent = "Les deux mots de passe ne correspondent pas.";
    return;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  statusEl.textContent = "Mise à jour en cours...";

  try {
    const res = await fetch("/api/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, newPassword }),
    });
    const data = await res.json();

    if (!res.ok) {
      statusEl.textContent = data.error || "Lien invalide ou expiré.";
      submitBtn.disabled = false;
      return;
    }

    form.hidden = true;
    statusEl.textContent = data.message || "Mot de passe mis à jour.";
  } catch {
    statusEl.textContent = "Erreur réseau. Veuillez réessayer.";
    submitBtn.disabled = false;
  }
});
