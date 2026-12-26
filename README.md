# SDET Unicorns · Playwright tests

End-to-end tests for the [SDET Unicorns practice site](https://practice.sdetunicorns.com) using Playwright and TypeScript. The suite covers the home page, blog, contact form and account area.

## Run locally

Use Node.js and npm. Review the login setup in `utils/global-setup.ts` before running the suite. Use a dedicated test account on the practice site. The global setup launches Chromium and saves both guest and signed-in browser state.

```sh
npm ci
npx playwright install --with-deps
npx playwright test
npx playwright show-report
```

To run a single spec, use `npx playwright test tests/blog.spec.ts`. Global setup still runs for a single spec.

## Project structure

| Path | Purpose |
| --- | --- |
| `tests/` | Test scenarios and assertions |
| `pages/` | Page objects and locators |
| `test-data/` | Inputs and expected values |
| `playwright.config.ts` | Browser and reporting settings |

Keep `loggedInState.json` and `notLoggedInState.json` out of version control. These files can contain session cookies.

## Continuous integration

The Playwright workflow runs on pushes and pull requests targeting main or master. It is configured to upload the HTML report as the `playwright-report` artifact. Results depend on the availability of the external practice site.
