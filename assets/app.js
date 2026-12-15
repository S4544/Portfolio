(function(){
"use strict";
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const toast=(message)=>{const el=$("#toast");if(!el)return;el.textContent=message;el.classList.add("show");clearTimeout(window.__skToast);window.__skToast=setTimeout(()=>el.classList.remove("show"),2300);};
const safeText=(value)=>String(value||"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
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
bizflow:{title:"BizFlow",kicker:"CASE STUDY / 01 · BUSINESS SOFTWARE",summary:"A multi-tenant business operations platform that brings service workflows, accountability and financial tracking into one workspace. It is designed around real day-to-day operations for repair, home-service, retail and other small businesses.",contribution:"Product architecture and full-stack implementation across customer management, work orders, Job Passport activity history, MoneyGuard payment and cash tracking, staff permissions, operational alerts, document intake and workflow-focused AI assistance.",focus:"Tenant-aware access control, role-based permissions, PostgreSQL data modelling, exact paise-based money calculations, auditability, evidence handling and testable business rules.",tech:["Next.js","React","TypeScript","Tailwind CSS","Supabase","PostgreSQL","Prisma","Google Gemini"],source:"https://github.com/S4544/Bizflow"},
spark:{title:"Spark",kicker:"CASE STUDY / 02 · FULL-STACK APPLICATION",summary:"A full-stack social discovery and dating application with account onboarding, nearby profile discovery, matching and conversations. The product combines a responsive React experience with a Node/Express service layer and PostgreSQL data.",contribution:"Built and deployed full-stack product features including email verification, password recovery, GPS-based nearby discovery, admin tools, group chat and installable PWA behaviour.",focus:"Authentication flows, secure input handling, rate limiting, account lockout, photo validation, database integration and deployment troubleshooting.",tech:["React","TypeScript","Node.js","Express","Supabase","PostgreSQL","PWA"],source:"https://github.com/S4544/spark-dating"},
nearbites:{title:"NearBites",kicker:"CASE STUDY / 03 · ACADEMIC CAPSTONE",summary:"A hyperlocal food and vendor ecosystem for students and local mess operators. The student experience helps people discover nearby vendors, view availability and manage meal-related workflows, supported by a web dashboard for vendors.",contribution:"Worked on the native Java Android student application, including student-side flows and nearby market discovery. Collaborated with a four-member capstone team at Government Polytechnic Pune.",focus:"Android UI workflows, location-aware discovery, REST API integration and coordination between a mobile app, React dashboard and shared backend.",tech:["Java","Android Studio","XML","React","Node.js","Express","Supabase","PostgreSQL"],source:""},
courseportal:{title:"CoursePortal",kicker:"CASE STUDY / 04 · E-LEARNING WEBSITE",summary:"An online learning portal that presents courses, instructors and student entry points in a single website.",contribution:"Built the website interface and its course discovery and navigation experience.",focus:"Responsive web layout, information hierarchy, navigation and frontend implementation.",tech:["HTML","CSS","JavaScript"],source:"https://github.com/S4544/E-learnplatform"}
};
const dialog=$("#projectDialog");
function openProject(id){const p=projectData[id];if(!p)return;$("#dialogKicker").textContent=p.kicker;$("#dialogTitle").textContent=p.title;$("#dialogSummary").textContent=p.summary;$("#dialogContribution").textContent=p.contribution;$("#dialogFocus").textContent=p.focus;$("#dialogTech").innerHTML=p.tech.map(x=>"<span>"+safeText(x)+"</span>").join("");const link=$("#dialogSource");if(p.source){link.href=p.source;link.hidden=false;}else{link.hidden=true;}if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");}
$$(".details-button").forEach(btn=>btn.addEventListener("click",()=>openProject(btn.dataset.project)));
$("#dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
const projectCards=$$(".project-card"),filterButtons=$$(".filter-button"),projectSearch=$("#projectSearch");
let activeFilter="all";
function filterProjects(){const q=projectSearch.value.trim().toLowerCase();let visible=0;projectCards.forEach(card=>{const categories=card.dataset.category.split(" ");const matchesFilter=activeFilter==="all"||categories.includes(activeFilter);const matchesQuery=!q||card.dataset.search.includes(q)||card.textContent.toLowerCase().includes(q);const show=matchesFilter&&matchesQuery;card.hidden=!show;if(show)visible++;});$("#noResults").hidden=visible>0;}
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;filterButtons.forEach(b=>{const active=b===btn;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});filterProjects();}));
projectSearch.addEventListener("input",filterProjects);
if(window.matchMedia("(hover:hover) and (pointer:fine)").matches){projectCards.forEach(card=>{card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform="perspective(900px) rotateX("+(-y*2.5)+"deg) rotateY("+(x*3)+"deg) translateY(-2px)";});card.addEventListener("pointerleave",()=>card.style.transform="");});}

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
terminalResponse.addEventListener("click",e=>{const b=e.target.closest("[data-jump]");if(b){document.getElementById(b.dataset.jump).scrollIntoView({behavior:"smooth"});}});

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