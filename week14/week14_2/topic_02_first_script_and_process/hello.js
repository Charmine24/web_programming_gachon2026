// hello.js -> run it: node hello.js foo bar
console.log('Hello from Node.js!');

// Command-line arguments (the first two are node itself and this file)
const args = process.argv.slice(2);
console.log('Args:', args);

// Environment variables, with a default
const PORT = process.env.PORT || 3000;
console.log('Port:', PORT);

// A few more things Node gives you (no window, no document)
console.log('Node version:', process.version);
console.log('Platform:', process.platform);
console.log('Current folder:', process.cwd());
console.log('This file:', __filename);
console.log('typeof window:', typeof window, '| typeof document:', typeof document);
