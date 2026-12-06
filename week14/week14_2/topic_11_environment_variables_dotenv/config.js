// config.js -> setup: npm install && copy .env.example to .env, then: npm start
// Load .env at the VERY TOP, before any code reads process.env
require('dotenv').config({ quiet: true });

const port = process.env.PORT || 3000;
const db = process.env.DB_URL;
const secret = process.env.SECRET_KEY;

console.log('PORT:', port);
console.log('DB_URL:', db || '(not set: did you create .env?)');
// Never print a real secret: show only that it exists
console.log('SECRET_KEY:', secret ? `set (${secret.length} characters, hidden)` : '(not set)');
