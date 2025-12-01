// password-generator.js
const generator = require("generate-password");

function createPassword(options = {}) {
  // options par défaut ; tu peux les surcharger
  const password = generator.generate({
    length: options.length ?? 12,
    numbers: options.numbers ?? true,
    uppercase: options.uppercase ?? true,
    lowercase: options.lowercase ?? true,
    symbols: options.symbols ?? true,
    strict: options.strict ?? true,
  });

  return password;
}

// Génération et affichage
const pw = createPassword();
console.log("Mot de passe généré :", pw);
