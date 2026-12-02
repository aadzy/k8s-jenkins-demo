const http = require('http');
const os = require('os');
const v2 version = process.env.APP_VERSION || 'dev';

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain', 'Connection': 'close' });
  res.end('version=' + version + ' pod=' + os.hostname() + '\n');
}).listen(3000);
