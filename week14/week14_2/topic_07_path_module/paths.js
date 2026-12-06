// paths.js -> run: node paths.js
const path = require('path');

// Combine paths safely (\ on Windows, / on Mac and Linux)
const full = path.join(__dirname, 'data', 'users.json');
console.log('join:     ', path.relative(process.cwd(), full));

// Absolute path from the current folder
console.log('resolve:  ', path.isAbsolute(path.resolve('data', 'file.txt')) ? 'an absolute path ending in ' + path.join('data', 'file.txt') : '?');

// Parts of a path
const p = '/home/user/notes.txt';
console.log('dirname:  ', path.dirname(p));           // /home/user
console.log('basename: ', path.basename(p));          // notes.txt
console.log('extname:  ', path.extname(p));           // .txt
console.log('name only:', path.basename(p, '.txt'));  // notes
console.log('parse:    ', path.parse(p));

// join also tidies up messy input
console.log('tidy:     ', path.join('/users', 'john/', '../jane', './file.txt')); // /users/jane/file.txt
console.log('separator:', JSON.stringify(path.sep));

// NEVER build paths by hand like this:
// const bad = __dirname + '/data/' + 'users.json';
