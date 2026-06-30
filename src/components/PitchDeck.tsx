import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, ChevronLeft, ChevronRight, Play, Award, Shield, Users, 
  Clock, AlertTriangle, Sparkles, Send, Globe, Cpu, Lightbulb, CheckCircle2 
} from "lucide-react";

interface PitchDeckProps {
  onClose: () => void;
}

export default function PitchDeck({ onClose }: PitchDeckProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: "slide-1",
      tag: "THE VISION",
      title: "Nagrik Seva (नागरिक सेवा)",
      subtitle: "Re-engineering Indian Municipal Accountability through Smart SLAs & Gemini AI",
      bgColor: "from-slate-950 via-slate-900 to-indigo-950",
      content: (
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mt-4 text-left">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Digital India Smart Ward Mission &bull; LIVE
            </div>
            <h3 className="text-3xl font-display font-black text-white tracking-tight leading-tight">
              Giving Citizens a Voice, Giving Officials a Deadline.
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Nagrik Seva is a zero-trust civic redressal portal that connects local neighborhood issues directly to responsible municipal officers with automated AI-driven public escalations.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <strong className="text-amber-400 text-xl font-mono block">100%</strong>
                <span className="text-[11px] text-slate-400 font-sans">Geotagged Audits</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <strong className="text-indigo-400 text-xl font-mono block">SLA-Linked</strong>
                <span className="text-[11px] text-slate-400 font-sans">Officer Accountability</span>
              </div>
            </div>
          </div>
          <div className="w-full md:w-2/5 flex justify-center">
            <div className="relative p-6 bg-slate-900/60 rounded-3xl border border-white/10 shadow-2xl max-w-sm w-full">
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-xs shadow-lg shadow-amber-500/30">
                🇮🇳
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-[10px] uppercase font-mono tracking-wider border-b border-white/5 pb-3">
                <Shield className="w-3.5 h-3.5 text-indigo-400" />
                <span>Ward 4 Security Node</span>
              </div>
              <div className="py-4 space-y-3">
                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                  <div className="flex justify-between items-center text-[10px] text-slate-400">
                    <span>SLA STATUS</span>
                    <span className="text-rose-400 font-bold font-mono">SLA OVERDUE</span>
                  </div>
                  <p className="text-xs font-bold text-white mt-1">MG Road Pothole Cluster</p>
                  <p className="text-[10px] text-slate-400 mt-1">Responsible Officer: Shri Rajeev Mehta</p>
                </div>
                <div className="bg-indigo-600/20 rounded-xl p-3 border border-indigo-500/30 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-indigo-200 uppercase block font-mono">AI Public Callout Triggered</span>
                    <span className="text-[10px] text-indigo-100/90 leading-tight block mt-0.5">Automated public social alert published for #iss-1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "slide-2",
      tag: "THE PROBLEM",
      title: "The Indian Urban Grievance Paradox",
      subtitle: "Why local municipal complaints get lost in administrative pipelines",
      bgColor: "from-slate-950 via-slate-900 to-rose-950",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4 text-left">
          <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
            </div>
            <h4 className="font-display font-bold text-base text-white">Paper Citizen Charters</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every municipality has standard Service Level Agreements (SLAs) for pothole fixes or water leaks, but they are rarely enforced or audited with transparency.
            </p>
          </div>
          <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <h4 className="font-display font-bold text-base text-white">No Public Consequence</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Officials face no friction or reputational impact when public complaints expire past resolution deadlines. There is no open public accountability.
            </p>
          </div>
          <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <h4 className="font-display font-bold text-base text-white">Unvalidated Fake Reporting</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Traditional portals are clogged with duplicate or duplicate-looking text reports lacking authentic visual proof or neighborhood-driven validation.
            </p>
          </div>
        </div>
      )
    },
    {
      id: "slide-3",
      tag: "THE SOLUTION",
      title: "Introducing Nagrik Seva",
      subtitle: "Absolute Transparency through Crowdsourcing, Deadlines & AI Escalations",
      bgColor: "from-slate-950 via-slate-900 to-emerald-950",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 text-left">
          <div className="space-y-4">
            <h4 className="font-display font-black text-2xl text-white tracking-tight leading-tight">
              An ecosystem designed around continuous accountability
            </h4>
            <ul className="space-y-3 text-slate-300 text-xs">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Live Geotagged Cam Capture:</strong> Proof-of-condition verified in real-time. Automatically stamps latitude, longitude, and timestamps over images.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>SLA-linked Timers:</strong> Non-negotiable resolution countdowns connected to specific municipal departments.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Gemini AI Automatic Callouts:</strong> If a resolution is delayed, Gemini audits the breach and automatically publishes an authoritative draft to a public community board.</span>
              </li>
            </ul>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block mb-2">How it Redefines Grievance Resolation</span>
              <p className="text-xs text-slate-300 italic leading-relaxed">
                \"By turning unaddressed civic issues into public, structured reports, we give the administration a healthy incentive to meet their service deadlines, whilst empowering local citizens through transparent peer-validation.\""
              </p>
            </div>
            <div className="flex items-center gap-3 border-t border-white/5 pt-3 mt-4">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-[10px] text-white">NS</div>
              <div>
                <span className="text-xs font-bold text-white block">Civic Redressal Redefined</span>
                <span className="text-[10px] text-slate-400 block">Digital India Framework</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "slide-4",
      tag: "HOW IT WORKS",
      title: "The Zero-Trust Operational Lifecycle",
      subtitle: "From neighbor reporting to automatic social public escalation",
      bgColor: "from-slate-950 via-slate-900 to-indigo-950",
      content: (
        <div className="relative mt-4">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 hidden md:block z-0" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10 text-left">
            {[
              {
                step: "01",
                title: "Report & Geotag",
                desc: "Citizen snaps high-fidelity visual proof, stamped with real-time location and time data."
              },
              {
                step: "02",
                title: "Peer Validation",
                desc: "Other ward residents validate the issue, growing the priority metric dynamically."
              },
              {
                step: "03",
                title: "SLA Countdown",
                desc: "The assigned Adhikari (Officer) is alerted, starting a public timer linked to municipal guidelines."
              },
              {
                step: "04",
                title: "AI Public Breach",
                desc: "Unresolved issues past SLA trigger Gemini to draft a public ledger post, creating immediate accountability."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-900 border border-white/10 rounded-2xl p-4 flex flex-col justify-between h-44">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-mono font-black text-indigo-400">{item.step}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white mt-2">{item.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "slide-5",
      tag: "THE AI DIFFERENCE",
      title: "Automated Public Auditing via Gemini API",
      subtitle: "Transforming standard database records into impactful citizen messages",
      bgColor: "from-slate-950 via-slate-900 to-amber-950",
      content: (
        <div className="flex flex-col md:flex-row items-center gap-8 mt-4 text-left">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
              <Cpu className="w-4 h-4" />
              <span>@google/genai &bull; gemini-3.5-flash</span>
            </div>
            <h3 className="text-2xl font-display font-black text-white tracking-tight leading-tight">
              A Cognitive Node in Local Governance
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              When an SLA expires, Nagrik Seva automatically feeds the issue details, validation count, response milestones, and department officer details into Gemini.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              The model produces a structured, tone-calibrated public notification highlighting the specific breach metrics, ensuring absolute administrative accuracy.
            </p>
          </div>
          <div className="w-full md:w-1/2 bg-slate-950 rounded-2xl border border-white/10 p-5 font-mono text-xs space-y-3">
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[10px] text-slate-500">
              <span>PROMPT CONTEXT FEED</span>
              <span className="text-amber-400 font-bold">GEMINI 3.5 FLASH</span>
            </div>
            <div className="bg-white/5 rounded-lg p-2.5 text-slate-400 space-y-1 text-[10px]">
              <p>&gt; issue_title: "Karol Bagh Water Pipeline Burst"</p>
              <p>&gt; sla_duration: "24 Hours" | breach_duration: "48 Hours"</p>
              <p>&gt; officer: "Ananya Shinde (@AShindeWaterBMC)"</p>
            </div>
            <div className="text-amber-300 bg-amber-900/10 border border-amber-500/20 rounded-lg p-3 space-y-1.5 leading-relaxed text-[10px]">
              <p className="font-bold">⚠️ CRITICAL SLA BREACH ALERT:</p>
              <p>Karol Bagh link road pipeline water leak unresolved past 48 hours, breaching emergency SLA limits. High resource waste. @AShindeWaterBMC @BMCHelpline</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "slide-6",
      tag: "GITHUB EXPORT",
      title: "How to Export and Host Your App",
      subtitle: "Nagrik Seva is production-ready. Here is how to claim the codebase:",
      bgColor: "from-slate-950 via-slate-900 to-indigo-950",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 text-left">
          <div className="space-y-4">
            <h4 className="font-display font-black text-xl text-white tracking-tight leading-tight">
              Export to your GitHub account in 1-Click
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Google AI Studio makes it incredibly easy to take this application and host it in your personal space.
            </p>
            <ol className="space-y-3 text-slate-300 text-xs list-decimal pl-4">
              <li>Open the <strong>Settings Menu</strong> at the top right of AI Studio.</li>
              <li>Click on the <strong>Export to GitHub</strong> option.</li>
              <li>Authenticate your GitHub account and specify your target repository name.</li>
              <li>Your complete full-stack code will be automatically committed and pushed!</li>
            </ol>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase text-indigo-400 font-bold block mb-2">Deploying to Production</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                The repository is fully pre-configured for instant deployment to Cloud Run, Vercel, or custom servers.
              </p>
              <div className="bg-slate-950 rounded-xl p-3 border border-white/5 mt-3 font-mono text-[10px] text-indigo-300 space-y-1">
                <p className="text-slate-500"># Start local server</p>
                <p>npm install</p>
                <p>npm run dev</p>
              </div>
            </div>
            <div className="text-[10px] text-slate-400 border-t border-white/5 pt-3 mt-4">
              Includes full pre-configured esbuild bundling scripts for fast compilation.
            </div>
          </div>
        </div>
      )
    },
    {
      id: "slide-7",
      tag: "SUMMARY",
      title: "Nagrik Seva Project Outlook",
      subtitle: "Smart ward management and public dashboards for a digital-first India",
      bgColor: "from-indigo-950 via-slate-900 to-emerald-950",
      content: (
        <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6 mt-4">
          <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Globe className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-display font-black text-white">Empowering Indian Smart Wards</h3>
            <p className="text-xs text-slate-300 max-w-lg leading-relaxed">
              Nagrik Seva bridges the communication gap between municipal authorities and local communities, fostering collaborative, high-contrast, data-driven ward development.
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentSlide(0)}
              className="px-4 py-2 rounded-xl border border-white/20 hover:bg-white/5 text-xs font-semibold text-white transition-all flex items-center gap-1 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 rotate-180" />
              <span>Replay Presentation</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-1 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Enter Workspace</span>
            </button>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const activeSlide = slides[currentSlide];

  return (
    <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col justify-between overflow-hidden p-6 md:p-12 font-sans select-none">
      
      {/* Top Bar controls */}
      <div className="flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white w-7 h-7 rounded-lg flex items-center justify-center font-display font-black text-sm">
            N
          </div>
          <span className="text-xs font-bold text-slate-400 tracking-wider uppercase font-mono">
            Nagrik Seva Pitch Deck
          </span>
        </div>
        
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center border border-white/10 transition-all cursor-pointer"
          title="Close Presentation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main presentation canvas area */}
      <div className="flex-1 flex flex-col justify-center my-6 md:my-10 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`w-full max-w-4xl mx-auto rounded-3xl bg-gradient-to-br ${activeSlide.bgColor} border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden`}
          >
            {/* Background lighting flare */}
            <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl" />

            <div className="relative z-10 space-y-4">
              <span className="text-[10px] font-mono font-black text-indigo-400 tracking-widest uppercase bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md">
                {activeSlide.tag}
              </span>
              
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-black text-white tracking-tight leading-tight">
                  {activeSlide.title}
                </h2>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  {activeSlide.subtitle}
                </p>
              </div>

              {/* Slide Content */}
              <div className="pt-4">
                {activeSlide.content}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigation Foot Controller */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6 z-10">
        
        {/* Progress dots */}
        <div className="flex items-center gap-1.5 order-2 md:order-1">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentSlide ? "w-6 bg-indigo-500" : "w-1.5 bg-slate-800 hover:bg-slate-700"
              }`}
              title={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Next / Prev controls */}
        <div className="flex items-center gap-2 order-1 md:order-2">
          <button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
              currentSlide === 0 
                ? "border-slate-850 text-slate-600 cursor-not-allowed" 
                : "border-white/10 text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
            }`}
            title="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <span className="text-xs font-mono text-slate-500 px-2 select-none">
            {currentSlide + 1} / {slides.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentSlide === slides.length - 1}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
              currentSlide === slides.length - 1 
                ? "border-slate-850 text-slate-600 cursor-not-allowed" 
                : "border-white/10 text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
            }`}
            title="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>

    </div>
  );
}
