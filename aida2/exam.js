"use strict";
/* AIDA2 exam simulation: 30 single-best-answer questions written in certification-exam style, drawn by a chapter
   blueprint, 45-minute timer, flag & review, no feedback until submission, pass mark 75 % (the pass mark AIDA states
   for its theory exams; question count and time limit are practice choices). Questions are based on the AIDA2 manual v2.2. */

// [topic, question, correct answer, [three wrong answers], explanation, manual section]
const EXAMQ = [
  ["aida", "What is the most important safety rule in freediving?", "Never freedive alone – always dive with a qualified buddy", ["Always wear a lanyard, even in shallow water","Never dive deeper than 10 m without a coach","Always carry a dive computer on every dive"], "Every breath-hold dive needs two participants: the diver and a qualified buddy.", "1.1"],
  ["aida", "What does the word “apnea” mean?", "Without breathing", ["Under water", "Deep breath", "Holding still"], "From the Greek “apnoia”.", "1.1"],
  ["aida", "When does freediving technically begin?", "As soon as you hold your breath in water", ["When you descend deeper than about 5 m","When you put on your mask, fins and weights","Only when you dive in open water, not in a pool"], "All safety procedures apply from that moment — also in a pool or a bathtub.", "1.1"],
  ["aida", "You started your AIDA2 course with one instructor. Which statement is correct?", "You may finish with another AIDA instructor within one year", ["You must finish the course with the same instructor","You must restart the course with the new instructor","You may finish with another instructor within five years"], "", "2.1"],
  ["aida", "Which of the following is NOT one of the basic safety rules of the AIDA2 course?", "Take a few deep breaths before every dive", ["Never dive without a buddy","Be correctly weighted","Never push beyond your limits"], "The four rules: never dive alone, relax before the breath hold, be correctly weighted, never push beyond your limits.", "2"],
  ["aida", "What is the maximum depth AIDA advises for an AIDA2-certified freediver?", "20 m", ["10 m", "30 m", "40 m"], "Never dive beyond the depth of your certification.", "7.10"],
  ["aida", "What is the swim prerequisite for the AIDA2 course?", "200 m without fins and 300 m with mask, fins and snorkel", ["100 m without fins and 200 m with mask, fins and snorkel","400 m non-stop without fins and a 1-minute breath hold","300 m without fins and 500 m with mask, fins and snorkel"], "", "2"],

  ["phys", "Where does gas exchange take place in the lungs?", "In the alveoli", ["In the bronchi", "In the trachea", "In the bronchioles"], "Between the alveoli and the pulmonary capillaries.", "3.1"],
  ["phys", "Which are the main muscles involved in breathing?", "The diaphragm and the intercostal muscles", ["The abdominal muscles and the back muscles","The pectoral muscles and the neck muscles","Only the diaphragm, without any other muscles"], "", "3.3"],
  ["phys", "During a breath hold, the urge to breathe is mainly triggered by:", "Rising carbon dioxide levels", ["Falling oxygen levels", "Rising nitrogen levels", "An increasing heart rate"], "Breathing is regulated mainly by CO₂ through blood acidity.", "3.4"],
  ["phys", "How is most of the carbon dioxide transported in the blood?", "Dissolved in the blood plasma", ["Bound to hemoglobin", "Inside the white blood cells", "As gas bubbles"], "", "3.2"],
  ["phys", "How is oxygen mainly transported in the blood?", "Bound to hemoglobin in the red blood cells", ["Dissolved in the blood plasma","Bound to the white blood cells","Stored in myoglobin and carried by the lymph"], "", "3.2"],
  ["phys", "The blood oxygen saturation of a healthy person at rest is typically:", "96–99 %", ["70–80 %", "85–90 %", "It depends mainly on the last breath taken"], "Already nearly full — you cannot “load up” more oxygen.", "3.5"],
  ["phys", "What is the main danger of hyperventilating before a breath hold?", "It lowers CO₂, so you can black out without warning", ["It raises oxygen saturation far above normal levels","It raises CO₂, so the urge to breathe comes too early","It makes the blood too acidic and causes cramps"], "", "3.5"],
  ["phys", "Which of the following is a symptom of hyperventilation?", "Tingling in the fingers and lightheadedness", ["Blue lips and a slow heart rate","A strong urge to breathe and contractions","Warm feet and a feeling of heaviness"], "Also euphoria, dizziness, numbness around the mouth, a metallic taste, semi-paralysed hands.", "3.5"],
  ["phys", "What are contractions?", "Involuntary spasms of the breathing muscles due to rising CO₂", ["A sign that the oxygen in the blood has run out","Leg cramps caused by lactic acid from finning","Heart palpitations caused by the dive reflex"], "They don’t necessarily indicate low oxygen.", "3.4"],
  ["phys", "Which is the safe way to prolong your breath holds?", "Improve CO₂ tolerance, relaxation and technique", ["Hyperventilate briefly before each dive","Take several maximal breaths in a row","Ignore contractions and push through them"], "", "3.6"],
  ["phys", "During relaxed breathing, exhalation is:", "Passive", ["Active", "Forced", "Held"], "You exhale by releasing tension.", "3.3"],
  ["phys", "Why does mental activity shorten a breath hold?", "Thinking consumes oxygen and produces CO₂", ["It increases nitrogen in the blood", "It increases buoyancy", "It doesn’t — only physical activity matters"], "", "3.4"],

  ["breath", "What are the phases of the freedive breathing cycle, in the correct order?", "Relaxation – one full breath – breath hold – recovery breathing", ["One full breath – relaxation – breath hold – recovery breathing", "Hyperventilation – one full breath – breath hold – exhale", "Relaxation – breath hold – one full breath – recovery breathing"], "", "4.2"],
  ["breath", "During the relaxation phase you should:", "Breathe normally with the belly, without changing the rhythm", ["Breathe as deeply and as quickly as you can","Take several maximal breaths to load oxygen","Practise short breath holds to prepare the body"], "Changing amplitude or frequency easily leads to over-breathing.", "4.4"],
  ["breath", "The last phase before a breath hold should mainly aim at:", "Physical and mental relaxation and focus", ["Oxygenating the body", "Lowering CO₂ as much as possible", "Raising the heart rate"], "", "4.1"],
  ["breath", "How is the “one full breath” performed?", "Exhale a little deeper, then fill belly first, chest second", ["Fill the chest first, then the belly, then pack air","Take three quick maximal breaths, then hold the last","Exhale fully, then fill only the belly as fast as possible"], "Relaxation over capacity.", "4.5"],
  ["breath", "After the full breath, how do you keep the air in your lungs?", "Close the glottis and relax", ["Pinch your nose", "Press the lips together and tense the chest", "Keep inhaling slowly"], "", "4.5"],
  ["breath", "Recovery breathing consists of:", "A passive half-exhale and a quick full inhale, at least 3 times", ["A forceful complete exhale and a slow inhale, twice","Slow, deep breathing through the snorkel for one minute","One deep breath, then telling the buddy you are OK"], "", "4.7"],
  ["breath", "When is a breath hold finished?", "After recovery breathing, when you give the OK sign", ["As soon as your face breaks the surface","When you grab the buoy or the pool edge","When your buddy tells you that the dive is over"], "", "4.7"],
  ["breath", "Why should you never exhale underwater?", "Escaping air is a sign of blackout and your buddy will react", ["It makes you lose buoyancy and sink too quickly","It increases the risk of damaging your eardrums","It is only forbidden in competitions, not in training"], "Exceptions only for drills agreed in advance.", "4.6"],
  ["breath", "What should you do right after surfacing?", "Hold on, do recovery breathing and don’t talk yet", ["Put the snorkel back in and fin back to the buoy","Take off your mask first and then breathe deeply","Tell your buddy right away how the dive felt"], "", "4.7"],
  ["breath", "Practising many recovery breaths on land, without a breath hold, can lead to:", "Hyperventilation and dizziness", ["Barotrauma", "Contractions", "Decompression illness"], "", "4.7"],

  ["eq", "What is the absolute pressure at 20 m in the sea?", "3 bar", ["2 bar", "4 bar", "20 bar"], "1 bar of air + 2 bar of water.", "5.1"],
  ["eq", "Boyle’s law states that:", "At constant temperature, gas volume is inversely proportional to pressure", ["The pressure increases by 1 bar for every 10 m of water depth","At constant temperature, gas volume is proportional to pressure","The amount of gas that dissolves in a liquid depends on pressure"], "", "5.1"],
  ["eq", "A sealed balloon holds 6 L at the surface. What is its volume at 20 m?", "2 L", ["3 L", "1.5 L", "4 L"], "6 L ÷ 3 bar.", "5.1"],
  ["eq", "Which air spaces must be actively equalized during the descent?", "Middle ears, sinuses and mask", ["Lungs, ears and mask", "Only the lungs", "Stomach and lungs"], "The lungs are allowed to shrink.", "5.3"],
  ["eq", "When should you equalize?", "As soon as you feel pressure — gently and frequently", ["When you start to feel pain — firmly and once","Every 5 m — as hard as you can","Only at the bottom — before you turn"], "", "5.2"],
  ["eq", "Which equalization technique is generally not recommended beyond 8–10 m?", "Valsalva", ["Frenzel", "Hands-free (VTO/BTV)", "Mask equalization"], "", "5.4"],
  ["eq", "In the Frenzel maneuver, the pressure is created by:", "The tongue acting as a piston", ["The diaphragm and abdominal muscles", "Swallowing", "Blowing out through the mouth"], "", "5.4"],
  ["eq", "During the ascent, the air in your ears and sinuses usually:", "Expands and vents by itself, so no action is needed", ["Must be released with a Valsalva maneuver","Must be equalized by swallowing every 2–3 m","Contracts, so you must keep equalizing"], "", "5.3"],
  ["eq", "You feel pain in your ears at 7 m. What should you do?", "Stop, go up a little and try gently; if it fails, end the dive", ["Equalize more forcefully and continue the descent","Descend quickly past the pain; it eases at depth","Continue, then take a decongestant before the next dive"], "Force is never the solution.", "5.5"],
  ["eq", "Which of these helps equalization?", "Flooding the hood so water fills the outer ear", ["Looking up towards the surface during descent","Taking decongestants before every dive","Pressing the hood tightly against the ears"], "", "5.5"],
  ["eq", "Why don’t the lungs need active equalization?", "They are allowed to shrink with the pressure if you stay relaxed", ["They are rigid and keep their volume at any depth","They are equalized automatically with every contraction","They must be equalized with the Valsalva maneuver"], "", "5.3"],
  ["eq", "A pressure-related injury is called:", "Barotrauma", ["Hypoxia", "Decompression illness", "Loss of motor control"], "", "5.1"],

  ["tech", "Why should you pre-equalize before the duck dive?", "The duck dive takes you to about 5 m, where equalizing is hard", ["To fill the lungs with more air before the descent","To reduce your buoyancy so you can descend faster","It is only needed when you use the Valsalva technique"], "", "6.1"],
  ["tech", "What is the correct sequence of the duck dive?", "Stretch out – bend from the waist – arm pull – equalize – kick", ["Kick – bend – arm pull – equalize – stretch out", "Arm pull – bend – kick – equalize – stretch out", "Bend – kick – stretch out – equalize – arm pull"], "", "6.1"],
  ["tech", "A good finning movement originates from the:", "Hips", ["Knees", "Ankles", "Shoulders"], "Bending from the knee is the “bicycle kick”.", "6.2"],
  ["tech", "Which three parameters should you focus on during the descent?", "Streamlining, equalization and relaxation", ["Speed, power and depth", "Breathing, finning and looking down", "Weighting, speed and contractions"], "", "6.3"],
  ["tech", "Why is a forward tumble turn recommended at the bottom?", "It avoids arching the back and protects the lungs", ["It is the fastest way to turn at depth","It lets you look at the surface while turning","It is required by the competition rules"], "", "6.4"],
  ["tech", "You turned early; during the ascent an ear suddenly equalizes. You should:", "Continue to the surface", ["Turn and descend again", "Stop and hang to try deeper", "Exhale and descend"], "", "6.5"],
  ["tech", "In diving, a “thumbs up” sign means:", "I want to go up / end the dive", ["I am OK","Go deeper","Something is wrong"], "The OK sign is a circle of thumb and index finger.", "6.5"],
  ["tech", "What is the correct head position during the descent?", "Neutral, aligned with the body", ["Looking down at the bottom","Looking up at the surface","Chin pressed firmly to the chest"], "", "6.1"],

  ["hyp", "What is hypoxia?", "Too little oxygen for normal body and brain function", ["Too much carbon dioxide in the blood and tissues","A drop of body temperature caused by cold water","Nitrogen bubbles forming in the blood after diving"], "", "7.1"],
  ["hyp", "A diver surfaces and shows jerky movements of the head and eyes but stays conscious. This is:", "A loss of motor control (LMC)", ["A blackout", "Hyperventilation", "Decompression illness"], "", "7.2"],
  ["hyp", "A blackout is:", "A loss of consciousness caused by lack of oxygen", ["A loss of motor control after surfacing", "A cramp at depth", "An ear injury"], "", "7.3"],
  ["hyp", "When do blackouts most typically occur?", "At the end of the breath hold or right after surfacing", ["During the duck dive, when the pressure changes most","At the start of the descent, during equalization","During the relaxation phase before the breath hold"], "", "7.3"],
  ["hyp", "Which is a possible warning sign of an incoming blackout?", "Tunnel vision", ["A strong urge to breathe", "Contractions", "Cold feet"], "Also ear ringing, warmth, the dive suddenly feeling easier, fuzzy thoughts, tingling.", "7.3"],
  ["hyp", "After an LMC or a blackout, the diver should:", "Stop diving for the day and find out what went wrong", ["Rest for 10 minutes, then continue the session","Continue the session with shallower dives only","Take a few deep breaths before the next dive"], "", "7.2"],
  ["hyp", "Why can’t you rely on hypoxia sensations to decide when to end a dive?", "They appear only just before a blackout and are hard to notice", ["They appear very early in the dive and are very strong","They feel exactly the same as the CO₂ sensations","Only very experienced divers are able to feel them"], "", "7.3"],
  ["hyp", "Can a blackout happen in the pool?", "Yes, in any discipline", ["No, only in depth", "Only below 10 m", "Only in competitions"], "", "7.3"],

  ["buddy", "What does “one up, one down” mean?", "One diver dives while the other watches from the surface", ["Both divers descend together side by side","One diver dives while the other rests on the boat","The divers swap places every 5 m of depth"], "", "7.4"],
  ["buddy", "Why should a buddy use a snorkel?", "To watch the diver while breathing comfortably", ["To breathe underwater for a few seconds","To signal approaching boats from the surface","To equalize more easily during the descent"], "", "7.4"],
  ["buddy", "What is the correct static apnea check procedure?", "Check request – answer – confirmation", ["Answer – check request – release","Touch – time call – talk","Check request – release – answer"], "", "7.5"],
  ["buddy", "Why is the OK sign unsuitable as a response to a static check?", "It looks like a relaxed hand sinking", ["It cannot be seen underwater", "It is reserved for depth dives", "It means “go up”"], "Use a lifted index finger instead.", "7.5"],
  ["buddy", "What is the most delicate moment of every dive?", "The exit / surfacing", ["The duck dive", "The turn", "The relaxation phase"], "", "7.5"],
  ["buddy", "For dives shallower than 30 m, the safety diver should escort the diver for:", "At least the last 10 m of the ascent", ["The whole dive, from the surface down","Only the last 3 m of the ascent","The first 10 m of the descent"], "One third of the depth beyond 30 m (AIDA4).", "7.7"],
  ["buddy", "Where should the safety diver be when meeting the diver at depth?", "Face to face, about 1 m below the diver", ["Behind the diver, about 2 m away","Above the diver, about 1 m away","Waiting at the bottom plate"], "", "7.7"],
  ["buddy", "Which of the following is a sign of a diver in trouble?", "Speeding up towards the end of the ascent", ["Steady, relaxed finning", "Small bubbles from equalization air", "Giving the OK sign"], "", "7.8"],
  ["buddy", "A lifeguard on duty at the pool:", "Does not qualify as a freediving buddy", ["Is enough for static apnea", "Is enough for dynamic apnea", "Replaces a buddy in shallow water"], "", "9.2"],
  ["buddy", "When buddying dynamic apnea in the water, you follow the diver:", "From the surface, slightly behind them", ["Underwater, in front of them", "From the other end of the pool", "Below them"], "", "7.6"],

  ["rescue", "What does SAFE stand for?", "Surface – Airways – Facial equipment", ["Stop – Assess – Fix – Evacuate", "Surface – Assist – Find – Exhale", "Signal – Approach – Float – Exit"], "", "7.9"],
  ["rescue", "What does BTT stand for?", "Blow – Tap – Talk", ["Breathe – Turn – Tell", "Buoy – Tow – Talk", "Blow – Tilt – Tap"], "", "7.9"],
  ["rescue", "Which component of BTT is the most effective?", "Blow", ["Tap", "Talk", "A strong slap"], "It works best when all facial equipment has been removed.", "7.9"],
  ["rescue", "For how long at most should you apply BTT before giving rescue breaths?", "10–15 seconds", ["1 minute", "3 seconds", "Until help arrives"], "", "7.9"],
  ["rescue", "Which rescue breath technique is recommended in freediving?", "Mouth-to-nose", ["Mouth-to-mouth", "Mouth-to-snorkel", "Mouth-to-mask"], "", "7.9"],
  ["rescue", "Your buddy blacks out at 10 m. Before bringing them up, you should:", "Release both weight belts — yours and theirs", ["Remove their fins so they float better","Remove their mask and snorkel at depth","Wait at depth until they recover"], "", "7.9"],
  ["rescue", "The diver is still not breathing after BTT and rescue breaths (about 30 s). You should:", "Call for help, start CPR and call emergency services", ["Continue BTT for 5 more minutes before anything else","Lay them in the recovery position and wait","Give them water and keep them warm"], "", "7.9"],
  ["rescue", "The blackout happened underwater. Once at the surface you should first:", "Give two rescue breaths, then continue with BTT", ["Remove their fins", "Shake them", "Tow them to shore before anything else"], "", "7.9"],
  ["rescue", "How do you protect the airways of an unconscious diver during the ascent?", "One hand seals nose and mouth, the other supports the head", ["One hand holds the hair, the other pulls the weight belt","Both hands hold the weight belt and push them upwards","One hand pulls one arm, the other strokes to the surface"], "", "7.9"],
  ["rescue", "To help a diver having an LMC at the surface, you should first:", "Hold their airways out of the water", ["Start CPR immediately","Remove their weight belt first","Ask them to breathe deeper"], "Then facial equipment off, blow gently, coach recovery breathing.", "7.9"],

  ["risk", "What is the rule of thumb for correct weighting?", "After a full exhale at the surface you should not sink", ["You should sink after a full inhale", "Wear weights equal to 10 % of your body weight", "You should be neutral after a full inhale at 5 m"], "", "7.10"],
  ["risk", "You should be positively buoyant during at least:", "The last 10 m of the ascent", ["The first 10 m of the descent", "The whole dive", "The last 2 m"], "", "7.10"],
  ["risk", "Why should you take the snorkel out of your mouth before diving?", "In a blackout, water could flow straight into the airways", ["It adds buoyancy and makes the duck dive harder","Only because the competition rules require it","It makes equalizing much harder during the descent"], "", "7.10"],
  ["risk", "A lanyard is strongly recommended when:", "Deeper than 20 m, in poor visibility, or out of your buddy’s sight", ["Only in competitions, because the rules require it","Only in the pool, when doing dynamic apnea","Only below 40 m, when a safety team is present"], "", "7.10"],
  ["risk", "What is the minimum surface interval for AIDA2-type dives?", "At least three times the previous dive time", ["At least the same as the previous dive time","Always exactly one minute, whatever the dive","At least twice the previous dive time"], "", "7.11"],
  ["risk", "After a single scuba dive, how long should you wait before freediving?", "At least 12 hours", ["At least 2 hours", "At least 48 hours", "No waiting is needed"], "24 h after several scuba dives or decompression dives.", "7.11"],
  ["risk", "Why should you never accept air from a scuba diver at depth?", "Risk of a lung overexpansion injury", ["The air tastes bad", "It only affects the ears", "It is fine in shallow water"], "", "7.11"],
  ["risk", "Which are the main risk factors for decompression illness in freediving?", "Frequency, depth and duration of the dives", ["Water temperature and current","Mask volume and fin length","Wetsuit thickness and weighting"], "", "7.11"],
  ["risk", "Why is hydration important in freediving?", "Immersion makes you lose fluid while you feel less thirsty", ["Water in the body increases buoyancy at depth","Drinking lowers CO₂ and lengthens breath holds","It only matters when diving in warm water"], "", "7.10"],

  ["gear", "What are the main characteristics of a freediving mask?", "Enclosed nose, low volume, good fit, clear lenses", ["Large volume, wide view, tinted lenses","Goggles without a nose pocket, soft fit","Rigid skirt, high volume, mirrored lenses"], "", "8.2"],
  ["gear", "How should a freediving weight belt be worn?", "On the hips, flexible rubber or silicone, quick release", ["On the waist, made of nylon webbing, with a buckle","Around the chest, tight, so it doesn’t slip down","Loose on the belly, so that it can move freely"], "", "8.5"],
  ["gear", "Which fins are best for a beginner to learn technique?", "Short fins", ["Long carbon fins", "A monofin", "Scuba fins with booties"], "", "8.3"],
  ["gear", "Which wetsuit thickness is typical for tropical water?", "1–3 mm", ["5–7 mm", "10 mm", "No suit at all"], "", "8.6"],
  ["gear", "What is the most streamlined position to wear a lanyard?", "On the wrist", ["On the ankle", "On the weight belt", "Around the neck"], "", "8.7"],
  ["gear", "Which snorkel features should you avoid?", "Valves and other bulky parts", ["A simple tube", "A flexible material", "A small floater"], "", "8.4"],

  ["disc", "Static apnea (STA) is:", "A breath hold face down at the surface, motionless", ["Swimming horizontally underwater on one breath","Pulling yourself down and up along a rope","A dry breath hold, sitting or standing on land"], "", "9.1"],
  ["disc", "In free immersion (FIM) you:", "Pull yourself down and up along the line", ["Swim down and up using fins","Descend on a weighted sled","Swim down and ascend with a lift bag"], "", "9.3"],
  ["disc", "DYNB is:", "Dynamic apnea with bi-fins", ["Dynamic apnea with a monofin", "Dynamic apnea without fins", "A depth discipline"], "", "9.2"],
  ["disc", "In constant weight disciplines the rope may be pulled:", "Only once, at the turn", ["As often as needed", "Never", "Twice"], "", "9.4"],
  ["disc", "Which discipline is the usual way to start a depth session?", "Free immersion", ["Variable weight", "No limits", "Constant weight without fins"], "", "9.3"],
  ["disc", "Why is dynamic apnea an important training discipline?", "It trains posture, finning and CO₂ tolerance, also off-season", ["It trains equalization at depth without the need for a boat","It is only useful for competition divers, not for training","It replaces depth training, so no other practice is needed"], "", "9.2"],

  ["green", "Which is part of the freediver code of conduct?", "Do not remove anything from the sea", ["Feed fish to attract them", "Touch corals gently", "Collect empty shells as souvenirs"], "", "11"],
  ["green", "How should you interact with marine animals?", "Don’t chase, feed or touch them", ["Feed them bread", "Follow them closely", "Touch turtles carefully"], "", "10.3"],
].map(([t, q, a, w, why, ref], i) => ({ id: "x" + i, t, q, a, w, why, ref }));

