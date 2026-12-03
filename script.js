// ===== 1. YOUR PROJECTS: edit this list only. c = category (ml or data), f = 1 means show on Home =====
const P=[
{t:"Credit Scoring Model",c:"ml",f:1,l:"",d:"Predicts which borrowers are likely to miss payments, using the Give Me Some Credit dataset for the CodeAlpha internship.",r:["Final ROC-AUC of 0.862, up from 0.858 for the first Logistic Regression model.","The first model caught 73.6% of risky borrowers (recall 0.736), with precision 0.216 and F1 0.334.","Only about 6% of borrowers were risky, so I split the data in a way that kept this balance (stratified).","Cleaning: removed duplicate rows, fixed unrealistic ages, and capped debt ratio at 4 because larger values were noise."],s:["Python","scikit-learn","Logistic Regression","Jupyter"]},
{t:"Speech Emotion Recognition",c:"ml",f:1,l:"",d:"Listens to a short speech clip and predicts the emotion. Built in PyTorch with the RAVDESS speech dataset (1,440 audio files).",r:["Final test accuracy of 45.83% and macro F1 of 0.449 across the emotion classes.","The first version scored 38.75% accuracy and 0.364 macro F1, so the second version improved on it.","Improvements: dropout of 0.5, weight decay and class weights. Before class weights, the model never predicted neutral.","Audio was cut to 3 second clips at 16 kHz and turned into MFCC features, then passed to a CNN + LSTM.","Tested on actors the model never saw in training (actors 21 to 24), so the score is honest."],s:["Python","PyTorch","CNN + LSTM","MFCC","Librosa"]},
{t:"Bank Transaction Anomaly Detection",c:"ml",f:1,d:"Compared three models that spot unusual transactions on 2,512 records. One-Class SVM scored best with a silhouette of 0.648.",s:["Python","Isolation Forest","LOF","One-Class SVM"],l:"https://github.com/Sammydcode/Bank-Transaction-Anomaly-Detection"},
{t:"Face Recognition System (UNIBEN)",c:"ml",f:1,d:"Team project that recognises faces and serves the result through a web API.",s:["Python","FastAPI","Computer Vision"],l:"https://github.com/hivecampus/New-Face-Recognition-System-UNIBEN"},
{t:"PlotSense AI Hackathon 2025",c:"ml",d:"Project built for the PlotSense AI hackathon.",s:["Python","AI","Data Visualisation"],l:"https://github.com/Sammydcode/plotsenseai-hackathon-PSH2025-696"},
{t:"Loan Prediction",c:"ml",d:"Machine learning model that predicts whether a loan applicant is likely to be approved.",s:["Python","scikit-learn"]},
{t:"Credit Card Fraud Detection",c:"ml",d:"Streamlit app that flags suspicious card transactions.",s:["Python","Streamlit"]},
{t:"House Price Prediction",c:"ml",d:"Streamlit app that estimates house prices from property details.",s:["Python","Streamlit","Regression"]},
{t:"RCF Academic Analysis",c:"data",d:"Power BI dashboard built on several linked tables, with DAX measures for academic results.",s:["Power BI","DAX","SQL"],l:"https://github.com/Sammydcode/RCF-ACADEMIC-ANALYSIS"},
{t:"Company Share Investment Analysis",c:"data",d:"Analysis of company shares to compare investment options.",s:["Excel","Data Analysis"]}];
// ===== CERTIFICATES: edit here. v = the link where anyone can verify the certificate =====
const C=[
{t:"Neural Networks and Deep Learning",o:"DeepLearning.AI",w:"November 2026",v:""},
{t:"ChatGPT and Generative AI for Data Analytics",o:"Maven Analytics",w:"November 2026",v:""}];
// ===== 2. SHARED PARTS: menu and footer for every page =====
const pages=[["index.html","Home"],["about.html","About"],["projects.html","Projects"],["experience.html","Experience"],["contact.html","Contact"]];
const cur=document.body.dataset.page;
document.body.insertAdjacentHTML("afterbegin",`<header><nav class="wrap"><a class="logo" href="index.html">Samuel<i>.</i>Amadasun</a><button class="burger" aria-label="Menu">&#9776;</button><div class="links">${pages.map(p=>`<a href="${p[0]}" class="${p[0]==cur?'act':''}">${p[1]}</a>`).join("")}</div></nav></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer>&copy; ${new Date().getFullYear()} Samuel Amadasun &middot; Benin City, Nigeria</footer>`);
document.querySelector(".burger").onclick=()=>document.querySelector(".links").classList.toggle("open");
requestAnimationFrame(()=>document.body.classList.add("on"));
// ===== 3. PROJECT CARDS =====
const card=p=>`<div class="card"><h3>${p.t}</h3><p>${p.d}</p>${p.r?`<ul class=res>${p.r.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}<div class="tags">${p.s.map(x=>`<span>${x}</span>`).join("")}</div>${p.l?`<a class="lnk" href="${p.l}" target="_blank" rel="noopener">View on GitHub</a>`:`<em>Private project. Ask me for details.</em>`}</div>`;
const ce=document.getElementById("certs");
if(ce)ce.innerHTML=C.map(c=>`<li class="cert"><div><h3>${c.t}</h3><p>${c.o} &middot; ${c.w}</p></div>${c.v?`<a class="btn sm" href="${c.v}" target="_blank" rel="noopener">Verify certificate</a>`:""}</li>`).join("");
const feat=document.getElementById("featured");
if(feat)feat.innerHTML=P.filter(p=>p.f).map(card).join("");
const all=document.getElementById("all");
if(all){const show=k=>{all.innerHTML=P.filter(p=>k=="all"||p.c==k).map(card).join("")};show("all");
document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("act"));b.classList.add("act");show(b.dataset.k)})}
// ===== 4. TYPING LINE ON HOME =====
const role=document.getElementById("role");
if(role){const w=["Machine Learning Engineer","Data Analyst","Deep Learning Practitioner"];let i=0,j=0,del=false;
(function t(){const s=w[i];role.firstChild.textContent=s.slice(0,j);if(!del&&j==s.length){del=true;return setTimeout(t,1400)}
if(del&&j==0){del=false;i=(i+1)%w.length}j+=del?-1:1;setTimeout(t,del?35:70)})()}
// ===== 5. COUNTERS ON HOME =====
document.querySelectorAll("[data-n]").forEach(e=>{const n=e.dataset.n=="projects"?P.length:+e.dataset.n,plus=e.dataset.plus||"";let c=0;
const step=()=>{c+=Math.max(1,Math.ceil(n/40));if(c>=n)return e.textContent=n+plus;e.textContent=c;setTimeout(step,35)};step()});
// ===== 6. MOVING NETWORK BEHIND HERO =====
const cv=document.getElementById("net");
if(cv&&!matchMedia("(prefers-reduced-motion:reduce)").matches){const x=cv.getContext("2d");let W,H,d=[];
const fit=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;d=Array.from({length:Math.floor(W/16)},()=>({x:Math.random()*W,y:Math.random()*H,vx:Math.random()-.5,vy:Math.random()-.5}))};fit();addEventListener("resize",fit);
(function f(){x.clearRect(0,0,W,H);d.forEach((p,i)=>{p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;x.fillStyle="#38bdf8";x.fillRect(p.x,p.y,2,2);
for(let k=i+1;k<d.length;k++){const q=d[k],m=Math.hypot(p.x-q.x,p.y-q.y);if(m<110){x.strokeStyle=`rgba(56,189,248,${.35-m/320})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});requestAnimationFrame(f)})()}
// ===== 7. CONTACT FORM (opens the visitor's email app) =====
const form=document.getElementById("cf");
if(form)form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);
location.href=`mailto:sammyonamen@gmail.com?subject=${encodeURIComponent("Portfolio message from "+f.get("n"))}&body=${encodeURIComponent(f.get("m")+"\n\n"+f.get("e"))}`};
