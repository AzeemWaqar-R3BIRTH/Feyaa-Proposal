import React, { useMemo, useState } from 'react';
import {
  Check,
  Download,
  Mail,
  MessageCircle,
  Phone,
  CalendarCheck,
} from 'lucide-react';
import {
  AGENCY_INFO,
  COMMERCIAL_CONFIG,
  ROADMAP_PHASES,
} from '../data/feyaaProposalData';
import {
  calculateInvestmentSummary,
  formatCurrency,
  validateBookingInput,
  type BookingInput,
} from '../utils/proposalMath';

interface InvestmentAndBookingProps {
  onDownloadPdf: () => void;
}

export const InvestmentAndBooking: React.FC<InvestmentAndBookingProps> = ({
  onDownloadPdf,
}) => {
  const [currency, setCurrency] = useState<'PKR' | 'USD'>('PKR');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>(['standalone-web']);

  const [bookingForm, setBookingForm] = useState<BookingInput>({
    fullName: '',
    roleOrRelation: '',
    email: '',
    phone: '',
    preferredDate: '',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof BookingInput, string>>
  >({});
  const [bookingSubmitted, setBookingSubmitted] = useState<BookingInput | null>(null);

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const summary = useMemo(
    () =>
      calculateInvestmentSummary({
        monthlyRetainerPkr: COMMERCIAL_CONFIG.monthlyRetainerPkr,
        engagementMonths: COMMERCIAL_CONFIG.initialEngagementMonths,
        addOns: COMMERCIAL_CONFIG.addOns,
        selectedAddOnIds,
        recommendedMonthlyAdSpendPkr: COMMERCIAL_CONFIG.recommendedMonthlyAdSpendPkr,
      }),
    [selectedAddOnIds],
  );

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingInput(bookingForm);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }
    setFormErrors({});
    setBookingSubmitted({ ...bookingForm });
  };

  return (
    <>
      {/* CHAPTER 07: 90-DAY ROADMAP & COMMERCIAL INVESTMENT */}
      <section
        id="chapter-07"
        className="py-20 sm:py-28 bg-[#FBF8F6] border-t border-[#1C1514]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-3">
                Chapter 07 · 90-Day Execution & Commercial Scope
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-4">
                A Structured 90-Day Rollout With Transparent Commercial Allocation
              </h2>
              <p className="text-base text-[#645654] leading-relaxed">
                Every service in the eight-layer architecture maps directly to a monthly deliverable cadence. Customize optional builds below to preview your initial 3-month partnership budget.
              </p>
            </div>

            {/* Currency Switcher */}
            <div
              role="group"
              aria-label="Select display currency"
              className="inline-flex items-center p-1 bg-[#F3ECE8] rounded-lg self-start shrink-0"
            >
              {(['PKR', 'USD'] as const).map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setCurrency(unit)}
                  aria-pressed={currency === unit}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    currency === unit
                      ? 'bg-[#1C1514] text-[#FBF8F6]'
                      : 'text-[#645654] hover:text-[#1C1514]'
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>

          {/* 90-Day Execution Phases */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            {ROADMAP_PHASES.map((item) => (
              <div
                key={item.phase}
                className="bg-[#F3ECE8]/70 border border-[#1C1514]/10 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-tabular text-xs font-medium text-[#B54F4D] mb-2">
                    {item.phase}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1514] mb-4">
                    {item.title}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#645654] mb-6">
                    {item.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#B54F4D] mt-0.5">—</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-[#1C1514]/10 text-xs font-medium text-[#1C1514]">
                  Milestone: {item.milestone}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Commercial Scope Configurator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: Core Retainer Inclusions + Optional Modular Add-Ons */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-[#F3ECE8]/55 border border-[#1C1514]/10 rounded-xl p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#1C1514]/10 mb-6">
                  <div>
                    <p className="text-xs font-medium text-[#B54F4D]">
                      Core Partnership Retainer · 3-Month Initial Term
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mt-1">
                      Eight-Layer Cafe Growth Program
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="font-mono-tabular text-xl sm:text-2xl font-semibold text-[#1C1514]">
                      {formatCurrency(COMMERCIAL_CONFIG.monthlyRetainerPkr, currency)}
                    </div>
                    <div className="text-xs text-[#645654]">per month (ex. ad spend)</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#1C1514]/90">
                  {COMMERCIAL_CONFIG.retainerInclusions.map((inc) => (
                    <div key={inc} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#B54F4D] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1C1514] mb-2">
                  Optional Modular Accelerators
                </h3>
                <p className="text-sm text-[#645654] mb-5">
                  Select any optional deliverable below to include it in your commercial summary.
                </p>

                <div className="space-y-3">
                  {COMMERCIAL_CONFIG.addOns.map((addon) => {
                    const checked = selectedAddOnIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon.id)}
                        aria-pressed={checked}
                        className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                          checked
                            ? 'bg-[#F9EAE9]/60 border-[#B54F4D]'
                            : 'bg-[#FBF8F6] border-[#1C1514]/10 hover:border-[#1C1514]/30'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                              checked
                                ? 'bg-[#1C1514] border-[#1C1514] text-[#FBF8F6]'
                                : 'border-[#1C1514]/25 bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5" />}
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-[#1C1514]">
                              {addon.title}
                            </div>
                            <p className="text-xs text-[#645654] mt-1 leading-relaxed">
                              {addon.summary}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-mono-tabular text-sm font-semibold text-[#1C1514]">
                            {formatCurrency(addon.pricePkr, currency)}
                          </div>
                          <div className="text-[11px] text-[#645654]">
                            {addon.billingType === 'one_time' ? 'One-time' : 'Monthly'}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Live Commercial Investment Summary */}
            <div className="lg:col-span-5 bg-[#1C1514] text-[#FBF8F6] rounded-xl p-6 sm:p-8">
              <p className="text-xs font-medium text-[#EA8B89] mb-2">
                Configured Commercial Summary
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-6">
                Feyáa Growth Investment
              </h3>

              <dl className="space-y-4 text-sm pb-6 border-b border-[#FBF8F6]/15">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#FBF8F6]/75">Core Monthly Retainer</dt>
                  <dd className="font-mono-tabular font-medium">
                    {formatCurrency(summary.monthlyRetainerPkr, currency)} / mo
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#FBF8F6]/75">Recurring Add-Ons</dt>
                  <dd className="font-mono-tabular font-medium">
                    {formatCurrency(summary.recurringAddOnsPkr, currency)} / mo
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#FBF8F6]/75">One-Time Setup / Build Add-Ons</dt>
                  <dd
                    data-testid="one-time-total"
                    className="font-mono-tabular font-medium text-[#EA8B89]"
                  >
                    {formatCurrency(summary.oneTimeAddOnsPkr, currency)}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#FBF8F6]/10 flex items-center justify-between gap-4">
                  <dt className="font-medium text-[#FBF8F6]">Monthly Agency Investment</dt>
                  <dd
                    data-testid="monthly-agency-total"
                    className="font-mono-tabular text-lg font-semibold text-[#FBF8F6]"
                  >
                    {formatCurrency(summary.monthlyAgencyTotalPkr, currency)}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#FBF8F6]/75">3-Month Agency Total (Incl. One-Time)</dt>
                  <dd
                    data-testid="term-agency-total"
                    className="font-mono-tabular font-semibold text-[#EA8B89]"
                  >
                    {formatCurrency(summary.initialTermAgencyTotalPkr, currency)}
                  </dd>
                </div>
              </dl>

              <div className="py-5 border-b border-[#FBF8F6]/15 text-xs space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#FBF8F6]/75">Recommended Separate Ad Spend</span>
                  <span className="font-mono-tabular font-medium text-[#FBF8F6]">
                    {formatCurrency(summary.recommendedMonthlyAdSpendPkr, currency)} / mo
                  </span>
                </div>
                <p className="text-[#FBF8F6]/60 leading-relaxed">
                  Paid directly to Meta & Google from Feyáa’s own billing method. Never bundled into agency fees.
                </p>
              </div>

              <div className="pt-6 space-y-3">
                <h4 className="text-xs font-semibold text-[#EA8B89]">Commercial Terms</h4>
                <ul className="space-y-2 text-xs text-[#FBF8F6]/75 leading-relaxed">
                  {COMMERCIAL_CONFIG.terms.map((term) => (
                    <li key={term} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#EA8B89]">·</span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href="#chapter-08"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#EA8B89] hover:bg-[#df7b79] text-[#1C1514] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Book Strategy Review</span>
                </a>
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#FBF8F6]/25 hover:border-[#FBF8F6] text-[#FBF8F6] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Export PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 08: NEXT STEPS, LIVE STRATEGY BOOKING & DIRECT CONTACT */}
      <section
        id="chapter-08"
        className="py-20 sm:py-28 bg-[#F3ECE8] border-t border-[#1C1514]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Cols: Partnership Initiation & Official Rex Media Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-3">
                Chapter 08 · Next Steps & Review Session
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-5">
                Walk Through the Strategy Over Espresso at Zulfiqar Avenue
              </h2>
              <p className="text-base text-[#645654] leading-relaxed mb-8">
                Schedule a 30-minute review with Rex Media to align on Phase 1 priorities, confirm internal seating & food-cost targets, and lock your first two production shoot days at Feyáa.
              </p>

              <div className="space-y-4 border-t border-[#1C1514]/10 pt-6 text-sm">
                <a
                  href={AGENCY_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#FBF8F6] border border-[#1C1514]/10 hover:border-[#B54F4D] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[#B54F4D]" />
                    <div>
                      <div className="font-semibold text-[#1C1514]">WhatsApp Direct</div>
                      <div className="text-xs text-[#645654] font-mono-tabular">
                        {AGENCY_INFO.phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#B54F4D]">Message</span>
                </a>

                <a
                  href={`mailto:${AGENCY_INFO.email}?subject=Feyaa%20Cafe%20Growth%20Proposal%20Review`}
                  className="flex items-center justify-between p-4 rounded-xl bg-[#FBF8F6] border border-[#1C1514]/10 hover:border-[#B54F4D] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#B54F4D]" />
                    <div>
                      <div className="font-semibold text-[#1C1514]">Email Rex Media</div>
                      <div className="text-xs text-[#645654]">{AGENCY_INFO.email}</div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#B54F4D]">Email</span>
                </a>

                <a
                  href={AGENCY_INFO.phoneLink}
                  className="flex items-center justify-between p-4 rounded-xl bg-[#FBF8F6] border border-[#1C1514]/10 hover:border-[#B54F4D] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#B54F4D]" />
                    <div>
                      <div className="font-semibold text-[#1C1514]">Call Agency Desk</div>
                      <div className="text-xs text-[#645654] font-mono-tabular">
                        {AGENCY_INFO.phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#B54F4D]">Call</span>
                </a>
              </div>
            </div>

            {/* Right 7 Cols: Interactive Strategy Review Booking Form */}
            <div className="lg:col-span-7 bg-[#FBF8F6] border border-[#1C1514]/10 rounded-xl p-6 sm:p-9">
              {bookingSubmitted ? (
                <div
                  data-testid="booking-confirmation"
                  className="py-8 space-y-5"
                >
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#094643]">
                    <CalendarCheck className="w-5 h-5" />
                    <span>Strategy Review Request Recorded</span>
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-[#1C1514]">
                    Thank you, {bookingSubmitted.fullName}.
                  </h3>
                  <p className="text-sm text-[#645654] leading-relaxed">
                    Your preferred walkthrough date (<span className="font-mono-tabular text-[#1C1514] font-medium">{bookingSubmitted.preferredDate}</span>) and selected scope ({formatCurrency(summary.monthlyAgencyTotalPkr, currency)}/mo) are ready. Confirm instantly via WhatsApp or submit an updated date below.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`${AGENCY_INFO.whatsappLink}?text=${encodeURIComponent(
                        `Hello Rex Media, this is ${bookingSubmitted.fullName} from Feyaa Cafe. We would like to review the digital growth proposal on ${bookingSubmitted.preferredDate}.`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1C1514] text-[#FBF8F6] text-sm font-medium hover:bg-[#322625] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Confirmation on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setBookingSubmitted(null)}
                      className="px-4 py-3 rounded-lg border border-[#1C1514]/15 text-sm font-medium text-[#1C1514] hover:border-[#1C1514]/40 transition-colors cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-[#1C1514]/10">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514]">
                      Schedule Proposal Review
                    </h3>
                    <p className="text-xs text-[#645654] mt-1">
                      Includes your configured investment ({formatCurrency(summary.monthlyAgencyTotalPkr, currency)}/mo · {selectedAddOnIds.length} selected add-on{selectedAddOnIds.length === 1 ? '' : 's'}).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-[#1C1514] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={bookingForm.fullName}
                        onChange={(e) =>
                          setBookingForm((p) => ({ ...p, fullName: e.target.value }))
                        }
                        placeholder="e.g. Ayesha Siddiqui"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                      />
                      {formErrors.fullName && (
                        <p className="text-xs text-[#B54F4D] mt-1" role="alert">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-role"
                        className="block text-xs font-medium text-[#1C1514] mb-1.5"
                      >
                        Role at Feyáa
                      </label>
                      <input
                        id="booking-role"
                        type="text"
                        value={bookingForm.roleOrRelation}
                        onChange={(e) =>
                          setBookingForm((p) => ({ ...p, roleOrRelation: e.target.value }))
                        }
                        placeholder="e.g. Managing Partner / GM"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-medium text-[#1C1514] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={bookingForm.email}
                        onChange={(e) =>
                          setBookingForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="name@feyaa.pk"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                      />
                      {formErrors.email && (
                        <p className="text-xs text-[#B54F4D] mt-1" role="alert">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#1C1514] mb-1.5"
                      >
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={bookingForm.phone}
                        onChange={(e) =>
                          setBookingForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="+92 300 0000000"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-[#B54F4D] mt-1" role="alert">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-[#1C1514] mb-1.5"
                    >
                      Preferred Review Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={bookingForm.preferredDate}
                      onChange={(e) =>
                        setBookingForm((p) => ({ ...p, preferredDate: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                    />
                    {formErrors.preferredDate && (
                      <p className="text-xs text-[#B54F4D] mt-1" role="alert">
                        {formErrors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-[#1C1514] mb-1.5"
                    >
                      Priority Focus or Questions
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={bookingForm.notes}
                      onChange={(e) =>
                        setBookingForm((p) => ({ ...p, notes: e.target.value }))
                      }
                      placeholder="e.g. Afternoon espresso growth, upper-deck private events, or feyaa.pk web launch"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-lg bg-[#1C1514] hover:bg-[#322625] text-[#FBF8F6] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Confirm Strategy Review
                    </button>
                    <span className="text-xs text-[#645654]">
                      In-person at 61-C Zulfiqar Ave or Google Meet
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
