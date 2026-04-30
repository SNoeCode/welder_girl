export const weeklyUnits = [
  { week: "Week 1–2", title: "Shop Safety & Orientation", topics: ["PPE identification & fitting", "Fire safety & extinguisher use", "Electrical hazard awareness", "Shop rules & OSHA basics", "Material Safety Data Sheets (MSDS)"], tip: "Day 1 tip: Know where every fire extinguisher is before you touch a machine." },
  { week: "Week 3–4", title: "Oxy-Fuel Cutting (OFC)", topics: ["Gas cylinder safety & storage", "Regulator & hose setup", "Torch lighting & shutdown procedure", "Straight-line & bevel cutting", "Tip selection by metal thickness"], tip: "The flame should be neutral (no feather). Too much oxygen = oxidizing flame = bad cuts." },
  { week: "Week 5–6", title: "Plasma Arc Cutting (PAC)", topics: ["Plasma machine setup & grounding", "Amperage settings by material", "Cutting speeds & travel technique", "Edge quality & dross removal", "Consumable replacement"], tip: "Move too slow = dross buildup. Move too fast = incomplete cut. Find your sweet spot on scrap first." },
  { week: "Week 7–9", title: "SMAW — Stick Welding", topics: ["Electrode classification (E6010, E6013, E7018)", "Machine polarity (DCEP vs DCEN)", "Arc striking technique", "Running stringer & weave beads", "Joint types: butt, tee, lap, corner"], tip: "E6013 is the beginner's best friend. Forgiving, easy to strike, good looking bead." },
  { week: "Week 10–12", title: "MIG / GMAW Welding", topics: ["Wire feed speed & voltage relationship", "Shielding gas: 75/25 Argon/CO2", "Push vs pull technique", "Flat, horizontal, vertical, overhead positions", "Common defects & fixes"], tip: "MIG = 'hot glue gun of welding.' Listen for the sizzling bacon sound — that's your target." },
  { week: "Week 13–15", title: "TIG / GTAW Welding", topics: ["Tungsten prep: 2% thoriated or ceriated", "Foot pedal amperage control", "Filler rod feeding technique", "Aluminum welding (AC current)", "Stainless steel technique"], tip: "TIG is the hardest process. Both hands + foot pedal. Slow down, breathe, watch the puddle." },
  { week: "Week 16–17", title: "Blueprint Reading & Weld Symbols", topics: ["Orthographic & isometric views", "AWS weld symbols breakdown", "Dimensions & tolerances", "Bill of materials reading", "Fabrication drawing interpretation"], tip: "The reference line is everything. Arrow side vs other side determines WHERE the weld goes." },
  { week: "Week 18", title: "Final Projects & Certification Prep", topics: ["Weld inspection & testing methods", "Visual inspection criteria (AWS D1.1)", "Certification test positions (1G, 2G, 3G, 4G)", "Portfolio & project completion", "Written exam review"], tip: "For cert tests: consistency beats perfection. Consistent travel speed, consistent arc length." },
];

export const safetyTopics = [
  { icon: "🥽", title: "Eye & Face Protection", level: "CRITICAL", desc: "Auto-darkening welding helmet shade 10–13 for arc welding. Shade 5 for gas welding/cutting. Always wear clear safety glasses UNDER your helmet — sparks bounce. Never look at an arc without proper protection, even for a split second. Flash burn feels like sand in your eyes 6 hours later." },
  { icon: "🧤", title: "Hand & Body PPE", level: "CRITICAL", desc: "Leather welding gloves — heavy for SMAW/MIG, lighter gauntlet style for TIG. Flame-resistant (FR) jacket or leather sleeves. No synthetics EVER — polyester and nylon melt to skin. Steel-toed leather boots, full coverage pants (no cuffs that catch sparks). Long sleeves always." },
  { icon: "💨", title: "Ventilation & Fume Control", level: "CRITICAL", desc: "Welding fumes are toxic — manganese, chromium, zinc depending on material. NEVER weld in an enclosed space without local exhaust ventilation. Keep your head OUT of the plume. Use fume extractors when available. For stainless or coated metals, use a supplied-air respirator." },
  { icon: "🔥", title: "Fire Prevention", level: "HIGH", desc: "Clear a 35-foot radius of all flammables before striking an arc. Hot metal looks IDENTICAL to cold metal — always assume it's hot. Use 'HOT' chalk or just tell others nearby. Keep ABC fire extinguisher within arm's reach. Check for hidden fires 30 minutes after finishing." },
  { icon: "⚡", title: "Electrical Safety", level: "HIGH", desc: "Never touch the electrode holder and workpiece simultaneously. Always inspect leads and connections before use. Keep body insulated — dry gloves, dry boots, dry floor. Never wrap cables around your body. Turn machine OFF when changing electrodes or moving work." },
  { icon: "🧪", title: "Hazardous Materials", level: "HIGH", desc: "Galvanized steel releases zinc oxide fumes — causes metal fume fever (flu-like symptoms). Painted or coated metals release toxic fumes. Lead paint = extremely dangerous. When in doubt, grind coating off the weld area first. Never weld near degreasing solvents — chlorinated vapors + arc = phosgene gas." },
  { icon: "🏋️", title: "Ergonomics & Physical Safety", level: "MEDIUM", desc: "Welding is physical work. Lift with your legs. Position your work to avoid awkward postures. Take breaks — heat stress is real. Stay hydrated. Noise from grinding and plasma can cause hearing loss — use ear protection." },
];

