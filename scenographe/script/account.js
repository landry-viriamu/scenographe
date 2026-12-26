// const emailEl = document.getElementById("email");
// const emailEditBtn = document.getElementById("emailEditBtn");
// const usernameEl = document.getElementById("username");
// const userEditBtn = document.getElementById("userEditBtn");
// const emailStatus = document.getElementById("email-status");
// const usernameStatus = document.getElementById("username-status");
// const prevPass = document.getElementById("prevPass");
// const password = document.getElementById("password");
// const passwordConfirm = document.getElementById("passwordConfirm");
// const passBtn = document.getElementById("passBtn");

window.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");
  const contentEl = document.getElementById("account-content");

  if (!token) {
    window.location.replace("./login.html");
    return;
  }

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // 1. Chargement du profil et contrôle du rôle ("viewer" ou "editor")
  try {
    const res = await fetch("/api/me", { headers: authHeaders });
    if (res.status === 401) {
      localStorage.removeItem("token");
      window.location.replace("./login.html");
      return;
    }

    const user = await res.json();
    if (!res.ok || !["viewer", "editor"].includes(user.role)) {
      window.location.replace("./index.html");
      return;
    }

    document.getElementById("display-username").textContent = user.username;
    document.getElementById("display-role").textContent = user.role;
    document.getElementById("current-email").textContent = user.email || "";
    contentEl.style.display = "block";
  } catch {
    window.location.replace("./login.html");
    return;
  }

  // 2. Mise à jour de l'adresse e-mail
  const emailForm = document.getElementById("email-form");
  const emailStatus = document.getElementById("email-status");

  emailForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const newEmail = document.getElementById("new-email").value.trim();
    const currentPassword = document.getElementById(
      "email-current-password",
    ).value;
    const submitBtn = emailForm.querySelector('button[type="submit"]');

    submitBtn.disabled = true;
    emailStatus.textContent = "Mise à jour en cours...";

    try {
      const res = await fetch("/api/me/email", {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ newEmail, currentPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        emailStatus.textContent =
          data.error || "Erreur lors de la modification.";
      } else {
        emailStatus.textContent = data.message;
        document.getElementById("current-email").textContent = data.email;
        emailForm.reset();
      }
    } catch {
      emailStatus.textContent = "Erreur réseau. Veuillez réessayer.";
    } finally {
      submitBtn.disabled = false;
    }
  });

  // 3. Mise à jour du mot de passe
  const passwordForm = document.getElementById("password-form");
  const passwordStatus = document.getElementById("password-status");

  passwordForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const currentPassword = document.getElementById("old-password").value;
    const newPassword = document.getElementById("new-password").value;
    const confirmNewPassword = document.getElementById(
      "confirm-new-password",
    ).value;

    if (newPassword !== confirmNewPassword) {
      passwordStatus.textContent =
        "Les deux nouveaux mots de passe ne correspondent pas.";
      return;
    }

    const submitBtn = passwordForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    passwordStatus.textContent = "Enregistrement en cours...";

    try {
      const res = await fetch("/api/me/password", {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        passwordStatus.textContent = data.error || "Erreur lors du changement.";
      } else {
        passwordStatus.textContent = data.message;
        passwordForm.reset();
      }
    } catch {
      passwordStatus.textContent = "Erreur réseau. Veuillez réessayer.";
    } finally {
      submitBtn.disabled = false;
    }
  });

  // 4. Ouverture, fermeture et confirmation du <dialog> de suppression
  const deleteDialog = document.getElementById("delete-dialog");
  const openDeleteBtn = document.getElementById("open-delete-dialog-btn");
  const cancelDeleteBtn = document.getElementById("cancel-delete-btn");
  const deleteForm = document.getElementById("delete-form");
  const deleteStatus = document.getElementById("delete-status");
  const confirmDeleteBtn = document.getElementById("confirm-delete-btn");

  openDeleteBtn.addEventListener("click", () => {
    deleteForm.reset();
    deleteStatus.textContent = "";
    deleteDialog.showModal();
  });

  cancelDeleteBtn.addEventListener("click", () => {
    deleteDialog.close();
  });

  deleteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const currentPassword = document.getElementById("delete-password").value;

    confirmDeleteBtn.disabled = true;
    deleteStatus.textContent = "Suppression en cours...";

    try {
      const res = await fetch("/api/me", {
        method: "DELETE",
        headers: authHeaders,
        body: JSON.stringify({ currentPassword }),
      });
      const data = await res.json();

      if (!res.ok) {
        deleteStatus.textContent =
          data.error || "Impossible de supprimer le compte.";
        confirmDeleteBtn.disabled = false;
        return;
      }

      // Nettoyage de la session locale et redirection
      localStorage.removeItem("token");
      deleteDialog.close();
      window.location.replace("./login.html");
    } catch {
      deleteStatus.textContent = "Erreur réseau. Veuillez réessayer.";
      confirmDeleteBtn.disabled = false;
    }
  });
});
