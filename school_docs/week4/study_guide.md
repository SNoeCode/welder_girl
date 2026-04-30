# Week 4 Study Guide — GMAW (MIG) Welding
**Jeffus Ch. 10–15**

## How GMAW Works
- A continuous solid wire electrode is fed through the gun at a set wire feed speed (WFS)
- The arc melts both the wire and the base metal
- Shielding gas flows from the nozzle to protect the molten weld pool from atmospheric contamination (O2, N2, H2O)

## Machine Settings — The Three Variables
| Variable | Controls | Adjustment |
|----------|---------|------------|
| Wire Feed Speed (WFS) | Amperage (amps) | Higher WFS = more amps |
| Voltage | Arc length and bead width | Higher V = wider, flatter bead |
| Gas Flow Rate | Shielding coverage | Too low = porosity; too high = turbulence |

**Starting Rule**: Use the machine's built-in chart (inside panel door) for a starting point, then fine-tune.

## Polarity
- **GMAW solid wire**: DCEP (electrode positive) — deeper penetration
- **FCAW self-shielded (FCAW-S)**: DCEN (electrode negative)
- **FCAW gas-shielded (FCAW-G)**: DCEP

## Wire & Gas Selection for Mild Steel
| Wire | Classification | Deoxidizers | Best For |
|------|---------------|-------------|---------|
| ER70S-6 | Most common | High Si + Mn | Mill scale, dirty metal |
| ER70S-3 | Less common | Lower deox | Clean base metal only |

**Shielding Gas — Mild Steel**:
- **C25** (75% Argon / 25% CO2) — most common, good arc stability + low spatter
- **100% CO2** — cheaper, more spatter, deeper penetration
- **Pure Argon** — do NOT use on steel (used for aluminum)

## Three Transfer Modes (Ch. 10)
| Mode | Voltage | WFS | Position | Spatter |
|------|---------|-----|---------|---------|
| Short-circuit | Low (14–18V) | Low | All positions | Moderate |
| Globular | Mid (18–22V) | Mid | Flat/horiz only | High |
| Spray | High (22–28V) | High | Flat/horiz only | Very low |

**Exam tip**: Short-circuit is the workhorse mode for in-position and out-of-position work. Spray gives the best quality but only flat/horizontal.

## Gun Technique
### Push vs. Pull
| Technique | Direction | Use |
|-----------|----------|-----|
| Push (forehand) | Gun points into direction of travel | GMAW solid wire — standard |
| Pull (backhand) | Gun drags away from direction of travel | FCAW — preferred |

### Angles
- **Work angle**: perpendicular to the joint surface (90° for a flat bead, 45° for a T-joint fillet)
- **Travel angle**: 5–15° from vertical (lean in direction of travel = push)
- **CTWD** (contact tip to work distance): 3/8"–5/8" for solid wire, 3/4"–1" for FCAW

## Common Defects & Fixes
| Defect | Appearance | Cause | Fix |
|--------|-----------|-------|-----|
| Porosity | Holes in bead or surface | Gas contamination, bad shielding | Check gas flow, clean base metal, replace nozzle |
| Undercut | Groove at weld toe | Too much heat, wrong angle | Lower amps/voltage, correct travel angle |
| Cold lap | Bead on top, no fusion | Travel too fast, amp too low | Slow down or increase WFS |
| Overlap | Metal rolls over at toe | Travel too slow | Speed up travel |
| Burn-through | Hole in base metal | Too much heat on thin material | Lower WFS/voltage, increase travel speed |

## FCAW vs. GMAW Comparison (Ch. 12–13)
| Feature | GMAW (solid wire) | FCAW |
|---------|-----------------|------|
| Wire | Solid ER70S-6 | Flux-cored (hollow) |
| Shielding | Gas only | Flux inside wire (± gas) |
| Position | All | All (check wire spec) |
| Deposition rate | Moderate | Higher |
| Post-weld cleanup | Minimal | Must remove slag (gas-shielded) |
| Windy conditions | Gas can blow away | FCAW-S works outdoors |
| Travel technique | Push | Pull |

## Visual Inspection Criteria (AWS D1.1 basics)
A passing GMAW bead must have:
- No cracks
- No porosity visible at surface
- Fusion to both sides of the joint (no cold lap)
- Weld face within specified convexity/concavity limits
- No undercut exceeding 1/32" (0.8mm) on structural welds
- Uniform width and consistent ripple pattern

## Pro Tips
- **Before striking an arc**: trim wire flush with end of nozzle — a ball on the end causes a rough start.
- **Spatter inside the nozzle** restricts gas flow and causes porosity. Clean with MIG pliers; use anti-spatter spray.
- **Stickout matters**: too long = voltage dropout, arc wanders, poor penetration.
- **Smell your weld**: a good MIG weld smells like freshly welded steel. A bad one smells acrid — usually a gas problem.
- **Turn up the gas first** — the most common first mistake is welding with the tank valve closed.
