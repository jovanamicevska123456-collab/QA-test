# Test Cases: Transfer Funds

## Summary

| ID | Title | Status | Bug ID |
|---|---|---|---|
| TC-01 | Verify user has access only to his Accounts | passed |  |
| TC-02 | Own Accounts transfer with a valid whole amount | passed |  |
| TC-03 | Own Accounts transfer with a decimal amount | passed |  |
| TC-04 | Own Accounts transfer - opposite (From B to A) | passed |  |
| TC-05 | Own Account transfer - send 0 as amount | failed |  |
| TC-06 | Own Account transfer - smallest amount | passed |  |
| TC-07 | Own Account transfer - transfer the full balance | passed |  |
| TC-08 | Own Account transfer - above allowed balance | failed | Bug-01 |
| TC-09 | Own Account transfer - transfer without any amount (empty placeholder) | failed |  |
| TC-10 | Own Account transfer - negative amount | failed | Bug-02 |
| TC-11 | Own Account transfer - letters instead of numbers | failed |  |
| TC-12 | Own Account transfer - special characters | failed |  |
| TC-13 | Own Account transfer - same account | failed |  |

## TC-01: Verify user has access only to his Accounts

- **Preconditions:** User is logged in. User has active Accounts
- **Test data:** /
- **Status:** passed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview | Accounts overview successfully loaded |
| 2 | Check existing Accounts | Existing Accounts are correct and belong to the user |
| 3 | Open Transfer Funds | Transfer Funds opens, From and To have the main Account as a default |
| 4 | Click From dropdown | All accounts for the user are shown in the dropdown. Selection works |
| 5 | Click To dropdown | All accounts for the user are shown in the dropdown. Selection works |

## TC-02: Own Accounts transfer with a valid whole amount

- **Preconditions:** User is logged in. Accounts A and B exist. A has at least $100
- **Test data:** Amount: 80
- **Status:** passed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview, check balances for A and B | Accounts successfully shown. A has enough funds |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter the amount | Amount of $80 is shown in the placeholder |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Success message confirms successful transfer of funds |
| 6 | Open Accounts Overview | A has decreased and B has increased for the amount transferred |

## TC-03: Own Accounts transfer with a decimal amount

- **Preconditions:** User is logged in. Accounts A and B exist. A has at least $60
- **Test data:** Amount: 50.55
- **Status:** passed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview, check balances for A and B | Accounts successfully shown. A has enough funds |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter the amount | Amount of $50.55 is shown in the placeholder |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Success message confirms successful transfer of funds |
| 6 | Open Accounts Overview | A has decreased and B has increased for the amount transferred |

## TC-04: Own Accounts transfer - opposite (From B to A)

- **Preconditions:** User is logged in. Accounts A and B exist. B has at least $60
- **Test data:** Amount: 50.55
- **Status:** passed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview, check balances for A and B | Accounts successfully shown with enough funds |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter the amount | Amount of $50.55 is shown in the placeholder |
| 4 | Select B in From and A in To | Accounts for B and A are successfully selected from the dropdown |
| 5 | Click Transfer | Success message confirms successful transfer of funds |
| 6 | Open Accounts Overview | B has decreased and A has increased for the amount transferred |

## TC-05: Own Account transfer - send 0 as amount

- **Preconditions:** User is logged in. Accounts A and B exist
- **Test data:** Amount: 0
- **Status:** failed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview | Accounts successfully shown |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter the amount | Amount of $0 is shown in the placeholder |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Transfer shouldn't go through. Error message should appear for user - "Amount transferred should be above 0" |
| 6 | Open Accounts Overview | Balance for both Accounts is not changed |

## TC-06: Own Account transfer - smallest amount

- **Preconditions:** User is logged in. Accounts A and B exist. A has at least $1
- **Test data:** Amount: 0.1
- **Status:** passed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview, check balances for A and B | Accounts successfully shown. A has at least $1 |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter the amount | Amount of $0.1 is shown in the placeholder |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Success message confirms successful transfer of funds |
| 6 | Open Accounts Overview | A has decreased and B has increased for the amount transferred |

