import React, { useState, useEffect } from "react";
import { Issue, UserProfile, IssueStatus, AIAnalysis } from "./types";
import { INITIAL_MOCK_ISSUES } from "./data/mockIssues";
import InteractiveMap from "./components/InteractiveMap";
import IssueCard from "./components/IssueCard";
import NewIssueForm from "./components/NewIssueForm";
import ImpactDashboard from "./components/ImpactDashboard";
import PredictiveInsights from "./components/PredictiveInsights";
import EscalationMatrix from "./components/EscalationMatrix";
import LoginScreen, { Session } from "./components/LoginScreen";
import GovernmentDashboard from "./components/GovernmentDashboard";
import PitchDeck from "./components/PitchDeck";
import { Map, List, Award, Sparkles, Shield, User, Trophy, Flame, HelpCircle, ShieldAlert, LogOut, Presentation } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const LOCAL_STORAGE_PROFILE_KEY = "community_hero_profile";

export default function App() {
  // Pitch deck state
  const [showPitchDeck, setShowPitchDeck] = useState(false);

  // Core issues state, loaded dynamically from the backend datastore
  const [issues, setIssues] = useState<Issue[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // User session for multi-role login (Citizen vs Government official)
  const [session, setSession] = useState<Session | null>(() => {
    const saved = localStorage.getItem("community_hero_session");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error("Failed to parse saved session", err);
      }
    }
    return null;
  });

  // Persist session changes
  useEffect(() => {
    if (session) {
      localStorage.setItem("community_hero_session", JSON.stringify(session));
    } else {
      localStorage.removeItem("community_hero_session");
    }
  }, [session]);

  // Fetch issues list from Express persistent backend
  const fetchIssues = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/issues");
      if (res.ok) {
        const data = await res.json();
        setIssues(data);
      }
    } catch (err) {
      console.error("Failed to load issues from backend:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  // User profile state matching pre-filled user email
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_PROFILE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved profile", e);
      }
    }
    return {
      name: "Manav",
      email: "manavp0989@gmail.com",
      points: 75,
      reportedCount: 2,
      validatedCount: 3,
      resolvedCount: 1,
      badges: ["Eco Warrior", "Pothole Patrol"],
    };
  });

  // Active UI tabs
  const [activeTab, setActiveTab] = useState<"map" | "list" | "analytics" | "insights" | "escalation">("map");

  // Selection states
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>("iss-1");
  const [isSelectingLocationOnMap, setIsSelectingLocationOnMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  // Gamification notification toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Search/Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Persist profile changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  // Point scoring utility with alert notification
  const awardPoints = (amount: number, reason: string) => {
    setProfile((prev) => {
      const nextPoints = prev.points + amount;
      const nextBadges = [...prev.badges];

      // Badge unlocking conditions
      if (nextPoints >= 100 && !nextBadges.includes("Neighborhood Legend")) {
        nextBadges.push("Neighborhood Legend");
        triggerToast(`🎉 LEVEL UP! Unlocked "Neighborhood Legend" badge (+${amount} pts: ${reason})`);
      } else if (nextPoints >= 90 && !nextBadges.includes("Water Guardian")) {
        nextBadges.push("Water Guardian");
        triggerToast(`🎉 badge Unlocked: "Water Guardian" (+${amount} pts: ${reason})`);
      } else {
        triggerToast(`✨ +${amount} Hero Points: ${reason}`);
      }

      return {
        ...prev,
        points: nextPoints,
        badges: nextBadges,
      };
    });
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // 1. Report issue handler via backend API
  const handleAddIssue = async (newIssueData: Omit<Issue, "id" | "reportedBy" | "reportedAt" | "validations" | "comments"> & { aiAnalysis?: AIAnalysis }) => {
    try {
      const res = await fetch("/api/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newIssueData,
          reportedBy: session?.name || profile.name,
        })
      });
      if (res.ok) {
        const created = await res.json();
        setIssues((prev) => [created, ...prev]);
        setSelectedIssueId(created.id);
        setSelectedLocation(null);
        setIsSelectingLocationOnMap(false);
        
        // Update citizen points
        setProfile((prev) => ({ ...prev, reportedCount: prev.reportedCount + 1 }));
        awardPoints(10, "Reporting a new hyperlocal challenge");

        // Automatically navigate to map to see the pin
        setActiveTab("map");
      } else {
        console.error("Failed to create issue on backend:", await res.text());
      }
    } catch (err) {
      console.error("Error creating issue:", err);
    }
  };

  // 2. Validate/Upvote issue handler via backend API
  const handleValidateIssue = async (issueId: string) => {
    const currentIssue = issues.find(i => i.id === issueId);
    const userEmail = session?.email || profile.email;
    if (currentIssue && currentIssue.validations.includes(userEmail)) return;

    try {
      const res = await fetch(`/api/issues/${issueId}/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail })
      });
      if (res.ok) {
        const updated = await res.json();
        setIssues((prev) => prev.map((iss) => (iss.id === issueId ? updated : iss)));
        setProfile((prev) => ({ ...prev, validatedCount: prev.validatedCount + 1 }));
        awardPoints(5, "Verifying community report credibility");
      }
    } catch (err) {
      console.error("Error validating issue:", err);
    }
  };

  // 3. Add comment handler via backend API
  const handleAddComment = async (issueId: string, text: string) => {
    try {
      const res = await fetch(`/api/issues/${issueId}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName: session?.name || profile.name, text })
      });
      if (res.ok) {
        const updated = await res.json();
        setIssues((prev) => prev.map((iss) => (iss.id === issueId ? updated : iss)));
        awardPoints(2, "Contributing information to local updates log");
      }
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  // 4. Update status handler (Sandbox testing) via backend API
  const handleUpdateStatus = async (issueId: string, nextStatus: IssueStatus) => {
    const currentIssue = issues.find(i => i.id === issueId);
    if (!currentIssue) return;

    try {
      const res = await fetch(`/api/issues/${issueId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        const updated = await res.json();
        setIssues((prev) => prev.map((iss) => (iss.id === issueId ? updated : iss)));
        
        // If moving to Resolved, check if current user gets resolve completion score
        if (nextStatus === "Resolved" && currentIssue.status !== "Resolved") {
          setProfile((p) => ({ ...p, resolvedCount: p.resolvedCount + 1 }));
          awardPoints(50, "Successfully resolving community challenge");
        }
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // Filters calculation
  const filteredIssues = issues.filter((iss) => {
    const matchesSearch =
      iss.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      iss.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "All" || iss.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const selectedIssue = issues.find((i) => i.id === selectedIssueId);

  // Compulsory authentication interception
  if (!session) {
    return <LoginScreen onLogin={(userSession) => setSession(userSession)} />;
  }

  // Government Official Dashboard Interception
  if (session.role === "official") {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        {/* Government Officer Header Bar */}
        <header className="bg-white border-b border-slate-100 py-4 px-6 sticky top-0 z-30 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 text-white p-2 rounded-xl">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display font-black text-sm tracking-tight text-slate-900 leading-none">
                Nagrik Seva Government Dashboard 🇮🇳
              </h1>
              <span className="text-[9px] text-slate-400 block tracking-wider uppercase mt-1">
                MUNICIPAL CORPORATION ACCOUNTABILITY GRID &bull; WARD 4
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowPitchDeck(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shadow-indigo-200"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Pitch Deck 📊</span>
            </button>

            <div className="hidden sm:flex flex-col text-right">
              <span className="font-display font-bold text-xs text-slate-800 leading-tight">
                {session.name}
              </span>
              <span className="text-[9px] text-slate-400 font-mono block">
                ID: {session.officialId} &bull; {session.department}
              </span>
            </div>
            
            <button
              onClick={() => setSession(null)}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        <GovernmentDashboard
          issues={issues}
          onUpdateStatus={handleUpdateStatus}
          onRefreshIssues={fetchIssues}
          officerName={session.name}
          department={session.department || "All Departments"}
          onAddComment={handleAddComment}
        />

        {showPitchDeck && (
          <PitchDeck onClose={() => setShowPitchDeck(false)} />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/30 flex flex-col font-sans" id="applet-viewport">
      {/* 1. Header Navigation Bar */}
      <header className="bg-white border-b border-slate-100 py-4 px-6 sticky top-0 z-30 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 text-white p-2.5 rounded-2xl shadow-sm shadow-indigo-200">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display font-black text-lg tracking-tight text-slate-900 flex items-center gap-1.5 leading-none">
              Nagrik Seva 🇮🇳
            </h1>
            <span className="text-[10px] font-medium text-slate-400 block tracking-wider uppercase mt-1">
              Hyperlocal Civic Redressal & SLA Tracker
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPitchDeck(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shadow-indigo-200"
          >
            <Presentation className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Presentation &</span> Pitch Deck 📊
          </button>

          {/* User Hero Stats Panel */}
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-2">
          <div className="flex flex-col text-right">
            <span className="font-display font-bold text-xs text-slate-800 leading-tight">
              {session.name}
            </span>
            <span className="text-[9px] text-slate-400 font-mono block">
              {session.email}
            </span>
          </div>
          
          <div className="h-8 w-px bg-slate-200" />

          {/* Points score */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-xl px-2.5 py-1 text-center shadow-sm flex items-center gap-1.5 cursor-help" title="Unlocks Local Leader badges!">
            <Trophy className="w-3.5 h-3.5 text-amber-300" />
            <div className="text-left leading-none">
              <span className="font-mono font-black text-xs block">{profile.points}</span>
              <span className="text-[7px] uppercase tracking-wider block font-medium">Hero Pts</span>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-200 hidden sm:block" />

          {/* Badges icons */}
          <div className="hidden sm:flex items-center gap-1">
            {profile.badges.map((b) => (
              <span
                key={b}
                className="text-[9px] px-2 py-0.5 rounded-md font-sans font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100"
                title={`Unlocked Badge: ${b}`}
              >
                {b}
              </span>
            ))}
          </div>

          <div className="h-8 w-px bg-slate-200" />

          <button
            onClick={() => setSession(null)}
            className="text-slate-500 hover:text-slate-800 transition-colors p-1 cursor-pointer flex items-center gap-1"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
       </div>
      </header>

      {/* Floating point notification toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-slate-900 text-white border border-slate-950 px-5 py-3 rounded-2xl shadow-xl z-50 font-sans font-medium text-xs flex items-center gap-2"
          >
            <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Content Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Submissions Panel */}
        <section className="lg:col-span-4 space-y-4">
          <NewIssueForm
            onAddIssue={handleAddIssue}
            selectedCoordinates={selectedLocation}
            isSelectingLocationOnMap={isSelectingLocationOnMap}
            setIsSelectingLocationOnMap={setIsSelectingLocationOnMap}
            currentUserEmail={profile.email}
          />
        </section>

        {/* Right Column: Dynamic Workspace tabs */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          {/* Workspaces Tab selection */}
          <nav className="flex items-center gap-1 bg-white border border-slate-100 p-1.5 rounded-2xl shadow-sm">
            <button
              onClick={() => setActiveTab("map")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "map"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Interactive Map</span>
            </button>

            <button
              onClick={() => setActiveTab("list")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "list"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <List className="w-4 h-4" />
              <span>Feed & Reports ({filteredIssues.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "analytics"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Impact Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab("insights")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === "insights"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Predictive Hub</span>
            </button>

            <button
              onClick={() => setActiveTab("escalation")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all relative overflow-hidden cursor-pointer ${
                activeTab === "escalation"
                  ? "bg-rose-600 text-white shadow ring-2 ring-rose-200"
                  : "text-slate-600 hover:bg-slate-50 border border-transparent"
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
              <span className="relative z-10 flex items-center gap-1">
                Accountability
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
              </span>
            </button>
          </nav>

          {/* Active Tab rendering panels */}
          <div className="flex-1 min-h-[500px]">
            {activeTab === "map" && (
              <div className="space-y-6">
                <InteractiveMap
                  issues={issues}
                  selectedIssueId={selectedIssueId}
                  onSelectIssue={(id) => {
                    setSelectedIssueId(id);
                    // Open inspect panel
                  }}
                  isSelectingLocation={isSelectingLocationOnMap}
                  selectedLocation={selectedLocation}
                  onSelectLocation={(lat, lng) => {
                    setSelectedLocation({ latitude: lat, longitude: lng });
                  }}
                />

                {/* Inspect Issue Preview panel below map */}
                {selectedIssue ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <h3 className="font-display font-bold text-sm text-slate-800">
                        Selected Map Coordinate Inspector
                      </h3>
                      <button
                        onClick={() => setActiveTab("list")}
                        className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold"
                      >
                        Inspect Full Log details &rarr;
                      </button>
                    </div>
                    <IssueCard
                      issue={selectedIssue}
                      currentUserEmail={profile.email}
                      onValidate={handleValidateIssue}
                      onAddComment={handleAddComment}
                      onUpdateStatus={handleUpdateStatus}
                    />
                  </div>
                ) : (
                  <div className="text-center py-10 border border-slate-200 border-dashed rounded-2xl bg-slate-50/50">
                    <p className="text-xs text-slate-400">
                      Click any pin on the map to inspect live challenges and municipal triage notes immediately.
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "list" && (
              <div className="space-y-6">
                {/* Search & filters bar */}
                <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <input
                    type="text"
                    placeholder="Search keywords, streets, or landmarks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:max-w-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
                  />
                  
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <span className="text-xs text-slate-400 font-sans font-medium">Category:</span>
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="w-full sm:w-auto bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-xs focus:outline-none focus:border-indigo-500"
                    >
                      <option value="All">All Categories</option>
                      <option value="Roads & Sidewalks">Roads & Sidewalks</option>
                      <option value="Utilities & Water">Utilities & Water</option>
                      <option value="Waste & Environment">Waste & Environment</option>
                      <option value="Lighting & Electricity">Lighting & Electricity</option>
                      <option value="Public Facilities">Public Facilities</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Issues Lists rendering */}
                <div className="space-y-6">
                  {filteredIssues.length === 0 ? (
                    <div className="text-center py-16 bg-white border border-slate-100 rounded-2xl shadow-sm">
                      <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                      <h4 className="font-display font-semibold text-sm text-slate-700 mb-1">
                        No Reports Found
                      </h4>
                      <p className="text-xs text-slate-400 max-w-xs mx-auto">
                        Adjust your category filtering or search query constraints to see matched community logs.
                      </p>
                    </div>
                  ) : (
                    filteredIssues.map((issue) => (
                      <div key={issue.id}>
                        <IssueCard
                          issue={issue}
                          currentUserEmail={profile.email}
                          onValidate={handleValidateIssue}
                          onAddComment={handleAddComment}
                          onUpdateStatus={handleUpdateStatus}
                        />
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === "analytics" && (
              <ImpactDashboard issues={issues} currentUserProfile={profile} />
            )}

            {activeTab === "insights" && (
              <PredictiveInsights issues={issues} />
            )}

            {activeTab === "escalation" && (
              <EscalationMatrix issues={issues} onUpdateStatus={handleUpdateStatus} onRefreshIssues={fetchIssues} />
            )}
          </div>
        </section>
      </main>

      {/* 3. Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 px-4 mt-12 text-center text-slate-400 text-xs">
        <p className="font-sans">
          &copy; 2026 <strong>Nagrik Seva Portal 🇮🇳</strong>. Operating under Municipal Corporation Act guidelines & Citizen Charter SLAs.
        </p>
        <p className="text-[10px] text-slate-300 mt-1">
          Connected securely to the Ward 4 command centre servers. Artificial Intelligence processing complies with the national digital safety charters.
        </p>
      </footer>

      {showPitchDeck && (
        <PitchDeck onClose={() => setShowPitchDeck(false)} />
      )}
    </div>
  );
}
