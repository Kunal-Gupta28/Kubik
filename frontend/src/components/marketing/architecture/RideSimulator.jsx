import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "../../../context/ThemeContext";
import { mutedText } from "../../../lib/theme";
import { RIDE_STEPS } from "../../../lib/architectureContent";
import Stage, { NODES, Packet } from "./Stage";
import { Check, Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";

const HOP_MS = 1600;
const STATUSES = ["pending", "accepted", "ongoing", "complete"];

// Plays a ride one message at a time
const RideSimulator = () => {
  const { isDarkMode } = useTheme();
  const reducedMotion = useReducedMotion();
  const [{ step, hop }, setPosition] = useState({ step: 0, hop: 0 });
  const [playing, setPlaying] = useState(!reducedMotion);

  const current = RIDE_STEPS[step];
  const [from, to, message] = current.hops[hop];
  const finished = step === RIDE_STEPS.length - 1 && hop === current.hops.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (finished) setPlaying(false);
      else if (hop < current.hops.length - 1) setPosition({ step, hop: hop + 1 });
      else setPosition({ step: step + 1, hop: 0 });
    }, HOP_MS);
    return () => clearTimeout(timer);
  }, [playing, step, hop, finished, current]);

  const goTo = (next) => setPosition({ step: next, hop: 0 });

  const togglePlay = () => {
    if (finished) goTo(0);
    setPlaying((value) => finished || !value);
  };

  const panel = `p-4 sm:p-8 rounded-3xl border ${isDarkMode ? "bg-[#090A0C] border-zinc-800" : "bg-white border-slate-200 shadow-md"}`;
  const soft = isDarkMode ? "bg-[#141416] border-zinc-800" : "bg-slate-50 border-slate-200";
  const button = `h-11 px-4 rounded-xl border font-bold text-sm flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-default ${soft}`;
  const muted = mutedText(isDarkMode);

  return (
    <div className="space-y-6">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-2xl font-bold">Watch a ride happen</h2>
          <div className="flex flex-wrap gap-1.5" aria-label="Ride status">
            {STATUSES.map((status) => (
              <span
                key={status}
                className={`px-3 py-1 rounded-full border text-[11px] font-bold uppercase transition-colors ${
                  current.status === status ? "bg-amber-400 border-amber-400 text-black" : `${soft} ${muted}`
                }`}
              >
                {status}
              </span>
            ))}
          </div>
        </div>

        <Stage active={[from, to]}>
          <Packet key={`${step}-${hop}`} from={from} to={to} duration={reducedMotion ? 0 : 1.1} />
        </Stage>

        <motion.p
          key={`${step}-${hop}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-2 text-center text-sm rounded-2xl border p-3 ${soft}`}
        >
          <span className="font-bold text-amber-500">{NODES[from].label} → {NODES[to].label}: </span>
          {message}
        </motion.p>

        <div className="flex justify-center gap-2 mt-4">
          <button type="button" className={button} onClick={() => goTo(step - 1)} disabled={step === 0}>
            <SkipBack size={18} /> Back
          </button>
          <button type="button" className={`${button} !bg-amber-400 !border-amber-400 text-black`} onClick={togglePlay}>
            {finished ? <RotateCcw size={16} /> : playing ? <Pause size={16} /> : <Play size={16} />}
            {finished ? "Replay" : playing ? "Pause" : "Play"}
          </button>
          <button type="button" className={button} onClick={() => goTo(step + 1)} disabled={step === RIDE_STEPS.length - 1}>
            Next <SkipForward size={18} />
          </button>
        </div>
      </section>

      <ol className="space-y-3">
        {RIDE_STEPS.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              aria-current={index === step ? "step" : undefined}
              onClick={() => goTo(index)}
              className={`w-full text-left p-4 rounded-2xl border flex gap-4 transition-colors cursor-pointer ${
                index === step ? "border-amber-400 bg-amber-400/10" : soft
              }`}
            >
              <span
                className={`w-9 h-9 shrink-0 rounded-full font-black flex items-center justify-center ${
                  index <= step ? "bg-amber-400 text-black" : `border ${soft}`
                }`}
              >
                {index < step ? <Check size={18} /> : index + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-extrabold">{item.title}</span>
                <code className="block text-xs text-amber-500 break-all mb-1">{item.call}</code>
                <span className={`block text-sm leading-relaxed ${muted}`}>{item.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default RideSimulator;
