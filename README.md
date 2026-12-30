# Learning resources

The homepage is the entry point for the combined site. It links to Computer Hardware, Robot Farmer, and the Linux Terminal under `cs/`, plus [English Tenses](english/docs.md) under `english/`. Each workbook can also run independently from its own folder.

## Homepage

The combined site is built and served from `homepage/`. Follow the [homepage docs](homepage/docs.md) to build, preview, or deploy it.

For standalone development, run `npm run dev` from the workbook's folder as usual.

## Browser tests

Playwright is installed at the repository root and uses Microsoft Edge. After installing the homepage and workbook dependencies, run these commands from the root. The test runner builds the homepage package and starts its own preview on port 4178. See the [terminal docs](cs/terminal/docs.md) for standalone terminal setup.

```powershell
npm.cmd ci
npm.cmd run test:e2e
npm.cmd run test:e2e -- --project terminal
```

Keep tests with their workbook and add a project in `playwright.config.js` when a workbook gets its own suite.
