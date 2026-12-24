// Builds guide/study-guide.pdf (US Letter) from the faults in index.html.
// Needs Node with Playwright. From the repo root: node tools/make-guide.js
// The schematics are screenshots of the trainer itself, so wire numbers always match.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const vm=require('vm');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'guide');
const src=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
const grab=name=>{const i=src.indexOf('const '+name+'=');const j=src.indexOf('\n',src.indexOf(name==='FAULTS'?'\n];':'\n',i)+1);return src.slice(i,name==='FAULTS'?src.indexOf('\n];',i)+3:j)};
const ctx={};vm.runInNewContext(grab('ANS')+'\n'+grab('FAULTS')+';this.F=FAULTS;this.A=ANS;',ctx);
const FR=new Set(['ilR','sealF','coilR','r3','ilF','looseFR']);
const label=f=>{for(const k of FR.has(f.id)?['fr','atl']:['atl','fr']){const a=(ctx.A[k]||[]).find(x=>x[0]===f.id);if(a)return a[1]}return f.id};
// The loose-wire faults pick a random wire each time, so the page builds their text in code. The guide uses one fixed case.
const FIXED={
 loose:{why:'Random dropouts with no trip flag are a loose connection. With START held, put your leads across one section of the rung at a time and watch MAX. Across the bad connection the reading sits near 0 V, then MAX catches a jump to 120 V when it opens. Lock out and tug-test the wire at that terminal: it pulls out. Re-terminate it and tug-test the neighbours.'},
 looseFR:{sym:'Conveyor drops out at random, but only in forward. Reverse runs all shift without a hiccup.',why:'Only forward drops out, so the open is in a part only the forward rung uses: FWD, the F seal-in, the R interlock or the F coil. Hold FWD with your leads across the R interlock (3 to 4): it sits at about 0 V, then MAX catches 120 V when it drops out. Lock out and tug-test wire 3: it pulls out of the R interlock terminal. Re-terminate it and tug-test the neighbours.'}};
const txt=(f,k)=>typeof f[k]==='function'?FIXED[f.id][k]:f[k];
const F=ctx.F.map((f,i)=>({n:i+1,id:f.id,fr:FR.has(f.id),sym:txt(f,'sym'),hints:f.hints,why:txt(f,'why'),ans:label(f)}));
for(const f of F)for(const k of ['sym','why'])if(typeof f[k]!=='string')throw new Error(f.id+' '+k+' is not text');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const TRAINER='https://jcains.github.io/motor-control-trainer/';

