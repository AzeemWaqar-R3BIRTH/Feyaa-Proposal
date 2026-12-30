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
  calculatePackageTotal,
  formatCurrency,
  formatDisplayDate,
  validateBookingInput,
  type BookingInput,
} from '../utils/proposalMath';
import { ScratchOffPrivilege } from './ScratchOffPrivilege';

interface InvestmentAndBookingProps {
  onDownloadPdf: () => void;
}

export const InvestmentAndBooking: React.FC<InvestmentAndBookingProps> = ({
  onDownloadPdf,
}) => {
  const [currency, setCurrency] = useState<'PKR' | 'USD'>('PKR');
  const [scratchUnlocked, setScratchUnlocked] = useState(false);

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

  const summary = useMemo(
    () =>
      calculatePackageTotal({
        monthlyRetainerPkr: COMMERCIAL_CONFIG.monthlyRetainerPkr,
        engagementMonths: COMMERCIAL_CONFIG.initialEngagementMonths,
      }),
    [],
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
      {/* CHAPTER 07: 90 DAY ROADMAP & ALL INCLUSIVE PACKAGE */}
      <section
        id="chapter-07"
        className="py-16 sm:py-24 bg-[#FBF8F6] border-t border-[#1C1514]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-2.5">
                Chapter 07 · 90 Day Plan & Investment
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-3">
                One All Inclusive Growth Package
              </h2>
              <p className="text-base text-[#645654] leading-relaxed">
                Straightforward monthly scope covering strategy, 12 Reels, 8 static or carousel posts, paid media management, local search, and reporting.
              </p>
            </div>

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

          {/* Concise 90 Day Roadmap */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {ROADMAP_PHASES.map((item) => (
              <div
                key={item.phase}
                className="bg-[#F3ECE8]/70 border border-[#1C1514]/10 rounded-xl p-6"
              >
                <div className="font-mono-tabular text-xs font-medium text-[#B54F4D] mb-1.5">
                  {item.phase}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#1C1514] mb-3.5">
                  {item.title}
                </h3>
                <ul className="space-y-2 text-sm text-[#645654]">
                  {item.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#B54F4D] mt-0.5">•</span>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Single All Inclusive Package Card (Zero Individual Service Prices, Zero Add Ons) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#F3ECE8]/55 border border-[#1C1514]/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#B54F4D] mb-1.5">
                  Included In Your Monthly Retainer
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mb-6">
                  {COMMERCIAL_CONFIG.packageName}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#1C1514]">
                  {COMMERCIAL_CONFIG.packageInclusions.map((inc) => (
                    <div key={inc} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#B54F4D] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#645654] pt-6 mt-6 border-t border-[#1C1514]/10">
                Website management remains with Feyáa’s existing service provider and is excluded from this scope.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#1C1514] text-[#FBF8F6] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#EA8B89] mb-2">
                  Monthly Investment
                </p>
                <div
                  data-testid="monthly-agency-total"
                  className="font-mono-tabular text-4xl sm:text-5xl font-semibold text-white tracking-tight mb-1"
                >
                  {formatCurrency(summary.monthlyRetainerPkr, currency)}
                </div>
                <p className="text-xs text-[#FBF8F6]/70 pb-6 border-b border-[#FBF8F6]/15">
                  Per month · All inclusive agency fee (ad spend billed directly to Meta & Google)
                </p>

                <dl className="py-5 space-y-3 text-sm border-b border-[#FBF8F6]/15">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#FBF8F6]/75">Initial Term</dt>
                    <dd className="font-mono-tabular font-medium text-white">
                      {summary.engagementMonths} Months
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#FBF8F6]/75">3 Month Total Investment</dt>
                    <dd
                      data-testid="term-agency-total"
                      className="font-mono-tabular font-semibold text-[#EA8B89]"
                    >
                      {formatCurrency(summary.initialTermTotalPkr, currency)}
                    </dd>
                  </div>
                </dl>

                <div className="pt-5 space-y-2.5">
                  <h4 className="text-xs font-semibold text-[#EA8B89]">Commercial Terms</h4>
                  <ul className="space-y-2 text-xs text-[#FBF8F6]/80 leading-relaxed">
                    {COMMERCIAL_CONFIG.terms.map((term) => (
                      <li key={term} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#EA8B89]">·</span>
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href="#chapter-08"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#EA8B89] hover:bg-[#df7b79] text-[#1C1514] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Schedule Kickoff</span>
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

      {/* CHAPTER 08: NEXT STEPS, DIRECT CONTACT & RELOCATED SCRATCH CARD */}
      <section
        id="chapter-08"
        className="py-16 sm:py-24 bg-[#F3ECE8] border-t border-[#1C1514]/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-2.5">
                Chapter 08 · Next Steps
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-4">
                Walk Through the Plan at 61C Zulfiqar Avenue
              </h2>
              <p className="text-base text-[#645654] leading-relaxed mb-7">
                Book a 30 minute session with Rex Media to align on kickoff priorities and lock your Month 1 production calendar.
              </p>

              <div className="space-y-3 border-t border-[#1C1514]/10 pt-6 text-sm">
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

            <div className="lg:col-span-7 bg-[#FBF8F6] border border-[#1C1514]/10 rounded-xl p-6 sm:p-8">
              {bookingSubmitted ? (
                <div data-testid="booking-confirmation" className="py-6 space-y-5">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#094643]">
                    <CalendarCheck className="w-5 h-5" />
                    <span>Review Request Recorded</span>
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-[#1C1514]">
                    Thank you, {bookingSubmitted.fullName}.
                  </h3>
                  <p className="text-sm text-[#645654] leading-relaxed">
                    Your preferred date (<span className="font-mono-tabular text-[#1C1514] font-medium">{formatDisplayDate(bookingSubmitted.preferredDate)}</span>) for the {formatCurrency(summary.monthlyRetainerPkr, currency)}/mo all inclusive package is ready to confirm via WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`${AGENCY_INFO.whatsappLink}?text=${encodeURIComponent(
                        `Hello Rex Media, this is ${bookingSubmitted.fullName} from Feyaa Cafe. We would like to review the PKR 350,000 monthly growth proposal on ${formatDisplayDate(bookingSubmitted.preferredDate)}.`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1C1514] text-[#FBF8F6] text-sm font-medium hover:bg-[#322625] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm on WhatsApp</span>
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
                <form onSubmit={handleBookingSubmit} noValidate className="space-y-4">
                  <div className="pb-4 border-b border-[#1C1514]/10">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514]">
                      Schedule Proposal Review
                    </h3>
                    <p className="text-xs text-[#645654] mt-1">
                      All inclusive retainer: {formatCurrency(summary.monthlyRetainerPkr, currency)}/mo · 12 Reels & 8 static/carousel posts.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-name" className="block text-xs font-medium text-[#1C1514] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={bookingForm.fullName}
                        onChange={(e) => setBookingForm((p) => ({ ...p, fullName: e.target.value }))}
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
                      <label htmlFor="booking-role" className="block text-xs font-medium text-[#1C1514] mb-1.5">
                        Role at Feyáa
                      </label>
                      <input
                        id="booking-role"
                        type="text"
                        value={bookingForm.roleOrRelation}
                        onChange={(e) => setBookingForm((p) => ({ ...p, roleOrRelation: e.target.value }))}
                        placeholder="e.g. Managing Partner / GM"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-email" className="block text-xs font-medium text-[#1C1514] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="yourname@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                      />
                      {formErrors.email && (
                        <p className="text-xs text-[#B54F4D] mt-1" role="alert">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="block text-xs font-medium text-[#1C1514] mb-1.5">
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm((p) => ({ ...p, phone: e.target.value }))}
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
                    <label htmlFor="booking-date" className="block text-xs font-medium text-[#1C1514] mb-1.5">
                      Preferred Review Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={bookingForm.preferredDate}
                      onChange={(e) => setBookingForm((p) => ({ ...p, preferredDate: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                    />
                    {formErrors.preferredDate && (
                      <p className="text-xs text-[#B54F4D] mt-1" role="alert">
                        {formErrors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-xs font-medium text-[#1C1514] mb-1.5">
                      Notes or Questions
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm((p) => ({ ...p, notes: e.target.value }))}
                      placeholder="e.g. Shoot timing, upper deck events, or ad budget alignment"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#1C1514]/20 bg-white text-sm text-[#1C1514] focus:outline-none focus:border-[#B54F4D]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-lg bg-[#1C1514] hover:bg-[#322625] text-[#FBF8F6] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Confirm Review Session
                    </button>
                    <span className="text-xs text-[#645654]">
                      61C Zulfiqar Ave or Google Meet
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Relocated Interactive Scratch Card (Zero Complimentary Service) */}
          <ScratchOffPrivilege
            unlocked={scratchUnlocked}
            onUnlockChange={setScratchUnlocked}
          />
        </div>
      </section>
    </>
  );
};
