var typeorm = require('typeorm');

// ruleid: ouroborosast.hardcoded-credential-literal
var token = 'SECRET_TOKEN_f8ed84e8f41e4146403dd4a6bbcea5e418d23a9';
console.log('token: ' + token);

// ruleid: ouroborosast.hardcoded-credential-literal
new User({ username: 'admin@example.com', password: 'SuperSecretPassword' }).save(function (err) {});

// ruleid: ouroborosast.hardcoded-credential-literal
typeorm.createConnection({ type: 'mysql', host: 'localhost', username: 'root', password: 'root' });

// ruleid: ouroborosast.hardcoded-credential-literal
config.password = 'hunter2hunter2';

// ok: ouroborosast.hardcoded-credential-literal
var dbPassword = process.env.DB_PASSWORD;

// ok: ouroborosast.hardcoded-credential-literal
typeorm.createConnection({ type: 'mysql', username: process.env.DB_USER, password: process.env.DB_PASS });

// ok: ouroborosast.hardcoded-credential-literal
var token = '';

// ok: ouroborosast.hardcoded-credential-literal
var username = 'alice';

// ok: ouroborosast.hardcoded-credential-literal
config.password = getSecretFromVault('db');
