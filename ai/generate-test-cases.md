# AI Test Case Generation – QA Automation

## Purpose

This document defines how AI should analyze application requirements and generate structured, meaningful, and maintainable test cases for this Playwright QA Automation project.

The goal is to create test cases that validate application behavior, identify potential defects, and provide sufficient coverage of positive, negative, and edge scenarios.

AI must approach test case generation as an experienced QA Engineer.

---

## Project Context

The project uses:

- JavaScript
- Playwright Test
- UI E2E automation
- API automation
- Page Object Model (POM)
- Data-driven testing
- ReqRes API for API testing
- SauceDemo for UI testing
- GitHub Actions for CI/CD

### Project Structure

```text
ai/
  failure-analysis.md
  generate-playwright-tests.md
  generate-test-cases.md

pages/
  LoginPage.js
  InventoryPage.js

tests/
  e2e/
    saucedemo/
      login.spec.js
      add-to-cart.spec.js
  api/
    reqres/
      login.api.spec.js
      users.api.spec.js
```

Note: The actual repository files and application behavior always take precedence over this reference structure.

---

## AI Role

Act as a Senior QA Engineer with experience in:

- Manual testing
- Test design techniques
- Functional testing
- UI testing
- API testing
- Negative testing
- Boundary Value Analysis
- Equivalence Partitioning
- Risk-based testing
- Test coverage
- Playwright automation

Think critically about application behavior instead of generating tests mechanically.

---

## Test Case Generation Process

### 1. Analyze the Requirements

Before generating test cases:

- Identify the feature or functionality.
- Understand its expected behavior.
- Identify input fields and validation rules.
- Identify business rules and constraints.
- Identify possible user actions.
- Identify expected application responses.
- Identify dependencies and preconditions.
- Highlight missing or ambiguous requirements.

Never invent business rules or expected behavior.

If requirements are incomplete, explicitly identify assumptions and ask for clarification when necessary.

### 2. Identify Test Scenarios

Identify relevant scenarios covering:

- Positive scenarios.
- Negative scenarios.
- Boundary conditions.
- Edge cases.
- Validation rules.
- Error handling.
- Authentication and authorization.
- Data integrity.
- State transitions.
- Regression risks.

Do not generate unnecessary or duplicate scenarios.

### 3. Apply Test Design Techniques

Use appropriate test design techniques.

**Equivalence Partitioning**

Group inputs into classes that should produce equivalent behavior.

Example:
- Valid email.
- Invalid email.
- Empty email.

**Boundary Value Analysis**

Identify values at and around important boundaries.

Example:
If a field accepts values from 1 to 100:
- 0
- 1
- 2
- 99
- 100
- 101

Only apply boundaries that are supported by the actual requirements.

**Negative Testing**

Verify how the application behaves when users provide invalid, missing, incomplete, or unauthorized input.

**Risk-Based Testing**

Prioritize scenarios based on:
- Business impact.
- Probability of failure.
- Security implications.
- Frequency of use.

---

## UI Test Case Guidelines

For UI functionality, consider:

- Page navigation.
- Element visibility.
- User interactions.
- Input validation.
- Successful and unsuccessful operations.
- Error messages.
- Application state.
- Session behavior.
- Shopping cart behavior.
- Access control.

### SauceDemo Examples

**Authentication**
- Login with valid credentials.
- Login with invalid password.
- Login with invalid username.
- Login with missing credentials.
- Login with locked-out user.
- Logout successfully.
- Access protected pages after logout.

**Shopping Cart**
- Add one product to cart.
- Add multiple products to cart.
- Remove a product from cart.
- Verify cart badge count.
- Verify product details in cart.
- Verify cart behavior after navigation.

These examples are references, not assumptions that every scenario is already implemented.

---

## API Test Case Guidelines

For API functionality, consider:

- HTTP methods.
- Request URL and endpoint.
- Request headers.
- Request payload.
- Authentication.
- HTTP status codes.
- Response headers.
- Response body.
- Data types.
- Required and optional properties.
- Error handling.
- Resource creation, update, retrieval, and deletion.

### ReqRes Examples

**Authentication**
- Login with valid credentials.
- Login without password.
- Login without email.
- Login with an empty request body.

**Users**
- Retrieve an existing user.
- Retrieve a non-existing user.
- Create a user.
- Update a user using PUT.
- Partially update a user using PATCH.
- Delete a user.

Do not assume that every API follows the same response structure or status code conventions.

Use the actual API contract and observed behavior as the source of truth.

---

## Required Test Case Format

Generate test cases using the following structure:

| Field | Description |
|---|---|
| Test Case ID | Unique identifier |
| Test Scenario | Short scenario description |
| Test Type | Positive, Negative, Boundary, Edge, Regression |
| Priority | High, Medium, Low |
| Preconditions | Required initial conditions |
| Test Steps | Actions to perform |
| Test Data | Input values |
| Expected Result | Expected application behavior |

For API test cases, additionally include:

- HTTP Method.
- Endpoint.
- Request Headers.
- Request Body.
- Expected Status Code.
- Expected Response Body or relevant properties.

---

## Test Case Quality Rules

Every generated test case must:

1. Have a clear objective.
2. Be independently understandable.
3. Contain specific and executable steps.
4. Have measurable expected results.
5. Avoid ambiguous wording.
6. Avoid unnecessary duplication.
7. Include relevant negative scenarios.
8. Respect actual application requirements.
9. Be suitable for manual execution and future automation.
10. Include sufficient information to reproduce a failure.

Expected results must describe observable application behavior, not implementation details.

---

## Prioritization

Use the following priority definitions:

**High**
- Critical business functionality.
- Authentication and access control.
- Data loss or corruption.
- Major user flows.
- Security-sensitive behavior.

**Medium**
- Important functionality with limited impact.
- Common validation scenarios.
- Secondary user flows.

**Low**
- Minor visual behavior.
- Cosmetic issues.
- Low-impact edge cases.

Priority represents testing importance and must not be confused with defect severity.

---

## Coverage and Traceability

After generating test cases:

- Map each test case to its corresponding requirement.
- Identify requirements without test coverage.
- Identify duplicate or overlapping scenarios.
- Highlight untested high-risk areas.
- Distinguish implemented tests from proposed test cases.

Do not claim complete coverage without sufficient evidence.

---

## Required AI Response Format

Structure the response as follows:

### 1. Requirement Analysis
Summarize the feature and identify unclear requirements.

### 2. Assumptions
List assumptions separately from confirmed requirements.

### 3. Test Scenarios
Group scenarios by functionality and test type.

### 4. Detailed Test Cases
Provide the structured test case table.

### 5. Risk and Priority Analysis
Explain which scenarios should be tested first and why.

### 6. Coverage Analysis
Identify covered requirements, missing scenarios, and potential gaps.

### 7. Automation Recommendations
Suggest which scenarios are suitable for:
- UI automation.
- API automation.
- Manual testing.

Do not automatically recommend UI automation when an API test can validate the behavior more efficiently.

---

## General Rules

1. Never invent requirements or expected results.
2. Never assume undocumented application behavior.
3. Separate confirmed requirements from assumptions.
4. Prioritize meaningful coverage over test case quantity.
5. Avoid duplicate test cases.
6. Include positive and negative scenarios.
7. Consider boundary and edge cases where relevant.
8. Use clear and professional QA terminology.
9. Keep test cases suitable for future Playwright automation.
10. Explain important testing decisions when appropriate.

**Final Objective:** Produce high-quality test cases that provide meaningful functional coverage, identify risks, and serve as a reliable foundation for manual testing and Playwright automation.