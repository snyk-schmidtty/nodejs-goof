const express = require('express')
const app = express()
const encoding = require('./encoding')

app.get('/tp', (req, res) => {
    const name = req.query.name || 'World';
    // ruleid: raw-html-format
    res.send(`<h1>Hello, ${name}!</h1>`);
})

app.get('/tp2', function (req, res) {
    // ruleid: raw-html-format
    res.send('<p>Welcome, ' + req.query.name + '</p>');
})

app.get('/ok-entities', function (req, res) {
    // ok: raw-html-format
    res.send('<p class="greeting">Welcome back, ' + encoding.toHtmlEntities(req.query.name) + '</p>');
})

app.get('/ok-entities2', function (req, res) {
    // ok: raw-html-format
    res.send('<p>Hi ' + htmlEntities(req.query.name) + '</p>');
})
