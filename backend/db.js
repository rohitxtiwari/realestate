// db.js
// A minimal, dependency-free "database" built on JSON files.
// Kept intentionally simple (vanilla JS, no ORM) since the brief asked
// for a plain JS backend rather than a full Node/Express + real DB setup.

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');

function filePath(name) {
  return path.join(DATA_DIR, `${name}.json`);
}

function readTable(name) {
  const raw = fs.readFileSync(filePath(name), 'utf-8');
  return JSON.parse(raw || '[]');
}

function writeTable(name, records) {
  fs.writeFileSync(filePath(name), JSON.stringify(records, null, 2), 'utf-8');
}

function nextId(records) {
  const max = records.reduce((m, r) => Math.max(m, parseInt(r.id, 10) || 0), 0);
  return String(max + 1);
}

module.exports = { readTable, writeTable, nextId };
