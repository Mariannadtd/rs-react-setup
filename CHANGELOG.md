# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Router choice

- **Did:** Chose the router for the Character Catalog application.
- **Options considered:** React Router and TanStack Router; compared their routing APIs, learning curve, documentation, URL parameter handling, and compatibility with future state and API-query libraries.
- **Decision & justification:** I chose React Router because it has a lower entry threshold, simpler route organization, and more learning materials. It also works well with state-management and API-query libraries that will be used in future tasks.
- **Concepts explained:** Client-side routing, SPA navigation, nested routes, URL parameters, and search parameters.
- **TODO:** Choose the React Router mode before installing and configuring the router.

## 2026-12-16 — React Router mode

- **Did:** Chose the React Router mode for the application.
- **Options considered:** Declarative Mode and Data Mode; compared component-based routes, route loaders, loading and error handling, testability, and the number of additional React Router concepts to learn.
- **Decision & justification:** I chose Declarative Mode because it is easier to learn, lets me study routing and state management separately, and allows state-management and API-query libraries to be added later without first learning additional React Router mechanisms.
- **Concepts explained:** BrowserRouter, Routes, Route, RouterProvider, route loaders, and component-driven data fetching.
- **TODO:** Install React Router and choose the URL schema for pagination, search, and character details.

## 2026-12-16 — URL schema

- **Did:** Defined the URL structure for the character list, pagination, search, and selected character.
- **Options considered:** Keeping all values in search parameters, placing the character ID in the path, or placing both the page and character ID in the path. Compared shareable links, browser navigation, route meaning, and the division between path and search parameters.
- **Decision & justification:** I chose to keep the character ID in the path and pagination and search in the search parameters because this provides a good balance between implementation simplicity and clear architecture.
- **Concepts explained:** Path parameters, search parameters, useParams, useSearchParams, shareable URLs, and URL-driven state.
- **TODO:** Plan the route tree and configure the shared layout with Outlet.

## 2026-12-18 — Route configuration style

- **Did:** Chose how routes will be declared in React Router.
- **Options considered:** A route-object array passed to useRoutes and JSX routes declared with Routes and Route. Compared familiarity with Vue Router, readability of nested routes, and the React concepts to learn.
- **Decision & justification:** I chose Routes and Route because I want to learn the JSX-based React Router approach.
- **Concepts explained:** BrowserRouter provides routing context, useRoutes converts route objects into elements, and Routes with Route express the same route hierarchy through JSX.
- **TODO:** Create the initial nested route tree and adapt the existing test to use MemoryRouter.

## 2026-12-18 — Router foundation

- **Did:** Connected BrowserRouter, created the initial nested route tree, added the catalog, detail placeholder, About, and 404 routes, and adapted the smoke test to use MemoryRouter.
- **Options considered:** Followed the previously chosen Declarative Mode, JSX route configuration, and URL schema with the character ID in the path.
- **Decision & justification:** Used nested routes because the task requires a shared layout and a detail view rendered through Outlet while the character list remains visible.
- **Concepts explained:** BrowserRouter, MemoryRouter, Routes, Route, Navigate, index routes, dynamic parameters, nested routes, Outlet, and wildcard routes.
- **Verification:** Formatting, linting, production build, unit test, and manual route checks passed.
- **TODO:** Add navigation links and a working link from the 404 page.

## 2026-12-18 — Route component organization

- **Did:** Moved the shared layout and character catalog page out of App.tsx and added a single check command for formatting, linting, building, and testing.
- **Decision & justification:** Kept route declarations in App.tsx and moved page markup into focused components so the route configuration remains readable as the application grows.
- **Concepts explained:** Component responsibilities, named exports and imports, nested Outlet placement, and chained package scripts.
- **Verification:** Formatting, linting, production build, and unit tests passed.
- **TODO:** Define the API response types and load the first page of characters.

## 2026-12-18 — Visual direction

- **Did:** Chose the visual direction for the character catalog.
- **Options considered:** A light catalog, a dark science-fiction interface, and a neutral educational interface.
- **Decision & justification:** I chose the dark science-fiction style because it is connected with the cartoon.
- **Concepts explained:** Visual hierarchy, theme colors, responsive card grids, reusable CSS classes, and active navigation states.
- **TODO:** Add the global stylesheet and create a static visual preview before connecting the API.

## 2026-12-20 — API-backed catalog and URL search

- **Did:** Replaced preview data with the Rick and Morty API, added typed loading and error state through a custom hook, extracted Card, Header, and SearchForm components, and renamed CharactersPage to CatalogPage.
- **Decision & justification:** Kept page and search state in the URL so links remain shareable and browser back/forward navigation restores the visible catalog state.
- **Concepts explained:** useState, useEffect cleanup, custom hooks, props, controlled inputs, useSearchParams, URLSearchParams, loading and error rendering, and component keys.
- **Verification:** Formatting, linting, production build, unit test, API loading, URL search, and browser navigation passed.
- **TODO:** Implement Previous and Next buttons using the page query parameter and API pagination information.

## 2026-12-20 — Catalog data, pagination, and character details

- **Did:** Connected the catalog to the API, added URL search and pagination, and implemented a routed character details panel with loading, error, and close states.
- **Decision & justification:** Kept page, search, and selected character in the URL so the visible interface can be restored by a shared link or browser navigation.
- **Concepts explained:** Custom hooks, URL search parameters, route parameters, programmatic navigation, props, loading states, and nested Outlet rendering.
- **Verification:** Formatting, linting, build, tests, search, pagination, detail opening, closing, and browser navigation passed.
- **TODO:** Complete the About page and expand automated tests.

## 2026-12-20 — Deployment platform

- **Did:** Chose the deployment platform and prepared the application for GitHub Pages.
- **Options considered:** GitHub Pages, Netlify, and Vercel.
- **Decision & justification:** I chose GitHub Pages because I have always used it for my course projects.
- **Concepts explained:** Vite base path, BrowserRouter basename, GitHub Actions deployment, and SPA fallback.
- **TODO:** Verify the deployed application and add its URL to the Pull Request.

## 2026-12-21 — E2E scope and structure

- **Did:** Chose the Page Object structure for Playwright E2E tests.
- **Decision & justification:** I chose Page Object helpers to learn how reusable browser actions and page elements can be separated from test scenarios.
- **E2E scope:** Pagination, search, opening and closing character details, and the 404 page.
- **Implemented:** Added Page Object helpers and Playwright scenarios for pagination, search, character details, and the 404 page.
- **Testing:** Added Vitest and RTL tests with a mocked network for routing, pagination, search, and character details.
- **Verification:** Formatting, linting, build, 4 unit tests, 4 E2E tests, and the coaching harness passed.
- **Coverage:** Statements 86.59%, branches 65.21%, functions 89.28%, lines 86.59%.
