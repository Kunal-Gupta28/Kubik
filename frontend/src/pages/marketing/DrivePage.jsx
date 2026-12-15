import HighlightedTitle from "../../components/common/HighlightedTitle";
import FeatureCard from "../../components/marketing/FeatureCard";
import { useTheme } from "../../context/ThemeContext";
import PageShell from "../../components/layout/PageShell";
import { mutedText } from "../../lib/theme";
import Eyebrow from "../../components/marketing/Eyebrow";
import { PER_KM, VEHICLES, vehiclesInOrder } from "../../lib/vehicles";

const FLEET = vehiclesInOrder("moto", "auto", "go", "premier");
const EXAMPLE_KM = 10;

const BENEFITS = [
  {
    title: "Requests on your screen",
    desc: "New ride requests appear with pickup, drop and fare, so you know the trip before you accept it.",
    icon: "ri-notification-3-line",
  },
  {
    title: "Live map",
    desc: "Your position updates on the map while you drive, and the route of the trip is drawn for you.",
    icon: "ri-map-2-line",
  },
  {
    title: "OTP protected trips",
    desc: "A trip starts only after you enter the rider's OTP, so you always pick up the right person.",
    icon: "ri-lock-password-line",
  },
  {
    title: "Trip history",
    desc: "Look back at your past rides with their route, fare and date whenever you need them.",
    icon: "ri-history-line",
  },
];

const TRIP_STEPS = [
  ["Get a request", "A rider books a trip and the request reaches your screen. It stays open for 2 minutes."],
  ["Accept it", "Check pickup, drop and fare, then accept and head to the pickup point."],
  ["Enter the OTP", "Ask the rider for their OTP and enter it to start the trip."],
  ["Finish the ride", "Drop the rider, finish the trip and wait for your next request."],
];

const REQUIREMENTS = [
  ["ri-user-line", "Your details", "Name, email address and a password of at least 6 characters."],
  ["ri-car-line", "Your vehicle", "Its type, colour, number plate and seating capacity."],
  ["ri-smartphone-line", "A phone or laptop", "With a modern browser, internet and location access turned on."],
];

const FAQ_GROUPS = [
  {
    title: "Getting started",
    items: [
      ["Which vehicles can I drive?", "Four types: a motorbike (MOTO), an auto (KUberAuto), a hatchback (KUberGo) or a sedan (Premier). You choose the type when you register, along with the colour, number plate and seating capacity. The number plate takes only letters and numbers, without spaces or dashes."],
      ["When do I start getting rides?", "Sign in and keep your captain screen open. Allow location access when the browser asks, so the map can follow you. New requests appear on that screen on their own, so there is no need to refresh the page."],
      ["Can I change my details later?", "Yes. Open your captain profile to update your name, phone number, photo and vehicle details such as type, model, colour, number plate and seating capacity."],
    ],
  },
  {
    title: "Rides",
    items: [
      ["What do I see in a ride request?", "The rider's name, the pickup point, the drop point and the trip fare. You can read all of it before you decide to accept or decline."],
      ["What if I do not want a request?", "Press Decline or the close button. The request disappears from your screen and you can wait for the next one."],
      ["How long can I take to accept?", "A request stays open for 2 minutes from the moment the rider books. If that time passes, the rider cancels, or another captain accepts first, you will be told the ride is no longer available."],
      ["Can the rider cancel after I accept?", "No. A rider can cancel only while the request is still waiting for a captain. Once you accept, head to the pickup point."],
      ["What if the OTP does not work?", "The OTP has 6 digits and the rider can see it on their screen once you accept. If it is wrong the trip will not start, so check the digits with the rider and enter them again."],
      ["Where can I see my past trips?", "Open ride history from your captain screen to see earlier rides with their pickup, drop, fare and date."],
    ],
  },
  {
    title: "Fare and payment",
    items: [
      ["How is the fare decided?", `It is the base fare of your vehicle type plus ₹${PER_KM} for every kilometre of the route, rounded to the nearest rupee. For example, a ${EXAMPLE_KM} km KUberGo trip is ₹${VEHICLES.go.baseFare} + ₹${EXAMPLE_KM * PER_KM} = ₹${VEHICLES.go.baseFare + EXAMPLE_KM * PER_KM}. The rider sees the fare before booking.`],
      ["How does the rider pay online?", "The rider taps the pay button on their trip screen and completes the payment in the Razorpay window, using one of the methods Razorpay offers there."],
      ["How do I know the rider has paid?", "When an online payment is verified, a payment notification pops up on your trip screen. Keep that screen open until the ride is over."],
    ],
  },
  {
    title: "Your account",
    items: [
      ["How long do I stay signed in?", "For one day. After that, sign in again with your email and password. You can also log out yourself at any time."],
      ["Can I also ride with the same browser?", "A browser keeps one sign-in at a time, so signing in as a rider replaces your captain sign-in. If you want both at once, use a second browser or a private window."],
    ],
  },
];

