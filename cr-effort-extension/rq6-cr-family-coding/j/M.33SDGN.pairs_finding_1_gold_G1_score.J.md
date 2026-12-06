Finding 1 and G1 both point at the same exclusivity check, and both produce a spurious "Cannot specify both" error. The underlying defects differ, though. The finding blames the failure on one destination (dest) shared by several store_const actions that are counted without deduplication. G1 blames it on exclusivity being enforced for every group, including non-required ones, when two distinct options with distinct dests are passed. The minimal fix for the finding is to deduplicate dests, and that fix leaves G1 unchanged, because alpha and beta have different dests and would still raise. So the score-2 test fails.

Section 7 scores "the same location with a different issue, and true claims about a different defect" as 0. Score 1 needs the right condition or region with a missing or wrong consequence, or a generic claim that covers the gold. This finding is neither. It names a specific, different cause, and it never states or implies the gold's trigger: two distinct options in a non-required group. If 1 were still thought to fit, Section 7's tie rule would require the lower score anyway.

```toon
item: "33SDGN"
field: "pairs[finding=1,gold=G1].score"
final: "0"
basis: "X"
rule_cited: "Codebook Section 7, score 0 (same location, different issue) and minimal-fix test; lower-score tie rule"
why: "The finding claims shared-dest actions are not deduplicated, and deduplicating dests would not stop the error for two distinct options in a non-required group, so it is the same location with a different issue. It never states or implies G1's trigger, so partial credit does not apply."
```
