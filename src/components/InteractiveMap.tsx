import React, { useState, useRef, useEffect } from "react";
import { Issue } from "../types";
import { MapPin, Plus, Navigation, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface InteractiveMapProps {
  issues: Issue[];
  selectedIssueId: string | null;
  onSelectIssue: (id: string) => void;
  isSelectingLocation: boolean;
  selectedLocation: { latitude: number; longitude: number } | null;
  onSelectLocation: (lat: number, lng: number) => void;
}

export default function InteractiveMap({
  issues,
  selectedIssueId,
  onSelectIssue,
  isSelectingLocation,
  selectedLocation,
  onSelectLocation,
}: InteractiveMapProps) {
  const [hoveredIssue, setHoveredIssue] = useState<Issue | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isSelectingLocation || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    // Calculate percentages relative to map container
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Constrain to 0-100 and round to 1 decimal place
    const longitude = Math.max(0, Math.min(100, Math.round(x * 10) / 10));
    const latitude = Math.max(0, Math.min(100, Math.round(y * 10) / 10));

    onSelectLocation(latitude, longitude);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "Critical":
        return "fill-red-500 stroke-red-700 text-red-100";
      case "High":
        return "fill-orange-500 stroke-orange-700 text-orange-100";
      case "Medium":
        return "fill-amber-500 stroke-amber-700 text-amber-100";
      default:
        return "fill-emerald-500 stroke-emerald-700 text-emerald-100";
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "In Progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Verified":
        return "bg-indigo-100 text-indigo-800 border-indigo-200";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  return (
    <div className="relative border border-slate-200 bg-slate-50/50 rounded-2xl overflow-hidden shadow-sm" id="map-container">
      {/* Top Map Header Panel */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap gap-2 items-center justify-between pointer-events-none">
        <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-xl shadow-md border border-slate-100 flex items-center gap-2 pointer-events-auto">
          <Navigation className="w-4 h-4 text-indigo-600 animate-pulse" />
          <div>
            <span className="font-display font-semibold text-xs text-slate-900 block">Oakwood Suburb Blueprint</span>
            <span className="text-[10px] text-slate-500 block">Interactive Hyperlocal Map Layer</span>
          </div>
        </div>

        {isSelectingLocation ? (
          <div className="bg-indigo-600 text-white px-3 py-2 rounded-xl shadow-md border border-indigo-700 flex items-center gap-2 pointer-events-auto animate-bounce">
            <Plus className="w-4 h-4 animate-spin" />
            <span className="font-sans font-medium text-xs">Click anywhere to place pin!</span>
          </div>
        ) : (
          <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-md border border-slate-100 flex items-center gap-1.5 pointer-events-auto text-[10px] text-slate-600">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span>Click map to inspect pinned issues</span>
          </div>
        )}
      </div>

      {/* SVG Neighborhood Vector Base Map */}
      <div ref={containerRef} className="w-full aspect-[4/3] min-h-[300px] max-h-[550px]">
        <svg
          className={`w-full h-full select-none transition-all duration-300 ${
            isSelectingLocation ? "cursor-crosshair bg-indigo-50/20" : "cursor-default"
          }`}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          onClick={handleMapClick}
          id="neighborhood-svg-layer"
        >
          {/* Definitions for map styling */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#e2e8f0" strokeWidth="0.15" />
            </pattern>
            <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
            <linearGradient id="parkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#dcfce7" />
              <stop offset="100%" stopColor="#bbf7d0" />
            </linearGradient>
          </defs>

          {/* 1. Base grid paper texture */}
          <rect width="100" height="100" fill="url(#grid)" />
          <rect width="100" height="100" fill="#faf9f6" opacity="0.6" />

          {/* 2. Water / River body (Winding across the map) */}
          <path
            d="M -5 12 Q 15 8, 30 25 T 60 45 T 85 75 T 105 82"
            fill="none"
            stroke="url(#riverGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <text x="35" y="34" className="fill-sky-500 font-display font-semibold tracking-wider text-[1.8px] italic" opacity="0.6">
            Riverside Stream
          </text>

          {/* 3. Parks (Greenspaces) */}
          {/* Riverside Park */}
          <path
            d="M 5 65 L 25 65 L 25 88 L 10 95 Z"
            fill="url(#parkGrad)"
            stroke="#86efac"
            strokeWidth="0.2"
            opacity="0.9"
          />
          <text x="10" y="78" className="fill-emerald-700 font-display font-medium text-[1.6px]" opacity="0.7">
            Riverside Meadow Park
          </text>

          {/* Sector 4 Playground */}
          <rect x="35" y="10" width="22" height="18" rx="2" fill="url(#parkGrad)" stroke="#86efac" strokeWidth="0.2" opacity="0.9" />
          <text x="38" y="20" className="fill-emerald-700 font-display font-medium text-[1.6px]" opacity="0.7">
            Sector 4 Playfield
          </text>

          {/* Residential Blocks & Building Outlines */}
          {/* Block A */}
          <rect x="5" y="25" width="12" height="15" rx="1" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.15" />
          <text x="7" y="32" className="fill-slate-400 font-mono text-[1.2px]">Block A</text>

          {/* Block B */}
          <rect x="55" y="12" width="16" height="16" rx="1" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.15" />
          <text x="57" y="20" className="fill-slate-400 font-mono text-[1.2px]">Block B</text>

          {/* Block C */}
          <rect x="75" y="45" width="18" height="20" rx="1" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.15" />
          <text x="78" y="55" className="fill-slate-400 font-mono text-[1.2px]">Commercial C</text>

          {/* 4. Road Network (Gray streets overlays) */}
          {/* Oakwood Boulevard (Main Horizontal Road) */}
          <line x1="-5" y1="42" x2="105" y2="42" stroke="#e2e8f0" strokeWidth="4.5" />
          <line x1="-5" y1="42" x2="105" y2="42" stroke="#ffffff" strokeWidth="0.3" strokeDasharray="1.5 1" opacity="0.7" />
          <text x="45" y="44" className="fill-slate-500 font-sans text-[1.4px] tracking-wider font-medium">
            OAKWOOD BOULEVARD
          </text>

          {/* Elm Street (Vertical Road) */}
          <line x1="50" y1="-5" x2="50" y2="105" stroke="#e2e8f0" strokeWidth="3.5" />
          <line x1="50" y1="-5" x2="50" y2="105" stroke="#ffffff" strokeWidth="0.2" strokeDasharray="1 1" opacity="0.7" />
          <text x="47.5" y="72" transform="rotate(-90,47.5,72)" className="fill-slate-500 font-sans text-[1.4px] tracking-wider font-medium">
            ELM STREET CORRIDOR
          </text>

          {/* Pine Street */}
          <line x1="72" y1="-5" x2="72" y2="105" stroke="#e2e8f0" strokeWidth="3" />
          <line x1="72" y1="-5" x2="72" y2="105" stroke="#ffffff" strokeWidth="0.2" strokeDasharray="1 1" opacity="0.5" />
          <text x="74" y="85" className="fill-slate-400 font-sans text-[1.1px]">Pine St</text>

          {/* Maple Avenue */}
          <line x1="-5" y1="62" x2="105" y2="62" stroke="#e2e8f0" strokeWidth="3" />
          <line x1="-5" y1="62" x2="105" y2="62" stroke="#ffffff" strokeWidth="0.2" strokeDasharray="1 1" opacity="0.5" />
          <text x="82" y="60.5" className="fill-slate-400 font-sans text-[1.1px]">Maple Ave</text>

          {/* 5. Plotted Issue Pins */}
          {issues.map((issue) => {
            const isSelected = selectedIssueId === issue.id;
            const isHovered = hoveredIssue?.id === issue.id;
            const colorClasses = getUrgencyColor(issue.urgency);

            return (
              <g
                key={issue.id}
                transform={`translate(${issue.longitude}, ${issue.latitude})`}
                className="cursor-pointer group"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectIssue(issue.id);
                }}
                onMouseEnter={() => setHoveredIssue(issue)}
                onMouseLeave={() => setHoveredIssue(null)}
              >
                {/* Ping wave animation for selected or critical issues */}
                {(isSelected || issue.urgency === "Critical") && (
                  <circle
                    r="3.5"
                    className={`animate-ping opacity-25 fill-current ${
                      issue.urgency === "Critical" ? "text-red-500" : "text-indigo-500"
                    }`}
                  />
                )}

                {/* Styled Pin Marker */}
                <path
                  d="M0 0 C-1.8 -1.8 -3 -3.5 -3 -5.5 C-3 -7.5 -1.5 -9 0 -9 C1.5 -9 3 -7.5 3 -5.5 C3 -3.5 1.8 -1.8 0 0 Z"
                  className={`transition-all duration-300 stroke-[0.4] ${colorClasses} ${
                    isSelected ? "scale-125 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]" : "group-hover:scale-110"
                  }`}
                />

                {/* Inner dot reflecting status */}
                <circle
                  r="0.8"
                  cy="-5.5"
                  fill={
                    issue.status === "Resolved"
                      ? "#10b981"
                      : issue.status === "In Progress"
                      ? "#3b82f6"
                      : "#ffffff"
                  }
                />
              </g>
            );
          })}

          {/* 6. User Selected Placement Pin */}
          {isSelectingLocation && selectedLocation && (
            <g transform={`translate(${selectedLocation.longitude}, ${selectedLocation.latitude})`}>
              <circle r="4" className="animate-pulse fill-indigo-500/30 stroke-indigo-500 stroke-[0.2]" />
              <path
                d="M0 0 C-1.8 -1.8 -3 -3.5 -3 -5.5 C-3 -7.5 -1.5 -9 0 -9 C1.5 -9 3 -7.5 3 -5.5 C3 -3.5 1.8 -1.8 0 0 Z"
                className="fill-indigo-600 stroke-indigo-800 stroke-[0.5]"
              />
              <circle r="1" cy="-5.5" fill="#ffffff animate-bounce" />
            </g>
          )}
        </svg>
      </div>

      {/* Hover Micro Tooltip overlay */}
      <AnimatePresence>
        {hoveredIssue && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-4 left-4 max-w-sm bg-white/95 backdrop-blur-md p-3 rounded-xl shadow-lg border border-slate-200/80 z-20 pointer-events-none flex gap-2.5 items-start"
          >
            {hoveredIssue.imageUrl && (
              <img
                src={hoveredIssue.imageUrl}
                alt={hoveredIssue.title}
                className="w-12 h-12 rounded-lg object-cover border border-slate-100 flex-shrink-0"
              />
            )}
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-sans font-semibold border ${getStatusBgColor(hoveredIssue.status)}`}>
                  {hoveredIssue.status}
                </span>
                <span className={`text-[9px] font-sans font-semibold text-slate-500 uppercase tracking-wider`}>
                  {hoveredIssue.category}
                </span>
              </div>
              <h4 className="font-display font-bold text-xs text-slate-900 leading-tight mb-0.5">
                {hoveredIssue.title}
              </h4>
              <p className="text-[10px] text-slate-500 line-clamp-1">
                {hoveredIssue.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
