import React, { useState } from "react";
import { Issue } from "../types";
import { Sparkles, TrendingUp, AlertTriangle, ShieldCheck, RefreshCw, BarChart2, DollarSign } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PredictiveInsightsProps {
  issues: Issue[];
}

interface Trend {
  title: string;
  description: string;
  riskLevel: "Low" | "Medium" | "High" | "Critical";
}

interface Hotspot {
  region: string;
  riskType: string;
  likelihood: number; // 0.0 to 1.0
}

interface AIInsights {
  trends: Trend[];
  hotspots: Hotspot[];
  budgetSavings: string;
  recommendations: string[];
}

export default function PredictiveInsights({ issues }: PredictiveInsightsProps) {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<AIInsights | null>(null);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/predictive-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issues }),
      });
      const data = await response.json();
      setInsights(data);
    } catch (error) {
      console.error("Error fetching predictive insights:", error);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "Critical":
        return "text-red-600 bg-red-50 border-red-100";
      case "High":
        return "text-orange-600 bg-orange-50 border-orange-100";
      case "Medium":
        return "text-amber-600 bg-amber-50 border-amber-100";
      default:
        return "text-emerald-600 bg-emerald-50 border-emerald-100";
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm" id="predictive-insights-hub">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display font-bold text-xl text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5.5 h-5.5 text-indigo-600 animate-pulse" />
            AI Predictive Planning Engine
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Generative urban planning model for seasonal infrastructure risks and capital prevention forecasting.
          </p>
        </div>
        
        <button
          onClick={fetchInsights}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm transition-all"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing Neighborhood...</span>
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4" />
              <span>Generate Strategic Forecast</span>
            </>
          )}
        </button>
      </div>

      {!insights && !loading && (
        <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-3" />
          <h4 className="font-display font-semibold text-sm text-slate-700 mb-1">
            No Strategic Forecast Active
          </h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4 leading-relaxed">
            Press the button above to run Gemini predictive model models across your neighborhood's active database of citizen reports.
          </p>
          <button
            onClick={fetchInsights}
            className="text-indigo-600 hover:text-indigo-700 text-xs font-semibold"
          >
            Compute Predictions Now &rarr;
          </button>
        </div>
      )}

      {loading && (
        <div className="py-16 text-center">
          <div className="inline-flex gap-1.5 justify-center mb-4">
            <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
            <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
            <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-bounce" />
          </div>
          <h4 className="font-display font-semibold text-sm text-slate-700 mb-1">
            Aggregating Geopolitical Data Arrays
          </h4>
          <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
            Gemini is analyzing reports, calculating cluster density ratios, and compiling preventive advice sheets...
          </p>
        </div>
      )}

      {insights && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Trends list - left side */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="font-display font-bold text-sm text-slate-800 flex items-center gap-1.5 mb-3">
              <TrendingUp className="w-4.5 h-4.5 text-slate-400" />
              Identified Urban Trends
            </h4>

            {insights.trends.map((trend, idx) => (
              <div key={idx} className="border border-slate-100 rounded-xl p-4 hover:bg-slate-50/40 transition-colors">
                <div className="flex items-center justify-between mb-1.5">
                  <h5 className="font-display font-bold text-sm text-slate-900 leading-tight">
                    {trend.title}
                  </h5>
                  <span className={`text-[9px] font-sans font-bold px-2 py-0.5 rounded border ${getRiskColor(trend.riskLevel)}`}>
                    {trend.riskLevel} Risk
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {trend.description}
                </p>
              </div>
            ))}
          </div>

          {/* Hotspots & Savings - right side */}
          <div className="lg:col-span-5 space-y-5">
            {/* Projected Savings Card */}
            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-5 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center gap-1.5 text-indigo-300 font-mono text-[10px] uppercase tracking-wider mb-2">
                <DollarSign className="w-4 h-4" />
                Projected Fiscal Savings
              </div>
              <p className="font-mono text-xl font-bold tracking-tight mb-2">
                {insights.budgetSavings}
              </p>
              <p className="text-[10px] text-indigo-200 leading-relaxed">
                Calculated through preventive scheduling, avoiding emergency utility call-outs, sewer backups, and deep asphalt failures.
              </p>
            </div>

            {/* Hotspot Gauges */}
            <div className="border border-slate-100 rounded-xl p-4">
              <h4 className="font-display font-bold text-sm text-slate-800 flex items-center gap-1.5 mb-4">
                <BarChart2 className="w-4.5 h-4.5 text-slate-400" />
                Vulnerability Hotspots
              </h4>
              <div className="space-y-4">
                {insights.hotspots.map((spot, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <strong className="text-slate-800 font-medium">{spot.region}</strong>
                      <span className="text-slate-500 font-mono">{Math.round(spot.likelihood * 100)}% risk</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mb-1">{spot.riskType}</div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          spot.likelihood > 0.75
                            ? "bg-red-500"
                            : spot.likelihood > 0.5
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                        }`}
                        style={{ width: `${spot.likelihood * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Preventative Recommendations Summary */}
          <div className="lg:col-span-12 bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 mt-2">
            <h4 className="font-display font-bold text-sm text-indigo-950 flex items-center gap-1.5 mb-3">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              Preventive Engineering Protocol Directives
            </h4>
            <ul className="space-y-2.5">
              {insights.recommendations.map((rec, idx) => (
                <li key={idx} className="flex gap-2.5 text-xs text-indigo-900 leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-bold font-mono text-[10px] flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </div>
  );
}
