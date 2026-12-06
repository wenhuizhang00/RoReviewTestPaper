Finding 1 states the gold's exact condition and code region. It names BaseInlineFormSet.add_fields with a non-pk alternate-key to_field that has a default, and it reports the patch's actual outcome: the default is no longer nulled, so the parent alternate-key initial is a UUID instead of None. It does not score 2. The finding treats this outcome as correct, and its minimal fix (updating the test) would leave the gold behaviour in place, so the Section 7 test for 2 fails.

Section 7 gives 1 when the finding has "the right condition or the right code region, but the consequence is missing or wrong". That fits this case: the finding has the right condition and region, but it judges the consequence wrongly, calling desired behaviour what is actually the defect. A score of 0 is the residual category ("anything else"). It covers same-location-different-issue and claims about a different defect. This finding does not describe a different behaviour. It describes the gold's own behaviour and misjudges it, which the score-1 rule names explicitly. So the more specific rule applies, and the "two scores still fit" tie-break does not come into play.

```toon
item: "763MCQ"
field: "pairs[finding=1,gold=G1].score"
final: "1"
basis: "X"
rule_cited: "Codebook Section 7, score 1 (right condition or code region, consequence missing or wrong)"
why: "The finding states the gold's trigger and code region (non-pk alternate-key default no longer nulled, so the initial is not None) but treats that outcome as correct, which is a wrong consequence; its fix would not remove the gold behaviour, so 2 is out, and 0 is only the residual category for a different issue."
```
