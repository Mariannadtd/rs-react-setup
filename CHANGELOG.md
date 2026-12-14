## 2026-12-08 — Initial component approach

- **Did:** Verified the starter project and planned the initial UI structure.
- **Options considered:** Splitting the UI into components immediately or starting in `App.tsx` and extracting components after the basic flow becomes clear.
- **Decision & justification:** I will start in one file because it will help me understand the complete flow first. I will extract components once their responsibilities become clear.
- **Concepts explained:** Component responsibility and incremental refactoring.
- **TODO:** Build the initial static layout, then extract the search, weather result, and saved-locations areas into components.

## 2026-12-09 — Static dashboard layout

- **Did:** Replaced the starter placeholder with a semantic search form and sections for current weather and saved locations.
- **Options considered:** Keeping the placeholder until state was added or building the static structure first.
- **Decision & justification:** I built the static layout first in one file because it is easier for me to understand the complete interface before adding logic and extracting components.
- **Concepts explained:** Semantic form labels, JSX root elements, void elements, and verification with lint, tests, and production build.
- **TODO:** Make the city input and units selector controlled with `useState`.

## 2026-12-09 — Units value validation

- **Did:** Chose how the units selector value will be validated before updating React state.
- **Options considered:** Trust the fixed HTML options with `as Units`, or explicitly check for `metric` and `imperial`.
- **Decision & justification:** I chose an explicit check. We control the HTML options, but the runtime check confirms that the value is valid for the TypeScript union.
- **Concepts explained:** Union types, type assertions, runtime validation, and TypeScript narrowing.
- **TODO:** Add controlled state for the units selector.

## 2026-12-09 — Weather data source

- **Did:** Selected the data source for city search and current weather.
- **Options considered:** A key-free public API with real network requests or a local mock with predefined data.
- **Decision & justification:** I chose Open-Meteo because I want to practice making a real API request.
- **Concepts explained:** An API provides external data; city lookup and weather lookup are separate requests.
- **TODO:** Model a submitted search and trigger the requests through useEffect.

## 2026-12-09 — Submitted search state

- **Did:** Chose how to store the city and units submitted by the form.
- **Options considered:** Two separate submitted values or one `searchRequest` object containing both values.
- **Decision & justification:** I chose one `searchRequest` object because two separate states require more code to maintain.
- **Concepts explained:** A submitted search is a snapshot of related values; `null` can represent that no search has been submitted yet.
- **TODO:** Handle form submission and store the submitted search.

## 2026-12-09 — Search form state ownership

- **Did:** Decided where the city and units draft state will live after extracting the search form.
- **Options considered:** Keep the draft state in App and pass it through props, or keep it inside SearchForm and send only the submitted request to App.
- **Decision & justification:** I chose to keep the draft state inside SearchForm because the weather area should not react to every letter before the user presses Search.
- **Concepts explained:** State should live in the closest component that needs it; draft form values and submitted values are different states.
- **TODO:** Extract SearchForm and pass the completed search to App through an onSearch prop.

## 2026-12-09 — SearchForm extraction

- **Did:** Extracted the search form into SearchForm and connected it to App through an onSearch callback prop.
- **Options considered:** Keep the draft state in App or move it into the form component.
- **Decision & justification:** I kept the draft inside SearchForm because other parts of the page should react only after Search is pressed.
- **Concepts explained:** Props, callback props, parent and child components, one-way data flow, and component responsibility.
- **TODO:** Fetch weather when searchRequest changes.

## 2026-12-09 — Stale request handling

- **Did:** Chose how to prevent an older weather response from overwriting a newer search.
- **Options considered:** Cancel the old request with AbortController or let it finish and ignore its result.
- **Decision & justification:** I chose to ignore the old result because this approach looks like it requires fewer actions.
- **Concepts explained:** useEffect dependencies, stale responses, race conditions, and effect cleanup.
- **TODO:** Implement the search effect with an ignore flag.

## 2026-12-09 — Current weather state model

- **Did:** Chose how to represent the current search lifecycle.
- **Options considered:** Separate loading, data, and error states or one state object with a status.
- **Decision & justification:** Declined by student — chose one state object with a status but gave no separate justification. Justification still owed.
- **Concepts explained:** A union state prevents incompatible loading, success, and error states from existing simultaneously.
- **TODO:** Define WeatherResult and WeatherState, then connect them to the search effect.

## 2026-12-11 — Open-Meteo search lifecycle

