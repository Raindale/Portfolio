// Load AFTER script.js. Card alignment, popup behavior and certificate gallery.
(()=>{
// ADD A CERTIFICATE: save images/certN.jpg, then add one line:
// [N, title, organization, "YYYY-MM-DD" (or ""), "Category|Another category", description]
const CN="Cloud & Networking",TC="Technical Certifications",PD="Programming & Development",CY="Cybersecurity",SW="Seminars & Webinars",WT="Workshops & Training",CISCO="Cisco Networking Academy",OL="Cisco Networking Academy / OLFU",CCS="OLFU College of Computer Studies";
const CERTS=[
[1,"CCNA: Introduction to Networks",CISCO,"2025-12-18",CN+"|"+TC,"Switch and router configuration, IPv4/IPv6 addressing and small network troubleshooting."],
[2,"Exam Prep Plan Overview: AWS Certified Cloud Practitioner","AWS Training & Certification","2026-03-21",CN+"|"+WT,"Exam preparation training. This is not the AWS certification."],
[3,"Introduction to Cybersecurity",CISCO,"2025-09-23",CY+"|"+TC,"Online safety, common threats and how to protect against them."],
[4,"Data Science Essentials with Python",CISCO,"2026-02-24",PD+"|"+TC,""],
[5,"Digital Awareness",CISCO,"2026-04-04",WT,""],
[6,"Introduction to Modern AI",OL,"2026-12-18",TC,""],
[7,"Core Generative AI Skills",OL,"2026-12-18",TC,""],
[8,"Build your Resume with AI",OL,"2026-12-20",WT,""],
[9,"Awareness-Raising Campaign on AI through Hour of Code","AI Ready ASEAN / Break The Fake Movement","2026-02-07",WT,"A 1.5-hour online session."],
[10,"CCS Computing Convention 2026: AI Horizons",CCS,"2026-11-26",SW,"Held in Baguio City."],
[11,"Pretty Isn’t Enough: Why Good-Looking Software Fails Without UX Research",CCS,"2026-10-10",SW,""],
[12,"Evil Doppelgängers: White Lies and Unethical Use of Deepfakes",CCS,"2026-09-11",SW,""],
[13,"IT Careers in the AI Era",CCS,"2026-09-05",SW,""],
[14,"Unlocking GoHighLevel: Essential Tools for CRM Success",CCS,"2024-10-26",SW,"Webinar on customer relationship management tools."],
[15,"Design 101: UI/UX Design using Figma","Gordon College CCS (Team Innovatica)","2023-10-14",SW,""],
[16,"AI Learning Modules (12 hours)","AI Ready ASEAN, ASEAN Foundation","2026-02-08",PD+"|"+WT,"All 15 youth modules, including AI ethics, data privacy, prompting and simple AI tools."],
[17,"How to Grow Your Career with IT Certifications","Tech Academy","2026-10-03",SW,"A 90-minute live online webinar."],
[18,"Open-Source Software Development: What It Is, How It Works, and How to Take Part",CCS,"2026-10-17",SW+"|"+PD,""],
[19,"The Hour of A.I.","Code.org","",WT,"Basic concepts of artificial intelligence."]
];
const css=document.createElement("style");css.textContent=`
#cards .card{display:flex;flex-direction:column}#cards .card>.row{margin-top:auto;padding-top:12px;margin-bottom:0}
html:has(dialog[open]){overflow:hidden}
#modal[open]{display:flex;flex-direction:column;padding:0;overflow:hidden;max-height:90vh;max-height:90dvh}
#modal .close{float:none;align-self:flex-end;flex:none;margin:10px;background:var(--accent);color:var(--on);border-color:var(--accent);font-weight:600}
#body{overflow:auto;min-height:0;padding:0 22px 22px;overscroll-behavior:contain}
#body img{width:100%;height:auto;max-height:65vh;aspect-ratio:auto;object-fit:contain}
#certs{max-width:1400px}
.group{font-size:clamp(1.3rem,3vw,1.9rem);margin:40px 0 20px;padding-bottom:10px;border-bottom:1px solid var(--line)}
.certgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:32px 24px}
#certList .cert{display:flex;flex-direction:column;justify-content:flex-start;gap:4px;text-align:left;padding:0;border:0;background:none}
.cert span{display:block;aspect-ratio:7/5;background:#fff;border:1px solid var(--line);border-radius:6px;padding:6px;margin-bottom:10px;transition:transform .2s,border-color .2s}
.cert img{width:100%;height:100%;object-fit:contain}
.cert:hover span{transform:translateY(-4px);border-color:var(--accent)}
.cert strong{font:600 1.15rem/1.3 "Bricolage Grotesque",sans-serif}.cert em{font-style:normal}.cert small{font-size:.9rem;color:var(--accent)}
#modal.certview{width:min(1100px,96vw);max-height:96dvh}#modal.certview #body img{max-height:72vh}#modal.certview #body img{cursor:zoom-in}#modal.certview #body img.zoom{width:1600px;max-width:none;max-height:none;cursor:zoom-out}`;
document.head.append(css);
const q=s=>document.querySelector(s),m=q("#modal"),body=q("#body"),list=q("#certList");
const when=(d,day)=>d?new Date(d+"T00:00").toLocaleDateString("en-US",{month:"long",year:"numeric",...(day&&{day:"numeric"})}):"Date not stated";
q("#certs h2").textContent="Certifications & Achievements";
list.insertAdjacentHTML("beforebegin",`<p>Select a certificate to view it larger.</p>`);
q("#certs h2").textContent="Certificates";
// TO MOVE A CERTIFICATE: move its number to another group
const GROUPS=[["Course Certificates",[1,2,3,4,5,6,7,16]],["Webinars and Seminars Attended",[9,10,11,12,13,14,15,17,18]],["Other Training",[8,19]]];
const get=n=>CERTS.find(c=>c[0]==n),newest=a=>[...a].sort((x,y)=>get(y)[3].localeCompare(get(x)[3])),order=[];
list.className="";
list.innerHTML=GROUPS.map(([name,ids])=>{const sorted=newest(ids);order.push(...sorted);return `<h3 class="group">${name}</h3><div class="certgrid">${sorted.map(n=>{const [,t,o,d]=get(n);return `<button class="cert" data-c="${n}"><span><img src="images/cert${n}.jpg" alt="" loading="lazy"></span><strong>${t}</strong><em>${o}</em><small>${when(d)}</small></button>`}).join("")}</div>`}).join("");
let at=0;
function show(k){at=(k+order.length)%order.length;const [n,t,o,d,,info]=get(order[at]);
body.innerHTML=`<img src="images/cert${n}.jpg" alt="${t} certificate"><h2>${t}</h2><p>${o}<br>${when(d,true)}</p>${info?`<p>${info}</p>`:""}<p class="row"><button data-step="-1">Previous</button><button data-step="1">Next</button><a class="btn" href="images/cert${n}.jpg" target="_blank">Open full size</a></p>`}
list.onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;m.classList.add("certview");show(order.indexOf(+b.dataset.c));m.showModal()};
body.addEventListener("click",e=>{const step=e.target.dataset.step;if(step)show(at+ +step)});
// click the large image to zoom in, click again to fit
body.addEventListener("click",e=>{if(e.target.tagName=="IMG"&&m.classList.contains("certview"))e.target.classList.toggle("zoom")});
document.addEventListener("keydown",e=>{if(m.open&&m.classList.contains("certview")){if(e.key=="ArrowRight")show(at+1);if(e.key=="ArrowLeft")show(at-1)}});
m.addEventListener("close",()=>m.classList.remove("certview"));
new MutationObserver(()=>body.scrollTop=0).observe(body,{childList:true});
// close only when the press and release are both outside the popup box
const out=e=>{const r=m.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
let down=false;m.addEventListener("pointerdown",e=>down=out(e));m.addEventListener("click",e=>{if(down&&out(e))m.close();down=false});
// "Ask about me": close on outside click or Escape
const panel=q("#panel");
document.addEventListener("pointerup",e=>{if(!e.target.closest("#bot"))panel.hidden=true});
document.addEventListener("keydown",e=>{if(e.key=="Escape")panel.hidden=true});
})();
