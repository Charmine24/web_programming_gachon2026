// app.js -> run: node app.js
const math = require('./math-good');
const greet = require('./greet-good');
const broken = require('./greet-broken');

console.log('math-good   ->', math, '| add(2, 3) =', math.add(2, 3));
console.log('greet-good  ->', typeof greet, '|', greet('Kim'));
console.log('greet-broken->', broken, '| typeof:', typeof broken);

try {
  broken('Kim');
} catch (err) {
  console.log('Calling it fails:', err.message);
}
