const http = require('http');
const fs = require('fs');
const path = require('path')

const server = http.createServer((req, res) => {
    const url = req.url;

    if (url == "/") {
        const filePath = path.join(__dirname, 'views', 'index.html');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Server Error');
                return;
            }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
    });
    }
    // res.writeHead(404, { 'Content-Type': 'text/html' });
    // res.end('<h1 style="background-color: yellow;">404 - Page not found</h1>');
    // console.log('User entered unknown page')
});

server.listen(3000, () => {
    console.log('Server listening on http://localhost:3000');
});