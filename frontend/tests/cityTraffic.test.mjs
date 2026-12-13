import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceTraffic, createTraffic, pedestrians, riderPosition, signalColor, trips, walkerPositions } from '../src/components/marketing/hero/cityTraffic.js';

// Independently check rotated vehicle and pedestrian bodies using SAT.
function corners({ x, y, angle, halfLength = 25, halfWidth = 14 }) {
  return [[-halfLength, -halfWidth], [halfLength, -halfWidth], [halfLength, halfWidth], [-halfLength, halfWidth]].map(([dx, dy]) => ({ x: x + dx * Math.cos(angle) - dy * Math.sin(angle), y: y + dx * Math.sin(angle) + dy * Math.cos(angle) }));
}
function collides(a, b) {
  if (!a.visible || !b.visible) return false;
  const first = corners(a); const second = corners(b);
  const axes = [a.angle, b.angle].flatMap((angle) => [{ x: Math.cos(angle), y: Math.sin(angle) }, { x: -Math.sin(angle), y: Math.cos(angle) }]);
  return axes.every((axis) => {
    const p = first.map((v) => v.x * axis.x + v.y * axis.y);
    const q = second.map((v) => v.x * axis.x + v.y * axis.y);
    return Math.max(...p) > Math.min(...q) && Math.max(...q) > Math.min(...p);
  });
}
for (const dt of [1 / 60, 0.1]) {
  test(`ten minutes of traffic has no vehicle/pedestrian collisions or stuck vehicles at ${Math.round(1 / dt)} FPS`, () => {
    const state = createTraffic();
    const lastMovement = state.cars.map(() => 0);
    for (let time = 0; time < 600; time += dt) {
      const before = state.cars.map((car) => car.time);
      advanceTraffic(state, dt);
      const people = [...walkerPositions(state), ...trips.map((trip, index) => riderPosition(state.cars[index], trip))];
      state.cars.forEach((car, index) => {
        people.forEach((person, personIndex) => assert.equal(collides(car.position, person), false, `${car.id} overlaps person ${personIndex} at ${time}s`));
        if (car.time !== before[index]) lastMovement[index] = time;
        assert.ok(time - lastMovement[index] < 55, `${car.id} is stuck`);
        for (let j = index + 1; j < state.cars.length; j++) {
          assert.equal(collides(car.position, state.cars[j].position), false, `${car.id} overlaps ${state.cars[j].id} at ${time}s`);
        }
      });
    }
    state.cars.forEach((car) => assert.ok(car.completed >= 5, `${car.id} must keep completing journeys`));
  });
}
test('pause preserves progress and subsequent steps resume the same simulation', () => {
  const paused = createTraffic(); const uninterrupted = createTraffic();
  advanceTraffic(paused, 12); advanceTraffic(uninterrupted, 12);
  const snapshot = JSON.stringify(paused);
  advanceTraffic(paused, 0);
  assert.equal(JSON.stringify(paused), snapshot);
  advanceTraffic(paused, 8); advanceTraffic(uninterrupted, 8);
  assert.equal(JSON.stringify(paused), JSON.stringify(uninterrupted));
});

test('vehicles enter controlled junctions only on green; pedestrians cross only during WALK', () => {
  const state = createTraffic();
  const phases = new Set();
  let crossingMovement = 0;
  let admissions = 0;
  for (let i = 0; i < 60 * 300; i++) {
    const previousLocks = [...state.locks];
    const previousPeople = walkerPositions(state).slice(pedestrians.length);
    advanceTraffic(state, 1 / 60);
    phases.add(`${state.signal.direction}-${state.signal.phase}`);
    state.locks.forEach((owner, index) => {
      if (index % 3 === 0 || owner === null || owner === previousLocks[index]) return;
      const axis = Math.abs(Math.cos(state.cars[owner].position.angle)) > .7 ? 'horizontal' : 'vertical';
      assert.equal(signalColor(state, axis), 'green', `vehicle entered junction ${index} on red/amber`);
      admissions++;
    });
    walkerPositions(state).slice(pedestrians.length).forEach((person, index) => {
      if (Math.abs(person.x - previousPeople[index].x) > .001) {
        assert.equal(state.signal.phase, 'walk');
        assert.equal(signalColor(state, 'horizontal'), 'red');
        assert.equal(signalColor(state, 'vertical'), 'red');
        crossingMovement++;
      }
    });
  }
  assert.ok(admissions > 20);
  assert.ok(crossingMovement > 100);
  for (const direction of ['horizontal', 'vertical']) {
    for (const phase of ['green', 'amber', 'clear', 'walk']) assert.ok(phases.has(`${direction}-${phase}`));
  }
});

test('walkers keep space for other pedestrians and boarding riders', () => {
  const state = createTraffic();
  for (let frame = 0; frame < 1800; frame++) {
    advanceTraffic(state, .1);
    const people = [...walkerPositions(state), ...trips.map((trip, i) => riderPosition(state.cars[i], trip))];
    people.forEach((a, i) => {
      if (!a.visible) return;
      for (let j = i + 1; j < people.length; j++) {
        const b = people[j];
        if (b.visible) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 16, `People ${i} and ${j} overlap at ${state.elapsed}s`);
      }
    });
  }
});
