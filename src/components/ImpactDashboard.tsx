import React from "react";
import { Issue, UserProfile, LeaderboardEntry } from "../types";
import { Award, BarChart2, CheckCircle2, ListFilter, ShieldCheck, TrendingUp, Users } from "lucide-react";

interface ImpactDashboardProps {
  issues: Issue[];
  currentUserProfile: UserProfile;
}

export default function ImpactDashboard({ issues, currentUserProfile }: ImpactDashboardProps) {
  // Compute overall municipal metrics
  const totalCount = issues.length;
  const resolvedCount = issues.filter((i) => i.status === "Resolved").length;
  const activeCount = totalCount - resolvedCount;
  const progressCount = issues.filter((i) => i.status === "In Progress").length;
  const verifiedCount = issues.filter((i) => i.status === "Verified").length;

  // Resolution Rate
  const resolutionRate = totalCount > 0 ? Math.round((resolvedCount / totalCount) * 100) : 0;
  
  // Verification Rate (Anything past 'Reported')
  const verifiedRate = totalCount > 0 ? Math.round((issues.filter((i) => i.status !== "Reported").length / totalCount) * 100) : 0;

  // Group by Category for custom visual chart representation
  const categoriesList = [
    "Roads & Sidewalks",
    "Utilities & Water",
    "Waste & Environment",
    "Lighting & Electricity",
    "Public Facilities",
    "Other"
  ];

  const categoryCounts = categoriesList.reduce((acc, cat) => {
    acc[cat] = issues.filter((i) => i.category === cat).length;
    return acc;
  }, {} as Record<string, number>);

  const maxCategoryCount = Math.max(...Object.values(categoryCounts), 1);

  // High-fidelity pre-seeded citizen scoreboard
  const initialLeaderboard: LeaderboardEntry[] = [
    { name: "Sneha Iyer", points: 340, rank: 1, resolvedCount: 6 },
    { name: "Kiran Sharma", points: 280, rank: 2, resolvedCount: 4 },
    { name: "Amit Patel", points: 195, rank: 3, resolvedCount: 3 },
    { name: "Dinesh Chandra", points: 155, rank: 4, resolvedCount: 2 },
  ];

  // Merge current user dynamically in the leaderboard
  const userLeaderboardEntry: LeaderboardEntry = {
    name: `${currentUserProfile.name} (You)`,
    points: currentUserProfile.points,
    rank: 0, // Calculated below
    resolvedCount: currentUserProfile.resolvedCount
  };

  const combinedLeaderboard = [...initialLeaderboard, userLeaderboardEntry]
    .sort((a, b) => b.points - a.points)
    .map((entry, idx) => ({
      ...entry,
      rank: idx + 1
    }));

  return (
    <div className="space-y-6" id="impact-dashboard-container">
      {/* Metric Cards grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Reported */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
            Total Issues Logged
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-black text-slate-900">{totalCount}</span>
            <span className="text-xs text-slate-500 font-sans">reports</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-600 h-full" style={{ width: "100%" }} />
          </div>
        </div>

        {/* Total Active */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
            Active Challenges
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-black text-slate-900">{activeCount}</span>
            <span className="text-xs text-indigo-600 font-sans font-medium">
              {verifiedCount} verified &bull; {progressCount} sorting
            </span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-amber-500 h-full" style={{ width: `${(activeCount / maxCategoryCount) * 100}%` }} />
          </div>
        </div>

        {/* Resolved Score */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
            Resolution Success
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-black text-slate-900">{resolvedCount}</span>
            <span className="text-xs text-emerald-600 font-sans font-medium">{resolutionRate}% clearance</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-500 h-full" style={{ width: `${resolutionRate}%` }} />
          </div>
        </div>

        {/* Verification score */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
            Community Verifications
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-display font-black text-slate-900">{verifiedRate}%</span>
            <span className="text-xs text-indigo-600 font-sans font-medium">citizens active</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-500 h-full" style={{ width: `${verifiedRate}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category breakdown visual chart */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-50 pb-3">
            <BarChart2 className="w-5 h-5 text-slate-400" />
            Issue Category Density
          </h3>

          <div className="space-y-4">
            {categoriesList.map((cat) => {
              const count = categoryCounts[cat] || 0;
              const percentage = Math.round((count / maxCategoryCount) * 100);
              const colorClass =
                cat === "Roads & Sidewalks"
                  ? "bg-indigo-600"
                  : cat === "Utilities & Water"
                  ? "bg-sky-500"
                  : cat === "Waste & Environment"
                  ? "bg-emerald-500"
                  : cat === "Lighting & Electricity"
                  ? "bg-amber-500"
                  : "bg-purple-500";

              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-sans font-semibold text-slate-700">{cat}</span>
                    <span className="font-mono text-slate-500 font-semibold">{count} reported</span>
                  </div>
                  <div className="w-full bg-slate-50 border border-slate-100 h-3 rounded-full overflow-hidden flex items-center">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${colorClass}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Gamification Scoreboard Leaderboard */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
          <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-50 pb-3">
            <Award className="w-5 h-5 text-indigo-600" />
            Citizen Hero Leaderboard
          </h3>

          <div className="space-y-3">
            {combinedLeaderboard.map((hero) => {
              const isCurrentUser = hero.name.includes("(You)");
              return (
                <div
                  key={hero.name}
                  className={`flex items-center justify-between p-3 rounded-xl border ${
                    isCurrentUser
                      ? "bg-indigo-50/70 border-indigo-200 shadow-sm"
                      : "bg-slate-50/40 border-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Rank Circle */}
                    <span
                      className={`w-6 h-6 rounded-full font-mono text-xs font-bold flex items-center justify-center ${
                        hero.rank === 1
                          ? "bg-amber-100 text-amber-800 border border-amber-200"
                          : hero.rank === 2
                          ? "bg-slate-200 text-slate-800"
                          : hero.rank === 3
                          ? "bg-orange-100 text-orange-800"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {hero.rank}
                    </span>

                    <div>
                      <strong className={`text-xs block ${isCurrentUser ? "text-indigo-950 font-bold" : "text-slate-800 font-medium"}`}>
                        {hero.name}
                      </strong>
                      <span className="text-[10px] text-slate-400 block">
                        {hero.resolvedCount} issues resolved &bull; {Math.round(hero.points / 10)} submissions
                      </span>
                    </div>
                  </div>

                  {/* Points Badge */}
                  <div className="text-right">
                    <span className={`font-mono font-bold text-xs block ${isCurrentUser ? "text-indigo-600" : "text-slate-700"}`}>
                      {hero.points}
                    </span>
                    <span className="text-[9px] text-slate-400 block uppercase font-sans tracking-tight">Hero Pts</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
