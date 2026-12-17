const express = require('express');
const session = require('express-session');
const mysql = require('mysql');
const app = express();

// ruleid: ouroborosast/hardcoded-credentials
app.use(session({ secret: 'keyboard cat', name: 'sid' }));

// ok: ouroborosast/hardcoded-credentials
app.use(session({ secret: process.env.SESSION_SECRET, name: 'sid2' }));

const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  // ruleid: ouroborosast/hardcoded-credentials
  password: 'root',
  database: 'acme'
});

const conn2 = mysql.createConnection({
  host: 'localhost',
  user: 'app',
  // ok: ouroborosast/hardcoded-credentials
  password: process.env.DB_PASSWORD,
  database: 'acme'
});

function seed(User, name, hash) {
  // ruleid: ouroborosast/hardcoded-credentials
  new User({ username: 'admin@example.io', password: 'SuperSecretPassword' }).save();
  // ok: ouroborosast/hardcoded-credentials
  new User({ username: name, password: hash }).save();
}

// ok: ouroborosast/hardcoded-credentials
const labels = { username: 'Username', password: 'Password', passwordRequired: 'Password is required' };

// ruleid: ouroborosast/hardcoded-credentials
var token = 'SECRET_TOKEN_f8ed84e8f41e4146403dd4a6bbcea5e418d23a9';
console.log('token: ' + token);

// ok: ouroborosast/hardcoded-credentials
var apiToken = process.env.API_TOKEN;
console.log('token: ' + apiToken);

// ok: ouroborosast/hardcoded-credentials
var secretName = 'db-creds';
console.log(secretName);
