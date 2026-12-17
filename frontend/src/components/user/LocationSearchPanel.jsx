import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import ListRow from "../ui/ListRow";
import { History, MapPin, Search } from "lucide-react";
import { apiUrl } from "../../lib/api";

const Section = ({ title, children }) => (
  <div className="px-2">
    <h3 className="px-3 pt-4 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
      {title}
    </h3>
    {children}
  </div>
);

// Owns its own debounced search — parent only passes the active field's current value
const LocationSearchPanel = ({ searchValue = "", recent, onSelect }) => {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (searchValue.length <= 2) {
      setSuggestions([]);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const response = await axios.get(apiUrl("/maps/get-suggestion"), {
          params: { input: searchValue },
        });
        if (!cancelled) setSuggestions(response.data);
      } catch (err) {
        console.error("Error fetching suggestions:", err);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchValue]);

  if (suggestions.length > 0) {
    return (
      <Section title="Suggestions">
        <div className="space-y-0.5">
          {suggestions.map((item, idx) => {
            const address = item.label || item;
            return (
              <motion.div
                key={address}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, delay: Math.min(idx * 0.03, 0.2) }}
              >
                <ListRow icon={MapPin} title={address} onClick={() => onSelect(address)} />
              </motion.div>
            );
          })}
        </div>
      </Section>
    );
  }

  if (recent.length > 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
        <Section title="Recent searches">
          <div className="space-y-0.5">
            {recent.map((address, idx) => (
              <motion.div
                key={address}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, delay: idx * 0.04 }}
              >
                <ListRow icon={History} title={address} onClick={() => onSelect(address)} />
              </motion.div>
            ))}
          </div>
        </Section>
      </motion.div>
    );
  }

  return (
    <div className="px-5 pt-8 pb-6 text-center">
      <div className="w-10 h-10 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/70 dark:border-neutral-800 mx-auto flex items-center justify-center text-neutral-400 mb-2.5">
        <Search size={16} />
      </div>
      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
        Type at least 3 characters to search addresses
      </p>
    </div>
  );
};

export default LocationSearchPanel;
