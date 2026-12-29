import React, { useEffect, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  AGENCY_INFO,
  AUDIT_DATA,
  CHAPTER_ONE_DATA,
  CLIENT_PROFILE,
  CONTENT_PILLARS,
  DISCOVERY_JOURNEY_STAGES,
  IMAGES,
} from './data/feyaaProposalData';
import { FeyaaLogo, RexMediaLogo } from './components/SeamlessLogos';
import { EspressoIntro } from './components/EspressoIntro';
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
      {/* Bespoke Industry Intro */}
      {!introDismissed && (
        <EspressoIntro onComplete={() => setIntroDismissed(true)} />
      )}

      {/* Interactive Web Proposal */}
      <div className="no-print">
        <TopBar onDownloadPdf={handleDownloadPdf} />

        <main>
          {/* CHAPTER 01: THE BUSINESS OPPORTUNITY */}
          <section id="chapter-01" className="pt-10 pb-20 sm:pt-14 sm:pb-28 bg-[#FBF8F6]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              {/* Unboxed Editorial Brief Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#1C1514]/10 mb-10 text-xs text-[#645654]">
                <span>
                  Prepared exclusively for {CLIENT_PROFILE.name} ({CLIENT_PROFILE.handle}) · {CLIENT_PROFILE.address}
                </span>
                <span className="font-mono-tabular">
                  {CLIENT_PROFILE.hours} · {CLIENT_PROFILE.subdomain}
                </span>
              </div>

              {/* Balanced 2-Column Editorial Hero Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-14">
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-4">
                      {CHAPTER_ONE_DATA.eyebrow}
                    </p>
                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1C1514] leading-[1.08] [text-wrap:balance] mb-6">
                      {CHAPTER_ONE_DATA.headline}
                    </h1>
                    <p className="text-base sm:text-lg text-[#645654] leading-relaxed max-w-2xl mb-8">
                      {CHAPTER_ONE_DATA.intro}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#chapter-04"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1C1514] hover:bg-[#322625] text-[#FBF8F6] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Explore Growth Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#chapter-07"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#1C1514]/20 hover:border-[#B54F4D] text-sm font-medium text-[#1C1514] transition-colors whitespace-nowrap"
                    >
                      View Commercial Scope
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <figure className="h-full min-h-[300px] rounded-xl overflow-hidden border border-[#1C1514]/10 bg-[#F3ECE8] relative">
                    <img
                      src={IMAGES.heroCafe}
                      alt="Editorial cafe interior reflecting Feyáa’s warm dusty-rose and travertine hospitality aesthetic"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1C1514]/85 via-[#1C1514]/45 to-transparent text-xs text-[#FBF8F6]/90">
                      Illustrative creative direction · Aligned to Feyáa’s rose-coral (#EA8B89) and warm dining palette
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* Full-Width Verified Venue Fact Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 rounded-xl bg-[#F3ECE8] border border-[#1C1514]/10 mb-16">
                <div>
                  <div className="text-xs text-[#645654] mb-1">Verified Address</div>
                  <div className="text-sm font-semibold text-[#1C1514]">
                    61-C Zulfiqar Avenue, DHA Phase 8
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#645654] mb-1">Operating Hours</div>
                  <div className="text-sm font-semibold text-[#1C1514] font-mono-tabular">
                    12:00 PM – 1:00 AM Daily
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#645654] mb-1">Venue Architecture</div>
                  <div className="text-sm font-semibold text-[#1C1514]">
                    Multi-Floor + ~40–45 Guest Upper Deck
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#645654] mb-1">Signature Draw</div>
                  <div className="text-sm font-semibold text-[#1C1514]">
                    Baked Feta · Feyaa Palette · Triomisu
                  </div>
                </div>
              </div>

              {/* Consequences of Inaction vs. Immediate Gains */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mb-6">
                    Four Costly Gaps of Leaving Digital Growth Unstructured
                  </h2>
                  <div className="space-y-4">
                    {CHAPTER_ONE_DATA.consequencesOfInaction.map((item, idx) => (
                      <div
                        key={item.title}
                        className="p-5 rounded-xl bg-[#F3ECE8]/65 border border-[#1C1514]/10"
                      >
                        <div className="font-mono-tabular text-xs text-[#B54F4D] mb-1">
                          0{idx + 1} · Risk Area
                        </div>
                        <h3 className="text-base font-semibold text-[#1C1514] mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#645654] leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mb-6">
                    Four Immediate Commercial Gains We Target Together
                  </h2>
                  <div className="space-y-4">
                    {CHAPTER_ONE_DATA.immediateGains.map((item, idx) => (
                      <div
                        key={item.title}
                        className="p-5 rounded-xl bg-[#1C1514] text-[#FBF8F6] border border-[#1C1514]"
                      >
                        <div className="font-mono-tabular text-xs text-[#EA8B89] mb-1">
                          0{idx + 1} · Target Outcome
                        </div>
                        <h3 className="text-base font-semibold text-[#FBF8F6] mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#FBF8F6]/75 leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CHAPTER 02: BRAND AUDIT & GROWTH OPPORTUNITIES */}
          <section
            id="chapter-02"
            className="py-20 sm:py-28 bg-[#FBF8F6] border-t border-[#1C1514]/10"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
                <div className="lg:col-span-7">
                  <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-3">
                    Chapter 02 · Brand Audit & Growth Opportunities
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-4">
                    Strong Culinary Equity Waiting for a Digital System to Match
                  </h2>
                  <p className="text-base text-[#645654] leading-relaxed">
                    Every observation below distinguishes verified public facts from operational areas we audit directly during kickoff—never assuming problems without evidence.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-xl overflow-hidden border border-[#1C1514]/10 bg-[#F3ECE8] aspect-[4/3]">
                    <img
                      src={IMAGES.signatureTable}
                      alt="Editorial spread inspired by Feyáa’s Baked Feta, trio of signature dips, and iced latte"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </figure>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Assets Already Built */}
                <div className="bg-[#F3ECE8]/60 border border-[#1C1514]/10 rounded-xl p-6 sm:p-8">
                  <div className="pb-4 border-b border-[#1C1514]/10 mb-6">
                    <span className="text-xs font-medium text-[#094643]">
                      Verified Foundation
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mt-1">
                      Assets Already Built
                    </h3>
                  </div>
                  <div className="space-y-6">
                    {AUDIT_DATA.assetsBuilt.map((asset) => (
                      <div key={asset.title} className="pb-5 border-b border-[#1C1514]/10 last:border-none last:pb-0">
                        <div className="flex items-baseline justify-between gap-4 mb-1.5">
                          <h4 className="text-base font-semibold text-[#1C1514]">
                            {asset.title}
                          </h4>
                          <span className="text-xs text-[#645654] shrink-0">
                            {asset.evidence}
                          </span>
                        </div>
                        <p className="text-sm text-[#645654] leading-relaxed">
                          {asset.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strategic Opportunities */}
                <div className="bg-[#F9EAE9]/45 border border-[#B54F4D]/25 rounded-xl p-6 sm:p-8">
                  <div className="pb-4 border-b border-[#1C1514]/10 mb-6">
                    <span className="text-xs font-medium text-[#B54F4D]">
                      Commercial Headroom
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mt-1">
                      Strategic Opportunities
                    </h3>
                  </div>
                  <div className="space-y-6">
                    {AUDIT_DATA.strategicOpportunities.map((opp) => (
                      <div key={opp.title} className="pb-5 border-b border-[#1C1514]/10 last:border-none last:pb-0">
                        <div className="flex items-baseline justify-between gap-4 mb-1.5">
                          <h4 className="text-base font-semibold text-[#1C1514]">
                            {opp.title}
                          </h4>
                          <span className="text-xs text-[#B54F4D] font-medium shrink-0">
                            {opp.status}
                          </span>
                        </div>
                        <p className="text-sm text-[#645654] leading-relaxed">
                          {opp.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CHAPTER 03: COMPETITIVE LANDSCAPE */}
          <CompetitiveLandscape />

          {/* CHAPTER 04: INTERACTIVE EIGHT-LAYER GROWTH ARCHITECTURE */}
          <GrowthArchitectureExplorer />

          {/* CHAPTER 05: DIGITAL DISCOVERY & CONVERSION */}
          <section id="chapter-05" className="py-20 sm:py-28 bg-[#FBF8F6] border-t border-[#1C1514]/10">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="max-w-3xl mb-12">
                <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-3">
                  Chapter 05 · Digital Discovery & Conversion
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-4">
                  Replacing Aggregator Dependency With a Direct Guest Journey
                </h2>
                <p className="text-base text-[#645654] leading-relaxed">
                  From a Karachi diner typing "best cafe DHA Phase 8" to an intimate 30-person dinner booking on the upper deck—inspect each stage of the conversion architecture.
                </p>
              </div>

              {/* Interactive Stage Selector */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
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
                      <div
                        className={`font-mono-tabular text-xs mb-1 ${
                          active ? 'text-[#EA8B89]' : 'text-[#B54F4D]'
                        }`}
                      >
                        Stage {stage.step}
                      </div>
                      <div className="text-sm font-semibold">{stage.label}</div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 bg-[#F3ECE8]/70 border border-[#1C1514]/10 rounded-xl p-6 sm:p-9 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#B54F4D] mb-2">
                      Touchpoints · {currentStage.channel}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mb-6">
                      {currentStage.step}. {currentStage.label}
                    </h3>

                    <div className="space-y-5 text-sm">
                      <div>
                        <h4 className="text-xs font-semibold text-[#645654] mb-1.5">
                          Current Guest Friction
                        </h4>
                        <p className="text-[#1C1514]/85 leading-relaxed">
                          {currentStage.currentFriction}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-[#1C1514]/10">
                        <h4 className="text-xs font-semibold text-[#B54F4D] mb-1.5">
                          Rex Media Infrastructure
                        </h4>
                        <p className="text-[#1C1514] leading-relaxed">
                          {currentStage.rexArchitecture}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#645654] pt-6 mt-6 border-t border-[#1C1514]/10">
                    Local SEO and AI search visibility (GEO/AIO) build durable discovery signals over 60–90 days; Rex Media structures verifiable metadata without making unauthentic ranking guarantees.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="h-full min-h-[280px] rounded-xl overflow-hidden border border-[#1C1514]/10 bg-[#1C1514]">
                    <img
                      src={IMAGES.upperDeck}
                      alt="Atmospheric evening upper deck table setting reflecting Feyáa’s 40 to 45 seat private dining potential"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* CHAPTER 06: CONTENT, CAMPAIGNS & CUSTOMER RETENTION */}
          <section
            id="chapter-06"
            className="py-20 sm:py-28 bg-[#F3ECE8] border-t border-[#1C1514]/10"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-xl overflow-hidden border border-[#1C1514]/10 bg-[#1C1514] aspect-[4/3]">
                    <img
                      src={IMAGES.espressoTiramisu}
                      alt="Editorial close-up of classic layered tiramisu and specialty cortado coffee"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </figure>
                </div>

                <div className="lg:col-span-7 order-1 lg:order-2">
                  <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-3">
                    Chapter 06 · Content, Campaigns & Customer Retention
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-4">
                    Turning Signature Dishes Into Repeat Neighborhood Rituals
                  </h2>
                  <p className="text-base text-[#645654] leading-relaxed mb-6">
                    Rather than generic coffee quotes, every shoot at 61-C Zulfiqar Avenue follows four commercial content pillars engineered to drive specific dayparts—afternoon espresso, dinner groups, and upper-deck private bookings.
                  </p>
                  <div className="text-xs text-[#645654]">
                    Featured Hero Anchors: {CLIENT_PROFILE.signatureDishes.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {CONTENT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="bg-[#FBF8F6] border border-[#1C1514]/10 rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-3">
                        <span className="font-mono-tabular text-[#B54F4D] font-semibold">
                          Pillar {pillar.number}
                        </span>
                        <span className="text-[#645654]">{pillar.cadence}</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#1C1514] mb-3">
                        {pillar.pillar}
                      </h3>
                      <p className="text-sm text-[#645654] leading-relaxed mb-4">
                        {pillar.focus}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#1C1514]/10 text-xs font-medium text-[#1C1514]">
                      Goal: {pillar.objective}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CHAPTERS 07 & 08 */}
          <InvestmentAndBooking onDownloadPdf={handleDownloadPdf} />
        </main>

        {/* Quiet Editorial Footer with Seamless Logos & Replay Intro */}
        <footer className="bg-[#1C1514] text-[#FBF8F6] py-12 border-t border-[#FBF8F6]/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <FeyaaLogo variant="rose" className="h-9 w-auto" />
                <span aria-hidden="true" className="w-px h-6 bg-[#FBF8F6]/20" />
                <RexMediaLogo variant="ivory" className="h-5 w-auto" />
              </div>
              <p className="text-xs text-[#FBF8F6]/65 max-w-md">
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

      {/* Print-Only A4 PDF Layout */}
      <PrintableProposalPdf />
    </div>
  );
}
