# ShiftLog CLI — IT deployment and setup SOP

**Document number:** SL-IT-001
**Version:** 1.0
**Effective date:** 2025-04-14
**Audience:** IT administrators and systems technicians
**Purpose:** Provides step-by-step instructions for installing and configuring ShiftLog CLI on line computers in a ring and pinion gear manufacturing environment.

---

## 1. Overview

ShiftLog CLI is a Node.js command-line tool deployed to line computers on the plant floor. Operators use it to generate shift handoff reports at the end of each shift. This SOP covers initial installation, verification, and basic configuration. It does not cover network or Active Directory integration.

---

## 2. System requirements

| Requirement | Minimum |
|---|---|
| Operating system | Windows 10 or later / macOS 12 or later / Ubuntu 20.04 or later |
| Node.js | v18.0.0 or later |
| npm | v8.0.0 or later (included with Node.js) |
| Disk space | 50 MB |
| Terminal access | Required (Command Prompt, PowerShell, or bash) |
| Internet access | Required for initial npm install only |

To check whether Node.js is already installed, open a terminal and run:

```bash
node --version
npm --version
```

If either command returns "not recognized" or "command not found," install Node.js before proceeding. Download from [https://nodejs.org](https://nodejs.org) and install the LTS version.

---

## 3. Installation procedure

### 3.1 — Download the project files

Copy the `shiftlog-cli` project folder to the target machine. Place it in a stable, accessible directory. Recommended paths:

- **Windows:** `C:\Tools\shiftlog-cli`
- **macOS / Linux:** `/opt/shiftlog-cli` or `/home/<username>/shiftlog-cli`

If deploying from a network share or USB drive, copy the entire folder to local storage before proceeding. Do not run ShiftLog from a network drive.

### 3.2 — Install dependencies

Open a terminal, navigate to the project directory, and run:

```bash
cd /path/to/shiftlog-cli
npm install
```

npm will install all required dependencies into a `node_modules/` folder. This step requires internet access. On a restricted network, coordinate with your network team to whitelist access to the npm registry (`https://registry.npmjs.org`) or provide a local mirror.

Expected output:

```
added N packages in Xs
```

No errors should appear. If warnings appear about deprecated packages, they can be disregarded unless they indicate installation failure.

### 3.3 — Install the CLI globally (optional but recommended)

Installing globally allows operators to run `shiftlog` from any directory without specifying the full path.

```bash
npm install -g .
```

Verify the global install:

```bash
shiftlog --help
```

If the help text displays, the global install was successful.

> **Note for Windows:** If `shiftlog` is not recognized after global install, the npm global bin directory may not be in the system PATH. Run `npm config get prefix` to find the global bin path and add it to the system PATH via Environment Variables.

If a global install is not appropriate for your environment, operators can run ShiftLog directly using:

```bash
node /path/to/shiftlog-cli/bin/shiftlog.js <command>
```

Consider creating a batch file or shell alias to simplify this for operators.

---

## 4. Post-installation verification

Run the following checks after installation to confirm ShiftLog is functioning correctly.

### 4.1 — Confirm CLI responds

```bash
shiftlog --help
```

Expected: help text displays with command list.

### 4.2 — Run a test report

```bash
shiftlog generate --input /path/to/shiftlog-cli/examples/sample-shift.json
```

Expected output:

```
Reading input file: .../examples/sample-shift.json

Report generated: .../reports/shiftlog-RP-Line-3-Day-<timestamp>.txt
```

Open the generated `.txt` file and confirm it contains a fully formatted shift report with production summary, downtime events, and equipment flags sections.

### 4.3 — Confirm reports directory is writable

ShiftLog writes output to the `reports/` subdirectory within the project folder. Confirm the user account running ShiftLog has write permission to that directory.

On Windows:
```
icacls C:\Tools\shiftlog-cli\reports
```

On macOS / Linux:
```bash
ls -la /path/to/shiftlog-cli/reports
```

The operator's user account must have read/write access.

---

## 5. Operator setup

### 5.1 — Working directory

Operators should run ShiftLog from a consistent working directory — either their home folder or a dedicated `/shifts` folder. Create this folder if it does not exist and confirm the operator has write access.

### 5.2 — Provide operator documentation

Provide each operator with the ShiftLog Operator Quick-Start Guide (`docs/user-guide.md`). Print a copy and post it at the line computer station, or make it available on the local intranet.

### 5.3 — Confirm downtime reason codes

The input template includes a `reasonCode` field. Operators should enter codes from the plant's standard downtime reason code list. Ensure operators have access to that list at the time of deployment.

---

## 6. File and folder reference

| Path | Description |
|---|---|
| `bin/shiftlog.js` | CLI entry point |
| `src/` | Application source code |
| `src/templates/shift-template.json` | Blank input template copied by `shiftlog init` |
| `examples/sample-shift.json` | Filled-in example for testing and training |
| `reports/` | Output directory for generated `.txt` reports |
| `docs/` | Documentation suite |

---

## 7. Troubleshooting

| Symptom | Likely cause | Resolution |
|---|---|---|
| `shiftlog: command not found` | Global install not in PATH | Add npm global bin to PATH, or use `node bin/shiftlog.js` directly |
| `Error: Input file not found` | Incorrect file path passed to `--input` | Verify the file path and re-run |
| `Error: Invalid JSON` | Syntax error in the input file | Open the file in a text editor and correct the JSON syntax |
| `Validation failed` errors | Required fields missing or invalid | Follow the printed error list and correct the input file |
| Reports not saving | Write permission denied on `reports/` | Grant write access to the operator's account for the reports directory |
| `npm install` fails | No internet access or registry blocked | Whitelist `registry.npmjs.org` or use a local npm mirror |

---

## 8. Revision history

| Version | Date | Author | Change summary |
|---|---|---|---|
| 1.0 | 2025-04-14 | K. Bush | Initial release |
