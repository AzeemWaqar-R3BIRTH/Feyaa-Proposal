import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePackageTotal,
  calculateScratchRevealState,
  filterStations,
  formatCurrency,
  formatDisplayDate,
  stepStationId,
  validateBookingInput,
  type GrowthStation,
} from './proposalMath';

const sampleStations: GrowthStation[] = [
  {
    id: 's1',
    number: '01',
    title: 'Brand Strategy',
    shortLabel: 'Brand Strategy',
    classification: 'content',
    classificationLabel: 'Content and Creative',
    zoneLabel: 'Visual Identity',
    coordinates: { x: 20, y: 20 },
    layerDepth: 1,
    problemSolved: 'Inconsistent identity',
    executionStrategy: 'Unified aesthetic system',
    monthlyActivities: ['Art direction'],
    commercialContribution: 'Higher recall',
    indicators: ['Profile visits'],
  },
  {
    id: 's2',
    number: '02',
    title: 'Local Discovery',
    shortLabel: 'Local Maps',
    classification: 'discovery',
    classificationLabel: 'Trust and Discovery',
    zoneLabel: 'Zulfiqar Ave Pin',
    coordinates: { x: 50, y: 50 },
    layerDepth: 2,
    problemSolved: 'Low map discovery',
    executionStrategy: 'GBP optimization',
    monthlyActivities: ['Review velocity'],
    commercialContribution: 'More map directions',
    indicators: ['Direction requests'],
  },
  {
    id: 's3',
    number: '03',
    title: 'Paid Meta Engine',
    shortLabel: 'Paid Demand',
    classification: 'demand',
    classificationLabel: 'Demand and Awareness',
    zoneLabel: 'DHA Phase 8 Radius',
    coordinates: { x: 80, y: 30 },
    layerDepth: 3,
    problemSolved: 'Quiet daytime tables',
    executionStrategy: 'Geo fenced campaigns',
    monthlyActivities: ['Campaign optimization'],
    commercialContribution: 'Higher weekday occupancy',
    indicators: ['Cost per booking'],
  },
];

test('filterStations returns all or filtered subset accurately', () => {
  assert.equal(filterStations(sampleStations, 'all').length, 3);
  const discovery = filterStations(sampleStations, 'discovery');
  assert.equal(discovery.length, 1);
  assert.equal(discovery[0].id, 's2');
});

test('stepStationId wraps cleanly forward and backward', () => {
  assert.equal(stepStationId(sampleStations, 's1', 'next'), 's2');
  assert.equal(stepStationId(sampleStations, 's3', 'next'), 's1');
  assert.equal(stepStationId(sampleStations, 's1', 'prev'), 's3');
});

test('calculatePackageTotal computes all inclusive 3 month total at PKR 350,000', () => {
  const result = calculatePackageTotal({
    monthlyRetainerPkr: 350000,
    engagementMonths: 3,
  });

  assert.equal(result.monthlyRetainerPkr, 350000);
  assert.equal(result.engagementMonths, 3);
  assert.equal(result.initialTermTotalPkr, 1050000);
});

test('formatCurrency formats PKR and USD cleanly', () => {
  assert.equal(formatCurrency(350000, 'PKR'), 'PKR 350,000');
  assert.equal(formatCurrency(278000, 'USD'), '$1,000');
});

test('formatDisplayDate formats ISO dates without hyphens', () => {
  assert.equal(formatDisplayDate('2026-01-15'), '15 January 2026');
  assert.equal(formatDisplayDate('2027-12-03'), '3 December 2027');
  assert.doesNotMatch(formatDisplayDate('2026-01-15'), /[-–—]/);
});

test('validateBookingInput rejects invalid input and accepts valid details', () => {
  const invalid = validateBookingInput({
    fullName: 'A',
    roleOrRelation: 'Owner',
    email: 'invalid',
    phone: '123',
    preferredDate: '',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.preferredDate);

  const valid = validateBookingInput({
    fullName: 'Sarah Ahmed',
    roleOrRelation: 'Managing Partner',
    email: 'sarah@feyaa.pk',
    phone: '+92 300 1234567',
    preferredDate: '2027-01-05',
    notes: 'Ready to review kickoff schedule',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('calculateScratchRevealState unlocks at threshold and clamps bounds', () => {
  const locked = calculateScratchRevealState(40, 100, 0.45);
  assert.equal(locked.percentage, 40);
  assert.equal(locked.unlocked, false);

  const unlocked = calculateScratchRevealState(45, 100, 0.45);
  assert.equal(unlocked.percentage, 45);
  assert.equal(unlocked.unlocked, true);

  const clamped = calculateScratchRevealState(150, 100, 0.45);
  assert.equal(clamped.percentage, 100);
  assert.equal(clamped.unlocked, true);
});
