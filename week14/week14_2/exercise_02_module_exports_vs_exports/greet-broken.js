// BROKEN: this only changes the local variable "exports".
// module.exports is still the original empty object, so nothing is exported.
exports = function greet(name) { return `Hello, ${name}!`; };
