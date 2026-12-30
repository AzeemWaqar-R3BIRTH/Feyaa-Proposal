import React from 'react';
import {
  AGENCY_INFO,
  AUDIT_DATA,
  CHAPTER_ONE_DATA,
  CLIENT_PROFILE,
  COMMERCIAL_CONFIG,
  COMPETITORS,
  DISCOVERY_JOURNEY_STAGES,
  GROWTH_STATIONS,
  MONTHLY_DELIVERABLES,
  ROADMAP_PHASES,
} from '../data/feyaaProposalData';
import { CoBrandLockup } from './SeamlessLogos';
import { formatCurrency } from '../utils/proposalMath';

export const PrintableProposalPdf: React.FC = () => {
  const threeMonthTotal =
    COMMERCIAL_CONFIG.monthlyRetainerPkr * COMMERCIAL_CONFIG.initialEngagementMonths;

  return (
    <div className="hidden print-only bg-white text-[#1C1514] font-sans">
      {/* PAGE 1: COVER BRIEF, OPPORTUNITY & BRAND AUDIT */}
      <article className="print-page flex flex-col justify-between">
        <div>
          {/* Deep Obsidian Executive Header Band */}
          <div className="bg-[#1C1514] text-white px-7 py-6 rounded-t-md border-b-[3px] border-[#EA8B89]">
            <div className="flex items-center justify-between mb-6">
              <CoBrandLockup tone="on-dark" size="sm" />
              <div className="text-right font-mono-tabular text-[9px] text-[#F5C9C8] tracking-wide">
                COMMERCIAL GROWTH PROPOSAL · {CLIENT_PROFILE.subdomain.toUpperCase()}
              </div>
            </div>
            <p className="text-[10px] font-medium text-[#EA8B89] mb-1.5">
              Prepared Exclusively for {CLIENT_PROFILE.name} ({CLIENT_PROFILE.handle})
            </p>
            <h1 className="font-display text-[30px] leading-[1.12] font-semibold text-white mb-2.5">
              {CHAPTER_ONE_DATA.headline}
            </h1>
            <p className="text-[11px] leading-[1.55] text-[#F4ECE7] max-w-[92%]">
              {CHAPTER_ONE_DATA.intro}
            </p>
          </div>

          {/* Venue Fact Strip */}
          <div className="grid grid-cols-4 border border-t-0 border-[#1C1514]/15 bg-[#FBF8F6] rounded-b-md text-[9.5px] mb-6">
            <div className="p-3 border-r border-[#1C1514]/10">
              <div className="text-[#645654] mb-0.5">Location</div>
              <div className="font-semibold text-[#1C1514]">{CLIENT_PROFILE.address}</div>
            </div>
            <div className="p-3 border-r border-[#1C1514]/10">
              <div className="text-[#645654] mb-0.5">Operating Hours</div>
              <div className="font-semibold font-mono-tabular text-[#1C1514]">12:00 PM to 1:00 AM</div>
            </div>
            <div className="p-3 border-r border-[#1C1514]/10">
              <div className="text-[#645654] mb-0.5">Monthly Output</div>
              <div className="font-semibold text-[#1C1514]">12 Reels · 8 Static/Carousel</div>
            </div>
            <div className="p-3">
              <div className="text-[#645654] mb-0.5">Retainer Fee</div>
              <div className="font-semibold font-mono-tabular text-[#B54F4D]">
                {formatCurrency(COMMERCIAL_CONFIG.monthlyRetainerPkr, 'PKR')} / mo
              </div>
            </div>
          </div>

          {/* Chapter 01 Summary Split */}
          <div className="mb-6">
            <div className="text-[9.5px] font-semibold text-[#B54F4D] mb-1">
              Chapter 01 · Strategic Context
            </div>
            <h2 className="font-display text-[20px] font-semibold text-[#1C1514] pb-2 border-b border-[#1C1514]/15 mb-3">
              Priority Gaps & Targeted Outcomes
            </h2>
            <div className="grid grid-cols-2 gap-4 text-[10px]">
              <div className="bg-[#F3ECE8]/60 border border-[#1C1514]/10 rounded p-3.5 space-y-2.5">
                <div className="font-semibold text-[#1C1514] text-[10.5px]">Gaps to Address</div>
                {CHAPTER_ONE_DATA.consequencesOfInaction.map((item, idx) => (
                  <div key={item.title} className="leading-[1.45]">
                    <span className="font-mono-tabular font-semibold text-[#B54F4D] mr-1.5">
                      0{idx + 1}
                    </span>
                    <strong className="text-[#1C1514]">{item.title}:</strong>{' '}
                    <span className="text-[#4A3F3D]">{item.detail}</span>
                  </div>
                ))}
              </div>
              <div className="bg-[#F9EAE9]/50 border border-[#B54F4D]/25 rounded p-3.5 space-y-2.5">
                <div className="font-semibold text-[#1C1514] text-[10.5px]">Core Outcomes Targeted</div>
                {CHAPTER_ONE_DATA.immediateGains.map((item, idx) => (
                  <div key={item.title} className="leading-[1.45]">
                    <span className="font-mono-tabular font-semibold text-[#B54F4D] mr-1.5">
                      0{idx + 1}
                    </span>
                    <strong className="text-[#1C1514]">{item.title}:</strong>{' '}
                    <span className="text-[#4A3F3D]">{item.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chapter 02 Brand Audit */}
          <div>
            <div className="text-[9.5px] font-semibold text-[#B54F4D] mb-1">
              Chapter 02 · Brand Audit
            </div>
            <h2 className="font-display text-[20px] font-semibold text-[#1C1514] pb-2 border-b border-[#1C1514]/15 mb-3">
              Assets Already Built vs. Focus Opportunities
            </h2>
            <div className="grid grid-cols-2 gap-4 text-[9.5px]">
              <div className="border border-[#1C1514]/12 rounded p-3.5 space-y-2.5">
                <div className="font-semibold text-[#094643] pb-1 border-b border-[#1C1514]/10">
                  Assets Already Built
                </div>
                {AUDIT_DATA.assetsBuilt.map((a) => (
                  <div key={a.title} className="leading-[1.45]">
                    <div className="font-semibold text-[#1C1514]">{a.title}</div>
                    <div className="text-[#4A3F3D]">{a.detail}</div>
                  </div>
                ))}
              </div>
              <div className="border border-[#B54F4D]/25 rounded p-3.5 space-y-2.5">
                <div className="font-semibold text-[#B54F4D] pb-1 border-b border-[#1C1514]/10">
                  Focus Opportunities
                </div>
                {AUDIT_DATA.strategicOpportunities.map((o) => (
                  <div key={o.title} className="leading-[1.45]">
                    <div className="font-semibold text-[#1C1514]">
                      {o.title} <span className="font-normal text-[#B54F4D]">({o.status})</span>
                    </div>
                    <div className="text-[#4A3F3D]">{o.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Page 1 Footer */}
        <div className="flex items-center justify-between pt-3 mt-6 border-t border-[#1C1514]/15 text-[8.5px] text-[#645654]">
          <span>{AGENCY_INFO.name} · {AGENCY_INFO.website} · {AGENCY_INFO.email}</span>
          <span className="font-mono-tabular">Feyáa Proposal · Page 1 of 3</span>
        </div>
      </article>

      {/* PAGE 2: COMPETITORS, GROWTH ARCHITECTURE & BOOKING FLOW */}
      <article className="print-page print-break-before flex flex-col justify-between">
        <div>
          {/* Running Header */}
          <div className="flex items-center justify-between pb-2 mb-3.5 border-b border-[#1C1514]/15">
            <CoBrandLockup tone="on-light" size="sm" />
            <span className="font-mono-tabular text-[8.5px] text-[#645654]">
              Competitive Context & Growth Architecture
            </span>
          </div>

          {/* Chapter 03 Competitive Matrix */}
          <div className="mb-4">
            <div className="text-[9px] font-semibold text-[#B54F4D] mb-0.5">
              Chapter 03 · Competitive Landscape
            </div>
            <h2 className="font-display text-[18px] font-semibold text-[#1C1514] pb-1.5 border-b border-[#1C1514]/15 mb-2">
              DHA Phase 8 Strategic Comparison
            </h2>
            <table className="w-full text-left text-[8.3px] border-collapse border border-[#1C1514]/15">
              <thead>
                <tr className="bg-[#1C1514] text-white">
                  <th className="p-1.5 font-medium w-[21%]">Venue</th>
                  <th className="p-1.5 font-medium w-[22%]">Positioning</th>
                  <th className="p-1.5 font-medium w-[25%]">Opportunity for Feyáa</th>
                  <th className="p-1.5 font-medium w-[32%]">Rex Counter Strategy</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-[#F9EAE9]/65 border-b border-[#1C1514]/15 font-medium">
                  <td className="p-1.5 text-[#1C1514] font-semibold">Feyáa (Target)</td>
                  <td className="p-1.5">Multi Floor Cafe & Bistro</td>
                  <td className="p-1.5">Daytime & private deck demand</td>
                  <td className="p-1.5 text-[#B54F4D]">Consistent 20 asset content, local Maps & direct booking</td>
                </tr>
                {COMPETITORS.map((c, idx) => (
                  <tr
                    key={c.id}
                    className={`border-b border-[#1C1514]/10 ${idx % 2 === 1 ? 'bg-[#FBF8F6]' : 'bg-white'}`}
                  >
                    <td className="p-1.5 font-semibold text-[#1C1514]">
                      {c.name}
                      <div className="font-normal text-[7.5px] text-[#645654]">{c.category}</div>
                    </td>
                    <td className="p-1.5 text-[#4A3F3D] leading-[1.3]">{c.positioning}</td>
                    <td className="p-1.5 text-[#4A3F3D] leading-[1.3]">{c.marketOpportunity}</td>
                    <td className="p-1.5 text-[#1C1514] leading-[1.3]">{c.rexCounterStrategy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Chapter 04 Eight Layer Architecture */}
          <div className="mb-4">
            <div className="text-[9px] font-semibold text-[#B54F4D] mb-0.5">
              Chapter 04 · Eight Layer Growth Architecture
            </div>
            <h2 className="font-display text-[18px] font-semibold text-[#1C1514] pb-1.5 border-b border-[#1C1514]/15 mb-2">
              Included Operational Pillars (No Individual Line Pricing)
            </h2>
            <div className="grid grid-cols-2 gap-2 text-[8.3px]">
              {GROWTH_STATIONS.map((s) => (
                <div
                  key={s.id}
                  className="p-2 border border-[#1C1514]/12 rounded bg-[#FBF8F6] flex flex-col justify-between"
                >
                  <div>
                    <div className="font-semibold text-[#1C1514] mb-0.5">
                      <span className="font-mono-tabular text-[#B54F4D] mr-1">{s.number}</span>
                      {s.title}
                    </div>
                    <p className="text-[#4A3F3D] leading-[1.3]">{s.executionStrategy}</p>
                  </div>
                  <div className="text-[7.5px] text-[#645654] mt-1 pt-1 border-t border-[#1C1514]/8">
                    KPI: {s.indicators.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter 05 Discovery & Direct Booking Flow */}
          <div>
            <div className="text-[9px] font-semibold text-[#B54F4D] mb-0.5">
              Chapter 05 · Discovery & Direct Booking
            </div>
            <h2 className="font-display text-[17px] font-semibold text-[#1C1514] pb-1 border-b border-[#1C1514]/15 mb-2">
              Guest Journey Across Maps, DMs & WhatsApp
            </h2>
            <div className="grid grid-cols-4 gap-2 text-[8px]">
              {DISCOVERY_JOURNEY_STAGES.map((st) => (
                <div key={st.id} className="p-2 rounded border border-[#1C1514]/12 bg-[#F3ECE8]/55">
                  <div className="font-mono-tabular font-semibold text-[#B54F4D] mb-0.5">
                    Step {st.step}
                  </div>
                  <div className="font-semibold text-[#1C1514] mb-0.5">{st.label}</div>
                  <p className="text-[#4A3F3D] leading-[1.3]">{st.rexArchitecture}</p>
                </div>
              ))}
            </div>
            <p className="text-[8px] text-[#645654] mt-1.5">
              Note: Website operations remain handled by Feyáa’s existing service provider and are outside this proposal scope.
            </p>
          </div>
        </div>

        {/* Page 2 Footer */}
        <div className="flex items-center justify-between pt-2.5 mt-3 border-t border-[#1C1514]/15 text-[8.5px] text-[#645654]">
          <span>{AGENCY_INFO.name} · {AGENCY_INFO.website} · {AGENCY_INFO.phoneDisplay}</span>
          <span className="font-mono-tabular">Feyáa Proposal · Page 2 of 3</span>
        </div>
      </article>

      {/* PAGE 3: DELIVERABLES, 90 DAY PLAN, INVESTMENT & CONTACT */}
      <article className="print-page print-break-before flex flex-col justify-between">
        <div>
          {/* Running Header */}
          <div className="flex items-center justify-between pb-2 mb-3.5 border-b border-[#1C1514]/15">
            <CoBrandLockup tone="on-light" size="sm" />
            <span className="font-mono-tabular text-[8.5px] text-[#645654]">
              Monthly Deliverables, 90 Day Plan & Commercial Terms
            </span>
          </div>

          {/* Chapter 06 Monthly Content Deliverables */}
          <div className="mb-4">
            <div className="text-[9px] font-semibold text-[#B54F4D] mb-0.5">
              Chapter 06 · Monthly Content Cadence
            </div>
            <h2 className="font-display text-[18px] font-semibold text-[#1C1514] pb-1.5 border-b border-[#1C1514]/15 mb-2.5">
              Exact Monthly Feed Output
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {MONTHLY_DELIVERABLES.map((item) => (
                <div key={item.label} className="p-3 rounded border border-[#1C1514]/15 bg-[#FBF8F6]">
                  <div className="font-mono-tabular text-[22px] font-semibold text-[#B54F4D] leading-none mb-1">
                    {item.count}
                  </div>
                  <div className="text-[10.5px] font-semibold text-[#1C1514] mb-0.5">{item.label}</div>
                  <p className="text-[8.3px] text-[#4A3F3D] leading-[1.35]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 90 Day Rollout */}
          <div className="mb-4">
            <div className="text-[9px] font-semibold text-[#B54F4D] mb-0.5">
              Chapter 07 · Execution Timeline
            </div>
            <h2 className="font-display text-[18px] font-semibold text-[#1C1514] pb-1.5 border-b border-[#1C1514]/15 mb-2.5">
              90 Day Rollout Plan
            </h2>
            <div className="grid grid-cols-3 gap-3 text-[8.4px]">
              {ROADMAP_PHASES.map((phase) => (
                <div key={phase.phase} className="p-3 rounded border border-[#1C1514]/12 bg-[#F3ECE8]/55">
                  <div className="font-mono-tabular font-semibold text-[#B54F4D] mb-0.5">
                    {phase.phase}
                  </div>
                  <div className="font-semibold text-[#1C1514] text-[9.5px] mb-1.5">{phase.title}</div>
                  <ul className="space-y-1 text-[#4A3F3D] leading-[1.3]">
                    {phase.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-1.5">
                        <span className="text-[#B54F4D]">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Single All Inclusive Investment Box */}
          <div className="rounded-md overflow-hidden border border-[#1C1514] mb-4">
            <div className="bg-[#1C1514] text-white px-4 py-3 flex items-center justify-between border-b-2 border-[#EA8B89]">
              <div>
                <div className="text-[8.5px] text-[#EA8B89] font-medium mb-0.5">
                  Single All Inclusive Package · Initial 3 Month Term
                </div>
                <div className="font-display text-[20px] font-semibold leading-tight">
                  {COMMERCIAL_CONFIG.packageName}
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono-tabular text-[22px] font-semibold text-white leading-none">
                  {formatCurrency(COMMERCIAL_CONFIG.monthlyRetainerPkr, 'PKR')}
                </div>
                <div className="text-[8.5px] text-[#F5C9C8] mt-1">
                  Per Month · 3 Month Total: {formatCurrency(threeMonthTotal, 'PKR')}
                </div>
              </div>
            </div>

            <div className="p-4 bg-white">
              <div className="text-[9px] font-semibold text-[#1C1514] mb-2">
                Everything Included In Your Monthly Retainer
              </div>
              <div className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-[9px] text-[#1C1514] pb-3 border-b border-[#1C1514]/12 mb-3">
                {COMMERCIAL_CONFIG.packageInclusions.map((inc) => (
                  <div key={inc} className="flex items-start gap-1.5">
                    <span className="text-[#B54F4D] font-bold">✓</span>
                    <span>{inc}</span>
                  </div>
                ))}
              </div>

              <div className="text-[8.5px] font-semibold text-[#B54F4D] mb-1">
                Commercial Terms & Ownership
              </div>
              <ul className="space-y-0.5 text-[8.2px] text-[#4A3F3D] leading-[1.35]">
                {COMMERCIAL_CONFIG.terms.map((term) => (
                  <li key={term} className="flex items-start gap-1.5">
                    <span className="text-[#B54F4D]">·</span>
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct Contact & Signoff Grid */}
          <div className="grid grid-cols-2 gap-5 p-3.5 rounded border border-[#1C1514]/15 bg-[#FBF8F6] text-[9px]">
            <div>
              <div className="font-semibold text-[#B54F4D] text-[8.5px] mb-1">
                Chapter 08 · Agency Contact
              </div>
              <div className="font-semibold text-[#1C1514] text-[11px] mb-1">
                {AGENCY_INFO.name}
              </div>
              <div className="space-y-0.5 text-[#4A3F3D]">
                <div>Website: {AGENCY_INFO.website}</div>
                <div>Email: {AGENCY_INFO.email}</div>
                <div className="font-mono-tabular">Phone / WhatsApp: {AGENCY_INFO.phoneDisplay}</div>
                <div>Instagram: {AGENCY_INFO.instagramHandle}</div>
              </div>
            </div>
            <div className="flex flex-col justify-between">
              <div className="font-semibold text-[#B54F4D] text-[8.5px] mb-1">
                Partnership Confirmation
              </div>
              <div className="grid grid-cols-2 gap-4 pt-5">
                <div className="border-t border-[#1C1514]/40 pt-1 text-[8px] text-[#645654]">
                  For {CLIENT_PROFILE.name}
                </div>
                <div className="border-t border-[#1C1514]/40 pt-1 text-[8px] text-[#645654]">
                  For {AGENCY_INFO.name}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page 3 Footer */}
        <div className="flex items-center justify-between pt-2.5 mt-3 border-t border-[#1C1514]/15 text-[8.5px] text-[#645654]">
          <span>Confidential Proposal · Prepared Exclusively for {CLIENT_PROFILE.name}</span>
          <span className="font-mono-tabular">Feyáa Proposal · Page 3 of 3</span>
        </div>
      </article>
    </div>
  );
};
