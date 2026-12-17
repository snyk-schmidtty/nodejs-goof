/**
 * @name Loop bound injection
 * @description Iterating over an object with a user-controlled .length
 *              property can cause indefinite looping.
 * @kind path-problem
 * @problem.severity warning
 * @security-severity 7.5
 * @id js/loop-bound-injection
 * @tags security
 *       external/cwe/cwe-834
 * @precision high
 */

import javascript
import semmle.javascript.security.dataflow.LoopBoundInjectionQuery
import LoopBoundInjectionFlow::PathGraph

/**
 * Holds if `v` is an SSA variable whose only definition is an explicit assignment
 * of a primitive string expression.
 */
predicate isPrimitiveStringSsa(SsaExplicitDefinition v) {
  isPrimitiveStringExpr(v.getRhsNode().asExpr())
}

/**
 * Holds if `e` always evaluates to a primitive string (so its `.length` is a real length
 * and cannot be spoofed by an attacker-supplied object).
 */
predicate isPrimitiveStringExpr(Expr e) {
  e.(CallExpr).getCallee().(GlobalVarAccess).getName() = "String" and
  e.(CallExpr).getNumArgument() = 1
  or
  e instanceof StringLiteral
  or
  isPrimitiveStringExpr(e.(ParExpr).getExpression())
  or
  isPrimitiveStringExpr(e.(ConditionalExpr).getConsequent()) and
  isPrimitiveStringExpr(e.(ConditionalExpr).getAlternate())
  or
  exists(SsaExplicitDefinition def |
    e = def.getVariable().getAUse() and
    isPrimitiveStringSsa(def)
  )
}

from LoopBoundInjectionFlow::PathNode source, LoopBoundInjectionFlow::PathNode sink
where
  LoopBoundInjectionFlow::flowPath(source, sink) and
  not isPrimitiveStringExpr(sink.getNode().asExpr())
select sink, source, sink,
  "Iteration over a user-controlled object with a potentially unbounded .length property from a $@.",
  source, "user-provided value"
