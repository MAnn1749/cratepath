// Each row ends with tempo and Camelot key. Titles may contain spaces.
function parseTracks(input) {
  const lines = input.trim().split(/\r?\n/);
  if (lines.length < 2 || lines.length > 14) throw Error("Enter 2–14 tracks.");
  return lines.map((line, i) => {
    const parts = line.trim().match(/^(.+?)\s+(\d+(?:\.\d+)?)\s+(1[0-2]|[1-9])([ab])$/i);
    if (!parts || +parts[2] < 40 || +parts[2] > 250)
      throw Error("Check line " + (i+1) + ". Use title, BPM (40–250) and key (1A–12B).");
    return {title:parts[1], bpm:+parts[2], key:+parts[3], mode:parts[4].toUpperCase()};
  });
}

function cost(a,b,weight) {
  const gap = Math.abs(a.key-b.key);
  const steps = Math.min(gap,12-gap) + Number(a.mode !== b.mode);
  return Math.abs(a.bpm-b.bpm) + weight * Math.max(0,steps-1);
}

function plan(tracks, weight=4) {
  // Lock the opener. State is (visited bit mask, last track).
  const n = tracks.length, size = 1 << n;
  const best = new Float64Array(size*n).fill(Infinity);
  const parent = new Int8Array(size*n).fill(-1);
  best[n] = 0;
  for (let mask=1; mask<size; mask+=2) {
    for (let i=0; i<n; i++) {
      const score = best[mask*n+i];
      if (!Number.isFinite(score)) continue;
      for (let j=1; j<n; j++) {
        if (mask & (1<<j)) continue;
        const target = (mask | (1<<j))*n+j;
        const next = score + cost(tracks[i],tracks[j],weight);
        if (next < best[target]) {
          best[target] = next;
          parent[target] = i;
        }
      }
    }
  }
  const final = best.slice(-n);
  let last = final.indexOf(Math.min(...final)), mask = size-1;
  const order = [];
  while (last !== -1) {
    order.push(tracks[last]);
    const previous = parent[mask*n+last];
    mask ^= 1<<last;
    last = previous;
  }
  return order.reverse();
}
if (typeof module !== "undefined") module.exports = {plan,parseTracks,cost};
