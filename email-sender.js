// email-sender.js
require("dotenv").config();
const nodemailer = require("nodemailer");

// Récupère les variables d'environnement
const {
  EMAIL_SERVICE,
  EMAIL_USER,
  EMAIL_PASS,
  EMAIL_TO
} = process.env;

if (!EMAIL_SERVICE || !EMAIL_USER || !EMAIL_PASS || !EMAIL_TO) {
  console.error("Variables d'environnement manquantes. Vérifie ton fichier .env");
  process.exit(1);
}

// Crée le transporteur
const transporter = nodemailer.createTransport({
  service: EMAIL_SERVICE,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

// Options du message
const mailOptions = {
  from: EMAIL_USER,
  to: EMAIL_TO,
  subject: "Test d'envoi depuis Node.js",
  text: "Bonjour ! Ceci est un test d'email envoyé depuis Node.js avec Nodemailer.",
  html: "<p>Bonjour ! Ceci est un <strong>test</strong> d'email envoyé depuis Node.js avec Nodemailer.</p>"
};

// Envoi
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error("Erreur lors de l'envoi de l'email :", err);
    return;
  }
  console.log("Email envoyé avec succès ! Réponse du serveur :", info.response);
});
