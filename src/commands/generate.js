'use strict';

const fs = require('fs');
const path = require('path');
const { parseInputFile } = require('../lib/parser');
const { formatReport } = require('../lib/formatter');

function generate(inputPath) {
  if (!inputPath) {
    console.error('Error: No input file specified.');
    console.error('Usage: shiftlog generate --input <path/to/shift.json>');
    process.exit(1);
  }

  console.log(`Reading input file: ${inputPath}`);
  const data = parseInputFile(inputPath);

  const report = formatReport(data);

  const reportsDir = path.resolve(__dirname, '../../reports');
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const filename = `shiftlog-${data.lineId}-${data.shiftType}-${timestamp}.txt`;
  const outPath = path.join(reportsDir, filename);

  fs.writeFileSync(outPath, report, 'utf8');

  console.log(`\nReport generated: ${outPath}`);
}

module.exports = { generate };
