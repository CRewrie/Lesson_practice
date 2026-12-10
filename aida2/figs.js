"use strict";
/* Diagrams for the AIDA2 trainer, drawn as inline SVG so they follow the light/dark theme.
   fig("name") returns <figure> markup; fig("name?3") replaces label 3 with “?” (used by questions that ask about one part). */

const SVG = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const T = (x, y, s, cls = "", anchor = "start") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${s}</text>`;
const L = (x1, y1, x2, y2, cls = "ln") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
const ARROW = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="ahd"/></marker></defs>`;
// numbered / lettered marker; `hide` turns the chosen one into “?”
let HIDE = null;
const LAB = (x, y, s) => `<g class="lab ${HIDE === String(s) ? "hid" : ""}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y + 0.5}">${HIDE === String(s) ? "?" : s}</text></g>`;

// a simple freediver: hip at (x,y); torso & legs as directions in degrees (0 = right, 90 = down)
function diver(x, y, torso, legs, arms = "fwd", cls = "ln", s = 1) {
  const r = d => d * Math.PI / 180, P = (a, l) => [x + Math.cos(r(a)) * l * s, y + Math.sin(r(a)) * l * s];
  const [sx, sy] = P(torso, 30), [hx, hy] = P(torso, 38), [fx, fy] = P(legs, 40), [tx, ty] = P(legs, 56);
  let a = "";
  if (arms === "fwd") { const [ax, ay] = P(torso, 56); a = `<path d="M${sx},${sy} L${ax},${ay}" class="${cls}"/>`; }
  if (arms === "pull") { const [ax, ay] = P(torso + 160, 10); a = `<path d="M${sx},${sy} Q${sx + (ax - sx) * .4 + 12 * s},${sy + (ay - sy) * .4} ${ax},${ay}" class="${cls}"/>`; }
  if (arms === "nose") a = `<path d="M${sx},${sy} L${(sx + hx) / 2 + 9 * s},${(sy + hy) / 2 + 2} L${hx + 4 * s},${hy + 2}" class="${cls}"/>`;
  if (arms === "side") { const [ax, ay] = P(torso, 6); a = `<path d="M${sx},${sy} L${ax + 4 * s},${ay + 3}" class="${cls}"/>`; }
  if (arms === "rope") { const [ax, ay] = P(torso, 52); a = `<path d="M${sx},${sy} L${ax + 8 * s},${ay}" class="${cls}"/>`; }
  const fin = `<path d="M${fx},${fy} L${tx},${ty}" class="${cls}" style="stroke-width:5"/>`;
  return `<g>${a}<path d="M${x},${y} L${sx},${sy}" class="${cls}" style="stroke-width:4"/><circle cx="${hx}" cy="${hy}" r="${7 * s}" class="${cls} hd"/><path d="M${x},${y} L${fx},${fy}" class="${cls}" style="stroke-width:3.5"/>${fin}</g>`;
}
const curve = (pts) => "M" + pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" L");

