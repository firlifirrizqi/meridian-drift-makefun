# MERIDIAN DRIFT — Chart the Veiled Reach

[![Best Space Exploration Game](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![Rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/firlifirrizqi/meridian-drift-makefun/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![Reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/firlifirrizqi/meridian-drift-makefun/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)

**MERIDIAN DRIFT — Chart the Veiled Reach**: survey skiff, 7 beacon worlds, 8 contract types, 6 refits, 24 discoveries, 4 drifting storm cells — fuel-planner route calls across a living star sector, where storm windows pay.

You are the last survey pilot of Meridian Survey. Your skiff, **KM Cakrawala**, must chart the Veiled Reach — seven beacon worlds named for Indonesian dawns, seas and winds (Arunika, Senja, Kala, Samudra, Bayu, Tirta, Lembayung) — before the **Galefront** storm wall closes the sector for a decade.

## How it plays

- **Fly** with WASD / arrows (Newtonian thrust + drift) or click to set a waypoint and let the autopilot burn.
- **Scan** with Space — the pulse reveals derelicts, ruins, anomalies, ice and outposts. A scan fired inside storm weather maps a storm window: +160 survey data toward the Storm Recon contract.
- **Survey** beacon worlds (E in orbit), **mine ice** for fuel (hold E), **salvage**, **decipher**, **study** — every find lands in the discovery log and moves the chart. Every survey ends with a turnaround strip: landing grade, refuel and repair prices, next contract.
- **Decide every route** with the fuel planner: cost, margin and bingo-fuel warnings before you burn — and watch the wind: storm cells push the ship and ice the hull.
- **Dock** at Meridian Station (E) for contracts, refits, refuel, repair and trade — and to finish the chart once all 7 beacons are mapped.
- **Drop the rover** (Q near a planet) to collect 3 surface samples on a ruin world under a ringed giant.
- **Win** by charting 7/7 beacons and returning home before the Galefront arrives. **Lose** to hull 0, to being stranded, or to the storm.

## Systems

Fuel planner with bingo fuel · damage model that persists between visits · 8 contract types (each its own file) · 6 refits · landing grader + turnaround strip + debrief + logbook · Galefront time pressure · 4 drifting storm cells with wind push and hull icing · storm-window recon payoff (+160 data) · gravity slingshot · procedural WebAudio (no audio files) · deterministic seeded sector (`?seed=`).

## Play it

```sh
node serve.ts   # then open http://localhost:8080
```

Screenshots are staged deterministically from the game's own code:

```sh
# ?shot=sector|scan|surface|debrief&seed=1 — then screenshot at 1280x720
```

## Entry

Built for the make.fun **Best Space Exploration Game** bounty
(`best-space-exploration-game-20261204-1200`). Static files only — no
network, no `eval`, no service worker, no cookies. MIT licensed.
