const express = require('express');
const encoding = require('../lib/encoding');
const app = express();

app.get('/a', function (req, res) {
  // ok: direct-response-write
  res.send('<p>Welcome, ' + encoding.toHtmlEntities(req.query.name) + '</p>');
});

app.get('/b', function (req, res) {
  // ok: direct-response-write
  res.send('<p>Welcome, ' + htmlEncode(req.query.name) + '</p>');
});

app.get('/c', function (req, res) {
  // ruleid: direct-response-write
  res.send('<p>Welcome, ' + encoding.somethingElse(req.query.name) + '</p>');
});

app.get('/d', (req, res) => {
  const name = req.query.name || 'World';
  // ruleid: direct-response-write
  res.send(`<h1>Hello, ${name}!</h1>`);
});
