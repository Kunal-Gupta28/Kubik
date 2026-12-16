import ListRow from "../ui/ListRow";
import { History, MapPin } from "lucide-react";

const POPULAR = [
  { name: "Connaught Place", address: "Connaught Place, New Delhi" },
  { name: "Cyber City", address: "Cyber City, DLF Phase 2, Gurugram" },
  { name: "IGI Airport Terminal 3", address: "IGI Airport Terminal 3, New Delhi" },
  { name: "Select CITYWALK", address: "Select CITYWALK, Saket, New Delhi" },
];

const Section = ({ title, children }) => (
  <div className="px-2">
    <h3 className="px-3 pt-3 pb-1 text-xs font-medium text-neutral-500">{title}</h3>
    {children}
  </div>
);

// Search results, or recent and popular places before the rider has typed enough
const LocationSearchPanel = ({ suggestions, recent, onSelect }) => {
  if (suggestions.length > 0) {
    return (
      <Section title="Suggestions">
        {suggestions.map((item) => {
          const address = item.label || item;
          return <ListRow key={address} icon={MapPin} title={address} onClick={() => onSelect(address)} />;
        })}
      </Section>
    );
  }

  return (
    <>
      {recent.length > 0 && (
        <Section title="Recent">
          {recent.map((address) => (
            <ListRow key={address} icon={History} title={address} onClick={() => onSelect(address)} />
          ))}
        </Section>
      )}
      <Section title="Popular places">
        {POPULAR.map((place) => (
          <ListRow
            key={place.name}
            icon={MapPin}
            title={place.name}
            subtitle={place.address}
            onClick={() => onSelect(place.address)}
          />
        ))}
      </Section>
    </>
  );
};

export default LocationSearchPanel;