## TC-07: Own Account transfer - transfer the full balance

- **Preconditions:** User is logged in. Accounts A and B exist. Account A has balance >0
- **Test data:** Amount: all available funds for Account A
- **Status:** passed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview, check balance for A | Accounts successfully shown. A has >0 funds |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter the amount | Full amount (all funds) from A shown in the placeholder |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Success message confirms successful transfer of funds |
| 6 | Open Accounts Overview | A has $0 balance and B has increased for the amount transferred |

## TC-08: Own Account transfer - above allowed balance

- **Preconditions:** User is logged in. Accounts A and B exist. Account A has balance >0
- **Test data:** Amount: above available funds for Account A
- **Status:** failed
- **Bug ID:** Bug-01

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview, check balance for A | Accounts successfully shown. A has >0 funds |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter amount exceeding the total funds of A | Amount exceeding the funds of A shown in the placeholder |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Transfer shouldn't go through. Error should appear that the Account doesn't have enough funds |
| 6 | Open Accounts Overview | Balance for both Accounts is not changed |

## TC-09: Own Account transfer - transfer without any amount (empty placeholder)

- **Preconditions:** User is logged in. Account A and B exist
- **Test data:** Amount: no amount (empty placeholder)
- **Status:** failed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview | Accounts successfully shown. |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Leave amount placeholder empty | Placeholder left empty |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Transfer shouldn't go through.Warning message lets user know Amount placeholder is a required field |
| 6 | Open Accounts Overview | Balance for both Accounts is not changed |

## TC-10: Own Account transfer - negative amount

- **Preconditions:** User is logged in. Accounts A and B exist
- **Test data:** Amount: -100
- **Status:** failed
- **Bug ID:** Bug-02

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview | Accounts successfully shown. |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter the negative amount in the placeholder | Placeholder shows negative amount (-100) |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Transfer shouldn't go through.Field validation is triggered. Negative amount not allowed |
| 6 | Open Accounts Overview | Balance for both Accounts is not changed |

## TC-11: Own Account transfer - letters instead of numbers

- **Preconditions:** User is logged in. Accounts A and B exist
- **Test data:** Amount: letters
- **Status:** failed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview | Accounts successfully shown. |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter letters as amount in the placeholder | Placeholder shows letters in the placeholder |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Transfer shouldn't go through.Field validation is triggered. Only numbers allowed . |
| 6 | Open Accounts Overview | Balance for both Accounts is not changed |

## TC-12: Own Account transfer - special characters

- **Preconditions:** User is logged in. Accounts A and B exist
- **Test data:** Amount: special characters
- **Status:** failed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview | Accounts successfully shown. |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter special characters as amount in the placeholder | Placeholder shows special characters in the placeholder |
| 4 | Select A in From and B in To | Accounts for A and B are successfully selected from the dropdown |
| 5 | Click Transfer | Transfer shouldn't go through.Field validation is triggered. Only numbers allowed . |
| 6 | Open Accounts Overview | Balance for both Accounts is not changed |

## TC-13: Own Account transfer - same account

- **Preconditions:** User is logged in. Account A exist
- **Test data:** Amount: 100
- **Status:** failed

| # | Step | Expected result |
|---|---|---|
| 1 | Open Accounts Overview | Account A exists with positive balance |
| 2 | Open Transfer Funds | Transfer funds opens with an empty placeholder for amount and 2 dropdowns for the Accounts A & B |
| 3 | Enter $100 as amount in the placeholder | Amount $100 shown in the placeholder |
| 4 | Select A in From and A in To | Accounts for A and A are successfully selected from the dropdown |
| 5 | Click Transfer | Transfer shouldn't go through. Error message explains that transfer needs to be between 2 different Accounts |
| 6 | Open Accounts Overview | Balance for both Accounts is not changed |