// how many questions per chapter (30 in total — safety weighs most)
const BLUEPRINT = { aida: 2, phys: 4, breath: 3, eq: 4, tech: 3, hyp: 3, buddy: 3, rescue: 3, risk: 2, gear: 1, disc: 1, green: 1 };
const SIM = { minutes: 45, pass: 75 };

function simIntro() {
  const hist = state.sims || [];
  app.innerHTML = `${back}<h2>🎓 AIDA2 exam simulation</h2>
    <div class="card stack">
      <p style="margin:0">Conditions like a certification exam:</p>
      <ul style="margin:0;padding-left:20px;line-height:1.8">
        <li><b>30 questions</b>, one best answer each (A–D), from all chapters — safety weighs most</li>
        <li><b>${SIM.minutes} minutes</b>; when time is up, the exam is submitted</li>
        <li>You can <b>flag</b> questions and jump back with the question grid</li>
        <li>No feedback until you submit</li>
        <li><b>Pass mark: ${SIM.pass} %</b> (23 of 30)</li>
      </ul>
      <p class="small muted" style="margin:0">The 75 % pass mark is what AIDA states for its theory exams. The number of questions, the time limit and the wording are my simulation, based on the AIDA2 manual v2.2 — your instructor sets the real exam.</p>
      <div class="row"><button class="btn primary" id="start">Start the exam</button></div>
    </div>
    ${hist.length ? `<h3>Your attempts</h3><div class="card"><table class="t">${hist.slice(-8).reverse().map(h => `<tr><td>${esc(h.date)}</td><td><b>${h.pct} %</b></td><td>${h.pct >= SIM.pass ? `<span style="color:var(--good)">PASS</span>` : `<span style="color:var(--bad)">FAIL</span>`}</td><td class="small muted">${h.min} min</td></tr>`).join("")}</table></div>` : ""}`;
  $("#start").onclick = simRun;
}

