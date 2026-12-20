// all used modules
const express = require('express');
const path = require('path')

const app = express();
const PORT = 3000;

// log every request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// static files
app.use(express.static(path.join(__dirname, 'public')));

// url routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

app.use((req, res) => {
    console.error(err);
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

// error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).send('Server error');
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});