const FIGS = {
  boyle: {
    title: "Depth, pressure and volume (Boyle’s law)",
    caption: "Every 10 m adds 1 bar. A lungful of 6 L at the surface is squeezed to 3 L at 10 m and 2 L at 20 m. The biggest relative change happens in the first 10 m — the volume halves — which is why you must equalize most often near the surface.",
    draw() {
      const rows = [[0, 1], [10, 2], [20, 3], [30, 4], [40, 5]];
      let s = `<rect x="20" y="34" width="480" height="226" class="wa"/>` + L(20, 34, 500, 34, "ac");
      rows.forEach(([d, p], i) => {
        const y = 52 + i * 48, v = 6 / p, rr = 20 * Math.cbrt(1 / p);
        s += T(36, y + 5, `${d} m`, "tb") + T(96, y + 5, `${p} bar`) + `<circle cx="250" cy="${y}" r="${rr}" class="ln pn"/>` + T(290, y + 5, `${+v.toFixed(1)} L`, "tb") + T(340, y + 5, i ? `= ${["", "½", "⅓", "¼", "⅕"][i]} of the surface volume` : "surface volume", "tm");
      });
      s += T(36, 24, "depth", "tm") + T(96, 24, "absolute pressure", "tm") + T(230, 24, "6 L of air", "tm");
      return SVG(520, 270, s);
    }
  },
  ear: {
    title: "The ear and equalization",
    caption: "A = eardrum, B = middle ear (the airspace you equalize), C = Eustachian tube (the passage from the back of the nose/throat that you open to push air in), D = inner ear. Water pressure in the ear canal bends the eardrum inwards until air is added to the middle ear.",
    draw() {
      let s = ARROW;
      s += `<path d="M20,70 Q4,125 26,180" class="ln"/><path d="M26,105 L150,105 M26,150 L150,150" class="ln"/>`; // pinna + canal
      s += `<rect x="27" y="106" width="122" height="43" class="wa"/>` + T(40, 132, "ear canal (water)", "tm");
      s += `<path d="M150,95 Q168,127 150,160" class="ac"/>`;  // eardrum bent in
      s += `<ellipse cx="200" cy="127" rx="44" ry="36" class="ln"/><path d="M168,122 L192,112 L210,128 L226,118" class="mu"/>`;
      s += `<path d="M215,158 Q260,200 320,222" class="ln"/><path d="M232,148 Q275,186 330,204" class="ln"/>`; // tube
      s += `<rect x="320" y="196" width="170" height="48" rx="10" class="ln"/>` + T(405, 225, "back of nose / throat", "tm", "middle");
      s += `<path d="M262,96 m-18,0 a18,18 0 1,0 36,0 a12,12 0 1,0 -24,0 a7,7 0 1,0 14,0" class="ln"/>`; // cochlea
      s += `<path d="M100,60 L138,98" class="ac" marker-end="url(#ah)"/>` + T(60, 52, "water pressure", "tm");
      s += `<path d="M380,190 Q300,150 250,165" class="mu dash" marker-end="url(#ah)"/>` + T(380, 180, "air when you equalize", "tm");
      s += LAB(150, 82, "A") + LAB(200, 127, "B") + LAB(278, 212, "C") + LAB(300, 82, "D");
      return SVG(520, 260, s);
    }
  },
  cycle: {
    title: "The freedive breathing cycle (lung volume over time)",
    caption: "1 relaxation: calm, normal belly breathing — no deeper, no faster. 2 one full breath: a slightly deeper exhale, then fill belly first and chest second. 3 breath hold: lungs stay full, no exhaling underwater. 4 recovery breathing: passive half-exhale, quick full inhale, short hold — at least three times, then the OK sign.",
    draw() {
      const top = 46, base = 150, pts = [];
      for (let x = 30; x <= 180; x += 3) pts.push([x, base - 10 * Math.sin((x - 30) / 150 * 5 * 2 * Math.PI)]);
      pts.push([192, 172], [215, top + 4], [230, top]);
      for (let x = 230; x <= 350; x += 10) pts.push([x, top]);
      [[350, 0], [380, 1], [410, 2]].forEach(([x]) => pts.push([x + 10, top + 46], [x + 20, top + 2], [x + 30, top]));
      for (let x = 445; x <= 500; x += 3) pts.push([x, base - 30 - 10 * Math.sin((x - 445) / 55 * 2 * Math.PI)]);
      let s = L(30, 200, 500, 200, "mu") + L(30, 30, 30, 200, "mu") + T(36, 26, "lung volume", "tm") + T(500, 216, "time →", "tm", "end");
      s += L(30, top, 500, top, "mu dash") + T(498, top - 6, "full", "tm", "end");
      [186, 232, 352].forEach(x => s += L(x, 30, x, 200, "mu dash"));
      s += `<path d="${curve(pts)}" class="ac"/>`;
      s += LAB(105, 186, 1) + LAB(209, 186, 2) + LAB(292, 186, 3) + LAB(400, 186, 4);
      return SVG(520, 225, s);
    }
  },
  o2co2: {
    title: "Oxygen and CO₂ during a breath hold",
    caption: "CO₂ (orange) rises from the first second and soon crosses the urge-to-breathe line (B) — a clear, early warning. O₂ (blue) falls slowly and gives almost no warning. After surfacing (C) the first fresh breaths take a few seconds to reach the brain, so O₂ keeps falling for a moment: the lowest point (D) comes just after the dive. That is why blackouts happen at the end of the breath hold or right after surfacing, and why recovery breathing and close buddy watch matter most then.",
    draw() {
      const X = t => 50 + t * 4.3, co2 = [], o2 = [];
      for (let t = 0; t <= 100; t += 2) { co2.push([X(t), 170 - (t < 82 ? t * 1.35 : 110.7 - (t - 82) * 3.5)]); o2.push([X(t), t < 82 ? 50 + 0.0138 * t * t : 50 + 0.0138 * 82 * 82 + (t < 88 ? (t - 82) * 1.7 : 10.2 - (t - 88) * 7)]); }
      let s = L(50, 210, 500, 210, "mu") + L(50, 30, 50, 210, "mu") + T(500, 226, "time →", "tm", "end");
      s += L(50, 112, 500, 112, "wn dash") + T(54, 106, "urge to breathe", "tm");
      s += `<rect x="50" y="150" width="450" height="22" class="warn-zone"/>` + T(496, 165, "LMC / blackout zone (low O₂)", "tm", "end");
      s += L(X(82), 30, X(82), 210, "mu dash") + T(X(82) + 4, 40, "surfacing", "tm");
      s += `<path d="${curve(co2)}" class="wn" style="stroke-width:2.5;fill:none"/><path d="${curve(o2)}" class="ac"/>`;
      s += T(56, 176, "CO₂", "tb co2") + T(56, 44, "O₂", "tb o2");
      s += LAB(X(0), 196, "A") + LAB(X(43), 112, "B") + LAB(X(82), 196, "C") + LAB(X(88) + 10, 142, "D");
      return SVG(520, 235, s);
    }
  },
  hypervent: {
    title: "Why hyperventilation is dangerous",
    caption: "Left (normal breathing): CO₂ reaches the urge-to-breathe line long before O₂ gets low — the body warns you in time. Right (after hyperventilating): CO₂ starts much lower, so the warning comes late — O₂ can reach the blackout level first, without any warning. Hyperventilation adds no useful oxygen: saturation is already 96–99 %.",
    draw() {
      const panel = (ox, start, title, warn) => {
        let s = `<rect x="${ox}" y="28" width="230" height="170" class="pn ln" style="stroke-width:1"/>` + T(ox + 115, 20, title, "tb", "middle");
        s += L(ox, 88, ox + 230, 88, "wn dash") + T(ox + 6, 82, "urge to breathe", "tm");
        s += `<rect x="${ox}" y="160" width="230" height="20" class="warn-zone"/>` + T(ox + 224, 174, "blackout", "tm", "end");
        const co2 = [], o2 = [];
        for (let t = 0; t <= 100; t += 4) { co2.push([ox + 10 + t * 2.1, start - t * 0.95]); o2.push([ox + 10 + t * 2.1, 44 + 0.0125 * t * t]); }
        s += `<path d="${curve(co2)}" class="wn" style="stroke-width:2.5;fill:none"/><path d="${curve(o2)}" class="ac"/>`;
        s += T(ox + 12, start - 8, "CO₂", "tm co2") + T(ox + 12, 40, "O₂", "tm o2");
        const tx = ox + 10 + ((start - 88) / 0.95) * 2.1;
        s += warn ? `<circle cx="${tx}" cy="88" r="5" class="gd" style="fill:var(--good)"/>` + T(tx + 6, 104, "warning in time", "tm") : `<circle cx="${ox + 10 + 94 * 2.1}" cy="160" r="5" style="fill:var(--bad)"/>` + T(ox + 120, 152, "low O₂ first!", "tm");
        return s;
      };
      return SVG(520, 210, panel(20, 150, "A  normal breathing", true) + panel(270, 182, "B  after hyperventilating", false));
    }
  },
  escort: {
    title: "Buddying a depth dive",
    caption: "The buddy watches the descent from the surface (feeling the line), starts the safety dive at about the time of the turn and meets the diver on the way up. They escort at least the last 10 m, face to face, about 1 m below the diver (position C) — close enough to see the eyes and to act at once.",
    draw() {
      let s = `<rect x="20" y="40" width="480" height="220" class="wa"/>` + L(20, 40, 500, 40, "ac") + `<ellipse cx="250" cy="36" rx="22" ry="9" class="ln pn"/>` + L(250, 45, 250, 260, "mu");
      for (let d = 0; d <= 20; d += 5) s += T(30, (d ? 44 : 56) + d * 10.5, `${d} m`, "tm");
      s += `<path d="M470,44 L470,149" class="ac" marker-start="url(#ah)" marker-end="url(#ah)"/>` + T(462, 100, "last 10 m", "tm", "end");
      s += diver(270, 150, -90, 90, "side", "ln", 0.8); // ascending diver, head up
      s += diver(170, 92, -90, 90, "side", "mu", 0.7) + LAB(150, 60, "A");
      s += diver(330, 128, -90, 90, "side", "mu", 0.7) + LAB(352, 96, "B");
      s += diver(232, 172, -80, 100, "side", "mu", 0.7) + LAB(206, 160, "C");
      s += diver(380, 232, -90, 90, "side", "mu", 0.7) + LAB(404, 212, "D");
      s += T(290, 154, "diver", "tm") + ARROW;
      return SVG(520, 270, s);
    }
  },
  duck: {
    title: "The duck dive in five steps",
    caption: "1 stretch out on the surface (after pre-equalizing, snorkel out) · 2 bend 90° from the waist · 3 arm pull — the legs come up · 4 equalize as you sink · 5 first kick once the fins are under water. Done well it takes you to about 5 m before you start finning.",
    draw() {
      let s = `<rect x="0" y="70" width="520" height="140" class="wa"/>` + L(0, 70, 520, 70, "ac");
      s += diver(78, 66, 180, 0, "fwd", "ln", 0.82);
      s += diver(170, 72, 90, 0, "fwd", "ln", 0.82);
      s += diver(262, 84, 90, -78, "pull", "ln", 0.82);
      s += diver(356, 104, 90, -90, "nose", "ln", 0.82);
      s += diver(450, 124, 90, -100, "fwd", "ln", 0.82) + `<path d="M470,70 q6,6 0,12 M478,68 q7,8 0,16" class="mu"/>`;
      [60, 170, 262, 356, 450].forEach((x, i) => s += LAB(x, 202, i + 1));
      return SVG(520, 218, s);
    }
  },
  weight: {
    title: "Weighting: buoyancy versus depth",
    caption: "Body and wetsuit are compressed with depth, so everybody gets heavier on the way down. Diver A is correctly weighted: positive (floating) until about 12 m, so the last 10 m of every ascent are positively buoyant. Diver B carries too much lead: neutral at about 4 m and heavy below — they must fight their way up exactly when oxygen is lowest.",
    draw() {
      let s = `<rect x="40" y="40" width="460" height="95" class="zone10"/>` + L(260, 30, 260, 240, "mu") + L(40, 40, 500, 40, "mu") + T(470, 30, "floats →", "tm", "end") + T(60, 30, "← sinks", "tm") + T(264, 30, "neutral", "tm");
      for (let d = 5; d <= 20; d += 5) s += T(506, 44 + d * 9.5, `${d} m`, "tm", "end");
      const A = [], B = [];
      for (let d = 0; d <= 20; d++) { A.push([260 + 200 * (1 / (1 + d / 10)) - 91, 40 + d * 9.5]); B.push([260 + 200 * (1 / (1 + d / 10)) - 143, 40 + d * 9.5]); }
      s += `<path d="${curve(A)}" class="gd" style="stroke-width:2.5;fill:none"/><path d="${curve(B)}" class="bd" style="stroke-width:2.5;fill:none"/>`;
      s += LAB(A[18][0] + 18, A[18][1], "A") + LAB(B[18][0] - 18, B[18][1], "B");
      s += T(296, 128, "last 10 m of the ascent: should float", "tm");
      return SVG(520, 245, s);
    }
  },
  signals: {
    title: "Signals",
    caption: "A — OK sign (thumb and index finger form a circle): “I’m fine”, given after recovery breathing. B — thumbs up: in diving it means “go up / end the dive”, not “good”. C — raised index finger: a clear answer to a static check (the OK sign can look like a relaxed hand sinking).",
    draw() {
      const cell = (x, e, l) => `<rect x="${x}" y="20" width="150" height="130" rx="14" class="pn ln" style="stroke-width:1"/><text x="${x + 75}" y="104" text-anchor="middle" style="font-size:64px">${e}</text>` + LAB(x + 18, 38, l);
      return SVG(520, 160, cell(15, "👌", "A") + cell(185, "👍", "B") + cell(355, "☝️", "C"));
    }
  },
  rescue: {
    title: "Blackout rescue — the sequence",
    caption: "1 Surface: release both weight belts if deeper than a few metres, sandwich grip (seal nose and mouth, support the head), controlled ascent · 2 Airways out of the water · 3 Facial equipment off (mask, nose clip, goggles) · 4 BTT — Blow around eyes and nose, Tap the cheeks, Talk (“Peter, breathe!”) — at most 10–15 s · 5 up to five rescue breaths, mouth-to-nose · 6 still not breathing after about 30 s: call for help, start CPR, call emergency services. If the blackout happened under water: two rescue breaths as soon as you reach the surface.",
    draw() {
      const steps = ["Surface", "Airways out", "Facial equipment off", "BTT 10–15 s", "Up to 5 rescue breaths", "Help · CPR · emergency"];
      let s = ARROW;
      steps.forEach((t, i) => {
        const x = 14 + (i % 3) * 170, y = i < 3 ? 20 : 120, hid = HIDE === String(i + 1);
        s += `<rect x="${x}" y="${y}" width="152" height="62" rx="12" class="pn ln" style="stroke-width:1.5"/>` + LAB(x + 16, y + 16, i + 1) + T(x + 80, y + 43, hid ? "…" : t, "tb sm", "middle");
        if (i % 3 < 2) s += `<path d="M${x + 154},${y + 31} L${x + 168},${y + 31}" class="ln" marker-end="url(#ah)"/>`;
      });
      s += `<path d="M430,84 Q430,104 260,104 Q90,104 90,118" class="ln" marker-end="url(#ah)"/>`;
      return SVG(520, 195, s);
    }
  },
  interval: {
    title: "Surface intervals",
    caption: "For AIDA2-type dives rest at least three times the previous dive time before the next dive — also before a shallow safety dive for your buddy. A 1:30 dive needs at least 4:30 at the surface.",
    draw() {
      let s = L(20, 110, 500, 110, "mu");
      s += `<rect x="20" y="80" width="80" height="30" rx="6" class="dive"/>` + T(60, 100, "dive 1:30", "tb inv", "middle");
      s += `<rect x="100" y="80" width="240" height="30" rx="6" class="rest"/>` + T(220, 100, "surface interval", "tm", "middle") + LAB(220, 64, "?");
      s += `<rect x="340" y="80" width="80" height="30" rx="6" class="dive"/>` + T(380, 100, "next dive", "tb inv", "middle");
      s += T(20, 140, "rule: interval ≥ 3 × previous dive time", "tm");
      return SVG(520, 150, s);
    }
  },
  finning: {
    title: "Finning technique",
    caption: "A — the movement starts at the hip, legs long, knees only slightly bent: the whole leg and the fin work like one long blade. B — the “bicycle kick”: the action starts at the knee, the thigh pulls forward and the fin pushes water down instead of back. It costs more energy and creates drag.",
    draw() {
      let s = `<rect x="15" y="20" width="235" height="160" rx="14" class="pn ln" style="stroke-width:1"/><rect x="270" y="20" width="235" height="160" rx="14" class="pn ln" style="stroke-width:1"/>`;
      s += `<path d="M40,90 L110,90" class="ln" style="stroke-width:5"/><circle cx="32" cy="90" r="8" class="ln hd"/>`;
      s += `<path d="M110,90 L175,72 L225,62" class="ln" style="stroke-width:3.5"/><path d="M110,90 L175,108 L225,118" class="mu" style="stroke-width:3"/><path d="M128,60 Q140,90 128,120" class="mu dash"/>`;
      s += `<path d="M295,90 L365,90" class="ln" style="stroke-width:5"/><circle cx="287" cy="90" r="8" class="ln hd"/>`;
      s += `<path d="M365,90 L400,130 L455,110 L490,125" class="ln" style="stroke-width:3.5"/><path d="M400,138 Q412,122 404,110" class="mu dash"/>`;
      s += LAB(36, 40, "A") + LAB(291, 40, "B") + T(132, 166, "from the hip", "tm", "middle") + T(387, 166, "from the knee", "tm", "middle");
      return SVG(520, 190, s);
    }
  },
  disciplines: {
    title: "Disciplines",
    caption: "A static apnea (STA): face down at the surface, motionless · B dynamic apnea (DYN/DYNB/DNF): horizontal distance underwater · C free immersion (FIM): pulling yourself down and up the line, no fins needed · D constant weight (CWT/CWTB): finning down and up next to the line, pulling it only once to turn.",
    draw() {
      let s = "";
      const box = (x, l) => `<rect x="${x}" y="10" width="120" height="180" rx="12" class="pn ln" style="stroke-width:1"/><rect x="${x + 1}" y="46" width="118" height="143" class="wa"/>` + L(x + 1, 46, x + 119, 46, "ac") + LAB(x + 16, 26, l);
      s += box(8, "A") + diver(78, 50, 180, 0, "side", "ln", 0.62);
      s += box(138, "B") + diver(212, 120, 180, 0, "fwd", "ln", 0.62) + `<path d="M160,140 L230,140" class="mu dash"/>`;
      s += box(268, "C") + L(346, 46, 346, 188, "mu") + diver(330, 112, 90, -90, "none", "ln", 0.62) + `<path d="M330,128 L346,150 M330,128 L346,108" class="ln"/>`;
      s += box(398, "D") + L(482, 46, 482, 188, "mu") + diver(458, 104, 90, -90, "fwd", "ln", 0.62);
      return SVG(526, 200, s);
    }
  },
  static: {
    title: "Static safety check",
    caption: "1 check request by the buddy (e.g. a squeeze on the right shoulder) · 2 answer by the diver (raised right index finger) · 3 confirmation by the buddy (double squeeze). No answer → the buddy acts immediately: lift the airways out of the water.",
    draw() {
      const steps = [["Check request", "buddy"], ["Answer", "diver"], ["Confirmation", "buddy"]];
      let s = ARROW;
      steps.forEach(([t, w], i) => { const x = 14 + i * 170; s += `<rect x="${x}" y="20" width="152" height="70" rx="12" class="pn ln" style="stroke-width:1.5"/>` + LAB(x + 16, 36, i + 1) + T(x + 84, 56, HIDE === String(i + 1) ? "…" : t, "tb", "middle") + T(x + 84, 76, w, "tm", "middle"); if (i < 2) s += `<path d="M${x + 154},55 L${x + 168},55" class="ln" marker-end="url(#ah)"/>`; });
      return SVG(520, 105, s);
    }
  },
};

function fig(spec, opts = {}) {
  const [name, hide] = String(spec).split("?"), f = FIGS[name]; if (!f) return "";
  HIDE = hide ?? null; const svg = f.draw(); HIDE = null;
  return `<figure class="fig">${svg}${opts.caption ? `<figcaption>${f.caption}</figcaption>` : ""}</figure>`;
}
