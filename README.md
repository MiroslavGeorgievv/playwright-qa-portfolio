# Playwright QA Automation Portfolio

A practical QA Automation portfolio project built with JavaScript and Playwright Test.

The project demonstrates UI end-to-end testing, REST API testing, Page Object Model architecture, test design, debugging, reporting, and Continuous Integration with GitHub Actions.

The goal is to demonstrate practical QA Automation skills through a structured, maintainable, and continuously tested project.

---

## Project Overview

This project automates two separate applications:

| Testing Layer | Application | Purpose |
|---|---|---|
| UI / E2E | SauceDemo | Browser-based functional testing |
| API | ReqRes | REST API testing |

The project demonstrates:

- UI end-to-end automation
- Positive and negative test scenarios
- Page Object Model (POM)
- Data-driven testing
- REST API testing
- Test isolation and independent execution
- Cross-browser configuration
- Debugging and failure analysis
- HTML reports and test artifacts
- GitHub Actions CI pipeline
- AI-assisted QA documentation

---

## Test Coverage

### UI Tests – SauceDemo

UI tests are located in:

`tests/e2e/saucedemo/`

Current coverage includes:

**Authentication**
- Successful login with valid credentials
- Unsuccessful login with invalid credentials
- Missing username or password
- Negative authentication scenarios
- Authentication state and access control

**Shopping Cart**
- Adding products to the cart
- Viewing the shopping cart
- Removing products
- Validating the cart badge count
- Adding multiple products
- Data-driven product scenarios

### API Tests – ReqRes

API tests are located in:

`tests/api/reqres/`

Current coverage includes:

**Authentication**
- Successful login
- Missing password
- Missing email
- Empty request body

**User Operations**
- Creating a user
- Updating a user with PUT
- Partially updating a user with PATCH
- Deleting a user
- Requesting a non-existing user

API assertions validate relevant HTTP status codes, response headers, response body properties, and expected behavior.

---

## Project Structure

```text
playwright-qa-portfolio/
│
├── ai/
│   ├── failure-analysis.md
│   ├── generate-playwright-tests.md
│   └── generate-test-cases.md
│
├── pages/
│   ├── LoginPage.js
│   └── InventoryPage.js
│
├── tests/
│   ├── e2e/
│   │   └── saucedemo/
│   │       ├── login.spec.js
│   │       └── add-to-cart.spec.js
│   │
│   └── api/
│       └── reqres/
│           ├── login.api.spec.js
│           └── users.api.spec.js
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

### Folder Responsibilities

**ai/**

Contains AI-assisted QA documentation and prompts for:

- Test case generation
- Playwright test generation
- Automated test failure analysis

**pages/**

Contains Page Object classes that encapsulate page-specific locators and reusable UI actions.

**tests/e2e/**

Contains browser-based end-to-end tests for SauceDemo.

**tests/api/**

Contains REST API tests for ReqRes, separated from UI automation.

**.github/workflows/**

Contains the GitHub Actions workflow responsible for automated test execution and CI reporting.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | JavaScript runtime |
| Playwright Test | UI and API automation |
| Page Object Model | Test architecture |
| Git | Version control |
| GitHub | Source code repository |
| GitHub Actions | Continuous Integration |

---

## Installation and Setup

### Prerequisites

- Node.js 22
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/MiroslavGeorgievv/playwright-qa-portfolio.git
```

Navigate to the project directory:

```bash
cd playwright-qa-portfolio
```

### Install dependencies

```bash
npm ci
```

### Install Playwright browsers

```bash
npx playwright install
```

---

## Running Tests

### Run the complete test suite

```bash
npx playwright test
```

Runs tests using the projects configured in `playwright.config.js`.

### Run UI tests only

```bash
npx playwright test tests/e2e
```

### Run API tests only

```bash
npx playwright test tests/api --project=chromium
```

The Chromium project is selected to avoid repeating API tests across the configured browser projects.

### Run a specific UI test file

```bash
npx playwright test tests/e2e/saucedemo/login.spec.js --project=chromium
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### Run tests with Playwright UI Mode

```bash
npx playwright test --ui
```

---

## Test Tagging

Tags allow selective execution of test scenarios.

### Run smoke tests

```bash
npx playwright test --grep "@smoke"
```

### Run regression tests

```bash
npx playwright test --grep "@regression"
```

### Run API tests by tag

```bash
npx playwright test --grep "@api"
```

---

## Test Reports and Artifacts

The project uses Playwright's HTML reporter.

After test execution, open the report with:

```bash
npx playwright show-report
```

The Playwright configuration also captures failure evidence:

- Screenshots on failure
- Videos retained on failure
- Traces retained on failure

These artifacts help investigate failed tests, identify root causes, and debug unstable behavior.

In GitHub Actions, HTML reports and test artifacts are uploaded and can be downloaded from the workflow run.

---

## Continuous Integration – GitHub Actions

The project uses GitHub Actions to execute automated tests.

The workflow is located at:

`.github/workflows/playwright.yml`

The pipeline contains separate jobs for:

**API Tests**
- Sets up the Node.js environment
- Installs project dependencies
- Executes ReqRes API tests

**UI Tests**
- Sets up the Node.js environment
- Installs project dependencies and Playwright browsers
- Executes SauceDemo UI tests

The workflow also uploads reports and test artifacts, including when a job fails.

The pipeline runs automatically on configured push and pull request events.

This provides continuous feedback about the health of the automated test suite.

---

## QA Automation Practices Demonstrated

The project demonstrates practical implementation of:

- Page Object Model
- Reusable page methods
- Reliable locator strategies
- Positive and negative testing
- Data-driven testing
- API request and response validation
- Test isolation
- Asynchronous JavaScript with async/await
- Playwright assertions and auto-waiting
- Cross-browser test configuration
- Failure analysis and debugging
- HTML reporting and failure artifacts
- CI execution with GitHub Actions
- Test maintainability and refactoring

---

## AI-Assisted QA Documentation

AI is used as a supporting tool for QA activities, not as a replacement for engineering judgment.

The `ai/` directory contains three dedicated documents:

| File | Purpose |
|---|---|
| `generate-test-cases.md` | Generating structured test scenarios |
| `generate-playwright-tests.md` | Generating and maintaining Playwright tests |
| `failure-analysis.md` | Analyzing test failures and identifying possible root causes |

AI-generated suggestions and code must be reviewed against the actual application behavior and project implementation.

The goal is to improve productivity while maintaining test reliability, correctness, and human control over engineering decisions.

---

## Future Improvements

Potential areas for further development include:

- Refactoring and improving existing Page Objects
- Expanding UI test coverage
- Improving API test coverage
- Reducing flaky tests
- Improving test data management
- Enhancing CI reporting and artifact management
- Further improving framework maintainability

---

## Author

QA Engineer with 6+ years of experience in manual testing and growing expertise in QA Automation.

Focused on reliable test automation, clean code practices, and modern QA workflows using Playwright and JavaScript.