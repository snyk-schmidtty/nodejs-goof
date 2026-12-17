/**
 * @name Mass assignment of privileged field from user input
 * @description Copying a request-controlled value into a privileged property (such as a role or admin flag) of an object that is then persisted lets clients escalate privileges. Assign privileged fields server-side or copy only an allow-list of safe fields, and validate values.
 * @kind path-problem
 * @problem.severity error
 * @security-severity 8.1
 * @precision medium
 * @id ouroborosast/mass-assignment-privileged-field
 * @tags security
 *       external/cwe/cwe-915
 */

import javascript
import DataFlow

bindingset[p]
predicate privilegedName(string p) {
  p.regexpMatch("(?i)(role|roles|is_?admin|admin|permissions?|is_?staff|is_?superuser|privileges?|access_?level)")
}

predicate persistenceCall(DataFlow::CallNode call) {
  call.getCalleeName() in [
      "save", "create", "insert", "insertOne", "insertMany", "update", "updateOne", "updateMany",
      "findOneAndUpdate", "upsert", "bulkCreate", "build"
    ]
}

module Config implements DataFlow::ConfigSig {
  predicate isSource(DataFlow::Node source) { source instanceof RemoteFlowSource }

  predicate isSink(DataFlow::Node sink) {
    exists(DataFlow::SourceNode obj, string p |
      obj.hasPropertyWrite(p, sink) and
      privilegedName(p)
    )
  }
}

module Flow = TaintTracking::Global<Config>;

import Flow::PathGraph

from
  Flow::PathNode source, Flow::PathNode sink, DataFlow::SourceNode obj, string p,
  DataFlow::CallNode call, DataFlow::Node arg
where
  Flow::flowPath(source, sink) and
  obj.hasPropertyWrite(p, sink.getNode()) and
  privilegedName(p) and
  persistenceCall(call) and
  arg = call.getAnArgument() and
  arg.getALocalSource() = obj
select sink.getNode(), source, sink,
  "Privileged field '" + p + "' is set from a $@ and the object is persisted without an allow-list.",
  source.getNode(), "user-controlled value"
