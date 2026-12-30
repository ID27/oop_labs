## Part 1

**Question 1.** The rule was added in two classes. With exchange and doctoral copies, it would require four edits.

## Part 2

**Prediction 1.** `true true true`; then `Awa (S-001): 18 credits` and `Fatou (G-001): 15 credits`.

**Question 2.** `super` must be called before accessing `this` in the constructor of a derived class.

**Prediction 2.** No; JavaScript raises a `ReferenceError` when `this` is used before `super()`.

**Question 3.** The base constructor initializes the inherited part of the object; `this` is unavailable until it returns.

**Question 4.** `name` is private to `Student`, so subclass code cannot access it directly.

## Part 3

**Question 5.** The compiler reports that `describ` cannot have `override` because it is not declared in `Student` and suggests removing the modifier.

**Prediction 3.** `fatou.describe()` runs the inherited method and omits the advisor.

**Question 6.** `override` catches misspelled methods that would otherwise silently become new methods.

**Prediction 4.** `true true false` and `false false`.

**Question 7.** It calls `GraduateStudent.getCreditLimit()` because method dispatch uses the actual object.

**Question 8.** The whole-number rule appears once in `Student`, compared with two copied places earlier.

**Prediction 5.** Yes; `fatou.describe()` dispatches to the graduate override.

## Part 4

**Prediction 6.** The inherited calls have no red underline. Counts become 5, then 0.

**Question 9.** Direct `add()` allows duplicates and overfilling, and `clear()` removes enrollments without course control. Both are public methods inherited by `Course`.

**Question 10.** `Property 'add' does not exist on type 'Course'.`

**Prediction 7.** Node stops with `TypeError: oop.add is not a function`.

**Question 11.** With composition, `add()` belongs only to the private `StudentList`; there is no `Course.add()` at runtime.

## Part 5

**Prediction 8.** `false`, then `true`.

**Question 12.** `AlwaysOpenCourse` breaks the promise that `closeRegistration()` closes registration, so it is the faulty class.

**Question 13.** `super.enroll()` applies the base duplicate, capacity, and closed-registration rules, and keeps those rules in one place.

**Question 14.** `enroll()` already returns `false` for disallowed registrations; the lab adds another reason. `closeRegistration()` promises a state change that `AlwaysOpenCourse` refuses to make.

## Part 6

| Design | Is-a? | Substitutable? | Stable? | Verdict |
|---|---|---|---|---|
| `GraduateStudent extends Student` | Yes | Yes | Yes | Keep inheritance. |
| `Course extends StudentList` | No | No | No | Use composition. |
| `AlwaysOpenCourse extends Course` | Yes | No | No | Reject this subclass. |
| `LabCourse extends Course` | Yes | Yes | Yes | Keep inheritance. |

**Question 15.** The teaching-assistant role is temporary, so the stability test fails. Keep the student as a `Student` and model the teaching-assistant assignment as a separate role or object.
