var exec = require('child_process').exec;
var execSync = require('child_process').execSync;
var child_process = require('child_process');

exports.create = function (req, res, next) {
  var item = req.body.content;
  var imgRegex = /\!\[alt text\]\((http.*)\s\".*/;
  if (typeof (item) == 'string' && item.match(imgRegex)) {
    var url = item.match(imgRegex)[1];
    // ruleid: ouroborosast.os-command-injection-request-to-exec
    exec('identify ' + url, function (err, stdout, stderr) {
      console.log(err);
    });
  }
};

exports.list = function (req, res) {
  // ruleid: ouroborosast.os-command-injection-request-to-exec
  exec(`ls ${req.query.dir}`, function (err, out) {
    res.send(out);
  });
};

exports.ping = function (req, res) {
  var host = req.params.host;
  // ruleid: ouroborosast.os-command-injection-request-to-exec
  var out = execSync('ping -c 1 ' + host);
  res.send(out);
};

exports.cp = function (req, res) {
  // ruleid: ouroborosast.os-command-injection-request-to-exec
  child_process.exec('convert ' + req.body.file + ' out.png');
};

exports.safeStatic = function (req, res) {
  // ok: ouroborosast.os-command-injection-request-to-exec
  exec('ls -la', function (err, out) {
    res.send(out);
  });
};

exports.safeRegexExec = function (req, res) {
  var re = /abc/;
  // ok: ouroborosast.os-command-injection-request-to-exec
  var m = re.exec(req.body.content);
  res.send(m);
};

exports.safeNumeric = function (req, res) {
  var n = parseInt(req.query.n, 10);
  // ok: ouroborosast.os-command-injection-request-to-exec
  exec('head -n ' + n + ' /var/log/app.log', function (err, out) {
    res.send(out);
  });
};

exports.safeNoUserInput = function (req, res) {
  var file = '/tmp/' + Date.now();
  // ok: ouroborosast.os-command-injection-request-to-exec
  exec('touch ' + file);
};
