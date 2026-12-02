var express = require('express');
var typeorm = require('typeorm');
var encoding = require('../lib/encoding');

var router = express.Router();
module.exports = router;

var SORTABLE = ['id', 'name', 'address', 'role'];

// GET /directory/user?id=2
router.get('/user', async function (req, res, next) {
  try {
    var sql = 'SELECT id, name, address FROM users WHERE id = ' + encoding.sqlIntegerLiteral(req.query.id);
    var rows = await typeorm.getConnection('mysql').query(sql);
    return res.json(rows);
  } catch (err) {
    return res.status(400).json({ error: 'bad request' });
  }
});

// GET /directory/users?sort=name
router.get('/users', async function (req, res, next) {
  try {
    var column = encoding.sqlIdentifier(req.query.sort, SORTABLE, 'id');
    var rows = await typeorm.getConnection('mysql').query('SELECT id, name, role FROM users ORDER BY ' + column);
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
});

// GET /directory/greeting?name=Liran
router.get('/greeting', function (req, res) {
  res.send('<p class="greeting">Welcome back, ' + encoding.toHtmlEntities(req.query.name) + '</p>');
});
