import React, { useState } from "react";
import { Shield, User, Building2, Check, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export type UserRole = "citizen" | "official";

export interface Session {
  role: UserRole;
  name: string;
  email: string;
  officialId?: string;
  department?: string;
}

interface LoginScreenProps {
  onLogin: (session: Session) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [role, setRole] = useState<UserRole>("citizen");

  // Citizen Inputs
  const [citizenName, setCitizenName] = useState("Manav");
  const [citizenEmail, setCitizenEmail] = useState("manavp0989@gmail.com");

  // Official Inputs
  const [officialName, setOfficialName] = useState("Officer Rajeev Mehta");
  const [officialId, setOfficialId] = useState("GOV-WARD4-812");
  const [department, setDepartment] = useState("Roads & Sidewalks");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "citizen") {
      if (!citizenName.trim() || !citizenEmail.trim()) {
        alert("Please provide both name and email.");
        return;
      }
      onLogin({
        role: "citizen",
        name: citizenName.trim(),
        email: citizenEmail.trim()
      });
    } else {
      if (!officialName.trim() || !officialId.trim()) {
        alert("Please fill in your Official Name and credentials.");
        return;
      }
      onLogin({
        role: "official",
        name: officialName.trim(),
        email: `${officialId.toLowerCase()}@government.in`,
        officialId: officialId.trim(),
        department
      });
    }
  };

  const triggerQuickCitizen = () => {
    onLogin({
      role: "citizen",
      name: "Manav",
      email: "manavp0989@gmail.com"
    });
  };

  const triggerQuickOfficial = () => {
    onLogin({
      role: "official",
      name: "Officer Rajeev Mehta",
      email: "gov-ward4-812@government.in",
      officialId: "GOV-WARD4-812",
      department: "Roads & Sidewalks"
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans" id="login-container">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100">
        
        {/* Left column: Brand & Spotlight */}
        <div className="md:col-span-5 bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 p-8 sm:p-10 flex flex-col justify-between text-white relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent)] pointer-events-none" />
          
          <div className="relative z-10">
            <div className="inline-flex bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 mb-6">
              <Shield className="w-6 h-6 text-indigo-200" />
            </div>
            <h2 className="font-display font-black text-2xl tracking-tight leading-tight">
              NAGRIK SEVA
            </h2>
            <p className="text-[10px] uppercase font-bold tracking-widest text-indigo-300 mt-1">
              Indian Hyperlocal Civic Accountability Portal
            </p>
          </div>

          <div className="my-10 space-y-4 relative z-10">
            <div className="border-l-2 border-amber-400 pl-4 py-1">
              <h4 className="text-xs font-bold text-indigo-100 uppercase tracking-wide">
                Live Geotagged Auditing 🇮🇳
              </h4>
              <p className="text-xs text-indigo-200/80 mt-1">
                Mandatory real-time camera uploads prevent mock records and guarantee authentic public claims in your ward.
              </p>
            </div>

            <div className="border-l-2 border-emerald-400 pl-4 py-1">
              <h4 className="text-xs font-bold text-indigo-100 uppercase tracking-wide">
                AI SLA Escalations
              </h4>
              <p className="text-xs text-indigo-200/80 mt-1">
                Unresolved issues trigger automatic public social posts using Gemini models once Citizen Charter SLA deadlines breach.
              </p>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/10 pt-4 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span className="text-[10px] font-medium text-indigo-200">
              Ward 4 Command Centre &bull; Live Grid
            </span>
          </div>
        </div>

        {/* Right column: Login forms */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between bg-white">
          <div>
            <div className="mb-6">
              <h3 className="font-display font-black text-xl text-slate-900 tracking-tight">
                Grievance & Accountability Grid
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Please select your profile role to sync with ward-level administrative nodes.
              </p>
            </div>

            {/* Role selector tabs */}
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-2xl mb-6">
              <button
                type="button"
                onClick={() => setRole("citizen")}
                className={`py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  role === "citizen"
                    ? "bg-white text-indigo-600 shadow-sm border border-slate-100"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <User className="w-4 h-4 text-amber-500" />
                <span>Nagrik (Citizen Resident)</span>
              </button>
              
              <button
                type="button"
                onClick={() => setRole("official")}
                className={`py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  role === "official"
                    ? "bg-white text-indigo-600 shadow-sm border border-slate-100"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Building2 className="w-4 h-4 text-emerald-600" />
                <span>Adhikari (Govt Officer)</span>
              </button>
            </div>

            {/* Quick pre-select buttons */}
            <div className="mb-6 bg-indigo-50/50 border border-indigo-100/40 rounded-2xl p-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-800 block mb-2">
                ⚡ Interactive Demo Quick Access (Pre-filled Profiles)
              </span>
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <button
                  type="button"
                  onClick={triggerQuickCitizen}
                  className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold py-2 rounded-xl transition-all shadow-sm text-slate-700 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-amber-500" />
                  <span>Nagrik (Manav)</span>
                </button>
                <button
                  type="button"
                  onClick={triggerQuickOfficial}
                  className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold py-2 rounded-xl transition-all shadow-sm text-slate-700 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Sarkari Officer (Rajeev Mehta)</span>
                </button>
              </div>
            </div>

            {/* Detailed form inputs */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {role === "citizen" ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Manav"
                      value={citizenName}
                      onChange={(e) => setCitizenName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Your Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. manavp0989@gmail.com"
                      value={citizenEmail}
                      onChange={(e) => setCitizenEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-colors"
                    />
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      Required to validate and vote on regional challenges.
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Officer Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Officer Rajeev Mehta"
                      value={officialName}
                      onChange={(e) => setOfficialName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Official ID</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. GOV-WARD4-812"
                        value={officialId}
                        onChange={(e) => setOfficialId(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Department</label>
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs focus:outline-none transition-colors"
                      >
                        <option value="Roads & Sidewalks">Roads & Sidewalks</option>
                        <option value="Utilities & Water">Utilities & Water</option>
                        <option value="Waste & Environment">Waste & Environment</option>
                        <option value="Lighting & Electricity">Lighting & Electricity</option>
                        <option value="Public Facilities">Public Facilities</option>
                        <option value="All Departments">All Departments</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-sans font-semibold py-3.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow mt-6 cursor-pointer"
              >
                <span>Authenticate Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="border-t border-slate-100 pt-5 mt-6 text-center">
            <p className="text-[10px] text-slate-400 font-medium">
              By continuing, you establish a real-time digital signature logged in our local municipal ledger.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
