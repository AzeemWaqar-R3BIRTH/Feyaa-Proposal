import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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

const LAYER_BANDS = [
  {
    id: 'layer-1',
    label: 'Layer 01 · Brand, Social & Paid Demand',
    stationIds: ['brand-direction', 'social-management', 'paid-acquisition'],
    accent: true,
  },
  {
    id: 'layer-2',
    label: 'Layer 02 · Production & Creator Table',
    stationIds: ['content-production', 'creator-community'],
    accent: false,
  },
  {
    id: 'layer-3',
    label: 'Layer 03 · Local Maps, Booking Flow & Reporting',
    stationIds: ['local-seo-gbp', 'whatsapp-concierge', 'analytics-retention'],
    accent: false,
  },
] as const;

interface ConnectorLine {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export const GrowthArchitectureExplorer: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(GROWTH_STATIONS[0].id);
  const [exploded, setExploded] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [connectors, setConnectors] = useState<ConnectorLine[]>([]);

  const visibleStations = useMemo(
    () => filterStations(GROWTH_STATIONS, activeFilter),
    [activeFilter],
  );

  const activeStation =
    visibleStations.find((s) => s.id === selectedId) ??
    visibleStations[0] ??
    GROWTH_STATIONS[0];

  const computeConnectors = useCallback(() => {
    const stageEl = stageRef.current;
    const activeEl = nodeRefs.current[activeStation.id];
    if (!stageEl || !activeEl) {
      setConnectors([]);
      return;
    }
    const stageRect = stageEl.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const x1 = activeRect.left - stageRect.left + activeRect.width / 2;
    const y1 = activeRect.top - stageRect.top + activeRect.height / 2;

    const nextLines: ConnectorLine[] = [];
    for (const st of visibleStations) {
      if (st.id === activeStation.id) continue;
      const targetEl = nodeRefs.current[st.id];
      if (!targetEl) continue;
      const targetRect = targetEl.getBoundingClientRect();
      nextLines.push({
        id: st.id,
        x1,
        y1,
        x2: targetRect.left - stageRect.left + targetRect.width / 2,
        y2: targetRect.top - stageRect.top + targetRect.height / 2,
      });
    }
    setConnectors(nextLines);
  }, [activeStation.id, visibleStations]);

  useEffect(() => {
    const raf = requestAnimationFrame(computeConnectors);
    const timer = window.setTimeout(computeConnectors, 260);
    const stageEl = stageRef.current;
    if (!stageEl || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', computeConnectors);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(timer);
        window.removeEventListener('resize', computeConnectors);
      };
    }
    const observer = new ResizeObserver(computeConnectors);
    observer.observe(stageEl);
    window.addEventListener('resize', computeConnectors);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', computeConnectors);
    };
  }, [computeConnectors, exploded]);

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
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#EA8B89] tracking-wide mb-2.5">
            Chapter 04 · Eight Layer Growth Architecture
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#FBF8F6] [text-wrap:balance] mb-3">
            How Every Included Service Connects
          </h2>
          <p className="text-base text-[#FBF8F6]/75 leading-relaxed">
            Select any station below to see its role across content, paid reach, local maps, and direct table bookings.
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

            <div
              ref={stageRef}
              className={`relative w-full rounded-lg bg-[#1A1312] border border-[#FBF8F6]/10 overflow-hidden p-4 sm:p-5 flex flex-col justify-center transition-all duration-300 ${
                exploded ? 'gap-7 sm:gap-9 py-6 sm:py-8' : 'gap-3.5 sm:gap-4'
              }`}
            >
              {/* Subtle Architectural Grid Background */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <defs>
                  <pattern id="bpGrid" width="36" height="36" patternUnits="userSpaceOnUse">
                    <path
                      d="M 36 0 L 0 0 0 36"
                      fill="none"
                      stroke="rgba(251,248,246,0.045)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#bpGrid)" />

                {/* Live center to center connection lines from active station */}
                {connectors.map((line) => (
                  <line
                    key={line.id}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke="rgba(234,139,137,0.34)"
                    strokeWidth="1.25"
                    strokeDasharray="5 5"
                  />
                ))}
              </svg>

              {/* Aligned Architectural Layer Bands */}
              {LAYER_BANDS.map((band) => {
                const bandStations = band.stationIds
                  .map((id) => GROWTH_STATIONS.find((s) => s.id === id))
                  .filter((s): s is (typeof GROWTH_STATIONS)[number] => Boolean(s));

                return (
                  <div
                    key={band.id}
                    data-layer-band={band.id}
                    className={`relative z-10 rounded-xl px-4 sm:px-5 pt-3.5 pb-5 transition-all duration-300 ${
                      band.accent
                        ? 'bg-[#EA8B89]/[0.04] border border-dashed border-[#EA8B89]/35'
                        : 'bg-[#FBF8F6]/[0.025] border border-[#FBF8F6]/15'
                    } ${exploded ? 'shadow-[0_14px_30px_-18px_rgba(0,0,0,0.85)]' : ''}`}
                  >
                    <div
                      className={`text-[11px] font-mono-tabular mb-3.5 tracking-wide ${
                        band.accent ? 'text-[#F5C9C8]/80' : 'text-[#FBF8F6]/55'
                      }`}
                    >
                      {band.label}
                    </div>

                    <div
                      className={`grid gap-2.5 sm:gap-3.5 ${
                        bandStations.length === 2
                          ? 'grid-cols-2 sm:max-w-[72%] sm:mx-auto'
                          : 'grid-cols-3'
                      }`}
                    >
                      {bandStations.map((station) => {
                        const isVisible = visibleStations.some((v) => v.id === station.id);
                        const isSelected = activeStation.id === station.id;

                        return (
                          <button
                            key={station.id}
                            ref={(el) => {
                              nodeRefs.current[station.id] = el;
                            }}
                            type="button"
                            disabled={!isVisible}
                            onClick={() => setSelectedId(station.id)}
                            aria-label={`Select ${station.number}. ${station.title}`}
                            aria-pressed={isSelected}
                            className={`relative z-20 transition-all duration-200 cursor-pointer flex items-center justify-center sm:justify-start gap-2 px-2.5 sm:px-3.5 py-2.5 rounded-lg border text-left min-w-0 ${
                              !isVisible
                                ? 'opacity-25 pointer-events-none scale-95 border-[#FBF8F6]/10 bg-[#1C1514]'
                                : isSelected
                                  ? 'bg-[#EA8B89] text-[#1C1514] border-[#EA8B89] shadow-lg scale-[1.03]'
                                  : 'bg-[#2A201F]/95 text-[#FBF8F6] border-[#FBF8F6]/20 hover:border-[#EA8B89]/70'
                            }`}
                          >
                            <span className="font-mono-tabular text-xs font-semibold shrink-0">
                              {station.number}
                            </span>
                            <span className="hidden sm:inline text-xs font-medium truncate">
                              {station.shortLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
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
                        <span aria-hidden="true" className="text-[#EA8B89] mt-1 text-xs">•</span>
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
