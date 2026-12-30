import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";

const directory = new URL("../frontend/public/vm/", import.meta.url);
const v86Build = new URL(".", import.meta.resolve("v86"));
const biosSource = "https://raw.githubusercontent.com/copy/v86/cc37f35c43bf14865d74ad76879ecf9410f69eb1/bios";
const downloads = [
  {
    name: "seabios.bin",
    source: `${biosSource}/seabios.bin`,
    sha256: "73e3f359102e3a9982c35fce98eb7cd08f18303ac7f1ba6ebfbe6cdc1c244d98",
  },
  {
    name: "vgabios.bin",
    source: `${biosSource}/vgabios.bin`,
    sha256: "a4bc0d80cc3ca028c73dafa8fee396b8d054ce87ebd8abfbd31b06b437607880",
  },
  {
    name: "buildroot-bzimage68.bin",
    source: "https://i.copy.sh/buildroot-bzimage68.bin",
    sha256: "507a759c70ab7a490a233be454d0b5b88bc667956a410b531cb4edc091e2eb1c",
  },
];

function checksum(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

async function readExisting(file) {
  try {
    return await readFile(file);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return null;
  }
}

async function saveAsset(name, bytes) {
  const temporary = new URL(`.${name}.${randomUUID()}.tmp`, directory);
  try {
    await writeFile(temporary, bytes);
    await rename(temporary, new URL(name, directory));
  } finally {
    await rm(temporary, { force: true });
  }
}

async function downloadAsset({ name, source, sha256 }) {
  const current = await readExisting(new URL(name, directory));
  if (current && checksum(current) === sha256) return;

  console.log(`Downloading ${name} from ${source}`);
  const response = await fetch(source, { signal: AbortSignal.timeout(120_000) });
  if (!response.ok) throw new Error(`Could not download ${name} (HTTP ${response.status}).`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (checksum(bytes) !== sha256) throw new Error(`Checksum mismatch for ${name}.`);
  await saveAsset(name, bytes);
}

await mkdir(directory, { recursive: true });
await Promise.all(downloads.map(downloadAsset));

for (const name of ["v86.wasm", "v86-fallback.wasm"]) {
  const bytes = await readFile(new URL(name, v86Build));
  const current = await readExisting(new URL(name, directory));
  if (!current?.equals(bytes)) await saveAsset(name, bytes);
}
