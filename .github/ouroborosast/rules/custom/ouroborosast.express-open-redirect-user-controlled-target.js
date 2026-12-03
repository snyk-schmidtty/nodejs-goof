const express = require('express');

// Vulnerable: direct request input
function direct(req, res) {
  // ruleid: ouroborosast.express-open-redirect-user-controlled-target
  return res.redirect(req.query.redirectPage);
}

function viaBody(req, res) {
  const target = req.body.redirectPage;
  // ruleid: ouroborosast.express-open-redirect-user-controlled-target
  return res.redirect(302, target);
}

// Vulnerable: value passed through helper parameter
function adminLoginSuccess(redirectPage, session, username, res) {
  session.loggedIn = 1;
  if (redirectPage) {
    // ruleid: ouroborosast.express-open-redirect-user-controlled-target
    return res.redirect(redirectPage);
  }
  return res.redirect('/admin');
}

// Safe: constant target
function constant(req, res) {
  // ok: ouroborosast.express-open-redirect-user-controlled-target
  return res.redirect('/admin');
}

// Safe: validated via helper
function validated(req, res) {
  // ok: ouroborosast.express-open-redirect-user-controlled-target
  return res.redirect(validateRedirect(req.query.next));
}

// Safe: unrelated parameter, fixed path
function profile(id, res) {
  // ok: ouroborosast.express-open-redirect-user-controlled-target
  return res.redirect('/profile');
}
