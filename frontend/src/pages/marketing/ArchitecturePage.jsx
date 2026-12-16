import HighlightedTitle from "../../components/common/HighlightedTitle";
import { lazy, Suspense, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
const RideSimulator = lazy(() => import("../../components/marketing/architecture/RideSimulator"));
import Stage, { Packet } from "../../components/marketing/architecture/Stage";
import { useTheme } from '../../context/ThemeContext';
import PageShell from "../../components/layout/PageShell";
import FeatureCard from "../../components/marketing/FeatureCard";
import { mutedText } from "../../lib/theme";
import { AppWindow, ArrowRight, Check, Clipboard, Code2, Database, Radar, Route, ShieldUser, Workflow } from "lucide-react";
import {
  AUTH_POINTS,
  DB_MODELS,
  FLOW_CARDS,
  FRONTEND_NOTES,
  LAYERS,
  NEXT_STEPS,
  SOCKET_EVENTS,
  TECH_STACK,
} from "../../lib/architectureContent";

const TABS = [
  ["overview", "Overview", Workflow],
  ["ride", "Ride Flow", Route],
  ["auth", "Sign In", ShieldUser],
  ["events", "Socket Events", Radar],
  ["models", "Data Models", Database],
  ["frontend", "Frontend", AppWindow],
];

const SUMMARY = `Kubik: full stack ride booking app
${TECH_STACK.map(([name, value]) => `- ${name}: ${value}`).join("\n")}
- Ride flow: fare estimate, booking, live dispatch, accept, OTP start, Razorpay payment, finish
- Sign in: bcrypt, one day JWT in an httpOnly cookie, logout blacklist`;

const ArchitecturePage = () => {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState("overview");
  const [eventName, setEventName] = useState("new-ride");
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();

  const event = SOCKET_EVENTS.find((item) => item.name === eventName);
  const panel = `p-6 sm:p-8 rounded-3xl border ${isDarkMode ? "bg-[#090A0C] border-zinc-800" : "bg-white border-slate-200 shadow-md"}`;
  const tile = `p-5 rounded-2xl border ${isDarkMode ? "bg-[#141416] border-zinc-800" : "bg-slate-50 border-slate-200"}`;
  const code = `p-4 rounded-2xl text-xs font-mono overflow-x-auto border text-amber-300 ${isDarkMode ? "bg-[#000000] border-zinc-800" : "bg-slate-900 border-slate-800"}`;
  const muted = mutedText(isDarkMode);
  const text = `text-sm leading-relaxed ${muted}`;
  const heading = "text-2xl font-bold mb-5";

  const loop = (delay) => ({ delay, repeat: Infinity, repeatDelay: 1.2 });

  const handleCopyTechSummary = () => {
    navigator.clipboard.writeText(SUMMARY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageShell activePage="architecture">

      {/* Hero Section */}
      <section className={`w-full py-14 px-6 md:px-12 lg:px-16 border-b transition-colors ${
        isDarkMode ? 'bg-[#000000] border-zinc-800' : 'bg-white border-slate-200'
      }`}>
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 bg-amber-500/15 text-amber-500 border border-amber-500/30">
              <Code2 size={16} />
              <span>Engineering Recruiter Showcase</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 leading-tight">
              <HighlightedTitle phrase="Architecture">Kubik System Architecture & Specs</HighlightedTitle>
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed ${mutedText(isDarkMode)}`}>
              How Kubik works end to end: the ride flow, sign in, live socket events, database models and the frontend.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleCopyTechSummary}
              className={`px-6 py-3.5 rounded-2xl font-bold text-sm border flex items-center space-x-2 transition-all btn-interactive cursor-pointer ${
                copied 
                  ? 'bg-amber-500 text-black border-amber-500 font-extrabold' 
                  : (isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800' : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200')
              }`}
            >
              {copied ? <Check size={16} /> : <Clipboard size={16} />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Summary for Recruiter'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="w-full px-6 md:px-12 lg:px-16 py-12 flex-1 space-y-8">
        <div className={`flex flex-wrap gap-2 p-1.5 rounded-2xl border ${
          isDarkMode ? "bg-[#090A0C] border-zinc-800" : "bg-slate-200/70 border-slate-300/80"
        }`}>
          {TABS.map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 whitespace-nowrap px-3 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === id
                  ? "bg-amber-500 text-black font-extrabold shadow-md"
                  : (isDarkMode ? "text-zinc-400 hover:text-white" : "text-slate-600 hover:text-slate-900")
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <motion.div
          key={activeTab}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
        {activeTab === "overview" && (
          <div className="space-y-8">
            <section className={panel}>
              <h2 className={heading}>How the parts connect</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {FLOW_CARDS.map((card) => (
                  <div key={card.title} className={tile}>
                    <h3 className="font-extrabold text-lg mb-2">{card.title}</h3>
                    <p className={text}>{card.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Stage>
                  {!reducedMotion && (
                    <>
                      <Packet from="rider" to="server" {...loop(0)} />
                      <Packet from="server" to="captain" {...loop(0.6)} />
                      <Packet from="server" to="database" {...loop(1.2)} />
                      <Packet from="server" to="services" {...loop(1.8)} />
                    </>
                  )}
                </Stage>
                <p className={`text-center ${text}`}>
                  Services are Google Maps with an OpenStreetMap fallback, Razorpay and Cloudinary.
                </p>
              </div>
            </section>

            <section className={panel}>
              <h2 className={heading}>Tech stack</h2>
              <dl className="space-y-3">
                {TECH_STACK.map(([name, value]) => (
                  <div key={name} className="sm:flex gap-4">
                    <dt className="font-bold sm:w-32 shrink-0">{name}</dt>
                    <dd className={text}>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className={panel}>
              <h2 className={heading}>Backend layers</h2>
              <dl className="space-y-3">
                {LAYERS.map(([name, value]) => (
                  <div key={name} className="sm:flex gap-4">
                    <dt className="font-mono font-bold text-amber-500 sm:w-32 shrink-0">{name}</dt>
                    <dd className={text}>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className={panel}>
              <h2 className={heading}>What comes next</h2>
              <ul className={`space-y-2 ${text}`}>
                {NEXT_STEPS.map((step) => (
                  <li key={step} className="flex gap-2">
                    <ArrowRight className="text-amber-500" size={18} />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {activeTab === "ride" && <Suspense fallback={<div className="h-40" />}><RideSimulator /></Suspense>}

        {activeTab === "auth" && (
          <section className={panel}>
            <h2 className={heading}>Sign in and access control</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {AUTH_POINTS.map(([title, value]) => (
                <div key={title} className={tile}>
                  <h3 className="font-extrabold mb-1">{title}</h3>
                  <p className={text}>{value}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "events" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              {SOCKET_EVENTS.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={eventName === item.name}
                  onClick={() => setEventName(item.name)}
                  className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                    eventName === item.name
                      ? "bg-amber-500 text-black border-amber-500 shadow-md"
                      : (isDarkMode ? "bg-[#090A0C] border-zinc-800 text-zinc-400" : "bg-white border-slate-200 text-slate-600")
                  }`}
                >
                  <span className="block font-mono font-bold text-sm break-all">{item.name}</span>
                  <span className="text-[11px] font-bold uppercase">{item.direction}</span>
                </button>
              ))}
            </div>
            <div className={`lg:col-span-2 self-start min-w-0 space-y-4 ${panel}`}>
              <h2 className="text-xl font-bold font-mono break-all">{event.name}</h2>
              <p className={text}>{event.desc}</p>
              <Stage active={[event.from, event.to]}>
                <Packet key={event.name} from={event.from} to={event.to} {...(reducedMotion ? { duration: 0 } : loop(0))} />
              </Stage>
              <span className="block text-xs font-bold uppercase text-slate-400">Example payload (shortened)</span>
              <pre className={code}>{event.payload}</pre>
            </div>
          </div>
        )}

        {activeTab === "models" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DB_MODELS.map((model) => (
              <section key={model.name} className={`min-w-0 ${panel}`}>
                <h2 className="text-xl font-bold">{model.name}</h2>
                <p className={`${text} mb-3`}>{model.note}</p>
                <pre className={code}>{model.code}</pre>
              </section>
            ))}
          </div>
        )}

        {activeTab === "frontend" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FRONTEND_NOTES.map((note) => (
              <FeatureCard key={note.title} {...note} />
            ))}
          </div>
        )}
        </motion.div>
      </main>

    </PageShell>
  );
};

export default ArchitecturePage;
