# SauceDemo login checks

**Thileepan K S**  
Shramii QA and Testing, Task 6

These three Playwright tests check whether the [SauceDemo practice shop](https://www.saucedemo.com/) distinguishes a locked account from a mistyped password. A generic refusal would fail both message checks.

## Run locally

Install Node.js 24 LTS with npm. Use a terminal on macOS or Linux, or Command Prompt on Windows, in the directory containing `package.json`. An internet connection is required for setup and to reach the practice shop.

```sh
npm ci
npx playwright install chromium
npm test
```

On Linux systems missing browser libraries, use `npx playwright install --with-deps chromium` for the installation step. This may require administrator access.

## What to expect

A successful run ends with **3 passed**. Each test gets a new browser context so that a previous login cannot mask a failed test. The runner submits the form once per case, one case at a time, with no automatic retries.

| ID | Input | Expected result |
| --- | --- | --- |
| L01 | `standard_user` with the published demo password | The browser reaches `/inventory.html`, displays Products and a visible item, and shows no login error. |
| L02 | `locked_out_user` with the published demo password | `Epic sadface: Sorry, this user has been locked out.` |
| L03 | `standard_user` with one deliberately incorrect password | `Epic sadface: Username and password do not match any user in this service` |

Both refusal tests require the correct visible message, the original login URL, an enabled Login button and no visible inventory. Playwright waits for each expected UI state.

## Inspect a result

Run `npm run report` to view the local HTML report. Select any case to inspect its steps and final screenshot. Playwright also saves the screenshots under `test-results/`. Save evidence before rerunning because the next run replaces these files.

To watch a single case, run `npm test -- --headed -g L02`. Substitute `L01` or `L03` as needed.

## Scope

The tests use only SauceDemo’s published practice accounts. No Shramii account or personal credentials are required. AI assistance was used to draft the checks, configuration and run instructions.
