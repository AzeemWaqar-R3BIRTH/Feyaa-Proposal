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

export interface AddOnOption {
  id: string;
  title: string;
  billingType: 'one_time' | 'monthly';
  pricePkr: number;
  summary: string;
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

export function calculateInvestmentSummary(params: {
  monthlyRetainerPkr: number;
  engagementMonths: number;
  addOns: AddOnOption[];
  selectedAddOnIds: string[];
  recommendedMonthlyAdSpendPkr: number;
}): {
  monthlyRetainerPkr: number;
  recurringAddOnsPkr: number;
  oneTimeAddOnsPkr: number;
  monthlyAgencyTotalPkr: number;
  initialTermAgencyTotalPkr: number;
  recommendedMonthlyAdSpendPkr: number;
  firstMonthCashOutlayExAdSpendPkr: number;
} {
  const selected = params.addOns.filter((item) =>
    params.selectedAddOnIds.includes(item.id),
  );
  const recurringAddOnsPkr = selected
    .filter((a) => a.billingType === 'monthly')
    .reduce((sum, a) => sum + a.pricePkr, 0);
  const oneTimeAddOnsPkr = selected
    .filter((a) => a.billingType === 'one_time')
    .reduce((sum, a) => sum + a.pricePkr, 0);

  const monthlyAgencyTotalPkr = params.monthlyRetainerPkr + recurringAddOnsPkr;
  const initialTermAgencyTotalPkr =
    monthlyAgencyTotalPkr * params.engagementMonths + oneTimeAddOnsPkr;
  const firstMonthCashOutlayExAdSpendPkr = monthlyAgencyTotalPkr + oneTimeAddOnsPkr;

  return {
    monthlyRetainerPkr: params.monthlyRetainerPkr,
    recurringAddOnsPkr,
    oneTimeAddOnsPkr,
    monthlyAgencyTotalPkr,
    initialTermAgencyTotalPkr,
    recommendedMonthlyAdSpendPkr: params.recommendedMonthlyAdSpendPkr,
    firstMonthCashOutlayExAdSpendPkr,
  };
}

export function formatCurrency(amountPkr: number, currency: 'PKR' | 'USD'): string {
  if (currency === 'USD') {
    const usd = Math.round(amountPkr / PKR_PER_USD);
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `PKR ${amountPkr.toLocaleString('en-US')}`;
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
