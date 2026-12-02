var AdmZip = require('adm-zip');
var path = require('path');

exports.importA = function (req, res) {
  var importFile = req.files.importFile;
  var zip = AdmZip(importFile.data);
  // ruleid: ouroborosast.zip-slip-admzip-extract-user-archive
  zip.extractAllTo("/tmp/extracted_files", true);
};

exports.importB = function (req, res) {
  var zip = new AdmZip(req.file.buffer);
  var dest = "/tmp/out";
  // ruleid: ouroborosast.zip-slip-admzip-extract-user-archive
  zip.extractAllTo(dest, true);
};

exports.importC = function (req, res) {
  // ruleid: ouroborosast.zip-slip-admzip-extract-user-archive
  new AdmZip(req.files.upload.data).extractAllTo("/tmp/x", true);
};

exports.safeA = function (req, res) {
  var zip = new AdmZip(path.join(__dirname, "static", "known.zip"));
  // ok: ouroborosast.zip-slip-admzip-extract-user-archive
  zip.extractAllTo("/tmp/extracted_files", true);
};

exports.safeB = function (req, res) {
  var zip = new AdmZip("./bundled/assets.zip");
  var entries = zip.getEntries();
  // ok: ouroborosast.zip-slip-admzip-extract-user-archive
  zip.extractAllTo("/opt/app/assets", false);
  res.send(String(entries.length));
};
