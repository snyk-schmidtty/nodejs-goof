Fixes for security vulnerablities in nodejs-goof. Details for the issues can be found in `rift.log`.

Issue 1:
Require typeof req.body.password === '[REDACTED POTENTIAL SECRET]' and typeof req.body.username === '[REDACTED POTENTIAL SECRET]' before querying. Better, look the user up by username only, then verify the password with a salted hash such as bcrypt or argon2. Cast inputs with String(), or use mongo-sanitize or express-mongo-sanitize. Add rate limiting.

Issue 2:
Remove these console.log calls. If logging is needed, redact credentials from the URI and never log user records or password fields. Store only hashed passwords.

Issue 3:
Upgrade st to 0.2.5 or later, preferably the latest release. Alternatively, replace it with express.static. Pass `index: false` and `dot: false` to st if directory listing and dotfile access are not wanted. Resolve the static root with an absolute path, for example path.join(__dirname, 'public').

Issue 4:
Pin third-party actions to full commit SHAs. Pin npm tools such as snyk and snyk-delta to exact versions or use a lockfile. Verify checksums or signatures for downloaded binaries before installing them. Add a top-level `permissions: contents: read` block. Pass secrets only to the steps that need them, not at job level.

Issue 5:
Add routes.isLoggedIn (or a role check) to /create, /destroy/:id, /edit/:id, /update/:id and /import in app.js. Change destroy to a POST or DELETE request so it is covered by CSRF protection. If todos should be per-user, add an owner field to the Todo model and verify it in the destroy and update handlers.

Issue 8:
Require authentication (routes.isLoggedIn) on /import. Allow-list locales and format strings. Use a per-instance locale, moment(when).locale(x), instead of the global moment.locale(). Parse dates in strict mode with an explicit format. Upgrade moment to 2.29.4 or later. Set a file size limit in express-fileupload and cap the number of lines and the length of each line. Check that req.files.importFile exists. Send the response only after all saves finish.

Issue 10:
Bind the database ports to loopback (`127.0.0.1:27017:27017`, `127.0.0.1:3306:3306`) or remove the `ports` mappings so only the compose network can reach them. Enable MongoDB authentication and read the MySQL root password from a secret or environment file. Upgrade to supported image versions. Remove the 9229 mapping unless the debugger is deliberately enabled, and if it is, bind it to loopback only.

Issue 11:
Only accept same-origin relative paths. The value must start with a single '/' and must not start with '//' or '/\\'. Alternatively, map the value to a fixed allow-list of internal destinations. Fall back to '/admin' for anything else. Also HTML-escape the value in the view by using `<%= %>` instead of `<%- %>`.

Issue 13:
Pin images by version or digest. Add securityContext (runAsNonRoot, allowPrivilegeEscalation: false, readOnlyRootFilesystem, drop all capabilities). Set resource requests and limits. Enable MongoDB authentication with credentials from a Secret. Add NetworkPolicies so only the goof pods can reach mongo on 27017. Remove the 9229 port declaration and do not run the inspector in deployed images.

Issue 14:
Escape the content with `<%= %>`, or render markdown and then pass the HTML through a maintained sanitizer such as DOMPurify or sanitize-html. Upgrade marked to a current version and stop relying on the `sanitize` option. Require authentication on the create, update and import routes. Add a Content Security Policy.

Issue 17:
Upgrade the vulnerable packages to patched releases, for example current express, body-parser, ejs, lodash, moment, mongoose, adm-zip and marked. Replace 'latest' with explicit version ranges. Commit a lockfile. Run npm audit or snyk in CI and fail the build on high-severity findings.

Issue 18:
Change the template to the escaping tag `<%= redirectPage %>`. Validate redirectPage as a relative same-origin path (it must start with a single '/' and not with '//'). Apply the same check in the POST /login redirect.

Issue 19:
Change deletion to POST or DELETE and send the CSRF token in the request, for example through a small form with a hidden `_csrf` field. Also add an authentication and ownership check to the route, and handle a missing todo with a 404.

Issue 21:
Upgrade adm-zip to a current release (at least 0.4.11). Before extracting, iterate over the entries and reject any whose resolved path is not inside the extraction directory. Require authentication on /import. Enforce limits on upload size, entry count and total uncompressed size. Extract into a fresh per-request temporary directory.

Issue 22:
Call `req.session.regenerate()` in the login success path. Set `loggedIn` and the user ID and role only inside the regenerate callback, then redirect. Set `saveUninitialized: false` and harden the cookie (`httpOnly`, `secure`, `sameSite`). Replace the hard-coded session secret. Make logout a POST protected by CSRF.

Issue 24:
Remove the hardcoded seed password. Read the initial admin password from an environment variable or secret store, or generate a random one and force a change on first login. Hash passwords with bcrypt or argon2 before storing them. Stop logging user documents.

Issue 26:
Escape the value before rendering it (for example with the `escape-html` package), or use a templating engine that auto-escapes. Alternatively, return it as text/plain or JSON. Add a restrictive Content-Security-Policy. If the file is only a demo, remove it or gate it behind an explicit opt-in flag.

Issue 27:
In both handlers, check `err` and a null `todo`. Call next(err) or respond 404 for a missing todo. Remove the empty catch block. Validate the id with mongoose.Types.ObjectId.isValid before querying. Add authentication to these routes.

Issue 30:
Remove the hardcoded token and load any needed secret from an environment variable or secret manager. Never log it. Rotate the exposed value.
