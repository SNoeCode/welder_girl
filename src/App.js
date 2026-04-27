import { useState } from "react";
import "./App.css";

// ── DATA ──────────────────────────────────────────────────────────────────────

const weeklyUnits = [
  { week: "Week 1–2", title: "Shop Safety & Orientation", topics: ["PPE identification & fitting", "Fire safety & extinguisher use", "Electrical hazard awareness", "Shop rules & OSHA basics", "Material Safety Data Sheets (MSDS)"], tip: "Day 1 tip: Know where every fire extinguisher is before you touch a machine." },
  { week: "Week 3–4", title: "Oxy-Fuel Cutting (OFC)", topics: ["Gas cylinder safety & storage", "Regulator & hose setup", "Torch lighting & shutdown procedure", "Straight-line & bevel cutting", "Tip selection by metal thickness"], tip: "The flame should be neutral (no feather). Too much oxygen = oxidizing flame = bad cuts." },
  { week: "Week 5–6", title: "Plasma Arc Cutting (PAC)", topics: ["Plasma machine setup & grounding", "Amperage settings by material", "Cutting speeds & travel technique", "Edge quality & dross removal", "Consumable replacement"], tip: "Move too slow = dross buildup. Move too fast = incomplete cut. Find your sweet spot on scrap first." },
  { week: "Week 7–9", title: "SMAW — Stick Welding", topics: ["Electrode classification (E6010, E6013, E7018)", "Machine polarity (DCEP vs DCEN)", "Arc striking technique", "Running stringer & weave beads", "Joint types: butt, tee, lap, corner"], tip: "E6013 is the beginner's best friend. Forgiving, easy to strike, good looking bead." },
  { week: "Week 10–12", title: "MIG / GMAW Welding", topics: ["Wire feed speed & voltage relationship", "Shielding gas: 75/25 Argon/CO2", "Push vs pull technique", "Flat, horizontal, vertical, overhead positions", "Common defects & fixes"], tip: "MIG = 'hot glue gun of welding.' Listen for the sizzling bacon sound — that's your target." },
  { week: "Week 13–15", title: "TIG / GTAW Welding", topics: ["Tungsten prep: 2% thoriated or ceriated", "Foot pedal amperage control", "Filler rod feeding technique", "Aluminum welding (AC current)", "Stainless steel technique"], tip: "TIG is the hardest process. Both hands + foot pedal. Slow down, breathe, watch the puddle." },
  { week: "Week 16–17", title: "Blueprint Reading & Weld Symbols", topics: ["Orthographic & isometric views", "AWS weld symbols breakdown", "Dimensions & tolerances", "Bill of materials reading", "Fabrication drawing interpretation"], tip: "The reference line is everything. Arrow side vs other side determines WHERE the weld goes." },
  { week: "Week 18", title: "Final Projects & Certification Prep", topics: ["Weld inspection & testing methods", "Visual inspection criteria (AWS D1.1)", "Certification test positions (1G, 2G, 3G, 4G)", "Portfolio & project completion", "Written exam review"], tip: "For cert tests: consistency beats perfection. Consistent travel speed, consistent arc length." },
];

