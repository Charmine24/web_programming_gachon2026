// server-buggy.js -> run: node server-buggy.js, then open http://localhost:3000/nope
// The whole server crashes on the 404 route. Can you see why?
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' }); // BUG: runs for EVERY request
  if (req.url === '/') {
    res.end('Welcome');
  } else {
    res.writeHead(404);                                  // second call: throws!
    res.end('Not Found');
  }
});

server.listen(PORT, () => console.log(`Buggy server at http://localhost:${PORT} (try /nope)`));
