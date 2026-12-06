// write.js -> run it twice: node write.js
const { promises: fsp } = require('fs');
const path = require('path');

const out = path.join(__dirname, 'output.txt');
const logFile = path.join(__dirname, 'log.txt');

async function writeDemo() {
  // Write: creates the file, or overwrites it
  await fsp.writeFile(out, `Hello World! (written at ${new Date().toLocaleTimeString()})`, 'utf8');

  // Append: adds to the end, so the file grows every run
  await fsp.appendFile(logFile, `New log entry ${new Date().toISOString()}\n`, 'utf8');

  // Check whether a file exists
  try {
    await fsp.access(out);
    console.log('output.txt exists');
  } catch {
    console.log('output.txt not found');
  }

  console.log('output.txt:', await fsp.readFile(out, 'utf8'));
  const lines = (await fsp.readFile(logFile, 'utf8')).trim().split('\n');
  console.log(`log.txt now has ${lines.length} line(s)`);

  // List the folder
  console.log('Folder:', await fsp.readdir(__dirname));
}

writeDemo().catch((err) => console.error('Write failed:', err.message));
