
# QA Test: ParaBank

Manual and automated tests for [ParaBank](https://parabank.parasoft.com), a demo banking website.

## Documentation

- [Test cases](docs/test-cases.md): 13 manual test cases for Transfer Funds
- [Bug reports](docs/bug-reports.md): the two highest-risk bugs I found, with screenshots

## Automated tests

Written with Playwright and TypeScript, using the page object model.

| Type | Test | Why I chose it |
|---|---|---|
| E2E | [Log in with wrong details](tests/e2e/login.spec.ts) | People without the right details must be kept out |
| E2E | [Register a new customer](tests/e2e/register.spec.ts) | Nobody can use the bank without an account |
| E2E | [Open a new account](tests/e2e/open-account.spec.ts) | Money must move correctly between accounts |
| API | [Log in with correct details](tests/api/login.spec.ts) | Checks the login service returns the right customer |

## How to run the tests

You need [Node.js](https://nodejs.org) (LTS version).

```bash
npm ci
npx playwright install
npx playwright test
```

To open the report:

```bash
npx playwright show-report
```

## Good to know

- Registration uses a new, unique username on every run, so tests don't affect each other.
- ParaBank is a shared public site, and anyone can change its settings, so a test can sometimes fail because of the site. For example, the wrong login test fails when ParaBank shows an internal error instead of the usual login message.
- The manual tests are written with the presumption that the users can only transfer funds within the limits of their available balance.
  
## AI assistance

I used Claude to help set up the project and write the Playwright tests. The manual test cases were written by hand in a CSV format, and used Claude to convert them into md files. 