export const terms = [
  { term: "Amperage (Amps)", def: "The amount of electrical current flowing through the arc. Higher amps = more heat = deeper penetration. Too high = burn-through. Too low = poor fusion, cold lap." },
  { term: "Arc", def: "The sustained electrical discharge between the electrode and base metal that produces the heat for welding. The arc temperature reaches 6,500°F+." },
  { term: "Arc Length", def: "Distance between the electrode tip and the base metal. Too long = wide, flat, porous bead. Too short = electrode sticking. Rule of thumb: equal to electrode diameter." },
  { term: "Base Metal", def: "The metal being welded, cut, or prepared — the workpiece itself. Also called parent metal." },
  { term: "Bead", def: "A single run of weld metal deposited along a joint. Stringer bead = straight with no side motion. Weave bead = side-to-side motion for wider coverage." },
  { term: "Burn-Through", def: "Excessive penetration that melts completely through the base metal. Caused by too much heat, too slow travel, or metal too thin for the setting." },
  { term: "Cold Lap", def: "A weld defect where the bead lays ON TOP of the base metal without fusing to it. Caused by insufficient heat or too fast travel. Looks welded but isn't." },
  { term: "Electrode", def: "The metal rod (SMAW) or wire (MIG/TIG) that conducts current. In SMAW, the electrode also supplies filler metal as it melts. In TIG, it's non-consumable tungsten." },
  { term: "Filler Metal", def: "Material added to the weld joint to fill the gap and build up the weld bead. Must match or be compatible with base metal." },
  { term: "Flux", def: "Coating on stick electrodes that burns to create shielding gas and slag, protecting the molten puddle from atmospheric contamination (oxygen, nitrogen, hydrogen)." },
  { term: "HAZ", def: "Heat Affected Zone — the area around the weld that was changed by heat but not melted. Metal properties change here. Can cause brittleness in some alloys." },
  { term: "Interpass Temperature", def: "Temperature of the base metal between weld passes. Too hot = grain growth, distortion. Too cold = cracking risk. Check specs for your material." },
  { term: "Joint", def: "The location where two pieces of metal are joined. Types: Butt (end to end), Tee (90°), Lap (overlapping), Corner, Edge." },
  { term: "Penetration", def: "How deep the fusion goes into the base metal. Full penetration = weld fused through entire thickness. Incomplete penetration = weld defect." },
  { term: "Polarity", def: "Direction of current flow. DCEP (reverse) = electrode positive = more heat at electrode = deeper penetration. DCEN (straight) = electrode negative = more heat at work." },
  { term: "Porosity", def: "Gas pockets trapped in the solidified weld bead. Caused by contamination, moisture, wrong shielding gas, or too long arc. Weakens the weld." },
  { term: "Puddle", def: "The pool of molten metal that forms during welding. Controlling puddle size, shape, and movement IS welding. Watch the leading edge, not the arc." },
  { term: "Root Pass", def: "The first pass in a multi-pass weld, deposited at the bottom of the joint. Must achieve full fusion at the root — most critical pass." },
  { term: "Slag", def: "Non-metallic byproduct of flux that floats on top of the weld. Must be completely removed (chipped and wire brushed) before next pass or it becomes an inclusion defect." },
  { term: "Spatter", def: "Droplets of metal expelled from the arc that land outside the weld. Not a defect in the weld itself but messy and time-consuming to clean. Reduce with correct settings." },
  { term: "Tack Weld", def: "Small temporary weld used to hold pieces in alignment before full welding. Should be small enough to be remelted and incorporated into the final weld." },
  { term: "Undercut", def: "A groove melted into base metal beside the weld toe that isn't filled by weld metal. Stress concentrator = weld defect. Caused by too high current or bad angle." },
  { term: "Voltage", def: "The electrical pressure driving current across the arc. In MIG: higher voltage = longer arc = wider, flatter bead. Voltage and wire feed speed must be balanced." },
  { term: "Weld Symbol", def: "Standardized AWS symbol on blueprints that communicates weld type, size, location, and other requirements. Arrow points to the joint. Reference line holds all info." },
];

