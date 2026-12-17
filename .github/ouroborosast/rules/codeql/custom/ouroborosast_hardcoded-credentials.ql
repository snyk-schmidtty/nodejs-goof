/**
 * @name Hard-coded credential
 * @description Credentials such as session secrets, database passwords, default account passwords or API tokens embedded in source code can be read by anyone with access to the code or logs. Load secrets from environment variables or a secret manager, hash stored passwords, and never log secrets.
 * @kind problem
 * @problem.severity error
 * @security-severity 7.5
 * @precision medium
 * @id ouroborosast/hardcoded-credentials
 * @tags security
 *       external/cwe/cwe-798
 *       external/cwe/cwe-259
 */

import javascript

bindingset[s]
predicate isPlaceholder(string s) {
  s.length() < 4
  or
  s.regexpMatch("(?i).*(change.?me|placeholder|example|your[_-]|<.*>|x{4,}|[*]{3,}|dummy|todo|process[.]env).*")
}

predicate dbConfigCall(DataFlow::InvokeNode inv) {
  inv = DataFlow::moduleMember("mysql", ["createConnection", "createPool"]).getAnInvocation()
  or
  inv = DataFlow::moduleMember("mysql2", ["createConnection", "createPool"]).getAnInvocation()
  or
  inv = DataFlow::moduleMember("typeorm", "createConnection").getAnInvocation()
  or
  inv = DataFlow::moduleMember("pg", ["Client", "Pool"]).getAnInvocation()
  or
  inv = DataFlow::moduleMember("mssql", "ConnectionPool").getAnInvocation()
}

predicate hardcoded(Expr e, string msg) {
  // session secret
  exists(DataFlow::CallNode c, StringLiteral s |
    c = DataFlow::moduleImport(["express-session", "cookie-session"]).getACall() and
    s = c.getOptionArgument(0, "secret").asExpr() and
    not isPlaceholder(s.getValue()) and
    e = s and
    msg = "Hard-coded session secret."
  )
  or
  // database client configuration
  exists(DataFlow::InvokeNode inv, StringLiteral s |
    dbConfigCall(inv) and
    s = inv.getOptionArgument(0, "password").asExpr() and
    not isPlaceholder(s.getValue()) and
    e = s and
    msg = "Hard-coded database password."
  )
  or
  // account seeded with literal username and password
  exists(NewExpr ne, ObjectExpr o, Property up, Property pp, StringLiteral s |
    o = ne.getArgument(0) and
    pp = o.getPropertyByName("password") and
    up = o.getAProperty() and
    up.getName() = ["username", "email", "user", "login"] and
    up.getInit() instanceof StringLiteral and
    s = pp.getInit() and
    not isPlaceholder(s.getValue()) and
    e = s and
    msg = "Hard-coded account password."
  )
  or
  // secret-named variable initialised with a literal token and written to a console log
  exists(Variable v, VariableDeclarator d, DataFlow::CallNode log, Expr arg, VarAccess va, StringLiteral s |
    d.getBindingPattern() = v.getADeclaration() and
    v.getName().regexpMatch("(?i).*(secret|token|passw(or)?d|pwd|api_?key).*") and
    s = d.getInit() and
    s.getValue().regexpMatch("[A-Za-z0-9_+/=.-]{12,}") and
    not isPlaceholder(s.getValue()) and
    log = DataFlow::globalVarRef("console").getAMemberCall(["log", "info", "debug", "warn", "error"]) and
    arg = log.getAnArgument().asExpr() and
    va = arg.getAChildExpr*() and
    va.getVariable() = v and
    e = s and
    msg = "Hard-coded secret that is also written to a log."
  )
}

from Expr e, string msg
where hardcoded(e, msg)
select e, msg
