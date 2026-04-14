'use strict';

const fs = require('fs');
const path = require('path');

function init(outputPath) {
  const dest = outputPath
    ? path.resolve(outputPath)
    : path.resolve(process.cwd(), 'shift-input.json');

  if (fs.existsSync(dest)) {
    console.error(`Error: File already exists at ${dest}. Choose a different name or location.`);
    process.exit(1);
  }

  const templatePath = path.resolve(__dirname, '../templates/shift-template.json');
  const template = fs.readFileSync(templatePath, 'utf8');
  fs.writeFileSync(dest, template, 'utf8');

  console.log(`Template created: ${dest}`);
  console.log('Fill in the fields and run: shiftlog generate --input <path/to/file>');
}

module.exports = { init };