export const mathTopics = [
  {
    title: "Bend Allowance",
    formula: "BA = (π ÷ 180) × Angle × (Radius + K-factor × Thickness)",
    example: "90° bend, 1/4\" radius, 1/8\" thick, K=0.44 → BA = (3.14/180) × 90 × (0.25 + 0.44 × 0.125) = 0.435\"",
    desc: "How much extra flat length you need to account for when bending metal. Always add bend allowance to your layout before cutting.",
  },
  {
    title: "Fillet Weld Size & Throat",
    formula: "Effective Throat = 0.707 × Leg Size",
    example: "3/8\" fillet weld → Throat = 0.707 × 0.375 = 0.265\"",
    desc: "The throat is the actual load-bearing dimension. A 1/4\" fillet weld on 1/4\" plate is the minimum standard for structural work.",
  },
  {
    title: "Pipe Circumference & Layout",
    formula: "Circumference = π × OD (Outer Diameter)",
    example: "4\" schedule 40 pipe (OD = 4.5\") → C = 3.14159 × 4.5 = 14.14\"",
    desc: "Used for pipe wrap templates, saddle cuts, and calculating weld travel distance around a pipe.",
  },
  {
    title: "Weld Shrinkage Allowance",
    formula: "~1/8\" per foot of weld for butt joints (steel)\n~3/16\" per foot for fillet welds",
    example: "2-foot butt weld → allow 1/4\" extra in your layout for shrinkage",
    desc: "Metal contracts as it cools. Failure to account for shrinkage causes distortion and parts that don't fit. Add shrinkage allowance BEFORE welding.",
  },
  {
    title: "Amperage Rule of Thumb (SMAW)",
    formula: "Amps ≈ Electrode diameter (in thousandths of an inch)",
    example: "1/8\" (0.125\") electrode = 125 amps starting point. 3/32\" = ~90 amps.",
    desc: "Quick field calculation. Adjust ±15% based on position (lower for overhead), base metal thickness, and joint type.",
  },
  {
    title: "Heat Input Calculation",
    formula: "Heat Input (kJ/in) = (Amps × Volts × 60) ÷ (Travel Speed in/min × 1000)",
    example: "150A × 24V × 60 ÷ (10 in/min × 1000) = 21.6 kJ/in",
    desc: "Higher heat input = more distortion, larger HAZ, potential grain growth. Critical for welding on code work and high-strength steels.",
  },
];

