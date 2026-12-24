const form = document.getElementById("forgot-form");
const statusEl = document.getElementById("status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;

  try {
    const res = await fetch("/api/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    statusEl.textContent = data.message || data.error || "Demande envoyée.";
  } catch {
    statusEl.textContent = "Erreur réseau. Veuillez réessayer.";
  } finally {
    submitBtn.disabled = false;
  }
});
