## Part 1

**Question 1.** No; with one course and one simple operation, the procedural version is clear enough.

## Part 2

**Prediction 1.** Enrolling in the third course fails during execution because its student list was never created.

**Question 2.** `enrolledStudents[courseIndex].length` throws a `TypeError` inside `enroll(2, "Ibrahima")`. The code runs without a type warning about the missing parallel entries.

**Prediction 2.** The capacity check sees `0 >= -100` and returns without enrolling; no error is raised.

**Question 3.** I would search for writes to `capacities` and trace the first point where the value becomes negative. A failing test or logged state at course creation and enrollment would narrow the path.

## Part 3

**Question 4.** They can violate the capacity invariant because they add students without checking available seats.

| Function | Edited? | Why |
|---|---|---|
| `addCourse` | Yes | Initialize registration as open. |
| `enroll` | Yes | Reject a closed course. |
| `importEnrollment` | Yes | Reject an import into a closed course. |
| `transferStudent` | Yes | Reject a transfer into a closed course. |
| `withdraw` | No | Removing a student remains allowed. |
| `printCourse` | No | Displaying a course does not register anyone. |

**Question 5.** Four existing functions were edited; `closeRegistration` was added.

**Question 6.** A transfer into a closed course is refused. That policy is recorded in `transferStudent` and in the table above.

## Part 4

**Prediction 3.** No. Each `Course` instance owns a separate student array.

**Question 7.** One existing method, `enroll`, was edited; `closeRegistration` was added. The class keeps enrollment rules at one entry point.

## Part 5

**Question 8.** Encapsulation is missing: the fields need private access so callers cannot change them directly.
