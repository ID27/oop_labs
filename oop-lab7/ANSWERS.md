## Step 1

(a) `User` is the human actor. (b) Returns are messages 3, 5, and 7. (c) `Wallet.withdraw()` is message 2 and `Wallet.deposit()` is message 4. (d) The transfer object exists only after its creation message. (e) The service coordinates two wallets and the record of the transfer.

## Step 3

Prediction: `Moussa → Awa: 50000 FCFA`, then `65000 8000`. Awa receives money despite Moussa's failed withdrawal. The missing scenario is insufficient funds, decided by `withdraw()`'s return.

## Step 4

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: TransferService
    participant From as from: Wallet
    participant To as to: Wallet
    User->>S: transfer(from, to, 5000)
    S->>From: withdraw(5000)
    From-->>S: accepted?
    alt withdrawal accepted
        S->>To: deposit(5000)
        To-->>S: true
        create participant T as transfer: Transfer
        S->>T: new Transfer(from, to, 5000)
        S-->>User: transfer
    else withdrawal refused
        S-->>User: undefined
    end
```

Changing the method's return type makes `t1` and `t2` possibly `undefined`, so calling `describe()` directly is rejected. Optional chaining fixes both calls.

## Step 5

Prediction: `Awa → Moussa: 5000 FCFA`, `15000 8000`, `undefined`, `65000 8000`. The rewritten method calls `deposit` first, then `withdraw`, then checks the two results, then creates a transfer on success. The deposit moved ahead of the withdrawal and restores the unearned credit from Step 3.

## Step 6

Prediction: `2 1000`, `Water true`, `Electricity false`, `Internet true`.

```mermaid
sequenceDiagram
    actor User
    participant P as payer: BillPayer
    participant W as wallet: Wallet
    participant B as bill: Bill
    User->>P: payAll(wallet, bills)
    loop for each bill
        P->>B: getAmount()
        B-->>P: amount
        P->>W: withdraw(amount)
        W-->>P: accepted?
        opt withdrawal accepted
            P->>B: markPaid()
        end
    end
    P-->>User: count
```

(a) `opt` fits because the failed withdrawal has no additional messages. (b) `markPaid()` returns `void`, so its value is not used.

## Step 7

| Diagram | Message | Receiver | Method |
|---|---|---|---|
| Step 4 | `withdraw(5000)` | `Wallet` | `withdraw(amount: number): boolean` |
| Step 4 | `deposit(5000)` | `Wallet` | `deposit(amount: number): boolean` |
| Step 4 | `new Transfer(from, to, 5000)` | `Transfer` | `constructor(from: Wallet, to: Wallet, amount: number)` |
| Step 6 | `getAmount()` | `Bill` | `getAmount(): number` |
| Step 6 | `withdraw(amount)` | `Wallet` | `withdraw(amount: number): boolean` |
| Step 6 | `markPaid()` | `Bill` | `markPaid(): void` |

```mermaid
classDiagram
    class Wallet {
        +withdraw(amount: number) boolean
        +deposit(amount: number) boolean
    }
    class Transfer {
        +Transfer(from: Wallet, to: Wallet, amount: number)
    }
    class TransferService {
        +transfer(from: Wallet, to: Wallet, amount: number) Transfer
    }
    class Bill {
        +getAmount() number
        +markPaid() void
    }
    class BillPayer {
        +payAll(wallet: Wallet, bills: Bill[]) number
    }
    Transfer "0..*" --> "1" Wallet : from
    Transfer "0..*" --> "1" Wallet : to
    TransferService ..> Wallet : uses
    TransferService ..> Transfer : creates
    BillPayer ..> Wallet : uses
    BillPayer ..> Bill : uses
```

## Part C — first draft

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent closed
        S-->>User: undefined
    else agent open
        S->>F: calculateFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: accepted?
        alt wallet refuses
            S-->>User: undefined
        else wallet accepts
            S->>A: receive(amount)
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            opt amount at least 100000
                S-)N: sendAlert(customer, amount)
            end
            S-->>User: receipt
        end
    end
```

## Part C — final

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent closed
        S-->>User: undefined
    else agent open
        S->>F: calculateFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: accepted?
        alt wallet refuses
            S-->>User: undefined
        else wallet accepts
            S->>A: receive(amount)
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            opt amount at least 100000
                S-)N: sendAlert(customer, amount)
            end
            S-->>User: receipt
        end
    end
```

(a) The draft already matched the implementation. I checked the order of the open check, fee calculation, withdrawal, float update, receipt creation, and alert.

(b)

```mermaid
classDiagram
    class CashOutService {
        -fees: FeePolicy
        -notifier: Notifier
        +cashOut(customer: Wallet, agent: Agent, amount: number) Receipt
    }
    class Agent {
        +isOpen() boolean
        +receive(amount: number) void
    }
    class FeePolicy {
        +calculateFee(amount: number) number
    }
    class Wallet {
        +withdraw(amount: number) boolean
    }
    class Notifier {
        +sendAlert(customer: Wallet, amount: number) void
    }
    class Receipt {
        +Receipt(customer: Wallet, agent: Agent, amount: number, fee: number)
    }
    CashOutService --> FeePolicy : keeps
    CashOutService --> Notifier : keeps
    CashOutService ..> Agent : uses
    CashOutService ..> Wallet : uses
    CashOutService ..> Receipt : creates
```

(c) The last message is `customer.withdraw(50500)`, which returns `false`.
