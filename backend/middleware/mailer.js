const nodemailer = require("nodemailer");

const port = Number(process.env.SMTP_PORT) || 465;

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendPasswordResetEmail(to, rawToken) {
  const frontendUrl = process.env.FRONTEND_URL;
  if (!frontendUrl) {
    throw new Error(
      "La variable FRONTEND_URL est manquante dans le fichier .env",
    );
  }

  const resetLink = `${frontendUrl}/reset-password?token=${encodeURIComponent(rawToken)}`;

  await transporter.sendMail({
    from: `"Scénographe" <${process.env.SMTP_USER}>`,
    to,
    subject: "Réinitialisation de votre mot de passe",
    text: `Pour réinitialiser votre mot de passe, ouvrez ce lien (valable 30 minutes) : ${resetLink}`,
    html: `
      <p>Vous avez demandé la réinitialisation de votre mot de passe.</p>
      <p><a href="${resetLink}">Choisir un nouveau mot de passe</a></p>
      <p>Ce lien expire dans 30 minutes. Si vous n'êtes pas à l'origine de cette demande, ignorez ce message.</p>
    `,
  });
}

async function sendVerificationEmail(to, rawToken) {
  const frontendUrl = process.env.FRONTEND_URL;
  if (!frontendUrl) {
    throw new Error(
      "La variable FRONTEND_URL est manquante dans le fichier .env",
    );
  }

  const verifyLink = `${frontendUrl}/verify-email?token=${encodeURIComponent(rawToken)}`;

  await transporter.sendMail({
    from: `"Scénographe" <${process.env.SMTP_USER}>`,
    to,
    subject: "Confirmez votre adresse e-mail",
    text: `Bienvenue ! Confirmez votre inscription en ouvrant ce lien (valable 24 heures) : ${verifyLink}`,
    html: `
      <p>Bienvenue chez Scénographe ! Merci de confirmer votre adresse e-mail pour activer votre compte.</p>
      <p><a href="${verifyLink}">Confirmer mon adresse e-mail</a></p>
      <p>Ce lien expire dans 24 heures. S'il est expiré au moment de la lecture de ce message, vous pouvez l’ouvrir pour renvoyer une nouvelle confirmation.</p>
      <p>Si vous avez créé ce compte il y a plus de 3 jours, veuillez vous <a href="https://j-silvest.fr/scenographe/inscription.html">inscrire à nouveau</a>.</p>
      <p>Si vous n'avez pas créé de compte, vous pouvez ignorer ce message.</p>
    `,
  });
}

async function sendInviteEmail(to, rawToken) {
  const inviteLink = `${process.env.FRONTEND_URL}/signup.html?token=${encodeURIComponent(rawToken)}`;

  return transporter.sendMail({
    from: `"Mon Application" <${process.env.SMTP_USER}>`,
    to,
    subject: "Invitation à créer votre compte",
    text: `Vous avez été invité à rejoindre l'application Scénographe. Créez votre compte via ce lien (valable 48h) : ${inviteLink}`,
    html: `
      <p>Vous avez été invité à rejoindre l'application.</p>
      <p><a href="${inviteLink}">Créer mon compte</a></p>
      <p>Ce lien est personnel et expire dans 48 heures.</p>
    `,
  });
}

module.exports = {
  transporter,
  sendPasswordResetEmail,
  sendVerificationEmail,
  sendInviteEmail,
};
