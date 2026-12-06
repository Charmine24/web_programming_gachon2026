// express-version.js -> setup: npm install, then run: node express-version.js (port 3002)
const express = require('express');
const app = express();

app.use(express.json());
app.get('/api/hello', (req, res) => res.json({ message: 'Hello' }));
app.post('/api/echo', (req, res) => res.json({ you_sent: req.body }));

app.listen(3002, () => console.log('Express version on http://localhost:3002'));
