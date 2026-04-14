'use strict';

const fs = require('fs');
const path = require('path');
const { validate } = require('./validator');

function parseInputFile(filePath) {
  const resolved = path.resolve(filePath);

  if (!fs.existsSync(resolved)) {
    console.error(`Error: Input file not found: ${resolved}`);
    process.exit(1);
  }

  let raw;
  try {
    raw = fs.readFileSync(resolved, 'utf8');
  } catch (err) {
    console.error(`Error: Could not read file: ${err.message}`);
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    console.error(`Error: Invalid JSON in input file. ${err.message}`);
    process.exit(1);
  }

  const errors = validate(data);
  if (errors.length > 0) {
    console.error('Validation failed. Please fix the following before generating a report:\n');
    errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }

  return data;
}

module.exports = { parseInputFile };
