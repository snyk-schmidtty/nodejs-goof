const AdmZip = require('adm-zip');
const express = require('express');
const app = express();

app.post('/import', function (req, res) {
  var zip = AdmZip(req.files.importFile.data);
  // ruleid: ouroborosast.zip-slip-archive-extraction-user-input
  zip.extractAllTo('/tmp/extracted_files', true);
  res.send('ok');
});

app.post('/import2', function (req, res) {
  const archive = new AdmZip(req.files.upload.data);
  // ruleid: ouroborosast.zip-slip-archive-extraction-user-input
  archive.extractEntryTo('a.txt', '/tmp/out', false, true);
  res.send('ok');
});

function safeStatic() {
  var zip = new AdmZip('/opt/app/static-assets.zip');
  // ok: ouroborosast.zip-slip-archive-extraction-user-input
  zip.extractAllTo('/opt/app/public', true);
}

app.post('/list', function (req, res) {
  var zip = new AdmZip(req.files.importFile.data);
  var names = zip.getEntries().map(function (e) { return e.entryName; });
  res.json(names);
});

function safeBuffer() {
  var buf = Buffer.from('static');
  var zip = new AdmZip('/opt/app/other.zip');
  // ok: ouroborosast.zip-slip-archive-extraction-user-input
  zip.extractAllTo('/opt/app/other', false);
}
