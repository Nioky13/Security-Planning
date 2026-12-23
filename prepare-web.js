const fs = require('fs');
const path = require('path');

const vendorDir = path.join(__dirname, '..', 'www', 'vendor');
fs.mkdirSync(vendorDir, { recursive: true });

const pdfSrc = path.join(__dirname, '..', 'node_modules', 'pdfjs-dist', 'build', 'pdf.min.js');
const workerSrc = path.join(__dirname, '..', 'node_modules', 'pdfjs-dist', 'build', 'pdf.worker.min.js');

fs.copyFileSync(pdfSrc, path.join(vendorDir, 'pdf.min.js'));
fs.copyFileSync(workerSrc, path.join(vendorDir, 'pdf.worker.min.js'));
console.log('PDF.js copie dans www/vendor/ pour fonctionnement 100% hors-ligne.');
