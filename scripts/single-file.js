// Réunit la version web en un seul fichier HTML, facile à héberger n'importe où.
// Utilisation : npm run build:demo, puis publier demo/index.html
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const out = path.join(__dirname, '..', 'demo');
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const [tag, src] = html.match(/<script src="([^"]+)" defer><\/script>/);
const code = fs.readFileSync(path.join(dist, src), 'utf8').replace(/<\/script/g, '<\\/script');
const icon = fs.readFileSync(path.join(dist, 'favicon.ico')).toString('base64');

fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(
  path.join(out, 'index.html'),
  html
    .replace(tag, () => `<script>${code}</script>`)
    .replace('href="/favicon.ico"', `href="data:image/x-icon;base64,${icon}"`)
);
console.log('demo/index.html', Math.round(fs.statSync(path.join(out, 'index.html')).size / 1024), 'KB');
