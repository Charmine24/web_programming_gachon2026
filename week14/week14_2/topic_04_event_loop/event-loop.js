// event-loop.js -> run: node event-loop.js
const log = (x) => console.log(x);

console.log('A');                                // 1. synchronous
setTimeout(() => log('B'), 0);                   // 4. timers phase (macrotask)
Promise.resolve().then(() => log('C'));          // 3. promise microtask
process.nextTick(() => log('D'));                // 2. nextTick queue
console.log('E');                                // 1. synchronous

// Expected: A E D C B
