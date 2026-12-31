import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'www');

const STATIC_FILES = [
  'styles.css',
  'levels.js',
  'materials.js',
  'ui-icons.js',
  'vfx.js',
  'ambient.js',
  'renderer.js'
];

function ensureCleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function copyDirRecursive(srcDir, dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, dstPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function main() {
  ensureCleanDir(OUT_DIR);

  // 1. Copy index.html without any local-only debug script tags
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  html = html.replace(/\s*<script\s+src="debug\.js[^"]*"><\/script>\s*/gi, '\n');
  fs.writeFileSync(path.join(OUT_DIR, 'index.html'), html, 'utf8');

  // 2. Copy game.js without local-only __KRAL_DEBUG__ hook
  let gameJs = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');
  gameJs = gameJs.replace(/\r?\n  \/\/ ---- Local Developer Debug API Hook[\s\S]*?\r?\n  \};\r?\n/, '\n');
  fs.writeFileSync(path.join(OUT_DIR, 'game.js'), gameJs, 'utf8');

  // 3. Copy all core production JS & CSS files
  for (const rel of STATIC_FILES) {
    fs.copyFileSync(path.join(ROOT, rel), path.join(OUT_DIR, rel));
  }

  // 4. Copy all visual assets (3D maps, 4K textures, fox sprites, throne hall layers)
  copyDirRecursive(path.join(ROOT, 'assets'), path.join(OUT_DIR, 'assets'));

  console.log('[build-web] Built Block Roll Capacitor web bundle -> www/');
}

main();
