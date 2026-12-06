The finding names the same code region and mechanism as G1: setting pk to None now sets `_state.adding`, so a primary key with a default forces an INSERT. But it states a different trigger and outcome: `save(force_update=True)` after `pk = None` silently inserts a second row. G1's trigger is resetting pk to None and then reassigning a saved pk, which ends in an IntegrityError. The finding never mentions reassigning the pk.

A score of 2 needs the finding to state G1's trigger, or to state the direct cause in a way that implies it, and the minimal fix for the finding must also remove G1. The smallest fix for the claim as written could be to make the forced-INSERT path respect `force_update`. That fix would leave G1's IntegrityError in place, so the minimal-fix test does not clearly pass. The finding has the right region and cause but a different consequence. That fits score 1, "right condition or the right code region, but the consequence is missing or wrong". Under Section 7, if 2 and 1 both still seemed to fit, the lower score would apply anyway.

```toon
item: "KA27GS"
field: "pairs[finding=1,gold=G1].score"
final: "1"
basis: "Y"
rule_cited: "Section 7 score 2 minimal-fix test vs score 1; tie rule gives lower score"
why: "The finding has the right cause and region (pk=None sets adding, so a pk default forces INSERT), but its trigger and outcome are force_update silently inserting, not reassigning a saved pk and getting IntegrityError. A minimal fix for the stated claim, making the forced INSERT respect force_update, would not remove G1, so 2 is not clearly met and the lower score applies."
```
