# ShiftLog — operator quick-start guide

**Version:** 1.0
**Applies to:** Ring and pinion gear manufacturing lines
**Audience:** Line operators and shift supervisors

---

## What is ShiftLog?

ShiftLog is a command-line tool that helps you record shift activity and generate a printed handoff report at the end of your shift. Instead of filling out a paper log or a shared spreadsheet, you complete a structured input file on the line computer, run one command, and ShiftLog produces a formatted report that gets saved automatically.

The report covers everything the incoming shift needs: production counts and yield, downtime events and what was done to resolve them, any equipment concerns, and your outgoing notes.

---

## Before you start

ShiftLog must be installed on your line computer before first use. If you do not see a `shiftlog` command when you open the terminal, contact your IT administrator. See the IT Deployment Guide for setup instructions.

You will need:
- Access to the terminal on your line computer
- A completed shift input file (see [Step 1](#step-1-create-your-input-file) below)

---

## Step 1 — Create your input file

At the start of your shift, open the terminal and run:

```bash
shiftlog init
```

This creates a file called `shift-input.json` in your current folder. Open that file in any text editor and you will see a blank template ready to fill in.

If you want to save the file with a specific name or location, use the `--output` option:

```bash
shiftlog init --output /shifts/day-shift-2025-04-14.json
```

---

## Step 2 — Fill in the input file

Open `shift-input.json` in a text editor. Fill in each field as your shift progresses. You do not have to complete it all at once — save as you go and finish before the end of your shift.

### Shift information

These fields identify the shift. All are required.

| Field | What to enter |
|---|---|
| `shiftDate` | Today's date in YYYY-MM-DD format. Example: `"2025-04-14"` |
| `shiftType` | Your shift period: `"Day"`, `"Afternoon"`, or `"Night"` |
| `lineId` | Your line identifier. Example: `"RP-Line-3"` |
| `supervisorName` | Your supervisor's full name |
| `operatorName` | Your full name |

### Production counts

Record one entry per part number you ran this shift. Copy the part number exactly from your traveler or work order.

```json
"productionCounts": [
  {
    "partNumber": "41212-60060",
    "targetUnits": 240,
    "completedUnits": 228,
    "rejectedUnits": 4
  }
]
```

If you ran more than one part number, add another entry inside the brackets separated by a comma.

> **Note on rejected units:** Enter the total number of units flagged as non-conforming during your shift, regardless of whether they were dispositioned. Enter `0` if none were rejected.

### Downtime events

Record one entry for each downtime event. If your shift had no downtime, leave the array empty:

```json
"downtimeEvents": []
```

If downtime occurred, fill in what you know:

```json
"downtimeEvents": [
  {
    "startTime": "09:14",
    "endTime": "09:47",
    "durationMinutes": 33,
    "station": "Hobbing Cell 2",
    "reasonCode": "DT-04",
    "description": "Hob arbor runout exceeded tolerance. Arbor pulled and replaced.",
    "correctedBy": "Marcus Hensley"
  }
]
```

Use 24-hour time format (e.g., `14:30` for 2:30 PM). Reason codes come from the plant downtime reason code list posted at each cell.

### Equipment flags

Use this section to flag any equipment concerns for the incoming shift. This is not a work order — it is a heads-up. If the issue requires immediate maintenance action, notify your supervisor directly.

```json
"equipmentFlags": [
  {
    "equipment": "Hobbing Cell 2 — Collet Assembly",
    "severity": "WATCH",
    "note": "Collet showing wear. Recommend inspection before next Day shift."
  }
]
```

Use one of these severity levels:

| Severity | When to use |
|---|---|
| `WATCH` | Monitor but not urgent. Informational for the incoming shift. |
| `ACTION` | Needs attention before or during the next shift. |
| `INFO` | General observation, no action required. |

If you have no equipment flags, leave the array empty: `"equipmentFlags": []`

### Outgoing notes

Use this field for anything that does not fit elsewhere — quality holds, material shortages, work-in-progress status, or anything the incoming operator needs to know.

```json
"outgoingNotes": "Part 41212-60060 ran slightly under target due to hobbing downtime. Quality holds on 4 rejected units flagged for CMM review. Lapping compound stock is low — recommend replenishment before Afternoon shift."
```

---

## Step 3 — Generate your report

When your shift is complete and the input file is filled in, run:

```bash
shiftlog generate --input shift-input.json
```

If you saved your file under a different name or path, use that path instead:

```bash
shiftlog generate --input /shifts/day-shift-2025-04-14.json
```

ShiftLog will validate your input and write a report to the `reports/` folder. You will see a confirmation message with the full file path:

```
Reading input file: shift-input.json

Report generated: /path/to/reports/shiftlog-RP-Line-3-Day-2026-04-14T17-21-49.txt
```

---

## If something goes wrong

### "Validation failed" message

If your input file has missing or incorrect fields, ShiftLog will list the problems and stop. Fix each item listed and run the command again.

```
Validation failed. Please fix the following before generating a report:

  - Missing required field: "shiftDate"
  - Invalid shiftType "Evening". Must be one of: Day, Afternoon, Night
```

### "Input file not found" message

The path you entered does not match where the file was saved. Check the filename and folder, then re-run the command with the correct path.

### "Invalid JSON" message

The input file has a formatting error — a missing comma, an unclosed bracket, or a similar issue. Open the file in a text editor and look for red highlighting or syntax errors near the line number mentioned in the error. If you are unsure, ask your supervisor or IT contact.

---

## What the report looks like

The generated report is a plain text file with six sections:

1. Shift header (date, shift, line, supervisor, operator)
2. Production summary (part numbers, targets, completions, rejections, yield %)
3. Downtime events (time, station, reason code, description)
4. Equipment flags (severity and notes)
5. Outgoing notes

Reports are saved automatically to the `reports/` folder and are never overwritten. Each report filename includes the line ID, shift type, and timestamp so you can find past reports easily.

---

## Quick reference

| Task | Command |
|---|---|
| Create a blank input file | `shiftlog init` |
| Create a blank input file with a custom name | `shiftlog init --output <path>` |
| Generate a report | `shiftlog generate --input <path>` |
| Show help | `shiftlog --help` |
