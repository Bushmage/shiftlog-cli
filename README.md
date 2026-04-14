# ShiftLog CLI

A command-line tool for generating structured shift handoff reports in ring and pinion gear manufacturing. Operators fill out a JSON input file during their shift and run one command to produce a formatted plain-text report — covering production counts, downtime events, equipment flags, and outgoing notes.

---

## Why this exists

Shift handoffs in manufacturing are a known failure point. Critical information gets lost between shifts — a downtime event with no root cause recorded, a part running under target with no explanation, an equipment concern that never made it to the incoming operator. ShiftLog gives line teams a consistent, low-friction way to capture and pass that information in a format that is readable, archivable, and searchable.

---

## Features

- `shiftlog init` — generates a blank input template to fill out during the shift
- `shiftlog generate` — validates the input and produces a timestamped `.txt` report
- Field validation with plain-language error messages before report generation
- Automatic yield percentage calculation per part number
- Downtime totals aggregated across all events
- Equipment flags with severity levels (`WATCH`, `ACTION`, `INFO`)
- Reports saved to `reports/` with timestamped filenames — never overwritten

---

## Sample output

```
============================================================
  SHIFTLOG — SHIFT HANDOFF REPORT
  Ring & Pinion Gear Manufacturing
============================================================

Report generated:             4/14/2026, 1:21:49 PM
Shift date:                   2025-04-14
Shift:                        Day
Line ID:                      RP-Line-3
Supervisor:                   Diane Kowalski
Operator:                     Marcus Hensley

------------------------------------------------------------
  PRODUCTION SUMMARY
------------------------------------------------------------
Part Number         Target    Completed   Rejected  Yield
------------------------------------------------------------
41212-60060         240       228         4         98.2%
41201-60100         180       175         2         98.9%

  Total target units:         420
  Total completed units:      403
  Total rejected units:       6

------------------------------------------------------------
  DOWNTIME EVENTS
------------------------------------------------------------
  Event 1:
    Time:       09:14 - 09:47
    Duration:   33 min
    Station:    Hobbing Cell 2
    Reason:     DT-04
    Description: Hob arbor runout exceeded tolerance. Arbor pulled and replaced.
    Corrected by: Marcus Hensley

  Total downtime this shift: 48 min

------------------------------------------------------------
  EQUIPMENT FLAGS
------------------------------------------------------------
  [WATCH] Hobbing Cell 2 — Collet Assembly: Collet showing wear. Recommend inspection before next Day shift.

------------------------------------------------------------
  OUTGOING NOTES
------------------------------------------------------------
  Part 41212-60060 ran slightly under target due to hobbing downtime. Quality holds on
  4 rejected units — flagged for CMM review. Lapping compound stock is low.

============================================================
  END OF REPORT
============================================================
```

---

## Requirements

- Node.js v18 or later
- npm v8 or later

---

## Installation

```bash
git clone https://github.com/bushmage/shiftlog-cli.git
cd shiftlog-cli
npm install
npm install -g .
```

After global install, the `shiftlog` command is available from any directory.

---

## Usage

**Create a blank input template:**

```bash
shiftlog init
```

**Generate a report from a completed input file:**

```bash
shiftlog generate --input shift-input.json
```

**Show help:**

```bash
shiftlog --help
```

---

## Input file

The input file is a JSON document. Run `shiftlog init` to generate a blank template, or see [`examples/sample-shift.json`](examples/sample-shift.json) for a fully filled-in example.

Key fields:

| Field | Required | Description |
|---|---|---|
| `shiftDate` | Yes | Date in `YYYY-MM-DD` format |
| `shiftType` | Yes | `Day`, `Afternoon`, or `Night` |
| `lineId` | Yes | Line identifier (e.g., `RP-Line-3`) |
| `supervisorName` | Yes | Shift supervisor full name |
| `operatorName` | Yes | Operator full name |
| `productionCounts` | Yes | Array of part number entries with target, completed, and rejected counts |
| `downtimeEvents` | Yes | Array of downtime events (use `[]` if none) |
| `equipmentFlags` | No | Equipment concerns for the incoming shift |
| `outgoingNotes` | No | Free-text notes for the incoming operator |

---

## Documentation

Full documentation is in the [`docs/`](docs/) folder:

| Document | Audience | Description |
|---|---|---|
| [`cli-reference.md`](docs/cli-reference.md) | All users | Complete command, option, and input field reference |
| [`user-guide.md`](docs/user-guide.md) | Line operators | Step-by-step guide to completing and submitting a shift report |
| [`it-deployment-sop.md`](docs/it-deployment-sop.md) | IT administrators | Installation, configuration, and troubleshooting |

---

## Project structure

```
shiftlog-cli/
├── bin/shiftlog.js               # CLI entry point
├── src/
│   ├── commands/
│   │   ├── generate.js           # generate command
│   │   └── init.js               # init command
│   ├── lib/
│   │   ├── parser.js             # Input file reader and validator caller
│   │   ├── formatter.js          # Report builder
│   │   └── validator.js          # Field validation logic
│   └── templates/
│       └── shift-template.json   # Blank input template
├── examples/
│   └── sample-shift.json         # Filled-in example input
├── reports/                      # Generated reports (gitignored)
└── docs/                         # Documentation suite
```

---

## About this project

ShiftLog CLI is a portfolio project built to demonstrate AI-assisted development and technical documentation practices. The tool was built with Claude (Anthropic) and documented with a full suite of operator-facing and IT-facing artifacts. The manufacturing context — ring and pinion gear production — reflects real domain experience in automotive and industrial manufacturing documentation.

---

## License

MIT
