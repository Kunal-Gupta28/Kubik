import HighlightedTitle from "../../components/common/HighlightedTitle";
import { useTheme } from "../../context/ThemeContext";
import PageShell from "../../components/layout/PageShell";
import { mutedText } from "../../lib/theme";
import Eyebrow from "../../components/marketing/Eyebrow";
import { PER_KM, vehiclesInOrder } from "../../lib/vehicles";

const FLEET = vehiclesInOrder("moto", "auto", "go", "premier");
const EXAMPLE_TRIPS = [5, 10, 20]; // km

const RIDE_STEPS = [
  ["ri-map-pin-line", "Enter your trip", "Choose where you are and where you want to go."],
  ["ri-price-tag-3-line", "Compare fares", "Every vehicle shows its fare for your route before you confirm."],
  ["ri-lock-password-line", "Share your OTP", "Your trip starts only after the captain enters your OTP."],
];

const fareFor = (vehicle, km) => vehicle.baseFare + km * PER_KM;

const CategoriesPage = () => {
  const { isDarkMode } = useTheme();
  const card = isDarkMode ? "bg-[#090A0C] border-zinc-800/80" : "bg-white border-slate-200 shadow-sm";
  const divider = isDarkMode ? "border-zinc-800" : "border-slate-200";
  const muted = mutedText(isDarkMode);

  return (
    <PageShell activePage="categories">
      <main className="w-full px-6 md:px-12 lg:px-16 py-16 space-y-20">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Fleet Options</Eyebrow>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
            <HighlightedTitle phrase="Vehicle Fleet">Kubik Vehicle Fleet</HighlightedTitle>
          </h1>
          <p className={`text-base sm:text-lg ${muted}`}>
            Four ways to travel, from a quick solo ride to a roomy sedan. Here is what each one offers and what it costs.
          </p>
        </div>

        {/* Vehicle details */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FLEET.map((vehicle) => (
            <article key={vehicle.name} className={`p-8 rounded-3xl border flex flex-col ${card}`}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <img src={vehicle.image} alt={vehicle.name} className="h-24 w-36 object-contain" />
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30">
                  {vehicle.highlight}
                </span>
              </div>

              <h2 className="text-2xl font-bold mb-2">{vehicle.name}</h2>
              <p className={`text-sm leading-relaxed mb-6 ${muted}`}>{vehicle.longDesc}</p>

              <dl className={`grid grid-cols-2 gap-4 py-5 border-y text-sm ${divider}`}>
                {[
                  ["Seats", `${vehicle.seats} ${vehicle.seats === 1 ? "passenger" : "passengers"}`],
                  ["Air conditioning", vehicle.ac ? "Yes" : "No"],
                  ["Fare", `₹${vehicle.baseFare} + ₹${PER_KM}/km`],
                  ["Luggage", vehicle.luggage],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs font-semibold text-slate-400 mb-1">{label}</dt>
                    <dd className="font-bold">{value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="text-xs font-bold uppercase tracking-widest text-amber-500 mt-5 mb-3">Best for</h3>
              <ul className="space-y-2 text-sm">
                {vehicle.bestFor.map((use) => (
                  <li key={use} className="flex items-center gap-2">
                    <i className="ri-check-line text-amber-500"></i>
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        {/* Fare comparison */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">Compare fares</h2>
          <p className={`text-sm mb-6 ${muted}`}>
            Fare = base fare of the vehicle + ₹{PER_KM} for every kilometre of your route.
          </p>
          <div className={`rounded-3xl border overflow-x-auto ${card}`}>
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead>
                <tr className={`border-b text-xs text-slate-400 ${divider}`}>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Seats</th>
                  <th className="px-6 py-4">Base fare</th>
                  {EXAMPLE_TRIPS.map((km) => (
                    <th key={km} className="px-6 py-4">{km} km trip</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FLEET.map((vehicle) => (
                  <tr key={vehicle.name} className={`border-b last:border-b-0 ${divider}`}>
                    <th className="px-6 py-4 font-bold">{vehicle.name}</th>
                    <td className="px-6 py-4">{vehicle.seats}</td>
                    <td className="px-6 py-4">₹{vehicle.baseFare}</td>
                    {EXAMPLE_TRIPS.map((km) => (
                      <td key={km} className="px-6 py-4 font-bold">₹{fareFor(vehicle, km)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* How a ride works */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-6">How a ride works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RIDE_STEPS.map(([icon, title, text]) => (
              <div key={title} className={`p-6 rounded-3xl border ${card}`}>
                <i className={`${icon} text-2xl text-amber-500`}></i>
                <h3 className="text-lg font-bold mt-3 mb-1">{title}</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
};

export default CategoriesPage;