export const checklist = [
  {
    category: "👕 Uniforms — Est. $580",
    items: [
      "3 Pairs of Denim Blue Jeans — $75.00",
      "3 Gray T-shirts (no logos) — $30.00",
      "Leather Belt — $30.00",
      "Welding Jacket (Blue canvas body w/ leather sleeves) — $60.00",
      "3 Pair Blue Denim Long Sleeve Button Down Work Shirts w/ Pockets — $75.00",
      "4 Pairs of Welding Gloves — $40.00",
      "Steel Toe Leather Work Boots — $140.00",
      "Safety Glasses — $10.00",
      "Welding Hood (#10 Shade Lens) — $85.00",
      "Clear Face Shield - Headgear — $20.00",
      "Shade 5 Cutting Goggles — $15.00",
    ],
  },
  {
    category: "📚 Books & Supplies — Est. $305",
    items: [
      "Cengage Unlimited 12 Month (ISBN: 9780357700044) — $305.00",
      "Computer + internet connection (for coursework outside class)",
    ],
  },
  {
    category: "🔧 Trimester 1 Tools — Est. $383",
    items: [
      "14\" Metal Half Round File — $18.00",
      "Standard Tape Measure — $5.00",
      "Striker — $4.00",
      "Wire Brush – 6\" Stainless Steel w/ wood handle — $5.00",
      "Chipping Hammer — $9.00",
      "4.5\" Angle Grinder – Corded — $120.00",
      "10\" Crescent Wrench — $15.00",
      "Mig Pliers — $20.00",
      "4.5\" Grinding Disks (5) — $25.00",
      "Welding Hat — $8.00",
      "11\" Vice Grip Locking C-Clamp (2) — $66.00",
      "2 Pairs Ear Plugs — $1.00",
      "1 Pair Channel Locks Pliers — $22.00",
      "Particulate Respirator — $5.00",
      "4.5\" Flat Disc – 40 or 60 Grit (5) — $35.00",
      "Quick Connect Inert Gas Coupler — $25.00",
    ],
  },
  {
    category: "⚡ Trimester 2 Tools — Est. $358",
    items: [
      "Stainless Steel Wire Brush — $8.00",
      "TIG Gloves — $15.00",
      "TIG Collet 1/8\" — $10.00",
      "TIG Collet Body 1/8\" — $15.00",
      "8\" Bolt Cutters or Lineman Pliers — $50.00",
      "TIG Black Cap Long — $8.00",
      "TIG Cup #4, #6, and #8 — $12.00",
      "Tungsten 2% Thoriated (1/8\" x 7\") Pack of 10 — $90.00",
      "TIG Welding Torch Package — $150.00",
    ],
  },
  {
    category: "☀️ Day 1 Non-Negotiables",
    items: [
      "All PPE on before entering the shop floor",
      "No synthetic clothing — only cotton or FR fabric",
      "Hair tied back or tucked in cap",
      "All jewelry removed (rings, watches, necklaces)",
      "Steel-toed boots ON, not sneakers",
      "Eat a real meal — it's physical work",
      "Bring a water bottle",
      "Know where the fire extinguishers are",
      "Know where the eyewash station is",
    ],
  },
];

export const quizBank = [
  { q: "What shade lens is required for arc welding (SMAW/MIG/TIG)?", options: ["Shade 3–4", "Shade 5–6", "Shade 10–13", "Any shade is fine"], answer: 2 },
  { q: "What does HAZ stand for?", options: ["Hot Arc Zone", "Heat Affected Zone", "Heavy Alloy Zone", "High Amperage Zone"], answer: 1 },
  { q: "Porosity in a weld is primarily caused by:", options: ["Too much heat", "Trapped gas pockets from contamination", "Too slow travel speed", "Thick base metal"], answer: 1 },
  { q: "A tack weld is used to:", options: ["Finish the final weld pass", "Hold pieces in position temporarily", "Test electrode quality", "Apply flux evenly"], answer: 1 },
  { q: "Higher amperage in SMAW welding results in:", options: ["Less penetration", "Wider but shallower bead", "More heat and deeper penetration", "No change to the weld"], answer: 2 },
  { q: "What does DCEP (reverse polarity) mean?", options: ["Current flows from work to electrode", "Electrode is positive, work is negative", "AC current only", "Direct current electrode negative"], answer: 1 },
  { q: "The effective throat of a fillet weld is:", options: ["Equal to the leg size", "0.707 × leg size", "2 × leg size", "0.5 × leg size"], answer: 1 },
  { q: "Galvanized steel is dangerous to weld because:", options: ["It's too hard to melt", "It produces zinc oxide fumes causing metal fume fever", "It causes porosity only", "It doesn't conduct electricity"], answer: 1 },
  { q: "What shielding gas is most common for MIG welding mild steel?", options: ["100% CO2", "100% Argon", "75% Argon / 25% CO2", "Pure Helium"], answer: 2 },
  { q: "Undercut in a weld is caused by:", options: ["Too low amperage", "Too high amperage or bad electrode angle", "Correct travel speed", "Too much filler metal"], answer: 1 },
  { q: "On a blueprint, the arrow side means:", options: ["Weld on the opposite side from the arrow", "Weld on the side the arrow points to", "Weld on both sides", "Weld anywhere on the joint"], answer: 1 },
  { q: "Metal fume fever is caused by welding:", options: ["Stainless steel only", "Galvanized or zinc-coated steel", "Low carbon steel", "Aluminum"], answer: 1 },
];

