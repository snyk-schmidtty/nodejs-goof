const express = require('express');
const app = express();

function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

app.get('/safe', (req, res) => {
    const name = req.query.name || 'World';
    const safeName = escapeHtml(name);
    // ok: direct-response-write
    res.send(`<h1>Hello, ${safeName}!</h1>`);
});

app.get('/vuln', (req, res) => {
    const name = req.query.name || 'World';
    // ruleid: direct-response-write
    res.send(`<h1>Hello, ${name}!</h1>`);
});

function weakEscape(unsafe) {
    return unsafe.replace(/</g, "&lt;");
}

app.get('/weak', (req, res) => {
    const name = req.query.name || 'World';
    const s = weakEscape(name);
    // ruleid: direct-response-write
    res.send(`<h1>Hello, ${s}!</h1>`);
});

function noopEscapeHtml(unsafe) {
    return unsafe;
}

app.get('/noop', (req, res) => {
    const name = req.query.name || 'World';
    const s = noopEscapeHtml(name);
    // ruleid: direct-response-write
    res.send(`<h1>Hello, ${s}!</h1>`);
});
