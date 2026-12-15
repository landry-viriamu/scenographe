const eye = document.querySelector(".vis-on");
const eyeOff = document.querySelector(".vis-off");
const pwdField = document.querySelector("input[type=password]");
const form = document.querySelector("form");
const statusEl = document.getElementById("status");

//VAR AJOUTER
if (token === undefined) {
  redirect();
}

//AJOUTER

function redirect() {
  window.location.href = "index.html";
}

eye.addEventListener("click", () => {
  console.log("réac");
  eye.style.display = "none";
  eyeOff.style.display = "block";
  pwdField.type = "text";
});

eyeOff.addEventListener("click", () => {
  eyeOff.style.display = "none";
  eye.style.display = "block";
  pwdField.type = "password";
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = Object.fromEntries(new FormData(form));
  console.log(payload);

  const res = await fetch("http://localhost:3000/api/auth/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (res.status === 401 || res.status === 403) {
    localStorage.removeItem("token");
    window.location.href = "login.html";
    return;
  }

  const data = await res.json();
  statusEl.textContent = res.ok ? "Compte créé !" : data.message || "Erreur";
});
