import React from 'react';
import {
  AGENCY_INFO,
  AUDIT_DATA,
  CHAPTER_ONE_DATA,
  CLIENT_PROFILE,
  COMMERCIAL_CONFIG,
  COMPETITORS,
  CONTENT_PILLARS,
  GROWTH_STATIONS,
  ROADMAP_PHASES,
} from '../data/feyaaProposalData';
import { CoBrandLockup } from './SeamlessLogos';
import { formatCurrency } from '../utils/proposalMath';

export const PrintableProposalPdf: React.FC = () => {
  return (
    <div className="hidden print-only text-[#1C1514] bg-white">
      {/* Cover Sheet */}
      <div className="pb-8 border-b-2 border-[#EA8B89] mb-8">
        <div className="flex items-center justify-between mb-10">
          <CoBrandLockup tone="on-light" size="md" />
          <span className="text-xs font-mono-tabular text-[#645654]">
            Confidential Commercial Proposal · {CLIENT_PROFILE.subdomain}
          </span>
        </div>
        <p className="text-xs font-semibold text-[#B54F4D] mb-2">
          Prepared Exclusively for {CLIENT_PROFILE.name} ({CLIENT_PROFILE.handle})
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#1C1514] mb-4">
          {CHAPTER_ONE_DATA.headline}
        </h1>
        <p className="text-sm text-[#645654] leading-relaxed mb-6">
          {CHAPTER_ONE_DATA.intro}
        </p>
        <div className="grid grid-cols-2 gap-4 text-xs bg-[#FBF8F6] p-4 rounded-lg border border-[#1C1514]/10">
          <div>
            <strong>Venue:</strong> {CLIENT_PROFILE.address}
          </div>
          <div>
            <strong>Operating Window:</strong> {CLIENT_PROFILE.hours}
          </div>
          <div>
            <strong>Space:</strong> {CLIENT_PROFILE.capacityNote}
          </div>
          <div>
            <strong>Agency:</strong> {AGENCY_INFO.name} · {AGENCY_INFO.email} · {AGENCY_INFO.phoneDisplay}
          </div>
        </div>
      </div>

      {/* Audit & Competitors */}
      <div className="print-avoid-break mb-8">
        <h2 className="font-display text-2xl font-semibold mb-3">
          Chapter 02 · Brand Audit & Opportunities
        </h2>
        <div className="grid grid-cols-2 gap-6 text-xs">
          <div>
            <h3 className="font-semibold text-[#1C1514] mb-2">Assets Already Built</h3>
            <ul className="space-y-2">
              {AUDIT_DATA.assetsBuilt.map((a) => (
                <li key={a.title}>
                  <strong>{a.title}:</strong> {a.detail}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-[#B54F4D] mb-2">Strategic Opportunities</h3>
            <ul className="space-y-2">
              {AUDIT_DATA.strategicOpportunities.map((o) => (
                <li key={o.title}>
                  <strong>{o.title} ({o.status}):</strong> {o.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="print-break-before print-avoid-break mb-8">
        <h2 className="font-display text-2xl font-semibold mb-3">
          Chapter 03 · DHA Phase 8 Competitive Intelligence
        </h2>
        <table className="w-full text-left text-xs border-collapse border border-[#1C1514]/15">
          <thead>
            <tr className="bg-[#F3ECE8]">
              <th className="p-2 border border-[#1C1514]/15">Competitor</th>
              <th className="p-2 border border-[#1C1514]/15">Positioning</th>
              <th className="p-2 border border-[#1C1514]/15">Market Opportunity</th>
              <th className="p-2 border border-[#1C1514]/15">Rex Counter Strategy</th>
            </tr>
          </thead>
          <tbody>
            {COMPETITORS.map((c) => (
              <tr key={c.id}>
                <td className="p-2 border border-[#1C1514]/15 font-semibold">{c.name}</td>
                <td className="p-2 border border-[#1C1514]/15">{c.positioning}</td>
                <td className="p-2 border border-[#1C1514]/15">{c.marketOpportunity}</td>
                <td className="p-2 border border-[#1C1514]/15">{c.rexCounterStrategy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Eight-Layer Growth Architecture */}
      <div className="print-avoid-break mb-8">
        <h2 className="font-display text-2xl font-semibold mb-3">
          Chapter 04 · Eight-Layer Growth Architecture
        </h2>
        <div className="grid grid-cols-2 gap-3 text-xs">
          {GROWTH_STATIONS.map((s) => (
            <div key={s.id} className="p-3 border border-[#1C1514]/15 rounded">
              <div className="font-semibold">
                {s.number}. {s.title}
              </div>
              <div className="text-[#645654] mt-1">{s.executionStrategy}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content & Roadmap */}
      <div className="print-break-before print-avoid-break mb-8">
        <h2 className="font-display text-2xl font-semibold mb-3">
          Chapters 06 & 07 · Content Pillars, 90-Day Roadmap & Commercial Investment
        </h2>
        <div className="grid grid-cols-2 gap-3 text-xs mb-5">
          {CONTENT_PILLARS.map((cp) => (
            <div key={cp.number} className="p-3 border border-[#1C1514]/15 rounded">
              <strong>
                {cp.number}. {cp.pillar} ({cp.cadence}):
              </strong>{' '}
              {cp.focus}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 text-xs mb-5">
          {ROADMAP_PHASES.map((rp) => (
            <div key={rp.phase} className="p-3 border border-[#1C1514]/15 rounded">
              <div className="font-semibold text-[#B54F4D]">{rp.phase}</div>
              <div className="font-semibold mb-1">{rp.title}</div>
              <div className="text-[#645654]">{rp.milestone}</div>
            </div>
          ))}
        </div>

        <div className="p-4 border-2 border-[#1C1514] rounded text-xs space-y-2">
          <div className="flex justify-between font-semibold text-sm">
            <span>Core Monthly Retainer (3-Month Initial Term)</span>
            <span>{formatCurrency(COMMERCIAL_CONFIG.monthlyRetainerPkr, 'PKR')} / mo</span>
          </div>
          <div className="flex justify-between">
            <span>Recommended Separate Meta / Google Ad Spend</span>
            <span>{formatCurrency(COMMERCIAL_CONFIG.recommendedMonthlyAdSpendPkr, 'PKR')} / mo</span>
          </div>
          <div className="pt-2 border-t border-[#1C1514]/15 text-[#645654]">
            Contact: {AGENCY_INFO.name} · {AGENCY_INFO.website} · {AGENCY_INFO.email} · {AGENCY_INFO.phoneDisplay}
          </div>
        </div>
      </div>
    </div>
  );
};