function simRun() {
  // draw by the blueprint, then shuffle; keep option order random
  const qs = [];
  for (const [t, n] of Object.entries(BLUEPRINT)) qs.push(...shuffle(EXAMQ.filter(q => q.t === t)).slice(0, n));
  const items = shuffle(qs).map(q => ({ q, opts: shuffle([q.a, ...q.w]) }));
  const ans = Array(items.length).fill(null), flag = Array(items.length).fill(false), t0 = Date.now(), end = t0 + SIM.minutes * 60000;
  let i = 0, over = false;
  const left = () => Math.max(0, end - Date.now()), clock = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`;
  const tick = setInterval(() => {
    const el = $("#clock"); if (!el) { clearInterval(tick); return; }
    el.textContent = clock(left()); el.classList.toggle("low", left() < 5 * 60000);
    if (left() <= 0 && !over) { over = true; clearInterval(tick); toast("Time is up — the exam is submitted"); submit(); }
  }, 500);
  const show = () => {
    const it = items[i];
    app.innerHTML = `<div class="sim-bar"><span>Question <b>${i + 1}</b> / ${items.length}</span><span class="clock ${left() < 5 * 60000 ? "low" : ""}" id="clock">${clock(left())}</span><button class="btn" id="flag">${flag[i] ? "🚩 Flagged" : "⚑ Flag"}</button></div>
      <div class="card stack"><div class="q en scen-q">${esc(it.q.q)}</div>
        <div class="opts">${it.opts.map((o, k) => `<button class="opt ${ans[i] === o ? "picked" : ""}" data-k="${k}"><span class="key">${"ABCD"[k]}</span>${esc(o)}</button>`).join("")}</div>
        <div class="row" style="justify-content:space-between"><button class="btn" id="prev" ${i ? "" : "disabled"}>← Previous</button><button class="btn primary" id="next">${i === items.length - 1 ? "Review & submit" : "Next →"}</button></div></div>
      <div class="sim-grid">${items.map((_, k) => `<button class="sg ${ans[k] !== null ? "done" : ""} ${flag[k] ? "flag" : ""} ${k === i ? "cur" : ""}" data-go="${k}">${k + 1}</button>`).join("")}</div>
      <div class="row" style="justify-content:space-between;margin-top:10px"><span class="small muted">${ans.filter(a => a !== null).length} answered · ${flag.filter(Boolean).length} flagged</span><button class="btn" id="submit">Submit exam</button></div>`;
    $$(".opt").forEach(b => b.onclick = () => { ans[i] = it.opts[+b.dataset.k]; show(); });
    $("#flag").onclick = () => { flag[i] = !flag[i]; show(); };
    $("#prev").onclick = () => { i--; show(); };
    $("#next").onclick = () => { if (i < items.length - 1) { i++; show(); } else review(); };
    $$("[data-go]").forEach(b => b.onclick = () => { i = +b.dataset.go; show(); });
    $("#submit").onclick = review;
    keyHandler = e => { const k = "abcd".indexOf(e.key.toLowerCase()); if (k >= 0 && it.opts[k]) { ans[i] = it.opts[k]; show(); } if (e.key === "ArrowRight" && i < items.length - 1) { i++; show(); } if (e.key === "ArrowLeft" && i > 0) { i--; show(); } };
  };
  const review = () => {
    const open = ans.filter(a => a === null).length, fl = flag.filter(Boolean).length;
    if ((open || fl) && !confirm(`${open ? `${open} unanswered` : ""}${open && fl ? " and " : ""}${fl ? `${fl} flagged` : ""} question${open + fl === 1 ? "" : "s"}. Submit anyway?`)) return;
    submit();
  };
  const submit = () => {
    clearInterval(tick); keyHandler = null;
    const right = items.filter((it, k) => ans[k] === it.q.a).length, pct = Math.round(right / items.length * 100), min = Math.max(1, Math.round((Date.now() - t0) / 60000)), pass = pct >= SIM.pass;
    state.sims = [...(state.sims || []), { date: new Date().toLocaleDateString(), pct, min }]; save(); addXP(right * 3);
    const byT = {}; items.forEach((it, k) => { const b = byT[it.q.t] || (byT[it.q.t] = { n: 0, ok: 0 }); b.n++; if (ans[k] === it.q.a) b.ok++; });
    const weak = Object.entries(byT).filter(([, b]) => b.ok < b.n).map(([t]) => t);
    const row = (it, k) => { const ok = ans[k] === it.q.a, t = topicOf(it.q.t);
      return `<div class="card sim-rev ${ok ? "ok" : "no"}"><div class="small muted">${k + 1} · ${t.ico} ${esc(t.name)} · manual ${esc(it.q.ref)}</div><div style="margin:4px 0"><b>${esc(it.q.q)}</b></div>
        ${ok ? `<div class="small" style="color:var(--good)">✓ ${esc(it.q.a)}</div>` : `<div class="small">Your answer: <span style="color:var(--bad)">${esc(ans[k] ?? "— none —")}</span></div><div class="small" style="color:var(--good)">Correct: ${esc(it.q.a)}</div>`}
        ${it.q.why ? `<div class="small muted">💡 ${esc(it.q.why)}</div>` : ""}</div>`; };
    app.innerHTML = `${back}<div class="card stack" style="text-align:center"><div class="sim-result ${pass ? "pass" : "fail"}">${pass ? "PASS" : "FAIL"}</div>
      <div class="result-big">${pct} %</div><p>${right} of ${items.length} correct · ${min} min · pass mark ${SIM.pass} %</p>
      <div class="row" style="justify-content:center"><button class="btn primary" id="again">New exam</button>${weak.length ? `<button class="btn" id="practise">Practise weak chapters →</button>` : ""}<a class="btn" href="#/">Dashboard</a></div></div>
      <h3>By chapter</h3><div class="card"><table class="t">${Object.entries(byT).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([t, b]) => `<tr><td>${topicOf(t).ico} ${esc(topicOf(t).name)}</td><td style="width:40%"><span class="tbar" style="display:block;height:8px;background:var(--line);border-radius:4px;overflow:hidden"><span style="display:block;height:100%;width:${b.ok / b.n * 100}%;background:${b.ok === b.n ? "var(--good)" : "var(--warn)"}"></span></span></td><td>${b.ok}/${b.n}</td></tr>`).join("")}</table></div>
      <h3>Review</h3><div class="row" style="margin-bottom:8px"><button class="pchip on" id="fw">Mistakes only</button><button class="pchip" id="fa">All questions</button></div><div class="stack" id="rev"></div>`;
    const draw = all => { $("#rev").innerHTML = items.map((it, k) => (all || ans[k] !== it.q.a) ? row(it, k) : "").join("") || `<p class="muted">No mistakes — excellent.</p>`; $("#fw").classList.toggle("on", !all); $("#fa").classList.toggle("on", all); };
    draw(false); $("#fw").onclick = () => draw(false); $("#fa").onclick = () => draw(true);
    $("#again").onclick = simIntro;
    if (weak.length) $("#practise").onclick = () => { state.pref.topics = weak; state.pref.mode = "mix"; save(); location.hash = "#/round"; };
    if (pass) confetti(80);
    window.scrollTo(0, 0);
  };
  show();
}
