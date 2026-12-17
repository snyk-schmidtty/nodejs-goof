/**
 * @name Unescaped Markdown output in template
 * @description Markdown renderers such as `marked` pass raw HTML through by default. Emitting their result with an unescaped template tag (EJS `<%- %>`, Mustache `{{{ }}}`) can lead to stored or reflected cross-site scripting. Sanitize the rendered HTML with a sanitizer such as DOMPurify or sanitize-html, or configure the renderer to escape HTML, or use an escaping tag.
 * @kind problem
 * @problem.severity error
 * @security-severity 6.1
 * @precision medium
 * @id ouroborosast/unescaped-markdown-in-template
 * @tags security
 *       external/cwe/cwe-079
 */

import javascript

from Templating::TemplatePlaceholderTag tag, string txt
where
  txt = tag.getRawText() and
  // unescaped output tag
  (
    txt.regexpMatch("(?s)\\s*(<%)?-.*") or
    txt.regexpMatch("(?s)\\s*\\{\\{\\{.*")
  ) and
  // calls a markdown renderer
  txt.regexpMatch("(?s).*\\b(marked|markdown|markdownit|showdown)\\s*\\(.*") and
  // no visible sanitizer in the same expression
  not txt.regexpMatch("(?si).*(sanitize|purify|escape|xss).*")
select tag, "Markdown output is emitted without HTML escaping, which may allow cross-site scripting."
