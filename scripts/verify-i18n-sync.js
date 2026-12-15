#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const dirs = ['messages', 'locales', 'public/locales', 'src/messages', 'src/locales', 'src/i18n'];
const targetDir = dirs.find(d => fs.existsSync(d) && fs.statSync(d).isDirectory());

if (!targetDir) process.exit(0);

const files = fs.readdirSync(targetDir).filter(f => f.endsWith('.json'));
if (files.length < 2) process.exit(0);

const getKeys = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? getKeys(v, `${prefix}${k}.`)
      : `${prefix}${k}`
  );

const maps = [];
for (const file of files) {
  try {
    const json = JSON.parse(fs.readFileSync(path.join(targetDir, file), 'utf8'));
    maps.push({ file, keys: new Set(getKeys(json)) });
  } catch (e) {
    console.error(`❌ [i18n-ai] JSON inválido en ${targetDir}/${file}: ${e.message}`);
    process.exit(2);
  }
}

const allKeys = new Set(maps.flatMap(m => [...m.keys]));
let hasErrors = false;

for (const { file, keys } of maps) {
  const missing = [...allKeys].filter(k => !keys.has(k));
  if (missing.length > 0) {
    const more = missing.length > 5 ? '...' : '';
    console.error(`❌ [i18n-ai] Faltan ${missing.length} claves en ${targetDir}/${file}: ${missing.slice(0, 5).join(', ')}${more}`);
    hasErrors = true;
  }
}

if (hasErrors) {
  console.error('Ejecuta /i18n-ai:i18n-sync antes de hacer commit.');
  process.exit(2);
}
