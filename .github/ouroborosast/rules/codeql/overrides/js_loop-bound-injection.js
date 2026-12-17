var express = require('express');
var router = new express.Router();
var rootRoute = router.route('foobar');

rootRoute.post(function(req, res) {
  encode(req.body);
  encodeDirect(req.body);
  raw(req.body);
});

function encode(value) {
  var input = value === undefined || value === null ? '' : String(value);
  var out = '';
  // ok: js/loop-bound-injection
  for (var i = 0; i < input.length; i++) {
    out += input.charAt(i);
  }
  return out;
}

function encodeDirect(value) {
  var out = '';
  // ok: js/loop-bound-injection
  for (var i = 0; i < String(value).length; i++) {
    out += 'x';
  }
  return out;
}

function raw(value) {
  var out = [];
  // ruleid: js/loop-bound-injection
  for (var i = 0; i < value.length; i++) {
    out.push(value[i]);
  }
  return out;
}
