// EDIT THESE
const CONFIG={github:"Raindale",linkedin:"",web3formsKey:""};
// PASTE YOUR REPO LINKS BETWEEN THE QUOTES (blank = opens your GitHub profile)
const REPOS={
"GreenPoints":"https://github.com/Raindale/CEMO-capstone",
"Payroll and Attendance Monitoring":"https://github.com/Raindale/jslopez-payroll",
"Don Felix Ordering and Inventory":"https://github.com/Raindale/don-felix-pos",
"K&K SweetTreats":"https://github.com/Raindale/k-k-website",
"Crave and Bake":"https://github.com/Raindale/CravebakebyNisa",
"Linux Server Administration Labs":""
};
const gh=p=>`<a class="btn" href="${REPOS[p[0]]||"https://github.com/"+CONFIG.github}" target="_blank" rel="noopener">GitHub</a>`;
const $=s=>document.querySelector(s), list=a=>"<ul>"+a.map(x=>`<li>${x}</li>`).join("")+"</ul>";
const skills={"Cloud":"AWS Cloud Practitioner fundamentals (studying),Firebase,Firestore","Networking":"CCNA: Introduction to Networks,Switch and router configuration,IPv4 and IPv6 addressing,Network troubleshooting","Systems":"Ubuntu Linux,Apache,HTTPS configuration,MariaDB,SSH,VirtualBox","Development":"Java,Kotlin,Python,PHP,HTML,CSS,JavaScript,C++,JDBC,MySQL,Oracle Database,GitHub,Hostinger","Hardware and IoT":"Arduino IDE,ESP32,Raspberry Pi 4B,TensorFlow Lite,Servo and DC motor control,Relay modules,IR sensors,Ultrasonic sensors,HX711 load cell,TFT display,Power wiring,Soldering","Security":"Cybersecurity fundamentals,OpenSSL,Hashing,AES encryption"};
// name, categories, summary, tech, features, image
const projects=[
["GreenPoints","AI and IoT,Android,Web,Database","Capstone (team of 4): a recycling bin and rewards platform for CEMO, Marikina.","Kotlin, Android Studio, Raspberry Pi 4B, ESP32, TensorFlow Lite, Firebase/Firestore, HTML, CSS, JavaScript, QR codes",["AI-assisted item classification on the Raspberry Pi","ESP32 sorting","QR-based reward points","Android app and web admin panel"]],
["Payroll and Attendance Monitoring","Desktop,Database","Group project built for J.S. Lopez Consultant.","Java, MySQL, JDBC",["Attendance monitoring","Payroll and overtime computation","SSS, PhilHealth and HDMF deductions","Allowances and cash advances"]],
["Don Felix Ordering and Inventory","Desktop,Database","Group project: point of sale for a fictional restaurant.","Java Swing, Oracle, JDBC",["Categorized menu","Order management","Cash checkout and change","Receipts"]],
["K&K SweetTreats","Web","Website for a cake and pastry business.","HTML, CSS",["Home, about and product catalog","Login page layout","Custom cake inquiry form","Mobile-friendly menu"]],
["Crave and Bake","Web,Database","Online cake ordering system, hosted on Hostinger.","PHP, MySQL, JavaScript, HTML, CSS, PHPMailer",["Registration with email OTP","Password reset","Cart, GCash or cash on delivery","Order summary","Admin products and sales reports"],"assets/crave.jpg"],
/* ["Linux Server Administration Labs","Cloud and Infrastructure,Database","2026 coursework case study on an Ubuntu Server virtual machine.","Ubuntu Server, Apache, MariaDB, PHP, HTTPS, OpenSSL",["Apache with HTTPS","MariaDB with AES encryption at rest","PHP connected to MariaDB over HTTPS"]] */
];
const flow='<figure class="stack"><div>Browser</div><i>HTTPS</i><div>Apache on Ubuntu Server</div><i>PHP</i><div>MariaDB, AES encrypted at rest</div></figure>';
// IMAGES: save your files in the "images" folder using these exact names
const PICS={"GreenPoints":"images/greenpoints.jpg","Payroll and Attendance Monitoring":"images/payroll.jpg","Don Felix Ordering and Inventory":"images/donfelix.jpg","K&K SweetTreats":"images/kk.png","Crave and Bake":"images/crave.png"};
const img=(src,alt,text,style="")=>`<img class="shot" src="${src}" alt="${alt}" style="${style}" onerror="this.outerHTML='<div class=shot>${text}</div>'">`;
const shot=p=>p[0]=="Linux Server Administration Labs"?flow:img(PICS[p[0]],p[0]+" screenshot","Screenshot coming soon");
function chips(el,names,fn){$(el).innerHTML=names.map(n=>`<button>${n}</button>`).join("");const b=[...$(el).children];b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.classList.toggle("on",x==y));fn(x.textContent)});b[0].click()}
chips("#tabs",Object.keys(skills),k=>$("#skillList").innerHTML=skills[k].split(",").map(s=>`<li>${s}</li>`).join(""));
chips("#filters",["All",/* "Cloud and Infrastructure", */"Web","Desktop","Android","AI and IoT","Database"],f=>{$("#cards").innerHTML=projects.map((p,i)=>f=="All"||p[1].split(",").includes(f)?`<article class="card ${i?"":"feature"}">${shot(p)}<h3>${p[0]}</h3><p>${p[2]}</p><p>${p[3]}</p><p class="row">${gh(p)}<button data-p="${i}">Read case study</button></p></article>`:"").join("")});
// CASE STUDIES: [My role, Technical challenges, Solutions, Results and learning]
const CASES={
"GreenPoints":["Hardware Developer.","Some components were defective or broke, especially during soldering. Building the large plywood case and transporting it to school were also difficult.","I tested parts one by one and replaced faulty ones. We used a local TensorFlow Lite classifier on a Raspberry Pi so it no longer needed a cloud API.","We built a prototype that sorts paper, plastic and metal. I learned to test each part before assembly and to plan for portability."],
"Payroll and Attendance Monitoring":["Backend Developer.","We had database problems in our Java system, and the user interface was plain.","We checked the JDBC connection, tables and queries, and improved the screen layout.","The system automates attendance and payroll. I learned to plan the database before coding."],
"Don Felix Ordering and Inventory":["Backend Developer.","Adding and removing menu items, and changing prices.","We stored menu items and prices in the database for easier updates.","We delivered a working point-of-sale app. I learned not to hardcode data that changes often."],
"K&K SweetTreats":["Team Leader.","Keeping the pages consistent.","We used a shared style across the pages.","A static, UI-only website that our group hand-coded without AI. I learned to coordinate tasks as a team."],
"Crave and Bake":["Team Leader.","Security was the main problem.","We added email OTP verification, password hashing and protected admin pages.","We delivered an online ordering system hosted on Hostinger. I learned to plan security from the start."]
};
function open(html){$("#body").innerHTML=html;$("#modal").showModal()}
document.addEventListener("click",e=>{const i=e.target.dataset.p;if(i){const p=projects[i];open(`${shot(p)}<h2>${p[0]}</h2><p>${p[2]}</p><p>${gh(p)}</p><h3>Technologies</h3><p>${p[3]}</p><h3>Main features</h3>${list(p[4])}`+["My role","Technical challenges","Solutions","Results and learning"].map((h,k)=>`<h3>${h}</h3><p>${CASES[p[0]][k]}</p>`).join(""))}
if("resume"in e.target.dataset)open('<h2>Resume</h2><p><a href="assets/resume.pdf" target="_blank">Open the PDF in a new tab</a></p><iframe src="assets/resume.pdf" title="Resume"></iframe>')});
$(".close").onclick=()=>$("#modal").close();
$("#certList").innerHTML=[["CCNA: Introduction to Networks","Cisco Networking Academy","Dec 2025"],["Exam Prep Plan Overview: AWS Certified Cloud Practitioner (CLF-C02). Training, not an AWS certification","AWS Training & Certification","Mar 2026"],["Introduction to Cybersecurity","Cisco Networking Academy","Sep 2025"],["Data Science Essentials with Python","Cisco Networking Academy","Feb 2026"],["Introduction to Modern AI and Core Generative AI Skills","Cisco Networking Academy","Dec 2026"],["Digital Awareness","Cisco Networking Academy","Apr 2026"],["AI learning modules (12 hours), AI Ready ASEAN","ASEAN Foundation","Feb 2026"]].map((c,i)=>`<article class="card">${img(`images/cert${i+1}.jpg`,"Certificate "+(i+1),"Certificate image","object-fit:contain")}<h3>${c[0]}</h3><p>${c[1]}, ${c[2]}</p></article>`).join("");
const time=[["2023 – 2027","Education","BS Information Technology, Our Lady of Fatima University, Antipolo"],["Sep 2025","Certificate","Introduction to Cybersecurity"],["Dec 2025","Certificate","CCNA: Introduction to Networks"],["Feb 2026","Certificate","Data Science Essentials with Python; AI Ready ASEAN modules"],["Mar 2026","Certificate","AWS Exam Prep Plan Overview (training)"],["Apr 2026","Certificate","Digital Awareness"],["2026","Project","GreenPoints capstone and Linux server labs"],["Sep – Oct 2026","Seminar","UX Research, IT Careers in the AI Era, Ethics of Deepfakes (OLFU)"],["Oct 2026","Seminar","Open-Source Software Development"],["Oct 2026","Seminar","How to Grow Your Career with IT Certifications (Tech Academy)"],["Nov 2026","Seminar","CCS Computing Convention 2026: AI Horizons, Baguio City"],["Dec 2026","Certificate","Introduction to Modern AI and Core Generative AI Skills"]];
chips("#tfilters",["All","Education","Project","Certificate","Seminar"],f=>$("#timeline").innerHTML=time.filter(t=>f=="All"||t[1]==f).map(t=>`<li><b>${t[0]}</b>${t[2]}</li>`).join(""));
const qa={"What are your skills?":"Networking, Ubuntu server administration, web and desktop development, databases, IoT and applied AI.","What projects have you done?":projects.map(p=>p[0]).join(", ")+".","Are you AWS certified?":"Not yet. I’m studying Cloud Practitioner fundamentals and completed an exam prep overview.","Where do you study?":"BS Information Technology at Our Lady of Fatima University, Antipolo Campus, 2023–2027.","How can I reach you?":"Email raindalecleivemarquez@gmail.com."};
chips("#qs",Object.keys(qa),q=>$("#answer").textContent=qa[q]);$("#answer").textContent="Pick a question.";$("#qs .on").classList.remove("on");
$("#ask").onclick=()=>$("#panel").hidden=!$("#panel").hidden;
const words=["Aspiring Cloud Engineer","IT Infrastructure Enthusiast","Software Developer","Networking Enthusiast"];
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){let w=0,n=0,d=1;(function type(){n+=d;$("#typed").textContent=words[w].slice(0,n);let t=d>0?80:40;if(n==words[w].length){d=-1;t=1500}else if(!n){d=1;w=(w+1)%words.length}setTimeout(type,t)})()}
function theme(t){document.documentElement.dataset.theme=t;$("#theme").textContent=t=="dark"?"Light mode":"Dark mode";try{localStorage.theme=t}catch{}}
let saved;try{saved=localStorage.theme}catch{}theme(saved||"dark");
$("#theme").onclick=()=>theme(document.documentElement.dataset.theme=="dark"?"light":"dark");
$("#menu").onclick=()=>$("#menu").setAttribute("aria-expanded",$("nav").classList.toggle("open"));
$("nav").onclick=e=>{if(e.target.tagName=="A")$("nav").classList.remove("open")};
addEventListener("scroll",()=>$("#top").hidden=scrollY<600);$("#top").onclick=()=>scrollTo(0,0);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("seen")));document.querySelectorAll("h2").forEach(h=>{h.classList.add("reveal");io.observe(h)});
$("#form").onsubmit=async e=>{e.preventDefault();const f=e.target,s=$("#status");if(!f.checkValidity()){s.textContent="Enter your name, a valid email and a message of at least 10 characters.";return}
const data=Object.fromEntries(new FormData(f));if(!CONFIG.web3formsKey){location.href=`mailto:raindalecleivemarquez@gmail.com?subject=Portfolio message from ${encodeURIComponent(data.name)}&body=${encodeURIComponent(data.message+"\n\n"+data.email)}`;s.textContent="Opening your email app to send the message.";return}
s.textContent="Sending…";try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({access_key:CONFIG.web3formsKey,...data})});if(!r.ok)throw 0;f.reset();s.textContent="Message sent."}catch{s.textContent="Message not sent. Please email me directly."}};
$("#socials").innerHTML=[["GitHub",CONFIG.github&&"https://github.com/"+CONFIG.github],["LinkedIn",CONFIG.linkedin]].filter(x=>x[1]).map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join("");
if(CONFIG.github)fetch(`https://api.github.com/users/${CONFIG.github}/repos?sort=updated&per_page=6`).then(r=>r.ok?r.json():[]).then(rs=>{if(!rs.length)return;const box=$("#repos");rs.forEach(r=>{const a=document.createElement("a");a.className="card";a.href=r.html_url;a.textContent=r.name+(r.language?", "+r.language:"");box.append(a)});$("#github").hidden=false}).catch(()=>{});