const DrivePage = () => {
  const { isDarkMode } = useTheme();
  const card = isDarkMode ? "bg-[#090A0C] border-zinc-800/80" : "bg-white border-slate-200 shadow-sm";
  const divider = isDarkMode ? "border-zinc-800" : "border-slate-200";
  const muted = mutedText(isDarkMode);
  const heading = "text-2xl sm:text-3xl font-black tracking-tight mb-6";

  return (
    <PageShell activePage="drive">
      <main className="w-full px-6 md:px-12 lg:px-16 py-16 space-y-20">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Captain Partner Program</Eyebrow>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
            <HighlightedTitle phrase="Drive & Earn">Drive & Earn with Kubik</HighlightedTitle>
          </h1>
          <p className={`text-base sm:text-lg ${muted}`}>
            Use your bike, auto or car to take riders across the city. Here is how driving with Kubik works.
          </p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BENEFITS.map((benefit) => (
            <FeatureCard key={benefit.title} {...benefit} />
          ))}
        </section>

        <section>
          <h2 className={heading}>A trip, step by step</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRIP_STEPS.map(([title, text], index) => (
              <li key={title} className={`p-6 rounded-3xl border ${card}`}>
                <span className="w-9 h-9 rounded-full bg-amber-400 text-black font-black flex items-center justify-center mb-4">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold mb-1">{title}</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className={heading}>What riders pay</h2>
          <div className={`rounded-3xl border overflow-x-auto ${card}`}>
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead>
                <tr className={`border-b text-xs text-slate-400 ${divider}`}>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Seats</th>
                  <th className="px-6 py-4">Base fare</th>
                  <th className="px-6 py-4">{EXAMPLE_KM} km trip</th>
                </tr>
              </thead>
              <tbody>
                {FLEET.map((vehicle) => (
                  <tr key={vehicle.id} className={`border-b last:border-b-0 ${divider}`}>
                    <th className="px-6 py-4 font-bold">{vehicle.name}</th>
                    <td className="px-6 py-4">{vehicle.seats}</td>
                    <td className="px-6 py-4">₹{vehicle.baseFare}</td>
                    <td className="px-6 py-4 font-bold">₹{vehicle.baseFare + EXAMPLE_KM * PER_KM}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className={heading}>What you need</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REQUIREMENTS.map(([icon, title, text]) => (
              <div key={title} className={`p-6 rounded-3xl border ${card}`}>
                <i className={`${icon} text-2xl text-amber-500`}></i>
                <h3 className="text-lg font-bold mt-3 mb-1">{title}</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={heading}>Common questions</h2>
          <div className="space-y-6">
            {FAQ_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-lg font-bold mb-3">{group.title}</h3>
                <div className={`rounded-3xl border px-6 ${card}`}>
                  {group.items.map(([question, answer]) => (
                    <details key={question} className={`py-4 border-b last:border-b-0 ${divider}`}>
                      <summary className="font-bold cursor-pointer">{question}</summary>
                      <p className={`text-sm leading-relaxed mt-2 ${muted}`}>{answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
};

export default DrivePage;
