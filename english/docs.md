# English Tenses

Run `npm.cmd ci` and `npm.cmd run dev` from this folder. Run `npm.cmd run build` for a type-checked static build in `dist/`, then `npm.cmd run preview` to serve it.

Edit lessons in [src/tenses.ts](src/tenses.ts). Each lesson uses the same subject and verb for comparison. Its ending supplies the time context and final full stop. A link such as `#present-perfect` opens directly on that lesson without server rewrites.

The [homepage](../homepage/docs.md) also builds this site under `/english/`. Run `npm.cmd run test:e2e -- --project english` at the repository root to test that version.
