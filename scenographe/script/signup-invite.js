window.addEventListener("DOMContentLoaded", () => {
  const eyes = document.querySelectorAll(".vis-on");
  const eyesOff = document.querySelectorAll(".vis-off");
  const pwdFields = document.querySelectorAll("input[type=password]");
  const token = new URLSearchParams(window.location.search).get("token");
  const form = document.getElementById("signup-form");
  const statusEl = document.getElementById("status");
  const loginLinkEl = document.getElementById("login-link");

  for (const eye of eyes) {
    eye.addEventListener("click", () => {
      for (const eye of eyes) {
        eye.style.display = "none";
      }
      for (const eyeOff of eyesOff) {
        eyeOff.style.display = "block";
      }
      for (const pwdField of pwdFields) {
        pwdField.type = "text";
      }
    });
  }

  for (const eyeOff of eyesOff) {
    eyeOff.addEventListener("click", () => {
      for (const eyeOff of eyesOff) {
        eyeOff.style.display = "none";
      }
      for (const eye of eyes) {
        eye.style.display = "block";
      }
      for (const pwdField of pwdFields) {
        pwdField.type = "password";
      }
    });
  }

  for (const pwdField of pwdFields) {
    pwdField.addEventListener("input", () => {
      if (pwdField.hasAttribute("aria-invalid")) {
        for (const pwdField of pwdFields) {
          pwdField.removeAttribute("aria-invalid");
        }
      }
    });
  }

  // Vérifie dès l'ouverture que le jeton d'invitation est présent dans l'URL
  if (!token) {
    form.style.display = "none";
    statusEl.textContent = "Lien d'invitation invalide : jeton manquant.";
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
      statusEl.textContent = "Les deux mots de passe ne correspondent pas.";
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    statusEl.textContent = "Création du compte en cours...";

    try {
      const res = await fetch("/api/signup-invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        statusEl.textContent = data.error || "Lien invalide ou expiré.";
        submitBtn.disabled = false;
        return;
      }

      form.style.display = "none";
      statusEl.textContent = data.message || "Compte créé avec succès !";
      loginLinkEl.style.display = "block";
    } catch (error) {
      console.error("Erreur réseau :", error);
      statusEl.textContent = "Erreur réseau. Veuillez réessayer.";
      submitBtn.disabled = false;
    }
  });
});
