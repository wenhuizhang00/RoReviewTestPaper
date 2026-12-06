Adjudication for item QP24H5, field pairs[finding=1,gold=G1].score.

G1's defect is that `__copy__` gives every copy a new `creation_counter`. As a result, inherited abstract-base fields sort after the child's fields and positional arguments land in the wrong fields.

Finding 1 names exactly that code cause: assigning a new `creation_counter` to every copied field. It then reports a different but true consequence of the same cause, which is that copies no longer compare equal to their originals.

Codebook Section 7 gives a score of 2 when a finding "states the direct code cause in a way that implies that condition". The test is whether the minimal fix that resolves the finding would also remove the gold behaviour. Here the minimal fix for the finding is to stop reassigning `creation_counter` in `__copy__`. That also restores the original field ordering, so it removes G1. The worked example "`replace` strips inner spaces too; use `strip`" scores 2 on the direct code cause alone, without stating the gold's outcome.

The matching rule also says framing differences do not lower a score. The rule that gives 1 ("right code region, but the consequence is missing or wrong") is for a finding that points at the region without identifying the faulty operation. The rule that gives 0 for "same location, different issue" is for a different defect at the same place. Neither applies here: the finding names the same faulty operation, and its stated consequence is a real effect of that operation. Since the minimal-fix test is met cleanly, 2 is the code that fits, and the lower-score tie rule does not apply.

```toon
item: "QP24H5"
field: "pairs[finding=1,gold=G1].score"
final: "2"
basis: "X"
rule_cited: "Codebook Section 7, score 2 (direct code cause; minimal-fix test) and the matching rule that framing differences do not lower a score"
why: "The finding names the gold's direct code cause, a new creation_counter for every copied field, and the minimal fix for it (not reassigning the counter in __copy__) also removes G1's misordering. Reporting a different true consequence of the same cause is a framing difference, not a wrong consequence or a different issue."
```
