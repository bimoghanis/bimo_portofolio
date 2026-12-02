import{r as Pe,u as ic,j as d,S as $c,a as Zc,b as Jc,c as Qc,d as ed,e as td,f as nd,F as ac,g as id,h as ad,i as sd,k as rd,l as od,m as ld,n as sc,o as cd,p as dd,q as ud,s as hd,t as Ro,v as Xr,w as rc,x as qr,y as Po,z as fd,A as pd,B as oc,C as es,D as er,E as lc,G as md,H as gd,I as xd,R as vd,J as tr,K as fs,L as Xa,M as _d,N as ya,O as No,P as bd,Q as Sa,T as yd,U as Sd,V as Md,W as Ed,X as Td,Y as wd,Z as Ad,_ as Cd,$ as Rd,a0 as Pd,a1 as Nd}from"./index-BpHyZi2h.js";const Dd=[{id:"all",label:"All Arsenal",icon:d.jsx(dd,{})},{id:"frontend",label:"Frontend & Web",icon:d.jsx(ud,{})},{id:"data",label:"Data & Databases",icon:d.jsx(ac,{})},{id:"ml",label:"Machine Learning & AI",icon:d.jsx(hd,{})},{id:"tools",label:"Tools & Workflow",icon:d.jsx(sc,{})}],ps=[{name:"React.js",category:"frontend",level:"Advanced",levelColor:"var(--accent-main)",icon:d.jsx($c,{className:"text-[#61DAFB]"}),desc:"Component architecture, custom hooks, state management, & modern UI designs.",tags:["Hooks","Context API","SPA"]},{name:"Next.js",category:"frontend",level:"Proficient",levelColor:"var(--accent-secondary)",icon:d.jsx(Zc,{className:"text-[var(--text-main)]"}),desc:"App router, SSR/SSG rendering, SEO optimization, and hybrid architectures.",tags:["SSR","Routing","Fullstack"]},{name:"Tailwind CSS",category:"frontend",level:"Advanced",levelColor:"var(--accent-main)",icon:d.jsx(Jc,{className:"text-[#38BDF8]"}),desc:"Claymorphism, responsive systems, design tokens, and smooth micro-animations.",tags:["Claymorphism","Responsive","Tokens"]},{name:"TypeScript / JS",category:"frontend",level:"Proficient",levelColor:"var(--accent-secondary)",icon:d.jsx(Qc,{className:"text-[#3178C6]"}),desc:"Type safety, async programming, ES6+ standards, and REST API integration.",tags:["Type Safety","ES6+","Async"]},{name:"Vite",category:"frontend",level:"Advanced",levelColor:"var(--accent-main)",icon:d.jsx(ed,{className:"text-[#646CFF]"}),desc:"Lightning fast frontend bundling, HMR, and optimized production builds.",tags:["Build Tool","HMR","Performance"]},{name:"Python",category:"data",level:"Advanced",levelColor:"var(--accent-main)",icon:d.jsx(td,{className:"text-[#3776AB]"}),desc:"Core language for data manipulation, ETL scripts, machine learning, and automation.",tags:["Scripting","Automation","ETL"]},{name:"SQL / PostgreSQL",category:"data",level:"Advanced",levelColor:"var(--accent-main)",icon:d.jsx(nd,{className:"text-[#4169E1]"}),desc:"Complex joins, indexing, query optimization, view creation, and schema design.",tags:["Queries","Aggregation","Indexing"]},{name:"Pentaho PDI (ETL)",category:"data",level:"Experienced",levelColor:"var(--accent-secondary)",icon:d.jsx(ac,{className:"text-[#2ba8a0]"}),desc:"Used in Telkom National Campus (TUNC) project for enterprise-scale data migration.",tags:["Data Flow","Transformation","Migration"]},{name:"Pandas & NumPy",category:"data",level:"Advanced",levelColor:"var(--accent-main)",icon:d.jsx(id,{className:"text-[#150458]"}),desc:"Data cleaning, feature engineering, statistical analysis, and matrix computation.",tags:["Dataframes","Cleaning","Stats"]},{name:"DBeaver & Database Admin",category:"data",level:"Proficient",levelColor:"var(--accent-secondary)",icon:d.jsx(ad,{className:"text-[#382923]"}),desc:"Multi-branch database administration, data extraction, and relational mapping.",tags:["DB Admin","ERD","Schema Mapping"]},{name:"PyTorch",category:"ml",level:"Proficient",levelColor:"var(--accent-secondary)",icon:d.jsx(sd,{className:"text-[#EE4C2C]"}),desc:"Deep learning model building, tensor operations, neural network training & tuning.",tags:["Deep Learning","Tensors","GPU"]},{name:"Hugging Face & Transformers",category:"ml",level:"Proficient",levelColor:"var(--accent-secondary)",icon:d.jsx(rd,{className:"text-[#FFD21E]"}),desc:"NLP pipelines, DistilBERT fine-tuning, sentiment analysis, and tokenization.",tags:["DistilBERT","NLP","Fine-Tuning"]},{name:"Scikit-Learn",category:"ml",level:"Advanced",levelColor:"var(--accent-main)",icon:d.jsx(od,{className:"text-[#F7931E]"}),desc:"Classification, regression, clustering, genetic algorithm feature selection, and metrics.",tags:["Regression","Optimization","Pipelines"]},{name:"Git & GitHub",category:"tools",level:"Advanced",levelColor:"var(--accent-main)",icon:d.jsx(ld,{className:"text-[#F05032]"}),desc:"Version control, branch management, collaborative code review, and CI/CD basics.",tags:["Version Control","Collaboration","CI/CD"]},{name:"REST API & Backend Integration",category:"tools",level:"Proficient",levelColor:"var(--accent-secondary)",icon:d.jsx(sc,{className:"text-[#2ba8a0]"}),desc:"API contract understanding, async data fetching, error handling, and webhooks.",tags:["JSON","Endpoints","Integration"]},{name:"Figma UI/UX",category:"tools",level:"Proficient",levelColor:"var(--accent-secondary)",icon:d.jsx(cd,{className:"text-[#F24E1E]"}),desc:"Wireframing, prototyping, component library creation, and design handoff.",tags:["Wireframing","Prototypes","UI Design"]}];function Ld({item:i}){const e=Pe.useRef(null),t=Pe.useCallback(a=>{const s=e.current;if(!s)return;const r=s.getBoundingClientRect(),o=a.clientX-r.left,l=(a.clientY-r.top-r.height/2)/(r.height/2)*-6,h=(o-r.width/2)/(r.width/2)*6;s.style.transform=`perspective(800px) rotateX(${l}deg) rotateY(${h}deg) translateY(-4px)`},[]),n=Pe.useCallback(()=>{const a=e.current;a&&(a.style.transform="perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)")},[]);return d.jsxs("div",{ref:e,className:"clay-card group flex flex-col justify-between p-6 transition-all duration-300",onMouseMove:t,onMouseLeave:n,children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-start justify-between gap-3 mb-4",children:[d.jsx("div",{className:"clay-icon-box flex h-13 w-13 shrink-0 items-center justify-center bg-[var(--bg-soft)] text-2xl transition-transform duration-300 group-hover:scale-110",children:i.icon}),d.jsx("span",{className:"clay-pill px-3 py-1 text-xs font-bold",style:{background:"var(--accent-soft)",color:i.levelColor},children:i.level})]}),d.jsx("h4",{className:"text-lg font-bold text-[var(--text-main)] transition-colors duration-300 group-hover:text-[var(--accent-main)]",children:i.name}),d.jsx("p",{className:"mt-2 text-xs leading-relaxed text-[var(--text-muted)]",children:i.desc})]}),d.jsx("div",{className:"mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-soft)]",children:i.tags.map((a,s)=>d.jsx("span",{className:"clay-pill skill-glow bg-[var(--bg-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-soft)]",children:a},s))})]})}const Id=()=>{const[i,e]=Pe.useState("all"),t=ic(),n=i==="all"?ps:ps.filter(a=>a.category===i);return d.jsxs("section",{id:"skills",className:"wave-divider relative overflow-hidden bg-[var(--bg-main)] py-20 text-[var(--text-main)] transition-colors duration-300",children:[d.jsx("div",{className:"floating-shape morph-blob",style:{width:280,height:280,top:"10%",right:"-5%",background:"var(--accent-main)",opacity:.06,animationDelay:"-3s"}}),d.jsx("div",{className:"floating-shape",style:{width:200,height:200,bottom:"8%",left:"-3%",background:"var(--accent-secondary)",opacity:.05,animationDelay:"-6s"}}),d.jsxs("div",{ref:t,className:"container relative z-10 mx-auto px-6 pt-10 md:px-12 lg:px-24",children:[d.jsxs("div",{className:"reveal mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between",children:[d.jsxs("div",{children:[d.jsx("p",{className:"clay-pill mb-3 inline-block bg-[var(--accent-soft)] px-4 py-1.5 text-sm font-bold uppercase tracking-[0.25em] text-[var(--accent-main)]",children:"Tech Arsenal"}),d.jsxs("h2",{className:"text-3xl font-extrabold leading-tight text-[var(--text-main)] md:text-5xl",children:["Tools & Technologies ",d.jsx("br",{}),d.jsx("span",{className:"gradient-text-animated",children:"I Build & Optimize With."})]}),d.jsx("p",{className:"mt-4 max-w-2xl text-[var(--text-muted)]",children:"An interactive breakdown of my technical stack across fullstack web development, enterprise data engineering, machine learning pipelines, and system utilities."})]}),d.jsxs("div",{className:"clay-card-static px-6 py-4 text-center",children:[d.jsxs("p",{className:"gradient-text-animated text-3xl font-extrabold",children:[ps.length,"+"]}),d.jsx("p",{className:"text-xs font-semibold text-[var(--text-muted)]",children:"Core Technologies"})]})]}),d.jsx("div",{className:"reveal mb-10 flex flex-wrap gap-3","data-delay":"150",children:Dd.map(a=>d.jsxs("button",{type:"button",onClick:()=>e(a.id),className:`clay-pill inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${i===a.id?"bg-[var(--accent-main)] text-white":"bg-[var(--bg-card)] text-[var(--text-soft)] hover:text-[var(--accent-main)]"}`,style:i===a.id?{boxShadow:"4px 4px 10px rgba(140,160,185,0.35), -3px -3px 8px rgba(255,255,255,0.3), inset 1px 1px 3px rgba(255,255,255,0.25)"}:{},children:[d.jsx("span",{className:"text-base",children:a.icon}),d.jsx("span",{children:a.label})]},a.id))}),d.jsx("div",{className:"grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:n.map((a,s)=>d.jsx(Ld,{item:a},`${a.name}-${i}`))})]})]})};var Yr={};(function i(e,t,n,a){var s=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),r=typeof Path2D=="function"&&typeof DOMMatrix=="function",o=function(){if(!e.OffscreenCanvas)return!1;try{var N=new OffscreenCanvas(1,1),R=N.getContext("2d");R.fillRect(0,0,1,1);var ne=N.transferToImageBitmap();R.createPattern(ne,"no-repeat")}catch{return!1}return!0}();function c(){}function l(N){var R=t.exports.Promise,ne=R!==void 0?R:e.Promise;return typeof ne=="function"?new ne(N):(N(c,c),null)}var h=function(N,R){return{transform:function(ne){if(N)return ne;if(R.has(ne))return R.get(ne);var ge=new OffscreenCanvas(ne.width,ne.height),ie=ge.getContext("2d");return ie.drawImage(ne,0,0),R.set(ne,ge),ge},clear:function(){R.clear()}}}(o,new Map),f=function(){var N=Math.floor(16.666666666666668),R,ne,ge={},ie=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(R=function(fe){var q=Math.random();return ge[q]=requestAnimationFrame(function ee(se){ie===se||ie+N-1<se?(ie=se,delete ge[q],fe()):ge[q]=requestAnimationFrame(ee)}),q},ne=function(fe){ge[fe]&&cancelAnimationFrame(ge[fe])}):(R=function(fe){return setTimeout(fe,N)},ne=function(fe){return clearTimeout(fe)}),{frame:R,cancel:ne}}(),u=function(){var N,R,ne={};function ge(ie){function fe(q,ee){ie.postMessage({options:q||{},callback:ee})}ie.init=function(ee){var se=ee.transferControlToOffscreen();ie.postMessage({canvas:se},[se])},ie.fire=function(ee,se,xe){if(R)return fe(ee,null),R;var he=Math.random().toString(36).slice(2);return R=l(function(pe){function Ge(Ce){Ce.data.callback===he&&(delete ne[he],ie.removeEventListener("message",Ge),R=null,h.clear(),xe(),pe())}ie.addEventListener("message",Ge),fe(ee,he),ne[he]=Ge.bind(null,{data:{callback:he}})}),R},ie.reset=function(){ie.postMessage({reset:!0});for(var ee in ne)ne[ee](),delete ne[ee]}}return function(){if(N)return N;if(!n&&s){var ie=["var CONFETTI, SIZE = {}, module = {};","("+i.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{N=new Worker(URL.createObjectURL(new Blob([ie])))}catch(fe){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",fe),null}ge(N)}return N}}(),p={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function _(N,R){return R?R(N):N}function S(N){return N!=null}function g(N,R,ne){return _(N&&S(N[R])?N[R]:p[R],ne)}function m(N){return N<0?0:Math.floor(N)}function E(N,R){return Math.floor(Math.random()*(R-N))+N}function A(N){return parseInt(N,16)}function b(N){return N.map(w)}function w(N){var R=String(N).replace(/[^0-9a-f]/gi,"");return R.length<6&&(R=R[0]+R[0]+R[1]+R[1]+R[2]+R[2]),{r:A(R.substring(0,2)),g:A(R.substring(2,4)),b:A(R.substring(4,6))}}function M(N){var R=g(N,"origin",Object);return R.x=g(R,"x",Number),R.y=g(R,"y",Number),R}function P(N){N.width=document.documentElement.clientWidth,N.height=document.documentElement.clientHeight}function v(N){var R=N.getBoundingClientRect();N.width=R.width,N.height=R.height}function T(N){var R=document.createElement("canvas");return R.style.position="fixed",R.style.top="0px",R.style.left="0px",R.style.pointerEvents="none",R.style.zIndex=N,R}function D(N,R,ne,ge,ie,fe,q,ee,se){N.save(),N.translate(R,ne),N.rotate(fe),N.scale(ge,ie),N.arc(0,0,1,q,ee,se),N.restore()}function L(N){var R=N.angle*(Math.PI/180),ne=N.spread*(Math.PI/180);return{x:N.x,y:N.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:N.startVelocity*.5+Math.random()*N.startVelocity,angle2D:-R+(.5*ne-Math.random()*ne),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:N.color,shape:N.shape,tick:0,totalTicks:N.ticks,decay:N.decay,drift:N.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:N.gravity*3,ovalScalar:.6,scalar:N.scalar,flat:N.flat}}function B(N,R){R.x+=Math.cos(R.angle2D)*R.velocity+R.drift,R.y+=Math.sin(R.angle2D)*R.velocity+R.gravity,R.velocity*=R.decay,R.flat?(R.wobble=0,R.wobbleX=R.x+10*R.scalar,R.wobbleY=R.y+10*R.scalar,R.tiltSin=0,R.tiltCos=0,R.random=1):(R.wobble+=R.wobbleSpeed,R.wobbleX=R.x+10*R.scalar*Math.cos(R.wobble),R.wobbleY=R.y+10*R.scalar*Math.sin(R.wobble),R.tiltAngle+=.1,R.tiltSin=Math.sin(R.tiltAngle),R.tiltCos=Math.cos(R.tiltAngle),R.random=Math.random()+2);var ne=R.tick++/R.totalTicks,ge=R.x+R.random*R.tiltCos,ie=R.y+R.random*R.tiltSin,fe=R.wobbleX+R.random*R.tiltCos,q=R.wobbleY+R.random*R.tiltSin;if(N.fillStyle="rgba("+R.color.r+", "+R.color.g+", "+R.color.b+", "+(1-ne)+")",N.beginPath(),r&&R.shape.type==="path"&&typeof R.shape.path=="string"&&Array.isArray(R.shape.matrix))N.fill(K(R.shape.path,R.shape.matrix,R.x,R.y,Math.abs(fe-ge)*.1,Math.abs(q-ie)*.1,Math.PI/10*R.wobble));else if(R.shape.type==="bitmap"){var ee=Math.PI/10*R.wobble,se=Math.abs(fe-ge)*.1,xe=Math.abs(q-ie)*.1,he=R.shape.bitmap.width*R.scalar,pe=R.shape.bitmap.height*R.scalar,Ge=new DOMMatrix([Math.cos(ee)*se,Math.sin(ee)*se,-Math.sin(ee)*xe,Math.cos(ee)*xe,R.x,R.y]);Ge.multiplySelf(new DOMMatrix(R.shape.matrix));var Ce=N.createPattern(h.transform(R.shape.bitmap),"no-repeat");Ce.setTransform(Ge),N.globalAlpha=1-ne,N.fillStyle=Ce,N.fillRect(R.x-he/2,R.y-pe/2,he,pe),N.globalAlpha=1}else if(R.shape==="circle")N.ellipse?N.ellipse(R.x,R.y,Math.abs(fe-ge)*R.ovalScalar,Math.abs(q-ie)*R.ovalScalar,Math.PI/10*R.wobble,0,2*Math.PI):D(N,R.x,R.y,Math.abs(fe-ge)*R.ovalScalar,Math.abs(q-ie)*R.ovalScalar,Math.PI/10*R.wobble,0,2*Math.PI);else if(R.shape==="star")for(var Le=Math.PI/2*3,ce=4*R.scalar,ve=8*R.scalar,Be=R.x,Ye=R.y,We=5,Je=Math.PI/We;We--;)Be=R.x+Math.cos(Le)*ve,Ye=R.y+Math.sin(Le)*ve,N.lineTo(Be,Ye),Le+=Je,Be=R.x+Math.cos(Le)*ce,Ye=R.y+Math.sin(Le)*ce,N.lineTo(Be,Ye),Le+=Je;else N.moveTo(Math.floor(R.x),Math.floor(R.y)),N.lineTo(Math.floor(R.wobbleX),Math.floor(ie)),N.lineTo(Math.floor(fe),Math.floor(q)),N.lineTo(Math.floor(ge),Math.floor(R.wobbleY));return N.closePath(),N.fill(),R.tick<R.totalTicks}function te(N,R,ne,ge,ie){var fe=R.slice(),q=N.getContext("2d"),ee,se,xe=l(function(he){function pe(){ee=se=null,q.clearRect(0,0,ge.width,ge.height),h.clear(),ie(),he()}function Ge(){n&&!(ge.width===a.width&&ge.height===a.height)&&(ge.width=N.width=a.width,ge.height=N.height=a.height),!ge.width&&!ge.height&&(ne(N),ge.width=N.width,ge.height=N.height),q.clearRect(0,0,ge.width,ge.height),fe=fe.filter(function(Ce){return B(q,Ce)}),fe.length?ee=f.frame(Ge):pe()}ee=f.frame(Ge),se=pe});return{addFettis:function(he){return fe=fe.concat(he),xe},canvas:N,promise:xe,reset:function(){ee&&f.cancel(ee),se&&se()}}}function J(N,R){var ne=!N,ge=!!g(R||{},"resize"),ie=!1,fe=g(R,"disableForReducedMotion",Boolean),q=s&&!!g(R||{},"useWorker"),ee=q?u():null,se=ne?P:v,xe=N&&ee?!!N.__confetti_initialized:!1,he=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,pe;function Ge(Le,ce,ve){for(var Be=g(Le,"particleCount",m),Ye=g(Le,"angle",Number),We=g(Le,"spread",Number),Je=g(Le,"startVelocity",Number),ct=g(Le,"decay",Number),rt=g(Le,"gravity",Number),G=g(Le,"drift",Number),bt=g(Le,"colors",b),tt=g(Le,"ticks",Number),C=g(Le,"shapes"),x=g(Le,"scalar"),V=!!g(Le,"flat"),Z=M(Le),ae=Be,z=[],X=N.width*Z.x,H=N.height*Z.y;ae--;)z.push(L({x:X,y:H,angle:Ye,spread:We,startVelocity:Je,color:bt[ae%bt.length],shape:C[E(0,C.length)],ticks:tt,decay:ct,gravity:rt,drift:G,scalar:x,flat:V}));return pe?pe.addFettis(z):(pe=te(N,z,se,ce,ve),pe.promise)}function Ce(Le){var ce=fe||g(Le,"disableForReducedMotion",Boolean),ve=g(Le,"zIndex",Number);if(ce&&he)return l(function(Je){Je()});ne&&pe?N=pe.canvas:ne&&!N&&(N=T(ve),document.body.appendChild(N)),ge&&!xe&&se(N);var Be={width:N.width,height:N.height};ee&&!xe&&ee.init(N),xe=!0,ee&&(N.__confetti_initialized=!0);function Ye(){if(ee){var Je={getBoundingClientRect:function(){if(!ne)return N.getBoundingClientRect()}};se(Je),ee.postMessage({resize:{width:Je.width,height:Je.height}});return}Be.width=Be.height=null}function We(){pe=null,ge&&(ie=!1,e.removeEventListener("resize",Ye)),ne&&N&&(document.body.contains(N)&&document.body.removeChild(N),N=null,xe=!1)}return ge&&!ie&&(ie=!0,e.addEventListener("resize",Ye,!1)),ee?ee.fire(Le,Be,We):Ge(Le,Be,We)}return Ce.reset=function(){ee&&ee.reset(),pe&&pe.reset()},Ce}var W;function Q(){return W||(W=J(null,{useWorker:!0,resize:!0})),W}function K(N,R,ne,ge,ie,fe,q){var ee=new Path2D(N),se=new Path2D;se.addPath(ee,new DOMMatrix(R));var xe=new Path2D;return xe.addPath(se,new DOMMatrix([Math.cos(q)*ie,Math.sin(q)*ie,-Math.sin(q)*fe,Math.cos(q)*fe,ne,ge])),xe}function re(N){if(!r)throw new Error("path confetti are not supported in this browser");var R,ne;typeof N=="string"?R=N:(R=N.path,ne=N.matrix);var ge=new Path2D(R),ie=document.createElement("canvas"),fe=ie.getContext("2d");if(!ne){for(var q=1e3,ee=q,se=q,xe=0,he=0,pe,Ge,Ce=0;Ce<q;Ce+=2)for(var Le=0;Le<q;Le+=2)fe.isPointInPath(ge,Ce,Le,"nonzero")&&(ee=Math.min(ee,Ce),se=Math.min(se,Le),xe=Math.max(xe,Ce),he=Math.max(he,Le));pe=xe-ee,Ge=he-se;var ce=10,ve=Math.min(ce/pe,ce/Ge);ne=[ve,0,0,ve,-Math.round(pe/2+ee)*ve,-Math.round(Ge/2+se)*ve]}return{type:"path",path:R,matrix:ne}}function le(N){var R,ne=1,ge="#000000",ie='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof N=="string"?R=N:(R=N.text,ne="scalar"in N?N.scalar:ne,ie="fontFamily"in N?N.fontFamily:ie,ge="color"in N?N.color:ge);var fe=10*ne,q=""+fe+"px "+ie,ee=new OffscreenCanvas(fe,fe),se=ee.getContext("2d");se.font=q;var xe=se.measureText(R),he=Math.ceil(xe.actualBoundingBoxRight+xe.actualBoundingBoxLeft),pe=Math.ceil(xe.actualBoundingBoxAscent+xe.actualBoundingBoxDescent),Ge=2,Ce=xe.actualBoundingBoxLeft+Ge,Le=xe.actualBoundingBoxAscent+Ge;he+=Ge+Ge,pe+=Ge+Ge,ee=new OffscreenCanvas(he,pe),se=ee.getContext("2d"),se.font=q,se.fillStyle=ge,se.fillText(R,Ce,Le);var ce=1/ne;return{type:"bitmap",bitmap:ee.transferToImageBitmap(),matrix:[ce,0,0,ce,-he*ce/2,-pe*ce/2]}}t.exports=function(){return Q().apply(this,arguments)},t.exports.reset=function(){Q().reset()},t.exports.create=J,t.exports.shapeFromPath=re,t.exports.shapeFromText=le})(function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}}(),Yr,!1);const fn=Yr.exports;Yr.exports.create;const Kr="/bimo_portofolio/assets/bitkachu-DVwGCmSU.jpg",kd="/bimo_portofolio/assets/codezard-ygGbMMam.jpg",Ud="/bimo_portofolio/assets/snoorlax-BHv4rM9G.jpg",Fd="/bimo_portofolio/assets/squirtql-XMzy4m2i.jpg",Od="/bimo_portofolio/assets/buggar-DnJb9G3u.jpg",Bd="/bimo_portofolio/assets/bulbadata-N0rxIDRA.jpg",zd="/bimo_portofolio/assets/eeveeng-Cycp4Rdr.jpg",Gd="/bimo_portofolio/assets/mewtwo-XNAmxgfc.jpg",Hd="/bimo_portofolio/assets/rayquaz-COOJgv_v.jpg",Vd="/bimo_portofolio/assets/arceus-CSWqLWGO.jpg",Wd="/bimo_portofolio/assets/psyduck-BRPyIbMo.jpg",jd="/bimo_portofolio/assets/jiggly-CddON53M.jpg",Xd="/bimo_portofolio/assets/dragonite-Dxh_tyGv.jpg",Se=i=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${i}.png`,ft=[{id:1,name:"Arceus.py",title:"The Celestial Creator 👑",image:Vd,rarity:"UR",stars:"★★★★★★",element:"Cosmic / Python",atk:100,hp:1500,ability:"Genesis Global Interpreter Lock",description:"Dewa rusa putih kosmik pencipta seluruh ekosistem coding. Lingkaran emasnya memancarkan energi komputasi murni tanpa batas!",soundEffect:"Arceus-Py-Genesis!",badgeBg:"linear-gradient(135deg, #f59e0b, #ec4899, #8b5cf6, #06b6d4)",themeColor:"#ec4899"},{id:2,name:"Rayquaz.ai",title:"The Sky Dragon Sovereign 🌌",image:Hd,rarity:"UR",stars:"★★★★★★",element:"Ozone / AI Cloud",atk:100,hp:1420,ability:"Hyper-Beam Model Inference",description:"Naga zamrud angkasa dengan lingkaran cyber emas. Mengorkestrasi triliunan parameter AI di cloud server.",soundEffect:"Ray-Quaz-Compute!",badgeBg:"linear-gradient(135deg, #10b981, #06b6d4, #6366f1)",themeColor:"#10b981"},{id:3,name:"Mewtwo.ai",title:"The Mystical AI Sovereign ✨",image:Gd,rarity:"UR",stars:"★★★★★★",element:"Psychic / Deep Learning",atk:99,hp:1380,ability:"Neural Mind Telepathy",description:"Kucing pink mistis melayang dengan ekor bintang. Punya kekuatan telepati deep learning yang bisa nebak sentiment jutaan data dalam sekejap!",soundEffect:"Mew-Mew-Tensor!",badgeBg:"linear-gradient(135deg, #ec4899, #a855f7, #3b82f6)",themeColor:"#a855f7"},{id:4,name:"Lugiacloud",title:"The Cloud Sovereign ☁️",image:Se(249),rarity:"UR",stars:"★★★★★★",element:"Aero / Kubernetes",atk:98,hp:1450,ability:"Aeroblast 99.999% SLA Uptime",description:"Naga perak pelindung cloud server. Kepakan sayapnya menjaga server tetap adem dan anti-downtime.",soundEffect:"Lugia-Kube-Blast!",badgeBg:"linear-gradient(135deg, #38bdf8, #818cf8, #c084fc)",themeColor:"#38bdf8"},{id:5,name:"Dialga.time",title:"The Temporal Latency Lord ⏳",image:Se(483),rarity:"UR",stars:"★★★★★★",element:"Time / Async Await",atk:99,hp:1400,ability:"Zero-Millisecond Time Warp",description:"Naga berlian penguasa waktu. Mampu memutar mundur error runtime dan mengeksekusi async function dalam 0ms.",soundEffect:"Dial-Time-Resolve!",badgeBg:"linear-gradient(135deg, #3b82f6, #06b6d4, #a855f7)",themeColor:"#3b82f6"},{id:6,name:"Palkia.space",title:"The Multiverse Cluster Lord 🌌",image:Se(484),rarity:"UR",stars:"★★★★★★",element:"Space / Distributed Sys",atk:99,hp:1410,ability:"Spacial Shard Multi-Region Sharding",description:"Naga mutiara penguasa ruang. Membagi dan mereplikasi database ke 100 region cloud secara serentak.",soundEffect:"Palkia-Shard-Sync!",badgeBg:"linear-gradient(135deg, #ec4899, #f43f5e, #8b5cf6)",themeColor:"#ec4899"},{id:7,name:"Giratina.void",title:"The Null Pointer Ruler 🕳️",image:Se(487),rarity:"UR",stars:"★★★★★★",element:"Shadow / Memory Safety",atk:98,hp:1480,ability:"Distortion Realm Garbage Collection",description:"Penguasa dimensi kehampaan. Menyerap seluruh dangling pointer dan memory leak ke dimensi lain.",soundEffect:"Gira-Void-Free!",badgeBg:"linear-gradient(135deg, #e11d48, #475569, #0f172a)",themeColor:"#e11d48"},{id:8,name:"Kyogre.lake",title:"The Data Lake Sovereign 🐋",image:Se(382),rarity:"UR",stars:"★★★★★★",element:"Water / Delta Lake",atk:98,hp:1460,ability:"Primordial Deluge Petabyte Stream",description:"Paus purba raksasa pencipta Data Lake. Menampung triliunan petabyte data mentah dengan arsitektur Medallion.",soundEffect:"Kyogre-Lake-Ingest!",badgeBg:"linear-gradient(135deg, #0284c7, #06b6d4, #3b82f6)",themeColor:"#0284c7"},{id:9,name:"Groudon.db",title:"The Monolith Core Titan 🌋",image:Se(383),rarity:"UR",stars:"★★★★★★",element:"Ground / Bare Metal DB",atk:99,hp:1490,ability:"Desolate Land NVMe RAID0 Surge",description:"Titan magma raksasa penguasa hardware bare-metal. Menyediakan IOPS tercepat di muka bumi.",soundEffect:"Grou-Don-Write!",badgeBg:"linear-gradient(135deg, #dc2626, #ea580c, #f59e0b)",themeColor:"#dc2626"},{id:10,name:"Deoxys.dna",title:"The Polymorphic Byte Lord 🧬",image:Se(386),rarity:"UR",stars:"★★★★★★",element:"Alien / Binary Code",atk:100,hp:1350,ability:"Forme Change Assembly Optimization",description:"Entitas alien DNA luar angkasa. Bisa bertransformasi jadi Attack, Defense, Speed, atau Normal Mode sesuai load CPU.",soundEffect:"Deoxy-DNA-Mutate!",badgeBg:"linear-gradient(135deg, #f97316, #06b6d4, #a855f7)",themeColor:"#f97316"},{id:11,name:"Bitkachu",title:"The Electric Coder Mouse ⚡",image:Kr,rarity:"SSR",stars:"★★★★★",element:"Electric / Code",atk:98,hp:950,ability:"Thunderbolt Syntax Fix",description:"Tikus kuning gembul berkacamata coder. Memancarkan listrik 100.000 volt buat nge-charge laptop dan fix syntax error dalam 0.1 detik!",soundEffect:"Pika-Pika-Py!",badgeBg:"#eab308",themeColor:"#eab308"},{id:12,name:"Codezard",title:"The Baby Fire Drake 🔥",image:kd,rarity:"SSR",stars:"★★★★★",element:"Fire / Deploy",atk:96,hp:990,ability:"Blazing Hotfix Breath",description:"Naga oranye imut bersayap mini. Suka nyemburin api biru hangat buat bakar bug membandel di server staging sampai bersih!",soundEffect:"Rawrrr-Dev!",badgeBg:"#f97316",themeColor:"#f97316"},{id:13,name:"Dragonite.etl",title:"The Friendly Data Courier 📦",image:Xd,rarity:"SSR",stars:"★★★★★",element:"Dragon / Pentaho ETL",atk:95,hp:1100,ability:"Zero-Loss Database Transit",description:"Naga oranye ramah bertas kurir pos. Ahli mengangkut jutaan row database kampus TUNC tanpa ada satu paket data pun yang tercecer.",soundEffect:"Drago-Drago-ETL!",badgeBg:"#f59e0b",themeColor:"#f59e0b"},{id:14,name:"GyaraData",title:"The Furious Stream Serpent 🌊",image:Se(130),rarity:"SSR",stars:"★★★★★",element:"Water / Kafka Stream",atk:96,hp:1020,ability:"Realtime Hydro-Stream Fury",description:"Monster naga laut biru perkasa. Mengalirkan jutaan event stream per detik tanpa buffer overflow!",soundEffect:"Gyara-Gyara-Stream!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:15,name:"Alakazoom",title:"The Dual Spoon Algomancer 🥄",image:Se(65),rarity:"SSR",stars:"★★★★★",element:"Psychic / Big-O",atk:94,hp:860,ability:"O(1) Time Complexity Warp",description:"Rubah penyihir cerdas pemegang dua sendok perak. Menekuk kompleksitas algoritma berat jadi O(1) hanya dengan jentikan jari.",soundEffect:"Alaka-Zoom-Sort!",badgeBg:"#eab308",themeColor:"#eab308"},{id:16,name:"Garchomp.gpu",title:"The CUDA Tensor Dragon 🦈",image:Se(445),rarity:"SSR",stars:"★★★★★",element:"Dragon / NVIDIA CUDA",atk:97,hp:1080,ability:"Parallel Tensor Claw Slash",description:"Hiu naga darat tercepat. Memiliki ribuan CUDA core di siripnya untuk training model LLM kilat.",soundEffect:"Gar-Chomp-CUDA!",badgeBg:"#15803d",themeColor:"#15803d"},{id:17,name:"Metagross.cpu",title:"The Quad-Core Supercomputer 🦾",image:Se(376),rarity:"SSR",stars:"★★★★★",element:"Steel / Multi-Threading",atk:96,hp:1120,ability:"Meteor Mash 128-Core Blast",description:"Robot laba-laba baja raksasa dengan 4 otak terintegrasi. Menghitung kalkulasi matriks 64-bit seketika.",soundEffect:"Meta-Gross-Compute!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:18,name:"Tyranitar.cluster",title:"The Sandstorm DB Cluster 🦖",image:Se(248),rarity:"SSR",stars:"★★★★★",element:"Rock / High-Availability",atk:97,hp:1150,ability:"Sand Stream Multi-Master Replica",description:"Dinosaurus lapis baja hijau tua. Menciptakan badai pasir data yang melindungi master node dari failover.",soundEffect:"Tyrani-Tar-Cluster!",badgeBg:"#15803d",themeColor:"#15803d"},{id:19,name:"Lucario.aura",title:"The Vector Embedding Knight 🐺",image:Se(448),rarity:"SSR",stars:"★★★★★",element:"Fighting / Vector DB",atk:95,hp:940,ability:"Aura Sphere Cosine Similarity",description:"Serigala kesatria pembaca aura. Menghitung jarak Euclidean dan Cosine Similarity antar dokumen dalam semesta multidimensi.",soundEffect:"Luca-Aura-Match!",badgeBg:"#2563eb",themeColor:"#2563eb"},{id:20,name:"Gardevoir.agent",title:"The Autonomous AI Agent 🧚",image:Se(282),rarity:"SSR",stars:"★★★★★",element:"Psychic / Multi-Agent",atk:94,hp:920,ability:"Future Sight Self-Healing Loop",description:"Peri anggun penjaga workflow otomatis. Mampu memprediksi bottleneck sistem dan auto-healing sebelum developer sadar.",soundEffect:"Garde-Agent-Plan!",badgeBg:"#10b981",themeColor:"#10b981"},{id:21,name:"Salamence.scale",title:"The Auto-Scaler Dragon 🐉",image:Se(373),rarity:"SSR",stars:"★★★★★",element:"Dragon / HPA Scale",atk:96,hp:1040,ability:"Horizontal Pod Auto-Scale",description:"Naga bersayap bulan sabit merah. Melebarkan sayapnya untuk menambah pod container saat traffic melonjak tinggi.",soundEffect:"Sala-Mence-Scale!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:22,name:"Blastoise.docker",title:"The Hydro Container Cannon 🐢",image:Se(9),rarity:"SSR",stars:"★★★★★",element:"Water / Docker",atk:94,hp:1180,ability:"Hydro Pump Multi-Container Blast",description:"Kura-kura raksasa bercannon ganda di punggungnya. Menembakkan ratusan image docker siap deploy dalam hitungan detik.",soundEffect:"Blasto-Docker-Run!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:23,name:"Venusaur.k8s",title:"The Kubernetes Ecosystem 🦕",image:Se(3),rarity:"SSR",stars:"★★★★★",element:"Grass / Cluster Ingress",atk:93,hp:1220,ability:"Solar Cluster Ingress Controller",description:"Dinosaurus purba pembawa pohon raksasa. Menghubungkan seluruh ingress routing jaringan antar pod dengan harmonis.",soundEffect:"Venu-K8s-Apply!",badgeBg:"#16a34a",themeColor:"#16a34a"},{id:24,name:"Zapdos.io",title:"The Async Event Loop Bird ⚡",image:Se(145),rarity:"SSR",stars:"★★★★★",element:"Electric / Non-Blocking IO",atk:95,hp:960,ability:"Thunder Event Queue Trigger",description:"Burung petir legendaris pemancar voltase non-blocking. Menangani 100.000 concurrent websocket tanpa frame drop.",soundEffect:"Zap-Dos-Emit!",badgeBg:"#eab308",themeColor:"#eab308"},{id:25,name:"Articuno.freeze",title:"The Cold Tier Storage Bird ❄️",image:Se(144),rarity:"SSR",stars:"★★★★★",element:"Ice / Glacier Archive",atk:92,hp:1060,ability:"Blizzard Glacier Archive Lock",description:"Burung es anggun pembawa kristal abadi. Membekukan data historis 10 tahun ke cold storage dengan cost termurah.",soundEffect:"Arti-Cuno-Cold!",badgeBg:"#06b6d4",themeColor:"#06b6d4"},{id:26,name:"Moltres.firewall",title:"The WAF Security Phoenix 🦅",image:Se(146),rarity:"SSR",stars:"★★★★★",element:"Fire / Cyber Security",atk:95,hp:980,ability:"Firewall DDoS Shield Wall",description:"Burung api membara penjaga gerbang internet. Menghanguskan serangan SQL injection dan brute force seketika.",soundEffect:"Mol-Tres-Block!",badgeBg:"#f97316",themeColor:"#f97316"},{id:27,name:"Celebi.git",title:"The Git Revert Sprite 🧚",image:Se(251),rarity:"SSR",stars:"★★★★★",element:"Grass / Version Control",atk:91,hp:990,ability:"Time Travel Git Revert --hard",description:"Peri hutan mungil penjelajah waktu commit. Menyelamatkan repo dari merge conflict rusak dan kembali ke commit aman.",soundEffect:"Cele-Git-Revert!",badgeBg:"#16a34a",themeColor:"#16a34a"},{id:28,name:"Jirachi.wish",title:"The Client Wish Grant Star ⭐",image:Se(385),rarity:"SSR",stars:"★★★★★",element:"Steel / Product Scope",atk:92,hp:1e3,ability:"Wish Doom Requirement Fulfillment",description:"Bintang emas pembawa 3 lembar wishlist client. Mengabulkan revisi mepet deadline jadi fitur canggih tepat waktu.",soundEffect:"Jira-Wish-Ship!",badgeBg:"#f59e0b",themeColor:"#f59e0b"},{id:29,name:"Darkrai.sleep",title:"The Nightmare Bug Incubator 🌑",image:Se(491),rarity:"SSR",stars:"★★★★★",element:"Dark / Heisenbug",atk:96,hp:880,ability:"Dark Void Heisenbug Illusion",description:"Bayangan hitam penjelajah mimpi buruk developer. Memunculkan bug aneh yang cuma muncul pas live demo di depan client.",soundEffect:"Dark-Rai-Glitch!",badgeBg:"#475569",themeColor:"#475569"},{id:30,name:"Cresselia.health",title:"The Healthcheck Moon Goddess 🌙",image:Se(488),rarity:"SSR",stars:"★★★★★",element:"Psychic / Prometheus Monitor",atk:90,hp:1250,ability:"Lunar Healthcheck Metric Restoration",description:"Dewi bulan bercincin aura lembut. Menyembuhkan latency spike dan mengembalikan status HTTP 200 OK.",soundEffect:"Cresse-200-OK!",badgeBg:"#ec4899",themeColor:"#ec4899"},{id:31,name:"Snoorlax.js",title:"The Giant Sleepy Bear 💤",image:Ud,rarity:"SR",stars:"★★★★",element:"Normal / Coffee",atk:88,hp:1200,ability:"Deep Comfy Sleep Shield",description:"Beruang hijau toska raksasa yang hobi rebahan di rumput. Baru bangun pas denger bau kopi hangat sama notifikasi server down.",soundEffect:"Zzz-Snooor-Node!",badgeBg:"#0d9488",themeColor:"#0d9488"},{id:32,name:"Buggar",title:"The Cheeky Bug Eater 👻",image:Od,rarity:"SR",stars:"★★★★",element:"Ghost / Debug",atk:90,hp:840,ability:"NullPointer Ghost Munch",description:"Hantu ungu gembul dengan senyum usil. Makanan favoritnya memory leak dan error 500 yang langsung dilalap habis!",soundEffect:"Kekeke-Bugged!",badgeBg:"#9333ea",themeColor:"#9333ea"},{id:33,name:"Psyduck.404",title:"The Swirling Confusion Duck 😵‍💫",image:Wd,rarity:"SR",stars:"★★★★",element:"Water / Debug",atk:89,hp:870,ability:"Psychic Headache Breakthrough",description:"Bebek kuning gembul yang selalu pusing megang kepala pas nemu error 404, tapi pas pusingnya mentok malah nemu solusi jenius!",soundEffect:"Psy-Psy-Duck?!",badgeBg:"#ca8a04",themeColor:"#ca8a04"},{id:34,name:"JigglyPrompt",title:"The Singing Voice Assistant 🎤",image:jd,rarity:"SR",stars:"★★★★",element:"Fairy / Prompt Eng",atk:86,hp:910,ability:"Lullaby Token Optimization",description:"Balon peri pink penyanyi ceria pemegang mikrofon. Nyanyiin prompt LLM super merdu biar token cost hemat 90%!",soundEffect:"Jiggly-Jiggly-AI!",badgeBg:"#f43f5e",themeColor:"#f43f5e"},{id:35,name:"Machop.dev",title:"The CI/CD Muscle Builder 💪",image:Se(66),rarity:"SR",stars:"★★★★",element:"Fighting / Docker",atk:91,hp:890,ability:"Automated Build Pipeline Slam",description:"Monster petarung cilik berotot. Suka angkat container docker berat dan deploy pipeline tanpa capek!",soundEffect:"Chop-Chop-Build!",badgeBg:"#475569",themeColor:"#475569"},{id:36,name:"Vulpix.css",title:"The Six-Tail Color Fox 🦊",image:Se(37),rarity:"SR",stars:"★★★★",element:"Fire / Tailwind",atk:87,hp:800,ability:"Hex Color Flame Wheel",description:"Rubah merah cantik dengan 6 ekor bergelombang. Masing-masing ekornya menyemburkan palet warna HEX harmonis dan clay bevel.",soundEffect:"Vul-Vul-CSS!",badgeBg:"#ea580c",themeColor:"#ea580c"},{id:37,name:"Scizor.lint",title:"The Red Linter Guillotine ✂️",image:Se(212),rarity:"SR",stars:"★★★★",element:"Steel / ESLint",atk:91,hp:850,ability:"Bullet Punch Formatting Slice",description:"Belalang sembah baja merah menyala. Memotong spasi berlebih dan trailing comma nakal dalam kecepatan kilat.",soundEffect:"Sci-Zor-Format!",badgeBg:"#dc2626",themeColor:"#dc2626"},{id:38,name:"Heracross.fix",title:"The Stag Beetle Hotfixer 🪲",image:Se(214),rarity:"SR",stars:"★★★★",element:"Bug / Debug",atk:90,hp:880,ability:"Megahorn Bug Extraction",description:"Kumbang badak biru bertanduk kuat. Mencongkel bug race-condition paling dalam di database core.",soundEffect:"Hera-Cross-Fix!",badgeBg:"#2563eb",themeColor:"#2563eb"},{id:39,name:"Ampharos.dns",title:"The Lighthouse DNS Beacon 💡",image:Se(181),rarity:"SR",stars:"★★★★",element:"Electric / DNS Resolver",atk:88,hp:920,ability:"Signal Beam DNS Resolution",description:"Dinosaurus kuning bercahaya terang di ekornya. Memandu traffic domain ke IP address server yang benar.",soundEffect:"Ampha-DNS-Route!",badgeBg:"#eab308",themeColor:"#eab308"},{id:40,name:"Lapras.api",title:"The Transport Ferry Ferry 🚢",image:Se(131),rarity:"SR",stars:"★★★★",element:"Water / REST API",atk:86,hp:1100,ability:"Surf HTTP Payload Transport",description:"Kura-kura leher panjang pembawa payload JSON di cangkangnya. Berlayar tenang melintasi samudra internet.",soundEffect:"La-Pras-JSON!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:41,name:"Porygon.wasm",title:"The Polygonal WebAssembly 👾",image:Se(137),rarity:"SR",stars:"★★★★",element:"Virtual / C++ WASM",atk:89,hp:840,ability:"Conversion 2 Native Binary Run",description:"Bebek poligon digital 3D. Mengeksekusi modul C++ dan Rust langsung di browser dengan speed 60fps.",soundEffect:"Pory-Gon-Wasm!",badgeBg:"#3b82f6",themeColor:"#3b82f6"},{id:42,name:"Magnezone.dc",title:"The Triple Core Data Center 🧲",image:Se(462),rarity:"SR",stars:"★★★★",element:"Electric / Server Rack",atk:89,hp:950,ability:"Magnetic Flux Load Balancer",description:"Trio magnet melayang bertenaga tinggi. Menyeimbangkan jutaan koneksi TCP ke backend servers.",soundEffect:"Magne-Zone-Balance!",badgeBg:"#64748b",themeColor:"#64748b"},{id:43,name:"Umbreon.dark",title:"The Dark Mode Stalker 🌙",image:Se(197),rarity:"SR",stars:"★★★★",element:"Dark / UI Theme",atk:85,hp:1050,ability:"Moonlight OLED Dark Mode Switch",description:"Rubah hitam bercincin kuning menyala. Menyelamatkan mata developer dari layar putih silau di jam 2 pagi.",soundEffect:"Umb-Reon-Dark!",badgeBg:"#1e293b",themeColor:"#1e293b"},{id:44,name:"Espeon.stats",title:"The Predictive Foresight Cat 🔮",image:Se(196),rarity:"SR",stars:"★★★★",element:"Psychic / Forecasting",atk:90,hp:820,ability:"Psychic Time-Series Forecast",description:"Kucing ungu dengan permata merah di dahi. Meramal tren revenue dan churn rate 6 bulan ke depan dengan akurasi 98%.",soundEffect:"Espe-On-Predict!",badgeBg:"#a855f7",themeColor:"#a855f7"},{id:45,name:"Sylveon.ux",title:"The Delightful UX Ribbon 🎀",image:Se(700),rarity:"SR",stars:"★★★★",element:"Fairy / Micro-Interactions",atk:87,hp:910,ability:"Dazzling Gleam Haptic Ripple",description:"Rubah peri berpita manis. Menghadirkan micro-animation bouncy dan haptic feedback yang bikin user betah berlama-lama.",soundEffect:"Syl-Veon-Delight!",badgeBg:"#ec4899",themeColor:"#ec4899"},{id:46,name:"Leafeon.eco",title:"The Green Computing Sprout 🍃",image:Se(470),rarity:"SR",stars:"★★★★",element:"Grass / Energy Saving",atk:86,hp:880,ability:"Leaf Blade CPU Wattage Throttling",description:"Rubah telinga daun penyayang lingkungan. Menghemat konsumsi daya server data center hingga 40%.",soundEffect:"Leaf-Eon-Green!",badgeBg:"#16a34a",themeColor:"#16a34a"},{id:47,name:"Glaceon.cdn",title:"The Edge Cache Frost ❄️",image:Se(471),rarity:"SR",stars:"★★★★",element:"Ice / Cloudflare Edge",atk:88,hp:840,ability:"Ice Beam Static Asset Cache",description:"Rubah es bermahkota kristal. Menyimpan gambar dan bundle JS di 300 kota dunia biar load instant.",soundEffect:"Gla-Ceon-Cache!",badgeBg:"#06b6d4",themeColor:"#06b6d4"},{id:48,name:"Jolteon.fiber",title:"The Gigabit Fiber Hound ⚡",image:Se(135),rarity:"SR",stars:"★★★★",element:"Electric / Fiber Optic",atk:91,hp:790,ability:"Pin Missile 10Gbps Throughput",description:"Rubah berbulu duri listrik super gesit. Menghantarkan throughput 10 Gbps tanpa packet loss.",soundEffect:"Jolt-Eon-Speed!",badgeBg:"#eab308",themeColor:"#eab308"},{id:49,name:"Vaporeon.pool",title:"The Connection Pool Siren 🧜",image:Se(134),rarity:"SR",stars:"★★★★",element:"Water / HikariCP Pool",atk:85,hp:1150,ability:"Acid Armor Database Connection Reuse",description:"Rubah bersirip putri duyung. Menjaga 500 pool connection database tetap siap pakai tanpa overhead handshake.",soundEffect:"Vapor-Pool-KeepAlive!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:50,name:"Flareon.hot",title:"The Hot Reload Flame 🌋",image:Se(136),rarity:"SR",stars:"★★★★",element:"Fire / Vite HMR",atk:90,hp:810,ability:"Fire Fang Instant Vite HMR",description:"Rubah berbulu api empuk. Me-reload komponen React pas kamu tekan Ctrl+S tanpa refresh halaman.",soundEffect:"Flare-On-HMR!",badgeBg:"#ea580c",themeColor:"#ea580c"},{id:51,name:"Steelix.micro",title:"The Microservices Iron Wyrm 🔩",image:Se(208),rarity:"SR",stars:"★★★★",element:"Steel / gRPC Mesh",atk:88,hp:1200,ability:"Iron Tail Service Mesh Routing",description:"Ular baja raksasa bermata merah. Menghubungkan puluhan microservice via gRPC secepat kilat.",soundEffect:"Steel-Ix-Mesh!",badgeBg:"#64748b",themeColor:"#64748b"},{id:52,name:"Slowbro.redis",title:"The Redis In-Memory Shell 🦥",image:Se(80),rarity:"SR",stars:"★★★★",element:"Water / In-Memory Cache",atk:84,hp:1180,ability:"Slack Off TTL Cache Eviction",description:"Kuda nil santai bercangkang keong di ekornya. Menyimpan session login di RAM biar respon 1ms.",soundEffect:"Slow-Bro-Redis!",badgeBg:"#ef4444",themeColor:"#ef4444"},{id:53,name:"Electabuzz.cpu",title:"The High Clock Spike ⚡",image:Se(125),rarity:"SR",stars:"★★★★",element:"Electric / Overclock",atk:90,hp:840,ability:"Thunder Punch Turbo Boost 5.8GHz",description:"Monster kuning berbelang hitam. Membakar clock speed CPU hingga 5.8 GHz pas rendering video 4K.",soundEffect:"Electa-Buzz-Spike!",badgeBg:"#eab308",themeColor:"#eab308"},{id:54,name:"Magmar.gpu",title:"The Thermal GPU Radiator 🌋",image:Se(126),rarity:"SR",stars:"★★★★",element:"Fire / Cooling Fan",atk:89,hp:860,ability:"Lava Plume Heatpipe Exhaust",description:"Bebek api bermahkota magma. Mampu bekerja di suhu 90°C saat mining training dataset berat.",soundEffect:"Mag-Mar-Hot!",badgeBg:"#ea580c",themeColor:"#ea580c"},{id:55,name:"Blissey.backup",title:"The Disaster Recovery Angel 💖",image:Se(242),rarity:"SR",stars:"★★★★",element:"Normal / Automated Backup",atk:78,hp:1600,ability:"Soft-Boiled Full Snapshot Restore",description:"Telur malaikat berhati emas dengan HP tertebal. Memulihkan database dari snapshot cadangan dalam hitungan menit.",soundEffect:"Bliss-Ey-Restore!",badgeBg:"#f43f5e",themeColor:"#f43f5e"},{id:56,name:"Kingdra.stream",title:"The Ocean Stream Typhoon 🌊",image:Se(230),rarity:"SR",stars:"★★★★",element:"Water / Apache Spark",atk:89,hp:940,ability:"Hydro Pump RDD Parallel Partition",description:"Kuda laut naga penguasa palung samudra. Memproses streaming Spark secara terdistribusi.",soundEffect:"King-Dra-Spark!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:57,name:"Greninja.stealth",title:"The Zero-Downtime Ninja 🥷",image:Se(658),rarity:"SR",stars:"★★★★",element:"Water / Blue-Green Deploy",atk:92,hp:810,ability:"Water Shuriken Blue-Green Switch",description:"Katak ninja bersyal lidah. Men-switch traffic server dari Blue ke Green tanpa ada satu user pun yang sadar.",soundEffect:"Gre-Ninja-Deploy!",badgeBg:"#1d4ed8",themeColor:"#1d4ed8"},{id:58,name:"Decidueye.snipe",title:"The Precision Regex Archer 🏹",image:Se(724),rarity:"SR",stars:"★★★★",element:"Grass / Pattern Match",atk:90,hp:830,ability:"Spirit Shackle Regex Extraction",description:"Burung hantu bertudung daun pemanah ulung. Membidik pola regex rumit tanpa false positive.",soundEffect:"Decidu-Eye-Match!",badgeBg:"#15803d",themeColor:"#15803d"},{id:59,name:"Corviknight.ci",title:"The Steel CI/CD Armor 🦅",image:Se(823),rarity:"SR",stars:"★★★★",element:"Steel / GitHub Actions",atk:88,hp:1080,ability:"Brave Bird All Checks Passed",description:"Burung gagak baja hitam legam. Membawa status hijau 'All checks have passed' di setiap PR kamu.",soundEffect:"Corvi-CI-Passed!",badgeBg:"#334155",themeColor:"#334155"},{id:60,name:"Dragapult.queue",title:"The Supersonic Message Queue 🚀",image:Se(887),rarity:"SR",stars:"★★★★",element:"Dragon / RabbitMQ",atk:93,hp:850,ability:"Dragon Darts Concurrent Producer",description:"Naga pesawat siluman bermoncong peluncur. Menembakkan jutaan job message ke antrian RabbitMQ.",soundEffect:"Draga-Pult-Push!",badgeBg:"#0f766e",themeColor:"#0f766e"},{id:61,name:"Squirtql",title:"The Cool Shades Turtle 🕶️",image:Fd,rarity:"Rare",stars:"★★★",element:"Water / SQL",atk:85,hp:870,ability:"Water Gun Database Cleanse",description:"Kura-kura biru berkacamata hitam keren. Nyemprotin aliran air deras buat bersihin database berantakan jadi rapi terstruktur.",soundEffect:"Squirt-Query!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:62,name:"Bulbadata",title:"The Blossom Dino 🌿",image:Bd,rarity:"Rare",stars:"★★★",element:"Grass / Analytics",atk:82,hp:890,ability:"Solar Seed Data Harvest",description:"Dinosaurus hijau manis dengan kuncup bunga pink mekar di punggungnya. Bunga ini mekar kalo nemu insight data yang akurat.",soundEffect:"Bulba-Bulba-CSV!",badgeBg:"#16a34a",themeColor:"#16a34a"},{id:63,name:"Eeveeng",title:"The Multi-Stack Fluff 🦊",image:zd,rarity:"Rare",stars:"★★★",element:"Polyglot / Frontend",atk:84,hp:830,ability:"Infinite Framework Adapt",description:"Rubah cokelat super berbulu lebat dan manja. Bisa beradaptasi dan berevolusi jadi framework apa aja: React, Python, sampai PyTorch!",soundEffect:"Vee-Vee-React!",badgeBg:"#b45309",themeColor:"#b45309"},{id:64,name:"Meowth.sql",title:"The Gold Coin Query Cat 🪙",image:Se(52),rarity:"Rare",stars:"★★★",element:"Normal / Financial DB",atk:81,hp:780,ability:"Pay Day Index Scan",description:"Kucing putih pembawa koin emas di jidatnya. Hobi query data transaksi keuangan biar balance selalu klop!",soundEffect:"Meow-Meow-SELECT!",badgeBg:"#ca8a04",themeColor:"#ca8a04"},{id:65,name:"Togepi.json",title:"The Nested Object Egg 🥚",image:Se(175),rarity:"Rare",stars:"★★★",element:"Fairy / JSON Schema",atk:79,hp:850,ability:"Metronome Schema Validate",description:"Bayi telur bercorak warna-warni yang selalu tersenyum. Menjaga struktur JSON nested tetap valid dan bebas parsing error.",soundEffect:"Toge-Toge-JSON!",badgeBg:"#38bdf8",themeColor:"#38bdf8"},{id:66,name:"Diglett.log",title:"The Deep Logger Mole 🪵",image:Se(50),rarity:"Rare",stars:"★★★",element:"Ground / Logging",atk:80,hp:760,ability:"Underground Stacktrace Dig",description:"Tikus tanah berhidung pink yang tinggal di dalam tanah server. Selalu mencatat stack trace sedalam apapun error bersembunyi.",soundEffect:"Dig-Dig-Logger!",badgeBg:"#78350f",themeColor:"#78350f"},{id:67,name:"Ditto.clone",title:"The Deep Copy Blob 🟣",image:Se(132),rarity:"Rare",stars:"★★★",element:"Normal / Object Spread",atk:83,hp:800,ability:"Transform structuredClone()",description:"Blob ungu kenyal serba bisa. Mengkloning struktur data nested tanpa memicu mutasi referensi pointer.",soundEffect:"Ditto-Clone-Copy!",badgeBg:"#c084fc",themeColor:"#c084fc"},{id:68,name:"Sudowoodo.mock",title:"The Camouflaged Mock Server 🌲",image:Se(185),rarity:"Rare",stars:"★★★",element:"Rock / Mock Service",atk:81,hp:860,ability:"Rock Slide Mock API Stub",description:"Pohon batu yang hobi menari. Menyamar jadi third-party payment gateway pas unit test sedang berjalan.",soundEffect:"Sudo-Mock-200!",badgeBg:"#854d0e",themeColor:"#854d0e"},{id:69,name:"Wobbuffet.catch",title:"The Try-Catch Punchbag 🥊",image:Se(202),rarity:"Rare",stars:"★★★",element:"Psychic / Global Error Handler",atk:75,hp:1300,ability:"Counter try { ... } catch (e)",description:"Monster biru kenyal tahan banting. Menelan semua unhandled exception dan mengembalikan error message ramah.",soundEffect:"Wobbu-Catch-Safely!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:70,name:"Poliwrath.pool",title:"The Multi-Core Tadpole 🌀",image:Se(62),rarity:"Rare",stars:"★★★",element:"Water / Web Workers",atk:84,hp:890,ability:"Dynamic Thread Offload Punch",description:"Katak biru kekar dengan pusaran di perutnya. Menggeser task CPU-heavy ke Web Worker di background.",soundEffect:"Poli-Worker-Run!",badgeBg:"#1d4ed8",themeColor:"#1d4ed8"},{id:71,name:"Starmie.rest",title:"The RESTful Star 🌟",image:Se(121),rarity:"Rare",stars:"★★★",element:"Water / HTTP Methods",atk:85,hp:810,ability:"GET POST PUT DELETE Gem Pulse",description:"Bintang laut ungu bertahta permata merah. Menjawab request GET, POST, PUT, DELETE dengan status 200 OK.",soundEffect:"Star-REST-Response!",badgeBg:"#7c3aed",themeColor:"#7c3aed"},{id:72,name:"Exeggutor.tree",title:"The Balanced B-Tree Palm 🌴",image:Se(103),rarity:"Rare",stars:"★★★",element:"Grass / Index B-Tree",atk:83,hp:910,ability:"Multi-Head Index Leaf Balancing",description:"Pohon kelapa bertiga kepala ceria. Menyeimbangkan tree index database biar query WHERE selalu kilat.",soundEffect:"Tree-Index-Found!",badgeBg:"#65a30d",themeColor:"#65a30d"},{id:73,name:"Marowak.refactor",title:"The Clean Architecture Club 🦴",image:Se(105),rarity:"Rare",stars:"★★★",element:"Ground / Refactoring",atk:84,hp:840,ability:"Bone Club Technical Debt Cleave",description:"Pejuang bertopeng tengkorak pemegang tongkat tulang. Memangkas kode warisan usang jadi clean architecture.",soundEffect:"Maro-Clean-Code!",badgeBg:"#a16207",themeColor:"#a16207"},{id:74,name:"Chansey.log",title:"The Audit Trail Nurse 🩺",image:Se(113),rarity:"Rare",stars:"★★★",element:"Normal / Compliance",atk:76,hp:1350,ability:"Egg Bomb ISO 27001 Audit Log",description:"Suster pink pembawa kantung telur. Menyimpan catatan log audit kepatuhan keamanan data dengan rapi.",soundEffect:"Chan-Sey-Audit!",badgeBg:"#f43f5e",themeColor:"#f43f5e"},{id:75,name:"Cloyster.sandbox",title:"The Hardened Sandbox Pearl 🦪",image:Se(91),rarity:"Rare",stars:"★★★",element:"Ice / Security Sandbox",atk:82,hp:1040,ability:"Spike Cannon Airgap Isolation",description:"Kerang berduri lapis baja tebal. Mengisolasi file upload mencurigakan di dalam secure sandbox.",soundEffect:"Cloy-Ster-Isolate!",badgeBg:"#475569",themeColor:"#475569"},{id:76,name:"Rapidash.turbo",title:"The Turbopack Speed Mare 🦄",image:Se(78),rarity:"Rare",stars:"★★★",element:"Fire / Next.js Turbo",atk:86,hp:790,ability:"Flame Charge Sub-50ms Compile",description:"Kuda bertanduk bersurai api membara. Mengompilasi ribuan modul JavaScript dalam 50 milidetik!",soundEffect:"Rapi-Turbo-Dash!",badgeBg:"#ea580c",themeColor:"#ea580c"},{id:77,name:"Hitmonchan.ci",title:"The Unit Test Boxer 🥊",image:Se(107),rarity:"Rare",stars:"★★★",element:"Fighting / Jest Unit Test",atk:85,hp:820,ability:"Mach Punch 100% Code Coverage",description:"Petinju bersarung merah cepat. Memukul semua branch logic sampai code coverage tembus 100%.",soundEffect:"Hitmon-Jest-Pass!",badgeBg:"#dc2626",themeColor:"#dc2626"},{id:78,name:"Hitmonlee.deploy",title:"The Continuous Deploy Kicker 🥋",image:Se(106),rarity:"Rare",stars:"★★★",element:"Fighting / CD Pipeline",atk:86,hp:790,ability:"High Jump Kick Production Deploy",description:"Pendekar kaki elastis bertenaga tinggi. Menendang build artifact langsung ke production cluster.",soundEffect:"Hitmon-Deploy-Kick!",badgeBg:"#b45309",themeColor:"#b45309"},{id:79,name:"MrMime.mock",title:"The UI Mockup Juggler 🎭",image:Se(122),rarity:"Rare",stars:"★★★",element:"Psychic / Figma Prototype",atk:80,hp:850,ability:"Barrier Pixel-Perfect Design Handshake",description:"Badut pantomim bertangan lentur. Menghasilkan prototype pixel-perfect persis seperti di Figma.",soundEffect:"Mr-Mime-Pixel!",badgeBg:"#ec4899",themeColor:"#ec4899"},{id:80,name:"Unown.regex",title:"The Mysterious Regex Rune 🔤",image:Se(201),rarity:"Rare",stars:"★★★",element:"Psychic / Pattern Engine",atk:83,hp:760,ability:"Hidden Power /^[a-z0-9]+$/i",description:"Huruf purba bermata satu yang melayang. Memahami mantra regex paling rumit yang ditulis developer 5 tahun lalu.",soundEffect:"Unown-Pattern-Find!",badgeBg:"#1e293b",themeColor:"#1e293b"},{id:81,name:"Quagsire.null",title:"The Carefree Nullish Coalesce 🐸",image:Se(195),rarity:"Rare",stars:"★★★",element:"Water / Null Safety",atk:79,hp:1020,ability:"Water Absorb val ?? 'Default'",description:"Salamander biru berwajah polos tanpa beban. Kebal terhadap error undefined dan null berkat operator ??. ",soundEffect:"Quag-Quag-Safe!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:82,name:"Togekiss.gql",title:"The GraphQL Blessing 🕊️",image:Se(468),rarity:"Rare",stars:"★★★",element:"Fairy / GraphQL Query",atk:85,hp:920,ability:"Air Slash Exact Field Fetching",description:"Burung putih bersayap segitiga warna-warni. Mengambil data spesifik yang diminta frontend tanpa over-fetching.",soundEffect:"Toge-Kiss-Query!",badgeBg:"#ec4899",themeColor:"#ec4899"},{id:83,name:"Tauros.load",title:"The Stress Test Wild Bull 🐂",image:Se(128),rarity:"Rare",stars:"★★★",element:"Normal / Locust Load Test",atk:87,hp:880,ability:"Take Down 10.000 RPS Rush",description:"Banteng liar bertanduk tiga cambuk. Menyeruduk endpoint API dengan traffic 10.000 RPS untuk uji ketahanan.",soundEffect:"Tau-Ros-Stress!",badgeBg:"#b45309",themeColor:"#b45309"},{id:84,name:"Krabby.scrape",title:"The DOM Parser Crab 🦀",image:Se(98),rarity:"Rare",stars:"★★★",element:"Water / Beautiful Soup",atk:82,hp:780,ability:"Crabhammer Cheerio CSS Selector",description:"Kepiting capit merah gesit. Menjepit data tabel HTML dari halaman web yang tidak punya API resmi.",soundEffect:"Krabby-Scrape-DOM!",badgeBg:"#ef4444",themeColor:"#ef4444"},{id:85,name:"Pidgeot.cdn",title:"The Edge Global Router 🦅",image:Se(18),rarity:"Rare",stars:"★★★",element:"Flying / CDN Anycast",atk:84,hp:860,ability:"Wing Attack Anycast Routing",description:"Burung elang bersurai panjang anggun. Menerbangkan data ke edge server terdekat dengan rute tercepat.",soundEffect:"Pidge-Edge-Anycast!",badgeBg:"#0284c7",themeColor:"#0284c7"},{id:86,name:"Magikarp.tmp",title:"The Floppy Temp File 🐟",image:Se(129),rarity:"Common",stars:"★★",element:"Water / Cache",atk:65,hp:600,ability:"Splash Nothing Happened",description:"Ikan oranye yang cuma bisa loncat-loncat flop flop di RAM. Tapi kalau di-compile terus bisa berevolusi jadi GyaraData!",soundEffect:"Flop-Flop-Cache!",badgeBg:"#ef4444",themeColor:"#ef4444"},{id:87,name:"Caterpie.txt",title:"The Baby String Parser 🐛",image:Se(10),rarity:"Common",stars:"★★",element:"Bug / Plaintext",atk:68,hp:620,ability:"String Tokenizer String Shot",description:"Ulat hijau imut pemakan karakter ASCII. Hobi memotong string panjang jadi potongan token rapi.",soundEffect:"Cater-Cater-Txt!",badgeBg:"#84cc16",themeColor:"#84cc16"},{id:88,name:"Pidgey.ping",title:"The Low Latency Bird 🐦",image:Se(16),rarity:"Common",stars:"★★",element:"Flying / Network",atk:70,hp:650,ability:"Quick Attack 5ms Ping",description:"Burung cokelat lincah pembawa paket ICMP. Terbang bolak-balik dengan latency super rendah cuma 5 milidetik!",soundEffect:"Pidgey-Pong-200OK!",badgeBg:"#a16207",themeColor:"#a16207"},{id:89,name:"Rattata.cache",title:"The LocalStorage Nibbler 🐭",image:Se(19),rarity:"Common",stars:"★★",element:"Normal / LocalStorage",atk:69,hp:630,ability:"Hyper Fang 5MB Key-Value Store",description:"Tikus ungu lincah yang suka nyimpen remah-remah token auth di local storage browser.",soundEffect:"Ratta-Set-Item!",badgeBg:"#7c3aed",themeColor:"#7c3aed"},{id:90,name:"Geodude.sql",title:"The Static SQLite Rock 🪨",image:Se(74),rarity:"Common",stars:"★★",element:"Rock / SQLite File",atk:72,hp:710,ability:"Tackle db.sqlite File Lock",description:"Batu berkepalan tangan kekar. Database embedded kecil yang setia nemenin aplikasi desktop dan mobile.",soundEffect:"Geo-Dude-SQLite!",badgeBg:"#78350f",themeColor:"#78350f"},{id:91,name:"Zubat.ping",title:"The Dark Echo Radar 🦇",image:Se(41),rarity:"Common",stars:"★★",element:"Poison / Health Ping",atk:68,hp:640,ability:"Supersonic Keep-Alive Echo",description:"Kelelawar biru bermulut lebar yang hidup di lorong gelap server. Memancarkan echo keep-alive ke gateway.",soundEffect:"Zu-Bat-Echo!",badgeBg:"#6b21a8",themeColor:"#6b21a8"},{id:92,name:"Koffing.smell",title:"The Code Smell Puffer ☣️",image:Se(109),rarity:"Common",stars:"★★",element:"Poison / Code Smell",atk:70,hp:690,ability:"Smog 100-Line Nested Callback",description:"Bola ungu berasap beracun. Muncul pas ada fungsi 500 baris tanpa komentar sama sekali.",soundEffect:"Koff-Smell-Refactor!",badgeBg:"#581c87",themeColor:"#581c87"},{id:93,name:"Voltorb.overflow",title:"The Stack Overflow Ball 🔴",image:Se(100),rarity:"Common",stars:"★★",element:"Electric / Recursion Limit",atk:74,hp:580,ability:"Self-Destruct Infinite Loop Boom",description:"Bola merah putih yang meledak pas fungsi memanggil dirinya sendiri tanpa base case kondisi berhenti.",soundEffect:"Volt-Boom-Recursion!",badgeBg:"#dc2626",themeColor:"#dc2626"},{id:94,name:"Gastly.daemon",title:"The Background Daemon Wisp 👻",image:Se(92),rarity:"Common",stars:"★★",element:"Ghost / Background Job",atk:73,hp:620,ability:"Lick Systemd Service Run",description:"Gumpalan gas ungu berwajah jahil yang berjalan hening di latar belakang Linux tanpa jendela terminal.",soundEffect:"Gast-Ly-Daemon!",badgeBg:"#4c1d95",themeColor:"#4c1d95"},{id:95,name:"Slowpoke.delay",title:"The High Latency Pinker 🦥",image:Se(79),rarity:"Common",stars:"★★",element:"Water / 3000ms Latency",atk:66,hp:850,ability:"Yawn 3-Second Timeout Delay",description:"Monster pink santai yang baru merespon klik tombol 3 detik setelah user menutup tab browser.",soundEffect:"Slow-Poke-Wait...",badgeBg:"#ec4899",themeColor:"#ec4899"},{id:96,name:"Tangela.spaghetti",title:"The Spaghetti Code Vine 🍝",image:Se(114),rarity:"Common",stars:"★★",element:"Grass / Tangle Logic",atk:71,hp:720,ability:"Vine Whip GOTO Statement Tangle",description:"Gumpalan sulur biru berkaki merah. Melilit logic flow sampai developer aslinya pun bingung bacanya.",soundEffect:"Tan-Gela-Spaghetti!",badgeBg:"#1e3a8a",themeColor:"#1e3a8a"},{id:97,name:"Weedle.npm",title:"The Dependency Worm 🐛",image:Se(13),rarity:"Common",stars:"★★",element:"Bug / node_modules",atk:67,hp:610,ability:"Poison Sting 500 Sub-Dependencies",description:"Ulat kecil bertanduk racun yang mengunduh 500 sub-package pas kamu cuma install 1 utility kecil.",soundEffect:"Wee-Dle-Install!",badgeBg:"#ca8a04",themeColor:"#ca8a04"},{id:98,name:"Kakuna.build",title:"The Static Bundle Cocoon 🛡️",image:Se(14),rarity:"Common",stars:"★★",element:"Bug / Dist Bundle",atk:62,hp:900,ability:"Harden Minified Uglified Code",description:"Kepompong kuning keras pelindung bundle dist. Menjaga source code aman dari intipan orang awam.",soundEffect:"Ka-Kuna-Harden!",badgeBg:"#a16207",themeColor:"#a16207"},{id:99,name:"Metapod.freeze",title:"The Build Freezing Cocoon ⏳",image:Se(11),rarity:"Common",stars:"★★",element:"Bug / Compiling...",atk:63,hp:880,ability:"Harden 99% Compiling Hang",description:"Kepompong hijau yang suka diem di 99% compiling pas kamu lagi buru-buru mau demo ke bos.",soundEffect:"Meta-Pod-Hang...",badgeBg:"#65a30d",themeColor:"#65a30d"},{id:100,name:"Cubone.legacy",title:"The Legacy System Orphan 🦴",image:Se(104),rarity:"Common",stars:"★★",element:"Ground / COBOL",atk:72,hp:700,ability:"Bone Club COBOL Mainframe Tribute",description:"Dinosaurus kecil bertopeng tengkorak. Menjaga kode legacy tahun 1985 yang masih jadi tulang punggung sistem perbankan.",soundEffect:"Cu-Bone-Legacy!",badgeBg:"#78350f",themeColor:"#78350f"}];var Hl,Vl,Wl,jl,Xl,ql,Yl,Kl,$l,Zl,Jl,Ql,ec,tc,nc;const Ji=[{stage:1,zone:1,zoneName:"Zone 1: Syntax Forest 🌲",id:"stage_1",name:"Junior Linter Bug",title:"Syntax Checker Minion",isBoss:!1,element:"Bug / Lint",level:12,maxHp:130,atk:18,avatar:"🐛",image:(Hl=ft[4])==null?void 0:Hl.image,moves:[{name:"Trailing Whitespace",power:15,desc:"Minor formatting alert!"},{name:"Tab vs Space",power:22,desc:"Indentation warning spike!"}]},{stage:2,zone:1,zoneName:"Zone 1: Syntax Forest 🌲",id:"stage_2",name:"Bulbadata Spore",title:"Data Pipeline Sentry",isBoss:!1,element:"Grass / SQL",level:18,maxHp:180,atk:24,avatar:"🌿",image:(Vl=ft[5])==null?void 0:Vl.image,moves:[{name:"ETL Vine Whip",power:20,desc:"Extracts dirty data strings!"},{name:"Schema Confusion Spore",power:28,desc:"Null column surprise!"}]},{stage:3,zone:1,zoneName:"Zone 1: Syntax Forest 🌲",id:"boss_1_buggar",name:"Buggar the Infinite Loop",title:"GYM LEADER 1 👑",isBoss:!0,badgeName:"Syntax Badge 🟢",badgeIcon:"🟢",element:"Grass / Bug",level:25,maxHp:320,atk:34,avatar:"🐛👑",image:(Wl=ft[4])==null?void 0:Wl.image,moves:[{name:"Memory Leak Bite",power:30,desc:"Steals stack memory!"},{name:"Infinite Loop Crash",power:42,desc:"Freezes execution thread!"}]},{stage:4,zone:2,zoneName:"Zone 2: Memory Lagoon 🌊",id:"stage_4",name:"SquirtQL Query",title:"Relational DB Minion",isBoss:!1,element:"Water / SQL",level:32,maxHp:260,atk:38,avatar:"🐢",image:(jl=ft[3])==null?void 0:jl.image,moves:[{name:"SELECT * Flood",power:32,desc:"Full table scan wave!"},{name:"Unindexed Water Pulse",power:45,desc:"Database bottleneck splash!"}]},{stage:5,zone:2,zoneName:"Zone 2: Memory Lagoon 🌊",id:"stage_5",name:"Dangling Pointer Slowbro",title:"Redis Cache Stall",isBoss:!1,element:"Water / Memory",level:40,maxHp:340,atk:46,avatar:"🦛",image:(Xl=ft[10])==null?void 0:Xl.image,moves:[{name:"TTL Cache Eviction",power:38,desc:"Stale session payload!"},{name:"Buffer Overflow Slumber",power:52,desc:"Heavy cache rest!"}]},{stage:6,zone:2,zoneName:"Zone 2: Memory Lagoon 🌊",id:"boss_2_psyduck",name:"404 Psyduck Panic Overlord",title:"GYM LEADER 2 👑",isBoss:!0,badgeName:"Hydra Badge 🔵",badgeIcon:"🔵",element:"Water / Memory",level:48,maxHp:490,atk:56,avatar:"🦆👑",image:(ql=ft[10])==null?void 0:ql.image,moves:[{name:"Hydro Socket Deluge",power:48,desc:"Floods client socket!"},{name:"Fatal Migraine 404",power:68,desc:"Server unavailable burst!"}]},{stage:7,zone:3,zoneName:"Zone 3: Neural Citadel ⚡",id:"stage_7",name:"Bitkachu Volt Apprentice",title:"Micro-Voltage Courier",isBoss:!1,element:"Electric / Python",level:55,maxHp:420,atk:58,avatar:"⚡",image:(Yl=ft[1])==null?void 0:Yl.image,moves:[{name:"Thunder Jitter",power:52,desc:"High ping network spark!"},{name:"Volt Async/Await",power:70,desc:"Concurrent thread surge!"}]},{stage:8,zone:3,zoneName:"Zone 3: Neural Citadel ⚡",id:"stage_8",name:"Eeveeng Microservice",title:"Dynamic Polyglot",isBoss:!1,element:"Psychic / Normal",level:62,maxHp:520,atk:68,avatar:"🦊",image:(Kl=ft[6])==null?void 0:Kl.image,moves:[{name:"Docker Container Swarm",power:60,desc:"Spawns 50 micro pods!"},{name:"Kubernetes Auto-Scale",power:82,desc:"Overwhelms memory node!"}]},{stage:9,zone:3,zoneName:"Zone 3: Neural Citadel ⚡",id:"boss_3_mewtwo",name:"NullPointer Mewtwo Matrix",title:"GYM LEADER 3 👑",isBoss:!0,badgeName:"Neural Badge 🟣",badgeIcon:"🟣",element:"Psychic / AI",level:72,maxHp:740,atk:82,avatar:"🔮👑",image:($l=ft[7])==null?void 0:$l.image,moves:[{name:"Neural Mind Telepathy",power:72,desc:"Predicts user behavior!"},{name:"Fatal Segmentation Purge",power:102,desc:"Wipes memory registers!"}]},{stage:10,zone:4,zoneName:"Zone 4: Git Caldera 🔥",id:"stage_10",name:"Codezard Compiler Flame",title:"Rust Core Engine",isBoss:!1,element:"Fire / Compiler",level:80,maxHp:650,atk:86,avatar:"🔥",image:(Zl=ft[1])==null?void 0:Zl.image,moves:[{name:"Cargo Build Inferno",power:78,desc:"Compiles at 100% CPU!"},{name:"Flame Graph Overheat",power:108,desc:"Thermal throttling blast!"}]},{stage:11,zone:4,zoneName:"Zone 4: Git Caldera 🔥",id:"stage_11",name:"Snoorlax Deadlock",title:"Postgres Row Locker",isBoss:!1,element:"Normal / Heavy",level:86,maxHp:880,atk:75,avatar:"💤",image:(Jl=ft[2])==null?void 0:Jl.image,moves:[{name:"Table Exclusive Lock",power:70,desc:"Freezes transactions!"},{name:"Rest & Buffer Cache",power:95,desc:"Heavy slumber recovery!"}]},{stage:12,zone:4,zoneName:"Zone 4: Git Caldera 🔥",id:"boss_4_dragonite",name:"Merge Conflict Dragonite Titan",title:"GYM LEADER 4 👑",isBoss:!0,badgeName:"Git Cataclysm Badge 🔴",badgeIcon:"🔴",element:"Dragon / Fire",level:92,maxHp:1100,atk:108,avatar:"🐉👑",image:(Ql=ft[12])==null?void 0:Ql.image,moves:[{name:"Rebase Conflict Cataclysm",power:95,desc:"Destroys commit history!"},{name:"Force Push Annihilation",power:135,desc:"Obliterates master branch!"}]},{stage:13,zone:5,zoneName:"Zone 5: Celestial Olympus 👑",id:"stage_13",name:"Rayquaz.ai Sky Sovereign",title:"Cloud Tensor Lord",isBoss:!1,element:"Ozone / AI",level:96,maxHp:1150,atk:115,avatar:"🌌",image:(ec=ft[8])==null?void 0:ec.image,moves:[{name:"Hyper-Beam Inference",power:105,desc:"100T parameter beam!"},{name:"GPU Cluster Supernova",power:145,desc:"Parallel compute shock!"}]},{stage:14,zone:5,zoneName:"Zone 5: Celestial Olympus 👑",id:"stage_14",name:"Lugiacloud High Availability",title:"Kubernetes Arbiter",isBoss:!1,element:"Aero / Cloud",level:99,maxHp:1350,atk:128,avatar:"☁️",image:(tc=ft[3])==null?void 0:tc.image,moves:[{name:"Aeroblast 99.999% SLA",power:118,desc:"Zero downtime gust!"},{name:"Multi-Region Failover",power:162,desc:"Global cluster reset!"}]},{stage:15,zone:5,zoneName:"Zone 5: Celestial Olympus 👑",id:"boss_5_arceus",name:"Arceus.py the Divine Creator",title:"FINAL TECH GOD BOSS 👑✨",isBoss:!0,badgeName:"Grand Master Sovereign Badge 👑🌟",badgeIcon:"👑",element:"Cosmic / Python",level:100,maxHp:1750,atk:155,avatar:"👑✨",image:(nc=ft[0])==null?void 0:nc.image,moves:[{name:"Genesis Global Interpreter Lock",power:135,desc:"Locks reality itself!"},{name:"Judgement Divine Supernova",power:195,desc:"Cosmic computational singularity!"}]}],qd=(i,e)=>{const t=(i||"").toLowerCase(),n=(e||"").toLowerCase();return t.includes("water")&&(n.includes("fire")||n.includes("dragon"))||t.includes("fire")&&(n.includes("grass")||n.includes("bug"))||t.includes("grass")&&n.includes("water")||t.includes("electric")&&(n.includes("water")||n.includes("lint"))?1.35:t.includes("psychic")&&(n.includes("bug")||n.includes("grass"))||t.includes("cosmic")?1.3:1},Yd=(i,e)=>{let t=160,n=32;i.rarity==="UR"?(t=580,n=92):i.rarity==="SSR"?(t=380,n=65):i.rarity==="SR"?(t=280,n=50):i.rarity==="Rare"?(t=210,n=38):(t=150,n=28);const a=i.id%6*10,s=i.id%4*3;return t+=a,n+=s,e&&(t+=140,n+=28),{hp:t,atk:n}},Kd=({unlockedIds:i=[11],shinyIds:e=[],onWinReward:t,playSound:n})=>{const[a,s]=Pe.useState(()=>{const ce=localStorage.getItem("bimo_poketech_gym_stage_unlocked");return ce?parseInt(ce,10):1}),[r,o]=Pe.useState(()=>{const ce=localStorage.getItem("bimo_poketech_gym_defeated_stages");return ce?JSON.parse(ce):[]}),[c,l]=Pe.useState(1),[h,f]=Pe.useState(0),u=Ji[h]||Ji[0],[p,_]=Pe.useState(()=>{const ce=localStorage.getItem("bimo_poketech_team");if(ce)try{const ve=JSON.parse(ce);if(Array.isArray(ve)&&ve.length===3)return ve}catch{}return[i[0]||11,i[1]||21,i[2]||31]}),[S,g]=Pe.useState(0),[m,E]=Pe.useState(!1),A=p.map(ce=>{const ve=ft.find(We=>We.id===ce)||ft[10],Be=e.includes(ve.id),Ye=Yd(ve,Be);return{...ve,...Ye,isShiny:Be}}),b=A[S]||A[0],[w,M]=Pe.useState([A[0].hp,A[1].hp,A[2].hp]),[P,v]=Pe.useState(u.maxHp),[T,D]=Pe.useState(2),[L,B]=Pe.useState(`Stage ${u.stage} (${u.name}) Lv.${u.level} menghadang! Apa yang akan dilakukan ${b.name.toUpperCase()}?`),[te,J]=Pe.useState("main"),[W,Q]=Pe.useState(!1),[K,re]=Pe.useState(!1),[le,N]=Pe.useState(null),[R,ne]=Pe.useState(null),[ge,ie]=Pe.useState("in_progress");Pe.useEffect(()=>{q()},[p,h,e]);const fe=ce=>{_(ce),localStorage.setItem("bimo_poketech_team",JSON.stringify(ce)),E(!1)},q=()=>{M([A[0].hp,A[1].hp,A[2].hp]),g(0),v(u.maxHp),D(2),B(`Duel Stage ${u.stage} dimulai! Apa yang akan dilakukan ${A[0].name.toUpperCase()}?`),ie("in_progress"),J("main"),N(null),ne(null)},ee=w[S]||0,se=ce=>{if(W||K||ge!=="in_progress"||ee<=0)return;Q(!0);const ve=(b.element||"").toLowerCase(),Be=ve.includes("electric")?"thunder":ve.includes("fire")?"fire":ve.includes("water")?"water":ve.includes("grass")||ve.includes("bug")?"grass":"cosmic";ne({type:Be,target:"boss"}),setTimeout(()=>ne(null),650),n&&(ve.includes("electric")?n("zap"):n("attack"));const Ye=qd(b.element,u.element),We=Ye>1;let Je=0,ct="";ce==="move1"?(Je=Math.round(b.atk*(.85+Math.random()*.2)*Ye),ct=b.ability):(Je=Math.round(b.atk*(1.38+Math.random()*.25)*Ye),ct=`⚡ Ultimate ${b.name.split(".")[0]} Blast`);const rt=Math.random()>.75,G=rt?Math.round(Je*1.35):Je;N({target:"boss",text:`${rt?"CRIT! ":""}-${G} HP!`,isCrit:rt});const bt=Math.max(0,P-G);v(bt);let tt=`${b.name} melepaskan ${ct}! (-${G} DMG)`;if(We&&(tt+=" 💥 SANGAT EFEKTIF!"),rt&&(tt+=" ⚡ CRITICAL HIT!"),B(tt),bt<=0){setTimeout(()=>{Q(!1),ie("won");const x=u.stage===15?"🏆 VICTORY AKBAR! Kamu telah menaklukkan FINAL GOD BOSS Arceus.py dan menjadi Grand Champion PokéTech!":`🏆 STAGE ${u.stage} CLEARED! ${u.name} berhasil ditaklukkan!`;B(x);const V=Math.min(15,u.stage+1);if(V>a&&(s(V),localStorage.setItem("bimo_poketech_gym_stage_unlocked",V.toString())),!r.includes(u.stage)){const Z=[...r,u.stage];o(Z),localStorage.setItem("bimo_poketech_gym_defeated_stages",JSON.stringify(Z))}n&&n("celebration"),fn({particleCount:180,spread:90,origin:{y:.55},colors:["#fbbf24","#38bdf8","#ec4899","#22c55e","#a855f7"]}),t&&t(u.id)},700);return}setTimeout(()=>{Q(!1),N(null),re(!0);const C=(u.element||"").toLowerCase(),x=C.includes("electric")?"thunder":C.includes("fire")?"fire":C.includes("water")?"water":C.includes("grass")||C.includes("bug")?"grass":"cosmic";ne({type:x,target:"player"}),setTimeout(()=>ne(null),650);const V=Math.random()>.5,Z=V?u.moves[1]:u.moves[0],ae=Math.round(u.atk*(V?1.25:.85)*(.85+Math.random()*.25));setTimeout(()=>{N({target:"player",text:`-${ae} HP!`}),n&&n("attack");const z=Math.max(0,ee-ae);M(X=>{const H=[...X];return H[S]=z,H}),B(`👹 ${u.name} membalas dengan ${Z.name}! (${ae} DMG)`),re(!1),z<=0?setTimeout(()=>{const X=w.findIndex((H,U)=>U!==S&&H>0);X!==-1?(B(`💀 ${b.name} tumbang! Berganti ke ${A[X].name}!`),g(X),J("main")):(ie("lost"),B("💀 Seluruh tim tumbang! Gacha kartu langka (SSR/UR) dan Upgrade Shiny di Lab untuk menaikkan HP & ATK!"))},800):setTimeout(()=>{J("main"),B(`Apa yang akan dilakukan ${b.name.toUpperCase()} selanjutnya?`)},1200)},500)},900)},xe=()=>{if(W||K||ge!=="in_progress"||ee<=0||T<=0)return;n&&n("heal");const ce=Math.round(b.hp*.4),ve=Math.min(b.hp,ee+ce);D(Be=>Be-1),M(Be=>{const Ye=[...Be];return Ye[S]=ve,Ye}),B(`💚 System Restore Patch! ${b.name} pulih +${ce} HP! (Sisa: ${T-1}x)`),setTimeout(()=>{re(!0);const Be=Math.round(u.atk*.85*(.85+Math.random()*.25));setTimeout(()=>{N({target:"player",text:`-${Be} HP!`}),M(Ye=>{const We=[...Ye];return We[S]=Math.max(0,ve-Be),We}),B(`👹 ${u.name} menyergap saat pemulihan! (${Be} DMG)`),re(!1)},500)},900)},he=ce=>{w[ce]<=0||ce===S||(n&&n("click"),g(ce),J("main"),B(`Maju, ${A[ce].name}! Tunjukkan kemampuanmu!`))},pe=()=>{n&&n("click"),ie("escaped"),B(`💨 Kamu berhasil mundur dengan aman dari Stage ${u.stage}!`)},Ge=Math.max(0,Math.round(P/u.maxHp*100)),Ce=Math.max(0,Math.round(ee/b.hp*100)),Le=Ji.filter(ce=>ce.zone===c);return d.jsxs("div",{className:"relative rounded-3xl p-3.5 sm:p-6 shadow-2xl overflow-hidden border-4 border-[#334155]",style:{background:"linear-gradient(180deg, #090d16 0%, #030712 100%)",fontFamily:"'Fredoka', sans-serif"},children:[d.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-2 mb-3",children:[d.jsxs("div",{className:"flex items-center gap-2.5",children:[d.jsx("div",{className:"h-10 w-10 rounded-2xl border-2 border-rose-500 bg-rose-950/80 flex items-center justify-center text-xl shadow-[0_0_15px_rgba(244,63,94,0.5)] shrink-0",children:"⚔️"}),d.jsxs("div",{children:[d.jsx("h3",{className:"text-sm sm:text-base font-black text-rose-400 uppercase tracking-wide flex items-center gap-1.5",children:"POKÉTECH GYM LEAGUE (15 STAGES)"}),d.jsx("span",{className:"text-[10px] text-slate-400 font-bold",children:"5 Zone • 5 Grand Bosses • Clear Stage 15 to Win! 🏆"})]})]}),d.jsxs("button",{type:"button",onClick:()=>E(!m),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-950 border border-indigo-500/60 text-indigo-300 hover:text-white font-black text-xs shadow-sm hover:scale-105 transition-all self-start sm:self-auto",children:[d.jsx(Ro,{})," Susun Tim (3 Kartu)"]})]}),d.jsxs("div",{className:"mb-3 p-2.5 sm:p-3.5 rounded-2xl bg-slate-950/90 border-2 border-slate-800 shadow-inner",children:[d.jsx("div",{className:"flex gap-1 overflow-x-auto pb-2 scrollbar-none",children:[{zone:1,label:"🌲 Z1 (Syntax)"},{zone:2,label:"🌊 Z2 (Memory)"},{zone:3,label:"⚡ Z3 (Neural)"},{zone:4,label:"🔥 Z4 (Git Chaos)"},{zone:5,label:"👑 Z5 (Celestial)"}].map(({zone:ce,label:ve})=>{const Be=(ce-1)*3+1<=a,Ye=c===ce;return d.jsx("button",{type:"button",disabled:!Be,onClick:()=>{l(ce);const We=(ce-1)*3;We+1<=a&&f(We)},className:`px-2.5 py-1 rounded-xl text-[10px] sm:text-xs font-black shrink-0 transition-all border ${Be?Ye?"bg-rose-600 text-white border-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.5)] scale-105":"bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700":"opacity-35 border-slate-800 bg-slate-900/50 text-slate-500 cursor-not-allowed"}`,children:ve},ce)})}),d.jsx("div",{className:"grid grid-cols-3 gap-1.5 sm:gap-2 mt-2",children:Le.map(ce=>{const ve=Ji.findIndex(Je=>Je.stage===ce.stage),Be=ce.stage<=a,Ye=r.includes(ce.stage),We=h===ve;return d.jsxs("button",{type:"button",disabled:!Be,onClick:()=>{f(ve),n&&n("click")},className:`relative p-2 rounded-xl border-2 flex flex-col items-center justify-between transition-all ${Be?We?"border-rose-500 bg-rose-950/80 shadow-[0_0_15px_rgba(244,63,94,0.5)] scale-105 z-10":ce.isBoss?"border-amber-500/70 bg-amber-950/40 hover:border-amber-400":Ye?"border-emerald-500/70 bg-emerald-950/40 hover:border-emerald-400":"border-slate-700 bg-slate-900/80 hover:border-slate-500":"border-slate-800 bg-slate-900/30 opacity-40 cursor-not-allowed"}`,children:[d.jsxs("div",{className:"flex items-center justify-between w-full mb-0.5",children:[d.jsxs("span",{className:"text-[8px] font-black text-slate-300",children:["STAGE ",ce.stage]}),Ye?d.jsx(Xr,{className:"text-[10px] text-emerald-400"}):Be?ce.isBoss?d.jsx("span",{className:"text-[9px] text-amber-400 animate-pulse",children:"👑"}):d.jsx("span",{className:"text-[8px] text-rose-400",children:"⚔️"}):d.jsx(rc,{className:"text-[8px] text-slate-500"})]}),d.jsx("span",{className:"text-sm sm:text-base my-0.5",children:ce.avatar}),d.jsx("span",{className:"text-[8px] sm:text-[9px] font-black truncate w-full text-center text-white",children:ce.name.split(" ")[0]}),d.jsxs("span",{className:"text-[7px] font-mono font-bold text-amber-300",children:["Lv.",ce.level," ",ce.isBoss?"• BOSS":""]})]},ce.stage)})})]}),m&&d.jsxs("div",{className:"p-3.5 mb-3 rounded-2xl bg-indigo-950/95 border-2 border-indigo-500/60 shadow-xl space-y-3",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsxs("h4",{className:"text-xs sm:text-sm font-black text-indigo-200 uppercase flex items-center gap-1.5",children:[d.jsx(Ro,{})," Pilih 3 Kartu untuk Tim Tempur:"]}),d.jsx("button",{type:"button",onClick:()=>E(!1),className:"text-xs font-bold text-slate-400 hover:text-white",children:"Tutup ✕"})]}),d.jsx("div",{className:"grid grid-cols-3 gap-1.5 sm:gap-2",children:[0,1,2].map(ce=>{const ve=A[ce];return d.jsxs("div",{className:"p-1.5 rounded-xl bg-slate-900/90 border border-indigo-500/40 text-center",children:[d.jsxs("span",{className:"text-[8px] font-black uppercase text-indigo-400 block mb-0.5",children:["Slot ",ce+1," ",ve.isShiny?"✨":""]}),d.jsx("img",{src:ve.image,alt:ve.name,className:"h-10 w-10 object-contain mx-auto mb-0.5"}),d.jsx("p",{className:"text-[9px] font-black truncate text-white",children:ve.name.split(".")[0]}),d.jsxs("p",{className:"text-[7px] font-mono text-emerald-400 font-bold",children:["HP ",ve.hp," • ATK ",ve.atk]})]},ce)})}),d.jsx("p",{className:"text-[9px] text-indigo-300/80 font-medium",children:"Klik kartu dari koleksimu di bawah untuk mengganti Slot Tim:"}),d.jsx("div",{className:"flex gap-1.5 overflow-x-auto pb-1.5",children:i.map(ce=>{const ve=ft.find(We=>We.id===ce);if(!ve)return null;const Be=p.includes(ve.id),Ye=e.includes(ve.id);return d.jsxs("button",{type:"button",onClick:()=>{const We=[...p];We.indexOf(ve.id)===-1&&(We[S]=ve.id,fe(We))},className:`h-14 w-12 rounded-xl p-0.5 border-2 flex flex-col items-center justify-between shrink-0 transition-all ${Be?"border-amber-400 bg-amber-950/60 shadow-[0_0_10px_#fbbf24]":"border-slate-800 bg-slate-900/80 hover:border-indigo-400"}`,children:[d.jsx("img",{src:ve.image,alt:ve.name,className:"h-7 w-7 object-contain"}),d.jsxs("span",{className:"text-[7px] font-black truncate w-full text-slate-300",children:[Ye?"✨":"",ve.name.split(".")[0]]})]},ve.id)})})]}),d.jsxs("div",{className:"relative rounded-2xl border-4 border-slate-700 overflow-hidden shadow-2xl my-2",style:{height:"320px",background:"linear-gradient(180deg, #1e293b 0%, #0f172a 45%, #14532d 75%, #052e16 100%)"},children:[d.jsx("div",{className:"absolute top-16 right-6 w-36 sm:w-44 h-14 rounded-[100%] border-2 border-emerald-500/40 pointer-events-none animate-shadow-pulse",style:{background:"radial-gradient(ellipse at center, rgba(34,197,94,0.35) 0%, rgba(15,23,42,0.8) 75%)",boxShadow:"0 0 25px rgba(34,197,94,0.3)"}}),d.jsx("div",{className:"absolute bottom-5 left-6 w-44 sm:w-52 h-16 rounded-[100%] border-2 border-cyan-500/40 pointer-events-none animate-shadow-pulse",style:{background:"radial-gradient(ellipse at center, rgba(6,182,212,0.4) 0%, rgba(15,23,42,0.8) 75%)",boxShadow:"0 0 30px rgba(6,182,212,0.3)"}}),R&&d.jsxs("div",{className:"absolute inset-0 z-30 pointer-events-none flex items-center justify-center overflow-hidden",children:[d.jsx("div",{className:"absolute inset-0 bg-white/40 animate-screen-flash"}),R.type==="thunder"&&d.jsx("div",{className:`absolute ${R.target==="boss"?"top-8 right-14":"bottom-8 left-14"} animate-thunderbolt flex items-center justify-center`,children:d.jsx("span",{className:"text-6xl sm:text-7xl filter drop-shadow-[0_0_30px_#fde047]",children:"⚡"})}),R.type==="fire"&&d.jsx("div",{className:`absolute ${R.target==="boss"?"top-8 right-14":"bottom-8 left-14"} animate-fireblast flex items-center justify-center`,children:d.jsx("span",{className:"text-6xl sm:text-7xl filter drop-shadow-[0_0_30px_#f97316]",children:"🔥"})}),R.type==="water"&&d.jsx("div",{className:`absolute ${R.target==="boss"?"top-8 right-14":"bottom-8 left-14"} animate-hydrowave flex items-center justify-center`,children:d.jsx("span",{className:"text-6xl sm:text-7xl filter drop-shadow-[0_0_30px_#06b6d4]",children:"🌊"})}),R.type==="grass"&&d.jsx("div",{className:`absolute ${R.target==="boss"?"top-8 right-14":"bottom-8 left-14"} animate-razorleaf flex items-center justify-center`,children:d.jsx("span",{className:"text-6xl sm:text-7xl filter drop-shadow-[0_0_30px_#22c55e]",children:"🍃"})}),R.type==="cosmic"&&d.jsx("div",{className:`absolute ${R.target==="boss"?"top-6 right-12":"bottom-6 left-12"} animate-cosmicbeam flex items-center justify-center`,children:d.jsx("span",{className:"text-6xl sm:text-7xl filter drop-shadow-[0_0_40px_#ec4899]",children:"🔮✨"})})]}),d.jsxs("div",{className:"absolute top-3 left-3 z-20 w-44 sm:w-56 bg-slate-950/90 border-2 border-slate-400/80 rounded-2xl p-2 shadow-2xl backdrop-blur-md",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsx("span",{className:"text-[11px] sm:text-xs font-black text-white truncate max-w-[110px]",children:u.name.split(" ")[0]}),d.jsxs("span",{className:"text-[9px] font-black text-rose-400 font-mono",children:["Lv.",u.level]})]}),d.jsxs("div",{className:"flex items-center gap-1 mt-0.5",children:[d.jsx("span",{className:"text-[8px] font-black text-amber-400",children:"HP"}),d.jsx("div",{className:"flex-1 h-2 bg-slate-900 rounded-full border border-slate-700 overflow-hidden",children:d.jsx("div",{className:`h-full transition-all duration-300 ${Ge>50?"bg-emerald-500":Ge>20?"bg-amber-500":"bg-rose-600 animate-pulse"}`,style:{width:`${Ge}%`}})})]}),d.jsxs("div",{className:"flex justify-between items-center text-[8px] font-mono font-bold text-slate-400 mt-0.5",children:[d.jsx("span",{className:"text-amber-300/90 truncate",children:u.element}),d.jsxs("span",{children:[P," / ",u.maxHp]})]})]}),d.jsx("div",{className:`absolute top-8 right-10 sm:right-14 z-10 flex flex-col items-center transition-transform duration-300 ${K?"animate-boss-lunge":"animate-poke-idle"} ${(le==null?void 0:le.target)==="boss"?"animate-hit-shake":""}`,children:d.jsxs("div",{className:"relative",children:[d.jsx("img",{src:u.image,alt:u.name,className:"h-28 w-28 sm:h-32 sm:w-32 object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.9)]"}),(le==null?void 0:le.target)==="boss"&&d.jsx("div",{className:`absolute top-0 right-0 px-2.5 py-0.5 text-slate-950 font-black text-[11px] rounded-xl shadow-lg animate-bounce ${le.isCrit?"bg-amber-400 scale-110 shadow-[0_0_15px_#fbbf24]":"bg-cyan-400"}`,children:le.text})]})}),d.jsx("div",{className:`absolute bottom-5 left-10 sm:left-14 z-10 flex flex-col items-center transition-transform duration-300 ${W?"animate-player-lunge":"animate-poke-idle"} ${(le==null?void 0:le.target)==="player"?"animate-hit-shake":""}`,children:d.jsxs("div",{className:"relative",children:[d.jsx("img",{src:b.image,alt:b.name,className:`h-28 w-28 sm:h-32 sm:w-32 object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.9)] ${b.isShiny?"filter drop-shadow-[0_0_15px_rgba(251,191,36,0.8)]":""}`}),b.isShiny&&d.jsx("span",{className:"absolute -top-2 -right-2 text-xs animate-bounce",children:"✨"}),(le==null?void 0:le.target)==="player"&&d.jsx("div",{className:"absolute top-0 right-0 px-2.5 py-0.5 bg-rose-600 text-white font-black text-[11px] rounded-xl shadow-lg animate-bounce",children:le.text})]})}),d.jsxs("div",{className:"absolute bottom-3 right-3 z-20 w-48 sm:w-60 bg-slate-950/90 border-2 border-slate-400/80 rounded-2xl p-2 shadow-2xl backdrop-blur-md",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsxs("span",{className:"text-[11px] sm:text-xs font-black text-cyan-300 truncate max-w-[120px] flex items-center gap-1",children:[b.isShiny?"✨":"",b.name]}),d.jsx("div",{className:"flex gap-0.5",children:w.map((ce,ve)=>d.jsx("span",{className:"text-[8px]",children:ce>0?"🔴":"⚫"},ve))})]}),d.jsxs("div",{className:"flex items-center gap-1 mt-0.5",children:[d.jsx("span",{className:"text-[8px] font-black text-emerald-400",children:"HP"}),d.jsx("div",{className:"flex-1 h-2 bg-slate-900 rounded-full border border-slate-700 overflow-hidden",children:d.jsx("div",{className:`h-full transition-all duration-300 ${Ce>50?"bg-emerald-500":Ce>20?"bg-amber-500":"bg-rose-600 animate-pulse"}`,style:{width:`${Ce}%`}})})]}),d.jsxs("div",{className:"flex justify-between items-center text-[8px] font-mono font-bold text-slate-300 mt-0.5",children:[d.jsx("span",{className:"text-amber-300",children:b.element}),d.jsxs("span",{children:[ee," / ",b.hp]})]})]})]}),d.jsxs("div",{className:"grid sm:grid-cols-[1.2fr_1fr] gap-2.5 mt-2.5 items-stretch",children:[d.jsx("div",{className:"rounded-2xl border-4 border-slate-700 bg-slate-950 p-3 flex items-center shadow-inner min-h-[80px]",children:d.jsx("p",{className:"text-xs font-bold text-slate-100 leading-relaxed font-mono",children:L})}),d.jsx("div",{className:"rounded-2xl border-4 border-slate-700 bg-slate-900 p-2 shadow-inner flex flex-col justify-center",children:ge!=="in_progress"?d.jsxs("div",{className:"space-y-1.5",children:[d.jsxs("button",{type:"button",onClick:q,className:"w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md hover:scale-105 active:scale-95 transition-all",children:[d.jsx(qr,{})," Tanding Ulang Stage Ini"]}),ge==="won"&&h<14&&d.jsxs("button",{type:"button",onClick:()=>{const ce=h+1;f(ce),l(Ji[ce].zone)},className:"w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md",children:["Lanjut ke Stage ",h+2," ➔"]})]}):te==="fight"?d.jsxs("div",{className:"space-y-1.5",children:[d.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[d.jsxs("button",{type:"button",disabled:W||K,onClick:()=>se("move1"),className:"py-2 px-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-[10px] text-left truncate shadow-sm transition-all flex flex-col justify-center",children:[d.jsx("span",{className:"truncate",children:b.ability}),d.jsxs("span",{className:"text-[8px] opacity-80",children:["ATK ",Math.round(b.atk*.85)]})]}),d.jsxs("button",{type:"button",disabled:W||K,onClick:()=>se("move2"),className:"py-2 px-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] text-left truncate shadow-sm transition-all flex flex-col justify-center",children:[d.jsx("span",{className:"truncate",children:"⚡ Ultimate Blast"}),d.jsxs("span",{className:"text-[8px] opacity-80",children:["ATK ",Math.round(b.atk*1.38)]})]})]}),d.jsxs("button",{type:"button",onClick:()=>J("main"),className:"w-full py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[10px] hover:text-white flex items-center justify-center gap-1",children:[d.jsx(Po,{})," Kembali ke Menu"]})]}):te==="switch"?d.jsxs("div",{className:"space-y-1.5",children:[d.jsx("div",{className:"grid grid-cols-3 gap-1",children:A.map((ce,ve)=>{const Be=w[ve],Ye=Be<=0,We=ve===S;return d.jsxs("button",{type:"button",disabled:Ye||We,onClick:()=>he(ve),className:`p-1.5 rounded-xl border text-center transition-all ${We?"border-cyan-400 bg-cyan-950/80 opacity-60":Ye?"border-slate-800 bg-slate-950 opacity-30 cursor-not-allowed":"border-emerald-500 bg-emerald-950/80 hover:scale-105"}`,children:[d.jsxs("span",{className:"text-[8px] font-black truncate block text-white",children:[ce.isShiny?"✨":"",ce.name.split(".")[0]]}),d.jsxs("span",{className:"text-[7px] font-mono text-emerald-400 font-bold",children:[Be," HP"]})]},ve)})}),d.jsxs("button",{type:"button",onClick:()=>J("main"),className:"w-full py-1 rounded-lg bg-slate-800 text-slate-300 font-bold text-[10px] hover:text-white flex items-center justify-center gap-1",children:[d.jsx(Po,{})," Batal Ganti"]})]}):te==="run_confirm"?d.jsxs("div",{className:"space-y-1.5",children:[d.jsx("p",{className:"text-[10px] font-bold text-amber-300 text-center",children:"Mundur dan kembali ke pemilihan stage?"}),d.jsxs("div",{className:"grid grid-cols-2 gap-1",children:[d.jsx("button",{type:"button",onClick:pe,className:"py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px]",children:"Ya, Mundur!"}),d.jsx("button",{type:"button",onClick:()=>J("main"),className:"py-1.5 rounded-lg bg-slate-800 text-slate-300 font-bold text-[10px]",children:"Batal"})]})]}):d.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[d.jsxs("button",{type:"button",disabled:W||K,onClick:()=>J("fight"),className:"py-2.5 rounded-xl bg-gradient-to-b from-rose-500 to-red-600 text-white font-black text-xs shadow-[0_3px_0_#991b1b] active:translate-y-0.5 active:shadow-none hover:brightness-110 flex items-center justify-center gap-1",children:[d.jsx(fd,{})," FIGHT"]}),d.jsxs("button",{type:"button",disabled:W||K||T<=0,onClick:xe,className:`py-2.5 rounded-xl text-white font-black text-xs flex items-center justify-center gap-1 transition-all ${T>0?"bg-gradient-to-b from-emerald-500 to-green-600 shadow-[0_3px_0_#166534] active:translate-y-0.5 active:shadow-none hover:brightness-110":"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"}`,title:`Pulihkan +40% HP (${T}x sisa)`,children:[d.jsx(pd,{})," BAG (",T,"x)"]}),d.jsxs("button",{type:"button",disabled:W||K,onClick:()=>J("switch"),className:"py-2.5 rounded-xl bg-gradient-to-b from-blue-500 to-indigo-600 text-white font-black text-xs shadow-[0_3px_0_#1e40af] active:translate-y-0.5 active:shadow-none hover:brightness-110 flex items-center justify-center gap-1",children:[d.jsx(oc,{})," POKÉMON"]}),d.jsx("button",{type:"button",onClick:()=>J("run_confirm"),className:"py-2.5 rounded-xl bg-gradient-to-b from-amber-400 to-yellow-500 text-slate-950 font-black text-xs shadow-[0_3px_0_#b45309] active:translate-y-0.5 active:shadow-none hover:brightness-110 flex items-center justify-center gap-1",children:"🏃 RUN"})]})})]})]})},$d=({unlockedIds:i,shinyIds:e,onUpgradeToShiny:t,stardust:n,playSound:a})=>{const[s,r]=Pe.useState(i[0]||11),[o,c]=Pe.useState(!1),l=ft.find(p=>p.id===s)||ft[10],h=e.includes(l.id),f=30,u=()=>{o||h||n<f||(c(!0),a&&a("rip"),setTimeout(()=>{c(!1),t&&t(l.id,f),a&&a("celebration"),fn({particleCount:150,spread:90,origin:{y:.5},colors:["#ffd700","#ff007f","#00f0ff","#ffffff","#a855f7"]})},1200))};return d.jsxs("div",{className:"relative rounded-3xl p-5 sm:p-7 shadow-2xl overflow-hidden border-4 border-[#4338ca]",style:{background:"linear-gradient(180deg, #1e1b4b 0%, #0f172a 60%, #020617 100%)",fontFamily:"'Fredoka', sans-serif"},children:[d.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-indigo-900 gap-3",children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx("div",{className:"h-12 w-12 rounded-2xl border-2 border-indigo-400 bg-indigo-950/80 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(99,102,241,0.5)]",children:"✨"}),d.jsxs("div",{children:[d.jsx("h3",{className:"text-lg sm:text-xl font-black text-indigo-300 uppercase tracking-wide",children:"SHINY FUSION LAB"}),d.jsx("p",{className:"text-xs text-indigo-200/70 font-semibold",children:"Upgrade Kartu Koleksi menjadi ✨ Shiny Rainbow Holo (+40 HP / +20 ATK)"})]})]}),d.jsxs("div",{className:"flex items-center gap-2 bg-[#0f172a] px-4 py-2 rounded-2xl border border-indigo-500/40 shadow-inner",children:[d.jsx("span",{className:"text-amber-400 text-base",children:"⭐"}),d.jsx("span",{className:"text-xs font-black text-slate-300",children:"Stardust:"}),d.jsx("span",{className:"text-sm font-black text-amber-300 font-mono",children:n})]})]}),d.jsxs("div",{className:"grid sm:grid-cols-[1.2fr_1fr] gap-6 my-6 items-center",children:[d.jsxs("div",{className:"relative flex flex-col items-center justify-center p-6 rounded-3xl bg-slate-950/80 border-2 border-indigo-500/30 overflow-hidden",children:[d.jsx("div",{className:`absolute inset-0 opacity-40 blur-2xl pointer-events-none transition-all duration-700 ${o?"bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-400 scale-125":"bg-indigo-600/30"}`}),d.jsxs("div",{className:`relative rounded-2xl p-2 border-4 transition-all duration-500 ${o?"scale-110 rotate-3 border-yellow-300 shadow-[0_0_50px_#fde047] animate-pulse":h?"border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.6)] bg-gradient-to-b from-amber-500/20 to-pink-500/20":"border-slate-800 bg-slate-900"}`,children:[d.jsx("img",{src:l.image,alt:l.name,className:"h-44 w-auto object-contain drop-shadow-xl"}),h&&d.jsxs("div",{className:"absolute -top-3 -right-3 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 font-black text-[10px] shadow-lg flex items-center gap-1",children:[d.jsx(es,{className:"animate-spin"})," SHINY EDITION"]})]}),d.jsxs("div",{className:"mt-4 text-center",children:[d.jsx("h4",{className:"text-lg font-black text-white",children:l.name}),d.jsxs("div",{className:"flex items-center justify-center gap-3 mt-1 text-xs font-black",children:[d.jsxs("span",{className:h?"text-emerald-400 font-bold":"text-slate-400",children:["HP: ",(()=>{let p=l.rarity==="UR"?580:l.rarity==="SSR"?380:l.rarity==="SR"?280:l.rarity==="Rare"?210:150;return p+=l.id%6*10,h?p+140:p})()," ",h?"(+140 ✨)":""]}),d.jsxs("span",{className:h?"text-amber-400 font-bold":"text-slate-400",children:["ATK: ",(()=>{let p=l.rarity==="UR"?92:l.rarity==="SSR"?65:l.rarity==="SR"?50:l.rarity==="Rare"?38:28;return p+=l.id%4*3,h?p+28:p})()," ",h?"(+28 ✨)":""]})]})]})]}),d.jsxs("div",{className:"space-y-4",children:[d.jsxs("div",{className:"rounded-2xl p-4 bg-indigo-950/40 border border-indigo-500/30 space-y-2 text-xs",children:[d.jsxs("p",{className:"text-slate-300 font-semibold",children:["✨ ",d.jsx("strong",{children:"Keuntungan Upgrade Shiny:"})]}),d.jsxs("ul",{className:"list-disc list-inside space-y-1 text-slate-400 font-medium",children:[d.jsx("li",{children:"Mendapatkan efek kilau pelangi prisma di arena 3D."}),d.jsx("li",{children:"Meningkatkan HP sebesar +140 poin untuk duel Gym."}),d.jsx("li",{children:"Meningkatkan ATK sebesar +28 poin damage."}),d.jsx("li",{children:"Membuka badge Shiny Collector di album binder!"})]})]}),h?d.jsxs("div",{className:"p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-center font-black text-xs flex items-center justify-center gap-2",children:[d.jsx(Xr,{className:"text-base text-emerald-400"}),"Kartu ini sudah mencapai status Maksimal ✨ SHINY HOLO!"]}):d.jsx("button",{type:"button",disabled:o||n<f,onClick:u,className:"w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 font-black text-sm shadow-[0_5px_0_#b45309,0_10px_20px_rgba(251,191,36,0.4)] hover:brightness-110 active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2",children:o?d.jsxs(d.Fragment,{children:[d.jsx(oc,{className:"animate-spin text-lg"}),"Menggabungkan Stardust Galaksi..."]}):n<f?`Butuh ${f} Stardust (Kurang ${f-n} ⭐)`:d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"text-lg animate-bounce",children:"✨"}),"FUSE MENJADI SHINY HOLO (",f," ⭐)"]})}),d.jsx("p",{className:"text-[11px] text-center text-slate-500 font-medium",children:"💡 Dapatkan Stardust dari setiap kali membuka booster pack & memenangkan duel Gym Arena!"})]})]}),d.jsxs("div",{className:"pt-4 border-t border-indigo-900/80",children:[d.jsx("p",{className:"text-xs font-bold text-indigo-300 mb-2",children:"Pilih kartu dari koleksimu untuk di-upgrade:"}),d.jsx("div",{className:"flex gap-2 overflow-x-auto pb-2",children:i.map(p=>{const _=ft.find(m=>m.id===p);if(!_)return null;const S=e.includes(_.id),g=_.id===s;return d.jsxs("button",{type:"button",onClick:()=>r(_.id),className:`h-16 w-14 rounded-xl p-1 border-2 flex flex-col items-center justify-between shrink-0 transition-all ${g?"border-amber-400 ring-2 ring-amber-400/70 scale-105 bg-indigo-950 shadow-[0_0_12px_#fbbf24]":"border-slate-800 bg-slate-900/90 hover:border-slate-600 opacity-80 hover:opacity-100"}`,title:_.name,children:[d.jsx("img",{src:_.image,alt:_.name,className:"h-9 w-9 object-contain"}),d.jsxs("span",{className:"text-[8px] font-black truncate w-full text-center text-slate-300",children:[S?"✨":"",_.name.split(".")[0]]})]},_.id)})})]})]})},ms=[{id:"first_pull",title:"First Brewek 📦",desc:"Buka booster pack pertamamu dan sobek foilnya!",icon:"✂️",check:i=>i.totalPulls>=1,progress:i=>Math.min(100,i.totalPulls/1*100),reward:"+10 Stardust ⭐"},{id:"pack_addict",title:"Pack Addict 🚀",desc:"Buka minimal 10 booster pack di PokéTech Stadium.",icon:"📦",check:i=>i.totalPulls>=10,progress:i=>Math.min(100,i.totalPulls/10*100),reward:"+25 Stardust ⭐"},{id:"ur_hunter",title:"UR Legend Hunter 💎",desc:"Dapatkan minimal 1 kartu Ultra Rare (UR) legendaris!",icon:"✨",check:i=>i.hasUR,progress:i=>i.hasUR?100:0,reward:"+30 Stardust ⭐"},{id:"boss_slayer",title:"Gym Bug Buster ⚔️",desc:"Kalahkan Boss Buggar the Infinite Loop di Gym Arena.",icon:"🐛",check:i=>i.bossesDefeated.includes("boss_buggar"),progress:i=>i.bossesDefeated.includes("boss_buggar")?100:0,reward:"+20 Stardust ⭐"},{id:"gym_champion",title:"Grand Gym Champion 👑",desc:"Kalahkan semua 3 Boss AI di Gym Battle Arena!",icon:"🏆",check:i=>i.bossesDefeated.length>=3,progress:i=>Math.min(100,i.bossesDefeated.length/3*100),reward:"+50 Stardust ⭐"},{id:"shiny_crafter",title:"Shiny Alchemist 🔮",desc:"Upgrade minimal 1 kartu menjadi Shiny Rainbow Holo.",icon:"🌟",check:i=>i.shinyCount>=1,progress:i=>Math.min(100,i.shinyCount/1*100),reward:"+20 Stardust ⭐"},{id:"collector_25",title:"Poké-Collector 25 🎴",desc:"Kumpulkan 25 kartu berbeda di Poké-Vault Chest.",icon:"🧰",check:i=>i.unlockedCount>=25,progress:i=>Math.min(100,i.unlockedCount/25*100),reward:"+30 Stardust ⭐"},{id:"collector_50",title:"Poké-Master 50 🌟",desc:"Kumpulkan 50 kartu unik di album koleksi.",icon:"🎖️",check:i=>i.unlockedCount>=50,progress:i=>Math.min(100,i.unlockedCount/50*100),reward:"+50 Stardust ⭐"}],Zd=({stats:i})=>{const e=ms.filter(a=>a.check(i)).length,t=ms.length,n=Math.round(e/t*100);return d.jsxs("div",{className:"relative rounded-3xl p-5 sm:p-7 shadow-2xl overflow-hidden border-4 border-[#0284c7]",style:{background:"linear-gradient(180deg, #0c4a6e 0%, #082f49 60%, #031828 100%)",fontFamily:"'Fredoka', sans-serif"},children:[d.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-sky-800 gap-3",children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx("div",{className:"h-12 w-12 rounded-2xl border-2 border-sky-400 bg-sky-950/80 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(56,189,248,0.5)]",children:"🏆"}),d.jsxs("div",{children:[d.jsx("h3",{className:"text-lg sm:text-xl font-black text-sky-300 uppercase tracking-wide",children:"TRAINER ACHIEVEMENTS"}),d.jsx("p",{className:"text-xs text-sky-200/80 font-semibold",children:"Piala Penghargaan & Misi Khusus Trainer PokéTech"})]})]}),d.jsxs("div",{className:"flex items-center gap-3 bg-[#031828] px-4 py-2 rounded-2xl border border-sky-500/40",children:[d.jsxs("span",{className:"text-xs font-black text-sky-400 font-mono",children:[e," / ",t," TERBUKA"]}),d.jsx("div",{className:"h-3 w-20 bg-slate-900 rounded-full overflow-hidden border border-slate-700",children:d.jsx("div",{className:"h-full bg-gradient-to-r from-sky-400 to-emerald-400",style:{width:`${n}%`}})})]})]}),d.jsx("div",{className:"grid sm:grid-cols-2 gap-3.5 my-6",children:ms.map(a=>{const s=a.check(i),r=a.progress(i);return d.jsxs("div",{className:`rounded-2xl p-3.5 border-2 flex items-start gap-3 transition-all ${s?"border-amber-400/80 bg-gradient-to-r from-amber-950/40 to-slate-900/90 shadow-[0_0_15px_rgba(251,191,36,0.15)]":"border-slate-800 bg-slate-950/70 opacity-75"}`,children:[d.jsx("div",{className:`h-11 w-11 rounded-xl flex items-center justify-center text-xl shrink-0 border ${s?"border-amber-400 bg-amber-500/20 text-amber-300 shadow-sm":"border-slate-800 bg-slate-900 text-slate-500"}`,children:s?a.icon:d.jsx(rc,{})}),d.jsxs("div",{className:"flex-1 min-w-0",children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsx("h4",{className:`text-xs sm:text-sm font-black truncate ${s?"text-amber-300":"text-slate-300"}`,children:a.title}),s&&d.jsxs("span",{className:"text-[10px] font-black uppercase text-emerald-400 flex items-center gap-0.5",children:[d.jsx(er,{})," Selesai"]})]}),d.jsx("p",{className:"text-[11px] text-slate-400 font-medium leading-tight mt-0.5",children:a.desc}),!s&&d.jsx("div",{className:"mt-2 h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800",children:d.jsx("div",{className:"h-full bg-sky-500 transition-all duration-300",style:{width:`${r}%`}})})]})]},a.id)})})]})},Jd=i=>{const e=i.toLowerCase();return e.includes("electric")?{icon:"⚡",bg:"#eab308",color:"#713f12",name:"Lightning"}:e.includes("fire")?{icon:"🔥",bg:"#f97316",color:"#7c2d12",name:"Fire"}:e.includes("water")?{icon:"💧",bg:"#0284c7",color:"#082f49",name:"Water"}:e.includes("grass")||e.includes("bug")?{icon:"🌿",bg:"#16a34a",color:"#14532d",name:"Grass"}:e.includes("psychic")||e.includes("ghost")?{icon:"🔮",bg:"#9333ea",color:"#3b0764",name:"Psychic"}:e.includes("steel")?{icon:"⚙️",bg:"#64748b",color:"#0f172a",name:"Metal"}:e.includes("dragon")?{icon:"🐉",bg:"#4f46e5",color:"#1e1b4b",name:"Dragon"}:e.includes("dark")||e.includes("shadow")?{icon:"🌑",bg:"#334155",color:"#020617",name:"Darkness"}:e.includes("ice")?{icon:"❄️",bg:"#06b6d4",color:"#164e63",name:"Water"}:e.includes("ground")||e.includes("rock")?{icon:"🪨",bg:"#b45309",color:"#451a03",name:"Fighting"}:e.includes("fairy")?{icon:"✨",bg:"#ec4899",color:"#831843",name:"Fairy"}:{icon:"⭐",bg:"#94a3b8",color:"#1e293b",name:"Colorless"}},bn=(i,e=!1)=>{if(!e)try{const t=new(window.AudioContext||window.webkitAudioContext),n=t.currentTime;if(i==="rip"){const a=t.sampleRate*.35,s=t.createBuffer(1,a,t.sampleRate),r=s.getChannelData(0);for(let h=0;h<a;h++)r[h]=Math.random()*2-1;const o=t.createBufferSource();o.buffer=s;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1400,n),c.frequency.exponentialRampToValueAtTime(3800,n+.35);const l=t.createGain();l.gain.setValueAtTime(.35,n),l.gain.exponentialRampToValueAtTime(.01,n+.35),o.connect(c),c.connect(l),l.connect(t.destination),o.start()}else if(i==="celebration"||i==="victory")[523.25,659.25,783.99,1046.5,1318.51].forEach((s,r)=>{const o=t.createOscillator(),c=t.createGain();o.type="triangle",o.frequency.setValueAtTime(s,n+r*.08),c.gain.setValueAtTime(.2,n+r*.08),c.gain.exponentialRampToValueAtTime(.001,n+r*.08+.4),o.connect(c),c.connect(t.destination),o.start(n+r*.08),o.stop(n+r*.08+.45)});else if(i==="attack"||i==="hit"){const a=t.createOscillator(),s=t.createGain();a.type="sawtooth",a.frequency.setValueAtTime(160,n),a.frequency.exponentialRampToValueAtTime(40,n+.12),s.gain.setValueAtTime(.3,n),s.gain.exponentialRampToValueAtTime(.01,n+.12),a.connect(s),s.connect(t.destination),a.start(),a.stop(n+.13)}else if(i==="zap"||i==="thunder"){const a=t.createOscillator(),s=t.createGain();a.type="square",a.frequency.setValueAtTime(880,n),a.frequency.linearRampToValueAtTime(220,n+.15),s.gain.setValueAtTime(.25,n),s.gain.exponentialRampToValueAtTime(.01,n+.15),a.connect(s),s.connect(t.destination),a.start(),a.stop(n+.16)}else if(i==="heal"||i==="shiny")[659.25,783.99,987.77,1318.51].forEach((a,s)=>{const r=t.createOscillator(),o=t.createGain();r.type="sine",r.frequency.setValueAtTime(a,n+s*.06),o.gain.setValueAtTime(.2,n+s*.06),o.gain.exponentialRampToValueAtTime(.001,n+s*.06+.25),r.connect(o),o.connect(t.destination),r.start(n+s*.06),r.stop(n+s*.06+.3)});else if(i==="spin"){const a=t.createOscillator(),s=t.createGain();a.type="sine",a.frequency.setValueAtTime(900,n),s.gain.setValueAtTime(.12,n),s.gain.exponentialRampToValueAtTime(.01,n+.03),a.connect(s),s.connect(t.destination),a.start(),a.stop(n+.035)}else{const a=t.createOscillator(),s=t.createGain();a.type="sine",a.frequency.setValueAtTime(480,n),a.frequency.exponentialRampToValueAtTime(960,n+.06),s.gain.setValueAtTime(.18,n),s.gain.exponentialRampToValueAtTime(.01,n+.06),a.connect(s),s.connect(t.destination),a.start(),a.stop(n+.07)}}catch{}},Qd=(i,e)=>{const t=i.toLowerCase();let n={icon:"🔥",mult:"x2"},a={icon:"⚡",val:"-30"},s="⭐⭐";return t.includes("fire")?(n={icon:"💧",mult:"x2"},a={icon:"🌿",val:"-30"},s="⭐⭐"):t.includes("water")?(n={icon:"⚡",mult:"x2"},a={icon:"🔥",val:"-30"},s="⭐⭐"):t.includes("ice")?(n={icon:"🔥",mult:"x2"},a={icon:"💧",val:"-30"},s="⭐"):t.includes("electric")?(n={icon:"🪨",mult:"x2"},a={icon:"⚙️",val:"-30"},s="⭐"):t.includes("grass")||t.includes("bug")?(n={icon:"🔥",mult:"x2"},a={icon:"💧",val:"-30"},s="⭐"):t.includes("psychic")||t.includes("ghost")||t.includes("fairy")?(n={icon:"🌑",mult:"x2"},a={icon:"🪨",val:"-30"},s="⭐"):t.includes("dragon")?(n={icon:"✨",mult:"x2"},a={icon:"🌿",val:"-30"},s="⭐⭐⭐"):t.includes("steel")?(n={icon:"🔥",mult:"x2"},a={icon:"🔮",val:"-30"},s="⭐⭐⭐"):t.includes("dark")?(n={icon:"🪨",mult:"x2"},a={icon:"🔮",val:"-30"},s="⭐⭐"):(t.includes("ground")||t.includes("rock"))&&(n={icon:"🌿",mult:"x2"},a={icon:"⚡",val:"-30"},s="⭐⭐⭐"),e==="UR"&&(s="⭐⭐⭐"),e==="Common"&&(s="⭐"),{weakness:n,resistance:a,retreat:s}},cc=()=>d.jsxs("div",{className:"relative w-full h-full rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center justify-between p-3 select-none border-4 border-[#1e3a8a] bg-[#002661]",children:[d.jsx("div",{className:"absolute inset-1 rounded-xl border-2 border-[#60a5fa]/60 pointer-events-none"}),d.jsx("div",{className:"absolute inset-0 opacity-40 mix-blend-screen pointer-events-none",style:{background:"radial-gradient(circle at 50% 50%, rgba(56,189,248,0.7) 0%, rgba(37,99,235,0.4) 40%, rgba(15,23,42,0.9) 100%)"}}),d.jsxs("svg",{className:"absolute inset-0 w-full h-full opacity-35",viewBox:"0 0 300 420",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[d.jsx("path",{d:"M150 210 C100 120, 20 180, 50 260 C80 340, 220 360, 250 270 C280 180, 200 80, 150 50 C100 20, 40 70, 30 140",stroke:"#93c5fd",strokeWidth:"38",strokeLinecap:"round",filter:"blur(18px)"}),d.jsx("path",{d:"M150 210 C200 300, 280 240, 250 160 C220 80, 80 60, 50 150 C20 240, 100 340, 150 370",stroke:"#38bdf8",strokeWidth:"28",strokeLinecap:"round",filter:"blur(14px)"})]}),d.jsx("div",{className:"relative z-10 pt-2 text-center",children:d.jsxs("div",{className:"relative inline-block",children:[d.jsx("span",{className:"text-2xl sm:text-3xl font-black tracking-tight uppercase",style:{fontFamily:"'Impact', 'Arial Black', sans-serif",color:"#fbbf24",WebkitTextStroke:"2px #1e3a8a",textShadow:"0 0 10px rgba(251,191,36,0.8), 2px 2px 0 #1e3a8a, -2px -2px 0 #1e3a8a, 2px -2px 0 #1e3a8a, -2px 2px 0 #1e3a8a, 3px 4px 6px rgba(0,0,0,0.8)",letterSpacing:"0.08em"},children:"POKÉTECH"}),d.jsx("span",{className:"text-[8px] font-black text-amber-300 absolute -top-1 -right-4",children:"™"})]})}),d.jsxs("div",{className:"relative z-10 my-auto flex items-center justify-center",children:[d.jsx("div",{className:"absolute h-36 w-36 rounded-full bg-cyan-400/30 blur-xl animate-pulse"}),d.jsxs("div",{className:"relative h-28 w-28 rounded-full border-4 border-slate-900 overflow-hidden shadow-2xl flex flex-col",style:{boxShadow:"inset -8px -8px 16px rgba(0,0,0,0.7), inset 8px 8px 16px rgba(255,255,255,0.4), 0 10px 25px rgba(0,0,0,0.8)"},children:[d.jsx("div",{className:"relative h-1/2 w-full",style:{background:"radial-gradient(circle at 35% 35%, #ff6b6b 0%, #dc2626 70%, #991b1b 100%)"},children:d.jsx("div",{className:"absolute top-1 left-3 h-4 w-10 rounded-full bg-white/50 blur-[1px] rotate-[-20deg]"})}),d.jsx("div",{className:"h-2 w-full bg-slate-900 shrink-0"}),d.jsx("div",{className:"h-1/2 w-full",style:{background:"radial-gradient(circle at 35% 35%, #ffffff 0%, #e2e8f0 70%, #94a3b8 100%)"}}),d.jsxs("div",{className:"absolute inset-0 m-auto h-9 w-9 rounded-full border-4 border-slate-900 bg-white flex items-center justify-center shadow-lg",children:[d.jsx("div",{className:"h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-ping"}),d.jsx("div",{className:"absolute h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-cyan-400 shadow-[0_0_8px_#22d3ee]"})]})]})]}),d.jsx("div",{className:"relative z-10 pb-2 text-center rotate-180",children:d.jsxs("div",{className:"relative inline-block",children:[d.jsx("span",{className:"text-2xl sm:text-3xl font-black tracking-tight uppercase",style:{fontFamily:"'Impact', 'Arial Black', sans-serif",color:"#fbbf24",WebkitTextStroke:"2px #1e3a8a",textShadow:"0 0 10px rgba(251,191,36,0.8), 2px 2px 0 #1e3a8a, -2px -2px 0 #1e3a8a, 2px -2px 0 #1e3a8a, -2px 2px 0 #1e3a8a, 3px 4px 6px rgba(0,0,0,0.8)",letterSpacing:"0.08em"},children:"POKÉTECH"}),d.jsx("span",{className:"text-[8px] font-black text-amber-300 absolute -top-1 -right-4",children:"™"})]})})]}),dc=(i,e=!1)=>{if(!i)return{hp:150,atk:28};let t=160,n=32;i.rarity==="UR"?(t=580,n=92):i.rarity==="SSR"?(t=380,n=65):i.rarity==="SR"?(t=280,n=50):i.rarity==="Rare"?(t=210,n=38):(t=150,n=28);const a=i.id%6*10,s=i.id%4*3;return t+=a,n+=s,e&&(t+=140,n+=28),{hp:t,atk:n}},uc=({card:i,tilt:e={x:0,y:0},isShiny:t=!1})=>{const n=Jd(i.element),a=Qd(i.element,i.rarity),s=i.rarity==="UR",r=i.rarity==="SSR",o=dc(i,t),c=o.hp,l=o.atk,h=t?"linear-gradient(135deg, #ffd700 0%, #ff007f 25%, #8b5cf6 50%, #00ffff 75%, #ffd700 100%)":s?"linear-gradient(135deg, #ffd700 0%, #ec4899 25%, #8b5cf6 50%, #00ffff 75%, #ffd700 100%)":r?"linear-gradient(135deg, #fef08a 0%, #f59e0b 35%, #fbbf24 70%, #d97706 100%)":i.rarity==="SR"?"linear-gradient(135deg, #e9d5ff 0%, #a855f7 40%, #7e22ce 100%)":"linear-gradient(135deg, #f8fafc 0%, #94a3b8 50%, #64748b 100%)";return d.jsxs("div",{className:"relative w-full h-full rounded-2xl overflow-hidden p-2.5 sm:p-3 text-slate-900 select-none flex flex-col justify-between transition-all",style:{background:h,boxShadow:t?"0 0 60px rgba(251,191,36,0.9), 0 0 35px rgba(236,72,153,0.8), 0 25px 50px rgba(0,0,0,0.8)":s?"0 0 50px rgba(236,72,153,0.7), 0 0 30px rgba(6,182,212,0.6), 0 0 15px rgba(251,191,36,0.8), 0 25px 50px rgba(0,0,0,0.7)":r?"0 0 45px rgba(245,158,11,0.65), 0 0 20px rgba(251,191,36,0.6), 0 25px 50px rgba(0,0,0,0.6)":`0 0 35px ${i.themeColor}88, 0 20px 40px rgba(0,0,0,0.5)`},children:[d.jsx("div",{className:"absolute inset-0 pointer-events-none z-30 mix-blend-color-dodge transition-transform duration-75 ease-out",style:{opacity:t?.85:s?.7:r?.55:.4,background:`radial-gradient(circle at ${50+(e.y||0)*3.5}% ${50-(e.x||0)*3.5}%, rgba(255,255,255,0.95) 0%, rgba(255,215,0,0.6) 20%, rgba(236,72,153,0.45) 40%, rgba(6,182,212,0.35) 60%, transparent 80%)`}}),d.jsx("div",{className:"absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay z-25",style:{background:"linear-gradient(115deg, transparent 15%, rgba(255,255,255,0.9) 30%, rgba(236,72,153,0.7) 45%, rgba(6,182,212,0.7) 55%, rgba(251,191,36,0.8) 70%, transparent 85%)",transform:`translate(${(e.y||0)*6}px, ${(e.x||0)*6}px)`}}),d.jsxs("div",{className:"absolute inset-0 pointer-events-none z-30 overflow-hidden",children:[d.jsx("span",{className:"absolute top-4 left-6 text-amber-300 text-xs animate-ping font-black",children:"✦"}),d.jsx("span",{className:"absolute top-14 right-6 text-pink-300 text-sm animate-pulse font-black",children:"✨"}),d.jsx("span",{className:"absolute bottom-24 left-8 text-cyan-300 text-xs animate-pulse font-black",children:"✦"}),d.jsx("span",{className:"absolute bottom-10 right-8 text-yellow-200 text-xs animate-ping font-black",children:"✨"})]}),d.jsxs("div",{className:"relative z-10 w-full h-full rounded-xl bg-gradient-to-b from-slate-50 via-white to-slate-100 p-2 sm:p-2.5 flex flex-col justify-between border border-white/80 shadow-inner",children:[d.jsxs("div",{className:"flex items-center justify-between border-b border-slate-300 pb-1.5",children:[d.jsxs("div",{className:"flex items-center gap-1.5",children:[d.jsx("span",{className:"px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider text-white shadow-md",style:{background:t?"linear-gradient(90deg, #f59e0b, #ec4899)":i.badgeBg},children:t?"✨ SHINY EX":s?"✨ UR EX":r?"🌟 SSR EX":"BASIC"}),d.jsx("h3",{className:"text-base sm:text-lg font-black tracking-tight text-slate-900 leading-none truncate max-w-[130px] sm:max-w-[170px]",style:{fontFamily:"'Fredoka', sans-serif"},children:i.name})]}),d.jsxs("div",{className:"flex items-center gap-1",children:[d.jsx("span",{className:"text-[10px] font-bold text-slate-500",children:"HP"}),d.jsx("span",{className:"text-sm sm:text-base font-black text-rose-600 font-mono leading-none",children:c}),d.jsx("span",{className:"h-5 w-5 rounded-full flex items-center justify-center text-[10px] text-white shadow-sm shrink-0",style:{background:n.bg},children:n.icon})]})]}),d.jsxs("div",{className:"my-1.5 relative rounded-lg overflow-hidden border-2 border-amber-300/80 shadow-md bg-gradient-to-b from-slate-200 via-slate-100 to-slate-300 flex flex-col items-center justify-center h-40 sm:h-44",children:[d.jsx("div",{className:"absolute inset-0 opacity-45 pointer-events-none",style:{background:`radial-gradient(circle at 50% 50%, ${i.themeColor} 0%, transparent 70%)`}}),d.jsx("div",{className:"absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/25 to-transparent z-15"}),d.jsx("img",{src:i.image,alt:i.name,className:"relative z-10 h-32 sm:h-36 w-auto object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.4)] transition-transform hover:scale-105"}),d.jsxs("div",{className:"absolute bottom-0 inset-x-0 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 py-0.5 px-2 text-[8px] font-extrabold text-slate-700 flex items-center justify-between border-t border-amber-300/80 z-20",children:[d.jsxs("span",{children:["NO. ",String(i.id).padStart(3,"0")," ",i.title]}),d.jsxs("span",{children:["ATK: ",l]})]})]}),d.jsxs("div",{className:"space-y-1.5 bg-slate-50/90 rounded-lg p-2 border border-slate-200 shadow-sm",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between",children:[d.jsxs("div",{className:"flex items-center gap-1",children:[d.jsx("span",{className:"h-3.5 w-3.5 rounded-full flex items-center justify-center text-[8px] text-white",style:{background:n.bg},children:n.icon}),d.jsx("span",{className:"h-3.5 w-3.5 rounded-full flex items-center justify-center text-[8px] text-white",style:{background:n.bg},children:n.icon}),d.jsx("span",{className:"text-[11px] sm:text-xs font-black text-slate-900 ml-0.5",children:i.ability})]}),d.jsxs("span",{className:"text-xs sm:text-sm font-black text-slate-900 font-mono",children:[l,"+"]})]}),d.jsx("p",{className:"text-[10px] text-slate-600 leading-snug mt-0.5 line-clamp-2",children:i.description})]}),d.jsxs("div",{className:"flex items-center justify-between pt-1 border-t border-slate-200/80 text-[9px]",children:[d.jsx("span",{className:"font-bold text-slate-400",children:"Battle Cry:"}),d.jsxs("span",{className:"font-extrabold text-indigo-600 italic",children:["“",i.soundEffect,"”"]})]})]}),d.jsxs("div",{className:"grid grid-cols-3 gap-1 pt-1.5 border-t border-slate-300 text-[8px] font-bold text-slate-600 text-center",children:[d.jsxs("div",{children:[d.jsx("span",{className:"block text-[7px] text-slate-400 uppercase",children:"Weakness"}),d.jsxs("span",{className:"font-black text-rose-600",children:[a.weakness.icon," ",a.weakness.mult]})]}),d.jsxs("div",{children:[d.jsx("span",{className:"block text-[7px] text-slate-400 uppercase",children:"Resistance"}),d.jsxs("span",{className:"font-black text-emerald-600",children:[a.resistance.icon," ",a.resistance.val]})]}),d.jsxs("div",{children:[d.jsx("span",{className:"block text-[7px] text-slate-400 uppercase",children:"Retreat"}),d.jsx("span",{className:"font-black text-slate-700",children:a.retreat})]})]}),d.jsxs("div",{className:"flex items-center justify-between text-[7px] font-semibold text-slate-400 pt-1 border-t border-slate-200",children:[d.jsx("span",{className:"font-bold text-slate-500",children:"1st Edition • PROMO"}),d.jsxs("span",{className:"font-black text-slate-700",children:[String(i.id).padStart(3,"0"),"/100 ",i.stars]}),d.jsx("span",{className:"font-bold text-slate-500",children:"VER: 2026.1"})]})]})]})},eu=({isOpen:i,stage:e,pulls:t,onRip:n,onClose:a,onSelectCard:s})=>{const[r,o]=Pe.useState(null),[c,l]=Pe.useState(!1),[h,f]=Pe.useState({x:0,y:0}),[u,p]=Pe.useState(!1),_=Pe.useRef(null);if(vd.useEffect(()=>{t&&t.length>0&&(o(t[0]),l(!1),f({x:0,y:0}))},[t]),!i)return null;const S=r||t[0]||ft[10],g=w=>{if(!_.current)return;const M=_.current.getBoundingClientRect(),P=w.clientX-M.left-M.width/2,v=w.clientY-M.top-M.height/2;f({x:-(v/(M.height/2))*22,y:P/(M.width/2)*22})},m=()=>f({x:0,y:0}),E=()=>p(!0),A=w=>{if(!_.current||!w.touches||!w.touches[0])return;const M=_.current.getBoundingClientRect(),P=w.touches[0].clientX-M.left-M.width/2,v=w.touches[0].clientY-M.top-M.height/2,T=Math.max(-M.height/2,Math.min(M.height/2,v)),D=Math.max(-M.width/2,Math.min(M.width/2,P));f({x:-(T/(M.height/2))*22,y:D/(M.width/2)*22})},b=()=>{p(!1),f({x:0,y:0})};return d.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fade-in select-none",children:[d.jsxs("div",{className:"absolute inset-0 pointer-events-none overflow-hidden",children:[d.jsx("div",{className:"absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[500px] rounded-full bg-cyan-500/25 blur-[140px]"}),d.jsx("div",{className:"absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[500px] rounded-full bg-amber-500/25 blur-[140px]"})]}),d.jsx("button",{type:"button",onClick:a,className:"absolute top-6 right-6 z-50 h-11 w-11 rounded-full border border-slate-700 bg-slate-900/90 text-slate-300 hover:text-white hover:border-slate-500 flex items-center justify-center transition-all shadow-xl hover:scale-105",title:"Tutup / Simpan ke Binder",children:d.jsx(tr,{className:"text-xl"})}),d.jsx("div",{className:"relative z-10 flex flex-col items-center max-w-lg w-full",children:e!=="revealed"?d.jsxs("div",{className:"flex flex-col items-center",children:[d.jsxs("div",{className:"flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-xs font-black text-cyan-300 mb-5 shadow-[0_0_20px_rgba(6,182,212,0.4)] animate-bounce",children:[d.jsx(fs,{className:"text-amber-400 text-sm"}),d.jsx("span",{children:e==="sealed"?"SENTUH / KLIK UNTUK BREWEK PACK! ✂️":"⚡ MEMBUKA FOIL BOOSTER..."})]}),d.jsxs("div",{onClick:e==="sealed"?n:void 0,className:`relative w-72 h-[420px] rounded-2xl cursor-pointer transition-all duration-300 group ${e==="sealed"?"hover:scale-105 active:scale-95 shadow-[0_0_60px_rgba(6,182,212,0.5)]":"animate-pulse"}`,children:[d.jsxs("div",{className:`relative w-full h-16 rounded-t-2xl z-30 overflow-hidden border-t-2 border-x-2 border-amber-300/80 transition-all duration-700 ${e==="ripping"?"-translate-y-28 -rotate-15 opacity-0 pointer-events-none":"shadow-md"}`,style:{background:"linear-gradient(135deg, #1e293b 0%, #334155 30%, #f59e0b 50%, #1e293b 80%, #0f172a 100%)"},children:[d.jsx("div",{className:"w-full h-4 border-b border-amber-400/60 flex items-center justify-around opacity-75",style:{backgroundImage:"repeating-linear-gradient(90deg, #f59e0b, #f59e0b 2px, #0f172a 2px, #0f172a 4px)"}}),d.jsxs("div",{className:"flex items-center justify-between px-4 pt-2",children:[d.jsxs("div",{className:"flex items-center gap-1.5 text-[10px] font-black text-amber-300",children:[d.jsx(fs,{className:"animate-bounce"}),d.jsx("span",{children:"SOBEK DI SINI"})]}),d.jsx("span",{className:"text-[9px] font-mono text-cyan-300",children:"POKÉTECH"})]})]}),d.jsx("div",{className:`w-full h-1.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent transition-opacity duration-300 ${e==="ripping"?"opacity-100 shadow-[0_0_25px_#22d3ee]":"opacity-50"}`}),d.jsxs("div",{className:"relative w-full h-[354px] -mt-1 rounded-b-2xl overflow-hidden border-b-4 border-x-2 border-amber-400/80 p-4 flex flex-col items-center justify-between shadow-2xl z-20",style:{background:"radial-gradient(circle at 50% 30%, #1e3a8a 0%, #0f172a 60%, #020617 100%)"},children:[d.jsx("div",{className:"absolute inset-0 opacity-35 mix-blend-color-dodge pointer-events-none",style:{background:"linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.85) 40%, rgba(236,72,153,0.6) 50%, rgba(6,182,212,0.6) 60%, transparent 80%)"}}),d.jsxs("div",{className:"text-center pt-2 relative z-10",children:[d.jsx("span",{className:"text-[9px] font-black tracking-widest text-amber-400 uppercase",children:"100 CARDS EXPANSION"}),d.jsx("h3",{className:"text-2xl font-black text-white tracking-tight uppercase",style:{fontFamily:"'Impact', 'Arial Black', sans-serif",WebkitTextStroke:"1px #1e3a8a",textShadow:"0 0 15px rgba(251,191,36,0.7)"},children:"POKÉTECH TCG"})]}),d.jsxs("div",{className:"relative my-auto flex items-center justify-center",children:[d.jsx("div",{className:"h-28 w-28 rounded-full bg-cyan-400/20 blur-xl absolute"}),d.jsx("img",{src:Kr,alt:"Booster Cover",className:"h-32 w-32 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] transition-transform group-hover:scale-110 duration-300"})]}),d.jsx("div",{className:"w-full text-center border-t border-slate-700/80 pt-2 relative z-10",children:d.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-[10px] font-black text-amber-300",children:[d.jsx(es,{})," Berisi ",t.length," Kartu Tersegel"]})}),d.jsx("div",{className:"absolute bottom-0 inset-x-0 h-3 border-t border-amber-400/60",style:{backgroundImage:"repeating-linear-gradient(90deg, #f59e0b, #f59e0b 2px, #0f172a 2px, #0f172a 4px)"}})]}),e==="ripping"&&d.jsxs("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none z-40",children:[d.jsx("div",{className:"w-48 h-[600px] bg-gradient-to-t from-transparent via-cyan-300 to-transparent blur-md animate-ping opacity-90"}),d.jsx("div",{className:"absolute top-1/4 px-4 py-2 rounded-2xl bg-amber-400 text-slate-950 font-black text-lg shadow-[0_0_30px_#fbbf24] animate-bounce",children:"⚡ BREWEEKKK!! ✂️✨"})]})]}),e==="sealed"&&d.jsxs("button",{type:"button",onClick:n,className:"mt-6 flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 font-black text-sm shadow-[0_0_30px_rgba(251,191,36,0.7)] hover:scale-105 active:scale-95 transition-all",children:[d.jsx(fs,{className:"text-lg"})," SOBEK PACK SEKARANG! ✂️"]})]}):d.jsxs("div",{className:"flex flex-col items-center animate-scale-up w-full",children:[d.jsxs("div",{className:"inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-cyan-950/90 border border-cyan-400/50 text-xs font-black text-cyan-300 mb-3 shadow-[0_0_20px_rgba(6,182,212,0.4)]",children:["🎉 PULL BERHASIL: ",S.name," (",S.rarity,")"]}),d.jsx("div",{style:{perspective:"1200px"},className:"w-[290px] sm:w-[320px] aspect-[2.5/3.5] relative z-20 touch-manipulation mb-3",onMouseMove:g,onMouseLeave:m,onTouchStart:E,onTouchMove:A,onTouchEnd:b,children:d.jsxs("div",{ref:_,className:"relative w-full h-full cursor-grab active:cursor-grabbing select-none",style:{transformStyle:"preserve-3d",transform:`rotateX(${h.x}deg) rotateY(${h.y+(c?180:0)}deg)`,transition:u?"none":"transform 0.45s cubic-bezier(0.34, 1.25, 0.64, 1)"},title:"Geser atau sentuh kartu untuk memiringkan 3D!",children:[d.jsx("div",{className:"absolute inset-0 w-full h-full",style:{backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"},children:d.jsx(uc,{card:S,tilt:h})}),d.jsx("div",{className:"absolute inset-0 w-full h-full",style:{backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden",transform:"rotateY(180deg)"},children:d.jsx(cc,{})})]})}),d.jsxs("div",{className:"flex items-center gap-2 mb-4",children:[d.jsxs("button",{type:"button",onClick:()=>{l(!c),f({x:0,y:0})},className:"rounded-full border border-cyan-500/50 bg-slate-900/90 px-4 py-1.5 text-xs font-black text-cyan-300 hover:text-white hover:bg-slate-800 flex items-center gap-1.5 shadow-md transition-all",children:[d.jsx(lc,{className:c?"rotate-180 text-amber-400":"text-cyan-400"}),d.jsx("span",{children:c?"Lihat Depan":"🔄 Balik 3D"})]}),d.jsx("span",{className:"text-[10px] font-semibold text-slate-400",children:"Geser jari untuk tilt 3D"})]}),t.length>1&&d.jsxs("div",{className:"w-full mb-4",children:[d.jsxs("p",{className:"text-[11px] text-center text-amber-300 font-bold mb-2",children:["Pilih kartu untuk di-preview (",t.length," Kartu):"]}),d.jsx("div",{className:"flex gap-2 overflow-x-auto pb-2 px-1 justify-center max-w-md mx-auto",children:t.map((w,M)=>d.jsxs("button",{type:"button",onClick:()=>{o(w),l(!1),s&&s(w)},className:`h-14 w-11 rounded-xl p-1 border-2 flex flex-col items-center justify-between bg-slate-900 shrink-0 transition-all cursor-pointer ${w.id===S.id?"border-cyan-400 ring-2 ring-cyan-400/80 scale-110 shadow-[0_0_15px_#22d3ee] bg-cyan-950/60":"border-slate-700 opacity-70 hover:opacity-100 hover:scale-105 hover:border-slate-500"}`,title:`Klik untuk lihat ${w.name} (${w.rarity})`,children:[d.jsx("img",{src:w.image,alt:w.name,className:"h-8 w-8 object-contain"}),d.jsx("span",{className:"text-[7px] font-black uppercase",style:{color:w.themeColor},children:w.rarity})]},M))})]}),d.jsxs("button",{type:"button",onClick:a,className:"flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 hover:from-blue-500 hover:to-cyan-400 text-white font-black text-sm shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:scale-105 active:scale-95 transition-all",children:["Simpan ke Album Binder ",d.jsx(Xa,{})]})]})})]})},tu=()=>{const[i,e]=Pe.useState(()=>{const z=localStorage.getItem("bimo_poketech_unlocked");return z?JSON.parse(z):[11]}),[t,n]=Pe.useState(ft[10]),[a,s]=Pe.useState(!1),[r,o]=Pe.useState([]),[c,l]=Pe.useState(()=>parseInt(localStorage.getItem("bimo_poketech_pulls")||"0",10)),[h,f]=Pe.useState("ALL"),[u,p]=Pe.useState(""),[_,S]=Pe.useState(!1),[g,m]=Pe.useState("vault"),[E,A]=Pe.useState(()=>parseInt(localStorage.getItem("bimo_poketech_stardust")||"35",10)),[b,w]=Pe.useState(()=>{const z=localStorage.getItem("bimo_poketech_shiny");return z?JSON.parse(z):[]}),[M,P]=Pe.useState(()=>{const z=localStorage.getItem("bimo_poketech_bosses");return z?JSON.parse(z):[]}),[v,T]=Pe.useState(()=>localStorage.getItem("bimo_poketech_muted")==="true"),D=()=>{T(z=>{const X=!z;return localStorage.setItem("bimo_poketech_muted",X.toString()),X||bn("click",!1),X})},L=z=>{bn(z,v)},[B,te]=Pe.useState(!1),[J,W]=Pe.useState(!1),[Q,K]=Pe.useState(0),[re,le]=Pe.useState(null),N=[{label:"+50 Stardust ⭐",icon:"⭐",type:"stardust",amount:50,color:"#f59e0b"},{label:"Free 3x Pack 🎴",icon:"🎴",type:"pack",amount:3,color:"#06b6d4"},{label:"+100 Stardust 🌟",icon:"🌟",type:"stardust",amount:100,color:"#ec4899"},{label:"Free 1x Pack 📦",icon:"📦",type:"pack",amount:1,color:"#10b981"},{label:"+75 Stardust 💫",icon:"💫",type:"stardust",amount:75,color:"#8b5cf6"},{label:"Free 5x Mega 🚀",icon:"🚀",type:"pack",amount:5,color:"#3b82f6"},{label:"JACKPOT +250 ⭐ 👑",icon:"👑",type:"stardust",amount:250,color:"#e11d48"},{label:"+35 Stardust ⭐",icon:"✨",type:"stardust",amount:35,color:"#d97706"}],R=()=>{if(J)return;W(!0),le(null),L("rip");const z=Math.floor(Math.random()*N.length),X=5+Math.floor(Math.random()*3),H=360/N.length,U=X*360+(N.length-z)*H-H/2;K(ye=>ye+U),setTimeout(()=>{W(!1);const ye=N[z];le(ye),bn("celebration"),ye.type==="stardust"&&A(Te=>{const Ee=Te+ye.amount;return localStorage.setItem("bimo_poketech_stardust",Ee.toString()),Ee}),fn({particleCount:160,spread:85,origin:{y:.5},colors:["#fbbf24","#38bdf8","#ec4899","#22c55e","#a855f7"]})},3800)},[ne,ge]=Pe.useState(!1),[ie,fe]=Pe.useState("sealed"),[q,ee]=Pe.useState([]),[se,xe]=Pe.useState({x:0,y:0}),[he,pe]=Pe.useState(!1),Ge=Pe.useRef(null),Ce=Pe.useRef({x:0,y:0}),Le=ic(),ce=z=>{if(!Ge.current)return;const X=Ge.current.getBoundingClientRect(),H=z.clientX-X.left-X.width/2,U=z.clientY-X.top-X.height/2;xe({x:-(U/(X.height/2))*22,y:H/(X.width/2)*22})},ve=()=>{xe({x:0,y:0})},Be=z=>{if(pe(!0),z.touches&&z.touches[0]&&Ge.current){const X=Ge.current.getBoundingClientRect();Ce.current={x:z.touches[0].clientX-X.left-X.width/2,y:z.touches[0].clientY-X.top-X.height/2}}},Ye=z=>{if(!Ge.current||!z.touches||!z.touches[0])return;const X=Ge.current.getBoundingClientRect(),H=z.touches[0].clientX-X.left-X.width/2,U=z.touches[0].clientY-X.top-X.height/2,ye=Math.max(-X.height/2,Math.min(X.height/2,U)),Te=Math.max(-X.width/2,Math.min(X.width/2,H));xe({x:-(ye/(X.height/2))*22,y:Te/(X.width/2)*22})},We=()=>{pe(!1),xe({x:0,y:0})},Je=()=>{const z=Math.random()*100;let X;return z<6?X=ft.filter(H=>H.rarity==="UR"):z<22?X=ft.filter(H=>H.rarity==="SSR"):z<52?X=ft.filter(H=>H.rarity==="SR"):z<85?X=ft.filter(H=>H.rarity==="Rare"):X=ft.filter(H=>H.rarity==="Common"),X[Math.floor(Math.random()*X.length)]},ct=z=>{z==="UR"?(fn({particleCount:160,spread:100,origin:{y:.5},colors:["#ff007f","#ffea00","#00f0ff","#7928ca","#00ff66","#ffffff"]}),setTimeout(()=>{fn({particleCount:90,angle:60,spread:80,origin:{x:0},colors:["#ffea00","#ff007f","#00f0ff"]}),fn({particleCount:90,angle:120,spread:80,origin:{x:1},colors:["#ffea00","#ff007f","#00f0ff"]})},250)):fn(z==="SSR"?{particleCount:100,spread:75,origin:{y:.6},colors:["#f59e0b","#fbbf24","#eab308","#ffffff","#f97316"]}:z==="SR"?{particleCount:65,spread:60,origin:{y:.65},colors:["#9333ea","#a855f7","#c084fc","#3b82f6"]}:z==="Rare"?{particleCount:40,spread:45,origin:{y:.7},colors:["#0284c7","#38bdf8","#06b6d4"]}:{particleCount:20,spread:30,origin:{y:.75},colors:["#10b981","#34d399"]})},rt=(z=1)=>{const X=[];for(let U=0;U<z;U++)X.push(Je());const H={UR:5,SSR:4,SR:3,Rare:2,Common:1};X.sort((U,ye)=>H[ye.rarity]-H[U.rarity]),ee(X),fe("sealed"),ge(!0)},G=()=>{bn("rip"),fe("ripping");const z=q[0]||ft[10];setTimeout(()=>{bn("celebration"),fe("revealed"),n(z),s(!1),o(q),e(X=>{const H=new Set([...X,...q.map(ye=>ye.id)]),U=Array.from(H);return localStorage.setItem("bimo_poketech_unlocked",JSON.stringify(U)),U}),l(X=>{const H=X+q.length;return localStorage.setItem("bimo_poketech_pulls",H.toString()),H}),A(X=>{const H=X+q.length*5;return localStorage.setItem("bimo_poketech_stardust",H.toString()),H}),ct(z.rarity)},700)},bt=z=>{P(X=>{const H=Array.from(new Set([...X,z]));return localStorage.setItem("bimo_poketech_bosses",JSON.stringify(H)),H}),A(X=>{const H=X+30;return localStorage.setItem("bimo_poketech_stardust",H.toString()),H}),setTimeout(()=>{rt(1)},1200)},tt=(z,X)=>{w(H=>{const U=Array.from(new Set([...H,z]));return localStorage.setItem("bimo_poketech_shiny",JSON.stringify(U)),U}),A(H=>{const U=Math.max(0,H-X);return localStorage.setItem("bimo_poketech_stardust",U.toString()),U})},C=async(z,X=!1)=>{if(!z)return;L("shiny");const H=document.createElement("canvas");H.width=800,H.height=1120;const U=H.getContext("2d"),ye=dc(z,X),Te=U.createLinearGradient(0,0,800,1120);X?(Te.addColorStop(0,"#ffd700"),Te.addColorStop(.25,"#ff007f"),Te.addColorStop(.5,"#8b5cf6"),Te.addColorStop(.75,"#00ffff"),Te.addColorStop(1,"#ffd700")):z.rarity==="UR"?(Te.addColorStop(0,"#ffd700"),Te.addColorStop(.3,"#ec4899"),Te.addColorStop(.7,"#8b5cf6"),Te.addColorStop(1,"#00ffff")):z.rarity==="SSR"?(Te.addColorStop(0,"#fef08a"),Te.addColorStop(.5,"#f59e0b"),Te.addColorStop(1,"#d97706")):z.rarity==="SR"?(Te.addColorStop(0,"#e9d5ff"),Te.addColorStop(.5,"#a855f7"),Te.addColorStop(1,"#7e22ce")):(Te.addColorStop(0,"#f8fafc"),Te.addColorStop(1,"#64748b"));const Ee=36;U.fillStyle=Te,U.beginPath(),U.roundRect(0,0,800,1120,Ee),U.fill();const me=24;U.fillStyle="#ffffff",U.beginPath(),U.roundRect(me,me,800-me*2,1120-me*2,Ee-8),U.fill();const ke=U.createLinearGradient(0,me,0,1120-me);ke.addColorStop(0,"#f8fafc"),ke.addColorStop(.5,"#ffffff"),ke.addColorStop(1,"#f1f5f9"),U.fillStyle=ke,U.fill(),U.font="900 24px sans-serif",U.fillStyle=X?"#ec4899":z.badgeBg||"#eab308",U.fillText(X?"✨ SHINY EX":`${z.rarity} EX`,me+20,me+48),U.font="900 36px sans-serif",U.fillStyle="#0f172a",U.fillText(z.name,me+20,me+92),U.font="900 24px sans-serif",U.fillStyle="#64748b",U.fillText("HP",800-me-160,me+88),U.font="900 42px monospace",U.fillStyle="#e11d48",U.fillText(`${ye.hp}`,800-me-120,me+92);const De=me+20,He=me+115,k=800-(me+20)*2,_e=460,oe=U.createLinearGradient(De,He,De+k,He+_e);oe.addColorStop(0,"#cbd5e1"),oe.addColorStop(.5,z.themeColor||"#e2e8f0"),oe.addColorStop(1,"#94a3b8"),U.fillStyle=oe,U.beginPath(),U.roundRect(De,He,k,_e,20),U.fill();const be=new Image;be.crossOrigin="anonymous",be.src=z.image,await new Promise(it=>{be.onload=()=>{const Pt=be.width/be.height,Nt=_e-40,qn=Nt*Pt,Xt=De+(k-qn)/2,Yn=He+(_e-Nt)/2;U.drawImage(be,Xt,Yn,qn,Nt),it()},be.onerror=()=>it()}),U.fillStyle="#fef08a",U.fillRect(De,He+_e-32,k,32),U.fillStyle="#1e293b",U.font="800 16px sans-serif",U.fillText(`NO. ${String(z.id).padStart(3,"0")} • ${z.title}`,De+16,He+_e-10),U.fillText(`ATK: ${ye.atk}`,De+k-110,He+_e-10);const we=He+_e+25;U.fillStyle="#f8fafc",U.strokeStyle="#e2e8f0",U.lineWidth=3,U.beginPath(),U.roundRect(De,we,k,280,16),U.fill(),U.stroke(),U.fillStyle="#0f172a",U.font="900 28px sans-serif",U.fillText(`⚡ ${z.ability}`,De+24,we+50),U.font="900 32px monospace",U.fillText(`${ye.atk*2}+`,De+k-100,we+50),U.fillStyle="#475569",U.font="500 20px sans-serif";const ue=z.description.split(" ");let Fe="",Ue=we+100;for(let it=0;it<ue.length;it++){const Pt=Fe+ue[it]+" ";U.measureText(Pt).width>k-48&&it>0?(U.fillText(Fe,De+24,Ue),Fe=ue[it]+" ",Ue+=30):Fe=Pt}U.fillText(Fe,De+24,Ue),U.font="italic 700 18px sans-serif",U.fillStyle="#6366f1",U.fillText(`"${z.soundEffect}"`,De+24,we+240),U.font="800 15px sans-serif",U.fillStyle="#94a3b8",U.textAlign="center",U.fillText("⚔️ POKÉTECH TCG • BIMO'S SPECIAL COLLECTOR EDITION • 100 CARDS 🎮",400,1120-me-12);const ut=document.createElement("a");ut.download=`poketech-${z.name.toLowerCase().replace(/[^a-z0-9]/g,"_")}${X?"-shiny":""}.png`,ut.href=H.toDataURL("image/png"),ut.click()},x=()=>{localStorage.removeItem("bimo_poketech_unlocked"),localStorage.removeItem("bimo_poketech_pulls"),localStorage.removeItem("bimo_poketech_stardust"),localStorage.removeItem("bimo_poketech_shiny"),localStorage.removeItem("bimo_poketech_bosses"),e([11]),n(ft[10]),s(!1),o([]),l(0),A(35),w([]),P([]),S(!1)},V=Math.round(i.length/ft.length*100),Z=Pe.useMemo(()=>{const z=i.some(X=>{const H=ft.find(U=>U.id===X);return H&&H.rarity==="UR"});return{totalPulls:c,unlockedCount:i.length,hasUR:z,bossesDefeated:M,shinyCount:b.length}},[c,i,M,b]),ae=Pe.useMemo(()=>ft.filter(z=>{const X=h==="ALL"||z.rarity===h,H=z.name.toLowerCase().includes(u.toLowerCase())||z.element.toLowerCase().includes(u.toLowerCase())||z.title.toLowerCase().includes(u.toLowerCase());return X&&H}),[h,u]);return d.jsxs("section",{id:"dev-gacha",className:"relative overflow-hidden py-24 text-white transition-colors duration-300",style:{background:"linear-gradient(180deg, #070d1e 0%, #0d1b3e 40%, #0b1531 80%, #060b18 100%)",fontFamily:"'Fredoka', 'Plus Jakarta Sans', sans-serif"},children:[d.jsx(eu,{isOpen:ne,stage:ie,pulls:q,onRip:G,onClose:()=>ge(!1),onSelectCard:z=>n(z)}),d.jsx("div",{className:"absolute inset-0 pointer-events-none opacity-20",style:{backgroundImage:`
            linear-gradient(to right, rgba(56, 189, 248, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.15) 1px, transparent 1px)
          `,backgroundSize:"40px 40px"}}),d.jsx("div",{className:"absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full pointer-events-none blur-[140px] opacity-25 transition-all duration-700",style:{background:t.themeColor||"#2563eb"}}),d.jsx("div",{className:"absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full border border-cyan-500/15 pointer-events-none"}),d.jsx("div",{className:"absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[450px] h-[450px] rounded-full border border-blue-500/10 pointer-events-none"}),d.jsxs("div",{ref:Le,className:"container relative z-10 mx-auto px-6 pt-6 md:px-12 lg:px-24",children:[d.jsxs("div",{className:"reveal mb-10 text-center max-w-2xl mx-auto",children:[d.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border-2 border-cyan-400 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.5)] backdrop-blur-md mb-3 animate-pulse",children:[d.jsx("span",{className:"text-base",children:"⚡"}),d.jsx("span",{children:"POKÉTECH BATTLE STADIUM • 100 CARDS"}),d.jsx("span",{className:"text-base",children:"🎴✨"})]}),d.jsxs("h2",{className:"text-3xl font-black leading-tight text-white md:text-5xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] tracking-tight",children:["PokéTech ",d.jsx("span",{className:"bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(251,191,36,0.6)]",children:"TCG Stadium"})," 🎮"]}),d.jsxs("p",{className:"mt-3 text-sm leading-relaxed text-slate-300 font-medium",children:["Buka booster pack dan sobek bungkusnya untuk mendapatkan kartu ",d.jsx("strong",{children:"PokéTech EX & UR"}),"! Geser kartu untuk rotasi 3D comfy ala Pokémon TCG Pocket!"]})]}),d.jsxs("div",{className:"reveal flex flex-wrap items-center justify-center gap-2.5 mb-8","data-delay":"50",children:[d.jsxs("button",{type:"button",onClick:()=>{bn("click"),m("vault")},className:`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 border-2 transition-all shadow-md ${g==="vault"?"bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.6)] scale-105":"bg-slate-900/90 text-slate-300 border-slate-800 hover:border-amber-400/50 hover:text-white"}`,children:[d.jsx("span",{children:"🧰"}),d.jsx("span",{children:"POKÉ-VAULT & GACHA"})]}),d.jsxs("button",{type:"button",onClick:()=>{L("click"),m("battle")},className:`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 border-2 transition-all shadow-md ${g==="battle"?"bg-gradient-to-r from-rose-500 to-orange-500 text-white border-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.6)] scale-105 animate-pulse":"bg-slate-900/90 text-slate-300 border-slate-800 hover:border-rose-400/50 hover:text-white"}`,children:[d.jsx("span",{children:"⚔️"}),d.jsx("span",{children:"GYM BATTLE ARENA"}),d.jsx("span",{className:"text-[9px] bg-rose-950 text-rose-300 px-1.5 py-0.5 rounded-full border border-rose-500/50 font-bold",children:"VS BOSS"})]}),d.jsxs("button",{type:"button",onClick:()=>{L("click"),m("fusion")},className:`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 border-2 transition-all shadow-md ${g==="fusion"?"bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.6)] scale-105":"bg-slate-900/90 text-slate-300 border-slate-800 hover:border-indigo-400/50 hover:text-white"}`,children:[d.jsx("span",{children:"✨"}),d.jsx("span",{children:"SHINY FUSION LAB"}),d.jsxs("span",{className:"text-[9px] bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded-full font-black",children:["⭐ ",E]})]}),d.jsxs("button",{type:"button",onClick:()=>{L("click"),m("achievements")},className:`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 border-2 transition-all shadow-md ${g==="achievements"?"bg-gradient-to-r from-sky-400 to-cyan-500 text-slate-950 border-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.6)] scale-105":"bg-slate-900/90 text-slate-300 border-slate-800 hover:border-sky-400/50 hover:text-white"}`,children:[d.jsx("span",{children:"🏆"}),d.jsx("span",{children:"ACHIEVEMENTS"})]}),d.jsxs("button",{type:"button",onClick:()=>{L("click"),te(!0)},className:"px-3.5 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-1.5 border-2 border-amber-400 bg-gradient-to-r from-amber-500 via-pink-500 to-indigo-500 text-white shadow-[0_0_15px_rgba(251,191,36,0.6)] hover:scale-105 active:scale-95 transition-all animate-bounce",children:[d.jsx("span",{children:"🎰"}),d.jsx("span",{children:"LUCKY SPIN"})]}),d.jsxs("button",{type:"button",onClick:D,className:`px-3 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-1.5 border-2 transition-all shadow-md ${v?"bg-slate-900/90 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-white":"bg-emerald-950/90 text-emerald-300 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"}`,title:v?"Suara dinonaktifkan (Klik untuk aktifkan)":"Suara aktif (Klik untuk mute)",children:[d.jsx("span",{children:v?"🔇":"🔊"}),d.jsx("span",{children:v?"MUTE":"SOUND ON"})]})]}),g==="vault"?d.jsxs("div",{className:"grid gap-8 lg:grid-cols-[1fr_1.35fr] items-start max-w-6xl mx-auto animate-fadeIn",children:[d.jsxs("div",{className:"flex flex-col items-center w-full max-w-[360px] sm:max-w-[400px] mx-auto",children:[d.jsxs("div",{className:"relative w-full flex flex-col items-center",children:[d.jsx("div",{style:{perspective:"1200px"},className:"w-full max-w-[320px] sm:max-w-[340px] aspect-[2.5/3.5] relative z-20 touch-manipulation",onMouseMove:ce,onMouseLeave:ve,onTouchStart:Be,onTouchMove:Ye,onTouchEnd:We,children:d.jsxs("div",{ref:Ge,className:"relative w-full h-full cursor-grab active:cursor-grabbing select-none",style:{transformStyle:"preserve-3d",transform:`rotateX(${se.x}deg) rotateY(${se.y+(a?180:0)}deg)`,transition:he?"none":"transform 0.45s cubic-bezier(0.34, 1.25, 0.64, 1)"},title:"Geser atau arahkan kursor untuk memiringkan kartu 3D!",children:[d.jsx("div",{className:"absolute inset-0 w-full h-full",style:{backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"},children:d.jsx(uc,{card:t,tilt:se,isShiny:b.includes(t.id)})}),d.jsx("div",{className:"absolute inset-0 w-full h-full",style:{backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden",transform:"rotateY(180deg)"},children:d.jsx(cc,{})})]})}),d.jsx("div",{className:"w-64 h-14 -mt-6 rounded-[100%] pointer-events-none blur-[2px] transition-all duration-700",style:{background:`radial-gradient(ellipse at center, ${t.themeColor} 0%, rgba(6,182,212,0.4) 40%, transparent 75%)`,boxShadow:`0 0 35px ${t.themeColor}`}})]}),d.jsxs("div",{className:"mt-3 flex w-full items-center justify-between px-2 gap-2",children:[d.jsxs("button",{type:"button",onClick:()=>{L("click"),s(!a),xe({x:0,y:0})},className:"rounded-full border-2 border-cyan-400 bg-slate-900/90 px-3.5 py-2 text-xs font-black text-cyan-300 hover:text-white hover:bg-cyan-600 hover:border-cyan-300 hover:scale-105 active:scale-95 flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all backdrop-blur-md",children:[d.jsx(lc,{className:a?"rotate-180 transition-transform text-amber-400":"transition-transform text-cyan-300"}),d.jsx("span",{children:a?"Depan":"Balik 3D"})]}),d.jsxs("button",{type:"button",onClick:()=>C(t,b.includes(t.id)),className:"rounded-full border-2 border-amber-400 bg-gradient-to-r from-amber-500 to-yellow-500 px-3.5 py-2 text-xs font-black text-slate-950 hover:scale-105 active:scale-95 flex items-center gap-1.5 shadow-[0_0_15px_rgba(251,191,36,0.4)] transition-all",title:"Download Kartu Ini Sebagai Gambar HD!",children:[d.jsx("span",{children:"📸"}),d.jsx("span",{children:"Download HD"})]}),d.jsxs("div",{className:"flex items-center gap-1.5",children:[d.jsxs("span",{className:"rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 text-[11px] font-mono font-black text-amber-300 shadow-inner",children:["Pulls: ",c]}),d.jsx("button",{type:"button",onClick:()=>S(!0),className:"rounded-full border border-slate-700 bg-slate-900/90 p-2 text-xs text-slate-400 hover:text-rose-400 hover:border-rose-500 transition-all",title:"Reset Koleksi Gacha",children:d.jsx(qr,{className:"text-xs"})})]})]}),_&&d.jsxs("div",{className:"w-full rounded-2xl border border-rose-500/60 bg-rose-950/70 p-3 mt-3 text-xs flex items-center justify-between gap-2 shadow-lg",children:[d.jsx("span",{className:"font-semibold text-rose-300",children:"Reset semua kartu koleksi?"}),d.jsxs("div",{className:"flex gap-1.5 shrink-0",children:[d.jsx("button",{type:"button",onClick:x,className:"rounded-lg bg-rose-600 text-white px-2.5 py-1 font-bold hover:bg-rose-500 text-[11px]",children:"Ya, Reset"}),d.jsx("button",{type:"button",onClick:()=>S(!1),className:"rounded-lg bg-slate-800 text-slate-300 px-2.5 py-1 font-bold hover:bg-slate-700 text-[11px]",children:"Batal"})]})]}),d.jsxs("div",{className:"w-full rounded-3xl border-2 border-slate-800 bg-slate-900/95 p-4 sm:p-5 mt-4 shadow-[0_15px_35px_rgba(0,0,0,0.7)] backdrop-blur-xl",children:[d.jsxs("div",{className:"flex items-center justify-between mb-3.5",children:[d.jsxs("span",{className:"text-xs font-black text-white flex items-center gap-1.5 uppercase tracking-wider",children:[d.jsx(es,{className:"text-amber-400 animate-spin"})," BUKA BOOSTER PACK"]}),d.jsx("span",{className:"text-[10px] font-black text-cyan-300 bg-cyan-950/80 border border-cyan-400/40 px-2 py-0.5 rounded-full animate-pulse shadow-sm",children:"✂️ Sobek Foil & Dapatkan UR!"})]}),d.jsxs("div",{className:"grid grid-cols-3 gap-2.5 sm:gap-3",children:[d.jsxs("button",{type:"button",onClick:()=>{bn("click"),rt(1)},className:"flex flex-col items-center justify-center py-3 px-1 rounded-2xl bg-gradient-to-b from-yellow-300 via-yellow-400 to-amber-500 text-slate-950 font-black shadow-[0_5px_0_#b45309,0_8px_16px_rgba(245,158,11,0.4)] hover:brightness-110 active:translate-y-1 active:shadow-[0_1px_0_#b45309] transition-all group",children:[d.jsx(md,{className:"text-xl group-hover:scale-125 transition-transform mb-0.5"}),d.jsx("span",{className:"text-xs uppercase tracking-tight font-black",children:"1x Pack"})]}),d.jsxs("button",{type:"button",onClick:()=>{bn("click"),rt(5)},className:"flex flex-col items-center justify-center py-3 px-1 rounded-2xl bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-500 text-slate-950 font-black shadow-[0_5px_0_#0369a1,0_8px_16px_rgba(6,182,212,0.4)] hover:brightness-110 active:translate-y-1 active:shadow-[0_1px_0_#0369a1] transition-all group",children:[d.jsx(gd,{className:"text-xl group-hover:scale-125 transition-transform mb-0.5"}),d.jsx("span",{className:"text-xs uppercase tracking-tight font-black",children:"5x Packs"})]}),d.jsxs("button",{type:"button",onClick:()=>{bn("click"),rt(10)},className:"flex flex-col items-center justify-center py-3 px-1 rounded-2xl bg-gradient-to-b from-rose-500 via-orange-500 to-amber-400 text-white font-black shadow-[0_5px_0_#9f1239,0_8px_16px_rgba(244,63,94,0.4)] hover:brightness-110 active:translate-y-1 active:shadow-[0_1px_0_#9f1239] transition-all group",children:[d.jsx(es,{className:"text-xl group-hover:scale-125 group-hover:rotate-45 transition-transform mb-0.5"}),d.jsx("span",{className:"text-xs uppercase tracking-tight font-black",children:"10x Mega 🚀"})]})]}),d.jsxs("div",{className:"mt-3.5 flex flex-wrap items-center justify-between text-[10px] font-black text-slate-300 pt-2.5 border-t border-slate-800",children:[d.jsx("span",{className:"text-pink-400",children:"✨ UR: 6%"}),d.jsx("span",{className:"text-amber-400",children:"SSR: 16%"}),d.jsx("span",{className:"text-purple-400",children:"SR: 30%"}),d.jsx("span",{className:"text-blue-400",children:"Rare: 33%"}),d.jsx("span",{className:"text-slate-400",children:"Com: 15%"})]})]}),r.length>1&&d.jsxs("div",{className:"flex flex-wrap gap-1.5 mt-3 text-xs items-center justify-center w-full",children:[d.jsx("span",{className:"text-slate-400 text-[11px] font-semibold",children:"Hasil Pull:"}),r.map((z,X)=>d.jsxs("button",{type:"button",onClick:()=>{n(z),s(!1)},className:"rounded-xl border border-slate-700 bg-slate-900/90 px-2 py-0.5 font-bold text-[9px] text-slate-200 hover:border-cyan-400 hover:scale-105 flex items-center gap-1 shadow-sm",children:[d.jsx("span",{children:z.name.split(".")[0]}),d.jsxs("span",{className:"text-[8px] font-black",style:{color:z.themeColor},children:["(",z.rarity,")"]})]},X))]})]}),d.jsx("div",{className:"w-full",children:d.jsxs("div",{className:"relative rounded-3xl p-5 sm:p-7 shadow-2xl overflow-hidden border-4 border-[#5d4037]",style:{background:"linear-gradient(180deg, #3e2723 0%, #2b1b17 60%, #1a110d 100%)",boxShadow:"inset 0 0 40px rgba(0,0,0,0.8), 0 20px 40px rgba(0,0,0,0.6)"},children:[d.jsx("div",{className:"absolute inset-0 pointer-events-none opacity-25",style:{backgroundImage:"repeating-linear-gradient(0deg, #8d6e63, #8d6e63 2px, transparent 2px, transparent 32px)"}}),d.jsx("div",{className:"absolute top-2 left-2 h-4 w-4 rounded-sm border-2 border-amber-400 bg-amber-600/80 shadow-inner"}),d.jsx("div",{className:"absolute top-2 right-2 h-4 w-4 rounded-sm border-2 border-amber-400 bg-amber-600/80 shadow-inner"}),d.jsx("div",{className:"absolute bottom-2 left-2 h-4 w-4 rounded-sm border-2 border-amber-400 bg-amber-600/80 shadow-inner"}),d.jsx("div",{className:"absolute bottom-2 right-2 h-4 w-4 rounded-sm border-2 border-amber-400 bg-amber-600/80 shadow-inner"}),d.jsxs("div",{className:"relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 border-b-2 border-[#5d4037] pb-4",children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx("div",{className:"h-12 w-12 rounded-2xl border-2 border-amber-400 bg-gradient-to-b from-amber-500 to-yellow-600 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(251,191,36,0.5)] shrink-0",children:"🧰"}),d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("h3",{className:"text-lg sm:text-xl font-black text-amber-300 tracking-wide uppercase",style:{fontFamily:"'Fredoka', sans-serif"},children:"POKÉ-VAULT CHEST"}),d.jsxs("span",{className:"text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-700/90 text-emerald-200 border border-emerald-400 shadow-sm",children:["INV: ",i.length,"/100"]})]}),d.jsx("p",{className:"text-xs text-amber-200/80 font-semibold mt-0.5",children:"Peti Album Koleksi Kartu PokéTech 🎴✨"})]})]}),d.jsxs("div",{className:"flex items-center gap-2 self-start sm:self-auto bg-[#1a110d] px-3.5 py-1.5 rounded-xl border border-amber-500/40 shadow-inner",children:[d.jsxs("span",{className:"text-xs font-black text-emerald-400 font-mono",children:["LVL ",i.length]}),d.jsxs("span",{className:"text-[11px] font-bold text-amber-300",children:[V,"% Complete"]})]})]}),d.jsx("div",{className:"relative z-10 mb-5",children:d.jsx("div",{className:"h-3.5 w-full bg-[#1a110d] rounded-md overflow-hidden border-2 border-[#5d4037] p-0.5 shadow-inner",children:d.jsx("div",{className:"h-full bg-gradient-to-r from-emerald-500 via-green-400 to-lime-400 transition-all duration-500 rounded-sm shadow-[0_0_10px_#4ade80]",style:{width:`${V}%`}})})}),d.jsxs("div",{className:"relative z-10 flex flex-col sm:flex-row gap-2.5 mb-4",children:[d.jsxs("div",{className:"relative flex-1 flex items-center bg-[#1a110d]/90 border-2 border-[#5d4037] rounded-xl px-3 py-2 shadow-inner",children:[d.jsx(xd,{className:"text-amber-400 text-xs mr-2"}),d.jsx("input",{type:"text",value:u,onChange:z=>p(z.target.value),placeholder:"Cari kartu dalam peti...",className:"w-full bg-transparent text-xs font-bold text-amber-100 outline-none placeholder:text-amber-300/40"})]}),d.jsx("div",{className:"flex flex-wrap gap-1 text-xs",children:[{tier:"ALL",label:"💎 Semua"},{tier:"UR",label:"✨ UR"},{tier:"SSR",label:"🟡 SSR"},{tier:"SR",label:"🟣 SR"},{tier:"Rare",label:"🔵 Rare"},{tier:"Common",label:"⚪ Com"}].map(({tier:z,label:X})=>d.jsx("button",{type:"button",onClick:()=>f(z),className:`rounded-xl px-2.5 py-1 text-[11px] font-black border transition-all ${h===z?"bg-amber-400 text-[#1a110d] border-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.6)] scale-105":"bg-[#1a110d]/80 text-amber-200/70 border-[#5d4037] hover:border-amber-400/60 hover:text-white"}`,children:X},z))})]}),d.jsx("div",{className:"relative z-10 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 max-h-[380px] overflow-y-auto pr-1",children:ae.map(z=>{const X=i.includes(z.id),H=t.id===z.id,U=b.includes(z.id);return d.jsxs("button",{type:"button",onClick:()=>{X&&(n(z),s(!1))},disabled:!X,className:`p-1 rounded-xl flex flex-col items-center justify-center transition-all border-2 relative ${X?H?"bg-amber-400/20 border-amber-300 scale-105 shadow-[0_0_15px_rgba(251,191,36,0.5)] z-20":"bg-[#1a110d]/90 border-[#5d4037] hover:border-amber-400 hover:scale-105 cursor-pointer shadow-md":"opacity-35 cursor-not-allowed bg-[#140c09] border-[#3e2723]"}`,title:X?`#${z.id} ${z.name} (${z.rarity})${U?" ✨ SHINY":""}`:`#${z.id} Terkunci di dalam peti!`,children:[d.jsxs("div",{className:"relative h-11 w-11 rounded-lg overflow-hidden mb-1 flex items-center justify-center bg-[#0d0806] border border-[#3e2723] shadow-inner",children:[X?d.jsx("img",{src:z.image,alt:z.name,className:"h-full w-full object-contain p-0.5 transition-transform hover:scale-110"}):d.jsx("span",{className:"text-xs opacity-50",children:"🔒"}),U&&d.jsx("span",{className:"absolute top-0 right-0 text-[9px] animate-pulse",children:"✨"})]}),d.jsx("span",{className:"text-[8px] font-black truncate w-full text-center text-amber-100",children:X?(U?"✨":"")+z.name.split(".")[0]:"???"}),d.jsx("span",{className:"text-[7px] font-black uppercase px-1 rounded mt-0.5",style:{color:X?z.themeColor:"#795548"},children:X?U?"SHINY":z.rarity:`#${z.id}`})]},z.id)})}),V===100&&d.jsxs("div",{className:"relative z-10 rounded-2xl border-2 border-amber-400 bg-gradient-to-r from-amber-600/80 to-yellow-600/80 p-3 mt-4 text-center text-xs font-black text-amber-100 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(251,191,36,0.5)]",children:[d.jsx(Xr,{className:"text-base text-emerald-300"}),"🏆 PETI TERBUKA SEMPURNA! Selamat, kamu telah mengoleksi seluruh 100 Kartu PokéTech!"]})]})})]}):d.jsxs("div",{className:"w-full max-w-3xl mx-auto",children:[g==="battle"&&d.jsx(Kd,{unlockedIds:i,shinyIds:b,onWinReward:bt,playSound:L}),g==="fusion"&&d.jsx($d,{unlockedIds:i,shinyIds:b,onUpgradeToShiny:tt,stardust:E,playSound:L}),g==="achievements"&&d.jsx(Zd,{stats:Z})]}),B&&d.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn",children:d.jsxs("div",{className:"relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 border-4 border-amber-400 p-5 shadow-[0_0_50px_rgba(251,191,36,0.5)] text-center",children:[d.jsx("button",{type:"button",disabled:J,onClick:()=>{te(!1),le(null)},className:"absolute top-3 right-3 text-xs font-bold text-slate-400 hover:text-white px-2.5 py-1 rounded-xl bg-slate-800 border border-slate-700",children:"✕"}),d.jsxs("div",{className:"flex items-center justify-center gap-2 mb-1",children:[d.jsx("span",{className:"text-2xl",children:"🎰"}),d.jsx("h3",{className:"text-base sm:text-lg font-black text-amber-300 uppercase tracking-wide",children:"LUCKY SPIN WHEEL"})]}),d.jsx("p",{className:"text-[11px] text-slate-300 mb-3 font-semibold",children:"Putar roda hoki untuk memenangkan Stardust ⭐ & Hadiah Menarik!"}),d.jsxs("div",{className:"relative w-56 h-56 mx-auto my-3 flex items-center justify-center",children:[d.jsx("div",{className:"absolute -top-3.5 z-30 text-amber-300 text-3xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] filter",children:"▼"}),d.jsx("div",{className:"absolute inset-0 rounded-full border-4 border-amber-400 shadow-[0_0_25px_#fbbf24] pointer-events-none z-20"}),d.jsx("div",{className:"w-full h-full rounded-full relative overflow-hidden border-2 border-white/40 shadow-inner transition-transform duration-[3800ms] cubic-bezier(0.15,0.9,0.2,1)",style:{transform:`rotate(${Q}deg)`,background:"conic-gradient(#f59e0b 0deg 45deg, #06b6d4 45deg 90deg, #ec4899 90deg 135deg, #10b981 135deg 180deg, #8b5cf6 180deg 225deg, #3b82f6 225deg 270deg, #e11d48 270deg 315deg, #d97706 315deg 360deg)"},children:d.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:N.map((z,X)=>{const H=X*45+22.5;return d.jsx("div",{className:"absolute w-full h-full flex items-start justify-center pt-2.5 pointer-events-none",style:{transform:`rotate(${H}deg)`},children:d.jsxs("span",{className:"text-[9px] font-black text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] truncate max-w-[60px]",children:[z.icon," ",z.amount?z.amount:""]})},X)})})}),d.jsx("div",{className:"absolute h-11 w-11 rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 border-2 border-white shadow-xl z-20 flex items-center justify-center font-black text-xs text-slate-950",children:"⭐"})]}),re&&d.jsxs("div",{className:"my-2.5 p-2.5 rounded-2xl bg-amber-500/20 border-2 border-amber-400 text-amber-200 animate-bounce",children:[d.jsx("span",{className:"text-[10px] font-black uppercase block",children:"🎉 SELAMAT! KAMU MEMENANGKAN:"}),d.jsx("span",{className:"text-xs sm:text-sm font-black text-amber-300",children:re.label})]}),d.jsxs("button",{type:"button",disabled:J,onClick:R,className:`w-full mt-2 py-3 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-all ${J?"bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700":"bg-gradient-to-r from-amber-400 via-pink-500 to-indigo-500 text-white hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(251,191,36,0.6)]"}`,children:[d.jsx("span",{children:"🎯"}),d.jsx("span",{children:J?"SEDANG BERPUTAR...":"PUTAR RODA SEKARANG!"})]})]})})]})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $r="185",nu=0,Do=1,iu=2,qa=1,hc=2,la=3,jn=0,Wt=1,wn=2,Cn=0,Ui=1,Lo=2,Io=3,ko=4,au=5,ti=100,su=101,ru=102,ou=103,lu=104,cu=200,du=201,uu=202,hu=203,nr=204,ir=205,fu=206,pu=207,mu=208,gu=209,xu=210,vu=211,_u=212,bu=213,yu=214,ar=0,sr=1,rr=2,Bi=3,or=4,lr=5,cr=6,dr=7,Zr=0,Su=1,Mu=2,gn=0,fc=1,pc=2,mc=3,Jr=4,gc=5,xc=6,vc=7,_c=300,oi=301,zi=302,gs=303,xs=304,ds=306,ai=1e3,An=1001,ur=1002,kt=1003,Eu=1004,Ma=1005,zt=1006,vs=1007,si=1008,Zt=1009,bc=1010,yc=1011,ma=1012,Qr=1013,vn=1014,rn=1015,Pn=1016,eo=1017,to=1018,ga=1020,Sc=35902,Mc=35899,Ec=1021,Tc=1022,on=1023,Nn=1026,ri=1027,no=1028,io=1029,li=1030,ao=1031,so=1033,Ya=33776,Ka=33777,$a=33778,Za=33779,hr=35840,fr=35841,pr=35842,mr=35843,gr=36196,xr=37492,vr=37496,_r=37488,br=37489,ts=37490,yr=37491,Sr=37808,Mr=37809,Er=37810,Tr=37811,wr=37812,Ar=37813,Cr=37814,Rr=37815,Pr=37816,Nr=37817,Dr=37818,Lr=37819,Ir=37820,kr=37821,Ur=36492,Fr=36494,Or=36495,Br=36283,zr=36284,ns=36285,Gr=36286,Tu=3200,is=0,wu=1,Vn="",Vt="srgb",as="srgb-linear",ss="linear",pt="srgb",vi=7680,Uo=519,Au=512,Cu=513,Ru=514,ro=515,Pu=516,Nu=517,oo=518,Du=519,Fo=35044,Oo="300 es",mn=2e3,xa=2001;function Lu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){const i=va("canvas");return i.style.display="block",i}const Bo={};function zo(...i){const e="THREE."+i.shift();console.log(e,...i)}function wc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=wc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=wc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fi(...i){const e=i.join(" ");e in Bo||(Bo[e]=!0,Ke(...i))}function ku(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Uu={[ar]:sr,[rr]:cr,[or]:dr,[Bi]:lr,[sr]:ar,[cr]:rr,[dr]:or,[lr]:Bi};class ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Go=1234567;const ua=Math.PI/180,_a=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function lo(i,e){return(i%e+e)%e}function Fu(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function Ou(i,e,t){return i!==e?(t-i)/(e-i):0}function ha(i,e,t){return(1-t)*i+t*e}function Bu(i,e,t,n){return ha(i,e,1-Math.exp(-t*n))}function zu(i,e=1){return e-Math.abs(lo(i,e*2)-e)}function Gu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wu(i,e){return i+Math.random()*(e-i)}function ju(i){return i*(.5-Math.random())}function Xu(i){i!==void 0&&(Go=i);let e=Go+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qu(i){return i*ua}function Yu(i){return i*_a}function Ku(i){return(i&i-1)===0&&i!==0}function $u(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ju(i,e,t,n,a){const s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+n)/2),h=r((e+n)/2),f=s((e-n)/2),u=r((e-n)/2),p=s((n-e)/2),_=r((n-e)/2);switch(a){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*p,o*h,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ho={DEG2RAD:ua,RAD2DEG:_a,generateUUID:Wi,clamp:st,euclideanModulo:lo,mapLinear:Fu,inverseLerp:Ou,lerp:ha,damp:Bu,pingpong:zu,smoothstep:Gu,smootherstep:Hu,randInt:Vu,randFloat:Wu,randFloatSpread:ju,seededRandom:Xu,degToRad:qu,radToDeg:Yu,isPowerOfTwo:Ku,ceilPowerOfTwo:$u,floorPowerOfTwo:Zu,setQuaternionFromProperEuler:Ju,normalize:Gt,denormalize:ki},Mo=class Mo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mo.prototype.isVector2=!0;let je=Mo;class ji{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let c=n[a+0],l=n[a+1],h=n[a+2],f=n[a+3],u=s[r+0],p=s[r+1],_=s[r+2],S=s[r+3];if(f!==S||c!==u||l!==p||h!==_){let g=c*u+l*p+h*_+f*S;g<0&&(u=-u,p=-p,_=-_,S=-S,g=-g);let m=1-o;if(g<.9995){const E=Math.acos(g),A=Math.sin(E);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A,c=c*m+u*o,l=l*m+p*o,h=h*m+_*o,f=f*m+S*o}else{c=c*m+u*o,l=l*m+p*o,h=h*m+_*o,f=f*m+S*o;const E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,a,s,r){const o=n[a],c=n[a+1],l=n[a+2],h=n[a+3],f=s[r],u=s[r+1],p=s[r+2],_=s[r+3];return e[t]=o*_+h*f+c*p-l*u,e[t+1]=c*_+h*u+l*f-o*p,e[t+2]=l*_+h*p+o*u-c*f,e[t+3]=h*_-o*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(a/2),f=o(s/2),u=c(n/2),p=c(a/2),_=c(s/2);switch(r){case"XYZ":this._x=u*h*f+l*p*_,this._y=l*p*f-u*h*_,this._z=l*h*_+u*p*f,this._w=l*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+l*p*_,this._y=l*p*f-u*h*_,this._z=l*h*_-u*p*f,this._w=l*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-l*p*_,this._y=l*p*f+u*h*_,this._z=l*h*_+u*p*f,this._w=l*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-l*p*_,this._y=l*p*f+u*h*_,this._z=l*h*_-u*p*f,this._w=l*h*f+u*p*_;break;case"YZX":this._x=u*h*f+l*p*_,this._y=l*p*f+u*h*_,this._z=l*h*_-u*p*f,this._w=l*h*f-u*p*_;break;case"XZY":this._x=u*h*f-l*p*_,this._y=l*p*f-u*h*_,this._z=l*h*_+u*p*f,this._w=l*h*f+u*p*_;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(r-a)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+l)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(s-l)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(r-a)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+a*l-s*c,this._y=a*h+r*c+s*o-n*l,this._z=s*h+r*l+n*c-a*o,this._w=r*h-n*o-a*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Eo=class Eo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*a-o*n),h=2*(o*t-s*a),f=2*(s*n-r*t);return this.x=t+c*l+r*f-o*h,this.y=n+c*h+o*l-s*f,this.z=a+c*f+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=a*c-s*o,this.y=s*r-n*c,this.z=n*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _s.copy(this).projectOnVector(e),this.sub(_s)}reflect(e){return this.sub(_s.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eo.prototype.isVector3=!0;let F=Eo;const _s=new F,Vo=new ji,To=class To{constructor(e,t,n,a,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,c,l)}set(e,t,n,a,s,r,o,c,l){const h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],_=n[8],S=a[0],g=a[3],m=a[6],E=a[1],A=a[4],b=a[7],w=a[2],M=a[5],P=a[8];return s[0]=r*S+o*E+c*w,s[3]=r*g+o*A+c*M,s[6]=r*m+o*b+c*P,s[1]=l*S+h*E+f*w,s[4]=l*g+h*A+f*M,s[7]=l*m+h*b+f*P,s[2]=u*S+p*E+_*w,s[5]=u*g+p*A+_*M,s[8]=u*m+p*b+_*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*s*h+n*o*c+a*s*l-a*r*c}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*r-o*l,u=o*c-h*s,p=l*s-r*c,_=t*f+n*u+a*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=f*S,e[1]=(a*l-h*n)*S,e[2]=(o*n-a*r)*S,e[3]=u*S,e[4]=(h*t-a*c)*S,e[5]=(a*s-o*t)*S,e[6]=p*S,e[7]=(n*c-l*t)*S,e[8]=(r*t-n*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-a*l,a*c,-a*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bs.makeScale(e,t)),this}rotate(e){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bs.makeRotation(-e)),this}translate(e,t){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};To.prototype.isMatrix3=!0;let $e=To;const bs=new $e,Wo=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jo=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){const i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===pt&&(a.r=Rn(a.r),a.g=Rn(a.g),a.b=Rn(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(a.r=Oi(a.r),a.g=Oi(a.g),a.b=Oi(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Vn?ss:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,s){return Fi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,s)},toWorkingColorSpace:function(a,s){return Fi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:e,whitePoint:n,transfer:ss,toXYZ:Wo,fromXYZ:jo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Wo,fromXYZ:jo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}const lt=Qu();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _i;class eh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_i===void 0&&(_i=va("canvas")),_i.width=e.width,_i.height=e.height;const a=_i.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=_i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=va("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Rn(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let th=0;class co{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(ys(a[r].image)):s.push(ys(a[r]))}else s=ys(a);n.url=s}return t||(e.images[this.uuid]=n),n}}function ys(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let nh=0;const Ss=new F;class Ut extends ci{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=An,a=An,s=zt,r=si,o=on,c=Zt,l=Ut.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Wi(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ss).x}get height(){return this.source.getSize(Ss).y}get depth(){return this.source.getSize(Ss).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=_c;Ut.DEFAULT_ANISOTROPY=1;const wo=class wo{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s;const c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],_=c[9],S=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(l+1)/2,b=(p+1)/2,w=(m+1)/2,M=(h+u)/4,P=(f+S)/4,v=(_+g)/4;return A>b&&A>w?A<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(A),a=M/n,s=P/n):b>w?b<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(b),n=M/a,s=v/a):w<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),n=P/s,a=v/s),this.set(n,a,s,t),this}let E=Math.sqrt((g-_)*(g-_)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(f-S)/E,this.z=(u-h)/E,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wo.prototype.isVector4=!0;let St=wo;class ih extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:n.depth},s=new Ut(a),r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new co(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xn extends ih{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ac extends Ut{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=kt,this.minFilter=kt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ah extends Ut{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=kt,this.minFilter=kt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cs=class cs{constructor(e,t,n,a,s,r,o,c,l,h,f,u,p,_,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,c,l,h,f,u,p,_,S,g)}set(e,t,n,a,s,r,o,c,l,h,f,u,p,_,S,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=a,m[1]=s,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=_,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cs().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,a=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),r=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(a),l=Math.sin(a),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const u=r*h,p=r*f,_=o*h,S=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+_*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=_+p*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*h,p=c*f,_=l*h,S=l*f;t[0]=u+S*o,t[4]=_*o-p,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-o,t[2]=p*o-_,t[6]=S+u*o,t[10]=r*c}else if(e.order==="ZXY"){const u=c*h,p=c*f,_=l*h,S=l*f;t[0]=u-S*o,t[4]=-r*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=r*h,t[9]=S-u*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const u=r*h,p=r*f,_=o*h,S=o*f;t[0]=c*h,t[4]=_*l-p,t[8]=u*l+S,t[1]=c*f,t[5]=S*l+u,t[9]=p*l-_,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,p=r*l,_=o*c,S=o*l;t[0]=c*h,t[4]=S-u*f,t[8]=_*f+p,t[1]=f,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+_,t[10]=u-S*f}else if(e.order==="XZY"){const u=r*c,p=r*l,_=o*c,S=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+S,t[5]=r*h,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*h,t[10]=S*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sh,e,rh)}lookAt(e,t,n){const a=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Fn.crossVectors(n,Yt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Fn.crossVectors(n,Yt)),Fn.normalize(),Ea.crossVectors(Yt,Fn),a[0]=Fn.x,a[4]=Ea.x,a[8]=Yt.x,a[1]=Fn.y,a[5]=Ea.y,a[9]=Yt.y,a[2]=Fn.z,a[6]=Ea.z,a[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],_=n[2],S=n[6],g=n[10],m=n[14],E=n[3],A=n[7],b=n[11],w=n[15],M=a[0],P=a[4],v=a[8],T=a[12],D=a[1],L=a[5],B=a[9],te=a[13],J=a[2],W=a[6],Q=a[10],K=a[14],re=a[3],le=a[7],N=a[11],R=a[15];return s[0]=r*M+o*D+c*J+l*re,s[4]=r*P+o*L+c*W+l*le,s[8]=r*v+o*B+c*Q+l*N,s[12]=r*T+o*te+c*K+l*R,s[1]=h*M+f*D+u*J+p*re,s[5]=h*P+f*L+u*W+p*le,s[9]=h*v+f*B+u*Q+p*N,s[13]=h*T+f*te+u*K+p*R,s[2]=_*M+S*D+g*J+m*re,s[6]=_*P+S*L+g*W+m*le,s[10]=_*v+S*B+g*Q+m*N,s[14]=_*T+S*te+g*K+m*R,s[3]=E*M+A*D+b*J+w*re,s[7]=E*P+A*L+b*W+w*le,s[11]=E*v+A*B+b*Q+w*N,s[15]=E*T+A*te+b*K+w*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],_=e[3],S=e[7],g=e[11],m=e[15],E=c*p-l*u,A=o*p-l*f,b=o*u-c*f,w=r*p-l*h,M=r*u-c*h,P=r*f-o*h;return t*(S*E-g*A+m*b)-n*(_*E-g*w+m*M)+a*(_*A-S*w+m*P)-s*(_*b-S*M+g*P)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-n*(s*h-o*c)+a*(s*l-r*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],_=e[12],S=e[13],g=e[14],m=e[15],E=t*o-n*r,A=t*c-a*r,b=t*l-s*r,w=n*c-a*o,M=n*l-s*o,P=a*l-s*c,v=h*S-f*_,T=h*g-u*_,D=h*m-p*_,L=f*g-u*S,B=f*m-p*S,te=u*m-p*g,J=E*te-A*B+b*L+w*D-M*T+P*v;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/J;return e[0]=(o*te-c*B+l*L)*W,e[1]=(a*B-n*te-s*L)*W,e[2]=(S*P-g*M+m*w)*W,e[3]=(u*M-f*P-p*w)*W,e[4]=(c*D-r*te-l*T)*W,e[5]=(t*te-a*D+s*T)*W,e[6]=(g*b-_*P-m*A)*W,e[7]=(h*P-u*b+p*A)*W,e[8]=(r*B-o*D+l*v)*W,e[9]=(n*D-t*B-s*v)*W,e[10]=(_*M-S*b+m*E)*W,e[11]=(f*b-h*M-p*E)*W,e[12]=(o*T-r*L-c*v)*W,e[13]=(t*L-n*T+a*v)*W,e[14]=(S*A-_*w-g*E)*W,e[15]=(h*w-f*A+u*E)*W,this}scale(e){const t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,c=e.z,l=s*r,h=s*o;return this.set(l*r+n,l*o-a*c,l*c+a*o,0,l*o+a*c,h*o+n,h*c-a*r,0,l*c-a*o,h*c+a*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,h=r+r,f=o+o,u=s*l,p=s*h,_=s*f,S=r*h,g=r*f,m=o*f,E=c*l,A=c*h,b=c*f,w=n.x,M=n.y,P=n.z;return a[0]=(1-(S+m))*w,a[1]=(p+b)*w,a[2]=(_-A)*w,a[3]=0,a[4]=(p-b)*M,a[5]=(1-(u+m))*M,a[6]=(g+E)*M,a[7]=0,a[8]=(_+A)*P,a[9]=(g-E)*P,a[10]=(1-(u+S))*P,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=bi.set(a[0],a[1],a[2]).length();const o=bi.set(a[4],a[5],a[6]).length(),c=bi.set(a[8],a[9],a[10]).length();s<0&&(r=-r),tn.copy(this);const l=1/r,h=1/o,f=1/c;return tn.elements[0]*=l,tn.elements[1]*=l,tn.elements[2]*=l,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=f,tn.elements[9]*=f,tn.elements[10]*=f,t.setFromRotationMatrix(tn),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,a,s,r,o=mn,c=!1){const l=this.elements,h=2*s/(t-e),f=2*s/(n-a),u=(t+e)/(t-e),p=(n+a)/(n-a);let _,S;if(c)_=s/(r-s),S=r*s/(r-s);else if(o===mn)_=-(r+s)/(r-s),S=-2*r*s/(r-s);else if(o===xa)_=-r/(r-s),S=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=mn,c=!1){const l=this.elements,h=2/(t-e),f=2/(n-a),u=-(t+e)/(t-e),p=-(n+a)/(n-a);let _,S;if(c)_=1/(r-s),S=r/(r-s);else if(o===mn)_=-2/(r-s),S=-(r+s)/(r-s);else if(o===xa)_=-1/(r-s),S=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};cs.prototype.isMatrix4=!0;let vt=cs;const bi=new F,tn=new vt,sh=new F(0,0,0),rh=new F(1,1,1),Fn=new F,Ea=new F,Yt=new F,Xo=new vt,qo=new ji;class Dn{constructor(e=0,t=0,n=0,a=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],c=a[1],l=a[5],h=a[9],f=a[2],u=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-st(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qo.setFromEuler(this),this.setFromQuaternion(qo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class uo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oh=0;const Yo=new F,yi=new ji,yn=new vt,Ta=new F,Qi=new F,lh=new F,ch=new ji,Ko=new F(1,0,0),$o=new F(0,1,0),Zo=new F(0,0,1),Jo={type:"added"},dh={type:"removed"},Si={type:"childadded",child:null},Ms={type:"childremoved",child:null};class Lt extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new F,t=new Dn,n=new ji,a=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new vt},normalMatrix:{value:new $e}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(Ko,e)}rotateY(e){return this.rotateOnAxis($o,e)}rotateZ(e){return this.rotateOnAxis(Zo,e)}translateOnAxis(e,t){return Yo.copy(e).applyQuaternion(this.quaternion),this.position.add(Yo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ko,e)}translateY(e){return this.translateOnAxis($o,e)}translateZ(e){return this.translateOnAxis(Zo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(Qi,Ta,this.up):yn.lookAt(Ta,Qi,this.up),this.quaternion.setFromRotationMatrix(yn),a&&(yn.extractRotation(a.matrixWorld),yi.setFromRotationMatrix(yn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jo),Si.child=e,this.dispatchEvent(Si),Si.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jo),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,e,lh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,ch,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];a.animations.push(s(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),p=r(e.animations),_=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=a,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}}Lt.DEFAULT_UP=new F(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ca extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uh={type:"move"};class Es{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ca,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ca,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ca,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const S of e.hand.values()){const g=t.getJointPose(S,n),m=this._getHandJoint(l,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;l.inputState.pinching&&u>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uh)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ca;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Ts(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=lt.workingColorSpace){if(e=lo(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ts(r,s,e+1/3),this.g=Ts(r,s,e),this.b=Ts(r,s,e-1/3)}return lt.colorSpaceToWorking(this,a),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=Cc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return lt.workingToColorSpace(Bt.copy(this),e),Math.round(st(Bt.r*255,0,255))*65536+Math.round(st(Bt.g*255,0,255))*256+Math.round(st(Bt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,a=Bt.g,s=Bt.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const f=r-o;switch(l=h<=.5?f/(r+o):f/(2-r-o),r){case n:c=(a-s)/f+(a<s?6:0);break;case a:c=(s-n)/f+2;break;case s:c=(n-a)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Vt){lt.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,a=Bt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(wa);const n=ha(On.h,wa.h,t),a=ha(On.s,wa.s,t),s=ha(On.l,wa.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new et;et.NAMES=Cc;class ho{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=n}clone(){return new ho(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Rc extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const nn=new F,Sn=new F,ws=new F,Mn=new F,Mi=new F,Ei=new F,Qo=new F,As=new F,Cs=new F,Rs=new F,Ps=new St,Ns=new St,Ds=new St;class sn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),nn.subVectors(e,t),a.cross(nn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){nn.subVectors(a,t),Sn.subVectors(n,t),ws.subVectors(e,t);const r=nn.dot(nn),o=nn.dot(Sn),c=nn.dot(ws),l=Sn.dot(Sn),h=Sn.dot(ws),f=r*l-o*o;if(f===0)return s.set(0,0,0),null;const u=1/f,p=(l*c-o*h)*u,_=(r*h-o*c)*u;return s.set(1-p-_,_,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,a,s,r,o,c){return this.getBarycoord(e,t,n,a,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Mn.x),c.addScaledVector(r,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(e,t,n,a,s,r){return Ps.setScalar(0),Ns.setScalar(0),Ds.setScalar(0),Ps.fromBufferAttribute(e,t),Ns.fromBufferAttribute(e,n),Ds.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Ps,s.x),r.addScaledVector(Ns,s.y),r.addScaledVector(Ds,s.z),r}static isFrontFacing(e,t,n,a){return nn.subVectors(n,t),Sn.subVectors(e,t),nn.cross(Sn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),nn.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,s=this.c;let r,o;Mi.subVectors(a,n),Ei.subVectors(s,n),As.subVectors(e,n);const c=Mi.dot(As),l=Ei.dot(As);if(c<=0&&l<=0)return t.copy(n);Cs.subVectors(e,a);const h=Mi.dot(Cs),f=Ei.dot(Cs);if(h>=0&&f<=h)return t.copy(a);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(Mi,r);Rs.subVectors(e,s);const p=Mi.dot(Rs),_=Ei.dot(Rs);if(_>=0&&p<=_)return t.copy(s);const S=p*l-c*_;if(S<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Ei,o);const g=h*_-p*f;if(g<=0&&f-h>=0&&p-_>=0)return Qo.subVectors(s,a),o=(f-h)/(f-h+(p-_)),t.copy(a).addScaledVector(Qo,o);const m=1/(g+S+u);return r=S*m,o=u*m,t.copy(n).addScaledVector(Mi,r).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class di{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,an):an.fromBufferAttribute(s,r),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ea),Ca.subVectors(this.max,ea),Ti.subVectors(e.a,ea),wi.subVectors(e.b,ea),Ai.subVectors(e.c,ea),Bn.subVectors(wi,Ti),zn.subVectors(Ai,wi),$n.subVectors(Ti,Ai);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-$n.z,$n.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,$n.z,0,-$n.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-$n.y,$n.x,0];return!Ls(t,Ti,wi,Ai,Ca)||(t=[1,0,0,0,1,0,0,0,1],!Ls(t,Ti,wi,Ai,Ca))?!1:(Ra.crossVectors(Bn,zn),t=[Ra.x,Ra.y,Ra.z],Ls(t,Ti,wi,Ai,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const En=[new F,new F,new F,new F,new F,new F,new F,new F],an=new F,Aa=new di,Ti=new F,wi=new F,Ai=new F,Bn=new F,zn=new F,$n=new F,ea=new F,Ca=new F,Ra=new F,Zn=new F;function Ls(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){Zn.fromArray(i,s);const o=a.x*Math.abs(Zn.x)+a.y*Math.abs(Zn.y)+a.z*Math.abs(Zn.z),c=e.dot(Zn),l=t.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const wt=new F,Pa=new je;let hh=0;class ln extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fo,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),a=Gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),a=Gt(a,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fo&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Pc extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nc extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fh=new di,ta=new F,Is=new F;class ba{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fh.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);const t=ta.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(ta,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Is.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(Is)),this.expandByPoint(ta.copy(e.center).sub(Is))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ph=0;const Qt=new vt,ks=new Lt,Ci=new F,Kt=new di,na=new di,Dt=new F;class jt extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?Nc:Pc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return ks.lookAt(e),ks.updateMatrix(),this.applyMatrix4(ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new yt(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const s=t[n];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];na.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(Kt.min,na.min),Kt.expandByPoint(Dt),Dt.addVectors(Kt.max,na.max),Kt.expandByPoint(Dt)):(Kt.expandByPoint(na.min),Kt.expandByPoint(na.max))}Kt.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)Dt.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(Dt));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Dt.fromBufferAttribute(o,l),c&&(Ci.fromBufferAttribute(e,l),Dt.add(Ci)),a=Math.max(a,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new F,c[v]=new F;const l=new F,h=new F,f=new F,u=new je,p=new je,_=new je,S=new F,g=new F;function m(v,T,D){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,D),u.fromBufferAttribute(s,v),p.fromBufferAttribute(s,T),_.fromBufferAttribute(s,D),h.sub(l),f.sub(l),p.sub(u),_.sub(u);const L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(L),o[v].add(S),o[T].add(S),o[D].add(S),c[v].add(g),c[T].add(g),c[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let v=0,T=E.length;v<T;++v){const D=E[v],L=D.start,B=D.count;for(let te=L,J=L+B;te<J;te+=3)m(e.getX(te+0),e.getX(te+1),e.getX(te+2))}const A=new F,b=new F,w=new F,M=new F;function P(v){w.fromBufferAttribute(a,v),M.copy(w);const T=o[v];A.copy(T),A.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(M,T);const L=b.dot(c[v])<0?-1:1;r.setXYZW(v,A.x,A.y,A.z,L)}for(let v=0,T=E.length;v<T;++v){const D=E[v],L=D.start,B=D.count;for(let te=L,J=L+B;te<J;te+=3)P(e.getX(te+0)),P(e.getX(te+1)),P(e.getX(te+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const a=new F,s=new F,r=new F,o=new F,c=new F,l=new F,h=new F,f=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),S=e.getX(u+1),g=e.getX(u+2);a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,S),r.fromBufferAttribute(t,g),h.subVectors(r,s),f.subVectors(a,s),h.cross(f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)a.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),f.subVectors(a,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let p=0,_=0;for(let S=0,g=c.length;S<g;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let m=0;m<h;m++)u[_++]=l[p++]}return new ln(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,n=this.index.array,a=this.attributes;for(const o in a){const c=a[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const a={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(a[c]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const l in a){const h=a[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],f=s[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let mh=0;class Xi extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Ui,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nr,this.blendDst=ir,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nr&&(n.blendSrc=this.blendSrc),this.blendDst!==ir&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const c=s[o];delete c.metadata,r.push(c)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Tn=new F,Us=new F,Na=new F,Gn=new F,Fs=new F,Da=new F,Os=new F;class Dc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Us.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Us);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Na),o=Gn.dot(this.direction),c=-Gn.dot(Na),l=Gn.lengthSq(),h=Math.abs(1-r*r);let f,u,p,_;if(h>0)if(f=r*c-o,u=r*o-c,_=s*h,f>=0)if(u>=-_)if(u<=_){const S=1/h;f*=S,u*=S,p=f*(f+r*u+2*o)+u*(r*f+u+2*c)+l}else u=s,f=Math.max(0,-(r*u+o)),p=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(r*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-_?(f=Math.max(0,-(-r*s+o)),u=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l):u<=_?(f=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(f=Math.max(0,-(r*s+o)),u=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+u*(u+2*c)+l);else u=r>0?-s:s,f=Math.max(0,-(r*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(Us).addScaledVector(Na,u),p}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),a=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,a=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,a=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>a)||((o>n||n!==n)&&(n=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,a,s){Fs.subVectors(t,e),Da.subVectors(n,e),Os.crossVectors(Fs,Da);let r=this.direction.dot(Os),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Gn.subVectors(this.origin,e);const c=o*this.direction.dot(Da.crossVectors(Gn,Da));if(c<0)return null;const l=o*this.direction.dot(Fs.cross(Gn));if(l<0||c+l>r)return null;const h=-o*Gn.dot(Os);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rs extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Zr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const el=new vt,Jn=new Dc,La=new ba,tl=new F,Ia=new F,ka=new F,Ua=new F,Bs=new F,Fa=new F,nl=new F,Oa=new F;class At extends Lt{constructor(e=new jt,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){Fa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],f=s[c];h!==0&&(Bs.fromBufferAttribute(f,e),r?Fa.addScaledVector(Bs,h):Fa.addScaledVector(Bs.sub(t),h))}t.add(Fa)}return t}raycast(e,t){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),Jn.copy(e.ray).recast(e.near),!(La.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(La,tl)===null||Jn.origin.distanceToSquared(tl)>(e.far-e.near)**2))&&(el.copy(s).invert(),Jn.copy(e.ray).applyMatrix4(el),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let a;const s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,S=u.length;_<S;_++){const g=u[_],m=r[g.materialIndex],E=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=E,w=A;b<w;b+=3){const M=o.getX(b),P=o.getX(b+1),v=o.getX(b+2);a=Ba(this,m,e,n,l,h,f,M,P,v),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const _=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let g=_,m=S;g<m;g+=3){const E=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);a=Ba(this,r,e,n,l,h,f,E,A,b),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(r))for(let _=0,S=u.length;_<S;_++){const g=u[_],m=r[g.materialIndex],E=Math.max(g.start,p.start),A=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let b=E,w=A;b<w;b+=3){const M=b,P=b+1,v=b+2;a=Ba(this,m,e,n,l,h,f,M,P,v),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const _=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let g=_,m=S;g<m;g+=3){const E=g,A=g+1,b=g+2;a=Ba(this,r,e,n,l,h,f,E,A,b),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}}function gh(i,e,t,n,a,s,r,o){let c;if(e.side===Wt?c=n.intersectTriangle(r,s,a,!0,o):c=n.intersectTriangle(a,s,r,e.side===jn,o),c===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Oa);return l<t.near||l>t.far?null:{distance:l,point:Oa.clone(),object:i}}function Ba(i,e,t,n,a,s,r,o,c,l){i.getVertexPosition(o,Ia),i.getVertexPosition(c,ka),i.getVertexPosition(l,Ua);const h=gh(i,e,t,n,Ia,ka,Ua,nl);if(h){const f=new F;sn.getBarycoord(nl,Ia,ka,Ua,f),a&&(h.uv=sn.getInterpolatedAttribute(a,o,c,l,f,new je)),s&&(h.uv1=sn.getInterpolatedAttribute(s,o,c,l,f,new je)),r&&(h.normal=sn.getInterpolatedAttribute(r,o,c,l,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new F,materialIndex:0};sn.getNormal(Ia,ka,Ua,u.normal),h.face=u,h.barycoord=f}return h}class Lc extends Ut{constructor(e=null,t=1,n=1,a,s,r,o,c,l=kt,h=kt,f,u){super(null,r,o,c,l,h,a,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class il extends ln{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ri=new vt,al=new vt,za=[],sl=new di,xh=new vt,ia=new At,aa=new ba;class vh extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,xh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ri),sl.copy(e.boundingBox).applyMatrix4(Ri),this.boundingBox.union(sl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ba),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ri),aa.copy(e.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(e,t){const n=this.matrixWorld,a=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),e.ray.intersectsSphere(aa)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,Ri),al.multiplyMatrices(n,Ri),ia.matrixWorld=al,ia.raycast(e,za);for(let r=0,o=za.length;r<o;r++){const c=za[r];c.instanceId=s,c.object=this,t.push(c)}za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(a*this.count),a,this.count,no,rn));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=a*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zs=new F,_h=new F,bh=new $e;class ei{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=zs.subVectors(n,t).cross(_h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const a=e.delta(zs),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||bh.getNormalMatrix(e),a=this.coplanarPoint(zs).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new ba,yh=new je(.5,.5),Ga=new F;class fo{constructor(e=new ei,t=new ei,n=new ei,a=new ei,s=new ei,r=new ei){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],p=s[7],_=s[8],S=s[9],g=s[10],m=s[11],E=s[12],A=s[13],b=s[14],w=s[15];if(a[0].setComponents(l-r,p-h,m-_,w-E).normalize(),a[1].setComponents(l+r,p+h,m+_,w+E).normalize(),a[2].setComponents(l+o,p+f,m+S,w+A).normalize(),a[3].setComponents(l-o,p-f,m-S,w-A).normalize(),n)a[4].setComponents(c,u,g,b).normalize(),a[5].setComponents(l-c,p-u,m-g,w-b).normalize();else if(a[4].setComponents(l-c,p-u,m-g,w-b).normalize(),t===mn)a[5].setComponents(l+c,p+u,m+g,w+b).normalize();else if(t===xa)a[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);const t=yh.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(Ga.x=a.normal.x>0?e.max.x:e.min.x,Ga.y=a.normal.y>0?e.max.y:e.min.y,Ga.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ic extends Ut{constructor(e=[],t=oi,n,a,s,r,o,c,l,h){super(e,t,n,a,s,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gs extends Ut{constructor(e,t,n,a,s,r,o,c,l){super(e,t,n,a,s,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gi extends Ut{constructor(e,t,n=vn,a,s,r,o=kt,c=kt,l,h=Nn,f=1){if(h!==Nn&&h!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,a,s,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sh extends Gi{constructor(e,t=vn,n=oi,a,s,r=kt,o=kt,c,l=Nn){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,a,s,r,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class kc extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xn extends jt{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],f=[];let u=0,p=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,a,r,2),_("x","z","y",1,-1,e,n,-t,a,r,3),_("x","y","z",1,-1,e,t,n,a,s,4),_("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function _(S,g,m,E,A,b,w,M,P,v,T){const D=b/P,L=w/v,B=b/2,te=w/2,J=M/2,W=P+1,Q=v+1;let K=0,re=0;const le=new F;for(let N=0;N<Q;N++){const R=N*L-te;for(let ne=0;ne<W;ne++){const ge=ne*D-B;le[S]=ge*E,le[g]=R*A,le[m]=J,l.push(le.x,le.y,le.z),le[S]=0,le[g]=0,le[m]=M>0?1:-1,h.push(le.x,le.y,le.z),f.push(ne/P),f.push(1-N/v),K+=1}}for(let N=0;N<v;N++)for(let R=0;R<P;R++){const ne=u+R+W*N,ge=u+R+W*(N+1),ie=u+(R+1)+W*(N+1),fe=u+(R+1)+W*N;c.push(ne,ge,fe),c.push(ge,ie,fe),re+=6}o.addGroup(p,re,T),p+=re,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class po extends jt{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};const l=this;a=Math.floor(a),s=Math.floor(s);const h=[],f=[],u=[],p=[];let _=0;const S=[],g=n/2;let m=0;E(),r===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(p,2));function E(){const b=new F,w=new F;let M=0;const P=(t-e)/n;for(let v=0;v<=s;v++){const T=[],D=v/s,L=D*(t-e)+e;for(let B=0;B<=a;B++){const te=B/a,J=te*c+o,W=Math.sin(J),Q=Math.cos(J);w.x=L*W,w.y=-D*n+g,w.z=L*Q,f.push(w.x,w.y,w.z),b.set(W,P,Q).normalize(),u.push(b.x,b.y,b.z),p.push(te,1-D),T.push(_++)}S.push(T)}for(let v=0;v<a;v++)for(let T=0;T<s;T++){const D=S[T][v],L=S[T+1][v],B=S[T+1][v+1],te=S[T][v+1];(e>0||T!==0)&&(h.push(D,L,te),M+=3),(t>0||T!==s-1)&&(h.push(L,B,te),M+=3)}l.addGroup(m,M,0),m+=M}function A(b){const w=_,M=new je,P=new F;let v=0;const T=b===!0?e:t,D=b===!0?1:-1;for(let B=1;B<=a;B++)f.push(0,g*D,0),u.push(0,D,0),p.push(.5,.5),_++;const L=_;for(let B=0;B<=a;B++){const J=B/a*c+o,W=Math.cos(J),Q=Math.sin(J);P.x=T*Q,P.y=g*D,P.z=T*W,f.push(P.x,P.y,P.z),u.push(0,D,0),M.x=W*.5+.5,M.y=Q*.5*D+.5,p.push(M.x,M.y),_++}for(let B=0;B<a;B++){const te=w+B,J=L+B;b===!0?h.push(J,J+1,te):h.push(J+1,J,te),v+=3}l.addGroup(m,v,b===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mo extends jt{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};const s=[],r=[];o(a),l(n),h(),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(s.slice(),3)),this.setAttribute("uv",new yt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const A=new F,b=new F,w=new F;for(let M=0;M<t.length;M+=3)p(t[M+0],A),p(t[M+1],b),p(t[M+2],w),c(A,b,w,E)}function c(E,A,b,w){const M=w+1,P=[];for(let v=0;v<=M;v++){P[v]=[];const T=E.clone().lerp(b,v/M),D=A.clone().lerp(b,v/M),L=M-v;for(let B=0;B<=L;B++)B===0&&v===M?P[v][B]=T:P[v][B]=T.clone().lerp(D,B/L)}for(let v=0;v<M;v++)for(let T=0;T<2*(M-v)-1;T++){const D=Math.floor(T/2);T%2===0?(u(P[v][D+1]),u(P[v+1][D]),u(P[v][D])):(u(P[v][D+1]),u(P[v+1][D+1]),u(P[v+1][D]))}}function l(E){const A=new F;for(let b=0;b<s.length;b+=3)A.x=s[b+0],A.y=s[b+1],A.z=s[b+2],A.normalize().multiplyScalar(E),s[b+0]=A.x,s[b+1]=A.y,s[b+2]=A.z}function h(){const E=new F;for(let A=0;A<s.length;A+=3){E.x=s[A+0],E.y=s[A+1],E.z=s[A+2];const b=g(E)/2/Math.PI+.5,w=m(E)/Math.PI+.5;r.push(b,1-w)}_(),f()}function f(){for(let E=0;E<r.length;E+=6){const A=r[E+0],b=r[E+2],w=r[E+4],M=Math.max(A,b,w),P=Math.min(A,b,w);M>.9&&P<.1&&(A<.2&&(r[E+0]+=1),b<.2&&(r[E+2]+=1),w<.2&&(r[E+4]+=1))}}function u(E){s.push(E.x,E.y,E.z)}function p(E,A){const b=E*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function _(){const E=new F,A=new F,b=new F,w=new F,M=new je,P=new je,v=new je;for(let T=0,D=0;T<s.length;T+=9,D+=6){E.set(s[T+0],s[T+1],s[T+2]),A.set(s[T+3],s[T+4],s[T+5]),b.set(s[T+6],s[T+7],s[T+8]),M.set(r[D+0],r[D+1]),P.set(r[D+2],r[D+3]),v.set(r[D+4],r[D+5]),w.copy(E).add(A).add(b).divideScalar(3);const L=g(w);S(M,D+0,E,L),S(P,D+2,A,L),S(v,D+4,b,L)}}function S(E,A,b,w){w<0&&E.x===1&&(r[A]=E.x-1),b.x===0&&b.z===0&&(r[A]=w/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.vertices,e.indices,e.radius,e.detail)}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(a),t.push(s),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let a=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(a=Math.floor(o+(c-o)/2),l=n[a]-r,l<0)o=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,n[a]===r)return a/(s-1);const h=n[a],u=n[a+1]-h,p=(r-h)/u;return(a+p)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);const r=this.getPoint(a),o=this.getPoint(s),c=t||(r.isVector2?new je:new F);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,a=[],s=[],r=[],o=new F,c=new vt;for(let p=0;p<=e;p++){const _=p/e;a[p]=this.getTangentAt(_,new F)}s[0]=new F,r[0]=new F;let l=Number.MAX_VALUE;const h=Math.abs(a[0].x),f=Math.abs(a[0].y),u=Math.abs(a[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(a[p-1],a[p]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(st(a[p-1].dot(a[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,_))}r[p].crossVectors(a[p],s[p])}if(t===!0){let p=Math.acos(st(s[0].dot(s[e]),-1,1));p/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let _=1;_<=e;_++)s[_].applyMatrix4(c.makeRotationAxis(a[_],p*_)),r[_].crossVectors(a[_],s[_])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Uc extends Ln{constructor(e=0,t=0,n=1,a=1,s=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new je){const n=t,a=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Mh extends Uc{constructor(e,t,n,a,s,r){super(e,t,n,n,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function go(){let i=0,e=0,t=0,n=0;function a(s,r,o,c){i=s,e=o,t=-3*s+3*r-2*o-c,n=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,l){a(r,o,l*(o-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,l,h,f){let u=(r-s)/l-(o-s)/(l+h)+(o-r)/h,p=(o-r)/h-(c-r)/(h+f)+(c-o)/f;u*=h,p*=h,a(r,o,u,p)},calc:function(s){const r=s*s,o=r*s;return i+e*s+t*r+n*o}}}const rl=new F,ol=new F,Hs=new go,Vs=new go,Ws=new go;class Fc extends Ln{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new F){const n=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=a[(o-1)%s]:(ol.subVectors(a[0],a[1]).add(a[0]),l=ol);const f=a[o%s],u=a[(o+1)%s];if(this.closed||o+2<s?h=a[(o+2)%s]:(rl.subVectors(a[s-1],a[s-2]).add(a[s-1]),h=rl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);S<1e-4&&(S=1),_<1e-4&&(_=S),g<1e-4&&(g=S),Hs.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,_,S,g),Vs.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,_,S,g),Ws.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,_,S,g)}else this.curveType==="catmullrom"&&(Hs.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Vs.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Ws.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Hs.calc(c),Vs.calc(c),Ws.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new F().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ll(i,e,t,n,a){const s=(n-e)*.5,r=(a-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+r)*c+(-3*t+3*n-2*s-r)*o+s*i+t}function Eh(i,e){const t=1-i;return t*t*e}function Th(i,e){return 2*(1-i)*i*e}function wh(i,e){return i*i*e}function fa(i,e,t,n){return Eh(i,e)+Th(i,t)+wh(i,n)}function Ah(i,e){const t=1-i;return t*t*t*e}function Ch(i,e){const t=1-i;return 3*t*t*i*e}function Rh(i,e){return 3*(1-i)*i*i*e}function Ph(i,e){return i*i*i*e}function pa(i,e,t,n,a){return Ah(i,e)+Ch(i,t)+Rh(i,n)+Ph(i,a)}class Nh extends Ln{constructor(e=new je,t=new je,n=new je,a=new je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new je){const n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(pa(e,a.x,s.x,r.x,o.x),pa(e,a.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dh extends Ln{constructor(e=new F,t=new F,n=new F,a=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new F){const n=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(pa(e,a.x,s.x,r.x,o.x),pa(e,a.y,s.y,r.y,o.y),pa(e,a.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lh extends Ln{constructor(e=new je,t=new je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new je){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ih extends Ln{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kh extends Ln{constructor(e=new je,t=new je,n=new je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new je){const n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(fa(e,a.x,s.x,r.x),fa(e,a.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oc extends Ln{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,a=this.v0,s=this.v1,r=this.v2;return n.set(fa(e,a.x,s.x,r.x),fa(e,a.y,s.y,r.y),fa(e,a.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uh extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new je){const n=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,c=a[r===0?r:r-1],l=a[r],h=a[r>a.length-2?a.length-1:r+1],f=a[r>a.length-3?a.length-1:r+2];return n.set(ll(o,c.x,l.x,h.x,f.x),ll(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new je().fromArray(a))}return this}}var Fh=Object.freeze({__proto__:null,ArcCurve:Mh,CatmullRomCurve3:Fc,CubicBezierCurve:Nh,CubicBezierCurve3:Dh,EllipseCurve:Uc,LineCurve:Lh,LineCurve3:Ih,QuadraticBezierCurve:kh,QuadraticBezierCurve3:Oc,SplineCurve:Uh});class xo extends mo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xo(e.radius,e.detail)}}class Hi extends jt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(n),c=Math.floor(a),l=o+1,h=c+1,f=e/o,u=t/c,p=[],_=[],S=[],g=[];for(let m=0;m<h;m++){const E=m*u-r;for(let A=0;A<l;A++){const b=A*f-s;_.push(b,-E,0),S.push(0,0,1),g.push(A/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let E=0;E<o;E++){const A=E+l*m,b=E+l*(m+1),w=E+1+l*(m+1),M=E+1+l*m;p.push(A,b,M),p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(S,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ni extends jt{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],f=new F,u=new F,p=[],_=[],S=[],g=[];for(let m=0;m<=n;m++){const E=[],A=m/n,b=r+A*o,w=e*Math.cos(b),M=Math.sqrt(e*e-w*w);let P=0;m===0&&r===0?P=.5/t:m===n&&c===Math.PI&&(P=-.5/t);for(let v=0;v<=t;v++){const T=v/t,D=a+T*s;f.x=-M*Math.cos(D),f.y=w,f.z=M*Math.sin(D),_.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),g.push(T+P,1-A),E.push(l++)}h.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){const A=h[m][E+1],b=h[m][E],w=h[m+1][E],M=h[m+1][E+1];(m!==0||r>0)&&p.push(A,b,M),(m!==n-1||c<Math.PI)&&p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(S,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class os extends jt{constructor(e=1,t=.4,n=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),a=Math.floor(a);const c=[],l=[],h=[],f=[],u=new F,p=new F,_=new F;for(let S=0;S<=n;S++){const g=r+S/n*o;for(let m=0;m<=a;m++){const E=m/a*s;p.x=(e+t*Math.cos(g))*Math.cos(E),p.y=(e+t*Math.cos(g))*Math.sin(E),p.z=t*Math.sin(g),l.push(p.x,p.y,p.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),_.subVectors(p,u).normalize(),h.push(_.x,_.y,_.z),f.push(m/a),f.push(S/n)}}for(let S=1;S<=n;S++)for(let g=1;g<=a;g++){const m=(a+1)*S+g-1,E=(a+1)*(S-1)+g-1,A=(a+1)*(S-1)+g,b=(a+1)*S+g;c.push(m,E,b),c.push(E,A,b)}this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vo extends jt{constructor(e=new Oc(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:a,closed:s};const r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new F,c=new F,l=new je;let h=new F;const f=[],u=[],p=[],_=[];S(),this.setIndex(_),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(p,2));function S(){for(let A=0;A<t;A++)g(A);g(s===!1?t:0),E(),m()}function g(A){h=e.getPointAt(A/t,h);const b=r.normals[A],w=r.binormals[A];for(let M=0;M<=a;M++){const P=M/a*Math.PI*2,v=Math.sin(P),T=-Math.cos(P);c.x=T*b.x+v*w.x,c.y=T*b.y+v*w.y,c.z=T*b.z+v*w.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=t;A++)for(let b=1;b<=a;b++){const w=(a+1)*(A-1)+(b-1),M=(a+1)*A+(b-1),P=(a+1)*A+b,v=(a+1)*(A-1)+b;_.push(w,M,v),_.push(M,P,v)}}function E(){for(let A=0;A<=t;A++)for(let b=0;b<=a;b++)l.x=A/t,l.y=b/a,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vo(new Fh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Vi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];if(cl(a))a.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(cl(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=Vi(i[t]);for(const a in n)e[a]=n[a]}return e}function cl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Oh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Bh={clone:Vi,merge:Ht};var zh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zh,this.fragmentShader=Gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=Oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(a.value);break;case"v2":this.uniforms[n].value=new je().fromArray(a.value);break;case"v3":this.uniforms[n].value=new F().fromArray(a.value);break;case"v4":this.uniforms[n].value=new St().fromArray(a.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(a.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Hh extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ls extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vh extends ls{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Wh extends Xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Zr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jh extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xh extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const js={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dl(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class qh{constructor(e,t,n){const a=this;let s=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&a.onStart!==void 0&&a.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,a.onProgress!==void 0&&a.onProgress(h,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const p=l[f],_=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Yh=new qh;class _o{constructor(e){this.manager=e!==void 0?e:Yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}_o.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pi=new WeakMap;class Kh extends _o{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=js.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let f=Pi.get(r);f===void 0&&(f=[],Pi.set(r,f)),f.push({onLoad:t,onError:a})}return r}const o=va("img");function c(){h(),t&&t(this);const f=Pi.get(this)||[];for(let u=0;u<f.length;u++){const p=f[u];p.onLoad&&p.onLoad(this)}Pi.delete(this),s.manager.itemEnd(e)}function l(f){h(),a&&a(f),js.remove(`image:${e}`);const u=Pi.get(this)||[];for(let p=0;p<u.length;p++){const _=u[p];_.onError&&_.onError(f)}Pi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),js.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class $h extends _o{constructor(e){super(e)}load(e,t,n,a){const s=new Ut,r=new Kh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,a),s}}class bo extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Zh extends bo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xs=new vt,ul=new F,hl=new F;class zc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(ul),hl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hl),t.updateMatrixWorld(),Xs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xs,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===xa||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ha=new F,Va=new ji,un=new F;class Gc extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Va,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,un.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ha,Va,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new F,fl=new je,pl=new je;class $t extends Gc{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,fl,pl),t.subVectors(pl,fl)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*a/c,t-=r.offsetY*n/l,a*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Jh extends zc{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}}class Ja extends bo{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class yo extends Gc{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qh extends zc{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ef extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ni=-90,Di=1;class tf extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new $t(Ni,Di,e,t);a.layers=this.layers,this.add(a);const s=new $t(Ni,Di,e,t);s.layers=this.layers,this.add(s);const r=new $t(Ni,Di,e,t);r.layers=this.layers,this.add(r);const o=new $t(Ni,Di,e,t);o.layers=this.layers,this.add(o);const c=new $t(Ni,Di,e,t);c.layers=this.layers,this.add(c);const l=new $t(Ni,Di,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,c]=t;for(const l of t)this.remove(l);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class nf extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ml=new vt;class af{constructor(e,t,n=0,a=1/0){this.ray=new Dc(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ml.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ml),this}intersectObject(e,t=!0,n=[]){return Hr(e,this,n,t),n.sort(gl),n}intersectObjects(e,t=!0,n=[]){for(let a=0,s=e.length;a<s;a++)Hr(e[a],this,n,t);return n.sort(gl),n}}function gl(i,e){return i.distance-e.distance}function Hr(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){const s=i.children;for(let r=0,o=s.length;r<o;r++)Hr(s[r],e,t,!0)}}const Ao=class Ao{constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=a,this}};Ao.prototype.isMatrix2=!0;let xl=Ao;function vl(i,e,t,n){const a=sf(n);switch(t){case Ec:return i*e;case no:return i*e/a.components*a.byteLength;case io:return i*e/a.components*a.byteLength;case li:return i*e*2/a.components*a.byteLength;case ao:return i*e*2/a.components*a.byteLength;case Tc:return i*e*3/a.components*a.byteLength;case on:return i*e*4/a.components*a.byteLength;case so:return i*e*4/a.components*a.byteLength;case Ya:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fr:case mr:return Math.max(i,16)*Math.max(e,8)/4;case hr:case pr:return Math.max(i,8)*Math.max(e,8)/2;case gr:case xr:case _r:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vr:case ts:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Er:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ar:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ir:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ur:case Fr:case Or:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Br:case zr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ns:case Gr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sf(i){switch(i){case Zt:case bc:return{byteLength:1,components:1};case ma:case yc:case Pn:return{byteLength:2,components:1};case eo:case to:return{byteLength:2,components:4};case vn:case Qr:case rn:return{byteLength:4,components:1};case Sc:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$r}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$r);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hc(){let i=null,e=!1,t=null,n=null;function a(s,r){t(s,r),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function rf(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){const _=f[u],S=f[p];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++u,f[u]=S)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){const S=f[p];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:a,remove:s,update:r}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ff=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,yf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Df=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ym=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:of,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:df,alphatest_fragment:uf,alphatest_pars_fragment:hf,aomap_fragment:ff,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:xf,beginnormal_vertex:vf,bsdfs:_f,iridescence_fragment:bf,bumpmap_pars_fragment:yf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Tf,color_fragment:wf,color_pars_fragment:Af,color_pars_vertex:Cf,color_vertex:Rf,common:Pf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Df,displacementmap_pars_vertex:Lf,displacementmap_vertex:If,emissivemap_fragment:kf,emissivemap_pars_fragment:Uf,colorspace_fragment:Ff,colorspace_pars_fragment:Of,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:Gf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:Qf,envmap_vertex:Vf,fog_vertex:Wf,fog_pars_vertex:jf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Kf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Zf,lights_pars_begin:Jf,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:ap,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:op,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:_p,morphinstance_vertex:bp,morphcolor_vertex:yp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Ep,normal_fragment_begin:Tp,normal_fragment_maps:wp,normal_pars_fragment:Ap,normal_pars_vertex:Cp,normal_vertex:Rp,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Ip,opaque_fragment:kp,packing:Up,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:zp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:jp,shadowmask_pars_fragment:Xp,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:Kp,skinnormal_vertex:$p,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:am,uv_vertex:sm,worldpos_vertex:rm,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:dm,cube_vert:um,cube_frag:hm,depth_vert:fm,depth_frag:pm,distance_vert:mm,distance_frag:gm,equirect_vert:xm,equirect_frag:vm,linedashed_vert:_m,linedashed_frag:bm,meshbasic_vert:ym,meshbasic_frag:Sm,meshlambert_vert:Mm,meshlambert_frag:Em,meshmatcap_vert:Tm,meshmatcap_frag:wm,meshnormal_vert:Am,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Pm,meshphysical_vert:Nm,meshphysical_frag:Dm,meshtoon_vert:Lm,meshtoon_frag:Im,points_vert:km,points_frag:Um,shadow_vert:Fm,shadow_frag:Om,sprite_vert:Bm,sprite_frag:zm},Ne={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},pn={basic:{uniforms:Ht([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Ht([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Ht([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Ht([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Ht([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new et(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Ht([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Ht([Ne.points,Ne.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Ht([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Ht([Ne.common,Ne.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Ht([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Ht([Ne.sprite,Ne.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Ht([Ne.common,Ne.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Ht([Ne.lights,Ne.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};pn.physical={uniforms:Ht([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Wa={r:0,b:0,g:0},Gm=new vt,Vc=new $e;Vc.set(-1,0,0,0,1,0,0,0,1);function Hm(i,e,t,n,a,s){const r=new et(0);let o=a===!0?0:1,c,l,h=null,f=0,u=null;function p(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){const b=E.backgroundBlurriness>0;A=e.get(A,b)}return A}function _(E){let A=!1;const b=p(E);b===null?g(r,o):b&&b.isColor&&(g(b,1),A=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,A){const b=p(A);b&&(b.isCubeTexture||b.mapping===ds)?(l===void 0&&(l=new At(new Xn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Vi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vc),l.material.toneMapped=lt.getTransfer(b.colorSpace)!==pt,(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new At(new Hi(2,2),new _n({name:"BackgroundMaterial",uniforms:Vi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=lt.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function g(E,A){E.getRGB(Wa,Bc(i)),t.buffers.color.setClear(Wa.r,Wa.g,Wa.b,A,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(E,A=1){r.set(E),o=A,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,g(r,o)},render:_,addToRenderList:S,dispose:m}}function Vm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null);let s=a,r=!1;function o(L,B,te,J,W){let Q=!1;const K=f(L,J,te,B);s!==K&&(s=K,l(s.object)),Q=p(L,J,te,W),Q&&_(L,J,te,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,b(L,B,te,J),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,B,te,J){const W=J.wireframe===!0;let Q=n[B.id];Q===void 0&&(Q={},n[B.id]=Q);const K=L.isInstancedMesh===!0?L.id:0;let re=Q[K];re===void 0&&(re={},Q[K]=re);let le=re[te.id];le===void 0&&(le={},re[te.id]=le);let N=le[W];return N===void 0&&(N=u(c()),le[W]=N),N}function u(L){const B=[],te=[],J=[];for(let W=0;W<t;W++)B[W]=0,te[W]=0,J[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:te,attributeDivisors:J,object:L,attributes:{},index:null}}function p(L,B,te,J){const W=s.attributes,Q=B.attributes;let K=0;const re=te.getAttributes();for(const le in re)if(re[le].location>=0){const R=W[le];let ne=Q[le];if(ne===void 0&&(le==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),le==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),R===void 0||R.attribute!==ne||ne&&R.data!==ne.data)return!0;K++}return s.attributesNum!==K||s.index!==J}function _(L,B,te,J){const W={},Q=B.attributes;let K=0;const re=te.getAttributes();for(const le in re)if(re[le].location>=0){let R=Q[le];R===void 0&&(le==="instanceMatrix"&&L.instanceMatrix&&(R=L.instanceMatrix),le==="instanceColor"&&L.instanceColor&&(R=L.instanceColor));const ne={};ne.attribute=R,R&&R.data&&(ne.data=R.data),W[le]=ne,K++}s.attributes=W,s.attributesNum=K,s.index=J}function S(){const L=s.newAttributes;for(let B=0,te=L.length;B<te;B++)L[B]=0}function g(L){m(L,0)}function m(L,B){const te=s.newAttributes,J=s.enabledAttributes,W=s.attributeDivisors;te[L]=1,J[L]===0&&(i.enableVertexAttribArray(L),J[L]=1),W[L]!==B&&(i.vertexAttribDivisor(L,B),W[L]=B)}function E(){const L=s.newAttributes,B=s.enabledAttributes;for(let te=0,J=B.length;te<J;te++)B[te]!==L[te]&&(i.disableVertexAttribArray(te),B[te]=0)}function A(L,B,te,J,W,Q,K){K===!0?i.vertexAttribIPointer(L,B,te,W,Q):i.vertexAttribPointer(L,B,te,J,W,Q)}function b(L,B,te,J){S();const W=J.attributes,Q=te.getAttributes(),K=B.defaultAttributeValues;for(const re in Q){const le=Q[re];if(le.location>=0){let N=W[re];if(N===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(N=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(N=L.instanceColor)),N!==void 0){const R=N.normalized,ne=N.itemSize,ge=e.get(N);if(ge===void 0)continue;const ie=ge.buffer,fe=ge.type,q=ge.bytesPerElement,ee=fe===i.INT||fe===i.UNSIGNED_INT||N.gpuType===Qr;if(N.isInterleavedBufferAttribute){const se=N.data,xe=se.stride,he=N.offset;if(se.isInstancedInterleavedBuffer){for(let pe=0;pe<le.locationSize;pe++)m(le.location+pe,se.meshPerAttribute);L.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let pe=0;pe<le.locationSize;pe++)g(le.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let pe=0;pe<le.locationSize;pe++)A(le.location+pe,ne/le.locationSize,fe,R,xe*q,(he+ne/le.locationSize*pe)*q,ee)}else{if(N.isInstancedBufferAttribute){for(let se=0;se<le.locationSize;se++)m(le.location+se,N.meshPerAttribute);L.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let se=0;se<le.locationSize;se++)g(le.location+se);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let se=0;se<le.locationSize;se++)A(le.location+se,ne/le.locationSize,fe,R,ne*q,ne/le.locationSize*se*q,ee)}}else if(K!==void 0){const R=K[re];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(le.location,R);break;case 3:i.vertexAttrib3fv(le.location,R);break;case 4:i.vertexAttrib4fv(le.location,R);break;default:i.vertexAttrib1fv(le.location,R)}}}}E()}function w(){T();for(const L in n){const B=n[L];for(const te in B){const J=B[te];for(const W in J){const Q=J[W];for(const K in Q)h(Q[K].object),delete Q[K];delete J[W]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;const B=n[L.id];for(const te in B){const J=B[te];for(const W in J){const Q=J[W];for(const K in Q)h(Q[K].object),delete Q[K];delete J[W]}}delete n[L.id]}function P(L){for(const B in n){const te=n[B];for(const J in te){const W=te[J];if(W[L.id]===void 0)continue;const Q=W[L.id];for(const K in Q)h(Q[K].object),delete Q[K];delete W[L.id]}}}function v(L){for(const B in n){const te=n[B],J=L.isInstancedMesh===!0?L.id:0,W=te[J];if(W!==void 0){for(const Q in W){const K=W[Q];for(const re in K)h(K[re].object),delete K[re];delete W[Q]}delete te[J],Object.keys(te).length===0&&delete n[B]}}}function T(){D(),r=!0,s!==a&&(s=a,l(s.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:T,resetDefaultState:D,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:P,initAttributes:S,enableAttribute:g,disableUnusedAttributes:E}}function Wm(i,e,t){let n;function a(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function jm(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(P){return!(P!==on&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const v=P===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Zt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==rn&&!v)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:b,maxSamples:w,samples:M}}function Xm(i){const e=this;let t=null,n=0,a=!1,s=!1;const r=new ei,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||a;return a=u,n=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){const _=f.clippingPlanes,S=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!a||_===null||_.length===0||s&&!g)s?h(null):l();else{const E=s?0:n,A=E*4;let b=m.clippingState||null;c.value=b,b=h(_,u,A,p);for(let w=0;w!==A;++w)b[w]=t[w];m.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,_){const S=f!==null?f.length:0;let g=null;if(S!==0){if(g=c.value,_!==!0||g===null){const m=p+S*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,b=p;A!==S;++A,b+=4)r.copy(f[A]).applyMatrix4(E,o),r.normal.toArray(g,b),g[b+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}const Wn=4,_l=[.125,.215,.35,.446,.526,.582],ii=20,qm=256,sa=new yo,bl=new et;let qs=null,Ys=0,Ks=0,$s=!1;const Ym=new F;class Vr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){const{size:r=256,position:o=Ym}=s;qs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),Ks=this._renderer.getActiveMipmapLevel(),$s=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(qs,Ys,Ks),this._renderer.xr.enabled=$s,e.scissorTest=!1,Li(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===oi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),Ks=this._renderer.getActiveMipmapLevel(),$s=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Pn,format:on,colorSpace:as,depthBuffer:!1},a=yl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yl(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Km(s)),this._blurMaterial=Zm(s,e,t),this._ggxMaterial=$m(s,e,t)}return a}_compileMaterial(e){const t=new At(new jt,e);this._renderer.compile(t,sa)}_sceneToCubeUV(e,t,n,a,s){const c=new $t(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(bl),f.toneMapping=gn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(a),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new At(new Xn,new rs({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1})));const S=this._backgroundBox,g=S.material;let m=!1;const E=e.background;E?E.isColor&&(g.color.copy(E),e.background=null,m=!0):(g.color.copy(bl),m=!0);for(let A=0;A<6;A++){const b=A%3;b===0?(c.up.set(0,l[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[A],s.y,s.z)):b===1?(c.up.set(0,0,l[A]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[A],s.z)):(c.up.set(0,l[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[A]));const w=this._cubeSize;Li(a,b*w,A>2?w:0,w,w),f.setRenderTarget(a),m&&f.render(S,c),f.render(e,c)}f.toneMapping=p,f.autoClear=u,e.background=E}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===oi||e.mapping===zi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());const s=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Li(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,sa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const a=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;const c=r.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=0+l*1.25,p=f*u,{_lodMax:_}=this,S=this._sizeLods[n],g=3*S*(n>_-Wn?n-_+Wn:0),m=4*(this._cubeSize-S);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=_-t,Li(s,g,m,3*S,2*S),a.setRenderTarget(s),a.render(o,sa),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=_-n,Li(e,g,m,3*S,2*S),a.setRenderTarget(e),a.render(o,sa)}_blur(e,t,n,a,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,a,"latitudinal",s),this._halfBlur(r,e,n,n,a,"longitudinal",s)}_halfBlur(e,t,n,a,s,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&dt("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[a];f.material=l;const u=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ii-1),S=s/_,g=isFinite(s)?1+Math.floor(h*S):ii;g>ii&&Ke(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ii}`);const m=[];let E=0;for(let P=0;P<ii;++P){const v=P/S,T=Math.exp(-v*v/2);m.push(T),P===0?E+=T:P<g&&(E+=2*T)}for(let P=0;P<m.length;P++)m[P]=m[P]/E;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:A}=this;u.dTheta.value=_,u.mipInt.value=A-n;const b=this._sizeLods[a],w=3*b*(a>A-Wn?a-A+Wn:0),M=4*(this._cubeSize-b);Li(t,w,M,3*b,2*b),c.setRenderTarget(t),c.render(f,sa)}}function Km(i){const e=[],t=[],n=[];let a=i;const s=i-Wn+1+_l.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let c=1/o;r>i-Wn?c=_l[r-i+Wn-1]:r===0&&(c=0),t.push(c);const l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,S=3,g=2,m=1,E=new Float32Array(S*_*p),A=new Float32Array(g*_*p),b=new Float32Array(m*_*p);for(let M=0;M<p;M++){const P=M%3*2/3-1,v=M>2?0:-1,T=[P,v,0,P+2/3,v,0,P+2/3,v+1,0,P,v,0,P+2/3,v+1,0,P,v+1,0];E.set(T,S*_*M),A.set(u,g*_*M);const D=[M,M,M,M,M,M];b.set(D,m*_*M)}const w=new jt;w.setAttribute("position",new ln(E,S)),w.setAttribute("uv",new ln(A,g)),w.setAttribute("faceIndex",new ln(b,m)),n.push(new At(w,null)),a>Wn&&a--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function yl(i,e,t){const n=new xn(i,e,t);return n.texture.mapping=ds,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Li(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function $m(i,e,t){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:qm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:us(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Zm(i,e,t){const n=new Float32Array(ii),a=new F(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:us(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Sl(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:us(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Ml(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:us(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function us(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Wc extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Ic(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Xn(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Cn});s.uniforms.tEquirect.value=t;const r=new At(a,s),o=t.minFilter;return t.minFilter===si&&(t.minFilter=zt),new tf(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}}function Jm(i){let e=new WeakMap,t=new WeakMap,n=null;function a(u,p=!1){return u==null?null:p?r(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===gs||p===xs)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const S=new Wc(_.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const p=u.mapping,_=p===gs||p===xs,S=p===oi||p===zi;if(_||S){let g=t.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Vr(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const E=u.image;return _&&E&&E.height>0||S&&E&&c(E)?(n===null&&(n=new Vr(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===gs?u.mapping=oi:p===xs&&(u.mapping=zi),u}function c(u){let p=0;const _=6;for(let S=0;S<_;S++)u[S]!==void 0&&p++;return p===_}function l(u){const p=u.target;p.removeEventListener("dispose",l);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:f}}function Qm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&Fi("WebGLRenderer: "+n+" extension not supported."),a}}}function e0(i,e,t,n){const a={},s=new WeakMap;function r(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",r),delete a[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return a[u.id]===!0||(u.addEventListener("dispose",r),a[u.id]=!0,t.memory.geometries++),u}function c(f){const u=f.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(f){const u=[],p=f.index,_=f.attributes.position;let S=0;if(_===void 0)return;if(p!==null){const E=p.array;S=p.version;for(let A=0,b=E.length;A<b;A+=3){const w=E[A+0],M=E[A+1],P=E[A+2];u.push(w,M,M,P,P,w)}}else{const E=_.array;S=_.version;for(let A=0,b=E.length/3-1;A<b;A+=3){const w=A+0,M=A+1,P=A+2;u.push(w,M,M,P,P,w)}}const g=new(_.count>=65535?Nc:Pc)(u,1);g.version=S;const m=s.get(f);m&&e.remove(m),s.set(f,g)}function h(f){const u=s.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function t0(i,e,t){let n;function a(f){n=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function c(f,u){i.drawElements(n,u,s,f*r),t.update(u,n,1)}function l(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,s,f*r,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,p);let S=0;for(let g=0;g<p;g++)S+=u[g];t.update(S,n,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function n0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:dt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function i0(i,e,t){const n=new WeakMap,a=new St;function s(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let T=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let A=0;p===!0&&(A=1),_===!0&&(A=2),S===!0&&(A=3);let b=o.attributes.position.count*A,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const M=new Float32Array(b*w*4*f),P=new Ac(M,b,w,f);P.type=rn,P.needsUpdate=!0;const v=A*4;for(let D=0;D<f;D++){const L=g[D],B=m[D],te=E[D],J=b*w*4*D;for(let W=0;W<L.count;W++){const Q=W*v;p===!0&&(a.fromBufferAttribute(L,W),M[J+Q+0]=a.x,M[J+Q+1]=a.y,M[J+Q+2]=a.z,M[J+Q+3]=0),_===!0&&(a.fromBufferAttribute(B,W),M[J+Q+4]=a.x,M[J+Q+5]=a.y,M[J+Q+6]=a.z,M[J+Q+7]=0),S===!0&&(a.fromBufferAttribute(te,W),M[J+Q+8]=a.x,M[J+Q+9]=a.y,M[J+Q+10]=a.z,M[J+Q+11]=te.itemSize===4?a.w:1)}}u={count:f,texture:P,size:new je(b,w)},n.set(o,u),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];const _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function a0(i,e,t,n,a){let s=new WeakMap;function r(l){const h=a.render.frame,f=l.geometry,u=e.get(l,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const s0={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[Jr]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[vc]:"NEUTRAL_TONE_MAPPING",[gc]:"CUSTOM_TONE_MAPPING"};function r0(i,e,t,n,a,s){const r=new xn(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,depthTexture:a?new Gi(e,t):void 0}),o=new xn(e,t,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new jt;c.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new yt([0,2,0,0,2,0],2));const l=new Hh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new At(c,l),f=new yo(-1,1,1,-1,0,1);let u=null,p=null,_=!1,S,g=null,m=[],E=!1;this.setSize=function(A,b){r.setSize(A,b),o.setSize(A,b);for(let w=0;w<m.length;w++){const M=m[w];M.setSize&&M.setSize(A,b)}},this.setEffects=function(A){m=A,E=m.length>0&&m[0].isRenderPass===!0;const b=r.width,w=r.height;for(let M=0;M<m.length;M++){const P=m[M];P.setSize&&P.setSize(b,w)}},this.begin=function(A,b){if(_||A.toneMapping===gn&&m.length===0)return!1;if(g=b,b!==null){const w=b.width,M=b.height;(r.width!==w||r.height!==M)&&this.setSize(w,M)}return E===!1&&A.setRenderTarget(r),S=A.toneMapping,A.toneMapping=gn,!0},this.hasRenderPass=function(){return E},this.end=function(A,b){A.toneMapping=S,_=!0;let w=r,M=o;for(let P=0;P<m.length;P++){const v=m[P];if(v.enabled!==!1&&(v.render(A,M,w,b),v.needsSwap!==!1)){const T=w;w=M,M=T}}if(u!==A.outputColorSpace||p!==A.toneMapping){u=A.outputColorSpace,p=A.toneMapping,l.defines={},lt.getTransfer(u)===pt&&(l.defines.SRGB_TRANSFER="");const P=s0[p];P&&(l.defines[P]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,A.setRenderTarget(g),A.render(h,f),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),o.dispose(),c.dispose(),l.dispose()}}const jc=new Ut,Wr=new Gi(1,1),Xc=new Ac,qc=new ah,Yc=new Ic,El=[],Tl=[],wl=new Float32Array(16),Al=new Float32Array(9),Cl=new Float32Array(4);function qi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let s=El[a];if(s===void 0&&(s=new Float32Array(a),El[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hs(i,e){let t=Tl[e];t===void 0&&(t=new Int32Array(e),Tl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function o0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function c0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function d0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function u0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Cl.set(n),i.uniformMatrix2fv(this.addr,!1,Cl),Rt(t,n)}}function h0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Al.set(n),i.uniformMatrix3fv(this.addr,!1,Al),Rt(t,n)}}function f0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;wl.set(n),i.uniformMatrix4fv(this.addr,!1,wl),Rt(t,n)}}function p0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function g0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function x0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function v0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function b0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function y0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function S0(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(Wr.compareFunction=t.isReversedDepthBuffer()?oo:ro,s=Wr):s=jc,t.setTexture2D(e||s,a)}function M0(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||qc,a)}function E0(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Yc,a)}function T0(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Xc,a)}function w0(i){switch(i){case 5126:return o0;case 35664:return l0;case 35665:return c0;case 35666:return d0;case 35674:return u0;case 35675:return h0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return x0;case 5125:return v0;case 36294:return _0;case 36295:return b0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return T0}}function A0(i,e){i.uniform1fv(this.addr,e)}function C0(i,e){const t=qi(e,this.size,2);i.uniform2fv(this.addr,t)}function R0(i,e){const t=qi(e,this.size,3);i.uniform3fv(this.addr,t)}function P0(i,e){const t=qi(e,this.size,4);i.uniform4fv(this.addr,t)}function N0(i,e){const t=qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function D0(i,e){const t=qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L0(i,e){const t=qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function I0(i,e){i.uniform1iv(this.addr,e)}function k0(i,e){i.uniform2iv(this.addr,e)}function U0(i,e){i.uniform3iv(this.addr,e)}function F0(i,e){i.uniform4iv(this.addr,e)}function O0(i,e){i.uniform1uiv(this.addr,e)}function B0(i,e){i.uniform2uiv(this.addr,e)}function z0(i,e){i.uniform3uiv(this.addr,e)}function G0(i,e){i.uniform4uiv(this.addr,e)}function H0(i,e,t){const n=this.cache,a=e.length,s=hs(t,a);Ct(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=Wr:r=jc;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function V0(i,e,t){const n=this.cache,a=e.length,s=hs(t,a);Ct(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||qc,s[r])}function W0(i,e,t){const n=this.cache,a=e.length,s=hs(t,a);Ct(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||Yc,s[r])}function j0(i,e,t){const n=this.cache,a=e.length,s=hs(t,a);Ct(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Xc,s[r])}function X0(i){switch(i){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return P0;case 35674:return N0;case 35675:return D0;case 35676:return L0;case 5124:case 35670:return I0;case 35667:case 35671:return k0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return j0}}class q0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w0(t.type)}}class Y0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X0(t.type)}}class K0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],n)}}}const Zs=/(\w+)(\])?(\[|\.)?/g;function Rl(i,e){i.seq.push(e),i.map[e.id]=e}function $0(i,e,t){const n=i.name,a=n.length;for(Zs.lastIndex=0;;){const s=Zs.exec(n),r=Zs.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===a){Rl(t,l===void 0?new q0(o,i,e):new Y0(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new K0(o),Rl(t,f)),t=f}}}class Qa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);$0(o,c,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){const s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&n.push(r)}return n}}function Pl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Z0=37297;let J0=0;function Q0(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const Nl=new $e;function eg(i){lt._getMatrix(Nl,lt.workingColorSpace,i);const e=`mat3( ${Nl.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case ss:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Q0(i.getShaderSource(e),o)}else return s}function tg(i,e){const t=eg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ng={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[Jr]:"ACESFilmic",[xc]:"AgX",[vc]:"Neutral",[gc]:"Custom"};function ig(i,e){const t=ng[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ja=new F;function ag(){lt.getLuminanceCoefficients(ja);const i=ja.x.toFixed(4),e=ja.y.toFixed(4),t=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function rg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function og(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(e,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function da(i){return i!==""}function Ll(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Il(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jr(i){return i.replace(lg,dg)}const cg=new Map;function dg(i,e){let t=nt[e];if(t===void 0){const n=cg.get(e);if(n!==void 0)t=nt[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return jr(t)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(i){return i.replace(ug,hg)}function hg(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Ul(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const fg={[qa]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};function pg(i){return fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mg={[oi]:"ENVMAP_TYPE_CUBE",[zi]:"ENVMAP_TYPE_CUBE",[ds]:"ENVMAP_TYPE_CUBE_UV"};function gg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":mg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const xg={[zi]:"ENVMAP_MODE_REFRACTION"};function vg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _g={[Zr]:"ENVMAP_BLENDING_MULTIPLY",[Su]:"ENVMAP_BLENDING_MIX",[Mu]:"ENVMAP_BLENDING_ADD"};function bg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_g[i.combine]||"ENVMAP_BLENDING_NONE"}function yg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Sg(i,e,t,n){const a=i.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=pg(t),l=gg(t),h=vg(t),f=bg(t),u=yg(t),p=sg(t),_=rg(s),S=a.createProgram();let g,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(da).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(da).join(`
`),m.length>0&&(m+=`
`)):(g=[Ul(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),m=[Ul(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gn?"#define TONE_MAPPING":"",t.toneMapping!==gn?nt.tonemapping_pars_fragment:"",t.toneMapping!==gn?ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,tg("linearToOutputTexel",t.outputColorSpace),ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),r=jr(r),r=Ll(r,t),r=Il(r,t),o=jr(o),o=Ll(o,t),o=Il(o,t),r=kl(r),o=kl(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const A=E+g+r,b=E+m+o,w=Pl(a,a.VERTEX_SHADER,A),M=Pl(a,a.FRAGMENT_SHADER,b);a.attachShader(S,w),a.attachShader(S,M),t.index0AttributeName!==void 0?a.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(S,0,"position"),a.linkProgram(S);function P(L){if(i.debug.checkShaderErrors){const B=a.getProgramInfoLog(S)||"",te=a.getShaderInfoLog(w)||"",J=a.getShaderInfoLog(M)||"",W=B.trim(),Q=te.trim(),K=J.trim();let re=!0,le=!0;if(a.getProgramParameter(S,a.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,S,w,M);else{const N=Dl(a,w,"vertex"),R=Dl(a,M,"fragment");dt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(S,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+N+`
`+R)}else W!==""?Ke("WebGLProgram: Program Info Log:",W):(Q===""||K==="")&&(le=!1);le&&(L.diagnostics={runnable:re,programLog:W,vertexShader:{log:Q,prefix:g},fragmentShader:{log:K,prefix:m}})}a.deleteShader(w),a.deleteShader(M),v=new Qa(a,S),T=og(a,S)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(S,Z0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J0++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=M,this}let Mg=0;class Eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Tg(e),t.set(e,n)),n}}class Tg{constructor(e){this.id=Mg++,this.code=e,this.usedTimes=0}}function wg(i){return i===li||i===ts||i===ns}function Ag(i,e,t,n,a,s){const r=new uo,o=new Eg,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer;let u=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function S(v,T,D,L,B,te){const J=L.fog,W=B.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,re=e.get(v.envMap||Q,K),le=re&&re.mapping===ds?re.image.height:null,N=p[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const R=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ne=R!==void 0?R.length:0;let ge=0;W.morphAttributes.position!==void 0&&(ge=1),W.morphAttributes.normal!==void 0&&(ge=2),W.morphAttributes.color!==void 0&&(ge=3);let ie,fe,q,ee;if(N){const Ue=pn[N];ie=Ue.vertexShader,fe=Ue.fragmentShader}else{ie=v.vertexShader,fe=v.fragmentShader;const Ue=o.getVertexShaderStage(v),ut=o.getFragmentShaderStage(v);o.update(v,Ue,ut),q=Ue.id,ee=ut.id}const se=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),he=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,Ge=!!v.map,Ce=!!v.matcap,Le=!!re,ce=!!v.aoMap,ve=!!v.lightMap,Be=!!v.bumpMap&&v.wireframe===!1,Ye=!!v.normalMap,We=!!v.displacementMap,Je=!!v.emissiveMap,ct=!!v.metalnessMap,rt=!!v.roughnessMap,G=v.anisotropy>0,bt=v.clearcoat>0,tt=v.dispersion>0,C=v.iridescence>0,x=v.sheen>0,V=v.transmission>0,Z=G&&!!v.anisotropyMap,ae=bt&&!!v.clearcoatMap,z=bt&&!!v.clearcoatNormalMap,X=bt&&!!v.clearcoatRoughnessMap,H=C&&!!v.iridescenceMap,U=C&&!!v.iridescenceThicknessMap,ye=x&&!!v.sheenColorMap,Te=x&&!!v.sheenRoughnessMap,Ee=!!v.specularMap,me=!!v.specularColorMap,ke=!!v.specularIntensityMap,De=V&&!!v.transmissionMap,He=V&&!!v.thicknessMap,k=!!v.gradientMap,_e=!!v.alphaMap,oe=v.alphaTest>0,be=!!v.alphaHash,we=!!v.extensions;let ue=gn;v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ue=i.toneMapping);const Fe={shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:ie,fragmentShader:fe,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:pe,batchingColor:pe&&B._colorsTexture!==null,instancing:he,instancingColor:he&&B.instanceColor!==null,instancingMorph:he&&B.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ge,matcap:Ce,envMap:Le,envMapMode:Le&&re.mapping,envMapCubeUVHeight:le,aoMap:ce,lightMap:ve,bumpMap:Be,normalMap:Ye,displacementMap:We,emissiveMap:Je,normalMapObjectSpace:Ye&&v.normalMapType===wu,normalMapTangentSpace:Ye&&v.normalMapType===is,packedNormalMap:Ye&&v.normalMapType===is&&wg(v.normalMap.format),metalnessMap:ct,roughnessMap:rt,anisotropy:G,anisotropyMap:Z,clearcoat:bt,clearcoatMap:ae,clearcoatNormalMap:z,clearcoatRoughnessMap:X,dispersion:tt,iridescence:C,iridescenceMap:H,iridescenceThicknessMap:U,sheen:x,sheenColorMap:ye,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:me,specularIntensityMap:ke,transmission:V,transmissionMap:De,thicknessMap:He,gradientMap:k,opaque:v.transparent===!1&&v.blending===Ui&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:oe,alphaHash:be,combine:v.combine,mapUv:Ge&&_(v.map.channel),aoMapUv:ce&&_(v.aoMap.channel),lightMapUv:ve&&_(v.lightMap.channel),bumpMapUv:Be&&_(v.bumpMap.channel),normalMapUv:Ye&&_(v.normalMap.channel),displacementMapUv:We&&_(v.displacementMap.channel),emissiveMapUv:Je&&_(v.emissiveMap.channel),metalnessMapUv:ct&&_(v.metalnessMap.channel),roughnessMapUv:rt&&_(v.roughnessMap.channel),anisotropyMapUv:Z&&_(v.anisotropyMap.channel),clearcoatMapUv:ae&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:z&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:U&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Te&&_(v.sheenRoughnessMap.channel),specularMapUv:Ee&&_(v.specularMap.channel),specularColorMapUv:me&&_(v.specularColorMap.channel),specularIntensityMapUv:ke&&_(v.specularIntensityMap.channel),transmissionMapUv:De&&_(v.transmissionMap.channel),thicknessMapUv:He&&_(v.thicknessMap.channel),alphaMapUv:_e&&_(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ye||G),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Ge||_e),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&Ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ge,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:te.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ge&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===pt,decodeVideoTextureEmissive:Je&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===pt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wn,flipSided:v.side===Wt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:we&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&v.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function g(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)T.push(D),T.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(m(T,v),E(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function E(v,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function A(v){const T=p[v.type];let D;if(T){const L=pn[T];D=Bh.clone(L.uniforms)}else D=v.uniforms;return D}function b(v,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new Sg(i,T,v,a),l.push(D),h.set(T,D)),D}function w(v){if(--v.usedTimes===0){const T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function P(){o.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:A,acquireProgram:b,releaseProgram:w,releaseShaderCache:M,programs:l,dispose:P}}function Cg(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,c){i.get(r)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function Rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ol(){const i=[];let e=0;const t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,S,g,m){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:p,material:_,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:m},i[e]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=_,E.materialVariant=r(u),E.groupOrder=S,E.renderOrder=u.renderOrder,E.z=g,E.group=m),e++,E}function c(u,p,_,S,g,m){const E=o(u,p,_,S,g,m);_.transmission>0?n.push(E):_.transparent===!0?a.push(E):t.push(E)}function l(u,p,_,S,g,m){const E=o(u,p,_,S,g,m);_.transmission>0?n.unshift(E):_.transparent===!0?a.unshift(E):t.unshift(E)}function h(u,p,_){t.length>1&&t.sort(u||Rg),n.length>1&&n.sort(p||Fl),a.length>1&&a.sort(p||Fl),_&&(t.reverse(),n.reverse(),a.reverse())}function f(){for(let u=e,p=i.length;u<p;u++){const _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:c,unshift:l,finish:f,sort:h}}function Pg(){let i=new WeakMap;function e(n,a){const s=i.get(n);let r;return s===void 0?(r=new Ol,i.set(n,[r])):a>=s.length?(r=new Ol,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ng(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new et};break;case"SpotLight":t={position:new F,direction:new F,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Dg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Lg=0;function Ig(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kg(i){const e=new Ng,t=Dg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const a=new F,s=new vt,r=new vt;function o(l){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,_=0,S=0,g=0,m=0,E=0,A=0,b=0,w=0,M=0,P=0;l.sort(Ig);for(let T=0,D=l.length;T<D;T++){const L=l[T],B=L.color,te=L.intensity,J=L.distance;let W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===li?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*te,f+=B.g*te,u+=B.b*te;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(L.sh.coefficients[Q],te);P++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,re=t.get(L);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,n.directionalShadow[p]=re,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=Q,p++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(B).multiplyScalar(te),Q.distance=J,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[S]=Q;const K=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,K.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[S]=K.matrix,L.castShadow){const re=t.get(L);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,n.spotShadow[S]=re,n.spotShadowMap[S]=W,b++}S++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(B).multiplyScalar(te),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=Q,g++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const K=L.shadow,re=t.get(L);re.shadowIntensity=K.intensity,re.shadowBias=K.bias,re.shadowNormalBias=K.normalBias,re.shadowRadius=K.radius,re.shadowMapSize=K.mapSize,re.shadowCameraNear=K.camera.near,re.shadowCameraFar=K.camera.far,n.pointShadow[_]=re,n.pointShadowMap[_]=W,n.pointShadowMatrix[_]=L.shadow.matrix,A++}n.point[_]=Q,_++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(te),Q.groundColor.copy(L.groundColor).multiplyScalar(te),n.hemi[m]=Q,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const v=n.hash;(v.directionalLength!==p||v.pointLength!==_||v.spotLength!==S||v.rectAreaLength!==g||v.hemiLength!==m||v.numDirectionalShadows!==E||v.numPointShadows!==A||v.numSpotShadows!==b||v.numSpotMaps!==w||v.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=b+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=P,v.directionalLength=p,v.pointLength=_,v.spotLength=S,v.rectAreaLength=g,v.hemiLength=m,v.numDirectionalShadows=E,v.numPointShadows=A,v.numSpotShadows=b,v.numSpotMaps=w,v.numLightProbes=P,n.version=Lg++)}function c(l,h){let f=0,u=0,p=0,_=0,S=0;const g=h.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){const A=l[m];if(A.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),f++}else if(A.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),p++}else if(A.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),r.identity(),s.copy(A.matrixWorld),s.premultiply(g),r.extractRotation(s),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),_++}else if(A.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),u++}else if(A.isHemisphereLight){const b=n.hemi[S];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(g),S++}}}return{setup:o,setupView:c,state:n}}function Bl(i){const e=new kg(i),t=[],n=[],a=[];function s(u){f.camera=u,t.length=0,n.length=0,a.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function c(u){a.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:c}}function Ug(i){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new Bl(i),e.set(a,[o])):s>=r.length?(o=new Bl(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],zg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],zl=new vt,ra=new F,Js=new F;function Gg(i,e,t){let n=new fo;const a=new je,s=new je,r=new St,o=new jh,c=new Xh,l={},h=t.maxTextureSize,f={[jn]:Wt,[Wt]:jn,[wn]:wn},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new jt;_.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new At(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let m=this.type;this.render=function(M,P,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===hc&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=qa);const T=i.getRenderTarget(),D=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Cn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const te=m!==this.type;te&&P.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(W=>W.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,W=M.length;J<W;J++){const Q=M[J],K=Q.shadow;if(K===void 0){Ke("WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;a.copy(K.mapSize);const re=K.getFrameExtents();a.multiply(re),s.copy(K.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/re.x),a.x=s.x*re.x,K.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/re.y),a.y=s.y*re.y,K.mapSize.y=s.y));const le=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=le,K.map===null||te===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===la){if(Q.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new xn(a.x,a.y,{format:li,type:Pn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),K.map.texture.name=Q.name+".shadowMap",K.map.depthTexture=new Gi(a.x,a.y,rn),K.map.depthTexture.name=Q.name+".shadowMapDepth",K.map.depthTexture.format=Nn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=kt,K.map.depthTexture.magFilter=kt}else Q.isPointLight?(K.map=new Wc(a.x),K.map.depthTexture=new Sh(a.x,vn)):(K.map=new xn(a.x,a.y),K.map.depthTexture=new Gi(a.x,a.y,vn)),K.map.depthTexture.name=Q.name+".shadowMap",K.map.depthTexture.format=Nn,this.type===qa?(K.map.depthTexture.compareFunction=le?oo:ro,K.map.depthTexture.minFilter=zt,K.map.depthTexture.magFilter=zt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=kt,K.map.depthTexture.magFilter=kt);K.camera.updateProjectionMatrix()}const N=K.map.isWebGLCubeRenderTarget?6:1;for(let R=0;R<N;R++){if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,R),i.clear();else{R===0&&(i.setRenderTarget(K.map),i.clear());const ne=K.getViewport(R);r.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),B.viewport(r)}if(Q.isPointLight){const ne=K.camera,ge=K.matrix,ie=Q.distance||ne.far;ie!==ne.far&&(ne.far=ie,ne.updateProjectionMatrix()),ra.setFromMatrixPosition(Q.matrixWorld),ne.position.copy(ra),Js.copy(ne.position),Js.add(Bg[R]),ne.up.copy(zg[R]),ne.lookAt(Js),ne.updateMatrixWorld(),ge.makeTranslation(-ra.x,-ra.y,-ra.z),zl.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),K._frustum.setFromProjectionMatrix(zl,ne.coordinateSystem,ne.reversedDepth)}else K.updateMatrices(Q);n=K.getFrustum(),b(P,v,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===la&&E(K,v),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,D,L)};function E(M,P){const v=e.update(S);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new xn(a.x,a.y,{format:li,type:Pn})),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(P,null,v,u,S,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(P,null,v,p,S,null)}function A(M,P,v,T){let D=null;const L=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)D=L;else if(D=v.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const B=D.uuid,te=P.uuid;let J=l[B];J===void 0&&(J={},l[B]=J);let W=J[te];W===void 0&&(W=D.clone(),J[te]=W,P.addEventListener("dispose",w)),D=W}if(D.visible=P.visible,D.wireframe=P.wireframe,T===la?D.side=P.shadowSide!==null?P.shadowSide:P.side:D.side=P.shadowSide!==null?P.shadowSide:f[P.side],D.alphaMap=P.alphaMap,D.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,D.map=P.map,D.clipShadows=P.clipShadows,D.clippingPlanes=P.clippingPlanes,D.clipIntersection=P.clipIntersection,D.displacementMap=P.displacementMap,D.displacementScale=P.displacementScale,D.displacementBias=P.displacementBias,D.wireframeLinewidth=P.wireframeLinewidth,D.linewidth=P.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const B=i.properties.get(D);B.light=v}return D}function b(M,P,v,T,D){if(M.visible===!1)return;if(M.layers.test(P.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===la)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const te=e.update(M),J=M.material;if(Array.isArray(J)){const W=te.groups;for(let Q=0,K=W.length;Q<K;Q++){const re=W[Q],le=J[re.materialIndex];if(le&&le.visible){const N=A(M,le,T,D);M.onBeforeShadow(i,M,P,v,te,N,re),i.renderBufferDirect(v,null,te,N,M,re),M.onAfterShadow(i,M,P,v,te,N,re)}}}else if(J.visible){const W=A(M,J,T,D);M.onBeforeShadow(i,M,P,v,te,W,null),i.renderBufferDirect(v,null,te,W,M,null),M.onAfterShadow(i,M,P,v,te,W,null)}}const B=M.children;for(let te=0,J=B.length;te<J;te++)b(B[te],P,v,T,D)}function w(M){M.target.removeEventListener("dispose",w);for(const v in l){const T=l[v],D=M.target.uuid;D in T&&(T[D].dispose(),delete T[D])}}}function Hg(i,e){function t(){let k=!1;const _e=new St;let oe=null;const be=new St(0,0,0,0);return{setMask:function(we){oe!==we&&!k&&(i.colorMask(we,we,we,we),oe=we)},setLocked:function(we){k=we},setClear:function(we,ue,Fe,Ue,ut){ut===!0&&(we*=Ue,ue*=Ue,Fe*=Ue),_e.set(we,ue,Fe,Ue),be.equals(_e)===!1&&(i.clearColor(we,ue,Fe,Ue),be.copy(_e))},reset:function(){k=!1,oe=null,be.set(-1,0,0,0)}}}function n(){let k=!1,_e=!1,oe=null,be=null,we=null;return{setReversed:function(ue){if(_e!==ue){const Fe=e.get("EXT_clip_control");ue?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),_e=ue;const Ue=we;we=null,this.setClear(Ue)}},getReversed:function(){return _e},setTest:function(ue){ue?se(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(ue){oe!==ue&&!k&&(i.depthMask(ue),oe=ue)},setFunc:function(ue){if(_e&&(ue=Uu[ue]),be!==ue){switch(ue){case ar:i.depthFunc(i.NEVER);break;case sr:i.depthFunc(i.ALWAYS);break;case rr:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case or:i.depthFunc(i.EQUAL);break;case lr:i.depthFunc(i.GEQUAL);break;case cr:i.depthFunc(i.GREATER);break;case dr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ue}},setLocked:function(ue){k=ue},setClear:function(ue){we!==ue&&(we=ue,_e&&(ue=1-ue),i.clearDepth(ue))},reset:function(){k=!1,oe=null,be=null,we=null,_e=!1}}}function a(){let k=!1,_e=null,oe=null,be=null,we=null,ue=null,Fe=null,Ue=null,ut=null;return{setTest:function(it){k||(it?se(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(it){_e!==it&&!k&&(i.stencilMask(it),_e=it)},setFunc:function(it,Pt,Nt){(oe!==it||be!==Pt||we!==Nt)&&(i.stencilFunc(it,Pt,Nt),oe=it,be=Pt,we=Nt)},setOp:function(it,Pt,Nt){(ue!==it||Fe!==Pt||Ue!==Nt)&&(i.stencilOp(it,Pt,Nt),ue=it,Fe=Pt,Ue=Nt)},setLocked:function(it){k=it},setClear:function(it){ut!==it&&(i.clearStencil(it),ut=it)},reset:function(){k=!1,_e=null,oe=null,be=null,we=null,ue=null,Fe=null,Ue=null,ut=null}}}const s=new t,r=new n,o=new a,c=new WeakMap,l=new WeakMap;let h={},f={},u={},p=new WeakMap,_=[],S=null,g=!1,m=null,E=null,A=null,b=null,w=null,M=null,P=null,v=new et(0,0,0),T=0,D=!1,L=null,B=null,te=null,J=null,W=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,re=0;const le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(le)[1]),K=re>=1):le.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),K=re>=2);let N=null,R={};const ne=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),ie=new St().fromArray(ne),fe=new St().fromArray(ge);function q(k,_e,oe,be){const we=new Uint8Array(4),ue=i.createTexture();i.bindTexture(k,ue),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<oe;Fe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(_e+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return ue}const ee={};ee[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(i.DEPTH_TEST),r.setFunc(Bi),Be(!1),Ye(Do),se(i.CULL_FACE),ce(Cn);function se(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function xe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function he(k,_e){return u[k]!==_e?(i.bindFramebuffer(k,_e),u[k]=_e,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function pe(k,_e){let oe=_,be=!1;if(k){oe=p.get(_e),oe===void 0&&(oe=[],p.set(_e,oe));const we=k.textures;if(oe.length!==we.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Fe=we.length;ue<Fe;ue++)oe[ue]=i.COLOR_ATTACHMENT0+ue;oe.length=we.length,be=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,be=!0);be&&i.drawBuffers(oe)}function Ge(k){return S!==k?(i.useProgram(k),S=k,!0):!1}const Ce={[ti]:i.FUNC_ADD,[su]:i.FUNC_SUBTRACT,[ru]:i.FUNC_REVERSE_SUBTRACT};Ce[ou]=i.MIN,Ce[lu]=i.MAX;const Le={[cu]:i.ZERO,[du]:i.ONE,[uu]:i.SRC_COLOR,[nr]:i.SRC_ALPHA,[xu]:i.SRC_ALPHA_SATURATE,[mu]:i.DST_COLOR,[fu]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[ir]:i.ONE_MINUS_SRC_ALPHA,[gu]:i.ONE_MINUS_DST_COLOR,[pu]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[bu]:i.CONSTANT_ALPHA,[yu]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(k,_e,oe,be,we,ue,Fe,Ue,ut,it){if(k===Cn){g===!0&&(xe(i.BLEND),g=!1);return}if(g===!1&&(se(i.BLEND),g=!0),k!==au){if(k!==m||it!==D){if((E!==ti||w!==ti)&&(i.blendEquation(i.FUNC_ADD),E=ti,w=ti),it)switch(k){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case Io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Io:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ko:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",k);break}A=null,b=null,M=null,P=null,v.set(0,0,0),T=0,m=k,D=it}return}we=we||_e,ue=ue||oe,Fe=Fe||be,(_e!==E||we!==w)&&(i.blendEquationSeparate(Ce[_e],Ce[we]),E=_e,w=we),(oe!==A||be!==b||ue!==M||Fe!==P)&&(i.blendFuncSeparate(Le[oe],Le[be],Le[ue],Le[Fe]),A=oe,b=be,M=ue,P=Fe),(Ue.equals(v)===!1||ut!==T)&&(i.blendColor(Ue.r,Ue.g,Ue.b,ut),v.copy(Ue),T=ut),m=k,D=!1}function ve(k,_e){k.side===wn?xe(i.CULL_FACE):se(i.CULL_FACE);let oe=k.side===Wt;_e&&(oe=!oe),Be(oe),k.blending===Ui&&k.transparent===!1?ce(Cn):ce(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),s.setMask(k.colorWrite);const be=k.stencilWrite;o.setTest(be),be&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Je(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(k){L!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),L=k)}function Ye(k){k!==nu?(se(i.CULL_FACE),k!==B&&(k===Do?i.cullFace(i.BACK):k===iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),B=k}function We(k){k!==te&&(K&&i.lineWidth(k),te=k)}function Je(k,_e,oe){k?(se(i.POLYGON_OFFSET_FILL),(J!==_e||W!==oe)&&(J=_e,W=oe,r.getReversed()&&(_e=-_e),i.polygonOffset(_e,oe))):xe(i.POLYGON_OFFSET_FILL)}function ct(k){k?se(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function rt(k){k===void 0&&(k=i.TEXTURE0+Q-1),N!==k&&(i.activeTexture(k),N=k)}function G(k,_e,oe){oe===void 0&&(N===null?oe=i.TEXTURE0+Q-1:oe=N);let be=R[oe];be===void 0&&(be={type:void 0,texture:void 0},R[oe]=be),(be.type!==k||be.texture!==_e)&&(N!==oe&&(i.activeTexture(oe),N=oe),i.bindTexture(k,_e||ee[k]),be.type=k,be.texture=_e)}function bt(){const k=R[N];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function x(){try{i.texSubImage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function V(){try{i.texSubImage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function z(){try{i.texStorage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function X(){try{i.texStorage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function H(){try{i.texImage2D(...arguments)}catch(k){dt("WebGLState:",k)}}function U(){try{i.texImage3D(...arguments)}catch(k){dt("WebGLState:",k)}}function ye(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function Te(k,_e){f[k]!==_e&&(i.pixelStorei(k,_e),f[k]=_e)}function Ee(k){ie.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ie.copy(k))}function me(k){fe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),fe.copy(k))}function ke(k,_e){let oe=l.get(_e);oe===void 0&&(oe=new WeakMap,l.set(_e,oe));let be=oe.get(k);be===void 0&&(be=i.getUniformBlockIndex(_e,k.name),oe.set(k,be))}function De(k,_e){const be=l.get(_e).get(k);c.get(_e)!==be&&(i.uniformBlockBinding(_e,be,k.__bindingPointIndex),c.set(_e,be))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},N=null,R={},u={},p=new WeakMap,_=[],S=null,g=!1,m=null,E=null,A=null,b=null,w=null,M=null,P=null,v=new et(0,0,0),T=0,D=!1,L=null,B=null,te=null,J=null,W=null,ie.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:se,disable:xe,bindFramebuffer:he,drawBuffers:pe,useProgram:Ge,setBlending:ce,setMaterial:ve,setFlipSided:Be,setCullFace:Ye,setLineWidth:We,setPolygonOffset:Je,setScissorTest:ct,activeTexture:rt,bindTexture:G,unbindTexture:bt,compressedTexImage2D:tt,compressedTexImage3D:C,texImage2D:H,texImage3D:U,pixelStorei:Te,getParameter:ye,updateUBOMapping:ke,uniformBlockBinding:De,texStorage2D:z,texStorage3D:X,texSubImage2D:x,texSubImage3D:V,compressedTexSubImage2D:Z,compressedTexSubImage3D:ae,scissor:Ee,viewport:me,reset:He}}function Vg(i,e,t,n,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,h=new WeakMap,f=new Set;let u;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(C,x){return _?new OffscreenCanvas(C,x):va("canvas")}function g(C,x,V){let Z=1;const ae=tt(C);if((ae.width>V||ae.height>V)&&(Z=V/Math.max(ae.width,ae.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const z=Math.floor(Z*ae.width),X=Math.floor(Z*ae.height);u===void 0&&(u=S(z,X));const H=x?S(z,X):u;return H.width=z,H.height=X,H.getContext("2d").drawImage(C,0,0,z,X),Ke("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+z+"x"+X+")."),H}else return"data"in C&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function m(C){return C.generateMipmaps}function E(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,x,V,Z,ae,z=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X;Z&&(X=e.get("EXT_texture_norm16"),X||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=x;if(x===i.RED&&(V===i.FLOAT&&(H=i.R32F),V===i.HALF_FLOAT&&(H=i.R16F),V===i.UNSIGNED_BYTE&&(H=i.R8),V===i.UNSIGNED_SHORT&&X&&(H=X.R16_EXT),V===i.SHORT&&X&&(H=X.R16_SNORM_EXT)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.R8UI),V===i.UNSIGNED_SHORT&&(H=i.R16UI),V===i.UNSIGNED_INT&&(H=i.R32UI),V===i.BYTE&&(H=i.R8I),V===i.SHORT&&(H=i.R16I),V===i.INT&&(H=i.R32I)),x===i.RG&&(V===i.FLOAT&&(H=i.RG32F),V===i.HALF_FLOAT&&(H=i.RG16F),V===i.UNSIGNED_BYTE&&(H=i.RG8),V===i.UNSIGNED_SHORT&&X&&(H=X.RG16_EXT),V===i.SHORT&&X&&(H=X.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RG8UI),V===i.UNSIGNED_SHORT&&(H=i.RG16UI),V===i.UNSIGNED_INT&&(H=i.RG32UI),V===i.BYTE&&(H=i.RG8I),V===i.SHORT&&(H=i.RG16I),V===i.INT&&(H=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RGB8UI),V===i.UNSIGNED_SHORT&&(H=i.RGB16UI),V===i.UNSIGNED_INT&&(H=i.RGB32UI),V===i.BYTE&&(H=i.RGB8I),V===i.SHORT&&(H=i.RGB16I),V===i.INT&&(H=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),V===i.UNSIGNED_INT&&(H=i.RGBA32UI),V===i.BYTE&&(H=i.RGBA8I),V===i.SHORT&&(H=i.RGBA16I),V===i.INT&&(H=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_SHORT&&X&&(H=X.RGB16_EXT),V===i.SHORT&&X&&(H=X.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),x===i.RGBA){const U=z?ss:lt.getTransfer(ae);V===i.FLOAT&&(H=i.RGBA32F),V===i.HALF_FLOAT&&(H=i.RGBA16F),V===i.UNSIGNED_BYTE&&(H=U===pt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&X&&(H=X.RGBA16_EXT),V===i.SHORT&&X&&(H=X.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function w(C,x){let V;return C?x===null||x===vn||x===ga?V=i.DEPTH24_STENCIL8:x===rn?V=i.DEPTH32F_STENCIL8:x===ma&&(V=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===vn||x===ga?V=i.DEPTH_COMPONENT24:x===rn?V=i.DEPTH_COMPONENT32F:x===ma&&(V=i.DEPTH_COMPONENT16),V}function M(C,x){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==kt&&C.minFilter!==zt?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function P(C){const x=C.target;x.removeEventListener("dispose",P),T(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&f.delete(x)}function v(C){const x=C.target;x.removeEventListener("dispose",v),L(x)}function T(C){const x=n.get(C);if(x.__webglInit===void 0)return;const V=C.source,Z=p.get(V);if(Z){const ae=Z[x.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&D(C),Object.keys(Z).length===0&&p.delete(V)}n.remove(C)}function D(C){const x=n.get(C);i.deleteTexture(x.__webglTexture);const V=C.source,Z=p.get(V);delete Z[x.__cacheKey],r.memory.textures--}function L(C){const x=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let ae=0;ae<x.__webglFramebuffer[Z].length;ae++)i.deleteFramebuffer(x.__webglFramebuffer[Z][ae]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const V=C.textures;for(let Z=0,ae=V.length;Z<ae;Z++){const z=n.get(V[Z]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),r.memory.textures--),n.remove(V[Z])}n.remove(C)}let B=0;function te(){B=0}function J(){return B}function W(C){B=C}function Q(){const C=B;return C>=a.maxTextures&&Ke("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures),B+=1,C}function K(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function re(C,x){const V=n.get(C);if(C.isVideoTexture&&G(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const Z=C.image;if(Z===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(V,C,x);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function le(C,x){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){xe(V,C,x);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function N(C,x){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){xe(V,C,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function R(C,x){const V=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&V.__version!==C.version){he(V,C,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}const ne={[ai]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},ge={[kt]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[vs]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},ie={[Au]:i.NEVER,[Du]:i.ALWAYS,[Cu]:i.LESS,[ro]:i.LEQUAL,[Ru]:i.EQUAL,[oo]:i.GEQUAL,[Pu]:i.GREATER,[Nu]:i.NOTEQUAL};function fe(C,x){if(x.type===rn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===zt||x.magFilter===vs||x.magFilter===Ma||x.magFilter===si||x.minFilter===zt||x.minFilter===vs||x.minFilter===Ma||x.minFilter===si)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ne[x.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ne[x.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ne[x.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ge[x.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ge[x.minFilter]),x.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===kt||x.minFilter!==Ma&&x.minFilter!==si||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function q(C,x){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",P));const Z=x.source;let ae=p.get(Z);ae===void 0&&(ae={},p.set(Z,ae));const z=K(x);if(z!==C.__cacheKey){ae[z]===void 0&&(ae[z]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),ae[z].usedTimes++;const X=ae[C.__cacheKey];X!==void 0&&(ae[C.__cacheKey].usedTimes--,X.usedTimes===0&&D(x)),C.__cacheKey=z,C.__webglTexture=ae[z].texture}return V}function ee(C,x,V){return Math.floor(Math.floor(C/V)/x)}function se(C,x,V,Z){const z=C.updateRanges;if(z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,Z,x.data);else{z.sort((Te,Ee)=>Te.start-Ee.start);let X=0;for(let Te=1;Te<z.length;Te++){const Ee=z[X],me=z[Te],ke=Ee.start+Ee.count,De=ee(me.start,x.width,4),He=ee(Ee.start,x.width,4);me.start<=ke+1&&De===He&&ee(me.start+me.count-1,x.width,4)===De?Ee.count=Math.max(Ee.count,me.start+me.count-Ee.start):(++X,z[X]=me)}z.length=X+1;const H=t.getParameter(i.UNPACK_ROW_LENGTH),U=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Te=0,Ee=z.length;Te<Ee;Te++){const me=z[Te],ke=Math.floor(me.start/4),De=Math.ceil(me.count/4),He=ke%x.width,k=Math.floor(ke/x.width),_e=De,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,He,k,_e,oe,V,Z,x.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,U),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function xe(C,x,V){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);const ae=q(C,x),z=x.source;t.bindTexture(Z,C.__webglTexture,i.TEXTURE0+V);const X=n.get(z);if(z.version!==X.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const oe=lt.getPrimaries(lt.workingColorSpace),be=x.colorSpace===Vn?null:lt.getPrimaries(x.colorSpace),we=x.colorSpace===Vn||oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let U=g(x.image,!1,a.maxTextureSize);U=bt(x,U);const ye=s.convert(x.format,x.colorSpace),Te=s.convert(x.type);let Ee=b(x.internalFormat,ye,Te,x.normalized,x.colorSpace,x.isVideoTexture);fe(Z,x);let me;const ke=x.mipmaps,De=x.isVideoTexture!==!0,He=X.__version===void 0||ae===!0,k=z.dataReady,_e=M(x,U);if(x.isDepthTexture)Ee=w(x.format===ri,x.type),He&&(De?t.texStorage2D(i.TEXTURE_2D,1,Ee,U.width,U.height):t.texImage2D(i.TEXTURE_2D,0,Ee,U.width,U.height,0,ye,Te,null));else if(x.isDataTexture)if(ke.length>0){De&&He&&t.texStorage2D(i.TEXTURE_2D,_e,Ee,ke[0].width,ke[0].height);for(let oe=0,be=ke.length;oe<be;oe++)me=ke[oe],De?k&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,me.width,me.height,ye,Te,me.data):t.texImage2D(i.TEXTURE_2D,oe,Ee,me.width,me.height,0,ye,Te,me.data);x.generateMipmaps=!1}else De?(He&&t.texStorage2D(i.TEXTURE_2D,_e,Ee,U.width,U.height),k&&se(x,U,ye,Te)):t.texImage2D(i.TEXTURE_2D,0,Ee,U.width,U.height,0,ye,Te,U.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){De&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ee,ke[0].width,ke[0].height,U.depth);for(let oe=0,be=ke.length;oe<be;oe++)if(me=ke[oe],x.format!==on)if(ye!==null)if(De){if(k)if(x.layerUpdates.size>0){const we=vl(me.width,me.height,x.format,x.type);for(const ue of x.layerUpdates){const Fe=me.data.subarray(ue*we/me.data.BYTES_PER_ELEMENT,(ue+1)*we/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ue,me.width,me.height,1,ye,Fe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,U.depth,ye,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Ee,me.width,me.height,U.depth,0,me.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,me.width,me.height,U.depth,ye,Te,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Ee,me.width,me.height,U.depth,0,ye,Te,me.data)}else{De&&He&&t.texStorage2D(i.TEXTURE_2D,_e,Ee,ke[0].width,ke[0].height);for(let oe=0,be=ke.length;oe<be;oe++)me=ke[oe],x.format!==on?ye!==null?De?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,me.width,me.height,ye,me.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Ee,me.width,me.height,0,me.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?k&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,me.width,me.height,ye,Te,me.data):t.texImage2D(i.TEXTURE_2D,oe,Ee,me.width,me.height,0,ye,Te,me.data)}else if(x.isDataArrayTexture)if(De){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ee,U.width,U.height,U.depth),k)if(x.layerUpdates.size>0){const oe=vl(U.width,U.height,x.format,x.type);for(const be of x.layerUpdates){const we=U.data.subarray(be*oe/U.data.BYTES_PER_ELEMENT,(be+1)*oe/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,U.width,U.height,1,ye,Te,we)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,ye,Te,U.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,U.width,U.height,U.depth,0,ye,Te,U.data);else if(x.isData3DTexture)De?(He&&t.texStorage3D(i.TEXTURE_3D,_e,Ee,U.width,U.height,U.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,ye,Te,U.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,U.width,U.height,U.depth,0,ye,Te,U.data);else if(x.isFramebufferTexture){if(He)if(De)t.texStorage2D(i.TEXTURE_2D,_e,Ee,U.width,U.height);else{let oe=U.width,be=U.height;for(let we=0;we<_e;we++)t.texImage2D(i.TEXTURE_2D,we,Ee,oe,be,0,ye,Te,null),oe>>=1,be>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),U.parentNode!==oe){oe.appendChild(U),f.add(x),oe.onpaint=be=>{const we=be.changedElements;for(const ue of f)we.includes(ue.image)&&(ue.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,U);else{const we=i.RGBA,ue=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,we,ue,Fe,U)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ke.length>0){if(De&&He){const oe=tt(ke[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ee,oe.width,oe.height)}for(let oe=0,be=ke.length;oe<be;oe++)me=ke[oe],De?k&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye,Te,me):t.texImage2D(i.TEXTURE_2D,oe,Ee,ye,Te,me);x.generateMipmaps=!1}else if(De){if(He){const oe=tt(U);t.texStorage2D(i.TEXTURE_2D,_e,Ee,oe.width,oe.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Te,U)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ye,Te,U);m(x)&&E(Z),X.__version=z.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function he(C,x,V){if(x.image.length!==6)return;const Z=q(C,x),ae=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const z=n.get(ae);if(ae.version!==z.__version||Z===!0){t.activeTexture(i.TEXTURE0+V);const X=lt.getPrimaries(lt.workingColorSpace),H=x.colorSpace===Vn?null:lt.getPrimaries(x.colorSpace),U=x.colorSpace===Vn||X===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);const ye=x.isCompressedTexture||x.image[0].isCompressedTexture,Te=x.image[0]&&x.image[0].isDataTexture,Ee=[];for(let ue=0;ue<6;ue++)!ye&&!Te?Ee[ue]=g(x.image[ue],!0,a.maxCubemapSize):Ee[ue]=Te?x.image[ue].image:x.image[ue],Ee[ue]=bt(x,Ee[ue]);const me=Ee[0],ke=s.convert(x.format,x.colorSpace),De=s.convert(x.type),He=b(x.internalFormat,ke,De,x.normalized,x.colorSpace),k=x.isVideoTexture!==!0,_e=z.__version===void 0||Z===!0,oe=ae.dataReady;let be=M(x,me);fe(i.TEXTURE_CUBE_MAP,x);let we;if(ye){k&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,He,me.width,me.height);for(let ue=0;ue<6;ue++){we=Ee[ue].mipmaps;for(let Fe=0;Fe<we.length;Fe++){const Ue=we[Fe];x.format!==on?ke!==null?k?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,0,0,Ue.width,Ue.height,ke,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,He,Ue.width,Ue.height,0,Ue.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,0,0,Ue.width,Ue.height,ke,De,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe,He,Ue.width,Ue.height,0,ke,De,Ue.data)}}}else{if(we=x.mipmaps,k&&_e){we.length>0&&be++;const ue=tt(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,He,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Te){k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ee[ue].width,Ee[ue].height,ke,De,Ee[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,He,Ee[ue].width,Ee[ue].height,0,ke,De,Ee[ue].data);for(let Fe=0;Fe<we.length;Fe++){const ut=we[Fe].image[ue].image;k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,0,0,ut.width,ut.height,ke,De,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,He,ut.width,ut.height,0,ke,De,ut.data)}}else{k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ke,De,Ee[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,He,ke,De,Ee[ue]);for(let Fe=0;Fe<we.length;Fe++){const Ue=we[Fe];k?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,0,0,ke,De,Ue.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Fe+1,He,ke,De,Ue.image[ue])}}}m(x)&&E(i.TEXTURE_CUBE_MAP),z.__version=ae.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function pe(C,x,V,Z,ae,z){const X=s.convert(V.format,V.colorSpace),H=s.convert(V.type),U=b(V.internalFormat,X,H,V.normalized,V.colorSpace),ye=n.get(x),Te=n.get(V);if(Te.__renderTarget=x,!ye.__hasExternalTextures){const Ee=Math.max(1,x.width>>z),me=Math.max(1,x.height>>z);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,z,U,Ee,me,x.depth,0,X,H,null):t.texImage2D(ae,z,U,Ee,me,0,X,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ae,Te.__webglTexture,0,ct(x)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ae,Te.__webglTexture,z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(C,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),x.depthBuffer){const Z=x.depthTexture,ae=Z&&Z.isDepthTexture?Z.type:null,z=w(x.stencilBuffer,ae),X=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(x),z,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(x),z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,C)}else{const Z=x.textures;for(let ae=0;ae<Z.length;ae++){const z=Z[ae],X=s.convert(z.format,z.colorSpace),H=s.convert(z.type),U=b(z.internalFormat,X,H,z.normalized,z.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(x),U,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(x),U,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,U,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(C,x,V){const Z=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=n.get(x.depthTexture);if(ae.__renderTarget=x,(!ae.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,x.depthTexture.addEventListener("dispose",P)),ae.__webglTexture===void 0){ae.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),fe(i.TEXTURE_CUBE_MAP,x.depthTexture);const ye=s.convert(x.depthTexture.format),Te=s.convert(x.depthTexture.type);let Ee;x.depthTexture.format===Nn?Ee=i.DEPTH_COMPONENT24:x.depthTexture.format===ri&&(Ee=i.DEPTH24_STENCIL8);for(let me=0;me<6;me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ee,x.width,x.height,0,ye,Te,null)}}else re(x.depthTexture,0);const z=ae.__webglTexture,X=ct(x),H=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,U=x.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Nn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,H,z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,U,H,z,0);else if(x.depthTexture.format===ri)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,H,z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,U,H,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(C){const x=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const ae=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",ae)};Z.addEventListener("dispose",ae),x.__depthDisposeCallback=ae}x.__boundDepthTexture=Z}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let Z=0;Z<6;Z++)Ce(x.__webglFramebuffer[Z],C,Z);else{const Z=C.texture.mipmaps;Z&&Z.length>0?Ce(x.__webglFramebuffer[0],C,0):Ce(x.__webglFramebuffer,C,0)}else if(V){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ge(x.__webglDepthbuffer[Z],C,!1);else{const ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,z)}}else{const Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ge(x.__webglDepthbuffer,C,!1);else{const ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,x,V){const Z=n.get(C);x!==void 0&&pe(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Le(C)}function ve(C){const x=C.texture,V=n.get(C),Z=n.get(x);C.addEventListener("dispose",v);const ae=C.textures,z=C.isWebGLCubeRenderTarget===!0,X=ae.length>1;if(X||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,r.memory.textures++),z){V.__webglFramebuffer=[];for(let H=0;H<6;H++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[H]=[];for(let U=0;U<x.mipmaps.length;U++)V.__webglFramebuffer[H][U]=i.createFramebuffer()}else V.__webglFramebuffer[H]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let H=0;H<x.mipmaps.length;H++)V.__webglFramebuffer[H]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(X)for(let H=0,U=ae.length;H<U;H++){const ye=n.get(ae[H]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&rt(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let H=0;H<ae.length;H++){const U=ae[H];V.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[H]);const ye=s.convert(U.format,U.colorSpace),Te=s.convert(U.type),Ee=b(U.internalFormat,ye,Te,U.normalized,U.colorSpace,C.isXRRenderTarget===!0),me=ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,V.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),fe(i.TEXTURE_CUBE_MAP,x);for(let H=0;H<6;H++)if(x.mipmaps&&x.mipmaps.length>0)for(let U=0;U<x.mipmaps.length;U++)pe(V.__webglFramebuffer[H][U],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,U);else pe(V.__webglFramebuffer[H],C,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);m(x)&&E(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){for(let H=0,U=ae.length;H<U;H++){const ye=ae[H],Te=n.get(ye);let Ee=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Te.__webglTexture),fe(Ee,ye),pe(V.__webglFramebuffer,C,ye,i.COLOR_ATTACHMENT0+H,Ee,0),m(ye)&&E(Ee)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,Z.__webglTexture),fe(H,x),x.mipmaps&&x.mipmaps.length>0)for(let U=0;U<x.mipmaps.length;U++)pe(V.__webglFramebuffer[U],C,x,i.COLOR_ATTACHMENT0,H,U);else pe(V.__webglFramebuffer,C,x,i.COLOR_ATTACHMENT0,H,0);m(x)&&E(H),t.unbindTexture()}C.depthBuffer&&Le(C)}function Be(C){const x=C.textures;for(let V=0,Z=x.length;V<Z;V++){const ae=x[V];if(m(ae)){const z=A(C),X=n.get(ae).__webglTexture;t.bindTexture(z,X),E(z),t.unbindTexture()}}}const Ye=[],We=[];function Je(C){if(C.samples>0){if(rt(C)===!1){const x=C.textures,V=C.width,Z=C.height;let ae=i.COLOR_BUFFER_BIT;const z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(C),H=x.length>1;if(H)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer);const U=C.texture.mipmaps;U&&U.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[ye]);const Te=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,ae,i.NEAREST),c===!0&&(Ye.length=0,We.length=0,Ye.push(i.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ye.push(z),We.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,We)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,X.__webglColorRenderbuffer[ye]);const Te=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const x=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ct(C){return Math.min(a.maxSamples,C.samples)}function rt(C){const x=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function G(C){const x=r.render.frame;h.get(C)!==x&&(h.set(C,x),C.update())}function bt(C,x){const V=C.colorSpace,Z=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==as&&V!==Vn&&(lt.getTransfer(V)===pt?(Z!==on||ae!==Zt)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",V)),x}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=te,this.getTextureUnits=J,this.setTextureUnits=W,this.setTexture2D=re,this.setTexture2DArray=le,this.setTexture3D=N,this.setTextureCube=R,this.rebindTextures=ce,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Wg(i,e){function t(n,a=Vn){let s;const r=lt.getTransfer(a);if(n===Zt)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===yc)return i.SHORT;if(n===ma)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Tc)return i.RGB;if(n===on)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===no)return i.RED;if(n===io)return i.RED_INTEGER;if(n===li)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===Ya||n===Ka||n===$a||n===Za)if(r===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hr||n===fr||n===pr||n===mr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===hr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gr||n===xr||n===vr||n===_r||n===br||n===ts||n===yr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gr||n===xr)return r===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===vr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===_r)return s.COMPRESSED_R11_EAC;if(n===br)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ts)return s.COMPRESSED_RG11_EAC;if(n===yr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sr||n===Mr||n===Er||n===Tr||n===wr||n===Ar||n===Cr||n===Rr||n===Pr||n===Nr||n===Dr||n===Lr||n===Ir||n===kr)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Sr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Er)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ar)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ir)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kr)return r===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ur||n===Fr||n===Or)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ur)return r===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Or)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Br||n===zr||n===ns||n===Gr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Br)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ns)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ga?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:jg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yg extends ci{constructor(e,t){super();const n=this;let a=null,s=1,r=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,_=null;const S=typeof XRWebGLBinding<"u",g=new qg,m={},E=t.getContextAttributes();let A=null,b=null;const w=[],M=[],P=new je;let v=null;const T=new $t;T.viewport=new St;const D=new $t;D.viewport=new St;const L=[T,D],B=new nf;let te=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=w[q];return ee===void 0&&(ee=new Es,w[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=w[q];return ee===void 0&&(ee=new Es,w[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=w[q];return ee===void 0&&(ee=new Es,w[q]=ee),ee.getHandSpace()};function W(q){const ee=M.indexOf(q.inputSource);if(ee===-1)return;const se=w[ee];se!==void 0&&(se.update(q.inputSource,q.frame,l||r),se.dispatchEvent({type:q.type,data:q.inputSource}))}function Q(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",Q),a.removeEventListener("inputsourceschange",K);for(let q=0;q<w.length;q++){const ee=M[q];ee!==null&&(M[q]=null,w[q].disconnect(ee))}te=null,J=null,g.reset();for(const q in m)delete m[q];e.setRenderTarget(A),p=null,u=null,f=null,a=null,b=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(q){if(a=q,a!==null){if(A=e.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",Q),a.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(P),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,xe=null,he=null;E.depth&&(he=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=E.stencil?ri:Nn,xe=E.stencil?ga:vn);const pe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(pe),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new xn(u.textureWidth,u.textureHeight,{format:on,type:Zt,depthTexture:new Gi(u.textureWidth,u.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const se={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,se),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new xn(p.framebufferWidth,p.framebufferHeight,{format:on,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await a.requestReferenceSpace(o),fe.setContext(a),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(q){for(let ee=0;ee<q.removed.length;ee++){const se=q.removed[ee],xe=M.indexOf(se);xe>=0&&(M[xe]=null,w[xe].disconnect(se))}for(let ee=0;ee<q.added.length;ee++){const se=q.added[ee];let xe=M.indexOf(se);if(xe===-1){for(let pe=0;pe<w.length;pe++)if(pe>=M.length){M.push(se),xe=pe;break}else if(M[pe]===null){M[pe]=se,xe=pe;break}if(xe===-1)break}const he=w[xe];he&&he.connect(se)}}const re=new F,le=new F;function N(q,ee,se){re.setFromMatrixPosition(ee.matrixWorld),le.setFromMatrixPosition(se.matrixWorld);const xe=re.distanceTo(le),he=ee.projectionMatrix.elements,pe=se.projectionMatrix.elements,Ge=he[14]/(he[10]-1),Ce=he[14]/(he[10]+1),Le=(he[9]+1)/he[5],ce=(he[9]-1)/he[5],ve=(he[8]-1)/he[0],Be=(pe[8]+1)/pe[0],Ye=Ge*ve,We=Ge*Be,Je=xe/(-ve+Be),ct=Je*-ve;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ct),q.translateZ(Je),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),he[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const rt=Ge+Je,G=Ce+Je,bt=Ye-ct,tt=We+(xe-ct),C=Le*Ce/G*rt,x=ce*Ce/G*rt;q.projectionMatrix.makePerspective(bt,tt,C,x,rt,G),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function R(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(a===null)return;let ee=q.near,se=q.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(se=g.depthFar)),B.near=D.near=T.near=ee,B.far=D.far=T.far=se,(te!==B.near||J!==B.far)&&(a.updateRenderState({depthNear:B.near,depthFar:B.far}),te=B.near,J=B.far),B.layers.mask=q.layers.mask|6,T.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;const xe=q.parent,he=B.cameras;R(B,xe);for(let pe=0;pe<he.length;pe++)R(he[pe],xe);he.length===2?N(B,T,D):B.projectionMatrix.copy(T.projectionMatrix),ne(q,B,xe)};function ne(q,ee,se){se===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(se.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=_a*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(q){return m[q]};let ge=null;function ie(q,ee){if(h=ee.getViewerPose(l||r),_=ee,h!==null){const se=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let xe=!1;se.length!==B.cameras.length&&(B.cameras.length=0,xe=!0);for(let Ce=0;Ce<se.length;Ce++){const Le=se[Ce];let ce=null;if(p!==null)ce=p.getViewport(Le);else{const Be=f.getViewSubImage(u,Le);ce=Be.viewport,Ce===0&&(e.setRenderTargetTextures(b,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(b))}let ve=L[Ce];ve===void 0&&(ve=new $t,ve.layers.enable(Ce),ve.viewport=new St,L[Ce]=ve),ve.matrix.fromArray(Le.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Le.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ce.x,ce.y,ce.width,ce.height),Ce===0&&(B.matrix.copy(ve.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),xe===!0&&B.cameras.push(ve)}const he=a.enabledFeatures;if(he&&he.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&S){f=n.getBinding();const Ce=f.getDepthInformation(se[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,a.renderState)}if(he&&he.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<se.length;Ce++){const Le=se[Ce].camera;if(Le){let ce=m[Le];ce||(ce=new kc,m[Le]=ce);const ve=f.getCameraImage(Le);ce.sourceTexture=ve}}}}for(let se=0;se<w.length;se++){const xe=M[se],he=w[se];xe!==null&&he!==void 0&&he.update(xe,ee,l||r)}ge&&ge(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),_=null}const fe=new Hc;fe.setAnimationLoop(ie),this.setAnimationLoop=function(q){ge=q},this.dispose=function(){}}}const Kg=new vt,Kc=new $e;Kc.set(-1,0,0,0,1,0,0,0,1);function $g(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Bc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,E,A,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),_(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),S(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,E,A):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const E=e.get(m),A=E.envMap,b=E.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kc),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,E,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){const E=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Zg(i,e,t,n){let a={},s={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){const M=w.program;n.uniformBlockBinding(b,M)}function l(b,w){let M=a[b.id];M===void 0&&(g(b),M=h(b),a[b.id]=M,b.addEventListener("dispose",E));const P=w.program;n.updateUBOMapping(b,P);const v=e.render.frame;s[b.id]!==v&&(u(b),s[b.id]=v)}function h(b){const w=f();b.__bindingPointIndex=w;const M=i.createBuffer(),P=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function f(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const w=a[b.id],M=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,T=M.length;v<T;v++){const D=M[v];if(Array.isArray(D))for(let L=0,B=D.length;L<B;L++)p(D[L],v,L,P);else p(D,v,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,w,M,P){if(S(b,w,M,P)===!0){const v=b.__offset,T=b.value;if(Array.isArray(T)){let D=0;for(let L=0;L<T.length;L++){const B=T[L],te=m(B);_(B,b.__data,D),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(D+=te.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(T,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,b.__data)}}function _(b,w,M){typeof b=="number"||typeof b=="boolean"?w[0]=b:b.isMatrix3?(w[0]=b.elements[0],w[1]=b.elements[1],w[2]=b.elements[2],w[3]=0,w[4]=b.elements[3],w[5]=b.elements[4],w[6]=b.elements[5],w[7]=0,w[8]=b.elements[6],w[9]=b.elements[7],w[10]=b.elements[8],w[11]=0):ArrayBuffer.isView(b)?w.set(new b.constructor(b.buffer,b.byteOffset,w.length)):b.toArray(w,M)}function S(b,w,M,P){const v=b.value,T=w+"_"+M;if(P[T]===void 0)return typeof v=="number"||typeof v=="boolean"?P[T]=v:ArrayBuffer.isView(v)?P[T]=v.slice():P[T]=v.clone(),!0;{const D=P[T];if(typeof v=="number"||typeof v=="boolean"){if(D!==v)return P[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(D.equals(v)===!1)return D.copy(v),!0}}return!1}function g(b){const w=b.uniforms;let M=0;const P=16;for(let T=0,D=w.length;T<D;T++){const L=Array.isArray(w[T])?w[T]:[w[T]];for(let B=0,te=L.length;B<te;B++){const J=L[B],W=Array.isArray(J.value)?J.value:[J.value];for(let Q=0,K=W.length;Q<K;Q++){const re=W[Q],le=m(re),N=M%P,R=N%le.boundary,ne=N+R;M+=R,ne!==0&&P-ne<le.storage&&(M+=P-ne),J.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=M,M+=le.storage}}}const v=M%P;return v>0&&(M+=P-v),b.__size=M,b.__cache={},this}function m(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",b),w}function E(b){const w=b.target;w.removeEventListener("dispose",E);const M=r.indexOf(w.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(a[w.id]),delete a[w.id],delete s[w.id]}function A(){for(const b in a)i.deleteBuffer(a[b]);r=[],a={},s={}}return{bind:c,update:l,dispose:A}}const Jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hn=null;function Qg(){return hn===null&&(hn=new Lc(Jg,16,16,li,Pn),hn.name="DFG_LUT",hn.minFilter=zt,hn.magFilter=zt,hn.wrapS=An,hn.wrapT=An,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}class ex{constructor(e={}){const{canvas:t=Iu(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Zt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;const S=p,g=new Set([so,ao,io]),m=new Set([Zt,vn,ma,ga,eo,to]),E=new Uint32Array(4),A=new Int32Array(4),b=new F;let w=null,M=null;const P=[],v=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let L=!1,B=null,te=null,J=null,W=null;this._outputColorSpace=Vt;let Q=0,K=0,re=null,le=-1,N=null;const R=new St,ne=new St;let ge=null;const ie=new et(0);let fe=0,q=t.width,ee=t.height,se=1,xe=null,he=null;const pe=new St(0,0,q,ee),Ge=new St(0,0,q,ee);let Ce=!1;const Le=new fo;let ce=!1,ve=!1;const Be=new vt,Ye=new F,We=new St,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function rt(){return re===null?se:1}let G=n;function bt(y,I){return t.getContext(y,I)}try{const y={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$r}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Pt,!1),G===null){const I="webgl2";if(G=bt(I,y),G===null)throw bt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(y){throw dt("WebGLRenderer: "+y.message),y}let tt,C,x,V,Z,ae,z,X,H,U,ye,Te,Ee,me,ke,De,He,k,_e,oe,be,we,ue;function Fe(){tt=new Qm(G),tt.init(),be=new Wg(G,tt),C=new jm(G,tt,e,be),x=new Hg(G,tt),C.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),te=G.createFramebuffer(),J=G.createFramebuffer(),W=G.createFramebuffer(),V=new n0(G),Z=new Cg,ae=new Vg(G,tt,x,Z,C,be,V),z=new Jm(D),X=new rf(G),we=new Vm(G,X),H=new e0(G,X,V,we),U=new a0(G,H,X,we,V),k=new i0(G,C,ae),ke=new Xm(Z),ye=new Ag(D,z,tt,C,we,ke),Te=new $g(D,Z),Ee=new Pg,me=new Ug(tt),He=new Hm(D,z,x,U,_,c),De=new Gg(D,U,C),ue=new Zg(G,V,C,x),_e=new Wm(G,tt,V),oe=new t0(G,tt,V),V.programs=ye.programs,D.capabilities=C,D.extensions=tt,D.properties=Z,D.renderLists=Ee,D.shadowMap=De,D.state=x,D.info=V}Fe(),S!==Zt&&(T=new r0(S,t.width,t.height,o,a,s));const Ue=new Yg(D,G);this.xr=Ue,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const y=tt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=tt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(y){y!==void 0&&(se=y,this.setSize(q,ee,!1))},this.getSize=function(y){return y.set(q,ee)},this.setSize=function(y,I,$=!0){if(Ue.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}q=y,ee=I,t.width=Math.floor(y*se),t.height=Math.floor(I*se),$===!0&&(t.style.width=y+"px",t.style.height=I+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(q*se,ee*se).floor()},this.setDrawingBufferSize=function(y,I,$){q=y,ee=I,se=$,t.width=Math.floor(y*$),t.height=Math.floor(I*$),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(S===Zt){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(R)},this.getViewport=function(y){return y.copy(pe)},this.setViewport=function(y,I,$,j){y.isVector4?pe.set(y.x,y.y,y.z,y.w):pe.set(y,I,$,j),x.viewport(R.copy(pe).multiplyScalar(se).round())},this.getScissor=function(y){return y.copy(Ge)},this.setScissor=function(y,I,$,j){y.isVector4?Ge.set(y.x,y.y,y.z,y.w):Ge.set(y,I,$,j),x.scissor(ne.copy(Ge).multiplyScalar(se).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(y){x.setScissorTest(Ce=y)},this.setOpaqueSort=function(y){xe=y},this.setTransparentSort=function(y){he=y},this.getClearColor=function(y){return y.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,$=!0){let j=0;if(y){let Y=!1;if(re!==null){const Me=re.texture.format;Y=g.has(Me)}if(Y){const Me=re.texture.type,Ie=m.has(Me),Re=He.getClearColor(),ze=He.getClearAlpha(),Xe=Re.r,Qe=Re.g,at=Re.b;Ie?(E[0]=Xe,E[1]=Qe,E[2]=at,E[3]=ze,G.clearBufferuiv(G.COLOR,0,E)):(A[0]=Xe,A[1]=Qe,A[2]=at,A[3]=ze,G.clearBufferiv(G.COLOR,0,A))}else j|=G.COLOR_BUFFER_BIT}I&&(j|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Pt,!1),He.dispose(),Ee.dispose(),me.dispose(),Z.dispose(),z.dispose(),U.dispose(),we.dispose(),ue.dispose(),ye.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Yi),Ue.removeEventListener("sessionend",Ki),cn.stop()};function ut(y){y.preventDefault(),zo("WebGLRenderer: Context Lost."),L=!0}function it(){zo("WebGLRenderer: Context Restored."),L=!1;const y=V.autoReset,I=De.enabled,$=De.autoUpdate,j=De.needsUpdate,Y=De.type;Fe(),V.autoReset=y,De.enabled=I,De.autoUpdate=$,De.needsUpdate=j,De.type=Y}function Pt(y){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Nt(y){const I=y.target;I.removeEventListener("dispose",Nt),qn(I)}function qn(y){Xt(y),Z.remove(y)}function Xt(y){const I=Z.get(y).programs;I!==void 0&&(I.forEach(function($){ye.releaseProgram($)}),y.isShaderMaterial&&ye.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,$,j,Y,Me){I===null&&(I=Je);const Ie=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Re=Ve(y,I,$,j,Y);x.setMaterial(j,Ie);let ze=$.index,Xe=1;if(j.wireframe===!0){if(ze=H.getWireframeAttribute($),ze===void 0)return;Xe=2}const Qe=$.drawRange,at=$.attributes.position;let qe=Qe.start*Xe,mt=(Qe.start+Qe.count)*Xe;Me!==null&&(qe=Math.max(qe,Me.start*Xe),mt=Math.min(mt,(Me.start+Me.count)*Xe)),ze!==null?(qe=Math.max(qe,0),mt=Math.min(mt,ze.count)):at!=null&&(qe=Math.max(qe,0),mt=Math.min(mt,at.count));const Et=mt-qe;if(Et<0||Et===1/0)return;we.setup(Y,j,Re,$,ze);let Mt,gt=_e;if(ze!==null&&(Mt=X.get(ze),gt=oe,gt.setIndex(Mt)),Y.isMesh)j.wireframe===!0?(x.setLineWidth(j.wireframeLinewidth*rt()),gt.setMode(G.LINES)):gt.setMode(G.TRIANGLES);else if(Y.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),x.setLineWidth(Ft*rt()),Y.isLineSegments?gt.setMode(G.LINES):Y.isLineLoop?gt.setMode(G.LINE_LOOP):gt.setMode(G.LINE_STRIP)}else Y.isPoints?gt.setMode(G.POINTS):Y.isSprite&&gt.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ft=Y._multiDrawStarts,Oe=Y._multiDrawCounts,qt=Y._multiDrawCount,ht=ze?X.get(ze).bytesPerElement:1,Jt=Z.get(j).currentProgram.getUniforms();for(let dn=0;dn<qt;dn++)Jt.setValue(G,"_gl_DrawID",dn),gt.render(Ft[dn]/ht,Oe[dn])}else if(Y.isInstancedMesh)gt.renderInstances(qe,Et,Y.count);else if($.isInstancedBufferGeometry){const Ft=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Oe=Math.min($.instanceCount,Ft);gt.renderInstances(qe,Et,Oe)}else gt.render(qe,Et)};function Yn(y,I,$){y.transparent===!0&&y.side===wn&&y.forceSinglePass===!1?(y.side=Wt,y.needsUpdate=!0,mi(y,I,$),y.side=jn,y.needsUpdate=!0,mi(y,I,$),y.side=wn):mi(y,I,$)}this.compile=function(y,I,$=null){$===null&&($=y),M=me.get($),M.init(I),v.push(M),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),y!==$&&y.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights();const j=new Set;return y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){const Re=Me[Ie];Yn(Re,$,Y),j.add(Re)}else Yn(Me,$,Y),j.add(Me)}),M=v.pop(),j},this.compileAsync=function(y,I,$=null){const j=this.compile(y,I,$);return new Promise(Y=>{function Me(){if(j.forEach(function(Ie){Z.get(Ie).currentProgram.isReady()&&j.delete(Ie)}),j.size===0){Y(y);return}setTimeout(Me,10)}tt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ui=null;function hi(y){ui&&ui(y)}function Yi(){cn.stop()}function Ki(){cn.start()}const cn=new Hc;cn.setAnimationLoop(hi),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(y){ui=y,Ue.setAnimationLoop(y),y===null?cn.stop():cn.start()},Ue.addEventListener("sessionstart",Yi),Ue.addEventListener("sessionend",Ki),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(y,I);const $=Ue.enabled===!0&&Ue.isPresenting===!0,j=T!==null&&(re===null||$)&&T.begin(D,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(I),I=Ue.getCamera()),y.isScene===!0&&y.onBeforeRender(D,y,I,re),M=me.get(y,v.length),M.init(I),M.state.textureUnits=ae.getTextureUnits(),v.push(M),Be.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Le.setFromProjectionMatrix(Be,mn,I.reversedDepth),ve=this.localClippingEnabled,ce=ke.init(this.clippingPlanes,ve),w=Ee.get(y,P.length),w.init(),P.push(w),Ue.enabled===!0&&Ue.isPresenting===!0){const Ie=D.xr.getDepthSensingMesh();Ie!==null&&fi(Ie,I,-1/0,D.sortObjects)}fi(y,I,0,D.sortObjects),w.finish(),D.sortObjects===!0&&w.sort(xe,he,I.reversedDepth),ct=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,ct&&He.addToRenderList(w,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ce===!0&&ke.beginShadows();const Y=M.state.shadowsArray;if(De.render(Y,y,I),ce===!0&&ke.endShadows(),(j&&T.hasRenderPass())===!1){const Ie=w.opaque,Re=w.transmissive;if(M.setupLights(),I.isArrayCamera){const ze=I.cameras;if(Re.length>0)for(let Xe=0,Qe=ze.length;Xe<Qe;Xe++){const at=ze[Xe];$i(Ie,Re,y,at)}ct&&He.render(y);for(let Xe=0,Qe=ze.length;Xe<Qe;Xe++){const at=ze[Xe];pi(w,y,at,at.viewport)}}else Re.length>0&&$i(Ie,Re,y,I),ct&&He.render(y),pi(w,y,I)}re!==null&&K===0&&(ae.updateMultisampleRenderTarget(re),ae.updateRenderTargetMipmap(re)),j&&T.end(D),y.isScene===!0&&y.onAfterRender(D,y,I),we.resetDefaultState(),le=-1,N=null,v.pop(),v.length>0?(M=v[v.length-1],ae.setTextureUnits(M.state.textureUnits),ce===!0&&ke.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,P.pop(),P.length>0?w=P[P.length-1]:w=null,B!==null&&B.renderEnd()};function fi(y,I,$,j){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLightProbeGrid)M.pushLightProbeGrid(y);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Le.intersectsSprite(y)){j&&We.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Be);const Ie=U.update(y),Re=y.material;Re.visible&&w.push(y,Ie,Re,$,We.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Le.intersectsObject(y))){const Ie=U.update(y),Re=y.material;if(j&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),We.copy(y.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),We.copy(Ie.boundingSphere.center)),We.applyMatrix4(y.matrixWorld).applyMatrix4(Be)),Array.isArray(Re)){const ze=Ie.groups;for(let Xe=0,Qe=ze.length;Xe<Qe;Xe++){const at=ze[Xe],qe=Re[at.materialIndex];qe&&qe.visible&&w.push(y,Ie,qe,$,We.z,at)}}else Re.visible&&w.push(y,Ie,Re,$,We.z,null)}}const Me=y.children;for(let Ie=0,Re=Me.length;Ie<Re;Ie++)fi(Me[Ie],I,$,j)}function pi(y,I,$,j){const{opaque:Y,transmissive:Me,transparent:Ie}=y;M.setupLightsView($),ce===!0&&ke.setGlobalState(D.clippingPlanes,$),j&&x.viewport(R.copy(j)),Y.length>0&&Kn(Y,I,$),Me.length>0&&Kn(Me,I,$),Ie.length>0&&Kn(Ie,I,$),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function $i(y,I,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){const qe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new xn(1,1,{generateMipmaps:!0,type:qe?Pn:Zt,minFilter:si,samples:Math.max(4,C.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Me=M.state.transmissionRenderTarget[j.id],Ie=j.viewport||R;Me.setSize(Ie.z*D.transmissionResolutionScale,Ie.w*D.transmissionResolutionScale);const Re=D.getRenderTarget(),ze=D.getActiveCubeFace(),Xe=D.getActiveMipmapLevel();D.setRenderTarget(Me),D.getClearColor(ie),fe=D.getClearAlpha(),fe<1&&D.setClearColor(16777215,.5),D.clear(),ct&&He.render($);const Qe=D.toneMapping;D.toneMapping=gn;const at=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),ce===!0&&ke.setGlobalState(D.clippingPlanes,j),Kn(y,$,j),ae.updateMultisampleRenderTarget(Me),ae.updateRenderTargetMipmap(Me),tt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let mt=0,Et=I.length;mt<Et;mt++){const Mt=I[mt],{object:gt,geometry:Ft,material:Oe,group:qt}=Mt;if(Oe.side===wn&&gt.layers.test(j.layers)){const ht=Oe.side;Oe.side=Wt,Oe.needsUpdate=!0,Zi(gt,$,j,Ft,Oe,qt),Oe.side=ht,Oe.needsUpdate=!0,qe=!0}}qe===!0&&(ae.updateMultisampleRenderTarget(Me),ae.updateRenderTargetMipmap(Me))}D.setRenderTarget(Re,ze,Xe),D.setClearColor(ie,fe),at!==void 0&&(j.viewport=at),D.toneMapping=Qe}function Kn(y,I,$){const j=I.isScene===!0?I.overrideMaterial:null;for(let Y=0,Me=y.length;Y<Me;Y++){const Ie=y[Y],{object:Re,geometry:ze,group:Xe}=Ie;let Qe=Ie.material;Qe.allowOverride===!0&&j!==null&&(Qe=j),Re.layers.test($.layers)&&Zi(Re,I,$,ze,Qe,Xe)}}function Zi(y,I,$,j,Y,Me){y.onBeforeRender(D,I,$,j,Y,Me),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(D,I,$,j,y,Me),Y.transparent===!0&&Y.side===wn&&Y.forceSinglePass===!1?(Y.side=Wt,Y.needsUpdate=!0,D.renderBufferDirect($,I,j,Y,y,Me),Y.side=jn,Y.needsUpdate=!0,D.renderBufferDirect($,I,j,Y,y,Me),Y.side=wn):D.renderBufferDirect($,I,j,Y,y,Me),y.onAfterRender(D,I,$,j,Y,Me)}function mi(y,I,$){I.isScene!==!0&&(I=Je);const j=Z.get(y),Y=M.state.lights,Me=M.state.shadowsArray,Ie=Y.state.version,Re=ye.getParameters(y,Y.state,Me,I,$,M.state.lightProbeGridArray),ze=ye.getProgramCacheKey(Re);let Xe=j.programs;j.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,j.fog=I.fog;const Qe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;j.envMap=z.get(y.envMap||j.environment,Qe),j.envMapRotation=j.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Xe===void 0&&(y.addEventListener("dispose",Nt),Xe=new Map,j.programs=Xe);let at=Xe.get(ze);if(at!==void 0){if(j.currentProgram===at&&j.lightsStateVersion===Ie)return de(y,Re),at}else Re.uniforms=ye.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,$,Re),y.onBeforeCompile(Re,D),at=ye.acquireProgram(Re,ze),Xe.set(ze,at),j.uniforms=Re.uniforms;const qe=j.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(qe.clippingPlanes=ke.uniform),de(y,Re),j.needsLights=ot(y),j.lightsStateVersion=Ie,j.needsLights&&(qe.ambientLightColor.value=Y.state.ambient,qe.lightProbe.value=Y.state.probe,qe.directionalLights.value=Y.state.directional,qe.directionalLightShadows.value=Y.state.directionalShadow,qe.spotLights.value=Y.state.spot,qe.spotLightShadows.value=Y.state.spotShadow,qe.rectAreaLights.value=Y.state.rectArea,qe.ltc_1.value=Y.state.rectAreaLTC1,qe.ltc_2.value=Y.state.rectAreaLTC2,qe.pointLights.value=Y.state.point,qe.pointLightShadows.value=Y.state.pointShadow,qe.hemisphereLights.value=Y.state.hemi,qe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,qe.spotLightMatrix.value=Y.state.spotLightMatrix,qe.spotLightMap.value=Y.state.spotLightMap,qe.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.lightProbeGrid=M.state.lightProbeGridArray.length>0,j.currentProgram=at,j.uniformsList=null,at}function O(y){if(y.uniformsList===null){const I=y.currentProgram.getUniforms();y.uniformsList=Qa.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function de(y,I){const $=Z.get(y);$.outputColorSpace=I.outputColorSpace,$.batching=I.batching,$.batchingColor=I.batchingColor,$.instancing=I.instancing,$.instancingColor=I.instancingColor,$.instancingMorph=I.instancingMorph,$.skinning=I.skinning,$.morphTargets=I.morphTargets,$.morphNormals=I.morphNormals,$.morphColors=I.morphColors,$.morphTargetsCount=I.morphTargetsCount,$.numClippingPlanes=I.numClippingPlanes,$.numIntersection=I.numClipIntersection,$.vertexAlphas=I.vertexAlphas,$.vertexTangents=I.vertexTangents,$.toneMapping=I.toneMapping}function Ae(y,I){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;b.setFromMatrixPosition(I.matrixWorld);for(let $=0,j=y.length;$<j;$++){const Y=y[$];if(Y.texture!==null&&Y.boundingBox.containsPoint(b))return Y}return null}function Ve(y,I,$,j,Y){I.isScene!==!0&&(I=Je),ae.resetTextureUnits();const Me=I.fog,Ie=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?I.environment:null,Re=re===null?D.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:lt.workingColorSpace,ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Xe=z.get(j.envMap||Ie,ze),Qe=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,at=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qe=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,Et=!!$.morphAttributes.color;let Mt=gn;j.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Mt=D.toneMapping);const gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ft=gt!==void 0?gt.length:0,Oe=Z.get(j),qt=M.state.lights;if(ce===!0&&(ve===!0||y!==N)){const _t=y===N&&j.id===le;ke.setState(j,y,_t)}let ht=!1;j.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==qt.state.version||Oe.outputColorSpace!==Re||Y.isBatchedMesh&&Oe.batching===!1||!Y.isBatchedMesh&&Oe.batching===!0||Y.isBatchedMesh&&Oe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Oe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Oe.instancing===!1||!Y.isInstancedMesh&&Oe.instancing===!0||Y.isSkinnedMesh&&Oe.skinning===!1||!Y.isSkinnedMesh&&Oe.skinning===!0||Y.isInstancedMesh&&Oe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Oe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Oe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Oe.instancingMorph===!1&&Y.morphTexture!==null||Oe.envMap!==Xe||j.fog===!0&&Oe.fog!==Me||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ke.numPlanes||Oe.numIntersection!==ke.numIntersection)||Oe.vertexAlphas!==Qe||Oe.vertexTangents!==at||Oe.morphTargets!==qe||Oe.morphNormals!==mt||Oe.morphColors!==Et||Oe.toneMapping!==Mt||Oe.morphTargetsCount!==Ft||!!Oe.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,Oe.__version=j.version);let Jt=Oe.currentProgram;ht===!0&&(Jt=mi(j,I,Y),B&&j.isNodeMaterial&&B.onUpdateProgram(j,Jt,Oe));let dn=!1,In=!1,gi=!1;const xt=Jt.getUniforms(),Tt=Oe.uniforms;if(x.useProgram(Jt.program)&&(dn=!0,In=!0,gi=!0),j.id!==le&&(le=j.id,In=!0),Oe.needsLights){const _t=Ae(M.state.lightProbeGridArray,Y);Oe.lightProbeGrid!==_t&&(Oe.lightProbeGrid=_t,In=!0)}if(dn||N!==y){x.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),xt.setValue(G,"projectionMatrix",y.projectionMatrix),xt.setValue(G,"viewMatrix",y.matrixWorldInverse);const Un=xt.map.cameraPosition;Un!==void 0&&Un.setValue(G,Ye.setFromMatrixPosition(y.matrixWorld)),C.logarithmicDepthBuffer&&xt.setValue(G,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&xt.setValue(G,"isOrthographic",y.isOrthographicCamera===!0),N!==y&&(N=y,In=!0,gi=!0)}if(Oe.needsLights&&(qt.state.directionalShadowMap.length>0&&xt.setValue(G,"directionalShadowMap",qt.state.directionalShadowMap,ae),qt.state.spotShadowMap.length>0&&xt.setValue(G,"spotShadowMap",qt.state.spotShadowMap,ae),qt.state.pointShadowMap.length>0&&xt.setValue(G,"pointShadowMap",qt.state.pointShadowMap,ae)),Y.isSkinnedMesh){xt.setOptional(G,Y,"bindMatrix"),xt.setOptional(G,Y,"bindMatrixInverse");const _t=Y.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),xt.setValue(G,"boneTexture",_t.boneTexture,ae))}Y.isBatchedMesh&&(xt.setOptional(G,Y,"batchingTexture"),xt.setValue(G,"batchingTexture",Y._matricesTexture,ae),xt.setOptional(G,Y,"batchingIdTexture"),xt.setValue(G,"batchingIdTexture",Y._indirectTexture,ae),xt.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xt.setValue(G,"batchingColorTexture",Y._colorsTexture,ae));const kn=$.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&k.update(Y,$,Jt),(In||Oe.receiveShadow!==Y.receiveShadow)&&(Oe.receiveShadow=Y.receiveShadow,xt.setValue(G,"receiveShadow",Y.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&I.environment!==null&&(Tt.envMapIntensity.value=I.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=Qg()),In){if(xt.setValue(G,"toneMappingExposure",D.toneMappingExposure),Oe.needsLights&&Ze(Tt,gi),Me&&j.fog===!0&&Te.refreshFogUniforms(Tt,Me),Te.refreshMaterialUniforms(Tt,j,se,ee,M.state.transmissionRenderTarget[y.id]),Oe.needsLights&&Oe.lightProbeGrid){const _t=Oe.lightProbeGrid;Tt.probesSH.value=_t.texture,Tt.probesMin.value.copy(_t.boundingBox.min),Tt.probesMax.value.copy(_t.boundingBox.max),Tt.probesResolution.value.copy(_t.resolution)}Qa.upload(G,O(Oe),Tt,ae)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Qa.upload(G,O(Oe),Tt,ae),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&xt.setValue(G,"center",Y.center),xt.setValue(G,"modelViewMatrix",Y.modelViewMatrix),xt.setValue(G,"normalMatrix",Y.normalMatrix),xt.setValue(G,"modelMatrix",Y.matrixWorld),j.uniformsGroups!==void 0){const _t=j.uniformsGroups;for(let Un=0,xi=_t.length;Un<xi;Un++){const Co=_t[Un];ue.update(Co,Jt),ue.bind(Co,Jt)}}return Jt}function Ze(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function ot(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,I,$){const j=Z.get(y);j.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Z.get(y.texture).__webglTexture=I,Z.get(y.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){const $=Z.get(y);$.__webglFramebuffer=I,$.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,$=0){re=y,Q=I,K=$;let j=null,Y=!1,Me=!1;if(y){const Re=Z.get(y);if(Re.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(G.FRAMEBUFFER,Re.__webglFramebuffer),R.copy(y.viewport),ne.copy(y.scissor),ge=y.scissorTest,x.viewport(R),x.scissor(ne),x.setScissorTest(ge),le=-1;return}else if(Re.__webglFramebuffer===void 0)ae.setupRenderTarget(y);else if(Re.__hasExternalTextures)ae.rebindTextures(y,Z.get(y.texture).__webglTexture,Z.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Qe=y.depthTexture;if(Re.__boundDepthTexture!==Qe){if(Qe!==null&&Z.has(Qe)&&(y.width!==Qe.image.width||y.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(y)}}const ze=y.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Me=!0);const Xe=Z.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Xe[I])?j=Xe[I][$]:j=Xe[I],Y=!0):y.samples>0&&ae.useMultisampledRTT(y)===!1?j=Z.get(y).__webglMultisampledFramebuffer:Array.isArray(Xe)?j=Xe[$]:j=Xe,R.copy(y.viewport),ne.copy(y.scissor),ge=y.scissorTest}else R.copy(pe).multiplyScalar(se).floor(),ne.copy(Ge).multiplyScalar(se).floor(),ge=Ce;if($!==0&&(j=te),x.bindFramebuffer(G.FRAMEBUFFER,j)&&x.drawBuffers(y,j),x.viewport(R),x.scissor(ne),x.setScissorTest(ge),Y){const Re=Z.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+I,Re.__webglTexture,$)}else if(Me){const Re=I;for(let ze=0;ze<y.textures.length;ze++){const Xe=Z.get(y.textures[ze]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ze,Xe.__webglTexture,$,Re)}}else if(y!==null&&$!==0){const Re=Z.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,$)}le=-1},this.readRenderTargetPixels=function(y,I,$,j,Y,Me,Ie,Re=0){if(!(y&&y.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(ze=ze[Ie]),ze){x.bindFramebuffer(G.FRAMEBUFFER,ze);try{const Xe=y.textures[Re],Qe=Xe.format,at=Xe.type;if(y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re),!C.textureFormatReadable(Qe)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(at)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-j&&$>=0&&$<=y.height-Y&&G.readPixels(I,$,j,Y,be.convert(Qe),be.convert(at),Me)}finally{const Xe=re!==null?Z.get(re).__webglFramebuffer:null;x.bindFramebuffer(G.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(y,I,$,j,Y,Me,Ie,Re=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ie!==void 0&&(ze=ze[Ie]),ze)if(I>=0&&I<=y.width-j&&$>=0&&$<=y.height-Y){x.bindFramebuffer(G.FRAMEBUFFER,ze);const Xe=y.textures[Re],Qe=Xe.format,at=Xe.type;if(y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re),!C.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,qe),G.bufferData(G.PIXEL_PACK_BUFFER,Me.byteLength,G.STREAM_READ),G.readPixels(I,$,j,Y,be.convert(Qe),be.convert(at),0);const mt=re!==null?Z.get(re).__webglFramebuffer:null;x.bindFramebuffer(G.FRAMEBUFFER,mt);const Et=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ku(G,Et,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,qe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Me),G.deleteBuffer(qe),G.deleteSync(Et),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,$=0){const j=Math.pow(2,-$),Y=Math.floor(y.image.width*j),Me=Math.floor(y.image.height*j),Ie=I!==null?I.x:0,Re=I!==null?I.y:0;ae.setTexture2D(y,0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,Ie,Re,Y,Me),x.unbindTexture()},this.copyTextureToTexture=function(y,I,$=null,j=null,Y=0,Me=0){let Ie,Re,ze,Xe,Qe,at,qe,mt,Et;const Mt=y.isCompressedTexture?y.mipmaps[Me]:y.image;if($!==null)Ie=$.max.x-$.min.x,Re=$.max.y-$.min.y,ze=$.isBox3?$.max.z-$.min.z:1,Xe=$.min.x,Qe=$.min.y,at=$.isBox3?$.min.z:0;else{const Tt=Math.pow(2,-Y);Ie=Math.floor(Mt.width*Tt),Re=Math.floor(Mt.height*Tt),y.isDataArrayTexture?ze=Mt.depth:y.isData3DTexture?ze=Math.floor(Mt.depth*Tt):ze=1,Xe=0,Qe=0,at=0}j!==null?(qe=j.x,mt=j.y,Et=j.z):(qe=0,mt=0,Et=0);const gt=be.convert(I.format),Ft=be.convert(I.type);let Oe;I.isData3DTexture?(ae.setTexture3D(I,0),Oe=G.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ae.setTexture2DArray(I,0),Oe=G.TEXTURE_2D_ARRAY):(ae.setTexture2D(I,0),Oe=G.TEXTURE_2D),x.activeTexture(G.TEXTURE0),x.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,I.flipY),x.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),x.pixelStorei(G.UNPACK_ALIGNMENT,I.unpackAlignment);const qt=x.getParameter(G.UNPACK_ROW_LENGTH),ht=x.getParameter(G.UNPACK_IMAGE_HEIGHT),Jt=x.getParameter(G.UNPACK_SKIP_PIXELS),dn=x.getParameter(G.UNPACK_SKIP_ROWS),In=x.getParameter(G.UNPACK_SKIP_IMAGES);x.pixelStorei(G.UNPACK_ROW_LENGTH,Mt.width),x.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Mt.height),x.pixelStorei(G.UNPACK_SKIP_PIXELS,Xe),x.pixelStorei(G.UNPACK_SKIP_ROWS,Qe),x.pixelStorei(G.UNPACK_SKIP_IMAGES,at);const gi=y.isDataArrayTexture||y.isData3DTexture,xt=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){const Tt=Z.get(y),kn=Z.get(I),_t=Z.get(Tt.__renderTarget),Un=Z.get(kn.__renderTarget);x.bindFramebuffer(G.READ_FRAMEBUFFER,_t.__webglFramebuffer),x.bindFramebuffer(G.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let xi=0;xi<ze;xi++)gi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Z.get(y).__webglTexture,Y,at+xi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Z.get(I).__webglTexture,Me,Et+xi)),G.blitFramebuffer(Xe,Qe,Ie,Re,qe,mt,Ie,Re,G.DEPTH_BUFFER_BIT,G.NEAREST);x.bindFramebuffer(G.READ_FRAMEBUFFER,null),x.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||Z.has(y)){const Tt=Z.get(y),kn=Z.get(I);x.bindFramebuffer(G.READ_FRAMEBUFFER,J),x.bindFramebuffer(G.DRAW_FRAMEBUFFER,W);for(let _t=0;_t<ze;_t++)gi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tt.__webglTexture,Y,at+_t):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tt.__webglTexture,Y),xt?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kn.__webglTexture,Me,Et+_t):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,kn.__webglTexture,Me),Y!==0?G.blitFramebuffer(Xe,Qe,Ie,Re,qe,mt,Ie,Re,G.COLOR_BUFFER_BIT,G.NEAREST):xt?G.copyTexSubImage3D(Oe,Me,qe,mt,Et+_t,Xe,Qe,Ie,Re):G.copyTexSubImage2D(Oe,Me,qe,mt,Xe,Qe,Ie,Re);x.bindFramebuffer(G.READ_FRAMEBUFFER,null),x.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else xt?y.isDataTexture||y.isData3DTexture?G.texSubImage3D(Oe,Me,qe,mt,Et,Ie,Re,ze,gt,Ft,Mt.data):I.isCompressedArrayTexture?G.compressedTexSubImage3D(Oe,Me,qe,mt,Et,Ie,Re,ze,gt,Mt.data):G.texSubImage3D(Oe,Me,qe,mt,Et,Ie,Re,ze,gt,Ft,Mt):y.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Me,qe,mt,Ie,Re,gt,Ft,Mt.data):y.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Me,qe,mt,Mt.width,Mt.height,gt,Mt.data):G.texSubImage2D(G.TEXTURE_2D,Me,qe,mt,Ie,Re,gt,Ft,Mt);x.pixelStorei(G.UNPACK_ROW_LENGTH,qt),x.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ht),x.pixelStorei(G.UNPACK_SKIP_PIXELS,Jt),x.pixelStorei(G.UNPACK_SKIP_ROWS,dn),x.pixelStorei(G.UNPACK_SKIP_IMAGES,In),Me===0&&I.generateMipmaps&&G.generateMipmap(Oe),x.unbindTexture()},this.initRenderTarget=function(y){Z.get(y).__webglFramebuffer===void 0&&ae.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ae.setTextureCube(y,0):y.isData3DTexture?ae.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ae.setTexture2DArray(y,0):ae.setTexture2D(y,0),x.unbindTexture()},this.resetState=function(){Q=0,K=0,re=null,x.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const oa=new F;function en(i,e,t,n,a,s){const r=2*Math.PI*a/4,o=Math.max(s-2*a,0),c=Math.PI/4;oa.copy(e),oa[n]=0,oa.normalize();const l=.5*r/(r+o),h=1-oa.angleTo(i)/c;return Math.sign(oa[t])===1?h*l:o/(r+o)+l+l*(1-h)}class So extends Xn{constructor(e=1,t=1,n=1,a=2,s=.1){const r=a*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:a,radius:s},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new F,l=new F,h=new F(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,_=f.length/6,S=new F,g=.5/r;for(let m=0,E=0;m<f.length;m+=3,E+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*s,f[m+1]=h.y*Math.sign(c.y)+l.y*s,f[m+2]=h.z*Math.sign(c.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/_)){case 0:S.set(1,0,0),p[E+0]=en(S,l,"z","y",s,n),p[E+1]=1-en(S,l,"y","z",s,t);break;case 1:S.set(-1,0,0),p[E+0]=1-en(S,l,"z","y",s,n),p[E+1]=1-en(S,l,"y","z",s,t);break;case 2:S.set(0,1,0),p[E+0]=1-en(S,l,"x","z",s,e),p[E+1]=en(S,l,"z","x",s,n);break;case 3:S.set(0,-1,0),p[E+0]=1-en(S,l,"x","z",s,e),p[E+1]=1-en(S,l,"z","x",s,n);break;case 4:S.set(0,0,1),p[E+0]=1-en(S,l,"x","y",s,e),p[E+1]=1-en(S,l,"y","x",s,t);break;case 5:S.set(0,0,-1),p[E+0]=en(S,l,"x","y",s,e),p[E+1]=1-en(S,l,"y","x",s,t);break}}static fromJSON(e){return new So(e.width,e.height,e.depth,e.segments,e.radius)}}class tx extends Rc{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Xn;e.deleteAttribute("uv");const t=new ls({side:Wt}),n=new ls,a=new Ja(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const s=new At(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const r=new vh(e,n,6),o=new Lt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const c=new At(e,Ii(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new At(e,Ii(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new At(e,Ii(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const f=new At(e,Ii(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const u=new At(e,Ii(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const p=new At(e,Ii(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ii(i){return new Wh({color:0,emissive:16777215,emissiveIntensity:i})}const Gl={x:5.7,z:4.7},nx={about:[-3.6,1.7,-2.8],projects:[-1.05,1.65,-1.4],experience:[3.5,1.7,-2.8],certificates:[3.6,1.7,-.3],skills:[-2,1.7,2.75],arcade:[-2.8,1.65,-.15],contact:[3.2,1.65,.9]};function Qs(i,e,t){return Math.abs(i)<Gl.x&&Math.abs(e)<Gl.z&&!t.some(n=>Math.abs(i-n.x)<n.w&&Math.abs(e-n.z)<n.d)}function ix(i,e,t,n,a=2.6){const s=a*Math.min(Math.max(n,0),.04)/(Math.hypot(i,e)||1);return{x:(-Math.sin(t)*i+Math.cos(t)*e)*s,z:(-Math.cos(t)*i-Math.sin(t)*e)*s}}function ax(i,e){const t=e[0]-i[0],n=e[1]-i[1],a=e[2]-i[2];return{yaw:Math.atan2(-t,-a),pitch:Math.atan2(n,Math.hypot(t,a))}}const sx="/bimo_portofolio/assets/website%20aldiora-CeHQ2p2z.png",rx="/bimo_portofolio/assets/sentimenanalisis-DJ4Nc1X3.png",ox="/bimo_portofolio/assets/fotodiri2-D1xaPEJl.jpg",It=[{id:"about",label:"About me",object:"Identity wall",position:[-3.6,2.25,-4.75]},{id:"projects",label:"Projects",object:"Workstation",position:[0,1.85,-3.65]},{id:"experience",label:"Experience",object:"Journey board",position:[3.5,2.25,-4.75]},{id:"certificates",label:"Certificates",object:"Learning shelf",position:[5.3,2.1,0]},{id:"skills",label:"Skills",object:"Stack wall",position:[-2,2.1,4.75]},{id:"arcade",label:"Dev-Mon",object:"Arcade corner",position:[-4.75,1.9,0]},{id:"contact",label:"Contact",object:"Say hello",position:[3.2,1.04,2.1]}];function lx(i,{onReady:e,onError:t,onSelect:n,onTarget:a,onPosition:s,onLockChange:r=()=>{},onNotice:o=()=>{}}){let c;try{c=new ex({antialias:!0,powerPreference:"high-performance"})}catch{return t(),{dispose(){},setPaused(){},reset(){},focus(){},setTheme(){},setQuality(){},travel(){},lockMouse(){},keys:new Set}}let l=!1;const h=window.matchMedia("(prefers-reduced-motion: reduce)");c.setPixelRatio(Math.min(window.devicePixelRatio,1.7)),c.shadowMap.enabled=!0,c.shadowMap.type=hc,c.outputColorSpace=Vt,c.toneMapping=Jr,c.toneMappingExposure=1.1,i.appendChild(c.domElement);const f=c.domElement;f.tabIndex=0,f.setAttribute("aria-label","Interactive studio. WASD to walk, drag to look, E to interact.");const u=new Rc;u.background=new et("#b9cccf"),u.fog=new ho("#cfcbc1",15,32);const p=new $t(65,1,.08,50);p.rotation.order="YXZ";const _=new Set,S=[],g=[],m=[],E=new Map,A=O=>getComputedStyle(document.documentElement).getPropertyValue(O).trim(),b={"--bg-main":"#33281f","--bg-card":"#d3bea2","--bg-soft":"#b58b60","--bg-muted":"#7d5636","--accent-main":"#6d8068","--accent-secondary":"#b2814d","--success-main":"#63805e","--clay-sky":"#89999b","--clay-lavender":"#b8a18a","--text-main":"#33281f","--text-soft":"#665548"},w=O=>b[O]||A(O),M=new Set,P=(O,de,Ae)=>{const Ve=document.createElement("canvas");Ve.width=96,Ve.height=96;const Ze=Ve.getContext("2d"),ot=Ze.createImageData(Ve.width,Ve.height);for(let I=0;I<ot.data.length;I+=4){const $=I/4%Ve.width,j=Math.floor(I/4/Ve.width),Y=Math.sin($*.31+O)*18+Math.sin(j*.17+O*2)*12,Me=Math.max(80,Math.min(220,155+Y));ot.data[I]=Me,ot.data[I+1]=Me,ot.data[I+2]=Me,ot.data[I+3]=255}Ze.putImageData(ot,0,0);const y=new Gs(Ve);return y.wrapS=ai,y.wrapT=ai,y.repeat.set(de,Ae),M.add(y),y},v=(O,de,Ae)=>{const Ve=document.createElement("canvas");Ve.width=128,Ve.height=128;const Ze=Ve.getContext("2d");if(Ze.fillStyle="#808080",Ze.fillRect(0,0,Ve.width,Ve.height),O==="wood"){for(let y=-10;y<150;y+=7){Ze.beginPath();for(let I=0;I<=128;I+=4){const $=y+Math.sin(I*.12+y*.08)*2.5+Math.sin(I*.037)*1.8;I===0?Ze.moveTo(I,$):Ze.lineTo(I,$)}Ze.strokeStyle=y%21===0?"#5e5e5e":"#969696",Ze.lineWidth=y%21===0?1.8:.75,Ze.stroke()}Ze.globalAlpha=.3;for(const[y,I,$]of[[28,34,10],[92,91,7],[72,14,4]])Ze.beginPath(),Ze.ellipse(y,I,$,$*.35,-.2,0,Math.PI*2),Ze.strokeStyle="#4d4d4d",Ze.stroke();Ze.globalAlpha=1}else for(let y=0;y<128;y+=3)for(let I=0;I<128;I+=3){const $=112+Math.sin(I*.7+y*.43)*28+Math.sin(y*1.9)*12;Ze.fillStyle=`rgb(${$},${$},${$})`,Ze.fillRect(I,y,2,2)}const ot=new Gs(Ve);return ot.wrapS=ai,ot.wrapT=ai,ot.repeat.set(de,Ae),M.add(ot),ot},T=P(1.7,3,7),D=P(4.2,12,12),L=v("wood",3,7),B=v("fabric",12,12),te=(O,de={})=>{const{physical:Ae=!1,...Ve}=de,Ze=Ae?Vh:ls,ot=new Ze({color:O,roughness:.8,...Ve});return M.add(ot),ot};function J(O,de={}){const Ae=te(w(O),de);return m.push({material:Ae,token:O}),Ae}const W=J("--bg-muted",{roughness:.62,roughnessMap:T,bumpMap:L,bumpScale:.055}),Q=J("--bg-soft",{roughness:.68,roughnessMap:T,bumpMap:L,bumpScale:.04}),K=J("--bg-card",{roughness:.76}),re=J("--bg-main"),le=J("--accent-main"),N=te("#091122"),R=J("--success-main"),ne=J("--accent-secondary",{physical:!0,metalness:.82,roughness:.22,clearcoat:.35}),ge=J("--clay-sky",{roughness:.94,roughnessMap:D,bumpMap:B,bumpScale:.035}),ie=J("--clay-lavender"),fe=J("--accent-secondary",{emissive:w("--accent-secondary"),emissiveIntensity:1.35}),q=new Vr(c),ee=new tx,se=q.fromScene(ee,.04).texture;u.environment=se,u.environmentIntensity=.38,ee.traverse(O=>{O.geometry&&O.geometry.dispose(),O.material&&O.material.dispose()}),q.dispose(),M.add(se);function xe(O,de,Ae,Ve,Ze,ot=u){M.add(O);const y=new At(O,de);return y.position.set(Ae,Ve,Ze),y.castShadow=!0,y.receiveShadow=!0,ot.add(y),y}function he(O,de,Ae,Ve,Ze,ot,y,I){const $=`box:${O}:${de}:${Ae}`;return E.has($)||E.set($,new Xn(O,de,Ae)),xe(E.get($),Ve,Ze,ot,y,I)}function pe(O,de,Ae,Ve,Ze,ot,y,I=.08,$){const j=`round:${O}:${de}:${Ae}:${I}`;return E.has(j)||E.set(j,new So(O,de,Ae,3,I)),xe(E.get(j),Ve,Ze,ot,y,$)}function Ge(O,de,Ae,Ve=u){const Ze=new Fc(O.map(ot=>new F(...ot)));return xe(new vo(Ze,20,de,8,!1),Ae,0,0,0,Ve)}function Ce(O,de,Ae,Ve,Ze,ot,y,I){return xe(new po(O,de,Ae,20),Ve,Ze,ot,y,I)}function Le(O,de,Ae,Ve){S.push({x:O,z:de,w:Ae/2+.28,d:Ve/2+.28})}function ce(O,de,Ae,Ve,Ze,ot,y,I="--bg-card",$=0){const j=document.createElement("canvas");j.width=1024,j.height=Math.round(1024*Ve/Ae);const Y=j.getContext("2d"),Me=new Gs(j);Me.colorSpace=Vt,M.add(Me);const Ie=()=>{Y.fillStyle=w(I),Y.fillRect(0,0,j.width,j.height),Y.fillStyle=w("--accent-secondary"),Y.fillRect(60,j.height*.12,64,Math.min(8,j.height*.025)),Y.fillStyle=w("--text-main"),Y.font=`bold ${Math.min(66,j.height*.22)}px sans-serif`,Y.fillText(O,60,j.height*.53,905),Y.fillStyle=w("--text-soft"),Y.font=`${Math.min(28,j.height*.14)}px sans-serif`,Y.fillText(de,60,j.height*.76,905),Me.needsUpdate=!0};Ie(),g.push(Ie);const Re=new rs({map:Me});M.add(Re);const ze=xe(new Hi(Ae,Ve),Re,Ze,ot,y);return ze.rotation.y=$,ze.castShadow=!1,ze}const ve=new $h;function Be(O,de,Ae,Ve,Ze,ot,y,I=0){const $=te("#ffffff",{roughness:.6}),j=xe(new Hi(de,Ae),$,Ve,Ze,ot);return j.rotation.y=I,j.userData.station=y,j.castShadow=!1,ve.load(O,Y=>{if(l){Y.dispose();return}Y.colorSpace=Vt,Y.anisotropy=Math.min(4,c.capabilities.getMaxAnisotropy());const Me=Y.image.width/Y.image.height;Me>de/Ae?j.scale.y=de/Me/Ae:j.scale.x=Ae*Me/de;const Ie=new rs({map:Y});M.add(Y),M.add(Ie),j.material=Ie},void 0,()=>{j.visible=!1}),j}const Ye=new Zh("#fff4e5","#66594d",1.65);u.add(Ye);const We=new ef("#ffe8c6",2.35);We.position.set(-8,4.3,2),We.castShadow=!0,We.shadow.mapSize.set(2048,2048),We.shadow.radius=4,We.shadow.blurSamples=5,Object.assign(We.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:.1,far:30}),We.shadow.normalBias=.035,We.shadow.bias=-1e-4,u.add(We);const Je=new Ja("#ffd2a1",7,8);Je.position.set(1.75,1.82,-3.85),u.add(Je);const ct=new Ja("#efe0ca",4,11);ct.position.set(-2.8,2.6,-3.8),u.add(ct);const rt=new Ja("#d8ccb8",3,9);rt.position.set(4.6,2.5,0),u.add(rt);function G(){m.forEach(({material:O,token:de})=>O.color.set(w(de))),fe.emissive.set(w("--accent-secondary")),g.forEach(O=>O()),u.background.set("#cbbda9"),u.fog.color.set("#d8cdbd"),Ye.intensity=1.75,We.intensity=2.35,ct.intensity=1.4,rt.intensity=1.1,Je.intensity=3.5,u.environmentIntensity=.38,c.toneMappingExposure=1.02}he(12.4,.18,10.4,W,0,-.11,0);for(let O=0;O<20;O++)for(let de=0;de<4;de++)he(2.98,.035,.49,(O+de)%3?Q:W,-4.5+de*3,0,-4.75+O*.5);he(12.4,4.5,.2,K,0,2.2,-5.1),he(.2,4.5,10.4,K,6.1,2.2,0),he(12.4,4.5,.2,K,0,2.2,5.1),he(.2,1.1,10.4,K,-6.1,.5,0),he(.2,.65,10.4,K,-6.1,4.13,0);for(const O of[-5,-1.7,1.7,5])he(.23,3.3,.14,W,-6.04,2.5,O);const bt=te("#b9dcff",{physical:!0,transparent:!0,opacity:.3,transmission:.55,thickness:.06,ior:1.45,roughness:.08}),tt=he(.035,2.75,9.8,bt,-6.08,2.43,0);tt.castShadow=!1,tt.userData.ignoreRay=!0;for(let O=0;O<7;O++)he(.32,.055,10,K,-5.94,3.05+O*.12,0);he(.48,.12,10.1,Q,-5.93,1.08,0),he(12,.16,.12,W,0,.12,-4.93);for(const O of[-3.3,3.3])he(.24,.3,10.2,W,O,4.3,0);he(12.3,.12,10.3,K,0,4.53,0);for(let O=0;O<9;O++){const de=xe(new xo(1.5+O%2,1),R,-9-O%3,1.7,-9+O*2.6);de.scale.y=1.6}pe(4.2,.16,1.35,K,0,1.05,-3.5,.07).userData.station="projects",Le(0,-3.5,4.2,1.35);for(const O of[-1.85,1.85])for(const de of[-4,-3])he(.09,1.02,.09,re,O,.5,de);for(const O of[-.9,.9]){pe(1.55,1.02,.1,N,O,1.96,-3.84,.045).userData.station="projects",he(.08,.34,.08,re,O,1.3,-3.83),he(.55,.035,.32,re,O,1.15,-3.75),Be(O<0?sx:rx,1.41,.66,O,2.04,-3.779,"projects");const de=ce(O<0?"Aldiora Clinic":"Sentiment Analysis",O<0?"REACT / TAILWIND":"PYTHON / PYTORCH / NLP",1.41,.24,O,1.57,-3.779);de.userData.station="projects",xe(new ni(.016,8,6),fe,O+.66,1.49,-3.774)}he(.95,.045,.32,K,-.4,1.16,-3.14);for(let O=0;O<3;O++)for(let de=0;de<12;de++)he(.059,.01,.065,re,-.82+de*.075,1.188,-3.24+O*.095);he(.45,.018,.4,re,.55,1.15,-3.15),Ce(.09,.08,.2,K,1.6,1.25,-3.15),Ce(.19,.19,.04,ne,1.75,1.16,-3.85),Ce(.025,.025,.75,ne,1.75,1.54,-3.85),Ce(.08,.28,.23,le,1.75,1.99,-3.85),pe(.88,.2,.82,ge,0,.69,-2.25,.09),Le(0,-2.25,1.12,1.05);const C=pe(.85,.96,.2,le,0,1.17,-1.9,.09);C.rotation.x=-.12,pe(.69,.76,.06,ge,0,1.19,-2.015,.025).rotation.x=-.12,pe(.5,.23,.18,ge,0,1.83,-1.87,.08);for(const O of[-.51,.51])Ge([[O,.64,-2.08],[O,.91,-2.12],[O,.99,-2.3]],.025,re),pe(.13,.08,.48,N,O,1.01,-2.3,.035);Ce(.065,.075,.55,ne,0,.38,-2.25);for(let O=0;O<5;O++){const de=O/5*Math.PI*2,Ae=Math.sin(de)*.47,Ve=-2.25+Math.cos(de)*.47;Ge([[0,.28,-2.25],[Ae*.55,.19,-2.25+Math.cos(de)*.27],[Ae,.14,Ve]],.035,re);const Ze=Ce(.065,.065,.07,N,Ae,.09,Ve);Ze.rotation.z=Math.PI/2}he(2.25,1.75,.1,W,-3.6,2.45,-4.93);const x=ce("BIMO GHANIS","SOFTWARE / DATA / APPLIED AI",2.09,1.35,-3.6,2.3,-4.86);x.userData.station="about",Be(ox,.73,.81,-3.6,3.43,-4.85,"about"),pe(.88,.96,.07,ne,-3.6,3.43,-4.91,.03),he(2.2,1.75,.1,W,3.5,2.45,-4.93);const V=ce("The journey","TELKOM UNIVERSITY → WHAT’S NEXT",2.04,1.59,3.5,2.45,-4.86,"--bg-card");V.userData.station="experience",he(2.45,1.82,.1,W,-2,2.43,4.93);const Z=ce("STACK / SKILLS","BUILD · ANALYZE · SHIP",2.27,.54,-2,3.1,4.86,"--bg-card",Math.PI);Z.userData.station="skills";for(const[O,de,Ae]of[[-2.72,"PYTHON","PANDAS / PYTORCH"],[-2,"SQL","SCHEMA / ETL"],[-1.28,"REACT","UI / VITE"]]){const Ve=ce(de,Ae,.62,.46,O,2.35,4.855,"--bg-soft",Math.PI);Ve.userData.station="skills",he(.48,.025,.03,ne,O,2.08,4.84)}const ae=ce("CURRENT FOCUS","DATA PRODUCTS + APPLIED AI",1.48,.42,-2,1.76,4.855,"--bg-card",Math.PI);ae.userData.station="skills",he(.65,2.85,3.1,W,5.6,1.45,-.3).userData.station="certificates",Le(5.5,-.3,1.1,3.1);for(let O=0;O<4;O++){he(.8,.07,3.3,Q,5.43,.18+O*.87,-.3);for(let de=0;de<8;de++)he(.43,.42+de%3*.1,.14,[K,le,re,ne][de%4],5.18,.45+O*.87,-1.65+de*.35).userData.station="certificates"}const z=ce("Always learning.","CERTIFICATES & CREDENTIALS",2.3,.85,5.04,3.4,-.3,"--bg-card",-Math.PI/2);z.userData.station="certificates",pe(.06,1.05,1.6,K,4.87,1.91,-.25,.025).userData.station="certificates",Be(_d,1.5,.95,4.832,1.91,-.25,"certificates",-Math.PI/2);const X=new ca;X.position.set(-4.75,0,-.15),X.rotation.y=Math.PI/2,u.add(X),he(1.05,1.1,.85,re,0,.56,0,X),he(1.05,1.3,.72,le,0,1.68,-.12,X),he(.85,.72,.06,N,0,1.7,.28,X),he(1.1,.12,.48,Q,0,1.16,.35,X),Ce(.05,.05,.2,N,-.24,1.3,.42,X);for(const O of[.13,.32])Ce(.06,.06,.03,ne,O,1.25,.42,X);Le(-4.75,-.15,.95,1.1);const H=ce("DEV-MON","PLAY / COLLECT / DISCOVER",.95,.45,-4.365,2.15,-.15,"--bg-card",Math.PI/2);H.userData.station="arcade",Be(Kr,.8,.65,-4.425,1.7,-.15,"arcade",Math.PI/2),X.traverse(O=>{O.isMesh&&(O.userData.station="arcade")}),pe(2.5,.4,.9,le,2.9,.45,3.75,.16),Le(2.9,3.75,2.9,1.3),pe(2.6,.85,.3,ge,2.9,.9,4.17,.12);for(const O of[1.58,4.22])pe(.27,.7,1.1,ge,O,.75,3.78,.12);for(const O of[2.25,3.55])pe(1.18,.2,.8,ge,O,.73,3.67,.085);pe(2.1,.12,1.15,K,3.2,.55,2.1,.055),Le(3.2,2.1,2.1,1.15);for(const O of[2.4,4])for(const de of[1.7,2.5])he(.07,.5,.07,re,O,.27,de);const U=ce("Say hello.","LET’S BUILD SOMETHING.",1.15,.64,3.2,1.04,2.09,"--bg-card",Math.PI);ce("Say hello.","LET’S BUILD SOMETHING.",1.15,.64,3.2,1.04,2.11).userData.station="contact",pe(1.21,.7,.016,ne,3.2,1.04,2.1,.006),Ce(.025,.025,.17,ne,3.2,.65,2.1),U.userData.station="contact",he(4.4,.018,3.6,ie,2.5,.026,2.6);for(const[O,de]of[[-4.6,-4.25],[4.9,4.1],[-5,3.6]]){Ce(.28,.21,.55,K,O,.3,de),Le(O,de,.55,.55);for(let Ae=0;Ae<7;Ae++){const Ve=xe(new ni(.23,16,10),R,O+Math.sin(Ae*2.4)*.22,.9+Ae*.08,de+Math.cos(Ae*2.4)*.22);Ve.scale.set(.6,2.2,.6),Ve.rotation.z=Math.sin(Ae)*.6}}for(const O of[2.02,3.79]){const de=pe(.48,.5,.19,ie,O,1.08,3.94,.085);de.rotation.z=O<3?-.18:.18,de.rotation.x=-.2}for(const O of[1.82,4])for(const de of[3.4,4.08])Ce(.04,.025,.21,ne,O,.14,de);for(const[O,de]of[[-1.35,-3.4],[1.35,-3.4],[3.15,2.1]])Ce(.012,.012,.67,re,O,4.06,de),Ce(.29,.43,.22,K,O,3.62,de),Ce(.36,.36,.015,fe,O,3.505,de).castShadow=!1;for(const O of[-5.91,5.91])he(.035,.035,9.7,fe,O,4.02,0).castShadow=!1;he(11.7,.035,.035,fe,0,4.02,-4.92).castShadow=!1,he(3.85,.022,.025,fe,0,.965,-2.83).castShadow=!1,pe(.62,.91,.96,K,-1.68,.5,-3.55,.05);for(const O of[.35,.63,.86])pe(.55,.2,.035,Q,-1.68,O,-3.054,.015),pe(.22,.025,.04,ne,-1.68,O+.02,-3.025,.01);pe(.42,.79,.8,N,1.51,.45,-3.5,.035);for(const O of[.28,.62]){const de=xe(new os(.125,.013,8,32),fe,1.51,O,-3.092);de.userData.station="projects",de.castShadow=!1,Ce(.035,.035,.018,ne,1.51,O,-3.08).rotation.x=Math.PI/2}xe(new ni(.09,16,12),K,.55,1.205,-3.15).scale.set(.72,.45,1.15),he(.014,.015,.035,ne,.55,1.245,-3.18);const Te=xe(new os(.065,.018,8,20),K,1.7,1.27,-3.15);Te.rotation.y=Math.PI/2,Ce(.076,.076,.006,N,1.6,1.352,-3.15),Ge([[-.9,1.44,-3.87],[-.8,1.18,-3.96],[.6,1.14,-3.98],[1.5,.7,-3.9]],.012,N);for(let O=0;O<14;O++)pe(.07,2.55,.07,Q,-1.5+O*.23,2.35,-4.92,.025);const Ee=ce("BG / STUDIO","SOFTWARE · DATA · APPLIED AI",2.1,.61,0,3.65,-4.81);Ee.userData.station="about",Ge([[2.65,1.33,-4.88],[3.5,1.33,-4.88],[4.35,1.33,-4.88]],.012,ne);for(const O of[2.65,3.5,4.35])xe(new ni(.04,12,8),fe,O,1.33,-4.84).userData.station="experience";for(const[O,de]of[[-4.6,-4.25],[4.9,4.1],[-5,3.6]])for(let Ae=0;Ae<7;Ae++)Ge([[O,.53,de],[O+Math.sin(Ae*2.4)*.12,.8,de],[O+Math.sin(Ae*2.4)*.22,.9+Ae*.08,de+Math.cos(Ae*2.4)*.22]],.008,R);const me=[];for(const O of It){const de=xe(new ni(.075,12,8),fe,...O.position);de.position.y+=.65,de.userData.baseY=de.position.y,de.castShadow=!1,de.userData.station=O.id,me.push(de)}let ke=null,De=!1,He=0,k=-.025,_e=!1,oe=0,be=null,we=null;const ue=()=>{p.position.set(-.8,1.65,3.9),He=-.06,k=-.025,_.clear(),ke=null};ue();const Fe=new af,Ue=new je;function ut(O=0,de=0){Ue.set(O,de),Fe.setFromCamera(Ue,p);const Ae=Fe.intersectObjects(u.children,!0).find(Ve=>Ve.object.isMesh&&!Ve.object.userData.ignoreRay);return(Ae==null?void 0:Ae.object.userData.station)||null}function it(O){O&&(_.clear(),n(O))}const Pt=O=>{if(!(De||O.button>0)){if(document.pointerLockElement===f){it(ut());return}f.focus({preventScroll:!0}),_e=!0,oe=0,be={x:O.clientX,y:O.clientY,id:O.pointerId},f.setPointerCapture(O.pointerId)}},Nt=O=>{if(De)return;if(!_e){const Ve=f.getBoundingClientRect();ke=[(O.clientX-Ve.left)/Ve.width*2-1,-(O.clientY-Ve.top)/Ve.height*2+1];return}if(!be||be.id!==O.pointerId)return;ke=null;const de=O.clientX-be.x,Ae=O.clientY-be.y;oe+=Math.abs(de)+Math.abs(Ae),He-=de*.004,k=Ho.clamp(k-Ae*.003,-1.1,1.1),be.x=O.clientX,be.y=O.clientY},qn=O=>{if(_e){if(_e=!1,oe<7&&!De){const de=f.getBoundingClientRect();it(ut((O.clientX-de.left)/de.width*2-1,-(O.clientY-de.top)/de.height*2+1))}be=null}},Xt=()=>{_.clear(),_e=!1,be=null,ke=null};function Yn(O){const de=It.find(Ze=>Ze.id===O),Ae=nx[O];if(!de||!Ae||!Qs(Ae[0],Ae[2],S))return!1;Xt(),p.position.set(...Ae);const Ve=ax(Ae,de.position);return He=Ve.yaw,k=Ve.pitch,p.rotation.set(k,He,0),f.focus({preventScroll:!0}),!0}const ui=()=>{Xt(),r(document.pointerLockElement===f)},hi=()=>o("Mouse look is unavailable here. You can still drag to look around."),Yi=O=>{document.pointerLockElement!==f||De||(He-=O.movementX*.002,k=Ho.clamp(k-O.movementY*.002,-1.1,1.1))},Ki=()=>{ke=null};document.addEventListener("pointerlockchange",ui),document.addEventListener("pointerlockerror",hi),document.addEventListener("mousemove",Yi),f.addEventListener("pointerleave",Ki);const cn=O=>{if(!(De||O.target!==f)){if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyQ","KeyE","Enter"].includes(O.code)&&O.preventDefault(),O.code==="KeyE"||O.code==="Enter"){O.repeat||it(ke&&document.pointerLockElement!==f?ut(...ke):ut());return}if(/^Digit[1-7]$/.test(O.code)){O.preventDefault(),Yn(It[Number(O.code.slice(-1))-1].id);return}ke=null,_.add(O.code)}},fi=O=>_.delete(O.code);f.addEventListener("pointerdown",Pt),f.addEventListener("pointermove",Nt),f.addEventListener("pointerup",qn),f.addEventListener("pointercancel",Xt),f.addEventListener("keydown",cn),window.addEventListener("keyup",fi),window.addEventListener("blur",Xt),document.addEventListener("visibilitychange",Xt),f.addEventListener("webglcontextlost",t);const pi=()=>{const O=i.clientWidth,de=i.clientHeight;c.setSize(O,de),p.aspect=O/Math.max(de,1),p.updateProjectionMatrix()},$i=new ResizeObserver(pi);$i.observe(i),pi();let Kn=0,Zi=0;function mi(O){c.setPixelRatio(O==="lite"?1:Math.min(window.devicePixelRatio,1.7)),c.shadowMap.enabled=O!=="lite",c.shadowMap.needsUpdate=!0,u.traverse(de=>{de.isMesh&&(Array.isArray(de.material)?de.material:[de.material]).forEach(Ve=>{Ve.needsUpdate=!0})}),pi()}return c.setAnimationLoop(O=>{const de=Math.min((O-Kn)/1e3,.04);if(Kn=O,!De&&!document.hidden){const Ae=Number(_.has("KeyW")||_.has("ArrowUp"))-Number(_.has("KeyS")||_.has("ArrowDown")),Ve=Number(_.has("KeyD"))-Number(_.has("KeyA"));He+=(Number(_.has("ArrowLeft"))-Number(_.has("ArrowRight")))*de*1.5;const Ze=_.has("ShiftLeft")||_.has("ShiftRight")?4.2:2.6,ot=ix(Ae,Ve,He,de,Ze);Qs(p.position.x+ot.x,p.position.z,S)&&(p.position.x+=ot.x),Qs(p.position.x,p.position.z+ot.z,S)&&(p.position.z+=ot.z),p.rotation.set(k,He,0)}if(!document.hidden&&(me.forEach((Ae,Ve)=>{Ae.position.y=Ae.userData.baseY+(h.matches||De?0:Math.sin(O*.0018+Ve)*.035),Ae.scale.setScalar(Ae.userData.station===we?1.6:1)}),p.updateMatrixWorld(),c.render(u,p),O-Zi>120)){Zi=O;const Ae=De?null:ke&&document.pointerLockElement!==f?ut(...ke):ut();f.style.cursor=Ae?"pointer":_e?"grabbing":"grab",Ae!==we&&(we=Ae,a(Ae)),s({x:p.position.x,z:p.position.z,yaw:He})}}),G(),e(),{keys:_,setTheme:G,setQuality:mi,travel:Yn,async lockMouse(){if(!f.requestPointerLock){hi();return}if(document.pointerLockElement===f){document.exitPointerLock();return}f.focus({preventScroll:!0});try{await f.requestPointerLock()}catch{hi()}},reset(){ue(),f.focus({preventScroll:!0})},focus(){f.focus({preventScroll:!0})},setPaused(O){De=O,Xt(),O&&document.pointerLockElement===f&&document.exitPointerLock()},dispose(){c.setAnimationLoop(null),$i.disconnect(),document.removeEventListener("pointerlockchange",ui),document.removeEventListener("pointerlockerror",hi),document.removeEventListener("mousemove",Yi),f.removeEventListener("pointerleave",Ki),f.removeEventListener("pointerdown",Pt),f.removeEventListener("pointermove",Nt),f.removeEventListener("pointerup",qn),f.removeEventListener("pointercancel",Xt),f.removeEventListener("keydown",cn),window.removeEventListener("keyup",fi),window.removeEventListener("blur",Xt),document.removeEventListener("visibilitychange",Xt),f.removeEventListener("webglcontextlost",t),l=!0,document.pointerLockElement===f&&document.exitPointerLock(),M.forEach(O=>O.dispose()),c.dispose(),f.remove()}}}const cx={about:Nd,projects:Pd,experience:Rd,certificates:Cd,skills:Id,arcade:tu,contact:Ad},dx={about:"Meet the builder behind the work: software, data, and applied AI.",projects:"Two screens, a world of ideas. Explore web apps, data projects, and machine learning.",experience:"Follow my journey through engineering, data migration, and education.",certificates:"A growing collection of courses, credentials, and things learned along the way.",skills:"Explore the tools I use to build interfaces, data workflows, and machine learning projects.",arcade:"Take a break. Discover and collect the Dev-Mon in my portfolio.",contact:"Have an opportunity or an idea? Let’s talk about what we could build together."};function hx({onClassic:i}){const e=Pe.useRef(null),t=Pe.useRef(null),n=Pe.useRef(null),a=Pe.useRef(null),s=Pe.useRef(null),[r,o]=Pe.useState(!1),[c,l]=Pe.useState(!1),[h,f]=Pe.useState(!1),[u,p]=Pe.useState(null),[_,S]=Pe.useState(null),[g,m]=Pe.useState({x:-.8,z:3.9,yaw:0}),[E,A]=Pe.useState([]),[b,w]=Pe.useState(null),[M,P]=Pe.useState(!1),[v,T]=Pe.useState(!1),[D,L]=Pe.useState(""),[B,te]=Pe.useState(()=>window.matchMedia("(pointer: coarse)").matches?"lite":"high");Pe.useEffect(()=>(n.current=lx(e.current,{onReady:()=>o(!0),onError:()=>f(!0),onSelect:p,onTarget:S,onPosition:m,onLockChange:P,onNotice:L}),()=>{var ie;return(ie=n.current)==null?void 0:ie.dispose()}),[]),Pe.useEffect(()=>{var ie;(ie=n.current)==null||ie.setQuality(B)},[B]),Pe.useEffect(()=>{const ie=()=>T(document.fullscreenElement===t.current);return document.addEventListener("fullscreenchange",ie),()=>document.removeEventListener("fullscreenchange",ie)},[]),Pe.useEffect(()=>{if(!D)return;const ie=window.setTimeout(()=>L(""),6e3);return()=>window.clearTimeout(ie)},[D]),Pe.useEffect(()=>{var ie,fe,q;(ie=n.current)==null||ie.setPaused(!!u||h),u?(A(ee=>ee.includes(u)?ee:[...ee,u]),a.current.showModal(),a.current.scrollTop=0,(fe=s.current)==null||fe.focus()):a.current.open&&(a.current.close(),(q=n.current)==null||q.focus())},[u,h]);const J=cx[u],W=It.find(ie=>ie.id===_),Q=It.find(ie=>ie.id===u),K=b===null?null:It[b];function re(ie){var fe;(fe=n.current)!=null&&fe.travel(ie)&&(l(!0),L(`Arrived at ${It.find(q=>q.id===ie).object}. Click the object or press E to explore.`))}function le(ie){if(ie>=It.length){w(null),L("Tour complete. Make yourself at home and keep exploring.");return}w(ie),re(It[ie].id)}async function N(){try{document.fullscreenElement?await document.exitFullscreen():t.current.requestFullscreen?await t.current.requestFullscreen():L("Fullscreen is unavailable in this browser. The studio still works in this window.")}catch{L("Fullscreen is unavailable here. You can keep exploring in this window.")}}function R(){var ie;w(null),(ie=n.current)==null||ie.reset()}const ne=(ie,fe)=>{var q;ie.preventDefault(),l(!0),ie.currentTarget.setPointerCapture(ie.pointerId),(q=n.current)==null||q.keys.add(fe)},ge=ie=>{var fe;return(fe=n.current)==null?void 0:fe.keys.delete(ie)};return d.jsxs("main",{ref:t,className:`studio ${c?"is-exploring":""}`,children:[d.jsx("div",{ref:e,className:"studio-world",onFocus:()=>l(!0)}),d.jsx("div",{className:"studio-vignette"}),d.jsxs("header",{className:"studio-header",children:[d.jsxs("a",{className:"studio-brand",href:"#",onClick:ie=>{ie.preventDefault(),R()},"aria-label":"Bimo's studio, reset view",children:[d.jsx("span",{className:"studio-monogram",children:"BG"}),d.jsxs("span",{children:["Bimo Ghanis",d.jsx("small",{children:"INTERACTIVE PORTFOLIO"})]})]}),d.jsxs("div",{className:"studio-header-actions",children:[d.jsxs("span",{className:"studio-status",children:[d.jsx("i",{})," Open to opportunities"]}),d.jsxs("button",{className:"studio-classic",onClick:i,children:["Classic portfolio ",d.jsx(ya,{})]})]})]}),!c&&d.jsxs("aside",{className:"studio-intro",children:[d.jsxs("span",{className:"studio-eyebrow",children:[d.jsx("span",{})," MY SPACE, YOUR NEXT DISCOVERY"]}),d.jsxs("h1",{children:["A little world.",d.jsx("br",{}),d.jsx("em",{children:"A lot to explore."})]}),d.jsxs("p",{children:["Step into my studio. Get to know the work,",d.jsx("br",{className:"studio-desktop"})," the ideas, and the person behind the screen."]}),d.jsxs("div",{className:"studio-intro-actions",children:[d.jsxs("button",{className:"studio-enter",onClick:()=>{var ie;return(ie=n.current)==null?void 0:ie.focus()},disabled:!r||h,children:["Explore the studio ",d.jsx(ya,{})]}),d.jsxs("button",{className:"studio-secondary",onClick:()=>le(0),disabled:!r||h,children:[d.jsx(No,{})," Take a tour"]})]}),d.jsxs("span",{className:"studio-hint",children:[d.jsx("span",{className:"studio-desktop",children:"WASD to walk · Drag to look · Click to discover"}),d.jsx("span",{className:"studio-mobile",children:"Drag to look · Arrow buttons to walk"})]})]}),c&&!K&&d.jsxs("p",{className:"studio-walk-hint",children:[M?"Mouse to look · WASD to walk · E to interact · Esc to release":"WASD to walk · Drag to look · E to interact",d.jsx("span",{className:"studio-mobile",children:"Drag to look · Arrows to walk · Tap objects"})]}),d.jsxs("aside",{className:"studio-map","aria-label":"Studio map and quick travel",children:[d.jsxs("div",{className:"studio-map-title",children:[d.jsxs("span",{children:[d.jsx(bd,{})," THE STUDIO"]}),d.jsx("span",{children:"01"})]}),d.jsxs("div",{className:"studio-map-plan",children:[d.jsx("span",{className:"studio-map-desk"}),d.jsx("span",{className:"studio-map-sofa"}),d.jsx("span",{className:"studio-map-shelf"}),It.map((ie,fe)=>d.jsx("button",{className:`studio-map-dot ${E.includes(ie.id)?"is-visited":""}`,style:{left:`${(ie.position[0]+6)/12*100}%`,top:`${(ie.position[2]+5)/10*100}%`},"aria-label":`Travel to ${ie.label}`,title:`Travel to ${ie.label}`,onClick:()=>{w(null),re(ie.id)},children:fe+1},ie.id)),d.jsx("span",{className:"studio-map-player",style:{left:`${(g.x+6)/12*100}%`,top:`${(g.z+5)/10*100}%`,transform:`translate(-50%, -50%) rotate(${-g.yaw}rad)`}})]}),d.jsx("p",{children:"Click a number to travel"}),d.jsx("div",{className:"studio-discovery",children:d.jsx("span",{style:{width:`${E.length/It.length*100}%`}})}),d.jsx("p",{children:E.length===It.length?"All spaces discovered ✦":`${E.length} / ${It.length} spaces discovered`})]}),d.jsx("div",{className:`studio-crosshair ${_?"is-active":""}`,"aria-hidden":"true"}),W&&!u&&!K&&d.jsxs("button",{className:"studio-target",onClick:()=>p(_),children:[d.jsx("span",{children:W.object}),d.jsxs("strong",{children:[W.label," ",d.jsx("span",{className:"studio-key",children:"E"})]})]}),K&&d.jsxs("aside",{className:"studio-tour","aria-label":"Guided studio tour",children:[d.jsxs("div",{className:"studio-tour-top",children:[d.jsxs("span",{children:["STUDIO TOUR · ",b+1," / ",It.length]}),d.jsx("button",{"aria-label":"End tour",onClick:()=>w(null),children:d.jsx(tr,{})})]}),d.jsx("h2",{children:K.object}),d.jsx("p",{children:dx[K.id]}),d.jsxs("div",{className:"studio-tour-actions",children:[d.jsxs("button",{className:"studio-secondary",onClick:()=>p(K.id),children:["Open ",K.label," ",d.jsx(ya,{})]}),d.jsxs("div",{children:[d.jsx("button",{className:"studio-icon-button","aria-label":"Previous stop",disabled:b===0,onClick:()=>le(b-1),children:d.jsx(Sa,{})}),d.jsx("button",{className:"studio-icon-button","aria-label":b===It.length-1?"Finish tour":"Next stop",onClick:()=>le(b+1),children:b===It.length-1?d.jsx(er,{}):d.jsx(Xa,{})})]})]})]}),d.jsxs("div",{className:"studio-bottom",children:[d.jsxs("div",{className:"studio-bottom-meta",children:[d.jsx("span",{children:"SOFTWARE · DATA · APPLIED AI"}),d.jsx("span",{children:"Depok / Jakarta, Indonesia"})]}),d.jsx("nav",{className:"studio-dock","aria-label":"Open portfolio sections",children:It.map((ie,fe)=>d.jsxs("button",{onClick:()=>p(ie.id),children:[d.jsx("span",{className:E.includes(ie.id)?"is-visited":"",children:E.includes(ie.id)?d.jsx(er,{}):String(fe+1).padStart(2,"0")}),ie.label]},ie.id))}),d.jsxs("div",{className:"studio-tools",children:[d.jsx("button",{className:"studio-icon-button","aria-label":"Reset position",title:"Reset position",onClick:R,children:d.jsx(qr,{})}),d.jsx("button",{className:"studio-icon-button","aria-label":v?"Exit fullscreen":"Enter fullscreen",title:"Fullscreen",onClick:N,children:v?d.jsx(yd,{}):d.jsx(Sd,{})}),d.jsxs("details",{className:"studio-settings",children:[d.jsx("summary",{className:"studio-icon-button","aria-label":"Studio settings",title:"Studio settings",children:d.jsx(Md,{})}),d.jsxs("div",{className:"studio-settings-panel",children:[d.jsx("h2",{children:"Make yourself comfortable"}),d.jsxs("label",{htmlFor:"studio-quality",children:["Graphics",d.jsxs("select",{id:"studio-quality",value:B,onChange:ie=>te(ie.target.value),children:[d.jsx("option",{value:"high",children:"Detailed · soft shadows"}),d.jsx("option",{value:"lite",children:"Lightweight · faster"})]})]}),d.jsxs("button",{className:"studio-secondary studio-mouse-look",onClick:ie=>{var fe;ie.currentTarget.closest("details").open=!1,(fe=n.current)==null||fe.lockMouse()},children:[d.jsx(Ed,{})," ",M?"Release mouse":"Enable mouse look"]}),d.jsxs("button",{className:"studio-secondary",onClick:ie=>{ie.currentTarget.closest("details").open=!1,le(0)},children:[d.jsx(No,{})," Take the guided tour"]}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsx("dt",{children:"Walk"}),d.jsx("dd",{children:"W A S D"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Look"}),d.jsx("dd",{children:"Drag / ← →"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Move faster"}),d.jsx("dd",{children:"Shift + walk"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Open an object"}),d.jsx("dd",{children:"Click / E"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Quick travel"}),d.jsx("dd",{children:"1–7 / minimap"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"Release mouse"}),d.jsx("dd",{children:"Esc"})]})]}),d.jsx("p",{children:"On a phone, drag to look around and hold the arrow buttons to move."})]})]})]})]}),d.jsx("div",{className:"studio-touch","aria-label":"Movement controls",children:[["ArrowLeft",Sa,"Turn left"],["KeyW",Td,"Walk forward"],["ArrowRight",Xa,"Turn right"],["KeyA",Sa,"Step left"],["KeyS",wd,"Walk backward"],["KeyD",Xa,"Step right"]].map(([ie,fe,q])=>d.jsx("button",{"aria-label":q,onPointerDown:ee=>ne(ee,ie),onPointerUp:()=>ge(ie),onPointerCancel:()=>ge(ie),onLostPointerCapture:()=>ge(ie),children:d.jsx(fe,{})},ie))}),D&&d.jsx("div",{className:"studio-notice",role:"status",children:D}),(!r||h)&&d.jsxs("div",{className:"studio-loading",role:"status",children:[d.jsx("span",{className:"studio-monogram",children:"BG"}),d.jsx("h2",{children:h?"Your portfolio is still right here.":"Opening the studio…"}),d.jsx("p",{children:h?"3D is unavailable on this browser. Explore all my work in the classic portfolio.":"Getting the space ready for you."}),d.jsxs("button",{className:"studio-enter",onClick:i,children:["Open classic portfolio ",d.jsx(ya,{})]})]}),d.jsx("dialog",{ref:a,className:"studio-dialog","aria-label":(Q==null?void 0:Q.label)||"Portfolio details",onCancel:ie=>{ie.preventDefault(),p(null)},onClose:()=>p(null),onClick:ie=>{ie.target===a.current&&p(null)},children:d.jsxs("div",{className:"studio-dialog-inner",children:[d.jsxs("div",{className:"studio-dialog-bar",children:[d.jsxs("span",{children:[Q==null?void 0:Q.object," ",d.jsxs("b",{children:["/ ",Q==null?void 0:Q.label]})]}),d.jsx("button",{ref:s,"aria-label":"Close and return to studio",onClick:()=>p(null),children:d.jsx(tr,{})})]}),J&&d.jsx(J,{}),d.jsxs("button",{className:"studio-return",onClick:()=>p(null),children:[d.jsx(Sa,{})," Back to the studio"]})]})})]})}export{hx as default};
