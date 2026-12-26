window.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");
  const adminContent = document.getElementById("admin-content");
  const inviteForm = document.getElementById("invite-form");
  const inviteBtn = document.getElementById("invite-btn");
  const inviteStatus = document.getElementById("invite-status");
  const tableStatus = document.getElementById("table-status");
  const usersTbody = document.getElementById("users-tbody");

  if (!token) {
    window.location.replace("./login.html");
    return;
  }

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // 1. Vérification de l'accès administrateur
  try {
    const meRes = await fetch("/api/me", { headers: authHeaders });
    if (meRes.status === 401) {
      localStorage.removeItem("token");
      window.location.replace("./login.html");
      return;
    }
    const me = await meRes.json();
    if (!meRes.ok || me.role !== "admin") {
      window.location.replace("./index.html");
      return;
    }
    adminContent.style.display = "block";
  } catch {
    window.location.replace("./login.html");
    return;
  }

  // 2. Chargement et affichage du tableau des membres
  async function loadUsers() {
    try {
      const res = await fetch("/api/users/admin-list", {
        headers: authHeaders,
      });
      const users = await res.json();

      if (!res.ok) {
        tableStatus.textContent =
          users.error || "Impossible de charger les membres.";
        return;
      }

      tableStatus.textContent = `${users.length} membre(s) enregistré(s).`;
      usersTbody.innerHTML = "";

      users.forEach((user) => {
        const tr = document.createElement("tr");

        const tdUsername = document.createElement("td");
        tdUsername.textContent = user.username;

        const tdEmail = document.createElement("td");
        tdEmail.textContent = user.email;

        const tdRole = document.createElement("td");

        // Si c'est un administrateur, on affiche son rôle sans permettre la modification
        if (user.role === "admin") {
          tdRole.textContent = "admin";
        } else {
          const select = document.createElement("select");
          ["viewer", "editor"].forEach((roleOption) => {
            const option = document.createElement("option");
            option.value = roleOption;
            option.textContent = roleOption;
            if (user.role === roleOption) option.selected = true;
            select.appendChild(option);
          });

          select.addEventListener("change", async (event) => {
            const newRole = event.target.value;
            select.disabled = true;
            tableStatus.textContent = `Mise à jour du rôle de ${user.username}...`;

            try {
              const patchRes = await fetch(`/api/users/${user._id}/role`, {
                method: "PATCH",
                headers: authHeaders,
                body: JSON.stringify({ role: newRole }),
              });
              const patchData = await patchRes.json();

              if (!patchRes.ok) {
                tableStatus.textContent =
                  patchData.error || "Erreur lors de la mise à jour.";
                select.value = user.role; // Rétablit l'ancienne valeur
              } else {
                user.role = newRole;
                tableStatus.textContent = `Rôle de ${user.username} passé à "${newRole}".`;
              }
            } catch {
              tableStatus.textContent =
                "Erreur réseau lors de la modification.";
              select.value = user.role;
            } finally {
              select.disabled = false;
            }
          });

          tdRole.appendChild(select);
        }

        tr.append(tdUsername, tdEmail, tdRole);
        usersTbody.appendChild(tr);
      });
    } catch {
      tableStatus.textContent = "Erreur réseau lors du chargement des membres.";
    }
  }

  // 3. Envoi d'une invitation par e-mail
  inviteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const emailInput = document.getElementById("invite-email");
    const email = emailInput.value.trim();

    inviteBtn.disabled = true;
    inviteStatus.textContent = "Envoi de l'invitation en cours...";

    try {
      const res = await fetch("/api/invite", {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        inviteStatus.textContent =
          data.error || "Impossible d'envoyer l'invitation.";
      } else {
        inviteStatus.textContent =
          data.message || `Invitation envoyée à ${email}.`;
        emailInput.value = "";
      }
    } catch {
      inviteStatus.textContent = "Erreur réseau lors de l'envoi.";
    } finally {
      inviteBtn.disabled = false;
    }
  });

  await loadUsers();
});
