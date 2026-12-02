// Genereaza libs/attachments.js din imaginile din folderul assets/.
// Aceste imagini se adauga automat langa "Panoramica implant".
// Daca inlocuiesti o imagine din assets/, ruleaza: npm run attachments
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const files = {
  nota: 'NOTA.png',
  tabelDensitate: 'TABEL DENSITATE OSOASA.png'
};

const out = {};
for (const [key, name] of Object.entries(files)) {
  const data = fs.readFileSync(path.join(root, 'assets', name)).toString('base64');
  out[key] = { name, type: 'image/png', base64: data };
}

fs.writeFileSync(
  path.join(root, 'libs', 'attachments.js'),
  '// Generat automat de scripts/build-attachments.js - nu edita manual.\n' +
  'window.PDF_MAKER_ATTACHMENTS = ' + JSON.stringify(out) + ';\n'
);
console.log('libs/attachments.js generat');
