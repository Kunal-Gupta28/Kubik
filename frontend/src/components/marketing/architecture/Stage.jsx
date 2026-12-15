import { motion } from "framer-motion";
import { useTheme } from "../../../context/ThemeContext";

// Positions are percentages of the stage, so it scales with the screen
export const NODES = {
  rider: { x: 13, y: 34, label: "Rider", icon: "ri-user-line" },
  server: { x: 50, y: 34, label: "Server", icon: "ri-server-line" },
  captain: { x: 87, y: 34, label: "Captain", icon: "ri-steering-2-line" },
  database: { x: 33, y: 80, label: "Database", icon: "ri-database-2-line" },
  services: { x: 67, y: 80, label: "Services", icon: "ri-cloud-line" },
};

const LINKS = [
  ["rider", "server"],
  ["server", "captain"],
  ["server", "database"],
  ["server", "services"],
  ["rider", "services"],
];

const at = (name) => ({ left: `${NODES[name].x}%`, top: `${NODES[name].y}%` });

// A dot that travels from one node to another
export const Packet = ({ from, to, duration = 1.1, ...transition }) => {
  // Rider and captain talk in person, so that dot arcs over the server
  const overServer = [from, to].includes("rider") && [from, to].includes("captain");
  const path = (axis) => [`${NODES[from][axis]}%`, `${NODES[to][axis]}%`];
  const [startY, endY] = path("y");

  return (
    <motion.span
      aria-hidden="true"
      className="absolute z-20 w-4 h-4 -ml-2 -mt-2 rounded-full bg-slate-900 dark:bg-white ring-4 ring-amber-500"
      initial={{ left: `${NODES[from].x}%`, top: startY }}
      animate={{ left: path("x")[1], top: overServer ? [startY, "8%", endY] : endY }}
      transition={{ duration, ease: "easeInOut", ...transition }}
    />
  );
};

const Stage = ({ active = [], children }) => {
  const { isDarkMode } = useTheme();
  const idle = isDarkMode ? "bg-[#141416] border-zinc-700 text-zinc-300" : "bg-white border-slate-200 text-slate-700";

  return (
    <div className="relative h-64 sm:h-72 w-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {LINKS.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke={isDarkMode ? "#3f3f46" : "#cbd5e1"}
            strokeWidth="2"
            strokeDasharray="6 6"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {Object.entries(NODES).map(([name, node]) => (
        <div key={name} style={at(name)} className="absolute z-10 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ scale: active.includes(name) ? 1.12 : 1 }}
            className={`w-[72px] sm:w-28 py-2 sm:py-3 rounded-2xl border-2 flex flex-col items-center shadow-md transition-colors ${
              active.includes(name) ? "bg-amber-400 border-amber-400 text-black" : idle
            }`}
          >
            <i className={`${node.icon} text-xl sm:text-2xl`}></i>
            <span className="text-[10px] sm:text-xs font-extrabold">{node.label}</span>
          </motion.div>
        </div>
      ))}

      {children}
    </div>
  );
};

export default Stage;
