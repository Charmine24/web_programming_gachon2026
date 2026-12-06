// app.mjs: importing with ES Modules -> run: node app.mjs
import greet, { add, PI } from './math.mjs';
import { readFile } from 'node:fs/promises'; // built-in, Promise-based

console.log('add(1, 2) =', add(1, 2)); // 3
console.log('PI =', PI);
console.log(greet('Kim'));

// In ESM there is no __dirname: use import.meta instead
console.log('This folder:', import.meta.dirname.split(/[\\/]/).pop());
const source = await readFile(new URL('./math.mjs', import.meta.url), 'utf8'); // top-level await works in ESM
console.log('math.mjs has', source.split('\n').length, 'lines');
