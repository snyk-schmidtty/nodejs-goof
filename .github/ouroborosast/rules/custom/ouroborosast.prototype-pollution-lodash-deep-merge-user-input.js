const _ = require('lodash');
const lodash = require('lodash');
const express = require('express');

const defaults = { icon: 'x' };

module.exports = {
  add(req, res) {
    const message = { icon: '👋' };
    // ruleid: ouroborosast.prototype-pollution-lodash-deep-merge-user-input
    _.merge(message, req.body.message, { id: 1, timestamp: Date.now() });
    res.send({ ok: true });
  },
  update(req, res) {
    const payload = req.body.settings;
    const target = {};
    // ruleid: ouroborosast.prototype-pollution-lodash-deep-merge-user-input
    lodash.defaultsDeep(target, payload);
    res.send(target);
  },
  config(req, res) {
    const obj = {};
    // ruleid: ouroborosast.prototype-pollution-lodash-deep-merge-user-input
    _.mergeWith(obj, req.query, (a, b) => b);
    res.send(obj);
  },
  safeConstant(req, res) {
    const message = { icon: '👋' };
    // ok: ouroborosast.prototype-pollution-lodash-deep-merge-user-input
    _.merge(message, defaults, { id: 1 });
    res.send(message);
  },
  safeSanitized(req, res) {
    const message = {};
    // ok: ouroborosast.prototype-pollution-lodash-deep-merge-user-input
    _.merge(message, { icon: String(req.body.icon) });
    res.send(message);
  },
  safeTarget(req, res) {
    // ok: ouroborosast.prototype-pollution-lodash-deep-merge-user-input
    _.merge(req.body, defaults);
    res.send(req.body);
  },
};
