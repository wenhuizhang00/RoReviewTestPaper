The finding and G1 sit in the same code region, the exclusivity check that the patch adds to `call_command`, and both end in a spurious "Cannot specify both ..." CommandError. They describe different issues, though. The finding's trigger is a single keyword argument whose dest is shared by several actions (showmigrations `format='plan'`), and it puts the cause in matching by dest. G1's trigger is two distinct options of a non-required group, both passed as keyword arguments, and its cause is that exclusivity is enforced for every group, not only required ones.

The minimal fix for the finding would be to count actions by distinct dest, or by the keyword actually passed. That fix still raises on `alpha="A", beta="B"`, so it does not remove G1, and a score of 2 is ruled out. Section 7 sends "the same location with a different issue" to 0. A score of 1 needs the right condition or right region with a missing or wrong consequence, or a generic claim that covers the gold. This finding is a specific claim about a different condition, so it is not a generic claim covering G1. Even if 1 were arguable, the rule that two fitting scores take the lower one also gives 0.

```toon
item: "DQ9B5C"
field: "pairs[finding=1,gold=G1].score"
final: "0"
basis: "Y"
rule_cited: "Codebook Section 7, score 0 (same location, different issue) and minimal-fix test; lower-score rule"
why: "The finding blames a shared-dest match on a single kwarg, and fixing that would not stop the patch raising when two distinct options of a non-required group are passed, so it is a different issue at the same location. Section 7 scores that 0, and the lower-score rule also gives 0 if 1 seemed arguable."
```
