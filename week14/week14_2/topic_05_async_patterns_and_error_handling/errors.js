// errors.js -> run: node errors.js
const fs = require('fs');
const fsp = require('fs/promises');

// 1. Synchronous code: try/catch
try {
  fs.readFileSync('missing.txt', 'utf8');
} catch (err) {
  console.log('1. Sync read failed:', err.code, '-', err.message);
}

// 2. Async/await: recover from the expected error, re-throw the rest
async function safeRead(file) {
  try {
    return await fsp.readFile(file, 'utf8');
  } catch (err) {
    if (err.code === 'ENOENT') return ''; // file not found: recover
    throw err;                            // anything else: re-throw
  }
}

// 3. Global safety net (last resort, for logging)
process.on('unhandledRejection', (reason) => {
  console.log('3. unhandledRejection caught:', reason.code);
  process.exitCode = 1;
});

(async () => {
  const text = await safeRead('missing.txt');
  console.log(`2. safeRead returned "${text}" (empty string, no crash)`);

  // A promise that is never awaited and never caught.
  // Without the handler above, Node 15+ would end the process here.
  fsp.readFile('missing.txt');
})();
