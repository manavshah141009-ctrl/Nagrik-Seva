import React, { useState } from "react";
import { Issue, EscalationStatus, IssueStatus, UrgencyLevel, SocialFeedPost } from "../types";
import { 
  AlertTriangle, 
  Clock, 
  Send, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  Play, 
  Cpu, 
  Terminal, 
  ChevronRight, 
  Copy, 
  Check, 
  ExternalLink,
  Info,
  Mail,
  Share2,
  ThumbsUp,
  RotateCcw,
  Eye,
  Globe
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface EscalationMatrixProps {
  issues: Issue[];
  onUpdateStatus?: (id: string, nextStatus: IssueStatus) => void;
  onRefreshIssues?: () => Promise<void>;
}

export default function EscalationMatrix({ issues, onUpdateStatus, onRefreshIssues }: EscalationMatrixProps) {
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [simulationStep, setSimulationStep] = useState<number>(-1);
  const [isSimulating, setIsSimulating] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);

  // Simulated Social Feed States
  const [socialFeed, setSocialFeed] = useState<SocialFeedPost[]>([]);
  const [isLoadingFeed, setIsLoadingFeed] = useState(false);
  const [activeRightTab, setActiveRightTab] = useState<'inspector' | 'feed'>('inspector');

  // Automatically select the first issue when issues are loaded from the backend
  React.useEffect(() => {
    if (issues.length > 0 && !selectedIssueId) {
      setSelectedIssueId(issues[0].id);
    }
  }, [issues, selectedIssueId]);

  // Fetch social feed on mount
  const fetchSocialFeed = async () => {
    setIsLoadingFeed(true);
    try {
      const res = await fetch("/api/social-feed");
      if (res.ok) {
        const data = await res.json();
        setSocialFeed(data);
      }
    } catch (err) {
      console.error("Error fetching social feed:", err);
    } finally {
      setIsLoadingFeed(false);
    }
  };

  React.useEffect(() => {
    fetchSocialFeed();
  }, []);

  // Filter out resolved issues for active tracking, but allow displaying all for comparison
  const activeTrackers = issues.filter(iss => iss.status !== "Resolved");
  const selectedIssue = issues.find(i => i.id === selectedIssueId) || issues[0];

  const handleCopyCallout = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const getUrgencySLA = (urgency: UrgencyLevel) => {
    switch (urgency) {
      case "Critical": return { hours: 24, label: "24-Hour Emergency SLA" };
      case "High": return { hours: 72, label: "72-Hour Urgency SLA" };
      case "Medium": return { hours: 168, label: "7-Day Standard SLA" };
      default: return { hours: 336, label: "14-Day Low SLA" };
    }
  };

  const getStageBadge = (stage: string) => {
    switch (stage) {
      case "Escalated & Publicly Published":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "Warning Sent":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-blue-50 text-blue-700 border-blue-200";
    }
  };

  // Run actual SLA checks & Gemini escalation workflow on the backend
  const runWorkflowSimulation = async () => {
    setIsSimulating(true);
    setSimulationStep(0);
    setSimulationLogs(["[SYSTEM] Initiating real-time SLA Compliance Sweep..."]);
    
    try {
      // Step 1: Connecting to database
      await new Promise(resolve => setTimeout(resolve, 800));
      setSimulationStep(1);
      setSimulationLogs(prev => [
        ...prev,
        `[DATABASE] Accessing backend persistent store (issues.json)...`,
        `[FILTER] Locating active unresolved issues...`
      ]);

      // Step 2: Date Evaluation
      await new Promise(resolve => setTimeout(resolve, 800));
      setSimulationStep(2);
      setSimulationLogs(prev => [
        ...prev,
        `[SLA METRICS] Comparing reported timestamps with SLA thresholds...`
      ]);

      // Make actual backend API request!
      const res = await fetch("/api/check-escalations", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      
      if (!res.ok) {
        throw new Error(`Server returned error status ${res.status}`);
      }

      const data = await res.json();

      // Step 3: LLM Draft Content Builder
      await new Promise(resolve => setTimeout(resolve, 800));
      setSimulationStep(3);
      setSimulationLogs(prev => [
        ...prev,
        `[GEMINI COGNITIVE NODE] Launching Gemini generative models for overdue milestones...`
      ]);

      // Write actual server logs into our local terminal log
      data.logs.forEach((logLine: string) => {
        setSimulationLogs(prev => [...prev, `[SERVER] ${logLine}`]);
      });

      // Step 4: Webhook HTTP Publisher
      await new Promise(resolve => setTimeout(resolve, 800));
      setSimulationStep(4);
      setSimulationLogs(prev => [
        ...prev,
        `[DATABASE] Persisting updated states and AI drafts back to database file.`,
        `[STATUS] SLA audit successfully completed. Synchronized ${data.issues?.length || 0} active community nodes.`
      ]);

      if (onRefreshIssues) {
        await onRefreshIssues();
      }
      await fetchSocialFeed(); // Refresh simulated social channels automatically!
    } catch (err: any) {
      setSimulationLogs(prev => [
        ...prev,
        `❌ [ERROR] Escalation Engine execution failed: ${err.message}`
      ]);
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="space-y-6" id="accountability-engine-container">
      {/* Introduction Banner */}
      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs text-indigo-300 font-semibold mb-2">
              <Cpu className="w-3.5 h-3.5" />
              Algorithmic Accountability Engine v1.2
            </div>
            <h2 className="font-display font-bold text-2xl tracking-tight text-white leading-tight">
              Smart Escalation Matrix
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Enforcing accountability mathematically. This engine defines strict Service Level Agreements (SLAs) for citizen-reported hazards. When municipal departments ignore warnings, it leverages generative AI and visual workflows to format and broadcast public notices.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center max-w-[180px]">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block mb-1">Active Trackers</span>
            <span className="text-3xl font-display font-black text-white">{activeTrackers.length}</span>
            <span className="text-[10px] text-indigo-300 font-semibold block mt-1.5">&bull; SLAs Enforced &bull;</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Escaped SLA Progress Trackers */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col h-[650px]">
          <div className="border-b border-slate-50 pb-3 mb-4">
            <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-indigo-600" />
              SLA Compliance Monitors
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Live countdown timers and municipal escalations.
            </p>
          </div>

          {/* List of active issue monitors */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {issues.map((iss) => {
              const sla = getUrgencySLA(iss.urgency);
              const isSelected = iss.id === selectedIssueId;
              const isResolved = iss.status === "Resolved";
              const stage = isResolved ? "Resolved (Closed)" : (iss.escalation?.escalationStage || "Active");

              return (
                <div
                  key={iss.id}
                  onClick={() => setSelectedIssueId(iss.id)}
                  className={`border rounded-xl p-3.5 transition-all cursor-pointer text-left relative ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50/20 ring-1 ring-indigo-600"
                      : "border-slate-100 hover:bg-slate-50/50 bg-white"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-1.5">
                    <span className="font-mono text-[10px] text-slate-400 font-semibold block uppercase">
                      ID: #{iss.id}
                    </span>
                    <span className={`text-[9px] font-sans font-bold px-2 py-0.5 rounded border ${
                      isResolved 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                        : getStageBadge(stage)
                    }`}>
                      {stage}
                    </span>
                  </div>

                  <strong className="text-xs text-slate-800 font-bold block mb-2 leading-tight truncate">
                    {iss.title}
                  </strong>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-50 pt-2 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-300" />
                      SLA: {sla.hours} hrs
                    </span>
                    <span className="text-slate-400 font-sans">
                      Priority: <strong className="font-bold text-slate-600">{iss.urgency}</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Deep Inspector + Visual n8n Workflow Panel */}
        <div className="lg:col-span-7 space-y-6">
          {/* Sub-navigation inside Accountability panel */}
          <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200/50">
            <button
              onClick={() => setActiveRightTab('inspector')}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeRightTab === 'inspector'
                  ? 'bg-white text-slate-800 shadow'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Cpu className="w-4 h-4 text-indigo-600" />
              <span>SLA Tracker & Visual Workflow</span>
            </button>
            <button
              onClick={() => setActiveRightTab('feed')}
              className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 relative cursor-pointer ${
                activeRightTab === 'feed'
                  ? 'bg-white text-slate-800 shadow'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Globe className="w-4 h-4 text-rose-500" />
              <span>Public Social Feed</span>
              {socialFeed.length > 0 && (
                <span className="bg-rose-500 text-white text-[9px] px-2 py-0.5 rounded-full font-mono font-bold leading-none animate-pulse">
                  {socialFeed.length}
                </span>
              )}
            </button>
          </div>

          {activeRightTab === 'inspector' ? (
            <div className="space-y-6">
              {/* Section 1: Detailed Inspector Card */}
              {selectedIssue && (
                <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-50 pb-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono text-indigo-600 font-semibold uppercase">
                          Accountability Node Inspection
                        </span>
                        <span className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                        <span className="text-xs text-slate-500 font-sans">
                          {selectedIssue.category}
                        </span>
                      </div>
                      <h4 className="font-display font-black text-lg text-slate-900 leading-tight">
                        {selectedIssue.title}
                      </h4>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block uppercase font-mono">Target Officer</span>
                      <strong className="text-xs text-slate-700 font-bold block">
                        {selectedIssue.escalation?.responsibleOfficer || "N/A"}
                      </strong>
                      <span className="text-[10px] text-indigo-600 block font-mono">
                        {selectedIssue.escalation?.officerHandle || "@not_assigned"}
                      </span>
                    </div>
                  </div>

                  {/* Status Ladder visual */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                      <span className="text-[10px] text-slate-400 font-mono block">1. SLA Deadlines</span>
                      <strong className="text-xs text-slate-800 font-bold block mt-1">
                        {getUrgencySLA(selectedIssue.urgency).label}
                      </strong>
                      <span className="text-[10px] text-slate-500 mt-0.5 block">
                        Expires: {new Date(selectedIssue.escalation?.deadlineAt || "").toLocaleDateString()}
                      </span>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                      <span className="text-[10px] text-slate-400 font-mono block">2. Warning Phase</span>
                      <strong className="text-xs text-slate-800 font-bold block mt-1">
                        {selectedIssue.status === "Resolved" ? "N/A" : "72-Hour Automated Warning"}
                      </strong>
                      <span className="text-[10px] text-slate-500 mt-0.5 block">
                        {selectedIssue.escalation?.escalationStage === "Active" 
                          ? "Pending Warning window" 
                          : "Warning sent to Department Leads"}
                      </span>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                      <span className="text-[10px] text-slate-400 font-mono block">3. Social Escalation</span>
                      <strong className="text-xs text-slate-800 font-bold block mt-1">
                        {selectedIssue.escalation?.escalationStage === "Escalated & Publicly Published" 
                          ? "⚠️ Broadcasted" 
                          : "Inactive / In SLA"}
                      </strong>
                      <span className="text-[10px] text-slate-500 mt-0.5 block">
                        Triggered immediately if deadline missed
                      </span>
                    </div>
                  </div>

                  {/* AI Callout Content Section */}
                  {selectedIssue.escalation?.draftCallout && (
                    <div className="border border-indigo-100 rounded-2xl p-4 bg-indigo-50/30">
                      <div className="flex items-center justify-between gap-4 mb-2.5">
                        <span className="text-[10px] font-mono text-indigo-950 font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                          Gemini Auto-Drafted Public Callout
                        </span>
                        <button
                          onClick={() => handleCopyCallout(selectedIssue.escalation?.draftCallout || "")}
                          className="bg-white hover:bg-slate-100 border border-slate-200 p-1.5 rounded-lg text-slate-600 transition-colors flex items-center gap-1 text-[10px] font-semibold cursor-pointer"
                        >
                          {copiedText ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-700">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Draft</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-slate-700 bg-white/70 border border-indigo-100/50 p-3.5 rounded-xl font-sans leading-relaxed italic whitespace-pre-wrap">
                        {selectedIssue.escalation.draftCallout}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Section 2: Interactive n8n Visual Workflow Engine */}
              <div className="bg-slate-900 border border-slate-950 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden" id="n8n-workflow-designer">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-100 flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-indigo-400" />
                      Visual Workflow Orchestrator (n8n Simulation Blueprint)
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Visual execution path of the daily cron checking municipal records.
                    </p>
                  </div>

                  <button
                    onClick={runWorkflowSimulation}
                    disabled={isSimulating}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 text-white font-semibold text-[11px] px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow transition-all cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{isSimulating ? "Executing Flow..." : "Test n8n dry-run"}</span>
                  </button>
                </div>

                {/* n8n Node Map */}
                <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 py-4 md:py-8 border border-slate-800 rounded-2xl bg-slate-950/50 px-4 md:px-6 mb-6">
                  {/* Background connectors */}
                  <div className="absolute top-1/2 left-6 right-6 h-0.5 bg-slate-800 -translate-y-1/2 hidden md:block -z-0" />
                  
                  {/* Animated active path line */}
                  {isSimulating && (
                    <div 
                      className="absolute top-1/2 left-6 h-0.5 bg-indigo-500 -translate-y-1/2 hidden md:block -z-0 transition-all duration-500"
                      style={{ width: `${(simulationStep / 4) * 85}%` }}
                    />
                  )}

                  {/* Node 1: Cron Trigger */}
                  <div className={`relative z-10 w-full md:w-1/5 flex flex-col items-center text-center ${simulationStep >= 1 ? "scale-105" : ""}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                      simulationStep >= 0 
                        ? "bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-500/20" 
                        : "bg-slate-800 border-slate-700 text-slate-400"
                    }`}>
                      <Clock className="w-5 h-5" />
                    </div>
                    <strong className="text-[10px] font-mono mt-1.5 block text-slate-200">Daily Cron</strong>
                    <span className="text-[9px] text-slate-400">Trigger Node</span>
                  </div>

                  {/* Arrow divider (Mobile) */}
                  <ChevronRight className="w-4 h-4 text-slate-700 block md:hidden" />

                  {/* Node 2: Database filter */}
                  <div className={`relative z-10 w-full md:w-1/5 flex flex-col items-center text-center ${simulationStep >= 2 ? "scale-105" : ""}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                      simulationStep >= 1 
                        ? "bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-500/20" 
                        : "bg-slate-800 border-slate-700 text-slate-400"
                    }`}>
                      <Terminal className="w-5 h-5" />
                    </div>
                    <strong className="text-[10px] font-mono mt-1.5 block text-slate-200">DB Filter</strong>
                    <span className="text-[9px] text-slate-400">Fetch Overdue</span>
                  </div>

                  {/* Arrow divider (Mobile) */}
                  <ChevronRight className="w-4 h-4 text-slate-700 block md:hidden" />

                  {/* Node 3: LLM Cognitive Node */}
                  <div className={`relative z-10 w-full md:w-1/5 flex flex-col items-center text-center ${simulationStep >= 3 ? "scale-105" : ""}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                      simulationStep >= 3 
                        ? "bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-500/20" 
                        : "bg-slate-800 border-slate-700 text-slate-400"
                    }`}>
                      <Sparkles className="w-5 h-5 text-indigo-200" />
                    </div>
                    <strong className="text-[10px] font-mono mt-1.5 block text-slate-200">Gemini LLM</strong>
                    <span className="text-[9px] text-slate-400">Format Callout</span>
                  </div>

                  {/* Arrow divider (Mobile) */}
                  <ChevronRight className="w-4 h-4 text-slate-700 block md:hidden" />

                  {/* Node 4: Webhook HTTP post */}
                  <div className={`relative z-10 w-full md:w-1/5 flex flex-col items-center text-center ${simulationStep >= 4 ? "scale-105" : ""}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all duration-300 ${
                      simulationStep >= 4 
                        ? "bg-rose-600 border-rose-400 text-white shadow-md shadow-rose-500/20 animate-pulse" 
                        : "bg-slate-800 border-slate-700 text-slate-400"
                    }`}>
                      <Send className="w-5 h-5" />
                    </div>
                    <strong className="text-[10px] font-mono mt-1.5 block text-slate-200">Social Outpost</strong>
                    <span className="text-[9px] text-slate-400">Public Hook</span>
                  </div>
                </div>

                {/* Simulated Live Console logs */}
                <div className="bg-slate-950 rounded-xl p-4 border border-slate-850 font-mono text-[10px] text-indigo-300 space-y-1.5 h-36 overflow-y-auto">
                  <span className="text-slate-500 block border-b border-slate-900 pb-1 mb-2">Workflow Console Diagnostics:</span>
                  {simulationLogs.map((log, idx) => (
                    <div key={idx} className="leading-relaxed">
                      <span className="text-slate-500 mr-2">[{new Date().toLocaleTimeString()}]</span>
                      <span className={log.includes("[ALERT]") || log.includes("⚠️") || log.includes("🚨") ? "text-amber-400 font-bold" : log.includes("[SYSTEM]") ? "text-indigo-400" : "text-emerald-400"}>
                        {log}
                      </span>
                    </div>
                  ))}
                  {isSimulating && (
                    <div className="text-slate-400 animate-pulse flex items-center gap-1 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                      Processing active node calculations...
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                  <div>
                    <h3 className="font-display font-bold text-sm text-slate-850 flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-rose-500 animate-pulse" />
                      Simulated Public Accountability Ledger
                    </h3>
                    <p className="text-[10px] text-slate-400">
                      Chronological public feed of active municipal breaches and formal AI audits.
                    </p>
                  </div>
                  <button 
                    onClick={fetchSocialFeed}
                    className="text-[10px] font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1.5 rounded-xl transition-all"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Refresh Feed</span>
                  </button>
                </div>

                {isLoadingFeed ? (
                  <div className="text-center py-16">
                    <span className="w-6 h-6 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin inline-block" />
                    <p className="text-[11px] text-slate-400 mt-2 font-mono">Retrieving active social feed logs...</p>
                  </div>
                ) : socialFeed.length === 0 ? (
                  <div className="text-center py-20 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                    <p className="text-xs text-slate-400">
                      All systems operating normally. No active SLA breaches have been broadcasted to public channels yet.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
                    {socialFeed.map((post) => (
                      <div key={post.id} className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                        <div className="flex items-start gap-3">
                          {/* Bot Avatar */}
                          <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-[13px] font-bold shadow border border-slate-950 flex-shrink-0 select-none">
                            📢
                          </div>
                          
                          <div className="flex-1 min-w-0 text-left">
                            <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-display font-bold text-xs text-slate-800">SmartCity Accountability Hub</span>
                                <span className="text-[8px] bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.2 rounded border border-emerald-200 flex items-center gap-0.5 select-none">
                                  ✓ Verified Auditor
                                </span>
                              </div>
                              <span className="text-[9px] text-slate-400 font-mono">
                                {new Date(post.publishedAt).toLocaleDateString()} at {new Date(post.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>

                            <span className="text-[9px] text-indigo-600 font-bold block mb-2 font-mono uppercase tracking-wide">
                              SLA BREACH DOSSIER: #{post.issueId} &bull; {post.category}
                            </span>

                            {/* Post content */}
                            <div className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed bg-white border border-slate-100/80 p-3.5 rounded-xl shadow-inner font-mono mb-3">
                              {post.content}
                            </div>

                            {/* Officer callout pill */}
                            <div className="flex items-center gap-1.5 mb-3 bg-rose-50 border border-rose-100/50 px-3 py-1.5 rounded-xl">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-500 animate-bounce flex-shrink-0" />
                              <span className="text-[10px] font-medium text-rose-800">
                                Overdue Officer Charge: <strong>{post.responsibleOfficer}</strong> ({post.officerHandle})
                              </span>
                            </div>

                            {/* Engagement Metrics */}
                            <div className="flex items-center justify-between text-slate-400 border-t border-slate-100 pt-2 px-1 flex-wrap gap-2">
                              <div className="flex items-center gap-4 text-[10px] font-mono">
                                <span className="flex items-center gap-1 hover:text-indigo-600 transition-colors select-none">
                                  <ThumbsUp className="w-3.5 h-3.5 text-slate-300" />
                                  {post.likes}
                                </span>
                                <span className="flex items-center gap-1 hover:text-indigo-600 transition-colors select-none">
                                  <Share2 className="w-3.5 h-3.5 text-slate-300" />
                                  {post.reposts}
                                </span>
                                <span className="flex items-center gap-1 hover:text-indigo-600 transition-colors select-none">
                                  <Eye className="w-3.5 h-3.5 text-slate-300" />
                                  {post.views}
                                </span>
                              </div>

                              <button
                                onClick={() => handleCopyCallout(post.content)}
                                className="text-[9px] font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1 transition-colors cursor-pointer bg-slate-100 hover:bg-indigo-50 px-2.5 py-1.5 rounded-xl border border-transparent hover:border-indigo-150"
                              >
                                <Copy className="w-3 h-3" />
                                <span>Copy Report</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
