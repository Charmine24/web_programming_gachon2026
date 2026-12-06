// read.js -> run: node read.js
const fs = require('fs');
const { promises: fsp } = require('fs');
const path = require('path');

const file = path.join(__dirname, 'notes.txt');

// 1. Synchronous: blocks everything until the file is read (avoid in servers)
const data = fs.readFileSync(file, 'utf8');
console.log('[sync] read', data.length, 'characters');

// 2. Callback: Node keeps running, the callback fires later
fs.readFile(file, 'utf8', (err, text) => {
  if (err) return console.error(err);
  console.log('[callback] first line:', text.split('\n')[0]);
});

// 3. Promise-based (modern: use this)
async function read() {
  const text = await fsp.readFile(file, 'utf8');
  console.log('[promise] lines:', text.trim().split('\n').length);
}
read();

console.log('This line prints BEFORE the callback and promise results.');
