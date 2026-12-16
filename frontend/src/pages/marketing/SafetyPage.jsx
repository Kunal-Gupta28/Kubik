import HighlightedTitle from "../../components/common/HighlightedTitle";
import FeatureCard from "../../components/marketing/FeatureCard";
import { useTheme } from "../../context/ThemeContext";
import PageShell from "../../components/layout/PageShell";
import { mutedText } from "../../lib/theme";
import Eyebrow from "../../components/marketing/Eyebrow";
import { AlertTriangle, Check, CreditCard, History, Key, Lock, MapPin, ShieldAlert, UserSearch } from "lucide-react";

const PILLARS = [
  {
    title: "OTP before the trip starts",
    desc: "The rider gets a 6 digit OTP. The trip can start only after the captain enters it, so both sides know they have met the right person.",
    icon: Lock,
  },
  {
    title: "Know your captain",
    desc: "Once a captain accepts, the rider sees their name, vehicle colour, vehicle type and number plate before getting in.",
    icon: UserSearch,
  },
  {
    title: "Live map",
    desc: "The map shows the pickup, the drop and the route of the trip, so you can follow where you are going.",
    icon: MapPin,
  },
  {
    title: "Ride history",
    desc: "Past trips stay in your account with their route, fare and date, useful when you need to look one up.",
    icon: History,
  },
];

const STAGES = [
  {
    title: "Before the ride",
    points: [
      "Check that pickup and drop are correct before you book.",
      "Match the number plate and vehicle colour with what your screen shows.",
      "Share the OTP only after you are sure it is your captain.",
    ],
  },
  {
    title: "During the ride",
    points: [
      "Keep an eye on the route on the map.",
      "Wear a seat belt in a car, and a helmet on a bike.",
      "Tell someone you trust where you are going and when you expect to reach.",
    ],
  },
  {
    title: "After the ride",
    points: [
      "Check that you have all your belongings.",
      "Compare the amount you pay with the fare shown when you booked.",
      "Log out if you used a shared phone or computer.",
    ],
  },
];

const CAPTAIN_TIPS = [
  "Start a trip only with the OTP given by the rider in front of you.",
  "Keep your vehicle details and number plate up to date in your profile.",
  "Stop somewhere safe before you look at a new request or your screen.",
  "Decline a request if you do not feel safe taking it.",
];

const SECURITY = [
  [Key, "Passwords", "Passwords are stored in hashed form, never as plain text."],
  [ShieldAlert, "Sign in", "Your sign-in is kept in a cookie that page scripts cannot read, and it ends after one day."],
  [CreditCard, "Payments", "Online payments go through Razorpay, and each one is verified on the server."],
];

const SafetyPage = () => {
  const { isDarkMode } = useTheme();
  const card = isDarkMode ? "bg-[#090A0C] border-zinc-800/80" : "bg-white border-slate-200 shadow-sm";
  const muted = mutedText(isDarkMode);
  const heading = "text-2xl sm:text-3xl font-black tracking-tight mb-6";

  const list = (points) => (
    <ul className={`space-y-3 text-sm leading-relaxed ${muted}`}>
      {points.map((point) => (
        <li key={point} className="flex gap-2">
          <Check className="text-amber-500" size={18} />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <PageShell activePage="safety">
      <main className="w-full px-6 md:px-12 lg:px-16 py-16 space-y-20">
        <div className="text-center max-w-2xl mx-auto">
          <Eyebrow>Safety Standards</Eyebrow>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
            <HighlightedTitle phrase="Safety">Your Safety Drives Us</HighlightedTitle>
          </h1>
          <p className={`text-base sm:text-lg ${muted}`}>
            What Kubik does to keep a trip safe, and what riders and captains can do on their side.
          </p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PILLARS.map((pillar) => (
            <FeatureCard key={pillar.title} {...pillar} />
          ))}
        </section>

        <section>
          <h2 className={heading}>Safety tips for riders</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STAGES.map((stage) => (
              <div key={stage.title} className={`p-6 rounded-3xl border ${card}`}>
                <h3 className="text-lg font-bold mb-4">{stage.title}</h3>
                {list(stage.points)}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={heading}>Safety tips for captains</h2>
          <div className={`p-6 rounded-3xl border ${card}`}>{list(CAPTAIN_TIPS)}</div>
        </section>

        <section>
          <h2 className={heading}>Your account and payments</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SECURITY.map(([Icon, title, text]) => (
              <div key={title} className={`p-6 rounded-3xl border ${card}`}>
                <Icon size={22} className="text-amber-500" />
                <h3 className="text-lg font-bold mt-3 mb-1">{title}</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`p-6 sm:p-8 rounded-3xl border text-center ${card}`}>
          <AlertTriangle className="text-red-500" size={30} />
          <h2 className="text-2xl font-black tracking-tight mt-2 mb-2">In an emergency</h2>
          <p className={`max-w-xl mx-auto ${muted}`}>
            Call <a href="tel:112" className="font-bold text-red-500 underline">112</a>, India's emergency number.
            Kubik does not have its own emergency response team, so do not wait on the app for help.
          </p>
        </section>
      </main>
    </PageShell>
  );
};

export default SafetyPage;
