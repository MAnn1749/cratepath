const test = require("node:test");
const assert = require("node:assert/strict");
const {parseTracks,plan,cost} = require("./planner");
const tracks = parseTracks("One 120 12A\nTwo 120 1A\nThree 130 8B\nFour 125 2A\nFive 124 3B");
test("wheel wraps",()=>assert.equal(cost(tracks[0],tracks[1],5),0));
test("reject invalid metadata",()=>{
  for (const row of ["B 50 13B","B 300 4A","B NaN 1A"])
    assert.throws(()=>parseTracks("A 100 1A\n"+row));
});
test("matches exhaustive search for every opener",()=>{
  function brute(a,rest,w) {
    if (!rest.length) return 0;
    return Math.min(...rest.map(b=>cost(a,b,w)+brute(b,rest.filter(t=>t!==b),w)));
  }
  for (const a of tracks) for (const w of [0,4,12]) {
    const rest = tracks.filter(t=>t!==a);
    const result = plan([a,...rest],w);
    assert.equal(result[0],a);
    assert.deepEqual(new Set(result),new Set(tracks));
    assert.equal(result.slice(1).reduce((s,t,i)=>s+cost(result[i],t,w),0),brute(a,rest,w));
  }
});
