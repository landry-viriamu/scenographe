const eye = document.querySelector(".vis-on");
const eyeOff = document.querySelector(".vis-off");
const pwdField = document.querySelector("input[type=password]");
const userToken = localStorage.getItem("token");

if (userToken) {
  window.location.replace("./index.html");
}

eye.addEventListener("click", () => {
  eye.style.display = "none";
  eyeOff.style.display = "block";
  pwdField.type = "text";
});

eyeOff.addEventListener("click", () => {
  eyeOff.style.display = "none";
  eye.style.display = "block";
  pwdField.type = "password";
});

const form = document.querySelector("form");
const statusEl = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = Object.fromEntries(new FormData(form));

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    statusEl.textContent = res.ok
      ? "Connexion réussie !"
      : data.message || "Échec connexion, veuillez vérifier vos identifiants";

    if (res.ok) {
      window.location.href = "/scenographe/editor-select.html";
    }

    if (data.token) {
      localStorage.setItem("token", data.token);
    }
  } catch (err) {
    statusEl.textContent = "Erreur de connexion au serveur.";
    console.error(err);
  }
});