- **Did:** Added typed Open-Meteo responses, city geocoding, current-weather loading, and the search lifecycle through useEffect.
- **Options considered:** Starting requests while the user types or only after form submission; cancelling stale requests or ignoring their results; separate state variables or one status-based state.
- **Decision & justification:** Kept the submitted search as the effect trigger, used the previously chosen ignore flag for stale responses, and represented the lifecycle with one status-based state.
- **Concepts explained:** External API response types versus an internal application model, async/await, URLSearchParams, response.ok, useEffect dependencies and cleanup, and error narrowing with instanceof Error.
- **TODO:** Explain and extract the current-weather display, remove the App length warning, and add behavioral tests for loading, success, and error.

## 2026-12-11 — Custom hook boundary

- **Did:** Decided where the weather-search lifecycle should live.
- **Options considered:** Keep React state and useEffect inside App with ordinary helper functions, or extract them into a useWeather custom hook.
- **Decision & justification:** I chose useWeather because search state, weather loading, and result handling form one piece of logic that should be separated from component markup.
- **Concepts explained:** Ordinary functions handle data operations, while custom hooks encapsulate related React state, effects, and handlers.
- **TODO:** Extract the existing weather lifecycle into useWeather and verify lint, tests, and build.

## 2026-12-12 — Saved locations state management

- **Did:** Chose how to manage the saved-locations collection and each item's fetch lifecycle.
- **Options considered:** Update the array through useState handlers or centralize add, remove, loading, success, and error transitions in a reducer.
- **Decision & justification:** I chose useReducer because useState would spread similar array-update logic across multiple handlers, while a reducer keeps the transitions in one place.
- **Concepts explained:** A reducer is a pure function that receives the current state and an action and returns the next state.
- **TODO:** Define SavedLocation, reducer actions, and the saved-locations reducer.

## 2026-12-13 — Saved locations and persistence

- **Did:** Added saving, removing, and individual refetching of saved locations.
- **Decision & justification:** Used `useReducer` because the collection has several related transitions: add, remove, loading, success, and error.
- **Did:** Added a reusable `useLocalStorage` hook.
- **Decision & justification:** Kept persistence outside components so saved locations survive page reloads without coupling the UI to browser storage.
- **Concepts explained:** Reducer actions, per-item request lifecycle, custom hooks, JSON serialization, and localStorage.
- **TODO:** Add an Error Boundary and unit tests.

## 2026-12-13 — Error Boundary and testing strategy

- **Did:** Added an Error Boundary with fallback UI, error logging, and a user-triggered test error.
- **Decision & justification:** Used a class component only for the Error Boundary because React requires this lifecycle API for traditional error boundaries.
- **Test strategy:** Tests focus on user-visible behavior instead of implementation details.
- **Did:** Added tests for the search form, saved locations, weather API, weather hooks, localStorage hook, and reducer.
- **Network testing:** All external weather requests are mocked; tests do not access the real API.
- **Coverage:** Statements 91.52%, branches 63.75%, functions 94.87%, lines 91.37%.
- **Concepts explained:** Error boundaries, fallback UI, mocked functions, mocked fetch requests, hook testing, reducer testing, and behavior-focused tests.
- **TODO:** Deploy the application and update the Pull Request description.

## 2026-12-13 — Saved-location refetch hook

- **Did:** Decided how to split the long `useSavedLocations` hook.
- **Options considered:** Extract the refetch lifecycle into a separate custom hook, or keep one hook and move only the async request into ordinary helper functions.
- **Decision & justification:** I chose a separate `useSavedLocationRefetch` hook because both approaches are suitable, but separating the refetch state and effect looks simpler to me.
- **Concepts explained:** A custom hook can own related state, effects, and handlers while the parent hook coordinates the overall feature.
- **TODO:** Extract the refetch lifecycle without changing its behavior.

## 2026-12-13 — Visual design

- **Did:** Chose the visual direction for the weather dashboard.
- **Options considered:** Keep the browser-default appearance or add a custom editorial layout with plain CSS.
- **Decision & justification:** I chose a warm neutral background, black typography, and a bright orange accent to match the supplied museum-style reference.
- **Concepts explained:** CSS variables, responsive grid layout, visual hierarchy, focus states, and responsive typography.
- **TODO:** Add the stylesheet, verify the mobile layout, and update the deployment.

## 2026-12-14 — Final verification and deployment

- **Did:** Completed the Weather Dashboard, added responsive styling, and deployed the application to GitHub Pages.
- **Decision & justification:** I chose one status-based `WeatherState` because it prevents incompatible states such as loading and success from existing at the same time.
- **Verification:** Lint, formatting, tests, coverage, production build, and the AI coaching harness passed successfully.
- **Coverage:** Statements 92.37%, branches 65.78%, functions 95.12%, lines 92.24%.
- **Deployment:** https://mariannadtd.github.io/rs-react-setup/
- **TODO:** None.
