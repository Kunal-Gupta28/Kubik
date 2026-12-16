import PropTypes from 'prop-types';
import { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play, Route } from 'lucide-react';

import { advanceTraffic, createTraffic, crossings, pedestrians, riderPosition, signalColor, traffic, trips, walkerPositions } from './cityTraffic';

// Each lot ends before the sidewalk. The last number selects a rooftop tile.
const blocks = [
  [-30, 105, 130, 56, 0], [103, 105, 138, 56, 2], [244, 105, 141, 56, 1],
  [505, 105, 110, 56, 3], [725, 105, 100, 56, 5], [828, 105, 100, 56, 0],
  [-40, 275, 134, 66, 3], [97, 275, 156, 66, 5], [256, 275, 138, 66, 0],
  [505, 275, 106, 66, 4], [728, 275, 105, 66, 2], [836, 275, 108, 66, 1],
  [-45, 455, 155, 120, 2], [113, 455, 150, 120, 1], [266, 455, 128, 120, 3],
  [505, 455, 110, 120, 5], [725, 455, 180, 120, 0],
];

// Tight source rectangles in the 1536 × 1024 atlas and map-space dimensions.
const sprites = [
  ['car', 40, 134, 444, 250, 50, 28],
  ['auto', 564, 126, 414, 258, 42, 26],
  ['truck', 1044, 139, 458, 242, 68, 30],
  ['bike', 46, 628, 436, 258, 32, 18],
  ['cycle', 550, 643, 440, 232, 31, 16],
];
const roads = 'M0 60H900 M0 220H900 M0 400H900 M450 0V560 M670 0V560';

const shirts = ['#d56548', '#438fae', '#e5bb61', '#588472', '#9385ca', '#ece4ce'];
const skin = ['#b87249', '#e2a779', '#945737'];

// Local forward direction is +X. Each arm swings with the opposite shoe.
function pedestrian(index, shirt = shirts[index % shirts.length]) {
  const tone = skin[index % skin.length];
  return (
    <g fill={shirt} strokeLinecap="round">
      {[-1, 1].map(side => (
        <g key={side}>
          <g data-step={side}>
            <rect x="-3" y={side * 2 - 1.2} width="5" height="2.4" rx="1" fill="#242936" />
            <rect x="0" y={side * 2 - 1.1} width="3" height="2.2" rx="1" fill="#faf7ee" />
          </g>
          <g data-step={-side}>
            <path d={`M-1 ${side * 4}l2 ${side * 1.5}h2`} fill="none" stroke={tone} strokeWidth="2" />
            <ellipse cy={side * 5} rx="2.6" ry="1.6" />
          </g>
        </g>
      ))}
      <rect x="-4" y="-5" width="7" height="10" rx="3.4" />
      {index % 3 === 0 && <rect x="-5" y="-3.6" width="3" height="7.2" rx="1.4" fill="#303844" />}
      <circle cx="2" r="3.4" fill={tone} />
      <circle cx=".9" r="3.4" fill={index % 4 === 0 ? '#57372a' : '#211c1b'} />
      <ellipse cy="-1" rx="1.8" ry="1.25" fill="#fff" opacity=".16" />
    </g>
  );
}

function bindWalker(element) {
  const limbs = [...element.querySelectorAll('[data-step]')];
  return ({ x, y, heading, stride }) => {
    element.setAttribute('transform', `translate(${x} ${y}) rotate(${heading})`);
    limbs.forEach(limb => limb.setAttribute('transform', `translate(${limb.dataset.step * stride * 3.2} 0)`));
  };
}

