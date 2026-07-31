// ===== Question bank + topic mini-lessons for C&G 2365 Level 3 — Unit 301 =====
// "Understanding Environmental Legislation, Working Practices and the Principles of Environmental Technology Systems"
// Questions marked source:'paper' are real exam-style questions taken from the 2365-301 online practice exam
// (electricalcoursesuk.co.uk). The rest are built from the Swindon-Massive Unit 301 revision tests, with
// every answer verified against the embedded answer keys.

const TOPICS = [
  {
    id: 'energy',
    name: 'Energy Sources & Carbon',
    icon: '☀️',
    blurb: 'High / low / zero carbon, fossil fuels, greenhouse gases, global warming.',
    lesson: `
<h3>The one table that unlocks this topic</h3>
<p>The exam LOVES asking you to sort energy sources into <b>HIGH</b>, <b>LOW</b> and <b>ZERO</b> carbon. Learn this table cold:</p>
<div class="diagram">
<svg viewBox="0 0 760 270" role="img" aria-label="High, low and zero carbon energy sources">
  <rect x="15" y="35" width="230" height="215" rx="10" fill="#fdeeec" stroke="#b03026" stroke-width="2"/>
  <text x="130" y="25" text-anchor="middle" font-size="15" font-weight="bold" fill="#b03026">HIGH carbon</text>
  <text x="130" y="70" text-anchor="middle" font-size="14" fill="#333">Coal</text>
  <text x="130" y="95" text-anchor="middle" font-size="14" fill="#333">Oil</text>
  <text x="130" y="120" text-anchor="middle" font-size="14" fill="#333">Gas</text>
  <text x="130" y="145" text-anchor="middle" font-size="14" fill="#333">LPG</text>
  <text x="130" y="185" text-anchor="middle" font-size="12" fill="#b03026">= the fossil fuels</text>
  <text x="130" y="225" text-anchor="middle" font-size="20">🏭</text>
  <rect x="265" y="35" width="230" height="215" rx="10" fill="#fff7e0" stroke="#c08b00" stroke-width="2"/>
  <text x="380" y="25" text-anchor="middle" font-size="15" font-weight="bold" fill="#8a6d00">LOW carbon</text>
  <text x="380" y="70" text-anchor="middle" font-size="14" fill="#333">Nuclear</text>
  <text x="380" y="95" text-anchor="middle" font-size="14" fill="#333">Hydrogen</text>
  <text x="380" y="120" text-anchor="middle" font-size="14" fill="#333">Solar thermal</text>
  <text x="380" y="145" text-anchor="middle" font-size="14" fill="#333">CHP · Biomass</text>
  <text x="380" y="185" text-anchor="middle" font-size="12" fill="#8a6d00">small emissions somewhere</text>
  <text x="380" y="225" text-anchor="middle" font-size="20">♨️</text>
  <rect x="515" y="35" width="230" height="215" rx="10" fill="#e8f6e8" stroke="#3d8b3d" stroke-width="2"/>
  <text x="630" y="25" text-anchor="middle" font-size="15" font-weight="bold" fill="#2c6e2c">ZERO carbon</text>
  <text x="630" y="70" text-anchor="middle" font-size="14" fill="#333">Wind</text>
  <text x="630" y="95" text-anchor="middle" font-size="14" fill="#333">Tidal · Hydro</text>
  <text x="630" y="120" text-anchor="middle" font-size="14" fill="#333">Solar PV (voltaic)</text>
  <text x="630" y="185" text-anchor="middle" font-size="12" fill="#2c6e2c">nothing is burned at all</text>
  <text x="630" y="225" text-anchor="middle" font-size="20">🌱</text>
</svg>
</div>
<p>⚠️ Classic exam trap: <b>solar THERMAL is LOW carbon, solar PV (voltaic) is ZERO carbon</b> in the course classification. Don't mix them up.</p>
<h3>Fossil fuels & greenhouse gases</h3>
<ul>
<li>Fossil fuels = <b>coal, oil, gas</b> (and LPG). They are <b>finite</b> — they will run out.</li>
<li>Burning them releases <b>greenhouse gases</b>: <b>carbon dioxide (CO₂)</b> — the main contributor to global warming — plus <b>methane</b> and <b>nitrous oxide</b>.</li>
<li><b>Sulphur dioxide</b> mixing with raindrops causes <b>acid rain</b>.</li>
<li>Global warming → rising sea levels, melting ice caps, changed weather and animal migration — summed up as <b>damage to the environment</b>.</li>
<li>The <b>European Council</b> decreed greenhouse gases be cut by at least <b>20% by 2020</b>.</li>
</ul>
<h3>Other favourites</h3>
<ul>
<li>The Sun makes its energy by <b>nuclear FUSION</b>, and its fuel is <b>hydrogen</b>. Its energy reaches Earth by <b>RADIATION</b>.</li>
<li><b>Fracking</b> = forcing <b>shale gas</b> to the surface with high-pressure fluid pumped deep underground.</li>
<li>The environment = <b>air, land and water</b>. We each try to reduce our carbon <b>footprint</b>.</li>
</ul>
<h3>Memory hook</h3>
<p>🔑 <b>"If you BURN a fossil, it's HIGH. If nothing burns, it's ZERO. Thermal is the odd one out — LOW."</b></p>`
  },
  {
    id: 'law',
    name: 'Environmental Legislation',
    icon: '📜',
    blurb: 'EPA, PPC, WEEE, RoHS, COPA, Clean Air Act, Part L and friends.',
    lesson: `
<h3>The big one: EPA</h3>
<p><b>EPA = Environmental Protection Act 1990.</b> It has <b>8 parts</b>. The three parts the exam asks about:</p>
<ul>
<li><b>Part 2 — wastes on LAND</b></li>
<li><b>Part 4 — LITTER</b></li>
<li><b>Part 7 — NATURE conservation</b></li>
</ul>
<p>🔑 <i>"2 on the ground, 4 on the floor, 7 in heaven (nature)."</i></p>
<h3>The alphabet of regulations</h3>
<div class="diagram">
<svg viewBox="0 0 760 330" role="img" aria-label="Map of environmental regulations">
  <rect x="15" y="15" width="360" height="90" rx="8" fill="#e7f4ec" stroke="#14603f" stroke-width="2"/>
  <text x="195" y="40" text-anchor="middle" font-size="14" font-weight="bold" fill="#14603f">PPC — Pollution Prevention &amp; Control</text>
  <text x="195" y="62" text-anchor="middle" font-size="12" fill="#333">grades industry A1 / A2 / B · introduces BAT</text>
  <text x="195" y="82" text-anchor="middle" font-size="12" fill="#333">(Best Available Technique) · replaced EPA's IPC</text>
  <rect x="390" y="15" width="355" height="90" rx="8" fill="#eef4ff" stroke="#4a6fa5" stroke-width="2"/>
  <text x="567" y="40" text-anchor="middle" font-size="14" font-weight="bold" fill="#2c4a75">WEEE — Waste Electrical &amp;</text>
  <text x="567" y="58" text-anchor="middle" font-size="14" font-weight="bold" fill="#2c4a75">Electronic Equipment</text>
  <text x="567" y="82" text-anchor="middle" font-size="12" fill="#333">recycling old electricals: fridges, computers, TVs</text>
  <rect x="15" y="120" width="360" height="90" rx="8" fill="#fff7e0" stroke="#c08b00" stroke-width="2"/>
  <text x="195" y="145" text-anchor="middle" font-size="14" font-weight="bold" fill="#8a6d00">RoHS — Restriction of Hazardous Substances</text>
  <text x="195" y="167" text-anchor="middle" font-size="12" fill="#333">R = RESTRICTION · stops makers using mercury,</text>
  <text x="195" y="187" text-anchor="middle" font-size="12" fill="#333">lead etc. in new electronic equipment</text>
  <rect x="390" y="120" width="355" height="90" rx="8" fill="#fdeeec" stroke="#b03026" stroke-width="2"/>
  <text x="567" y="145" text-anchor="middle" font-size="14" font-weight="bold" fill="#b03026">Clean Air Act</text>
  <text x="567" y="167" text-anchor="middle" font-size="12" fill="#333">NO burning of waste on site / bonfires —</text>
  <text x="567" y="187" text-anchor="middle" font-size="12" fill="#333">burning site waste breaches this Act</text>
  <rect x="15" y="225" width="360" height="90" rx="8" fill="#f3e8fa" stroke="#5c2c85" stroke-width="2"/>
  <text x="195" y="250" text-anchor="middle" font-size="14" font-weight="bold" fill="#5c2c85">COPA — Control of Pollution Act</text>
  <text x="195" y="272" text-anchor="middle" font-size="12" fill="#333">disposing of old batteries that could</text>
  <text x="195" y="292" text-anchor="middle" font-size="12" fill="#333">leak acid into the soil</text>
  <rect x="390" y="225" width="355" height="90" rx="8" fill="#e7f4ec" stroke="#14603f" stroke-width="2"/>
  <text x="567" y="250" text-anchor="middle" font-size="14" font-weight="bold" fill="#14603f">Special Waste Regs 1996</text>
  <text x="567" y="272" text-anchor="middle" font-size="12" fill="#333">asbestos · used engine oil · solvents · PCBs</text>
  <text x="567" y="292" text-anchor="middle" font-size="12" fill="#333">(PCBs live in old power-factor capacitors)</text>
</svg>
</div>
<h3>Quick-fire facts</h3>
<ul>
<li>The <b>Environment Agency</b> regulates <b>A1-grade</b> (heaviest) industry under PPC. Local authorities handle A2 and B.</li>
<li><b>Hazardous Waste Regulations</b> — aim to reduce waste that poses a particular <b>risk to health and the environment</b>.</li>
<li><b>Packaging Regs 2003</b> — packaging used by businesses must be <b>reclaimable or recyclable</b>.</li>
<li><b>Building Regs Part L</b> = <b>conservation of fuel and power</b> (energy saving). <b>Part P</b> = domestic electrical safety.</li>
<li><b>POP</b> = persistent organic pollutants. <b>PPC</b> = pollution prevention and control.</li>
</ul>
<p>🔑 <b>"WEEE = old electricals. RoHS = Restrict the nasties at the factory. COPA = batteries. Clean Air = no bonfires. Part L = Low energy."</b></p>`
  },
  {
    id: 'waste',
    name: 'Waste & Recycling',
    icon: '♻️',
    blurb: 'Duty of care, licensed waste handlers, what can and cannot be recycled.',
    lesson: `
<h3>The waste hierarchy</h3>
<div class="diagram">
<svg viewBox="0 0 760 260" role="img" aria-label="Waste hierarchy from best to worst">
  <rect x="230" y="20" width="300" height="48" rx="8" fill="#e8f6e8" stroke="#3d8b3d" stroke-width="2"/>
  <text x="380" y="50" text-anchor="middle" font-size="14" font-weight="bold" fill="#2c6e2c">1. REDUCE — plan carefully, cut accurately</text>
  <rect x="205" y="76" width="350" height="48" rx="8" fill="#e7f4ec" stroke="#14603f" stroke-width="2"/>
  <text x="380" y="106" text-anchor="middle" font-size="14" font-weight="bold" fill="#14603f">2. RE-USE — use waste products again</text>
  <rect x="180" y="132" width="400" height="48" rx="8" fill="#fff7e0" stroke="#c08b00" stroke-width="2"/>
  <text x="380" y="162" text-anchor="middle" font-size="14" font-weight="bold" fill="#8a6d00">3. RECYCLE — via licensed recycling sites</text>
  <rect x="155" y="188" width="450" height="48" rx="8" fill="#fdeeec" stroke="#b03026" stroke-width="2"/>
  <text x="380" y="218" text-anchor="middle" font-size="14" font-weight="bold" fill="#b03026">4. LANDFILL — last resort, NOT environmentally friendly</text>
</svg>
</div>
<h3>Golden rules</h3>
<ul>
<li>Waste leaves site only via a <b>licensed waste handler</b>, to a <b>licensed waste site</b> or <b>licensed recycling site</b>. "A licensed tradesperson" is NOT a waste route — classic wrong answer.</li>
<li><b>Duty of care</b>: you are responsible for the waste YOU produce — with <b>no time limit</b>, until it is properly disposed of by a registered waste contractor.</li>
<li>The <b>local authority</b> has the duty to collect controlled waste and undertake recycling.</li>
<li>Best way to reduce site waste: <b>careful planning</b> of work — precise measuring, accurate cutting.</li>
</ul>
<h3>What can't easily be recycled?</h3>
<ul>
<li>EASY: paper, glass, plastics, steel, aluminium, copper (→ licensed recycling centre).</li>
<li>NOT easy: <b>paint</b> and <b>used chemicals</b>.</li>
<li>Old cardboard packaging → store in a <b>recycling bin with a lid</b>.</li>
<li>Fuel spilled into a stream? <b>Inform the Environment Agency straight away.</b></li>
</ul>
<p>🔑 <b>"Reduce, re-use, recycle — landfill last. Paint and chemicals can't join the recycling party."</b></p>`
  },
  {
    id: 'water',
    name: 'Water Conservation',
    icon: '💧',
    blurb: 'Potable, grey and black water; rainwater harvesting; saving water.',
    lesson: `
<h3>The three waters</h3>
<div class="diagram">
<svg viewBox="0 0 760 240" role="img" aria-label="Potable, grey and black water">
  <rect x="20" y="30" width="230" height="180" rx="10" fill="#eef4ff" stroke="#4a6fa5" stroke-width="2"/>
  <text x="135" y="60" text-anchor="middle" font-size="16" font-weight="bold" fill="#2c4a75">POTABLE</text>
  <text x="135" y="90" text-anchor="middle" font-size="13" fill="#333">drinking water</text>
  <text x="135" y="112" text-anchor="middle" font-size="13" fill="#333">fit for human consumption</text>
  <text x="135" y="170" text-anchor="middle" font-size="26">🚰</text>
  <rect x="265" y="30" width="230" height="180" rx="10" fill="#f1f1f1" stroke="#777" stroke-width="2"/>
  <text x="380" y="60" text-anchor="middle" font-size="16" font-weight="bold" fill="#555">GREY</text>
  <text x="380" y="90" text-anchor="middle" font-size="13" fill="#333">waste water from baths,</text>
  <text x="380" y="112" text-anchor="middle" font-size="13" fill="#333">sinks, showers, washing machines</text>
  <text x="380" y="170" text-anchor="middle" font-size="26">🛁</text>
  <rect x="510" y="30" width="230" height="180" rx="10" fill="#e9e4dc" stroke="#4b3a2a" stroke-width="2"/>
  <text x="625" y="60" text-anchor="middle" font-size="16" font-weight="bold" fill="#4b3a2a">BLACK</text>
  <text x="625" y="90" text-anchor="middle" font-size="13" fill="#333">waste water from toilets</text>
  <text x="625" y="112" text-anchor="middle" font-size="13" fill="#333">(sewage)</text>
  <text x="625" y="170" text-anchor="middle" font-size="26">🚽</text>
</svg>
</div>
<h3>Saving water</h3>
<ul>
<li><b>Rainwater harvesting</b> — its big advantage: it <b>preserves wholesome (potable) water</b>. Best home use of rain water: <b>flushing toilets</b>. Businesses use it to minimise water shortage.</li>
<li><b>Grey water recycling</b> = re-using bath/sink/shower waste water. (Not for cooking or drinking!)</li>
<li>Water-saving measures: <b>spray taps, low-volume flush, a garden water-butt</b>. A <b>water softener</b> does NOT save water — classic trick answer.</li>
<li>Maintaining <b>float valves</b> in tanks saves water by stopping <b>leaks through the valve when it is shut</b>.</li>
</ul>
<p>🔑 <b>"Grey from the bath, black from the loo, potable to drink. Rain flushes the toilet."</b></p>`
  },
  {
    id: 'pv',
    name: 'Solar PV Principles',
    icon: '⚡',
    blurb: 'Irradiance, insolation, silicon cell types, modules → strings → arrays.',
    lesson: `
<h3>Sun words the exam tests</h3>
<ul>
<li><b>Irradiance</b> = the collective name for the Sun's <b>light AND heat</b> energy. On a sunny day roughly <b>1 kW per square metre</b> reaches Earth (the STC figure).</li>
<li><b>Insolation</b> = <b>irradiance × time</b>. There are <b>two types</b>: <b>DIRECT</b> (reaches the ground unobstructed) and <b>DIFFUSE</b> (reflected/scattered by particles in the atmosphere).</li>
<li><b>Photovoltaic</b> literally means <b>"light–electricity"</b>.</li>
</ul>
<h3>From cell to array</h3>
<div class="diagram">
<svg viewBox="0 0 760 250" role="img" aria-label="Cell, module, string, array">
  <rect x="20" y="60" width="120" height="120" rx="8" fill="#e7f4ec" stroke="#14603f" stroke-width="2"/>
  <rect x="45" y="85" width="70" height="70" fill="#14603f" opacity="0.75"/>
  <text x="80" y="215" text-anchor="middle" font-size="13" font-weight="bold" fill="#14603f">CELL</text>
  <text x="80" y="45" text-anchor="middle" font-size="11" fill="#333">one silicon square</text>
  <rect x="185" y="60" width="140" height="120" rx="8" fill="#e7f4ec" stroke="#14603f" stroke-width="2"/>
  <g fill="#14603f" opacity="0.75">
    <rect x="197" y="72" width="35" height="30"/><rect x="237" y="72" width="35" height="30"/><rect x="277" y="72" width="35" height="30"/>
    <rect x="197" y="107" width="35" height="30"/><rect x="237" y="107" width="35" height="30"/><rect x="277" y="107" width="35" height="30"/>
    <rect x="197" y="142" width="35" height="30"/><rect x="237" y="142" width="35" height="30"/><rect x="277" y="142" width="35" height="30"/>
  </g>
  <text x="255" y="215" text-anchor="middle" font-size="13" font-weight="bold" fill="#14603f">MODULE</text>
  <text x="255" y="45" text-anchor="middle" font-size="11" fill="#333">many cells in one unit</text>
  <rect x="370" y="60" width="170" height="120" rx="8" fill="#fff7e0" stroke="#c08b00" stroke-width="2"/>
  <rect x="382" y="95" width="44" height="50" fill="#8a6d00" opacity="0.7"/><rect x="432" y="95" width="44" height="50" fill="#8a6d00" opacity="0.7"/><rect x="482" y="95" width="44" height="50" fill="#8a6d00" opacity="0.7"/>
  <line x1="382" y1="85" x2="526" y2="85" stroke="#8a6d00" stroke-width="3"/>
  <text x="455" y="215" text-anchor="middle" font-size="13" font-weight="bold" fill="#8a6d00">STRING</text>
  <text x="455" y="45" text-anchor="middle" font-size="11" fill="#333">modules in SERIES → more VOLTS</text>
  <rect x="585" y="60" width="155" height="120" rx="8" fill="#eef4ff" stroke="#4a6fa5" stroke-width="2"/>
  <rect x="597" y="75" width="130" height="28" fill="#2c4a75" opacity="0.6"/>
  <rect x="597" y="110" width="130" height="28" fill="#2c4a75" opacity="0.6"/>
  <rect x="597" y="145" width="130" height="28" fill="#2c4a75" opacity="0.6"/>
  <text x="662" y="215" text-anchor="middle" font-size="13" font-weight="bold" fill="#2c4a75">ARRAY</text>
  <text x="662" y="45" text-anchor="middle" font-size="11" fill="#333">strings in PARALLEL → more AMPS</text>
</svg>
</div>
<p>🔑 <b>"Series stacks the VOLTS (string). Parallel piles up the AMPS (array)."</b> Two 12 V / 10 A modules: in series = 24 V @ 10 A; in parallel = 12 V @ 20 A.</p>
<h3>Silicon cell types (know all four)</h3>
<ul>
<li><b>Mono-crystalline</b> — circular ingots of pure silicon, <b>highest efficiency</b>.</li>
<li><b>Poly-crystalline</b> — melted silicon poured into <b>square blocks</b>, minimal waste.</li>
<li><b>Ribbon-pulled</b> — silicon drawn out to width/thickness, <b>laser-cut</b> to length.</li>
<li><b>Amorphous</b> — very cheap, low efficiency — <b>toys and calculators</b>.</li>
</ul>
<h3>Ratings & positioning</h3>
<ul>
<li><b>Wp = peak output in watts</b> for a module, measured at <b>STC (Standard Test Conditions)</b>: 1000 W/m², <b>AM (Air Mass)</b> 1.5, 25 °C.</li>
<li>Face the array <b>SOUTH</b>, tilted between <b>30° and 40°</b> (optimum fixed angle ≈ <b>35°</b>). Sun rises in the <b>East</b>, sets in the <b>West</b>.</li>
<li>PV cells are made from <b>silicon</b>, which is a <b>crystal</b> in pure form.</li>
<li>One advantage of domestic PV: it <b>improves the property's EPC (energy performance certificate) rating</b>.</li>
</ul>`
  },
  {
    id: 'pvinstall',
    name: 'PV Systems & Testing',
    icon: '🔌',
    blurb: 'Inverters, isolators, batteries, meters, tariffs, MCS and the tests.',
    lesson: `
<h3>The system chain — learn this picture</h3>
<div class="diagram">
<svg viewBox="0 0 760 190" role="img" aria-label="PV system chain from array to grid">
  <rect x="10" y="55" width="110" height="80" rx="8" fill="#e7f4ec" stroke="#14603f" stroke-width="2"/>
  <text x="65" y="90" text-anchor="middle" font-size="12" font-weight="bold" fill="#14603f">PV ARRAY</text>
  <text x="65" y="110" text-anchor="middle" font-size="11" fill="#333">DC out</text>
  <rect x="140" y="55" width="100" height="80" rx="8" fill="#fdeeec" stroke="#b03026" stroke-width="2"/>
  <text x="190" y="85" text-anchor="middle" font-size="12" font-weight="bold" fill="#b03026">DC</text>
  <text x="190" y="103" text-anchor="middle" font-size="12" font-weight="bold" fill="#b03026">ISOLATOR</text>
  <rect x="260" y="55" width="110" height="80" rx="8" fill="#fff7e0" stroke="#c08b00" stroke-width="2"/>
  <text x="315" y="85" text-anchor="middle" font-size="12" font-weight="bold" fill="#8a6d00">INVERTER</text>
  <text x="315" y="105" text-anchor="middle" font-size="11" fill="#333">DC → AC</text>
  <rect x="390" y="55" width="100" height="80" rx="8" fill="#fdeeec" stroke="#b03026" stroke-width="2"/>
  <text x="440" y="85" text-anchor="middle" font-size="12" font-weight="bold" fill="#b03026">AC</text>
  <text x="440" y="103" text-anchor="middle" font-size="12" font-weight="bold" fill="#b03026">ISOLATOR</text>
  <rect x="510" y="55" width="110" height="80" rx="8" fill="#eef4ff" stroke="#4a6fa5" stroke-width="2"/>
  <text x="565" y="80" text-anchor="middle" font-size="11" font-weight="bold" fill="#2c4a75">GENERATION</text>
  <text x="565" y="97" text-anchor="middle" font-size="11" font-weight="bold" fill="#2c4a75">METER</text>
  <text x="565" y="117" text-anchor="middle" font-size="10" fill="#333">records output</text>
  <rect x="640" y="55" width="110" height="80" rx="8" fill="#e8f6e8" stroke="#3d8b3d" stroke-width="2"/>
  <text x="695" y="85" text-anchor="middle" font-size="12" font-weight="bold" fill="#2c6e2c">CU / GRID</text>
  <text x="695" y="105" text-anchor="middle" font-size="10" fill="#333">via Henley blocks</text>
  <line x1="120" y1="95" x2="140" y2="95" stroke="#555" stroke-width="3"/>
  <line x1="240" y1="95" x2="260" y2="95" stroke="#555" stroke-width="3"/>
  <line x1="370" y1="95" x2="390" y2="95" stroke="#555" stroke-width="3"/>
  <line x1="490" y1="95" x2="510" y2="95" stroke="#555" stroke-width="3"/>
  <line x1="620" y1="95" x2="640" y2="95" stroke="#555" stroke-width="3"/>
  <text x="190" y="160" text-anchor="middle" font-size="11" fill="#b03026">isolates the ARRAY</text>
  <text x="440" y="160" text-anchor="middle" font-size="11" fill="#b03026">isolates inverter from board</text>
</svg>
</div>
<ul>
<li><b>Inverter</b> converts <b>DC → AC</b>. Size it about <b>25–30% larger</b> than the connected load. Grid-tied inverters are <b>Class 2</b> (no exposed conductive parts) and must <b>switch off if the mains supply fails</b> (G83 — today's equivalents are G98/G99).</li>
<li><b>Stand-alone system</b> = supplies its own dedicated loads, never connects to the DNO grid. Uses a <b>charge controller</b> so batteries are neither overcharged nor over-discharged.</li>
<li>Batteries: <b>deep-cycle, GEL and AGM suit PV</b>; <b>shallow-cycle lead-acid does NOT</b>. Capacity is measured in <b>ampere-hours (Ah)</b>: a 100 Ah battery gives 20 A for 5 hours.</li>
</ul>
<h3>Meters, tariffs, paperwork</h3>
<ul>
<li><b>Generation meter</b> — records what the PV produces. <b>Export meter</b> — records the excess sold to the grid. <b>Utility (import) meter</b> — what you buy from the grid. <b>Smart meter</b> — does both jobs in one box.</li>
<li><b>Generation tariff</b> — paid for everything you generate. <b>Feed-in tariff</b> — the extra paid for excess power exported to the grid.</li>
<li>Installers must be <b>MCS accredited</b> and registered for <b>Building Regs Part P</b>. DNO = the electricity supplier/distributor. REA = Renewable Energy Association.</li>
<li>Energy is billed in <b>kilowatt-hours (kWh)</b>. AC side conductors: <b>brown and blue</b>; DC side: <b>brown and grey</b>. Roof weather-proofing mouldings around integrated panels = <b>flashing</b>.</li>
</ul>
<h3>Testing a PV installation</h3>
<ul>
<li><b>Voc</b> (open-circuit voltage) — tested with a <b>voltmeter</b> at the DC isolator; you must also record the <b>temperature</b>.</li>
<li><b>Isc</b> (short-circuit current) — the + and − conductors are connected together and current is read with a <b>clamp meter</b>.</li>
<li><b>Insulation resistance</b>: array up to 120 V DC → test at <b>250 V</b>, minimum <b>0.25 MΩ</b>. Array up to 600 V DC → test at <b>500 V</b>, minimum <b>0.5 MΩ</b>. Never IR-test <b>across</b> the module terminals.</li>
<li><b>Irradiance meter</b> measures sunlight landing on the panels. Module label symbols: <b>Wp</b> (peak watts), <b>Voc</b>, <b>Vmpp</b> (peak-power voltage), <b>Isc</b>, <b>Impp</b>. A minimum of <b>two documents</b> certify the PV installation itself.</li>
</ul>
<p>🔑 <b>"Voc = Volts, Open, with a Voltmeter (and a thermometer). Isc = shorted, clamp meter."</b></p>`
  },
  {
    id: 'heat',
    name: 'Heat-Producing Technologies',
    icon: '🔥',
    blurb: 'Solar thermal, heat pumps, biomass, CHP and geothermal.',
    lesson: `
<h3>Who makes heat, and how</h3>
<ul>
<li><b>Solar thermal</b> — sunlight heats water directly (NOT electricity — that's PV). Delivered water must be limited to <b>60 °C max</b> at outlets using <b>thermostatic mixer valves (TMVs)</b>. Collectors are certified to <b>BS EN 12975</b>. Every hot-water storage vessel carries a label stating its <b>standing heat loss in kWh/day</b>.</li>
<li><b>Heat pumps</b> — a <b>refrigerant</b> circuit with a <b>compressor and condenser</b> absorbs heat in one place and releases it in another (like a fridge in reverse). <b>Air source</b> = from outside air (can be noisy); <b>ground source</b> = from a buried "slinky" coil in trenches or a borehole. Big advantage: <b>relatively low maintenance</b>.</li>
<li><b>Biomass</b> — heat from <b>burning plants/crops</b> (wood pellets, chips). Low carbon: the growing crop re-absorbs the CO₂.</li>
<li><b>CHP (Combined Heat & Power)</b> — uses the <b>waste heat from generating electricity</b> to heat buildings/water. Domestic <b>mCHP</b> units effectively give you <b>"free" electricity while generating heat</b>.</li>
<li><b>Geothermal</b> — harnesses <b>heat energy beneath the Earth</b>; cold water pumped into hot ground returns as <b>steam</b> to drive turbines.</li>
</ul>
<div class="diagram">
<svg viewBox="0 0 760 210" role="img" aria-label="Heat pump cycle">
  <rect x="30" y="40" width="180" height="130" rx="10" fill="#eef4ff" stroke="#4a6fa5" stroke-width="2"/>
  <text x="120" y="70" text-anchor="middle" font-size="14" font-weight="bold" fill="#2c4a75">EVAPORATOR</text>
  <text x="120" y="95" text-anchor="middle" font-size="12" fill="#333">absorbs heat from</text>
  <text x="120" y="113" text-anchor="middle" font-size="12" fill="#333">air / ground / water</text>
  <text x="120" y="150" text-anchor="middle" font-size="22">❄️</text>
  <rect x="290" y="40" width="180" height="130" rx="10" fill="#fff7e0" stroke="#c08b00" stroke-width="2"/>
  <text x="380" y="70" text-anchor="middle" font-size="14" font-weight="bold" fill="#8a6d00">COMPRESSOR</text>
  <text x="380" y="95" text-anchor="middle" font-size="12" fill="#333">squeezes refrigerant —</text>
  <text x="380" y="113" text-anchor="middle" font-size="12" fill="#333">temperature rises</text>
  <text x="380" y="150" text-anchor="middle" font-size="22">🔩</text>
  <rect x="550" y="40" width="180" height="130" rx="10" fill="#fdeeec" stroke="#b03026" stroke-width="2"/>
  <text x="640" y="70" text-anchor="middle" font-size="14" font-weight="bold" fill="#b03026">CONDENSER</text>
  <text x="640" y="95" text-anchor="middle" font-size="12" fill="#333">releases the heat into</text>
  <text x="640" y="113" text-anchor="middle" font-size="12" fill="#333">the heating system</text>
  <text x="640" y="150" text-anchor="middle" font-size="22">🔥</text>
  <line x1="210" y1="105" x2="290" y2="105" stroke="#555" stroke-width="3"/>
  <line x1="470" y1="105" x2="550" y2="105" stroke="#555" stroke-width="3"/>
</svg>
</div>
<p>🔑 <b>"Thermal = hot water. PV = power. Heat pump = fridge in reverse. CHP = one fire, two jobs."</b></p>`
  },
  {
    id: 'windhydro',
    name: 'Wind, Hydro & Siting Rules',
    icon: '🌬️',
    blurb: 'Micro-wind, micro-hydro, tidal, and the permitted-development rules.',
    lesson: `
<h3>Micro-wind</h3>
<ul>
<li>The killer siting factor is <b>TURBULENCE</b> — buildings and trees churn the airflow. Wind speed is measured with an <b>anemometer</b>.</li>
<li>Mounting a turbine on an existing building? <b>Building Regs Part A (Structure)</b> applies — the building must take the load.</li>
<li>Pole-mounted turbines are "permitted development" only if the <b>top of the turbine is no more than 11.1 m above ground</b>.</li>
</ul>
<h3>Micro-hydro & tidal</h3>
<ul>
<li>Micro-hydro needs <b>access to a water-course</b>. <b>HEAD</b> = the vertical drop the water falls; <b>FLOW</b> = the quantity of water moving in a given time.</li>
<li>Hydro power stations live in <b>hilly or mountainous areas</b>. <b>Tidal</b> power comes from the twice-daily sea movement caused by the <b>Moon's gravitational pull</b>.</li>
</ul>
<h3>Permitted development for roof-mounted solar (learn the "should nots")</h3>
<div class="diagram">
<svg viewBox="0 0 760 240" role="img" aria-label="Solar panel siting rules on a house">
  <polygon points="120,110 290,30 460,110" fill="#d3dccf" stroke="#4b5a4f" stroke-width="2"/>
  <rect x="150" y="110" width="280" height="100" fill="#f6f4ee" stroke="#4b5a4f" stroke-width="2"/>
  <rect x="185" y="60" width="120" height="42" transform="rotate(-25 185 60)" fill="#14603f" opacity="0.85"/>
  <rect x="440" y="30" width="18" height="60" fill="#8a6d00"/>
  <text x="449" y="20" text-anchor="middle" font-size="11" fill="#333">chimney (ignored)</text>
  <line x1="120" y1="30" x2="480" y2="30" stroke="#b03026" stroke-width="2" stroke-dasharray="7 5"/>
  <text x="500" y="35" font-size="12" font-weight="bold" fill="#b03026">NOT above highest part of roof</text>
  <text x="500" y="90" font-size="12" font-weight="bold" fill="#8a6d00">Project ≤ 200 mm</text>
  <text x="500" y="107" font-size="12" fill="#333">from roof slope / wall</text>
  <text x="500" y="145" font-size="12" font-weight="bold" fill="#2c4a75">NEVER on a scheduled monument</text>
  <text x="500" y="162" font-size="12" font-weight="bold" fill="#2c4a75">or listed-building grounds</text>
  <text x="500" y="200" font-size="12" font-weight="bold" fill="#14603f">Minimise visual effect</text>
  <text x="290" y="232" text-anchor="middle" font-size="12" fill="#333">panels sit flush on the roof slope, below the ridge</text>
</svg>
</div>
<ul>
<li>Panels must <b>NOT project more than 200 mm</b> from the roof slope or wall surface.</li>
<li>Panels must <b>NOT be installed above the highest part of the roof</b> (chimney excluded).</li>
<li><b>NO installation on a scheduled monument</b>, and <b>NOT on a building within the grounds of a listed building</b>.</li>
<li>Panels <b>SHOULD be sited to minimise the effect</b> on the building's appearance and the amenity of the area.</li>
</ul>
<p>🔑 <b>"200 mm, below the ridge, never on monuments — and keep it pretty."</b></p>`
  },
  {
    id: 'grid',
    name: 'Generation & the Grid',
    icon: '🏭',
    blurb: 'Power stations, transmission voltages and transformers.',
    lesson: `
<h3>The voltage ladder — memorise it</h3>
<div class="diagram">
<svg viewBox="0 0 760 300" role="img" aria-label="UK transmission voltage levels">
  <rect x="40" y="20" width="680" height="42" rx="6" fill="#fdeeec" stroke="#b03026" stroke-width="2"/>
  <text x="380" y="47" text-anchor="middle" font-size="14" font-weight="bold" fill="#b03026">Power station GENERATES at 20–25 kV (3-phase alternator, 50 Hz)</text>
  <rect x="70" y="72" width="620" height="42" rx="6" fill="#fff7e0" stroke="#c08b00" stroke-width="2"/>
  <text x="380" y="99" text-anchor="middle" font-size="14" font-weight="bold" fill="#8a6d00">SUPER GRID — 400 kV</text>
  <rect x="100" y="124" width="560" height="42" rx="6" fill="#e7f4ec" stroke="#14603f" stroke-width="2"/>
  <text x="380" y="151" text-anchor="middle" font-size="14" font-weight="bold" fill="#14603f">NATIONAL GRID — 132 kV</text>
  <rect x="130" y="176" width="500" height="42" rx="6" fill="#eef4ff" stroke="#4a6fa5" stroke-width="2"/>
  <text x="380" y="203" text-anchor="middle" font-size="14" font-weight="bold" fill="#2c4a75">HEAVY industry — 33 kV · LIGHT industry — 11 kV</text>
  <rect x="160" y="228" width="440" height="42" rx="6" fill="#e8f6e8" stroke="#3d8b3d" stroke-width="2"/>
  <text x="380" y="255" text-anchor="middle" font-size="14" font-weight="bold" fill="#2c6e2c">Homes — 400 V (3-phase) / 230 V (single-phase)</text>
</svg>
</div>
<h3>How it works</h3>
<ul>
<li>The <b>prime mover</b> (in a modern station, a <b>turbine</b>) drives the generator — a 3-phase <b>synchronous alternator</b>. All alternators nationwide run <b>synchronous</b>: same speed and angular position.</li>
<li><b>Transformers</b> change AC voltage levels. Transmission 400 kV→132 kV uses <b>DELTA/DELTA</b>; final distribution 11 kV→400/230 V uses <b>DELTA/STAR</b> — the <b>star point</b> is where neutral and earth connect.</li>
<li>Losses are cut by transmitting at <b>higher voltages</b> (less current → less loss). HV overhead lines are <b>steel-cored aluminium</b>, insulated simply by <b>AIR</b>. HT = <b>high tension</b>.</li>
<li>A 3-phase 4-wire system: the 4th wire is the <b>neutral</b>.</li>
</ul>
<h3>Station facts the exam likes</h3>
<ul>
<li><b>Gas-fired</b> stations can start producing power soon after switch-on; combined-cycle gas stations also generate from their <b>waste exhaust gases</b>.</li>
<li><b>Nuclear</b> stations burn <b>uranium</b>; the chain reaction is governed by <b>raising and lowering control rods</b>; they sit near <b>large sources of water</b>.</li>
<li><b>Coal</b> has the largest CO₂ emissions; its waste ash goes into <b>building and construction materials</b>.</li>
</ul>
<p>🔑 <b>"25 make it, 400 fling it, 132 spread it, 33 heavy, 11 light, 230 home."</b></p>`
  },
];

