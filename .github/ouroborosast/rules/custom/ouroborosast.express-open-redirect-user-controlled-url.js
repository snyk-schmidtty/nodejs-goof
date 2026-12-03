const express = require('express');

function directBody(req, res) {
  // ruleid: ouroborosast.express-open-redirect-user-controlled-url
  return res.redirect(req.body.redirectPage);
}

function directQuery(req, res) {
  const target = req.query.next;
  // ruleid: ouroborosast.express-open-redirect-user-controlled-url
  return res.redirect(302, target);
}

function adminLoginSuccess(redirectPage, session, username, res) {
  session.loggedIn = 1;
  if (redirectPage) {
    // ruleid: ouroborosast.express-open-redirect-user-controlled-url
    return res.redirect(redirectPage);
  } else {
    return res.redirect('/admin');
  }
}

function safeConstant(req, res) {
  // ok: ouroborosast.express-open-redirect-user-controlled-url
  return res.redirect('/admin');
}

function safeUnrelatedParam(username, session, res) {
  session.user = username;
  // ok: ouroborosast.express-open-redirect-user-controlled-url
  return res.redirect('/dashboard');
}

function safeEncoded(req, res) {
  // ok: ouroborosast.express-open-redirect-user-controlled-url
  return res.redirect('/search?q=' + encodeURIComponent(req.query.q));
}