const html=img=>`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Motor control troubleshooting study guide</title>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet"><style>
@page{size:Letter;margin:0.6in 0.65in 0.7in}
*{box-sizing:border-box}body{margin:0;font:10.5pt/1.45 Barlow,sans-serif;color:#16181a}
h1,h2,h3{font-family:"Barlow Condensed",sans-serif;margin:0;line-height:1.05}
h2{font-size:26pt;margin-bottom:8pt}h3{font-size:15pt;margin:14pt 0 4pt}
p{margin:0 0 7pt}.page{break-after:page}.mute{color:#5a6167}
.cover{height:9.6in;display:flex;flex-direction:column;justify-content:space-between}
.cover .band{background:#f2c200;border-radius:14pt;padding:28pt 30pt}
.cover h1{font-size:46pt}.cover .k{font:700 13pt "Barlow Condensed";letter-spacing:.08em;margin-bottom:10pt}
.cover img{width:100%;border:1pt solid #ccc;border-radius:8pt}
ol.steps{padding:0;margin:8pt 0 0;list-style:none;counter-reset:s}
ol.steps li{counter-increment:s;display:grid;grid-template-columns:30pt 1fr;gap:10pt;margin-bottom:9pt;break-inside:avoid}
ol.steps li::before{content:counter(s);width:26pt;height:26pt;border-radius:50%;background:#16181a;color:#f2c200;display:grid;place-items:center;font:700 14pt "Barlow Condensed"}
ol.steps b{display:block;font:700 13pt "Barlow Condensed"}
table{width:100%;border-collapse:collapse;margin:6pt 0 10pt;font-size:10pt}th,td{border:0.75pt solid #c9cdd1;padding:5pt 7pt;text-align:left;vertical-align:top}th{background:#eef0f2;font-weight:600}
.sch{width:88%;display:block;margin-left:auto;margin-right:auto;border:0.75pt solid #c9cdd1;border-radius:6pt;margin:6pt 0 4pt}
.note{background:#fff7d6;border-left:4pt solid #f2c200;padding:8pt 10pt;margin:8pt 0;break-inside:avoid}
.card{border:1.2pt solid #16181a;border-radius:8pt;padding:10pt 12pt;margin-bottom:10pt;break-inside:avoid}
.card .t{display:flex;justify-content:space-between;font:700 13pt "Barlow Condensed"}.card .t span{color:#5a6167;font-weight:600}
.card .sym{font-size:11pt;font-weight:500;margin:4pt 0 6pt}
.lines{display:grid;grid-template-columns:1fr 1fr;gap:4pt 14pt;margin-top:6pt}.lines div{border-bottom:0.75pt solid #9aa0a6;height:16pt;font-size:8.5pt;color:#7a8187;padding-top:2pt}
.hint{font-size:9.5pt;color:#3b4146;margin:2pt 0}
.ans{break-inside:avoid;margin-bottom:9pt;padding-bottom:7pt;border-bottom:0.75pt solid #dde0e3}
.ans b.a{font:700 12pt "Barlow Condensed"}
.two{columns:2;column-gap:18pt}
.quick td:first-child{width:42%;font-weight:600}
.pro{background:#16181a;color:#fff;border-radius:12pt;padding:22pt 24pt;margin-top:16pt}.pro h2{color:#f2c200}
a{color:inherit}
</style></head><body>

<section class="page cover"><div>
 <div class="band"><div class="k">FIND THE FAULT · STUDY GUIDE</div><h1>Motor control troubleshooting</h1><p style="font-size:14pt;margin-top:10pt">A step-by-step method, the readings that prove a fault, and 19 practice work orders on across-the-line and forward/reverse starters.</p></div>
 <img src="data:image/png;base64,${img.atl}" style="margin-top:22pt" alt="">
</div><div class="mute">Use it with the free trainer: ${TRAINER}<br>Training material only. On the job, follow your employer’s lockout/tagout procedure and NFPA 70E.</div></section>

<section class="page"><h2>The method</h2>
<p>Most motor control faults are found in a handful of readings if you work in the same order every time. Guessing and swapping parts is slower and costs money. This is the order.</p>
<ol class="steps">
 <li><div><b>Get the story</b>What did the operator see and hear? Click, hum, nothing at all, runs then quits? “No click” keeps you in the control circuit; “hums and won’t turn” sends you to the power circuit.</div></li>
 <li><div><b>Look before you measure</b>Trip flags, burnt smells, a door left open, a disconnect off. Note what the machine is telling you, but don’t trust a label or a flag until a reading backs it up.</div></li>
 <li><div><b>Prove your meter and your source</b>Check the meter on a known live source. Then prove control power: X1 to X2 should read about 120 V. No control power, no point measuring anything downstream.</div></li>
 <li><div><b>Follow the voltage</b>Black lead on X2 (the return), walk the red lead along the rung: 1, 2, 3, 4. Hold START while you do it. Where the voltage stops, the open is between that point and the last good one.</div></li>
 <li><div><b>Confirm across the part</b>Put both leads across the suspect device. A closed contact drops about 0 V. Full voltage across it means it’s open. Voltage across a coil with no pull-in means the coil is bad.</div></li>
 <li><div><b>Lock out and prove it with ohms</b>De-energize, lock out, verify zero energy. Measure the part: a closed contact about 0 Ω, a coil a few ohms to a few hundred, open is OL.</div></li>
 <li><div><b>Find out why</b>Fuses don’t blow for no reason. Check for a shorted coil or a grounded wire before you install a new fuse, and megger the motor if a power fuse blew.</div></li>
 <li><div><b>Fix, test and write it up</b>Replace the part, run the machine through a full start and stop, and write what you found so the next shift knows.</div></li>
</ol>
<div class="note"><b>The one rule that finds most faults:</b> voltage across a closed contact is about zero. Full voltage across a contact that should be closed means it’s open.</div></section>

<section class="page"><h2>What the meter tells you</h2>
<table class="quick"><tr><th>Reading</th><th>What it means</th></tr>
<tr><td>X1 to X2 about 120 V</td><td>Control transformer and its primary fuses are good.</td></tr>
<tr><td>About 0 V across a closed contact</td><td>The contact is making. Normal.</td></tr>
<tr><td>Full 120 V across a contact that should be closed</td><td>That contact is open: the fault is there.</td></tr>
<tr><td>120 V across the coil, contactor doesn’t pull in</td><td>Open coil, or a mechanical bind. Lock out and ohm it.</td></tr>
<tr><td>Full voltage across a fuse</td><td>The fuse is open. Find out why before replacing it.</td></tr>
<tr><td>Voltage that reads one moment and not the next</td><td>Loose connection. Tug-test the wire at that terminal.</td></tr>
<tr><td>Coil about 14 Ω (this trainer)</td><td>Coil is good. OL means open; near 0 Ω means shorted turns.</td></tr>
<tr><td>Any wire number to ground about 0 Ω</td><td>That wire is grounded. A grounded control wire blows the control fuse.</td></tr>
<tr><td>480 V phase to phase, but one pair reads low or 0 with the motor off</td><td>A power fuse or a contactor pole is open. The motor is single-phasing.</td></tr>
<tr><td>About 240 V on the dead leg while the motor runs</td><td>Backfeed through the motor windings. Don’t let it fool you: measure with the motor off, or across the fuse.</td></tr>
<tr><td>Megger: motor lead to ground in the low megohms or less</td><td>Insulation is breaking down. Don’t re-energize.</td></tr></table>
<h3>Safety, every time</h3>
<p>Voltage readings are taken live: wear the PPE your arc flash label calls for, use a CAT III or IV meter, and keep one hand out of the panel when you can. Ohms and megger readings are only taken locked out and tested dead. Never jumper a safety device to “see if it runs”.</p></section>

<section class="page"><h2>The two circuits</h2>
<h3>Across-the-line starter (work orders 1–13)</h3>
<img class="sch" src="data:image/png;base64,${img.atl}" alt="Across-the-line starter schematic">
<p>START (2–3) energizes M. The M auxiliary contact seals in across START so the motor keeps running when the button is released. STOP and the overload contact are normally closed and in series with the coil.</p>
<h3>Forward/reverse starter (work orders 14–19)</h3>
<img class="sch" src="data:image/png;base64,${img.fr}" alt="Forward/reverse starter schematic">
<p>Each coil has its own seal-in and a normally closed contact from the other coil (the electrical interlock), plus a mechanical interlock between the contactors. Reverse swaps L1 and L3 at the motor.</p></section>

<section><h2>Practice work orders</h2>
<p>Work each one in the free trainer, then write the readings that prove it. Answers are at the back. Try it with no hints first; the hint lines are there if you get stuck.</p>
<div class="two">${F.map(f=>`<div class="card"><div class="t">Work order ${f.n}<span>${f.fr?'Forward/reverse':'Across-the-line'}</span></div><div class="sym">${esc(f.sym)}</div>
 ${f.hints.map((h,i)=>`<div class="hint"><b>Hint ${i+1}:</b> ${esc(h)}</div>`).join('')}
 <div class="lines"><div>Reading 1</div><div>Reading 2</div><div>Reading 3</div><div>Fault</div></div></div>`).join('')}</div></section>

<section style="break-before:page"><h2>Answers</h2>
<div class="two">${F.map(f=>`<div class="ans"><b class="a">${f.n}. ${esc(f.ans)}</b><br>${esc(f.why)}</div>`).join('')}</div></section>

<section style="break-before:page"><h2>Quick card</h2><p>Cut this out and keep it in your meter case.</p>
<div class="card" style="font-size:11pt"><ol style="margin:0;padding-left:18pt"><li>Get the story: click, hum or nothing?</li><li>Look: flags, smells, disconnects.</li><li>Prove your meter, then X1 to X2.</li><li>Black on X2, walk red along the rung with START held.</li><li>Across the suspect part: 0 V closed, full voltage open.</li><li>Lock out, test dead, prove it in ohms.</li><li>Find why it failed before you replace a fuse.</li><li>Run it through a full start and stop. Write it up.</li></ol></div>
<div class="pro"><h2>Ready for real machines?</h2><p style="font-size:12pt">Motor Control Trainer Pro puts you in front of three industrial systems: a conveyor with a safety relay and PLC, a duplex lift station with a 4–20 mA level loop, and a wye-delta air compressor. 40 faults, a live PLC view and gauges that move.</p><p class="mute" style="color:#c9cdd1">Find it at the link on the free trainer.</p></div>
</section></body></html>`;

(async()=>{fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:1400,height:1000},deviceScaleFactor:2});await p.goto('file://'+path.join(ROOT,'index.html'));await p.waitForTimeout(500);
 const img={};img.atl=(await (await p.$('#sch')).screenshot()).toString('base64');
 const fi=F.findIndex(f=>f.fr);await p.selectOption('#pick',{index:fi});await p.waitForTimeout(400);img.fr=(await (await p.$('#sch')).screenshot()).toString('base64');
 const doc=await b.newPage();await doc.setContent(html(img),{waitUntil:'networkidle'});await doc.evaluate(()=>document.fonts.ready);
 await doc.pdf({path:path.join(OUT,'study-guide.pdf'),format:'Letter',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font:8px Barlow,sans-serif;color:#777;width:100%;padding:0 0.65in;display:flex;justify-content:space-between"><span>Motor control troubleshooting study guide</span><span><span class="pageNumber"></span></span></div>'});
 await b.close();console.log('guide/study-guide.pdf',F.length,'work orders')})();
