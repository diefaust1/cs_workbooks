import { defineConfig, devices } from "@playwright/test";

const url = "http://127.0.0.1:4178";

export default defineConfig({
  use: {
    ...devices["Desktop Edge"],
    channel: "msedge",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "english", testDir: "./english/tests", use: { baseURL: `${url}/english/` } },
    { name: "homepage", testDir: "./homepage/tests", use: { baseURL: url } },
    { name: "terminal", testDir: "./cs/terminal/tests", use: { baseURL: `${url}/terminal/` } },
  ],
  webServer: {
    cwd: "./homepage",
    command: "npm run build && npm run preview -- --host 127.0.0.1 --port 4178 --strictPort",
    url,
  },
});
