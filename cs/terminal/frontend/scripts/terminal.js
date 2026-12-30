import { Terminal } from "@xterm/xterm";
import { V86 } from "v86";
import "@fontsource/courier-prime/latin-400.css";
import "@fontsource/courier-prime/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-700.css";
import "@xterm/xterm/css/xterm.css";
import "../css/style.css";

const status = document.querySelector("#status");
const settingsButton = document.querySelector("#settings-button");
const resetSettingsButton = document.querySelector("#reset-settings");
const resetButton = document.querySelector("#reset-session");
const container = document.querySelector("#terminal");
const terminalWindow = document.querySelector(".console");
const workbook = document.querySelector(".workbook");
const fontFamilies = {
  default: '"Workbook Default", monospace',
  "courier-prime": '"Courier Prime", monospace',
  "ibm-plex-mono": '"IBM Plex Mono", monospace',
};
const terminal = new Terminal({
  cols: 80,
  rows: 24,
  cursorBlink: true,
  fontFamily: "monospace",
  fontSize: 15,
  lineHeight: 1.2,
  theme: {
    background: "#000",
    foreground: "#fff",
    cursor: "#fff",
    selectionBackground: "#454545",
  },
});

function bindSetting(id, isValid, apply) {
  const input = document.getElementById(id);
  // The live value may already have been restored by the browser.
  const defaultValue = input instanceof HTMLSelectElement
    ? Array.from(input.options).find((option) => option.defaultSelected)?.value ?? input.options[0].value
    : input.defaultValue;
  const key = `terminal-workbook.${id}`;

  input.value = defaultValue;
  try {
    const saved = window.localStorage.getItem(key);
    if (isValid(saved)) input.value = saved;
  } catch {
    // The setting still works when browser storage is unavailable.
  }

  let committed = input.value;
  let applied = committed;
  apply(applied);

  function applyIfChanged(value) {
    if (value === applied) return;
    applied = value;
    apply(value);
  }

  input.addEventListener("input", () => {
    if (isValid(input.value)) applyIfChanged(input.value);
  });
  input.addEventListener("change", () => {
    if (!isValid(input.value)) {
      input.value = committed;
    } else {
      committed = input.value;
    }
    applyIfChanged(committed);
    try {
      window.localStorage.setItem(key, committed);
    } catch {
      // The selection still applies to the open page.
    }
  });

  resetSettingsButton.addEventListener("click", () => {
    input.value = defaultValue;
    committed = defaultValue;
    applyIfChanged(defaultValue);
    try {
      window.localStorage.removeItem(key);
    } catch {
      // The default still applies to the open page.
    }
  });
}

const isColor = (value) => /^#[0-9a-f]{6}$/i.test(value);
bindSetting("text-color", isColor, (color) => {
  terminal.options.theme = { ...terminal.options.theme, foreground: color, cursor: color };
});
bindSetting("border-color", isColor, (color) => {
  terminalWindow.style.borderColor = color;
});
const windowSizes = ["small", "default", "medium", "large"];
bindSetting("window-size", (value) => windowSizes.includes(value), (value) => {
  workbook.dataset.windowSize = value;
});

const fontSelect = document.getElementById("font-family");
bindSetting("font-family", (value) => Object.hasOwn(fontFamilies, value), async (value) => {
  const family = fontFamilies[value];
  // Load the font before xterm.js measures its character cells.
  await Promise.allSettled([
    document.fonts.load(`400 15px ${family}`),
    document.fonts.load(`700 15px ${family}`),
  ]);
  if (fontSelect.value === value) terminal.options.fontFamily = family;
});

const fontSize = document.getElementById("font-size");
bindSetting("font-size", (value) => {
  const size = Number(value);
  return Number.isInteger(size) && size >= Number(fontSize.min) && size <= Number(fontSize.max);
}, (value) => {
  terminal.options.fontSize = Number(value);
});

