const eyes = document.querySelectorAll(".vis-on");
const eyesOff = document.querySelectorAll(".vis-off");
const pwdFields = document.querySelectorAll("input[type=password]");
const form = document.querySelector("form");
const statusEl = document.getElementById("status");
const emailEl = document.getElementById("email");
const successEl = document.getElementById("success");
const userToken = localStorage.getItem("token");

if (userToken) {
  window.location.replace("./index.html");
}

//AJOUTER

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

emailEl.addEventListener("input", () => {
  if (emailEl.hasAttribute("aria-invalid")) {
    emailEl.removeAttribute("aria-invalid");
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = Object.fromEntries(new FormData(form));
  if (typeof payload.email === "string" && payload.email.includes("@")) {
    if (payload.password === payload.confirmPassword) {
      delete payload.confirmPassword;
      if (payload.password.length > 7) {
        //Envoi des données
        const res = await fetch(`/api/auth/signup`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        statusEl.textContent = res.ok
          ? "Compte créé !"
          : data.message || "Erreur serveur";
        statusEl.style.display = "none";
        form.style.display = "none";
        statusEl.style.display = "block";
        return;
      } else {
        for (const pwdField of pwdFields) {
          pwdField.setAttribute("aria-invalid", "true");
        }
        statusEl.textContent = "Le mot de passe choisi est trop court.";
        return;
      }
    } else {
      for (const pwdField of pwdFields) {
        pwdField.setAttribute("aria-invalid", "true");
      }
      statusEl.textContent = "Les mots de passe ne correspondent pas.";
      return;
    }
  } else {
    statusEl.textContent = "L’adresse e-mail indiquée n’est pas valide.";
    emailEl.setAttribute("aria-invalid", "true");
    return;
  }
});
