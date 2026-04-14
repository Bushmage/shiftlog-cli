#!/usr/bin/env node
'use strict';

const { generate } = require('../src/commands/generate');
const { init } = require('../src/commands/init');

const args = process.argv.slice(2);
const command = args[0];

function showHelp() {
  console.log(`
ShiftLog CLI — Ring & Pinion Gear Manufacturing Shift Handoff Tool

Usage:
  shiftlog <command> [options]

Commands:
  init [--output <path>]       Create a blank shift input template
  generate --input <path>      Generate a shift report from a completed input file

Options:
  --help                       Show this help message

Examples:
  shiftlog init
  shiftlog init --output /shifts/day-shift.json
  shiftlog generate --input shift-input.json
  `);
}

switch (command) {
  case 'init': {
    const outputIdx = args.indexOf('--output');
    const outputPath = outputIdx !== -1 ? args[outputIdx + 1] : null;
    init(outputPath);
    break;
  }
  case 'generate': {
    const inputIdx = args.indexOf('--input');
    const inputPath = inputIdx !== -1 ? args[inputIdx + 1] : null;
    generate(inputPath);
    break;
  }
  case '--help':
  case '-h':
  case undefined:
    showHelp();
    break;
  default:
    console.error(`Unknown command: "${command}"`);
    console.error('Run "shiftlog --help" for usage.');
    process.exit(1);
}
