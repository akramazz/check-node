// create-file.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "welcome.txt");
const content = "Hello Node";

fs.writeFile(filePath, content, "utf8", (err) => {
  if (err) {
    console.error("Erreur lors de la création du fichier :", err);
    process.exit(1);
  }
  console.log("Fichier 'welcome.txt' créé avec succès !");
});
