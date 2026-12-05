const http = require('http');
const v = 'v1';
http.createServer((req, res) => {
  res.setHeader('content-type', 'text/plain');
  res.end(`dev-fpr ${process.env.ROLE || 'web'} ${v} pr=${process.env.IS_PULL_REQUEST} n=${process.env.REBASABLE_PR_NUMBER || ''}\n`);
}).listen(process.env.PORT || 10000);

// two
