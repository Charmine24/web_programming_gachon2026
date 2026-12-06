// math.mjs: exporting with ES Modules
export function add(a, b) { return a + b; }
export const PI = 3.14159;

// Default export (one per file)
export default function greet(name) {
  return `Hello, ${name}!`;
}
