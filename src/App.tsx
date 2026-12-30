import React, { useEffect, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  AGENCY_INFO,
  AUDIT_DATA,
  CHAPTER_ONE_DATA,
  CLIENT_PROFILE,
  DISCOVERY_JOURNEY_STAGES,
  MONTHLY_DELIVERABLES,
} from './data/feyaaProposalData';
import { FeyaaLogo, RexMediaLogo } from './components/SeamlessLogos';
import { FeyaaAtelierIntro } from './components/FeyaaAtelierIntro';
import { TopBar } from './components/TopBar';
import { GrowthArchitectureExplorer } from './components/GrowthArchitectureExplorer';
import { CompetitiveLandscape } from './components/CompetitiveLandscape';
import { InvestmentAndBooking } from './components/InvestmentAndBooking';
import { PrintableProposalPdf } from './components/PrintableProposalPdf';

export default function App() {
  const [introDismissed, setIntroDismissed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1';
  });

  const [activeJourneyStage, setActiveJourneyStage] = useState<string>(
    DISCOVERY_JOURNEY_STAGES[0].id,
  );

  useEffect(() => {
    document.body.dataset.proposalState = introDismissed ? 'proposal' : 'intro';
  }, [introDismissed]);

  const handleDownloadPdf = () => {
    window.print();
  };

  const currentStage =
    DISCOVERY_JOURNEY_STAGES.find((s) => s.id === activeJourneyStage) ??
    DISCOVERY_JOURNEY_STAGES[0];

  return (
    <div className="min-h-screen bg-[#FBF8F6] text-[#1C1514]">
      {!introDismissed && (
        <FeyaaAtelierIntro onComplete={() => setIntroDismissed(true)} />
      )}

      <div className="no-print">
        <TopBar onDownloadPdf={handleDownloadPdf} />

        <main>
          {/* CHAPTER 01: THE OPPORTUNITY */}
          <section id="chapter-01" className="pt-10 pb-16 sm:pt-12 sm:pb-24 bg-[#FBF8F6]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#1C1514]/10 mb-10 text-xs text-[#645654]">
                <span>
                  Prepared for {CLIENT_PROFILE.name} ({CLIENT_PROFILE.handle}) · {CLIENT_PROFILE.address}
                </span>
                <span className="font-mono-tabular">
                  {CLIENT_PROFILE.hours} · {CLIENT_PROFILE.subdomain}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-12">
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-3">
                      {CHAPTER_ONE_DATA.eyebrow}
                    </p>
                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1C1514] leading-[1.08] [text-wrap:balance] mb-5">
                      {CHAPTER_ONE_DATA.headline}
                    </h1>
                    <p className="text-base sm:text-lg text-[#645654] leading-relaxed max-w-2xl mb-8">
                      {CHAPTER_ONE_DATA.intro}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#chapter-07"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1C1514] hover:bg-[#322625] text-[#FBF8F6] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>View Package & Scope</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#chapter-04"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#1C1514]/20 hover:border-[#B54F4D] text-sm font-medium text-[#1C1514] transition-colors whitespace-nowrap"
                    >
                      Explore Growth Map
                    </a>
                  </div>
                </div>

                {/* Verified Venue Snapshot Card */}
                <div className="lg:col-span-5 rounded-xl bg-[#1C1514] text-[#FBF8F6] p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-[#FBF8F6]/15 mb-5">
                      <FeyaaLogo variant="rose" className="h-8 w-auto" />
                      <span className="font-mono-tabular text-xs text-[#EA8B89]">
                        Venue Snapshot
                      </span>
                    </div>
                    <dl className="space-y-3.5 text-sm">
                      <div className="pb-3 border-b border-[#FBF8F6]/10">
                        <dt className="text-xs text-[#FBF8F6]/60 mb-0.5">Location</dt>
                        <dd className="font-medium text-white">{CLIENT_PROFILE.fullAddress}</dd>
                      </div>
                      <div className="pb-3 border-b border-[#FBF8F6]/10">
                        <dt className="text-xs text-[#FBF8F6]/60 mb-0.5">Space & Seating</dt>
                        <dd className="font-medium text-white">{CLIENT_PROFILE.capacityNote}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#FBF8F6]/60 mb-0.5">Monthly Retainer</dt>
                        <dd className="font-mono-tabular font-semibold text-[#EA8B89]">
                          PKR 350,000 All Inclusive
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#FBF8F6]/10 text-xs text-[#FBF8F6]/80">
                    12 Reels & 8 static/carousel posts delivered monthly.
                  </div>
                </div>
              </div>

              {/* Concise 3 vs 3 Gaps & Gains */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mb-4">
                    Gaps to Address
                  </h2>
                  {CHAPTER_ONE_DATA.consequencesOfInaction.map((item, idx) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-[#F3ECE8]/65 border border-[#1C1514]/10"
                    >
                      <div className="font-mono-tabular text-xs text-[#B54F4D] mb-1">
                        0{idx + 1} · {item.title}
                      </div>
                      <p className="text-sm text-[#645654] leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mb-4">
                    Core Outcomes Targeted
                  </h2>
                  {CHAPTER_ONE_DATA.immediateGains.map((item, idx) => (
                    <div
                      key={item.title}
                      className="p-5 rounded-xl bg-[#1C1514] text-[#FBF8F6]"
                    >
                      <div className="font-mono-tabular text-xs text-[#EA8B89] mb-1">
                        0{idx + 1} · {item.title}
                      </div>
                      <p className="text-sm text-[#FBF8F6]/80 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CHAPTER 02: BRAND AUDIT */}
          <section
            id="chapter-02"
            className="py-16 sm:py-24 bg-[#FBF8F6] border-t border-[#1C1514]/10"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-2.5">
                  Chapter 02 · Brand Audit
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-3">
                  Strengths Already Built vs. Immediate Headroom
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#F3ECE8]/60 border border-[#1C1514]/10 rounded-xl p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-semibold text-[#1C1514] pb-3 border-b border-[#1C1514]/10 mb-5">
                    Assets Already Built
                  </h3>
                  <div className="space-y-4">
                    {AUDIT_DATA.assetsBuilt.map((asset) => (
                      <div key={asset.title} className="pb-4 border-b border-[#1C1514]/10 last:border-none last:pb-0">
                        <div className="flex items-baseline justify-between gap-4 mb-1">
                          <h4 className="text-sm font-semibold text-[#1C1514]">{asset.title}</h4>
                          <span className="text-xs text-[#645654] shrink-0">{asset.evidence}</span>
                        </div>
                        <p className="text-sm text-[#645654] leading-relaxed">{asset.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F9EAE9]/45 border border-[#B54F4D]/25 rounded-xl p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-semibold text-[#1C1514] pb-3 border-b border-[#1C1514]/10 mb-5">
                    Focus Opportunities
                  </h3>
                  <div className="space-y-4">
                    {AUDIT_DATA.strategicOpportunities.map((opp) => (
                      <div key={opp.title} className="pb-4 border-b border-[#1C1514]/10 last:border-none last:pb-0">
                        <div className="flex items-baseline justify-between gap-4 mb-1">
                          <h4 className="text-sm font-semibold text-[#1C1514]">{opp.title}</h4>
                          <span className="text-xs text-[#B54F4D] font-medium shrink-0">{opp.status}</span>
                        </div>
                        <p className="text-sm text-[#645654] leading-relaxed">{opp.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CHAPTER 03: COMPETITIVE LANDSCAPE */}
          <CompetitiveLandscape />

          {/* CHAPTER 04: INTERACTIVE GROWTH ARCHITECTURE */}
          <GrowthArchitectureExplorer />

          {/* CHAPTER 05: DISCOVERY & DIRECT BOOKING FLOW */}
          <section id="chapter-05" className="py-16 sm:py-24 bg-[#FBF8F6] border-t border-[#1C1514]/10">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-2.5">
                  Chapter 05 · Discovery & Direct Booking
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-3">
                  From Local Search to Confirmed Table
                </h2>
                <p className="text-base text-[#645654] leading-relaxed">
                  Direct guest flow across Google Maps, Instagram DMs, and WhatsApp. Your existing website provider continues managing the site independently.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                {DISCOVERY_JOURNEY_STAGES.map((stage) => {
                  const active = stage.id === currentStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveJourneyStage(stage.id)}
                      aria-pressed={active}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1C1514] text-[#FBF8F6] border-[#1C1514]'
                          : 'bg-[#F3ECE8]/65 text-[#1C1514] border-[#1C1514]/10 hover:border-[#B54F4D]/50'
                      }`}
                    >
                      <div className={`font-mono-tabular text-xs mb-1 ${active ? 'text-[#EA8B89]' : 'text-[#B54F4D]'}`}>
                        Step {stage.step}
                      </div>
                      <div className="text-sm font-semibold">{stage.label}</div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#F3ECE8]/70 border border-[#1C1514]/10 rounded-xl p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold text-[#645654] mb-1.5">
                    Current Friction · {currentStage.channel}
                  </p>
                  <p className="text-sm text-[#1C1514]/85 leading-relaxed">
                    {currentStage.currentFriction}
                  </p>
                </div>
                <div className="md:border-l md:border-[#1C1514]/10 md:pl-6">
                  <p className="text-xs font-semibold text-[#B54F4D] mb-1.5">
                    Rex Media Implementation
                  </p>
                  <p className="text-sm text-[#1C1514] leading-relaxed">
                    {currentStage.rexArchitecture}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CHAPTER 06: MONTHLY CONTENT DELIVERABLES (ZERO REEL IDEAS) */}
          <section
            id="chapter-06"
            className="py-16 sm:py-24 bg-[#F3ECE8] border-t border-[#1C1514]/10"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-2.5">
                  Chapter 06 · Monthly Content Cadence
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-3">
                  20 Branded Feed Assets Delivered Every Month
                </h2>
                <p className="text-base text-[#645654] leading-relaxed">
                  Exact monthly output built around your brand standards, publishing schedule, and daypart commercial goals.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MONTHLY_DELIVERABLES.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#FBF8F6] border border-[#1C1514]/10 rounded-xl p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-mono-tabular text-5xl font-semibold text-[#B54F4D] mb-3">
                        {item.count}
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#1C1514] mb-2">
                        {item.label}
                      </h3>
                      <p className="text-sm text-[#645654] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CHAPTERS 07 & 08 */}
          <InvestmentAndBooking onDownloadPdf={handleDownloadPdf} />
        </main>

        <footer className="bg-[#1C1514] text-[#FBF8F6] py-10 border-t border-[#FBF8F6]/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex items-center gap-4">
                <FeyaaLogo variant="rose" className="h-8 w-auto" />
                <span aria-hidden="true" className="w-px h-5 bg-[#FBF8F6]/20" />
                <RexMediaLogo variant="ivory" className="h-5 w-auto" />
              </div>
              <p className="text-xs text-[#FBF8F6]/65">
                Prepared by {AGENCY_INFO.name} ({AGENCY_INFO.website}) for {CLIENT_PROFILE.name}, {CLIENT_PROFILE.address}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#FBF8F6]/80">
              <a
                href={AGENCY_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#EA8B89] transition-colors"
              >
                {AGENCY_INFO.instagramHandle}
              </a>
              <a
                href={CLIENT_PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#EA8B89] transition-colors"
              >
                {CLIENT_PROFILE.handle}
              </a>
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setIntroDismissed(false);
                }}
                className="inline-flex items-center gap-1.5 text-[#EA8B89] hover:text-[#FBF8F6] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Intro</span>
              </button>
            </div>
          </div>
        </footer>
      </div>

      <PrintableProposalPdf />
    </div>
  );
}
