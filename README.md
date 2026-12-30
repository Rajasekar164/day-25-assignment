
# Day 25 – Application Testing

A React and TypeScript hotel booking application built to demonstrate unit testing, component testing and end-to-end testing.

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
│   │   └── TravellerForm.test.tsx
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

Tested the calculateTotal function.

Test cases:
- Multiple hotel calculations
- Empty cart
- Single hotel calculation
- Zero nights
- Negative nights
- Missing price
- Large numbers

### 2. Component Tests

Cart component:
- Display hotel
- Add hotel
- Remove hotel
- Update nights
- Update total
- Empty cart state

Traveller form:
- Required field validation
- Invalid email validation
- Successful submission
- Accessible error summary

## Assignment B – End-to-End Testing

Playwright tests simulate the booking journey in Chromium.

### Booking journey

Search → Add to Cart → Login → Checkout → Mock Payment → Confirmation

Additional scenario:
- Simulate payment failure
- Retry payment
- Return to checkout

Login and payment are simulated for testing purposes. No real payment is processed.

## Test Results

| Test Layer | Tool | Tests |
|---|---|---:|
| Unit | Jest | 7 passed |
| Component | React Testing Library | 10 passed |
| End-to-End | Playwright | 2 passed |
| **Total** | | **19 passed** |

## Running Tests

Run unit and component tests:

```bash
npm run test
```

Generate coverage:

```bash
npm run test:coverage
```

Run browser tests:

```bash
npm run e2e
```

## Coverage Notes

Unit tests cover cart calculations, including empty carts, missing prices and invalid night values.

Component tests cover cart interactions and traveller form validation.

End-to-end tests cover the successful booking journey and failed payment retry.

Coverage percentage measures executed code, not the quality of the tests. The project prioritizes meaningful behaviour and error scenarios.

## Learning Outcomes

- Understanding the testing pyramid.
- Writing Arrange, Act and Assert unit tests.
- Testing React components from the user's perspective.
- Using accessible role and label queries.
- Mocking payment behaviour.
- Automating booking journeys with Playwright.
- Identifying and preventing application bugs.
