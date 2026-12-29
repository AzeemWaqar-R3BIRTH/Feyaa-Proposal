import React, { useState } from 'react';
import { COMPETITORS, COMPETITIVE_MOATS } from '../data/feyaaProposalData';

export const CompetitiveLandscape: React.FC = () => {
  const [selectedCompetitorId, setSelectedCompetitorId] = useState<string>(COMPETITORS[0].id);

  const activeCompetitor =
    COMPETITORS.find((c) => c.id === selectedCompetitorId) ?? COMPETITORS[0];

  return (
    <section id="chapter-03" className="py-20 sm:py-28 bg-[#F3ECE8] border-t border-[#1C1514]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium text-[#B54F4D] tracking-wide mb-3">
            Chapter 03 · Competitive Landscape
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1514] [text-wrap:balance] mb-4">
            How Zulfiqar Avenue & DHA Phase 8 Compete for Your Guest’s Evening
          </h2>
          <p className="text-base text-[#645654] leading-relaxed">
            Feyáa does not compete with generic chains across town; it competes for daily coffee routines, brunch tables, and late-evening dessert gatherings within DHA Phase 8’s commercial grid.
          </p>
        </div>

        {/* Interactive Competitor Tabs + Deep-Dive Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-stretch">
          <div className="lg:col-span-4 flex flex-col gap-2">
            {COMPETITORS.map((comp) => {
              const selected = comp.id === activeCompetitor.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedCompetitorId(comp.id)}
                  aria-pressed={selected}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#1C1514] text-[#FBF8F6] border-[#1C1514]'
                      : 'bg-[#FBF8F6] text-[#1C1514] border-[#1C1514]/10 hover:border-[#B54F4D]/50'
                  }`}
                >
                  <div className="text-sm font-semibold">{comp.name}</div>
                  <div
                    className={`text-xs mt-1 ${
                      selected ? 'text-[#EA8B89]' : 'text-[#645654]'
                    }`}
                  >
                    {comp.category} · {comp.location}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-[#FBF8F6] border border-[#1C1514]/10 rounded-xl p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#1C1514]/10 mb-6">
                <div>
                  <span className="text-xs font-medium text-[#B54F4D]">
                    {activeCompetitor.category}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mt-1">
                    {activeCompetitor.name}
                  </h3>
                </div>
                <span className="text-xs text-[#645654]">{activeCompetitor.location}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h4 className="text-xs font-semibold text-[#1C1514] mb-1.5">
                    Positioning
                  </h4>
                  <p className="text-[#645654] leading-relaxed">
                    {activeCompetitor.positioning}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#1C1514] mb-1.5">
                    Competitive Advantage
                  </h4>
                  <p className="text-[#645654] leading-relaxed">
                    {activeCompetitor.advantage}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#B54F4D] mb-1.5">
                    Market Opportunity for Feyáa
                  </h4>
                  <p className="text-[#1C1514]/85 leading-relaxed">
                    {activeCompetitor.marketOpportunity}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#B54F4D] mb-1.5">
                    Rex Media Counter Strategy
                  </h4>
                  <p className="text-[#1C1514]/90 leading-relaxed">
                    {activeCompetitor.rexCounterStrategy}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#645654] pt-6 mt-6 border-t border-[#1C1514]/10">
              Note: Based on public DHA Phase 8 directory, venue positioning, and verified review observations—no unverified competitor revenue or ad spend figures are assumed.
            </p>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="bg-[#FBF8F6] border border-[#1C1514]/10 rounded-xl overflow-hidden mb-14">
          <div className="px-6 py-4 border-b border-[#1C1514]/10 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#1C1514]">
              DHA Phase 8 Strategic Positioning Matrix
            </h3>
            <span className="text-xs text-[#645654]">Qualitative Market Audit</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#1C1514]/10 text-xs text-[#645654] bg-[#F3ECE8]/50">
                  <th className="py-3.5 px-5 font-medium">Venue</th>
                  <th className="py-3.5 px-5 font-medium">Primary Role</th>
                  <th className="py-3.5 px-5 font-medium">Daypart Weight</th>
                  <th className="py-3.5 px-5 font-medium">Feyáa White Space</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1514]/10">
                <tr className="bg-[#F9EAE9]/45">
                  <td className="py-3.5 px-5 font-semibold text-[#1C1514]">Feyáa (Target Position)</td>
                  <td className="py-3.5 px-5 text-[#1C1514]">Multi-Floor Cafe & Contemporary Bistro</td>
                  <td className="py-3.5 px-5 font-mono-tabular text-xs text-[#1C1514]">12:00 PM – 1:00 AM</td>
                  <td className="py-3.5 px-5 text-[#B54F4D] font-medium">
                    Espresso Craft + Signature Plates + 45-Seat Private Deck
                  </td>
                </tr>
                {COMPETITORS.map((c) => (
                  <tr key={c.id} className="hover:bg-[#F3ECE8]/40 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-[#1C1514]">{c.name}</td>
                    <td className="py-3.5 px-5 text-[#645654]">{c.category}</td>
                    <td className="py-3.5 px-5 text-[#645654] text-xs">{c.location}</td>
                    <td className="py-3.5 px-5 text-[#645654]">{c.marketOpportunity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Three Defensible Moats */}
        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1514] mb-6">
            Three Competitive Advantages Feyáa Can Own
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPETITIVE_MOATS.map((moat, idx) => (
              <div
                key={moat.title}
                className="bg-[#FBF8F6] border border-[#1C1514]/10 rounded-xl p-6"
              >
                <div className="font-mono-tabular text-xs text-[#B54F4D] mb-2">
                  0{idx + 1}
                </div>
                <h4 className="text-base font-semibold text-[#1C1514] mb-2">
                  {moat.title}
                </h4>
                <p className="text-sm text-[#645654] leading-relaxed">{moat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
