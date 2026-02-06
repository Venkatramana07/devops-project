const http = require("http");

http.createServer((req, res) => {
  res.write("Hello from DevOps Pipeline 🚀");
  res.end();
}).listen(3000);

console.log("Server running on port 3000");