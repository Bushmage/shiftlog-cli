'use strict';

function line(char = '-', length = 60) {
  return char.repeat(length);
}

function pad(label, value, width = 30) {
  return `${label.padEnd(width)}${value}`;
}

function formatProductionTable(productionCounts) {
  const header = `${'Part Number'.padEnd(20)}${'Target'.padEnd(10)}${'Completed'.padEnd(12)}${'Rejected'.padEnd(10)}Yield`;
  const rows = productionCounts.map(p => {
    const yield_pct =
      p.completedUnits > 0
        ? (((p.completedUnits - p.rejectedUnits) / p.completedUnits) * 100).toFixed(1) + '%'
        : 'N/A';
    return `${String(p.partNumber).padEnd(20)}${String(p.targetUnits).padEnd(10)}${String(p.completedUnits).padEnd(12)}${String(p.rejectedUnits).padEnd(10)}${yield_pct}`;
  });
  return [header, line('-', 60), ...rows].join('\n');
}

function formatDowntime(downtimeEvents) {
  if (!downtimeEvents || downtimeEvents.length === 0) {
    return '  No downtime events recorded this shift.';
  }
  return downtimeEvents.map((d, i) => {
    const lines = [
      `  Event ${i + 1}:`,
      `    Time:       ${d.startTime || 'N/A'} - ${d.endTime || 'N/A'}`,
      `    Duration:   ${d.durationMinutes != null ? d.durationMinutes + ' min' : 'N/A'}`,
      `    Station:    ${d.station || 'N/A'}`,
      `    Reason:     ${d.reasonCode || 'N/A'}`,
      `    Description:${d.description ? ' ' + d.description : ' N/A'}`,
    ];
    if (d.correctedBy) lines.push(`    Corrected by: ${d.correctedBy}`);
    return lines.join('\n');
  }).join('\n\n');
}

function formatReport(data) {
  const generated = new Date().toLocaleString('en-US', { timeZone: 'America/Indiana/Indianapolis' });

  const totalTarget = data.productionCounts.reduce((s, p) => s + Number(p.targetUnits), 0);
  const totalCompleted = data.productionCounts.reduce((s, p) => s + Number(p.completedUnits), 0);
  const totalRejected = data.productionCounts.reduce((s, p) => s + Number(p.rejectedUnits), 0);
  const totalDowntime = data.downtimeEvents
    ? data.downtimeEvents.reduce((s, d) => s + Number(d.durationMinutes || 0), 0)
    : 0;

  const sections = [
    line('='),
    '  SHIFTLOG — SHIFT HANDOFF REPORT',
    '  Ring & Pinion Gear Manufacturing',
    line('='),
    '',
    pad('Report generated:', generated),
    pad('Shift date:', data.shiftDate),
    pad('Shift:', data.shiftType),
    pad('Line ID:', data.lineId),
    pad('Supervisor:', data.supervisorName),
    pad('Operator:', data.operatorName),
    '',
    line('-'),
    '  PRODUCTION SUMMARY',
    line('-'),
    formatProductionTable(data.productionCounts),
    '',
    pad('  Total target units:', totalTarget),
    pad('  Total completed units:', totalCompleted),
    pad('  Total rejected units:', totalRejected),
    '',
    line('-'),
    '  DOWNTIME EVENTS',
    line('-'),
    formatDowntime(data.downtimeEvents),
    pad('\n  Total downtime this shift:', totalDowntime + ' min'),
    '',
    line('-'),
    '  EQUIPMENT FLAGS',
    line('-'),
  ];

  if (data.equipmentFlags && data.equipmentFlags.length > 0) {
    data.equipmentFlags.forEach(flag => {
      sections.push(`  [${flag.severity || 'INFO'}] ${flag.equipment || 'Unknown'}: ${flag.note || ''}`);
    });
  } else {
    sections.push('  No equipment flags reported this shift.');
  }

  sections.push('');
  sections.push(line('-'));
  sections.push('  OUTGOING NOTES');
  sections.push(line('-'));
  sections.push(data.outgoingNotes ? '  ' + data.outgoingNotes : '  None.');
  sections.push('');
  sections.push(line('='));
  sections.push('  END OF REPORT');
  sections.push(line('='));

  return sections.join('\n');
}

module.exports = { formatReport };
