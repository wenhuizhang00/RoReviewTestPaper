Adjudication of the score for finding 1 against G1 in item 87GNGZ.

G1 says the following. The form field's queryset includes rows that the target model's default manager hides. The patch builds its pk subquery from the default manager, so those rows are dropped from the choices.

Finding 1 makes the same claim. It names the cause: "the new subquery is built from model._default_manager rather than qs". It names the trigger: a formfield queryset "containing objects excluded by a filtered default manager". It names the wrong outcome: "this code silently drops such objects". So Code X's reason, that the finding "states no consequence for hidden rows", does not match the text.

Codebook Section 7 gives a test for a score of 2: the minimal fix for the finding must also remove the gold behaviour. The finding's fix is to build the subquery from qs.complex_filter(limit_choices_to). The subquery would then come from the field's own queryset, which contains the hidden rows, so the inactive row would be kept and the gold behaviour would go away. The finding states both the trigger and the outcome and passes this test, so Section 7 gives 2. A score of 1 is meant for a finding whose consequence is missing or wrong, and that is not the case here.

```toon
item: "87GNGZ"
field: "pairs[finding=1,gold=G1].score"
final: "2"
basis: "Y"
rule_cited: "Codebook Section 7, score 2 (trigger and wrong outcome stated; minimal-fix test)"
why: "The finding says the subquery uses model._default_manager instead of qs, so objects that a filtered default manager excludes are silently dropped; that is G1's trigger, cause and outcome. Its proposed fix (subquery from qs) would keep the hidden row, so it passes the minimal-fix test."
```
