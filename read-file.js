// read-file.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "welcome.txt");

fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error("Erreur lors de la lecture du fichier :", err);
    process.exit(1);
  }
  console.log("Contenu de welcome.txt :", data);
});
