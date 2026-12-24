# Decision log — Mini-shop (Task 3)

## 2026-12-22 — State library

- **Did:** Chose the state-management library for the mini-shop.
- **Options considered:** Redux Toolkit and Zustand; compared their APIs, amount of boilerplate, store structure, selective subscriptions, and pairing with the query library in Task 4.
- **Decision & justification:** Chose Zustand because it is simpler, requires less boilerplate, and avoids unnecessary architectural complexity. TanStack Query knowledge will also be useful with other state managers.
- **Concepts explained:** Zustand actions are functions inside the store that update state through `set`; Redux Toolkit uses dispatched actions, reducers, and selectors.
- **TODO:** Install Zustand and decide how to structure products and cart state.

## 2026-12-22 — Data source and store structure

- **Did:** Chose the product data source and the Zustand store structure.
- **Options considered:** FakeStore API or local JSON; one store with logical slices or two independent stores. Considered asynchronous behavior, separation of responsibilities, testing, and persistence scope.
- **Decision & justification:** Chose FakeStore API to practise asynchronous requests and error handling. Chose separate product and cart stores because they have different responsibilities, and only the cart needs to persist between reloads.
- **Concepts explained:** Separate Zustand stores can have independent subscriptions and middleware; cart persistence does not need to include transient product loading and error state.
- **TODO:** Decide the Context-versus-store boundary and design the state fields and actions.

## 2026-12-22 — Context versus store boundary

- **Did:** Defined which global state belongs in React Context and which belongs in Zustand.
- **Options considered:** Theme and cart state in Context or in the dedicated store; compared update frequency, state complexity, and selective subscriptions.
- **Decision & justification:** Theme stays in Context because it changes rarely, has simple state, and does not require selective subscriptions. Cart stays in Zustand because it changes frequently, has more complex state, and components can subscribe only to the data they need, avoiding unnecessary re-renders.
- **Concepts explained:** Every Context consumer reacts when its provided value changes, whereas Zustand selectors allow components to subscribe to specific state slices.
- **TODO:** Define the exact product and cart state fields and actions.

## 2026-12-22 — Store state representation

- **Did:** Defined the cart collection and product request-state representations.
- **Options considered:** Cart items as an array or a record keyed by product ID; request state as separate loading/error flags or a single status union.
- **Decision & justification:** Chose `Record` because it supports direct lookup, insertion, and updates by product ID without scanning an array, and serializes easily to `localStorage`. Chose a single status because it makes request state predictable and prevents contradictory status combinations.
- **Concepts explained:** Numeric object keys do not guarantee insertion-order display. A status union represents mutually exclusive request states.
- **TODO:** Decide what each cart entry stores and whether totals are stored or derived.

## 2026-12-23 — Cart item and derived totals

- **Did:** Defined the persisted cart-item shape and handling of cart totals.
- **Options considered:** Persisting a complete product snapshot or only its ID and quantity; storing totals or deriving them with selectors.
- **Decision & justification:** Store the complete product with its quantity so the cart can render immediately after a reload without waiting for the catalogue. Calculate totals through selectors because persisting derived values risks them becoming inconsistent with the cart contents.
- **Concepts explained:** Persisted product snapshots improve independent cart restoration but may retain older catalogue data. Derived selectors keep totals based on one source of truth.
- **TODO:** Define TypeScript types and implement the product store first.

## 2026-12-23 — Product model and card content

- **Did:** Inspected the FakeStore API response and selected the product fields used by the application.
- **Options considered:** A minimal product model, an extended card, or the complete API model.
- **Decision & justification:** Use and display every product field because the API model is small and all its data is useful for the product card.
- **Concepts explained:** FakeStore API returns an array; the `value` and `Count` fields seen in the terminal were added by PowerShell while formatting the collection.
- **TODO:** Define the `Product` and rating TypeScript types.

## 2026-12-23 — Product catalogue

- **Did:** Implemented the typed product store, asynchronous FakeStore API loading, loading/error states, product cards, and an adaptive catalogue grid.
- **Options considered:** Simple loading flags or the previously selected status union; plain list markup or semantic product cards in a responsive CSS Grid.
- **Decision & justification:** Used the status-based store design and separate product-card component so request states remain explicit and the catalogue UI can develop independently.
- **Concepts explained:** Zustand selectors, `useEffect`, props, list keys, conditional rendering, semantic JSX, and responsive CSS Grid.
- **TODO:** Add Theme Context, cart state, persistence, tests, and E2E coverage.
