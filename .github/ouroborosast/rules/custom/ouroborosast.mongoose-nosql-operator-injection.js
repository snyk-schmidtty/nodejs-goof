const express = require('express');
const mongoose = require('mongoose');
const mongoSanitize = require('mongo-sanitize');
const User = mongoose.model('User');

exports.login = function (req, res) {
  // ruleid: ouroborosast.mongoose-nosql-operator-injection
  User.find({ username: req.body.username, password: req.body.password }, function (err, users) {
    res.send(users);
  });
};

exports.profile = function (req, res) {
  // ruleid: ouroborosast.mongoose-nosql-operator-injection
  User.findOne({ email: req.query.email }).exec(function (err, u) { res.json(u); });
};

exports.remove = function (req, res) {
  const filter = req.body;
  // ruleid: ouroborosast.mongoose-nosql-operator-injection
  User.deleteMany(filter).then(() => res.send('ok'));
};

exports.safeLoginString = function (req, res) {
  // ok: ouroborosast.mongoose-nosql-operator-injection
  User.find({ username: String(req.body.username), password: String(req.body.password) }, function (err, users) {
    res.send(users);
  });
};

exports.safeSanitize = function (req, res) {
  const clean = mongoSanitize(req.body);
  // ok: ouroborosast.mongoose-nosql-operator-injection
  User.find(clean).exec(function (err, users) { res.send(users); });
};

exports.arrayFind = function (req, res, items) {
  // ok: ouroborosast.mongoose-nosql-operator-injection
  const hit = items.find((x) => x.id === req.body.id);
  res.json(hit);
};

exports.constantQuery = function (req, res) {
  // ok: ouroborosast.mongoose-nosql-operator-injection
  User.find({ role: 'admin' }, function (err, users) { res.send(users); });
};

exports.sequelizeLookup = function (req, res) {
  // ok: ouroborosast.mongoose-nosql-operator-injection
  db.User.find({ where: { login: req.body.login } }).then((user) => { res.json(user); });
};

exports.sequelizeFindOne = function (req, res) {
  // ok: ouroborosast.mongoose-nosql-operator-injection
  db.Product.findOne({ attributes: ['id', 'name'], where: { id: req.query.id }, raw: true }).then((p) => { res.json(p); });
};

exports.sequelizeOptionsVariable = function (req, res) {
  const options = { where: { id: req.body.id } };
  // ok: ouroborosast.mongoose-nosql-operator-injection
  db.Product.count(options).then((n) => { res.json(n); });
};

exports.mongoFilterVariable = function (req, res) {
  const filter = { owner: req.body.owner };
  // ruleid: ouroborosast.mongoose-nosql-operator-injection
  User.countDocuments(filter).then((n) => { res.json(n); });
};

exports.mongoUpdate = function (req, res) {
  // ruleid: ouroborosast.mongoose-nosql-operator-injection
  db.collection('users').updateOne({ _id: req.body.id }, { $set: { seen: true } }).then(() => res.send('ok'));
};