export const aiKeywords = [
  { words: ["ppe", "helmet", "gloves", "protect", "gear", "safety equipment"], response: "For SMAW/MIG/TIG you need: auto-darkening helmet (shade 10-13), leather welding gloves, flame-resistant jacket, steel-toed leather boots, and clear safety glasses under your helmet. No synthetics — they melt to skin. Check the Safety tab for full detail on each piece." },
  { words: ["mig", "gmaw", "wire feed", "shielding gas"], response: "MIG (GMAW) uses a continuously fed wire electrode and shielding gas — usually 75% Argon / 25% CO2 for mild steel. Listen for that sizzling bacon sound — that's your target. Key settings: wire feed speed (affects amperage) and voltage (affects arc length and bead width)." },
  { words: ["stick", "smaw", "electrode", "rod", "e6013", "e7018", "e6010"], response: "SMAW (stick) is your first welding process at TCAT. E6013 is your beginner rod — forgiving, easy to strike, nice looking bead. E7018 is for structural work. Rule of thumb: amps ≈ electrode diameter in thousandths (1/8\" rod = ~125A). Strike the arc like striking a match, not stabbing." },
  { words: ["tig", "gtaw", "tungsten", "foot pedal", "aluminum"], response: "TIG is the most precise and most difficult process. Non-consumable tungsten electrode, separate filler rod fed by hand, foot pedal controls amperage. For steel: DCEN, 2% ceriated tungsten, pointed tip. For aluminum: AC current, balled tungsten tip. Both hands plus foot coordination — slow down and watch the puddle." },
  { words: ["math", "formula", "calculate", "bend", "shrinkage"], response: "Check the Math tab! Key ones: Bend Allowance = (π/180) × Angle × (Radius + K × Thickness). Fillet throat = 0.707 × leg size. Amps rule of thumb = electrode diameter in thousandths. Shrinkage = ~1/8\" per foot of butt weld." },
  { words: ["fire", "fume", "toxic", "ventilation", "burn", "hot"], response: "Fire safety: clear 35-foot radius of flammables, keep ABC extinguisher close, hot metal looks identical to cold — ALWAYS assume hot. For fumes: keep your head out of the plume, use local exhaust when available. For galvanized steel, use a respirator — zinc fumes cause metal fume fever." },
  { words: ["porosity", "undercut", "cold lap", "defect", "crack", "inclusion"], response: "Common defects: Porosity = gas pockets from contamination. Undercut = groove beside weld toe from too high amps or bad angle. Cold lap = bead on top without fusion (too cold/fast). Slag inclusion = trapped slag from not cleaning between passes. All covered in Week 18 inspection section." },
  { words: ["cert", "certification", "test", "pass", "position", "1g", "2g", "3g"], response: "For cert tests: 1G (flat), 2G (horizontal), 3G (vertical), 4G (overhead). Plate tests are usually 3/8\" plate. Consistency beats perfection on test day — consistent arc length, consistent travel speed, consistent angle. The coupon gets bend tested so root must fully fuse." },
  { words: ["week", "class", "curriculum", "schedule", "first day"], response: "Your curriculum is in the Class tab — 18 weeks. Week 1-2: safety. Week 3-4: oxy-fuel cutting. Week 5-6: plasma cutting. Week 7-9: SMAW stick. Week 10-12: MIG. Week 13-15: TIG. Week 16-17: blueprints. Week 18: final projects & cert prep." },
  { words: ["steel", "aluminum", "stainless", "metal", "alloy"], response: "Common metals: Mild steel (most common, easy to weld), Stainless steel (no cross-contamination with carbon steel tools, needs proper rod), Aluminum (AC TIG or MIG with pure argon, clean it religiously), Cast iron (pre-heat required). Each has different requirements — ask me about a specific one." },
];

export function getAIResponse(input) {
  const lower = input.toLowerCase();
  for (const item of aiKeywords) {
    if (item.words.some(w => lower.includes(w))) return item.response;
  }
  const defaults = [
    "Great question! Welding is all about heat control, travel speed, and arc length working together. What specific process or topic are you asking about? I can go deep on SMAW, MIG, TIG, safety, math, or metal types.",
    "That's covered in your TCAT curriculum! The key is building muscle memory through repetition. What aspect do you want to break down — process, safety, math, or defects?",
    "Always go back to basics: correct PPE, proper machine setup, clean base metal, correct polarity. Most welding problems trace back to one of these four. What's the specific issue?",
    "Check the Safety and Terms tabs for reference. If it's a process question, I can walk you through step by step. What are you working on?",
  ];
  return defaults[Math.floor(Math.random() * defaults.length)];
}
