import React, { useState } from "react";
import { Issue, Comment, UrgencyLevel, IssueStatus } from "../types";
import { ThumbsUp, CheckCircle, MessageSquare, Clock, ShieldCheck, Sparkles, Send, MapPin, User, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface IssueCardProps {
  issue: Issue;
  currentUserEmail: string;
  onValidate: (id: string) => void;
  onAddComment: (id: string, text: string) => void;
  onUpdateStatus?: (id: string, nextStatus: IssueStatus) => void;
}

export default function IssueCard({
  issue,
  currentUserEmail,
  onValidate,
  onAddComment,
  onUpdateStatus,
}: IssueCardProps) {
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);

  const hasValidated = issue.validations.includes(currentUserEmail);
  const validationCount = issue.validations.length;
  const isVerified = validationCount >= 3 || issue.status !== "Reported";

  const getUrgencyColor = (urgency: UrgencyLevel) => {
    switch (urgency) {
      case "Critical":
        return "bg-red-50 text-red-700 border-red-200";
      case "High":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "Medium":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
  };

  const getStatusStepIndex = (status: IssueStatus) => {
    switch (status) {
      case "Reported": return 0;
      case "Verified": return 1;
      case "In Progress": return 2;
      case "Resolved": return 3;
    }
  };

  const statusSteps: IssueStatus[] = ["Reported", "Verified", "In Progress", "Resolved"];
  const currentStepIndex = getStatusStepIndex(issue.status);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(issue.id, commentText.trim());
    setCommentText("");
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow" id={`issue-card-${issue.id}`}>
      {/* Header Panel */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-sans font-semibold border ${getUrgencyColor(issue.urgency)}`}>
              {issue.urgency} Urgency
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full font-sans font-medium bg-slate-100 text-slate-700 border border-slate-200">
              {issue.category}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1 ml-1">
              <MapPin className="w-3.5 h-3.5 text-slate-300" />
              lat: {issue.latitude}°, lng: {issue.longitude}°
            </span>
          </div>
          <h3 className="font-display font-bold text-xl text-slate-900 leading-tight">
            {issue.title}
          </h3>
        </div>

        {/* Dynamic Admin Status Controller (For Sandbox Testing) */}
        {onUpdateStatus && (
          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 pointer-events-auto">
            <span className="text-[9px] font-mono text-slate-400 px-2">Update Stage:</span>
            {statusSteps.map((step, idx) => (
              <button
                key={step}
                onClick={() => onUpdateStatus(issue.id, step)}
                className={`text-[10px] px-2 py-1 rounded-lg font-sans font-medium transition-colors ${
                  issue.status === step
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-200/50"
                }`}
              >
                {step}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Issue Description & Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
        <div className={issue.imageUrl ? "md:col-span-8" : "md:col-span-12"}>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line mb-4">
            {issue.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-slate-500 font-sans border-t border-slate-100 pt-4">
            <span className="flex items-center gap-1">
              <User className="w-4 h-4 text-slate-400" />
              Reported by <strong className="text-slate-700 font-medium">{issue.reportedBy}</strong>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-slate-400" />
              {new Date(issue.reportedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>

        {issue.imageUrl && (
          <div className="md:col-span-4 h-48 md:h-auto rounded-xl overflow-hidden border border-slate-200 shadow-inner flex-shrink-0">
            <img
              src={issue.imageUrl}
              alt={issue.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </div>

      {/* Interactive Flow Pipeline Timeline */}
      <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50 mb-6">
        <h4 className="font-display font-semibold text-xs text-slate-700 mb-3 flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4 text-slate-400" />
          Resolution Tracking Timeline
        </h4>
        <div className="relative flex justify-between items-center w-full">
          {/* Timeline background track line */}
          <div className="absolute top-[18px] left-[5%] right-[5%] h-0.5 bg-slate-200 -z-0" />
          
          {/* Dynamic filled progress track line */}
          <div
            className="absolute top-[18px] left-[5%] h-0.5 bg-indigo-600 transition-all duration-500 -z-0"
            style={{ width: `${(currentStepIndex / 3) * 90}%` }}
          />

          {statusSteps.map((step, idx) => {
            const isCompleted = idx <= currentStepIndex;
            const isActive = idx === currentStepIndex;

            return (
              <div key={step} className="flex flex-col items-center relative z-10 w-1/4 text-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    isCompleted
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100"
                      : "bg-white border-slate-300 text-slate-400"
                  } ${isActive ? "ring-4 ring-indigo-100 scale-105" : ""}`}
                >
                  <span className="text-[10px] font-mono font-bold">{idx + 1}</span>
                </div>
                <span className={`text-[10px] mt-1.5 font-sans font-semibold tracking-tight ${
                  isCompleted ? "text-indigo-900" : "text-slate-400"
                }`}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Triage and Analysis Sub-card */}
      {issue.aiAnalysis && (
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-slate-200 border border-slate-900 rounded-2xl p-5 mb-6 shadow-md relative overflow-hidden">
          {/* Tech lines ambient background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between mb-3 border-b border-slate-700/60 pb-3">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              <h4 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                Gemini AI Urban Diagnosis
              </h4>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Confidence: {Math.round(issue.aiAnalysis.confidence * 100)}%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-4">
            <div className="md:col-span-8">
              <p className="text-xs text-slate-300 leading-relaxed mb-3">
                {issue.aiAnalysis.summary}
              </p>
              
              {/* Action plan checklist */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  AI Recommended Municipal Action Plan
                </span>
                {issue.aiAnalysis.actionPlan.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-200">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col justify-center border-l border-slate-700/60 pl-4">
              <div className="mb-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Projected Area Impact
                </span>
                <span className="text-3xl font-display font-bold text-white block">
                  {issue.aiAnalysis.estimatedImpact}
                  <span className="text-xs text-slate-400 font-sans font-normal ml-1">/ 100 score</span>
                </span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-indigo-400 h-full"
                  style={{ width: `${issue.aiAnalysis.estimatedImpact}%` }}
                />
              </div>

              {/* Tag clouds */}
              <div className="flex flex-wrap gap-1 mt-4">
                {issue.aiAnalysis.tags.map((tag) => (
                  <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/50">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Verification Actions and Comments Toggles */}
      <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2">
          {/* ThumbsUp Validation button */}
          <button
            onClick={() => onValidate(issue.id)}
            disabled={hasValidated}
            className={`px-4 py-2 rounded-xl border flex items-center gap-1.5 text-xs font-semibold transition-all ${
              hasValidated
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
            }`}
          >
            <ThumbsUp className={`w-4 h-4 ${hasValidated ? "fill-current" : ""}`} />
            <span>{hasValidated ? "Validated" : "Validate Issue"}</span>
            <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-[10px] text-slate-600">
              {validationCount}
            </span>
          </button>

          {/* Validation thresholds guide status info */}
          <span className="text-[10px] text-slate-400 font-sans hidden sm:inline">
            {validationCount >= 3 ? (
              <span className="text-emerald-600 font-medium flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Checked & Verified by Citizens
              </span>
            ) : (
              <span>Requires {3 - validationCount} more upvotes to unlock auto-verification</span>
            )}
          </span>
        </div>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Comments</span>
          <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-[10px] text-slate-600">
            {issue.comments.length}
          </span>
        </button>
      </div>

      {/* Collapsible Comments Section */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mt-4 border-t border-slate-100 pt-4"
          >
            <div className="space-y-4 mb-4 max-h-60 overflow-y-auto pr-1">
              {issue.comments.length === 0 ? (
                <p className="text-xs text-slate-400 italic text-center py-4">
                  No community comments yet. Start the conversation below!
                </p>
              ) : (
                issue.comments.map((comment) => (
                  <div key={comment.id} className="bg-slate-50 rounded-xl p-3 text-xs border border-slate-100">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-semibold text-slate-800 flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        {comment.userName}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {comment.text}
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Submit Comment Form */}
            <form onSubmit={handleSubmitComment} className="flex gap-2">
              <input
                type="text"
                placeholder="Share coordinates info or municipal updates..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-3.5 py-2 flex items-center justify-center transition-colors shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
