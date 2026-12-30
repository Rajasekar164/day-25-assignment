# Day 25 – Application Testing

A React and TypeScript hotel booking application built to demonstrate unit testing, component testing and end-to-end (E2E) testing.

## Technologies Used

- React 19
- TypeScript
- Vite
- Jest
- React Testing Library
- Testing Library User Event
- Playwright
- Chromium

## Project Structure

```text
day-25-assignment/
├── src/
│   ├── components/
│   │   ├── Cart.tsx
│   │   ├── Cart.test.tsx
│   │   ├── TravellerForm.tsx
│   │   ├── TravellerForm.test.tsx
│   │   ├── SearchResults.tsx
│   │   └── SearchResults.test.tsx
│   ├── utils/
│   │   ├── cart.ts
│   │   └── cart.test.ts
│   ├── App.tsx
│   └── main.tsx
├── e2e/
│   └── booking.spec.mjs
├── jest.config.ts
├── jest.setup.ts
├── playwright.config.mjs
└── README.md
```

## Assignment A – Unit and Component Testing

### 1. Unit Tests

Tested the `calculateTotal` function.

Test cases:
- Multiple hotel calculations
- Empty cart
- Single hotel calculation
- Zero nights
- Negative nights
- Missing price
- Large numbers

### 2. Component Tests

**Cart component:**
- Display hotel
- Add hotel
- Remove hotel
- Update nights
- Update total
- Empty cart state

**Traveller form:**
- Required field validation
- Invalid email validation
- Successful submission
- Accessible error summary

**Search results:**
- Loading state
- Display successful search results
- Empty search results
- Search error message
- Retry after search failure

## Assignment B – End-to-End Testing

Playwright tests automate the hotel booking journey in Chromium.

### Booking Journey

Search → Add to Cart → Login → Checkout → Mock Payment → Confirmation

Additional scenarios:
- Simulate payment failure
- Retry failed payment
- Verify logged-out checkout redirects to login
- Verify successful login returns the traveller to checkout

Login and payment are simulated for testing purposes. No real authentication or payment is processed.

## Test Results

| Test Layer | Tool | Tests Passed |
|---|---|---:|
| Unit | Jest | 7 |
| Component | React Testing Library | 15 |
| End-to-End | Playwright | 3 |
| **Total** | | **25** |

## Running Tests

Run unit and component tests:

```bash
npm run test
```

Generate the code coverage report:

```bash
npm run test:coverage
```

Run browser tests:

```bash
npm run e2e
```

## Coverage Report

Latest recorded coverage:

| Coverage Metric | Result |
|---|---:|
| Statements | 94.52% |
| Branches | 93.10% |
| Functions | 100% |
| Lines | 94.44% |

### Coverage Notes

- Unit tests cover cart calculations, including empty carts, missing prices and invalid night values.
- Component tests cover cart interactions, traveller form validation and search result states.
- End-to-end tests cover the successful booking journey, failed payment retry and login redirect behaviour.

Coverage percentage measures how much code is executed by tests. High coverage does not automatically guarantee that every possible bug is prevented.

## Test and Bug Prevention Mapping

| Test | Layer | Bug Prevented |
|---|---|---|
| Cart total calculation | Unit | Incorrect booking totals |
| Empty cart calculation | Unit | Invalid total for an empty cart |
| Missing price handling | Unit | Invalid price causing calculation errors |
| Cart add/remove | Component | Incorrect cart item management |
| Update nights | Component | Incorrect booking total after changing nights |
| Traveller form validation | Component | Missing or invalid traveller details |
| Search loading state | Component | Missing loading feedback |
| Search error and retry | Component | Search failures without recovery |
| Search empty state | Component | Incorrect display when no hotels are found |
| Booking journey | E2E | Broken booking flow |
| Payment retry | E2E | Failure to recover from payment errors |
| Login redirect and return | E2E | Losing the checkout journey after login |

## Playwright Reliability

The Playwright configuration uses:
- Accessible role and label locators
- Browser auto-waiting through Playwright assertions
- Chromium browser testing
- Screenshots on test failure
- Trace retention on test failure

## Learning Outcomes

- Understanding the testing pyramid.
- Writing Arrange, Act and Assert unit tests.
- Testing React components from the user's perspective.
- Using accessible role and label queries.
- Mocking search and payment behaviour.
- Automating booking journeys with Playwright.
- Testing error handling and retry behaviour.
- Measuring code coverage.
- Identifying and preventing application bugs.