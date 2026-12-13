// Shared lane geometry and traffic simulation. All positions are SVG map units.
export const trips = [
  { id: 'cafe', start: 'M -60 202 H 402 Q 432 202 432 172 V 145', end: 'M 432 145 V 72 Q 432 42 462 42 H 960', rider: [394, 145], pickup: [432, 145], delay: 0, label: 'Outside the café', color: '#bdadf4' },
  { id: 'park', start: 'M 960 418 H 682 Q 652 418 652 388 V 305', end: 'M 652 305 V 268 Q 652 238 622 238 H -60', rider: [614, 305], pickup: [652, 305], delay: 11, label: 'By the city park', color: '#a6d6bc' },
];
export const traffic = [
  { type: 'car', path: 'M -60 42 H 960', duration: 23, offset: 0.15 },
  { type: 'auto', path: 'M 960 238 H -60', duration: 27, offset: 0.35 },
  { type: 'truck', path: 'M -60 382 H 960', duration: 25, offset: 0.7 },
  { type: 'bike', path: 'M 688 -60 V 620', duration: 21, offset: 0.4 },
  { type: 'cycle', path: 'M 432 620 V -60', duration: 34, offset: 0.8 },
];
const junctions = [450, 670].flatMap((x) => [60, 220, 400].map((y) => ({ x, y })));

export const vehicleSizes = { car: [25, 14], auto: [21, 13], truck: [34, 15], bike: [17, 9], cycle: [17, 8] };
export const crossings = [
  { x: 450, y: 168 }, { x: 670, y: 168 },
  { x: 450, y: 348 }, { x: 670, y: 348 },
];
// Sidewalk segments are separated from one another and from the crossing queues.
export const pedestrians = [
  [72, 174, 54, 0], [201, 174, 49, 0], [307, 174, 32, 0],
  [560, 174, 5, 0], [826, 174, 48, 0], [808, 267, 63, 0],
  [76, 267, 55, 0], [211, 267, 53, 0], [329, 267, 45, 0],
  [496, 304, 0, 20], [560, 267, 43, 0], [719, 304, 0, 20],
  [147, 355, 46, 0], [49, 355, 26, 0], [249, 355, 31, 0],
  [324, 355, 18, 0], [825, 355, 45, 0], [222, 446, 72, 0],
];
export function walkerPositions(state) {
  const walking = pedestrians.map(([x, y, dx, dy], index) => {
    const reach = dx || dy;
    const duration = 2 * reach / (11 + index % 5);
    const leg = duration + 1.2;
    const time = (state.elapsed + index * 3.73) % (2 * leg);
    const reverse = time >= leg;
    const local = time % leg;
    const distance = Math.min(local / duration, 1) * 2 * reach;
    const offset = (distance / reach - 1) * (reverse ? -1 : 1);
    const turn = Math.max(0, (local - duration - .3) / .9);
    const heading = (dy ? 90 : 0) + (reverse ? 180 : 0) + 180 * turn;
    return { x: x + dx * offset, y: y + dy * offset, heading, stride: Math.sin(distance * .63) * Math.min(1, distance / 3, (2 * reach - distance) / 3),
      angle: 0, halfLength: 12, halfWidth: 9, visible: true };
  });
  const { phase, time, walkSide } = state.signal;
  return [...walking, ...crossings.map(({ x, y }, i) => {
    const progress = phase === 'walk' ? Math.min(1, Math.max(0, (time - i * .25) / (6.5 - i * .24))) : 0;
    const reverse = Boolean(walkSide) !== Boolean(i % 2);
    const turn = Math.max(0, (progress - .96) / .04);
    return { x: x + (reverse ? 1 : -1) * (80 - 160 * progress), y,
      heading: (reverse ? 180 : 0) + turn * 180, stride: Math.sin(progress * Math.PI * 20),
      angle: 0, halfLength: 12, halfWidth: 9, visible: true };
  })];
}
export function riderPosition(car, trip) {
  const t = car.time;
  const walk = t >= 7 ? Math.min(1, (t - 7) / 1.4) : 0;
  // Board at the passenger-side door; never walk through the car body.
  const doorX = trip.pickup[0] - 29;
  return { heading: 0, stride: Math.sin(walk * 2 * Math.PI), x: trip.rider[0] + (doorX - trip.rider[0]) * walk, y: trip.rider[1], angle: 0, halfLength: 13, halfWidth: 10, visible: t >= 0 && t < 8.4, opacity: t < 7 ? 1 : Math.max(0, 1 - Math.max(0, (walk - .65) / .35)) };
}
export function signalColor(state, axis) {
  const { phase, direction } = state.signal;
  if (direction !== axis || phase === 'clear' || phase === 'walk') return 'red';
  return phase === 'green' ? 'green' : 'amber';
}
function updateSignal(state, dt) {
  const signal = state.signal;
  signal.time += dt;
  if (signal.phase === 'green' && signal.time >= 10) { signal.phase = 'amber'; signal.time = 0; }
  else if (signal.phase === 'amber' && signal.time >= 2) { signal.phase = 'clear'; signal.time = 0; }
  else if (signal.phase === 'clear' && signal.time >= 1 && state.locks.every((owner, index) => junctions[index].y === 60 || owner === null) && !state.cars.some((car) => crossings.some(({ x, y }) => overlaps(car.position, { x, y, angle: 0, halfLength: 92, halfWidth: 9, visible: true }, 2)))) { signal.phase = 'walk'; signal.time = 0; }
  else if (signal.phase === 'walk' && signal.time >= 8) {
    signal.walkSide = 1 - signal.walkSide;
    signal.direction = signal.direction === 'horizontal' ? 'vertical' : 'horizontal';
    signal.phase = 'green'; signal.time = 0;
  }
}

