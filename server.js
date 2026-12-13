// all used modules
const http = require('http');
const fs = require('fs');
const path = require('path')

// function for all URL paths
function sendPage(res, fileName, statusCode = 200) {
    const filePath = path.join(__dirname, 'views', fileName);

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Server Error');
            return;
        }
        res.writeHead(statusCode, { 'Content-Type': 'text/html' });
        res.end(data);
    });
}

// url routing logic
const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    const url = req.url;

    if (url == "/") {
        sendPage(res, 'index.html');
    } else if (url == "/about") {
        sendPage(res, 'about.html');
    } else if (url == "/contact") {
        sendPage(res, 'contact.html');
    } else {
        sendPage(res, '404.html', 404);
    }
});

// listen server
server.listen(3000, () => {
    console.log('Server listening on http://localhost:3000');
});