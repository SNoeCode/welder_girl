"""
welding_knowledge.py  —  WeldPro RAG Knowledge Base
=====================================================
Expanded dataset: 100+ chunks covering safety, processes, symbols,
inspection, math, metals, pipe, FCAW, equipment, certification, careers.

Schema per chunk:
{
    "id":       unique string
    "category": safety | process | terminology | math | equipment |
                symbols | inspection | pipe | metals | fcaw | cutting |
                certification | career | tcat
    "type":     "fact" | "procedure" | "quiz" | "definition"
    "text":     plain-text content fed to the embedder (keep under 350 words)
    "question": (quiz only)
    "choices":  (quiz only) list of 4 strings
    "answer":   (quiz only) correct choice string
}
"""

WELDING_DOCS = [

    # ══════════════════════════════════════════════════════════════════
    #  SAFETY
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "safety_001",
        "category": "safety",
        "type": "procedure",
        "text": (
            "PERSONAL PROTECTIVE EQUIPMENT (PPE) — Required before any weld or cut: "
            "1) Welding helmet — auto-darkening shade 10-13 for arc welding, shade 5 for gas/cutting. "
            "2) Flame-resistant (FR) jacket or leather sleeves — no synthetics, they melt to skin. "
            "3) Welding gloves — heavy leather for Stick/MIG, lighter TIG gloves for precision work. "
            "4) Clear safety glasses UNDER the helmet at all times — sparks bounce back. "
            "5) Steel-toe leather boots — no mesh, no synthetics. "
            "6) No cuffed pants — sparks collect and smolder. "
            "7) Long sleeves always — UV arc flash causes 'welder's flash' (arc eye). "
            "8) Leather cap or skull cap under helmet — top of head spark protection. "
            "Failure to wear complete PPE is the #1 cause of welding injuries at TCAT and industry-wide."
        ),
    },
    {
        "id": "safety_002",
        "category": "safety",
        "type": "fact",
        "text": (
            "VENTILATION AND FUME CONTROL: "
            "Welding produces metal fumes, ozone, nitrogen oxides, and carbon monoxide. "
            "Always weld in a well-ventilated area or use local exhaust ventilation (LEV). "
            "Keep your head out of the fume plume — it rises straight up. "
            "Galvanized steel releases zinc oxide — causes metal fume fever (flu symptoms in 4-8 hours). "
            "Stainless steel produces hexavalent chromium — a carcinogen, requires respirator. "
            "Lead paint on metal = extremely dangerous — strip before welding. "
            "Cadmium-plated hardware = fatal — never weld without supplied-air respirator. "
            "OSHA PEL for welding fumes: 5 mg/m³. "
            "When in doubt: use a powered air-purifying respirator (PAPR) or N95 minimum."
        ),
    },
    {
        "id": "safety_003",
        "category": "safety",
        "type": "fact",
        "text": (
            "ELECTRICAL SAFETY FOR WELDERS: "
            "Arc welding uses high-amperage low-voltage DC or AC — still lethal. "
            "Primary voltage on the machine is 230–460V — always fatal if contacted. "
            "Never touch electrode/wire with bare hands while machine is energized. "
            "Keep all cables and connections dry — wet conditions multiply shock risk. "
            "Inspect leads for cracked insulation before every session. "
            "Turn off welder before changing electrodes or moving work. "
            "Proper workpiece ground is critical — bad ground = arc blow + shock hazard. "
            "Never wrap welding cables around your body. "
            "Ground the welder chassis to building ground per NEC requirements."
        ),
    },
    {
        "id": "safety_004",
        "category": "safety",
        "type": "fact",
        "text": (
            "FIRE PREVENTION IN THE WELD SHOP: "
            "Sparks travel up to 35 feet and can smolder inside walls or under floors for hours. "
            "Before welding: clear all flammables within 35 feet or use welding blankets. "
            "Have a Class ABC fire extinguisher within arm's reach at all times. "
            "Establish a fire watch for 30-60 minutes after finishing hot work. "
            "Never weld near fuel lines, gas cylinders, paint storage, or solvent containers. "
            "Hot metal looks identical to cold metal — always mark HOT with chalk or soapstone. "
            "Water test: flick a drop of water — sizzle = still hot. "
            "Welding blankets (fiberglass or carbon fiber) protect nearby flammables."
        ),
    },
    {
        "id": "safety_005",
        "category": "safety",
        "type": "fact",
        "text": (
            "COMPRESSED GAS CYLINDER SAFETY: "
            "Cylinders are pressurized to 2,200+ PSI — a dropped cylinder can become a rocket. "
            "Always chain or strap cylinders upright to a wall, post, or cylinder cart. "
            "Never remove the valve cap until connected to a regulator. "
            "Open valves slowly — crack first, then open fully for inert gases (Ar, CO2). "
            "Acetylene: never exceed 15 PSI working pressure — unstable, can detonate above that. "
            "Store oxygen and fuel gases at least 20 feet apart or behind a 5-ft noncombustible wall. "
            "Never use oil or grease on oxygen fittings — violent explosion risk. "
            "Mark empty cylinders MT and return promptly. "
            "Oxygen cylinders have right-hand threads; fuel gas cylinders have left-hand threads."
        ),
    },
    {
        "id": "safety_006",
        "category": "safety",
        "type": "fact",
        "text": (
            "ARC EYE (PHOTOKERATITIS) AND UV RADIATION: "
            "The welding arc emits intense UV, visible, and infrared radiation. "
            "Arc eye feels like sand in your eyes — symptoms appear 6-12 hours after exposure. "
            "Treat with cool compresses and rest — heals in 24-48 hours. "
            "Even a 1-second unprotected look at an arc can cause arc eye. "
            "Bystanders must also wear shade 5 minimum when near active welding. "
            "Flash screens and welding curtains protect people in adjacent areas. "
            "Long-term UV exposure causes cataracts — always use proper shade lens. "
            "Infrared radiation causes retinal burns with prolonged exposure."
        ),
    },
    {
        "id": "safety_007",
        "category": "safety",
        "type": "fact",
        "text": (
            "CONFINED SPACE WELDING HAZARDS: "
            "Confined spaces include tanks, vessels, pipes, crawl spaces, and pits. "
            "Oxygen displacement is the #1 killer — shielding gas (Argon, CO2) displaces oxygen silently. "
            "Test atmosphere before entry: O2 level must be 19.5–23.5%. "
            "Combustible gas meter must show below 10% LEL before entry. "
            "Use a gas monitor continuously while working inside. "
            "Have a trained attendant outside the space at all times. "
            "Rescue plan and equipment must be in place before entry. "
            "Never use pure oxygen to ventilate a confined space — explosion hazard."
        ),
    },
    {
        "id": "safety_quiz_01",
        "category": "safety",
        "type": "quiz",
        "text": "Quiz: What shade lens is required for MIG welding?",
        "question": "What shade lens is recommended for MIG/Stick arc welding?",
        "choices": ["Shade 3-4", "Shade 5-6", "Shade 10-13", "Shade 14-16"],
        "answer": "Shade 10-13",
    },
    {
        "id": "safety_quiz_02",
        "category": "safety",
        "type": "quiz",
        "text": "Quiz: How far can welding sparks travel and start a fire?",
        "question": "How far can welding sparks travel and still ignite a fire?",
        "choices": ["5 feet", "10 feet", "25 feet", "35 feet"],
        "answer": "35 feet",
    },
    {
        "id": "safety_quiz_03",
        "category": "safety",
        "type": "quiz",
        "text": "Quiz: What metal coating causes metal fume fever?",
        "question": "Welding which coated metal causes metal fume fever?",
        "choices": ["Chrome-plated steel", "Galvanized (zinc-coated) steel", "Painted steel", "Bare mild steel"],
        "answer": "Galvanized (zinc-coated) steel",
    },
    {
        "id": "safety_quiz_04",
        "category": "safety",
        "type": "quiz",
        "text": "Quiz: Maximum acetylene working pressure",
        "question": "What is the maximum safe working pressure for acetylene gas?",
        "choices": ["5 PSI", "15 PSI", "30 PSI", "50 PSI"],
        "answer": "15 PSI",
    },

    # ══════════════════════════════════════════════════════════════════
    #  MIG / GMAW
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "mig_001",
        "category": "process",
        "type": "fact",
        "text": (
            "MIG WELDING (GMAW — Gas Metal Arc Welding) OVERVIEW: "
            "Continuously fed wire electrode burns the arc and deposits filler metal simultaneously. "
            "Shielding gas protects the molten weld pool from atmospheric contamination. "
            "Best shielding gas for mild steel: 75% Argon / 25% CO2 (C25). "
            "Key settings: Wire Feed Speed (WFS) controls amperage; Voltage controls arc length and bead width. "
            "Sounds right: a steady 'frying bacon' sizzle = correct settings. "
            "Travel angle: 10-15° push (forehand) for flat/horizontal. "
            "Work angle: 90° to vertical pieces in a T-joint, 45° on a lap joint. "
            "CTWD (Contact Tip to Work Distance / stick-out): 3/8\" to 1/2\" for solid wire."
        ),
    },
    {
        "id": "mig_002",
        "category": "process",
        "type": "fact",
        "text": (
            "MIG WIRE SELECTION GUIDE: "
            "ER70S-6 — most common solid wire. High deoxidizers tolerate slightly dirty/rusty steel. Best for general shop use. "
            "ER70S-3 — for clean, mill-scale-free steel only. Less deoxidizers. "
            "ER308L — 304 stainless steel. L = low carbon, reduces sensitization. "
            "ER316L — 316 stainless (marine/chemical). "
            "ER4043 — aluminum, general purpose. Good flow, less crack-sensitive. "
            "ER5356 — aluminum, higher strength, better color match. "
            "Wire sizes: .023\" = thin sheet metal under 1/8\"; .030\" = general purpose; .035\" = structural/thicker. "
            "Tensile rating: ER70 = 70,000 PSI minimum tensile strength."
        ),
    },
    {
        "id": "mig_003",
        "category": "process",
        "type": "procedure",
        "text": (
            "MIG MACHINE SETUP — STEP BY STEP: "
            "1) Load wire spool on spindle, set spool brake (wire shouldn't unspool on its own). "
            "2) Thread wire through inlet guide, over correct drive roll groove, through gun liner and contact tip. "
            "3) Match drive roll groove size to wire diameter (V-groove for solid wire, U-groove for flux-core). "
            "4) Set drive roll tension — moderate. Wire should not slip when held, but not be crushed. "
            "5) Install correct size contact tip — must match wire diameter exactly. "
            "6) Connect shielding gas, set flow rate 15-25 CFH on flowmeter. "
            "7) Set polarity DCEP (reverse polarity, electrode positive) for solid wire MIG. "
            "8) Set voltage and WFS using the metal thickness chart inside machine door. "
            "9) Trim wire stick-out to 3/8\". Run test bead on scrap, adjust voltage and WFS."
        ),
    },
    {
        "id": "mig_004",
        "category": "process",
        "type": "fact",
        "text": (
            "MIG WELDING POSITIONS AND TECHNIQUE: "
            "Flat (1F/1G): easiest, push technique, highest deposition rate. "
            "Horizontal (2F/2G): slight downward drag angle on gun, work angle favors bottom plate. "
            "Vertical up (3F/3G): triangle or Z weave, pause at toes, slower WFS. "
            "Vertical down: faster travel, thinner metal only — poor penetration on thick. "
            "Overhead (4F/4G): tight arc length, faster travel, reduce heat settings 10-15%. "
            "Transfer modes: Short circuit (low V/WFS, thin metal), Spray transfer (high V/WFS, thick metal, needs 85%+ Argon), Globular (avoid — spatter heavy)."
        ),
    },
    {
        "id": "mig_005",
        "category": "process",
        "type": "fact",
        "text": (
            "MIG TROUBLESHOOTING: "
            "Porosity (holes in weld): low gas flow, contaminated metal, wind blowing gas away, wrong gas, dirty wire. Fix: clean metal, check gas hose, increase CFH. "
            "Excessive spatter: voltage too low or too high, dirty metal, wrong polarity, wire too slow. "
            "Wire burn-back (fuses to tip): wire too slow or paused in puddle. Replace tip, increase WFS. "
            "Bird-nesting (wire tangles at drive rolls): wire jammed in liner, spool brake too loose, drive roll pressure wrong. "
            "Cold lap (bead on top, no fusion): travel too fast, voltage too low, dirty metal. "
            "Undercut (groove at weld toe): travel too slow, voltage too high, bad work angle."
        ),
    },
    {
        "id": "mig_quiz_01",
        "category": "process",
        "type": "quiz",
        "text": "Quiz: What polarity does solid wire MIG welding use?",
        "question": "What polarity is correct for solid wire MIG (GMAW) welding?",
        "choices": ["DCEN (straight polarity)", "DCEP (reverse polarity)", "AC", "High frequency AC"],
        "answer": "DCEP (reverse polarity)",
    },
    {
        "id": "mig_quiz_02",
        "category": "process",
        "type": "quiz",
        "text": "Quiz: Best shielding gas for MIG welding mild steel",
        "question": "What is the most common shielding gas for MIG welding mild steel?",
        "choices": ["100% CO2", "75% Argon / 25% CO2", "100% Argon", "50/50 Argon/Helium"],
        "answer": "75% Argon / 25% CO2",
    },

    # ══════════════════════════════════════════════════════════════════
    #  STICK / SMAW
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "stick_001",
        "category": "process",
        "type": "fact",
        "text": (
            "STICK WELDING (SMAW — Shielded Metal Arc Welding) OVERVIEW: "
            "Flux-coated consumable electrode creates its own shielding gas as it burns. "
            "Most versatile process — works outdoors, in wind, on dirty/rusty/painted metal. "
            "Most portable — only needs the power source, leads, and electrodes. "
            "Electrode classification: E6010, E6011, E6013, E7018, E7024. "
            "E = electrode; first two digits = tensile strength ×1000 PSI; "
            "third digit = position (1=all, 2=flat/horizontal only); "
            "fourth digit = flux coating type and current. "
            "Polarity: E6010, E7018 use DCEP. E6011 works on AC or DC. E6013 works on AC or DC."
        ),
    },
    {
        "id": "stick_002",
        "category": "process",
        "type": "fact",
        "text": (
            "ELECTRODE SELECTION GUIDE: "
            "E6010 — deep penetration, fast-freeze, DCEP only. Used for pipe roots, dirty metal, downhill. "
            "E6011 — all-position, AC or DC. Similar to 6010 but AC-capable. Used on rusty/dirty steel. "
            "E6013 — easy-striking, smooth arc, AC or DC. Best for beginners and thin metal. Shallow penetration. "
            "E7018 — low-hydrogen, DCEP (or AC on some machines). Smooth bead, high strength, code quality. Must be stored in rod oven at 250-300°F to prevent moisture absorption. "
            "E7024 — high deposition, drag rod, flat/horizontal only. Fast fill on thicker plate."
        ),
    },
    {
        "id": "stick_003",
        "category": "process",
        "type": "procedure",
        "text": (
            "STICK WELDING TECHNIQUE: "
            "Arc length: keep equal to electrode core wire diameter (~1/8\"). "
            "Too long arc: wide, flat, spatter-heavy, porous bead, loss of penetration. "
            "Too short arc: sticking, stubbing, irregular bead. "
            "Travel angle: 5-15° drag (backhand — gun points back toward completed weld). "
            "Amperage guide: 1 amp per 0.001\" of electrode diameter (1/8\" = 125A starting point). "
            "Reduce 10-15% for vertical and overhead positions. "
            "Strike arc: scratch start (like a match) or tap start. "
            "Always chip and wire-brush ALL slag completely before next pass — slag inclusion = weld defect. "
            "Low-hydrogen electrodes (7018): store in rod oven, re-dry if left out over 4 hours."
        ),
    },
    {
        "id": "stick_004",
        "category": "process",
        "type": "fact",
        "text": (
            "STICK WELDING CURRENT AND POLARITY EFFECTS: "
            "DCEP (Direct Current Electrode Positive / Reverse Polarity): "
            "Approximately 2/3 of heat at electrode end. Deeper penetration, used for most welding. "
            "DCEN (Direct Current Electrode Negative / Straight Polarity): "
            "More heat at workpiece. Higher deposition rate but shallower penetration. Used for surfacing. "
            "AC: alternates between EP and EN 60 times/second. Reduces arc blow on magnetic materials. "
            "Arc blow: arc wanders due to magnetic fields in the workpiece. Fix: shorten arc, change angle, switch to AC, move ground clamp."
        ),
    },
    {
        "id": "stick_quiz_01",
        "category": "process",
        "type": "quiz",
        "text": "Quiz: Which electrode must be stored in a rod oven?",
        "question": "Which electrode must be stored in a rod oven to prevent moisture absorption?",
        "choices": ["E6010", "E6013", "E7018", "E6011"],
        "answer": "E7018",
    },
    {
        "id": "stick_quiz_02",
        "category": "process",
        "type": "quiz",
        "text": "Quiz: Amperage rule of thumb for stick welding",
        "question": "Using the rule of thumb, what amperage is a starting point for a 1/8\" (0.125\") stick electrode?",
        "choices": ["75 amps", "100 amps", "125 amps", "150 amps"],
        "answer": "125 amps",
    },

    # ══════════════════════════════════════════════════════════════════
    #  TIG / GTAW
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "tig_001",
        "category": "process",
        "type": "fact",
        "text": (
            "TIG WELDING (GTAW — Gas Tungsten Arc Welding) OVERVIEW: "
            "Non-consumable tungsten electrode creates the arc. Filler rod fed separately by hand. "
            "Produces the cleanest, highest-quality welds of any arc process. "
            "Shielding gas: 100% Argon for most metals. Argon/Helium mix for aluminum (hotter arc). "
            "Polarity: DCEN for steel, stainless, titanium, copper. AC for aluminum and magnesium. "
            "Slowest process — requires both hands and foot pedal coordination. "
            "Used in: aerospace, food-grade pipe, pharmaceutical, exotic alloys, thin-wall tubing. "
            "No flux, no spatter, no slag — cleanest process in the shop."
        ),
    },
    {
        "id": "tig_002",
        "category": "process",
        "type": "fact",
        "text": (
            "TIG TUNGSTEN ELECTRODE SELECTION: "
            "2% Thoriated (red band) — DCEN, steel/stainless/titanium. Stays pointed, excellent arc starts. Mildly radioactive, grind wet or use certified tungsten grinder. "
            "2% Ceriated (gray band) — AC or DC, general purpose, increasingly preferred over thoriated. "
            "2% Lanthanated (gold/black band) — AC or DC, excellent for automated welding. "
            "Pure tungsten (green band) — AC only, aluminum/magnesium. Forms balled tip. "
            "EWZr Zirconiated (white band) — AC, aluminum, retains balled tip under high amperage. "
            "Grind tungsten parallel to its length (not circular). Circular grinding = arc wander. "
            "Stick-out: 1/8\" to 1/4\" from gas cup edge. Never let tungsten touch the puddle."
        ),
    },
    {
        "id": "tig_003",
        "category": "process",
        "type": "procedure",
        "text": (
            "TIG WELDING TECHNIQUE: "
            "Gas cup (nozzle) size: minimum 2x metal thickness (e.g., 1/8\" plate → #4 cup minimum). "
            "Pre-flow gas 2-3 seconds before striking arc. Post-flow 5-10 seconds after extinguishing arc. "
            "Arc strike: scratch start or HF (high frequency) start — HF preferred to avoid contamination. "
            "Hold torch like a pencil, 15° drag angle, torch nearly perpendicular to work. "
            "Feed filler rod with other hand at 15° angle to the work surface, ahead of the puddle. "
            "Dip filler in front of puddle, not into the arc — touching the arc = tungsten contamination. "
            "Foot pedal: feather up at end of bead to fill crater and avoid crater cracking. "
            "Keep arc length equal to tungsten diameter."
        ),
    },
    {
        "id": "tig_004",
        "category": "process",
        "type": "fact",
        "text": (
            "TIG WELDING ALUMINUM: "
            "Must use AC current — the EP half-cycle provides cleaning action removing aluminum oxide. "
            "Aluminum oxide melts at 3,700°F; aluminum base metal melts at ~1,200°F. Oxide prevents fusion. "
            "Clean with acetone followed by a dedicated stainless steel brush (never share with carbon steel tools). "
            "Watch for the shiny 'cleaning action' ring on both sides of the puddle — that's your AC working. "
            "No foot pedal? Use high frequency start AC and set amperage by metal thickness (1 amp per 0.001\"). "
            "Filler: ER4043 (fluid, crack-resistant), ER5356 (higher strength, harder to feed). "
            "Back purge with argon on open-root pipe for clean backside."
        ),
    },
    {
        "id": "tig_quiz_01",
        "category": "process",
        "type": "quiz",
        "text": "Quiz: What current type is used for TIG welding aluminum?",
        "question": "What type of current is required to TIG weld aluminum?",
        "choices": ["DCEP", "DCEN", "AC", "High-frequency DC"],
        "answer": "AC",
    },
    {
        "id": "tig_quiz_02",
        "category": "process",
        "type": "quiz",
        "text": "Quiz: What shielding gas is used for TIG welding?",
        "question": "What shielding gas is used for TIG welding steel and stainless?",
        "choices": ["75/25 Argon/CO2", "100% CO2", "100% Argon", "100% Helium"],
        "answer": "100% Argon",
    },

    # ══════════════════════════════════════════════════════════════════
    #  FLUX-CORE / FCAW
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "fcaw_001",
        "category": "fcaw",
        "type": "fact",
        "text": (
            "FLUX-CORE ARC WELDING (FCAW) OVERVIEW: "
            "Wire electrode with flux inside the core — no external shielding gas needed for self-shielded. "
            "Two types: "
            "FCAW-S (self-shielded) — no gas, works outdoors/in wind, E71T-11 most common. "
            "FCAW-G (gas-shielded, dual shield) — external CO2 or 75/25 gas + flux core. Better quality. "
            "Higher deposition rate than solid wire MIG. Used for structural fabrication and field welding. "
            "Polarity: DCEN for most self-shielded; DCEP for gas-shielded (check wire spec sheet). "
            "Produces more spatter than solid wire. More smoke and fumes — ventilation critical. "
            "Drag angle only (backhand). Never push flux-core wire."
        ),
    },
    {
        "id": "fcaw_002",
        "category": "fcaw",
        "type": "fact",
        "text": (
            "FCAW WIRE TYPES: "
            "E71T-11 — self-shielded, all-position, DCEN, popular for field/outdoor structural. No gas needed. "
            "E71T-1 — gas-shielded, all-position, DCEP with CO2 or 75/25. AWS D1.1 qualified. "
            "E70T-4 — self-shielded, flat/horizontal only, very high deposition, not all-position. "
            "E308LT — stainless steel flux-core. "
            "Wire ID: E = electrode; first two digits = tensile strength; T = tubular (flux-core); "
            "last digit = usability and shielding type. "
            "Always drag flux-core wire — pushing it buries slag in the weld."
        ),
    },
    {
        "id": "fcaw_quiz_01",
        "category": "fcaw",
        "type": "quiz",
        "text": "Quiz: What direction must flux-core wire always be run?",
        "question": "What technique (push or drag) must always be used with flux-core wire?",
        "choices": ["Push only", "Drag only", "Either works equally", "Circular motion only"],
        "answer": "Drag only",
    },

    # ══════════════════════════════════════════════════════════════════
    #  TERMINOLOGY & WELD JOINTS
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "term_001",
        "category": "terminology",
        "type": "definition",
        "text": (
            "WELDING JOINT TYPES: "
            "Butt joint — two pieces edge to edge in the same plane. Most common for plate and pipe. "
            "T-joint — one piece perpendicular to the face of another (makes a T shape). "
            "Lap joint — two pieces overlapping. "
            "Corner joint — two pieces meeting at right angle at the corner edge. "
            "Edge joint — edges of two thin parallel pieces joined. "
            "Joint variations include open root (gap between pieces) and closed root (tight fit). "
            "Groove designs: square, V-groove, bevel, J-groove, U-groove — based on thickness and access."
        ),
    },
    {
        "id": "term_002",
        "category": "terminology",
        "type": "definition",
        "text": (
            "WELD DEFECTS AND DISCONTINUITIES: "
            "Porosity — gas pockets trapped in weld. Cause: contamination, moisture, wrong gas flow, long arc. "
            "Undercut — groove burned into base metal at weld toe. Cause: too fast, too hot, bad angle. "
            "Overlap/Cold lap — weld bead flows over base metal without fusion. Cause: too cold, too slow. "
            "Incomplete fusion — weld metal doesn't bond to base metal. Cause: low heat, wrong angle, dirty metal. "
            "Incomplete penetration — root not fully filled. Cause: too fast, root opening too tight, low heat. "
            "Crater crack — crack in end crater. Cause: abrupt stop, not filling crater. "
            "Longitudinal crack — crack along bead centerline. Cause: hydrogen, high restraint, wrong filler. "
            "Spatter — metal droplets outside weld. Cause: wrong polarity, long arc, dirty metal."
        ),
    },
    {
        "id": "term_003",
        "category": "terminology",
        "type": "definition",
        "text": (
            "KEY WELDING TERMS A–H: "
            "Amperage — amount of electrical current; controls heat input and penetration. "
            "Arc blow — arc deflection caused by magnetic fields; fix with shorter arc, change ground, switch to AC. "
            "Back purge — filling the back side of a pipe weld with inert gas to prevent oxidation. "
            "Bead — single weld deposit. Stringer = no side motion. Weave = side-to-side. "
            "Burnthrough — excessive penetration melting through the base metal. "
            "Carbon equivalent (CE) — formula to determine if preheat is needed. "
            "Crater — depression at the end of a weld bead. Always fill before stopping. "
            "Distortion — warping from uneven heating/cooling. Control with tack sequence, backstep, fixtures. "
            "Duty cycle — percentage of time a welder can operate in 10 minutes (60% duty = 6 min on, 4 min off)."
        ),
    },
    {
        "id": "term_004",
        "category": "terminology",
        "type": "definition",
        "text": (
            "KEY WELDING TERMS H–Z: "
            "HAZ (Heat Affected Zone) — area near weld changed by heat but not melted. Properties change here. "
            "Interpass temperature — base metal temp between weld passes; typically max 400°F for carbon steel. "
            "Keyhole — opening at leading edge of weld pool in pipe root passes. Allows full penetration. "
            "Polarity — direction of current flow (DCEP, DCEN, AC). "
            "Preheat — heating base metal before welding to slow cooling and prevent hydrogen cracking. "
            "PWHT (Post Weld Heat Treatment) — controlled heating after welding to relieve residual stress. "
            "Root face — the flat portion at the bottom of a groove preparation. "
            "Root opening — gap between pieces at the start of a weld joint. "
            "Tack weld — small temporary weld to hold pieces before final weld. Keep small enough to remelt."
        ),
    },
    {
        "id": "term_quiz_01",
        "category": "terminology",
        "type": "quiz",
        "text": "Quiz: What does HAZ stand for?",
        "question": "What does 'HAZ' stand for in welding?",
        "choices": ["Heat Adjusted Zone", "Hard Arc Zone", "Heat Affected Zone", "High Amperage Zone"],
        "answer": "Heat Affected Zone",
    },
    {
        "id": "term_quiz_02",
        "category": "terminology",
        "type": "quiz",
        "text": "Quiz: What is porosity caused by?",
        "question": "Porosity in a weld bead is primarily caused by:",
        "choices": ["Too much heat", "Trapped gas pockets from contamination", "Too slow travel speed", "Thick base metal"],
        "answer": "Trapped gas pockets from contamination",
    },

    # ══════════════════════════════════════════════════════════════════
    #  WELD SYMBOLS & BLUEPRINT READING
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "symbols_001",
        "category": "symbols",
        "type": "fact",
        "text": (
            "AWS WELD SYMBOLS — BASICS: "
            "Weld symbols communicate welding requirements on blueprints without text. "
            "Reference line — the horizontal line, foundation of all weld symbols. "
            "Arrow — points to the joint location. Arrow side = weld on the same side as arrow. "
            "Other side — weld on the opposite side; symbol goes above the reference line. "
            "Both sides — symbols on both sides of reference line means weld on both sides. "
            "Tail — optional, contains welding process, specification, or notes. "
            "Basic weld symbols: fillet (triangle), groove (V, bevel, J, U), plug, slot, seam, spot."
        ),
    },
    {
        "id": "symbols_002",
        "category": "symbols",
        "type": "fact",
        "text": (
            "READING FILLET WELD SYMBOLS: "
            "The triangle symbol represents a fillet weld. "
            "Number to the left of the symbol = leg size (e.g., 1/4 = 1/4\" fillet). "
            "Number to the right of the symbol = weld length. "
            "Number in parentheses to the right = pitch (center-to-center of intermittent welds). "
            "Example: 1/4 (triangle) 3-12 = 1/4\" fillet, 3\" long, 12\" spacing. "
            "All-around symbol (circle at arrow/reference line junction) = weld entire perimeter. "
            "Field weld symbol (flag at tail) = this weld is made in the field, not the shop."
        ),
    },
    {
        "id": "symbols_003",
        "category": "symbols",
        "type": "fact",
        "text": (
            "GROOVE WELD SYMBOLS: "
            "V-groove — open V between two pieces. Most common for butt welds. "
            "Bevel groove — one piece beveled, other is square. "
            "J-groove — curved groove in one piece. "
            "U-groove — curved groove in both pieces. "
            "The angle of the groove (included angle) is shown inside the symbol. "
            "Root opening (gap) is shown at the bottom of the groove symbol. "
            "Backweld or backing symbols indicate backing bar or back weld. "
            "CJP (Complete Joint Penetration) — weld must fuse through entire joint thickness."
        ),
    },
    {
        "id": "symbols_quiz_01",
        "category": "symbols",
        "type": "quiz",
        "text": "Quiz: What does the arrow side of a weld symbol mean?",
        "question": "On a weld symbol, the 'arrow side' means:",
        "choices": [
            "Weld on the side opposite the arrow",
            "Weld on the same side the arrow points to",
            "Weld on both sides",
            "The weld is optional",
        ],
        "answer": "Weld on the same side the arrow points to",
    },
    {
        "id": "symbols_quiz_02",
        "category": "symbols",
        "type": "quiz",
        "text": "Quiz: What does a circle at the arrow junction mean?",
        "question": "A circle at the junction of the arrow and reference line means:",
        "choices": [
            "Weld is a plug weld",
            "Weld all around (entire perimeter)",
            "Field weld only",
            "Complete joint penetration required",
        ],
        "answer": "Weld all around (entire perimeter)",
    },

    # ══════════════════════════════════════════════════════════════════
    #  INSPECTION & TESTING
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "inspect_001",
        "category": "inspection",
        "type": "fact",
        "text": (
            "VISUAL INSPECTION (VT) — AWS D1.1 CRITERIA: "
            "Visual inspection is the first and most common inspection method. "
            "Inspect for: cracks, porosity, undercut, overlap, incomplete fusion, crater cracks, spatter. "
            "AWS D1.1 acceptance: no cracks, no incomplete fusion, undercut max 1/32\" for cyclically loaded. "
            "Porosity limits: 3/8\" diameter max single pore; 3/4\" diameter maximum in any 1\" of weld. "
            "Tools: flashlight, 10x magnifying glass, weld gauge, wire brush. "
            "CWI (Certified Welding Inspector) performs official inspections. "
            "Always visually inspect before any other NDT method."
        ),
    },
    {
        "id": "inspect_002",
        "category": "inspection",
        "type": "fact",
        "text": (
            "NON-DESTRUCTIVE TESTING (NDT) METHODS: "
            "VT (Visual Testing) — most basic, first inspection. "
            "PT (Liquid Penetrant Testing) — dye penetrant finds surface cracks. Works on non-porous metals. "
            "MT (Magnetic Particle Testing) — magnetic field and iron particles reveal surface/near-surface defects in ferromagnetic materials. "
            "UT (Ultrasonic Testing) — high-frequency sound waves find internal defects. Most common for pipe. "
            "RT (Radiographic Testing / X-ray) — X-ray or gamma ray image of weld interior. Best for critical joints. "
            "TOFD, Phased Array UT — advanced UT methods for code work. "
            "Each method has limitations — RT shows planar defects poorly; UT misses surface cracks."
        ),
    },
    {
        "id": "inspect_003",
        "category": "inspection",
        "type": "fact",
        "text": (
            "DESTRUCTIVE TESTING METHODS: "
            "Bend test — coupon bent to check for cracks and fusion. Root bend and face bend. "
            "For 3/4\" plate: bend test uses guided bend jig with specific die radius per AWS D1.1. "
            "Tensile test — measures tensile strength of weld joint. "
            "Charpy impact test — measures toughness at specified temperature. "
            "Hardness test (Brinell, Rockwell, Vickers) — checks hardness of weld and HAZ. "
            "Macroetch — cross-section of weld etched to reveal fusion, passes, and defects under magnification. "
            "Nick break test — breaks weld along groove to expose internal quality."
        ),
    },
    {
        "id": "inspect_quiz_01",
        "category": "inspection",
        "type": "quiz",
        "text": "Quiz: What NDT method uses magnetic particles?",
        "question": "Which NDT method uses a magnetic field and iron particles to find defects?",
        "choices": ["Liquid penetrant (PT)", "Magnetic particle testing (MT)", "Ultrasonic testing (UT)", "Radiographic testing (RT)"],
        "answer": "Magnetic particle testing (MT)",
    },

    # ══════════════════════════════════════════════════════════════════
    #  PIPE WELDING
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "pipe_001",
        "category": "pipe",
        "type": "fact",
        "text": (
            "PIPE WELDING POSITIONS: "
            "1G — pipe horizontal, rotates while welding. Easiest position — all flat welding. "
            "2G — pipe vertical axis, fixed. Horizontal welding around the pipe. "
            "5G — pipe horizontal axis, fixed. Weld from 6 o'clock up one side, then the other. All positions. "
            "6G — pipe at 45° fixed angle. Tests all positions simultaneously. The hardest. "
            "6GR — 6G with restriction ring (simulates branch connections). "
            "6G certification automatically qualifies you for 1G, 2G, and 5G. "
            "Pipeline, refinery, and power plant welding = 6G or equivalent. Highest-paid welding work."
        ),
    },
    {
        "id": "pipe_002",
        "category": "pipe",
        "type": "procedure",
        "text": (
            "PIPE WELD PASS SEQUENCE (Carbon Steel, TIG root / Stick fill): "
            "1) Root pass (TIG or 6010 Stick) — keyhole technique, full penetration, 1/16\"–3/32\" root opening. "
            "   Watch for even keyhole size — oval or closing = losing penetration. "
            "2) Hot pass (6010 Stick, 10-15% more heat than root) — immediately after root while still warm. "
            "   Burns out trapped slag and gases from root. "
            "3) Fill passes (7018) — maintain interpass temp below 400°F for carbon steel. "
            "   Clean slag completely between every pass. "
            "4) Cap pass (7018 or 7016) — blend flush, no undercut allowed, slight crown acceptable."
        ),
    },
    {
        "id": "pipe_003",
        "category": "pipe",
        "type": "fact",
        "text": (
            "PIPE FIT-UP AND ALIGNMENT: "
            "Hi-lo (mismatch): maximum 1/16\" per AWS B31.3. Excessive hi-lo = incomplete root fusion. "
            "Root opening: 1/16\" for TIG root; 3/32\" for stick root. Too tight = lack of penetration. Too open = burnthrough. "
            "Bevel angle: typically 37.5° per side for total 75° included angle. "
            "Land (root face): 0–1/16\" flat land. More land = harder to get full penetration. "
            "Tack welds: minimum 3 tacks for small pipe, 4 for larger. Must be strong — they stay in the weld. "
            "Bridge tacks: temporary tacks that are removed before welding through that area. "
            "Back purge: fill inside of pipe with argon to prevent sugaring on stainless and titanium."
        ),
    },
    {
        "id": "pipe_quiz_01",
        "category": "pipe",
        "type": "quiz",
        "text": "Quiz: Which pipe welding position qualifies all others?",
        "question": "Which pipe welding position automatically qualifies you for 1G, 2G, and 5G?",
        "choices": ["1G", "2G", "5G", "6G"],
        "answer": "6G",
    },

    # ══════════════════════════════════════════════════════════════════
    #  METALS
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "metal_001",
        "category": "metals",
        "type": "fact",
        "text": (
            "CARBON STEEL — WELDABILITY BY CARBON CONTENT: "
            "Low carbon / mild steel (0.05–0.30% C): ASTM A36, A572. Most weldable. No preheat for thin sections. "
            "Medium carbon (0.30–0.60% C): Preheat typically 300–500°F. Slow cool to prevent hardening. "
            "High carbon (>0.60% C): Very difficult — cracks easily. Requires preheat 500°F+, PWHT, specialized filler. "
            "Carbon equivalent formula: CE = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15. "
            "CE > 0.40 = preheat required. CE > 0.60 = very difficult to weld without special procedure. "
            "ASTM A36 CE is typically around 0.35–0.40 — borderline preheat."
        ),
    },
    {
        "id": "metal_002",
        "category": "metals",
        "type": "fact",
        "text": (
            "STAINLESS STEEL WELDING: "
            "Austenitic (300 series — 304, 316): Most weldable stainless. Filler: ER308L for 304, ER316L for 316. "
            "L grade (low carbon) prevents sensitization (carbide precipitation at grain boundaries → corrosion). "
            "Keep interpass temp below 350°F. Don't use excessive heat — distortion and sensitization. "
            "Back purge with argon on all open-root pipe welds to prevent sugaring (oxidation). "
            "Martensitic (400 series — 410, 420, 440): Preheat 400-600°F, PWHT required. Much harder to weld. "
            "Duplex stainless: strict heat input and interpass controls. Specialty procedures required. "
            "NEVER use carbon steel wire brush on stainless — embeds iron, causes corrosion."
        ),
    },
    {
        "id": "metal_003",
        "category": "metals",
        "type": "fact",
        "text": (
            "ALUMINUM WELDING: "
            "Alloy series: 1xxx (pure), 2xxx (Cu), 3xxx (Mn), 4xxx (Si), 5xxx (Mg), 6xxx (Mg+Si), 7xxx (Zn). "
            "6061 is the most welded aluminum — frames, extrusions, structural. Filler: ER4043 or ER5356. "
            "5052, 5083: marine grade, higher strength. Filler: ER5356. "
            "2xxx and 7xxx: crack-sensitive, often non-weldable by conventional methods. "
            "Oxide layer melts at 3,700°F; base metal at 1,200°F — always remove oxide first. "
            "Clean with acetone, then dedicated stainless brush. No contamination from carbon steel tools. "
            "Aluminum has no color change — it goes from solid to liquid without warning."
        ),
    },
    {
        "id": "metal_004",
        "category": "metals",
        "type": "fact",
        "text": (
            "TITANIUM WELDING: "
            "Extremely reactive with oxygen, nitrogen, and hydrogen above 500°F. "
            "Requires complete atmospheric protection — trailing shield and back purge with argon. "
            "Color inspection: silver = perfect, light gold = acceptable, dark gold = marginal, blue = contaminated, white/grey = reject. "
            "TIG only — DCEN, 100% Argon. No MIG for critical titanium. "
            "No iron contamination allowed — dedicated tools only. "
            "Used in: aerospace, medical implants, marine, motorsports. Premium process."
        ),
    },
    {
        "id": "metal_quiz_01",
        "category": "metals",
        "type": "quiz",
        "text": "Quiz: What filler wire is used for 304 stainless steel TIG welding?",
        "question": "What filler wire is correct for TIG welding 304 stainless steel?",
        "choices": ["ER70S-6", "ER308L", "ER316L", "ER4043"],
        "answer": "ER308L",
    },

    # ══════════════════════════════════════════════════════════════════
    #  WELDING MATH
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "math_001",
        "category": "math",
        "type": "fact",
        "text": (
            "FILLET WELD SIZE AND THROAT CALCULATIONS: "
            "Throat of a 45° equal-leg fillet weld = leg size × 0.707. "
            "Example: 1/4\" leg fillet → throat = 0.25 × 0.707 = 0.177\". "
            "Minimum fillet weld size per AWS D1.1 Table 5.8: "
            "Base metal 1/4\" or less → min 1/8\" fillet. "
            "Base metal over 1/4\" to 1/2\" → min 3/16\" fillet. "
            "Base metal over 1/2\" to 3/4\" → min 1/4\" fillet. "
            "Base metal over 3/4\" → min 5/16\" fillet. "
            "Maximum fillet weld size on material under 1/4\" = material thickness. "
            "On material 1/4\"+ = material thickness minus 1/16\"."
        ),
    },
    {
        "id": "math_002",
        "category": "math",
        "type": "fact",
        "text": (
            "PIPE MATH — CIRCUMFERENCE AND WELD CALCULATIONS: "
            "Circumference C = π × OD (outer diameter). "
            "Example: 6\" Schedule 40 pipe, OD = 6.625\" → C = 3.1416 × 6.625 = 20.81\". "
            "Nominal pipe size is NOT the OD — always check the pipe schedule chart. "
            "Common pipe ODs: 2\" nominal = 2.375\" OD; 4\" nominal = 4.5\" OD; 6\" nominal = 6.625\" OD. "
            "Wall thickness from schedule: Sch 40 = 0.154\" to 0.280\" depending on size. "
            "Total weld metal volume = π × OD × average groove area × number of passes."
        ),
    },
    {
        "id": "math_003",
        "category": "math",
        "type": "fact",
        "text": (
            "METAL WEIGHT CALCULATIONS: "
            "Steel weight = Volume × density. Steel density = 0.2833 lb/in³. "
            "Plate weight: Length (in) × Width (in) × Thickness (in) × 0.2833 = weight in lbs. "
            "Example: 24\" × 24\" × 0.25\" plate = 24 × 24 × 0.25 × 0.2833 = 40.8 lbs. "
            "Aluminum density = 0.0975 lb/in³ (about 1/3 of steel). "
            "Stainless steel density = 0.289 lb/in³ (slightly heavier than carbon steel). "
            "Pipe weight per foot is listed in pipe schedule charts — always use the chart for pipe."
        ),
    },
    {
        "id": "math_004",
        "category": "math",
        "type": "fact",
        "text": (
            "BEND ALLOWANCE FOR SHEET METAL: "
            "Bend allowance = (π / 180) × bend angle × (bend radius + K-factor × metal thickness). "
            "K-factor ≈ 0.33 for sharp bends (r < 2t), 0.44 for typical bends, 0.50 for gradual bends. "
            "Example: 90° bend, 1/4\" radius, 1/8\" thick steel, K = 0.44: "
            "BA = (3.14159 / 180) × 90 × (0.25 + 0.44 × 0.125) = 0.01745 × 90 × 0.305 = 0.479\". "
            "Flat blank length = sum of flat sections + all bend allowances. "
            "Always add bend allowance to layout before cutting — otherwise finished part is too short."
        ),
    },
    {
        "id": "math_005",
        "category": "math",
        "type": "fact",
        "text": (
            "HEAT INPUT CALCULATION: "
            "Heat Input (kJ/in) = (Amps × Volts × 60) ÷ (Travel Speed in in/min × 1000). "
            "Example: 150A × 24V, travel speed 10 in/min: "
            "HI = (150 × 24 × 60) ÷ (10 × 1000) = 216,000 ÷ 10,000 = 21.6 kJ/in. "
            "Higher heat input = more distortion, larger HAZ, reduced toughness in some steels. "
            "Code welds specify maximum heat input to protect material properties. "
            "Low-alloy high-strength steels (ASTM A514, A517) have strict max heat input limits."
        ),
    },
    {
        "id": "math_006",
        "category": "math",
        "type": "fact",
        "text": (
            "SHRINKAGE ALLOWANCES: "
            "Butt weld shrinkage: ~1/8\" (0.125\") per weld across the joint. "
            "Fillet weld angular distortion: varies by thickness and restraint. "
            "Longitudinal shrinkage along the weld: ~0.005\" to 0.010\" per inch of weld length. "
            "To control: backstep welding (weld in opposite direction of travel sequence), "
            "balanced welding (weld alternating sides), pre-bend (offset pieces opposite to expected distortion), "
            "heavy fixturing (clamp and tack heavily before welding). "
            "Plan shrinkage allowances INTO your layout before cutting parts."
        ),
    },
    {
        "id": "math_quiz_01",
        "category": "math",
        "type": "quiz",
        "text": "Quiz: What is the throat of a 3/8\" fillet weld?",
        "question": "What is the effective throat of a 3/8\" equal-leg fillet weld?",
        "choices": ["0.188\"", "0.265\"", "0.375\"", "0.530\""],
        "answer": "0.265\"",
    },

    # ══════════════════════════════════════════════════════════════════
    #  EQUIPMENT & MACHINES
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "equip_001",
        "category": "equipment",
        "type": "fact",
        "text": (
            "WELDING MACHINE TYPES: "
            "Transformer — AC output only, simplest, cheapest. Good for basic Stick (E6011, E6013). "
            "Rectifier — converts AC to DC. Better arc, less spatter than transformer. "
            "Engine-driven generator — DC or AC+DC, portable/field use, runs on gas or diesel. "
            "Inverter — modern, lightweight, most efficient. DC or AC/DC. Precise control. "
            "   Most new shop machines are inverters — Lincoln Electric Square Wave, Miller Dynasty, etc. "
            "Multi-process machines — MIG + Stick + TIG from one machine (Millermatic 252, Lincoln 210MP). "
            "Duty cycle: % of 10 minutes machine can weld at rated output. 60% = 6 min on, 4 min off."
        ),
    },
    {
        "id": "equip_002",
        "category": "equipment",
        "type": "fact",
        "text": (
            "ANGLE GRINDER SAFETY AND USE: "
            "Angle grinders are one of the most dangerous shop tools — proper technique is critical. "
            "Always use the correct disc type for the application — cutting disc for cutting, grinding disc for grinding. "
            "Never use a cutting disc for side grinding — it can shatter. "
            "Guard must be in place and positioned properly. "
            "Wear face shield over safety glasses, heavy gloves, long sleeves. "
            "Secure workpiece before grinding. "
            "Flap discs (80-120 grit) are ideal for weld prep and blending. "
            "Grinding down welds: use a Type 27 grinding wheel, work at 15-30° to the surface. "
            "Inspect disc for cracks/damage before mounting — cracked disc = explosion."
        ),
    },
    {
        "id": "equip_003",
        "category": "equipment",
        "type": "fact",
        "text": (
            "MEASURING AND LAYOUT TOOLS FOR WELDING: "
            "Speed square — checking 90° corners, marking cut lines. "
            "Combination square — 90° and 45° lines, also used as depth gauge. "
            "Framing square — large 90° checks for squareness of frames and assemblies. "
            "Protractor / digital angle gauge — setting and verifying angles. "
            "Tape measure — 25 ft minimum for fabrication work. "
            "Soapstone / silver marker — marks layout lines on metal (visible after cutting and grinding). "
            "Center punch — marks hole centers to prevent drill bit walking. "
            "Scribe — scratches permanent layout lines in metal."
        ),
    },

    # ══════════════════════════════════════════════════════════════════
    #  CUTTING PROCESSES
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "cut_001",
        "category": "cutting",
        "type": "fact",
        "text": (
            "PLASMA ARC CUTTING (PAC): "
            "Ionized gas (plasma) at 20,000°F cuts any electrically conductive metal. "
            "Can cut stainless steel, aluminum, copper, brass — not just ferrous metals (unlike oxy-fuel). "
            "Cut quality factors: amperage (match to material thickness), travel speed, standoff distance. "
            "Too slow = dross (slag) buildup on bottom edge. Too fast = incomplete cut, bevel. "
            "Standoff distance: 1/8\" from metal to shield (use drag shield for direct contact). "
            "Shielding gases: air (most common), nitrogen (cleaner on stainless), argon/hydrogen (best on stainless). "
            "PPE: shade 5-8 cutting goggles, hearing protection (plasma is LOUD), full PPE. "
            "Consumables: electrode, shield, swirl ring — check and replace regularly."
        ),
    },
    {
        "id": "cut_002",
        "category": "cutting",
        "type": "procedure",
        "text": (
            "OXY-ACETYLENE CUTTING (OFC) PROCEDURE: "
            "1) Set pressures: acetylene 5-10 PSI, oxygen 20-60 PSI (per tip chart). "
            "2) Open cylinder valves, then regulator adjusting screws to set pressure. "
            "3) Light torch: open acetylene valve 1/8 turn, ignite, adjust to carburizing flame. "
            "4) Open oxygen to get neutral flame (inner cone sharp and blue, no feather). "
            "5) Preheat metal: hold tip perpendicular, heat to cherry red (~1,600°F). "
            "6) Open cutting oxygen lever smoothly — metal burns (oxidizes), not melts. "
            "7) Maintain steady travel speed — listen for crisp cut sound. "
            "8) To extinguish: close cutting oxygen, close acetylene, close oxygen. "
            "9) After shutdown: close both cylinder valves, bleed lines, loosen regulators."
        ),
    },
    {
        "id": "cut_003",
        "category": "cutting",
        "type": "fact",
        "text": (
            "CARBON ARC GOUGING (CAC-A): "
            "Uses carbon electrode + compressed air to remove metal, gouge out defects, back-gouge roots. "
            "Set machine to DCEP, high amperage (150-1000A depending on carbon size). "
            "Air pressure: 80-100 PSI, air must flow to blow out molten metal behind electrode. "
            "Travel angle: 35-45° from work surface, push direction. "
            "Used for: removing bad welds, creating back-gouge for second-side weld, cast iron repair prep. "
            "Produces heavy smoke and spatter — maximum ventilation required. "
            "Carbon electrodes: copper-coated, available in 3/16\" to 3/4\" diameter."
        ),
    },

    # ══════════════════════════════════════════════════════════════════
    #  CERTIFICATION
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "cert_001",
        "category": "certification",
        "type": "fact",
        "text": (
            "AWS CERTIFICATIONS OVERVIEW: "
            "CW (Certified Welder) — performance qualification test to AWS D1.1, D1.2, D1.6, etc. "
            "CWI (Certified Welding Inspector) — written exam + experience + eye exam. No hands-on test. "
            "CWENG (Certified Welding Engineer) — engineering degree + experience + exam. "
            "CWE (Certified Welding Educator) — for welding instructors. "
            "CAWI (Associate Welding Inspector) — entry level inspector, no experience required for exam. "
            "ASME Section IX — pipe welder qualification for pressure vessels and boilers. "
            "API 1104 — pipeline welding qualification. Required for oil/gas pipeline work. "
            "AWS certifications are employer/task specific — re-test if you change process or position."
        ),
    },
    {
        "id": "cert_002",
        "category": "certification",
        "type": "fact",
        "text": (
            "AWS D1.1 WELDER QUALIFICATION TEST: "
            "Test positions: 1G (flat), 2G (horizontal), 3G (vertical), 4G (overhead). "
            "Plate test material: usually 3/8\" ASTM A36 plate. "
            "Joint type: usually V-groove butt joint with backing or open root. "
            "3G + 4G qualification qualifies you for 1G and 2G automatically. "
            "Test coupons are cut and bent (root bend and face bend) per AWS D1.1. "
            "Acceptance: no cracks longer than 1/8\", no porosity over 1/8\" diameter. "
            "Qualification is process-specific — MIG qualification doesn't qualify you for Stick. "
            "Re-qualification required if you haven't welded with that process in 6 months."
        ),
    },
    {
        "id": "cert_003",
        "category": "certification",
        "type": "fact",
        "text": (
            "TIPS FOR PASSING WELDING CERTIFICATION TESTS: "
            "Practice the exact joint, position, and process of your test before test day. "
            "Consistency beats perfection — a consistently average weld beats an uneven 'perfect' bead. "
            "Set up machine on scrap first — get the settings dialed before touching the test coupon. "
            "Clean the metal thoroughly — contamination is the #1 reason for failed coupons. "
            "Fill the crater — always cratering fill at the end. Crater cracks = automatic fail. "
            "Maintain arc length — especially at starts and stops. "
            "On bend tests, the bends reveal root quality — get your root fully fused. "
            "Mark coupon locations clearly — inspector needs to know which is root bend vs face bend."
        ),
    },
    {
        "id": "cert_quiz_01",
        "category": "certification",
        "type": "quiz",
        "text": "Quiz: Which AWS positions qualify all others for plate welding?",
        "question": "Which two plate test positions together qualify a welder for all four plate positions?",
        "choices": ["1G and 2G", "2G and 3G", "3G and 4G", "1G and 4G"],
        "answer": "3G and 4G",
    },

    # ══════════════════════════════════════════════════════════════════
    #  CAREER / JOBS
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "career_001",
        "category": "career",
        "type": "fact",
        "text": (
            "WELDING CAREER PATHS AND PAY: "
            "Entry-level shop welder (MIG, structural): $18–$25/hr. "
            "Certified structural welder (AWS D1.1): $25–$40/hr. "
            "Pipe welder (5G/6G cert): $35–$65/hr. Overtime and travel common. "
            "Pipeline welder (API 1104): $50–$100+/hr. High demand, extreme travel. "
            "TIG welder (aerospace/food-grade): $30–$55/hr. Cleaner work environment. "
            "Underwater welder (commercial diving + welding): $100–$300/hr when working. "
            "CWI (Certified Welding Inspector): $50,000–$100,000+ salary. "
            "Welding engineer: $75,000–$130,000+ salary. "
            "Shortage of certified welders — job market is strong nationwide."
        ),
    },
    {
        "id": "career_002",
        "category": "career",
        "type": "fact",
        "text": (
            "INDUSTRIES THAT HIRE WELDERS: "
            "Structural fabrication — buildings, bridges, infrastructure. High volume, consistent work. "
            "Pipeline — natural gas, oil, water pipelines. Highest pay, heavy travel. "
            "Shipbuilding / offshore — naval, commercial marine. Gulf Coast, Pacific Northwest. "
            "Aerospace — precision TIG, titanium, exotic alloys. Quality over speed. "
            "Automotive manufacturing — MIG and resistance welding. Robot operation. "
            "Power generation — pressure vessel and pipe, nuclear, fossil fuel, wind towers. "
            "HVAC / sheet metal — ductwork, stainless food equipment. "
            "Military / defense — vehicles, weapons systems, ship repair. "
            "Custom fabrication / art — lowest pay but creative freedom."
        ),
    },
    {
        "id": "career_003",
        "category": "career",
        "type": "fact",
        "text": (
            "BUILDING YOUR WELDING RESUME FROM TCAT: "
            "List all certifications earned — include test code (AWS D1.1, ASME IX), process, position. "
            "List all processes you're qualified on: SMAW, GMAW, GTAW, FCAW, PAC, OAW. "
            "List materials: carbon steel, stainless, aluminum, pipe. "
            "Blueprint reading is a marketable skill — list it. "
            "OSHA 10 card — required by many contractors, include it. "
            "Keep your certification cards current — re-test before they expire. "
            "Start with structural fabrication shops for experience, then pursue pipe work for higher pay. "
            "Local 798 (pipeliners) and other unions offer apprenticeships — ask your TCAT instructor."
        ),
    },

    # ══════════════════════════════════════════════════════════════════
    #  TCAT CURRICULUM DETAIL
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "tcat_001",
        "category": "tcat",
        "type": "fact",
        "text": (
            "TCAT UNION COUNTY — WELDING TECHNOLOGY PROGRAM OVERVIEW: "
            "18-week program covering fundamentals through advanced pipe welding. "
            "Processes covered: OAW (oxy-acetylene), SMAW (Stick), GMAW (MIG), FCAW (Flux-core), GTAW (TIG). "
            "Additional: Blueprint reading, weld symbols, pipe fit-up, NDT basics. "
            "Certifications: AWS D1.1 structural, OSHA 10-hour card. "
            "Class runs Monday–Friday, day session. Physical work — wear your PPE every day. "
            "Instructor expects PPE on before entering the shop — no exceptions from day one."
        ),
    },
    {
        "id": "tcat_002",
        "category": "tcat",
        "type": "fact",
        "text": (
            "TCAT WEEKS 1–4: SAFETY AND OXY-FUEL: "
            "Week 1–2: Shop safety, OSHA basics, PPE fitting, fire prevention, electrical safety, MSDS/SDS sheets. "
            "Week 3–4: Oxy-acetylene welding and cutting. "
            "  OAW: torch setup, flame types (carburizing, neutral, oxidizing), fusion welding, brazing. "
            "  OFC: oxy-fuel cutting, tip selection, cutting mild steel. "
            "Key skill: neutral flame recognition — sharp blue inner cone, no feather. "
            "Homework tip: memorize the cylinder safety rules — first quiz is always on gas cylinder safety."
        ),
    },
    {
        "id": "tcat_003",
        "category": "tcat",
        "type": "fact",
        "text": (
            "TCAT WEEKS 5–9: SMAW STICK WELDING: "
            "Week 5–6: SMAW flat position. E6013 (beginner rod), stringer beads, restart technique. "
            "Week 7: SMAW horizontal position. Work angle and travel angle adjustments. "
            "Week 8–9: SMAW vertical and overhead. E6013 and introduction to E7018. "
            "Key skills: consistent arc length, clean slag removal, steady travel speed. "
            "Grades on: bead appearance, penetration, no inclusions, restart quality. "
            "Pro tip: more stick out of the rod = longer arc = wider bead. Tight stick out = deep narrow bead."
        ),
    },
    {
        "id": "tcat_004",
        "category": "tcat",
        "type": "fact",
        "text": (
            "TCAT WEEKS 10–14: MIG/GMAW WELDING: "
            "Week 10: Machine setup, wire feed, gas setup, flat position MIG. "
            "Week 11: Horizontal MIG — lap joints and T-joints. "
            "Week 12–13: Vertical MIG — vertical up technique, triangle weave. "
            "Week 14: Overhead MIG — smaller puddle, faster travel, watch for drips. "
            "Key skills: machine setup from scratch, troubleshooting (porosity, spatter, wire bird-nesting). "
            "Introduction to FCAW (flux-core) in Week 14."
        ),
    },
    {
        "id": "tcat_005",
        "category": "tcat",
        "type": "fact",
        "text": (
            "TCAT WEEKS 15–18: TIG AND FINAL PROJECTS: "
            "Week 15–16: GTAW (TIG) — steel and stainless. Tungsten prep, filler feeding, foot pedal. "
            "Week 17: Blueprint reading review, weld symbols, certification test prep. "
            "Week 18: AWS D1.1 structural certification test (MIG or Stick). Final project completion. "
            "Certification test: 3G or 4G plate, your choice of process (check with instructor). "
            "Job readiness: resume prep, certifications portfolio, job application help. "
            "Final tip: Week 18 is when you prove what you've learned. Practice consistently in weeks 15-17."
        ),
    },
    {
        "id": "tcat_quiz_01",
        "category": "tcat",
        "type": "quiz",
        "text": "Quiz: What process does TCAT cover first after safety?",
        "question": "After safety orientation, what welding/cutting process is typically taught first at TCAT?",
        "choices": ["MIG (GMAW)", "Stick (SMAW)", "Oxy-Acetylene (OAW/OFC)", "TIG (GTAW)"],
        "answer": "Oxy-Acetylene (OAW/OFC)",
    },

    # ══════════════════════════════════════════════════════════════════
    #  DISTORTION CONTROL
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "distortion_001",
        "category": "process",
        "type": "fact",
        "text": (
            "DISTORTION CONTROL TECHNIQUES: "
            "Distortion happens because weld metal shrinks as it cools, pulling the base metal with it. "
            "Prevention methods: "
            "1) Minimize heat input — use smallest electrode/wire that does the job. "
            "2) Backstep welding — weld short segments in reverse of overall direction. "
            "3) Balanced welding — alternate welding sides on symmetrical joints. "
            "4) Pre-set (pre-bend) — offset parts opposite to expected distortion before welding. "
            "5) Clamps and fixtures — hold parts rigidly in position during welding. "
            "6) Tack sequence — evenly distributed tack welds close to final spacing. "
            "7) Peening — mechanically stretching hot weld metal to offset shrinkage (limited use). "
            "8) Skip welding — leave gaps, fill in sequence to distribute heat."
        ),
    },

    # ══════════════════════════════════════════════════════════════════
    #  PREHEAT AND PWHT
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "preheat_001",
        "category": "process",
        "type": "fact",
        "text": (
            "PREHEAT — WHY AND WHEN: "
            "Preheat slows the cooling rate of the weld and HAZ, reducing hydrogen cracking risk. "
            "Required when: base metal carbon equivalent > 0.40, thick sections, high-restraint joints, "
            "low ambient temperature (below 32°F always requires preheat on carbon steel). "
            "Preheat temperatures: "
            "A36/A572 under 1\" thick: 50°F minimum (warm metal, not cold). "
            "A36/A572 over 1\": 150-225°F. "
            "Medium carbon steel: 300-500°F. "
            "High-strength steel (A514): 50-125°F (low preheat to avoid overtemper). "
            "Check by touching temp stick or temp gun — 3\" from weld joint on base metal."
        ),
    },
    {
        "id": "preheat_quiz_01",
        "category": "process",
        "type": "quiz",
        "text": "Quiz: What does preheat primarily prevent in welding?",
        "question": "The primary purpose of preheating base metal before welding is to prevent:",
        "choices": ["Porosity", "Undercut", "Hydrogen-induced cracking", "Spatter"],
        "answer": "Hydrogen-induced cracking",
    },

    # ══════════════════════════════════════════════════════════════════
    #  GENERAL STUDY TIPS
    # ══════════════════════════════════════════════════════════════════

    {
        "id": "study_001",
        "category": "tcat",
        "type": "fact",
        "text": (
            "WELDING STUDENT STUDY TIPS: "
            "1) Learn the theory first — understand WHY before you practice HOW. "
            "2) Every hour in the classroom = more time welding in the booth. Pay attention. "
            "3) Watch your instructor's technique closely — look at arc length, travel speed, angle. "
            "4) Take notes. Especially settings: amperage, voltage, wire feed, gas flow. Write them down. "
            "5) Practice on scrap before working on test or project material. "
            "6) Listen to the arc — sound tells you as much as sight does. "
            "7) When something goes wrong, stop, identify the cause, then fix it. Don't just keep going. "
            "8) Keep your booth and tools clean. A dirty setup = poor welds. "
            "9) Help your classmates — teaching reinforces your own learning. "
            "10) Show up every day. Welding is a skill — you can't learn it from a book alone."
        ),
    },

]