// Sample our M/H/V/Q routes once, outside the animation loop. This also makes
// the same geometry available to regression tests without a browser SVG engine.
function route(path) {
  const tokens = path.match(/[MHVQ]|-?\d+(?:\.\d+)?/g);
  const points = [];
  let x = 0;
  let y = 0;
  for (let i = 0; i < tokens.length;) {
    const command = tokens[i++];
    if (command === 'M') { x = +tokens[i++]; y = +tokens[i++]; points.push({ x, y }); }
    if (command === 'H') { x = +tokens[i++]; points.push({ x, y }); }
    if (command === 'V') { y = +tokens[i++]; points.push({ x, y }); }
    if (command === 'Q') {
      const cx = +tokens[i++]; const cy = +tokens[i++];
      const ex = +tokens[i++]; const ey = +tokens[i++];
      for (let n = 1; n <= 80; n++) {
        const t = n / 80; const u = 1 - t;
        points.push({ x: u * u * x + 2 * u * t * cx + t * t * ex, y: u * u * y + 2 * u * t * cy + t * t * ey });
      }
      x = ex; y = ey;
    }
  }
  let length = 0;
  const segments = points.slice(1).map((end, index) => {
    const start = points[index];
    const size = Math.hypot(end.x - start.x, end.y - start.y);
    const segment = { start, end, from: length, size, angle: Math.atan2(end.y - start.y, end.x - start.x) };
    length += size;
    return segment;
  });
  return (progress) => {
    const distance = Math.max(0, Math.min(1, progress)) * length;
    const segment = segments.find((item) => distance <= item.from + item.size) || segments.at(-1);
    const t = (distance - segment.from) / segment.size;
    return { x: segment.start.x + (segment.end.x - segment.start.x) * t, y: segment.start.y + (segment.end.y - segment.start.y) * t, angle: segment.angle, visible: true };
  };
}
function pose(car, time) {
  if (time < 0) return { ...car.approach(0), visible: false };
  if (car.kind === 'traffic') return car.approach(time / car.cycle);
  if (time < 9) {
    const p = Math.max(0, Math.min(1, (time - 2) / 5));
    return car.approach(1 - (1 - p) ** 2);
  }
  const p = Math.max(0, Math.min(1, (time - 9) / 7));
  return { ...car.departure(p * p * (3 - 2 * p)), visible: time < 16 };
}
function inside(point, junction) {
  // Stop far enough back that the whole 50×28 cab clears crossing traffic.
  return point.visible && Math.abs(point.x - junction.x) < 80 && Math.abs(point.y - junction.y) < 80;
}
export function overlaps(a, b, gap = 3) {
  if (!a.visible || !b.visible) return false;
  const extent = (p) => ({ x: Math.abs(Math.cos(p.angle)) * (p.halfLength ?? 25) + Math.abs(Math.sin(p.angle)) * (p.halfWidth ?? 14), y: Math.abs(Math.sin(p.angle)) * (p.halfLength ?? 25) + Math.abs(Math.cos(p.angle)) * (p.halfWidth ?? 14) });
  const ea = extent(a); const eb = extent(b);
  return Math.abs(a.x - b.x) < ea.x + eb.x + gap && Math.abs(a.y - b.y) < ea.y + eb.y + gap;
}
export function createTraffic() {
  const cars = [
    ...trips.map((trip) => ({ id: trip.id, type: 'car', kind: 'trip', time: -trip.delay, cycle: 22, approach: route(trip.start), departure: route(trip.end), completed: 0, rate: 0, braking: false })),
    ...traffic.map((car, index) => ({ id: `traffic-${index}`, type: car.type, kind: 'traffic', time: -car.offset * 12, cycle: car.duration, approach: route(car.path), completed: 0, rate: 0, braking: false })),
  ];
  cars.forEach((car) => { car.position = sizedPose(car, car.time); });
  return { cars, locks: junctions.map(() => null), elapsed: 0, signal: { phase: 'green', direction: 'horizontal', time: 0, walkSide: 0 } };
}
function sizedPose(car, time) {
  const [halfLength, halfWidth] = vehicleSizes[car.type];
  return { ...pose(car, time), halfLength, halfWidth };
}
export function advanceTraffic(state, duration) {
  // Small substeps prevent skipped intersections after a slow frame.
  for (let remaining = duration; remaining > 1e-8;) {
    const dt = Math.min(remaining, 1 / 60);
    remaining -= dt;
    state.elapsed += dt;
    state.locks.forEach((owner, index) => {
      if (owner !== null && !inside(state.cars[owner].position, junctions[index])) state.locks[index] = null;
    });
    updateSignal(state, dt);
    const people = [...walkerPositions(state), ...trips.map((trip, index) => riderPosition(state.cars[index], trip))];
    state.cars.forEach((car, index) => {
      const forbidden = (point) => {
        const zones = junctions.map((junction, i) => inside(point, junction) ? i : -1).filter((i) => i !== -1);
        const axis = Math.abs(Math.cos(point.angle)) > .7 ? 'horizontal' : 'vertical';
        return zones.some((i) => junctions[i].y !== 60 && state.locks[i] !== index && signalColor(state, axis) !== 'green')
          || zones.some((i) => state.locks[i] !== null && state.locks[i] !== index)
          || people.some((person) => overlaps(point, person, 2))
          || state.cars.some((other, i) => i !== index && overlaps(point, other.position));
      };
      // Anticipate queues and stop lines; the exact guard still prevents collisions.
      let targetRate = 1;
      for (const ahead of [.2, .45, .75]) {
        if (car.time + ahead >= car.cycle) break;
        if (forbidden(sizedPose(car, car.time + ahead))) {
          targetRate = Math.max(.08, (ahead - .15) / .6);
          break;
        }
      }
      car.braking = targetRate < car.rate;
      car.rate += Math.max(-dt * 2.5, Math.min(dt * .9, targetRate - car.rate));
      let nextTime = car.time + dt * car.rate;
      const wraps = nextTime >= car.cycle;
      if (wraps) nextTime -= car.cycle;
      const next = sizedPose(car, nextTime);
      if (forbidden(next)) { car.rate = 0; car.braking = true; return; }
      const entering = junctions.map((junction, i) => inside(next, junction) ? i : -1).filter((i) => i !== -1);
      entering.forEach((i) => { state.locks[i] = index; });
      car.time = nextTime;
      car.position = next;
      if (wraps) car.completed++;
    });
  }
}
