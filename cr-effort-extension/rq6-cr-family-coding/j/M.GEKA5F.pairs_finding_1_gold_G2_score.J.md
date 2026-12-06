Finding 1's second claim states G2's trigger: a `ForeignKey(..., to_field=...)` `__in` lookup whose RHS has `.annotate()` or `.alias()`. It also states G2's wrong outcome: the subquery selects `"pk"` instead of the non-PK target field. Section 7 scores 2 when a finding "states the gold's triggering condition ... and its wrong outcome", and the alternative route via the direct code cause is needed only when that is absent. Its explanation of the mechanism (In overwriting a target that RelatedIn set, rather than RelatedIn never recognising the RHS) is framing, and "different wording ... or framing do not lower a score". A score of 1 requires a missing or wrong consequence, and here the consequence is exactly G2's. A minimal fix that makes such a lookup select the target field instead of pk would remove G2's behaviour.

```toon
item: "GEKA5F"
field: "pairs[finding=1,gold=G2].score"
final: "2"
basis: "X"
rule_cited: "Codebook Section 7, score 2 (states trigger and wrong outcome); framing does not lower a score"
why: "Finding 1 states G2's trigger (to_field FK __in with annotate/alias on the RHS) and its wrong outcome (pk selected instead of the target field), which meets the first route to a 2. The different mechanism it gives is framing, and the consequence is not missing or wrong, so the codebook gives no basis for a 1."
```
