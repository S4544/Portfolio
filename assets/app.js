(function(){
"use strict";
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const toast=(message)=>{const el=$("#toast");if(!el)return;el.textContent=message;el.classList.add("show");clearTimeout(window.__skToast);window.__skToast=setTimeout(()=>el.classList.remove("show"),2300);};
const safeText=(value)=>String(value||"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const nearbitesOptionalImage=document.querySelector(".nearbites-screenshot");
if(nearbitesOptionalImage){
  const optionalSource=nearbitesOptionalImage.dataset.optionalSrc;
  fetch(optionalSource,{method:"HEAD",cache:"no-store"}).then(response=>{
    if(response.ok){
      nearbitesOptionalImage.src=optionalSource;
      nearbitesOptionalImage.hidden=false;
    }
  }).catch(()=>{});
}
$("#year").textContent=new Date().getFullYear();
function updateClock(){const d=new Date();$("#localClock").textContent=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(d);}
updateClock();setInterval(updateClock,1000);
const root=document.documentElement;
$("#themeToggle").addEventListener("click",()=>{const next=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=next;localStorage.setItem("sk-theme",next);toast(next==="light"?"Light theme enabled":"Dark theme enabled");});
const menuToggle=$("#menuToggle"),mobileNav=$("#mobileNav");
menuToggle.addEventListener("click",()=>{const open=mobileNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
$$(".mobile-nav a").forEach(a=>a.addEventListener("click",()=>{mobileNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
const sections=["work","stack","journey","contact"].map(id=>document.getElementById(id));
if("IntersectionObserver" in window){const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$(".desktop-nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));}}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(s=>s&&obs.observe(s));}
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;$("#readingProgress").style.width=(max>0?window.scrollY/max*100:0)+"%";},{passive:true});

const projectData={
bizflow:{
 title:"BizFlow",kicker:"CASE STUDY / 01 · BUSINESS SOFTWARE",
 problem:"Small service businesses often manage customers, work orders, staff activity, job evidence and payments across disconnected tools, making operations and financial accountability difficult to follow.",
 role:"Product architecture and full-stack implementation across customer management, work orders, Job Passport activity history, MoneyGuard payment and cash tracking, staff permissions, operational alerts and Gemini-assisted workflows.",
 stack:["Next.js","React","TypeScript","PostgreSQL","Prisma","Supabase","Google Gemini"],
 keyDecisions:[
  "Keep the six business workflows within one modular application and a shared tenant-aware data model.",
  "Enforce organization scoping and role permissions in server-side and database layers.",
  "Use integer paise for money calculations and require a human to approve AI-assisted changes."
 ],
 result:"A multi-tenant SaaS implementation with documented PostgreSQL row-level security and operational modules. // TODO(swapnil): verify current table, policy and test counts before publishing.",
 outcome:"TODO(swapnil): add active testers, businesses onboarded or features shipped.",
 links:{repo:null,live:"https://bizflow-kappa-sable.vercel.app/"},
 screenshots:[{src:"./assets/bizflow-site.jpg",alt:"BizFlow business operations website with service workflow overview",width:800,height:450}]
},
spark:{
 title:"Spark",kicker:"CASE STUDY / 02 · FULL-STACK APPLICATION",
 problem:"People looking to meet nearby users need a straightforward way to create a profile, discover others, form mutual matches and continue conversations safely.",
 role:"Full-stack implementation across onboarding, email verification, password recovery, GPS-based discovery, matching, messaging and supporting admin and safety workflows.",
 stack:["React","TypeScript","Node.js","Express","PostgreSQL","Supabase"],
 keyDecisions:[
  "Build account onboarding and recovery flows around verified email and securely handled credentials.",
  "Use location-aware discovery and matching to keep the main experience focused on nearby profiles.",
  "Add rate limits, account lockout and photo validation around sensitive user actions."
 ],
 result:"A deployed web application with account, discovery and messaging routes. // TODO(swapnil): verify current production sign-in, matching and chat flows before publishing.",
 outcome:"TODO(swapnil): add testers, successful matches or features shipped.",
 links:{repo:"https://github.com/S4544/spark-dating",live:"https://spark-dating-o2g1eyawa-s4544s-projects.vercel.app/"},
 screenshots:[{src:"./assets/spark-login.jpg",alt:"Spark dating app sign-in screen",width:320,height:200}]
},
nearbites:{
 title:"NearBites",kicker:"CASE STUDY / 03 · DIPLOMA CAPSTONE · TEAM OF 4",
 problem:"Students need a simple way to discover nearby messes and food vendors, while local vendors need a clear channel to present their offerings to nearby customers.",
 role:"Built the native Java Android student application and nearby market discovery as part of a four-member Diploma Computer Engineering capstone team at Government Polytechnic Pune.",
 stack:["Java","Android","React","Node.js","Express","Supabase"],
 keyDecisions:[
  "Keep the student-facing experience native to Android using Java.",
  "Support configurable nearby discovery with distance filters rather than building a food-delivery workflow.",
  "Connect the student app to a shared backend alongside a separate React vendor dashboard."
 ],
 result:"A four-member academic capstone focused on local food discovery and vendor visibility. // TODO(swapnil): add verified demo, tester or feature counts.",
 outcome:"TODO(swapnil): add student testers, vendors onboarded or features shipped.",
 links:{repo:null,live:null},
 screenshots:[]
},
courseportal:{
 title:"CoursePortal",kicker:"CASE STUDY / 04 · E-LEARNING WEBSITE",
 problem:"Learners need a clear starting point for browsing courses and instructor information and reaching the student sign-in experience.",
 role:"Built the website interface and its course discovery, instructor information and student sign-in navigation.",
 stack:["HTML","CSS","JavaScript"],
 keyDecisions:[
  "Make course discovery the primary entry point from the home page.",
  "Give instructor information a clear place in the site navigation.",
  "Keep the implementation lightweight with standard HTML, CSS and JavaScript."
 ],
 result:"A live e-learning website with course discovery, instructor information and student sign-in UI. // TODO(swapnil): verify all linked course and sign-in routes.",
 outcome:"TODO(swapnil): add courses listed, users/testers or features shipped.",
 links:{repo:"https://github.com/S4544/E-learnplatform",live:"https://s4544.github.io/E-learnplatform/"},
 screenshots:[{src:"./assets/courseportal-site.jpg",alt:"CoursePortal e-learning website showing course discovery and instructor information",width:1200,height:760}]
}
};
Object.entries(projectData).forEach(([id,project])=>{
  const outcome=document.querySelector('[data-outcome-for="'+id+'"]');
  if(outcome&&project.outcome)outcome.textContent="Outcome: "+project.outcome;
});
const dialog=$("#projectDialog");
let lastProjectTrigger=null;
function addDialogLink(container,label,url){
  if(!url||!/^https?:\/\//i.test(url))return;
  const link=document.createElement("a");
  link.className="button button-outline";
  link.href=url;
  link.target="_blank";
  link.rel="noopener noreferrer";
  link.textContent=label+" ↗";
  container.appendChild(link);
}
function openProject(id,trigger){
  const p=projectData[id];
  if(!p)return;
  lastProjectTrigger=trigger||document.activeElement;
  $("#dialogKicker").textContent=p.kicker;
  $("#dialogTitle").textContent=p.title;
  $("#dialogProblem").textContent=p.problem;
  $("#dialogRole").textContent=p.role;
  $("#dialogResult").textContent=p.result;
  $("#dialogDecisions").replaceChildren(...p.keyDecisions.map(item=>{
    const li=document.createElement("li");li.textContent=item;return li;
  }));
  $("#dialogStack").replaceChildren(...p.stack.map(item=>{
    const tag=document.createElement("span");tag.textContent=item;return tag;
  }));
  const links=$("#dialogLinks");
  links.replaceChildren();
  addDialogLink(links,"Source code",p.links.repo);
  addDialogLink(links,"Live project",p.links.live);
  const shots=$("#dialogScreenshots");
  shots.replaceChildren();
  (p.screenshots||[]).forEach(shot=>{
    const img=document.createElement("img");
    img.src=shot.src;img.alt=shot.alt;img.width=shot.width||800;img.height=shot.height||450;
    img.loading="lazy";img.decoding="async";
    shots.appendChild(img);
  });
  shots.hidden=!shots.childElementCount;
  if(typeof dialog.showModal==="function")dialog.showModal();
  else dialog.setAttribute("open","");
  $("#dialogClose").focus();
}
document.querySelectorAll(".details-button").forEach(btn=>btn.addEventListener("click",()=>openProject(btn.dataset.project)));
$("#dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener("cancel",e=>{e.preventDefault();dialog.close();});
dialog.addEventListener("close",()=>{
  if(lastProjectTrigger&&lastProjectTrigger.isConnected)lastProjectTrigger.focus();
  lastProjectTrigger=null;
});
dialog.addEventListener("keydown",e=>{
  if(e.key!=="Tab")return;
  const items=[...dialog.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>!el.hidden&&el.getClientRects().length);
  if(!items.length){e.preventDefault();$("#dialogClose").focus();return;}
  const first=items[0],last=items[items.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
const projectCards=$$(".project-card"),filterButtons=$$(".filter-button"),projectSearch=$("#projectSearch");
let activeFilter="all";
function filterProjects(){const q=projectSearch.value.trim().toLowerCase();let visible=0;projectCards.forEach(card=>{const categories=card.dataset.category.split(" ");const matchesFilter=activeFilter==="all"||categories.includes(activeFilter);const matchesQuery=!q||card.dataset.search.includes(q)||card.textContent.toLowerCase().includes(q);const show=matchesFilter&&matchesQuery;card.hidden=!show;if(show)visible++;});$("#noResults").hidden=visible>0;}
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;filterButtons.forEach(b=>{const active=b===btn;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});filterProjects();}));
projectSearch.addEventListener("input",filterProjects);
if(!reduceMotion&&window.matchMedia("(hover:hover) and (pointer:fine)").matches){projectCards.forEach(card=>{card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform="perspective(900px) rotateX("+(-y*2.5)+"deg) rotateY("+(x*3)+"deg) translateY(-2px)";});card.addEventListener("pointerleave",()=>card.style.transform="");});}

const skillData=[
{name:"JavaScript",group:"frontend",detail:"Core language"},{name:"TypeScript",group:"frontend",detail:"Typed application code"},{name:"React",group:"frontend",detail:"Component-based UI"},{name:"Next.js",group:"frontend",detail:"Full-stack React framework"},{name:"HTML5",group:"frontend",detail:"Semantic interfaces"},{name:"CSS3",group:"frontend",detail:"Responsive styling"},{name:"Tailwind CSS",group:"frontend",detail:"Utility-first UI"},
{name:"Node.js",group:"backend",detail:"Server-side JavaScript"},{name:"Express.js",group:"backend",detail:"REST API development"},{name:"REST APIs",group:"backend",detail:"API integration"},{name:"Python",group:"backend",detail:"Scripting and fundamentals"},{name:"Java",group:"backend",detail:"OOP and Android"},{name:"C",group:"backend",detail:"Programming fundamentals"},
{name:"Android Studio",group:"mobile",detail:"Native Android workspace"},{name:"Android UI",group:"mobile",detail:"Java and XML"},{name:"QR workflows",group:"mobile",detail:"Scan and session logic"},
{name:"PostgreSQL",group:"data",detail:"Relational database"},{name:"Supabase",group:"data",detail:"Auth, database and storage"},{name:"Prisma",group:"data",detail:"Database ORM"},{name:"SQLite",group:"data",detail:"Local development database"},{name:"Git & GitHub",group:"data",detail:"Version control"},{name:"Vitest",group:"data",detail:"Automated testing"},{name:"Vercel / Render",group:"data",detail:"Deployment"}
];
function renderSkills(group){const items=group==="all"?skillData:skillData.filter(s=>s.group===group);$("#skillList").innerHTML=items.map((s,i)=>'<div class="skill-chip" style="animation-delay:'+(i*25)+'ms"><b>'+safeText(s.name)+'</b><span>'+safeText(s.detail)+'</span></div>').join("");$("#skillCount").textContent=items.length+" technologies";$$(".stack-tab").forEach(b=>{const active=b.dataset.skill===group;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});}
$$(".stack-tab").forEach(btn=>btn.addEventListener("click",()=>renderSkills(btn.dataset.skill)));
renderSkills("all");

const terminalInput=$("#terminalInput"),terminalResponse=$("#terminalResponse");
const commands={
help:"Available commands: about · projects · skills · contact · github · clear",
about:"I'm Swapnil Kharabe — a Diploma Computer Engineering student and software developer based in Pune.",
projects:"Featured work: BizFlow (business SaaS), Spark (full-stack social app), NearBites (Android capstone), SmartAttend (attendance prototype).",
skills:"JavaScript · TypeScript · React · Next.js · Node.js · Express · Java · Android · PostgreSQL · Supabase.",
contact:"Email: swapnilkharabe8@gmail.com · LinkedIn: linkedin.com/in/swapnil-kharabe-70b8a0264",
github:"Opening github.com/S4544 in a new tab."
};
function runCommand(raw){const cmd=raw.trim().toLowerCase();if(!cmd)return;if(cmd==="clear"){terminalResponse.textContent="Terminal cleared. Type help to see available commands.";terminalInput.value="";return;}if(cmd==="github"){terminalResponse.textContent=commands.github;window.open("https://github.com/S4544","_blank","noopener");return;}if(cmd==="projects"){terminalResponse.innerHTML=safeText(commands.projects)+' <button class="inline-command" data-jump="work" type="button">view work ↗</button>';return;}if(cmd==="contact"){terminalResponse.innerHTML=safeText(commands.contact)+' <button class="inline-command" data-jump="contact" type="button">connect ↗</button>';return;}terminalResponse.textContent=commands[cmd]||'Command not found: "'+cmd+'". Type help to list commands.';}
terminalInput.addEventListener("keydown",e=>{if(e.key==="Enter"){runCommand(terminalInput.value);terminalInput.value="";}});
$("#terminalClear").addEventListener("click",()=>runCommand("clear"));
$$(".inline-command[data-command]").forEach(b=>b.addEventListener("click",()=>runCommand(b.dataset.command)));
terminalResponse.addEventListener("click",e=>{const b=e.target.closest("[data-jump]");if(b){document.getElementById(b.dataset.jump).scrollIntoView({behavior:reduceMotion?"auto":"smooth"});}});

const certificationData=[
  {
    title:"Responsible AI for Developers",
    detail:"Fairness & Bias · Google · Oct 2026",
    verifyUrl:null // TODO(swapnil): add the direct Google credential verification URL.
  },
  {
    title:"MLOps with Agent Platform",
    detail:"Model Evaluation · Google · Oct 2026",
    verifyUrl:null // TODO(swapnil): add the direct Google credential verification URL.
  }
];
function renderCertifications(){
  const container=$("#certificationList");
  if(!container)return;
  container.replaceChildren();
  certificationData.forEach(cert=>{
    const validUrl=typeof cert.verifyUrl==="string"&&/^https?:\/\//i.test(cert.verifyUrl);
    const card=document.createElement(validUrl?"a":"div");
    card.className="cert-card";
    if(validUrl){
      card.href=cert.verifyUrl;
      card.target="_blank";
      card.rel="noopener noreferrer";
      card.setAttribute("aria-label","Verify "+cert.title+" in a new tab");
    }
    const icon=document.createElement("span");
    icon.className="cert-icon";
    icon.textContent="G";
    const copy=document.createElement("div");
    const title=document.createElement("b");
    title.textContent=cert.title;
    const detail=document.createElement("small");
    detail.textContent=cert.detail+(validUrl?"":" · Verification URL TODO");
    copy.append(title,detail);
    card.append(icon,copy);
    if(validUrl){
      const arrow=document.createElement("span");
      arrow.className="cert-arrow";
      arrow.textContent="↗";
      card.appendChild(arrow);
    }
    container.appendChild(card);
  });
}
renderCertifications();

const GITHUB_CACHE_KEY="sk-github-stats-v1";
const GITHUB_CACHE_TTL=60*60*1000;
// Last verified baseline from the public GitHub profile; update as the profile grows.
const GITHUB_FALLBACK={repos:19,followers:0,following:0}; // TODO(swapnil): refresh baseline stats occasionally.
function renderGithubStats(data,source){
  $("#repoCount").textContent=Number(data.repos).toLocaleString("en-IN");
  $("#followerCount").textContent=Number(data.followers).toLocaleString("en-IN");
  $("#followingCount").textContent=Number(data.following).toLocaleString("en-IN");
  const stats=$("#githubStats");
  stats.setAttribute("aria-busy","false");
  stats.dataset.statsSource=source;
}
function readGithubCache(){
  try{
    const saved=JSON.parse(localStorage.getItem(GITHUB_CACHE_KEY)||"null");
    if(!saved||!saved.data||Date.now()-saved.savedAt>GITHUB_CACHE_TTL)return null;
    const values=saved.data;
    if(!["repos","followers","following"].every(key=>Number.isFinite(values[key])&&values[key]>=0))return null;
    return values;
  }catch(error){return null;}
}
async function loadGithub(){
  const cached=readGithubCache();
  if(cached)renderGithubStats(cached,"cache");
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),5000);
  try{
    const response=await fetch("https://api.github.com/users/S4544",{
      headers:{Accept:"application/vnd.github+json"},
      signal:controller.signal
    });
    if(!response.ok)throw new Error("GitHub profile unavailable");
    const profile=await response.json();
    const data={
      repos:Number(profile.public_repos),
      followers:Number(profile.followers),
      following:Number(profile.following)
    };
    if(!Object.values(data).every(value=>Number.isFinite(value)&&value>=0))throw new Error("Invalid GitHub profile response");
    renderGithubStats(data,"live");
    try{localStorage.setItem(GITHUB_CACHE_KEY,JSON.stringify({data,savedAt:Date.now()}));}catch(error){}
  }catch(error){
    if(!cached)renderGithubStats(GITHUB_FALLBACK,"fallback");
  }finally{
    clearTimeout(timeout);
  }
}
loadGithub();

$("#copyEmail").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("swapnilkharabe8@gmail.com");toast("Email address copied");}catch(e){window.location.href="mailto:swapnilkharabe8@gmail.com";}});
const contactForm=$("#contactForm");
if(contactForm){
  const contactStatus=$("#formStatus");
  const contactFallback=$("#formFallback");
  const sendButton=contactForm.querySelector('button[type="submit"]');
  const sendLabel=contactForm.querySelector(".button-label");
  contactForm.addEventListener("submit",async event=>{
    event.preventDefault();
    contactStatus.textContent="";
    contactStatus.className="form-status";
    contactFallback.hidden=true;
    if(!contactForm.checkValidity()){contactForm.reportValidity();return;}
    const payload={
      name:$("#contactName").value.trim(),
      email:$("#contactEmail").value.trim(),
      topic:$("#contactTopic").value,
      message:$("#contactMessage").value.trim(),
      website:$("#contactWebsite").value
    };
    if(payload.message.length<10||payload.message.length>2000){
      contactStatus.textContent="Please enter a message between 10 and 2,000 characters.";
      contactStatus.classList.add("is-error");
      return;
    }
    sendButton.disabled=true;
    sendButton.setAttribute("aria-busy","true");
    sendButton.classList.add("is-sending");
    sendLabel.textContent="Sending…";
    try{
      const response=await fetch("/api/contact",{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify(payload)
      });
      const result=await response.json().catch(()=>({}));
      if(!response.ok||!result.ok)throw new Error(result.error||"Unable to send your message right now.");
      contactStatus.textContent="Thanks — your message has been sent. I’ll get back to you soon.";
      contactStatus.classList.add("is-success");
      contactForm.reset();
    }catch(error){
      contactStatus.textContent="Your message could not be sent. Please try again or use the direct email link below.";
      contactStatus.classList.add("is-error");
      contactFallback.hidden=false;
    }finally{
      sendButton.disabled=false;
      sendButton.removeAttribute("aria-busy");
      sendButton.classList.remove("is-sending");
      sendLabel.textContent="Send message";
    }
  });
}

const commandDialog=$("#commandDialog"),commandSearch=$("#commandSearch"),commandResults=$("#commandResults");
const commandItems=[
{title:"Selected work",detail:"Go to project explorer",href:"#work"},
{title:"Technology stack",detail:"Explore engineering tools",href:"#stack"},
{title:"Background & education",detail:"See the timeline",href:"#journey"},
{title:"Contact Swapnil",detail:"Send a message",href:"#contact"},
{title:"Printable résumé",detail:"Open résumé and save as PDF",href:"./resume.html"},
{title:"GitHub profile",detail:"Open public repositories",href:"https://github.com/S4544"}
];
let commandIndex=0;
function drawCommands(q){const filtered=commandItems.filter(i=>(i.title+" "+i.detail).toLowerCase().includes(q.toLowerCase()));commandResults.innerHTML=filtered.length?filtered.map((i,n)=>'<button class="command-result '+(n===commandIndex?"active":"")+'" data-href="'+safeText(i.href)+'" type="button"><span><b>'+safeText(i.title)+'</b><small>'+safeText(i.detail)+'</small></span><span>↗</span></button>').join(""):'<p style="padding:12px;color:var(--muted);font-size:11px">No matching destination.</p>';}
function showCommand(){commandIndex=0;commandSearch.value="";drawCommands("");if(typeof commandDialog.showModal==="function")commandDialog.showModal();else commandDialog.setAttribute("open","");commandSearch.focus();}
function openCommandTarget(href){if(!href)return;commandDialog.close();if(href.startsWith("#"))document.querySelector(href).scrollIntoView({behavior:"smooth"});else window.open(href,"_blank","noopener");}
commandResults.addEventListener("click",e=>{const b=e.target.closest("[data-href]");if(b)openCommandTarget(b.dataset.href);});
commandSearch.addEventListener("input",()=>{commandIndex=0;drawCommands(commandSearch.value);});
commandSearch.addEventListener("keydown",e=>{const items=$$(".command-result");if(e.key==="ArrowDown"){e.preventDefault();commandIndex=Math.min(commandIndex+1,items.length-1);drawCommands(commandSearch.value);}if(e.key==="ArrowUp"){e.preventDefault();commandIndex=Math.max(0,commandIndex-1);drawCommands(commandSearch.value);}if(e.key==="Enter"&&items[commandIndex])openCommandTarget(items[commandIndex].dataset.href);});
commandDialog.addEventListener("click",e=>{if(e.target===commandDialog)commandDialog.close();});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();showCommand();}if(e.key==="Escape"){if(commandDialog.open)commandDialog.close();}if(e.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)&&!dialog.open){e.preventDefault();showCommand();}});
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();