const QUESTIONS = [
  // ===== ENERGY & CARBON =====
  { id:'energy-1', topic:'energy', source:'paper',
    q:'One example of a high carbon energy source is?',
    options:['Biomass.','Wind.','Coal.','Solar.'],
    correct:2,
    explanation:'Coal is a fossil fuel — burning it releases large amounts of CO₂, making it HIGH carbon. Wind and solar are zero carbon; biomass is classed low carbon.',
    hint:'Which one is dug out of the ground and burned?',
    easy:'Coal = the classic fossil fuel. Burn it and lots of CO₂ comes out — that\'s HIGH carbon.' },
  { id:'energy-2', topic:'energy',
    q:'Which one of the following is a HIGH CARBON energy source?',
    options:['Nuclear.','LPG.','Hydrogen.','Tidal.'],
    correct:1,
    explanation:'LPG (liquid petroleum gas) is derived from fossil fuels, so it is high carbon. Nuclear and hydrogen are classed low carbon; tidal is zero carbon.',
    hint:'Three of these burn nothing — one comes out of an oil field.',
    easy:'LPG comes from oil and gas — a fossil fuel in a bottle, so HIGH carbon.' },
  { id:'energy-3', topic:'energy',
    q:'Which one of the following is a LOW CARBON energy source?',
    options:['Coal.','Tidal.','Solar thermal.','Solar voltaic (PV).'],
    correct:2,
    explanation:'In the course classification solar THERMAL is low carbon, while solar PV and tidal are ZERO carbon and coal is high carbon. This distinction is a favourite exam trap.',
    hint:'Two of these are zero carbon and one is high — pick the odd one in the middle.',
    easy:'Solar thermal = the LOW carbon one. (PV is zero.) Learn the trap: thermal-low, voltaic-zero.' },
  { id:'energy-4', topic:'energy',
    q:'Which one of the following is a ZERO CARBON energy source?',
    options:['Oil.','Solar voltaic (PV).','Solar thermal.','Hydrogen.'],
    correct:1,
    explanation:'Solar PV generates electricity with no burning at all — zero carbon. Hydrogen and solar thermal are classed low carbon; oil is high carbon.',
    hint:'Sunlight straight to electricity — nothing burned anywhere.',
    easy:'Solar PV makes electricity from light. Nothing burns = ZERO carbon.' },
  { id:'energy-5', topic:'energy',
    q:'Which one of the following is a ZERO CARBON energy source?',
    options:['LPG.','Tidal.','Biomass.','Gas.'],
    correct:1,
    explanation:'Tidal energy comes from moving sea water — nothing is burned, so it is zero carbon. LPG and gas are high carbon fossil fuels; biomass is low carbon.',
    hint:'Think of the sea moving twice a day.',
    easy:'Tides move for free, twice a day, burning nothing. ZERO carbon.' },
  { id:'energy-6', topic:'energy',
    q:'Which one of the following is a fossil fuel?',
    options:['Nuclear.','Coal.','Wave.','Wind.'],
    correct:1,
    explanation:'The fossil fuels are coal, oil and gas — formed underground from ancient plant and animal remains.',
    hint:'It was formed underground over millions of years.',
    easy:'Fossil fuels = coal, oil, gas. Coal is the one on this list.' },
  { id:'energy-7', topic:'energy',
    q:'Which answer best matches fossil fuels?',
    options:['They are infinite.','They are renewable.','They are finite.','They are "green".'],
    correct:2,
    explanation:'Fossil fuels took millions of years to form and will run out — they are finite (limited).',
    hint:'Can we ever make more coal in a hurry?',
    easy:'Finite = will run out. Once the coal, oil and gas are gone, they\'re gone.' },
  { id:'energy-8', topic:'energy',
    q:'Which one of the following is a type of greenhouse gas?',
    options:['Oxygen.','Nitrogen.','Carbon dioxide.','Sodium carbonate.'],
    correct:2,
    explanation:'Carbon dioxide (CO₂) is the main greenhouse gas and the major contributor to global warming. Methane and nitrous oxide are greenhouse gases too.',
    hint:'It\'s the gas everyone means when they talk about a "carbon footprint".',
    easy:'CO₂ = THE greenhouse gas. It traps heat in the atmosphere like the glass of a greenhouse.' },
  { id:'energy-9', topic:'energy',
    q:'Which gas can mix with raindrops to become acid rain?',
    options:['Carbon dioxide.','Silicon carbonate.','Sulphur dioxide.','Carbon monoxide.'],
    correct:2,
    explanation:'Sulphur dioxide from burning fossil fuels dissolves in rain to form acid rain, which damages buildings, forests and lakes.',
    hint:'Burning the yellow element gives this sharp-smelling gas.',
    easy:'Sulphur dioxide + rain = acid rain. S for Sour rain.' },
  { id:'energy-10', topic:'energy',
    q:'How does the Sun make its energy, and what fuel does it use?',
    options:['Nuclear fission, using uranium.','Nuclear fusion, using hydrogen.','Solar power, using carbon.','Tectonic force, using helium.'],
    correct:1,
    explanation:'The Sun fuses hydrogen atoms together (nuclear FUSION), releasing enormous energy. Fission (splitting atoms) is what our nuclear power stations do.',
    hint:'The Sun joins tiny atoms together; power stations split big ones.',
    easy:'Sun = FUSION of HYDROGEN. Power station = fission of uranium. Don\'t swap them!' },
  { id:'energy-11', topic:'energy', source:'paper',
    q:'The transfer of solar energy from the sun to the earth is by what process?',
    options:['Convection.','Radiation.','Conduction.','Lightwaves.'],
    correct:1,
    explanation:'Space is a vacuum, so heat cannot travel by conduction or convection — the Sun\'s energy reaches us by radiation.',
    hint:'There\'s no air in space for two of these methods to work.',
    easy:'Through empty space only RADIATION works. That\'s how sunshine arrives.' },
  { id:'energy-12', topic:'energy', source:'paper',
    q:'The type of energy that can be harnessed using the effect of the moon\'s gravitational pull on the earth is?',
    options:['Nuclear energy.','Wind energy.','Tidal energy.','Solar energy.'],
    correct:2,
    explanation:'The Moon\'s gravity pulls the oceans, creating the twice-daily tides — harnessed as tidal energy.',
    hint:'What does the Moon move on Earth, twice a day?',
    easy:'Moon pulls the sea up and down = tides = TIDAL energy.' },
  { id:'energy-13', topic:'energy',
    q:'What name is given to the process of pumping high-pressure fluid deep underground to force gas to the surface, and what type of gas is recovered?',
    options:['Drilling, for coal gas.','Fracking, for shale gas.','Pumping, for peat gas.','Fracturing, for granite gas.'],
    correct:1,
    explanation:'Fracking (hydraulic fracturing) cracks rock deep underground to release SHALE gas that was previously too difficult to extract.',
    hint:'It\'s the controversial one that\'s always in the news.',
    easy:'Fracking = cracking rock underground to get SHALE gas out.' },
  { id:'energy-14', topic:'energy',
    q:'Which organisation decreed that greenhouse gases be reduced by a minimum of 20% by 2020?',
    options:['The European Council.','The Institute for Electrical Technology.','The Health and Safety Executive.','The UK Parliament.'],
    correct:0,
    explanation:'The European Council set the "20-20-20" targets — including cutting greenhouse gas emissions at least 20% by 2020.',
    hint:'The target covered a whole continent, not just the UK.',
    easy:'Europe set it: European Council, 20% cut by 2020.' },
  { id:'energy-15', topic:'energy',
    q:'Which one of the following is a method of reducing carbon emissions?',
    options:['Using gas instead of oil.','Using LPG fuels.','Using fossil fuels.','Using renewables.'],
    correct:3,
    explanation:'Renewables (wind, solar, hydro, tidal) generate energy without burning fossil fuels, so they cut carbon emissions. Swapping one fossil fuel for another barely helps.',
    hint:'Three of the answers still involve burning fossil fuel.',
    easy:'Want less CO₂? Stop burning stuff — use renewables.' },
  { id:'energy-16', topic:'energy',
    q:'What best describes "the environment"?',
    options:['Air, land, water.','Sea, sky, cities.','Rivers, roads, air.','Sky, ground, sea.'],
    correct:0,
    explanation:'The environment is defined as the air, the land and the water (rivers, lakes and seas) that we live in.',
    hint:'Three natural things — one you breathe, one you stand on, one you drink.',
    easy:'Environment = AIR + LAND + WATER. Simple as that.' },
  { id:'energy-17', topic:'energy',
    q:'Which of the following is a main effect of global warming?',
    options:['Colder winters everywhere.','Rising sea levels and melting ice caps.','Less rain worldwide.','More daylight hours.'],
    correct:1,
    explanation:'Global warming melts the polar ice caps and raises sea levels, and also changes weather patterns and animal migration — overall, damage to the environment.',
    hint:'Think about what happens to ice when the planet heats up.',
    easy:'Hotter planet → ice melts → seas rise. That\'s the headline effect.' },

  // ===== ENVIRONMENTAL LEGISLATION =====
  { id:'law-1', topic:'law',
    q:'What is meant by the abbreviation EPA?',
    options:['Effluent Prevention Act.','Environmental Protection Act.','Energy Pollution Act.','Environment Policing Act.'],
    correct:1,
    explanation:'The Environmental Protection Act 1990 is the umbrella law for protecting the environment in the UK.',
    hint:'It PROTECTS the environment.',
    easy:'EPA = Environmental Protection Act. The big green law from 1990.' },
  { id:'law-2', topic:'law',
    q:'How many parts are there to the Environmental Protection Act?',
    options:['2.','5.','8.','12.'],
    correct:2,
    explanation:'The EPA 1990 is divided into 8 parts. Learn part 2 (wastes on land), part 4 (litter) and part 7 (nature conservation).',
    hint:'It\'s the number you get rotating the infinity symbol upright.',
    easy:'EPA has 8 parts. Remember: 2 = land waste, 4 = litter, 7 = nature.' },
  { id:'law-3', topic:'law',
    q:'What does Part 4 of the Environmental Protection Act detail?',
    options:['Litter.','Wastes on land.','Nature conservation.','Wastes in air.'],
    correct:0,
    explanation:'EPA Part 4 covers litter. Part 2 is wastes on land and Part 7 is nature conservation.',
    hint:'"4 on the floor" — what do you drop on the floor?',
    easy:'Part 4 = litter. Hook: "4 on the floor".' },
  { id:'law-4', topic:'law',
    q:'What does Part 2 of the Environmental Protection Act detail?',
    options:['Litter.','Wastes on land.','Nature conservation.','Wastes in air.'],
    correct:1,
    explanation:'EPA Part 2 covers wastes on land. Part 4 is litter and Part 7 is nature conservation.',
    hint:'"2 on the ground…"',
    easy:'Part 2 = wastes on LAND. Hook: "2 on the ground".' },
  { id:'law-5', topic:'law',
    q:'Which regulations grade the level of industrial activity into 3 levels (A1, A2 and B)?',
    options:['Environmental Protection Regulations.','WEEE Regulations.','Ionising Radiation Regulations.','Pollution Prevention and Control Regulations.'],
    correct:3,
    explanation:'The PPC Regulations grade industry into A1, A2 and B. The Environment Agency regulates A1 (the heaviest polluters); local authorities handle A2 and B.',
    hint:'It\'s the regulation whose whole job is stopping pollution before it starts.',
    easy:'PPC regs sort industry into A1, A2, B — like a league table of polluters.' },
  { id:'law-6', topic:'law',
    q:'The Environment Agency regulates which one of the following under the PPC Regulations?',
    options:['A1-grade industries only.','A2-grade industries only.','B-grade industries only.','All grades of industry.'],
    correct:0,
    explanation:'The Environment Agency handles A1 — the biggest, most polluting industries. Local authorities regulate A2 and B.',
    hint:'The national body takes the heaviest hitters.',
    easy:'Top tier (A1) → Environment Agency. The smaller stuff → local council.' },
  { id:'law-7', topic:'law',
    q:'The PPC Regulations introduced "BAT" for reducing and preventing pollution. What does BAT mean?',
    options:['Best Available Technique.','Best Action Technique.','Best Active Technique.','Best After Testing.'],
    correct:0,
    explanation:'BAT = Best Available Technique — industry must use the best available methods to prevent or reduce pollution.',
    hint:'If a better method is AVAILABLE, you must use it.',
    easy:'BAT = use the Best technique that\'s Available. No excuses.' },
  { id:'law-8', topic:'law',
    q:'Which one of the following would be recycled under the WEEE Regulations?',
    options:['A fridge.','PVC conduit offcuts.','Waste paper.','Building rubble.'],
    correct:0,
    explanation:'WEEE = Waste Electrical and Electronic Equipment — old electrical goods like fridges, computers and TVs must be recycled through WEEE routes.',
    hint:'Which one has a plug or a motor?',
    easy:'WEEE = old ELECTRICAL stuff. A fridge is electrical; rubble and paper aren\'t.' },
  { id:'law-9', topic:'law',
    q:'What is meant by the first "E" in the abbreviation WEEE?',
    options:['Engineering.','Electronic.','Electrical.','Environment.'],
    correct:2,
    explanation:'WEEE = Waste ELECTRICAL and Electronic Equipment.',
    hint:'Say the full name slowly: Waste …?… and Electronic Equipment.',
    easy:'W-E-E-E = Waste Electrical Electronic Equipment. First E = Electrical.' },
  { id:'law-10', topic:'law',
    q:'Some older equipment (discharge lamps, old TVs) contains mercury. Which regulations restrict manufacturers from using these substances?',
    options:['WEEE.','RoHS.','EPA.','HASAWA.'],
    correct:1,
    explanation:'RoHS = Restriction of Hazardous Substances — it restricts what manufacturers may put INTO new electronic equipment. WEEE deals with disposal at end of life.',
    hint:'One regulation controls what goes IN at the factory; another handles what comes OUT at the tip.',
    easy:'RoHS = Restriction of nasty stuff in NEW kit. WEEE = recycling OLD kit.' },
  { id:'law-11', topic:'law',
    q:'Which regulations specifically apply when disposing of old batteries which could leak acid into the surrounding soil?',
    options:['WEEE Regulations.','COPA (Control of Pollution Act).','Clean Air Act.','COSHH.'],
    correct:1,
    explanation:'The Control of Pollution Act (COPA) covers disposal of old batteries that could leak acid into the ground.',
    hint:'Leaking acid into soil is a form of… what? Find the Act with that word.',
    easy:'Battery acid in the soil = POLLUTION → Control Of Pollution Act (COPA).' },
  { id:'law-12', topic:'law',
    q:'The burning of waste materials on site would be in breach of which specific Act?',
    options:['Clean Air Act.','Health and Safety at Work Act.','COSHH.','Building Regulations Part L.'],
    correct:0,
    explanation:'Burning waste on site pollutes the air — a breach of the Clean Air Act. (Bonfire pollution is also covered by the Pollution Prevention and Control regime.)',
    hint:'Smoke goes up. Which Act keeps that clean?',
    easy:'No bonfires on site! Smoke dirties the air → Clean Air Act.' },
  { id:'law-13', topic:'law',
    q:'Which one of the following details the aim to reduce waste that poses a particular risk to health and the environment?',
    options:['Health and Safety at Work Act.','Hazardous Waste Regulations.','EPA.','Pollution Prevention and Control Act.'],
    correct:1,
    explanation:'The Hazardous Waste Regulations target waste that poses particular risk to health and the environment.',
    hint:'"Particular risk" = a particular kind of waste. Its name says it.',
    easy:'Dangerous waste = HAZARDOUS waste → Hazardous Waste Regulations.' },
  { id:'law-14', topic:'law',
    q:'Which regulations cover the disposal of asbestos, used engine oil, solvents and PCBs?',
    options:['Controlled Waste Regulations 1998.','Special Waste Regulations 1996.','Radioactive Substances Act 1993.','Dangerous Substances and Chemicals Regulations 2000.'],
    correct:1,
    explanation:'The Special Waste Regulations 1996 cover the really nasty stuff: asbestos, used engine oil, solvents and PCBs (polychlorinated biphenyls, found in old power-factor-correction capacitors).',
    hint:'This waste is too nasty to be ordinary — it gets a "special" name.',
    easy:'Asbestos, old oil, solvents, PCBs = SPECIAL waste → Special Waste Regs 1996.' },
  { id:'law-15', topic:'law',
    q:'Identify the main purpose of the Packaging (Essential Requirements) Regulations 2003.',
    options:['To ensure businesses use adequate packaging when shipping goods.','To ensure goods are shipped without packaging where necessary.','To ensure any packaging used by businesses can be reclaimed or recycled in future.','To ensure contractors use recycling facilities for packaging materials.'],
    correct:2,
    explanation:'The Packaging Regulations require that packaging used by businesses is designed so it can be reclaimed or recycled.',
    hint:'It\'s about what happens to the box AFTER the goods arrive.',
    easy:'The rule says: if you package it, someone must be able to recycle it later.' },
  { id:'law-16', topic:'law',
    q:'Which part of the Building Regulations details the requirements for "conservation of fuel and power"?',
    options:['Part P.','Part B.','Part L.','Part A.'],
    correct:2,
    explanation:'Part L = conservation of fuel and power (energy efficiency). Part P is domestic electrical safety, Part A is structure, Part B is fire.',
    hint:'L for Low energy bills.',
    easy:'Part L = Less energy wasted. L for Low energy.' },
  { id:'law-17', topic:'law',
    q:'Which carcinogenic substance can be found in old power-factor-correction capacitors?',
    options:['PCB (polychlorinated biphenyl).','PPC.','POP.','TIB.'],
    correct:0,
    explanation:'Old power-factor-correction capacitors can contain PCBs — carcinogenic polychlorinated biphenyls — disposed of under the Special Waste Regulations.',
    hint:'Same three letters as a circuit board, but far nastier.',
    easy:'Old capacitors can hide PCBs — cancer-causing oil. Special Waste disposal only.' },
  { id:'law-18', topic:'law',
    q:'What do the abbreviations PPC and POP stand for?',
    options:['Pollution Prevention and Control; Persistent Organic Pollutants.','Pollution Policy Committee; Protection Of Population.','Preventative Pollution Control; Protective Operating Principles.','Precautions and Planning Council; Precaution Or Protection.'],
    correct:0,
    explanation:'PPC = Pollution Prevention and Control. POP = Persistent Organic Pollutants — chemicals that hang around in the environment.',
    hint:'Both are about pollution — one prevents it, one describes the stubborn kind.',
    easy:'PPC stops pollution. POPs are pollutants that just won\'t go away.' },
  { id:'law-19', topic:'law',
    q:'Which regulation replaced the "integrated pollution control" established under the Environmental Protection Act 1990?',
    options:['Pollution Prevention and Control Regulations.','Clean Air Act.','Controlled Waste Regulations.','Dangerous Substances and Chemicals Regulations.'],
    correct:0,
    explanation:'The PPC Regulations replaced the EPA\'s older Integrated Pollution Control (IPC) system.',
    hint:'The newer pollution regime took over from the old IPC.',
    easy:'Old system: IPC (in the EPA). New system: PPC regs. P-P-C replaced I-P-C.' },

  // ===== WASTE & RECYCLING =====
  { id:'waste-1', topic:'waste',
    q:'Which one of the following is NOT an environmentally friendly method of waste disposal?',
    options:['Landfill.','Recycling.','Carbon capture.','Re-using waste products.'],
    correct:0,
    explanation:'Landfill buries waste in the ground where it can pollute for decades — it is the last resort, not an environmentally friendly option.',
    hint:'Which one just buries the problem?',
    easy:'Landfill = burying rubbish in a big hole. Not green — last resort only.' },
  { id:'waste-2', topic:'waste',
    q:'Which one of the following cannot easily be recycled?',
    options:['Plastics.','Glass.','Aluminium.','Paint.'],
    correct:3,
    explanation:'Paint (like used chemicals) cannot easily be recycled. Plastics, glass and metals recycle readily.',
    hint:'Three are solid materials; one is a liquid chemical mixture.',
    easy:'Paint is a chemical soup — you can\'t melt it down like glass or cans.' },
  { id:'waste-3', topic:'waste',
    q:'Which one of the following cannot easily be recycled?',
    options:['Paper.','Electrical goods.','Steel.','Used chemicals.'],
    correct:3,
    explanation:'Used chemicals cannot easily be recycled and need specialist disposal. Paper, steel, and electrical goods (via WEEE) all have recycling routes.',
    hint:'Even old electricals have their own recycling scheme — which one doesn\'t?',
    easy:'Used chemicals = no easy recycling. Everything else on the list has a route.' },
  { id:'waste-4', topic:'waste',
    q:'What is the correct term for a person or company legally allowed to remove and dispose of waste materials from site?',
    options:['Local authority.','Designated tradesperson.','Licensed waste handler.','Main contractor.'],
    correct:2,
    explanation:'Only a LICENSED WASTE HANDLER may legally remove and dispose of waste from site.',
    hint:'The key word is a piece of paper that makes it legal.',
    easy:'Waste leaves site with a LICENSED waste handler. No licence, no waste.' },
  { id:'waste-5', topic:'waste',
    q:'Which one of the following is NOT a recommended method of disposing of waste?',
    options:['Using a licensed waste handler.','Using a licensed waste site.','Using a licensed waste recycling site.','Using a licensed tradesperson to remove the waste.'],
    correct:3,
    explanation:'A "licensed tradesperson" (e.g. a licensed electrician) is not a waste-disposal licence. Waste must go through licensed waste handlers, sites or recycling sites.',
    hint:'Three licences are about WASTE. One licence is about a different trade entirely.',
    easy:'An electrician\'s licence doesn\'t cover binbags! Only waste licences count.' },
  { id:'waste-6', topic:'waste',
    q:'Under your duty of care you are responsible for the waste you produce, even after it is passed on. What is the time limit on this responsibility?',
    options:['Absolutely no time limit at all.','No time limit, up until it is properly disposed of by a registered waste contractor.','10 years maximum.','1 year maximum.'],
    correct:1,
    explanation:'Your responsibility continues without time limit UNTIL the waste is properly disposed of by a registered waste contractor — then it ends.',
    hint:'The responsibility does end — but only when one specific thing happens.',
    easy:'Your waste stays YOURS until a registered contractor properly disposes of it.' },
  { id:'waste-7', topic:'waste',
    q:'Which one of the following has duties to collect controlled waste and to undertake recycling?',
    options:['The main contractor.','The client.','The local authority.','The sub-contractor.'],
    correct:2,
    explanation:'Local authorities (councils) have the statutory duty to collect controlled waste and undertake recycling.',
    hint:'Who empties the bins in your street?',
    easy:'The council collects controlled waste — same people who take your wheelie bin.' },
  { id:'waste-8', topic:'waste',
    q:'How can waste materials on construction sites best be reduced?',
    options:['Careful planning of work activities.','Having more skips on site.','Regular site clear-ups.','Having more materials on site than required.'],
    correct:0,
    explanation:'Careful planning — precise measuring, accurate cutting, ordering the right amounts — prevents waste being created in the first place.',
    hint:'The best waste is the waste that never gets created.',
    easy:'Plan properly = measure right, cut right, order right = barely any waste.' },
  { id:'waste-9', topic:'waste',
    q:'What is the preferred storage for old cardboard packaging materials?',
    options:['A plastic bin bag.','A skip.','A recycling bin with a lid.','A general waste bin.'],
    correct:2,
    explanation:'Cardboard is easily recycled, so it goes in a recycling bin — with a lid to keep it dry and stop it blowing around.',
    hint:'Cardboard recycles well but hates rain.',
    easy:'Cardboard → recycling bin WITH a lid (wet cardboard is useless).' },
  { id:'waste-10', topic:'waste',
    q:'How should waste copper cable be disposed of?',
    options:['In the site skip.','Landfill.','With household waste.','Taken to a licensed recycling centre.'],
    correct:3,
    explanation:'Copper is valuable and fully recyclable — take it to a licensed recycling centre.',
    hint:'Scrap men pay money for this metal — why would you bin it?',
    easy:'Copper is worth money! Licensed recycling centre, always.' },
  { id:'waste-11', topic:'waste',
    q:'If a large amount of petrol was accidentally spilled into a nearby stream, what is the correct action to take?',
    options:['Set fire to it — it will burn anyway.','Inform the Environment Agency straight away.','Nothing — it will dilute into the water.','Call the police.'],
    correct:1,
    explanation:'Fuel in a watercourse is serious pollution — the Environment Agency must be informed immediately.',
    hint:'Pollution in a river is exactly what one agency exists for.',
    easy:'Fuel in a stream = pollution emergency → ring the Environment Agency NOW.' },
  { id:'waste-12', topic:'waste',
    q:'How can potential environmental problems from the work you do be reduced?',
    options:['Carry out risk assessments.','Only use new tools and equipment.','Consult with the customer.','Work faster to finish sooner.'],
    correct:0,
    explanation:'Risk assessments identify environmental hazards from your work before they cause harm, so controls can be put in place.',
    hint:'Same tool you use for safety hazards — pointed at the environment.',
    easy:'Spot the problem before it happens = risk assessment.' },

  // ===== WATER CONSERVATION =====
  { id:'water-1', topic:'water', source:'paper',
    q:'Grey water recycling involves re-using what type of water?',
    options:['Waste water from baths, sinks and showers.','Waste water from ponds and streams.','Water directly from the main intake.','Waste water from toilet flushing.'],
    correct:0,
    explanation:'Grey water is the lightly-used waste water from baths, sinks, showers and washing machines. Toilet waste is BLACK water.',
    hint:'It\'s dirty enough to be waste, but not toilet-dirty.',
    easy:'Grey = bath/sink/shower water. Black = toilet. Grey can be re-used.' },
  { id:'water-2', topic:'water', source:'paper',
    q:'Which of the following is the correct term for recycling waste water?',
    options:['Green water recycling.','Grey water recycling.','Black water recycling.','White water recycling.'],
    correct:1,
    explanation:'Re-using waste water from baths, sinks and showers is called grey water recycling.',
    hint:'Not quite clean (white), not filthy (black) — somewhere between.',
    easy:'The recycling you can do at home is GREY water recycling.' },
  { id:'water-3', topic:'water',
    q:'What term is used for waste water from a domestic toilet?',
    options:['Potable water.','Black water.','Grey water.','Distilled water.'],
    correct:1,
    explanation:'Toilet waste water is black water (sewage) — it cannot be recycled domestically.',
    hint:'The dirtiest water gets the darkest name.',
    easy:'Toilet water = BLACK water. The nastiest kind.' },
  { id:'water-4', topic:'water',
    q:'What is "potable" water?',
    options:['Grey water.','Distilled water.','Drinking water.','Rain water.'],
    correct:2,
    explanation:'Potable water is water fit for human consumption — drinking water.',
    hint:'From the French "potable" — fit to drink.',
    easy:'Potable = you can pour it in a glass and drink it.' },
  { id:'water-5', topic:'water', source:'paper',
    q:'One advantage of using a rainwater harvesting system is?',
    options:['It\'s easy to retrofit to existing buildings.','It can take years to pay back installation cost.','It can be used for all water needs in a property.','It preserves wholesome water.'],
    correct:3,
    explanation:'Harvested rainwater replaces treated mains water for jobs like flushing — preserving wholesome (potable) water. The other options are disadvantages or untrue.',
    hint:'Every flush of rain water saves a flush of what?',
    easy:'Use rain for the toilet → save the good drinking water. That\'s the advantage.' },
  { id:'water-6', topic:'water',
    q:'Which one of the following is NOT a method of reducing water usage in the home?',
    options:['Spray taps.','Low-volume flush.','Having a water-butt in the garden.','Using a water softener.'],
    correct:3,
    explanation:'A water softener treats water quality — it does not reduce the amount used. Spray taps, low-volume flushes and water-butts all save water.',
    hint:'One of these changes the water, not the amount of it.',
    easy:'A softener makes water SOFTER, not LESS. Trick answer!' },
  { id:'water-7', topic:'water',
    q:'Which one of the following is the preferred method of reducing the amount of tap water used in the home?',
    options:['Use grey water for cooking.','Use black water for washing.','Use rain water for flushing.','Use potable water for drinking.'],
    correct:2,
    explanation:'Flushing toilets doesn\'t need drinking-quality water — harvested rain water does the job and cuts mains usage.',
    hint:'The toilet doesn\'t care how clean its water is.',
    easy:'Rain water for the loo. (Never grey water for cooking — yuck!)' },
  { id:'water-8', topic:'water',
    q:'By maintaining float valves in water tanks, water usage is reduced by…?',
    options:['Reducing the amount of water that fills the tank.','Reducing water flow when the valve is open.','Reducing leaks through the valve when it is shut.','Reducing the flow rate of the water.'],
    correct:2,
    explanation:'A worn float valve dribbles water continuously into the overflow. Maintaining it stops leaks through the valve when it should be shut.',
    hint:'A tired valve never quite closes…',
    easy:'Worn valve = constant dribble = waste. Maintain it so it shuts properly.' },
  { id:'water-9', topic:'water',
    q:'Water shortage can be minimised by businesses using which one of the following methods?',
    options:['Rainwater harvesting.','Drilling a private well.','Reducing the number of toilets.','Removing drinking-water facilities.'],
    correct:0,
    explanation:'Rainwater harvesting lets businesses collect and use rain for non-potable needs, reducing demand on the mains supply.',
    hint:'The answer falls from the sky for free.',
    easy:'Businesses catch the rain and use it — less strain on the mains.' },

  // ===== SOLAR PV PRINCIPLES =====
  { id:'pv-1', topic:'pv',
    q:'What collective name is given to both light and heat energy from the Sun?',
    options:['Illuminance.','Irradiance.','Sunlight.','Insulation.'],
    correct:1,
    explanation:'Irradiance is the collective term for the Sun\'s light AND heat energy reaching a surface.',
    hint:'Sounds like "radiate" — because that\'s how it arrives.',
    easy:'Irradiance = everything the Sun throws at us (light + heat).' },
  { id:'pv-2', topic:'pv',
    q:'Which figure best represents (at STC) the amount of heat and light the sun can emit onto a 1 m² area on Earth on a sunny day?',
    options:['500 watts per square metre.','1500 watts per square metre.','1 kilowatt per square metre.','750 watts per square metre.'],
    correct:2,
    explanation:'The standard figure is 1 kW/m² — this is the irradiance used in Standard Test Conditions for rating PV modules.',
    hint:'It\'s a nice round number — one of something per square metre.',
    easy:'Full sun ≈ 1 kW on every square metre. Like a one-bar heater per m²!' },
  { id:'pv-3', topic:'pv',
    q:'What is meant by the term "insolation" with reference to energy from the Sun?',
    options:['Illuminance × time.','Irradiance × time.','Power × distance.','Heat × area.'],
    correct:1,
    explanation:'Insolation = irradiance × time: the total solar energy received over a period. (Not to be confused with insulation!)',
    hint:'Take the Sun\'s power and multiply by how long it shines.',
    easy:'Insolation = sunshine power × hours of sunshine. Energy collected over time.' },
  { id:'pv-4', topic:'pv',
    q:'Identify the type of insolation that relates to the Sun\'s irradiance reaching the ground unobstructed.',
    options:['Direct.','Indirect.','Diffuse.','Polarised.'],
    correct:0,
    explanation:'DIRECT insolation reaches the ground unobstructed. DIFFUSE insolation arrives after being reflected/scattered by particles in the atmosphere. These are the two types.',
    hint:'Straight from Sun to ground, nothing in the way.',
    easy:'Straight-line sunshine = DIRECT. Bounced-around sunshine = DIFFUSE.' },
  { id:'pv-5', topic:'pv',
    q:'Identify the type of insolation that reaches the ground after being reflected by particles in the atmosphere.',
    options:['Diffuse.','Indirect.','Direct.','Polarised.'],
    correct:0,
    explanation:'DIFFUSE insolation is scattered by clouds and particles before it arrives — that\'s why panels still generate on cloudy days.',
    hint:'The light gets spread about on its way down.',
    easy:'Cloudy-day light = DIFFUSE. Scattered but still usable by panels.' },
  { id:'pv-6', topic:'pv',
    q:'What is meant by the term "photovoltaic"?',
    options:['Picture-light.','Picture-voltage.','Light-electricity.','Light-radiation.'],
    correct:2,
    explanation:'"Photo" = light, "voltaic" = electricity: photovoltaic literally means light-electricity — converting light directly into electrical power.',
    hint:'Break the word in two: photo + voltaic.',
    easy:'Photo = light. Voltaic = volts. PV turns LIGHT into ELECTRICITY.' },
  { id:'pv-7', topic:'pv',
    q:'What is the primary source material used for the production of photovoltaic cells, and what form does it take when pure?',
    options:['Steel, in sheets.','Silicon, as a crystal.','Copper, as an ingot.','Magnesium, as a powder.'],
    correct:1,
    explanation:'PV cells are made from silicon, which in its pure form is a crystal.',
    hint:'Same material as computer chips.',
    easy:'PV cells = SILICON crystals — the same stuff computer chips are made of.' },
  { id:'pv-8', topic:'pv',
    q:'Which type of silicon PV cell is made from pure silicon circular ingots and has the highest efficiency?',
    options:['Mono-crystalline.','Poly-crystalline.','Ribbon-pulled silicon.','Amorphous silicon.'],
    correct:0,
    explanation:'Mono-crystalline cells are cut from single circular crystal ingots — the most efficient (and most expensive) type.',
    hint:'"Mono" = one perfect crystal = best performance.',
    easy:'MONO = one pure crystal = top efficiency. The premium panel.' },
  { id:'pv-9', topic:'pv',
    q:'Which type of silicon PV cell is made by melting silicon and pouring it into square blocks, with minimal waste?',
    options:['Mono-crystalline.','Poly-crystalline.','Ribbon-pulled silicon.','Amorphous silicon.'],
    correct:1,
    explanation:'Poly-crystalline cells are cast in square blocks then cut to size — cheaper than mono, with minimal waste.',
    hint:'"Poly" = many crystals in one square block.',
    easy:'POLY = poured into square blocks, many crystals, little waste.' },
  { id:'pv-10', topic:'pv',
    q:'Which type of silicon PV cell is produced very cheaply and is commonly found in toys and calculators?',
    options:['Mono-crystalline.','Poly-crystalline.','Ribbon-pulled silicon.','Amorphous silicon.'],
    correct:3,
    explanation:'Amorphous silicon (no crystal structure) is the cheapest, least efficient type — used in calculators and toys.',
    hint:'"Amorphous" means no proper shape — and no premium price.',
    easy:'AMORPHOUS = the cheap stuff in your calculator.' },
  { id:'pv-11', topic:'pv',
    q:'What term is used for a group of PV modules connected together in SERIES to provide a larger voltage?',
    options:['A string.','An array.','A module bank.','A solar cell.'],
    correct:0,
    explanation:'Modules in series form a STRING — series connection adds the voltages. Strings in parallel form an ARRAY — parallel adds current.',
    hint:'Things in a line, one after another, like beads on a…?',
    easy:'Modules in a series line = STRING (volts add up). Strings side-by-side = ARRAY (amps add up).' },
  { id:'pv-12', topic:'pv',
    q:'Two PV modules are rated 12 V / 10 A each. Connected in SERIES, what are the total voltage and current?',
    options:['24 V @ 10 A.','12 V @ 20 A.','24 V @ 20 A.','12 V @ 10 A.'],
    correct:0,
    explanation:'Series adds VOLTAGE (12+12 = 24 V) while current stays the same (10 A). Parallel is the opposite.',
    hint:'Series stacks one thing; parallel stacks the other.',
    easy:'Series = volts add: 24 V. Amps stay 10. (Parallel would give 12 V @ 20 A.)' },
  { id:'pv-13', topic:'pv',
    q:'A single PV module is rated at 24 V @ 8 A. What power can it deliver?',
    options:['192 watts.','32 watts.','3 watts.','135 watts.'],
    correct:0,
    explanation:'Power = voltage × current = 24 × 8 = 192 W.',
    hint:'P = V × I. Multiply.',
    easy:'24 volts × 8 amps = 192 watts. Just multiply V by A.' },
  { id:'pv-14', topic:'pv', source:'paper',
    q:'The rated output of a PV module is given in Wp. What is this?',
    options:['Peak output in watts for that module.','Watts per cell in the module.','Average power in watts the module will produce.','Root mean square value of the module.'],
    correct:0,
    explanation:'Wp = watts peak — the maximum output of the module under Standard Test Conditions (1000 W/m², AM 1.5, 25 °C).',
    hint:'The small "p" stands for the very best moment.',
    easy:'Wp = Watts at the PEAK — the best the panel can do in perfect sun.' },
  { id:'pv-15', topic:'pv', source:'paper',
    q:'The recommended angle for a PV array facing south would be between?',
    options:['10° and 60°.','60° and 75°.','10° and 20°.','30° and 40°.'],
    correct:3,
    explanation:'In the UK a south-facing array performs best tilted between 30° and 40° — the optimum fixed angle is about 35°.',
    hint:'Roughly the pitch of a typical UK house roof.',
    easy:'Face south, tilt 30–40° (sweet spot 35°) — about normal roof pitch.' },
  { id:'pv-16', topic:'pv',
    q:'From which direction does the sun rise, and in which direction should UK PV arrays face?',
    options:['Rises in the East; arrays face South.','Rises in the West; arrays face South.','Rises in the East; arrays face North.','Rises in the South; arrays face East.'],
    correct:0,
    explanation:'The sun rises in the East, sets in the West, and arcs through the southern sky in the UK — so arrays face SOUTH to catch the most of it.',
    hint:'Where does the sun spend its day in the UK sky?',
    easy:'Sun: up in the East, down in the West, hangs out in the South. Point panels SOUTH.' },
  { id:'pv-17', topic:'pv', source:'paper',
    q:'One advantage of installing solar photovoltaic arrays on a domestic installation is?',
    options:['It improves energy performance certificate ratings.','The output varies according to the availability of solar energy.','It requires a relatively large array area to make the investment worthwhile.','Initial installation costs are high.'],
    correct:0,
    explanation:'A better EPC rating is a genuine advantage. The other three options are drawbacks — variable output, large area needed, high cost.',
    hint:'Three of these are complaints. One helps sell your house.',
    easy:'PV boosts your home\'s energy rating (EPC) — the only positive in the list.' },
  { id:'pv-18', topic:'pv',
    q:'A PV module specification shows "1000 W/m², AM 1.5, 25°C". What do STC and AM stand for?',
    options:['Standard Test Conditions; Air Mass.','Solar Test Criteria; Amps Measurement.','Special Terminal Connections; Ambient Moisture.','Specific Type of Construction; Automatically Maintained.'],
    correct:0,
    explanation:'Modules are rated at Standard Test Conditions: 1000 W/m² irradiance, Air Mass 1.5, cell temperature 25 °C.',
    hint:'It\'s the standard lab setup for fair comparisons between panels.',
    easy:'STC = Standard Test Conditions (the fair test). AM = Air Mass.' },

  // ===== PV SYSTEMS & TESTING =====
  { id:'pvi-1', topic:'pvinstall',
    q:'What is the function of an inverter in a PV system?',
    options:['It converts DC electricity into AC.','It converts AC electricity into DC.','It converts sunlight into electricity.','It measures the electricity produced.'],
    correct:0,
    explanation:'PV panels make DC; homes and the grid run on AC. The inverter converts DC into AC.',
    hint:'The panels make the wrong "flavour" of electricity for your sockets.',
    easy:'Panels make DC → inverter flips it to AC for your house. IN-verter = turns it the right way IN-to mains power.' },
  { id:'pvi-2', topic:'pvinstall',
    q:'What device is used to disconnect a PV array from the system for maintenance or repair?',
    options:['AC isolator.','DC isolator.','Inverter.','Charge controller.'],
    correct:1,
    explanation:'The array side is DC, so a DC isolator disconnects the array. The AC isolator sits between the inverter and the distribution board.',
    hint:'What kind of electricity comes straight off the panels?',
    easy:'Panels = DC, so the switch next to them is the DC isolator.' },
  { id:'pvi-3', topic:'pvinstall',
    q:'What device is used to disconnect the inverter from the distribution (fuse) board?',
    options:['DC isolator.','AC isolator.','Generation meter.','Charge controller.'],
    correct:1,
    explanation:'After the inverter the electricity is AC — so an AC isolator disconnects the inverter from the board.',
    hint:'What flavour of electricity leaves the inverter?',
    easy:'After the inverter it\'s AC — so it\'s the AC isolator on that side.' },
  { id:'pvi-4', topic:'pvinstall',
    q:'Which PV system supplies only dedicated circuit loads and does not connect to the DNO mains grid?',
    options:['Stand-alone system.','Reserve system.','Feed-in tariff system.','Grid-tied system.'],
    correct:0,
    explanation:'A stand-alone (off-grid) system supplies its own dedicated AC or DC loads and never connects to the grid — usually with battery storage.',
    hint:'It stands…on its own.',
    easy:'Off-grid = STAND-ALONE. It looks after itself, no DNO involved.' },
  { id:'pvi-5', topic:'pvinstall',
    q:'What is the correct name for the device that ensures batteries are neither overcharged nor excessively discharged?',
    options:['Battery charger.','Charge controller.','Inverter controller.','Grid controller.'],
    correct:1,
    explanation:'The charge controller manages battery charging in a stand-alone system — protecting against overcharge and deep discharge.',
    hint:'It CONTROLS the CHARGE going in and out.',
    easy:'The charge controller is the battery\'s babysitter — never too full, never too empty.' },
  { id:'pvi-6', topic:'pvinstall',
    q:'Which type of battery is NOT suited to PV applications?',
    options:['GEL batteries.','AGM batteries.','Shallow-cycle lead-acid batteries.','Deep-cycle batteries.'],
    correct:2,
    explanation:'Shallow-cycle lead-acid (car-type) batteries can\'t handle the repeated deep discharge of PV service. GEL, AGM and deep-cycle batteries are designed for it.',
    hint:'PV batteries need to go deep, day after day.',
    easy:'Car batteries (shallow cycle) hate being run flat daily — wrong tool for PV.' },
  { id:'pvi-7', topic:'pvinstall',
    q:'What unit of measure is used for battery capacity?',
    options:['Volts.','Watts.','Ampere-hours (Ah).','Kilowatts.'],
    correct:2,
    explanation:'Battery capacity is measured in ampere-hours: a 100 Ah battery can supply 20 A for 5 hours.',
    hint:'How many amps, for how many hours.',
    easy:'Ah = amps × hours the battery can keep them up.' },
  { id:'pvi-8', topic:'pvinstall',
    q:'A 12 V GEL battery has a capacity of 100 Ah. How many amps can it continuously supply for 5 hours?',
    options:['10 A.','20 A.','50 A.','100 A.'],
    correct:1,
    explanation:'100 Ah ÷ 5 h = 20 A.',
    hint:'Divide the capacity by the hours.',
    easy:'100 ÷ 5 = 20 amps. Capacity ÷ hours = amps.' },
  { id:'pvi-9', topic:'pvinstall',
    q:'A PV system must supply 20 A for 5 hours. Ignoring losses, what battery capacity is required?',
    options:['65 Ah.','25 Ah.','100 Ah.','80 Ah.'],
    correct:2,
    explanation:'20 A × 5 h = 100 Ah.',
    hint:'Multiply amps by hours this time.',
    easy:'20 × 5 = 100 Ah. Amps × hours = capacity needed.' },
  { id:'pvi-10', topic:'pvinstall',
    q:'Grid-connected inverters must meet regulatory requirements (G83, now G98/G99) including which of the following?',
    options:['Switching off if the mains supply fails.','Generating extra power when the mains fails.','Staying on at any grid voltage.','Switching off every night automatically.'],
    correct:0,
    explanation:'If the grid goes down the inverter must shut off — otherwise it would back-feed and endanger linesmen working on a "dead" network.',
    hint:'Think of the DNO engineer working on a cable he believes is dead.',
    easy:'Grid dies → inverter must die too. Otherwise it electrocutes the repair man.' },
  { id:'pvi-11', topic:'pvinstall',
    q:'For a PV system connected to the DNO grid, which tariff pays for ALL the power generated, and which pays extra for the excess exported?',
    options:['Generation tariff for all generated; feed-in tariff for the exported excess.','Feed-in tariff for all generated; generation tariff for the excess.','Standard tariff for both.','DNO tariff for both.'],
    correct:0,
    explanation:'The GENERATION tariff pays for everything you generate; the FEED-IN tariff is the extra payment for excess power fed into the grid.',
    hint:'One word says "making it", the other says "feeding it in".',
    easy:'Make it = generation tariff. Send the spare to the grid = feed-in tariff.' },
  { id:'pvi-12', topic:'pvinstall', source:'paper',
    q:'Which electricity meter is used to record the power produced from a PV installation?',
    options:['Generation meter.','Import meter.','Utility meter.','Feed-in tariff meter.'],
    correct:0,
    explanation:'The generation meter records everything the PV system produces. The utility (import) meter records what you buy from the grid; an export meter records what you sell.',
    hint:'It counts what you GENERATE.',
    easy:'Generation meter = counts what your panels make. Simple as the name.' },
  { id:'pvi-13', topic:'pvinstall',
    q:'What is the name of the meter that combines measuring power consumed AND power generated in one unit?',
    options:['Utility meter.','Generation meter.','Smart meter.','Power meter.'],
    correct:2,
    explanation:'A smart meter does both jobs — recording consumption and generation — and reports automatically.',
    hint:'It\'s the modern one your supplier keeps offering to fit.',
    easy:'Smart meter = one clever box that counts both directions.' },
  { id:'pvi-14', topic:'pvinstall',
    q:'A PV system that connects to the mains grid must be installed by an accredited member of which scheme, and registered under which part of the Building Regulations?',
    options:['MCS, and Part P.','IET, and Part L.','OFGEM, and Part M.','REA, and Part B.'],
    correct:0,
    explanation:'Grid-connected PV installers must be MCS (Microgeneration Certification Scheme) accredited and registered for Part P (domestic electrical safety).',
    hint:'The M-scheme certifies microgeneration; the P-part covers domestic electrics.',
    easy:'MCS = the solar installers\' club. Part P = domestic electrics rules. Need both.' },
  { id:'pvi-15', topic:'pvinstall',
    q:'PV inverters are Class 2 equipment. This means…',
    options:['They require all metalwork to be earthed.','They have no exposed conductive parts.','They operate at mains voltage only.','They work on AC and DC.'],
    correct:1,
    explanation:'Class 2 = double/reinforced insulation with no exposed conductive parts — so no earth connection is needed.',
    hint:'Same class as a plastic-bodied power drill.',
    easy:'Class 2 = fully plastic-cased, nothing metal to touch, no earth needed.' },
  { id:'pvi-16', topic:'pvinstall',
    q:'What is measured in a Voc test, what instrument is used, and what else must be recorded?',
    options:['Open-circuit voltage, with a voltmeter, recording the temperature.','Short-circuit current, with a clamp meter, recording the wind speed.','Insulation resistance, with an IR tester, recording the time.','Operating voltage, with a multimeter, recording the load.'],
    correct:0,
    explanation:'Voc = open-circuit voltage, measured with a voltmeter at the DC isolator terminals. Temperature must be recorded because module voltage changes with temperature.',
    hint:'V-o-c: V for volts, o for open…',
    easy:'Voc = Volts with the circuit Open, read on a Voltmeter — and note the temperature.' },
  { id:'pvi-17', topic:'pvinstall',
    q:'Which test requires the positive and negative conductors from the PV array to be connected together, and what instrument reads it?',
    options:['Voc, with a voltmeter.','Isc, with a clamp meter.','Insulation resistance, with an IR tester.','Polarity, with a lamp.'],
    correct:1,
    explanation:'Isc = short-circuit current: + and − are connected together and the current is read with a clamp meter.',
    hint:'"sc" stands for short-circuit — you make the short deliberately.',
    easy:'Isc = short the leads, clamp the meter round, read the amps.' },
  { id:'pvi-18', topic:'pvinstall',
    q:'What is the DC test voltage and minimum acceptable insulation resistance for a PV array operating at up to 120 V DC?',
    options:['250 V test, minimum 0.25 MΩ.','500 V test, minimum 0.5 MΩ.','1000 V test, minimum 1 MΩ.','120 V test, minimum 2 MΩ.'],
    correct:0,
    explanation:'Arrays up to 120 V: test at 250 V DC, minimum 0.25 MΩ. Arrays up to 600 V: test at 500 V, minimum 0.5 MΩ.',
    hint:'Small array, small numbers: quarter of a megohm.',
    easy:'Up to 120 V array → 250 V test, 0.25 MΩ minimum. (Bigger array: 500 V and 0.5 MΩ.)' },
  { id:'pvi-19', topic:'pvinstall',
    q:'Which instrument is used to measure the quantity of sunlight falling on the PV panels during inspection and testing?',
    options:['Irradiance meter.','Lux meter.','Illumination meter.','Light meter.'],
    correct:0,
    explanation:'An irradiance meter measures the solar irradiance (W/m²) landing on the panels — needed to interpret the test readings.',
    hint:'Same word as the Sun\'s combined light-and-heat energy.',
    easy:'Sunshine strength meter = IRRADIANCE meter.' },
  { id:'pvi-20', topic:'pvinstall',
    q:'PV installations can connect to a spare way in the consumer unit, or be spliced into the main DNO tails using…?',
    options:['Henley connecting blocks.','Chocolate blocks.','Wago lever connectors.','Crimp splices.'],
    correct:0,
    explanation:'Henley blocks are the service connector blocks used to splice into the main meter tails.',
    hint:'Named after a company — sounds like a town on the Thames.',
    easy:'Henley blocks = the proper big connectors for the meter tails.' },
  { id:'pvi-21', topic:'pvinstall',
    q:'What is represented by the abbreviation DNO?',
    options:['The electricity supplier / distribution network operator.','The consumer.','The local council planning department.','The meter manufacturer.'],
    correct:0,
    explanation:'DNO = Distribution Network Operator — the company that owns and runs the local electricity network.',
    hint:'They own the cables in your street.',
    easy:'DNO = the electricity network company — the people who own the wires.' },
  { id:'pvi-22', topic:'pvinstall',
    q:'Identify the colours of the conductors for the AC side and the DC side of a PV installation.',
    options:['AC: brown and blue; DC: brown and grey.','AC: red and black; DC: brown and blue.','AC: brown and grey; DC: brown and blue.','AC: black and white; DC: red and black.'],
    correct:0,
    explanation:'AC side uses brown (line) and blue (neutral); the DC side uses brown (positive) and grey (negative).',
    hint:'AC is the familiar mains pair; DC swaps the blue for something duller.',
    easy:'AC = brown & blue (normal mains). DC = brown & grey.' },

  // ===== HEAT-PRODUCING TECHNOLOGIES =====
  { id:'heat-1', topic:'heat', source:'paper',
    q:'Which of the following technologies uses a refrigerant system involving a compressor and a condenser to absorb heat at one place and release it at another?',
    options:['Solar thermal hot water systems.','Biomass boilers.','Air source heat pumps.','Wind turbines.'],
    correct:2,
    explanation:'Heat pumps use a refrigerant cycle — evaporator, compressor, condenser — to move heat from outside air (or the ground) into the building. A fridge in reverse.',
    hint:'Which one works like your fridge, but backwards?',
    easy:'Compressor + condenser + refrigerant = heat pump. It pumps heat indoors like a reverse fridge.' },
  { id:'heat-2', topic:'heat', source:'paper',
    q:'What type of energy harnesses the heat energy present underneath the earth?',
    options:['Geothermal.','Biomass.','Photovoltaic.','Tidal.'],
    correct:0,
    explanation:'Geothermal energy uses the heat stored beneath the Earth\'s surface — "geo" = earth, "thermal" = heat.',
    hint:'Break the word apart: geo + thermal.',
    easy:'Geo = earth, thermal = heat. Heat from under the ground = geothermal.' },
  { id:'heat-3', topic:'heat', source:'paper',
    q:'Which of the following is an advantage of using a heat pump system?',
    options:['Initial installation cost can be off-putting.','They can\'t connect to existing panel-radiator systems.','Relatively low maintenance is needed.','Air source installations can present a noise issue.'],
    correct:2,
    explanation:'Low maintenance is the advantage. The other three options are all disadvantages — cost, compatibility limits, and noise.',
    hint:'Three of the four are complaints.',
    easy:'The good news about heat pumps: fit them and mostly leave them alone — low maintenance.' },
  { id:'heat-4', topic:'heat',
    q:'A "slinky" coil of pipe buried in garden trenches is part of which technology?',
    options:['Ground source heat pump.','Air source heat pump.','Solar thermal system.','Micro-CHP unit.'],
    correct:0,
    explanation:'Ground source heat pumps collect low-grade heat through slinky coils buried in trenches (or a borehole loop).',
    hint:'The clue is where the pipe is buried.',
    easy:'Pipe coils in the GROUND = GROUND source heat pump. Easy!' },
  { id:'heat-5', topic:'heat',
    q:'Identify the environmental technology system that uses a compressor to increase the latent heat absorbed in a fluid before that heat is used elsewhere.',
    options:['CHP.','Solar thermal.','Ground source heat pump.','Gas-fired central heating.'],
    correct:2,
    explanation:'A ground source heat pump absorbs latent heat into its refrigerant, compresses it to raise the temperature, then releases it into the heating system.',
    hint:'Compressing a gas makes it hotter — which system exploits that?',
    easy:'Squeeze a gas and it gets HOT — the heat pump\'s party trick.' },
  { id:'heat-6', topic:'heat',
    q:'Which one of the following uses sunlight to produce hot water?',
    options:['Solar voltaic (PV).','Solar thermal.','Biomass.','Geothermal.'],
    correct:1,
    explanation:'Solar THERMAL heats water directly from sunlight. Solar VOLTAIC (PV) makes electricity — a key distinction.',
    hint:'"Thermal" is the temperature word.',
    easy:'Thermal = heat = hot water. Voltaic = volts = electricity.' },
  { id:'heat-7', topic:'heat', source:'paper',
    q:'One way to limit the water generated via a solar thermal system to no more than 60°C at all points of use is via the use of?',
    options:['Solenoids.','Thermostatic mixer valves.','Isolation taps.','Hydraulic cloaking devices.'],
    correct:1,
    explanation:'Thermostatic mixer valves (TMVs) blend hot and cold water to cap the delivered temperature at 60 °C, preventing scalding.',
    hint:'It MIXES hot with cold, controlled by temperature.',
    easy:'TMV = mixes in cold water so the tap never scalds you. Max 60°C.' },
  { id:'heat-8', topic:'heat', source:'paper',
    q:'Solar water heating collectors should be independently certified to comply with all required tests for safety and thermal performance to which standard?',
    options:['BS EN 15450.','BS EN 13256.','BS EN 12975.','BS EN 60898.'],
    correct:2,
    explanation:'BS EN 12975 is the standard for solar thermal collectors. (BS EN 60898 is circuit breakers — a deliberate distractor!)',
    hint:'Remember "one-two-nine-seven-five" — 12975 for solar collectors.',
    easy:'Solar collectors = BS EN 12975. Chant it: one-two-nine-seven-five.' },
  { id:'heat-9', topic:'heat', source:'paper',
    q:'All hot water storage vessels should carry a label with which of the following information?',
    options:['Vessel material.','Standing heat loss in kWh/day.','Name of installer.','Company contact details.'],
    correct:1,
    explanation:'The label must state the standing heat loss in kWh/day — how much energy the vessel loses just sitting there.',
    hint:'It\'s an energy-efficiency number, not an address.',
    easy:'The cylinder label tells you how much heat it leaks per day (kWh/day).' },
  { id:'heat-10', topic:'heat',
    q:'Which one of the following uses the burning of plants/crops to produce heat?',
    options:['Biomass.','Geothermal.','Solar thermal.','Nuclear.'],
    correct:0,
    explanation:'Biomass burns organic material — wood pellets, chips, crops. It\'s low carbon because growing plants re-absorb the CO₂ released.',
    hint:'"Bio" = living things, "mass" = a load of them.',
    easy:'Biomass = burning wood/crops for heat. The growing trees soak the CO₂ back up.' },
  { id:'heat-11', topic:'heat',
    q:'Which one of the following uses the waste heat from producing electricity to provide hot water and heating?',
    options:['Hydrogen.','CHP.','Solar thermal.','Solar voltaic.'],
    correct:1,
    explanation:'CHP = Combined Heat and Power — the waste heat from electricity generation heats homes and businesses instead of going up the chimney.',
    hint:'The name literally says it does two jobs at once.',
    easy:'CHP = one fire, two jobs: electricity AND the waste heat warms the building.' },
  { id:'heat-12', topic:'heat', source:'paper',
    q:'One advantage of installing micro-combined heat and power (mCHP) systems is?',
    options:['Domestic mCHP units are much cheaper than central heating boilers.','Domestic mCHP units produce free electricity whilst generating heat.','Heat-led mCHP units suit properties with low heat demand.','mCHP has a better carbon rating than solar thermal.'],
    correct:1,
    explanation:'While an mCHP unit heats your home it also generates electricity — effectively free power as a by-product of heating.',
    hint:'You were going to burn the fuel for heat anyway — what do you get on top?',
    easy:'mCHP boiler heats the house AND makes free electricity on the side.' },
  { id:'heat-13', topic:'heat',
    q:'Which renewable energy source involves pumping cold water into the ground to generate vast amounts of steam?',
    options:['Fracking.','Geothermal.','Ground source heat pump.','Underfloor heating.'],
    correct:1,
    explanation:'Geothermal power stations pump water into hot rock deep underground; it returns as steam to drive turbines.',
    hint:'Hot rocks + water = ?',
    easy:'Pour water on hot underground rocks → steam → spin a turbine. Geothermal.' },

  // ===== WIND, HYDRO & SITING RULES =====
  { id:'wh-1', topic:'windhydro', source:'paper',
    q:'Which of the following would affect the decision to install micro-wind powered generation on a domestic property?',
    options:['Predicted rainfall.','Existing heating systems.','Turbulence.','Size of available roof.'],
    correct:2,
    explanation:'Turbulence from surrounding buildings and trees disrupts airflow and wrecks micro-wind output — it\'s the key siting factor.',
    hint:'Wind needs to arrive smooth, not churned up.',
    easy:'Rough, churned-up wind (turbulence) = useless turbine. That\'s the deal-breaker.' },
  { id:'wh-2', topic:'windhydro', source:'paper',
    q:'Which part of the Building Regulations specifically applies to the installation of a micro-wind turbine mounted on an existing building?',
    options:['Part M.','Part B.','Part F.','Part A.'],
    correct:3,
    explanation:'Part A covers STRUCTURE — the building must be strong enough to carry the turbine\'s weight and vibration.',
    hint:'A turbine shaking on your gable end is a question of…?',
    easy:'Bolting a turbine to a wall = structural question = Part A (structure).' },
  { id:'wh-3', topic:'windhydro', source:'paper',
    q:'To be classed as permitted development, pole-mounted wind turbines should?',
    options:['Ensure the top of the turbine is no more than 10 metres above ground.','Ensure the top of the turbine is no more than 11.1 metres above ground.','Ensure the top of the turbine is no more than 1.1 metres above ground.','Ensure the top of the turbine is no more than 111 metres above ground.'],
    correct:1,
    explanation:'Permitted development caps a pole-mounted turbine at 11.1 m to the top of the blade.',
    hint:'It\'s the odd, precise number — elevens.',
    easy:'Magic number: 11.1 metres max to the very top. Learn the elevens!' },
  { id:'wh-4', topic:'windhydro',
    q:'What instrument is used to measure wind speed when assessing a site for a wind turbine?',
    options:['An anemometer.','A barometer.','An irradiance meter.','A hygrometer.'],
    correct:0,
    explanation:'An anemometer measures wind speed — essential for predicting a turbine\'s output at a site.',
    hint:'The little spinning-cups instrument.',
    easy:'Anemometer = the spinning cups that measure wind speed.' },
  { id:'wh-5', topic:'windhydro', source:'paper',
    q:'Micro-hydropower generation systems require?',
    options:['Access to a water-course.','Accurate measurement with an anemometer.','Unimpeded access to wind flow.','A pitched roof elevation between 30° and 45°.'],
    correct:0,
    explanation:'Micro-hydro needs moving water — a stream or river (water-course) on or beside the property.',
    hint:'HYDRO = water. What must the site have?',
    easy:'No stream = no hydro. You need a water-course, full stop.' },
  { id:'wh-6', topic:'windhydro', source:'paper',
    q:'When installing a micro-hydropower system, the quantity of water moving over a given period of time is referred to as the?',
    options:['Head.','Movement.','Speed.','Flow.'],
    correct:3,
    explanation:'FLOW = quantity of water per unit time. HEAD = the vertical height the water drops. Power depends on both.',
    hint:'A river\'s volume per second is its…?',
    easy:'FLOW = how much water goes past. HEAD = how far it falls. Flow is the "quantity over time" one.' },
  { id:'wh-7', topic:'windhydro',
    q:'In a micro-hydro system, what does the term "head" describe?',
    options:['The vertical height/drop through which the water falls.','The quantity of water moving per second.','The pipe diameter at the turbine inlet.','The top of the turbine housing.'],
    correct:0,
    explanation:'Head is the vertical drop of the water. More head (and more flow) = more power.',
    hint:'Think of a waterfall measured top to bottom.',
    easy:'HEAD = the height the water drops from. Tall drop = big energy.' },
  { id:'wh-8', topic:'windhydro',
    q:'Where do hydro-electric power stations need to be sited?',
    options:['Near cities.','Near the coast.','In hilly or mountainous areas.','Near sources of coal.'],
    correct:2,
    explanation:'Hydro stations need height (head) and reliable water flow — found in hilly and mountainous areas.',
    hint:'Falling water needs somewhere to fall FROM.',
    easy:'Hydro lives in the hills — water has to fall downhill to make power.' },
  { id:'wh-9', topic:'windhydro', source:'paper',
    q:'Solar panels mounted on a house (or a building within its grounds) should NOT?',
    options:['Be sited to minimise the effect on the external appearance of the building.','Be installed on a pitched roof.','Project more than 200 mm from the roof slope or wall surface.','Face south.'],
    correct:2,
    explanation:'Permitted development limits panels to a maximum 200 mm projection from the roof slope or wall surface.',
    hint:'There\'s a millimetre limit on how far they can stick out.',
    easy:'Panels must hug the roof — sticking out more than 200 mm breaks the rules.' },
  { id:'wh-10', topic:'windhydro', source:'paper',
    q:'Solar panels mounted on a house or on a building within the grounds of a house should not be installed?',
    options:['On a site designated as a scheduled monument.','On a pitched roof.','Below the ridge line.','Facing south.'],
    correct:0,
    explanation:'Permitted development NEVER applies on a scheduled monument — panels cannot be installed there (and listed buildings have restrictions too).',
    hint:'Some sites are historically protected, full stop.',
    easy:'Historic protected site (scheduled monument) = no panels, ever.' },
  { id:'wh-11', topic:'windhydro', source:'paper',
    q:'Solar panels mounted on a house or on a building within the grounds of a house should not be installed?',
    options:['On a building that is within the grounds of a listed building.','On a pitched roof facing south.','So as to minimise the effect on external appearance.','Below the highest part of the roof.'],
    correct:0,
    explanation:'Buildings within the grounds (curtilage) of a listed building are excluded from permitted development for solar panels.',
    hint:'The protection of a listed building spreads to its grounds.',
    easy:'Listed building\'s garden buildings count too — no panels without permission.' },
  { id:'wh-12', topic:'windhydro', source:'paper',
    q:'Solar hot water systems mounted on a house, or on a building within the grounds of a house, should be?',
    options:['On a building within the grounds of a listed building.','Sited so far as is practicable to minimise the effect on the external appearance of the building and the amenity of the area.','Installed on a site designated as a scheduled monument.','Overhanging the roof by approximately 1 metre or more.'],
    correct:1,
    explanation:'The positive duty: site panels to minimise the effect on the building\'s appearance and the amenity of the area.',
    hint:'This one asks what you SHOULD do — the polite rule.',
    easy:'Rule: make it look as tidy as possible. Minimise the eyesore factor.' },
  { id:'wh-13', topic:'windhydro',
    q:'Electricity generated by the twice-daily movement of sea water is called?',
    options:['Tidal power.','Geothermal power.','Wave power.','CHP.'],
    correct:0,
    explanation:'The twice-daily tides (driven by the Moon\'s gravity) are harnessed as tidal power. Wave power uses wind-driven surface waves — a different thing.',
    hint:'Twice a day, in and out, like clockwork.',
    easy:'In-out twice a day = TIDES = tidal power. (Waves are the choppy stuff on top.)' },

  // ===== GENERATION & THE GRID =====
  { id:'grid-1', topic:'grid',
    q:'Identify the approximate voltage level at which a power station generates electricity.',
    options:['33–66 kV.','1–5 kV.','20–25 kV.','132–400 kV.'],
    correct:2,
    explanation:'Power stations generate at about 20–25 kV, then transformers step it up to 400 kV for transmission.',
    hint:'It\'s made moderate, then super-sized for the journey.',
    easy:'Made at ~25 kV, pumped up to 400 kV to travel. Remember "25 make it".' },
  { id:'grid-2', topic:'grid',
    q:'What other term is used for a 3-phase synchronous generator, and how many phases does it create?',
    options:['Alternator — three phases.','Dynamo — two phases.','Inverter — single phase.','Converter — three phases.'],
    correct:0,
    explanation:'Power station generators are 3-phase synchronous ALTERNATORS, producing AC at 50 Hz. All alternators on the grid run in synchronism.',
    hint:'Same word as the thing charging your car battery — but giant.',
    easy:'Alternator = AC generator. Makes 3 phases, spinning in sync with every other one in the country.' },
  { id:'grid-3', topic:'grid',
    q:'Which part of a power station drives the generator, and what form does it take in a modern station?',
    options:['The prime mover — a turbine.','The boiler — a furnace.','The transformer — a rectifier.','The condenser — a pump.'],
    correct:0,
    explanation:'The PRIME MOVER drives the generator; in modern stations it is a turbine (spun by steam, gas, water or wind).',
    hint:'It\'s the thing that MOVES first.',
    easy:'Prime mover = the spinner. Nowadays that\'s a turbine.' },
  { id:'grid-4', topic:'grid',
    q:'What voltage levels are used for the SUPER GRID and the standard national grid transmission systems?',
    options:['Super grid 400 kV; national grid 132 kV.','Super grid 132 kV; national grid 400 kV.','Super grid 33 kV; national grid 11 kV.','Super grid 400 kV; national grid 33 kV.'],
    correct:0,
    explanation:'The super grid runs at 400 kV; the standard national grid at 132 kV.',
    hint:'"Super" gets the bigger number.',
    easy:'Super grid = 400 kV (super big). Normal grid = 132 kV.' },
  { id:'grid-5', topic:'grid',
    q:'What voltage levels may be supplied directly to HEAVY industry and LIGHT industry?',
    options:['Heavy 33 kV; light 11 kV.','Heavy 11 kV; light 33 kV.','Heavy 132 kV; light 33 kV.','Heavy 400 V; light 230 V.'],
    correct:0,
    explanation:'Heavy industry can take 33 kV directly; light industry takes 11 kV. Homes get 400/230 V.',
    hint:'Heavier customer, heavier voltage.',
    easy:'Heavy = 33 kV, light = 11 kV. Big factory, big number.' },
  { id:'grid-6', topic:'grid',
    q:'How are losses in power lines reduced?',
    options:['By operating power lines at higher voltages.','By operating power lines at lower voltages.','By having frequent substations.','By using earthed steel pylons.'],
    correct:0,
    explanation:'Higher voltage means lower current for the same power, and losses depend on current squared (I²R) — so high voltage slashes losses.',
    hint:'Less current = less heat in the wires. How do you cut current without cutting power?',
    easy:'Push the volts UP so the amps go DOWN — cooler wires, less waste.' },
  { id:'grid-7', topic:'grid',
    q:'What transformer arrangement converts 11 kV to 400/230 V at the distribution stage, and what is the point where neutral and earth connect called?',
    options:['DELTA/STAR — the star point.','STAR/DELTA — the delta point.','DELTA/DELTA — the earthing point.','STAR/STAR — the central point.'],
    correct:0,
    explanation:'Final distribution transformers are DELTA/STAR; the star point of the secondary is where the neutral and earth connect.',
    hint:'The shape with a centre point gives you somewhere to connect neutral.',
    easy:'11 kV → 400/230 V = delta in, STAR out. Star\'s centre = the star point (neutral + earth).' },
  { id:'grid-8', topic:'grid',
    q:'What are HV transmission cables made from, and what is their insulating medium?',
    options:['Steel-cored aluminium, insulated by air.','Copper, insulated by PVC.','Aluminium, insulated by rubber.','Steel, insulated by porcelain.'],
    correct:0,
    explanation:'Overhead HV lines are steel-cored aluminium (steel for strength, aluminium for conduction) and the insulation is simply the surrounding AIR.',
    hint:'Nothing wraps the overhead wires — so what keeps them insulated?',
    easy:'Bare metal wires up high — the AIR is the insulation. Steel core for strength, aluminium to conduct.' },
  { id:'grid-9', topic:'grid',
    q:'What is the name of the fuel used in nuclear power stations, and how is the chain reaction governed?',
    options:['Uranium; by raising and lowering control rods.','Iridium; by cooling with sea water.','Plutonium; by switching off at intervals.','Iodine; by fuel pellets.'],
    correct:0,
    explanation:'Nuclear stations use uranium fuel; control rods are raised and lowered to absorb neutrons and govern the chain reaction.',
    hint:'The classic yellow-and-black fuel, tamed with rods.',
    easy:'Uranium is the fuel; slide the control rods in to slow the reaction, out to speed it.' },
  { id:'grid-10', topic:'grid',
    q:'Which type of power station can begin producing electricity soon after being switched on?',
    options:['Gas-fired power station.','Coal-fired power station.','Oil-fired power station.','Nuclear power station.'],
    correct:0,
    explanation:'Gas turbines fire up in minutes — that\'s why gas stations handle peaks in demand. Coal, oil and nuclear take much longer to reach output.',
    hint:'Think how fast a gas hob lights compared to a coal fire.',
    easy:'Gas lights instantly — gas stations are the kettle of the grid, quick to boil.' },
  { id:'grid-11', topic:'grid',
    q:'What is the supply frequency of the UK mains system?',
    options:['50 Hz.','60 Hz.','25 Hz.','230 Hz.'],
    correct:0,
    explanation:'The UK mains frequency is 50 Hz. (60 Hz is the USA.)',
    hint:'Not the American number.',
    easy:'UK = 50 Hz. America = 60 Hz. We\'re the 50 crowd.' },
  { id:'grid-12', topic:'grid',
    q:'What happens to the waste ash products from fossil-fuelled power stations?',
    options:['Used for building and construction materials.','Buried in landfill as waste.','Re-processed into fuel.','Mixed with water and pumped out to sea.'],
    correct:0,
    explanation:'Power station ash (fly ash/PFA) is recycled into building and construction materials such as blocks and cement products.',
    hint:'Even the ash gets a second job.',
    easy:'The ash ends up in building blocks and cement — recycled, not dumped.' },
];
