// compare.js -> run: node compare.js
const fs = require('fs');
const fsp = require('fs/promises');
const os = require('os');
const path = require('path');

const file = path.join(__dirname, 'data.txt');

// Part 1: the ORDER of the output
console.log('--- Part 1: order ---');
console.log('1. before readFileSync');
const text = fs.readFileSync(file, 'utf8');                 // waits right here
console.log('2. readFileSync finished:', JSON.stringify(text.split('\n')[0]));

fs.readFile(file, 'utf8', (err, data) => {                  // does NOT wait
  if (err) throw err;
  console.log('5. readFile callback:', JSON.stringify(data.split('\n')[0]));
  part2();
});
console.log('3. readFile started, the program carries on');
console.log('4. ...still running other code');

// Part 2: does a big read BLOCK other work? A timer that should fire after 10 ms
async function part2() {
  console.log('\n--- Part 2: blocking ---');
  const big = path.join(os.tmpdir(), 'week14-big-file.txt');
  await fsp.writeFile(big, 'x'.repeat(80 * 1024 * 1024));  // an 80 MB test file

  const lateBy = (label) => new Promise((resolve) => {
    const start = Date.now();
    setTimeout(() => { console.log(`${label}: the 10 ms timer fired after ${Date.now() - start} ms`); resolve(); }, 10);
  });

  // Sync read: the timer cannot fire until the read is done
  let timer = lateBy('readFileSync');
  fs.readFileSync(big);
  await timer;

  // Async read: the timer fires on time while the file loads in the background
  timer = lateBy('readFile    ');
  await Promise.all([timer, fsp.readFile(big)]);

  await fsp.unlink(big);
}
