// app.js: importing with CommonJS -> run: node app.js
const { add, multiply } = require('./math'); // ./ = your own file
const path = require('path');                 // no prefix = built-in module

console.log('add(3, 4) =', add(3, 4));          // 7
console.log('multiply(3, 4) =', multiply(3, 4)); // 12
console.log('This folder is', path.basename(__dirname));
