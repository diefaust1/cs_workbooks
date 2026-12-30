import { spawnSync } from "node:child_process";
import { cp } from "node:fs/promises";

const site = new URL("../", import.meta.url);
const root = new URL("../", site);
const workbooks = ["cs/hardware", "cs/cs_farmer", "cs/terminal", "english"];

for (const workbook of workbooks) {
  const result = spawnSync(
    process.execPath,
    [process.env.npm_execpath, "run", "build", "--", "--base", "./"],
    { cwd: new URL(`${workbook}/`, root), stdio: "inherit" },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const homepage = spawnSync(process.execPath, ["node_modules/vite/bin/vite.js", "build"], {
  cwd: site,
  stdio: "inherit",
});
if (homepage.error) throw homepage.error;
if (homepage.status !== 0) process.exit(homepage.status ?? 1);

for (const workbook of workbooks) {
  await cp(new URL(`${workbook}/dist/`, root), new URL(`dist/${workbook.split("/").at(-1)}/`, site), {
    recursive: true,
  });
}
