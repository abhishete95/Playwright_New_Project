# Project rules for AI agents

You are working in a Playwright JavaScript automation project.
Follow these rules for every code change.

## Stack

- Playwright 1.56+ with JavaScript
- Node.js 20+
- Test runner: @playwright/test
- Reporter: Allure + built-in HTML
- CI: GitHub Actions, sharded
- Module system: Follow the existing project configuration (ES Modules or CommonJS).
- Do not introduce TypeScript into this project.

## Folder structure

- `src/pages/` — Page Object classes (one file per page)
- `src/fixtures/` — Custom fixtures extending base test
- `src/utils/` — Pure helpers, no test logic
- `tests/` — Spec files, mirror app URL structure
- `tests/data/` — JSON/CSV test data
- `specs/` — Planner output (Markdown plans)

## Coding conventions

- Import `test` and `expect` from `src/fixtures/base.js`, never from `@playwright/test` directly.
- Use `test.describe` per feature area.
- One logical assertion group per test.
- Use `test.step` for readability when a flow has more than 3 actions.
- File names: kebab-case (`add-to-cart.spec.js`).
- Use JavaScript syntax only.
- Use `async` and `await` for asynchronous Playwright operations.
- Follow the existing ES Modules or CommonJS convention.
- Do not mix ES Modules and CommonJS.
- Do not use TypeScript types, interfaces, annotations, or access modifiers.
- Use meaningful variable and method names.
- Keep code readable, maintainable, and reusable.

## Locator priority (STRICT — do not deviate)

1. `getByRole` with accessible name.
2. `getByLabel` for form fields.
3. `getByTestId` (attribute is `data-test-id`).
4. `getByText` only for genuinely static UI text.
5. CSS / XPath — forbidden unless approved in PR.

Additional rules:

- Use the first locator strategy that resolves uniquely.
- Verify locators using a live browser snapshot whenever possible.
- Do not use `nth()` when a unique accessible name is available.
- Do not use chained deep selectors.
- If no approved locator resolves uniquely, ask the user rather than falling back to CSS or XPath.

## Page Object contract

- One class per page, extends `BasePage`.
- Constructor takes `page` only.
- All locators declared as properties and initialized in the constructor.
- Do not reassign locator properties after initialization.
- Action methods return a Promise (using async functions) OR the next page object.
- No `expect()` calls inside page objects — assertions belong in tests.
- No business logic in tests — put it in page objects or helpers.
- Page objects must not contain test-specific assertions.
- Reuse existing page objects instead of creating duplicate implementations.

## Assertion rules

- Web-first assertions only (`await expect(locator).toBeVisible()`).
- No `page.waitForTimeout()` — ever.
- No `waitForSelector()` — use locator auto-waiting.
- Custom timeouts only when justified in a code comment.
- Never weaken assertions just to make a test pass.
- Assertions must validate actual application behavior.
- Import `expect` from `src/fixtures/base.js`.

## When adding a new test

- Mirror the app URL structure inside `tests/`.
- Reuse existing page objects — do not create parallel infrastructure.
- Load test data from `tests/data/`, not inline.
- Tag tests with `@smoke`, `@regression`, or `@critical` as appropriate.
- Use `test.step()` when a test flow contains more than 3 actions.
- Include at least one meaningful assertion.
- Follow the existing naming and import conventions.
- Verify the test in a live browser when browser tools are available.
- Run the generated test before reporting completion.

## Test data management

- Store reusable test data in `tests/data/`.
- Use JSON or CSV files for external test data.
- Do not hard-code credentials in test files.
- Read credentials from environment variables using `process.env`.
- Never commit `.env` files or sensitive information.
- Do not modify test data just to make a failing test pass.
- Follow the Node.js version's supported JSON import conventions.

## Environment and configuration

- Use `baseURL` from `playwright.config.js`.
- Do not hard-code application URLs in test files.
- Do not modify `playwright.config.js` without asking.
- Do not modify `src/fixtures/base.js` without asking.
- Do not add new npm dependencies without asking.
- Do not change the project's Node.js version without asking.
- Do not change the project's module system without asking.

## Forbidden

- Do not skip or comment out failing tests to make CI green.
- Do not use `page.evaluate()` unless there is no MCP tool alternative.
- Do not commit `.env`, credentials, `storage-state.json`, or authentication tokens.
- Do not modify `playwright.config.js` without asking.
- Do not add new npm dependencies without asking.
- Do not use `page.pause()` in committed code.
- Do not use `page.waitForTimeout()`.
- Do not use `waitForSelector()`.
- Do not weaken assertions to hide application defects.
- Do not delete existing tests without approval.
- Do not create `.ts` or `.spec.ts` files.
- Do not introduce TypeScript-specific syntax.
- Do not modify existing page objects or fixtures without asking.
- Do not silently change application behavior or test intent.

## When you (the agent) are unsure

- Ask a clarifying question before generating code.
- Prefer a smaller, focused change over a big refactor.
- If a required file does not exist, ask before creating it.
- If a locator cannot be uniquely identified, ask rather than guessing.
- If a test fails because of a genuine application defect, report the defect instead of weakening the test.
- If the root cause is unclear, investigate before making changes.

## Final reporting requirements

After completing a coding task, report:

1. Files created or modified.
2. Summary of changes.
3. Page objects reused.
4. Locators used and verification status.
5. Test execution command.
6. Test execution result (PASS/FAIL).
7. Any known issues or pending human approvals.

Never claim a test passed unless it was actually executed and passed.

## Core principle

Build reliable, maintainable, reusable Playwright JavaScript automation.

Preserve test intent, follow framework conventions, and prioritize meaningful test coverage over simply achieving a green test run.

When in doubt: ask, investigate, and report honestly.