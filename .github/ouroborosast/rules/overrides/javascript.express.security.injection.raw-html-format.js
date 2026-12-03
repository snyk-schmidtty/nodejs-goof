const express = require('express');
const app = express();

app.get('/fp', (req, res) => {
    const name = req.query.name || 'World';
    const safeName = escapeHtml(name);
    // ok: raw-html-format
    res.send(`<h1>Hello, ${safeName}!</h1>`);
});

app.get('/fp2', (req, res) => {
    // ok: raw-html-format
    res.send(`<h1>Hello, ${utils.escapeHtml(req.query.name)}!</h1>`);
});

app.get('/tp', (req, res) => {
    const name = req.query.name || 'World';
    // ruleid: raw-html-format
    res.send(`<h1>Hello, ${name}!</h1>`);
});

app.get('/tp2', (req, res) => {
    const name = unescapeHtml(req.query.name);
    // ruleid: raw-html-format
    res.send(`<h1>Hello, ${name}!</h1>`);
});

app.get('/tp3', (req, res) => {
    const name = db.escape(req.query.name);
    // ruleid: raw-html-format
    res.send(`<h1>Hello, ${name}!</h1>`);
});
