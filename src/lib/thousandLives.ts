// One-based positions of the 15 gold dots shown in the episode.
export const originalHits = [26, 47, 53, 81, 139, 283, 327, 378, 452, 613, 742, 784, 855, 967, 993];
export const lives = 1_000;
export const bundles = 100_000;
const dentist = 100;
const founder = 80;
const bonus = 2_000;
export const dentistTotal = lives * dentist;
export const founderTotal = (hits: number) => lives * founder + hits * bonus;
const tieAt = (dentistTotal - founderTotal(0)) / bonus;

// Counts from the original NumPy run, not new draws on page load.
export const scenarios = [
  { pct: 0.5, wins: 1359, ties: 1804 },
  { pct: 1, wins: 41883, ties: 12693 },
  { pct: 1.5, wins: 88215, ties: 4926 },
];

export function theoreticalWin(p: number) {
  // Compute P(K <= 10) by updating consecutive binomial probabilities.
  let mass = (1 - p) ** lives;
  let cumulative = mass;
  for (let k = 1; k <= tieAt; k++) {
    mass *= ((lives - k + 1) / k) * (p / (1 - p));
    cumulative += mass;
  }
  return 1 - cumulative;
}

export function sampleLedger() {
  const hits: number[] = [];
  for (let i = 1; i <= lives; i++) {
    if (Math.random() < .015) hits.push(i);
  }
  return hits;
}

export function sampleBundles(p: number, count: number) {
  let wins = 0, ties = 0;
  for (let b = 0; b < count; b++) {
    let hits = 0;
    for (let i = 0; i < lives; i++) {
      if (Math.random() < p) hits++;
    }
    if (hits > tieAt) wins++;
    else if (hits === tieAt) ties++;
  }
  return { wins, ties };
}
