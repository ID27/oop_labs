## Part 1

**Prediction 1.** All three direct field changes run and succeed before the fields are private.

## Part 2

**Question 1.** `Property 'capacity' is private and only accessible within class 'Course'.` (`TS2341`)

## Part 3

**Prediction 2.** Node executes the code and all three bypasses succeed.

**Question 2.** Node strips TypeScript syntax and runs the JavaScript. TypeScript's `private` access check happens during type checking, which Node's direct TypeScript execution does not perform.

## Part 4

**Question 3.** The count is a computed value that cannot mutate the course. Returning the array would let callers push students around `enroll()`.

## Part 5

**Question 4.** The caller can bypass capacity, duplicate, and closed-registration rules by pushing into the exposed array. Every new rule would have to be copied into callers and kept in sync.

## Part 6

1. A book cannot be borrowed twice without being returned.
2. The `Book` decides whether borrowing succeeds.
3. It owns its title and borrowed status; both are private.
4. `borrow()` returns `false` if borrowed; `giveBack()` returns `false` if not borrowed.
5. `isBorrowed()` gives a read-only status; `getTitle()` gives the title.

**Prediction 3.** `true`, `false`, `true`, `false`.

**Question 5.** Assigning `book.borrowed = true` is rejected with `Property 'borrowed' is private and only accessible within class 'Book'.` (`TS2341`)
