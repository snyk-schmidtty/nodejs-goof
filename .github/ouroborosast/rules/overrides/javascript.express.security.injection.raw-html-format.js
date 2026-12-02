const express = require('express');
const app = express();

app.get('/tp', (req, res) => {
    const name = req.query.name || 'World';
    // ruleid: raw-html-format
    res.send(`<h1>Hello, ${name}!</h1>`);
});

app.get('/fp', (req, res) => {
    const name = req.query.name || 'World';
    const safeName = escapeHtml(name);
    // ok: raw-html-format
    res.send(`<h1>Hello, ${safeName}!</h1>`);
});

app.get('/fp2', (req, res) => {
    const name = req.query.name || 'World';
    const safeName = utils.htmlEncode(name);
    // ok: raw-html-format
    res.send(`<h1>Hello, ${safeName}!</h1>`);
});

app.get('/tp-unescape', (req, res) => {
    const name = req.query.name || 'World';
    const decoded = unescapeHtml(name);
    // ruleid: raw-html-format
    res.send(`<h1>Hello, ${decoded}!</h1>`);
});

app.get('/tp-regexp', (req, res) => {
    const name = req.query.name || 'World';
    const e = escapeRegExp(name);
    // ruleid: raw-html-format
    res.send(`<h1>Hello, ${e}!</h1>`);
});

app.get('/tp-uri', (req, res) => {
    const name = req.query.name || 'World';
    const e = encodeURIComponent(name);
    // ruleid: raw-html-format
    res.send(`<h1>Hello, ${e}!</h1>`);
});
