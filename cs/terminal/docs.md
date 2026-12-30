# Build the CLI practice workbook

The first version opens to an interactive Linux shell where students can type commands freely. v86 runs a small Buildroot Linux guest, and xterm.js displays its serial console and sends keyboard input to it. The workbook runs as a static Vite site.

The terminal should support these everyday shell features from the start.

- Navigate and list directories with `pwd`, `cd`, and `ls`, using both relative and absolute paths.
- Create and manage files and directories with `mkdir`, `touch`, `cp`, `mv`, and `rm`. Read and search text with `cat` and `grep`.
- Use quoted arguments, filename wildcards, pipes (`|`), and redirection (`>`, `>>`, and `<`).
- Edit the current command with Backspace and the arrow keys, recall commands with Up and Down, complete paths with Tab, paste text, and interrupt a running command with Ctrl+C.

Buildroot uses BusyBox for many of its commands, so some flags can differ from their GNU equivalents. Start with the guest from v86's serial example. If a required command or shell feature is missing, enable it in the guest image. Package installation, guest networking, and files that survive a page reload are outside the first version. [BusyBox overview](https://busybox.net/about.html) · [v86 serial example](https://github.com/copy/v86/blob/master/examples/serial.html)

## 1. Install dependencies and start the workbook

Use Node.js 22.12 or newer. From the repository root, run these PowerShell commands and open the local address printed by Vite. [Vite setup guide](https://vite.dev/guide/)

```powershell
Set-Location cs/terminal
npm.cmd ci
npm.cmd run dev
```

A new session displays the Linux kernel version and a `user:~#` prompt. The prompt shows the current path and uses `~` as shorthand for the guest's home directory. Open the gear in the top-right corner and choose **Reset session** to start a fresh guest. Press Shift+Tab to move from the terminal to Settings. Resetting or reloading clears files created during the session.

In Settings, **Text color** changes the default terminal text and cursor, and **Border color** changes the outline around the terminal. The **Font** dropdown offers the existing default (Consolas where installed, with Liberation Mono as the open-source fallback), Courier Prime (serif), and IBM Plex Mono (sans serif). Enter a whole number from 10 to 28 in **Font size (px)**. The default is 15. The browser remembers these settings across session resets. [Liberation Mono](https://github.com/liberationfonts/liberation-fonts/releases/tag/2.1.5) · [Courier Prime](https://github.com/quoteunquoteapps/CourierPrime) · [IBM Plex Mono](https://github.com/IBM/plex)

## 2. Prepare the emulator and Linux guest

The development server and production build both run `npm run setup:vm` automatically. The script copies both WebAssembly builds from the installed v86 package and downloads the firmware and Buildroot kernel into `frontend/public/vm/`. Initial setup needs access to the npm registry, GitHub, and the v86 image server. Later builds can reuse the verified files. The assets are served from the same origin as the workbook. [v86 image downloads](https://github.com/copy/v86/blob/master/Readme.md#testing) · [Vite public directory](https://vite.dev/guide/assets.html#the-public-directory)

The sources and SHA-256 checksums for the firmware and kernel are recorded in [scripts/setup-vm.js](scripts/setup-vm.js). The v86 package version is pinned in `package-lock.json`. Include the applicable license notices and source information before redistributing the built assets.

## 3. Build the terminal page

[frontend/index.html](frontend/index.html) defines the terminal, startup status, and Settings popover. [frontend/css/style.css](frontend/css/style.css) centers the white-outlined terminal on a black page. **Window size** offers Small, Default, Medium, and Large. Font size changes how many rows and columns fit inside the frame. Long lines wrap at the right edge. **Reset settings** restores the default colors, font, font size, and window size while keeping the current Linux session open.

## 4. Connect the Linux serial console

[frontend/scripts/terminal.js](frontend/scripts/terminal.js) starts v86 and relays UTF-8 bytes between the guest's first serial port and xterm.js. It uses the initial guest prompt to start an interactive shell with the session banner and a `#` prompt. If you switch guest images, check that the new guest exposes a shell on `ttyS0` and update the expected startup prompt. [xterm.js Terminal API](https://xtermjs.org/docs/api/terminal/classes/terminal/) · [v86 API definitions](https://github.com/copy/v86/blob/master/v86.d.ts)

## 5. Verify the production build before sharing

Run the following from `cs/terminal/`. The build writes the static site to `dist/`, including the guest assets under `dist/vm/`.

```powershell
npm.cmd run build
npm.cmd run preview
```

- [ ] Confirm that the preview boots to a Linux prompt on the browsers and devices students will use.
- [ ] Verify the commands and shell features listed above in the browser students will use. Use a temporary directory in the guest for file operations. Test Enter, line editing, command history, Tab completion, paste, and Ctrl+C using a running command such as `sleep 10`.
- [ ] Create a file in the guest. Cancel a reset and confirm the file is still present. Confirm a reset and check that the prompt returns and the file is gone. Reloading should also start a fresh session.
- [ ] Open the workbook in two tabs and check that each tab has its own guest files. Check the page at classroom screen sizes and make sure keyboard users can reach and leave the terminal.
- [ ] If hosting under a path such as `/terminal/`, open the deployed URL with its trailing slash and verify that the guest assets load. The build uses relative asset URLs. [Vite public base path](https://vite.dev/guide/build.html#public-base-path)

With Microsoft Edge installed, run `npm.cmd run test:e2e -- --project terminal` from the repository root to check the Settings controls using the shared Playwright configuration. [Repository setup](../../README.md)

## Later additions

- Guided student exercises.
