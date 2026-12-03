var child_process = require('child_process');
var exec = child_process.exec;
var shellescape = require('shell-escape');

exports.create = function (req, res, next) {
  var item = req.body.content;
  var imgRegex = /\!\[alt text\]\((http.*)\s\".*/;
  if (typeof (item) == 'string' && item.match(imgRegex)) {
    var url = item.match(imgRegex)[1];
    // ruleid: ouroborosast.nodejs-request-data-to-shell-exec
    exec('identify ' + url, function (err, stdout, stderr) {
      console.log(err);
    });
  }
};

exports.ping = function (req, res) {
  var host = req.query.host;
  // ruleid: ouroborosast.nodejs-request-data-to-shell-exec
  child_process.execSync('ping -c 1 ' + host);
  res.send('ok');
};

exports.safeLiteral = function (req, res) {
  // ok: ouroborosast.nodejs-request-data-to-shell-exec
  exec('ls -la', function (err, stdout) {
    res.send(stdout);
  });
};

exports.safeEscaped = function (req, res) {
  var host = req.query.host;
  // ok: ouroborosast.nodejs-request-data-to-shell-exec
  exec('ping -c 1 ' + shellescape([host]), function (err, stdout) {
    res.send(stdout);
  });
};

exports.safeNumber = function (req, res) {
  var n = parseInt(req.params.count, 10);
  // ok: ouroborosast.nodejs-request-data-to-shell-exec
  exec('head -n ' + n + ' /var/log/app.log', function (err, stdout) {
    res.send(stdout);
  });
};
