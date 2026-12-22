# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com
**Seed:** tests/seed.spec.js
**Date:** 2026-12-22

## Overview

This plan covers the SauceDemo login page's successful and error-handling paths requested for standard, locked-out, incomplete, and invalid credentials. The scenarios verify navigation, page state, and user-visible error messages while keeping each flow independent.

## Preconditions
- The application is reachable at https://www.saucedemo.com.
- Each scenario starts from a logged-out login page, with no retained session or authentication state.
- The password for all supplied scenarios is `secret_sauce`.
- Login page fields and the Login button are available.

## Scenarios

### Scenario 1.1 — Standard user successfully logs in
- **Priority:** P0
- **Tags:** @smoke | @critical
- **Preconditions:** Logged-out login page.
- **Steps:**
  1. Navigate to https://www.saucedemo.com — expected: the login page is displayed.
  2. Enter `standard_user` in Username and `secret_sauce` in Password — expected: the entered values are retained in the fields.
  3. Select Login — expected: the application navigates to the inventory page.
- **Assertions:**
  - The URL ends in `/inventory.html`.
  - The inventory page heading `Products` is visible.
  - At least one inventory item is visible.
- **Edge cases considered:** Successful login with valid credentials for an allowed account; browser session should not be reused from another scenario.

### Scenario 1.2 — Locked-out user receives locked error
- **Priority:** P0
- **Tags:** @smoke | @critical
- **Preconditions:** Logged-out login page.
- **Steps:**
  1. Navigate to https://www.saucedemo.com — expected: the login page is displayed.
  2. Enter `locked_out_user` in Username and `secret_sauce` in Password — expected: the entered values are retained in the fields.
  3. Select Login — expected: login remains on the login page and an error alert is shown.
- **Assertions:**
  - The page remains at the login URL.
  - The error contains `Sorry, this user has been locked out.`
- **Edge cases considered:** Valid password paired with a denied account; confirm no inventory page or authenticated session is reached.

### Scenario 1.3 — Empty username submission
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Logged-out login page; Username and Password fields are empty.
- **Steps:**
  1. Navigate to https://www.saucedemo.com — expected: the login page is displayed.
  2. Leave Username empty and enter `secret_sauce` in Password — expected: Password is populated and Username remains empty.
  3. Select Login — expected: login remains on the login page and a validation error is shown.
- **Assertions:**
  - The error contains `Username is required`.
  - The login page remains visible.
- **Edge cases considered:** Missing only Username while Password is supplied; whitespace-only username is not specified and should not be inferred.

### Scenario 1.4 — Empty password submission
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Logged-out login page; Username and Password fields are empty.
- **Steps:**
  1. Navigate to https://www.saucedemo.com — expected: the login page is displayed.
  2. Enter `standard_user` in Username and leave Password empty — expected: Username is populated and Password remains empty.
  3. Select Login — expected: login remains on the login page and a validation error is shown.
- **Assertions:**
  - The error contains `Password is required`.
  - The login page remains visible.
- **Edge cases considered:** Missing only Password while Username is supplied; whitespace-only password is not specified and should not be inferred.

### Scenario 1.5 — Invalid credentials
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Logged-out login page.
- **Steps:**
  1. Navigate to https://www.saucedemo.com — expected: the login page is displayed.
  2. Enter an unknown username, such as `invalid_user`, and `secret_sauce` in Password — expected: the entered values are retained.
  3. Select Login — expected: login remains on the login page and an error alert is shown.
- **Assertions:**
  - The error contains `Username and password do not match any user in this service`.
  - The login page remains visible and no inventory page is reached.
- **Edge cases considered:** Unknown username with an otherwise valid-format password; also applicable in principle to known username/incorrect password combinations.

## Not covered (and why)
- Both fields empty — this is not one of the requested scenarios, although it overlaps empty-field validation.
- Known username with incorrect password — the invalid-credentials scenario can cover mismatch behavior, but the requested credential pair was not specified.
- Account types and inventory behavior beyond the standard login success — outside the requested login scope.
- Password masking, keyboard submission, and session persistence — useful follow-up coverage but not requested.
