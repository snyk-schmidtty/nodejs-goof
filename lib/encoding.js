'use strict';

// Output-encoding and literal helpers shared by the directory routes.

var HTML_ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;'
};

/**
 * Encode a value for an HTML text node or a quoted attribute value.
 * Every character that can open a tag, close an attribute or start an entity is
 * replaced by its named or numeric entity.
 */
function toHtmlEntities(value) {
  var input = value === undefined || value === null ? '' : String(value);
  var out = '';
  for (var i = 0; i < input.length; i++) {
    var ch = input.charAt(i);
    out += Object.prototype.hasOwnProperty.call(HTML_ENTITIES, ch) ? HTML_ENTITIES[ch] : ch;
  }
  return out;
}

/**
 * Return a non-negative decimal integer literal for use in SQL text.
 * Throws unless the input is 1-15 ASCII digits, so the result can only ever be digits.
 */
function sqlIntegerLiteral(value) {
  var input = String(value);
  if (input.length === 0 || input.length > 15) {
    throw new RangeError('expected an integer id');
  }
  for (var i = 0; i < input.length; i++) {
    var code = input.charCodeAt(i);
    if (code < 48 || code > 57) {
      throw new RangeError('expected an integer id');
    }
  }
  return input;
}

/**
 * Map a requested column name onto a fixed allow-list of SQL identifiers.
 * Unknown names fall back to the default column; the caller's string is never returned.
 */
function sqlIdentifier(value, allowed, fallback) {
  for (var i = 0; i < allowed.length; i++) {
    if (allowed[i] === value) {
      return allowed[i];
    }
  }
  return fallback;
}

module.exports = {
  toHtmlEntities: toHtmlEntities,
  sqlIntegerLiteral: sqlIntegerLiteral,
  sqlIdentifier: sqlIdentifier
};
