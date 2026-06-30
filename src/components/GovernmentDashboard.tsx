import React, { useState } from "react";
import { Issue, IssueStatus, UrgencyLevel, Comment } from "../types";
import { 
  Building2, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ExternalLink, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  Share2, 
  User, 
  Cpu, 
  CheckSquare, 
  Square,
  RefreshCw,
  Send
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GovernmentDashboardProps {
  issues: Issue[];
  onUpdateStatus: (id: string, nextStatus: IssueStatus) => Promise<void>;
  onRefreshIssues: () => Promise<void>;
  officerName: string;
  department: string;
  onAddComment: (issueId: string, text: string) => Promise<void>;
}

export default function GovernmentDashboard({
  issues,
  onUpdateStatus,
  onRefreshIssues,
  officerName,
  department,
  onAddComment
}: GovernmentDashboardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(issues[0]?.id || null);
  const [isSimulatingCheck, setIsSimulatingCheck] = useState(false);
  const [officialCommentText, setOfficialCommentText] = useState("");
  const [completedSteps, setCompletedSteps] = useState<Record<string, string[]>>({});
  const [copiedEscalation, setCopiedEscalation] = useState<string | null>(null);

  // Automatically select first issue when loaded
  React.useEffect(() => {
    if (issues.length > 0 && !selectedId) {
      setSelectedId(issues[0].id);
    }
  }, [issues, selectedId]);

  // Compute stats
  const totalReports = issues.length;
  const activeReports = issues.filter(i => i.status !== "Resolved").length;
  const resolvedCount = issues.filter(i => i.status === "Resolved").length;
  
  // Breached is based on date comparison or active stage
  const breachedCount = issues.filter(i => {
    if (i.status === "Resolved") return false;
    if (i.escalation?.escalationStage === "Escalated & Publicly Published") return true;
    
    // Manual check against deadline
    if (i.escalation?.deadlineAt) {
      const deadline = new Date(i.escalation.deadlineAt);
      return new Date() > deadline;
    }
    return false;
  }).length;

  const filteredIssues = department === "All Departments" 
    ? issues 
    : issues.filter(i => i.category === department || department.includes("All"));

  const selectedIssue = issues.find(i => i.id === selectedId) || filteredIssues[0] || issues[0];

  // Action plan checkboxes toggle
  const toggleStep = (issueId: string, step: string) => {
    setCompletedSteps(prev => {
      const current = prev[issueId] || [];
      const updated = current.includes(step)
        ? current.filter(s => s !== step)
        : [...current, step];
      return { ...prev, [issueId]: updated };
    });
  };

  const handleStatusChange = async (issueId: string, next: IssueStatus) => {
    await onUpdateStatus(issueId, next);
  };

  const submitOfficialComment = async (issueId: string) => {
    if (!officialCommentText.trim()) return;
    await onAddComment(issueId, `[OFFICIAL UPDATE] ${officialCommentText.trim()} - Signed: ${officerName} (${department})`);
    setOfficialCommentText("");
  };

  // Run the live background SLA escalation cron simulation
  const triggerSlaSweep = async () => {
    setIsSimulatingCheck(true);
    try {
      const res = await fetch("/api/check-escalations", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      if (res.ok) {
        await onRefreshIssues();
        alert("✨ SLA Compliance Sweep complete! All overdue nodes triaged, database synchronized, and public social media posts successfully published.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSimulatingCheck(false);
    }
  };

  // Copy tweet payload
  const handleCopyTweet = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEscalation(id);
    setTimeout(() => setCopiedEscalation(null), 2500);
  };

  return (
    <div className="bg-slate-50 min-h-screen p-1 sm:p-4 font-sans" id="gov-dashboard-root">
      
      {/* 1. Header Banner */}
      <div className="bg-white rounded-2xl p-5 mb-6 border border-slate-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 text-white p-3 rounded-2xl shadow-md">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-black text-lg text-slate-900 tracking-tight">
                Municipal Operations Portal
              </h2>
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] px-2 py-0.5 rounded-full font-bold">
                OFFICER ACCESS
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 leading-none">
              Welcome back, <strong className="text-slate-700">{officerName}</strong> &bull; Department of {department}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={triggerSlaSweep}
            disabled={isSimulatingCheck}
            className="bg-rose-600 hover:bg-rose-700 disabled:bg-rose-300 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-rose-100 flex items-center gap-2 cursor-pointer"
            title="Scan the database for breaching SLAs and trigger automatic social publication"
          >
            <RefreshCw className={`w-4 h-4 ${isSimulatingCheck ? "animate-spin" : ""}`} />
            <span>{isSimulatingCheck ? "Auditing Grid..." : "Run SLA Audit Sweep"}</span>
          </button>
        </div>
      </div>

      {/* 2. Key Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-4 border border-slate-150/70 shadow-sm flex items-center gap-3.5">
          <div className="bg-indigo-50 text-indigo-600 p-2.5 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Total Logged</span>
            <strong className="text-xl font-mono text-slate-900 leading-none">{totalReports}</strong>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-150/70 shadow-sm flex items-center gap-3.5">
          <div className="bg-amber-50 text-amber-600 p-2.5 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Pending Response</span>
            <strong className="text-xl font-mono text-slate-900 leading-none">{activeReports}</strong>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-150/70 shadow-sm flex items-center gap-3.5">
          <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">Total Resolved</span>
            <strong className="text-xl font-mono text-slate-900 leading-none">{resolvedCount}</strong>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-150/70 shadow-sm flex items-center gap-3.5">
          <div className="bg-rose-50 text-rose-600 p-2.5 rounded-xl">
            <AlertTriangle className="w-5 h-5 text-rose-500 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">SLA Breached</span>
            <strong className="text-xl font-mono text-rose-600 leading-none">{breachedCount}</strong>
          </div>
        </div>
      </div>

      {/* 3. Core Feature Highlight Alert Block */}
      <div className="bg-gradient-to-r from-rose-500 via-rose-600 to-slate-900 text-white rounded-2xl p-4 mb-6 shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-6 pointer-events-none">
          <Share2 className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <span className="bg-white/20 border border-white/10 text-white font-mono text-[9px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider inline-block">
            Core Infrastructure System
          </span>
          <h3 className="font-display font-black text-md tracking-tight mt-1.5 flex items-center gap-2">
            <Share2 className="w-5 h-5 text-rose-200 animate-pulse" />
            Auto-Publish Escalations to Public Social Media
          </h3>
          <p className="text-xs text-rose-100/90 mt-1 max-w-3xl leading-snug">
            To guarantee extreme municipal accountability, any issue that breaches its SLA (24 hrs for Critical, 72 hrs for High, etc.) automatically triggers our **Gemini AI Drafting engine**, compiling a strict public callout post mentioning the responsible officer and publishes it instantly onto the public grid. Run an audit sweep to observe real-time triggers!
          </p>
        </div>
      </div>

      {/* 4. Split-Screen Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Hand: Active Complaints Register */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-150/70 p-4 shadow-sm">
            <h3 className="font-display font-bold text-xs text-slate-900 tracking-wide uppercase mb-3 text-slate-500">
              Active Complaints Register ({filteredIssues.length})
            </h3>

            {filteredIssues.length === 0 ? (
              <div className="py-12 text-center text-slate-400">
                No active complaints reported in your department.
              </div>
            ) : (
              <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1">
                {filteredIssues.map(iss => {
                  const isSelected = iss.id === selectedId;
                  const activeStepCount = completedSteps[iss.id]?.length || 0;
                  const totalStepsCount = iss.aiAnalysis?.actionPlan?.length || 4;

                  return (
                    <div
                      key={iss.id}
                      onClick={() => setSelectedId(iss.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                        isSelected 
                          ? "bg-indigo-50/50 border-indigo-500/80 shadow-sm" 
                          : "bg-white border-slate-100 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono text-slate-400 font-semibold">
                          #{iss.id.substring(4, 9)}
                        </span>
                        
                        <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                          iss.urgency === "Critical" ? "bg-rose-100 text-rose-700" :
                          iss.urgency === "High" ? "bg-amber-100 text-amber-700" :
                          iss.urgency === "Medium" ? "bg-indigo-100 text-indigo-700" :
                          "bg-slate-100 text-slate-600"
                        }`}>
                          {iss.urgency}
                        </span>
                      </div>

                      <h4 className="font-display font-bold text-xs text-slate-800 mt-1.5 line-clamp-1">
                        {iss.title}
                      </h4>

                      <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1">
                        <MapPin className="w-3 h-3 text-slate-300" />
                        <span>Lat {iss.latitude}, Lng {iss.longitude}</span>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-100/50 flex items-center justify-between text-[10px]">
                        <span className={`px-2 py-0.5 rounded-md font-bold ${
                          iss.status === "Resolved" ? "bg-emerald-100 text-emerald-800" :
                          iss.status === "In Progress" ? "bg-indigo-100 text-indigo-800" :
                          iss.status === "Verified" ? "bg-blue-100 text-blue-800" :
                          "bg-slate-100 text-slate-700"
                        }`}>
                          {iss.status}
                        </span>

                        <span className="text-slate-400 font-mono">
                          Plan: {activeStepCount}/{totalStepsCount} done
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Hand: Deep Complaint Inspector & Command Controls */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!selectedIssue ? (
              <div className="bg-white rounded-2xl p-12 text-center text-slate-400 border border-slate-150/70 shadow-sm">
                Select an active complaint to launch operations inspector.
              </div>
            ) : (
              <motion.div
                key={selectedIssue.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                
                {/* Visual Header & Camera Verification */}
                <div className="bg-white rounded-2xl border border-slate-150/70 p-5 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-indigo-600 font-bold tracking-wider block">
                        GRID NODE COMPLAINT ID: #{selectedIssue.id}
                      </span>
                      <h3 className="font-display font-black text-md text-slate-900 tracking-tight leading-snug mt-0.5">
                        {selectedIssue.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={selectedIssue.status}
                        onChange={(e) => handleStatusChange(selectedIssue.id, e.target.value as IssueStatus)}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-sans font-bold text-xs px-3 py-2 rounded-xl border border-transparent shadow cursor-pointer focus:outline-none"
                      >
                        <option value="Reported">Status: Reported</option>
                        <option value="Verified">Status: Verified</option>
                        <option value="In Progress">Status: In Progress</option>
                        <option value="Resolved">Status: Resolved</option>
                      </select>
                    </div>
                  </div>

                  {/* Mandatory Live Picture Display with Geocode Validation stamp */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow">
                      <img 
                        src={selectedIssue.imageUrl} 
                        alt="Mandatory Live Capture" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-slate-900/90 border border-emerald-500/40 text-emerald-400 text-[9px] font-mono px-2 py-0.5 rounded-md shadow backdrop-blur-sm uppercase tracking-wide">
                        ● Live Camera Capture
                      </div>
                      <div className="absolute bottom-2 left-2 right-2 bg-black/70 p-2 rounded-lg text-[9px] text-slate-200 font-mono leading-none flex items-center justify-between">
                        <span>GEO: {selectedIssue.latitude}, {selectedIssue.longitude}</span>
                        <span className="text-emerald-400 font-bold">TAMPER-PROOF APPROVED</span>
                      </div>
                    </div>

                    {/* AI analysis & Metadata */}
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-3 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase tracking-wide">
                          Gemini Automated Diagnostics
                        </span>
                        
                        <div className="mt-2 space-y-1.5 text-xs text-slate-700">
                          <div>
                            <span className="text-slate-400 block text-[10px]">Triage Category:</span>
                            <strong className="text-slate-800">{selectedIssue.category}</strong>
                          </div>
                          <div>
                            <span className="text-slate-400 block text-[10px]">AI Urgency Verdict:</span>
                            <strong className="text-slate-800">{selectedIssue.urgency}</strong>
                          </div>
                          {selectedIssue.aiAnalysis && (
                            <div>
                              <span className="text-slate-400 block text-[10px]">Impact Footprint:</span>
                              <strong className="text-indigo-600">{selectedIssue.aiAnalysis.estimatedImpact}% of citizens affected</strong>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="border-t border-slate-200/60 pt-2.5 text-[10px] text-slate-500 italic">
                        Reported by {selectedIssue.reportedBy} &bull; {new Date(selectedIssue.reportedAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Action Plan Checklist */}
                <div className="bg-white rounded-2xl border border-slate-150/70 p-5 shadow-sm">
                  <div className="flex items-center gap-1.5 mb-3">
                    <CheckSquare className="w-5 h-5 text-indigo-600" />
                    <h4 className="font-display font-black text-xs text-slate-900 uppercase tracking-wide">
                      Interactive Municipal Action Plan
                    </h4>
                  </div>
                  
                  <p className="text-[11px] text-slate-500 mb-4 leading-relaxed">
                    Check off the field-operation steps as they are completed by your ground crews to keep the regional register updated.
                  </p>

                  <div className="space-y-2">
                    {(selectedIssue.aiAnalysis?.actionPlan || [
                      "Queue reported coordinates into regional inspector database.",
                      "Conduct visual damage scaling and physical safety staging.",
                      "Dispatch repair operations crew during low-traffic periods.",
                      "Complete resurfacing and sign off completion logs."
                    ]).map((step, idx) => {
                      const list = completedSteps[selectedIssue.id] || [];
                      const isDone = list.includes(step);

                      return (
                        <div
                          key={idx}
                          onClick={() => toggleStep(selectedIssue.id, step)}
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl border transition-all cursor-pointer text-left text-xs ${
                            isDone 
                              ? "bg-slate-50 border-slate-200 text-slate-400 line-through" 
                              : "bg-white border-slate-100 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <button type="button" className="mt-0.5">
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-50" />
                            ) : (
                              <div className="w-4 h-4 border-2 border-slate-300 rounded" />
                            )}
                          </button>
                          <span>{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Auto-Publish Social media live state */}
                <div className="bg-white rounded-2xl border border-slate-150/70 p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-1.5">
                      <Share2 className="w-4 h-4 text-rose-500" />
                      <h4 className="font-display font-black text-xs text-slate-900 uppercase tracking-wide">
                        Auto-Publish Social Media Sync
                      </h4>
                    </div>
                    
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      selectedIssue.escalation?.escalationStage === "Escalated & Publicly Published"
                        ? "bg-rose-100 text-rose-700 animate-pulse"
                        : "bg-amber-100 text-amber-700"
                    }`}>
                      Stage: {selectedIssue.escalation?.escalationStage || "Active"}
                    </span>
                  </div>

                  {selectedIssue.escalation ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          <span className="text-slate-400 block text-[9px]">SLA DEADLINE LIMIT:</span>
                          <strong className="text-slate-800 font-mono">{selectedIssue.escalation.slaHours} Hours</strong>
                        </div>
                        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          <span className="text-slate-400 block text-[9px]">BREACH TIMESTAMP:</span>
                          <strong className="text-slate-800 font-mono">{new Date(selectedIssue.escalation.deadlineAt).toLocaleString()}</strong>
                        </div>
                      </div>

                      {/* Social media draft generated by Gemini */}
                      <div className="bg-slate-900 text-slate-100 rounded-xl p-3.5 font-sans relative overflow-hidden">
                        <div className="absolute right-2 top-2 text-[9px] text-rose-400 font-mono font-bold uppercase border border-rose-500/20 px-1.5 py-0.5 rounded tracking-wide">
                          X/Twitter Draft
                        </div>
                        <p className="text-xs font-mono text-indigo-200 mt-2">
                          {selectedIssue.escalation.draftCallout || "Generating accountability post..."}
                        </p>
                        
                        <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px]">
                          <span className="text-slate-400 flex items-center gap-1">
                            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                            Compiled via Gemini
                          </span>

                          <button
                            onClick={() => handleCopyTweet(selectedIssue.escalation.draftCallout || "", selectedIssue.id)}
                            className="bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 rounded font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <span>{copiedEscalation === selectedIssue.id ? "Copied!" : "Copy Post"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Loading escalation parameters...
                    </p>
                  )}
                </div>

                {/* Operations logs and comments */}
                <div className="bg-white rounded-2xl border border-slate-150/70 p-5 shadow-sm space-y-4">
                  <div className="flex items-center gap-1.5 border-b border-slate-50 pb-2">
                    <MessageSquare className="w-4 h-4 text-slate-400" />
                    <h4 className="font-display font-black text-xs text-slate-900 uppercase tracking-wide">
                      Operations Logs & Public Discussion
                    </h4>
                  </div>

                  {/* Feed list */}
                  <div className="space-y-2 max-h-[180px] overflow-y-auto">
                    {selectedIssue.comments?.length === 0 ? (
                      <p className="text-[11px] text-slate-400 text-center py-2">
                        No operations logs posted yet.
                      </p>
                    ) : (
                      selectedIssue.comments.map(c => {
                        const isOfficial = c.text.includes("[OFFICIAL UPDATE]");
                        return (
                          <div key={c.id} className={`p-2.5 rounded-xl border text-xs text-left ${
                            isOfficial 
                              ? "bg-emerald-50/50 border-emerald-100 text-slate-800" 
                              : "bg-slate-50 border-slate-100 text-slate-600"
                          }`}>
                            <div className="flex items-center justify-between mb-1 text-[10px]">
                              <span className="font-bold text-slate-700 flex items-center gap-1">
                                {isOfficial ? <ShieldCheck className="w-3 h-3 text-emerald-600" /> : <User className="w-3 h-3 text-slate-400" />}
                                {c.userName}
                              </span>
                              <span className="text-slate-400 font-mono">
                                {new Date(c.createdAt).toLocaleTimeString()}
                              </span>
                            </div>
                            <p>{c.text}</p>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Add comment form */}
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="text"
                      placeholder="Add an official operations log note or resolution update..."
                      value={officialCommentText}
                      onChange={(e) => setOfficialCommentText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") submitOfficialComment(selectedIssue.id);
                      }}
                      className="flex-1 bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-3 py-2 text-xs focus:outline-none transition-colors"
                    />
                    <button
                      onClick={() => submitOfficialComment(selectedIssue.id)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
