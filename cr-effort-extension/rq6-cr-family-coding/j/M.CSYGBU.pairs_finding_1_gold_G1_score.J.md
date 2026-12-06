The finding and G1 touch the same code region: the check that raises CommandError when more than one action in a mutually exclusive group is counted as provided. But the finding describes a different defect. Its trigger is a group whose options share one destination, so passing a single keyword (plan=True) is counted as supplying both --list and --plan. G1's trigger is two different keyword options with different destinations in a non-required group, which the official fix passes through but the patch rejects because it enforces exclusivity on every group.

The minimal fix for the finding is to identify provided actions by something other than destination alone. That fix would still raise when two genuinely distinct options from an optional group are both passed, so it would not remove G1. Section 7 scores "the same location with a different issue" as 0. The score of 1 for the right code region is meant for claims that name the region but leave the consequence missing or vague (for example "`replace` is risky here"). It does not cover a finding that states a specific, different defect. Code X is supported.

```toon
item: "CSYGBU"
field: "pairs[finding=1,gold=G1].score"
final: "0"
basis: "X"
rule_cited: "Codebook Section 7, score 0: same location with a different issue; minimal-fix test"
why: "The finding claims a shared-destination miscount, a different defect from G1's enforcement of exclusivity on non-required groups, and fixing it would leave G1 in place. Section 7 scores the same location with a different issue as 0, not 1."
```