const safetyTopics = [
  { icon: "🥽", title: "Eye & Face Protection", level: "CRITICAL", desc: "Auto-darkening welding helmet shade 10–13 for arc welding. Shade 5 for gas welding/cutting. Always wear clear safety glasses UNDER your helmet — sparks bounce. Never look at an arc without proper protection, even for a split second. Flash burn feels like sand in your eyes 6 hours later." },
  { icon: "🧤", title: "Hand & Body PPE", level: "CRITICAL", desc: "Leather welding gloves — heavy for SMAW/MIG, lighter gauntlet style for TIG. Flame-resistant (FR) jacket or leather sleeves. No synthetics EVER — polyester and nylon melt to skin. Steel-toed leather boots, full coverage pants (no cuffs that catch sparks). Long sleeves always." },
  { icon: "💨", title: "Ventilation & Fume Control", level: "CRITICAL", desc: "Welding fumes are toxic — manganese, chromium, zinc depending on material. NEVER weld in an enclosed space without local exhaust ventilation. Keep your head OUT of the plume. Use fume extractors when available. For stainless or coated metals, use a supplied-air respirator." },
  { icon: "🔥", title: "Fire Prevention", level: "HIGH", desc: "Clear a 35-foot radius of all flammables before striking an arc. Hot metal looks IDENTICAL to cold metal — always assume it's hot. Use 'HOT' chalk or just tell others nearby. Keep ABC fire extinguisher within arm's reach. Check for hidden fires 30 minutes after finishing." },
  { icon: "⚡", title: "Electrical Safety", level: "HIGH", desc: "Never touch the electrode holder and workpiece simultaneously. Always inspect leads and connections before use. Keep body insulated — dry gloves, dry boots, dry floor. Never wrap cables around your body. Turn machine OFF when changing electrodes or moving work." },
  { icon: "🧪", title: "Hazardous Materials", level: "HIGH", desc: "Galvanized steel releases zinc oxide fumes — causes metal fume fever (flu-like symptoms). Painted or coated metals release toxic fumes. Lead paint = extremely dangerous. When in doubt, grind coating off the weld area first. Never weld near degreasing solvents — chlorinated vapors + arc = phosgene gas." },
  { icon: "🏋️", title: "Ergonomics & Physical Safety", level: "MEDIUM", desc: "Welding is physical work. Lift with your legs. Position your work to avoid awkward postures. Take breaks — heat stress is real. Stay hydrated. Noise from grinding and plasma can cause hearing loss — use ear protection." },
];

const terms = [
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
  { term: "Post-Weld Heat Treatment (PWHT)", def: "Controlled heating and cooling after welding to relieve residual stress and restore material properties. Required for some codes and materials." },
  { term: "Puddle", def: "The pool of molten metal that forms during welding. Controlling puddle size, shape, and movement IS welding. Watch the leading edge, not the arc." },
  { term: "Root Pass", def: "The first pass in a multi-pass weld, deposited at the bottom of the joint. Must achieve full fusion at the root — most critical pass." },
  { term: "Slag", def: "Non-metallic byproduct of flux that floats on top of the weld. Must be completely removed (chipped and wire brushed) before next pass or it becomes an inclusion defect." },
  { term: "Spatter", def: "Droplets of metal expelled from the arc that land outside the weld. Not a defect in the weld itself but messy and time-consuming to clean. Reduce with correct settings." },
  { term: "Tack Weld", def: "Small temporary weld used to hold pieces in alignment before full welding. Should be small enough to be remelted and incorporated into the final weld." },
  { term: "Undercut", def: "A groove melted into base metal beside the weld toe that isn't filled by weld metal. Stress concentrator = weld defect. Caused by too high current or bad angle." },
  { term: "Voltage", def: "The electrical pressure driving current across the arc. In MIG: higher voltage = longer arc = wider, flatter bead. Voltage and wire feed speed must be balanced." },
  { term: "Weld Symbol", def: "Standardized AWS symbol on blueprints that communicates weld type, size, location, and other requirements. Arrow points to the joint. Reference line holds all info." },
];

