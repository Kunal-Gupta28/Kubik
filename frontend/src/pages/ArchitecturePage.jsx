import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';

const ArchitecturePage = () => {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('diagram'); // 'diagram' | 'events' | 'schemas' | 'challenges'
  const [activeEvent, setActiveEvent] = useState('new-ride');
  const [copied, setCopied] = useState(false);

  const socketEvents = {
    'join': {
      title: '1. Socket Join Handshake',
      direction: 'Client ➔ Server',
      desc: 'Sent immediately when user/captain logs into app to map their MongoDB User ID to active Socket ID.',
      payload: `{
  "userType": "user",
  "userId": "66f4a8e1b23c4d5e6f7a8b9c"
}`
    },
    'new-ride': {
      title: '2. Geospatial Broadcast to Captains',
      direction: 'Server ➔ Captains (2km radius)',
      desc: 'Triggered when user requests ride. Uses MongoDB $geoNear spatial index to query available Captains within 2,000m radius.',
      payload: `{
  "event": "new-ride",
  "data": {
    "_id": "66f4b901a1b2c3d4e5f6a7b8",
    "user": { "fullname": { "firstname": "Kunal", "lastname": "Gupta" } },
    "pickup": "Harphool Vihar, Najafgarh, New Delhi",
    "destination": "DTU - Rohini, Delhi",
    "fare": 165,
    "distance": "14.2 km",
    "duration": "28 mins"
  }
}`
    },
    'ride-confirmed': {
      title: '3. Captain Acceptance & OTP Dispatch',
      direction: 'Server ➔ User Client',
      desc: 'Sent to rider when captain accepts trip. Generates 4-digit security OTP and exposes driver vehicle details.',
      payload: `{
  "event": "ride-confirmed",
  "data": {
    "rideId": "66f4b901a1b2c3d4e5f6a7b8",
    "captain": { "fullname": { "firstname": "Vikram", "lastname": "Singh" }, "plate": "DL-01-AB-1234" },
    "otp": "4921",
    "status": "accepted"
  }
}`
    },
    'ride-start': {
      title: '4. OTP Security Verification & Trip Start',
      direction: 'Server ➔ Both Clients',
      desc: 'Captain enters OTP at pickup location. Server verifies hash and transitions ride status to "ongoing".',
      payload: `{
  "event": "ride-start",
  "data": { "rideId": "66f4b901a1b2c3d4e5f6a7b8", "status": "ongoing", "startTime": "2026-09-14T01:22:00Z" }
}`
    }
  };

  const dbSchemas = [
    {
      name: 'User Schema',
      code: `const userSchema = new mongoose.Schema({
  fullname: {
    firstname: { type: String, required: true, minlength: 3 },
    lastname: { type: String }
  },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  socketId: { type: String }
});`
    },
    {
      name: 'Captain Schema (GeoJSON Spatial Index)',
      code: `const captainSchema = new mongoose.Schema({
  fullname: { firstname: String, lastname: String },
  email: { type: String, required: true, unique: true },
  status: { type: String, enum: ['active', 'inactive'], default: 'inactive' },
  vehicle: {
    color: String,
    plate: String,
    capacity: Number,
    vehicleType: { type: String, enum: ['car', 'auto', 'moto'] }
  },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number] // [longitude, latitude]
  }
});
captainSchema.index({ location: '2dsphere' });`
    },
    {
      name: 'Ride Schema',
      code: `const rideSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
  captain: { type: mongoose.Schema.Types.ObjectId, ref: 'captain' },
  pickup: { type: String, required: true },
  destination: { type: String, required: true },
  fare: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'ongoing', 'completed', 'cancelled'], default: 'pending' },
  duration: String,
  distance: String,
  otp: { type: String, select: false }
});`
    }
  ];

  const handleCopyTechSummary = () => {
    const text = `Kubik Mobility Architecture Showcase:
- Frontend: React 18, Vite, Tailwind CSS, GSAP, Context API
- Backend: Node.js, Express.js, MongoDB (GeoJSON 2dsphere indexing)
- Real-time: Socket.IO bidirectional event pipeline (join, new-ride, ride-confirmed, ride-start)
- Geospatial: Google Maps JS API, Reverse Geocoding, Distance Matrix
- Security: JWT route wrappers, Bcrypt password hashing, Express Validator`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`min-h-screen w-full flex flex-col font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#050505] text-white' : 'bg-[#F8FAFC] text-[#0F172A]'
    }`}>
      {/* Header */}
      <Header activePage="architecture" />

      {/* Hero Section */}
      <section className={`w-full py-14 px-6 md:px-12 lg:px-16 border-b transition-colors ${
        isDarkMode ? 'bg-[#000000] border-zinc-800' : 'bg-white border-slate-200'
      }`}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-4 bg-emerald-500/10 text-[#06C167] border border-emerald-500/20">
              <i className="ri-code-s-slash-line text-base"></i>
              <span>Engineering Recruiter Showcase</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 leading-tight">
              Kubik System Architecture & Specs
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
              Deep dive into full-stack ride-hailing architecture: WebSockets event queues, MongoDB 2dsphere spatial indexing, dynamic theme tokens, and distance matrix engines.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleCopyTechSummary}
              className={`px-6 py-3.5 rounded-2xl font-bold text-sm border flex items-center space-x-2 transition-all ${
                copied 
                  ? 'bg-emerald-500 text-white border-emerald-500' 
                  : (isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800' : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200')
              }`}
            >
              <i className={copied ? 'ri-check-line text-lg' : 'ri-clipboard-line text-lg'}></i>
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Summary for Recruiter'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-6 md:px-12 py-12 w-full flex-1 space-y-10">
        {/* Navigation Tabs */}
        <div className={`flex items-center space-x-2 p-1.5 rounded-2xl border ${
          isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-slate-200/70 border-slate-300/80'
        }`}>
          <button
            onClick={() => setActiveTab('diagram')}
            className={`flex-1 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'diagram'
                ? (isDarkMode ? 'bg-white text-black shadow-md' : 'bg-[#0F172A] text-white shadow-md')
                : (isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
            }`}
          >
            <i className="ri-[#06C167] ri-flow-chart text-lg"></i>
            <span>System Diagram</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`flex-1 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'events'
                ? (isDarkMode ? 'bg-white text-black shadow-md' : 'bg-[#0F172A] text-white shadow-md')
                : (isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
            }`}
          >
            <i className="ri-radar-line text-lg"></i>
            <span>WebSocket Events</span>
          </button>

          <button
            onClick={() => setActiveTab('schemas')}
            className={`flex-1 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'schemas'
                ? (isDarkMode ? 'bg-white text-black shadow-md' : 'bg-[#0F172A] text-white shadow-md')
                : (isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
            }`}
          >
            <i className="ri-database-2-line text-lg"></i>
            <span>MongoDB Models</span>
          </button>

          <button
            onClick={() => setActiveTab('challenges')}
            className={`flex-1 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'challenges'
                ? (isDarkMode ? 'bg-white text-black shadow-md' : 'bg-[#0F172A] text-white shadow-md')
                : (isDarkMode ? 'text-zinc-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
            }`}
          >
            <i className="ri-shield-flash-line text-lg"></i>
            <span>Frontend UX Specs</span>
          </button>
        </div>

        {/* TAB 1: System Diagram */}
        {activeTab === 'diagram' && (
          <div className={`p-8 rounded-3xl border space-y-8 animate-in fade-in duration-300 ${
            isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200 shadow-md'
          }`}>
            <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-zinc-800">
              <div>
                <h3 className="text-2xl font-bold">End-to-End High Level Architecture</h3>
                <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  Bi-directional Socket.IO protocol, Google Maps distance matrix engine, and MongoDB spatial indexing.
                </p>
              </div>
              <span className="text-xs font-bold text-[#06C167] px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                Interactive Flow
              </span>
            </div>

            {/* Architecture Flow Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`p-6 rounded-2xl border space-y-3 ${isDarkMode ? 'bg-[#1A1A1A] border-zinc-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center text-xl font-bold">1</div>
                <h4 className="font-extrabold text-lg">User App Client</h4>
                <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  React 18 + Context API. Captures origin/destination, requests upfront fares via REST, renders Live Tracking maps with Google Maps JS API.
                </p>
              </div>

              <div className={`p-6 rounded-2xl border space-y-3 ${isDarkMode ? 'bg-[#1A1A1A] border-zinc-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-[#06C167] flex items-center justify-center text-xl font-bold">2</div>
                <h4 className="font-extrabold text-lg">Node.js API & Socket Gateway</h4>
                <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  Express.js + Socket.IO. Handles JWT authentication, calculates distance matrix, manages socket connection registries, and executes $geoNear queries.
                </p>
              </div>

              <div className={`p-6 rounded-2xl border space-y-3 ${isDarkMode ? 'bg-[#1A1A1A] border-zinc-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center text-xl font-bold">3</div>
                <h4 className="font-extrabold text-lg">Captain Partner App</h4>
                <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                  Receives instant trip modals via WebSockets, verifies rider 4-digit OTP, updates location coordinates continuously, completes rides.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WebSocket Events */}
        {activeTab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-300">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Select Socket Event</span>
              {Object.keys(socketEvents).map((evtKey) => (
                <button
                  key={evtKey}
                  onClick={() => setActiveEvent(evtKey)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    activeEvent === evtKey
                      ? (isDarkMode ? 'bg-zinc-800 border-white text-white shadow-md' : 'bg-white border-[#0F172A] text-[#0F172A] shadow-md ring-2 ring-[#0F172A]')
                      : (isDarkMode ? 'bg-[#121212] border-zinc-800 text-zinc-400' : 'bg-white border-slate-200 text-slate-600')
                  }`}
                >
                  <div className="font-bold text-sm mb-1">{socketEvents[evtKey].title}</div>
                  <span className="text-[10px] font-bold text-[#06C167] uppercase">{socketEvents[evtKey].direction}</span>
                </button>
              ))}
            </div>

            <div className={`lg:col-span-2 p-8 rounded-3xl border space-y-4 ${
              isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200 shadow-md'
            }`}>
              <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-zinc-800">
                <h3 className="text-xl font-bold">{socketEvents[activeEvent].title}</h3>
                <span className="text-xs font-mono font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  {socketEvents[activeEvent].direction}
                </span>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                {socketEvents[activeEvent].desc}
              </p>
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold uppercase text-slate-400">Event Payload (JSON)</span>
                <pre className={`p-4 rounded-2xl text-xs font-mono overflow-x-auto border ${
                  isDarkMode ? 'bg-[#0A0A0A] border-zinc-800 text-emerald-400' : 'bg-slate-900 text-emerald-300 border-slate-800'
                }`}>
                  <code>{socketEvents[activeEvent].payload}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MongoDB Models */}
        {activeTab === 'schemas' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {dbSchemas.map((schema, idx) => (
              <div
                key={idx}
                className={`p-6 sm:p-8 rounded-3xl border space-y-4 ${
                  isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200 shadow-md'
                }`}
              >
                <h3 className="text-xl font-bold flex items-center space-x-2">
                  <i className="ri-database-2-line text-[#06C167]"></i>
                  <span>{schema.name}</span>
                </h3>
                <pre className={`p-5 rounded-2xl text-xs font-mono overflow-x-auto border ${
                  isDarkMode ? 'bg-[#0A0A0A] border-zinc-800 text-blue-300' : 'bg-slate-900 text-blue-300 border-slate-800'
                }`}>
                  <code>{schema.code}</code>
                </pre>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: Frontend UX Specs */}
        {activeTab === 'challenges' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
            <div className={`p-6 rounded-3xl border space-y-3 ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <i className="ri-pantone-line text-2xl text-[#06C167]"></i>
              <h4 className="font-bold text-lg">Slate & Emerald Design System</h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                Custom curated HSL color tokens (`#F8FAFC` slate light mode, `#050505` pitch dark mode, `#06C167` electric emerald accent) providing smooth 60fps transitions without eye strain.
              </p>
            </div>

            <div className={`p-6 rounded-3xl border space-y-3 ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <i className="ri-aspect-ratio-line text-2xl text-blue-500"></i>
              <h4 className="font-bold text-lg">Dynamic Viewport Standards</h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                Uses modern CSS units (`dvh`, `svh`) combined with strict `w-full max-w-full overflow-x-hidden` rules, eliminating all horizontal scrollbar glitches across iOS Safari and Android Chrome.
              </p>
            </div>

            <div className={`p-6 rounded-3xl border space-y-3 ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <i className="ri-[#06C167] ri-layout-line text-2xl text-amber-500"></i>
              <h4 className="font-bold text-lg">Floating Overlay Dropdowns</h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                Location autocomplete panels position absolutely (`absolute top-full z-50 backdrop-blur-xl`), preserving fixed parent form heights during active focus states.
              </p>
            </div>

            <div className={`p-6 rounded-3xl border space-y-3 ${isDarkMode ? 'bg-[#121212] border-zinc-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <i className="ri-shield-user-line text-2xl text-purple-500"></i>
              <h4 className="font-bold text-lg">Role Access Guards</h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-slate-600'}`}>
                &lt;UserProtectorWrapper&gt; and &lt;CaptainProtectWrapper&gt; validate JWT tokens in localStorage before rendering protected riding screens, auto-redirecting unauthenticated requests.
              </p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ArchitecturePage;
