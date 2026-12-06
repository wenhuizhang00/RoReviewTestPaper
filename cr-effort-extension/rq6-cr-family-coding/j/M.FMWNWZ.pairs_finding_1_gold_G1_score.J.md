Adjudication for item FMWNWZ, field pairs[finding=1,gold=G1].score

G1 bundles one defect with several parts. A wrapped boolean groups by the raw column, and the wrapped expression loses its output_field. G1's stated regression is shown by an input: grouping by a wrapped Subquery or Exists when no rows match returns a phantom row under the candidate patch.

Finding 1 names only the output_field loss. It is the right code region, and that part of G1 is correct. Its consequence is different, though: it says a FieldError is raised in SQLCompiler.get_group_by() for mixed-type inner expressions. It does not state G1's trigger (a wrapped boolean, or a wrapped Subquery or Exists with no matching rows), and it does not state G1's wrong outcome (grouping by the raw column, or a phantom row).

Apply the Section 7 test for a score of 2. The minimal fix for finding 1 would restore output_field on the delegated expression. That fix would not stop a wrapped Q predicate from grouping by its leaf columns. It also would not stop a correlated Subquery or Exists from grouping by outer columns when alias is dropped. Those are the mechanisms behind G1's phantom-row outcome, and the review addresses them in findings 2 and 3, not in finding 1. So finding 1's fix would not remove the gold behaviour, and a score of 2 is not supported.

Section 7 defines 1 as "the right condition or the right code region, but the consequence is missing or wrong". That definition fits finding 1, so code X is correct.

```toon
item: "FMWNWZ"
field: "pairs[finding=1,gold=G1].score"
final: "1"
basis: "X"
rule_cited: "Codebook Section 7, right-reason scale (score 2 minimal-fix test; score 1 right region, wrong consequence)"
why: "Finding 1 names only G1's lost output_field and gives a FieldError consequence, not G1's raw-column grouping or phantom-row outcome. Its minimal fix would not remove the wrapped-boolean or Subquery/Exists behaviour, so it is partial (1), not same issue (2)."
```
