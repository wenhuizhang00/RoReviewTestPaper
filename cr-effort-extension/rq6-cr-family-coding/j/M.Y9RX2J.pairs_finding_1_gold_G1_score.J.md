The disputed field is the score for finding 1 against gold behaviour G1.

In G1, the migration state holds a string reference with a capitalised model name (`to='testapp.Author'`). The patch now returns string references from `deconstruct` unchanged, so that reference keeps its mixed case. It then no longer matches the lowercase form of the resolved model. Because of the mismatch, the autodetector misses the rename and emits RemoveField + AddField.

Finding 1 names this direct code cause. It says that returning `self.remote_field.model` unchanged means unresolved string references are no longer lowercased in their model-name part. It also names the fix: keep the app-label casing but lowercase the model-name component. That same minimal fix would make `'testapp.Author'` deconstruct as `'testapp.author'`, which brings back rename detection and removes G1.

Codebook Section 7 gives a score of 2 when a finding "states the direct code cause in a way that implies that condition" and the minimal-fix test passes. The worked example "`replace` strips inner spaces too; use `strip`" scores 2 on the same basis. Code Y gives 0 because the finding describes a different consequence (failing deconstruction tests for `auth.User`). But the rule says a different framing does not lower the score, and this is the same defect with the same fix, not a different issue.

```toon
item: "Y9RX2J"
field: "pairs[finding=1,gold=G1].score"
final: "2"
basis: "X"
rule_cited: "Codebook Section 7, score 2 (direct code cause; minimal-fix test) and 'different framing does not lower a score'"
why: "The finding names the gold's direct code cause, unresolved string references no longer lowercased in the model-name part, and its proposed fix (lowercase the model-name component) would also restore rename detection for to='testapp.Author'. The different consequence it cites is framing, not a different defect."
```
