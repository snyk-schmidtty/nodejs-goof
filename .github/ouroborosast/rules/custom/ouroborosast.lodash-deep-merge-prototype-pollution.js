const _ = require('lodash');

function addVuln(req, res) {
  const message = { icon: 'x' };
  // ruleid: ouroborosast.lodash-deep-merge-prototype-pollution
  _.merge(message, req.body.message, { id: 1 });
  res.send(message);
}

function defaultsVuln(req, res) {
  const data = req.body;
  // ruleid: ouroborosast.lodash-deep-merge-prototype-pollution
  _.defaultsDeep({}, data);
  res.send('ok');
}

function queryVuln(req, res) {
  const opts = {};
  // ruleid: ouroborosast.lodash-deep-merge-prototype-pollution
  _.mergeWith(opts, req.query, function (a, b) { return b; });
  res.send(opts);
}

function addSafeConstants(req, res) {
  const message = { icon: 'x' };
  // ok: ouroborosast.lodash-deep-merge-prototype-pollution
  _.merge(message, { id: 1, timestamp: Date.now() });
  res.send(message);
}

function safeConfig(req, res) {
  const defaults = { a: 1 };
  const config = { b: 2 };
  // ok: ouroborosast.lodash-deep-merge-prototype-pollution
  _.defaultsDeep({}, defaults, config);
  res.send('ok');
}