document.getElementById("increase-font-size").addEventListener("click", () => {
  fontSize.stepUp();
  fontSize.dispatchEvent(new Event("change", { bubbles: true }));
});
document.getElementById("decrease-font-size").addEventListener("click", () => {
  fontSize.stepDown();
  fontSize.dispatchEvent(new Event("change", { bubbles: true }));
});

terminal.open(container);

const screen = container.querySelector(".xterm-screen");
const fitTerminal = new ResizeObserver(() => {
  requestAnimationFrame(() => {
    const { width, height } = screen.getBoundingClientRect();
    if (width <= 0 || height <= 0) return;

    // Leave room for rounding when xterm.js converts cell sizes to CSS pixels.
    const cols = Math.max(2, Math.floor((container.clientWidth - 1) * terminal.cols / width));
    const rows = Math.max(1, Math.floor((container.clientHeight - 1) * terminal.rows / height));
    if (cols !== terminal.cols || rows !== terminal.rows) terminal.resize(cols, rows);
  });
});
fitTerminal.observe(container);
fitTerminal.observe(screen);

terminal.attachCustomKeyEventHandler((event) => {
  if (event.type === "keydown" && event.key === "Tab" && event.shiftKey) {
    event.preventDefault();
    settingsButton.focus();
    return false;
  }
  return true;
});

const asset = (name) => `${import.meta.env.BASE_URL}vm/${name}`;
const emulator = new V86({
  wasm_path: asset("v86.wasm"),
  bios: { url: asset("seabios.bin") },
  vga_bios: { url: asset("vgabios.bin") },
  bzimage: { url: asset("buildroot-bzimage68.bin"), async: false },
  filesystem: {},
  cmdline: "tsc=reliable mitigations=off random.trust_cpu=on",
  disable_keyboard: true,
  // The serial console does not use the guest's PS/2 mouse.
  disable_mouse: true,
  autostart: false,
});

// The pinned Buildroot image first opens a shell with this prompt.
const bootPrompt = "~% ";
const sessionPrompt = "user:~# ";
const bannerStart = "\x1e";
// Start a fresh interactive shell so the setup command stays out of its history.
const startSession = `printf '\\036Buildroot %s\\nBusyBox shell\\n\\n' "$(uname -sr)"; HISTFILE=/dev/null PS1='user:\\w# ' exec sh -i\r`;
const encoder = new TextEncoder();
let bootTail = "";
let startingSession = false;
let banner = null;
let ready = false;
const bootWait = window.setTimeout(() => {
  status.textContent = "Linux is taking longer to start. You can reset the session to retry.";
}, 30_000);

emulator.add_listener("serial0-output-byte", (byte) => {
  if (ready) {
    terminal.write(Uint8Array.of(byte));
    return;
  }

  const character = String.fromCharCode(byte);
  if (!startingSession) {
    bootTail = (bootTail + character).slice(-bootPrompt.length);
    if (bootTail === bootPrompt) {
      startingSession = true;
      emulator.serial_send_bytes(0, encoder.encode(startSession));
    }
    return;
  }

  if (character === bannerStart) {
    banner = "";
    return;
  }
  if (banner === null) return;

  banner += character;
  if (!banner.endsWith(sessionPrompt)) return;

  ready = true;
  window.clearTimeout(bootWait);
  terminal.write(banner, () => {
    status.dataset.state = "ready";
    status.textContent = "Linux ready";
    if (document.activeElement === document.body) terminal.focus();
  });
});

emulator.add_listener("download-error", ({ file_name }) => {
  window.clearTimeout(bootWait);
  status.textContent = `Could not load ${file_name}. Reset the session to retry.`;
});

terminal.onData((data) => {
  if (ready) emulator.serial_send_bytes(0, encoder.encode(data));
});

emulator.add_listener("emulator-loaded", () => {
  status.textContent = "Starting Linux…";
  emulator.run();
});

resetButton.addEventListener("click", () => {
  if (window.confirm("Reset Linux and discard files created in this session?")) {
    window.location.reload();
  }
});
