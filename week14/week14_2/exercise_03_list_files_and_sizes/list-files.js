// list-files.js -> run: node list-files.js            (this folder)
//                   node list-files.js ../some/folder (any folder)
const fs = require('fs/promises');
const path = require('path');

const formatSize = (bytes) =>
  bytes < 1024 ? `${bytes} B` : bytes < 1024 ** 2 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1024 ** 2).toFixed(1)} MB`;

async function listFiles(dir) {
  const files = await fs.readdir(dir);
  let total = 0;
  let count = 0;
  console.log(`Files in ${path.resolve(dir)}:\n`);
  for (const file of files) {
    const stat = await fs.stat(path.join(dir, file));
    if (stat.isFile()) {
      console.log(`${file}: ${stat.size} bytes`);  // the format asked for
      total += stat.size;
      count += 1;
    }
  }
  console.log(`\n${count} file(s), ${formatSize(total)} in total`);
}

listFiles(process.argv[2] || '.').catch((err) => {
  console.error(`Could not list "${process.argv[2] || '.'}": ${err.message}`);
  process.exitCode = 1;
});
