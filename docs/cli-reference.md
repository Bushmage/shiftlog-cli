# CLI reference — ShiftLog

ShiftLog is a command-line tool for generating structured shift handoff reports in ring and pinion gear manufacturing environments. This reference documents all available commands, options, and expected behaviors.

---

## Global syntax

```
shiftlog <command> [options]
```

---

## Commands

### `init`

Creates a blank shift input template (JSON) in the current directory or at a specified path. Use this command to generate a fresh input file at the start of each shift.

**Syntax**

```
shiftlog init [--output <path>]
```

**Options**

| Option | Description |
|---|---|
| `--output <path>` | Write the template to a specific file path. If omitted, the file is created as `shift-input.json` in the current working directory. |

**Examples**

```bash
# Create template in the current directory
shiftlog init

# Create template at a specific path
shiftlog init --output /shifts/day-shift-2025-04-14.json
```

**Output**

```
Template created: /shifts/day-shift-2025-04-14.json
Fill in the fields and run: shiftlog generate --input <path/to/file>
```

**Exit behavior**

Returns exit code `1` if a file already exists at the target path. ShiftLog will not overwrite an existing file.

---

### `generate`

Reads a completed shift input file, validates the contents, and writes a formatted `.txt` shift report to the `reports/` directory.

**Syntax**

```
shiftlog generate --input <path>
```

**Options**

| Option | Description |
|---|---|
| `--input <path>` | Path to the completed shift input JSON file. Required. |

**Examples**

```bash
shiftlog generate --input shift-input.json
shiftlog generate --input /shifts/day-shift-2025-04-14.json
```

**Output**

```
Reading input file: shift-input.json

Report generated: /path/to/shiftlog-cli/reports/shiftlog-RP-Line-3-Day-2026-04-14T17-21-49.txt
```

Report filenames follow this pattern:

```
shiftlog-<lineId>-<shiftType>-<timestamp>.txt
```

**Exit behavior**

Returns exit code `1` if the input file is not found, cannot be read, contains invalid JSON, or fails field validation. Validation errors are printed to the terminal before the process exits. See [Validation errors](#validation-errors) below.

---

### `--help`

Displays usage information and exits.

**Syntax**

```
shiftlog --help
shiftlog -h
shiftlog
```

---

## Input file reference

The shift input file is a JSON document with the following fields. Use `shiftlog init` to generate a blank template.

### Top-level fields

| Field | Type | Required | Description |
|---|---|---|---|
| `shiftDate` | string | Yes | Date of the shift in `YYYY-MM-DD` format. |
| `shiftType` | string | Yes | Shift period. Must be `Day`, `Afternoon`, or `Night`. |
| `lineId` | string | Yes | Production line identifier (e.g., `RP-Line-3`). |
| `supervisorName` | string | Yes | Full name of the shift supervisor. |
| `operatorName` | string | Yes | Full name of the operator completing the report. |
| `productionCounts` | array | Yes | One or more production count entries. See [productionCounts](#productioncounts). |
| `downtimeEvents` | array | Yes | List of downtime events. Use `[]` if none occurred. |
| `equipmentFlags` | array | No | List of equipment observations to pass to the next shift. |
| `outgoingNotes` | string | No | Free-text notes for the incoming shift. |

### `productionCounts`

Each entry in the `productionCounts` array represents one part number run during the shift.

| Field | Type | Required | Description |
|---|---|---|---|
| `partNumber` | string | Yes | Part number as it appears on the traveler or work order. |
| `targetUnits` | number | Yes | Planned production quantity for the shift. |
| `completedUnits` | number | Yes | Total units completed, including any that were later rejected. |
| `rejectedUnits` | number | Yes | Units flagged as non-conforming. Use `0` if none. |

### `downtimeEvents`

Each entry in the `downtimeEvents` array represents one discrete downtime occurrence.

| Field | Type | Required | Description |
|---|---|---|---|
| `startTime` | string | No | Time downtime began, in `HH:MM` (24-hour) format. |
| `endTime` | string | No | Time operations resumed, in `HH:MM` (24-hour) format. |
| `durationMinutes` | number | No | Total downtime duration in minutes. |
| `station` | string | No | Work cell or station where the event occurred (e.g., `Hobbing Cell 2`). |
| `reasonCode` | string | No | Downtime reason code per plant standard (e.g., `DT-04`). |
| `description` | string | No | Brief description of the event and any corrective action taken. |
| `correctedBy` | string | No | Name of the person who resolved the event. |

### `equipmentFlags`

Each entry in the `equipmentFlags` array represents a piece of equipment requiring attention.

| Field | Type | Required | Description |
|---|---|---|---|
| `equipment` | string | No | Equipment name and component (e.g., `Hobbing Cell 2 — Collet Assembly`). |
| `severity` | string | No | Severity level: `WATCH`, `ACTION`, or `INFO`. |
| `note` | string | No | Description of the condition and recommended next step. |

---

## Validation errors

ShiftLog validates the input file before generating a report. If required fields are missing or contain invalid values, the process exits with a list of errors. Correct all listed errors before re-running `generate`.

**Example validation output**

```
Validation failed. Please fix the following before generating a report:

  - Missing required field: "shiftDate"
  - Missing required field: "operatorName"
  - Invalid shiftType "Evening". Must be one of: Day, Afternoon, Night
  - productionCounts[0]: missing required field "partNumber"
```

---

## Report output format

Generated reports are plain text (`.txt`) files written to the `reports/` directory. Reports are not overwritten — each run produces a new timestamped file.

**Sample report header**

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
```

Reports include the following sections in order: shift header, production summary with yield percentages, downtime events, equipment flags, and outgoing notes.

---

## Exit codes

| Code | Meaning |
|---|---|
| `0` | Command completed successfully. |
| `1` | Command failed due to a missing argument, file error, invalid JSON, or validation failure. |
