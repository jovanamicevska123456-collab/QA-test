# Bug Reports

I found several issues in Transfer Funds and chose these two because according to my opinion they carry the highest risk.

## Bug-01: Transfer goes through when the amount is higher than the balance

- **Severity:** High
- **Related test case:** TC-08
- **Environment:** ParaBank (https://parabank.parasoft.com), Chrome 159, macOS 26.6.2

**Preconditions:** 
User is logged in. User has 2 Account in Account Overview

**Steps to reproduce:**
1. Log in as a user with 2 Accounts
2. Navigate to Account Overview 
3. User has 2 Accounts
   - Account 1: $300 
   - Account 2: $100
4. Go to Transfer Funds
5. Add $600 in the amount field
6. From: choose Account 1 ; To: choose Account 2
7. Click Transfer
8. Go to Account Overview

**Expected result:** 
Transfer shouldn't go through. Error should appear that the Account doesn't have enough funds 

**Actual result:** 
Transfer goes through with a success message. In Account overview Account 1 has -$300 and Account 2 has $700

**Impact:** The user goes in negative balance and successfully transfers funds they don't have

**Screenshots:**

Balances before the transfer:

![Balances before the transfer](images/bug-01-before.png)

The transfer is confirmed:

![Transfer confirmation](images/bug-01-transfer.png)

Balances after the transfer:

![Balances after the transfer](images/bug-01-after.png)



## Bug-02: Transfer accepts a negative amount

- **Severity:** High
- **Related test case:** TC-10
- **Environment:** ParaBank (https://parabank.parasoft.com), Chrome 159, macOS 26.6.2

**Preconditions:** User is logged in. User has 2 active Accounts in Account Overview

**Steps to reproduce:**
1. Log in as a user with 2 Accounts
2. Open Account Overview 
3. User has 2 Active Accounts 
    - Account 1: $415.50
    - Account 2: $100
4. Open Transfer Funds
5. Enter -100 in the amount field
6. Select Account 1 in From and Account 2 in To
7. Click Transfer
8. Open Accounts Overview

**Expected result:** 
Transfer shouldn't go through.Field validation is triggered. Negative amount should not be allowed

**Actual result:** 
Transfer is successful. The amount is returned from Account 2 to Account 1 because of the negative value.

**Impact:** 
It transfers the funds the other way around and if its more than the Account has it will go in negative balance (explained in Bug-01)

**Screenshots:**

Balances before the transfer:

![Balances before the transfer](images/bug-02-before.png)

The transfer is confirmed:

![Transfer confirmation](images/bug-02-transfer.png)

Balances after the transfer:

![Balances after the transfer](images/bug-02-after.png)