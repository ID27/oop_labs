## Step 1

```mermaid
classDiagram
    class Restaurant {
        -name: string
        -address: string
        +getName() string
    }
```

## Step 4

| Line | Red underline and symbol | Error message |
|---|---|---|
| (a) | Yes; `<<abstract>>` on `MenuItem` | Cannot create an instance of an abstract class. |
| (b) | Yes; `#` on `category()` | Property 'category' is protected and only accessible within class 'MenuItem' and its subclasses. |
| (c) | Yes; `-` on `name` | Property 'name' is private and only accessible within class 'Customer'. |

## Step 5

(a) Yes; `0..*` at the `Order` end. (b) No; `1` at the `Customer` end. (c) Yes; `0..*` at the `OrderLine` end. (d) No; `1` at the `MenuItem` end.

## Step 6

The quantity and price of each item in an order need a place to live; repeating an item in a list is an awkward substitute and cannot hold line-specific information.

## Step 7

An order creates and owns its order lines, while menu items exist independently and may be referenced by many lines.

## Step 8

(a) No. The association can be implemented from the `Order` side; a `Customer` does not need to store every order.

(b) The diagram is wrong for the current code because the constructor creates an empty order. Change the multiplicity at the `OrderLine` end to `0..*`.

## Step 10

Prediction: `Moussa`, then `undefined Moussa Médina`. The courier survives removal from one zone and addition to another, so the zone does not own its lifetime.

## Part B diagram

```mermaid
classDiagram
    class Trackable {
        <<interface>>
        +location() string
    }
    class Courier {
        -name: string
        -position: string
        +getName() string
        +moveTo(place: string) void
        +location() string
    }
    class DeliveryBike {
        -plate: string
        -gpsFix: string
        +location() string
    }
    class DeliveryZone {
        -name: string
        -couriers: Courier[]
        +getName() string
        +addCourier(courier: Courier) void
        +removeCourier(courier: Courier) boolean
        +firstAvailable() Courier
    }
    class Dispatcher {
        +assign(orderRef: string, zone: DeliveryZone) string
    }
    Trackable <|.. Courier
    Trackable <|.. DeliveryBike
    DeliveryZone "0..*" o-- "0..*" Courier : has
    Dispatcher ..> DeliveryZone : uses
    Dispatcher ..> Courier : uses
```

## Step 11

A solid association would require `Dispatcher` to keep a `DeliveryZone` reference in a field.

## Step 12

| Relationship | Line in `dispatch.ts` | Code |
|---|---:|---|
| `Courier` realizes `Trackable` | 5 | `class Courier implements Trackable {` |
| `DeliveryBike` realizes `Trackable` | 17 | `class DeliveryBike implements Trackable {` |
| `DeliveryZone` aggregates `Courier` | 29 | `private couriers: Courier[] = [];` |
| `Dispatcher` depends on `DeliveryZone` | 43 | `assign(orderRef: string, zone: DeliveryZone): string \| undefined {` |
| `Dispatcher` depends on `Courier` | 44 | `const courier = zone.firstAvailable();` |

## Step 13

Prediction: `6500 5000`, then `26500 25000`. Both orders contain the same `OrderLine` object, so changing it through Awa's order changes Fatou's total too.

## Step 14

Each line belongs to one order is now false. `getLines()` hands a mutable part out; `addExistingLine()` lets another order take the same part in.

## Step 15

The repaired code prints `6500 6500`, `true false`, and `26500 6500`.

## Step 16

The is-a test fails first: delivering an order does not make a courier a customer. Use separate classes with an association if the business requires a link between them.

## Step 17

```mermaid
classDiagram
    PromoCalculator ..> Order : uses
    Menu "1" *-- "1..*" MenuSection : contains
    MenuSection "0..*" o-- "0..*" MenuItem : lists
    Restaurant "0..*" -- "0..*" Courier : works with
```

| # | Relationship | Reason |
|---|---|---|
| 1 | Dependency | The calculator reads an order without keeping it. |
| 2 | Composition | The menu creates its sections, which have no independent meaning. |
| 3 | Aggregation | Menu items can appear in multiple sections. |
| 4 | Association | Restaurants and couriers work together and neither owns the other. |

## Part E — first draft

```mermaid
classDiagram
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
    }
    class Minibus
    class Taxi {
        -farePerKilometre: number
    }
    class Route {
        -name: string
        -stops: Stop[]
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +calculate(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : driven by
    Trip "0..*" --> "1" Vehicle : uses
    Trip "0..*" --> "1" Route : follows
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

## Part E — final

```mermaid
classDiagram
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus
    class Taxi {
        -farePerKilometre: number
    }
    class Route {
        -name: string
        -stops: Stop[]
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +calculate(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : driven by
    Trip "0..*" --> "1" Vehicle : uses
    Trip "0..*" --> "1" Route : follows
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

| Classes | Relationship | Requirement |
|---|---|---|
| Vehicle, Minibus | Generalization | Each vehicle is either a minibus or taxi. |
| Vehicle, Taxi | Generalization | Each vehicle is either a minibus or taxi. |
| Vehicle, Insurable | Realization | Vehicles report insurance expiry. |
| Driver, Insurable | Realization | Drivers report insurance expiry. |
| Minibus, Route | Association | A minibus serves one fixed route. |
| Trip, Driver | Association | A trip records its driver. |
| Trip, Vehicle | Association | A trip records its vehicle. |
| Trip, Route | Association | A trip records its route. |
| Trip, Ticket | Composition | A ticket belongs to one trip and means nothing without it. |
| Route, Stop | Aggregation | A route has ordered stops and the same stop serves several routes. |
| FareCalculator, Route | Dependency | It computes from a route and keeps nothing. |

(a) Route–Stop was hardest: stops are shared, so aggregation expresses their independent lifetime. (b) I added the `insuranceExpiry()` operation to `Vehicle` and `Driver` after checking the interface contract. The relationships stayed the same.