const mathTopics = [
  {
    title: "Bend Allowance",
    formula: "BA = (π ÷ 180) × Angle × (Radius + K-factor × Thickness)",
    example: "90° bend, 1/4\" radius, 1/8\" thick, K=0.44 → BA = (3.14/180) × 90 × (0.25 + 0.44 × 0.125) = 0.435\"",
    desc: "How much extra flat length you need to account for when bending metal. Always add bend allowance to your layout before cutting."
  },
  {
    title: "Fillet Weld Size & Throat",
    formula: "Effective Throat = 0.707 × Leg Size",
    example: "3/8\" fillet weld → Throat = 0.707 × 0.375 = 0.265\"",
    desc: "The throat is the actual load-bearing dimension. A 1/4\" fillet weld on 1/4\" plate is the minimum standard for structural work."
  },
  {
    title: "Pipe Circumference & Layout",
    formula: "Circumference = π × OD (Outer Diameter)",
    example: "4\" schedule 40 pipe (OD = 4.5\") → C = 3.14159 × 4.5 = 14.14\"",
    desc: "Used for pipe wrap templates, saddle cuts, and calculating weld travel distance around a pipe."
  },
  {
    title: "Weld Shrinkage Allowance",
    formula: "~1/8\" per foot of weld for butt joints (steel)\n~3/16\" per foot for fillet welds",
    example: "2-foot butt weld → allow 1/4\" extra in your layout for shrinkage",
    desc: "Metal contracts as it cools. Failure to account for shrinkage causes distortion and parts that don't fit. Add shrinkage allowance BEFORE welding."
  },
  {
    title: "Amperage Rule of Thumb (SMAW)",
    formula: "Amps ≈ Electrode diameter (in thousandths of an inch)",
    example: "1/8\" (0.125\") electrode = 125 amps starting point. 3/32\" = ~90 amps.",
    desc: "Quick field calculation. Adjust ±15% based on position (lower for overhead), base metal thickness, and joint type."
  },
  {
    title: "Pipe Saddle Cut (Miter)",
    formula: "Use the formula: cut depth = radius × (1 - cos θ) for each point around pipe",
    example: "For a 90° branch on same-size pipe: max depth = pipe radius at 0°, zero at 90°",
    desc: "Used to fit pipe branches. In practice, use a pipe wrap template or saddle-cutting torch guide."
  },
  {
    title: "Heat Input Calculation",
    formula: "Heat Input (kJ/in) = (Amps × Volts × 60) ÷ (Travel Speed in/min × 1000)",
    example: "150A × 24V × 60 ÷ (10 in/min × 1000) = 21.6 kJ/in",
    desc: "Higher heat input = more distortion, larger HAZ, potential grain growth. Critical for welding on code work and high-strength steels."
  },
];

const checklist = [
  {
    category: "🥽 PPE — Must Have Day 1",
    items: [
      "Auto-darkening welding helmet (shade 10–13) — ~$50–$150",
      "Clear safety glasses to wear UNDER helmet",
      "Leather welding gloves (heavy duty, gauntlet style)",
      "Flame-resistant welding jacket OR leather sleeves",
      "Steel-toed leather work boots",
      "Ear plugs (foam, 33dB rating)",
      "Leather welding cap or skull cap (protect your head from sparks)",
    ]
  },
  {
    category: "🔧 Hand Tools to Own",
    items: [
      "Chipping hammer (for removing slag)",
      "Wire brush (steel, stiff bristles)",
      "Speed square (7\" aluminum)",
      "Tape measure (25 ft)",
      "Soapstone marker OR silver streak marker",
      "Welding pliers / MIG pliers",
      "Center punch",
      "Flat file and round file",
      "Combination square",
      "Clamps (C-clamps, at least 4)",
    ]
  },
  {
    category: "📐 Measuring & Layout",
    items: [
      "Framing square",
      "Protractor or bevel gauge",
      "Scribe or scratch awl",
      "Ruler (metal, 12\")",
      "Calculator (for welding math)",
    ]
  },
  {
    category: "📚 School Supplies",
    items: [
      "Notebook — 3 subject spiral",
      "Pens & pencils",
      "Folder or binder for handouts",
      "Highlighters (color code by topic)",
      "Phone mount or stand (for this app at the bench)",
    ]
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
      "Hydration — bring a water bottle",
      "Know where the fire extinguishers are",
      "Know where the eyewash station is",
      "Phone on silent, but WeldPro ready to reference",
    ]
  },
];

const quizBank = [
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
  { q: "Before making a weld on a blueprint, the arrow side means:", options: ["Weld on the opposite side from the arrow", "Weld on the side the arrow points to", "Weld on both sides", "Weld anywhere on the joint"], answer: 1 },
  { q: "Metal fume fever is caused by welding:", options: ["Stainless steel only", "Galvanized or zinc-coated steel", "Low carbon steel", "Aluminum"], answer: 1 },
];

