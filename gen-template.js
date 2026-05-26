const fs = require('fs');
const path = require('path');
const imgPath = path.join(__dirname, 'assets', 'eid-template.png');
const outPath = path.join(__dirname, 'card-template.js');
const b64 = fs.readFileSync(imgPath).toString('base64');
fs.writeFileSync(outPath, `window.CARD_TEMPLATE_DATA_URL="data:image/png;base64,${b64}";\n`);
