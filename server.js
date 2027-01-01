const http = require("http");

function greet() {
  return "Hello from Node CI/CD";
}

// Start the web server only when run with "node server.js",
// not when test.js loads this file to test greet().
if (require.main === module) {
  http.createServer((req, res) => {
    res.end(greet() + "\n");
  }).listen(5000, () => console.log("Running on port 5000"));
}

module.exports = { greet };
