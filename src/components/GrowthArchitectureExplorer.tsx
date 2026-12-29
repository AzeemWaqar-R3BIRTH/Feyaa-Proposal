import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, RotateCcw } from 'lucide-react';
import { GROWTH_STATIONS } from '../data/feyaaProposalData';
import {
  filterStations,
  stepStationId,
  type ServiceCategory,
} from '../utils/proposalMath';

const FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All 8 Systems' },
  { id: 'demand', label: 'Demand & Awareness' },
  { id: 'content', label: 'Content & Creative' },
  { id: 'discovery', label: 'Trust & Discovery' },
  { id: 'conversion', label: 'Conversion & Retention' },
];

export const GrowthArchitectureExplorer: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(GROWTH_STATIONS[0].id);
  const [exploded, setExploded] = useState(false);

  const visibleStations = useMemo(
    () => filterStations(GROWTH_STATIONS, activeFilter),
    [activeFilter],
  );

  const activeStation =
    visibleStations.find((s) => s.id === selectedId) ??
    visibleStations[0] ??
    GROWTH_STATIONS[0];

  const handleFilterChange = (category: ServiceCategory) => {
    setActiveFilter(category);
    const nextList = filterStations(GROWTH_STATIONS, category);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleStep = (direction: 'prev' | 'next') => {
    const nextId = stepStationId(visibleStations, activeStation.id, direction);
    setSelectedId(nextId);
  };

  const handleReset = () => {
    setActiveFilter('all');
    setSelectedId(GROWTH_STATIONS[0].id);
    setExploded(false);
  };

  return (
    <section
      id="chapter-04"
      className="py-20 sm:py-28 bg-[#1C1514] text-[#FBF8F6] border-t border-[#FBF8F6]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium text-[#EA8B89] tracking-wide mb-3">
            Chapter 04 · The Eight-Layer Growth Architecture
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#FBF8F6] [text-wrap:balance] mb-4">
            An Architectural Growth Blueprint Built Around 61-C Zulfiqar Avenue
          </h2>
          <p className="text-base text-[#FBF8F6]/75 leading-relaxed">
            Explore how Feyáa’s physical venue—ground espresso bar, culinary pass, and 45-seat upper deck—connects with local search, paid acquisition, and retention. Select any station below.
          </p>
        </div>

        {/* Interactive Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#FBF8F6]/10 mb-8">
          <div
            role="tablist"
            aria-label="Filter growth services by objective"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#2A201F] rounded-lg"
          >
            {FILTERS.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleFilterChange(f.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#EA8B89] text-[#1C1514]'
                      : 'text-[#FBF8F6]/75 hover:text-[#FBF8F6]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              aria-pressed={exploded}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                exploded
                  ? 'bg-[#EA8B89]/15 border-[#EA8B89] text-[#EA8B89]'
                  : 'border-[#FBF8F6]/20 text-[#FBF8F6]/85 hover:border-[#FBF8F6]/40'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{exploded ? 'Collapse Layers' : 'Explode Layers'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#FBF8F6]/20 text-[#FBF8F6]/85 hover:border-[#FBF8F6]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset View</span>
            </button>
          </div>
        </div>

        {/* Interactive Blueprint Stage + Live Station Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Interactive 2D Architectural Cafe & Funnel Blueprint */}
          <div className="lg:col-span-7 bg-[#241B1A] border border-[#FBF8F6]/10 rounded-xl p-5 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#FBF8F6]/60 mb-4">
              <span>Interactive Venue & Digital Ecosystem Map</span>
              <span className="font-mono-tabular">
                {visibleStations.length} Active {visibleStations.length === 1 ? 'Station' : 'Stations'}
              </span>
            </div>

            <div className="relative w-full min-h-[380px] sm:min-h-[440px] rounded-lg bg-[#1A1312] border border-[#FBF8F6]/10 overflow-hidden p-4">
              {/* Architectural Grid & Zulfiqar Floorplan Geometry */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <defs>
                  <pattern id="bpGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="rgba(251,248,246,0.04)"
                      strokeWidth="0.3"
                    />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#bpGrid)" />

                {/* Architectural Zone Frames */}
                <rect
                  x="8"
                  y="10"
                  width="84"
                  height={exploded ? '24' : '28'}
                  rx="2"
                  fill="rgba(234,139,137,0.03)"
                  stroke="rgba(234,139,137,0.22)"
                  strokeWidth="0.35"
                  strokeDasharray="1.4 1"
                />
                <rect
                  x="8"
                  y={exploded ? '40' : '42'}
                  width="84"
                  height="22"
                  rx="2"
                  fill="rgba(251,248,246,0.02)"
                  stroke="rgba(251,248,246,0.16)"
                  strokeWidth="0.35"
                />
                <rect
                  x="8"
                  y={exploded ? '68' : '66'}
                  width="84"
                  height="24"
                  rx="2"
                  fill="rgba(251,248,246,0.02)"
                  stroke="rgba(251,248,246,0.16)"
                  strokeWidth="0.35"
                />

                {/* Connection lines from active station to neighboring stations */}
                {visibleStations.map((st) => {
                  if (st.id === activeStation.id) return null;
                  const yA = exploded
                    ? activeStation.coordinates.y + (activeStation.layerDepth - 2) * 5
                    : activeStation.coordinates.y;
                  const yB = exploded
                    ? st.coordinates.y + (st.layerDepth - 2) * 5
                    : st.coordinates.y;
                  return (
                    <line
                      key={st.id}
                      x1={activeStation.coordinates.x}
                      y1={yA}
                      x2={st.coordinates.x}
                      y2={yB}
                      stroke="rgba(234,139,137,0.28)"
                      strokeWidth="0.35"
                      strokeDasharray="1.2 1.2"
                    />
                  );
                })}
              </svg>

              {/* Layer Labels */}
              <div className="relative z-10 pointer-events-none flex flex-col justify-between h-full text-[11px] text-[#FBF8F6]/45 font-mono-tabular">
                <div className="pl-2 pt-1">Layer 01 · Brand, Social & Paid Demand</div>
                <div className="pl-2">Layer 02 · Espresso Bar, Kitchen & Creator Table</div>
                <div className="pl-2 pb-1">Layer 03 · Maps Discovery, Web Portal & Retention</div>
              </div>

              {/* Interactive Station Nodes */}
              {GROWTH_STATIONS.map((station) => {
                const isVisible = visibleStations.some((v) => v.id === station.id);
                const isSelected = activeStation.id === station.id;
                const adjustedY = exploded
                  ? Math.max(14, Math.min(86, station.coordinates.y + (station.layerDepth - 2) * 5))
                  : station.coordinates.y;

                return (
                  <button
                    key={station.id}
                    type="button"
                    disabled={!isVisible}
                    onClick={() => setSelectedId(station.id)}
                    style={{
                      left: `${station.coordinates.x}%`,
                      top: `${adjustedY}%`,
                    }}
                    aria-label={`Select ${station.number}. ${station.title}`}
                    aria-pressed={isSelected}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-200 cursor-pointer flex items-center gap-2 px-3 py-2 rounded-lg border text-left ${
                      !isVisible
                        ? 'opacity-20 pointer-events-none scale-95 border-[#FBF8F6]/10 bg-[#1C1514]'
                        : isSelected
                          ? 'bg-[#EA8B89] text-[#1C1514] border-[#EA8B89] shadow-lg scale-105'
                          : 'bg-[#2A201F]/95 text-[#FBF8F6] border-[#FBF8F6]/20 hover:border-[#EA8B89]/70'
                    }`}
                  >
                    <span className="font-mono-tabular text-xs font-semibold shrink-0">
                      {station.number}
                    </span>
                    <span className="hidden sm:inline text-xs font-medium whitespace-nowrap">
                      {station.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Station Quick Selector Strip for Mobile / Direct Access */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {visibleStations.map((station) => {
                const isSelected = station.id === activeStation.id;
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setSelectedId(station.id)}
                    className={`px-3 py-2.5 rounded-lg text-left border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EA8B89]/15 border-[#EA8B89] text-[#FBF8F6]'
                        : 'bg-[#1C1514]/60 border-[#FBF8F6]/10 text-[#FBF8F6]/70 hover:text-[#FBF8F6]'
                    }`}
                  >
                    <div className="font-mono-tabular text-[11px] text-[#EA8B89]">
                      {station.number}
                    </div>
                    <div className="text-xs font-medium truncate mt-0.5">{station.shortLabel}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Live Selected Service Inspector */}
          <div className="lg:col-span-5 bg-[#241B1A] border border-[#FBF8F6]/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#FBF8F6]/10 mb-5">
                <span className="text-xs text-[#EA8B89] font-medium">
                  {activeStation.classificationLabel} · {activeStation.zoneLabel}
                </span>
                <span className="font-mono-tabular text-xs text-[#FBF8F6]/60">
                  Station {activeStation.number} of 08
                </span>
              </div>

              <h3
                data-testid="active-station-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#FBF8F6] mb-5"
              >
                {activeStation.number}. {activeStation.title}
              </h3>

              <div className="space-y-5 text-sm">
                <div>
                  <h4 className="text-xs font-semibold text-[#EA8B89] mb-1.5">
                    Business Problem Solved
                  </h4>
                  <p className="text-[#FBF8F6]/80 leading-relaxed">
                    {activeStation.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#EA8B89] mb-1.5">
                    Execution Strategy
                  </h4>
                  <p className="text-[#FBF8F6]/80 leading-relaxed">
                    {activeStation.executionStrategy}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#EA8B89] mb-2">
                    Monthly Activities
                  </h4>
                  <ul className="space-y-1.5 text-[#FBF8F6]/80">
                    {activeStation.monthlyActivities.map((act) => (
                      <li key={act} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#EA8B89] mt-1 text-xs">—</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#FBF8F6]/10">
                  <h4 className="text-xs font-semibold text-[#EA8B89] mb-1.5">
                    Expected Commercial Contribution
                  </h4>
                  <p className="text-[#FBF8F6]/90 leading-relaxed">
                    {activeStation.commercialContribution}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#FBF8F6]/60 mb-1.5">
                    Measurement Indicators
                  </h4>
                  <p className="text-xs text-[#FBF8F6]/80">
                    {activeStation.indicators.join('  ·  ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Previous / Next Stepping Controls */}
            <div className="flex items-center justify-between gap-4 pt-6 mt-6 border-t border-[#FBF8F6]/10">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#FBF8F6]/20 hover:border-[#EA8B89] text-xs font-medium text-[#FBF8F6] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => handleStep('next')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EA8B89] hover:bg-[#df7b79] text-[#1C1514] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Next Station</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
