const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Welcome to Backend Development Lab');
});
server.listen(3000, () => {
  console.log('HTTP Server is running at http://localhost:3000');
});
