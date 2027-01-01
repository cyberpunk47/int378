const assert = require("assert");
const { greet } = require("./server");

assert.strictEqual(greet(), "Hello from Node CI/CD");
console.log("Test passed");
