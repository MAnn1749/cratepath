# Cratepath

Choose an opening track and find the lowest-cost order for the rest of a short DJ set. Open **index.html** locally. Everything runs in your browser, including the plain-text export.

Try these three lines and click **Optimize order**.

```text
Terrace 120 8A
Night Bus 130 10A
Low Light 125 9A
```

At the default key penalty, moving Low Light into the middle drops the score from **19 to 10**. Both transitions now move five BPM and one step around the key wheel.

## What the optimizer measures

Each transition costs the absolute BPM difference plus a penalty for every key step beyond the first. Wheel distance wraps between 12 and 1. Switching A/B adds one step. Set the penalty to zero to optimize tempo alone.

The solver stores the cheapest route for each visited subset and final track. A predecessor table reconstructs the order. Time grows as O(n² 2ⁿ) and space as O(n 2ⁿ), so the interface caps sets at 14 tracks. The result minimizes this specific score. Listen for phrasing, energy and vocal clashes before performing.

## Verify

Run `node --test` with Node 20+. Tests compare the optimizer to exhaustive enumeration and exercise input and export using a minimal DOM substitute. No packages required.
