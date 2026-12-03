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
