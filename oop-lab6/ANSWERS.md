## Exercise 1

(a) Returns: 3, 5, and 7.

(b) `Course.removeStudent(student)` is message 2 and `Course.getCredits()` is message 4. `UndergraduateStudent.removeCredits(6)` is message 6.

(c) As drawn, the service still fetches 6 credits and removes them. An `opt` guarded by `student removed` should contain messages 4–6.

## Exercise 2

```mermaid
sequenceDiagram
    participant S as service: EnrollmentService
    participant P as printer: Printer
    create participant E as enrollment: Enrollment
    S->>E: new Enrollment(student, course)
    S-)P: printConfirmation(enrollment)
```

(a) Its lifeline begins when it is created.

(b) Message 2 uses a solid line with an open asynchronous arrowhead.

## Exercise 3

```mermaid
sequenceDiagram
    participant S as service: EnrollmentService
    participant C as course: Course
    participant L as lab: LabSession
    S->>C: hasLab()
    C-->>S: has lab?
    opt course has a lab
        S->>L: reserveBench(student)
    end
```

## Exercise 4

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    participant W as waitlist: Waitlist
    User->>S: enroll(student, course)
    S->>C: hasSeatLeft()
    C-->>S: seat left?
    alt seat left
        S->>C: addStudent(student)
        S-->>User: "enrolled"
    else no seat left
        S->>W: add(student)
        S-->>User: "waitlisted"
    end
```

## Exercise 5

```mermaid
sequenceDiagram
    participant T as transcript: Transcript
    participant E as enrollment: Enrollment
    loop for each enrollment
        T->>E: getGrade()
        E-->>T: grade
        T->>E: getCredits()
        E-->>T: credits
    end
```

## Exercise 6

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    participant St as student: UndergraduateStudent
    User->>S: enroll(student, course)
    S->>C: getPrerequisite()
    C-->>S: prereq
    S->>St: hasPassed(prereq)
    St-->>S: passed?
    break prerequisite not passed
        S-->>User: "missing prerequisite"
    end
    S->>C: isOpen()
    C-->>S: open?
```

## Exercise 7

```mermaid
sequenceDiagram
    participant G as grades: GradeService
    participant S as student: Student
    participant A as advisor: Advisor
    par notify student
        G-)S: notify(grade)
    and notify advisor
        G-)A: notify(grade)
    end
```

## Exercise 8

| Sentence | Fragment |
|---|---|
| For each course in the student's list | `loop` |
| If the student asked for a printed timetable | `opt` |
| Card or bank transfer | `alt` |
| If registration is closed, refuse and stop | `break` |
| Email student and advisor at the same time | `par` |

## Exercise 9

```mermaid
sequenceDiagram
    actor Registrar
    participant S as service: WaitlistService
    participant C as course: Course
    participant W as waitlist: Waitlist
    Registrar->>S: promote(course, waitlist)
    S->>C: hasSeatLeft()
    C-->>S: seat left?
    alt no seat left
        S-->>Registrar: undefined
    else seat left
        S->>W: next()
        W-->>S: next?
        alt waitlist empty
            S-->>Registrar: undefined
        else next exists
            S->>C: addStudent(next)
            S-->>Registrar: next
        end
    end
```

## Exercise 10

```typescript
  enrollAll(student: Student, courses: Course[]): number {
    let accepted = 0;
    for (const course of courses) {
      if (course.isOpen()) {
        const credits = course.getCredits();
        if (student.addCredits(credits)) accepted++;
      }
    }
    return accepted;
  }
```

## Exercise 11

| # | Line of the diagram | What is wrong | Correction |
|---|---|---|---|
| 1 | `S->>E: new Enrollment(student, course)` | Enrollment is created before checking whether the course is open. | Move creation into the open branch after adding the student. |
| 2 | `C->>S: true` | A return uses a solid line. | `C-->>S: open?` |
| 3 | `S->>C: seats = seats - 1` | The service reaches into course state. | `S->>C: addStudent(student)` |

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    User->>S: enroll(student, course)
    S->>C: isOpen()
    C-->>S: open?
    alt course is open
        S->>C: addStudent(student)
        create participant E as enrollment: Enrollment
        S->>E: new Enrollment(student, course)
        S-->>User: enrollment
    else course is closed
        S-->>User: undefined
    end
```
