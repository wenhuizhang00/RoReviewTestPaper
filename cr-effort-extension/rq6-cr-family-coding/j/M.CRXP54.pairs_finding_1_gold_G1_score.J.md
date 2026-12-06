Adjudication for item CRXP54, field pairs[finding=1,gold=G1].score.

G1 has two parts. A wrapped boolean is grouped by its raw column, and the wrapped expression loses its output_field. The regression is shown by a wrapped Subquery or Exists. Finding 1 names the direct code cause: get_group_by_cols returns the inner expression's group-by columns, so ExpressionWrapper is unwrapped. It also states one of the outcomes G1 names, that the output_field is dropped. The finding then gives a concrete crash that follows from this.

Codebook Section 7 gives a 2 when a finding "states the direct code cause in a way that implies that condition". Its test is whether the minimal fix for the finding would also remove the gold behaviour. The minimal fix for finding 1 is to stop unwrapping, so that the wrapper itself stays in GROUP BY for non-constant expressions. That fix also removes the raw-column grouping and the phantom row from the Subquery or Exists case. The finding's example inputs differ from G1's trigger, but Section 7 says different framing does not lower a score. A 1 fits only when the consequence is missing or wrong. Here the consequence is stated, and it is one that G1 itself lists, so a 1 does not still fit and the lower-score tie rule does not apply.

```toon
item: "CRXP54"
field: "pairs[finding=1,gold=G1].score"
final: "2"
basis: "Y"
rule_cited: "Codebook Section 7, score 2 (direct code cause; minimal-fix test) and 'Different wording, line numbers or framing do not lower a score'"
why: "Finding 1 names the direct code cause, unwrapping ExpressionWrapper so that output_field is lost, and that loss is part of G1. The minimal fix for the finding, keeping the wrapper in GROUP BY, also removes G1's raw-column grouping and phantom-row behaviour."
```