const aiResponses = {
  keywords: [
    { words: ["ppe", "helmet", "gloves", "protect", "gear", "safety equipment"], response: "For SMAW/MIG/TIG you need: auto-darkening helmet (shade 10-13), leather welding gloves, flame-resistant jacket, steel-toed leather boots, and clear safety glasses under your helmet. No synthetics — they melt to skin. Think of your PPE as your personal armor. Check the Safety tab for full detail on each piece." },
    { words: ["mig", "gmaw", "wire feed", "shielding gas"], response: "MIG (GMAW) uses a continuously fed wire electrode and shielding gas — usually 75% Argon / 25% CO2 for mild steel. Listen for that sizzling bacon sound — that's your target. Key settings: wire feed speed (affects amperage) and voltage (affects arc length and bead width). Push angle for flat/horizontal, pull for vertical down." },
    { words: ["stick", "smaw", "electrode", "rod", "e6013", "e7018", "e6010"], response: "SMAW (stick) is your first welding process at TCAT. E6013 is your beginner rod — forgiving, easy to strike, nice looking bead. E7018 is for structural work, needs dry storage. Rule of thumb: amps ≈ electrode diameter in thousandths (1/8\" rod = ~125A). Strike the arc like striking a match, not stabbing." },
    { words: ["tig", "gtaw", "tungsten", "foot pedal", "aluminum"], response: "TIG is the most precise and most difficult process. Non-consumable tungsten electrode, separate filler rod fed by hand, foot pedal controls amperage. For steel: DCEN, 2% ceriated tungsten, pointed tip. For aluminum: AC current, balled tungsten tip. Takes time to master — both hands plus foot coordination. Slow down and watch the puddle." },
    { words: ["math", "formula", "calculate", "bend", "shrinkage", "amps", "formula"], response: "Welding math is in your Math tab! Key ones: Bend Allowance = (π/180) × Angle × (Radius + K × Thickness). Fillet throat = 0.707 × leg size. Amps rule of thumb = electrode diameter in thousandths. Shrinkage = ~1/8\" per foot of butt weld. Pull those up any time during class." },
    { words: ["fire", "burn", "hot", "fume", "toxic", "ventilation"], response: "Fire safety: clear 35-foot radius of flammables, keep ABC extinguisher close, hot metal looks identical to cold metal — ALWAYS assume hot. For fumes: keep your head out of the plume, use local exhaust when available. For galvanized steel, use a respirator — zinc fumes cause metal fume fever. If you feel flu-like symptoms after welding, that's what it is." },
    { words: ["porosity", "defect", "undercut", "cold lap", "crack", "inclusion"], response: "Common weld defects: Porosity = gas pockets from contamination or moisture. Undercut = groove beside the weld toe from too high amps or bad angle. Cold lap = bead on top of base metal without fusion (too cold or too fast). Slag inclusion = trapped slag from not cleaning between passes. Your visual inspection section in Week 18 covers AWS acceptance criteria." },
    { words: ["cert", "certification", "test", "pass", "position", "1g", "2g", "3g"], response: "For certification tests, you'll likely test in a specific position — 1G (flat), 2G (horizontal), 3G (vertical), 4G (overhead). Plate tests are usually 3/8\" plate. Consistency beats perfection on test day: consistent arc length, consistent travel speed, consistent electrode angle. The coupon gets bend tested — root must fully fuse. Practice the exact position your test requires." },
    { words: ["week", "class", "curriculum", "schedule", "syllabus", "first day"], response: "Your curriculum is in the Class tab — 18 weeks broken down by topic. Week 1-2 is safety orientation, then oxy-fuel cutting (Week 3-4), plasma cutting (5-6), SMAW stick (7-9), MIG (10-12), TIG (13-15), blueprints (16-17), and final projects/cert prep (18). Tap any week to expand the topics and what to study." },
    { words: ["metal", "steel", "aluminum", "stainless", "iron", "copper", "alloy"], response: "Common metals you'll work with: Mild steel (most common, easy to weld), Stainless steel (needs proper rod/wire, no cross-contamination with carbon steel tools), Aluminum (AC TIG or MIG with pure argon, clean it religiously), Cast iron (pre-heat required, special procedures). Each metal has different preheat, filler, and process requirements — I can go deeper on any of them." },
  ],
  default: [
    "Great question! Welding is all about heat control, travel speed, and arc length working together. What specific process or topic are you asking about? I can go deep on SMAW, MIG, TIG, safety, math, or metal types.",
    "That's covered in your TCAT curriculum! The key is building muscle memory through repetition. What aspect of welding do you want to break down — process, safety, math, or defects?",
    "Always go back to basics: correct PPE, proper machine setup, clean base metal, correct polarity. Most welding problems trace back to one of these four. What's the specific issue?",
    "Check your safety section and the terms glossary for reference. If it's a process question, I can walk you through it step by step. What are you working on?",
  ]
};

