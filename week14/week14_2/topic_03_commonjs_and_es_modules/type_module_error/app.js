// package.json says "type": "module", so this .js file is an ES module.
// require does not exist here -> ReferenceError
const fs = require('fs');
console.log('You will never see this line', typeof fs);
