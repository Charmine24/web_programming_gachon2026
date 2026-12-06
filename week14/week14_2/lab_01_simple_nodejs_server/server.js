// server.js: Week 14 lab (Yang Kaijing Charmine, 202699477)
// Setup: npm install, copy .env.example to .env, then: npm start
require('dotenv').config({ quiet: true }); // 6. read PORT from .env (load it first)

const http = require('http');
const fsp = require('fs/promises');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Small helpers so every branch sets its status exactly once
function sendText(res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(text);
}
function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body, null, 2));
}

const server = http.createServer(async (req, res) => {
  // Ignore any ?query string when matching routes
  const { pathname } = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  console.log(new Date().toISOString(), req.method, req.url);

  try {
    if (req.method === 'GET' && pathname === '/') {
      sendText(res, 200, 'Welcome');
    } else if (req.method === 'GET' && pathname === '/time') {
      sendJson(res, 200, { time: new Date().toISOString() });
    } else if (req.method === 'GET' && pathname === '/data') {
      // Bonus: read a JSON file with fs and return it
      const data = JSON.parse(await fsp.readFile(DATA_FILE, 'utf8'));
      sendJson(res, 200, data);
    } else {
      sendText(res, 404, 'Not Found');
    }
  } catch (err) {
    // A failed read must not crash the whole server
    console.error('Error:', err.message);
    if (!res.headersSent) sendJson(res, 500, { error: 'Internal Server Error' });
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Try: /  /time  /data  /anything-else');
});
