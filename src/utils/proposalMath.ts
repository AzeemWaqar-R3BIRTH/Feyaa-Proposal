export type ServiceCategory = 'all' | 'demand' | 'content' | 'discovery' | 'conversion';

export interface GrowthStation {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  classification: Exclude<ServiceCategory, 'all'>;
  classificationLabel: string;
  zoneLabel: string;
  coordinates: { x: number; y: number };
  layerDepth: number;
  problemSolved: string;
  executionStrategy: string;
  monthlyActivities: string[];
  commercialContribution: string;
  indicators: string[];
}

export interface BookingInput {
  fullName: string;
  roleOrRelation: string;
  email: string;
  phone: string;
  preferredDate: string;
  notes: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingInput, string>>;
}

export const PKR_PER_USD = 278;

export function filterStations(
  stations: GrowthStation[],
  category: ServiceCategory,
): GrowthStation[] {
  if (category === 'all') return stations;
  return stations.filter((station) => station.classification === category);
}

export function stepStationId(
  stations: GrowthStation[],
  currentId: string,
  direction: 'prev' | 'next',
): string {
  if (stations.length === 0) return currentId;
  const currentIndex = stations.findIndex((s) => s.id === currentId);
  if (currentIndex === -1) return stations[0].id;
  const offset = direction === 'next' ? 1 : -1;
  const nextIndex = (currentIndex + offset + stations.length) % stations.length;
  return stations[nextIndex].id;
}

export function calculatePackageTotal(params: {
  monthlyRetainerPkr: number;
  engagementMonths: number;
}): {
  monthlyRetainerPkr: number;
  engagementMonths: number;
  initialTermTotalPkr: number;
} {
  const safeMonths = Math.max(1, Math.round(params.engagementMonths));
  const safeRetainer = Math.max(0, params.monthlyRetainerPkr);
  return {
    monthlyRetainerPkr: safeRetainer,
    engagementMonths: safeMonths,
    initialTermTotalPkr: safeRetainer * safeMonths,
  };
}

export function formatCurrency(amountPkr: number, currency: 'PKR' | 'USD'): string {
  if (currency === 'USD') {
    const usd = Math.round(amountPkr / PKR_PER_USD);
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `PKR ${amountPkr.toLocaleString('en-US')}`;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatDisplayDate(isoDate: string): string {
  const parts = isoDate.trim().split('-');
  if (parts.length !== 3) return isoDate.replace(/[-–—]/g, ' ');
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (!Number.isInteger(year) || !Number.isInteger(day) || monthIdx < 0 || monthIdx > 11) {
    return isoDate.replace(/[-–—]/g, ' ');
  }
  return `${day} ${MONTH_NAMES[monthIdx]} ${year}`;
}

export function validateBookingInput(input: BookingInput): BookingValidationResult {
  const errors: Partial<Record<keyof BookingInput, string>> = {};

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = (input.phone || '').replace(/[^\d]/g, '');
  if (digits.length < 10) {
    errors.phone = 'Please enter a valid WhatsApp or phone number (at least 10 digits).';
  }

  if (!input.preferredDate || input.preferredDate.trim().length === 0) {
    errors.preferredDate = 'Please select a preferred review date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function calculateScratchRevealState(
  clearedCells: number,
  totalCells: number,
  thresholdRatio = 0.45,
): { ratio: number; percentage: number; unlocked: boolean } {
  if (totalCells <= 0) {
    return { ratio: 0, percentage: 0, unlocked: false };
  }
  const clamped = Math.max(0, Math.min(totalCells, clearedCells));
  const ratio = clamped / totalCells;
  return {
    ratio,
    percentage: Math.round(ratio * 100),
    unlocked: ratio >= thresholdRatio,
  };
}