function getAIResponse(input) {
  const lower = input.toLowerCase();
  for (const item of aiResponses.keywords) {
    if (item.words.some(w => lower.includes(w))) return item.response;
  }
  return aiResponses.default[Math.floor(Math.random() * aiResponses.default.length)];
}

// ── COMPONENT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [expandedWeek, setExpandedWeek] = useState(null);
  const [expandedTerm, setExpandedTerm] = useState(null);
  const [termSearch, setTermSearch] = useState("");
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLog, setChatLog] = useState([
    { role: "ai", text: "Hey! I'm your WeldPro AI buddy — trained on welding data, safety, math, and TCAT curriculum. Ask me anything. What do you want to learn first? 🔥" }
  ]);
  const [checkedItems, setCheckedItems] = useState({});
  const [expandedSafety, setExpandedSafety] = useState(null);
  const [expandedMath, setExpandedMath] = useState(null);

  const toggleCheck = (cat, item) => {
    const key = `${cat}||${item}`;
    setCheckedItems(c => ({ ...c, [key]: !c[key] }));
  };

  const handleAnswer = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === quizBank[quizIndex].answer) setScore(s => s + 1);
    setTimeout(() => {
      if (quizIndex + 1 >= quizBank.length) {
        setQuizDone(true);
      } else {
        setQuizIndex(i => i + 1);
        setSelected(null);
      }
    }, 1400);
  };

  const resetQuiz = () => { setQuizIndex(0); setSelected(null); setScore(0); setQuizDone(false); };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatLog(l => [...l, { role: "user", text: msg }]);
    setChatInput("");
    setTimeout(() => {
      setChatLog(l => [...l, { role: "ai", text: getAIResponse(msg) }]);
    }, 600);
  };

  const filteredTerms = terms.filter(t =>
    t.term.toLowerCase().includes(termSearch.toLowerCase()) ||
    t.def.toLowerCase().includes(termSearch.toLowerCase())
  );

  const navItems = [
    { id: "home", icon: "⚡", label: "Home" },
    { id: "curriculum", icon: "📋", label: "Class" },
    { id: "safety", icon: "🛡️", label: "Safety" },
    { id: "ai", icon: "🤖", label: "AI Buddy" },
    { id: "quiz", icon: "✅", label: "Quiz" },
  ];

  return (
    <div className="app">
      <div className="header">
        <div className="header-inner">
          <div>
            <h1 className="header-title">⚡ WeldPro</h1>
            <p className="header-sub">TCAT Union County · Welding Technology</p>
          </div>
          <span className="badge">🔥 Beginner Mode</span>
        </div>
      </div>

      <div className="screen">

        {/* ── HOME ── */}
        {activeTab === "home" && (
          <div>
            <div className="hero-card">
              <div className="hero-icon">🔥</div>
              <div className="hero-date">STARTS MAY 4TH</div>
              <div className="hero-sub">TCAT Union County · Day Class · Welding Technology</div>
              <div className="badge-row">
                <span className="badge">18 Weeks</span>
                <span className="badge">SMAW + MIG + TIG</span>
                <span className="badge">Cert Track</span>
              </div>
            </div>

            <p className="section-title">Quick Access</p>
            {[
              { tab: "curriculum", icon: "📋", title: "Weekly Curriculum", sub: "18-week breakdown with topics" },
              { tab: "safety", icon: "🛡️", title: "Safety Guides", sub: "PPE, hazards, step-by-step procedures" },
              { tab: "terms", icon: "📖", title: "Welding Glossary", sub: "25+ terms with definitions" },
              { tab: "ai", icon: "🤖", title: "AI Welder Buddy", sub: "Ask me anything — I know welding" },
              { tab: "quiz", icon: "✅", title: "Practice Quiz", sub: "12 questions, scored & reviewed" },
              { tab: "math", icon: "📐", title: "Welding Math", sub: "Formulas, examples & calculations" },
              { tab: "checklist", icon: "🧰", title: "Supplies Checklist", sub: "PPE, tools, Day 1 essentials" },
            ].map(item => (
              <div key={item.tab} className="nav-card" onClick={() => setActiveTab(item.tab)}>
                <div className="nav-card-icon">{item.icon}</div>
                <div className="nav-card-text">
                  <div className="nav-card-title">{item.title}</div>
                  <div className="nav-card-sub">{item.sub}</div>
                </div>
                <div className="nav-card-arrow">›</div>
              </div>
            ))}
          </div>
        )}

        {/* ── CURRICULUM ── */}
        {activeTab === "curriculum" && (
          <div>
            <p className="section-title">📋 18-Week Curriculum</p>
            <div className="info-banner">✓ Based on TCAT Welding Technology program. Tap any week to expand topics + study tips.</div>
            {weeklyUnits.map((unit, i) => (
              <div key={i} className={`card expandable ${expandedWeek === i ? "expanded" : ""}`} onClick={() => setExpandedWeek(expandedWeek === i ? null : i)}>
                <div className="card-header-row">
                  <div>
                    <div className="week-label">{unit.week}</div>
                    <div className="card-title">{unit.title}</div>
                  </div>
                  <div className="expand-arrow">{expandedWeek === i ? "▲" : "▼"}</div>
                </div>
                {expandedWeek === i && (
                  <div className="card-body">
                    {unit.topics.map((t, j) => (
                      <div key={j} className="topic-item">
                        <div className="topic-dot" />
                        <span>{t}</span>
                      </div>
                    ))}
                    <div className="tip-box">💡 <strong>Pro Tip:</strong> {unit.tip}</div>
                    <div className="card-actions">
                      <button className="btn-primary" onClick={e => { e.stopPropagation(); setActiveTab("quiz"); }}>Quiz Me</button>
                      <button className="btn-outline" onClick={e => { e.stopPropagation(); setActiveTab("ai"); }}>Ask AI</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── SAFETY ── */}
        {activeTab === "safety" && (
          <div>
            <p className="section-title">🛡️ Safety Guides</p>
            <div className="danger-banner">⚠️ Complete your PPE checklist BEFORE touching any equipment. No exceptions.</div>
            {safetyTopics.map((s, i) => (
              <div key={i} className={`card expandable ${expandedSafety === i ? "expanded" : ""}`} onClick={() => setExpandedSafety(expandedSafety === i ? null : i)}>
                <div className="card-header-row">
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 28 }}>{s.icon}</span>
                    <div>
                      <span className={`level-pill level-${s.level.toLowerCase()}`}>{s.level}</span>
                      <div className="card-title" style={{ marginTop: 2 }}>{s.title}</div>
                    </div>
                  </div>
                  <div className="expand-arrow">{expandedSafety === i ? "▲" : "▼"}</div>
                </div>
                {expandedSafety === i && (
                  <p className="card-desc">{s.desc}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── TERMS ── */}
        {activeTab === "terms" && (
          <div>
            <p className="section-title">📖 Welding Glossary</p>
            <input
              className="search-input"
              placeholder="🔍  Search terms..."
              value={termSearch}
              onChange={e => setTermSearch(e.target.value)}
            />
            <div className="term-count">{filteredTerms.length} terms</div>
            {filteredTerms.map((t, i) => (
              <div key={i} className={`card expandable ${expandedTerm === i ? "expanded" : ""}`} onClick={() => setExpandedTerm(expandedTerm === i ? null : i)}>
                <div className="card-header-row">
                  <span className="term-name">{t.term}</span>
                  <span className="expand-arrow">{expandedTerm === i ? "▲" : "▼"}</span>
                </div>
                {expandedTerm === i && <p className="card-desc">{t.def}</p>}
              </div>
            ))}
          </div>
        )}

        {/* ── AI BUDDY ── */}
        {activeTab === "ai" && (
          <div>
            <p className="section-title">🤖 AI Welder Buddy</p>
            <div className="chat-window">
              {chatLog.map((msg, i) => (
                <div key={i} className={`chat-bubble chat-${msg.role}`}>
                  {msg.role === "ai" && <span className="ai-label">⚡ WELDPRO  </span>}
                  {msg.text}
                </div>
              ))}
            </div>
            <div className="chat-input-row">
              <input
                className="search-input"
                style={{ flex: 1 }}
                placeholder="Ask anything about welding..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendChat()}
              />
              <button className="btn-send" onClick={sendChat}>➤</button>
            </div>
            <div className="quick-prompts">
              {["What PPE do I need?", "Explain MIG welding", "Welding math help", "Weld defects", "Cert test tips", "Week 1 safety"].map(q => (
                <button key={q} className="quick-btn" onClick={() => setChatInput(q)}>{q}</button>
              ))}
            </div>
          </div>
        )}

        {/* ── QUIZ ── */}
        {activeTab === "quiz" && (
          <div>
            <p className="section-title">✅ Practice Quiz</p>
            {quizDone ? (
              <div className="quiz-result">
                <div className="result-icon">{score >= 10 ? "🏆" : score >= 8 ? "💪" : score >= 6 ? "📚" : "🔄"}</div>
                <div className="result-score">{score} / {quizBank.length}</div>
                <div className="result-msg">
                  {score >= 10 ? "You're crushing it. Cert-ready." : score >= 8 ? "Solid. Keep studying the weak spots." : score >= 6 ? "Getting there — review the terms tab." : "Review the safety and terms sections, then try again."}
                </div>
                <button className="btn-primary" style={{ marginTop: 20 }} onClick={resetQuiz}>Retake Quiz</button>
              </div>
            ) : (
              <div>
                <div className="quiz-progress">
                  <span>Question {quizIndex + 1} of {quizBank.length}</span>
                  <span>Score: {score}</span>
                </div>
                <div className="quiz-question">{quizBank[quizIndex].q}</div>
                {quizBank[quizIndex].options.map((opt, i) => {
                  let cls = "quiz-option";
                  if (selected !== null) {
                    if (i === quizBank[quizIndex].answer) cls += " correct";
                    else if (i === selected) cls += " wrong";
                  }
                  return (
                    <div key={i} className={cls} onClick={() => handleAnswer(i)}>
                      {String.fromCharCode(65 + i)}. {opt}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── MATH ── */}
        {activeTab === "math" && (
          <div>
            <p className="section-title">📐 Welding Math</p>
            <div className="info-banner">💡 These formulas show up on written tests and cert exams. Know them cold.</div>
            {mathTopics.map((m, i) => (
              <div key={i} className={`card expandable ${expandedMath === i ? "expanded" : ""}`} onClick={() => setExpandedMath(expandedMath === i ? null : i)}>
                <div className="card-header-row">
                  <span className="term-name">{m.title}</span>
                  <span className="expand-arrow">{expandedMath === i ? "▲" : "▼"}</span>
                </div>
                {expandedMath === i && (
                  <div className="card-body">
                    <div className="formula-box">{m.formula}</div>
                    <div className="example-box">📌 Example: {m.example}</div>
                    <p className="card-desc" style={{ marginTop: 8 }}>{m.desc}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── CHECKLIST ── */}
        {activeTab === "checklist" && (
          <div>
            <p className="section-title">🧰 Supplies & Day 1 Checklist</p>
            {checklist.map((cat, ci) => {
              const total = cat.items.length;
              const done = cat.items.filter(item => checkedItems[`${cat.category}||${item}`]).length;
              return (
                <div key={ci} className="card" style={{ marginBottom: 16 }}>
                  <div className="checklist-header">
                    <span className="card-title">{cat.category}</span>
                    <span className="badge">{done}/{total}</span>
                  </div>
                  {cat.items.map((item, ii) => {
                    const key = `${cat.category}||${item}`;
                    const checked = !!checkedItems[key];
                    return (
                      <div key={ii} className="check-item" onClick={() => toggleCheck(cat.category, item)}>
                        <div className={`checkbox ${checked ? "checked" : ""}`}>{checked ? "✓" : ""}</div>
                        <span className={`check-label ${checked ? "checked-label" : ""}`}>{item}</span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ── BOTTOM NAV ── */}
      <div className="bottom-nav">
        {navItems.map(item => (
          <div key={item.id} className={`nav-item ${activeTab === item.id ? "active" : ""}`} onClick={() => setActiveTab(item.id)}>
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
