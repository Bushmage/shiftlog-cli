'use strict';

const REQUIRED_TOP_LEVEL = [
  'shiftDate',
  'shiftType',
  'lineId',
  'supervisorName',
  'operatorName',
  'productionCounts',
  'downtimeEvents',
];

const REQUIRED_PRODUCTION = [
  'partNumber',
  'targetUnits',
  'completedUnits',
  'rejectedUnits',
];

const VALID_SHIFT_TYPES = ['Day', 'Afternoon', 'Night'];

function validate(data) {
  const errors = [];

  for (const field of REQUIRED_TOP_LEVEL) {
    if (data[field] === undefined || data[field] === null || data[field] === '') {
      errors.push(`Missing required field: "${field}"`);
    }
  }

  if (data.shiftType && !VALID_SHIFT_TYPES.includes(data.shiftType)) {
    errors.push(`Invalid shiftType "${data.shiftType}". Must be one of: ${VALID_SHIFT_TYPES.join(', ')}`);
  }

  if (data.productionCounts) {
    if (!Array.isArray(data.productionCounts) || data.productionCounts.length === 0) {
      errors.push('productionCounts must be a non-empty array');
    } else {
      data.productionCounts.forEach((entry, i) => {
        for (const field of REQUIRED_PRODUCTION) {
          if (entry[field] === undefined || entry[field] === null || entry[field] === '') {
            errors.push(`productionCounts[${i}]: missing required field "${field}"`);
          }
        }
      });
    }
  }

  if (data.downtimeEvents && !Array.isArray(data.downtimeEvents)) {
    errors.push('downtimeEvents must be an array (use [] if none occurred)');
  }

  return errors;
}

module.exports = { validate };