function CityMapHero({ isDarkMode, recovery = false }) {
  const cityImage = isDarkMode ? '/images/city-blocks.webp' : '/images/city-blocks-day.webp';
  const scene = useRef(null);
  const uniqueId = useId().replaceAll(':', '');
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const simulation = useRef(null);
  if (!simulation.current) {
    simulation.current = createTraffic();
    advanceTraffic(simulation.current, 5);
  }

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(scene.current);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const root = scene.current;
    const actors = trips.map((trip) => {
      const group = root.querySelector(`[data-trip="${trip.id}"]`);
      return { ...trip, moveRider: bindWalker(group.querySelector('[data-rider]')), car: group.querySelector('[data-car]'), riderEl: group.querySelector('[data-rider]'), booking: group.querySelector('[data-booking]'), labelEl: group.querySelector('[data-label]'), ring: group.querySelector('[data-ring]') };
    });
    const passingCars = traffic.map((_, index) => root.querySelector(`[data-traffic="${index}"] g`));
    const walkers = [...root.querySelectorAll('[data-pedestrian]')].map(bindWalker);
    const lights = [...root.querySelectorAll('[data-light]')];
    const walkLights = [...root.querySelectorAll('[data-walk-light]')];
    const signalLabel = root.querySelector('[data-signal-label]');
    // Reduced motion gets a safe static snapshot without changing live progress.
    const state = reducedMotion ? createTraffic() : simulation.current;
    if (reducedMotion) advanceTraffic(state, 6.8);
    function paint() {
      lights.forEach((light) => {
        const active = signalColor(state, light.dataset.axis) === light.dataset.light;
        light.setAttribute('fill', active ? { red: '#fb5b5b', amber: '#fbbf24', green: '#34d399' }[light.dataset.light] : '#303035');
      });
      walkLights.forEach((light) => light.setAttribute('fill', state.signal.phase === 'walk' ? '#34d399' : '#fb5b5b'));
      signalLabel.textContent = state.signal.phase === 'walk' ? 'WALK · Pedestrians crossing' : state.signal.phase === 'clear' ? 'Clearing the crossing' : 'Signals on · Pedestrians wait';
      state.cars.forEach((car, index) => {
        const element = index < actors.length ? actors[index].car : passingCars[index - actors.length];
        const { x, y, angle, visible } = car.position;
        element.setAttribute('transform', `translate(${x} ${y}) rotate(${angle * 180 / Math.PI})`);
        element.style.opacity = visible ? '1' : '0';
        element.style.setProperty('--brake-color', car.braking ? '#ff655d' : '#85382f');
      });
      walkerPositions(state).forEach((person, index) => {
        walkers[index](person);
      });
      actors.forEach((actor, index) => {
        const t = state.cars[index].time;
        const approaching = t >= 2 && t < 7;
        const boarding = t >= 7 && t < 9;
        const leaving = t >= 9 && t < 16;
        const waiting = t >= 0 && t < 7;

        const person = riderPosition(state.cars[index], actor);
        actor.moveRider(person);
        actor.riderEl.style.opacity = person.visible ? `${person.opacity}` : '0';
        actor.booking.style.opacity = t >= 0 && t < 10.8 ? '1' : '0';
        const label = reducedMotion ? 'Your cab is nearby' : boarding ? 'Your cab is here!' : leaving ? 'Picked up ✓' : approaching ? 'Captain on the way' : 'Finding a captain…';
        if (actor.labelEl.textContent !== label) actor.labelEl.textContent = label;
        actor.ring.style.opacity = waiting ? `${0.45 + Math.sin(t * 3) * 0.25}` : '0';
        actor.ring.setAttribute('r', reducedMotion ? '23' : `${22 + Math.sin(t * 3) * 3}`);
      });
    }
    paint();
    if (paused || !inView || !pageVisible || reducedMotion) return;
    let frame;
    let last;
    function tick(now) {
      if (last !== undefined) advanceTraffic(state, Math.min((now - last) / 1000, 0.1));
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, inView, pageVisible, reducedMotion]);

  return (
    <div ref={scene} className="city-map-hero" data-theme={isDarkMode ? 'dark' : 'light'}>
      <div className="city-map-hero__topline">
        <span className="city-map-hero__eyebrow"><span /> A CITY IN MOTION</span>
        {!reducedMotion && <button type="button" className="city-map-hero__pause" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Play city animation' : 'Pause city animation'} aria-pressed={paused}>{paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}</button>}
      </div>
      <svg className="city-map-hero__map" viewBox="0 0 900 560" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Animated overhead city map: people request rides outside a café and a park, cabs, autos, motorbikes, bicycles and trucks obey traffic lights and yield to people at zebra crossings; two cabs stop for pickups.">
        <defs>
          <filter id={`${uniqueId}-shadow`} x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="1" dy="2" stdDeviation="1.6" floodOpacity=".75" /></filter>
          <linearGradient id={`${uniqueId}-beam`}><stop stopColor="#fff4d6" stopOpacity=".28" /><stop offset="1" stopColor="#fff4d6" stopOpacity="0" /></linearGradient>
          <radialGradient id={`${uniqueId}-lamp`}><stop stopColor="#ffd690" stopOpacity=".32" /><stop offset="1" stopColor="#ffc274" stopOpacity="0" /></radialGradient>
          <pattern id={`${uniqueId}-paving`} width="8" height="6" patternUnits="userSpaceOnUse">
            <rect width="8" height="6" fill={isDarkMode ? '#505158' : '#dbd8d2'} />
            <path d="M0 0H8M0 3H8M4 0V3M0 3V6" stroke={isDarkMode ? '#292930' : '#aaa7a2'} strokeWidth=".55" />
          </pattern>
          <pattern id={`${uniqueId}-asphalt`} width="39" height="41" patternUnits="userSpaceOnUse">
            {Array.from({ length: 96 }, (_, i) => <circle key={i} cx={i * 37.8 % 39} cy={i * i * 1.7 % 41} r=".44" fill="#ccc" opacity=".1" />)}
          </pattern>
          {sprites.map(([type, sx, sy, sw, sh, w, h]) => <g key={type} id={`${uniqueId}-${type}`}>
            {isDarkMode && type !== 'cycle' && <path transform={`translate(${w / 2 - 2} 0)`} d="M0 -6L48 -17V17L0 6Z" fill={`url(#${uniqueId}-beam)`} />}
            <svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={`${sx} ${sy} ${sw} ${sh}`} preserveAspectRatio="none" overflow="hidden">
              <image href="/images/city-traffic.webp" width="1536" height="1024" />
            </svg>
            {['car', 'auto', 'truck'].includes(type) && <path transform={`translate(${2 - w / 2} 0)`} d="M0 -8v3 M0 5v3" stroke="var(--brake-color, #85382f)" strokeWidth="2" strokeLinecap="round" />}
          </g>)}
        </defs>
        <rect width="900" height="560" fill={`url(#${uniqueId}-paving)`} />
        <path d={roads} stroke="#999692" strokeWidth="78" fill="none" />
        <path d={roads} stroke={isDarkMode ? '#111318' : '#555f6b'} strokeWidth="76" fill="none" />
        <path d={roads} stroke={isDarkMode ? '#22252b' : '#737d88'} strokeWidth="70" fill="none" />
        <path d={roads} stroke={`url(#${uniqueId}-asphalt)`} strokeWidth="74" fill="none" />
        <path d="M0 60H408M492 60H628M712 60H900 M0 220H408M492 220H628M712 220H900 M0 400H408M492 400H628M712 400H900 M450 102V178M450 262V358M450 442V560 M670 102V178M670 262V358M670 442V560" stroke="#ddd" opacity=".42" strokeWidth="1.3" strokeDasharray="12 10" fill="none" />
        {crossings.map(({ x, y }) => <g key={`${x}-${y}`} fill={isDarkMode ? '#c4c4cd' : '#ffffff'} opacity=".55">
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={x - 38 + i * 8} y={y - 6} width="4" height="12" rx="1" />)}
        </g>)}
        {[450, 670].flatMap((x) => [220, 400].map((y) => <g key={`${x}-${y}`} stroke={isDarkMode ? "#a1a1aa" : "#fff"} strokeWidth="2" opacity=".55">
          <path d={`M${x - 82} ${y - 32}v28 M${x + 82} ${y + 4}v28 M${x - 32} ${y + 82}h28 M${x + 4} ${y - 82}h28`} />
        </g>))}
        {blocks.map(([x, y, width, height, tile]) => <g key={`${x}-${y}`}>
          <rect x={x + 2} y={y + 3} width={width} height={height} fill="#101216" opacity={isDarkMode ? .65 : .28} />
          <svg x={x} y={y} width={width} height={height} overflow="hidden"
            viewBox={`${tile % 3 * 512 + 4} ${Math.floor(tile / 3) * 512 + 4} 504 504`} preserveAspectRatio="xMidYMid slice">
            <image href={cityImage} width="1536" height="1024" />
          </svg>
        </g>)}
        {isDarkMode && [101, 178, 262, 358, 442].flatMap((y) => [48, 158, 282, 392, 510, 610, 730, 855].map((x) =>
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <circle r="31" fill={`url(#${uniqueId}-lamp)`} />
            <circle r="2.2" fill="#241e18" /><circle r="1.35" fill="#ffdfaa" />
          </g>))}
        <g filter={`url(#${uniqueId}-shadow)`}>
          {[...pedestrians, ...crossings].map((_, index) => (
            <g key={index} data-pedestrian>{pedestrian(index)}</g>
          ))}
        </g>
        {traffic.map((car, index) => <g key={index} data-traffic={index}>
          <path d={car.path} fill="none" stroke="none" />
          <g filter={`url(#${uniqueId}-shadow)`}><use href={`#${uniqueId}-${car.type}`} /></g>
        </g>)}
        {[[450, 220], [670, 400]].map(([x, y]) => <g key={`signal-${x}-${y}`}>
          {['horizontal', 'vertical'].map((axis, index) => <g key={axis} transform={`translate(${x + (index ? 85 : -88)} ${y - 80})`}>
            <rect x="-17" y="-8" width="34" height="16" rx="5" fill="#09090b" stroke={isDarkMode ? '#71717a' : '#f1f5f9'} />
            {['red', 'amber', 'green'].map((color, n) => <circle key={color} data-light={color} data-axis={axis} cx={-10 + n * 10} r="3.4" fill="#303035" />)}
            <text y="-12" textAnchor="middle" fill="#a1a1aa" fontSize="6">{index ? '↕' : '↔'}</text>
          </g>)}
          <g transform={`translate(${x + 63} ${y - 104})`}>
            <rect x="-6" y="-10" width="12" height="20" rx="3" fill="#09090b" stroke="#52525b" />
            <path data-walk-light d="M-2 -6h4v4h-4z M-3 0h6v3H1v5h-2V3h-2z" fill="#fb5b5b" />
          </g>
        </g>)}
        <text x="80" y="244" fill={isDarkMode ? '#71717a' : '#f1f5f9'} fontSize="8" letterSpacing="3">KUBIK AVENUE</text>
        <text x="738" y="423" fill={isDarkMode ? '#71717a' : '#f1f5f9'} fontSize="8" letterSpacing="3">PARK STREET</text>
        {trips.map((trip) => <g key={trip.id} data-trip={trip.id}>
          <path data-approach d={trip.start} fill="none" stroke="none" />
          <path data-departure d={trip.end} fill="none" stroke="none" />
          <circle data-ring cx={trip.rider[0]} cy={trip.rider[1]} r="23" fill="none" stroke={isDarkMode ? trip.color : '#0f766e'} strokeWidth="1.5" />
          <g data-rider filter={`url(#${uniqueId}-shadow)`}>{pedestrian(0, trip.color)}</g>
          <g data-car opacity="0" filter={`url(#${uniqueId}-shadow)`}><use href={`#${uniqueId}-car`} /></g>
          <g data-booking transform={`translate(${trip.rider[0] - 78} ${trip.rider[1] - 76})`}>
            <rect width="156" height="48" rx="12" fill={isDarkMode ? '#18181b' : '#ffffff'} stroke={isDarkMode ? '#3f3f46' : '#cbd5e1'} filter={`url(#${uniqueId}-shadow)`} />
            <path d="M71 47l7 8 7-8" fill={isDarkMode ? '#18181b' : '#ffffff'} />
            <circle cx="16" cy="16" r="4" fill="#06c167" />
            <text data-label x="27" y="20" fill={isDarkMode ? '#fafafa' : '#0f172a'} fontSize="10.5" fontWeight="750">Finding a captain…</text>
            <text x="15" y="35" fill={isDarkMode ? "#d4d4d8" : "#475569"} fontSize="9">{trip.label}</text>
          </g>
        </g>)}
      </svg>
      <div className="city-map-hero__vignette" />
      <div className="city-map-hero__copy">
        <div className="city-map-hero__metadata"><span><Route size={12} aria-hidden="true" /> {isDarkMode ? 'FROM YOUR CORNER TO EVERYWHERE' : 'CITY TRAFFIC'}</span><span className="city-map-hero__demo" data-signal-label>Signals on · Pedestrians wait</span></div>
        <h2>{recovery ? "The city keeps moving." : "Your city. Your ride."}<br /><span>{recovery ? "Let’s find your way." : "Connected in a moment."}</span></h2>
        <p>{recovery ? "Your next journey is just around the corner." : "A few taps. A nearby captain. And you’re on your way."}</p>
      </div>
    </div>
  );
}

CityMapHero.propTypes = { isDarkMode: PropTypes.bool.isRequired, recovery: PropTypes.bool };

export default CityMapHero;
