import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInvestmentSummary,
  filterStations,
  formatCurrency,
  stepStationId,
  validateBookingInput,
  type AddOnOption,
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
    executionStrategy: 'Geo-fenced campaigns',
    monthlyActivities: ['Campaign optimization'],
    commercialContribution: 'Higher weekday occupancy',
    indicators: ['Cost per booking'],
  },
];

const sampleAddOns: AddOnOption[] = [
  {
    id: 'web',
    title: 'Standalone Digital Menu & Table Portal',
    billingType: 'one_time',
    pricePkr: 145000,
    summary: 'Custom feyaa.pk web experience',
  },
  {
    id: 'events',
    title: 'Upper-Deck Private Events Kit',
    billingType: 'monthly',
    pricePkr: 45000,
    summary: 'Dedicated booking assets',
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

test('calculateInvestmentSummary computes retainer, one-time, and recurring add-ons', () => {
  const summary = calculateInvestmentSummary({
    monthlyRetainerPkr: 240000,
    engagementMonths: 3,
    addOns: sampleAddOns,
    selectedAddOnIds: ['web', 'events'],
    recommendedMonthlyAdSpendPkr: 120000,
  });

  assert.equal(summary.recurringAddOnsPkr, 45000);
  assert.equal(summary.oneTimeAddOnsPkr, 145000);
  assert.equal(summary.monthlyAgencyTotalPkr, 285000);
  assert.equal(summary.firstMonthCashOutlayExAdSpendPkr, 430000);
  assert.equal(summary.initialTermAgencyTotalPkr, 285000 * 3 + 145000);
});

test('formatCurrency formats PKR and USD cleanly', () => {
  assert.equal(formatCurrency(240000, 'PKR'), 'PKR 240,000');
  assert.equal(formatCurrency(278000, 'USD'), '$1,000');
});

test('validateBookingInput rejects invalid input and accepts valid details', () => {
  const invalid = validateBookingInput({
    fullName: 'A',
    roleOrRelation: 'Owner',
    email: 'not-an-email',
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
    notes: 'Interested in Phase 1 launch',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
