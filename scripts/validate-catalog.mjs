import { createHash } from 'node:crypto';
import { lstat, readFile } from 'node:fs/promises';
import { isUtf8 } from 'node:buffer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const CATEGORIES = new Set(['buck', 'boost', 'buck-boost', 'isolated', 'charge-pump', 'other']);
const MAX_FILES = 128;
const MAX_FILE_BYTES = 8_000_000;
const MAX_PCB_BYTES = 20_000_000;
const MAX_PROJECT_BYTES = 96_000_000;
const ID_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
const SHA_RE = /^[a-f0-9]{64}$/;

function safeRelative(value) {
  if (typeof value !== 'string' || !value || value.length > 240) return false;
  const parts = value.split('/');
  if (parts.length > 9) return false;
  return parts.every(
    (seg) =>
      seg.length > 0 &&
      seg.length <= 160 &&
      seg !== '.' &&
      seg !== '..' &&
      !seg.startsWith('.') &&
      !/[<>:"/\\|?*\x00-\x1f]/.test(seg) &&
      !/[. ]$/.test(seg),
  );
}

function allowedNativeFile(name) {
  if (!safeRelative(name)) return false;
  const base = path.posix.basename(name);
  if (/\.kicad_prl$/i.test(base)) return false;
  return (
    /\.kicad_(?:pro|sch|pcb|dru|wks|sym|mod|jobset)$/i.test(base) ||
    base === 'sym-lib-table' ||
    base === 'fp-lib-table'
  );
}

async function assertRegularPath(absPath) {
  const info = await lstat(absPath);
  if (info.isSymbolicLink() || !info.isFile()) {
    throw new Error(`Catalog entry must be a regular unlinked file: ${absPath}`);
  }
  return info;
}

const raw = await readFile(path.join(root, 'catalog.json'), 'utf8');
const catalog = JSON.parse(raw);
if (catalog.format !== 'openelectronics-community-catalog' || catalog.version !== 1) {
  throw new Error('Unsupported catalog format or version.');
}
if (!Array.isArray(catalog.projects) || catalog.projects.length === 0 || catalog.projects.length > 512) {
  throw new Error('Catalog projects array must contain 1..512 entries.');
}

const ids = new Set();
for (const project of catalog.projects) {
  if (!ID_RE.test(project.id) || ids.has(project.id)) {
    throw new Error(`Invalid or duplicate project id: ${project.id}`);
  }
  ids.add(project.id);
  if (!CATEGORIES.has(project.category)) {
    throw new Error(`Invalid category for ${project.id}: ${project.category}`);
  }
  if (!safeRelative(project.path) || !project.path.startsWith('projects/')) {
    throw new Error(`Invalid project path for ${project.id}: ${project.path}`);
  }
  if (!allowedNativeFile(project.entry) || !/\.kicad_(?:pro|sch|pcb)$/i.test(project.entry)) {
    throw new Error(`Invalid entry file for ${project.id}: ${project.entry}`);
  }
  if (!Array.isArray(project.files) || project.files.length === 0 || project.files.length > MAX_FILES) {
    throw new Error(`Invalid files list for ${project.id}`);
  }
  let totalBytes = 0;
  let sawEntry = false;
  const seenFiles = new Set();
  for (const file of project.files) {
    if (!allowedNativeFile(file.name) || seenFiles.has(file.name.toLowerCase())) {
      throw new Error(`Invalid or duplicate file in ${project.id}: ${file.name}`);
    }
    seenFiles.add(file.name.toLowerCase());
    if (file.name === project.entry) sawEntry = true;
    if (!SHA_RE.test(file.sha256) || !Number.isSafeInteger(file.bytes) || file.bytes < 0) {
      throw new Error(`Invalid file metadata in ${project.id}: ${file.name}`);
    }
    const maxBytes = /\.kicad_pcb$/i.test(file.name) ? MAX_PCB_BYTES : MAX_FILE_BYTES;
    if (file.bytes > maxBytes) {
      throw new Error(`File exceeds limit in ${project.id}: ${file.name}`);
    }
    totalBytes += file.bytes;
    if (totalBytes > MAX_PROJECT_BYTES) {
      throw new Error(`Project exceeds 96 MB limit: ${project.id}`);
    }
    const abs = path.join(root, ...project.path.split('/'), ...file.name.split('/'));
    const info = await assertRegularPath(abs);
    if (info.size !== file.bytes) {
      throw new Error(`Byte count mismatch for ${project.id}/${file.name}`);
    }
    const buf = await readFile(abs);
    if (buf.includes(0)) {
      throw new Error(`NUL byte found in ${project.id}/${file.name}`);
    }
    if (/\.kicad_(?:pro|sch|pcb)$/i.test(file.name) && !isUtf8(buf)) {
      throw new Error(`Invalid UTF-8 in ${project.id}/${file.name}`);
    }
    const digest = createHash('sha256').update(buf).digest('hex');
    if (digest !== file.sha256) {
      throw new Error(`SHA-256 mismatch for ${project.id}/${file.name}`);
    }
  }
  if (!sawEntry) throw new Error(`Entry file missing from files list in ${project.id}`);
  if (project.totalBytes !== totalBytes) {
    throw new Error(`totalBytes mismatch in ${project.id}`);
  }
}
console.log(`Validated ${catalog.projects.length} community KiCad projects.`);
