Finding 1 names the direct code cause of G1: the patch removes `.lower()` from the string-reference branch of `ForeignObject.deconstruct`, so a string reference with capitals, such as the state-stored `'testapp.Author'`, is no longer normalized. That is exactly G1's trigger. Section 7 scores 2 when a finding "states the direct code cause in a way that implies that condition". Its test is whether the minimal fix for the finding would also remove the gold behaviour. Here it would: restoring the lowercasing in that branch makes the stored reference compare equal again, so the rename is detected as `RenameField` rather than `RemoveField` + `AddField`.

The finding illustrates the effect through the field_deconstruction tests rather than the rename outcome. That is a difference of framing, and Section 7 says framing does not lower a score. It is not a different issue at the same location. The worked example "`replace` strips inner spaces too; use `strip`", scored 2, is the same pattern: a code cause stated without the gold's exact outcome.

```toon
item: "YKRWYT"
field: "pairs[finding=1,gold=G1].score"
final: "2"
basis: "X"
rule_cited: "Section 7, score 2 (direct code cause; minimal-fix test) and 'different framing does not lower a score'"
why: "Finding 1 names the removed lowercasing of string references with capitals, the direct cause of G1, and restoring it would also remove the lost rename detection. Framing the finding through deconstruct tests does not lower the score."
```
