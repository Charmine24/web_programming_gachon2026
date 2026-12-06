// async-patterns.js -> run: node async-patterns.js
const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const A = path.join(__dirname, 'a.txt');
const B = path.join(__dirname, 'b.txt');

// A read that takes ~100 ms, so the timing difference is visible
const slowRead = async (file) => {
  await new Promise((r) => setTimeout(r, 100));
  return fsp.readFile(file, 'utf8');
};

function callbacks(done) {
  // 1. Callbacks: nesting grows with every step ("callback hell")
  fs.readFile(A, 'utf8', (err, a) => {
    if (err) return done(err);
    fs.readFile(B, 'utf8', (err2, b) => {
      if (err2) return done(err2);
      console.log('1. callbacks:  ', a + b);
      done();
    });
  });
}

function promises() {
  // 2. Promises: a flat chain with one .catch
  let a;
  return fsp.readFile(A, 'utf8')
    .then((text) => { a = text; return fsp.readFile(B, 'utf8'); })
    .then((b) => console.log('2. promises:   ', a + b))
    .catch((err) => console.error(err));
}

async function asyncAwait() {
  // 3. async/await: reads like normal code, errors with try/catch
  try {
    const a = await fsp.readFile(A, 'utf8');
    const b = await fsp.readFile(B, 'utf8');
    console.log('3. async/await:', a + b);
  } catch (err) {
    console.error(err);
  }
}

async function timing() {
  // 4. Sequential vs parallel (Promise.all)
  let t = Date.now();
  await slowRead(A);
  await slowRead(B);
  const seq = Date.now() - t;

  t = Date.now();
  const [a, b] = await Promise.all([slowRead(A), slowRead(B)]);
  const par = Date.now() - t;
  console.log(`4. two 100 ms reads: sequential ~${Math.round(seq / 50) * 50} ms, Promise.all ~${Math.round(par / 50) * 50} ms`);
  console.log('   Promise.all result:', a + b);
}

callbacks(async (err) => {
  if (err) return console.error(err);
  await promises();
  await asyncAwait();
  await timing();
});
