var d_=Object.defineProperty;var ut=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(r){throw i=[r],r}};var Js=(e,t)=>{for(var i in t)d_(e,i,{get:t[i],enumerable:!0})};var Hf,Gf,Lh=ut(()=>{Hf=[{id:"farm-animal",roads:2},{id:"fast-food-chain",roads:2},{id:"ball-sport",roads:2},{id:"dog-breed",roads:2},{id:"chocolate-bar",roads:2},{id:"disney-film",roads:2},{id:"euro-country",roads:2},{id:"flightless-bird",roads:2},{id:"santa-reindeer",roads:2},{id:"fruit",roads:2},{id:"clothing",roads:2},{id:"soft-drink",roads:2},{id:"job",roads:2},{id:"us-city",roads:2},{id:"superhero",roads:2},{id:"car-brand",roads:2},{id:"olympic-sport",roads:2},{id:"south-american-country",roads:1},{id:"weasley",roads:2},{id:"colour",roads:2},{id:"vegetable",roads:2},{id:"sea-creature",roads:2},{id:"instrument",roads:2},{id:"social-media-app",roads:2},{id:"capital-city",roads:2},{id:"board-game",roads:2},{id:"breakfast-cereal",roads:2},{id:"currency",roads:2},{id:"shakespeare-play",roads:2},{id:"kitchen-item",roads:2},{id:"body-part",roads:2},{id:"school-subject",roads:2},{id:"shape",roads:2},{id:"vehicle",roads:2},{id:"bathroom-item",roads:2},{id:"pencil-case",roads:2},{id:"beach-item",roads:2},{id:"chemical-element",roads:2},{id:"shoe-type",roads:2},{id:"sandwich-filling",roads:2},{id:"ice-cream-flavour",roads:2},{id:"dessert",roads:2},{id:"breakfast-food",roads:2},{id:"crisp-flavour",roads:2},{id:"pasta-shape",roads:2},{id:"cheese",roads:2},{id:"herb-spice",roads:2},{id:"bakery-item",roads:2},{id:"supermarket",roads:2},{id:"clothing-brand",roads:2},{id:"tech-company",roads:2},{id:"video-game",roads:2},{id:"cartoon-character",roads:2},{id:"card-game",roads:2},{id:"singer",roads:2},{id:"scientist",roads:2},{id:"painter",roads:2},{id:"footballer",roads:2},{id:"premier-league-club",roads:2},{id:"martial-art",roads:2},{id:"insect",roads:2},{id:"tree",roads:2},{id:"flower",roads:2},{id:"safari-animal",roads:2},{id:"dinosaur",roads:2},{id:"weather",roads:2},{id:"uk-city",roads:2},{id:"landmark",roads:2},{id:"language",roads:2},{id:"pet",roads:2},{id:"condiment",roads:2},{id:"christmas-tree",roads:2},{id:"water-sport",roads:2},{id:"pokemon",roads:2},{id:"airline",roads:2},{id:"river",roads:2},{id:"royal-family",roads:2},{id:"planet",roads:2},{id:"roald-dahl-book",roads:2},{id:"room",roads:2},{id:"celebration",roads:2},{id:"mexican-food",roads:2},{id:"fairground-ride",roads:2},{id:"mountain",roads:2},{id:"reptile",roads:2},{id:"tennis-player",roads:2},{id:"hotel-chain",roads:2},{id:"friends-character",roads:2},{id:"nut",roads:2},{id:"toy",roads:2},{id:"can-fly",roads:2},{id:"hot-drink",roads:2},{id:"sweets",roads:2},{id:"star-wars",roads:2},{id:"indian-dish",roads:2},{id:"desert",roads:2},{id:"bone",roads:2},{id:"f1-team",roads:2},{id:"muppet",roads:2},{id:"furniture",roads:2},{id:"forest-animal",roads:2},{id:"soup",roads:2},{id:"superpower",roads:2},{id:"island",roads:2},{id:"streaming-service",roads:2},{id:"gemstone",roads:2},{id:"us-president",roads:2},{id:"star-sign",roads:1},{id:"toy-story",roads:2},{id:"chore",roads:2},{id:"nursery-rhyme",roads:2},{id:"phobia",roads:2},{id:"day-out",roads:2},{id:"band",roads:2},{id:"chinese-takeaway",roads:2},{id:"simpsons",roads:2},{id:"boxer",roads:2},{id:"winter-olympic-sport",roads:1},{id:"kardashian",roads:2},{id:"garden",roads:2},{id:"stripes",roads:2},{id:"party-game",roads:2},{id:"biscuit",roads:2},{id:"dance",roads:2},{id:"author",roads:2},{id:"theme-park",roads:2},{id:"explorer",roads:2},{id:"bird-of-prey",roads:2},{id:"land-country",roads:2}],Gf=self.TEST.launch});function wl(e=new Date){let t=new Date(e);return`${t.getFullYear()}-${Vf(t.getMonth()+1)}-${Vf(t.getDate())}`}function Wf(e){let[t,i,r]=e.split("-").map(Number);return Math.round(Date.UTC(t,i-1,r)/864e5)}function jf(e,t){return Math.max(1,Wf(wl(e))-Wf(t)+1)}function qf(e=new Date){let t=new Date(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate()+1).getTime()-t.getTime()}var Vf,Ih=ut(()=>{Vf=e=>String(e).padStart(2,"0")});function El(e,t,i=!1){let r=y_(e),a=r===null?null:Math.max(0,Sl(r)-t);return a===0?{state:"open",days:a,early:!1}:e===$n.id?{state:i?"open":"free-set",days:a,early:i}:a===null?{state:"hidden",days:a,early:!1}:i&&r>=v_&&a<=g_*7?{state:"open",days:a,early:!0}:{state:a<=7?"next":"hidden",days:a,early:!1}}function Xf(e,t=!1){let i=ln.find(r=>El(r.id,e,t).early);return i?i.id:t&&e<Sl(1)?$n.id:ln.filter(r=>El(r.id,e).state==="open").at(-1).id}function $f(e){let t=ln.find(i=>Sl(i.week)>e);return t?{id:t.id,days:Sl(t.week)-e}:null}var ln,$n,g_,v_,Sl,y_,Yf,Nh=ut(()=>{ln=Object.freeze([{id:"flat",week:0},{id:"exit",week:1},{id:"satnav",week:2},{id:"same",week:3},{id:"trap",week:4}]),$n=Object.freeze({id:"mirror",freeWeek:null}),g_=1,v_=2,Sl=e=>e*7+1,y_=e=>e===$n.id?$n.freeWeek:ln.find(t=>t.id===e)?.week??null;Yf=e=>e===1?"tomorrow":`in ${e} days`});function Tl(e,{supporter:t=!1,today:i=1}={}){return Zf.includes(e.id)?El(e.id,i,t):{state:e.supporters&&!t?"locked":"open",days:null,early:!1}}function Kf(e){let t=Jf.filter(r=>Tl(r,e).state!=="hidden"),i=r=>Zf.includes(r.id)?Tl(r,e).state==="next"?1:-1-ln.findIndex(a=>a.id===r.id):2;return t.sort((r,a)=>i(r)-i(a))}var Jf,Fh,Zf,Qf=ut(()=>{Nh();Jf=Object.freeze([{id:"exit",name:"Take the Exit",who:"solo",soft:"#6FC3FF",rule:"Pick one of 4 answers. If it's one of the 3 most popular, you lose all your stars.",href:"/play?mode=exit",steps:[{ms:1900,say:"You get 4 answers. Some of them are top 3."},{ms:1500,say:"Pick one that isn't top 3 and you win stars."},{ms:2200,say:"You can stop and keep your stars, or keep going to win more."},{ms:1900,say:"Pick a top 3 answer and you lose all your stars."}]},{id:"endless",name:"Endless",who:"solo",soft:"#FFC654",rule:"The questions keep coming until you're out.",href:"/play?mode=endless",steps:[{ms:800},{ms:800},{ms:800},{ms:1300}]},{id:"satnav",name:"Lying Sat Nav",who:"solo",soft:"#FF86CB",rule:"The sat nav gives you the answers, but one of them is a top 3 answer.",lose:"You lose if you say a top 3 answer or run out of time.",href:"/play?mode=satnav",steps:[{ms:2e3,say:"The sat nav gives you an answer to every question."},{ms:1500,say:"Most of them are safe."},{ms:2100,say:"One of them is a top 3 answer."},{ms:1900,say:"Say that one and you're out."}]},{id:"mirror",name:"Don't Look Back",who:"solo",soft:"#FF8F8F",rule:"As the timer goes down, the truck gets closer. The timer never resets.",lose:"You lose if it reaches you or you say a top 3 answer.",href:"/play?mode=mirror",steps:[{ms:1700,say:"There's a truck behind you."},{ms:1500,say:"As the timer goes down, the truck gets closer."},{ms:1500,say:"Each answer gives you some time back, but less every time."},{ms:1400,say:"If it reaches you, you're out. There's a loud jumpscare."}]},{id:"flat",name:"Flat Tyre",who:"solo",soft:"#FF9F57",rule:"Every question, there's one more letter you can't use.",lose:"You lose if you say a top 3 answer or run out of time.",href:"/play?mode=flat",steps:[{ms:1700,say:"Every question, there's one more letter you can't use."},{ms:1900,say:"You can't say cat without an A or a T."},{ms:2e3,say:"Dog still works."}]},{id:"rush",name:"Rush Hour",who:"solo",supporters:!0,soft:"#F6E267",rule:"The top 5 answers are banned and you get less time.",href:"/play?mode=endless&kind=rush",steps:[{ms:1500,say:"Normally, the top 3 answers are banned."},{ms:1700,say:"Here, the top 5 are banned."},{ms:1700,say:"You get less time to answer too."}]},{id:"beyond",name:"Beyond the City",who:"solo",supporters:!0,soft:"#C9B8FF",rule:"10 harder questions, with a new set every week.",href:null,steps:[{ms:1700,say:"10 harder questions. The first few are by the coast."},{ms:1700,say:"Then you reach the desert."},{ms:2e3,say:"The last ones are in outer space."}]},{id:"past",name:"Past games",who:"solo",soft:"#7FE3DA",rule:"Play the questions from days you missed.",href:null,steps:[{ms:1300},{ms:1300},{ms:1500}]},{id:"same",name:"Same Road",who:"friend",soft:"#8FF0A8",rule:"You both have to pick the same answer without talking.",lose:"You lose after 3 wrong goes.",href:"/play?mode=same",steps:[{ms:1800,say:"You each pick an answer in secret."},{ms:1700,say:"Pick the same one and you get a point."},{ms:1500,say:"It can't be a top 3 answer."},{ms:1800,say:"Get it wrong 3 times and you're out."}]},{id:"trap",name:"Set the Trap",who:"friend",soft:"#FF7FA6",rule:"Your friend guesses what you'll say. If they're right, you lose.",lose:"You also lose if you say a top 3 answer or run out of time.",href:"/play?mode=trap",steps:[{ms:2e3,say:"Your friend picks the answer they think you'll give."},{ms:1700,say:"You answer without knowing what they picked."},{ms:1800,say:"If you say their answer, you're out."}]}]),Fh=e=>Jf.find(t=>t.id===e)||null,Zf=[$n.id,...ln.map(e=>e.id)]});async function em(e,t,i){let r;try{r=await fetch(`/api/${t}`,{method:e,signal:AbortSignal.timeout(12e3),...i?{headers:{"content-type":"application/json"},body:JSON.stringify(i)}:{}})}catch{throw new Ks("offline",Uh)}let a=await r.json().catch(()=>null);if(!a)throw new Ks("offline",Uh);if(!r.ok)throw new Ks(a.error||"broken",a.message||Uh);return a}async function Qs(e,t,i){try{return await em(e,t,i)}catch(r){if(r.code!=="offline")throw r;return await new Promise(a=>setTimeout(a,600)),em(e,t,i)}}var Ks,Uh,tm,im,rm,am,nm,Dh=ut(()=>{Ih();Ks=class extends Error{constructor(t,i){super(i),this.code=t}},Uh="Can't connect. Check your internet and try again.";tm=()=>Qs("GET",`state?date=${wl()}`),im=()=>Qs("GET",`scores?date=${wl()}`),rm=(e,t)=>Qs("POST","plates",{plate:e,ok:t}),am=()=>Qs("POST","plates/remove",{}),nm=e=>Qs("POST","plates/report",{plate:e})});var zr,nC,sC,oC,lC,eo=ut(()=>{zr=Object.freeze([{id:"downtown",name:"Downtown",minSafe:0},{id:"backstreets",name:"Back Streets",minSafe:2},{id:"overpass",name:"The Overpass",minSafe:4},{id:"tunnels",name:"The Tunnels",minSafe:6},{id:"pass",name:"The Pass",minSafe:8},{id:"openroad",name:"Open Road",minSafe:10}].map((e,t)=>Object.freeze({...e,index:t}))),nC=Object.freeze([15,15,15,15,13,13,12,12,10,10]),sC=Object.freeze([{id:"coast",name:"The Coast",minSafe:0},{id:"desert",name:"The Desert",minSafe:3},{id:"space",name:"Outer Space",minSafe:6},{id:"stars",name:"The Last Star",minSafe:10}].map((e,t)=>Object.freeze({...e,index:t}))),oC=Object.freeze([14,14,14,12,12,12,11,11,10,10]),lC=Object.freeze([10,10,10,9,9,8,8,7,7,7])});function b_(e){return e.toLowerCase().replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s").replace(/7/g,"t").replace(/8/g,"b")}function w_(e){let i=String(e||"").split("_").map(n=>b_(n.replace(/^\d+|\d+$/g,""))).filter(Boolean),r=i.join(""),a=r;for(let n of sm)a=a.split(n).join("-");if(__.some(n=>a.includes(n)))return!0;for(let n of[...i,r]){for(let s of sm)n=n.split(s).join("-");for(let s of n.split("-").filter(Boolean))if(M_.some(o=>s===o||s===`${o}s`||s.startsWith(o)&&/^(er|ers|ed|ing|y|hole|head|face|wipe)$/.test(s.slice(o.length))||s.endsWith(o)&&s.length-o.length<=4))return!0}return!1}function Oh(e){let t=String(e??"").trim();return t.length<3?{ok:!1,reason:"Too short: 3 or more."}:t.length>12?{ok:!1,reason:"Too long: 12 at most."}:x_.test(t)?/\d/.test(t)?w_(t)?{ok:!1,reason:"That name isn't allowed. Try another."}:{ok:!0,name:t}:{ok:!1,reason:"Add a number."}:{ok:!1,reason:"Letters, numbers and _ only."}}var x_,__,M_,sm,om=ut(()=>{x_=/^[A-Za-z0-9_]+$/,__=["fuck","fuk","fck","shit","cunt","bitch","bastard","penis","vagina","pussy","twat","wank","slut","whore","porn","rape","nazi","hitler","nigg","retard","bollock","tosser","dildo","wanker"],M_=["ass","arse","tit","tits","cum","sex","poo","poop","dick","cock","hell","kill","piss","crap","damn","boob","fag","spaz","paki","chink","kkk","prick","nude","suicide","butt","balls","knob","turd"],sm=["michelle","rochelle","cassie","cassidy","pooja","arsenal","titan","hancock","peacock","scunthorpe","cumbria","cumber","kassim","lassie","hellboy","dickinson","dickens","sextant","class","pass","grass","glass","mass","bass","brass","hello","shell","skill","title","scrap","cocktail","assist","assassin","spoon","pool","poodle","essex","sussex","titanic","helen","button","butter","knobby","shitake","cockpit","dickson","hellas","sassy","jessica","vanessa","melissa","larissa","clarissa","nicholas","thomas","douglas","cumming","buttercup","grasshopper","compass","bassist","massive","passion"]});function lm(){let e=new Map;return{getItem:t=>e.has(t)?e.get(t):null,setItem:(t,i)=>{e.set(t,String(i))}}}function S_(){try{return globalThis.localStorage||null}catch{return null}}function zh(e){let t=ta(e)?e:{},i={...Bh};if(ta(t.settings))for(let y of Object.keys(Bh))typeof t.settings[y]=="boolean"&&(i[y]=t.settings[y]);let r={};if(ta(t.results))for(let[y,g]of Object.entries(t.results))ta(g)&&/^\d+$/.test(y)&&(r[y]=g);let a=Array.isArray(t.secrets)?[...new Set(t.secrets.filter(Yn))]:[],n=Number.isFinite(t.endlessBest)&&t.endlessBest>0?Math.floor(t.endlessBest):0,s=ta(t.endlessBests)?t.endlessBests:{},o=y=>Number.isFinite(s[y])&&s[y]>0?Math.floor(s[y]):0,l={calm:o("calm"),rush:o("rush")},c=y=>{let g={};if(ta(y))for(let[v,x]of Object.entries(y))/^\d+$/.test(v)&&ta(x)&&(x.declined===!0||ta(x.summary))&&(g[v]=x);return g},u=y=>Array.isArray(y)?[...new Set(y.filter(Yn))]:[],h=ta(t.unlocks)?t.unlocks:{},d={cars:u(h.cars),badges:u(h.badges),car:Yn(h.car)?h.car:"light"},p=t.supporter===!0;!p&&d.car==="supporter"&&(d.car="light");let m=typeof t.username=="string"&&Oh(t.username).ok?t.username:null;return{results:r,redemption:c(t.redemption),yesterday:c(t.yesterday),tutorialSeen:t.tutorialSeen===!0,settings:i,secrets:a,endlessBest:n,endlessBests:l,username:m,usernameAsked:t.usernameAsked===!0,unlocks:d,supporter:p}}function cm(e=S_()){let t=e&&typeof e.getItem=="function"&&typeof e.setItem=="function"?e:lm(),i=lm();function r(){let o=null;try{o=t.getItem(Al)}catch{t=i,o=t.getItem(Al)}if(!o)return zh(null);try{return zh(JSON.parse(o))}catch{return zh(null)}}function a(o){let l=JSON.stringify(o);try{t.setItem(Al,l)}catch{t=i,t.setItem(Al,l)}}let n=o=>{let l=o?.district?.id,c=zr.find(u=>u.id===l);return c?c.index:-1};function s(o,l,c){let u=r(),h=String(l);return u[o][h]||(u[o][h]=c,a(u)),_a(u[o][h])}return{getProfile:()=>r(),saveResult(o,l,c){let u=r(),h=String(o);return u.results[h]||(u.results[h]={runNumber:o,dateKey:l,summary:_a(c),savedAt:Date.now()},a(u)),_a(u.results[h])},getResult(o){let l=r().results[String(o)];return l?_a(l):null},streak(o){let l=new Set(Object.keys(r().results).map(Number));if(l.size===0)return 0;let c=Math.max(...l);if(Number.isInteger(o)&&c<o-1)return 0;let u=0;for(;l.has(c-u);)u+=1;return u},bestDistrict(){let o=-1;for(let l of Object.values(r().results))o=Math.max(o,n(l.summary));return o>=0?zr[o]:null},getUnlocks(){let o=r();return{..._a(o.unlocks),cars:[...o.unlocks.cars,...o.supporter?["supporter"]:[]]}},isSupporter:()=>r().supporter,setSupporter(o){let l=r();l.supporter!==!!o&&(l.supporter=!!o,a(l))},addUnlocks({cars:o=[],badges:l=[]}={}){let c=r(),u={cars:o.filter(h=>Yn(h)&&!c.unlocks.cars.includes(h)),badges:l.filter(h=>Yn(h)&&!c.unlocks.badges.includes(h))};return(u.cars.length||u.badges.length)&&(c.unlocks.cars.push(...u.cars),c.unlocks.badges.push(...u.badges),a(c)),u},setCar(o){let l=r();return o!=="light"&&!l.unlocks.cars.includes(o)&&!(o==="supporter"&&l.supporter)?l.unlocks.car:(l.unlocks.car=o,a(l),o)},getUsername:()=>r().username,setUsername(o){let l=r();if(o===null)return l.username=null,l.usernameAsked=!0,a(l),{ok:!0,name:null};let c=Oh(o);return c.ok&&(l.username=c.name,l.usernameAsked=!0,a(l)),c},usernameAsked:()=>r().usernameAsked,markUsernameAsked(){let o=r();o.usernameAsked||(o.usernameAsked=!0,a(o))},plateInfo(){let o=r(),l=-1,c=null;for(let[u,h]of Object.entries(o.results)){let d=[h.summary,o.redemption[u]?.summary].filter(Boolean);for(let p of d)l=Math.max(l,n(p)),p.status==="escaped"&&h.dateKey&&(!c||h.dateKey<c)&&(c=h.dateKey)}return{bestDistrictId:l>=0?zr[l].id:null,escapedOn:c,supporter:o.supporter}},addSecrets(o){if(!Array.isArray(o))return 0;let l=r(),c=new Set(l.secrets),u=0;for(let h of o)Yn(h)&&!c.has(h)&&(c.add(h),l.secrets.push(h),u+=1);return u&&a(l),u},getRedemption(o){let l=r().redemption[String(o)];return l?_a(l):null},saveRedemption(o,l){return s("redemption",o,{summary:_a(l)})},declineRedemption(o){return s("redemption",o,{declined:!0})},getYesterday(o){let l=r().yesterday[String(o)];return l?_a(l):null},saveYesterday(o,l){return s("yesterday",o,{summary:_a(l)})},secretsFound:()=>[...r().secrets],endlessBest:(o="normal")=>o==="normal"?r().endlessBest:r().endlessBests[o]||0,saveEndlessBest(o,l="normal"){let c=r(),u=Number.isFinite(o)?Math.floor(o):0;return l!=="normal"?(u>(c.endlessBests[l]||0)&&(c.endlessBests[l]=u,a(c)),c.endlessBests[l]||0):(u>c.endlessBest&&(c.endlessBest=u,a(c)),c.endlessBest)},markTutorialSeen(){let o=r();o.tutorialSeen=!0,a(o)},tutorialSeen:()=>r().tutorialSeen,getSettings:()=>({...r().settings}),setSettings(o){let l=r();if(ta(o))for(let c of Object.keys(Bh))typeof o[c]=="boolean"&&(l.settings[c]=o[c]);return a(l),{...l.settings}}}}var Al,Bh,ta,Yn,_a,um=ut(()=>{eo();om();Al="detour:v1",Bh=Object.freeze({sound:!0,colorblind:!1,scares:!0});ta=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),Yn=e=>typeof e=="string"&&e.length>0,_a=e=>e===void 0?e:JSON.parse(JSON.stringify(e))});function fr(){return!!(hm&&hm.matches)}var hm,Ha=ut(()=>{hm=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null});function T_(e){let t=0;for(let i=e;i;i=i.offsetParent)t+=i.offsetTop;return t}function A_(e){if(e.querySelector("*"))return[e];let t=e.textContent.trim().split(/\s+/);return e.replaceChildren(...t.flatMap((i,r)=>{let a=document.createElement("span");return a.className="come-word",a.textContent=i,r?[" ",a]:[a]})),[...e.children]}function kh(){fm=Math.max(0,document.documentElement.scrollHeight-innerHeight);for(let e of Ga){if(!e.el.isConnected){Ga.delete(e);continue}e.top=T_(e.el),e.h=e.el.offsetHeight,e.from=e.top-innerHeight*.96+e.late*60,e.to=Math.min(e.from+innerHeight*.36,Math.max(fm,1)),e.first=e.top<innerHeight*.96}}function vm(e){let t=scrollY,i=e.leaves?Rl((t+e.edge-e.top)/(innerHeight*.24)):0;if(e.kind!=="words"){let a=1-dm(e.p),n=e.el.style;if(a<.002){gm(n);return}n.willChange="transform, opacity",R_[e.kind](n,a),n.opacity=e.kind==="road"?"":Rl(e.p*1.8).toFixed(3);return}let r=e.parts.length;e.parts.forEach((a,n)=>{let s=1-dm(Rl(e.p*(1+r*.16)-n*.16)),o=a.style;if(s<.002&&i<=0){gm(o);return}let l=r>1?n/(r-1)-.5:0;o.willChange="transform, opacity",o.transform=`perspective(700px) translate3d(${(i*l*160).toFixed(1)}px, ${(s*60-i*30).toFixed(1)}px, ${(s*-420+i*260).toFixed(1)}px) rotateX(${(s*-48).toFixed(1)}deg)`,o.opacity=((1-s)*(1-i)).toFixed(3),o.filter=s+i>.02?`blur(${((s+i)*9).toFixed(1)}px)`:""})}function C_(e){Hh=0;let t=Math.min(.05,(e-pm)/1e3||.016);pm=e;let i=!1,r=E_();for(let a of Ga){if(!a.el.isConnected){Ga.delete(a);continue}let n=Rl((scrollY-a.from)/Math.max(1,a.to-a.from));a.first&&(a.age+=r?0:t,n=a.age>a.late*.09?1:0),r&&(n=0);let s=n-a.p;a.p+=Math.abs(s)<.001?s:s*(1-Math.exp(-t*(a.first?5.2:9))),(Math.abs(n-a.p)>0||r||a.first&&n<1)&&(i=!0),vm(a)}i&&to()}function to(){Hh||(Hh=requestAnimationFrame(C_))}function ym(e=document){if(fr())return;let t=90,i=0;for(let r of e.querySelectorAll("[data-come]")){let a=r.comeItem;if(a&&Ga.has(a)){if(!a.parts||a.parts[0]?.isConnected)continue;Ga.delete(a)}let n=r.dataset.come||"up",s={el:r,kind:n,p:0,age:0,late:Number(r.dataset.late??i++%5),leaves:n==="words"&&"leaves"in r.dataset,edge:t,parts:n==="words"?A_(r):null};r.comeItem=s,Ga.add(s)}kh();for(let r of Ga)vm(r);to(),!mm&&(mm=!0,addEventListener("scroll",to,{passive:!0}),addEventListener("resize",()=>{kh(),to()}),new ResizeObserver(()=>{kh(),to()}).observe(document.body))}function xm(){let e=".glass, .card, .r-panel, .compare, .board, .nsign__board";if(fr())return;addEventListener("pointermove",i=>{if(i.pointerType==="touch")return;let r=i.target.closest?.(e);if(!r)return;let a=r.getBoundingClientRect(),n=(i.clientX-a.left)/a.width,s=(i.clientY-a.top)/a.height;r.style.setProperty("--lx",`${(n*100).toFixed(1)}%`),r.style.setProperty("--ly",`${(s*100).toFixed(1)}%`),"tilt"in r.dataset&&(r.style.setProperty("--tx",`${((.5-s)*7).toFixed(2)}deg`),r.style.setProperty("--ty",`${((n-.5)*9).toFixed(2)}deg`))},{passive:!0}),document.addEventListener("pointerout",i=>{let r=i.target.closest?.("[data-tilt]");!r||r.contains(i.relatedTarget)||(r.style.setProperty("--tx","0deg"),r.style.setProperty("--ty","0deg"))});let t=!1;addEventListener("scroll",()=>{t||(t=!0,requestAnimationFrame(()=>{t=!1;for(let i of document.querySelectorAll(e)){let r=i.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||i.matches(":hover"))continue;let a=1-(r.top+r.height/2)/innerHeight;i.style.setProperty("--lx",`${(a*130-15).toFixed(1)}%`),i.style.setProperty("--ly","0%")}}))},{passive:!0})}var Ga,Rl,dm,Hh,pm,fm,mm,E_,R_,gm,Gh=ut(()=>{Ha();Ga=new Set,Rl=e=>Math.min(1,Math.max(0,e)),dm=e=>1-(1-e)**3,Hh=0,pm=0,fm=0,mm=!1,E_=()=>document.body.matches(".is-waiting, .is-intro");R_={up:(e,t)=>{e.transform=`perspective(1100px) translate3d(0, ${(t*110).toFixed(1)}px, ${(t*-320).toFixed(1)}px) rotateX(${(t*26).toFixed(2)}deg)`},left:(e,t)=>{e.transform=`perspective(1100px) translate3d(${(t*-46).toFixed(2)}%, ${(t*50).toFixed(1)}px, ${(t*-200).toFixed(1)}px) rotateY(${(t*34).toFixed(2)}deg)`},right:(e,t)=>{e.transform=`perspective(1100px) translate3d(${(t*46).toFixed(2)}%, ${(t*50).toFixed(1)}px, ${(t*-200).toFixed(1)}px) rotateY(${(t*-34).toFixed(2)}deg)`},road:(e,t)=>{e.transform=`translate3d(${(t*-105).toFixed(2)}%, 0, 0)`}},gm=e=>{e.transform="",e.opacity="",e.filter="",e.willChange=""}});var bi,_m,mr,Mm,P_,Vh,io=ut(()=>{bi=(e,t="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${t}>${e}</svg>`,_m="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z",mr={streak:bi('<path d="M7 21c0-5 10-6 10-11a5 5 0 0 0-10 0"/><path d="M12 3v2"/><circle cx="7" cy="10" r="1.2" fill="currentColor"/>'),help:bi('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><circle cx="12" cy="17.3" r="0.6" fill="currentColor"/>'),settings:bi('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h4"/><path d="M12 17h8"/><circle cx="10" cy="17" r="2"/>'),close:bi('<path d="M6 6l12 12M18 6L6 18"/>'),check:bi('<path d="M5 12.5l4.5 4.5L19 7"/>'),cross:bi('<path d="M6 6l12 12M18 6L6 18"/>'),share:bi('<path d="M12 15V3"/><path d="M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),fuel:bi('<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M3 21h12"/><path d="M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 7h4"/>'),sun:bi('<circle cx="12" cy="15" r="4"/><path d="M3 19h18M12 6v2M5.6 9.6l1.4 1.4M18.4 9.6 17 11"/>'),soundOn:bi('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>'),soundOff:bi('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),map:bi('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),play:bi('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>'),loop:bi('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 3.5v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20.5v-5h5"/>'),star:bi(`<path d="${_m}" fill="currentColor" stroke="none"/>`),goldStar:bi(`<path d="${_m}" fill="var(--gold)" stroke="var(--secret)" stroke-width="1.6"/>`)},Mm={close:mr.star,side:bi('<path d="M7 21v-8a5 5 0 0 1 5-5h6"/><path d="M15 5l3 3-3 3"/>'),alley:bi('<path d="M10 21c0-3.5 5-3.5 5-7s-5-3.5-5-7 2-4 2-4"/>'),secret:bi('<path d="M3 20h3c6 0 6-11 15-11"/><path d="M17 2.5v3.5M15.25 4.25h3.5"/><path d="M11 3v2M10 4h2" stroke-width="1.6"/>')},P_=Object.freeze({close:{line:"Just outside the top 3. You get a star.",tag:"Just outside top 3",say:"Just outside the top 3. You get a star."},side:{line:"Safe",tag:"Safe",say:""},alley:{line:"Safe. Not many people say that.",tag:"Uncommon",say:"Not many people say that."},secret:{line:"Secret road. You get a gold star.",tag:"Secret road",say:"Secret road. You get a gold star."}}),Vh=(e,t)=>e.replace("<svg",`<svg width="${t}" height="${t}"`)});function no(){if(Mt)return Mt;let e=typeof window<"u"&&(window.AudioContext||window.webkitAudioContext);if(!e)return null;try{Mt=new e,cn=Mt.createGain(),cn.gain.value=Pl?.9:0;let t=Mt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,cn.connect(t).connect(Mt.destination),ao=Mt.createGain(),ao.connect(cn),gr=Mt.createGain(),gr.gain.value=0,gr.connect(cn),Cl=Mt.createBuffer(1,Mt.sampleRate,Mt.sampleRate);let i=Cl.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1}catch{Mt=null}return Mt}function Em(){let e=()=>{let t=no();t&&t.state==="suspended"&&t.resume().catch(()=>{})};["pointerdown","keydown","touchend"].forEach(t=>addEventListener(t,e,{capture:!0,passive:!0}))}function Tm(e){Pl=!!e,cn&&Mt&&cn.gain.setTargetAtTime(Pl?.9:0,Mt.currentTime,.03)}function Wt({freq:e=440,to:t=e,dur:i=.14,type:r="sine",gain:a=.06,delay:n=0,attack:s=.008,out:o=null}){if(so())try{let l=Mt.currentTime+n,c=Mt.createOscillator(),u=Mt.createGain();c.type=r,c.frequency.setValueAtTime(e,l),t!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(t,1),l+i),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(a,l+s),u.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(u).connect(o||ao),c.start(l),c.stop(l+i+.03)}catch{}}function ia({dur:e=.08,gain:t=.05,delay:i=0,type:r="bandpass",freq:a=2e3,to:n=a,q:s=1,attack:o=.002,out:l=null}){if(so())try{let c=Mt.currentTime+i,u=Mt.createBufferSource();u.buffer=Cl;let h=Mt.createBiquadFilter();h.type=r,h.Q.value=s,h.frequency.setValueAtTime(a,c),n!==a&&h.frequency.exponentialRampToValueAtTime(Math.max(n,20),c+e);let d=Mt.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(t,c+o),d.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(h).connect(d).connect(l||ao),u.start(c,Math.random()*.5),u.stop(c+e+.03)}catch{}}function Wh(e=.15,t=1.2){if(!so()||!Pi)return;let i=Mt.currentTime;gr.gain.cancelScheduledValues(i),gr.gain.setTargetAtTime(Pi.level*e,i,.05),gr.gain.setTargetAtTime(Pi.level,i+t,.4)}function Am(e){let t={},i={},r=[];for(let a of e)i[a]=fetch(`./audio/${a}.mp3`).then(n=>n.ok?n.arrayBuffer():Promise.reject(n.status)).then(n=>no()?.decodeAudioData(n)).then(n=>{t[a]=n}).catch(()=>{});return{ready:a=>Promise.race([Promise.all([no()?.resume(),i[a]]),new Promise(n=>setTimeout(n,2500))]).catch(()=>{}),play(a){if(!so()||!t[a])return;let n=Mt.createBufferSource();n.buffer=t[a];let s=Mt.createGain();s.gain.value=.72,n.connect(s).connect(ao),n.start(),r.push(n)},stop(){for(let a of r)try{a.stop()}catch{}r=[]}}}function Rm(e="downtown"){if(!no()||Pi){Sm(e);return}try{let t=Mt.createOscillator();t.type="sawtooth",t.frequency.value=55;let i=Mt.createBiquadFilter();i.type="lowpass",i.frequency.value=160;let r=Mt.createGain();r.gain.value=.05;let a=Mt.createOscillator();a.frequency.value=.7;let n=Mt.createGain();n.gain.value=1.5,a.connect(n).connect(t.frequency);let s=Mt.createBufferSource();s.buffer=Cl,s.loop=!0;let o=Mt.createBiquadFilter();o.type="bandpass",o.frequency.value=700,o.Q.value=.6;let l=Mt.createGain();l.gain.value=.05;let c=Mt.createDelay(1);c.delayTime.value=.23;let u=Mt.createGain();u.gain.value=0;let h=Mt.createGain();h.gain.value=1,t.connect(i).connect(r).connect(h),s.connect(o).connect(l).connect(h),h.connect(gr),h.connect(c),c.connect(u).connect(c),u.connect(gr),t.start(),a.start(),s.start(),Pi={engine:t,trafficF:o,fb:u,level:.5,area:null,birdTimer:0},Sm(e)}catch{Pi=null}}function Sm(e){if(!Pi||!Mt)return;let t=wm[e]||wm.downtown,i=Mt.currentTime;Pi.area=e,Pi.level=t.level*.5,Pi.engine.frequency.setTargetAtTime(t.drone,i,.8),Pi.trafficF.frequency.setTargetAtTime(t.traffic,i,.8),Pi.fb.gain.setTargetAtTime(t.echo?.42:0,i,.3),gr.gain.setTargetAtTime(Pi.level,i,.6),clearInterval(Pi.birdTimer),t.birds&&(Pi.birdTimer=setInterval(()=>{if(!so())return;let r=ro(3e3,.2);Wt({freq:r,to:r*1.3,dur:.07,type:"sine",gain:.012,out:gr}),Wt({freq:r*1.1,to:r*.9,dur:.06,type:"sine",gain:.01,delay:.1,out:gr})},1400))}function Cm(){!Pi||!Mt||(Pi.level=0,gr.gain.cancelScheduledValues(Mt.currentTime),gr.gain.setTargetAtTime(0,Mt.currentTime,.3),clearInterval(Pi.birdTimer))}var Mt,cn,ao,gr,Cl,Pl,Pi,so,bm,ro,Ma,wm,Ll=ut(()=>{Mt=null,cn=null,ao=null,gr=null,Cl=null,Pl=!0,Pi=null;so=()=>Pl&&no()&&Mt.state==="running";bm=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760],ro=(e,t=.04)=>e*(1+(Math.random()*2-1)*t);Ma={key(){ia({dur:.03,gain:.05,type:"highpass",freq:ro(3200,.12),q:.7}),Wt({freq:ro(1900,.06),to:1200,dur:.025,type:"triangle",gain:.012})},backspace(){ia({dur:.04,gain:.04,type:"bandpass",freq:1400,to:900,q:1.5})},press(){Wt({freq:190,to:110,dur:.07,type:"sine",gain:.12,attack:.003}),ia({dur:.03,gain:.05,type:"bandpass",freq:2600,q:1.2})},submit(){Wt({freq:150,to:70,dur:.12,type:"sine",gain:.16,attack:.002}),ia({dur:.05,gain:.06,type:"lowpass",freq:900,q:.7}),Wt({freq:600,to:420,dur:.05,type:"triangle",gain:.025,delay:.01})},thud(e=!1){Wt({freq:e?70:82,to:38,dur:e?.5:.32,type:"sine",gain:e?.26:.2,attack:.003}),ia({dur:.12,gain:.05,type:"lowpass",freq:380,q:.8})},climbTick(e=0,t=1){Wt({freq:1200+e*60,dur:.035,type:"square",gain:.018*t})},safe(e=1){Wt({freq:2300,dur:.018,type:"square",gain:.02}),Wt({freq:1700,dur:.018,type:"square",gain:.016,delay:.09});let t=bm[Math.min(bm.length-1,Math.max(0,e-1))];Wt({freq:t,dur:.18,type:"triangle",gain:.07,delay:.14}),Wt({freq:t*1.5,dur:.22,type:"sine",gain:.035,delay:.2}),ia({dur:.45,gain:.05,type:"bandpass",freq:500,to:2600,q:.9,attack:.15,delay:.12})},star(e=1){Ma.safe(e),[1568,2093,2637].forEach((t,i)=>Wt({freq:t,dur:.16,type:"sine",gain:.03,delay:.32+i*.06}))},secret(){Wh(.02,2.4),[523.25,659.25,783.99,1046.5,1318.51,1567.98,2093].forEach((t,i)=>{Wt({freq:t,dur:1.4-i*.08,type:"sine",gain:.05,delay:.1+i*.085,attack:.03}),Wt({freq:t*2.005,dur:.9,type:"sine",gain:.012,delay:.14+i*.085,attack:.05})}),ia({dur:1.6,gain:.025,type:"highpass",freq:6e3,q:.5,attack:.4,delay:.1})},crash(){Wt({freq:330,to:90,dur:.16,type:"square",gain:.07,attack:.002}),Wt({freq:120,to:60,dur:.2,type:"sine",gain:.16,attack:.002});for(let e=0;e<6;e++){let t=.16+e*(.09-e*.008);ia({dur:.03,gain:.05*(1-e/7),type:"bandpass",freq:ro(5200,.15),q:8,delay:t}),Wt({freq:ro(3400,.1),dur:.03,type:"triangle",gain:.012*(1-e/7),delay:t})}Wt({freq:392,to:370,dur:.16,type:"square",gain:.025,delay:.62}),Wt({freq:330,to:294,dur:.3,type:"square",gain:.025,delay:.8})},gridlock(){Wh(0,3.5),ia({dur:.7,gain:.07,type:"bandpass",freq:3200,to:2200,q:12,attack:.02}),Wt({freq:2900,to:2300,dur:.6,type:"sawtooth",gain:.008,attack:.02}),[[311,.55],[370,.7],[277,.82],[415,.95],[330,1.05],[294,1.15]].forEach(([e,t],i)=>{Wt({freq:e,dur:.5+i*.05,type:"square",gain:.022,delay:t,attack:.01}),Wt({freq:e*1.26,dur:.5+i*.05,type:"square",gain:.014,delay:t,attack:.01})}),Wt({freq:110,to:28,dur:1.4,type:"sawtooth",gain:.05,delay:1.6,attack:.05}),ia({dur:1.2,gain:.03,type:"lowpass",freq:300,to:60,delay:1.6,attack:.05})},heartbeat(e=!1){let t=i=>{Wt({freq:62,to:44,dur:.14,type:"sine",gain:.22,delay:i,attack:.006}),Wt({freq:58,to:42,dur:.12,type:"sine",gain:.15,delay:i+.2,attack:.006})};t(0),e&&t(.5)},tick(){Ma.heartbeat(!1)},deadend(){Ma.crash()},escape(){Wh(0,8);let e=.21;[659.25,783.99,880,1046.5,987.77,880,783.99,880,1046.5,1318.51].forEach((i,r)=>Wt({freq:i,dur:e*1.8,type:"triangle",gain:.06,delay:.2+r*e,attack:.02})),[[261.63,329.63,392],[349.23,440,523.25],[392,493.88,587.33],[523.25,659.25,783.99]].forEach((i,r)=>{i.forEach(a=>Wt({freq:a,dur:e*2.6,type:"sine",gain:.035,delay:.2+r*e*2.5,attack:.08})),Wt({freq:i[0]/2,dur:e*2.4,type:"triangle",gain:.06,delay:.2+r*e*2.5,attack:.02})}),[0,1,2].forEach(i=>Wt({freq:2400+i*300,to:3200,dur:.08,type:"sine",gain:.012,delay:2.4+i*.13}))}};wm={downtown:{drone:55,traffic:700,level:.5},backstreets:{drone:52,traffic:520,level:.42},overpass:{drone:58,traffic:900,level:.5},tunnels:{drone:49,traffic:380,level:.55,echo:!0},pass:{drone:46,traffic:300,level:.38},openroad:{drone:62,traffic:1200,level:.3,birds:!0}}});function Pm(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0}function Lm(e,t=[],i=-1){let r=new Set(t.map(String)),a=jh.map(s=>({id:s.id,name:s.name,index:s.index,roads:[],cleared:i>s.index})),n=Object.fromEntries(a.map(s=>[s.id,s]));for(let s of e||[]){let o=[...r].filter(l=>l.startsWith(`${s.id}:`)).length;for(let l=0;l<(s.roads||0);l++){let c=`${s.id}#${l}`;n[L_(s.id)].roads.push({key:c,found:l<o,seed:Pm(c)})}}for(let s of a)s.found=s.roads.filter(o=>o.found).length;return{areas:a,escaped:i>=5,found:a.reduce((s,o)=>s+o.found,0),total:a.reduce((s,o)=>s+o.roads.length,0)}}var oo,qh,jh,L_,Im=ut(()=>{eo();oo=[{id:"light",name:"Gold light",color:"#F5B83D",how:"Your first car."},{id:"daredevil",name:"Daredevil",color:"#FF5A3D",how:"Give 3 answers just outside the top 3 in one game."},{id:"skyrunner",name:"Skyrunner",color:"#C9B8FF",how:"Find 3 secret roads in one game."},{id:"photofinish",name:"Photo finish",color:"#4FE0B6",how:"Answer with less than 2 seconds left."},{id:"ghost",name:"Ghost",color:"#DCE6FF",how:"Get all 10 on a redemption."},{id:"nightbus",name:"Night bus",color:"#6FA8FF",how:"Get 25 in a row in Endless with the timer on."},{id:"supporter",name:"Supporter",color:"#FF6FB5",how:"For supporters.",supporters:!0},{id:"legend",name:"Legend",color:"#FFE7A3",how:"Get all 10 on the daily game."}],qh=[{id:"mushroom",name:"The Mushroom",how:"You said a top 3 answer on question 1."},{id:"sheep",name:"Sheep",how:"You said the #1 answer."},{id:"oneaway",name:"So close",how:"You said the #3 answer."},{id:"exitsight",name:"Exit in sight",how:"You lost on question 9 or 10."},{id:"empty",name:"Running on empty",how:"You ran out of time."},{id:"crashtest",name:"Crash test dummy",how:"You gave 5 answers to one question that weren't on our list."},{id:"dejavu",name:"D\xE9j\xE0 vu",how:"You tried an answer you'd already used."}];jh=zr.filter(e=>e.id!=="openroad"),L_=e=>jh[Pm(String(e))%jh.length].id});function Nm(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e4/1e4)}function I_(e){let t=e.areas.length,i=lo+t*Va,r=s=>lo+(t-1-s)*Va,a="";a+=`<g class="map__open${e.escaped?" is-lit":""}">
    <rect x="0" y="0" width="${Br}" height="${lo}" rx="10"/>
    <circle class="map__sun" cx="${Br-46}" cy="${lo-8}" r="16"/>
    <text x="14" y="26" class="map__name">Open Road</text>
    <text x="14" y="44" class="map__count">${e.escaped?"You got all 10":"Get all 10 to light this up"}</text>
  </g>`,e.areas.forEach((s,o)=>{let l=r(o),c=Nm(s.index*977+13),u="";for(let d=0;d<16;d++){let p=8+c()*(Br-40),m=10+c()*22,y=8+c()*26;Math.abs(p+m/2-Br/2)<24||(u+=`<rect class="map__block" x="${p.toFixed(1)}" y="${(l+Va-10-y).toFixed(1)}" width="${m.toFixed(1)}" height="${y.toFixed(1)}" rx="2"/>`)}let h="";s.roads.forEach(d=>{let p=Nm(d.seed),m=p()<.5,y=Br/2+(m?-8:8),g=m?20+p()*80:Br-20-p()*80,v=l+22+p()*(Va-40),x=v-14-p()*16;h+=d.found?`<path class="map__secret is-found" d="M${y} ${(v+10).toFixed(1)} Q${((y+g)/2).toFixed(1)} ${x.toFixed(1)} ${g.toFixed(1)} ${v.toFixed(1)}"/>`:`<circle class="map__dot" cx="${g.toFixed(1)}" cy="${v.toFixed(1)}" r="1.6"/>`}),a+=`<g class="map__area${s.cleared?" is-cleared":""}">
      <rect class="map__ground" x="0" y="${l+2}" width="${Br}" height="${Va-4}" rx="10"/>
      ${u}${h}
      <text x="14" y="${l+22}" class="map__name">${un(s.name)}</text>
      <text x="14" y="${l+38}" class="map__count">${s.found} of ${s.roads.length} secret roads</text>
    </g>`});let n=`M${Br/2} ${i}`;for(let s=0;s<=t;s++){let o=i-s*Va-(s===t?Va-lo+20:0);n+=` S${Br/2+(s%2?16:-16)} ${o+Va/2} ${Br/2} ${o}`}return a+=`<path class="map__main" d="${n}"/>`,`<svg class="map" viewBox="0 0 ${Br} ${i}" role="img" aria-label="Your map: ${e.found} of ${e.total} secret roads found">${a}</svg>`}function F_(e,t){return`<svg class="car__art" viewBox="0 0 68 44" aria-hidden="true">
    <path d="${N_}" fill="${t?"#2A3058":e}"/>
    <path d="M22 16 L33 15.5 Q38 15.5 41 19 L43 21 L20 21 Z" fill="${t?"#1E2346":"rgba(15,18,44,0.55)"}"/>
    <circle cx="18" cy="33" r="5" fill="#0F122C"/><circle cx="50" cy="33" r="5" fill="#0F122C"/>
    ${t?'<text x="34" y="29" text-anchor="middle" class="car__q">?</text>':'<circle cx="60" cy="27" r="2.2" fill="#FFF6D8"/>'}
  </svg>`}function U_(e){let t=new Set(["light",...e.cars]);return`<p class="city__lead">Unlock cars as you play. Tap one to use it.</p>
  <ul class="garage">${oo.map(i=>{let r=t.has(i.id),a=e.car===i.id;return`<li><button class="car${r?"":" is-locked"}${a?" is-on":""}" type="button" data-car="${i.id}" ${r?"":"disabled"} aria-pressed="${a}">
      ${F_(i.color,!r)}
      <span class="car__name">${r||i.supporters?un(i.name):"Locked"}</span>
      <span class="car__how">${r?a?"In use":un(i.how):i.supporters?un(i.how):"???"}</span>
    </button></li>`}).join("")}</ul>`}function D_(e){let t=new Set(e.badges);return`<p class="city__lead">Badges for losing badly.</p>
  <ul class="shame">${qh.map(i=>{let r=t.has(i.id);return`<li class="badge${r?"":" is-locked"}">
      <span class="badge__medal" aria-hidden="true">${r?un(i.name[0]==="T"&&i.name.startsWith("The ")?i.name[4]:i.name[0]):"?"}</span>
      <span class="badge__name">${r?un(i.name):"Locked"}</span>
      <span class="badge__how">${r?un(i.how):""}</span>
    </li>`}).join("")}</ul>`}function Fm(e,{questions:t=[],bestIndex:i=-1,tab:r="map",onCar:a=()=>{}}={}){let n=document.createElement("dialog");n.className="sheet city",n.setAttribute("aria-labelledby","city-title");let s=c=>{let u=o(()=>e.getUnlocks(),{cars:[],badges:[],car:"light"}),h=Lm(t,o(()=>e.secretsFound(),[]),i),d=[["map","Map"],["garage","Cars"],["shame","Badges"]],p={map:`${h.found}/${h.total}`,garage:`${1+u.cars.length}/${oo.length}`,shame:`${u.badges.length}/${qh.length}`};n.innerHTML=`<div class="sheet__inner">
      <div class="sheet__head"><h2 id="city-title">Your collection</h2><button class="sheet__close" type="button" data-close aria-label="Close">\xD7</button></div>
      <div class="city__tabs" role="tablist">${d.map(([m,y])=>`<button type="button" role="tab" class="city__tab${c===m?" is-on":""}" aria-selected="${c===m}" data-tab="${m}">${y} <span class="num">${p[m]}</span></button>`).join("")}</div>
      <div class="city__panel" role="tabpanel">
        ${c==="map"?`<p class="city__lead">Rare answers open secret roads. Each one you find lights up here.</p>${I_(h)}`:c==="garage"?U_(u):D_(u)}
      </div>
    </div>`};function o(c,u){try{return c()??u}catch{return u}}let l=r;return s(l),n.addEventListener("click",c=>{if(c.target===n||c.target.closest("[data-close]")){n.close();return}let u=c.target.closest("[data-tab]");if(u){l=u.dataset.tab,s(l),n.querySelector(`[data-tab="${l}"]`)?.focus();return}let h=c.target.closest("[data-car]");h&&!h.disabled&&(o(()=>e.setCar(h.dataset.car)),a(h.dataset.car),s("garage"),n.querySelector(`[data-car="${h.dataset.car}"]`)?.focus())}),n.addEventListener("close",()=>n.remove()),document.body.appendChild(n),n.showModal(),n}var un,Br,Va,lo,N_,Um,Xh=ut(()=>{Im();un=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);Br=320,Va=92,lo=64;N_="M6 30 L10 21 Q13 15 20 14 L34 13 Q40 13 45 18 L52 22 Q60 23 62 27 L62 31 Q62 33 60 33 L56 33 A6 6 0 0 0 44 33 L24 33 A6 6 0 0 0 12 33 L8 33 Q6 33 6 30 Z";Um=e=>(oo.find(t=>t.id===e)||oo[0]).color});var Ar,co=ut(()=>{Ar=Object.freeze({name:"Swerved",mark:"S",logo:"./img/logo.svg",logoWidth:1077,logoHeight:234,launchDate:self.TEST.launch,paidName:"Supporter",paidPage:"Premium",priceMinor:499,currency:"gbp",priceLabel:"\xA34.99",sellerName:"",sellerAddress:"",contactEmail:"",policyDate:"28 December 2026"})});var Dm=ut(()=>{});var Om=ut(()=>{Dm()});function zm(e,t,i=.35){if(typeof IntersectionObserver!="function"){t();return}let r=new IntersectionObserver(a=>{a.some(n=>n.isIntersecting)&&(r.disconnect(),t())},{threshold:i});r.observe(e)}function Bm(e,t=0){let i=Object.entries(e?.results||{}).map(([o,l])=>[Number(o),Math.max(0,Math.min(10,Number(l.summary?.safeCount)||0))]).sort((o,l)=>o[0]-l[0]);if(!i.length)return null;let r=Array(11).fill(0),a=0,n=0,s=null;for(let[o,l]of i)r[l]++,n=s===o-1?n+1:1,a=Math.max(a,n),s=o;return{played:i.length,streak:t,best:a,average:i.reduce((o,l)=>o+l[1],0)/i.length,counts:r}}function km(e,t=null,{title:i="Your games"}={}){let r=Math.max(...e.counts),a=(n,s)=>`<div><dd class="num">${n}</dd><dt>${s}</dt></div>`;return`<section class="${i?"r-panel ":""}r-you"${i?' aria-labelledby="r-you-h"':""}>
    ${i?`<h2 class="r-h" id="r-you-h">${i}</h2>`:""}
    <dl class="r-figs">${a(e.played,e.played===1?"Game":"Games")}${a(e.streak,"Day streak")}${a(e.best,"Best streak")}${a(e.average.toFixed(1).replace(/\.0$/,""),"Average")}</dl>
    <ol class="r-cols" aria-label="How often you've had each score">${e.counts.map((n,s)=>`<li class="${s===t?"is-today":""}${n?"":" is-empty"}" style="--h:${(n/r).toFixed(3)};--i:${s}"><span class="r-cols__n num" aria-hidden="true">${n||""}</span><span class="r-cols__bar" aria-hidden="true"></span><span class="r-cols__x num" aria-hidden="true">${s}</span><span class="sr-only">${s} out of 10: ${n} ${n===1?"time":"times"}</span></li>`).join("")}</ol>
  </section>`}var $h=ut(()=>{Ll();Ha();io();Om()});function ni(e,t){try{let i=e();return i===void 0?t:i}catch{return t}}function Hm(e){let t=ni(()=>e.getProfile(),null);if(!t||typeof t!="object")return 0;let i=t.results||t.runs||t.history;return Array.isArray(i)?i.length:i&&typeof i=="object"?Object.keys(i).length:0}function Yh(e){let t=e||{};document.documentElement.classList.toggle("cb",!!t.colorblind),Tm(!!t.sound)}function Gm({store:e,districts:t=[],homeHref:i="./",runNumber:r,onIntro:a=null,onTour:n=null}={}){Yh(ni(()=>e.getSettings(),{})),Em(),addEventListener("click",M=>{let S=M.target.closest&&M.target.closest("button, a.btn, a.link-btn");S&&!S.disabled&&S.id!=="q-go"&&!S.hasAttribute("data-mute")&&Ma.press()},!0);let s=document.createElement("header");s.className="topbar";let o=document.body.classList,l=new URLSearchParams(self.PAGE.search).has("mode"),c=[["/","Daily game",o.contains("home")||o.contains("play")&&!l],["/roads","Game modes",o.contains("roads")||o.contains("play")&&l]];s.innerHTML=`
    <a class="wordmark" href="${i}" aria-label="${O_(Ar.name)} home"><img src="${Ar.logo}" alt="" width="${Ar.logoWidth}" height="${Ar.logoHeight}"></a>
    <nav class="topnav" aria-label="Pages">${c.map(([M,S,w])=>`<a href="${M}"${w?' aria-current="page"':""}>${S}</a>`).join("")}<i class="topnav__mark" aria-hidden="true"></i></nav>
    <nav class="topbar__nav" aria-label="Game">
      <button class="topbar__btn" type="button" data-open="streak">${mr.streak}<span>Streak <span class="count num" data-streak>0</span></span></button>
      <button class="topbar__btn" type="button" data-open="howto">${mr.help}<span>How to play</span></button>
      <button class="topbar__btn" type="button" data-open="settings">${mr.settings}<span>Settings</span></button>
    </nav>
    <span class="topbar__road" aria-hidden="true"></span>`,document.body.prepend(s),z_(s),xm();let u=`<button class="sheet__close" type="button" aria-label="Close">${mr.close}</button>`,h=Jh("howto",`
    <div class="sheet__head"><h2 id="howto-title">How to play</h2>${u}</div>
    <ul class="rule-lines">
      <li><span class="dot dot--safe" aria-hidden="true"></span><span><strong>Answer the question.</strong> It has to be an answer other people gave.</span></li>
      <li><span class="dot dot--banned" aria-hidden="true"></span><span><strong>Don't say a top 3 answer.</strong> If you do, you're out.</span></li>
      <li><span class="dot dot--dead" aria-hidden="true"></span><span><strong>Not on our list?</strong> Try another answer before the timer runs out.</span></li>
    </ul>
    <ul class="rule-lines rule-lines--more">
      <li><span class="rule-ico rule-ico--star" aria-hidden="true">${mr.star}</span><span><strong>Win stars.</strong> Answers just outside the top 3 earn a star. A few rare answers open a secret road and earn a gold star.</span></li>
      <li><span class="rule-ico" aria-hidden="true">${mr.loop}</span><span><strong>Extra try.</strong> If you lose, you can try the same questions again. It won't change your score.</span></li>
    </ul>
    <p style="margin-top:20px;color:var(--white-soft);font-size:var(--t-sm)">10 questions a day, the same for everyone.</p>
    <div class="howto-again">
      <a class="btn btn--quiet" href="/?tour=1" data-again="tour"><span>Watch the tutorial</span></a>
      <a class="btn btn--quiet" href="/?intro=1" data-again="intro"><span>Watch the intro</span></a>
    </div>`),d=Jh("settings",`
    <div class="sheet__head"><h2 id="settings-title">Settings</h2>${u}</div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-sound">Sound</label><span class="setting__hint">Clicks, music and effects.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-sound" data-setting="sound"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-cb">Colour-blind mode</label><span class="setting__hint">Red becomes orange and green becomes blue.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-cb" data-setting="colorblind"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><label class="setting__label" for="set-scares">Jumpscares</label><span class="setting__hint">A loud scare sometimes when you lose.</span></div>
      <span class="switch"><input type="checkbox" role="switch" id="set-scares" data-setting="scares"></span>
    </div>
    <div class="setting">
      <div class="setting__text"><span class="setting__label">Reduced motion</span><span class="setting__hint" data-rm-note></span></div>
    </div>`),p=Jh("streak",`
    <div class="sheet__head"><h2 id="streak-title">Your stats</h2>${u}</div>
    <div data-s-games></div>
    <button class="btn btn--quiet sheet__more" type="button" data-city><span>Your collection</span></button>`),m={howto:h,settings:d,streak:p};h.querySelectorAll("[data-again]").forEach(M=>M.addEventListener("click",S=>{let w=M.dataset.again==="tour"?n:a;w&&(S.preventDefault(),h.close(),w())})),document.addEventListener("click",M=>{let S=M.target.closest&&M.target.closest("[data-city]");if(!S)return;let w=ni(()=>e.plateInfo(),{})||{},f=w.escapedOn?5:zr.find(b=>b.id===w.bestDistrictId)?.index??-1;Fm(e,{questions:Hf,bestIndex:f,tab:S.dataset.city||"map",onCar:b=>dispatchEvent(new CustomEvent("detour:car",{detail:b}))})}),s.querySelectorAll("[data-open]").forEach(M=>{M.addEventListener("click",()=>{let S=m[M.dataset.open];M.dataset.open==="settings"&&g(),M.dataset.open==="streak"&&v(),S.showModal()})});function y(){let M=(ni(()=>e.getSettings(),{})||{}).sound!==!1;document.querySelectorAll("[data-mute]").forEach(S=>{S.innerHTML=`${M?mr.soundOn:mr.soundOff}<span>${M?"Sound on":"Sound off"}</span>`,S.setAttribute("aria-pressed",M?"false":"true"),S.setAttribute("aria-label",M?"Mute sound":"Turn sound on")})}document.addEventListener("click",M=>{if(!(M.target.closest&&M.target.closest("[data-mute]")))return;let w=(ni(()=>e.getSettings(),{})||{}).sound!==!1;ni(()=>e.setSettings({sound:!w})),Yh({...ni(()=>e.getSettings(),{}),sound:!w}),y(),w||Ma.press()}),y(),d.querySelectorAll("[data-setting]").forEach(M=>{M.addEventListener("change",()=>{let S={[M.dataset.setting]:M.checked};ni(()=>e.setSettings(S)),Yh({...ni(()=>e.getSettings(),{}),...S}),y()})});function g(){let M=ni(()=>e.getSettings(),{})||{};d.querySelector('[data-setting="sound"]').checked=!!M.sound,d.querySelector('[data-setting="colorblind"]').checked=!!M.colorblind,d.querySelector('[data-setting="scares"]').checked=M.scares!==!1,d.querySelector("[data-rm-note]").textContent=fr()?"On, because of your device settings.":"Off. You can turn it on in your device settings."}function v(){let M=Bm(ni(()=>e.getProfile(),null),ni(()=>e.streak(r),0)||0);p.querySelector("[data-s-games]").innerHTML=M?km(M,null,{title:""}):"<p>You haven't played yet.</p>"}function x(){let M=ni(()=>e.streak(r),0)||0;s.querySelector("[data-streak]").textContent=M}x();function _(M){r=M.today,ni(()=>e.setSupporter(M.supporter)),x()}return{bar:s,refresh:x,setToday:_,openHowTo:()=>h.showModal()}}function Jh(e,t){let i=document.createElement("dialog");return i.className="sheet",i.id=`dlg-${e}`,i.setAttribute("aria-labelledby",`${e}-title`),i.innerHTML=`<form method="dialog" class="sheet__inner">${t}</form>`,i.addEventListener("keydown",r=>{if(r.key!=="Tab")return;let a=[...i.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(o=>!o.disabled&&o.offsetParent!==null);if(!a.length)return;let n=a[0],s=a[a.length-1];r.shiftKey&&document.activeElement===n?(r.preventDefault(),s.focus()):!r.shiftKey&&document.activeElement===s&&(r.preventDefault(),n.focus())}),i.addEventListener("click",r=>{(r.target===i||r.target.closest(".sheet__close"))&&i.close()}),document.body.appendChild(i),i}function z_(e){let t=e.querySelector(".topnav__mark"),i=[...e.querySelectorAll(".topnav a")],r=o=>{if(!o){t.style.opacity="0";return}t.style.opacity="",t.style.transform=`translateX(${o.offsetLeft+o.offsetWidth*.28}px) scaleX(${o.offsetWidth*.44})`},a=()=>r(e.querySelector(".topnav [aria-current]"));i.forEach(o=>{o.addEventListener("pointerenter",()=>r(o)),o.addEventListener("focus",()=>r(o)),o.addEventListener("blur",a)}),e.querySelector(".topnav").addEventListener("pointerleave",a),new ResizeObserver(a).observe(e),document.fonts?.ready.then(a);let n=scrollY,s=!1;addEventListener("scroll",()=>{s||(s=!0,requestAnimationFrame(()=>{s=!1;let o=scrollY,l=document.documentElement.scrollHeight-innerHeight;e.style.setProperty("--read",l>40?Math.min(1,Math.max(0,o/l)).toFixed(4):"0"),Math.abs(o-n)>6&&(e.classList.toggle("is-tucked",o>n&&o>120),n=o)}))},{passive:!0}),e.addEventListener("focusin",()=>e.classList.remove("is-tucked"))}var O_,Zh=ut(()=>{Gh();io();Ll();Xh();Lh();co();eo();Ha();$h();O_=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])});function B_(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Wm(e,{minH:t,maxH:i,y:r,fill:a,windows:n}){let s=0,o="",l=[];for(;s<1200;){let c=30+e()*70,u=t+e()*(i-t);if(o+=`M${s.toFixed(1)} ${r}V${(r-u).toFixed(1)}H${(s+c).toFixed(1)}V${r}Z`,n)for(let h=0;h<3;h++)e()<.55&&l.push(`<rect x="${(s+6+e()*(c-14)).toFixed(1)}" y="${(r-u+8+e()*(u-20)).toFixed(1)}" width="3" height="4" />`);s+=c+e()*6}return`<path d="${o}" fill="${a}"/>${n?`<g fill="#F5B83D" opacity="0.55">${l.join("")}</g>`:""}`}function jm(e,{mode:t="home",reducedMotion:i=!1}={}){let r=B_(27),a=document.createElement("div");a.className="fallback-scene",a.setAttribute("aria-hidden","true"),a.innerHTML=`
    <div class="fb-sky"></div>
    <div class="fb-sun"></div>
    <svg class="fb-far" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="${Vm}">${Wm(r,{minH:80,maxH:220,y:400,fill:"#2B3266"})}</svg>
    <svg class="fb-near" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="${Vm}">${Wm(r,{minH:40,maxH:170,y:400,fill:"#1A1F45",windows:!0})}</svg>
    <div class="fb-road">
      <div class="fb-lane fb-lane--red"></div>
      <div class="fb-lane fb-lane--red fb-lane--b"></div>
      <div class="fb-you"></div>
    </div>
    <div class="fb-flood"></div>`,e.appendChild(a);let n=document.createElement("style");n.textContent=`
  .fallback-scene { --p: 0; --dawn: 0; background: var(--night); }
  .fb-sky { position: absolute; inset: 0;
    background:
      radial-gradient(120% 70% at 50% 110%, rgba(245,184,61, calc(0.08 + var(--dawn) * 0.5)), transparent 60%),
      linear-gradient(to bottom, #151a3a 0%, #232A56 55%, color-mix(in oklab, #3a3f78, #f0a25a calc(var(--dawn) * 70%)) 100%);
  }
  .fb-sun { position: absolute; left: 50%; bottom: calc(-30vmin + var(--dawn) * 34vmin); width: 40vmin; height: 40vmin; margin-left: -20vmin; border-radius: 50%;
    background: radial-gradient(circle, #ffd27a 0 38%, rgba(245,184,61,0.35) 40%, transparent 70%); opacity: var(--dawn); }
  .fb-far, .fb-near { position: absolute; left: -5%; width: 110%; bottom: 18%; height: 46%; transition: transform 600ms var(--ease-out); }
  .fb-far { transform: translate3d(calc(var(--p) * -3%), calc(var(--p) * 6%), 0) scale(1.02); opacity: calc(1 - var(--dawn) * 0.6); }
  .fb-near { bottom: 14%; height: 40%; transform: translate3d(calc(var(--p) * -7%), calc(var(--p) * 14%), 0); opacity: calc(1 - var(--dawn) * 0.8); }
  .fb-road { position: absolute; left: 0; right: 0; bottom: 0; height: 18%; background: #191B24; overflow: hidden; box-shadow: 0 -2px 0 rgba(238,240,246,0.06); }
  .fb-lane { position: absolute; left: -50%; width: 200%; height: 6px; top: 32%;
    background: radial-gradient(circle, #E5323F 0 2.5px, transparent 3.5px) 0 0 / 28px 6px repeat-x; opacity: .85;
    animation: fb-drift 9s linear infinite; }
  .fb-lane--b { top: 62%; animation-duration: 13s; animation-direction: reverse; opacity: .6; background-size: 36px 6px; }
  .fb-you { position: absolute; left: 50%; top: 46%; width: 12px; height: 12px; margin: -6px; border-radius: 50%; background: #F5B83D;
    box-shadow: 0 0 0 4px rgba(245,184,61,.2), 0 0 24px 6px rgba(245,184,61,.45); transition: transform 600ms var(--ease-out); }
  .fb-flood { position: absolute; inset: 0; box-shadow: inset 0 0 0 0 rgba(229,50,63,0); transition: box-shadow 900ms var(--ease-out); }
  .fallback-scene.is-gridlock .fb-flood { box-shadow: inset 0 0 40vmin 20vmin rgba(229,50,63,.55); }
  .fallback-scene.is-dim .fb-sky, .fallback-scene.is-dim svg { filter: brightness(.6); }
  @keyframes fb-drift { to { transform: translateX(25%); } }
  @media (prefers-reduced-motion: reduce) { .fb-lane { animation: none; } }
  `,a.appendChild(n),i&&a.querySelectorAll(".fb-lane").forEach(l=>{l.style.animation="none"});let s=1,o={tier:"fallback",isFallback:!0,setScroll(l){let c=Math.max(0,Math.min(1,l));a.style.setProperty("--p",c.toFixed(3)),a.style.setProperty("--dawn",Math.max(0,(c-.78)/.22).toFixed(3))},setPointer(){},goToDistrict(l){let c=t==="beyond"?3:5;return a.style.setProperty("--p",(l/c).toFixed(3)),a.style.setProperty("--dawn",t!=="beyond"&&l>=c?"1":"0"),Promise.resolve()},takeSideStreet(){s*=-1;let l=a.querySelector(".fb-you");return l.style.transform=`translateX(${s*24}px)`,new Promise(c=>setTimeout(c,i?0:600))},deadEnd(){},gridlock(){return a.classList.add("is-gridlock"),new Promise(l=>setTimeout(l,i?0:900))},escape(){return a.style.setProperty("--dawn",t==="beyond"?"0":"1"),new Promise(l=>setTimeout(l,i?0:1200))},setDim(l){a.classList.toggle("is-dim",!!l)},setPaused(){},reset(){a.classList.remove("is-gridlock")},dispose(){a.remove()}};return t==="home"&&o.setScroll(0),o}var Vm,qm=ut(()=>{Vm="http://www.w3.org/2000/svg"});var Xm=ut(()=>{});var Qi={};Js(Qi,{ACESFilmicToneMapping:()=>ap,AddEquation:()=>bn,AddOperation:()=>iv,AdditiveAnimationBlendMode:()=>mp,AdditiveBlending:()=>lr,AgXToneMapping:()=>sp,AlphaFormat:()=>pp,AlwaysCompare:()=>yp,AlwaysDepth:()=>Fc,AlwaysStencilFunc:()=>cv,AmbientLight:()=>j1,AnimationAction:()=>iy,AnimationClip:()=>Yo,AnimationLoader:()=>Rw,AnimationMixer:()=>aS,AnimationObjectGroup:()=>iS,AnimationUtils:()=>bw,ArcCurve:()=>Yv,ArrayCamera:()=>K1,ArrowHelper:()=>CS,AttachedBindMode:()=>Hd,Audio:()=>ey,AudioAnalyser:()=>qw,AudioContext:()=>Xp,AudioListener:()=>Vw,AudioLoader:()=>Bw,AxesHelper:()=>PS,BackSide:()=>yi,BasicDepthPacking:()=>ov,BasicShadowMap:()=>W_,BatchedMesh:()=>Uv,BezierInterpolant:()=>O1,Bone:()=>Ep,BooleanKeyframeTrack:()=>Un,Box2:()=>ay,Box3:()=>Wi,Box3Helper:()=>AS,BoxGeometry:()=>cr,BoxHelper:()=>TS,BufferAttribute:()=>ft,BufferGeometry:()=>Ze,BufferGeometryLoader:()=>Z1,ByteType:()=>cp,Cache:()=>ua,Camera:()=>Xu,CameraHelper:()=>ES,CanvasTexture:()=>Fn,CapsuleGeometry:()=>Bv,CatmullRomCurve3:()=>Zr,CineonToneMapping:()=>rp,CircleGeometry:()=>Hv,ClampToEdgeWrapping:()=>or,Clock:()=>uS,Color:()=>Q,ColorKeyframeTrack:()=>Vp,ColorManagement:()=>Rt,Compatibility:()=>LM,CompressedArrayTexture:()=>kb,CompressedCubeTexture:()=>Hb,CompressedTexture:()=>Bu,CompressedTextureLoader:()=>Cw,ConeGeometry:()=>Pp,ConstantAlphaFactor:()=>Qg,ConstantColorFactor:()=>Zg,Controls:()=>IS,CubeCamera:()=>Ju,CubeDepthTexture:()=>Rp,CubeReflectionMapping:()=>Xr,CubeRefractionMapping:()=>Ia,CubeTexture:()=>tl,CubeTextureLoader:()=>Pw,CubicBezierCurve:()=>Ip,CubicBezierCurve3:()=>Jv,CubicInterpolant:()=>U1,CullFaceBack:()=>zd,CullFaceFront:()=>Ug,CullFaceFrontBack:()=>V_,CullFaceNone:()=>Fg,Curve:()=>wr,CurvePath:()=>Zv,CustomBlending:()=>Og,CustomToneMapping:()=>np,CylinderGeometry:()=>Ls,Cylindrical:()=>dS,Data3DTexture:()=>Fu,DataArrayTexture:()=>Nu,DataTexture:()=>ji,DataTextureLoader:()=>Lw,DataUtils:()=>DS,DecrementStencilOp:()=>cM,DecrementWrapStencilOp:()=>hM,DefaultLoadingManager:()=>k1,DepthFormat:()=>pa,DepthStencilFormat:()=>la,DepthTexture:()=>Ln,DetachedBindMode:()=>rv,DirectionalLight:()=>W1,DirectionalLightHelper:()=>SS,DiscreteInterpolant:()=>D1,DodecahedronGeometry:()=>qv,DoubleSide:()=>Li,DstAlphaFactor:()=>qg,DstColorFactor:()=>$g,DynamicCopyUsage:()=>EM,DynamicDrawUsage:()=>Qo,DynamicReadUsage:()=>bM,EdgesGeometry:()=>$v,EllipseCurve:()=>ku,EqualCompare:()=>dv,EqualDepth:()=>Dc,EqualStencilFunc:()=>mM,EquirectangularReflectionMapping:()=>Ms,EquirectangularRefractionMapping:()=>bs,Euler:()=>_r,EventDispatcher:()=>Jr,ExternalTexture:()=>Cp,ExtrudeGeometry:()=>r1,FileLoader:()=>Ua,Float16BufferAttribute:()=>xb,Float32BufferAttribute:()=>Se,FloatType:()=>Ii,Fog:()=>Du,FogExp2:()=>Sv,FramebufferTexture:()=>Bb,FrontSide:()=>da,Frustum:()=>Pn,FrustumArray:()=>Tp,GLBufferAttribute:()=>cS,GLSL1:()=>AM,GLSL3:()=>Vd,GreaterCompare:()=>pv,GreaterDepth:()=>zc,GreaterEqualCompare:()=>vp,GreaterEqualDepth:()=>Oc,GreaterEqualStencilFunc:()=>xM,GreaterStencilFunc:()=>vM,GridHelper:()=>bS,Group:()=>Ji,HTMLTexture:()=>Gb,HalfFloatType:()=>Yr,HemisphereLight:()=>H1,HemisphereLightHelper:()=>MS,IcosahedronGeometry:()=>n1,ImageBitmapLoader:()=>zw,ImageLoader:()=>Jo,ImageUtils:()=>xv,IncrementStencilOp:()=>lM,IncrementWrapStencilOp:()=>uM,InstancedBufferAttribute:()=>Pr,InstancedBufferGeometry:()=>Yu,InstancedInterleavedBuffer:()=>J1,InstancedMesh:()=>Nn,Int16BufferAttribute:()=>vb,Int32BufferAttribute:()=>yb,Int8BufferAttribute:()=>fb,IntType:()=>Su,InterleavedBuffer:()=>Ou,InterleavedBufferAttribute:()=>Wo,Interpolant:()=>Ns,InterpolateBezier:()=>Gd,InterpolateDiscrete:()=>zo,InterpolateLinear:()=>vu,InterpolateSmooth:()=>Rc,InterpolationSamplingMode:()=>PM,InterpolationSamplingType:()=>CM,InvertStencilOp:()=>dM,KeepStencilOp:()=>Cc,KeyframeTrack:()=>Nr,LOD:()=>Pv,LatheGeometry:()=>o1,Layers:()=>Uu,LessCompare:()=>hv,LessDepth:()=>Uc,LessEqualCompare:()=>gp,LessEqualDepth:()=>Ss,LessEqualStencilFunc:()=>gM,LessStencilFunc:()=>fM,Light:()=>Qa,LightProbe:()=>X1,LightShadow:()=>qu,Line:()=>Ka,Line3:()=>gS,LineBasicMaterial:()=>Ki,LineCurve:()=>Np,LineCurve3:()=>Hu,LineDashedMaterial:()=>I1,LineLoop:()=>Dv,LineSegments:()=>fa,LinearFilter:()=>oi,LinearInterpolant:()=>Gp,LinearMipMapLinearFilter:()=>Y_,LinearMipMapNearestFilter:()=>$_,LinearMipmapLinearFilter:()=>$r,LinearMipmapNearestFilter:()=>lp,LinearSRGBColorSpace:()=>Fa,LinearToneMapping:()=>tp,LinearTransfer:()=>ko,Loader:()=>ur,LoaderUtils:()=>$d,LoadingManager:()=>jp,LoopOnce:()=>av,LoopPingPong:()=>sv,LoopRepeat:()=>nv,MOUSE:()=>H_,Material:()=>Di,MaterialBlending:()=>j_,MaterialLoader:()=>$1,MathUtils:()=>Mr,Matrix2:()=>pS,Matrix3:()=>xt,Matrix4:()=>tt,MaxEquation:()=>Hg,Mesh:()=>Et,MeshBasicMaterial:()=>br,MeshDepthMaterial:()=>kp,MeshDistanceMaterial:()=>Hp,MeshLambertMaterial:()=>P1,MeshMatcapMaterial:()=>L1,MeshNormalMaterial:()=>C1,MeshPhongMaterial:()=>A1,MeshPhysicalMaterial:()=>T1,MeshStandardMaterial:()=>Bp,MeshToonMaterial:()=>R1,MinEquation:()=>kg,MirroredRepeatWrapping:()=>Uo,MixOperation:()=>tv,MultiplyBlending:()=>kd,MultiplyOperation:()=>Zo,NearestFilter:()=>Vt,NearestMipMapLinearFilter:()=>X_,NearestMipMapNearestFilter:()=>q_,NearestMipmapLinearFilter:()=>kc,NearestMipmapNearestFilter:()=>Ao,NeutralToneMapping:()=>op,NeverCompare:()=>uv,NeverDepth:()=>Nc,NeverStencilFunc:()=>pM,NoBlending:()=>En,NoColorSpace:()=>Ra,NoNormalPacking:()=>rM,NoToneMapping:()=>ha,NormalAnimationBlendMode:()=>Pu,NormalBlending:()=>Ya,NormalGAPacking:()=>nM,NormalRGPacking:()=>aM,NotEqualCompare:()=>fv,NotEqualDepth:()=>Bc,NotEqualStencilFunc:()=>yM,NumberKeyframeTrack:()=>Wu,Object3D:()=>Zt,ObjectLoader:()=>Dw,ObjectSpaceNormalMap:()=>lv,OctahedronGeometry:()=>Op,OneFactor:()=>Vg,OneMinusConstantAlphaFactor:()=>ev,OneMinusConstantColorFactor:()=>Kg,OneMinusDstAlphaFactor:()=>Xg,OneMinusDstColorFactor:()=>Yg,OneMinusSrcAlphaFactor:()=>ep,OneMinusSrcColorFactor:()=>jg,OrthographicCamera:()=>$u,PCFShadowMap:()=>To,PCFSoftShadowMap:()=>Dg,PMREMGenerator:()=>Zd,Path:()=>jo,PerspectiveCamera:()=>mi,Plane:()=>Wr,PlaneGeometry:()=>Oi,PlaneHelper:()=>RS,PointLight:()=>V1,PointLightHelper:()=>xS,Points:()=>Ir,PointsMaterial:()=>Ap,PolarGridHelper:()=>wS,PolyhedronGeometry:()=>Is,PositionalAudio:()=>jw,PropertyBinding:()=>Jt,PropertyMixer:()=>ty,QuadraticBezierCurve:()=>Fp,QuadraticBezierCurve3:()=>Up,Quaternion:()=>wi,QuaternionKeyframeTrack:()=>ju,QuaternionLinearInterpolant:()=>B1,R11_EAC_Format:()=>$c,RED_GREEN_RGTC2_Format:()=>Oo,RED_RGTC1_Format:()=>fu,REVISION:()=>k_,RG11_EAC_Format:()=>Do,RGBADepthPacking:()=>eM,RGBAFormat:()=>Ni,RGBAIntegerFormat:()=>Cu,RGBA_ASTC_10x10_Format:()=>lu,RGBA_ASTC_10x5_Format:()=>nu,RGBA_ASTC_10x6_Format:()=>su,RGBA_ASTC_10x8_Format:()=>ou,RGBA_ASTC_12x10_Format:()=>cu,RGBA_ASTC_12x12_Format:()=>uu,RGBA_ASTC_4x4_Format:()=>Zc,RGBA_ASTC_5x4_Format:()=>Kc,RGBA_ASTC_5x5_Format:()=>Qc,RGBA_ASTC_6x5_Format:()=>eu,RGBA_ASTC_6x6_Format:()=>tu,RGBA_ASTC_8x5_Format:()=>iu,RGBA_ASTC_8x6_Format:()=>ru,RGBA_ASTC_8x8_Format:()=>au,RGBA_BPTC_Format:()=>hu,RGBA_ETC2_EAC_Format:()=>Xc,RGBA_PVRTC_2BPPV1_Format:()=>Wc,RGBA_PVRTC_4BPPV1_Format:()=>Vc,RGBA_S3TC_DXT1_Format:()=>Co,RGBA_S3TC_DXT3_Format:()=>Po,RGBA_S3TC_DXT5_Format:()=>Lo,RGBDepthPacking:()=>tM,RGBFormat:()=>fp,RGBIntegerFormat:()=>J_,RGB_BPTC_SIGNED_Format:()=>du,RGB_BPTC_UNSIGNED_Format:()=>pu,RGB_ETC1_Format:()=>jc,RGB_ETC2_Format:()=>qc,RGB_PVRTC_2BPPV1_Format:()=>Gc,RGB_PVRTC_4BPPV1_Format:()=>Hc,RGB_S3TC_DXT1_Format:()=>Ro,RGDepthPacking:()=>iM,RGFormat:()=>Ja,RGIntegerFormat:()=>Ru,RawShaderMaterial:()=>zp,Ray:()=>Ps,Raycaster:()=>Jp,RectAreaLight:()=>q1,RedFormat:()=>Au,RedIntegerFormat:()=>Ko,ReinhardToneMapping:()=>ip,RenderObjectRefreshType:()=>IM,RenderTarget:()=>bp,RenderTarget3D:()=>nS,RepeatWrapping:()=>An,ReplaceStencilOp:()=>oM,ReverseSubtractEquation:()=>Bg,RingGeometry:()=>Gu,SIGNED_R11_EAC_Format:()=>Yc,SIGNED_RED_GREEN_RGTC2_Format:()=>gu,SIGNED_RED_RGTC1_Format:()=>mu,SIGNED_RG11_EAC_Format:()=>Jc,SRGBColorSpace:()=>nr,SRGBTransfer:()=>jt,Scene:()=>Cs,ShaderChunk:()=>St,ShaderLib:()=>qr,ShaderMaterial:()=>It,ShadowMaterial:()=>w1,Shape:()=>il,ShapeGeometry:()=>d1,ShapePath:()=>LS,ShapeUtils:()=>Pa,ShortType:()=>up,Skeleton:()=>Iv,SkeletonHelper:()=>yS,SkinnedMesh:()=>Lv,Source:()=>tb,Sphere:()=>ti,SphereGeometry:()=>Kr,Spherical:()=>hS,SphericalHarmonics3:()=>qp,SplineCurve:()=>Dp,SpotLight:()=>G1,SpotLightHelper:()=>vS,Sprite:()=>zu,SpriteMaterial:()=>el,SrcAlphaFactor:()=>Qd,SrcAlphaSaturateFactor:()=>Jg,SrcColorFactor:()=>Wg,StaticCopyUsage:()=>SM,StaticDrawUsage:()=>Lu,StaticReadUsage:()=>MM,StereoCamera:()=>kw,StreamCopyUsage:()=>TM,StreamDrawUsage:()=>_M,StreamReadUsage:()=>wM,StringKeyframeTrack:()=>Dn,SubtractEquation:()=>zg,SubtractiveBlending:()=>Bd,TOUCH:()=>G_,TangentSpaceNormalMap:()=>Na,TetrahedronGeometry:()=>m1,Texture:()=>Ti,TextureLoader:()=>Iw,TextureSource:()=>ca,TextureUtils:()=>HS,Timer:()=>Q1,TimestampQuery:()=>RM,TorusGeometry:()=>Vu,TorusKnotGeometry:()=>y1,Triangle:()=>Vo,TriangleFanDrawMode:()=>Q_,TriangleStripDrawMode:()=>K_,TrianglesDrawMode:()=>Z_,TubeGeometry:()=>_1,UVMapping:()=>wu,Uint16BufferAttribute:()=>wp,Uint32BufferAttribute:()=>Sp,Uint8BufferAttribute:()=>mb,Uint8ClampedBufferAttribute:()=>gb,Uniform:()=>sS,UniformsGroup:()=>lS,UniformsLib:()=>Be,UniformsUtils:()=>E1,UnsignedByteType:()=>sr,UnsignedInt101111Type:()=>dp,UnsignedInt248Type:()=>Rn,UnsignedInt5999Type:()=>hp,UnsignedIntType:()=>Cr,UnsignedShort4444Type:()=>Eu,UnsignedShort5551Type:()=>Tu,UnsignedShortType:()=>Es,VSMShadowMap:()=>ys,Vector2:()=>re,Vector3:()=>R,Vector4:()=>zt,VectorKeyframeTrack:()=>Wp,VideoFrameTexture:()=>zb,VideoTexture:()=>Ov,WebGL3DRenderTarget:()=>ab,WebGLArrayRenderTarget:()=>rb,WebGLCoordinateSystem:()=>xr,WebGLCubeRenderTarget:()=>Zu,WebGLRenderTarget:()=>Zi,WebGLRenderer:()=>rl,WebGLUtils:()=>yy,WebGPUCoordinateSystem:()=>Cn,WebXRController:()=>Lc,WireframeGeometry:()=>b1,WrapAroundEnding:()=>Bo,ZeroCurvatureEnding:()=>wn,ZeroFactor:()=>Gg,ZeroSlopeEnding:()=>Sn,ZeroStencilOp:()=>sM,createCanvasElement:()=>vv,error:()=>Qe,getConsoleFunction:()=>UM,log:()=>Go,setConsoleFunction:()=>FM,warn:()=>Oe,warnOnce:()=>Vi});function NM(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function $m(e,t){let i=e.length;for(e.push(t);i>0;){let r=i-1>>1;if(e[r]<=t)break;e[i]=e[r],i=r}e[i]=t}function Ym(e){let t=e[0],i=e.pop(),r=e.length;if(r===0)return t;let a=0,n;for(;(n=2*a+1)<r&&(n+1<r&&e[n+1]<e[n]&&n++,!(e[n]>=i));)e[a]=e[n],a=n;return e[a]=i,t}function xs(e,t){return new mv[e](t)}function gv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ho(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function vv(){let e=Ho("canvas");return e.style.display="block",e}function FM(e){Za=e}function UM(){return Za}function Go(...e){let t="THREE."+e.shift();Za?Za("log",t,...e):console.log(t,...e)}function yv(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Oe(...e){e=yv(e);let t="THREE."+e.shift();if(Za)Za("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Qe(...e){e=yv(e);let t="THREE."+e.shift();if(Za)Za("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Vi(...e){let t=e.join(" ");t in Jm||(Jm[t]=!0,Oe(...e))}function DM(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function Lr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ki[e&255]+ki[e>>8&255]+ki[e>>16&255]+ki[e>>24&255]+"-"+ki[t&255]+ki[t>>8&255]+"-"+ki[t>>16&15|64]+ki[t>>24&255]+"-"+ki[i&63|128]+ki[i>>8&255]+"-"+ki[i>>16&255]+ki[i>>24&255]+ki[r&255]+ki[r>>8&255]+ki[r>>16&255]+ki[r>>24&255]).toLowerCase()}function ht(e,t,i){return Math.max(t,Math.min(i,e))}function xp(e,t){return(e%t+t)%t}function zM(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function BM(e,t,i){return e!==t?(i-e)/(t-e):0}function Io(e,t,i){return(1-i)*e+i*t}function kM(e,t,i,r){return Io(e,t,1-Math.exp(-i*r))}function HM(e,t=1){return t-Math.abs(xp(e,t*2)-t)}function GM(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function VM(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function WM(e,t){return e+Math.floor(Math.random()*(t-e+1))}function jM(e,t){return e+Math.random()*(t-e)}function qM(e){return e*(.5-Math.random())}function XM(e){e!==void 0&&(Zm=e);let t=Zm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $M(e){return e*Tn}function YM(e){return e*Ts}function JM(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function ZM(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function yu(e){return Math.pow(2,Math.floor(Math.log2(e)))}function KM(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),c=n((t+r)/2),u=s((t+r)/2),h=n((t-r)/2),d=s((t-r)/2),p=n((r-t)/2),m=s((r-t)/2);switch(a){case"XYX":e.set(o*u,l*h,l*d,o*c);break;case"YZY":e.set(l*d,o*u,l*h,o*c);break;case"ZXZ":e.set(l*h,l*d,o*u,o*c);break;case"XZX":e.set(o*u,l*m,l*p,o*c);break;case"YXY":e.set(l*p,o*u,l*m,o*c);break;case"ZYZ":e.set(l*m,l*p,o*u,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Iu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _p(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Iu(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Mp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Iu(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function QM(){let e={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===jt&&(a.r=La(a.r),a.g=La(a.g),a.b=La(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===jt&&(a.r=ws(a.r),a.g=ws(a.g),a.b=ws(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ra?ko:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Fa]:{primaries:t,whitePoint:r,transfer:ko,toXYZ:Qm,fromXYZ:e0,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:nr},outputColorSpaceConfig:{drawingBufferColorSpace:nr}},[nr]:{primaries:t,whitePoint:r,transfer:jt,toXYZ:Qm,fromXYZ:e0,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:nr}}}),e}function La(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ws(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function ed(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?xv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}function nd(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function pd(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){pn.fromArray(e,n);let o=a.x*Math.abs(pn.x)+a.y*Math.abs(pn.y)+a.z*Math.abs(pn.z),l=t.dot(pn),c=i.dot(pn),u=r.dot(pn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function c0(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Lr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}function Gl(e,t,i,r,a,n){cs.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(go.x=n*cs.x-a*cs.y,go.y=a*cs.x+n*cs.y):go.copy(cs),e.copy(t),e.x+=go.x,e.y+=go.y,e.applyMatrix4(Cv)}function Eb(e,t,i,r,a,n,s,o){let l;if(t.side===yi?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===da,o),l===null)return null;ec.copy(o),ec.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(ec);return c<i.near||c>i.far?null:{distance:c,point:ec.clone(),object:e}}function tc(e,t,i,r,a,n,s,o,l,c){e.getVertexAttribute("position",o,Xl),e.getVertexAttribute("position",l,$l),e.getVertexAttribute("position",c,Yl);let u=Eb(e,t,i,r,Xl,$l,Yl,y0);if(u){let h=new R;Vo.getBarycoord(y0,Xl,$l,Yl,h),a&&(e.getVertexAttribute("uv",o,Jl),e.getVertexAttribute("uv",l,Zl),e.getVertexAttribute("uv",c,Kl),u.uv=new re().addScaledVector(Jl,h.x).addScaledVector(Zl,h.y).addScaledVector(Kl,h.z)),n&&(e.getVertexAttribute("uv1",o,Jl),e.getVertexAttribute("uv1",l,Zl),e.getVertexAttribute("uv1",c,Kl),u.uv1=new re().addScaledVector(Jl,h.x).addScaledVector(Zl,h.y).addScaledVector(Kl,h.z)),s&&(e.getVertexAttribute("normal",o,m0),e.getVertexAttribute("normal",l,g0),e.getVertexAttribute("normal",c,v0),u.normal=new R().addScaledVector(m0,h.x).addScaledVector(g0,h.y).addScaledVector(v0,h.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};Vo.getNormal(Xl,$l,Yl,d.normal),u.face=d,u.barycoord=h}return u}function Cb(e,t){return e-t}function Pb(e,t){return e.z-t.z}function Lb(e,t){return t.z-e.z}function Ob(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function na(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}function lc(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(xu.fromBufferAttribute(o,a),_u.fromBufferAttribute(o,n),i.distanceSqToSegment(xu,_u,Sd,P0)>r)return;Sd.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Sd);if(!(l<t.near||l>t.far))return{distance:l,point:P0.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}function F0(e,t,i,r,a,n,s){let o=Wd.distanceSqToPoint(e);if(o<i){let l=new R;Wd.closestPointToPoint(e,l),l.applyMatrix4(r);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function Lp(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,u,h){let d=(s-n)/c-(o-n)/(c+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+h)+(l-o)/h;d*=u,p*=u,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}function O0(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Vb(e,t){let i=1-e;return i*i*t}function Wb(e,t){return 2*(1-e)*e*t}function jb(e,t){return e*e*t}function No(e,t,i,r){return Vb(e,t)+Wb(e,i)+jb(e,r)}function qb(e,t){let i=1-e;return i*i*i*t}function Xb(e,t){let i=1-e;return 3*i*i*e*t}function $b(e,t){return 3*(1-e)*e*e*t}function Yb(e,t){return e*e*e*t}function Fo(e,t,i,r,a){return qb(e,t)+Xb(e,i)+$b(e,r)+Yb(e,a)}function Jb(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Kv(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,c;if(r&&(n=tw(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let u=o,h=l;for(let d=i;d<a;d+=i){let p=e[d],m=e[d+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return qo(n,s,i,o,l,c,0),s}function Kv(e,t,i,r,a){let n;if(a===dw(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=z0(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=z0(s/r|0,e[s],e[s+1],n);return n&&As(n,n.next)&&($o(n),n=n.next),n}function In(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(As(i,i.next)||si(i.prev,i,i.next)===0)){if($o(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function qo(e,t,i,r,a,n,s){if(!e)return;!s&&n&&sw(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(n?Kb(e,r,a,n):Zb(e)){t.push(l.i,e.i,c.i),$o(e),e=c.next,o=c.next;continue}if(e=c,e===o){s?s===1?(e=Qb(In(e),t),qo(e,t,i,r,a,n,2)):s===2&&ew(e,t,i,r,a,n):qo(In(e),t,i,r,a,n,1);break}}}function Zb(e){let t=e.prev,i=e,r=e.next;if(si(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,c=r.y,u=Math.min(a,n,s),h=Math.min(o,l,c),d=Math.max(a,n,s),p=Math.max(o,l,c),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=p&&So(a,o,n,l,s,c,m.x,m.y)&&si(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Kb(e,t,i,r){let a=e.prev,n=e,s=e.next;if(si(a,n,s)>=0)return!1;let o=a.x,l=n.x,c=s.x,u=a.y,h=n.y,d=s.y,p=Math.min(o,l,c),m=Math.min(u,h,d),y=Math.max(o,l,c),g=Math.max(u,h,d),v=jd(p,m,t,i,r),x=jd(y,g,t,i,r),_=e.prevZ,M=e.nextZ;for(;_&&_.z>=v&&M&&M.z<=x;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=g&&_!==a&&_!==s&&So(o,u,l,h,c,d,_.x,_.y)&&si(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=g&&M!==a&&M!==s&&So(o,u,l,h,c,d,M.x,M.y)&&si(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=v;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=g&&_!==a&&_!==s&&So(o,u,l,h,c,d,_.x,_.y)&&si(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=g&&M!==a&&M!==s&&So(o,u,l,h,c,d,M.x,M.y)&&si(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qb(e,t){let i=e;do{let r=i.prev,a=i.next.next;!As(r,a)&&e1(r,i,i.next,a)&&Xo(r,a)&&Xo(a,r)&&(t.push(r.i,i.i,a.i),$o(i),$o(i.next),i=e=a),i=i.next}while(i!==e);return In(i)}function ew(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&cw(s,o)){let l=t1(s,o);s=In(s,s.next),l=In(l,l.next),qo(s,t,i,r,a,n,0),qo(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function tw(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,c=Kv(e,o,l,r,!1);c===c.next&&(c.steiner=!0),a.push(lw(c))}a.sort(iw);for(let n=0;n<a.length;n++)i=rw(a[n],i);return i}function iw(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function rw(e,t){let i=aw(e,t);if(!i)return t;let r=t1(i,e);return In(r,r.next),In(i,i.next)}function aw(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(As(e,i))return i;do{if(As(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let h=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(h<=r&&h>n&&(n=h,s=i.x<i.next.x?i:i.next,h===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Qv(a<c?r:n,a,l,c,a<c?n:r,a,i.x,i.y)){let h=Math.abs(a-i.y)/(r-i.x);Xo(i,e)&&(h<u||h===u&&(i.x>s.x||i.x===s.x&&nw(s,i)))&&(s=i,u=h)}i=i.next}while(i!==o);return s}function nw(e,t){return si(e.prev,e,t.prev)<0&&si(t.next,e,e.next)<0}function sw(e,t,i,r){let a=e;do a.z===0&&(a.z=jd(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,ow(a)}function ow(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let c=0;c<i&&(o++,s=s.nextZ,!!s);c++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function jd(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function lw(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Qv(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function So(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&Qv(e,t,i,r,a,n,s,o)}function cw(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!uw(e,t)&&(Xo(e,t)&&Xo(t,e)&&hw(e,t)&&(si(e.prev,e,t.prev)||si(e,t.prev,t))||As(e,t)&&si(e.prev,e,e.next)>0&&si(t.prev,t,t.next)>0)}function si(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function As(e,t){return e.x===t.x&&e.y===t.y}function e1(e,t,i,r){let a=mc(si(e,t,i)),n=mc(si(e,t,r)),s=mc(si(i,r,e)),o=mc(si(i,r,t));return!!(a!==n&&s!==o||a===0&&fc(e,i,t)||n===0&&fc(e,r,t)||s===0&&fc(i,e,r)||o===0&&fc(i,t,r))}function fc(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function mc(e){return e>0?1:e<0?-1:0}function uw(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&e1(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Xo(e,t){return si(e.prev,e,e.next)<0?si(e,t,e.next)>=0&&si(e,e.prev,t)>=0:si(e,t,e.prev)<0||si(e,e.next,t)<0}function hw(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function t1(e,t){let i=qd(e.i,e.x,e.y),r=qd(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function z0(e,t,i,r){let a=qd(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function $o(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function qd(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dw(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function B0(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function k0(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}function mw(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}function gw(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}function H0(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}function Rs(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(V0(a))a.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(V0(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Yi(e){let t={};for(let i=0;i<e.length;i++){let r=Rs(e[i]);for(let a in r)t[a]=r[a]}return t}function V0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vw(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function S1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Rt.workingColorSpace}function jr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function _s(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function N1(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function Xd(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let o=i[n]*t;for(let l=0;l!==t;++l)a[s++]=e[o+l]}return a}function F1(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push(...s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}function _w(e,t,i,r,a=30){let n=e.clone();n.name=t;let s=[];for(let l=0;l<n.tracks.length;++l){let c=n.tracks[l],u=c.getValueSize(),h=[],d=[];for(let p=0;p<c.times.length;++p){let m=c.times[p]*a;if(!(m<i||m>=r)){h.push(c.times[p]);for(let y=0;y<u;++y)d.push(c.values[p*u+y])}}h.length!==0&&(c.times=jr(h,c.times.constructor),c.values=jr(d,c.values.constructor),s.push(c))}n.tracks=s;let o=1/0;for(let l=0;l<n.tracks.length;++l)o>n.tracks[l].times[0]&&(o=n.tracks[l].times[0]);for(let l=0;l<n.tracks.length;++l)n.tracks[l].shift(-1*o);return n.resetDuration(),n}function Mw(e,t=0,i=e,r=30){r<=0&&(r=30);let a=i.tracks.length,n=t/r;for(let s=0;s<a;++s){let o=i.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=e.tracks.find(function(v){return v.name===o.name&&v.ValueTypeName===l});if(c===void 0)continue;let u=0,h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let m=o.times.length-1,y;if(n<=o.times[0]){let v=u,x=h-u;y=o.values.slice(v,x)}else if(n>=o.times[m]){let v=m*h+u,x=v+h-u;y=o.values.slice(v,x)}else{let v=o.createInterpolant();v.evaluate(n),y=v.resultBuffer.slice()}l==="quaternion"&&new wi().fromArray(y).normalize().conjugate().toArray(y);let g=c.times.length;for(let v=0;v<g;++v)if(l==="quaternion")for(let x=0;x<p;x+=4){let _=v*p+x;wi.multiplyQuaternionsFlat(c.values,_,y,0,c.values,_)}else{let x=v*p+d,_=p-d*2;for(let M=0;M<_;++M)c.values[x+M]-=y[M]}}return e.blendMode=mp,e}function z1(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function ww(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Sw(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=z1(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=ww(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}function W0(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function j0(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function Ew(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wu;case"vector":case"vector2":case"vector3":case"vector4":return Wp;case"color":return Vp;case"quaternion":return ju;case"bool":case"boolean":return Un;case"string":return Dn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Tw(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ew(e.type);if(e.times===void 0){let r=[],a=[];F1(e.keys,r,a,"value"),e.times=r,e.values=a}let i;return t.parse!==void 0?i=t.parse(e):i=new t(e.name,e.times,e.values,e.interpolation),_s(e.settings)&&(i.settings={inTangents:jr(e.settings.inTangents,Float32Array),outTangents:jr(e.settings.outTangents,Float32Array)}),i}function q0(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Hw(){this._document.hidden===!1&&this.reset()}function ag(e,t){return e.distance-t.distance}function Yd(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Yd(n[s],t,i,!0)}}function ny(e){let t=[];e.isBone===!0&&t.push(e);for(let i=0;i<e.children.length;i++)t.push(...ny(e.children[i]));return t}function fi(e,t,i,r,a,n,s){wc.set(a,n,s).unproject(r);let o=t[e];if(o!==void 0){let l=i.getAttribute("position");for(let c=0,u=o.length;c<u;c++)l.setXYZ(o[c],wc.x,wc.y,wc.z)}}function NS(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(r[l]=1024>>-c-14,r[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(r[l]=c+15<<10,r[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,n[l]=c|u}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function FS(e){Math.abs(e)>65504&&Oe("DataUtils.toHalfFloat(): Value out of range."),e=ht(e,-65504,65504),Ca.floatView[0]=e;let t=Ca.uint32View[0],i=t>>23&511;return Ca.baseTable[i]+((t&8388607)>>Ca.shiftTable[i])}function US(e){let t=e>>10;return Ca.uint32View[0]=Ca.mantissaTable[Ca.offsetTable[t]+(e&1023)]+Ca.exponentTable[t],Ca.floatView[0]}function OS(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function zS(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function BS(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function Jd(e,t,i,r){let a=kS(r);switch(i){case pp:return e*t;case Au:return e*t/a.components*a.byteLength;case Ko:return e*t/a.components*a.byteLength;case Ja:return e*t*2/a.components*a.byteLength;case Ru:return e*t*2/a.components*a.byteLength;case fp:return e*t*3/a.components*a.byteLength;case Ni:return e*t*4/a.components*a.byteLength;case Cu:return e*t*4/a.components*a.byteLength;case Ro:case Co:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Po:case Lo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(e,16)*Math.max(t,8)/4;case Hc:case Vc:return Math.max(e,8)*Math.max(t,8)/2;case jc:case qc:case $c:case Yc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xc:case Do:case Jc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case eu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case iu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ru:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case au:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case su:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case lu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case cu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case uu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case hu:case du:case pu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fu:case mu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oo:case gu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function kS(e){switch(e){case sr:case cp:return{byteLength:1,components:1};case Es:case up:case Yr:return{byteLength:2,components:1};case Eu:case Tu:return{byteLength:2,components:4};case Cr:case Su:case Ii:return{byteLength:4,components:1};case hp:case dp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}function sy(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function GS(e){let t=new WeakMap;function i(l,c){let u=l.array,h=l.usage,d=u.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=e.HALF_FLOAT;else if(u instanceof Uint16Array)m=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=e.SHORT;else if(u instanceof Uint32Array)m=e.UNSIGNED_INT;else if(u instanceof Int32Array)m=e.INT;else if(u instanceof Int8Array)m=e.BYTE;else if(u instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,c,u){let h=c.array,d=c.updateRanges;if(e.bindBuffer(u,l),d.length===0)e.bufferSubData(u,0,h);else{d.sort(a);let p=0;for(let m=1;m<d.length;m++){let y=d[p],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];e.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,i(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,c),u.version=l.version}}return{get:n,remove:s,update:o}}function bu(e,t,i){return new Zu(e,{minFilter:$r,generateMipmaps:t,type:Yr,colorSpace:Fa,depthBuffer:i})}function Fs(e,t,i){return new It({name:e,uniforms:t,vertexShader:St.cube_vert,fragmentShader:i,side:yi,blending:En,depthTest:!1,depthWrite:!1})}function pg(e){return Fs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fg(e){return Fs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function E2(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function A2(e,t,i,r,a,n){let s=new Q(0),o=a===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,m=null;function y(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let f=w.mapping;(f===Xr||f===Ia||f===Ms||f===bs)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(S):w=t.get(w)}return w}function g(S){let w=S.background,f=p.get(S);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(S,f));let b=S.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==b){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new S2(e)),f.renderTarget=m.fromTexture(w,b,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function v(S){let w=!1,f=y(S);f===null?_(s,o):f&&f.isColor&&(_(f,1),w=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(S,w){let f=y(w);f&&f.isCubeTexture?(c===void 0&&(c=new Et(new cr(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Rs(qr.backgroundCube.uniforms),vertexShader:qr.backgroundCube.vertexShader,fragmentShader:qr.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T2.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ly),c.material.toneMapped=Rt.getTransfer(f.colorSpace)!==jt,(u!==f||h!==f.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=f,h=f.version,d=e.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Et(new Oi(2,2),new It({name:"BackgroundMaterial",uniforms:Rs(qr.background.uniforms),vertexShader:qr.background.vertexShader,fragmentShader:qr.background.fragmentShader,side:da,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(f.colorSpace)!==jt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||h!==f.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,u=f,h=f.version,d=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,w){S.getRGB(Tc,S1(e)),i.buffers.color.setClear(Tc.r,Tc.g,Tc.b,w,n)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return s},setClearColor:function(S,w=1){s.set(S),o=w,_(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(s,o)},render:v,addToRenderList:x,dispose:M}}function R2(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(L,U,I,z,F){let J=!1,H=h(L,z,I,U);n!==H&&(n=H,c(n.object)),J=p(L,z,I,F),J&&m(L,z,I,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,M(L,U,I,z),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function u(L){return e.deleteVertexArray(L)}function h(L,U,I,z){let F=z.wireframe===!0,J=r[U.id];J===void 0&&(J={},r[U.id]=J);let H=L.isInstancedMesh===!0?L.id:0,ie=J[H];ie===void 0&&(ie={},J[H]=ie);let j=ie[I.id];j===void 0&&(j={},ie[I.id]=j);let Y=j[F];return Y===void 0&&(Y=d(l()),j[F]=Y),Y}function d(L){let U=[],I=[],z=[];for(let F=0;F<i;F++)U[F]=0,I[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:z,object:L,attributes:{},index:null}}function p(L,U,I,z){let F=n.attributes,J=U.attributes,H=0,ie=I.getAttributes();for(let j in ie)if(ie[j].location>=0){let Y=F[j],fe=J[j];if(fe===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(fe=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(fe=L.instanceColor)),Y===void 0||Y.attribute!==fe||fe&&Y.data!==fe.data)return!0;H++}return n.attributesNum!==H||n.index!==z}function m(L,U,I,z){let F={},J=U.attributes,H=0,ie=I.getAttributes();for(let j in ie)if(ie[j].location>=0){let Y=J[j];Y===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor));let fe={};fe.attribute=Y,Y&&Y.data&&(fe.data=Y.data),F[j]=fe,H++}n.attributes=F,n.attributesNum=H,n.index=z}function y(){let L=n.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function g(L){v(L,0)}function v(L,U){let I=n.newAttributes,z=n.enabledAttributes,F=n.attributeDivisors;I[L]=1,z[L]===0&&(e.enableVertexAttribArray(L),z[L]=1),F[L]!==U&&(e.vertexAttribDivisor(L,U),F[L]=U)}function x(){let L=n.newAttributes,U=n.enabledAttributes;for(let I=0,z=U.length;I<z;I++)U[I]!==L[I]&&(e.disableVertexAttribArray(I),U[I]=0)}function _(L,U,I,z,F,J,H){H===!0?e.vertexAttribIPointer(L,U,I,F,J):e.vertexAttribPointer(L,U,I,z,F,J)}function M(L,U,I,z){y();let F=z.attributes,J=I.getAttributes(),H=U.defaultAttributeValues;for(let ie in J){let j=J[ie];if(j.location>=0){let Y=F[ie];if(Y===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let fe=Y.normalized,Ee=Y.itemSize,K=t.get(Y);if(K===void 0)continue;let le=K.buffer,Te=K.type,Re=K.bytesPerElement,me=Te===e.INT||Te===e.UNSIGNED_INT||Y.gpuType===Su;if(Y.isInterleavedBufferAttribute){let V=Y.data,qe=V.isInterleavedBuffer===!0?V.stride:V.itemSize,ct=Y.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let Ge=0;Ge<j.locationSize;Ge++)v(j.location+Ge,V.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ge=0;Ge<j.locationSize;Ge++)g(j.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,le);for(let Ge=0;Ge<j.locationSize;Ge++)_(j.location+Ge,Ee/j.locationSize,Te,fe,qe*Re,(ct+Ee/j.locationSize*Ge)*Re,me)}else{if(Y.isInstancedBufferAttribute){for(let V=0;V<j.locationSize;V++)v(j.location+V,Y.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let V=0;V<j.locationSize;V++)g(j.location+V);e.bindBuffer(e.ARRAY_BUFFER,le);for(let V=0;V<j.locationSize;V++)_(j.location+V,Ee/j.locationSize,Te,fe,Ee*Re,Ee/j.locationSize*V*Re,me)}}else if(H!==void 0){let fe=H[ie];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(j.location,fe);break;case 3:e.vertexAttrib3fv(j.location,fe);break;case 4:e.vertexAttrib4fv(j.location,fe);break;default:e.vertexAttrib1fv(j.location,fe)}}}}x()}function S(){A();for(let L in r){let U=r[L];for(let I in U){let z=U[I];for(let F in z){let J=z[F];for(let H in J)u(J[H].object),delete J[H];delete z[F]}}delete r[L]}}function w(L){if(r[L.id]===void 0)return;let U=r[L.id];for(let I in U){let z=U[I];for(let F in z){let J=z[F];for(let H in J)u(J[H].object),delete J[H];delete z[F]}}delete r[L.id]}function f(L){for(let U in r){let I=r[U];for(let z in I){let F=I[z];if(F[L.id]===void 0)continue;let J=F[L.id];for(let H in J)u(J[H].object),delete J[H];delete F[L.id]}}}function b(L){for(let U in r){let I=r[U],z=L.isInstancedMesh===!0?L.id:0,F=I[z];if(F!==void 0){for(let J in F){let H=F[J];for(let ie in H)u(H[ie].object),delete H[ie];delete F[J]}delete I[z],Object.keys(I).length===0&&delete r[U]}}}function A(){P(),s=!0,n!==a&&(n=a,c(n.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function C2(e,t,i){let r;function a(l){r=l}function n(l,c){e.drawArrays(r,l,c),i.update(c,r,1)}function s(l,c,u){u!==0&&(e.drawArraysInstanced(r,l,c,u),i.update(c,r,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];i.update(h,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function P2(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(f){return!(f!==Ni&&r.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let b=f===Yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==sr&&f!==Ii&&!b&&r.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&h===!1;i.reversedDepthBuffer===!0&&h===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&h===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:w}}function L2(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Wr,o=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||r!==0||a;return a=d,r=h.length,p},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(h,d){i=u(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,v=e.get(h);if(!a||m===null||m.length===0||n&&!g)n?u(null):c();else{let x=n?0:r,_=x*4,M=v.clippingState||null;l.value=M,M=u(m,d,_,p);for(let S=0;S!==_;++S)M[S]=i[S];v.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(h,d,p,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let v=p+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<v)&&(g=new Float32Array(v));for(let _=0,M=p;_!==y;++_,M+=4)s.copy(h[_]).applyMatrix4(x,o),s.normal.toArray(g,M),g[M+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function O2(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z2(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function B2(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function k2(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,p=!1){return d==null?null:p?s(d):n(d)}function n(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ms||p===bs)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Zu(m.height);return y.fromEquirectangularTexture(e,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Ms||p===bs,y=p===Xr||p===Ia;if(m||y){let g=i.get(d),v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return r===null&&(r=new Zd(e)),g=m?r.fromEquirectangular(d,g):r.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||y&&x&&l(x)?(r===null&&(r=new Zd(e)),g=m?r.fromEquirectangular(d):r.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===Ms?d.mapping=Xr:p===bs&&(d.mapping=Ia),d}function l(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=i.get(p);m!==void 0&&(i.delete(p),m.dispose())}function h(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:h}}function H2(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Vi("WebGLRenderer: "+r+" extension not supported."),a}}}function G2(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(m=>delete a[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete a[m.id],s.unregister(m);let y=n.get(m);y&&(t.remove(y),n.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,i.memory.geometries--}function c(m,y){return a[y.id]!==void 0||(y.addEventListener("dispose",o),a[y.id]=new WeakRef(y),s.register(y,y.id,y),i.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)t.update(y[g],e.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let x=y!==null?y.count:g.count-1,_=g.count>=65535?Sp:wp,M=new _(Math.ceil(x/3)*6,1),S=M.array;if(y!==null){let f=y.array;v=y.version;for(let b=0,A=0;b<x;b+=3){let P=f[b+0],L=f[b+1],U=f[b+2];S[A++]=P,S[A++]=L,S[A++]=L,S[A++]=U,S[A++]=U,S[A++]=P}}else{v=g.version;for(let f=0,b=0;f<x;f+=3){let A=f+0,P=f+1,L=f+2;S[b++]=A,S[b++]=P,S[b++]=P,S[b++]=L,S[b++]=L,S[b++]=A}}M.version=v;let w=n.get(m);w&&t.remove(w),n.set(m,M)}function d(m){let y=n.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return n.get(m)}function p(){for(let m in a){let y=a[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function V2(e,t,i){let r;function a(h){r=h}let n,s;function o(h){n=h.type,s=h.bytesPerElement}function l(h,d){e.drawElements(r,d,n,h*s),i.update(d,r,1)}function c(h,d,p){p!==0&&(e.drawElementsInstanced(r,d,n,h*s,p),i.update(d,r,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,n,h,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y];i.update(m,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function W2(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Qe("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function j2(e,t,i){let r=new WeakMap,a=new zt;function n(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=r.get(o);if(d===void 0||d.count!==h){let p=function(){b.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;m===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let S=o.attributes.position.count*M,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let f=new Float32Array(S*w*4*h),b=new Nu(f,S,w,h);b.type=Ii,b.needsUpdate=!0;let A=M*4;for(let P=0;P<h;P++){let L=v[P],U=x[P],I=_[P],z=S*w*4*P;for(let F=0;F<L.count;F++){let J=F*A;m===!0&&(a.fromBufferAttribute(L,F),f[z+J+0]=a.x,f[z+J+1]=a.y,f[z+J+2]=a.z,f[z+J+3]=0),y===!0&&(a.fromBufferAttribute(U,F),f[z+J+4]=a.x,f[z+J+5]=a.y,f[z+J+6]=a.z,f[z+J+7]=0),g===!0&&(a.fromBufferAttribute(I,F),f[z+J+8]=a.x,f[z+J+9]=a.y,f[z+J+10]=a.z,f[z+J+11]=I.itemSize===4?a.w:1)}}d={count:h,texture:b,size:new re(S,w)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function q2(e,t,i,r,a){let n=new WeakMap;function s(c){let u=a.render.frame,h=c.geometry,d=t.get(c,h);if(n.get(d)!==u&&(t.update(d),n.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==u&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==u&&(p.update(),n.set(p,u))}return d}function o(){n=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),r.releaseStatesOfObject(u),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:s,dispose:o}}function $2(e,t,i,r,a,n){let s=new Zi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ze;u.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Se([0,2,0,0,2,0],2));let h=new zp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Et(u,h),p=new $u(-1,1,1,-1,0,1),m=null,y=null,g=!1,v,x=null,_=[],M=!1,S=performance.now();this.setSize=function(w,f){s.setSize(w,f),o!==null&&o.setSize(w,f),l!==null&&l.setSize(w,f);for(let b=0;b<_.length;b++){let A=_[b];A.setSize&&A.setSize(w,f)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let f=s.width,b=s.height;_.length>0&&o===null&&(o=new Zi(f,b,{type:Yr,depthBuffer:!1,stencilBuffer:!1}),l=new Zi(f,b,{type:Yr,depthBuffer:!1,stencilBuffer:!1}));let A=a===!0&&_.some(P=>P.needsDepthTexture===!0);A!==(s.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ln(f,b),n===!0&&(c.format=la,c.type=Rn)),s.dispose(),s.depthTexture=A?c:null,s.resolveDepthBuffer=A,s.storeMultisampledDepthBuffer=A);for(let P=0;P<_.length;P++){let L=_[P];L.setSize&&L.setSize(f,b),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,f){if(g||w.toneMapping===ha&&_.length===0)return!1;if(x=f,f!==null){let b=f.width,A=f.height;(s.width!==b||s.height!==A)&&this.setSize(b,A)}return M===!1&&w.setRenderTarget(s),v=w.toneMapping,w.toneMapping=ha,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=v,g=!0;let f=performance.now(),b=(f-S)/1e3;S=f;let A=s,P=o;for(let L=0;L<_.length;L++){let U=_[L];U.enabled!==!1&&(U.render(w,P,A,b),U.needsSwap!==!1&&(A=P,P=P===o?l:o))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,h.defines={},Rt.getTransfer(m)===jt&&(h.defines.SRGB_TRANSFER="");let L=X2[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(x),w.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Us(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=vg[a];if(n===void 0&&(n=new Float32Array(a),vg[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Si(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ei(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Ku(e,t){let i=yg[t];i===void 0&&(i=new Int32Array(t),yg[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Y2(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function J2(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Si(i,t))return;e.uniform2fv(this.addr,t),Ei(i,t)}}function Z2(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Si(i,t))return;e.uniform3fv(this.addr,t),Ei(i,t)}}function K2(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Si(i,t))return;e.uniform4fv(this.addr,t),Ei(i,t)}}function Q2(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Si(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ei(i,t)}else{if(Si(i,r))return;Mg.set(r),e.uniformMatrix2fv(this.addr,!1,Mg),Ei(i,r)}}function eA(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Si(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ei(i,t)}else{if(Si(i,r))return;_g.set(r),e.uniformMatrix3fv(this.addr,!1,_g),Ei(i,r)}}function tA(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Si(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ei(i,t)}else{if(Si(i,r))return;xg.set(r),e.uniformMatrix4fv(this.addr,!1,xg),Ei(i,r)}}function iA(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function rA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Si(i,t))return;e.uniform2iv(this.addr,t),Ei(i,t)}}function aA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Si(i,t))return;e.uniform3iv(this.addr,t),Ei(i,t)}}function nA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Si(i,t))return;e.uniform4iv(this.addr,t),Ei(i,t)}}function sA(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function oA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Si(i,t))return;e.uniform2uiv(this.addr,t),Ei(i,t)}}function lA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Si(i,t))return;e.uniform3uiv(this.addr,t),Ei(i,t)}}function cA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Si(i,t))return;e.uniform4uiv(this.addr,t),Ei(i,t)}}function Qu(e){return e.version===0&&(e.compareFunction=yp,e.needsUpdate=!0),e}function uA(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Qu(py):n=dy,i.setTexture2D(t||n,a)}function hA(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||gy,a)}function dA(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Qu(fy):n=vy,i.setTextureCube(t||n,a)}function pA(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||my,a)}function fA(e){switch(e){case 5126:return Y2;case 35664:return J2;case 35665:return Z2;case 35666:return K2;case 35674:return Q2;case 35675:return eA;case 35676:return tA;case 5124:case 35670:return iA;case 35667:case 35671:return rA;case 35668:case 35672:return aA;case 35669:case 35673:return nA;case 5125:return sA;case 36294:return oA;case 36295:return lA;case 36296:return cA;case 35678:case 36198:case 36298:case 36306:case 35682:return uA;case 35679:case 36299:case 36307:return hA;case 35680:case 36300:case 36308:case 36293:return dA;case 36289:case 36303:case 36311:case 36292:return pA}}function mA(e,t){e.uniform1fv(this.addr,t)}function gA(e,t){let i=Us(t,this.size,2);e.uniform2fv(this.addr,i)}function vA(e,t){let i=Us(t,this.size,3);e.uniform3fv(this.addr,i)}function yA(e,t){let i=Us(t,this.size,4);e.uniform4fv(this.addr,i)}function xA(e,t){let i=Us(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function _A(e,t){let i=Us(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function MA(e,t){let i=Us(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function bA(e,t){e.uniform1iv(this.addr,t)}function wA(e,t){e.uniform2iv(this.addr,t)}function SA(e,t){e.uniform3iv(this.addr,t)}function EA(e,t){e.uniform4iv(this.addr,t)}function TA(e,t){e.uniform1uiv(this.addr,t)}function AA(e,t){e.uniform2uiv(this.addr,t)}function RA(e,t){e.uniform3uiv(this.addr,t)}function CA(e,t){e.uniform4uiv(this.addr,t)}function PA(e,t,i){let r=this.cache,a=t.length,n=Ku(i,a);Si(r,n)||(e.uniform1iv(this.addr,n),Ei(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Qu(py):s=dy;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function LA(e,t,i){let r=this.cache,a=t.length,n=Ku(i,a);Si(r,n)||(e.uniform1iv(this.addr,n),Ei(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||gy,n[s])}function IA(e,t,i){let r=this.cache,a=t.length,n=Ku(i,a);Si(r,n)||(e.uniform1iv(this.addr,n),Ei(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Qu(fy):s=vy;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function NA(e,t,i){let r=this.cache,a=t.length,n=Ku(i,a);Si(r,n)||(e.uniform1iv(this.addr,n),Ei(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||my,n[s])}function FA(e){switch(e){case 5126:return mA;case 35664:return gA;case 35665:return vA;case 35666:return yA;case 35674:return xA;case 35675:return _A;case 35676:return MA;case 5124:case 35670:return bA;case 35667:case 35671:return wA;case 35668:case 35672:return SA;case 35669:case 35673:return EA;case 5125:return TA;case 36294:return AA;case 36295:return RA;case 36296:return CA;case 35678:case 36198:case 36298:case 36306:case 35682:return PA;case 35679:case 36299:case 36307:return LA;case 35680:case 36300:case 36308:case 36293:return IA;case 36289:case 36303:case 36311:case 36292:return NA}}function bg(e,t){e.seq.push(t),e.map[t.id]=t}function zA(e,t,i){let r=e.name,a=r.length;for(Dd.lastIndex=0;;){let n=Dd.exec(r),s=Dd.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){bg(i,c===void 0?new UA(o,e,t):new DA(o,e,t));break}else{let u=i.map[o];u===void 0&&(u=new OA(o),bg(i,u)),i=u}}}function wg(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function HA(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function GA(e){Rt._getMatrix(Sg,Rt.workingColorSpace,e);let t=`mat3( ${Sg.elements.map(i=>i.toFixed(4))} )`;switch(Rt.getTransfer(e)){case ko:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Eg(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+HA(e.getShaderSource(t),s)}else return a}function VA(e,t){let i=GA(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function jA(e,t){let i=WA[t];return i===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function qA(){Rt.getLuminanceCoefficients(Ac);let e=Ac.x.toFixed(4),t=Ac.y.toFixed(4),i=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XA(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function $A(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function YA(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Eo(e){return e!==""}function Tg(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ag(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Kd(e){return e.replace(JA,ZA)}function ZA(e,t){let i=St[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kd(i)}function Rg(e){return e.replace(KA,QA)}function QA(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Cg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t3(e){return e3[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function r3(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":i3[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function n3(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":a3[e.combine]||"ENVMAP_BLENDING_NONE"}function s3(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=t3(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r3(i),h=n3(i),d=XA(i),p=$A(n),m=a.createProgram(),y,g,v=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Eo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Eo).join(`
`),g.length>0&&(g+=`
`)):(y=[Cg(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),g=[Cg(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",i.envMap?"#define "+h:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ha?"#define TONE_MAPPING":"",i.toneMapping!==ha?St.tonemapping_pars_fragment:"",i.toneMapping!==ha?jA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,VA("linearToOutputTexel",i.outputColorSpace),qA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Eo).join(`
`)),s=Kd(s),s=Tg(s,i),s=Ag(s,i),o=Kd(o),o=Tg(o,i),o=Ag(o,i),s=Rg(s),o=Rg(o),i.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",i.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+y+s,_=v+g+o,M=wg(a,a.VERTEX_SHADER,x),S=wg(a,a.FRAGMENT_SHADER,_);a.attachShader(m,M),a.attachShader(m,S),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function w(P){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(m)||"",U=a.getShaderInfoLog(M)||"",I=a.getShaderInfoLog(S)||"",z=L.trim(),F=U.trim(),J=I.trim(),H=!0,ie=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,M,S);else{let j=Eg(a,M,"vertex"),Y=Eg(a,S,"fragment");Qe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+j+`
`+Y)}else z!==""?Oe("WebGLProgram: Program Info Log:",z):(F===""||J==="")&&(ie=!1);ie&&(P.diagnostics={runnable:H,programLog:z,vertexShader:{log:F,prefix:y},fragmentShader:{log:J,prefix:g}})}a.deleteShader(M),a.deleteShader(S),f=new Ic(a,m),b=YA(a,m)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(m,BA)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=kA++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}function u3(e){return e===Ja||e===Do||e===Oo}function h3(e,t,i,r,a,n){let s=new Uu,o=new l3,l=new Set,c=[],u=new Map,h=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function m(f,b,A,P,L,U){let I=P.fog,z=L.geometry,F=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,J=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,H=t.get(f.envMap||F,J),ie=d[f.type],j=r.precision;f.precision!==null&&(j=r.getMaxPrecision(f.precision),j!==f.precision&&Oe("WebGLProgram.getParameters:",f.precision,"not supported, using",j,"instead."));let Y=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=Y!==void 0?Y.length:0,Ee=0;z.morphAttributes.position!==void 0&&(Ee=1),z.morphAttributes.normal!==void 0&&(Ee=2),z.morphAttributes.color!==void 0&&(Ee=3);let K,le,Te,Re;if(ie){let ae=qr[ie];K=ae.vertexShader,le=ae.fragmentShader}else{K=f.vertexShader,le=f.fragmentShader;let ae=o.getVertexShaderStage(f),De=o.getFragmentShaderStage(f);o.update(f,ae,De),Te=ae.id,Re=De.id}let me=e.getRenderTarget(),V=e.state.buffers.depth.getReversed(),qe=L.isInstancedMesh===!0,ct=L.isBatchedMesh===!0,Ge=!!f.map,Ct=!!f.matcap,pe=!!H,xe=pe&&H.isPMREMTexture===!0,ne=!!f.aoMap,_e=!!f.lightMap,Ce=!!f.bumpMap&&f.wireframe===!1,Ve=!!f.normalMap,je=!!f.displacementMap,it=!!f.emissiveMap,ot=!!f.metalnessMap,mt=!!f.roughnessMap,O=f.anisotropy>0,qt=f.clearcoat>0,st=f.diffuseRoughness>0,Kt=f.dispersion>0,ge=f.retroreflectivity>0,Nt=f.iridescence>0,et=f.sheen>0,rt=f.transmission>0,Xt=O&&!!f.anisotropyMap,C=qt&&!!f.clearcoatMap,E=qt&&!!f.clearcoatNormalMap,q=qt&&!!f.clearcoatRoughnessMap,ce=st&&!!f.diffuseRoughnessMap,te=Nt&&!!f.iridescenceMap,Pe=Nt&&!!f.iridescenceThicknessMap,Le=et&&!!f.sheenColorMap,k=et&&!!f.sheenRoughnessMap,ue=!!f.specularMap,Ae=!!f.specularColorMap,Ye=!!f.specularIntensityMap,N=rt&&!!f.transmissionMap,de=rt&&!!f.thicknessMap,se=!!f.gradientMap,Me=!!f.alphaMap,ke=f.alphaTest>0,Fe=!!f.alphaHash,D=!!f.extensions,W=ha;f.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(W=e.toneMapping);let ee=xe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,oe={shaderID:ie,shaderType:f.type,shaderName:f.name,vertexShader:K,fragmentShader:le,defines:f.defines,customVertexShaderID:Te,customFragmentShaderID:Re,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:j,batching:ct,batchingColor:ct&&L._colorsTexture!==null,instancing:qe,instancingColor:qe&&L.instanceColor!==null,instancingMorph:qe&&L.morphTexture!==null,outputColorSpace:me===null?e.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ge,matcap:Ct,envMap:pe,envMapMode:pe&&H.mapping,envMapPMREM:xe,envMapMaxLod:xe?ee.length-1:null,envMapSize:xe?ee[0].width:null,aoMap:ne,lightMap:_e,bumpMap:Ce,normalMap:Ve,displacementMap:je,emissiveMap:it,normalMapObjectSpace:Ve&&f.normalMapType===lv,normalMapTangentSpace:Ve&&f.normalMapType===Na,packedNormalMap:Ve&&f.normalMapType===Na&&u3(f.normalMap.format),metalnessMap:ot,roughnessMap:mt,anisotropy:O,anisotropyMap:Xt,clearcoat:qt,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:st,diffuseRoughnessMap:ce,dispersion:Kt,retroreflection:ge,iridescence:Nt,iridescenceMap:te,iridescenceThicknessMap:Pe,sheen:et,sheenColorMap:Le,sheenRoughnessMap:k,specularMap:ue,specularColorMap:Ae,specularIntensityMap:Ye,transmission:rt,transmissionMap:N,thicknessMap:de,gradientMap:se,opaque:f.transparent===!1&&f.blending===Ya&&f.alphaToCoverage===!1,alphaMap:Me,alphaTest:ke,alphaHash:Fe,combine:f.combine,mapUv:Ge&&p(f.map.channel),aoMapUv:ne&&p(f.aoMap.channel),lightMapUv:_e&&p(f.lightMap.channel),bumpMapUv:Ce&&p(f.bumpMap.channel),normalMapUv:Ve&&p(f.normalMap.channel),displacementMapUv:je&&p(f.displacementMap.channel),emissiveMapUv:it&&p(f.emissiveMap.channel),metalnessMapUv:ot&&p(f.metalnessMap.channel),roughnessMapUv:mt&&p(f.roughnessMap.channel),anisotropyMapUv:Xt&&p(f.anisotropyMap.channel),clearcoatMapUv:C&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:k&&p(f.sheenRoughnessMap.channel),specularMapUv:ue&&p(f.specularMap.channel),specularColorMapUv:Ae&&p(f.specularColorMap.channel),specularIntensityMapUv:Ye&&p(f.specularIntensityMap.channel),transmissionMapUv:N&&p(f.transmissionMap.channel),thicknessMapUv:de&&p(f.thicknessMap.channel),alphaMapUv:Me&&p(f.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ve||O),vertexNormals:!!z.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ge||Me),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||z.attributes.normal===void 0&&Ve===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:V,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ae=>ae.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:W,decodeVideoTexture:Ge&&f.map.isVideoTexture===!0&&Rt.getTransfer(f.map.colorSpace)===jt,decodeVideoTextureEmissive:it&&f.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(f.emissiveMap.colorSpace)===jt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Li,flipSided:f.side===yi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:D&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(D&&f.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function y(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let A in f.defines)b.push(A),b.push(f.defines[A]);return f.isRawShaderMaterial===!1&&(g(b,f),v(b,f)),b.push(f.customProgramCacheKey),b.join()}function g(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function v(f,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.diffuseRoughness&&s.enable(25),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),f.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),f.push(s.mask)}function x(f){let b=d[f.type],A;if(b){let P=qr[b];A=E1.clone(P.uniforms)}else A=f.uniforms;return A}function _(f,b){let A=u.get(b);return A!==void 0?++A.usedTimes:(A=new s3(e,b,f,a),c.push(A),u.set(b,A)),A}function M(f){if(--f.usedTimes===0){let b=c.indexOf(f);c[b]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function S(f){o.remove(f)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:w}}function d3(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function p3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Pg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Lg(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,y,g,v){let x=e[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:m,materialVariant:s(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:v},e[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=m,x.materialVariant=s(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=g,x.group=v),t++,x}function l(d,p,m,y,g,v,x){x.reversedDepth===!0&&(g=-g);let _=o(d,p,m,y,g,v);m.transmission>0?r.push(_):m.transparent===!0?a.push(_):i.push(_)}function c(d,p,m,y,g,v){let x=o(d,p,m,y,g,v);m.transmission>0?r.unshift(x):m.transparent===!0?a.unshift(x):i.unshift(x)}function u(d,p){i.length>1&&i.sort(d||p3),r.length>1&&r.sort(p||Pg),a.length>1&&a.sort(p||Pg)}function h(){for(let d=t,p=e.length;d<p;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:h,sort:u}}function f3(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Lg,e.set(r,[s])):a>=n.length?(s=new Lg,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function m3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new R,color:new Q};break;case"SpotLight":i={position:new R,direction:new R,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new R,color:new Q,distance:0,decay:0};break;case"HemisphereLight":i={direction:new R,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":i={color:new Q,position:new R,halfWidth:new R,halfHeight:new R};break}return e[t.id]=i,i}}}function g3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function y3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function x3(e){let t=new m3,i=g3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new R,n=new tt,s=new tt;function o(c){let u=0,h=0,d=0,p=0,m=0,y=0,g=0,v=0,x=0,_=0,M=0,S=0,w=0,f=0,b=0,A=0;c.sort(y3);for(let L=0,U=c.length;L<U;L++){let I=c[L],z=I.color,F=I.intensity,J=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ja?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=z.r*F,h+=z.g*F,d+=z.b*F;else if(I.isSunLight){let ie=t.get(I);if(ie.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,Y=i.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),r.sunShadow[m]=Y,r.sunShadowMap[m]=H;let fe=j.getViewportCount();for(let Ee=0;Ee<fe;Ee++)r.sunShadowMatrix[y+Ee]=j.getMatrix(Ee),r.sunShadowCascade[y+Ee]=j._cascadeData[Ee];y+=fe,m++}r.sun[p]=ie,p++}else if(I.isDirectionalLight){let ie=t.get(I);if(ie.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,Y=i.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,r.directionalShadow[g]=Y,r.directionalShadowMap[g]=H,r.directionalShadowMatrix[g]=I.shadow.matrix,S++}r.directional[g]=ie,g++}else if(I.isSpotLight){let ie=t.get(I);ie.position.setFromMatrixPosition(I.matrixWorld),ie.color.copy(z).multiplyScalar(F),ie.distance=J,ie.coneCos=Math.cos(I.angle),ie.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ie.decay=I.decay,r.spot[x]=ie;let j=I.shadow;if(I.map&&(r.spotLightMap[b]=I.map,b++,j.updateMatrices(I),I.castShadow&&A++),r.spotLightMatrix[x]=j.matrix,I.castShadow){let Y=i.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,r.spotShadow[x]=Y,r.spotShadowMap[x]=H,f++}x++}else if(I.isRectAreaLight){let ie=t.get(I);ie.color.copy(z).multiplyScalar(F),ie.halfWidth.set(I.width*.5,0,0),ie.halfHeight.set(0,I.height*.5,0),r.rectArea[_]=ie,_++}else if(I.isPointLight){let ie=t.get(I);if(ie.color.copy(I.color).multiplyScalar(I.intensity),ie.distance=I.distance,ie.decay=I.decay,I.castShadow){let j=I.shadow,Y=i.get(I);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,r.pointShadow[v]=Y,r.pointShadowMap[v]=H,r.pointShadowMatrix[v]=I.shadow.matrix,w++}r.point[v]=ie,v++}else if(I.isHemisphereLight){let ie=t.get(I);ie.skyColor.copy(I.color).multiplyScalar(F),ie.groundColor.copy(I.groundColor).multiplyScalar(F),r.hemi[M]=ie,M++}}_>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=h,r.ambient[2]=d;let P=r.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==v||P.spotLength!==x||P.rectAreaLength!==_||P.hemiLength!==M||P.numSunShadows!==m||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==f||P.numSpotMaps!==b)&&(r.sun.length=p,r.directional.length=g,r.spot.length=x,r.rectArea.length=_,r.point.length=v,r.hemi.length=M,r.sunShadow.length=m,r.sunShadowMap.length=m,r.sunShadowMatrix.length=y,r.sunShadowCascade.length=y,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.directionalShadowMatrix.length=S,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=f,r.spotShadowMap.length=f,r.spotLightMatrix.length=f+b-A,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=A,P.sunLength=p,P.directionalLength=g,P.pointLength=v,P.spotLength=x,P.rectAreaLength=_,P.hemiLength=M,P.numSunShadows=m,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=f,P.numSpotMaps=b,r.version=v3++)}function l(c,u){let h=0,d=0,p=0,m=0,y=0,g=0,v=u.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let S=r.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(v),h++}else if(M.isDirectionalLight){let S=r.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(v),d++}else if(M.isSpotLight){let S=r.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(v),m++}else if(M.isRectAreaLight){let S=r.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),s.identity(),n.copy(M.matrixWorld),n.premultiply(v),s.extractRotation(n),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),y++}else if(M.isPointLight){let S=r.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),p++}else if(M.isHemisphereLight){let S=r.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(v),g++}}}return{setup:o,setupView:l,state:r}}function Ig(e){let t=new x3(e),i=[],r=[],a=[];function n(h){u.camera=h,i.length=0,r.length=0,a.length=0}function s(h){h.isLightProbeGrid?a.push(h):i.push(h)}function o(h){r.push(h)}function l(){t.setup(i),a.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(i,h)}let u={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:u,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function _3(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Ig(e),t.set(a,[o])):n>=s.length?(o=new Ig(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}function E3(e,t,i){let r=new Pn,a=new re,n=new re,s=new zt,o=new kp,l=new Hp,c={},u=i.maxTextureSize,h={[da]:yi,[yi]:da,[Li]:Li},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:M3,fragmentShader:b3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Et(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let v=this.type;this.render=function(w,f,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Dg&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To);let A=e.getRenderTarget(),P=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),U=e.state;U.setBlending(En),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=v!==this.type;I&&f.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(F=>F.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,F=w.length;z<F;z++){let J=w[z],H=J.shadow;if(H===void 0){Oe("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);let ie=H.getFrameExtents();a.multiply(ie),n.copy(H.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/ie.x),a.x=n.x*ie.x,H.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/ie.y),a.y=n.y*ie.y,H.mapSize.y=n.y));let j=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ys){if(J.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Zi(a.x,a.y,{format:Ja,type:Yr,minFilter:oi,magFilter:oi,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new Ln(a.x,a.y,Ii),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=pa,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt}else J.isPointLight?(H.map=new Zu(a.x),H.map.depthTexture=new Rp(a.x,Cr)):(H.map=new Zi(a.x,a.y),H.map.depthTexture=new Ln(a.x,a.y,Cr)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=pa,this.type===To?(H.map.depthTexture.compareFunction=j?vp:gp,H.map.depthTexture.minFilter=oi,H.map.depthTexture.magFilter=oi):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==a.x||H.map.height!==a.y)&&H.map.setSize(a.x,a.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,b);let fe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ee=0;Ee<Y;Ee++){let K=H.getCamera(Ee);if(J.isPointLight){let le=H.camera,Te=H.matrix,Re=J.distance||le.far;Re!==le.far&&(le.far=Re,le.updateProjectionMatrix()),wo.setFromMatrixPosition(J.matrixWorld),le.position.copy(wo),Od.copy(le.position),Od.add(w3[Ee]),le.up.copy(S3[Ee]),le.lookAt(Od),le.updateMatrixWorld(),Te.makeTranslation(-wo.x,-wo.y,-wo.z),Ng.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ng,le.coordinateSystem,le.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Ee),e.clear();else{Ee===0&&(e.setRenderTarget(H.map),e.clear());let le=H.getViewport(Ee);s.set(n.x*le.x,n.y*le.y,n.x*le.z,n.y*le.w),U.viewport(s)}r=H.getFrustum(Ee),M(f,b,K,J,fe,this.type)}H.isPointLightShadow!==!0&&this.type===ys&&x(H,b),H.needsUpdate=!1}v=this.type,g.needsUpdate=!1,e.setRenderTarget(A,P,L)};function x(w,f){let b=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Zi(a.x,a.y,{format:Ja,type:Yr}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(f,null,b,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(f,null,b,p,y,null)}function _(w,f,b,A){let P=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)P=L;else if(P=b.isPointLight===!0?l:o,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=P.uuid,I=f.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let F=z[I];F===void 0&&(F=P.clone(),z[I]=F,f.addEventListener("dispose",S)),P=F}if(P.visible=f.visible,P.wireframe=f.wireframe,A===ys?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:h[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=e.properties.get(P);U.light=b}return P}function M(w,f,b,A,P,L){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===ys)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=t.update(w),z=w.material;if(Array.isArray(z)){let F=I.groups;for(let J=0,H=F.length;J<H;J++){let ie=F[J],j=z[ie.materialIndex];if(j&&j.visible){let Y=_(w,j,A,L);w.onBeforeShadow(e,w,f,b,I,Y,ie),e.renderBufferDirect(b,null,I,Y,w,ie),w.onAfterShadow(e,w,f,b,I,Y,ie)}}}else if(z.visible){let F=_(w,z,A,L);w.onBeforeShadow(e,w,f,b,I,F,null),e.renderBufferDirect(b,null,I,F,w,null),w.onAfterShadow(e,w,f,b,I,F,null)}}let U=w.children;for(let I=0,z=U.length;I<z;I++)M(U[I],f,b,A,P,L)}function S(w){w.target.removeEventListener("dispose",S);for(let f in c){let b=c[f],A=w.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}function T3(e,t){function i(){let N=!1,de=new zt,se=null,Me=new zt(0,0,0,0);return{setMask:function(ke){se!==ke&&!N&&(e.colorMask(ke,ke,ke,ke),se=ke)},setLocked:function(ke){N=ke},setClear:function(ke,Fe,D,W,ee){ee===!0&&(ke*=W,Fe*=W,D*=W),de.set(ke,Fe,D,W),Me.equals(de)===!1&&(e.clearColor(ke,Fe,D,W),Me.copy(de))},reset:function(){N=!1,se=null,Me.set(-1,0,0,0)}}}function r(){let N=!1,de=!1,se=null,Me=null,ke=null;return{setReversed:function(Fe){if(de!==Fe){let D=t.get("EXT_clip_control");Fe?D.clipControlEXT(D.LOWER_LEFT_EXT,D.ZERO_TO_ONE_EXT):D.clipControlEXT(D.LOWER_LEFT_EXT,D.NEGATIVE_ONE_TO_ONE_EXT),de=Fe;let W=ke;ke=null,this.setClear(W)}},getReversed:function(){return de},setTest:function(Fe){Fe?V(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(Fe){se!==Fe&&!N&&(e.depthMask(Fe),se=Fe)},setFunc:function(Fe){if(de&&(Fe=OM[Fe]),Me!==Fe){switch(Fe){case Nc:e.depthFunc(e.NEVER);break;case Fc:e.depthFunc(e.ALWAYS);break;case Uc:e.depthFunc(e.LESS);break;case Ss:e.depthFunc(e.LEQUAL);break;case Dc:e.depthFunc(e.EQUAL);break;case Oc:e.depthFunc(e.GEQUAL);break;case zc:e.depthFunc(e.GREATER);break;case Bc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Me=Fe}},setLocked:function(Fe){N=Fe},setClear:function(Fe){ke!==Fe&&(ke=Fe,de&&(Fe=1-Fe),e.clearDepth(Fe))},reset:function(){N=!1,se=null,Me=null,ke=null,de=!1}}}function a(){let N=!1,de=null,se=null,Me=null,ke=null,Fe=null,D=null,W=null,ee=null;return{setTest:function(oe){N||(oe?V(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(oe){de!==oe&&!N&&(e.stencilMask(oe),de=oe)},setFunc:function(oe,ae,De){(se!==oe||Me!==ae||ke!==De)&&(e.stencilFunc(oe,ae,De),se=oe,Me=ae,ke=De)},setOp:function(oe,ae,De){(Fe!==oe||D!==ae||W!==De)&&(e.stencilOp(oe,ae,De),Fe=oe,D=ae,W=De)},setLocked:function(oe){N=oe},setClear:function(oe){ee!==oe&&(e.clearStencil(oe),ee=oe)},reset:function(){N=!1,de=null,se=null,Me=null,ke=null,Fe=null,D=null,W=null,ee=null}}}let n=new i,s=new r,o=new a,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,m=[],y=null,g=!1,v=null,x=null,_=null,M=null,S=null,w=null,f=null,b=new Q(0,0,0),A=0,P=!1,L=null,U=null,I=null,z=null,F=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ie=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=ie>=1):j.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=ie>=2);let Y=null,fe={},Ee=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),le=new zt().fromArray(Ee),Te=new zt().fromArray(K);function Re(N,de,se,Me){let ke=new Uint8Array(4),Fe=e.createTexture();e.bindTexture(N,Fe),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let D=0;D<se;D++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(de,0,e.RGBA,1,1,Me,0,e.RGBA,e.UNSIGNED_BYTE,ke):e.texImage2D(de+D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ke);return Fe}let me={};me[e.TEXTURE_2D]=Re(e.TEXTURE_2D,e.TEXTURE_2D,1),me[e.TEXTURE_CUBE_MAP]=Re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[e.TEXTURE_2D_ARRAY]=Re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),me[e.TEXTURE_3D]=Re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),V(e.DEPTH_TEST),s.setFunc(Ss),Ve(!1),je(zd),V(e.CULL_FACE),_e(En);function V(N){u[N]!==!0&&(e.enable(N),u[N]=!0)}function qe(N){u[N]!==!1&&(e.disable(N),u[N]=!1)}function ct(N,de){return N===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===de&&d[e.READ_FRAMEBUFFER]===de?!1:(e.bindFramebuffer(e.FRAMEBUFFER,de),d[e.DRAW_FRAMEBUFFER]=de,d[e.READ_FRAMEBUFFER]=de,!0):d[N]===de?!1:(e.bindFramebuffer(N,de),d[N]=de,!0)}function Ge(N){return N===e.FRAMEBUFFER&&(N=e.DRAW_FRAMEBUFFER),d[N]||null}function Ct(N,de){let se=m,Me=!1;if(N){se=p.get(de),se===void 0&&(se=[],p.set(de,se));let ke=N.textures;if(se.length!==ke.length||se[0]!==e.COLOR_ATTACHMENT0){for(let Fe=0,D=ke.length;Fe<D;Fe++)se[Fe]=e.COLOR_ATTACHMENT0+Fe;se.length=ke.length,Me=!0}}else se[0]!==e.BACK&&(se[0]=e.BACK,Me=!0);Me&&e.drawBuffers(se)}function pe(N){return y!==N?(e.useProgram(N),y=N,!0):!1}let xe={[bn]:e.FUNC_ADD,[zg]:e.FUNC_SUBTRACT,[Bg]:e.FUNC_REVERSE_SUBTRACT};xe[kg]=e.MIN,xe[Hg]=e.MAX;let ne={[Gg]:e.ZERO,[Vg]:e.ONE,[Wg]:e.SRC_COLOR,[Qd]:e.SRC_ALPHA,[Jg]:e.SRC_ALPHA_SATURATE,[$g]:e.DST_COLOR,[qg]:e.DST_ALPHA,[jg]:e.ONE_MINUS_SRC_COLOR,[ep]:e.ONE_MINUS_SRC_ALPHA,[Yg]:e.ONE_MINUS_DST_COLOR,[Xg]:e.ONE_MINUS_DST_ALPHA,[Zg]:e.CONSTANT_COLOR,[Kg]:e.ONE_MINUS_CONSTANT_COLOR,[Qg]:e.CONSTANT_ALPHA,[ev]:e.ONE_MINUS_CONSTANT_ALPHA};function _e(N,de,se,Me,ke,Fe,D,W,ee,oe){if(N===En){g===!0&&(qe(e.BLEND),g=!1);return}if(g===!1&&(V(e.BLEND),g=!0),N!==Og){if(N!==v||oe!==P){if((x!==bn||S!==bn)&&(e.blendEquation(e.FUNC_ADD),x=bn,S=bn),oe)switch(N){case Ya:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case lr:e.blendFunc(e.ONE,e.ONE);break;case Bd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case kd:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",N);break}else switch(N){case Ya:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case lr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Bd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kd:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",N);break}_=null,M=null,w=null,f=null,b.set(0,0,0),A=0,v=N,P=oe}return}ke=ke||de,Fe=Fe||se,D=D||Me,(de!==x||ke!==S)&&(e.blendEquationSeparate(xe[de],xe[ke]),x=de,S=ke),(se!==_||Me!==M||Fe!==w||D!==f)&&(e.blendFuncSeparate(ne[se],ne[Me],ne[Fe],ne[D]),_=se,M=Me,w=Fe,f=D),(W.equals(b)===!1||ee!==A)&&(e.blendColor(W.r,W.g,W.b,ee),b.copy(W),A=ee),v=N,P=!1}function Ce(N,de){N.side===Li?qe(e.CULL_FACE):V(e.CULL_FACE);let se=N.side===yi;de&&(se=!se),Ve(se),N.blending===Ya&&N.transparent===!1?_e(En):_e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),n.setMask(N.colorWrite);let Me=N.stencilWrite;o.setTest(Me),Me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(N){L!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),L=N)}function je(N){N!==Fg?(V(e.CULL_FACE),N!==U&&(N===zd?e.cullFace(e.BACK):N===Ug?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),U=N}function it(N){N!==I&&(H&&e.lineWidth(N),I=N)}function ot(N,de,se){N?(V(e.POLYGON_OFFSET_FILL),(z!==de||F!==se)&&(z=de,F=se,s.getReversed()&&(de=-de,se=-se),e.polygonOffset(de,se))):qe(e.POLYGON_OFFSET_FILL)}function mt(N){N?V(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function O(N){N===void 0&&(N=e.TEXTURE0+J-1),Y!==N&&(e.activeTexture(N),Y=N)}function qt(N,de,se){se===void 0&&(Y===null?se=e.TEXTURE0+J-1:se=Y);let Me=fe[se];Me===void 0&&(Me={type:void 0,texture:void 0},fe[se]=Me),(Me.type!==N||Me.texture!==de)&&(Y!==se&&(e.activeTexture(se),Y=se),e.bindTexture(N,de||me[N]),Me.type=N,Me.texture=de)}function st(){let N=fe[Y];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Kt(){try{e.compressedTexImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function ge(){try{e.compressedTexImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Nt(){try{e.texSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function et(){try{e.texSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Xt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function C(){try{e.texStorage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function E(){try{e.texStorage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function q(){try{e.texImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function ce(){try{e.texImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function te(N){return h[N]!==void 0?h[N]:e.getParameter(N)}function Pe(N,de){h[N]!==de&&(e.pixelStorei(N,de),h[N]=de)}function Le(N){le.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),le.copy(N))}function k(N){Te.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),Te.copy(N))}function ue(N,de){let se=c.get(de);se===void 0&&(se=new WeakMap,c.set(de,se));let Me=se.get(N);Me===void 0&&(Me=e.getUniformBlockIndex(de,N.name),e.uniformBlockBinding(de,Me,Me),se.set(N,Me))}function Ae(N,de,se){let Me=c.get(de).get(N);l[Me]!==se&&(e.bindBufferBase(e.UNIFORM_BUFFER,Me,se),l[Me]=se)}function Ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,fe={},d={},l={},p=new WeakMap,m=[],y=null,g=!1,v=null,x=null,_=null,M=null,S=null,w=null,f=null,b=new Q(0,0,0),A=0,P=!1,L=null,U=null,I=null,z=null,F=null,le.set(0,0,e.canvas.width,e.canvas.height),Te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:V,disable:qe,bindFramebuffer:ct,getBoundFramebuffer:Ge,drawBuffers:Ct,useProgram:pe,setBlending:_e,setMaterial:Ce,setFlipSided:Ve,setCullFace:je,setLineWidth:it,setPolygonOffset:ot,setScissorTest:mt,activeTexture:O,bindTexture:qt,unbindTexture:st,compressedTexImage2D:Kt,compressedTexImage3D:ge,texImage2D:q,texImage3D:ce,pixelStorei:Pe,getParameter:te,updateUBOMapping:ue,uniformBlockBinding:Ae,texStorage2D:C,texStorage3D:E,texSubImage2D:Nt,texSubImage3D:et,compressedTexSubImage2D:rt,compressedTexSubImage3D:Xt,scissor:Le,viewport:k,reset:Ye}}function A3(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,E){return g?new OffscreenCanvas(C,E):Ho("canvas")}function x(C,E,q){let ce=1,te=Xt(C);if((te.width>q||te.height>q)&&(ce=q/Math.max(te.width,te.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Pe=Math.floor(ce*te.width),Le=Math.floor(ce*te.height);d===void 0&&(d=v(Pe,Le));let k=E?v(Pe,Le):d;return k.width=Pe,k.height=Le,k.getContext("2d").drawImage(C,0,0,Pe,Le),Oe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Pe+"x"+Le+")."),k}else return"data"in C&&Oe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function _(C){return C.type===Ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){e.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(C,E,q,ce,te,Pe=!1){if(C!==null){if(e[C]!==void 0)return e[C];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Le;ce&&(Le=t.get("EXT_texture_norm16"),Le||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=E;if(E===e.RED&&(q===e.FLOAT&&(k=e.R32F),q===e.HALF_FLOAT&&(k=e.R16F),q===e.UNSIGNED_BYTE&&(k=e.R8),q===e.UNSIGNED_SHORT&&Le&&(k=Le.R16_EXT),q===e.SHORT&&Le&&(k=Le.R16_SNORM_EXT)),E===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(k=e.R8UI),q===e.UNSIGNED_SHORT&&(k=e.R16UI),q===e.UNSIGNED_INT&&(k=e.R32UI),q===e.BYTE&&(k=e.R8I),q===e.SHORT&&(k=e.R16I),q===e.INT&&(k=e.R32I)),E===e.RG&&(q===e.FLOAT&&(k=e.RG32F),q===e.HALF_FLOAT&&(k=e.RG16F),q===e.UNSIGNED_BYTE&&(k=e.RG8),q===e.UNSIGNED_SHORT&&Le&&(k=Le.RG16_EXT),q===e.SHORT&&Le&&(k=Le.RG16_SNORM_EXT)),E===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(k=e.RG8UI),q===e.UNSIGNED_SHORT&&(k=e.RG16UI),q===e.UNSIGNED_INT&&(k=e.RG32UI),q===e.BYTE&&(k=e.RG8I),q===e.SHORT&&(k=e.RG16I),q===e.INT&&(k=e.RG32I)),E===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(k=e.RGB8UI),q===e.UNSIGNED_SHORT&&(k=e.RGB16UI),q===e.UNSIGNED_INT&&(k=e.RGB32UI),q===e.BYTE&&(k=e.RGB8I),q===e.SHORT&&(k=e.RGB16I),q===e.INT&&(k=e.RGB32I)),E===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),q===e.UNSIGNED_INT&&(k=e.RGBA32UI),q===e.BYTE&&(k=e.RGBA8I),q===e.SHORT&&(k=e.RGBA16I),q===e.INT&&(k=e.RGBA32I)),E===e.RGB&&(q===e.UNSIGNED_SHORT&&Le&&(k=Le.RGB16_EXT),q===e.SHORT&&Le&&(k=Le.RGB16_SNORM_EXT),q===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),E===e.RGBA){let ue=Pe?ko:Rt.getTransfer(te);q===e.FLOAT&&(k=e.RGBA32F),q===e.HALF_FLOAT&&(k=e.RGBA16F),q===e.UNSIGNED_BYTE&&(k=ue===jt?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT&&Le&&(k=Le.RGBA16_EXT),q===e.SHORT&&Le&&(k=Le.RGBA16_SNORM_EXT),q===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function f(C,E){let q;return C?E===null||E===Cr||E===Rn?q=e.DEPTH24_STENCIL8:E===Ii?q=e.DEPTH32F_STENCIL8:E===Es&&(q=e.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Cr||E===Rn?q=e.DEPTH_COMPONENT24:E===Ii?q=e.DEPTH_COMPONENT32F:E===Es&&(q=e.DEPTH_COMPONENT16),q}function b(C,E){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vt&&C.minFilter!==oi?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){let E=new WeakRef(C);r.get(C).__ref=E,m.add(E),y.register(C,E,E)}function P(C){let E=r.get(C).__ref;E!==void 0&&(m.delete(E),y.unregister(E))}function L(C){I(C.target)}function U(C){z(C.target)}function I(C){C.removeEventListener("dispose",L),P(C),J(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function z(C){C.removeEventListener("dispose",U),P(C),ie(C)}function F(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):I(E))}m.clear(),h.clear()}function J(C){let E=r.get(C);if(E.__webglInit===void 0)return;let q=C.source,ce=p.get(q);if(ce){let te=ce[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(C),Object.keys(ce).length===0&&p.delete(q)}r.remove(C)}function H(C){let E=r.get(C);e.deleteTexture(E.__webglTexture);let q=C.source,ce=p.get(q);delete ce[E.__cacheKey],s.memory.textures--}function ie(C){let E=r.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&I(q),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let Pe=0;Pe<E.__webglFramebuffer[te].length;Pe++)e.deleteFramebuffer(E.__webglFramebuffer[te][Pe]);else e.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)e.deleteFramebuffer(E.__webglFramebuffer[te]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ce=C.textures;for(let te=0,Pe=ce.length;te<Pe;te++){let Le=r.get(ce[te]);Le.__webglTexture&&(e.deleteTexture(Le.__webglTexture),s.memory.textures--),r.remove(ce[te])}r.remove(C)}let j=0;function Y(){j=0}function fe(){return j}function Ee(C){j=C}function K(){let C=j;return C>=a.maxTextures&&Oe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),j+=1,C}function le(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Te(C,E){let q=r.get(C);if(C.isVideoTexture&&et(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let ce=C.image;if(ce===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(q,C,E);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+E)}function Re(C,E){let q=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){_e(q,C,E);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+E)}function me(C,E){let q=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){_e(q,C,E);return}i.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+E)}function V(C,E){let q=r.get(C);if(C.version>0&&q.__version!==C.version){Ce(q,C,E);return}i.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+E)}let qe={[An]:e.REPEAT,[or]:e.CLAMP_TO_EDGE,[Uo]:e.MIRRORED_REPEAT},ct={[Vt]:e.NEAREST,[Ao]:e.NEAREST_MIPMAP_NEAREST,[kc]:e.NEAREST_MIPMAP_LINEAR,[oi]:e.LINEAR,[lp]:e.LINEAR_MIPMAP_NEAREST,[$r]:e.LINEAR_MIPMAP_LINEAR},Ge={[uv]:e.NEVER,[yp]:e.ALWAYS,[hv]:e.LESS,[gp]:e.LEQUAL,[dv]:e.EQUAL,[vp]:e.GEQUAL,[pv]:e.GREATER,[fv]:e.NOTEQUAL};function Ct(C,E){let q=E.magFilter,ce=E.minFilter;if(E.type===Ii&&E.format!==pa&&E.format!==la&&t.has("OES_texture_float_linear")===!1&&((q!==Vt||ce!==Vt&&ce!==Ao)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Vt,ce=ce!==Vt&&ce!==oi&&E.mipmaps.length>0?Ao:Vt),e.texParameteri(C,e.TEXTURE_WRAP_S,qe[E.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,qe[E.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,qe[E.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,ct[q]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,ct[ce]),E.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Ge[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Vt||E.minFilter!==kc&&E.minFilter!==$r||E.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function pe(C,E){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",L),A(E));let ce=E.source,te=p.get(ce);te===void 0&&(te={},p.set(ce,te));let Pe=le(E);if(Pe!==C.__cacheKey){te[Pe]===void 0&&(te[Pe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,q=!0),te[Pe].usedTimes++;let Le=te[C.__cacheKey];Le!==void 0&&(te[C.__cacheKey].usedTimes--,Le.usedTimes===0&&H(E)),C.__cacheKey=Pe,C.__webglTexture=te[Pe].texture}return q}function xe(C,E,q){return Math.floor(Math.floor(C/q)/E)}function ne(C,E,q,ce){let te=C.updateRanges;if(te.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,q,ce,E.data);else{te.sort((Ae,Ye)=>Ae.start-Ye.start);let Pe=0;for(let Ae=1;Ae<te.length;Ae++){let Ye=te[Pe],N=te[Ae],de=Ye.start+Ye.count,se=xe(N.start,E.width,4),Me=xe(Ye.start,E.width,4);N.start<=de+1&&se===Me&&xe(N.start+N.count-1,E.width,4)===se?Ye.count=Math.max(Ye.count,N.start+N.count-Ye.start):(++Pe,te[Pe]=N)}te.length=Pe+1;let Le=i.getParameter(e.UNPACK_ROW_LENGTH),k=i.getParameter(e.UNPACK_SKIP_PIXELS),ue=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let Ae=0,Ye=te.length;Ae<Ye;Ae++){let N=te[Ae],de=Math.floor(N.start/4),se=Math.ceil(N.count/4),Me=de%E.width,ke=Math.floor(de/E.width),Fe=se;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(e.UNPACK_SKIP_ROWS,ke),i.texSubImage2D(e.TEXTURE_2D,0,Me,ke,Fe,1,q,ce,E.data)}C.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Le),i.pixelStorei(e.UNPACK_SKIP_PIXELS,k),i.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function _e(C,E,q){let ce=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=e.TEXTURE_3D);let te=pe(C,E),Pe=E.source;i.bindTexture(ce,C.__webglTexture,e.TEXTURE0+q);let Le=r.get(Pe);if(Pe.version!==Le.__version||te===!0){if(i.activeTexture(e.TEXTURE0+q),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let D=Rt.getPrimaries(Rt.workingColorSpace),W=E.colorSpace===Ra?null:Rt.getPrimaries(E.colorSpace),ee=E.colorSpace===Ra||D===W?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}i.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let k=x(E.image,!1,a.maxTextureSize);k=rt(E,k);let ue=n.convert(E.format,E.colorSpace),Ae=n.convert(E.type),Ye=w(E.internalFormat,ue,Ae,E.normalized,E.colorSpace,E.isVideoTexture);Ct(ce,E);let N,de=E.mipmaps,se=E.isVideoTexture!==!0,Me=Le.__version===void 0||te===!0,ke=Pe.dataReady,Fe=b(E,k);if(E.isDepthTexture)Ye=f(E.format===la,E.type),Me&&(se?i.texStorage2D(e.TEXTURE_2D,1,Ye,k.width,k.height):i.texImage2D(e.TEXTURE_2D,0,Ye,k.width,k.height,0,ue,Ae,null));else if(E.isDataTexture)if(de.length>0){se&&Me&&i.texStorage2D(e.TEXTURE_2D,Fe,Ye,de[0].width,de[0].height);for(let D=0,W=de.length;D<W;D++)N=de[D],se?ke&&i.texSubImage2D(e.TEXTURE_2D,D,0,0,N.width,N.height,ue,Ae,N.data):i.texImage2D(e.TEXTURE_2D,D,Ye,N.width,N.height,0,ue,Ae,N.data);E.generateMipmaps=!1}else se?(Me&&i.texStorage2D(e.TEXTURE_2D,Fe,Ye,k.width,k.height),ke&&ne(E,k,ue,Ae)):i.texImage2D(e.TEXTURE_2D,0,Ye,k.width,k.height,0,ue,Ae,k.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){se&&Me&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Ye,de[0].width,de[0].height,k.depth);for(let D=0,W=de.length;D<W;D++)if(N=de[D],E.format!==Ni)if(ue!==null)if(se){if(ke)if(E.layerUpdates.size>0){let ee=Jd(N.width,N.height,E.format,E.type);for(let oe of E.layerUpdates){let ae=N.data.subarray(oe*ee/N.data.BYTES_PER_ELEMENT,(oe+1)*ee/N.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,D,0,0,oe,N.width,N.height,1,ue,ae)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,D,0,0,0,N.width,N.height,k.depth,ue,N.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,D,Ye,N.width,N.height,k.depth,0,N.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ke&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,D,0,0,0,N.width,N.height,k.depth,ue,Ae,N.data):i.texImage3D(e.TEXTURE_2D_ARRAY,D,Ye,N.width,N.height,k.depth,0,ue,Ae,N.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{se&&Me&&i.texStorage2D(e.TEXTURE_2D,Fe,Ye,de[0].width,de[0].height);for(let D=0,W=de.length;D<W;D++)N=de[D],E.format!==Ni?ue!==null?se?ke&&i.compressedTexSubImage2D(e.TEXTURE_2D,D,0,0,N.width,N.height,ue,N.data):i.compressedTexImage2D(e.TEXTURE_2D,D,Ye,N.width,N.height,0,N.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ke&&i.texSubImage2D(e.TEXTURE_2D,D,0,0,N.width,N.height,ue,Ae,N.data):i.texImage2D(e.TEXTURE_2D,D,Ye,N.width,N.height,0,ue,Ae,N.data)}else if(E.isDataArrayTexture)if(se){if(Me&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Ye,k.width,k.height,k.depth),ke)if(E.layerUpdates.size>0){let D=Jd(k.width,k.height,E.format,E.type);for(let W of E.layerUpdates){let ee=k.data.subarray(W*D/k.data.BYTES_PER_ELEMENT,(W+1)*D/k.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,W,k.width,k.height,1,ue,Ae,ee)}E.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ue,Ae,k.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ye,k.width,k.height,k.depth,0,ue,Ae,k.data);else if(E.isData3DTexture)se?(Me&&i.texStorage3D(e.TEXTURE_3D,Fe,Ye,k.width,k.height,k.depth),ke&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ue,Ae,k.data)):i.texImage3D(e.TEXTURE_3D,0,Ye,k.width,k.height,k.depth,0,ue,Ae,k.data);else if(E.isFramebufferTexture){if(Me)if(se)i.texStorage2D(e.TEXTURE_2D,Fe,Ye,k.width,k.height);else{let D=k.width,W=k.height;for(let ee=0;ee<Fe;ee++)i.texImage2D(e.TEXTURE_2D,ee,Ye,D,W,0,ue,Ae,null),D>>=1,W>>=1}}else if(E.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let D=e.canvas;if(D.getAttribute("content")!=="drawable"&&D.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==D){D.appendChild(k),h.add(E),D.onpaint=ae=>{let De=ae.changedElements;for(let Ie of h)De.includes(Ie.image)&&(Ie.needsUpdate=!0)},D.requestPaint();return}let W;try{W=D.getElementImageDefaultSize(k)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;D.requestPaint();return}let ee=Math.ceil(W.width),oe=Math.ceil(W.height);if(ee===0||oe===0)return;(Me||C.__width!==ee||C.__height!==oe)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ee,oe,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=ee,C.__height=oe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,k,{width:ee,height:oe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(de.length>0){if(se&&Me){let D=Xt(de[0]);i.texStorage2D(e.TEXTURE_2D,Fe,Ye,D.width,D.height)}for(let D=0,W=de.length;D<W;D++)N=de[D],se?ke&&i.texSubImage2D(e.TEXTURE_2D,D,0,0,ue,Ae,N):i.texImage2D(e.TEXTURE_2D,D,Ye,ue,Ae,N);E.generateMipmaps=!1}else if(se){if(Me){let D=Xt(k);i.texStorage2D(e.TEXTURE_2D,Fe,Ye,D.width,D.height)}ke&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Ae,k)}else i.texImage2D(e.TEXTURE_2D,0,Ye,ue,Ae,k);_(E)&&E.mipmapsAutoUpdate===!0&&M(ce),Le.__version=Pe.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ce(C,E,q){if(E.image.length!==6)return;let ce=pe(C,E),te=E.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+q);let Pe=r.get(te);if(te.version!==Pe.__version||ce===!0){i.activeTexture(e.TEXTURE0+q);let Le=Rt.getPrimaries(Rt.workingColorSpace),k=E.colorSpace===Ra?null:Rt.getPrimaries(E.colorSpace),ue=E.colorSpace===Ra||Le===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ae=E.isCompressedTexture||E.image[0].isCompressedTexture,Ye=E.image[0]&&E.image[0].isDataTexture,N=[];for(let ae=0;ae<6;ae++)!Ae&&!Ye?N[ae]=x(E.image[ae],!0,a.maxCubemapSize):N[ae]=Ye?E.image[ae].image:E.image[ae],N[ae]=rt(E,N[ae]);let de=N[0],se=n.convert(E.format,E.colorSpace),Me=n.convert(E.type),ke=w(E.internalFormat,se,Me,E.normalized,E.colorSpace),Fe=E.isVideoTexture!==!0,D=Pe.__version===void 0||ce===!0,W=te.dataReady,ee=b(E,de);Ct(e.TEXTURE_CUBE_MAP,E);let oe;if(E.isDepthTexture){if(ke=f(E.format===la,E.type),D)if(Fe)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ke,de.width,de.height);else for(let ae=0;ae<6;ae++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ke,de.width,de.height,0,se,Me,null)}else if(Ae){Fe&&D&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ee,ke,de.width,de.height);for(let ae=0;ae<6;ae++){oe=N[ae].mipmaps;for(let De=0;De<oe.length;De++){let Ie=oe[De];E.format!==Ni?se!==null?Fe?W&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Ie.width,Ie.height,se,Ie.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,ke,Ie.width,Ie.height,0,Ie.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Ie.width,Ie.height,se,Me,Ie.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,ke,Ie.width,Ie.height,0,se,Me,Ie.data)}}}else{if(oe=E.mipmaps,Fe&&D){oe.length>0&&ee++;let ae=Xt(N[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ee,ke,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ye){Fe?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,N[ae].width,N[ae].height,se,Me,N[ae].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ke,N[ae].width,N[ae].height,0,se,Me,N[ae].data);for(let De=0;De<oe.length;De++){let Ie=oe[De].image[ae].image;Fe?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,Ie.width,Ie.height,se,Me,Ie.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,ke,Ie.width,Ie.height,0,se,Me,Ie.data)}}else{Fe?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,se,Me,N[ae]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ke,se,Me,N[ae]);for(let De=0;De<oe.length;De++){let Ie=oe[De];Fe?W&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,se,Me,Ie.image[ae]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,ke,se,Me,Ie.image[ae])}}}_(E)&&E.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),Pe.__version=te.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ve(C,E,q,ce,te,Pe){let Le=n.convert(q.format,q.colorSpace),k=n.convert(q.type),ue=w(q.internalFormat,Le,k,q.normalized,q.colorSpace),Ae=r.get(E),Ye=r.get(q);if(Ye.__renderTarget=E,!Ae.__hasExternalTextures){let N=Math.max(1,E.width>>Pe),de=Math.max(1,E.height>>Pe);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?i.texImage3D(te,Pe,ue,N,de,E.depth,0,Le,k,null):i.texImage2D(te,Pe,ue,N,de,0,Le,k,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),Nt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,te,Ye.__webglTexture,0,ge(E)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ce,te,Ye.__webglTexture,Pe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function je(C,E,q){if(e.bindRenderbuffer(e.RENDERBUFFER,C),E.depthBuffer){let ce=E.depthTexture,te=ce&&ce.isDepthTexture?ce.type:null,Pe=f(E.stencilBuffer,te),Le=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Nt(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(E),Pe,E.width,E.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(E),Pe,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Pe,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Le,e.RENDERBUFFER,C)}else{let ce=E.textures;for(let te=0;te<ce.length;te++){let Pe=ce[te],Le=n.convert(Pe.format,Pe.colorSpace),k=n.convert(Pe.type),ue=w(Pe.internalFormat,Le,k,Pe.normalized,Pe.colorSpace);Nt(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(E),ue,E.width,E.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(E),ue,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,ue,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function it(C,E,q){let ce=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=r.get(E.depthTexture);te.__renderTarget=E;let Pe=ce?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||Pe.width!==E.width||Pe.height!==E.height)&&(Pe.width=E.width,Pe.height=E.height,E.depthTexture.needsUpdate=!0),ce?V(E.depthTexture,0):Te(E.depthTexture,0);let Le=te.__webglTexture,k=ge(E),ue=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,Ae=E.depthTexture.format===la?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===pa)Nt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,ue,Le,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Ae,ue,Le,0);else if(E.depthTexture.format===la)Nt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,ue,Le,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Ae,ue,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){let E=r.get(C),q=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",te)};ce.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ce}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ce=0;ce<6;ce++)it(E.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?it(E.__webglFramebuffer[0],C,0):it(E.__webglFramebuffer,C,0);else if(q){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=e.createRenderbuffer(),je(E.__webglDepthbuffer[ce],C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,Pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,Pe)}}else if(C.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),je(E.__webglDepthbuffer,C,!1);else{let ce=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,te)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(C,E,q){let ce=r.get(C);E!==void 0&&Ve(ce.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&ot(C)}function O(C){let E=C.texture,q=r.get(C),ce=r.get(E);C.addEventListener("dispose",U),A(C);let te=C.textures,Pe=C.isWebGLCubeRenderTarget===!0,Le=te.length>1;if(Le||(ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture()),ce.__version=E.version,s.memory.textures++),Pe){q.__webglFramebuffer=[];for(let k=0;k<6;k++)if(E.mipmaps.length>0){q.__webglFramebuffer[k]=[];for(let ue=0;ue<E.mipmaps.length;ue++)q.__webglFramebuffer[k][ue]=e.createFramebuffer()}else q.__webglFramebuffer[k]=e.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let k=0;k<E.mipmaps.length;k++)q.__webglFramebuffer[k]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Le)for(let k=0,ue=te.length;k<ue;k++){let Ae=r.get(te[k]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=e.createTexture(),s.memory.textures++)}if(C.samples>0&&Nt(C)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let k=0;k<te.length;k++){let ue=te[k];q.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[k]);let Ae=n.convert(ue.format,ue.colorSpace),Ye=n.convert(ue.type),N=w(ue.internalFormat,Ae,Ye,ue.normalized,ue.colorSpace,C.isXRRenderTarget===!0),de=ge(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,de,N,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,q.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),je(q.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Pe){i.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),Ct(e.TEXTURE_CUBE_MAP,E);for(let k=0;k<6;k++)if(E.mipmaps.length>0)for(let ue=0;ue<E.mipmaps.length;ue++)Ve(q.__webglFramebuffer[k][ue],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue);else Ve(q.__webglFramebuffer[k],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);_(E)?M(e.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),i.unbindTexture()}else if(Le){for(let k=0,ue=te.length;k<ue;k++){let Ae=te[k],Ye=r.get(Ae),N=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(N,Ye.__webglTexture),Ct(N,Ae),Ve(q.__webglFramebuffer,C,Ae,e.COLOR_ATTACHMENT0+k,N,0),_(Ae)&&M(N)}i.unbindTexture()}else{let k=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,ce.__webglTexture),Ct(k,E),E.mipmaps.length>0)for(let ue=0;ue<E.mipmaps.length;ue++)Ve(q.__webglFramebuffer[ue],C,E,e.COLOR_ATTACHMENT0,k,ue);else Ve(q.__webglFramebuffer,C,E,e.COLOR_ATTACHMENT0,k,0);_(E)?M(k):E.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),i.unbindTexture()}C.depthBuffer&&ot(C)}function qt(C){let E=C.textures;for(let q=0,ce=E.length;q<ce;q++){let te=E[q];if(_(te)&&te.mipmapsAutoUpdate===!0){let Pe=S(C),Le=r.get(te).__webglTexture;i.bindTexture(Pe,Le),M(Pe),i.unbindTexture()}}}let st=[];function Kt(C){if(C.samples>0){if(Nt(C)===!1){let E=C.textures,q=C.width,ce=C.height,te=e.COLOR_BUFFER_BIT,Pe=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=r.get(C),k=E.length>1;if(k)for(let ue=0;ue<E.length;ue++)i.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Le.__webglColorRenderbuffer[ue]);let Ae=r.get(E[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ae,0)}e.blitFramebuffer(0,0,q,ce,0,0,q,ce,te,e.NEAREST),l===!0&&(st.length=0,st.push(e.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&st.push(Pe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,st))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let ue=0;ue<E.length;ue++){i.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,Le.__webglColorRenderbuffer[ue]);let Ae=r.get(E[ue]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,Ae,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function ge(C){return Math.min(a.maxSamples,C.samples)}function Nt(C){let E=r.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function et(C){let E=s.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function rt(C,E){let q=C.colorSpace,ce=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Fa&&q!==Ra&&(Rt.getTransfer(q)===jt?(ce!==Ni||te!==sr)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",q)),E}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.getTextureUnits=fe,this.setTextureUnits=Ee,this.setTexture2D=Te,this.setTexture2DArray=Re,this.setTexture3D=me,this.setTextureCube=V,this.rebindTextures=mt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=Nt,this.dispose=F}function yy(e,t){function i(r,a=Ra){let n,s=Rt.getTransfer(a);if(r===sr)return e.UNSIGNED_BYTE;if(r===Eu)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Tu)return e.UNSIGNED_SHORT_5_5_5_1;if(r===hp)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===dp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===cp)return e.BYTE;if(r===up)return e.SHORT;if(r===Es)return e.UNSIGNED_SHORT;if(r===Su)return e.INT;if(r===Cr)return e.UNSIGNED_INT;if(r===Ii)return e.FLOAT;if(r===Yr)return e.HALF_FLOAT;if(r===pp)return e.ALPHA;if(r===fp)return e.RGB;if(r===Ni)return e.RGBA;if(r===pa)return e.DEPTH_COMPONENT;if(r===la)return e.DEPTH_STENCIL;if(r===Au)return e.RED;if(r===Ko)return e.RED_INTEGER;if(r===Ja)return e.RG;if(r===Ru)return e.RG_INTEGER;if(r===Cu)return e.RGBA_INTEGER;if(r===Ro||r===Co||r===Po||r===Lo)if(s===jt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Ro)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Co)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Po)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Ro)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Co)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Po)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Hc||r===Gc||r===Vc||r===Wc)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Hc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Gc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Vc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jc||r===qc||r===Xc||r===$c||r===Yc||r===Do||r===Jc)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===jc||r===qc)return s===jt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Xc)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===$c)return n.COMPRESSED_R11_EAC;if(r===Yc)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Do)return n.COMPRESSED_RG11_EAC;if(r===Jc)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Zc||r===Kc||r===Qc||r===eu||r===tu||r===iu||r===ru||r===au||r===nu||r===su||r===ou||r===lu||r===cu||r===uu)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Zc)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Kc)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Qc)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===eu)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===tu)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===iu)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ru)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===au)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===nu)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===su)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ou)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===lu)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===cu)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===uu)return s===jt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hu||r===du||r===pu)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===hu)return s===jt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===du)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===pu)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===fu||r===mu||r===Oo||r===gu)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===fu)return n.COMPRESSED_RED_RGTC1_EXT;if(r===mu)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Oo)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===gu)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Rn?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function N3(e,t){function i(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function r(g,v){v.color.getRGB(g.fogColor.value,S1(e)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function a(g,v,x,_,M){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?n(g,v):v.isMeshLambertMaterial?(n(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(n(g,v),h(g,v)):v.isMeshPhongMaterial?(n(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(n(g,v),d(g,v),v.isMeshPhysicalMaterial&&p(g,v,M)):v.isMeshMatcapMaterial?(n(g,v),m(g,v)):v.isMeshDepthMaterial?n(g,v):v.isMeshDistanceMaterial?(n(g,v),y(g,v)):v.isMeshNormalMaterial?n(g,v):v.isLineBasicMaterial?(s(g,v),v.isLineDashedMaterial&&o(g,v)):v.isPointsMaterial?l(g,v,x,_):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,i(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,i(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===yi&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,i(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===yi&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,i(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,i(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let x=t.get(v),_=x.envMap,M=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(I3.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xy),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,g.aoMapTransform))}function s(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,i(v.map,g.mapTransform))}function o(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,x,_){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*x,g.scale.value=_*.5,v.map&&(g.map.value=v.map,i(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,i(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function h(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function d(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function p(g,v,x){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,i(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===yi&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function y(g,v){let x=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function F3(e,t,i,r){let a={},n={};function s(x,_){let M=_.program;r.uniformBlockBinding(x,M,a[x.id])}function o(x,_){let M=a[x.id];M===void 0&&(m(x),M=l(x),a[x.id]=M,x.addEventListener("dispose",g));let S=_.program;r.updateUBOMapping(x,S);let w=t.render.frame;n[x.id]!==w&&(c(x),n[x.id]=w)}function l(x){let _=e.createBuffer(),M=x.__size,S=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,S),e.bindBuffer(e.UNIFORM_BUFFER,null),_}function c(x){let _=a[x.id],M=x.uniforms,S=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let w=0,f=M.length;w<f;w++){let b=M[w];if(Array.isArray(b))for(let A=0,P=b.length;A<P;A++)u(b[A],w,A,S);else u(b,w,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(x,_,M,S){if(d(x,_,M,S)===!0){let w=x.__offset,f=x.value;if(Array.isArray(f)){let b=0;for(let A=0;A<f.length;A++){let P=f[A],L=y(P,!0);h(P,x.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,x.__data)}}function h(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function d(x,_,M,S){let w=x.value,f=_+"_"+M;if(Array.isArray(w)){S[f]===void 0&&(S[f]=[]);let b=S[f],A=!1;for(let P=0;P<w.length;P++)p(w[P],b,P)===!0&&(A=!0);return A}return p(w,S,f)}function p(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let S=_[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){let _=x.uniforms,M=0,S=16;for(let f=0,b=_.length;f<b;f++){let A=Array.isArray(_[f])?_[f]:[_[f]];for(let P=0,L=A.length;P<L;P++){let U=A[P],I=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(_[f])||Array.isArray(U.value),F=M;for(let H=0,ie=I.length;H<ie;H++){let j=I[H],Y=y(j,z),fe=M%S,Ee=fe%Y.boundary,K=fe+Ee;M+=Ee,K!==0&&S-K<Y.storage&&(M+=S-K),H===0&&(F=M),M+=Y.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((M-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let w=M%S;return w>0&&(M+=S-w),x.__size=M,x.__cache={},this}function y(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let _=x.target;_.removeEventListener("dispose",g),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function v(){for(let x in a)e.deleteBuffer(a[x]);a={},n={}}return{bind:s,update:o,dispose:v}}function D3(){return oa===null&&(oa=new ji(U3,16,16,Ja,Yr),oa.name="DFG_LUT",oa.minFilter=oi,oa.magFilter=oi,oa.wrapS=or,oa.wrapT=or,oa.generateMipmaps=!1,oa.needsUpdate=!0),oa}var k_,H_,G_,Fg,zd,Ug,V_,W_,To,Dg,ys,da,yi,Li,En,Ya,lr,Bd,kd,Og,j_,bn,zg,Bg,kg,Hg,Gg,Vg,Wg,jg,Qd,ep,qg,Xg,$g,Yg,Jg,Zg,Kg,Qg,ev,Nc,Fc,Uc,Ss,Dc,Oc,zc,Bc,Zo,tv,iv,ha,tp,ip,rp,ap,np,sp,op,Hd,rv,wu,Xr,Ia,Ms,bs,An,or,Uo,Vt,Ao,q_,kc,X_,oi,lp,$_,$r,Y_,sr,cp,up,Es,Su,Cr,Ii,Yr,Eu,Tu,Rn,hp,dp,pp,fp,Ni,pa,la,Au,Ko,Ja,Ru,J_,Cu,Ro,Co,Po,Lo,Hc,Gc,Vc,Wc,jc,qc,Xc,$c,Yc,Do,Jc,Zc,Kc,Qc,eu,tu,iu,ru,au,nu,su,ou,lu,cu,uu,hu,du,pu,fu,mu,Oo,gu,av,nv,sv,zo,vu,Rc,Gd,wn,Sn,Bo,Pu,mp,Z_,K_,Q_,ov,eM,tM,iM,Na,lv,Ra,nr,Fa,ko,jt,rM,aM,nM,sM,Cc,oM,lM,cM,uM,hM,dM,pM,fM,mM,gM,vM,yM,xM,cv,uv,hv,dv,gp,pv,fv,vp,yp,Lu,Qo,_M,MM,bM,wM,SM,EM,TM,AM,Vd,xr,Cn,RM,CM,PM,LM,IM,mv,Jm,Za,OM,Jr,ki,Zm,Tn,Ts,Mr,re,wi,R,Kh,Km,xt,Qh,Qm,e0,Rt,Jn,xv,eb,ca,tb,ib,td,Ti,zt,bp,Zi,Nu,rb,Fu,ab,tt,Zn,kr,nb,sb,Wa,Il,vr,t0,i0,_r,Uu,ob,r0,Kn,ba,Nl,uo,lb,cb,a0,n0,s0,o0,ub,Qn,id,rd,ad,Zt,Ji,hb,Lc,wv,Hr,hn,Q,Hi,Sv,Du,Cs,Gr,wa,sd,Sa,es,ts,l0,od,ld,cd,ud,hd,dd,Vo,Wi,Ea,Vr,Fl,is,rs,as,ja,qa,dn,ho,Ul,Dl,pn,db,vi,Ol,pb,ft,fb,mb,gb,vb,wp,yb,Sp,xb,Se,_b,po,fd,ti,Mb,Rr,md,ns,yr,fo,ra,zl,Bl,Ze,Ou,$i,Wo,gd,bb,wb,Wr,Sb,Di,el,ss,mo,os,ls,cs,go,Cv,kl,vo,Hl,u0,vd,h0,zu,Vl,d0,Pv,Ta,yd,Wl,jl,Ps,br,p0,fn,ql,f0,Xl,$l,Yl,m0,g0,v0,Jl,Zl,Kl,xd,Ql,y0,ec,Et,yo,x0,_0,M0,xo,ic,_d,b0,Md,Lv,Ep,ji,w0,Tb,Iv,Pr,us,S0,rc,E0,Ab,_o,Mo,Nn,mn,Rb,ac,Pn,T0,Tp,Ib,ar,Nb,Fb,Ub,nc,aa,bd,A0,R0,Db,wd,Gi,sc,Uv,Ki,xu,_u,C0,bo,oc,Sd,P0,Ka,L0,I0,fa,Dv,Ap,N0,Wd,cc,uc,Ir,Ov,zb,Bb,Bu,kb,Hb,tl,Fn,Gb,Ln,Rp,Cp,cr,Bv,Hv,Ls,Pp,Is,qv,hc,dc,Ed,pc,$v,wr,ku,Yv,U0,D0,Td,Ad,Rd,Zr,Ip,Jv,Np,Hu,Fp,Up,Dp,Mu,Zv,jo,il,pw,Pa,r1,fw,n1,o1,Op,Oi,Gu,d1,Kr,m1,Vu,y1,_1,b1,G0,w1,E1,yw,xw,It,zp,Bp,T1,A1,R1,C1,P1,kp,Hp,L1,I1,bw,Ns,U1,Gp,D1,O1,Nr,Un,Vp,Wu,B1,ju,Dn,Wp,Yo,ua,jp,k1,ur,Aa,Aw,Ua,Rw,Cw,hs,Jo,Pw,Lw,Iw,Qa,H1,Cd,X0,$0,qu,gc,vc,sa,Xu,Xa,Y0,J0,mi,Nw,G1,Fw,V1,$u,Uw,W1,j1,q1,qp,X1,Z0,$1,$d,Yu,J1,Z1,Pd,Dw,Ow,K0,Q0,Ld,zw,yc,Xp,Bw,eg,tg,gn,kw,ds,ps,Ju,K1,Q1,vn,Id,Gw,yn,xn,Vw,ey,_n,ig,Ww,Mn,jw,qw,ty,$p,Xw,Yp,$w,Yw,Jw,Zw,Kw,Qw,eS,xc,tS,Jt,iS,iy,rS,aS,nS,sS,oS,lS,cS,rg,Jp,uS,hS,dS,pS,ng,ay,sg,_c,fs,ms,Nd,fS,mS,gS,og,vS,$a,Mc,Fd,yS,xS,_S,lg,cg,MS,bS,wS,ug,bc,hg,SS,wc,ui,ES,Sc,TS,AS,RS,dg,Ec,Ud,CS,PS,LS,IS,Ca,DS,HS,VS,WS,jS,qS,XS,$S,YS,JS,ZS,KS,QS,eE,tE,iE,rE,aE,nE,sE,oE,lE,cE,uE,hE,dE,pE,fE,mE,gE,vE,yE,xE,_E,ME,bE,wE,SE,EE,TE,AE,RE,CE,PE,LE,IE,NE,FE,UE,DE,OE,zE,BE,kE,HE,GE,VE,WE,jE,qE,XE,$E,YE,JE,ZE,KE,QE,eT,tT,iT,rT,aT,nT,sT,oT,lT,cT,uT,hT,dT,pT,fT,mT,gT,vT,yT,xT,_T,MT,bT,wT,ST,ET,TT,AT,RT,CT,PT,LT,IT,NT,FT,UT,DT,OT,zT,BT,kT,HT,GT,VT,WT,jT,qT,XT,$T,YT,JT,ZT,KT,QT,e2,t2,i2,r2,a2,n2,s2,o2,l2,c2,u2,h2,d2,p2,f2,m2,g2,v2,y2,x2,_2,M2,St,Zu,oy,b2,mg,w2,S2,Be,qr,Tc,T2,ly,gg,I2,N2,cy,uy,F2,U2,D2,Zd,X2,dy,py,fy,my,gy,vy,vg,yg,xg,_g,Mg,UA,DA,OA,Dd,Ic,BA,kA,Sg,WA,Ac,JA,KA,e3,i3,a3,o3,l3,c3,v3,M3,b3,w3,S3,Ng,wo,Od,R3,C3,P3,L3,I3,xy,U3,oa,rl,hr=ut(()=>{k_="188",H_={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},G_={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fg=0,zd=1,Ug=2,V_=3,W_=0,To=1,Dg=2,ys=3,da=0,yi=1,Li=2,En=0,Ya=1,lr=2,Bd=3,kd=4,Og=5,j_=6,bn=100,zg=101,Bg=102,kg=103,Hg=104,Gg=200,Vg=201,Wg=202,jg=203,Qd=204,ep=205,qg=206,Xg=207,$g=208,Yg=209,Jg=210,Zg=211,Kg=212,Qg=213,ev=214,Nc=0,Fc=1,Uc=2,Ss=3,Dc=4,Oc=5,zc=6,Bc=7,Zo=0,tv=1,iv=2,ha=0,tp=1,ip=2,rp=3,ap=4,np=5,sp=6,op=7,Hd="attached",rv="detached",wu=300,Xr=301,Ia=302,Ms=303,bs=304,An=1e3,or=1001,Uo=1002,Vt=1003,Ao=1004,q_=1004,kc=1005,X_=1005,oi=1006,lp=1007,$_=1007,$r=1008,Y_=1008,sr=1009,cp=1010,up=1011,Es=1012,Su=1013,Cr=1014,Ii=1015,Yr=1016,Eu=1017,Tu=1018,Rn=1020,hp=35902,dp=35899,pp=1021,fp=1022,Ni=1023,pa=1026,la=1027,Au=1028,Ko=1029,Ja=1030,Ru=1031,J_=1032,Cu=1033,Ro=33776,Co=33777,Po=33778,Lo=33779,Hc=35840,Gc=35841,Vc=35842,Wc=35843,jc=36196,qc=37492,Xc=37496,$c=37488,Yc=37489,Do=37490,Jc=37491,Zc=37808,Kc=37809,Qc=37810,eu=37811,tu=37812,iu=37813,ru=37814,au=37815,nu=37816,su=37817,ou=37818,lu=37819,cu=37820,uu=37821,hu=36492,du=36494,pu=36495,fu=36283,mu=36284,Oo=36285,gu=36286,av=2200,nv=2201,sv=2202,zo=2300,vu=2301,Rc=2302,Gd=2303,wn=2400,Sn=2401,Bo=2402,Pu=2500,mp=2501,Z_=0,K_=1,Q_=2,ov=3200,eM=3201,tM=3202,iM=3203,Na=0,lv=1,Ra="",nr="srgb",Fa="srgb-linear",ko="linear",jt="srgb",rM="",aM="rg",nM="ga",sM=0,Cc=7680,oM=7681,lM=7682,cM=7683,uM=34055,hM=34056,dM=5386,pM=512,fM=513,mM=514,gM=515,vM=516,yM=517,xM=518,cv=519,uv=512,hv=513,dv=514,gp=515,pv=516,fv=517,vp=518,yp=519,Lu=35044,Qo=35048,_M=35040,MM=35045,bM=35049,wM=35041,SM=35046,EM=35050,TM=35042,AM="100",Vd="300 es",xr=2e3,Cn=2001,RM={COMPUTE:"compute",RENDER:"render"},CM={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},PM={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},LM={TEXTURE_COMPARE:"depthTextureCompare"},IM={NONE:0,SHARED:1,FULL:2};mv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mv.Float16Array=Float16Array);Jm={},Za=null;OM={[Nc]:Nc,[Uc]:zc,[Dc]:Dc,[Ss]:Oc,[Fc]:Fc,[zc]:Uc,[Bc]:Bc,[Oc]:Ss},Jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zm=1234567,Tn=Math.PI/180,Ts=180/Math.PI;Mr={DEG2RAD:Tn,RAD2DEG:Ts,generateUUID:Lr,clamp:ht,euclideanModulo:xp,mapLinear:zM,inverseLerp:BM,lerp:Io,damp:kM,pingpong:HM,smoothstep:GM,smootherstep:VM,randInt:WM,randFloat:jM,randFloatSpread:qM,seededRandom:XM,degToRad:$M,radToDeg:YM,isPowerOfTwo:JM,ceilPowerOfTwo:ZM,floorPowerOfTwo:yu,setQuaternionFromProperEuler:KM,normalize:Mp,denormalize:_p},re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],u=i[r+3],h=a[n+0],d=a[n+1],p=a[n+2],m=a[n+3];if(u!==m||o!==h||l!==d||c!==p){let y=o*h+l*d+c*p+u*m;y<0&&(h=-h,d=-d,p=-p,m=-m,y=-y);let g=1-s;if(y<.9995){let v=Math.acos(y),x=Math.sin(v);g=Math.sin(g*v)/x,s=Math.sin(s*v)/x,o=o*g+h*s,l=l*g+d*s,c=c*g+p*s,u=u*g+m*s}else{o=o*g+h*s,l=l*g+d*s,c=c*g+p*s,u=u*g+m*s;let v=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=v,l*=v,c*=v,u*=v}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],u=a[n],h=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+c*u+o*d-l*h,e[t+1]=o*p+c*h+l*u-s*d,e[t+2]=l*p+c*d+s*h-o*u,e[t+3]=c*p-s*u-o*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),u=s(a/2),h=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u+h*d*p;break;case"YZX":this._x=h*c*u+l*d*p,this._y=l*d*u+h*c*p,this._z=l*c*p-h*d*u,this._w=l*c*u-h*d*p;break;case"XZY":this._x=h*c*u-l*d*p,this._y=l*d*u-h*c*p,this._z=l*c*p+h*d*u,this._w=l*c*u+h*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=i+s+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>u){let d=2*Math.sqrt(1+i-s-u);this._w=(c-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>u){let d=2*Math.sqrt(1+s-i-u);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+u-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Km.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Km.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),c=2*(s*t-a*r),u=2*(a*i-n*t);return this.x=t+o*l+n*u-s*c,this.y=i+o*c+s*l-a*u,this.z=r+o*u+a*c-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kh.copy(this).projectOnVector(e),this.sub(Kh)}reflect(e){return this.sub(Kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kh=new R,Km=new wi,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=s,c[3]=t,c[4]=a,c[5]=o,c[6]=i,c[7]=n,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],c=i[4],u=i[7],h=i[2],d=i[5],p=i[8],m=r[0],y=r[3],g=r[6],v=r[1],x=r[4],_=r[7],M=r[2],S=r[5],w=r[8];return a[0]=n*m+s*v+o*M,a[3]=n*y+s*x+o*S,a[6]=n*g+s*_+o*w,a[1]=l*m+c*v+u*M,a[4]=l*y+c*x+u*S,a[7]=l*g+c*_+u*w,a[2]=h*m+d*v+p*M,a[5]=h*y+d*x+p*S,a[8]=h*g+d*_+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8];return t*n*c-t*s*l-i*a*c+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8],u=c*n-s*l,h=s*o-c*a,d=l*a-n*o,p=t*u+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*l-c*i)*m,e[2]=(s*i-r*n)*m,e[3]=h*m,e[4]=(c*t-r*o)*m,e[5]=(r*a-s*t)*m,e[6]=d*m,e[7]=(i*o-l*t)*m,e[8]=(n*t-i*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qh=new xt,Qm=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),e0=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Rt=QM();xv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Jn===void 0&&(Jn=Ho("canvas")),Jn.width=e.width,Jn.height=e.height;let r=Jn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Jn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=La(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(La(t[i]/255)*255):t[i]=La(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eb=0,ca=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(ed(r[n].image)):a.push(ed(r[n]))}else a=ed(r);i.url=a}return t||(e.images[this.uuid]=i),i}};tb=class extends ca{constructor(e=null){Vi('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},ib=0,td=new R,Ti=class Pc extends Jr{constructor(t=Pc.DEFAULT_IMAGE,i=Pc.DEFAULT_MAPPING,r=or,a=or,n=oi,s=$r,o=Ni,l=sr,c=Pc.DEFAULT_ANISOTROPY,u=Ra){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=Lr(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(td).x}get height(){return this.source.getSize(td).y}get depth(){return this.source.getSize(td).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Oe(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case or:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case or:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=wu;Ti.DEFAULT_ANISOTROPY=1;zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],c=n[1],u=n[5],h=n[9],d=n[2],p=n[6],m=n[10];if(Math.abs(o-c)<.01&&Math.abs(l-d)<.01&&Math.abs(h-p)<.01){if(Math.abs(o+c)<.1&&Math.abs(l+d)<.1&&Math.abs(h+p)<.1&&Math.abs(s+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(s+1)/2,v=(u+1)/2,x=(m+1)/2,_=(o+c)/4,M=(l+d)/4,S=(h+p)/4;return g>v&&g>x?g<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(g),r=_/i,a=M/i):v>x?v<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),i=_/r,a=S/r):x<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(x),i=M/a,r=S/a),this.set(i,r,a,t),this}let y=Math.sqrt((p-h)*(p-h)+(l-d)*(l-d)+(c-o)*(c-o));return Math.abs(y)<.001&&(y=1),this.x=(p-h)/y,this.y=(l-d)/y,this.z=(c-o)/y,this.w=Math.acos((s+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bp=class extends Jr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Ti({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ca(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends bp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Nu=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rb=class extends Zi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Nu(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Fu=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ab=class extends Zi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Fu(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},tt=class _v{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,c,u,h,d,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,u,h,d,p,m,y,g)}set(t,i,r,a,n,s,o,l,c,u,h,d,p,m,y,g){let v=this.elements;return v[0]=t,v[4]=i,v[8]=r,v[12]=a,v[1]=n,v[5]=s,v[9]=o,v[13]=l,v[2]=c,v[6]=u,v[10]=h,v[14]=d,v[3]=p,v[7]=m,v[11]=y,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _v().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Zn.setFromMatrixColumn(t,0).length(),n=1/Zn.setFromMatrixColumn(t,1).length(),s=1/Zn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),u=Math.cos(n),h=Math.sin(n);if(t.order==="XYZ"){let d=s*u,p=s*h,m=o*u,y=o*h;i[0]=l*u,i[4]=-l*h,i[8]=c,i[1]=p+m*c,i[5]=d-y*c,i[9]=-o*l,i[2]=y-d*c,i[6]=m+p*c,i[10]=s*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,m=c*u,y=c*h;i[0]=d+y*o,i[4]=m*o-p,i[8]=s*c,i[1]=s*h,i[5]=s*u,i[9]=-o,i[2]=p*o-m,i[6]=y+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,m=c*u,y=c*h;i[0]=d-y*o,i[4]=-s*h,i[8]=m+p*o,i[1]=p+m*o,i[5]=s*u,i[9]=y-d*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*u,p=s*h,m=o*u,y=o*h;i[0]=l*u,i[4]=m*c-p,i[8]=d*c+y,i[1]=l*h,i[5]=y*c+d,i[9]=p*c-m,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*c,m=o*l,y=o*c;i[0]=l*u,i[4]=y-d*h,i[8]=m*h+p,i[1]=h,i[5]=s*u,i[9]=-o*u,i[2]=-c*u,i[6]=p*h+m,i[10]=d-y*h}else if(t.order==="XZY"){let d=s*l,p=s*c,m=o*l,y=o*c;i[0]=l*u,i[4]=-h,i[8]=c*u,i[1]=d*h+y,i[5]=s*u,i[9]=p*h-m,i[2]=m*h-p,i[6]=o*u,i[10]=y*h+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nb,t,sb)}lookAt(t,i,r){let a=this.elements;return vr.subVectors(t,i),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),Wa.crossVectors(r,vr),Wa.lengthSq()===0&&(Math.abs(r.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),Wa.crossVectors(r,vr)),Wa.normalize(),Il.crossVectors(vr,Wa),a[0]=Wa.x,a[4]=Il.x,a[8]=vr.x,a[1]=Wa.y,a[5]=Il.y,a[9]=vr.y,a[2]=Wa.z,a[6]=Il.z,a[10]=vr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],u=r[1],h=r[5],d=r[9],p=r[13],m=r[2],y=r[6],g=r[10],v=r[14],x=r[3],_=r[7],M=r[11],S=r[15],w=a[0],f=a[4],b=a[8],A=a[12],P=a[1],L=a[5],U=a[9],I=a[13],z=a[2],F=a[6],J=a[10],H=a[14],ie=a[3],j=a[7],Y=a[11],fe=a[15];return n[0]=s*w+o*P+l*z+c*ie,n[4]=s*f+o*L+l*F+c*j,n[8]=s*b+o*U+l*J+c*Y,n[12]=s*A+o*I+l*H+c*fe,n[1]=u*w+h*P+d*z+p*ie,n[5]=u*f+h*L+d*F+p*j,n[9]=u*b+h*U+d*J+p*Y,n[13]=u*A+h*I+d*H+p*fe,n[2]=m*w+y*P+g*z+v*ie,n[6]=m*f+y*L+g*F+v*j,n[10]=m*b+y*U+g*J+v*Y,n[14]=m*A+y*I+g*H+v*fe,n[3]=x*w+_*P+M*z+S*ie,n[7]=x*f+_*L+M*F+S*j,n[11]=x*b+_*U+M*J+S*Y,n[15]=x*A+_*I+M*H+S*fe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],m=t[3],y=t[7],g=t[11],v=t[15],x=l*p-c*d,_=o*p-c*h,M=o*d-l*h,S=s*p-c*u,w=s*d-l*u,f=s*h-o*u;return i*(y*x-g*_+v*M)-r*(m*x-g*S+v*w)+a*(m*_-y*S+v*f)-n*(m*M-y*w+g*f)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return i*(s*u-o*c)-r*(n*u-o*l)+a*(n*c-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],m=t[12],y=t[13],g=t[14],v=t[15],x=i*o-r*s,_=i*l-a*s,M=i*c-n*s,S=r*l-a*o,w=r*c-n*o,f=a*c-n*l,b=u*y-h*m,A=u*g-d*m,P=u*v-p*m,L=h*g-d*y,U=h*v-p*y,I=d*v-p*g,z=x*I-_*U+M*L+S*P-w*A+f*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/z;return t[0]=(o*I-l*U+c*L)*F,t[1]=(a*U-r*I-n*L)*F,t[2]=(y*f-g*w+v*S)*F,t[3]=(d*w-h*f-p*S)*F,t[4]=(l*P-s*I-c*A)*F,t[5]=(i*I-a*P+n*A)*F,t[6]=(g*M-m*f-v*_)*F,t[7]=(u*f-d*M+p*_)*F,t[8]=(s*U-o*P+c*b)*F,t[9]=(r*P-i*U-n*b)*F,t[10]=(m*w-y*M+v*x)*F,t[11]=(h*M-u*w-p*x)*F,t[12]=(o*A-s*L-l*b)*F,t[13]=(i*L-r*A+a*b)*F,t[14]=(y*_-m*S-g*x)*F,t[15]=(u*S-h*_+d*x)*F,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,u=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+r,u*l-a*s,0,c*l-a*o,u*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,u=s+s,h=o+o,d=n*c,p=n*u,m=n*h,y=s*u,g=s*h,v=o*h,x=l*c,_=l*u,M=l*h,S=r.x,w=r.y,f=r.z;return a[0]=(1-(y+v))*S,a[1]=(p+M)*S,a[2]=(m-_)*S,a[3]=0,a[4]=(p-M)*w,a[5]=(1-(d+v))*w,a[6]=(g+x)*w,a[7]=0,a[8]=(m+_)*f,a[9]=(g-x)*f,a[10]=(1-(d+y))*f,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Zn.set(a[0],a[1],a[2]).length(),o=Zn.set(a[4],a[5],a[6]).length(),l=Zn.set(a[8],a[9],a[10]).length();n<0&&(s=-s),kr.copy(this);let c=1/s,u=1/o,h=1/l;return kr.elements[0]*=c,kr.elements[1]*=c,kr.elements[2]*=c,kr.elements[4]*=u,kr.elements[5]*=u,kr.elements[6]*=u,kr.elements[8]*=h,kr.elements[9]*=h,kr.elements[10]*=h,i.setFromRotationMatrix(kr),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=xr,l=!1){let c=this.elements,u=2*n/(i-t),h=2*n/(r-a),d=(i+t)/(i-t),p=(r+a)/(r-a),m,y;if(l)m=n/(s-n),y=s*n/(s-n);else if(o===xr)m=-(s+n)/(s-n),y=-2*s*n/(s-n);else if(o===Cn)m=-s/(s-n),y=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=xr,l=!1){let c=this.elements,u=2/(i-t),h=2/(r-a),d=-(i+t)/(i-t),p=-(r+a)/(r-a),m,y;if(l)m=1/(s-n),y=s/(s-n);else if(o===xr)m=-2/(s-n),y=-(s+n)/(s-n);else if(o===Cn)m=-1/(s-n),y=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Zn=new R,kr=new tt,nb=new R(0,0,0),sb=new R(1,1,1),Wa=new R,Il=new R,vr=new R,t0=new tt,i0=new wi,_r=class Mv{constructor(t=0,i=0,r=0,a=Mv.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,n),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return t0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(t0,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return i0.setFromEuler(this),this.setFromQuaternion(i0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER="XYZ";Uu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ob=0,r0=new R,Kn=new wi,ba=new tt,Nl=new R,uo=new R,lb=new R,cb=new wi,a0=new R(1,0,0),n0=new R(0,1,0),s0=new R(0,0,1),o0={type:"added"},ub={type:"removed"},Qn={type:"childadded",child:null},id={type:"childremoved",child:null},rd=!0,ad=!0,Zt=class bv extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bv.DEFAULT_UP.clone();let t=new R,i=new _r,r=new wi,a=new R(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new tt},normalMatrix:{value:new xt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=rd,this.matrixWorldAutoUpdate=ad,this.matrixWorldNeedsUpdate=!1,this.layers=new Uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Kn.setFromAxisAngle(t,i),this.quaternion.multiply(Kn),this}rotateOnWorldAxis(t,i){return Kn.setFromAxisAngle(t,i),this.quaternion.premultiply(Kn),this}rotateX(t){return this.rotateOnAxis(a0,t)}rotateY(t){return this.rotateOnAxis(n0,t)}rotateZ(t){return this.rotateOnAxis(s0,t)}translateOnAxis(t,i){return r0.copy(t).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(a0,t)}translateY(t){return this.translateOnAxis(n0,t)}translateZ(t){return this.translateOnAxis(s0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ba.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Nl.copy(t):Nl.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ba.lookAt(uo,Nl,this.up):ba.lookAt(Nl,uo,this.up),this.quaternion.setFromRotationMatrix(ba),a&&(ba.extractRotation(a.matrixWorld),Kn.setFromRotationMatrix(ba),this.quaternion.premultiply(Kn.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(o0),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ub),id.child=t,this.dispatchEvent(id),id.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ba.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ba.multiply(t.parent.matrixWorld)),t.applyMatrix4(ba),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(o0),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,lb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,cb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];n(t.shapes,h)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),u=s(t.images),h=s(t.shapes),d=s(t.skeletons),p=s(t.animations),m=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),u.length>0&&(r.images=u),h.length>0&&(r.shapes=h),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),m.length>0&&(r.nodes=m)}return r.object=a,r;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad=t}};Zt.DEFAULT_UP=new R(0,1,0);Ji=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hb={type:"move"},Lc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let m of e.hand.values()){let y=t.getJointPose(m,i),g=this._getHandJoint(l,m);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(hb)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ji;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},hn={h:0,s:0,l:0};Q=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Rt.workingColorSpace){if(e=xp(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=nd(n,a,e+1/3),this.g=nd(n,a,e),this.b=nd(n,a,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=nr){function i(a){a!==void 0&&parseFloat(a)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nr){let i=wv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nr){return Rt.workingToColorSpace(Hi.copy(this),e),Math.round(ht(Hi.r*255,0,255))*65536+Math.round(ht(Hi.g*255,0,255))*256+Math.round(ht(Hi.b*255,0,255))}getHexString(e=nr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Hi.copy(this),t);let i=Hi.r,r=Hi.g,a=Hi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=c<=.5?u/(n+s):u/(2-n-s),n){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Hi.copy(this),t),e.r=Hi.r,e.g=Hi.g,e.b=Hi.b,e}getStyle(e=nr){Rt.workingToColorSpace(Hi.copy(this),e);let t=Hi.r,i=Hi.g,r=Hi.b;return e!==nr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(hn),Hr.s===0&&(Hr.h=hn.h),hn.s===0&&(hn.h=Hr.h);let i=Io(Hr.h,hn.h,t),r=Io(Hr.s,hn.s,t),a=Io(Hr.l,hn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hi=new Q;Q.NAMES=wv;Sv=class Ev{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(t),this.density=i}clone(){return new Ev(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Du=class Tv{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Q(t),this.near=i,this.far=r}clone(){return new Tv(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cs=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gr=new R,wa=new R,sd=new R,Sa=new R,es=new R,ts=new R,l0=new R,od=new R,ld=new R,cd=new R,ud=new zt,hd=new zt,dd=new zt,Vo=class gs{constructor(t=new R,i=new R,r=new R){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Gr.subVectors(t,i),a.cross(Gr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Gr.subVectors(a,i),wa.subVectors(r,i),sd.subVectors(t,i);let s=Gr.dot(Gr),o=Gr.dot(wa),l=Gr.dot(sd),c=wa.dot(wa),u=wa.dot(sd),h=s*c-o*o;if(h===0)return n.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,m=(s*u-o*l)*d;return n.set(1-p-m,m,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Sa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Sa.x),l.addScaledVector(s,Sa.y),l.addScaledVector(o,Sa.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return ud.setScalar(0),hd.setScalar(0),dd.setScalar(0),ud.fromBufferAttribute(t,i),hd.fromBufferAttribute(t,r),dd.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(ud,n.x),s.addScaledVector(hd,n.y),s.addScaledVector(dd,n.z),s}static isFrontFacing(t,i,r,a){return Gr.subVectors(r,i),wa.subVectors(t,i),Gr.cross(wa).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gr.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Gr.cross(wa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return gs.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return gs.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return gs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;es.subVectors(a,r),ts.subVectors(n,r),od.subVectors(t,r);let l=es.dot(od),c=ts.dot(od);if(l<=0&&c<=0)return i.copy(r);ld.subVectors(t,a);let u=es.dot(ld),h=ts.dot(ld);if(u>=0&&h<=u)return i.copy(a);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),i.copy(r).addScaledVector(es,s);cd.subVectors(t,n);let p=es.dot(cd),m=ts.dot(cd);if(m>=0&&p<=m)return i.copy(n);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),i.copy(r).addScaledVector(ts,o);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return l0.subVectors(n,a),o=(h-u)/(h-u+(p-m)),i.copy(a).addScaledVector(l0,o);let v=1/(g+y+d);return s=y*v,o=d*v,i.copy(r).addScaledVector(es,s).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Vr):Vr.fromBufferAttribute(a,n),Vr.applyMatrix4(e.matrixWorld),this.expandByPoint(Vr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vr),Vr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ho),Ul.subVectors(this.max,ho),is.subVectors(e.a,ho),rs.subVectors(e.b,ho),as.subVectors(e.c,ho),!pd(db,is,rs,as,Ul)))return!1;ja.subVectors(rs,is),qa.subVectors(as,rs),dn.subVectors(is,as);let t=[0,-ja.z,ja.y,0,-qa.z,qa.y,0,-dn.z,dn.y,ja.z,0,-ja.x,qa.z,0,-qa.x,dn.z,0,-dn.x,-ja.y,ja.x,0,-qa.y,qa.x,0,-dn.y,dn.x,0];return pd(t,is,rs,as,Ul)?(Dl.crossVectors(ja,qa),t=[Dl.x,Dl.y,Dl.z],pd(t,is,rs,as,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ea),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ea=[new R,new R,new R,new R,new R,new R,new R,new R],Vr=new R,Fl=new Wi,is=new R,rs=new R,as=new R,ja=new R,qa=new R,dn=new R,ho=new R,Ul=new R,Dl=new R,pn=new R,db=[1,0,0,0,1,0,0,0,1];vi=new R,Ol=new re,pb=0,ft=class extends Jr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lu,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?Iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix3(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_p(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mp(e,this.array)}},fb=class extends ft{constructor(e,t,i){super(new Int8Array(e),t,i)}},mb=class extends ft{constructor(e,t,i){super(new Uint8Array(e),t,i)}},gb=class extends ft{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},vb=class extends ft{constructor(e,t,i){super(new Int16Array(e),t,i)}},wp=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}},yb=class extends ft{constructor(e,t,i){super(new Int32Array(e),t,i)}},Sp=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}},xb=class extends ft{constructor(e,t,i){typeof Float16Array<"u"?super(new Float16Array(e),t,i):(Vi("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,i)),this.isFloat16BufferAttribute=!0}},Se=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},_b=new Wi,po=new R,fd=new R,ti=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_b.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(po,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(fd)),this.expandByPoint(po.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mb=0,Rr=new tt,md=new Zt,ns=new R,yr=new Wi,fo=new Wi,ra=new R,zl=new R,Bl=new R,Ze=class Av extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(NM(t)?Sp:wp)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new xt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rr.makeRotationFromQuaternion(t),this.applyMatrix4(Rr),this}rotateX(t){return Rr.makeRotationX(t),this.applyMatrix4(Rr),this}rotateY(t){return Rr.makeRotationY(t),this.applyMatrix4(Rr),this}rotateZ(t){return Rr.makeRotationZ(t),this.applyMatrix4(Rr),this}translate(t,i,r){return Rr.makeTranslation(t,i,r),this.applyMatrix4(Rr),this}scale(t,i,r){return Rr.makeScale(t,i,r),this.applyMatrix4(Rr),this}lookAt(t){return md.lookAt(t),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Se(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];yr.setFromBufferAttribute(n),this.morphTargetsRelative?(zl.addVectors(this.boundingBox.min,yr.min),Bl.addVectors(this.boundingBox.max,yr.max),this.boundingBox.expandByPoint(zl),this.boundingBox.expandByPoint(Bl)):(this.boundingBox.expandByPoint(yr.min),this.boundingBox.expandByPoint(yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let r=this.boundingSphere.center;if(yr.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];fo.setFromBufferAttribute(o),this.morphTargetsRelative?(zl.addVectors(yr.min,fo.min),Bl.addVectors(yr.max,fo.max),yr.expandByPoint(zl),yr.expandByPoint(Bl)):(yr.expandByPoint(fo.min),yr.expandByPoint(fo.max))}yr.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)ra.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(ra));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ra.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(t,c),ra.add(ns)),a=Math.max(a,r.distanceToSquared(ra))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new ft(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(r.count);for(let A=0;A<r.count;A++)o[A]=new R,l[A]=new R;let u=new R,h=new R,d=new R,p=new re,m=new re,y=new re,g=new R,v=new R;function x(A,P,L){c[A]=c[P]=c[L]=1,u.fromBufferAttribute(r,A),h.fromBufferAttribute(r,P),d.fromBufferAttribute(r,L),p.fromBufferAttribute(n,A),m.fromBufferAttribute(n,P),y.fromBufferAttribute(n,L),h.sub(u),d.sub(u),m.sub(p),y.sub(p);let U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(U),v.copy(d).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(U),o[A].add(g),o[P].add(g),o[L].add(g),l[A].add(v),l[P].add(v),l[L].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,P=_.length;A<P;++A){let L=_[A],U=L.start,I=L.count;for(let z=U,F=Math.min(t.count,U+I);z<F;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new R,S=new R,w=new R,f=new R;function b(A){w.fromBufferAttribute(a,A),f.copy(w);let P=o[A];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),S.crossVectors(f,P);let L=S.dot(l[A])<0?-1:1;s.setXYZW(A,M.x,M.y,M.z,L)}for(let A=0,P=r.count;A<P;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ft(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new R,n=new R,s=new R,o=new R,l=new R,c=new R,u=new R,h=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);a.fromBufferAttribute(i,m),n.fromBufferAttribute(i,y),s.fromBufferAttribute(i,g),u.subVectors(s,n),h.subVectors(a,n),u.cross(h),o.fromBufferAttribute(r,m),l.fromBufferAttribute(r,y),c.fromBufferAttribute(r,g),o.add(u),l.add(u),c.add(u),r.setXYZ(m,o.x,o.y,o.z),r.setXYZ(y,l.x,l.y,l.z),r.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),u.subVectors(s,n),h.subVectors(a,n),u.cross(h),r.setXYZ(d+0,u.x,u.y,u.z),r.setXYZ(d+1,u.x,u.y,u.z),r.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)ra.fromBufferAttribute(t,i),ra.normalize(),t.setXYZ(i,ra.x,ra.y,ra.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let v=0;v<u;v++)d[m++]=c[p++]}return new ft(d,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Av,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(i))}let n=t.morphAttributes;for(let c in n){let u=[],h=n[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(i));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=Lr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=c0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=c0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};$i=new R,Wo=class Rv{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t!==void 0?Iu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)$i.fromBufferAttribute(this,i),$i.applyMatrix4(t),this.setXYZ(i,$i.x,$i.y,$i.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)$i.fromBufferAttribute(this,i),$i.applyNormalMatrix(t),this.setXYZ(i,$i.x,$i.y,$i.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)$i.fromBufferAttribute(this,i),$i.transformDirection(t),this.setXYZ(i,$i.x,$i.y,$i.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new ft(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Rv(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):_p(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):Mp(t,this.data.array)}},gd=new R,bb=new R,wb=new xt,Wr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=gd.subVectors(i,t).cross(bb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(gd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wb.getNormalMatrix(e),r=this.coplanarPoint(gd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sb=0,Di=class extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Ya,this.side=da,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=ep,this.blendEquation=bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},el=class extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mo=new R,os=new R,ls=new R,cs=new re,go=new re,Cv=new tt,kl=new R,vo=new R,Hl=new R,u0=new re,vd=new re,h0=new re,zu=class extends Zt{constructor(e=new el){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new Ze;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ou(t,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new Wo(i,3,0,!1)),ss.setAttribute("uv",new Wo(i,2,3,!1))}this.geometry=ss,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Cv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;Gl(kl.set(-.5,-.5,0),ls,n,os,r,a),Gl(vo.set(.5,-.5,0),ls,n,os,r,a),Gl(Hl.set(.5,.5,0),ls,n,os,r,a),u0.set(0,0),vd.set(1,0),h0.set(1,1);let s=e.ray.intersectTriangle(kl,vo,Hl,!1,mo);if(s===null&&(Gl(vo.set(-.5,.5,0),ls,n,os,r,a),vd.set(0,1),s=e.ray.intersectTriangle(kl,Hl,vo,!1,mo),s===null))return;let o=e.ray.origin.distanceTo(mo);o<e.near||o>e.far||t.push({distance:o,point:mo.clone(),uv:Vo.getInterpolation(mo,kl,vo,Hl,u0,vd,h0,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Vl=new R,d0=new R,Pv=class extends Zt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,r=t.length;i<r;i++){let a=t[i];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,i=0){t=Math.abs(t);let r=this.levels,a;for(a=0;a<r.length&&!(t<r[a].distance);a++);return r.splice(a,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let r=t.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),e<a)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){Vl.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Vl);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Vl.setFromMatrixPosition(e.matrixWorld),d0.setFromMatrixPosition(this.matrixWorld);let i=Vl.distanceTo(d0)/e.zoom;t[0].object.visible=!0;let r,a;for(r=1,a=t.length;r<a;r++){let n=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(n-=n*t[r].hysteresis),i>=n)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<a&&t[r].hysteresis>0){let n=t[r].distance,s=n*(1-Math.min(t[r].hysteresis,1));i>s&&(t[r].object.visible=!0,this._transitionProgress=(i-s)/(n-s),r++)}for(;r<a;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let i=this.levels;for(let r=0,a=i.length;r<a;r++){let n=i[r];t.object.levels.push({object:n.object.uuid,distance:n.distance,hysteresis:n.hysteresis})}return t}},Ta=new R,yd=new R,Wl=new R,jl=new R,Ps=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ta)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ta.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ta.copy(this.origin).addScaledVector(this.direction,t),Ta.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yd.copy(e).add(t).multiplyScalar(.5),Wl.copy(t).sub(e).normalize(),jl.copy(this.origin).sub(yd);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Wl),s=jl.dot(this.direction),o=-jl.dot(Wl),l=jl.lengthSq(),c=Math.abs(1-n*n),u,h,d,p;if(c>0)if(u=n*o-s,h=n*s-o,p=a*c,u>=0)if(h>=-p)if(h<=p){let m=1/c;u*=m,h*=m,d=u*(u+n*h+2*s)+h*(n*u+h+2*o)+l}else h=a,u=Math.max(0,-(n*h+s)),d=-u*u+h*(h+2*o)+l;else h=-a,u=Math.max(0,-(n*h+s)),d=-u*u+h*(h+2*o)+l;else h<=-p?(u=Math.max(0,-(-n*a+s)),h=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+h*(h+2*o)+l):h<=p?(u=0,h=Math.min(Math.max(-a,-o),a),d=h*(h+2*o)+l):(u=Math.max(0,-(n*a+s)),h=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+h*(h+2*o)+l);else h=n>0?-a:a,u=Math.max(0,-(n*h+s)),d=-u*u+h*(h+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yd).addScaledVector(Wl,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ta.subVectors(e.center,this.origin);let i=Ta.dot(this.direction),r=Ta.dot(Ta)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),c>=0?(a=(e.min.y-h.y)*c,n=(e.max.y-h.y)*c):(a=(e.max.y-h.y)*c,n=(e.min.y-h.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u):(s=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ta)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,u=e.x-n.x,h=e.y-n.y,d=e.z-n.z,p=t.x-n.x,m=t.y-n.y,y=t.z-n.z,g=i.x-n.x,v=i.y-n.y,x=i.z-n.z,_=Math.abs(o),M=Math.abs(l),S=Math.abs(c),w,f,b,A,P,L,U,I,z,F,J,H;if(_>=M&&_>=S?(b=o,L=u,z=p,H=g,o>=0?(w=l,f=c,A=h,P=d,U=m,I=y,F=v,J=x):(w=c,f=l,A=d,P=h,U=y,I=m,F=x,J=v)):M>=S?(b=l,L=h,z=m,H=v,l>=0?(w=c,f=o,A=d,P=u,U=y,I=p,F=x,J=g):(w=o,f=c,A=u,P=d,U=p,I=y,F=g,J=x)):(b=c,L=d,z=y,H=x,c>=0?(w=o,f=l,A=u,P=h,U=p,I=m,F=g,J=v):(w=l,f=o,A=h,P=u,U=m,I=p,F=v,J=g)),b===0)return null;let ie=w/b,j=f/b,Y=1/b,fe=A-ie*L,Ee=P-j*L,K=U-ie*z,le=I-j*z,Te=F-ie*H,Re=J-j*H,me=Te*le-Re*K,V=fe*Re-Ee*Te,qe=K*Ee-le*fe;if(r){if(me<0||V<0||qe<0)return null}else if((me<0||V<0||qe<0)&&(me>0||V>0||qe>0))return null;let ct=me+V+qe;if(ct===0)return null;let Ge=Y*(me*L+V*z+qe*H);return(ct>0?Ge<0:Ge>0)?null:this.at(Ge/ct,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},br=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},p0=new tt,fn=new Ps,ql=new ti,f0=new R,Xl=new R,$l=new R,Yl=new R,m0=new R,g0=new R,v0=new R,Jl=new re,Zl=new re,Kl=new re,xd=new zt,Ql=new zt,y0=new R,ec=new R,Et=class extends Zt{constructor(e=new Ze,t=new br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){Ql.setScalar(0);for(let l=0,c=n.length;l<c;l++){let u=o[l];u!==0&&(xd.fromBufferAttribute(n[l],t),s?Ql.addScaledVector(xd,u):Ql.addScaledVector(xd.sub(i),u))}i.add(Ql)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(a),fn.copy(e.ray).recast(e.near),!(ql.containsPoint(fn.origin)===!1&&(fn.intersectSphere(ql,f0)===null||fn.origin.distanceToSquared(f0)>(e.far-e.near)**2))&&(p0.copy(a).invert(),fn.copy(e.ray).applyMatrix4(p0),!(i.boundingBox!==null&&fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fn)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,h=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,m=h.length;p<m;p++){let y=h[p],g=n[y.materialIndex],v=Math.max(y.start,d.start),x=Math.min(s.count,Math.min(y.start+y.count,d.start+d.count));for(let _=v,M=x;_<M;_+=3){let S=s.getX(_),w=s.getX(_+1),f=s.getX(_+2);r=tc(this,g,e,i,l,c,u,S,w,f),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(s.count,d.start+d.count);for(let y=p,g=m;y<g;y+=3){let v=s.getX(y),x=s.getX(y+1),_=s.getX(y+2);r=tc(this,n,e,i,l,c,u,v,x,_),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,m=h.length;p<m;p++){let y=h[p],g=n[y.materialIndex],v=Math.max(y.start,d.start),x=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let _=v,M=x;_<M;_+=3){let S=_,w=_+1,f=_+2;r=tc(this,g,e,i,l,c,u,S,w,f),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let y=p,g=m;y<g;y+=3){let v=y,x=y+1,_=y+2;r=tc(this,n,e,i,l,c,u,v,x,_),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};yo=new zt,x0=new zt,_0=new zt,M0=new zt,xo=new zt,ic=new R,_d=new ti,b0=new tt,Md=new Ps,Lv=class extends Et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hd,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ic),this.boundingBox.expandByPoint(ic)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ic),this.boundingSphere.expandByPoint(ic)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_d.copy(this.boundingSphere),_d.applyMatrix4(r),e.ray.intersectsSphere(_d)!==!1&&(b0.copy(r).invert(),Md.copy(e.ray).applyMatrix4(b0),!(this.boundingBox!==null&&Md.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Md)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(xo.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,xo),i.x=xo.x,i.y=xo.y,i.z=xo.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new zt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rv?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;x0.fromBufferAttribute(r.attributes.skinIndex,e),_0.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(yo.copy(t),t.set(0,0,0,0)):(yo.set(t.x,t.y,t.z,1),t.set(0,0,0)),yo.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let n=_0.getComponent(a);if(n!==0){let s=x0.getComponent(a);M0.copy(yo).applyMatrix4(i.boneInverses[s]).applyMatrix4(i.bones[s].matrixWorld),t.addScaledVector(M0,n)}}return t.isVector4&&(t.w=yo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ep=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ji=class extends Ti{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Vt,c=Vt,u,h){super(null,n,s,o,l,c,r,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},w0=new tt,Tb=new tt,Iv=class Nv{constructor(t=[],i=[]){this.uuid=Lr(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new tt;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:Tb;w0.multiplyMatrices(o,i[n]),w0.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Nv(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new ji(i,t,t,Ni,Ii);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(Oe("Skeleton: No bone found with UUID:",n),s=new Ep),this.bones.push(s),this.boneInverses.push(new tt().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},Pr=class extends ft{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new tt,S0=new tt,rc=[],E0=new Wi,Ab=new tt,_o=new Et,Mo=new ti,Nn=class extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ab)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),E0.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(E0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),Mo.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),e.ray.intersectsSphere(Mo)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,us),S0.multiplyMatrices(i,us),_o.matrixWorld=S0,_o.raycast(e,rc);for(let n=0,s=rc.length;n<s;n++){let o=rc[n];o.instanceId=a,o.object=this,t.push(o)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(r*this.count),r,this.count,Au,Ii));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mn=new ti,Rb=new re(.5,.5),ac=new R,Pn=class{constructor(e=new Wr,t=new Wr,i=new Wr,r=new Wr,a=new Wr,n=new Wr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xr,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],u=a[5],h=a[6],d=a[7],p=a[8],m=a[9],y=a[10],g=a[11],v=a[12],x=a[13],_=a[14],M=a[15];if(r[0].setComponents(l-n,d-c,g-p,M-v).normalize(),r[1].setComponents(l+n,d+c,g+p,M+v).normalize(),r[2].setComponents(l+s,d+u,g+m,M+x).normalize(),r[3].setComponents(l-s,d-u,g-m,M-x).normalize(),i)r[4].setComponents(o,h,y,_).normalize(),r[5].setComponents(l-o,d-h,g-y,M-_).normalize();else if(r[4].setComponents(l-o,d-h,g-y,M-_).normalize(),t===xr)r[5].setComponents(l+o,d+h,g+y,M+_).normalize();else if(t===Cn)r[5].setComponents(o,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mn)}intersectsSprite(e){mn.center.set(0,0,0);let t=Rb.distanceTo(e.center);return mn.radius=.7071067811865476+t,mn.applyMatrix4(e.matrixWorld),this.intersectsSphere(mn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ac.x=r.normal.x>0?e.max.x:e.min.x,ac.y=r.normal.y>0?e.max.y:e.min.y,ac.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},T0=new tt,Tp=class Fv{constructor(){this.coordinateSystem=xr,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];T0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Pn),r[a].setFromProjectionMatrix(T0,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Pn),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Fv().copy(this)}};Ib=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},ar=new tt,Nb=new Q(1,1,1),Fb=new Pn,Ub=new Tp,nc=new Wi,aa=new ti,bd=new R,A0=new R,R0=new R,Db=new R,wd=new Ib,Gi=new Et,sc=[];Uv=class extends Et{constructor(e,t,i=t*2,r){super(new Ze,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,i=t[e-1];return i===void 0&&(i=this._createIndirectTexture(),t[e-1]=i),i}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new ji(t,e,e,Ko,Cr)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new ji(t,e,e,Ni,Ii);this._matricesTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new ji(t,e,e,Ni,Ii);i.colorSpace=Rt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:o,normalized:l}=n,c=new s.constructor(i*o),u=new ft(c,o,l);t.setAttribute(a,u)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ft(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,ar),this.getBoundingBoxAt(a,nc).applyMatrix4(ar),e.union(nc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,ar),this.getBoundingSphereAt(a,aa).applyMatrix4(ar),e.union(aa)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=Ym(this._availableInstanceIds),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;ar.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Nb.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(s=Ym(this._availableGeometryIds),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let o=s.vertexStart,l=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let c in i.attributes){let u=t.getAttribute(c),h=i.getAttribute(c);Ob(u,h,o);let d=u.itemSize;for(let p=u.count,m=l;p<m;p++){let y=o+p;for(let g=0;g<d;g++)h.setComponent(y,g,0)}h.needsUpdate=!0,h.addUpdateRange(o*d,l*d)}if(r){let c=s.indexStart,u=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let h=0;h<n.count;h++)a.setX(c+h,o+n.getX(h));for(let h=n.count,d=u;h<d;h++)a.setX(c+h,o);a.needsUpdate=!0,a.addUpdateRange(c,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,$m(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,$m(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let o=r[n],l=i[o];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:c,vertexStart:u,reservedIndexCount:h}=l,d=a.index,p=d.array,m=e-u;for(let y=c;y<c+h;y++)p[y]=p[y]+m;d.array.copyWithin(t,c,c+h),d.addUpdateRange(t,h),d.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:c,reservedVertexCount:u}=l,h=a.attributes;for(let d in h){let p=h[d],{array:m,itemSize:y}=p;m.copyWithin(e*y,c*y,(c+u)*y),p.addUpdateRange(e*y,u*y),p.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new Wi,n=i.index,s=i.attributes.position;for(let o=r.start,l=r.start+r.count;o<l;o++){let c=o;n&&(c=n.getX(c)),a.expandByPoint(bd.fromBufferAttribute(s,c))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new ti;this.getBoundingBoxAt(e,nc),nc.getCenter(a.center);let n=i.index,s=i.attributes.position,o=0;for(let l=r.start,c=r.start+r.count;l<c;l++){let u=l;n&&(u=n.getX(u)),bd.fromBufferAttribute(s,u),o=Math.max(o,a.center.distanceToSquared(bd))}a.radius=Math.sqrt(o),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Cb);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);na(this._multiDrawCounts,r),na(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a;let n=new Int32Array(e),s=new Int32Array(e),o=new Int32Array(e);na(this._mergedDrawCounts,n),na(this._mergedDrawStarts,s),na(this._mergedDrawInstanceCounts,o),this._mergedDrawCounts=n,this._mergedDrawStarts=s,this._mergedDrawInstanceCounts=o,this._maxInstanceCount=e;let l=this._indirectTexture,c=this._matricesTexture,u=this._colorsTexture;l.dispose(),this._indirectTexture=this._createIndirectTexture(),na(l.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),c.dispose(),this._initMatricesTexture(),na(c.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),na(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ze,this._initializeGeometry(r));let a=this.geometry;r.index&&na(r.index.array,a.index.array);for(let n in r.attributes)na(r.attributes[n].array,a.attributes[n].array);this._visibilityChanged=!0}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(a),e.ray.intersectsSphere(aa)!==!1){Gi.material=this.material,Gi.geometry.index=n.index,Gi.geometry.attributes=n.attributes,Gi.geometry.boundingBox===null&&(Gi.geometry.boundingBox=new Wi),Gi.geometry.boundingSphere===null&&(Gi.geometry.boundingSphere=new ti);for(let s=0,o=i.length;s<o;s++){if(!i[s].visible||!i[s].active)continue;let l=i[s].geometryIndex,c=r[l];Gi.geometry.setDrawRange(c.start,c.count),this.getMatrixAt(s,Gi.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,Gi.geometry.boundingBox),this.getBoundingSphereAt(l,Gi.geometry.boundingSphere),Gi.raycast(e,sc);for(let u=0,h=sc.length;u<h;u++){let d=sc[u];d.object=this,d.batchId=s,t.push(d)}sc.length=0}Gi.material=null,Gi.geometry.index=null,Gi.geometry.attributes={},Gi.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(i=>({...i})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,i,r="multiDraw",a=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=t.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,o=1;i.wireframe&&(o=2,s=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,y=this.perObjectFrustumCulled,g=a.image.data,v=e.isArrayCamera?Ub:Fb;y&&(e.isArrayCamera?v.setFromArrayCamera(e):(ar.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(ar,e.coordinateSystem,e.reversedDepth)));let x=0,_=0;if(this.sortObjects){ar.copy(this.matrixWorld).invert(),A0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ar),R0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(ar);for(let w=0,f=l.length;w<f;w++)if(l[w].visible&&l[w].active){let b=l[w].geometryIndex;this.getMatrixAt(w,ar),this.getBoundingSphereAt(b,aa).applyMatrix4(ar);let A=!1;if(y&&(A=!v.intersectsSphere(aa)),!A){let P=m[b],L=Db.subVectors(aa.center,A0).dot(R0);wd.push(P.start,P.count,L,w)}}let M=wd.list,S=this.customSort;S===null?M.sort(i.transparent?Lb:Pb):S.call(this,M,e);for(let w=0,f=M.length;w<f;w++){let b=M[w],A=b.start*s*o,P=b.count*o;r==="merged"?_>0&&h[_-1]===A&&d[_-1]===P?p[_-1]++:(h[_]=A,d[_]=P,p[_]=1,_++):(c[x]=A,u[x]=P),g[x]=b.index,x++}wd.reset()}else for(let M=0,S=l.length;M<S;M++)if(l[M].visible&&l[M].active){let w=l[M].geometryIndex,f=!1;if(y&&(this.getMatrixAt(M,ar),this.getBoundingSphereAt(w,aa).applyMatrix4(ar),f=!v.intersectsSphere(aa)),!f){let b=m[w],A=b.start*s*o,P=b.count*o;r==="merged"?_>0&&h[_-1]===A&&d[_-1]===P?p[_-1]++:(h[_]=A,d[_]=P,p[_]=1,_++):(c[x]=A,u[x]=P),g[x]=M,x++}}a.needsUpdate=!0,this._multiDrawCount=x,this._mergedDrawCount=_,this._multiDrawBytesPerElement=s,this._visibilityChanged=!1}onBeforeRender(e,t,i,r,a){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,r,a)}onBeforeShadow(e,t,i,r,a,n){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,a,n)}},Ki=class extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xu=new R,_u=new R,C0=new tt,bo=new Ps,oc=new ti,Sd=new R,P0=new R,Ka=class extends Zt{constructor(e=new Ze,t=new Ki){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)xu.fromBufferAttribute(t,r-1),_u.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=xu.distanceTo(_u);e.setAttribute("lineDistance",new Se(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),oc.radius+=a,e.ray.intersectsSphere(oc)===!1)return;C0.copy(r).invert(),bo.copy(e.ray).applyMatrix4(C0);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let p=h,m=d-1;p<m;p+=l){let y=c.getX(p),g=c.getX(p+1),v=lc(this,e,bo,o,y,g,p);v&&t.push(v)}if(this.isLineLoop){let p=c.getX(d-1),m=c.getX(h),y=lc(this,e,bo,o,p,m,d-1);y&&t.push(y)}}else{let h=Math.max(0,n.start),d=Math.min(u.count,n.start+n.count);for(let p=h,m=d-1;p<m;p+=l){let y=lc(this,e,bo,o,p,p+1,p);y&&t.push(y)}if(this.isLineLoop){let p=lc(this,e,bo,o,d-1,h,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};L0=new R,I0=new R,fa=class extends Ka{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)L0.fromBufferAttribute(t,r),I0.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+L0.distanceTo(I0);e.setAttribute("lineDistance",new Se(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dv=class extends Ka{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ap=class extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},N0=new tt,Wd=new Ps,cc=new ti,uc=new R,Ir=class extends Zt{constructor(e=new Ze,t=new Ap){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(r),cc.radius+=a,e.ray.intersectsSphere(cc)===!1)return;N0.copy(r).invert(),Wd.copy(e.ray).applyMatrix4(N0);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,c=i.attributes.position;if(l!==null){let u=Math.max(0,n.start),h=Math.min(l.count,n.start+n.count);for(let d=u,p=h;d<p;d++){let m=l.getX(d);uc.fromBufferAttribute(c,m),F0(uc,m,o,r,e,t,this)}}else{let u=Math.max(0,n.start),h=Math.min(c.count,n.start+n.count);for(let d=u,p=h;d<p;d++)uc.fromBufferAttribute(c,d),F0(uc,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};Ov=class extends Ti{constructor(e,t,i,r,a=oi,n=oi,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let c=this;function u(){c.needsUpdate=!0,c._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},zb=class extends Ov{constructor(e,t,i,r,a,n,s,o){super({},e,t,i,r,a,n,s,o),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Bb=class extends Ti{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Vt,this.minFilter=Vt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new ca(Object.assign({},e.image)),this}},Bu=class extends Ti{constructor(e=[],t,i,r,a,n,s,o,l,c,u,h){super(null,n,s,o,l,c,r,a,u,h),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},kb=class extends Bu{constructor(e,t,i,r,a,n){super(e,t,i,a,n),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=or,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hb=class extends Bu{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,Xr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},tl=class extends Ti{constructor(e=[],t=Xr,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fn=class extends Ti{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gb=class extends Ti{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let c=e?e.parentNode:null;c!==null&&"requestPaint"in c&&(c.onpaint=()=>{this.needsUpdate=!0},c.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Ln=class extends Ti{constructor(e,t,i=Cr,r,a,n,s=Vt,o=Vt,l,c=pa,u=1){if(c!==pa&&c!==la)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rp=class extends Ln{constructor(e,t=Cr,i=Xr,r,a,n=Vt,s=Vt,o,l=pa){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,i,r,a,n,s,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cp=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cr=class zv extends Ze{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=0,p=0;m("z","y","x",-1,-1,r,i,t,s,n,0),m("z","y","x",1,-1,r,i,-t,s,n,1),m("x","z","y",1,1,t,r,i,a,s,2),m("x","z","y",1,-1,t,r,-i,a,s,3),m("x","y","z",1,-1,t,i,r,a,n,4),m("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2));function m(y,g,v,x,_,M,S,w,f,b,A){let P=M/f,L=S/b,U=M/2,I=S/2,z=w/2,F=f+1,J=b+1,H=0,ie=0,j=new R;for(let Y=0;Y<J;Y++){let fe=Y*L-I;for(let Ee=0;Ee<F;Ee++){let K=Ee*P-U;j[y]=K*x,j[g]=fe*_,j[v]=z,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[v]=w>0?1:-1,u.push(j.x,j.y,j.z),h.push(Ee/f),h.push(1-Y/b),H+=1}}for(let Y=0;Y<b;Y++)for(let fe=0;fe<f;fe++){let Ee=d+fe+F*Y,K=d+fe+F*(Y+1),le=d+(fe+1)+F*(Y+1),Te=d+(fe+1)+F*Y;l.push(Ee,K,Te),l.push(K,le,Te),ie+=6}o.addGroup(p,ie,A),p+=ie,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zv(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bv=class kv extends Ze{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],c=[],u=i/2,h=Math.PI/2*t,d=i,p=2*h+d,m=r*2+n,y=a+1,g=new R,v=new R;for(let x=0;x<=m;x++){let _=0,M=0,S=0,w=0;if(x<=r){let A=x/r,P=A*Math.PI/2;M=-u-t*Math.cos(P),S=t*Math.sin(P),w=-t*Math.cos(P),_=A*h}else if(x<=r+n){let A=(x-r)/n;M=-u+A*i,S=t,w=0,_=h+A*d}else{let A=(x-r-n)/r,P=A*Math.PI/2;M=u+t*Math.sin(P),S=t*Math.cos(P),w=t*Math.sin(P),_=h+d+A*h}let f=Math.max(0,Math.min(1,_/p)),b=0;x===0?b=-.5/a:x===m&&(b=.5/a);for(let A=0;A<=a;A++){let P=A/a,L=P*Math.PI*2,U=Math.sin(L),I=Math.cos(L);v.x=-S*I,v.y=M,v.z=S*U,o.push(v.x,v.y,v.z),g.set(-S*I,w,S*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+b,f)}if(x>0){let A=(x-1)*y;for(let P=0;P<a;P++){let L=A+P,U=A+P+1,I=x*y+P,z=x*y+P+1;s.push(L,U,I),s.push(U,z,I)}}}this.setIndex(s),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kv(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Hv=class Gv extends Ze{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],c=new R,u=new re;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=i;h++,d+=3){let p=r+h/i*a;c.x=t*Math.cos(p),c.y=t*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[d]/t+1)/2,u.y=(s[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=i;h++)n.push(h,h+1,0);this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gv(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ls=class Vv extends Ze{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let u=[],h=[],d=[],p=[],m=0,y=[],g=r/2,v=0;x(),s===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(p,2));function x(){let M=new R,S=new R,w=0,f=(i-t)/r;for(let b=0;b<=n;b++){let A=[],P=b/n,L=P*(i-t)+t;for(let U=0;U<=a;U++){let I=U/a,z=I*l+o,F=Math.sin(z),J=Math.cos(z);S.x=L*F,S.y=-P*r+g,S.z=L*J,h.push(S.x,S.y,S.z),M.set(F,f,J).normalize(),d.push(M.x,M.y,M.z),p.push(I,1-P),A.push(m++)}y.push(A)}for(let b=0;b<a;b++)for(let A=0;A<n;A++){let P=y[A][b],L=y[A+1][b],U=y[A+1][b+1],I=y[A][b+1];(t>0||A!==0)&&(u.push(P,L,I),w+=3),(i>0||A!==n-1)&&(u.push(L,U,I),w+=3)}c.addGroup(v,w,0),v+=w}function _(M){let S=m,w=new re,f=new R,b=0,A=M===!0?t:i,P=M===!0?1:-1;for(let U=1;U<=a;U++)h.push(0,g*P,0),d.push(0,P,0),p.push(.5,.5),m++;let L=m;for(let U=0;U<=a;U++){let I=U/a*l+o,z=Math.cos(I),F=Math.sin(I);f.x=A*F,f.y=g*P,f.z=A*z,h.push(f.x,f.y,f.z),d.push(0,P,0),w.x=z*.5+.5,w.y=F*.5*P+.5,p.push(w.x,w.y),m++}for(let U=0;U<a;U++){let I=S+U,z=L+U;M===!0?u.push(z,z+1,I):u.push(z+1,z,I),b+=3}c.addGroup(v,b,M===!0?1:2),v+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vv(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pp=class Wv extends Ls{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Wv(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Is=class jv extends Ze{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),c(r),u(),this.setAttribute("position",new Se(n,3)),this.setAttribute("normal",new Se(n.slice(),3)),this.setAttribute("uv",new Se(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new R,M=new R,S=new R;for(let w=0;w<i.length;w+=3)p(i[w+0],_),p(i[w+1],M),p(i[w+2],S),l(_,M,S,x)}function l(x,_,M,S){let w=S+1,f=[];for(let b=0;b<=w;b++){f[b]=[];let A=x.clone().lerp(M,b/w),P=_.clone().lerp(M,b/w),L=w-b;for(let U=0;U<=L;U++)U===0&&b===w?f[b][U]=A:f[b][U]=A.clone().lerp(P,U/L)}for(let b=0;b<w;b++)for(let A=0;A<2*(w-b)-1;A++){let P=Math.floor(A/2);A%2===0?(d(f[b][P+1]),d(f[b+1][P]),d(f[b][P])):(d(f[b][P+1]),d(f[b+1][P+1]),d(f[b+1][P]))}}function c(x){let _=new R;for(let M=0;M<n.length;M+=3)_.x=n[M+0],_.y=n[M+1],_.z=n[M+2],_.normalize().multiplyScalar(x),n[M+0]=_.x,n[M+1]=_.y,n[M+2]=_.z}function u(){let x=new R;for(let _=0;_<n.length;_+=3){x.x=n[_+0],x.y=n[_+1],x.z=n[_+2];let M=g(x)/2/Math.PI+.5,S=v(x)/Math.PI+.5;s.push(M,1-S)}m(),h()}function h(){for(let x=0;x<s.length;x+=6){let _=s[x+0],M=s[x+2],S=s[x+4],w=Math.max(_,M,S),f=Math.min(_,M,S);w>.9&&f<.1&&(_<.2&&(s[x+0]+=1),M<.2&&(s[x+2]+=1),S<.2&&(s[x+4]+=1))}}function d(x){n.push(x.x,x.y,x.z)}function p(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let x=new R,_=new R,M=new R,S=new R,w=new re,f=new re,b=new re;for(let A=0,P=0;A<n.length;A+=9,P+=6){x.set(n[A+0],n[A+1],n[A+2]),_.set(n[A+3],n[A+4],n[A+5]),M.set(n[A+6],n[A+7],n[A+8]),w.set(s[P+0],s[P+1]),f.set(s[P+2],s[P+3]),b.set(s[P+4],s[P+5]),S.copy(x).add(_).add(M).divideScalar(3);let L=g(S);y(w,P+0,x,L),y(f,P+2,_,L),y(b,P+4,M,L)}}function y(x,_,M,S){S<0&&x.x===1&&(s[_]=x.x-1),M.x===0&&M.z===0&&(s[_]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function v(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jv(t.vertices,t.indices,t.radius,t.detail)}},qv=class Xv extends Is{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Xv(t.radius,t.detail)}},hc=new R,dc=new R,Ed=new R,pc=new Vo,$v=class extends Ze{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Tn*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],c=new Array(3),u=new Map,h=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:m,c:y}=pc;if(p.fromBufferAttribute(n,o[0]),m.fromBufferAttribute(n,o[1]),y.fromBufferAttribute(n,o[2]),pc.getNormal(Ed),c[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,c[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,c[2]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let g=0;g<3;g++){let v=(g+1)%3,x=c[g],_=c[v],M=pc[l[g]],S=pc[l[v]],w=`${x}_${_}`,f=`${_}_${x}`,b=u.get(f);b?(Ed.dot(b.normal)<=r&&(h.push(M.x,M.y,M.z),h.push(S.x,S.y,S.z)),u.set(f,null)):u.has(w)||u.set(w,{index0:o[g],index1:o[v],normal:Ed.clone()})}}for(let d of u.values())if(d){let{index0:p,index1:m}=d;hc.fromBufferAttribute(n,p),dc.fromBufferAttribute(n,m),h.push(hc.x,hc.y,hc.z),h.push(dc.x,dc.y,dc.z)}this.setAttribute("position",new Se(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let c=i[r],u=i[r+1]-c,h=(n-c)/u;return(r+h)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new re:new R);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,r=[],a=[],n=[],s=new R,o=new tt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new R)}a[0]=new R,n[0]=new R;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),h<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(ht(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(ht(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ku=class extends wr{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new re){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=o-this.aX,d=l-this.aY;o=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yv=class extends ku{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};U0=new R,D0=new R,Td=new Lp,Ad=new Lp,Rd=new Lp,Zr=class extends wr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,c;this.closed||s>0?l=r[(s-1)%a]:(D0.subVectors(r[0],r[1]).add(r[0]),l=D0);let u=r[s%a],h=r[(s+1)%a];if(this.closed||s+2<a?c=r[(s+2)%a]:(U0.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=U0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(c),d);m<1e-4&&(m=1),p<1e-4&&(p=m),y<1e-4&&(y=m),Td.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,p,m,y),Ad.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,p,m,y),Rd.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,p,m,y)}else this.curveType==="catmullrom"&&(Td.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),Ad.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),Rd.initCatmullRom(l.z,u.z,h.z,c.z,this.tension));return i.set(Td.calc(o),Ad.calc(o),Rd.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ip=class extends wr{constructor(e=new re,t=new re,i=new re,r=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new re){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Fo(e,r.x,a.x,n.x,s.x),Fo(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jv=class extends wr{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Fo(e,r.x,a.x,n.x,s.x),Fo(e,r.y,a.y,n.y,s.y),Fo(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Np=class extends wr{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hu=class extends wr{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fp=class extends wr{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(No(e,r.x,a.x,n.x),No(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Up=class extends wr{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(No(e,r.x,a.x,n.x),No(e,r.y,a.y,n.y),No(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dp=class extends wr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],c=r[n>r.length-2?r.length-1:n+1],u=r[n>r.length-3?r.length-1:n+2];return i.set(O0(s,o.x,l.x,c.x,u.x),O0(s,o.y,l.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this}},Mu=Object.freeze({__proto__:null,ArcCurve:Yv,CatmullRomCurve3:Zr,CubicBezierCurve:Ip,CubicBezierCurve3:Jv,EllipseCurve:ku,LineCurve:Np,LineCurve3:Hu,QuadraticBezierCurve:Fp,QuadraticBezierCurve3:Up,SplineCurve:Dp}),Zv=class extends wr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Mu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},jo=class extends Zv{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Np(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Fp(this.currentPoint.clone(),new re(e,t),new re(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Ip(this.currentPoint.clone(),new re(e,t),new re(i,r),new re(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Dp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new ku(e,t,i,r,a,n,s,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},il=class extends jo{constructor(e){super(e),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new jo().fromJSON(r))}return this}};pw=class{static triangulate(e,t,i=2){return Jb(e,t,i)}},Pa=class i1{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return i1.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];B0(t),k0(r,t);let s=t.length;i.forEach(B0);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,k0(r,i[l]);let o=pw.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};r1=class a1 extends Ze{constructor(t=new il([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];s(c)}this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(n,2)),this.computeVertexNormals();function s(o){let l=[],c=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,h=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,m=i.bevelSize!==void 0?i.bevelSize:p-.1,y=i.bevelOffset!==void 0?i.bevelOffset:0,g=i.bevelSegments!==void 0?i.bevelSegments:3,v=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:fw,_,M=!1,S,w,f,b;if(v){_=v.getSpacedPoints(u),M=!0,d=!1;let pe=v.isCatmullRomCurve3?v.closed:!1;S=v.computeFrenetFrames(u,pe),w=new R,f=new R,b=new R}d||(g=0,p=0,m=0,y=0);let A=o.extractPoints(c),P=A.shape,L=A.holes;!Pa.isClockWise(P)&&(P=P.reverse());for(let pe=0,xe=L.length;pe<xe;pe++){let ne=L[pe];Pa.isClockWise(ne)&&(L[pe]=ne.reverse())}function U(pe){let xe=10000000000000001e-36,ne=pe[0];for(let _e=1;_e<=pe.length;_e++){let Ce=_e%pe.length,Ve=pe[Ce],je=Ve.x-ne.x,it=Ve.y-ne.y,ot=je*je+it*it,mt=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(ne.x),Math.abs(ne.y)),O=xe*mt*mt;if(ot<=O){pe.splice(Ce,1),_e--;continue}ne=Ve}}U(P),L.forEach(U);let I=L.length,z=P;for(let pe=0;pe<I;pe++){let xe=L[pe];P=P.concat(xe)}function F(pe,xe,ne){return xe||Qe("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(xe,ne)}let J=P.length;function H(pe,xe,ne){let _e,Ce,Ve,je=pe.x-xe.x,it=pe.y-xe.y,ot=ne.x-pe.x,mt=ne.y-pe.y,O=je*je+it*it,qt=je*mt-it*ot;if(Math.abs(qt)>Number.EPSILON){let st=Math.sqrt(O),Kt=Math.sqrt(ot*ot+mt*mt),ge=xe.x-it/st,Nt=xe.y+je/st,et=ne.x-mt/Kt,rt=ne.y+ot/Kt,Xt=((et-ge)*mt-(rt-Nt)*ot)/(je*mt-it*ot);_e=ge+je*Xt-pe.x,Ce=Nt+it*Xt-pe.y;let C=_e*_e+Ce*Ce;if(C<=2)return new re(_e,Ce);Ve=Math.sqrt(C/2)}else{let st=!1;je>Number.EPSILON?ot>Number.EPSILON&&(st=!0):je<-Number.EPSILON?ot<-Number.EPSILON&&(st=!0):Math.sign(it)===Math.sign(mt)&&(st=!0),st?(_e=-it,Ce=je,Ve=Math.sqrt(O)):(_e=je,Ce=it,Ve=Math.sqrt(O/2))}return new re(_e/Ve,Ce/Ve)}let ie=[];for(let pe=0,xe=z.length,ne=xe-1,_e=pe+1;pe<xe;pe++,ne++,_e++)ne===xe&&(ne=0),_e===xe&&(_e=0),ie[pe]=H(z[pe],z[ne],z[_e]);let j=[],Y,fe=ie.concat();for(let pe=0,xe=I;pe<xe;pe++){let ne=L[pe];Y=[];for(let _e=0,Ce=ne.length,Ve=Ce-1,je=_e+1;_e<Ce;_e++,Ve++,je++)Ve===Ce&&(Ve=0),je===Ce&&(je=0),Y[_e]=H(ne[_e],ne[Ve],ne[je]);j.push(Y),fe=fe.concat(Y)}let Ee;if(g===0)Ee=Pa.triangulateShape(z,L);else{let pe=[],xe=[];for(let ne=0;ne<g;ne++){let _e=ne/g,Ce=p*Math.cos(_e*Math.PI/2),Ve=m*Math.sin(_e*Math.PI/2)+y;for(let je=0,it=z.length;je<it;je++){let ot=F(z[je],ie[je],Ve);V(ot.x,ot.y,-Ce),_e===0&&pe.push(ot)}for(let je=0,it=I;je<it;je++){let ot=L[je];Y=j[je];let mt=[];for(let O=0,qt=ot.length;O<qt;O++){let st=F(ot[O],Y[O],Ve);V(st.x,st.y,-Ce),_e===0&&mt.push(st)}_e===0&&xe.push(mt)}}Ee=Pa.triangulateShape(pe,xe)}let K=Ee.length,le=m+y;for(let pe=0;pe<J;pe++){let xe=d?F(P[pe],fe[pe],le):P[pe];M?(f.copy(S.normals[0]).multiplyScalar(xe.x),w.copy(S.binormals[0]).multiplyScalar(xe.y),b.copy(_[0]).add(f).add(w),V(b.x,b.y,b.z)):V(xe.x,xe.y,0)}for(let pe=1;pe<=u;pe++)for(let xe=0;xe<J;xe++){let ne=d?F(P[xe],fe[xe],le):P[xe];M?(f.copy(S.normals[pe]).multiplyScalar(ne.x),w.copy(S.binormals[pe]).multiplyScalar(ne.y),b.copy(_[pe]).add(f).add(w),V(b.x,b.y,b.z)):V(ne.x,ne.y,h/u*pe)}for(let pe=g-1;pe>=0;pe--){let xe=pe/g,ne=p*Math.cos(xe*Math.PI/2),_e=m*Math.sin(xe*Math.PI/2)+y;for(let Ce=0,Ve=z.length;Ce<Ve;Ce++){let je=F(z[Ce],ie[Ce],_e);V(je.x,je.y,h+ne)}for(let Ce=0,Ve=L.length;Ce<Ve;Ce++){let je=L[Ce];Y=j[Ce];for(let it=0,ot=je.length;it<ot;it++){let mt=F(je[it],Y[it],_e);M?V(mt.x,mt.y+_[u-1].y,_[u-1].x+ne):V(mt.x,mt.y,h+ne)}}}Te(),Re();function Te(){let pe=a.length/3;if(d){let xe=0,ne=J*xe;for(let _e=0;_e<K;_e++){let Ce=Ee[_e];qe(Ce[2]+ne,Ce[1]+ne,Ce[0]+ne)}xe=u+g*2,ne=J*xe;for(let _e=0;_e<K;_e++){let Ce=Ee[_e];qe(Ce[0]+ne,Ce[1]+ne,Ce[2]+ne)}}else{for(let xe=0;xe<K;xe++){let ne=Ee[xe];qe(ne[2],ne[1],ne[0])}for(let xe=0;xe<K;xe++){let ne=Ee[xe];qe(ne[0]+J*u,ne[1]+J*u,ne[2]+J*u)}}r.addGroup(pe,a.length/3-pe,0)}function Re(){let pe=a.length/3,xe=0;me(z,xe),xe+=z.length;for(let ne=0,_e=L.length;ne<_e;ne++){let Ce=L[ne];me(Ce,xe),xe+=Ce.length}r.addGroup(pe,a.length/3-pe,1)}function me(pe,xe){let ne=pe.length;for(;--ne>=0;){let _e=ne,Ce=ne-1;Ce<0&&(Ce=pe.length-1);for(let Ve=0,je=u+g*2;Ve<je;Ve++){let it=J*Ve,ot=J*(Ve+1),mt=xe+_e+it,O=xe+Ce+it,qt=xe+Ce+ot,st=xe+_e+ot;ct(mt,O,qt,st)}}}function V(pe,xe,ne){l.push(pe),l.push(xe),l.push(ne)}function qe(pe,xe,ne){Ge(pe),Ge(xe),Ge(ne);let _e=a.length/3,Ce=x.generateTopUV(r,a,_e-3,_e-2,_e-1);Ct(Ce[0]),Ct(Ce[1]),Ct(Ce[2])}function ct(pe,xe,ne,_e){Ge(pe),Ge(xe),Ge(_e),Ge(xe),Ge(ne),Ge(_e);let Ce=a.length/3,Ve=x.generateSideWallUV(r,a,Ce-6,Ce-3,Ce-2,Ce-1);Ct(Ve[0]),Ct(Ve[1]),Ct(Ve[3]),Ct(Ve[1]),Ct(Ve[2]),Ct(Ve[3])}function Ge(pe){a.push(l[pe*3+0]),a.push(l[pe*3+1]),a.push(l[pe*3+2])}function Ct(pe){n.push(pe.x),n.push(pe.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return mw(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Mu[a.type]().fromJSON(a)),new a1(r,t.options)}},fw={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],c=t[a*3],u=t[a*3+1];return[new re(n,s),new re(o,l),new re(c,u)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],c=t[r*3],u=t[r*3+1],h=t[r*3+2],d=t[a*3],p=t[a*3+1],m=t[a*3+2],y=t[n*3],g=t[n*3+1],v=t[n*3+2];return Math.abs(o-u)<Math.abs(s-c)?[new re(s,1-l),new re(c,1-h),new re(d,1-m),new re(y,1-v)]:[new re(o,1-l),new re(u,1-h),new re(p,1-m),new re(g,1-v)]}};n1=class s1 extends Is{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new s1(t.radius,t.detail)}},o1=class l1 extends Ze{constructor(t=[new re(0,-.5),new re(.5,0),new re(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=ht(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],c=[],u=1/i,h=new R,d=new re,p=new R,m=new R,y=new R,g=0,v=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,v=t[x+1].y-t[x].y,p.x=v*1,p.y=-g,p.z=v*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[x+1].x-t[x].x,v=t[x+1].y-t[x].y,p.x=v*1,p.y=-g,p.z=v*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let x=0;x<=i;x++){let _=r+x*u*a,M=Math.sin(_),S=Math.cos(_);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*M,h.y=t[w].y,h.z=t[w].x*S,s.push(h.x,h.y,h.z),d.x=x/i,d.y=w/(t.length-1),o.push(d.x,d.y);let f=l[3*w+0]*M,b=l[3*w+1],A=l[3*w+0]*S;c.push(f,b,A)}}for(let x=0;x<i;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,S=M,w=M+t.length,f=M+t.length+1,b=M+1;n.push(S,w,b),n.push(f,b,w)}this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l1(t.points,t.segments,t.phiStart,t.phiLength)}},Op=class c1 extends Is{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new c1(t.radius,t.detail)}},Oi=class u1 extends Ze{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,u=l+1,h=t/o,d=i/l,p=[],m=[],y=[],g=[];for(let v=0;v<u;v++){let x=v*d-s;for(let _=0;_<c;_++){let M=_*h-n;m.push(M,-x,0),y.push(0,0,1),g.push(_/o),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let _=x+c*v,M=x+c*(v+1),S=x+1+c*(v+1),w=x+1+c*v;p.push(_,M,w),p.push(M,S,w)}this.setIndex(p),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u1(t.width,t.height,t.widthSegments,t.heightSegments)}},Gu=class h1 extends Ze{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],c=[],u=[],h=t,d=(i-t)/a,p=new R,m=new re;for(let y=0;y<=a;y++){for(let g=0;g<=r;g++){let v=n+g/r*s;p.x=h*Math.cos(v),p.y=h*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/i+1)/2,m.y=(p.y/i+1)/2,u.push(m.x,m.y)}h+=d}for(let y=0;y<a;y++){let g=y*(r+1);for(let v=0;v<r;v++){let x=v+g,_=x,M=x+r+1,S=x+r+2,w=x+1;o.push(_,M,w),o.push(M,S,w)}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h1(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},d1=class p1 extends Ze{constructor(t=new il([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(n,3)),this.setAttribute("uv",new Se(s,2));function c(u){let h=a.length/3,d=u.extractPoints(i),p=d.shape,m=d.holes;Pa.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,v=m.length;g<v;g++){let x=m[g];Pa.isClockWise(x)===!0&&(m[g]=x.reverse())}let y=Pa.triangulateShape(p,m);for(let g=0,v=m.length;g<v;g++){let x=m[g];p=p.concat(x)}for(let g=0,v=p.length;g<v;g++){let x=p[g];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let g=0,v=y.length;g<v;g++){let x=y[g],_=x[0]+h,M=x[1]+h,S=x[2]+h;r.push(_,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return gw(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new p1(r,t.curveSegments)}};Kr=class f1 extends Ze{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new R,d=new R,p=[],m=[],y=[],g=[];for(let v=0;v<=r;v++){let x=[],_=v/r,M=s+_*o,S=t*Math.cos(M),w=Math.sqrt(t*t-S*S),f=0;v===0&&s===0?f=.5/i:v===r&&l===Math.PI&&(f=-.5/i);for(let b=0;b<=i;b++){let A=b/i,P=a+A*n;h.x=-w*Math.cos(P),h.y=S,h.z=w*Math.sin(P),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(A+f,1-_),x.push(c++)}u.push(x)}for(let v=0;v<r;v++)for(let x=0;x<i;x++){let _=u[v][x+1],M=u[v][x],S=u[v+1][x],w=u[v+1][x+1];(v!==0||s>0)&&p.push(_,M,w),(v!==r-1||l<Math.PI)&&p.push(M,S,w)}this.setIndex(p),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new f1(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},m1=class g1 extends Is{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new g1(t.radius,t.detail)}},Vu=class v1 extends Ze{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=new R,p=new R,m=new R;for(let y=0;y<=r;y++){let g=s+y/r*o;for(let v=0;v<=a;v++){let x=v/a*n;p.x=(t+i*Math.cos(g))*Math.cos(x),p.y=(t+i*Math.cos(g))*Math.sin(x),p.z=i*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(p,d).normalize(),u.push(m.x,m.y,m.z),h.push(v/a),h.push(y/r)}}for(let y=1;y<=r;y++)for(let g=1;g<=a;g++){let v=(a+1)*y+g-1,x=(a+1)*(y-1)+g-1,_=(a+1)*(y-1)+g,M=(a+1)*y+g;l.push(v,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new v1(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},y1=class x1 extends Ze{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],c=[],u=[],h=new R,d=new R,p=new R,m=new R,y=new R,g=new R,v=new R;for(let _=0;_<=r;++_){let M=_/r*n*Math.PI*2;x(M,n,s,t,p),x(M+.01,n,s,t,m),g.subVectors(m,p),v.addVectors(m,p),y.crossVectors(g,v),v.crossVectors(y,g),y.normalize(),v.normalize();for(let S=0;S<=a;++S){let w=S/a*Math.PI*2,f=-i*Math.cos(w),b=i*Math.sin(w);h.x=p.x+(f*v.x+b*y.x),h.y=p.y+(f*v.y+b*y.y),h.z=p.z+(f*v.z+b*y.z),l.push(h.x,h.y,h.z),d.subVectors(h,p).normalize(),c.push(d.x,d.y,d.z),u.push(_/r),u.push(S/a)}}for(let _=1;_<=r;_++)for(let M=1;M<=a;M++){let S=(a+1)*(_-1)+(M-1),w=(a+1)*_+(M-1),f=(a+1)*_+M,b=(a+1)*(_-1)+M;o.push(S,w,b),o.push(w,f,b)}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(u,2));function x(_,M,S,w,f){let b=Math.cos(_),A=Math.sin(_),P=S/M*_,L=Math.cos(P);f.x=w*(2+L)*.5*b,f.y=w*(2+L)*A*.5,f.z=w*Math.sin(P)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new x1(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},_1=class M1 extends Ze{constructor(t=new Up(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new R,l=new R,c=new re,u=new R,h=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(p,2));function y(){for(let _=0;_<i;_++)g(_);g(n===!1?i:0),x(),v()}function g(_){u=t.getPointAt(_/i,u);let M=s.normals[_],S=s.binormals[_];for(let w=0;w<=a;w++){let f=w/a*Math.PI*2,b=Math.sin(f),A=-Math.cos(f);l.x=A*M.x+b*S.x,l.y=A*M.y+b*S.y,l.z=A*M.z+b*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+r*l.x,o.y=u.y+r*l.y,o.z=u.z+r*l.z,h.push(o.x,o.y,o.z)}}function v(){for(let _=1;_<=i;_++)for(let M=1;M<=a;M++){let S=(a+1)*(_-1)+(M-1),w=(a+1)*_+(M-1),f=(a+1)*_+M,b=(a+1)*(_-1)+M;m.push(S,w,b),m.push(w,f,b)}}function x(){for(let _=0;_<=i;_++)for(let M=0;M<=a;M++)c.x=_/i,c.y=M/a,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new M1(new Mu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},b1=class extends Ze{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new R,a=new R;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let u=o[l],h=u.start,d=u.count;for(let p=h,m=Math.min(s.count,h+d);p<m;p+=3)for(let y=0;y<3;y++){let g=s.getX(p+y),v=s.getX(p+(y+1)%3);r.fromBufferAttribute(n,g),a.fromBufferAttribute(n,v),H0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let c=3*s+l,u=3*s+(l+1)%3;r.fromBufferAttribute(n,c),a.fromBufferAttribute(n,u),H0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Se(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};G0=Object.freeze({__proto__:null,BoxGeometry:cr,CapsuleGeometry:Bv,CircleGeometry:Hv,ConeGeometry:Pp,CylinderGeometry:Ls,DodecahedronGeometry:qv,EdgesGeometry:$v,ExtrudeGeometry:r1,IcosahedronGeometry:n1,LatheGeometry:o1,OctahedronGeometry:Op,PlaneGeometry:Oi,PolyhedronGeometry:Is,RingGeometry:Gu,ShapeGeometry:d1,SphereGeometry:Kr,TetrahedronGeometry:m1,TorusGeometry:Vu,TorusKnotGeometry:y1,TubeGeometry:_1,WireframeGeometry:b1}),w1=class extends Di{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Q(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};E1={clone:Rs,merge:Yi},yw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yw,this.fragmentShader=xw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=vw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Q().setHex(r.value);break;case"v2":this.uniforms[i].value=new re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new R().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zp=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bp=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},T1=class extends Bp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},A1=class extends Di{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Q(16777215),this.specular=new Q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},R1=class extends Di{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Q(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},C1=class extends Di{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},P1=class extends Di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kp=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hp=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},L1=class extends Di{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Q(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},I1=class extends Ki{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};bw=class{static convertArray(e,t){return jr(e,t)}static isTypedArray(e){return gv(e)}static hasTangents(e){return _s(e)}static getKeyframeOrder(e){return N1(e)}static sortedArray(e,t,i){return Xd(e,t,i)}static flattenJSON(e,t,i,r){F1(e,t,i,r)}static subclip(e,t,i,r,a=30){return _w(e,t,i,r,a)}static makeClipAdditive(e,t=0,i=e,r=30){return Mw(e,t,i,r)}},Ns=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},U1=class extends Ns{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wn,endingEnd:wn}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Sn:a=e,s=2*t-i;break;case Bo:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Sn:n=e,o=2*i-t;break;case Bo:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),m=p*p,y=m*p,g=-h*y+2*h*m-h*p,v=(1+h)*y+(-1.5-2*h)*m+(-.5+h)*p+1,x=(-1-d)*y+(1.5+d)*m+.5*p,_=d*y-d*m;for(let M=0;M!==s;++M)a[M]=g*n[c+M]+v*n[l+M]+x*n[o+M]+_*n[u+M];return a}},Gp=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),u=1-c;for(let h=0;h!==s;++h)a[h]=n[l+h]*u+n[o+h]*c;return a}},D1=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},O1=class extends Ns{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(i-t)/(r-t),m=1-p;for(let y=0;y!==s;++y)a[y]=n[l+y]*m+n[o+y]*p;return a}let h=s*2,d=e-1;for(let p=0;p!==s;++p){let m=n[l+p],y=n[o+p],g=d*h+p*2,v=u[g],x=u[g+1],_=e*h+p*2,M=c[_],S=c[_+1],w=Sw(i,t,v,M,r);a[p]=z1(w,m,x,S,y)}return a}};Nr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),_s(e.settings)&&(i.settings={inTangents:jr(e.settings.inTangents,Array),outTangents:jr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new D1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new U1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new O1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case vu:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break;case Gd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return vu;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return Gd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;_s(this.settings)&&(W0(this.settings.inTangents,e),W0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;_s(this.settings)&&(j0(this.settings.inTangents,e),j0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Qe("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Qe("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&gv(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Rc,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let u=s*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let m=t[u+p];if(m!==t[h+p]||m!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let u=s*i,h=n*i;for(let d=0;d!==i;++d)t[h+d]=t[u+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,_s(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Nr.prototype.ValueTypeName="";Nr.prototype.TimeBufferType=Float32Array;Nr.prototype.ValueBufferType=Float32Array;Nr.prototype.DefaultInterpolation=vu;Un=class extends Nr{constructor(e,t,i){super(e,t,i)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=zo;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;Vp=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};Vp.prototype.ValueTypeName="color";Wu=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};Wu.prototype.ValueTypeName="number";B1=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)wi.slerpFlat(a,0,n,l-s,n,l,o);return a}},ju=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new B1(this.times,this.values,this.getValueSize(),e)}};ju.prototype.ValueTypeName="quaternion";ju.prototype.InterpolantFactoryMethodSmooth=void 0;Dn=class extends Nr{constructor(e,t,i){super(e,t,i)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=zo;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;Wp=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};Wp.prototype.ValueTypeName="vector";Yo=class{constructor(e="",t=-1,i=[],r=Pu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Lr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(Tw(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,n=i.length;a!==n;++a)t.push(Nr.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let o=[],l=[];o.push((s+a-1)%a,s,(s+1)%a),l.push(0,1,0);let c=N1(o);o=Xd(o,1,c),l=Xd(l,1,c),!r&&o[0]===0&&(o.push(a),l.push(l[0])),n.push(new Wu(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],c=l.name.match(a);if(c&&c.length>1){let u=c[1],h=r[u];h||(r[u]=h=[]),h.push(l)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};ua={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(q0(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!q0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};jp=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},k1=new jp,ur=class{constructor(e){this.manager=e!==void 0?e:k1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";Aa={},Aw=class extends Error{constructor(e,t){super(e),this.response=t}},Ua=class extends ur{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=ua.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Aa[e]!==void 0){Aa[e].push({onLoad:t,onProgress:i,onError:r});return}Aa[e]=[],Aa[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=Aa[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,m=0,y=new ReadableStream({start(g){v();function v(){u.read().then(({done:x,value:_})=>{if(x)g.close();else{m+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:d});for(let S=0,w=c.length;S<w;S++){let f=c[S];f.onProgress&&f.onProgress(M)}g.enqueue(_),v()}},x=>{g.error(x)})}}});return new Response(y)}else throw new Aw(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,s));case"json":return l.json();default:if(s==="")return l.text();{let c=/charset="?([^;"\s]*)"?/i.exec(s),u=c&&c[1]?c[1].toLowerCase():void 0,h=new TextDecoder(u);return l.arrayBuffer().then(d=>h.decode(d))}}}).then(l=>{ua.add(`file:${e}`,l);let c=Aa[e];delete Aa[e];for(let u=0,h=c.length;u<h;u++){let d=c[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let c=Aa[e];if(c===void 0)throw this.manager.itemError(e),l;delete Aa[e];for(let u=0,h=c.length;u<h;u++){let d=c[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Rw=class extends ur{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Ua(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):Qe(o),a.manager.itemError(e)}},i,r)}parse(e){let t=[];for(let i=0;i<e.length;i++){let r=Yo.parse(e[i]);t.push(r)}return t}},Cw=class extends ur{constructor(e){super(e)}load(e,t,i,r){let a=this,n=[],s=new Bu,o=new Ua(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(a.withCredentials);let l=0;function c(u){o.load(e[u],function(h){let d=a.parse(h,!0);n[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(s.minFilter=oi),s.image=n,s.format=d.format,s.needsUpdate=!0,t&&t(s))},i,r)}if(Array.isArray(e))for(let u=0,h=e.length;u<h;++u)c(u);else o.load(e,function(u){let h=a.parse(u,!0);if(h.isCubemap){let d=h.mipmaps.length/h.mipmapCount;for(let p=0;p<d;p++){n[p]={mipmaps:[]};for(let m=0;m<h.mipmapCount;m++)n[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+m]),n[p].format=h.format,n[p].width=h.width,n[p].height=h.height}s.image=n}else s.image.width=h.width,s.image.height=h.height,s.mipmaps=h.mipmaps;h.mipmapCount===1&&(s.minFilter=oi),s.format=h.format,s.needsUpdate=!0,t&&t(s)},i,r);return s}},hs=new WeakMap,Jo=class extends ur{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=ua.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let u=hs.get(n);u===void 0&&(u=[],hs.set(n,u)),u.push({onLoad:t,onError:r})}return n}let s=Ho("img");function o(){c(),t&&t(this);let u=hs.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}hs.delete(this),a.manager.itemEnd(e)}function l(u){c(),r&&r(u),ua.remove(`image:${e}`);let h=hs.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(u)}hs.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),ua.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},Pw=class extends ur{constructor(e){super(e)}load(e,t,i,r){let a=new tl;a.colorSpace=nr;let n=new Jo(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path);let s=0;function o(l){n.load(e[l],function(c){a.images[l]=c,s++,s===6&&(a.needsUpdate=!0,t&&t(a))},void 0,r)}for(let l=0;l<e.length;++l)o(l);return a}},Lw=class extends ur{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new ji,s=new Ua(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(o){let l;try{l=a.parse(o)}catch(c){r!==void 0?r(c):Qe(c);return}a._applyTexData(n,l),t&&t(n,l)},i,r),n}createDataTexture(e){let t=new ji;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:or,e.wrapT=t.wrapT!==void 0?t.wrapT:or,e.magFilter=t.magFilter!==void 0?t.magFilter:oi,e.minFilter=t.minFilter!==void 0?t.minFilter:oi,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=$r),t.mipmapCount===1&&(e.minFilter=oi),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Iw=class extends ur{constructor(e){super(e)}load(e,t,i,r){let a=new Ti,n=new Jo(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Qa=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},H1=class extends Qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cd=new tt,X0=new R,$0=new R,qu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=sr,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pn,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;X0.setFromMatrixPosition(e.matrixWorld),t.position.copy(X0),$0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Cd,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Cn||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gc=new R,vc=new wi,sa=new R,Xu=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=xr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gc,vc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,vc,sa.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(gc,vc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,vc,sa.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Xa=new R,Y0=new re,J0=new re,mi=class extends Xu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xa.x,Xa.y).multiplyScalar(-e/Xa.z),Xa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xa.x,Xa.y).multiplyScalar(-e/Xa.z)}getViewSize(e,t){return this.getViewBounds(e,Y0,J0),t.subVectors(J0,Y0)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tn*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nw=class extends qu{constructor(){super(new mi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ts*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},G1=class extends Qa{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new Nw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fw=class extends qu{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0}},V1=class extends Qa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Fw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$u=class extends Xu{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uw=class extends qu{constructor(){super(new $u(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},W1=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Uw}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},j1=class extends Qa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},q1=class extends Qa{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},qp=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new R)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.282095),t.addScaledVector(n[1],.488603*r),t.addScaledVector(n[2],.488603*a),t.addScaledVector(n[3],.488603*i),t.addScaledVector(n[4],1.092548*(i*r)),t.addScaledVector(n[5],1.092548*(r*a)),t.addScaledVector(n[6],.315392*(3*a*a-1)),t.addScaledVector(n[7],1.092548*(i*a)),t.addScaledVector(n[8],.546274*(i*i-r*r)),t}getIrradianceAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.886227),t.addScaledVector(n[1],2*.511664*r),t.addScaledVector(n[2],2*.511664*a),t.addScaledVector(n[3],2*.511664*i),t.addScaledVector(n[4],2*.429043*i*r),t.addScaledVector(n[5],2*.429043*r*a),t.addScaledVector(n[6],.743125*a*a-.247708),t.addScaledVector(n[7],2*.429043*i*a),t.addScaledVector(n[8],.429043*(i*i-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let i=e.x,r=e.y,a=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*a,t[3]=.488603*i,t[4]=1.092548*i*r,t[5]=1.092548*r*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*i*a,t[8]=.546274*(i*i-r*r)}},X1=class extends Qa{constructor(e=new qp,t=1){super(void 0,t),Vi('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Z0={},$1=class Y1 extends ur{constructor(t){super(t),this.textures={}}load(t,i,r,a){let n=this,s=new Ua(n.manager);s.setPriority(n.priority),s.setCache(n.cache),s.setPath(n.path),s.setRequestHeader(n.requestHeader),s.setWithCredentials(n.withCredentials),s.load(t,function(o){try{i(n.parse(JSON.parse(o)))}catch(l){a?a(l):Qe(l),n.manager.itemError(t)}},r,a)}parse(t){let i=this.createMaterialFromType(t.type);return i.fromJSON(t,this.textures),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return Y1.createMaterialFromType(t)}static createMaterialFromType(t){let i={ShadowMaterial:w1,SpriteMaterial:el,RawShaderMaterial:zp,ShaderMaterial:It,PointsMaterial:Ap,MeshPhysicalMaterial:T1,MeshStandardMaterial:Bp,MeshPhongMaterial:A1,MeshToonMaterial:R1,MeshNormalMaterial:C1,MeshLambertMaterial:P1,MeshDepthMaterial:kp,MeshDistanceMaterial:Hp,MeshBasicMaterial:br,MeshMatcapMaterial:L1,LineDashedMaterial:I1,LineBasicMaterial:Ki,Material:Di,...Z0}[t],r;return i===void 0?(Vi(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),r=new Di):r=new i,r}static registerMaterial(t,i){Z0[t]=i}},$d=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yu=class extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},J1=class extends Ou{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Z1=class extends ur{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Ua(a.manager);n.setPriority(a.priority),n.setCache(a.cache),n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):Qe(o),a.manager.itemError(e)}},i,r)}parse(e){let t={},i={};function r(h,d){if(t[d]!==void 0)return t[d];let p=h.interleavedBuffers[d],m=a(h,p.buffer),y=xs(p.type,m),g;return p.isInstancedInterleavedBuffer?g=new J1(y,p.stride,p.meshPerAttribute):g=new Ou(y,p.stride),g.uuid=p.uuid,p.usage!==void 0&&g.setUsage(p.usage),t[d]=g,g}function a(h,d){if(i[d]!==void 0)return i[d];let p=h.arrayBuffers[d],m=new Uint32Array(p).buffer;return i[d]=m,m}let n=e.isInstancedBufferGeometry?new Yu:new Ze;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(n.instanceCount=e.instanceCount);let s=e.data.index;if(s!==void 0){let h=xs(s.type,s.array);n.setIndex(new ft(h,1))}let o=e.data.attributes;for(let h in o){let d=o[h],p;if(d.isInterleavedBufferAttribute){let m=r(e.data,d.data);p=new Wo(m,d.itemSize,d.offset,d.normalized)}else{let m=xs(d.type,d.array);d.isInstancedBufferAttribute?p=new Pr(m,d.itemSize,d.normalized,d.meshPerAttribute):p=new ft(m,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),d.gpuType!==void 0&&(p.gpuType=d.gpuType),n.setAttribute(h,p)}let l=e.data.morphAttributes;if(l)for(let h in l){let d=l[h],p=[];for(let m=0,y=d.length;m<y;m++){let g=d[m],v;if(g.isInterleavedBufferAttribute){let x=r(e.data,g.data);v=new Wo(x,g.itemSize,g.offset,g.normalized)}else{let x=xs(g.type,g.array);v=new ft(x,g.itemSize,g.normalized)}g.name!==void 0&&(v.name=g.name),g.usage!==void 0&&v.setUsage(g.usage),g.gpuType!==void 0&&(v.gpuType=g.gpuType),p.push(v)}n.morphAttributes[h]=p}e.data.morphTargetsRelative&&(n.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let h=0,d=c.length;h!==d;++h){let p=c[h],m=p.count===null?1/0:p.count;n.addGroup(p.start,m,p.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(n.boundingSphere=new ti().fromJSON(u)),e.name&&(n.name=e.name),e.userData&&(n.userData=e.userData),n}},Pd={},Dw=class extends ur{constructor(e){super(e)}load(e,t,i,r){let a=this,n=this.path===""?$d.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let s=new Ua(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){let l=null;try{l=JSON.parse(o)}catch(u){r!==void 0&&r(u),Qe("ObjectLoader: Can't parse "+e+".",u.message);return}let c=l.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),Qe("ObjectLoader: Can't load "+e);return}a.parse(l,t)},i,r)}async loadAsync(e,t){let i=this,r=this.path===""?$d.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let a=new Ua(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials);let n=await a.loadAsync(e,t),s;try{s=JSON.parse(n)}catch(l){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+l.message)}let o=s.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(s)}parse(e,t){let i=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),a=this.parseGeometries(e.geometries,r),n=this.parseImages(e.images,function(){t!==void 0&&t(l)}),s=this.parseTextures(e.textures,n),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,a,o,s,i),c=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,c),this.bindLightTargets(l),t!==void 0){let u=!1;for(let h in n)if(n[h].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=await this.parseImagesAsync(e.images),n=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,n),o=this.parseObject(e.object,r,s,n,t),l=this.parseSkeletons(e.skeletons,o);return this.bindSkeletons(o,l),this.bindLightTargets(o),o}static registerGeometry(e,t){Pd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let a=new il().fromJSON(e[i]);t[a.uuid]=a}return t}parseSkeletons(e,t){let i={},r={};if(t.traverse(function(a){a.isBone&&(r[a.uuid]=a)}),e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=new Iv().fromJSON(e[a],r);i[s.uuid]=s}return i}parseGeometries(e,t){let i={};if(e!==void 0){let r=new Z1;for(let a=0,n=e.length;a<n;a++){let s,o=e[a];switch(o.type){case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(o);break;default:o.type in G0?s=G0[o.type].fromJSON(o,t):o.type in Pd?s=Pd[o.type].fromJSON(o,t):Oe(`ObjectLoader: Unknown geometry type "${o.type}". Use .registerGeometry() before starting the deserialization process.`)}s.uuid=o.uuid,o.name!==void 0&&(s.name=o.name),o.userData!==void 0&&(s.userData=o.userData),i[o.uuid]=s}}return i}parseMaterials(e,t){let i={},r={};if(e!==void 0){let a=new $1;a.setTextures(t);for(let n=0,s=e.length;n<s;n++){let o=e[n];i[o.uuid]===void 0&&(i[o.uuid]=a.parse(o)),r[o.uuid]=i[o.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let r=e[i],a=Yo.parse(r);t[a.uuid]=a}return t}parseImages(e,t){let i=this,r={},a;function n(o){return o=i.manager.resolveURL(o),i.manager.itemStart(o),a.load(o,function(){i.manager.itemEnd(o)},void 0,function(){i.manager.itemError(o),i.manager.itemEnd(o)})}function s(o){if(typeof o=="string"){let l=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:i.resourcePath+l;return n(c)}else return o.data?{data:xs(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new jp(t);a=new Jo(o),a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin);for(let l=0,c=e.length;l<c;l++){let u=e[l],h=u.url;if(Array.isArray(h)){let d=[];for(let p=0,m=h.length;p<m;p++){let y=h[p],g=s(y);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new ji(g.data,g.width,g.height)))}r[u.uuid]=new ca(d)}else{let d=s(u.url);r[u.uuid]=new ca(d)}}}return r}async parseImagesAsync(e){let t=this,i={},r;async function a(n){if(typeof n=="string"){let s=n,o=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await r.loadAsync(o)}else return n.data?{data:xs(n.type,n.data),width:n.width,height:n.height}:null}if(e!==void 0&&e.length>0){r=new Jo(this.manager),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let n=0,s=e.length;n<s;n++){let o=e[n],l=o.url;if(Array.isArray(l)){let c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=await a(d);p!==null&&(p instanceof HTMLImageElement?c.push(p):c.push(new ji(p.data,p.width,p.height)))}i[o.uuid]=new ca(c)}else{let c=await a(o.url);i[o.uuid]=new ca(c)}}}return i}parseTextures(e,t){function i(a,n){return typeof a=="number"?a:(Oe("ObjectLoader.parseTexture: Constant should be in numeric form.",a),n[a])}let r={};if(e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=e[a];s.image===void 0&&Oe('ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&Oe("ObjectLoader: Undefined image",s.image);let o=t[s.image],l=o.data,c;Array.isArray(l)?(c=new tl,l.length===6&&(c.needsUpdate=!0)):(l&&l.data?c=new ji:c=new Ti,l&&(c.needsUpdate=!0)),c.source=o,c.uuid=s.uuid,s.name!==void 0&&(c.name=s.name),s.mapping!==void 0&&(c.mapping=i(s.mapping,Ow)),s.channel!==void 0&&(c.channel=s.channel),s.offset!==void 0&&c.offset.fromArray(s.offset),s.repeat!==void 0&&c.repeat.fromArray(s.repeat),s.center!==void 0&&c.center.fromArray(s.center),s.rotation!==void 0&&(c.rotation=s.rotation),s.wrap!==void 0&&(c.wrapS=i(s.wrap[0],K0),c.wrapT=i(s.wrap[1],K0)),s.format!==void 0&&(c.format=s.format),s.internalFormat!==void 0&&(c.internalFormat=s.internalFormat),s.type!==void 0&&(c.type=s.type),s.colorSpace!==void 0&&(c.colorSpace=s.colorSpace),s.minFilter!==void 0&&(c.minFilter=i(s.minFilter,Q0)),s.magFilter!==void 0&&(c.magFilter=i(s.magFilter,Q0)),s.anisotropy!==void 0&&(c.anisotropy=s.anisotropy),s.flipY!==void 0&&(c.flipY=s.flipY),s.generateMipmaps!==void 0&&(c.generateMipmaps=s.generateMipmaps),s.mipmapsAutoUpdate!==void 0&&(c.mipmapsAutoUpdate=s.mipmapsAutoUpdate),s.premultiplyAlpha!==void 0&&(c.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(c.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(c.compareFunction=s.compareFunction),s.normalized!==void 0&&(c.normalized=s.normalized),s.userData!==void 0&&(c.userData=s.userData),r[s.uuid]=c}return r}parseObject(e,t,i,r,a){let n;function s(h){return t[h]===void 0&&Oe("ObjectLoader: Undefined geometry",h),t[h]}function o(h){if(h!==void 0){if(Array.isArray(h)){let d=[];for(let p=0,m=h.length;p<m;p++){let y=h[p];i[y]===void 0&&Oe("ObjectLoader: Undefined material",y),d.push(i[y])}return d}return i[h]===void 0&&Oe("ObjectLoader: Undefined material",h),i[h]}}function l(h){return r[h]===void 0&&Oe("ObjectLoader: Undefined texture",h),r[h]}let c,u;switch(e.type){case"Scene":n=new Cs,e.background!==void 0&&(Number.isInteger(e.background)?n.background=new Q(e.background):n.background=l(e.background)),e.environment!==void 0&&(n.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?n.fog=new Du(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(n.fog=new Sv(e.fog.color,e.fog.density)),e.fog.name!==""&&(n.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(n.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(n.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&n.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(n.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&n.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":n=new mi(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(n.focus=e.focus),e.zoom!==void 0&&(n.zoom=e.zoom),e.filmGauge!==void 0&&(n.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(n.filmOffset=e.filmOffset),e.view!==void 0&&(n.view=Object.assign({},e.view)),n.updateProjectionMatrix();break;case"OrthographicCamera":n=new $u(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(n.zoom=e.zoom),e.view!==void 0&&(n.view=Object.assign({},e.view)),n.updateProjectionMatrix();break;case"AmbientLight":n=new j1(e.color,e.intensity);break;case"DirectionalLight":n=new W1(e.color,e.intensity),n.target=e.target||"";break;case"PointLight":n=new V1(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":n=new q1(e.color,e.intensity,e.width,e.height);break;case"SpotLight":n=new G1(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),n.target=e.target||"",e.map!==void 0&&(n.map=l(e.map));break;case"HemisphereLight":n=new H1(e.color,e.groundColor,e.intensity);break;case"LightProbe":let h=new qp().fromArray(e.sh);n=new X1(h,e.intensity);break;case"SkinnedMesh":c=s(e.geometry),u=o(e.material),n=new Lv(c,u),e.bindMode!==void 0&&(n.bindMode=e.bindMode),e.bindMatrix!==void 0&&n.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(n.skeleton=e.skeleton);break;case"Mesh":c=s(e.geometry),u=o(e.material),n=new Et(c,u);break;case"InstancedMesh":c=s(e.geometry),u=o(e.material);let d=e.count,p=e.instanceMatrix,m=e.instanceColor;n=new Nn(c,u,d),n.instanceMatrix=new Pr(new Float32Array(p.array),16),m!==void 0&&(n.instanceColor=new Pr(new Float32Array(m.array),m.itemSize)),e.morphTexture!==void 0&&(n.morphTexture=l(e.morphTexture.uuid));break;case"BatchedMesh":c=s(e.geometry),u=o(e.material),n=new Uv(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),n.geometry=c,n.perObjectFrustumCulled=e.perObjectFrustumCulled,n.sortObjects=e.sortObjects,n._drawRanges=e.drawRanges,n._reservedRanges=e.reservedRanges,n._geometryInfo=e.geometryInfo.map(y=>{let g=null,v=null;return y.boundingBox!==void 0&&(g=new Wi().fromJSON(y.boundingBox)),y.boundingSphere!==void 0&&(v=new ti().fromJSON(y.boundingSphere)),{...y,boundingBox:g,boundingSphere:v}}),n._instanceInfo=e.instanceInfo,n._availableInstanceIds=e.availableInstanceIds.slice().sort((y,g)=>y-g),n._availableGeometryIds=e.availableGeometryIds.slice().sort((y,g)=>y-g),n._nextIndexStart=e.nextIndexStart,n._nextVertexStart=e.nextVertexStart,n._geometryCount=e.geometryCount,n._maxInstanceCount=e.maxInstanceCount,n._maxVertexCount=e.maxVertexCount,n._maxIndexCount=e.maxIndexCount,n._geometryInitialized=e.geometryInitialized,n._matricesTexture=l(e.matricesTexture.uuid),n._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(n._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(n.boundingSphere=new ti().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(n.boundingBox=new Wi().fromJSON(e.boundingBox));break;case"LOD":n=new Pv;break;case"Line":n=new Ka(s(e.geometry),o(e.material));break;case"LineLoop":n=new Dv(s(e.geometry),o(e.material));break;case"LineSegments":n=new fa(s(e.geometry),o(e.material));break;case"PointCloud":case"Points":n=new Ir(s(e.geometry),o(e.material));break;case"Sprite":n=new zu(o(e.material)),e.center!==void 0&&n.center.fromArray(e.center);break;case"Group":n=new Ji;break;case"Bone":n=new Ep;break;default:n=new Zt}if(n.uuid=e.uuid,e.name!==void 0&&(n.name=e.name),e.pivot!==void 0&&(n.pivot=new R().fromArray(e.pivot)),e.matrix!==void 0?(n.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(n.matrixAutoUpdate=e.matrixAutoUpdate),n.matrixAutoUpdate&&(n.matrix.decompose(n.position,n.quaternion,n.scale),n.pivot!==null&&n.position.copy(n.pivot).applyMatrix4(n.matrix).sub(n.pivot))):(e.position!==void 0&&n.position.fromArray(e.position),e.rotation!==void 0&&n.rotation.fromArray(e.rotation),e.quaternion!==void 0&&n.quaternion.fromArray(e.quaternion),e.scale!==void 0&&n.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(n.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&n.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(n.castShadow=e.castShadow),e.receiveShadow!==void 0&&(n.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(n.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(n.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(n.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(n.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(n.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(n.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(n.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(n.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&n.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(n.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(n.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(n.visible=e.visible),e.frustumCulled!==void 0&&(n.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),e.static!==void 0&&(n.static=e.static),e.count!==void 0&&(n.count=e.count),e.userData!==void 0&&(n.userData=e.userData),e.layers!==void 0&&(n.layers.mask=e.layers),e.children!==void 0){let h=e.children;for(let d=0;d<h.length;d++)n.add(this.parseObject(h[d],t,i,r,a))}if(e.animations!==void 0){let h=e.animations;for(let d=0;d<h.length;d++){let p=h[d];n.animations.push(a[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(n.autoUpdate=e.autoUpdate),e.transition!==void 0&&(n.transition=e.transition);let h=e.levels;for(let d=0;d<h.length;d++){let p=h[d],m=n.getObjectByProperty("uuid",p.object);m!==void 0&&n.addLevel(m,p.distance,p.hysteresis)}}return n}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let r=t[i.skeleton];r===void 0?Oe("ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(r,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,r=e.getObjectByProperty("uuid",i);r!==void 0?t.target=r:t.target=new Zt}})}},Ow={UVMapping:wu,CubeReflectionMapping:Xr,CubeRefractionMapping:Ia,EquirectangularReflectionMapping:Ms,EquirectangularRefractionMapping:bs},K0={RepeatWrapping:An,ClampToEdgeWrapping:or,MirroredRepeatWrapping:Uo},Q0={NearestFilter:Vt,NearestMipmapNearestFilter:Ao,NearestMipmapLinearFilter:kc,LinearFilter:oi,LinearMipmapNearestFilter:lp,LinearMipmapLinearFilter:$r},Ld=new WeakMap,zw=class extends ur{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=ua.get(`image-bitmap:${e}`);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(l=>{Ld.has(n)===!0?(r&&r(Ld.get(n)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(l),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);return}let s={};s.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",s.headers=this.requestHeader,s.priority=this.priority,s.cache=this.cache,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(l){return ua.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Ld.set(o,l),ua.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});ua.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Xp=class{static getContext(){return yc===void 0&&(yc=new(window.AudioContext||window.webkitAudioContext)),yc}static setContext(e){yc=e}},Bw=class extends ur{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Ua(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType("arraybuffer"),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(o){try{let l=o.slice(0),c=Xp.getContext(),u=e+"#decode";a.manager.itemStart(u),c.decodeAudioData(l,function(h){t(h),a.manager.itemEnd(u)}).catch(function(h){s(h),a.manager.itemEnd(u)})}catch(l){s(l)}},i,r);function s(o){r?r(o):Qe(o),a.manager.itemError(e)}}},eg=new tt,tg=new tt,gn=new tt,kw=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new mi,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new mi,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,gn.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Tn*t.fov*.5)/t.zoom,n,s;tg.elements[12]=-i,eg.elements[12]=i,n=-a*t.aspect+r,s=a*t.aspect+r,gn.elements[0]=2*t.near/(s-n),gn.elements[8]=(s+n)/(s-n),this.cameraL.projectionMatrix.copy(gn),n=-a*t.aspect-r,s=a*t.aspect-r,gn.elements[0]=2*t.near/(s-n),gn.elements[8]=(s+n)/(s-n),this.cameraR.projectionMatrix.copy(gn)}this.cameraL.matrix.copy(e.matrixWorld).multiply(tg),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(eg),this.cameraR.matrixWorldNeedsUpdate=!0}},ds=-90,ps=1,Ju=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mi(ds,ps,e,t);r.layers=this.layers,this.add(r);let a=new mi(ds,ps,e,t);a.layers=this.layers,this.add(a);let n=new mi(ds,ps,e,t);n.layers=this.layers,this.add(n);let s=new mi(ds,ps,e,t);s.layers=this.layers,this.add(s);let o=new mi(ds,ps,e,t);o.layers=this.layers,this.add(o);let l=new mi(ds,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===xr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Cn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},K1=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Q1=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Hw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};vn=new R,Id=new wi,Gw=new R,yn=new R,xn=new R,Vw=class extends Zt{constructor(){super(),this.type="AudioListener",this.context=Xp.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Q1}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(vn,Id,Gw),yn.set(0,0,-1).applyQuaternion(Id),xn.set(0,1,0).applyQuaternion(Id),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(vn.x,i),t.positionY.linearRampToValueAtTime(vn.y,i),t.positionZ.linearRampToValueAtTime(vn.z,i),t.forwardX.linearRampToValueAtTime(yn.x,i),t.forwardY.linearRampToValueAtTime(yn.y,i),t.forwardZ.linearRampToValueAtTime(yn.z,i),t.upX.linearRampToValueAtTime(xn.x,i),t.upY.linearRampToValueAtTime(xn.y,i),t.upZ.linearRampToValueAtTime(xn.z,i)}else t.setPosition(vn.x,vn.y,vn.z),t.setOrientation(yn.x,yn.y,yn.z,xn.x,xn.y,xn.z)}},ey=class extends Zt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Oe("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Oe("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Oe("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},_n=new R,ig=new wi,Ww=new R,Mn=new R,jw=class extends ey{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(_n,ig,Ww),Mn.set(0,0,1).applyQuaternion(ig);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(_n.x,i),t.positionY.linearRampToValueAtTime(_n.y,i),t.positionZ.linearRampToValueAtTime(_n.z,i),t.orientationX.linearRampToValueAtTime(Mn.x,i),t.orientationY.linearRampToValueAtTime(Mn.y,i),t.orientationZ.linearRampToValueAtTime(Mn.z,i)}else t.setPosition(_n.x,_n.y,_n.z),t.setOrientation(Mn.x,Mn.y,Mn.z)}},qw=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},ty=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,a,n;switch(t){case"quaternion":r=this._slerp,a=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==r;++s)i[a+s]=i[s];n=t}else{n+=t;let s=t/n;this._mixBufferRegion(i,a,0,s,r)}this.cumulativeWeight=n}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let o=t*this._origIndex;this._mixBufferRegion(i,r,o,1-a,t)}n>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let o=t,l=t+t;o!==l;++o)if(i[o]!==i[o+t]){s.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,n=r;a!==n;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let n=0;n!==a;++n)e[t+n]=e[i+n]}_slerp(e,t,i,r){wi.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let n=this._workIndex*a;wi.multiplyQuaternionsFlat(e,n,e,t,e,i),wi.slerpFlat(e,t,e,t,e,n,r)}_lerp(e,t,i,r,a){let n=1-r;for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]*n+e[i+s]*r}}_lerpAdditive(e,t,i,r,a){for(let n=0;n!==a;++n){let s=t+n;e[s]=e[s]+e[i+n]*r}}},$p="\\[\\]\\.:\\/",Xw=new RegExp("["+$p+"]","g"),Yp="[^"+$p+"]",$w="[^"+$p.replace("\\.","")+"]",Yw=/((?:WC+[\/:])*)/.source.replace("WC",Yp),Jw=/(WCOD+)?/.source.replace("WCOD",$w),Zw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yp),Kw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yp),Qw=new RegExp("^"+Yw+Jw+Zw+Kw+"$"),eS=["material","materials","bones","map"],xc=["__proto__","constructor","prototype"],tS=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class vs{constructor(t,i,r){this.path=i,this.parsedPath=r||vs.parseTrackName(i),this.node=vs.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new vs.Composite(t,i,r):new vs(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xw,"")}static parseTrackName(t){let i=Qw.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);eS.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=vs.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(xc.includes(r)||xc.includes(i.objectIndex)||xc.includes(a)||xc.includes(n)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=tS;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];iS=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Lr(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,r=arguments.length;i!==r;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,r=this._parsedPaths,a=this._bindings,n=a.length,s,o=e.length,l=this.nCachedObjects_;for(let c=0,u=arguments.length;c!==u;++c){let h=arguments[c],d=h.uuid,p=t[d];if(p===void 0){p=o++,t[d]=p,e.push(h);for(let m=0,y=n;m!==y;++m)a[m].push(new Jt(h,i[m],r[m]))}else if(p<l){s=e[p];let m=--l,y=e[m];t[y.uuid]=p,e[p]=y,t[d]=m,e[m]=h;for(let g=0,v=n;g!==v;++g){let x=a[g],_=x[m],M=x[p];x[p]=_,M===void 0&&(M=new Jt(h,i[g],r[g])),x[m]=M}}else e[p]!==s&&Qe("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_;for(let n=0,s=arguments.length;n!==s;++n){let o=arguments[n],l=o.uuid,c=t[l];if(c!==void 0&&c>=a){let u=a++,h=e[u];t[h.uuid]=c,e[c]=h,t[l]=u,e[u]=o;for(let d=0,p=r;d!==p;++d){let m=i[d],y=m[u],g=m[c];m[c]=y,m[u]=g}}}this.nCachedObjects_=a}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_,n=e.length;for(let s=0,o=arguments.length;s!==o;++s){let l=arguments[s],c=l.uuid,u=t[c];if(u!==void 0)if(delete t[c],u<a){let h=--a,d=e[h],p=--n,m=e[p];u!==h&&(t[d.uuid]=u),e[u]=d,h!==p&&(t[m.uuid]=h),e[h]=m,e.pop();for(let y=0,g=r;y!==g;++y){let v=i[y],x=v[h],_=v[p];v[u]=x,v[h]=_,v.pop()}}else{let h=--n,d=e[h];u!==h&&(t[d.uuid]=u),e[u]=d,e.pop();for(let p=0,m=r;p!==m;++p){let y=i[p];y[u]=y[h],y.pop()}}}this.nCachedObjects_=a}subscribe_(e,t){let i=this._bindingsIndicesByPath,r=i[e],a=this._bindings;if(r!==void 0)return a[r];let n=this._paths,s=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,u=new Array(l);r=a.length,i[e]=r,n.push(e),s.push(t),a.push(u);for(let h=c,d=o.length;h!==d;++h){let p=o[h];u[h]=new Jt(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let r=this._paths,a=this._parsedPaths,n=this._bindings,s=n.length-1,o=n[s],l=r[s];t[l]=i,n[i]=o,n.pop(),a[i]=a[s],a.pop(),r[i]=r[s],r.pop()}}},iy=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,n=a.length,s=new Array(n),o={endingStart:wn,endingEnd:wn};for(let l=0;l!==n;++l){let c=a[l].createInterpolant(null);s[l]=c,c.settings=o}this._interpolantSettings=o,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=nv,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let r=this._clip.duration,a=e._clip.duration,n=a/r,s=r/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,n,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=r._lendControlInterpolant(),this._timeScaleInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,o[1]=a+i,l[0]=e/n,l[1]=t/n,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let a=this._startTime;if(a!==null){let o=(e-a)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let n=this._updateTime(t),s=this._updateWeight(e);if(s>0){let o=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case mp:for(let c=0,u=o.length;c!==u;++c)o[c].evaluate(n),l[c].accumulateAdditive(s);break;case Pu:default:for(let c=0,u=o.length;c!==u;++c)o[c].evaluate(n),l[c].accumulate(r,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,n=i===sv;if(e===0)return a===-1?r:n&&(a&1)===1?t-r:r;if(i===av){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),r>=t||r<0){let s=Math.floor(r/t);r-=t*s,a+=Math.abs(s);let o=this.repetitions-a;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let l=e<0;this._setEndings(l,!l,n)}else this._setEndings(!1,!1,n);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this._loopCount=a,this.time=r;if(n&&(a&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings,a=r.endingStart,n=r.endingEnd;if(i?(r.endingStart=Sn,r.endingEnd=Sn):(e?r.endingStart=this.zeroSlopeAtStart?Sn:wn:r.endingStart=Bo,t?r.endingEnd=this.zeroSlopeAtEnd?Sn:wn:r.endingEnd=Bo),r.endingStart!==a||r.endingEnd!==n){let s=this._interpolants;for(let o=0,l=s.length;o!==l;++o)s[o]._cachedIndex=0}}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,n=this._weightInterpolant;n===null&&(n=r._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,o=n.sampleValues;return s[0]=a,o[0]=t,s[1]=a+e,o[1]=i,this}},rS=new Float32Array(1),aS=class extends Jr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,n=e._propertyBindings,s=e._interpolants,o=i.uuid,l=this._bindingsByRootAndName,c=l.get(o);c===void 0&&(c=new Map,l.set(o,c));for(let u=0;u!==a;++u){let h=r[u],d=h.name,p=c.get(d);if(p!==void 0)++p.referenceCount,n[u]=p;else{if(p=n[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,o,d));continue}let m=t&&t._propertyBindings[u].binding.parsedPath;p=new ty(Jt.create(i,d,m),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),n[u]=p}s[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip.get(r);this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,n=a.get(t);if(n===void 0)n={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,a.set(t,n);else{let s=n.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=r.length,r.push(e),n.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,n=this._actionsByClip,s=n.get(a),o=s.knownActions,l=o[o.length-1],c=e._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),e._byClipCacheIndex=null;let u=s.actionByRoot,h=(e._localRoot||this._root).uuid;u.delete(h),o.length===0&&n.delete(a),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,n=r.get(t);n===void 0&&(n=new Map,r.set(t,n)),n.set(i,e),e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,n=this._bindingsByRootAndName,s=n.get(r),o=t[t.length-1],l=e._cacheIndex;o._cacheIndex=l,t[l]=o,t.pop(),s.delete(a),s.size===0&&n.delete(r)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Gp(new Float32Array(2),new Float32Array(2),1,rS),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,n=typeof e=="string"?Yo.findByName(r,e):e,s=n!==null?n.uuid:e,o=this._actionsByClip.get(s),l=null;if(i===void 0&&(n!==null?i=n.blendMode:i=Pu),o!==void 0){let u=o.actionByRoot.get(a);if(u!==void 0&&u.blendMode===i)return u;l=o.knownActions[0],n===null&&(n=l._clip)}if(n===null)return null;let c=new iy(this,n,t,i);return this._bindAction(c,l),this._addInactiveAction(c,s,a),c}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Yo.findByName(i,e):e,n=a?a.uuid:e,s=this._actionsByClip.get(n);return s!==void 0&&s.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),n=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(r,e,a,n);let s=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)s[l].apply(n);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r.get(i);if(a!==void 0){let n=a.knownActions;for(let s=0,o=n.length;s!==o;++s){let l=n[s];this._deactivateAction(l);let c=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=c,t[c]=u,t.pop(),this._removeInactiveBindingsForAction(l)}r.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let n of i.values()){let s=n.actionByRoot.get(t);s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let r=this._bindingsByRootAndName,a=r.get(t);if(a!==void 0)for(let n of a.values())n.restoreOriginalState(),this._removeInactiveBinding(n)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},nS=class extends bp{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=i;for(let a=0;a<this.textures.length;a++){let n=new Fu(null,e,t,i);n.isRenderTargetTexture=!0,n.renderTarget=this,this.textures[a]=n}this._setTextureOptions(r)}},sS=class ry{constructor(t){this.value=t}clone(){return new ry(this.value.clone===void 0?this.value:this.value.clone())}},oS=0,lS=class extends Jr{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:oS++}),this.name="",this.usage=Lu,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,r=t.length;i<r;i++){let a=t[i];Array.isArray(a)?this.uniforms.push(a.map(n=>n.clone())):this.uniforms.push(a.clone())}return this}clone(){return new this.constructor().copy(this)}},cS=class{constructor(e,t,i,r,a,n=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=r,this.count=a,this.normalized=n,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},rg=new tt,Jp=class{constructor(e,t,i=0,r=1/0){this.ray=new Ps(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Uu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rg),this}intersectObject(e,t=!0,i=[]){return Yd(e,this,i,t),i.sort(ag),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Yd(e[r],this,i,t);return i.sort(ag),i}};uS=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Oe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},hS=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},dS=class{constructor(e=1,t=0,i=0){this.radius=e,this.theta=t,this.y=i}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},pS=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},ng=new re,ay=class{constructor(e=new re(1/0,1/0),t=new re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ng.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ng).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},sg=new R,_c=new R,fs=new R,ms=new R,Nd=new R,fS=new R,mS=new R,gS=class{constructor(e=new R,t=new R){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){sg.subVectors(e,this.start),_c.subVectors(this.end,this.start);let i=_c.dot(_c);if(i===0)return 0;let r=_c.dot(sg)/i;return t&&(r=ht(r,0,1)),r}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=fS,i=mS){let r=10000000000000001e-32,a,n,s=this.start,o=e.start,l=this.end,c=e.end;fs.subVectors(l,s),ms.subVectors(c,o),Nd.subVectors(s,o);let u=fs.dot(fs),h=ms.dot(ms),d=ms.dot(Nd);if(u<=r&&h<=r)return t.copy(s),i.copy(o),t.distanceToSquared(i);if(u<=r)a=0,n=d/h,n=ht(n,0,1);else{let p=fs.dot(Nd);if(h<=r)n=0,a=ht(-p/u,0,1);else{let m=fs.dot(ms),y=u*h-m*m;y!==0?a=ht((m*d-p*h)/y,0,1):a=0,n=(m*a+d)/h,n<0?(n=0,a=ht(-p/u,0,1)):n>1&&(n=1,a=ht((m-p)/u,0,1))}}return t.copy(s).addScaledVector(fs,a),i.copy(o).addScaledVector(ms,n),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},og=new R,vS=class extends Zt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new Ze,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let n=0,s=1,o=32;n<o;n++,s++){let l=n/o*Math.PI*2,c=s/o*Math.PI*2;r.push(Math.cos(l),Math.sin(l),1,Math.cos(c),Math.sin(c),1)}i.setAttribute("position",new Se(r,3));let a=new Ki({fog:!1,toneMapped:!1});this.cone=new fa(i,a),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),og.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(og),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},$a=new R,Mc=new tt,Fd=new tt,yS=class extends fa{constructor(e){let t=ny(e),i=new Ze,r=[],a=[];for(let l=0;l<t.length;l++){let c=t[l];c.parent&&c.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),a.push(0,0,0),a.push(0,0,0))}i.setAttribute("position",new Se(r,3)),i.setAttribute("color",new Se(a,3));let n=new Ki({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,n),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let s=new Q(255),o=new Q(65280);this.setColors(s,o)}updateMatrixWorld(e){let t=this.bones,i=this.geometry,r=i.getAttribute("position");Fd.copy(this.root.matrixWorld).invert();for(let a=0,n=0;a<t.length;a++){let s=t[a];s.parent&&s.parent.isBone&&(Mc.multiplyMatrices(Fd,s.matrixWorld),$a.setFromMatrixPosition(Mc),r.setXYZ(n,$a.x,$a.y,$a.z),Mc.multiplyMatrices(Fd,s.parent.matrixWorld),$a.setFromMatrixPosition(Mc),r.setXYZ(n+1,$a.x,$a.y,$a.z),n+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};xS=class extends Et{constructor(e,t,i){let r=new Kr(t,4,2),a=new br({wireframe:!0,fog:!1,toneMapped:!1});super(r,a),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},_S=new R,lg=new Q,cg=new Q,MS=class extends Zt{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let r=new Op(t);r.rotateY(Math.PI*.5),this.material=new br({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let a=r.getAttribute("position"),n=new Float32Array(a.count*3);r.setAttribute("color",new ft(n,3)),this.add(new Et(r,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");lg.copy(this.light.color),cg.copy(this.light.groundColor);for(let i=0,r=t.count;i<r;i++){let a=i<r/2?lg:cg;t.setXYZ(i,a.r,a.g,a.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(_S.setFromMatrixPosition(this.light.matrixWorld).negate())}},bS=class extends fa{constructor(e=10,t=10,i=4473924,r=8947848){i=new Q(i),r=new Q(r);let a=t/2,n=e/t,s=e/2,o=[],l=[];for(let h=0,d=0,p=-s;h<=t;h++,p+=n){o.push(-s,0,p,s,0,p),o.push(p,0,-s,p,0,s);let m=h===a?i:r;m.toArray(l,d),d+=3,m.toArray(l,d),d+=3,m.toArray(l,d),d+=3,m.toArray(l,d),d+=3}let c=new Ze;c.setAttribute("position",new Se(o,3)),c.setAttribute("color",new Se(l,3));let u=new Ki({vertexColors:!0,toneMapped:!1});super(c,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},wS=class extends fa{constructor(e=10,t=16,i=8,r=64,a=4473924,n=8947848){a=new Q(a),n=new Q(n);let s=[],o=[];if(t>1)for(let u=0;u<t;u++){let h=u/t*(Math.PI*2),d=Math.sin(h)*e,p=Math.cos(h)*e;s.push(0,0,0),s.push(d,0,p);let m=u&1?a:n;o.push(m.r,m.g,m.b),o.push(m.r,m.g,m.b)}for(let u=0;u<i;u++){let h=u&1?a:n,d=e-e/i*u;for(let p=0;p<r;p++){let m=p/r*(Math.PI*2),y=Math.sin(m)*d,g=Math.cos(m)*d;s.push(y,0,g),o.push(h.r,h.g,h.b),m=(p+1)/r*(Math.PI*2),y=Math.sin(m)*d,g=Math.cos(m)*d,s.push(y,0,g),o.push(h.r,h.g,h.b)}}let l=new Ze;l.setAttribute("position",new Se(s,3)),l.setAttribute("color",new Se(o,3));let c=new Ki({vertexColors:!0,toneMapped:!1});super(l,c),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ug=new R,bc=new R,hg=new R,SS=class extends Zt{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new Ze;r.setAttribute("position",new Se([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let a=new Ki({fog:!1,toneMapped:!1});this.lightPlane=new Ka(r,a),this.add(this.lightPlane),r=new Ze,r.setAttribute("position",new Se([0,0,0,0,0,1],3)),this.targetLine=new Ka(r,a),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),ug.setFromMatrixPosition(this.light.matrixWorld),bc.setFromMatrixPosition(this.light.target.matrixWorld),hg.subVectors(bc,ug),this.lightPlane.lookAt(bc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(bc),this.targetLine.scale.z=hg.length()}},wc=new R,ui=new Xu,ES=class extends fa{constructor(e){let t=new Ze,i=new Ki({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],a=[],n={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(p,m){o(p),o(m)}function o(p){r.push(0,0,0),a.push(0,0,0),n[p]===void 0&&(n[p]=[]),n[p].push(r.length/3-1)}t.setAttribute("position",new Se(r,3)),t.setAttribute("color",new Se(a,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=n,this.update();let l=new Q(16755200),c=new Q(16711680),u=new Q(43775),h=new Q(16777215),d=new Q(3355443);this.setColors(l,c,u,h,d)}setColors(e,t,i,r,a){let n=this.geometry.getAttribute("color");return n.setXYZ(0,e.r,e.g,e.b),n.setXYZ(1,e.r,e.g,e.b),n.setXYZ(2,e.r,e.g,e.b),n.setXYZ(3,e.r,e.g,e.b),n.setXYZ(4,e.r,e.g,e.b),n.setXYZ(5,e.r,e.g,e.b),n.setXYZ(6,e.r,e.g,e.b),n.setXYZ(7,e.r,e.g,e.b),n.setXYZ(8,e.r,e.g,e.b),n.setXYZ(9,e.r,e.g,e.b),n.setXYZ(10,e.r,e.g,e.b),n.setXYZ(11,e.r,e.g,e.b),n.setXYZ(12,e.r,e.g,e.b),n.setXYZ(13,e.r,e.g,e.b),n.setXYZ(14,e.r,e.g,e.b),n.setXYZ(15,e.r,e.g,e.b),n.setXYZ(16,e.r,e.g,e.b),n.setXYZ(17,e.r,e.g,e.b),n.setXYZ(18,e.r,e.g,e.b),n.setXYZ(19,e.r,e.g,e.b),n.setXYZ(20,e.r,e.g,e.b),n.setXYZ(21,e.r,e.g,e.b),n.setXYZ(22,e.r,e.g,e.b),n.setXYZ(23,e.r,e.g,e.b),n.setXYZ(24,t.r,t.g,t.b),n.setXYZ(25,t.r,t.g,t.b),n.setXYZ(26,t.r,t.g,t.b),n.setXYZ(27,t.r,t.g,t.b),n.setXYZ(28,t.r,t.g,t.b),n.setXYZ(29,t.r,t.g,t.b),n.setXYZ(30,t.r,t.g,t.b),n.setXYZ(31,t.r,t.g,t.b),n.setXYZ(32,i.r,i.g,i.b),n.setXYZ(33,i.r,i.g,i.b),n.setXYZ(34,i.r,i.g,i.b),n.setXYZ(35,i.r,i.g,i.b),n.setXYZ(36,i.r,i.g,i.b),n.setXYZ(37,i.r,i.g,i.b),n.setXYZ(38,r.r,r.g,r.b),n.setXYZ(39,r.r,r.g,r.b),n.setXYZ(40,a.r,a.g,a.b),n.setXYZ(41,a.r,a.g,a.b),n.setXYZ(42,a.r,a.g,a.b),n.setXYZ(43,a.r,a.g,a.b),n.setXYZ(44,a.r,a.g,a.b),n.setXYZ(45,a.r,a.g,a.b),n.setXYZ(46,a.r,a.g,a.b),n.setXYZ(47,a.r,a.g,a.b),n.setXYZ(48,a.r,a.g,a.b),n.setXYZ(49,a.r,a.g,a.b),n.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,i=1,r=1,a,n;if(ui.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)a=1,n=0;else if(this.camera.coordinateSystem===xr)a=-1,n=1;else if(this.camera.coordinateSystem===Cn)a=0,n=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);fi("c",t,e,ui,0,0,a),fi("t",t,e,ui,0,0,n),fi("n1",t,e,ui,-i,-r,a),fi("n2",t,e,ui,i,-r,a),fi("n3",t,e,ui,-i,r,a),fi("n4",t,e,ui,i,r,a),fi("f1",t,e,ui,-i,-r,n),fi("f2",t,e,ui,i,-r,n),fi("f3",t,e,ui,-i,r,n),fi("f4",t,e,ui,i,r,n),fi("u1",t,e,ui,i*.7,r*1.1,a),fi("u2",t,e,ui,-i*.7,r*1.1,a),fi("u3",t,e,ui,0,r*2,a),fi("cf1",t,e,ui,-i,0,n),fi("cf2",t,e,ui,i,0,n),fi("cf3",t,e,ui,0,-r,n),fi("cf4",t,e,ui,0,r,n),fi("cn1",t,e,ui,-i,0,a),fi("cn2",t,e,ui,i,0,a),fi("cn3",t,e,ui,0,-r,a),fi("cn4",t,e,ui,0,r,a),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};Sc=new Wi,TS=class extends fa{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),a=new Ze;a.setIndex(new ft(i,1)),a.setAttribute("position",new ft(r,3)),super(a,new Ki({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Sc.setFromObject(this.object),Sc.isEmpty())return;let e=Sc.min,t=Sc.max,i=this.geometry.attributes.position,r=i.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},AS=class extends fa{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],a=new Ze;a.setIndex(new ft(i,1)),a.setAttribute("position",new Se(r,3)),super(a,new Ki({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},RS=class extends Ka{constructor(e,t=1,i=16776960){let r=i,a=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],n=new Ze;n.setAttribute("position",new Se(a,3)),n.computeBoundingSphere(),super(n,new Ki({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new Ze;o.setAttribute("position",new Se(s,3)),o.computeBoundingSphere(),this.add(new Et(o,new br({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},dg=new R,CS=class extends Zt{constructor(e=new R(0,0,1),t=new R(0,0,0),i=1,r=16776960,a=i*.2,n=a*.2){super(),this.type="ArrowHelper",Ec===void 0&&(Ec=new Ze,Ec.setAttribute("position",new Se([0,0,0,0,1,0],3)),Ud=new Pp(.5,1,5,1),Ud.translate(0,-.5,0)),this.position.copy(t),this.line=new Ka(Ec,new Ki({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Et(Ud,new br({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,n)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{dg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(dg,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},PS=class extends fa{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Ze;r.setAttribute("position",new Se(t,3)),r.setAttribute("color",new Se(i,3));let a=new Ki({vertexColors:!0,toneMapped:!1});super(r,a),this.type="AxesHelper"}setColors(e,t,i){let r=new Q,a=this.geometry.attributes.color.array;return r.set(e),r.toArray(a,0),r.toArray(a,3),r.set(t),r.toArray(a,6),r.toArray(a,9),r.set(i),r.toArray(a,12),r.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},LS=class{constructor(){this.type="ShapePath",this.color=new Q,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new jo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(o,l){let c=!1,u=l.length;for(let h=0,d=u-1;h<u;d=h++){let p=l[h],m=l[d];p.y>o.y!=m.y>o.y&&o.x<(m.x-p.x)*(o.y-p.y)/(m.y-p.y)+p.x&&(c=!c)}return c}function t(o,l){let c=l.getCenter(new re);if(e(c,o))return c;let u=c.y,h=[],d=o.length;for(let p=0;p<d;p++){let m=o[p],y=o[(p+1)%d];if(m.y>u!=y.y>u){let g=m.x+(u-m.y)*(y.x-m.x)/(y.y-m.y);h.push(g)}}return h.length>1&&(h.sort((p,m)=>p-m),c.x=(h[0]+h[1])/2),c}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(Oe('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let r=i==="nonzero"?(o=>o!==0):(o=>(o&1)!==0),a=[];for(let o of this.subPaths){let l=o.getPoints();if(l.length<3)continue;let c=Pa.area(l);if(c===0)continue;let u=new ay;for(let h=0;h<l.length;h++)u.expandByPoint(l[h]);a.push({subPath:o,points:l,boundingBox:u,interiorPoint:t(l,u),absArea:Math.abs(c),winding:c<0?-1:1,container:null,exclude:!1,role:null})}a.sort((o,l)=>l.absArea-o.absArea);for(let o=0;o<a.length;o++){let l=a[o],c=0;for(let u=o-1;u>=0;u--){let h=a[u];if(h.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,h.points)){l.container=h.exclude?h.container:h,c=h.winding,l.winding+=c;break}}r(l.winding)===r(c)&&(l.exclude=!0)}for(let o of a)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let n=[],s=new Map;for(let o of a){if(o.exclude||o.role!=="outer")continue;let l=new il;l.curves=o.subPath.curves,n.push(l),s.set(o,l)}for(let o of a){if(o.exclude||o.role!=="hole")continue;let l=s.get(o.container);if(!l)continue;let c=new jo;c.curves=o.subPath.curves,l.holes.push(c)}return n}},IS=class extends Jr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Ca=NS();DS=class{static toHalfFloat(e){return FS(e)}static fromHalfFloat(e){return US(e)}};HS=class{static contain(e,t){return OS(e,t)}static cover(e,t){return zS(e,t)}static fill(e){return BS(e)}static getByteLength(e,t,i,r){return Jd(e,t,i,r)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");VS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WS=`#ifdef USE_ALPHAHASH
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
#endif`,jS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$S=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,JS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ZS=`#ifdef USE_BATCHING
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
#endif`,KS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iE=`#ifdef USE_IRIDESCENCE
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
#endif`,rE=`#ifdef USE_BUMPMAP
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
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dE=`#define PI 3.141592653589793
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
} // validated`,pE=`vec3 transformedNormal = objectNormal;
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
#endif`,fE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yE="gl_FragColor = linearToOutputTexel( gl_FragColor );",xE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_E=`#ifdef USE_ENVMAP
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
#endif`,ME=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bE=`#ifdef USE_ENVMAP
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
#endif`,wE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,SE=`#ifdef USE_ENVMAP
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
#endif`,EE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,PE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,LE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,IE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,NE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,FE=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,UE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,kE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,HE=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,GE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,VE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,jE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,YE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KE=`#if defined( USE_POINTS_UV )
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
#endif`,QE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aT=`#ifdef USE_MORPHTARGETS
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
#endif`,nT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hT=`#ifdef USE_NORMALMAP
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
#endif`,dT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_T=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ST=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ET=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,TT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,AT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,RT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CT=`#ifdef USE_SKINNING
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
#endif`,PT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LT=`#ifdef USE_SKINNING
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
#endif`,IT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,UT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,DT=`#ifdef USE_TRANSMISSION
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
#endif`,OT=`#ifdef USE_TRANSMISSION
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
#endif`,zT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,BT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,kT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,HT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,GT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VT=`uniform sampler2D t2D;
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
}`,WT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$T=`#include <common>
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
}`,YT=`#if DEPTH_PACKING == 3200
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
}`,JT=`#define DISTANCE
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
}`,ZT=`#define DISTANCE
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
}`,KT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`uniform float scale;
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
}`,t2=`uniform vec3 diffuse;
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
}`,i2=`#include <common>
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
}`,r2=`uniform vec3 diffuse;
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
}`,a2=`#define LAMBERT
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
}`,n2=`#define LAMBERT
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
}`,s2=`#define MATCAP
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
}`,o2=`#define MATCAP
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
}`,l2=`#define NORMAL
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
}`,c2=`#define NORMAL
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
}`,u2=`#define PHONG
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
}`,h2=`#define PHONG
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
}`,d2=`#define STANDARD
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
}`,p2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,f2=`#define TOON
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
}`,m2=`#define TOON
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
}`,g2=`uniform float size;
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
}`,v2=`uniform vec3 diffuse;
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
}`,y2=`#include <common>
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
}`,x2=`uniform vec3 color;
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
}`,_2=`uniform float rotation;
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
}`,M2=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:VS,alphahash_pars_fragment:WS,alphamap_fragment:jS,alphamap_pars_fragment:qS,alphatest_fragment:XS,alphatest_pars_fragment:$S,aomap_fragment:YS,aomap_pars_fragment:JS,batching_pars_vertex:ZS,batching_vertex:KS,begin_vertex:QS,beginnormal_vertex:eE,bsdfs:tE,iridescence_fragment:iE,bumpmap_pars_fragment:rE,clipping_planes_fragment:aE,clipping_planes_pars_fragment:nE,clipping_planes_pars_vertex:sE,clipping_planes_vertex:oE,color_fragment:lE,color_pars_fragment:cE,color_pars_vertex:uE,color_vertex:hE,common:dE,defaultnormal_vertex:pE,displacementmap_pars_vertex:fE,displacementmap_vertex:mE,emissivemap_fragment:gE,emissivemap_pars_fragment:vE,colorspace_fragment:yE,colorspace_pars_fragment:xE,envmap_fragment:_E,envmap_common_pars_fragment:ME,envmap_pars_fragment:bE,envmap_pars_vertex:wE,envmap_physical_pars_fragment:FE,envmap_vertex:SE,fog_vertex:EE,fog_pars_vertex:TE,fog_fragment:AE,fog_pars_fragment:RE,gradientmap_pars_fragment:CE,lightmap_pars_fragment:PE,lights_lambert_fragment:LE,lights_lambert_pars_fragment:IE,lights_pars_begin:NE,lights_toon_fragment:UE,lights_toon_pars_fragment:DE,lights_phong_fragment:OE,lights_phong_pars_fragment:zE,lights_physical_fragment:BE,lights_physical_pars_fragment:kE,lights_fragment_begin:HE,lights_fragment_maps:GE,lights_fragment_end:VE,lightprobes_pars_fragment:WE,logdepthbuf_fragment:jE,logdepthbuf_pars_fragment:qE,logdepthbuf_pars_vertex:XE,logdepthbuf_vertex:$E,map_fragment:YE,map_pars_fragment:JE,map_particle_fragment:ZE,map_particle_pars_fragment:KE,metalnessmap_fragment:QE,metalnessmap_pars_fragment:eT,morphinstance_vertex:tT,morphcolor_vertex:iT,morphnormal_vertex:rT,morphtarget_pars_vertex:aT,morphtarget_vertex:nT,normal_fragment_begin:sT,normal_fragment_maps:oT,normal_pars_fragment:lT,normal_pars_vertex:cT,normal_vertex:uT,normalmap_pars_fragment:hT,clearcoat_normal_fragment_begin:dT,clearcoat_normal_fragment_maps:pT,clearcoat_pars_fragment:fT,iridescence_pars_fragment:mT,opaque_fragment:gT,packing:vT,premultiplied_alpha_fragment:yT,project_vertex:xT,dithering_fragment:_T,dithering_pars_fragment:MT,roughnessmap_fragment:bT,roughnessmap_pars_fragment:wT,shadowmap_pars_fragment:ST,shadowmap_pars_vertex:ET,shadowmap_vertex:TT,shadowmask_pars_fragment:AT,skinbase_vertex:RT,skinning_pars_vertex:CT,skinning_vertex:PT,skinnormal_vertex:LT,specularmap_fragment:IT,specularmap_pars_fragment:NT,tonemapping_fragment:FT,tonemapping_pars_fragment:UT,transmission_fragment:DT,transmission_pars_fragment:OT,uv_pars_fragment:zT,uv_pars_vertex:BT,uv_vertex:kT,worldpos_vertex:HT,background_vert:GT,background_frag:VT,backgroundCube_vert:WT,backgroundCube_frag:jT,cube_vert:qT,cube_frag:XT,depth_vert:$T,depth_frag:YT,distance_vert:JT,distance_frag:ZT,equirect_vert:KT,equirect_frag:QT,linedashed_vert:e2,linedashed_frag:t2,meshbasic_vert:i2,meshbasic_frag:r2,meshlambert_vert:a2,meshlambert_frag:n2,meshmatcap_vert:s2,meshmatcap_frag:o2,meshnormal_vert:l2,meshnormal_frag:c2,meshphong_vert:u2,meshphong_frag:h2,meshphysical_vert:d2,meshphysical_frag:p2,meshtoon_vert:f2,meshtoon_frag:m2,points_vert:g2,points_frag:v2,shadow_vert:y2,shadow_frag:x2,sprite_vert:_2,sprite_frag:M2},Zu=class extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cr(5,5,5),a=new It({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:En});a.uniforms.tEquirect.value=t;let n=new Et(r,a),s=t.minFilter;return t.minFilter===$r&&(t.minFilter=oi),new Ju(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},oy=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ju(1,10,null),this._boxMesh=new Et(new cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Xr||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=fg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};b2=256,mg=256,w2=512,S2=class{constructor(e){this._cubeMapGenerator=new oy(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(yu(6/a),16),b2),s=Math.min(2*n,mg),o=2/s,l=2/n,c=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=bu(n,!1,!1),i.texture.minFilter=oi);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=E2());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/s),h.sourceSize.value=s,h.radius.value=n>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Xr||e.mapping===Ia?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yu(i),mg),w2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Be={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},qr={basic:{uniforms:Yi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Yi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Yi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Yi([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Yi([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Q(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Yi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Yi([Be.points,Be.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Yi([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Yi([Be.common,Be.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Yi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Yi([Be.sprite,Be.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Yi([Be.common,Be.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Yi([Be.lights,Be.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};qr.physical={uniforms:Yi([qr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};Tc={r:0,b:0,g:0},T2=new tt,ly=new xt;ly.set(-1,0,0,0,1,0,0,0,1);gg=256,I2=3,N2=20,cy=256,uy=16,F2=3,U2=new R,D2=new Q,Zd=class hy{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oy(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=U2}=n,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);i>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(D2));let g=new Ju(r,a,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,i>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(gg,yu(t))}_fromTexture(t,i){t.mapping===Xr||t.mapping===Ia?this._setSize(t.image.length===0?gg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=bu(t,!1,!1),r=Math.log2(t)-I2;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=bu(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O2(),this._integrationMaterial=z2());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/uy);for(let s=0;s<=r;s++){let o=hy.lodToRoughness(s,r);if(s>r-F2)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(cy*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=B2());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};X2={[tp]:"LINEAR_TONE_MAPPING",[ip]:"REINHARD_TONE_MAPPING",[rp]:"CINEON_TONE_MAPPING",[ap]:"ACES_FILMIC_TONE_MAPPING",[sp]:"AGX_TONE_MAPPING",[op]:"NEUTRAL_TONE_MAPPING",[np]:"CUSTOM_TONE_MAPPING"};dy=new Ti,py=new Ln(1,1),fy=new Rp(1),my=new Nu,gy=new Fu,vy=new tl,vg=[],yg=[],xg=new Float32Array(16),_g=new Float32Array(9),Mg=new Float32Array(4);UA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fA(t.type)}},DA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FA(t.type)}},OA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Dd=/(\w+)(\])?(\[|\.)?/g;Ic=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);zA(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};BA=37297,kA=0;Sg=new xt;WA={[tp]:"Linear",[ip]:"Reinhard",[rp]:"Cineon",[ap]:"ACESFilmic",[sp]:"AgX",[op]:"Neutral",[np]:"Custom"};Ac=new R;JA=/^[ \t]*#include +<([\w\d./]+)>/gm;KA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;e3={[To]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};i3={[Ia]:"ENVMAP_MODE_REFRACTION"};a3={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[tv]:"ENVMAP_BLENDING_MIX",[iv]:"ENVMAP_BLENDING_ADD"};o3=0,l3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new c3(e),t.set(e,i)),i}},c3=class{constructor(e){this.id=o3++,this.code=e,this.usedTimes=0}};v3=0;M3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w3=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],S3=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Ng=new tt,wo=new R,Od=new R;R3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C3=`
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

}`,P3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new It({vertexShader:R3,fragmentShader:C3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},L3=class extends Jr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,u=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",y=new P3,g={},v=t.getContextAttributes(),x=null,_=null,M=[],S=[],w=new re,f=null,b=null,A=new mi;A.viewport=new zt;let P=new mi;P.viewport=new zt;let L=[A,P],U=new K1,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=M[K];return le===void 0&&(le=new Lc,M[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=M[K];return le===void 0&&(le=new Lc,M[K]=le),le.getGripSpace()},this.getHand=function(K){let le=M[K];return le===void 0&&(le=new Lc,M[K]=le),le.getHandSpace()};function F(K){let le=S.indexOf(K.inputSource);if(le===-1)return;let Te=M[le];Te!==void 0&&(Te.update(K.inputSource,K.frame,l||n),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function J(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",H);for(let K=0;K<M.length;K++){let le=S[K];le!==null&&(S[K]=null,M[K].disconnect(le))}I=null,z=null,y.reset();for(let K in g)delete g[K];if(e.setRenderTarget(x),d=null,h=null,u=null,r=null,_=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(f),e.setSize(w.width,w.height,!1),b!==null){let K=b.camera;K.fov=b.fov,K.zoom=b.zoom,K.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",J),r.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(w),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Te=null,Re=null;v.depth&&(Re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?la:pa,Te=v.stencil?Rn:Cr);let me={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(me),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Zi(h.textureWidth,h.textureHeight,{format:Ni,type:sr,depthTexture:new Ln(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Zi(d.framebufferWidth,d.framebufferHeight,{format:Ni,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(K){for(let le=0;le<K.removed.length;le++){let Te=K.removed[le],Re=S.indexOf(Te);Re>=0&&(S[Re]=null,M[Re].disconnect(Te))}for(let le=0;le<K.added.length;le++){let Te=K.added[le],Re=S.indexOf(Te);if(Re===-1){for(let V=0;V<M.length;V++)if(V>=S.length){S.push(Te),Re=V;break}else if(S[V]===null){S[V]=Te,Re=V;break}if(Re===-1)break}let me=M[Re];me&&me.connect(Te)}}function ie(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let le=K.near,Te=K.far;y.texture!==null&&(y.depthNear>0&&(le=y.depthNear),y.depthFar>0&&(Te=y.depthFar)),U.near=P.near=A.near=le,U.far=P.far=A.far=Te,(I!==U.near||z!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,z=U.far),U.layers.mask=K.layers.mask|6,A.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Re=K.parent,me=U.cameras;ie(U,Re);for(let V=0;V<me.length;V++)ie(me[V],Re);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),b===null&&K.isPerspectiveCamera&&(b={camera:K,fov:K.fov,zoom:K.zoom}),j(K,U,Re)};function j(K,le,Te){Te===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ts*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function(K){o=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)},this.getCameraTexture=function(K){return g[K]};let Y=null;function fe(K,le){if(c=le.getViewerPose(l||n),p=le,c!==null){let Te=c.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Re=!1;Te.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let V=0;V<Te.length;V++){let qe=Te[V],ct=null;if(d!==null)ct=d.getViewport(qe);else{let Ct=u.getViewSubImage(h,qe);ct=Ct.viewport,V===0&&(e.setRenderTargetTextures(_,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(_))}let Ge=L[V];Ge===void 0&&(Ge=new mi,Ge.layers.enable(V),Ge.viewport=new zt,L[V]=Ge),Ge.matrix.fromArray(qe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(qe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ct.x,ct.y,ct.width,ct.height),V===0&&(U.matrix.copy(Ge.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(Ge)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let V=u.getDepthInformation(Te[0]);V&&V.isValid&&V.texture&&y.init(V,r.renderState)}if(me&&me.includes("camera-access")&&m){e.state.unbindTexture(),u=i.getBinding();for(let V=0;V<Te.length;V++){let qe=Te[V].camera;if(qe){let ct=g[qe];ct||(ct=new Cp,g[qe]=ct);let Ge=u.getCameraImage(qe);ct.sourceTexture=Ge}}}}for(let Te=0;Te<M.length;Te++){let Re=S[Te],me=M[Te];Re!==null&&me!==void 0&&me.update(Re,le,l||n)}Y&&Y(K,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),p=null}let Ee=new sy;Ee.setAnimationLoop(fe),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}},I3=new tt,xy=new xt;xy.set(-1,0,0,0,1,0,0,0,1);U3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oa=null;rl=class{constructor(e={}){let{canvas:t=vv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=sr}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let m=d,y=new Set([Cu,Ru,Ko]),g=new Set([sr,Cr,Es,Rn,Eu,Tu]),v=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,w=[],f=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ha,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,L=null,U=null,I=null,z=null;this._outputColorSpace=nr;let F=0,J=0,H=null,ie=-1,j=null,Y=new zt,fe=new zt,Ee=null,K=new Q(0),le=0,Te=t.width,Re=t.height,me=1,V=null,qe=null,ct=new zt(0,0,Te,Re),Ge=new zt(0,0,Te,Re),Ct=!1,pe=new Pn,xe=new Tp,ne=!1,_e=!1,Ce=new tt,Ve=new R,je=new zt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function mt(){return H===null?me:1}let O=i;function qt(T,B){return t.getContext(T,B)}let st,Kt,ge,Nt,et,rt,Xt,C,E,q,ce,te,Pe,Le,k,ue,Ae,Ye,N,de,se,Me,ke;try{let T={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",ee,!1),t.addEventListener("webglcontextcreationerror",oe,!1),O===null){let B="webgl2";if(O=qt(B,T),O===null)throw qt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(T){throw t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",ee,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Qe("WebGLRenderer: "+T.message),T}function Fe(){st=new H2(O),st.init(),se=new yy(O,st),Kt=new P2(O,st,e,se),ge=new T3(O,st),Kt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),U=O.createFramebuffer(),I=O.createFramebuffer(),z=O.createFramebuffer(),Nt=new W2(O),et=new d3,rt=new A3(O,st,ge,et,Kt,se,Nt),Xt=new k2(A),C=new GS(O),Me=new R2(O,C),E=new G2(O,C,Nt,Me),q=new q2(O,E,C,Me,Nt),Ye=new j2(O,Kt,rt),k=new L2(et),ce=new h3(A,Xt,st,Kt,Me,k),te=new N3(A,et),Pe=new f3,Le=new _3(st),Ae=new A2(A,Xt,ge,q,p,o),ue=new E3(A,q,Kt),ke=new F3(O,Nt,Kt,ge),N=new C2(O,st,Nt),de=new V2(O,st,Nt),Nt.programs=ce.programs,A.capabilities=Kt,A.extensions=st,A.properties=et,A.renderLists=Pe,A.shadowMap=ue,A.state=ge,A.info=Nt}m!==sr&&(b=new $2(m,t.width,t.height,s,r,a));let D=new L3(A,O);this.xr=D,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T===void 0||T===me||(me=T,this.setSize(Te,Re,!1))},this.getSize=function(T){return T.set(Te,Re)},this.setSize=function(T,B,Z=!0){if(D.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=T,Re=B,t.width=Math.floor(T*me),t.height=Math.floor(B*me),Z===!0&&(t.style.width=T+"px",t.style.height=B+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Te*me,Re*me).floor()},this.setDrawingBufferSize=function(T,B,Z){Te=T,Re=B,me=Z,t.width=Math.floor(T*Z),t.height=Math.floor(B*Z),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(m===sr){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(ct)},this.setViewport=function(T,B,Z,X){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,B,Z,X),ge.viewport(Y.copy(ct).multiplyScalar(mt()).round())},this.getScissor=function(T){return T.copy(Ge)},this.setScissor=function(T,B,Z,X){T.isVector4?Ge.set(T.x,T.y,T.z,T.w):Ge.set(T,B,Z,X),ge.scissor(fe.copy(Ge).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(T){ge.setScissorTest(Ct=T)},this.setOpaqueSort=function(T){V=T},this.setTransparentSort=function(T){qe=T},this.getClearColor=function(T){return T.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Z=!0){let X=0;if(T){let $=!1;if(H!==null){let be=H.texture.format;$=y.has(be)}if($){let be=H.texture.type,Ue=g.has(be),Ne=Ae.getClearColor(),we=Ae.getClearAlpha(),lt=Ne.r,vt=Ne.g,wt=Ne.b;Ue?(v[0]=lt,v[1]=vt,v[2]=wt,v[3]=we,O.clearBufferuiv(O.COLOR,0,v)):(x[0]=lt,x[1]=vt,x[2]=wt,x[3]=we,O.clearBufferiv(O.COLOR,0,x))}else X|=O.COLOR_BUFFER_BIT}B&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",ee,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),b!==null&&b.dispose(),Ae.dispose(),Pe.dispose(),Le.dispose(),rt.dispose(),et.dispose(),Xt.dispose(),q.dispose(),E.dispose(),Me.dispose(),ke.dispose(),ce.dispose(),D.dispose(),D.removeEventListener("sessionstart",kt),D.removeEventListener("sessionend",$e),at.stop()};function W(T){T.preventDefault(),Go("WebGLRenderer: Context Lost."),P=!0}function ee(){Go("WebGLRenderer: Context Restored."),P=!1;let T=Nt.autoReset,B=ue.enabled,Z=ue.autoUpdate,X=ue.needsUpdate,$=ue.type;Fe(),Nt.autoReset=T,ue.enabled=B,ue.autoUpdate=Z,ue.needsUpdate=X,ue.type=$}function oe(T){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){let B=T.target;B.removeEventListener("dispose",ae),De(B)}function De(T){Ie(T),et.remove(T)}function Ie(T){let B=et.get(T).programs;B!==void 0&&(B.forEach(function(Z){ce.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Z,X,$,be){B===null&&(B=it);let Ue=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ne=xa(T,B,Z,X,$);ge.setMaterial(X,Ue);let we=Z.index,lt=1;if(X.wireframe===!0){if(we=E.getWireframeAttribute(Z),we===void 0)return;lt=2}let vt=Z.drawRange,wt=Z.attributes.position,Xe=vt.start*lt,Pt=(vt.start+vt.count)*lt;be!==null&&(Xe=Math.max(Xe,be.start*lt),Pt=Math.min(Pt,(be.start+be.count)*lt)),we!==null?(Xe=Math.max(Xe,0),Pt=Math.min(Pt,we.count)):wt!=null&&(Xe=Math.max(Xe,0),Pt=Math.min(Pt,wt.count));let ii=Pt-Xe;if(ii<0||ii===1/0)return;Me.setup($,X,Ne,Z,we);let $t,Yt=N;if(we!==null&&($t=C.get(we),Yt=de,Yt.setIndex($t)),$.isMesh)X.wireframe===!0?(ge.setLineWidth(X.wireframeLinewidth*mt()),Yt.setMode(O.LINES)):Yt.setMode(O.TRIANGLES);else if($.isLine){let ri=X.linewidth;ri===void 0&&(ri=1),ge.setLineWidth(ri*mt()),$.isLineSegments?Yt.setMode(O.LINES):$.isLineLoop?Yt.setMode(O.LINE_LOOP):Yt.setMode(O.LINE_STRIP)}else $.isPoints?Yt.setMode(O.POINTS):$.isSprite&&Yt.setMode(O.TRIANGLES);if($.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Yt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ri=$._multiDrawStarts,Je=$._multiDrawCounts,gi=$._multiDrawCount,Er=we?C.get(we).bytesPerElement:1,Mi=et.get(X).currentProgram.getUniforms();for(let di=0;di<gi;di++)Mi.setValue(O,"_gl_DrawID",di),Yt.render(ri[di]/Er,Je[di])}else if($.isInstancedMesh)Yt.renderInstances(Xe,ii,$.count);else if(Z.isInstancedBufferGeometry){let ri=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Je=Math.min(Z.instanceCount,ri);Yt.renderInstances(Xe,ii,Je)}else Yt.render(Xe,ii)};function nt(T,B,Z,X){L!==null&&T.isNodeMaterial&&L.setObject(X,T),ne===!0&&k.setState(T,Z,!1),T.transparent===!0&&T.side===Li&&T.forceSinglePass===!1?(T.side=yi,T.needsUpdate=!0,Fi(T,B,X),T.side=da,T.needsUpdate=!0,Fi(T,B,X),T.side=Li):Fi(T,B,X)}this.compile=function(T,B,Z=null){Z===null&&(Z=T),L!==null&&L.renderStart(T,B,Z),S=Le.get(Z),S.init(B),f.push(S),Z.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),T!==Z&&T.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),_e=this.localClippingEnabled,ne=k.init(this.clippingPlanes,_e),ne===!0&&k.setGlobalState(this.clippingPlanes,B),L!==null&&ue.render(S.state.shadowsArray,Z,B);let X=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let Ne=be[Ue];nt(Ne,Z,B,$),X.add(Ne)}else nt(be,Z,B,$),X.add(be)}),S=f.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(T,B,Z=null){let X=this.compile(T,B,Z);return new Promise($=>{function be(){if(X.forEach(function(Ue){let Ne=et.get(Ue).currentProgram;(Ne===void 0||Ne.isReady())&&X.delete(Ue)}),X.size===0){$(T);return}setTimeout(be,10)}st.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Tt=null;function Bt(T){Tt&&Tt(T)}function kt(){at.stop()}function $e(){at.start()}let at=new sy;at.setAnimationLoop(Bt),typeof self<"u"&&at.setContext(self),this.setAnimationLoop=function(T){Tt=T,D.setAnimationLoop(T),T===null?at.stop():at.start()},D.addEventListener("sessionstart",kt),D.addEventListener("sessionend",$e),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(T,B);let Z=D.enabled===!0&&D.isPresenting===!0,X=b!==null&&(H===null||Z)&&b.begin(A,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(D.cameraAutoUpdate===!0&&D.updateCamera(B),B=D.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,B,H),S=Le.get(T,f.length),S.init(B),S.state.textureUnits=rt.getTextureUnits(),f.push(S),Ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xe.setFromArrayCamera(B):pe.setFromProjectionMatrix(Ce,xr,B.reversedDepth),_e=this.localClippingEnabled,ne=k.init(this.clippingPlanes,_e),M=Pe.get(T,w.length),M.init(),w.push(M),this.info.render.frame++,D.enabled===!0&&D.isPresenting===!0){let be=A.xr.getDepthSensingMesh();be!==null&&At(be,B,-1/0,A.sortObjects)}At(T,B,0,A.sortObjects),M.finish(),L!==null&&L.updateLights(S.state.lightsArray),A.sortObjects===!0&&M.sort(V,qe),ot=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,ot&&Ae.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),ne===!0&&k.beginShadows();let $=S.state.shadowsArray;if(ue.render($,T,B),ne===!0&&k.endShadows(),(X&&b.hasRenderPass())===!1){let be=M.opaque,Ue=M.transmissive;if(S.setupLights(),B.isArrayCamera){let Ne=B.cameras;if(Ue.length>0)for(let we=0,lt=Ne.length;we<lt;we++){let vt=Ne[we];Ft(be,Ue,T,vt)}ot&&Ae.render(T);for(let we=0,lt=Ne.length;we<lt;we++){let vt=Ne[we];yt(M,T,vt,vt.viewport)}}else Ue.length>0&&Ft(be,Ue,T,B),ot&&Ae.render(T),yt(M,T,B)}H!==null&&J===0&&(rt.updateMultisampleRenderTarget(H),rt.updateRenderTargetMipmap(H)),X&&b.end(A),T.isScene===!0&&T.onAfterRender(A,T,B),Me.resetDefaultState(),ie=-1,j=null,f.pop(),f.length>0?(S=f[f.length-1],rt.setTextureUnits(S.state.textureUnits),ne===!0&&k.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,L!==null&&L.renderEnd()};function At(T,B,Z,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let be=B.isArrayCamera?xe:pe;if(!T.frustumCulled||T.intersectsFrustum(be)){X&&je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ce);let Ue=q.update(T),Ne=T.material;Ne.visible&&M.push(T,Ue,Ne,Z,je.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let be=B.isArrayCamera?xe:pe;if(!T.frustumCulled||T.intersectsFrustum(be)){let Ue=q.update(T),Ne=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),je.copy(T.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),je.copy(Ue.boundingSphere.center)),je.applyMatrix4(T.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ne)){let we=Ue.groups;for(let lt=0,vt=we.length;lt<vt;lt++){let wt=we[lt],Xe=Ne[wt.materialIndex];Xe&&Xe.visible&&M.push(T,Ue,Xe,Z,je.z,wt,B)}}else Ne.visible&&M.push(T,Ue,Ne,Z,je.z,null,B)}}}let $=T.children;for(let be=0,Ue=$.length;be<Ue;be++)At($[be],B,Z,X)}function yt(T,B,Z,X){let{opaque:$,transmissive:be,transparent:Ue}=T;S.setupLightsView(Z),ne===!0&&k.setGlobalState(A.clippingPlanes,Z),X&&ge.viewport(Y.copy(X)),$.length>0&&_t($,B,Z),be.length>0&&_t(be,B,Z),Ue.length>0&&_t(Ue,B,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ft(T,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let wt=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new Zi(1,1,{generateMipmaps:!0,type:wt?Yr:sr,minFilter:$r,samples:Math.max(4,Kt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let $=S.state.transmissionRenderTarget[X.id],be=X.viewport||Y;$.setSize(be.z*A.transmissionResolutionScale,be.w*A.transmissionResolutionScale);let Ue=A.getRenderTarget(),Ne=A.getActiveCubeFace(),we=A.getActiveMipmapLevel();A.setRenderTarget($),A.getClearColor(K),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),ot&&Ae.render(Z);let lt=A.toneMapping;A.toneMapping=ha;let vt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),ne===!0&&k.setGlobalState(A.clippingPlanes,X),_t(T,Z,X),rt.updateMultisampleRenderTarget($),rt.updateRenderTargetMipmap($),st.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Xe=0,Pt=B.length;Xe<Pt;Xe++){let ii=B[Xe],{object:$t,geometry:Yt,material:ri,group:Je}=ii;if(ri.side===Li&&$t.layers.test(X.layers)){let gi=ri.side;ri.side=yi,ri.needsUpdate=!0,Ut($t,Z,X,Yt,ri,Je),ri.side=gi,ri.needsUpdate=!0,wt=!0}}wt===!0&&(rt.updateMultisampleRenderTarget($),rt.updateRenderTargetMipmap($))}A.setRenderTarget(Ue,Ne,we),A.setClearColor(K,le),vt!==void 0&&(X.viewport=vt),A.toneMapping=lt}function _t(T,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let $=0,be=T.length;$<be;$++){let Ue=T[$],{object:Ne,geometry:we,group:lt}=Ue,vt=Ue.material;vt.allowOverride===!0&&X!==null&&(vt=X),Ne.layers.test(Z.layers)&&Ut(Ne,B,Z,we,vt,lt)}}function Ut(T,B,Z,X,$,be){L!==null&&$.isNodeMaterial&&L.setObject(T,$),T.onBeforeRender(A,B,Z,X,$,be),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(A,B,Z,X,T,be),$.transparent===!0&&$.side===Li&&$.forceSinglePass===!1?($.side=yi,$.needsUpdate=!0,A.renderBufferDirect(Z,B,X,$,T,be),$.side=da,$.needsUpdate=!0,A.renderBufferDirect(Z,B,X,$,T,be),$.side=Li):A.renderBufferDirect(Z,B,X,$,T,be),T.onAfterRender(A,B,Z,X,$,be)}function Ri(T){let B=0;for(let Z of T)Z.texture!==null&&B++;return B}function Fi(T,B,Z){B.isScene!==!0&&(B=it);let X=et.get(T),$=S.state.lights,be=S.state.shadowsArray,Ue=$.state.version,Ne=ce.getParameters(T,$.state,be,B,Z,S.state.lightProbeGridArray),we=ce.getProgramCacheKey(Ne),lt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let vt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=Xt.get(T.envMap||X.environment,vt),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,lt===void 0&&(T.addEventListener("dispose",ae),lt=new Map,X.programs=lt,X.programVariants=new Map);let wt=lt.get(we);if(wt!==void 0){if(X.currentProgram===wt&&X.lightsStateVersion===Ue)return pr(T,Ne),wt}else Ne.uniforms=ce.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,Z,Ne),T.onBeforeCompile(Ne,A),wt=ce.acquireProgram(Ne,we),lt.set(we,wt),X.uniforms=Ne.uniforms;let Xe=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xe.clippingPlanes=k.uniform),pr(T,Ne),X.needsLights=Or(T),X.lightsStateVersion=Ue,X.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.sunLights.value=$.state.sun,Xe.sunLightShadows.value=$.state.sunShadow,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.sunShadowMatrix.value=$.state.sunShadowMatrix,Xe.sunShadowCascade.value=$.state.sunShadowCascade,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=Ri(S.state.lightProbeGridArray),X.currentProgram=wt,X.uniformsList=null,wt}function Bi(T,B,Z,X,$){let be=et.get(T),Ue=be.currentProgram.id+","+X+","+$,Ne=be.programVariants.get(Ue);return Ne===void 0?(Ne=Fi(T,B,Z),be.programVariants.set(Ue,Ne)):(be.currentProgram=Ne,be.uniformsList=null,be.outputColorSpace=X,be.toneMapping=$),Ne}function hi(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Ic.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function pr(T,B){let Z=et.get(T);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function xa(T,B,Z,X,$){B.isScene!==!0&&(B=it),rt.resetTextureUnits();let be=B.fog,Ue=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Ne=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Rt.workingColorSpace,we=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,lt=Xt.get(X.envMap||Ue,we),vt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,wt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Xe=!!Z.morphAttributes.position,Pt=!!Z.morphAttributes.normal,ii=!!Z.morphAttributes.color,$t=ha;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&($t=A.toneMapping);let Yt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ri=Yt!==void 0?Yt.length:0,Je=et.get(X),gi=S.state.lights;if(ne===!0&&(_e===!0||T!==j)){let Dt=T===j&&X.id===ie;k.setState(X,T,Dt)}let Er=!1,Mi=!1;X.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==gi.state.version||$.isBatchedMesh&&Je.batching===!1||!$.isBatchedMesh&&Je.batching===!0||$.isBatchedMesh&&Je.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Je.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Je.instancing===!1||!$.isInstancedMesh&&Je.instancing===!0||$.isSkinnedMesh&&Je.skinning===!1||!$.isSkinnedMesh&&Je.skinning===!0||$.isInstancedMesh&&Je.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Je.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Je.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Je.instancingMorph===!1&&$.morphTexture!==null||Je.envMap!==lt||X.fog===!0&&Je.fog!==be||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==k.numPlanes||Je.numIntersection!==k.numIntersection)||Je.vertexAlphas!==vt||Je.vertexTangents!==wt||Je.morphTargets!==Xe||Je.morphNormals!==Pt||Je.morphColors!==ii||Je.morphTargetsCount!==ri||Je.numLightProbeGrids!==Ri(S.state.lightProbeGridArray)?Er=!0:(Je.outputColorSpace!==Ne||Je.toneMapping!==$t)&&(Mi=!0):(Er=!0,Je.__version=X.version);let di=Je.currentProgram;(Er===!0||Mi===!0)&&(di=Mi===!0?Bi(X,B,$,Ne,$t):Fi(X,B,$),L&&X.isNodeMaterial&&L.onUpdateProgram(X,di,Je));let za=!1,Tr=!1,ir=!1,Lt=di.getUniforms(),ci=Je.uniforms;if(ge.useProgram(di.program)&&(za=!0,Tr=!0,ir=!0),X.id!==ie&&(ie=X.id,Tr=!0),za||j!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Lt.setValue(O,"projectionMatrix",T.projectionMatrix),Lt.setValue(O,"viewMatrix",T.matrixWorldInverse);let Dt=Lt.map.cameraPosition;Dt!==void 0&&Dt.setValue(O,Ve.setFromMatrixPosition(T.matrixWorld)),Kt.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Tr=!0,ir=!0)}if(Je.needsLights&&(gi.state.sunShadowMap.length>0&&Lt.setValue(O,"sunShadowMap",gi.state.sunShadowMap,rt),gi.state.directionalShadowMap.length>0&&Lt.setValue(O,"directionalShadowMap",gi.state.directionalShadowMap,rt),gi.state.spotShadowMap.length>0&&Lt.setValue(O,"spotShadowMap",gi.state.spotShadowMap,rt),gi.state.pointShadowMap.length>0&&Lt.setValue(O,"pointShadowMap",gi.state.pointShadowMap,rt)),$.isSkinnedMesh){Lt.setOptional(O,$,"bindMatrix"),Lt.setOptional(O,$,"bindMatrixInverse");let Dt=$.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Lt.setValue(O,"boneTexture",Dt.boneTexture,rt))}$.isBatchedMesh&&(Lt.setOptional(O,$,"batchingTexture"),Lt.setValue(O,"batchingTexture",$._matricesTexture,rt),Lt.setOptional(O,$,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",$._indirectTexture,rt),Lt.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",$._colorsTexture,rt));let rr=Z.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&Ye.update($,Z,di),(Tr||Je.receiveShadow!==$.receiveShadow)&&(Je.receiveShadow=$.receiveShadow,Lt.setValue(O,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(ci.envMapIntensity.value=B.environmentIntensity),ci.dfgLUT!==void 0&&(ci.dfgLUT.value=D3()),Tr){if(Lt.setValue(O,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&Gt(ci,ir),be&&X.fog===!0&&te.refreshFogUniforms(ci,be),te.refreshMaterialUniforms(ci,X,me,Re,S.state.transmissionRenderTarget[T.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Dt=_,pi=0;for(let Xi of S.state.lightProbeGridArray)Xi.texture!==null&&(Dt.textures[pi]=Xi.texture,Dt.min[pi]=Xi.boundingBox.min,Dt.max[pi]=Xi.boundingBox.max,Dt.resolution[pi]=Xi.resolution,Dt.intensity[pi]=Xi.intensity,pi++);for(let Xi in Dt)Dt[Xi].length=pi;ci.probesSH.value=Dt.textures,ci.probesMin.value=Dt.min,ci.probesMax.value=Dt.max,ci.probesResolution.value=Dt.resolution,ci.probesIntensity.value=Dt.intensity}Ic.upload(O,hi(Je),ci,rt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ic.upload(O,hi(Je),ci,rt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Lt.setValue(O,"center",$.center),Lt.setValue(O,"modelViewMatrix",$.modelViewMatrix),Lt.setValue(O,"normalMatrix",$.normalMatrix),Lt.setValue(O,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let Dt=X.uniformsGroups;for(let pi=0,Xi=Dt.length;pi<Xi;pi++){let Ys=Dt[pi];ke.update(Ys,di),ke.bind(Ys,di)}}return di}function Gt(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Or(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,B,Z){let X=et.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),et.get(T.texture).__webglTexture=B,et.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Z=et.get(T);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Z=0){H=T,F=B,J=Z;let X=null,$=!1,be=!1;if(T){let Ue=et.get(T);if(Ue.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,Ue.__webglFramebuffer),Y.copy(T.viewport),fe.copy(T.scissor),Ee=T.scissorTest,ge.viewport(Y),ge.scissor(fe),ge.setScissorTest(Ee),ie=-1;return}else if(Ue.__webglFramebuffer===void 0)rt.setupRenderTarget(T);else if(Ue.__hasExternalTextures)rt.rebindTextures(T,et.get(T.texture).__webglTexture,et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let lt=T.depthTexture;if(Ue.__boundDepthTexture!==lt){if(lt!==null&&et.has(lt)&&(T.width!==lt.image.width||T.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(be=!0);let we=et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(we[B])?X=we[B][Z]:X=we[B],$=!0):T.samples>0&&rt.useMultisampledRTT(T)===!1?X=et.get(T).__webglMultisampledFramebuffer:Array.isArray(we)?X=we[Z]:X=we,Y.copy(T.viewport),fe.copy(T.scissor),Ee=T.scissorTest}else Y.copy(ct).multiplyScalar(me).round(),fe.copy(Ge).multiplyScalar(me).round(),Ee=Ct;if(Z!==0&&(X=U),ge.bindFramebuffer(O.FRAMEBUFFER,X)&&ge.drawBuffers(T,X),ge.viewport(Y),ge.scissor(fe),ge.setScissorTest(Ee),$){let Ue=et.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ue.__webglTexture,Z)}else if(be){let Ue=B;for(let Ne=0;Ne<T.textures.length;Ne++){let we=et.get(T.textures[Ne]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ne,we.__webglTexture,Z,Ue)}}else if(T!==null&&Z!==0){let Ue=et.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue.__webglTexture,Z)}ie=-1};function xl(T){let B=et.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Kt.textureFormatReadable(T.format),B.__typeReadable=Kt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Z,X,$,be,Ue,Ne=0){if(!(T&&T.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(we=we[Ue]),Array.isArray(we)&&(we=we[0]),we){let lt=ge.getBoundFramebuffer(O.READ_FRAMEBUFFER);ge.bindFramebuffer(O.READ_FRAMEBUFFER,we);try{let vt=T.textures[Ne],wt=vt.format,Xe=vt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ne);let Pt=xl(vt);if(Pt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&Z>=0&&Z<=T.height-$&&O.readPixels(B,Z,X,$,se.convert(wt),se.convert(Xe),be)}finally{ge.bindFramebuffer(O.READ_FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(T,B,Z,X,$,be,Ue,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(we=we[Ue]),Array.isArray(we)&&(we=we[0]),we)if(B>=0&&B<=T.width-X&&Z>=0&&Z<=T.height-$){let lt=ge.getBoundFramebuffer(O.READ_FRAMEBUFFER);ge.bindFramebuffer(O.READ_FRAMEBUFFER,we);let vt=T.textures[Ne],wt=vt.format,Xe=vt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ne);let Pt=xl(vt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ii=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ii),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),O.readPixels(B,Z,X,$,se.convert(wt),se.convert(Xe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(O.READ_FRAMEBUFFER,lt);let $t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await DM(O,$t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ii),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ii),O.deleteSync($t),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Z=0){let X=Math.pow(2,-Z),$=Math.floor(T.image.width*X),be=Math.floor(T.image.height*X),Ue=B!==null?B.x:0,Ne=B!==null?B.y:0;rt.setTexture2D(T,0),ge.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ue,Ne,$,be),ge.unbindTexture()},this.copyTextureToTexture=function(T,B,Z=null,X=null,$=0,be=0){let Ue,Ne,we,lt,vt,wt,Xe,Pt,ii,$t=T.isCompressedTexture?T.mipmaps[be]:T.image;if(Z!==null)Ue=Z.max.x-Z.min.x,Ne=Z.max.y-Z.min.y,we=Z.isBox3?Z.max.z-Z.min.z:1,lt=Z.min.x,vt=Z.min.y,wt=Z.isBox3?Z.min.z:0;else{let Lt=Math.pow(2,-$);Ue=Math.floor(T.width*Lt),Ne=Math.floor(T.height*Lt),T.isDataArrayTexture?we=$t.depth:T.isData3DTexture?we=Math.floor($t.depth*Lt):we=1,lt=0,vt=0,wt=0}X!==null?(Xe=X.x,Pt=X.y,ii=X.z):(Xe=0,Pt=0,ii=0);let Yt=se.convert(B.format),ri=se.convert(B.type),Je;B.isData3DTexture?(rt.setTexture3D(B,0),Je=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(rt.setTexture2DArray(B,0),Je=O.TEXTURE_2D_ARRAY):(rt.setTexture2D(B,0),Je=O.TEXTURE_2D),ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let gi=ge.getParameter(O.UNPACK_ROW_LENGTH),Er=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),Mi=ge.getParameter(O.UNPACK_SKIP_PIXELS),di=ge.getParameter(O.UNPACK_SKIP_ROWS),za=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,$t.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,$t.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,lt),ge.pixelStorei(O.UNPACK_SKIP_ROWS,vt),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,wt);let Tr=T.isDataArrayTexture||T.isData3DTexture,ir=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Lt=et.get(T),ci=et.get(B),rr=et.get(Lt.__renderTarget),Dt=et.get(ci.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,rr.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let pi=0;pi<we;pi++)Tr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.get(T).__webglTexture,$,wt+pi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.get(B).__webglTexture,be,ii+pi)),O.blitFramebuffer(lt,vt,lt+Ue,vt+Ne,Xe,Pt,Xe+Ue,Pt+Ne,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||et.has(T)){let Lt=et.get(T),ci=et.get(B);ge.bindFramebuffer(O.READ_FRAMEBUFFER,I),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let rr=0;rr<we;rr++)Tr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.__webglTexture,$,wt+rr):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,$),ir?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ci.__webglTexture,be,ii+rr):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ci.__webglTexture,be),$!==0?O.blitFramebuffer(lt,vt,lt+Ue,vt+Ne,Xe,Pt,Xe+Ue,Pt+Ne,O.COLOR_BUFFER_BIT,O.NEAREST):ir?O.copyTexSubImage3D(Je,be,Xe,Pt,ii+rr,lt,vt,Ue,Ne):O.copyTexSubImage2D(Je,be,Xe,Pt,lt,vt,Ue,Ne);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ir?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Je,be,Xe,Pt,ii,Ue,Ne,we,Yt,ri,$t.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Je,be,Xe,Pt,ii,$t.width,$t.height,we,Yt,$t.data):O.texSubImage3D(Je,be,Xe,Pt,ii,Ue,Ne,we,Yt,ri,$t):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,Xe,Pt,Ue,Ne,Yt,ri,$t.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,Xe,Pt,$t.width,$t.height,Yt,$t.data):O.texSubImage2D(O.TEXTURE_2D,be,Xe,Pt,Ue,Ne,Yt,ri,$t);ge.pixelStorei(O.UNPACK_ROW_LENGTH,gi),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Er),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Mi),ge.pixelStorei(O.UNPACK_SKIP_ROWS,di),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,za),be===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Je),ge.unbindTexture()},this.initRenderTarget=function(T){et.get(T).__webglFramebuffer===void 0&&rt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?rt.setTextureCube(T,0):T.isData3DTexture?rt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?rt.setTexture2DArray(T,0):rt.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){F=0,J=0,H=null,ge.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}});var Fr=ut(()=>{hr();Rt.enabled=!1});function Qr(e){if(e>=On[0])return 0;if(e<=On[Ds])return 1;let t=0,i=Ds;for(;i-t>1;){let a=t+i>>1;On[a]>e?t=a:i=a}let r=(e-On[t])/(On[i]-On[t]||1);return(t+r)/Ds}function Os(e){return e>-380?11:e>-420?11-(-380-e)/40*4:7}function by(e){return e-Math.sin(2*Math.PI*e)/(2*Math.PI)*.55}function tf(e){let t=Math.min(Math.max(e,0),1)*5,i=Math.min(4,Math.floor(t));return{k:i,u:t-i}}function rf(e){let{k:t,u:i}=tf(e),r=Qp[t],a=Qp[t+1];return(r+(a-r)*by(i))/(tn.length-1)}function Da(e){let{k:t,u:i}=tf(e),r=by(i),a=Zp[t]+(Zp[t+1]-Zp[t])*r+Math.sin(Math.PI*r)*70;return ef.getPoint(rf(e),B3).z-a}function zs(){let e={};return wy.forEach(t=>{e[t]=new Q}),Sy.forEach(t=>{e[t]=0}),e}function ea(e,t,i,r){return wy.forEach(a=>e[a].copy(t[a]).lerp(i[a],r)),Sy.forEach(a=>{e[a]=t[a]+(i[a]-t[a])*r}),e}function Ey(e,t){let{k:i,u:r}=tf(t),a=Mr.smoothstep(r,.3,.72);return ea(e,ma[i],ma[Math.min(5,i+1)],a)}var Ke,_y,O3,z3,Kp,xi,Ds,On,zi,Ht,dr,al,en,tn,Qp,ef,My,eh,Zp,B3,bt,ma,th,wy,Sy,nl=ut(()=>{hr();Fr();Ke=(e,t,i)=>new R(e,t,i),_y=["downtown","backstreets","overpass","tunnels","pass","openroad"],O3=[Ke(0,0,120),Ke(0,0,-100),Ke(0,0,-250),Ke(0,0,-360),Ke(8,0,-430),Ke(28,0,-500),Ke(40,0,-580),Ke(42,0,-650),Ke(38,12,-720),Ke(28,34,-790),Ke(16,45,-860),Ke(6,45,-950),Ke(0,45,-1030),Ke(0,30,-1090),Ke(0,7,-1140),Ke(0,-7,-1195),Ke(0,-14,-1250),Ke(0,-14,-1330),Ke(4,-12,-1420),Ke(2,10,-1505),Ke(0,40,-1585),Ke(-2,56,-1645),Ke(-20,66,-1720),Ke(-30,78,-1800),Ke(-12,86,-1880),Ke(12,80,-1960),Ke(14,60,-2030),Ke(6,30,-2090),Ke(0,8,-2160),Ke(0,0,-2240),Ke(0,0,-2500),Ke(0,0,-2800),Ke(0,0,-3300)],z3=new Zr(O3,!1,"centripetal"),Kp=class extends wr{getPoint(t,i=new R){return z3.getPoint(t,i),(i.z>-1135||i.z<-1660)&&(i.y=Math.max(i.y,0)),i}},xi=new Kp;xi.arcLengthDivisions=2e3;Ds=3e3,On=new Float32Array(Ds+1);for(let e=0;e<=Ds;e++)On[e]=xi.getPoint(e/Ds).z;zi=(e,t=new R)=>xi.getPoint(Qr(e),t);Ht={z0:-1250,z1:-1645,height:11,half:8},dr={z0:-1135,z1:-1250,half:9},al={z0:-705,z1:-1135},en=(e,t,i=0)=>zi(e).add(Ke(0,t,i)),tn=[[Ke(16,54,60),Ke(0,4,-170)],[Ke(10,34,-150),Ke(8,5,-330)],[Ke(8,20,-330),Ke(30,9,-480)],[Ke(10,14,-448),Ke(60,17,-556)],[Ke(26,30,-610),Ke(28,34,-800)],[Ke(56,72,-760),Ke(10,40,-960)],[Ke(52,98,-872),Ke(0,26,-1070)],[Ke(22,62,-1046),Ke(0,0,-1175)],[Ke(4,16,-1150),Ke(0,-12,-1232)],[Ke(0,-6,-1222),Ke(0,-11,-1300)],[en(-1300,6),en(-1385,4)],[en(-1410,6),en(-1500,5)],[en(-1530,6),en(-1610,5)],[en(-1650,7),en(-1740,8)],[Ke(44,114,-1762),Ke(-12,78,-1905)],[Ke(22,74,-2e3),Ke(0,20,-2160)],[Ke(4,22,-2140),Ke(0,8,-2320)],[Ke(0,8,-2212),Ke(0,7,-2500)]],Qp=[0,3,6,10,14,17],ef=new Zr(tn.map(e=>e[0]),!1,"centripetal"),My=new Zr(tn.map(e=>e[1]),!1,"centripetal"),eh=[-40,-505,-935,-1335,-1835,-2300];Zp=eh.map((e,t)=>tn[Qp[t]][0].z-e),B3=new R;bt=e=>new Q(e),ma=[{skyTop:bt("#090d26"),skyMid:bt("#1a1f48"),horizon:bt("#2b3164"),fog:bt("#1d2250"),fogNear:40,fogFar:560,ground:bt("#0f111d"),light:1,stars:.5,sun:0,storm:0,glow:bt("#3a2a55")},{skyTop:bt("#0e0a22"),skyMid:bt("#221a40"),horizon:bt("#46305a"),fog:bt("#2b2145"),fogNear:20,fogFar:380,ground:bt("#13111f"),light:1.05,stars:.6,sun:0,storm:0,glow:bt("#5a3550")},{skyTop:bt("#071029"),skyMid:bt("#142350"),horizon:bt("#2c4170"),fog:bt("#22305c"),fogNear:90,fogFar:980,ground:bt("#0d1020"),light:.95,stars:.8,sun:0,storm:0,glow:bt("#2a3b6a")},{skyTop:bt("#080605"),skyMid:bt("#140c07"),horizon:bt("#241409"),fog:bt("#1d1109"),fogNear:6,fogFar:175,ground:bt("#0c0a08"),light:.8,stars:0,sun:0,storm:0,glow:bt("#3a1e0c")},{skyTop:bt("#060a15"),skyMid:bt("#141c2e"),horizon:bt("#2d374d"),fog:bt("#28324a"),fogNear:110,fogFar:860,ground:bt("#0c0f17"),light:.9,stars:.15,sun:0,storm:1,glow:bt("#36415a")},{skyTop:bt("#26346e"),skyMid:bt("#7a5a8c"),horizon:bt("#f2a46e"),fog:bt("#c98a78"),fogNear:160,fogFar:1700,ground:bt("#2e2232"),light:.6,stars:0,sun:1,storm:0,glow:bt("#ffc690")}],th={skyTop:bt("#3e62ad"),skyMid:bt("#c58aa0"),horizon:bt("#ffd29a"),fog:bt("#eab394"),fogNear:200,fogFar:2200,ground:bt("#4a3440"),light:.4,stars:0,sun:1.6,storm:0,glow:bt("#ffe0b0")},wy=["skyTop","skyMid","horizon","fog","ground","glow"],Sy=["fogNear","fogFar","light","stars","sun","storm"]});function ga(e=1){let t=e>>>0,i=()=>{t=t+1831565813>>>0;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return{next:i,range:(r,a)=>r+(a-r)*i(),int:(r,a)=>Math.floor(r+(a-r+1)*i()),pick:r=>r[Math.floor(i()*r.length)],chance:r=>i()<r}}var Bs=ut(()=>{});function Sr(e,{instanced:t=!1,own:i={},transparent:r=!1}={}){return new It({uniforms:{...e,uTint:{value:new Q("#F5B83D")},uLit:{value:new zt(.5,1,0,1)},uOpacity:{value:1},uFill:{value:0},...i},defines:t?{MANY:1}:{},transparent:r,vertexShader:`
      ${ks}
      attribute vec3 color; attribute vec3 aMat;
      varying vec3 vP, vN, vC, vM, vT; varying float vD;
      uniform vec3 uTint;
      void main() {
        #ifdef MANY
          mat4 m = modelMatrix * instanceMatrix; vT = instanceColor;
        #else
          mat4 m = modelMatrix; vT = uTint;
        #endif
        vec4 w = m * vec4(position, 1.0);
        vP = w.xyz; vN = normalize(mat3(m) * normal); vC = color; vM = aMat;
        vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z;
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      ${sl}
      uniform vec4 uLit; uniform float uOpacity, uFill;
      varying vec3 vP, vN, vC, vM, vT; varying float vD;
      void main() {
        if (vP.z < uEnd || (vP.x < 0.0 && vP.z < uGap.x && vP.z > uGap.y)) discard;
        vec3 n = normalize(vN); vec3 v = normalize(vP - uCam);
        if (dot(n, v) > 0.0) n = -n;
        vec3 base = mix(vC, vC * vT, step(0.5, vM.z));
        vec3 amb = mix(uFog * 0.55, uSkyMid * 0.9 + 0.05, n.y * 0.5 + 0.5) + vec3(0.05, 0.05, 0.08);
        vec3 light = amb + lampLight(vP, n) + vec3(1.0, 0.95, 0.85) * headLight(vP) * (0.4 + 0.6 * max(0.0, dot(n, vec3(-uCarDir.x, 0.0, -uCarDir.y)))) * 1.6
          + uFill * vec3(0.95, 0.9, 1.0) * max(0.0, dot(n, normalize(vec3(-0.35, 0.75, 0.6))))
          + uRed * jamLight(vP) * (0.35 + 0.65 * max(0.0, n.z)) * 1.1 + vec3(1.0, 0.95, 0.82) * chaseLight(vP) * (0.18 + 1.5 * max(0.0, n.z)) + uFlash;
        vec3 c = base * light;
        float fres = pow(1.0 - max(0.0, -dot(n, v)), 4.0);
        c += mirrorOf(vP, reflect(v, n), 0.35 - vM.y * 0.3) * vM.y * mix(0.3, 1.0, fres);
        float ch = floor(vM.x + 0.5);
        if (ch > 0.5) {
          float on = ch < 1.5 ? uLit.x : ch < 2.5 ? uLit.y : ch < 3.5 ? uLit.z : uLit.w;
          c = mix(c * 0.6, base * (0.6 + 1.5 * on) + max(0.0, on - 0.7) * (ch > 3.5 ? 0.0 : 0.35), clamp(on * 2.0, 0.0, 1.0));
        }
        gl_FragColor = vec4(fogged(c, vD), uOpacity);
      }`})}function ol(e,t={}){return new It({uniforms:{...e,uLanes:{value:1},uWet:{value:.75},uHalf:{value:k3},...t},vertexShader:`
      ${ks}
      attribute float aX;
      varying vec3 vP; varying float vX, vD;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vX = aX;
        vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      ${sl}
      uniform float uLanes, uWet, uHalf;
      varying vec3 vP; varying float vX, vD;
      float line(float x, float at, float w) { float a = fwidth(x) + 0.004; return 1.0 - smoothstep(w - a, w + a, abs(x - at)); }
      void main() {
        if (vP.z < uEnd) discard;
        vec3 v = normalize(vP - uCam);
        float grain = noise(vP.xz * 9.0), blot = noise(vP.xz * vec2(0.55, 0.12));
        float worn = 0.9 + 0.2 * noise(vec2(vX * 3.0, vP.z * 0.05));
        vec3 base = vec3(0.075, 0.08, 0.105) * (0.75 + 0.5 * grain * smoothstep(40.0, 4.0, vD)) * worn;
        // paint
        float dash = smoothstep(0.0, 0.04, fract(vP.z / 9.0)) * (1.0 - smoothstep(0.40, 0.44, fract(vP.z / 9.0)));
        float paint = 0.0;
        if (uLanes > 0.5) {
          paint = max(max(line(vX, -3.6, 0.075), line(vX, 0.0, 0.075)), line(vX, 3.6, 0.075)) * dash;
          paint = max(paint, max(line(vX, -7.25, 0.1), line(vX, 7.25, 0.1)));
        } else paint = max(line(abs(vX), uHalf - 0.45, 0.09), uLanes < -0.5 ? line(vX, 0.0, 0.075) * dash : 0.0);
        paint *= 0.8 + 0.2 * grain;
        base = mix(base, vec3(0.8, 0.8, 0.76), paint * 0.85);
        // joints in the bridge every 18 m
        base *= 1.0 - 0.65 * line(fract(vP.z / 18.0) * 18.0, 9.0, 0.07) * smoothstep(90.0, 20.0, vD);
        vec3 n = vec3(0.0, 1.0, 0.0);
        vec3 light = mix(uFog * 0.5, uSkyMid, 0.7) * 0.8 + 0.035 + lampLight(vP, n) + vec3(1.0, 0.93, 0.8) * headLight(vP) * 2.6 + uRed * jamLight(vP) * 1.2 + vec3(1.0, 0.95, 0.82) * chaseLight(vP) * 1.9 + uFlash;
        vec3 c = base * light;
        // reflections, stretched towards you the way a wet road does it
        float wet = uWet * (0.35 + 0.65 * smoothstep(0.25, 0.7, blot)) * (1.0 - paint * 0.5);
        float rip = (noise(vP.xz * vec2(2.6, 1.1)) - 0.5) * 0.05;
        vec3 r = normalize(vec3(v.x + rip, max(0.02, -v.y), v.z));
        float fres = 0.1 + 0.9 * pow(1.0 - r.y, 4.0);
        c += mirrorOf(vP, r, 1.0) * wet * fres * 0.75;
        // brake lights of the row ahead
        float dz = vP.z - uJam.z;
        if (uJam.w > 0.001 && dz > 0.0) {
          vec3 q = vP + r * (dz / max(0.05, -r.z));
          float lane = (fract((q.x - uJam.x + 7.2) / 3.6) - 0.5) * 3.6;
          float lamps = exp(-pow((abs(lane) - 0.72) * 2.6, 2.0)) * step(abs(q.x - uJam.x), 7.4);
          c += uRed * uJam.w * lamps * exp(-pow((q.y - uJam.y - 0.8) * 0.75, 2.0)) * wet * 1.5 * exp(-dz * 0.012) * smoothstep(0.0, 2.6, dz);
        }
        // your own tail lights on the road behind you
        vec2 rel = vec2(vP.x - uCar.x, vP.z - uCar.z - 2.1);
        float own = (exp(-pow((rel.x - 0.72) * 2.4, 2.0)) + exp(-pow((rel.x + 0.72) * 2.4, 2.0))) * smoothstep(-0.2, 0.5, rel.y) * exp(-max(0.0, rel.y) * 0.42);
        c += uRed * own * uTail * (0.18 + 0.5 * wet) * exp(-max(0.0, uCar.y - uGround.x));
        // the shadow under the car
        vec2 sh = abs(vP.xz - uCar.xz) - vec2(0.75, 1.85);
        c *= 1.0 - 0.75 * exp(-pow(max(0.0, max(sh.x, sh.y)) * 3.4, 2.0)) * exp(-max(0.0, uCar.y - uGround.x) * 0.7) * step(-0.1, uCar.y - vP.y + 0.3);
        gl_FragColor = vec4(fogged(c, vD), 1.0);
      }`})}function af(e,{flip:t=!1,own:i={}}={}){return new It({uniforms:{...e,uRock:{value:0},uSpan:{value:900},uShift:{value:60},...i},side:t?yi:da,vertexShader:`
      ${ks}
      attribute vec4 aPlace; attribute vec4 aSize; uniform float uSpan, uShift;
      varying vec3 vL, vN; varying vec4 vS; varying float vD, vUp;
      void main() {
        // each tower comes round again far ahead once it's behind you
        float z = uCam.z + uShift - mod(uCam.z + uShift - aPlace.z, uSpan);
        vec3 p = position * aSize.xyz; vL = p; vN = normal; vS = vec4(aSize.xyz, aSize.w);
        vec3 w = vec3(aPlace.x + p.x, p.y, z + p.z); vUp = p.y;
        w.y = ${t?"-14.0 - w.y":"-14.0 + w.y"};
        vec4 v = viewMatrix * vec4(bend(w), 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      ${sl}
      varying vec3 vL, vN; varying vec4 vS; varying float vD, vUp; uniform float uRock;
      void main() {
        vec3 n = abs(vN); float seed = vS.w;
        vec2 uv = n.y > 0.5 ? vec2(0.0) : vec2(n.x > 0.5 ? vL.z : vL.x, vL.y);
        vec3 wall = mix(uFog * 0.32, uSkyMid * 0.55, vUp / 120.0) * (n.x > 0.5 ? 0.8 : 1.0);
        vec3 c = wall;
        if (uRock > 0.5) { // desert rock, in bands
          float band = noise(vec2(vUp * 0.35, seed * 9.0)) * 0.6 + noise(vec2(vUp * 1.3, uv.x * 0.15)) * 0.4;
          c = mix(vec3(0.34, 0.12, 0.09), vec3(0.78, 0.36, 0.2), band) * (n.x > 0.5 ? 0.55 : 0.85) * (0.6 + uHorizon * 0.7);
        } else if (n.y < 0.5) {
          vec2 cell = vec2(2.6 + seed * 1.4, 3.4); vec2 id = floor(uv / cell); vec2 f = fract(uv / cell);
          float r = hash(id + seed * 91.7); float floorLit = step(0.86, hash(vec2(id.y, seed * 17.0)));
          float on = step(0.66 - floorLit * 0.4, r);
          float win = smoothstep(0.12, 0.2, f.x) * smoothstep(0.88, 0.8, f.x) * smoothstep(0.2, 0.28, f.y) * smoothstep(0.86, 0.78, f.y);
          vec3 tone = mix(vec3(1.0, 0.72, 0.38), mix(vec3(0.62, 0.78, 1.0), vec3(1.0, 0.9, 0.7), step(0.5, fract(r * 17.0))), step(0.62, seed));
          float far = smoothstep(120.0, 520.0, vD);
          c += tone * on * mix(win, 0.42, far) * (0.35 + 0.75 * fract(r * 31.0)) * (1.0 - uSun * 0.7);
          // a coloured strip up the corner of some of them
          float edge = step(0.72, fract(seed * 7.3)) * smoothstep(0.9, 0.2, vS.x * 0.5 - abs(vL.x)) * step(0.5, n.z);
          c += mix(vec3(1.0, 0.2, 0.35), vec3(0.2, 0.75, 1.0), step(0.5, fract(seed * 13.7))) * edge * 0.9;
        }
        float mist = exp(-max(0.0, vUp) * 0.03);
        c = mix(c, uFog, mist * 0.55);
        ${t?"c *= 0.55;":""}
        gl_FragColor = vec4(mix(c, uFog, smoothstep(uFogNear * 3.0, uFogFar * 2.4, vD) * 0.9), 1.0);
      }`})}function Ay(e){return new It({uniforms:{...e,uSand:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      ${ks}
      varying vec3 vP; varying float vD;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:`
      ${sl}
      varying vec3 vP; varying float vD; uniform float uSand;
      void main() {
        if (uSand > 0.5) { float d = noise(vP.xz * vec2(0.03, 0.05)) * 0.7 + noise(vP.xz * vec2(0.5, 0.16)) * 0.3; gl_FragColor = vec4(fogged(mix(vec3(0.3, 0.12, 0.09), vec3(0.86, 0.45, 0.24), d) * (0.5 + uHorizon * 0.6), vD), 1.0); return; }
        float r = noise(vec2(vP.x * 0.12, vP.z * 0.5 + uTime * 0.7)) * 0.6 + noise(vec2(vP.x * 0.4 - uTime * 0.4, vP.z * 1.6)) * 0.4;
        vec3 c = mix(uFog * 0.35, uHorizon * 0.7, r * 0.5);
        c += uLamp * pow(r, 9.0) * 0.6;
        float a = 0.5 + 0.42 * smoothstep(0.35, 0.65, r);
        gl_FragColor = vec4(fogged(c, vD * 0.6), a);
      }`})}function Ry(e){return new It({uniforms:{...e,uStars:{value:0}},side:yi,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }",fragmentShader:`
      ${sl}
      varying vec3 vR; uniform float uStars;
      void main() {
        vec3 r = normalize(vR);
        vec3 c = skyAt(r);
        vec2 g = floor(r.xy / max(0.2, -r.z) * 90.0);
        float s = hash(g); vec2 f = fract(r.xy / max(0.2, -r.z) * 90.0) - 0.5;
        c += step(0.985 - 0.03 * uStars, s) * exp(-dot(f, f) * 40.0) * mix(smoothstep(0.08, 0.35, r.y), 1.0, uStars) * (0.5 + 0.5 * sin(uTime * 2.0 + s * 900.0)) * (1.0 - uSun);
        float cloud = noise(vec2(r.x / max(0.12, r.y + 0.1) * 1.2 + uTime * 0.01, 2.0 / (r.y + 0.12)));
        c += uHorizon * smoothstep(0.55, 0.95, cloud) * 0.25 * smoothstep(0.5, 0.05, r.y);
        // the sun you're driving towards at the end
        vec3 S = normalize(vec3(0.0, 0.02 + 0.05 * uSun, -1.0)); float d = max(0.0, dot(r, S));
        c += uSun * (vec3(1.0, 0.72, 0.36) * pow(d, 60.0) * 0.9 + vec3(1.0, 0.92, 0.7) * smoothstep(0.9975, 0.9985, d));
        if (uStars > 0.5) { vec2 q = r.xy / max(0.2, -r.z); float neb = noise(q * 2.2 + 3.0) * 0.6 + noise(q * 5.5) * 0.4; c = mix(c * 0.55, c + vec3(0.55, 0.16, 0.6) * 0.5, smoothstep(0.42, 0.86, neb)) + vec3(0.05, 0.25, 0.4) * smoothstep(0.55, 0.9, noise(q * 1.6 + 9.0)); }
        else if (r.y < 0.0) c = mix(c, uFog, smoothstep(0.0, -0.02, r.y));
        gl_FragColor = vec4(c + uFlash * 0.3, 1.0);
      }`})}function ih(e,{smoke:t=!1,own:i={}}={}){return new It({uniforms:{...e,...i},transparent:!0,depthWrite:!1,blending:t?Ya:lr,vertexShader:`
      ${ks}
      attribute vec3 color; attribute vec2 aInfo; uniform float uPx, uFogFar, uEnd;
      varying vec3 vC; varying float vA;
      void main() {
        vec4 v = viewMatrix * vec4(bend((modelMatrix * vec4(position, 1.0)).xyz), 1.0); gl_Position = projectionMatrix * v;
        float d = max(0.5, -v.z);
        gl_PointSize = aInfo.y <= 0.0 || (modelMatrix * vec4(position, 1.0)).z < uEnd ? 0.0 : clamp(aInfo.x * uPx / d, 1.5, 220.0);
        vC = color; vA = aInfo.y * (1.0 - 0.75 * smoothstep(uFogFar * 0.4, uFogFar * 1.5, d)) * smoothstep(0.6, 2.5, d);
      }`,fragmentShader:`
      varying vec3 vC; varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0 || vA <= 0.0) discard;
        ${t?"gl_FragColor = vec4(vC, vA * pow(1.0 - d, 1.4));":"float k = exp(-d * d * 7.0) * 0.55 + smoothstep(0.3, 0.0, d) * 0.9; gl_FragColor = vec4((vC * k + smoothstep(0.16, 0.0, d) * 0.6) * vA * (1.0 - d), 1.0);"}
      }`})}function zn(e,t){return new It({uniforms:{...e,uMap:{value:t},uLitUp:{value:.85},uShow:{value:1}},transparent:!0,vertexShader:`
      ${ks}
      varying vec2 vUv; varying float vD;
      void main() { vUv = uv; 
        #ifdef USE_INSTANCING
          vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        #else
          vec4 w = modelMatrix * vec4(position, 1.0);
        #endif
        vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:`
      precision highp float;
      uniform sampler2D uMap; uniform vec3 uFog; uniform float uLitUp, uShow, uFogNear, uFogFar; varying vec2 vUv; varying float vD;
      void main() { vec4 t = texture2D(uMap, vUv); if (t.a < 0.02) discard;
        vec3 c = t.rgb * uLitUp; gl_FragColor = vec4(mix(c, uFog, smoothstep(uFogNear * 1.6, uFogFar, vD) * 0.8), t.a * uShow); }`})}function Cy(e,t){return new It({uniforms:{uA:{value:new Q(e)},uB:{value:new Q(t)}},depthWrite:!1,vertexShader:"varying vec3 vN; varying vec3 vL; void main() { vN = normal; vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uA, uB; varying vec3 vN, vL; void main() { vec3 n = normalize(vN); float l = smoothstep(-0.35, 0.9, dot(n, normalize(vec3(0.7, 0.6, 0.5)))); float band = 0.5 + 0.5 * sin(vL.y * 0.16 + sin(vL.x * 0.05) * 1.6); vec3 c = mix(uB, uA, l) * (0.82 + 0.18 * band); gl_FragColor = vec4(c * (0.12 + 0.95 * l), 1.0); }"})}var va,k3,Ty,ks,sl,rh=ut(()=>{hr();Fr();va={gap:36,x:7.2,y:8.2},k3=8.4,Ty=()=>({uTime:{value:0},uCam:{value:new R},uBend:{value:new re},uFog:{value:new Q},uFogNear:{value:40},uFogFar:{value:330},uSkyTop:{value:new Q},uSkyMid:{value:new Q},uHorizon:{value:new Q},uLamp:{value:new Q("#ffd9a0")},uCar:{value:new R},uCarDir:{value:new re(0,-1)},uHead:{value:1},uTail:{value:.5},uRed:{value:new Q("#ff2a35")},uJam:{value:new zt(0,0,-9999,0)},uChase:{value:new R(0,0,0)},uFlash:{value:0},uSun:{value:0},uPx:{value:800},uGround:{value:new re},uEnd:{value:-1e7},uGap:{value:new re(1e7,1e7)}}),ks=`
uniform vec3 uCam; uniform vec2 uBend;
vec3 bend(vec3 p) { float d = max(0.0, uCam.z - p.z - 14.0); p.xy += uBend * d * d; return p; }`,sl=`
precision highp float;
uniform vec3 uCam, uFog, uSkyTop, uSkyMid, uHorizon, uLamp, uCar, uRed;
uniform vec2 uCarDir; uniform vec4 uJam; uniform vec3 uChase;
uniform float uTime, uFogNear, uFogFar, uHead, uTail, uFlash, uSun, uEnd; uniform vec2 uGround, uGap;
const float GAP = ${va.gap.toFixed(1)}; const float LX = ${va.x.toFixed(1)}; const float LY = ${va.y.toFixed(1)};
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float lampDz(float z) { return (fract(z / GAP + 0.5) - 0.5) * GAP; }
// Light arriving from the lamps either side.
vec3 lampLight(vec3 p, vec3 n) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec3 L = vec3((i == 0 ? -LX : LX) - p.x, LY - p.y, -lampDz(p.z));
    float d2 = dot(L, L);
    sum += uLamp * max(0.0, dot(n, L) / sqrt(d2) * 0.85 + 0.15) / (1.0 + d2 * 0.022);
  }
  return sum * 1.25 * (1.0 - uSun * 0.7);
}
// Your headlights: two soft cones ahead of the car.
float headLight(vec3 p) {
  vec2 r = p.xz - uCar.xz; float f = dot(r, uCarDir) - 2.0; float l = dot(r, vec2(-uCarDir.y, uCarDir.x));
  float w = 0.9 + f * 0.2;
  float c = exp(-pow((l - 0.6) / w, 2.0)) + exp(-pow((l + 0.6) / w, 2.0));
  return uHead * c * smoothstep(0.0, 2.5, f) * exp(-f * 0.045) * exp(-max(0.0, p.y - uGround.x - uGround.y * f - 0.6 - f * 0.04) * 1.1);
}
// Red light spilling back from stopped traffic.
float jamLight(vec3 p) { float d = p.z - uJam.z; return uJam.w * exp(-abs(d) * 0.06) * step(-60.0, d) * exp(-max(0.0, abs(p.x - uJam.x) - 9.0) * 0.3); }
// Headlights coming up behind you, two hard-edged cones.
float chaseLight(vec3 p) {
  if (uChase.z < 0.001) return 0.0; float d = uChase.y - p.z; float l = abs(p.x - uChase.x) - 0.75; float w = 1.0 + max(0.0, d) * 0.16;
  return uChase.z * exp(-pow(max(0.0, l) / w, 2.0)) * smoothstep(-0.2, 1.6, d) * exp(-max(0.0, d) * 0.045) * exp(-max(0.0, p.y - 2.6) * 0.8);
}
vec3 skyAt(vec3 r) {
  float h = max(0.0, r.y);
  vec3 c = mix(uHorizon, uSkyMid, smoothstep(0.0, 0.16, h));
  return mix(c, uSkyTop, smoothstep(0.1, 0.6, h));
}
// What a shiny surface sees: the sky, and each lamp head sliding over it.
vec3 mirrorOf(vec3 p, vec3 r, float rough) {
  vec3 c = skyAt(r) * 0.8;
  if (r.y > 0.02) {
    vec3 q = p + r * ((LY - p.y) / r.y);
    float dx = min(abs(q.x - LX), abs(q.x + LX));
    float dz = lampDz(q.z);
    float reach = exp(-length(q.xz - p.xz) * 0.02);
    c += uLamp * 2.6 * exp(-dx * dx / (0.25 + rough * 4.0) - dz * dz / (1.2 + rough * 26.0)) * reach * (1.0 - uSun * 0.6);
  }
  return c;
}
vec3 fogged(vec3 c, float d) { return mix(c, uFog, smoothstep(uFogNear, uFogFar, d)); }`});function Bn(e,{around:t=28,along:i=5,caps:r=!0}={}){let a=(d,p,m)=>Object.fromEntries(Object.keys(d).map(y=>[y,d[y]+(p[y]-d[y])*m])),n=(d,p,m,y,g)=>.5*(2*p+(-d+m)*g+(2*d-5*p+4*m-y)*g*g+(-d+3*p-3*m+y)*g*g*g),s=[];for(let d=0;d<e.length-1;d++){let p=[e[Math.max(0,d-1)],e[d],e[d+1],e[Math.min(e.length-1,d+2)]];for(let m=0;m<i;m++){let y=m/i;s.push(Object.fromEntries(Object.keys(p[1]).map(g=>[g,n(p[0][g],p[1][g],p[2][g],p[3][g],y)])))}}s.push(a(e.at(-1),e.at(-1),0));let o=[],l=[],c=d=>{let p=[];for(let m=0;m<t;m++){let y=m/t*Math.PI*2+Math.PI/t,g=2/(2+(1-d.r)*7),v=Math.sign(Math.cos(y))*Math.abs(Math.cos(y))**g,_=(Math.sign(Math.sin(y))*Math.abs(Math.sin(y))**g+1)/2;p.push([v*(d.w+(d.top-d.w)*_),d.y0+(d.y1-d.y0)*_,d.z])}return p},u=s.map(c);u.forEach(d=>d.forEach(p=>o.push(...p)));for(let d=0;d<u.length-1;d++)for(let p=0;p<t;p++){let m=d*t+p,y=d*t+(p+1)%t,g=m+t,v=y+t;l.push(m,y,g,y,v,g)}if(r)for(let[d,p]of[[0,!0],[u.length-1,!1]]){let m=o.length/3,y=s[d];o.push(0,(y.y0+y.y1)/2,y.z),u[d].forEach(g=>o.push(...g));for(let g=0;g<t;g++){let v=m+1+g,x=m+1+(g+1)%t;p?l.push(m,x,v):l.push(m,v,x)}}let h=new Ze;return h.setAttribute("position",new Se(o,3)),h.setIndex(l),h.computeVertexNormals(),h}function Ny(){let e=new _i;e.add(new Vu(.255,.092,12,30).rotateY(Math.PI/2).scale(1.35,1,1),{color:nf,gloss:.12});let t=new _i;t.add(cl(.215,.2),{color:li("#3a3e4a"),gloss:.8});for(let i=0;i<5;i++)t.add(new cr(.225,.36,.06),{color:ah,gloss:1},new tt().makeRotationX(i/5*Math.PI));return t.add(cl(.05,.25,10),{color:ah,gloss:1}),{tyre:e.build(),rim:t.build()}}function Fy(){let e={color:Gs,gloss:.62,paint:!0},t=new _i;t.add(Bn([{z:-2.08,w:.62,top:.56,y0:.36,y1:.62,r:.7},{z:-1.98,w:.8,top:.72,y0:.27,y1:.76,r:.5},{z:-1.45,w:.88,top:.8,y0:.24,y1:.89,r:.35},{z:-.7,w:.9,top:.84,y0:.24,y1:.98,r:.3},{z:.5,w:.9,top:.84,y0:.24,y1:1.02,r:.3},{z:1.4,w:.89,top:.82,y0:.26,y1:1.05,r:.32},{z:1.9,w:.84,top:.77,y0:.32,y1:1.02,r:.45},{z:2.02,w:.74,top:.68,y0:.42,y1:.95,r:.6}],{around:40,along:6}),e);let i=[{z:-.98,w:.72,top:.62,y0:.9,y1:.98,r:.4},{z:-.35,w:.79,top:.6,y0:.94,y1:1.37,r:.35},{z:.2,w:.8,top:.61,y0:.96,y1:1.46,r:.32},{z:.95,w:.79,top:.6,y0:.97,y1:1.45,r:.32},{z:1.45,w:.76,top:.57,y0:.98,y1:1.33,r:.38},{z:1.86,w:.7,top:.6,y0:.96,y1:1.02,r:.45}];t.add(Bn(i,{around:32,along:5}),{color:Ly,gloss:1}),t.add(Bn([{z:-.3,w:.5,top:.46,y0:1.36,y1:1.4,r:.6},{z:0,w:.63,top:.57,y0:1.39,y1:1.475,r:.5},{z:.5,w:.65,top:.58,y0:1.4,y1:1.5,r:.5},{z:1.05,w:.64,top:.57,y0:1.4,y1:1.485,r:.5},{z:1.42,w:.6,top:.55,y0:1.36,y1:1.41,r:.6}],{around:24,along:4}),e);let r=(s,o,l=.075)=>{for(let c of[-1,1]){let u=new R(s[0]*c,s[1],s[2]),h=new R(o[0]*c,o[1],o[2]),d=new tt().lookAt(u,h,new R(0,1,0)).setPosition(u.clone().lerp(h,.5));t.add(new cr(l,l*.8,u.distanceTo(h)),e,d)}};r([.69,.95,-.95],[.6,1.42,-.12]),r([.74,1,1.82],[.6,1.4,1.28],.12),r([.795,1,.42],[.62,1.44,.42],.06);for(let[s,,o]of sf)t.add(cl(.415,.12,30),{color:ll,gloss:0},new tt().makeTranslation(Math.sign(s)*.845,.36,o));for(let s of[-1,1])t.box(.05,.1,1.75,s*.88,.27,0,{color:Hs,gloss:.1}),t.add(new Kr(.12,12,8).scale(.9,.72,.6),e,new tt().makeTranslation(s*.98,1.04,-.55)),t.box(.14,.03,.05,s*.88,1,-.55,{color:Hs});t.box(.012,.3,.012,.3,1.6,1.1,{color:ll},[.5,0,0]);for(let s of[-1,1])t.add(Bn([{z:1.86,w:.17,top:.14,y0:.74,y1:.96,r:.5},{z:2,w:.17,top:.14,y0:.75,y1:.95,r:.5},{z:2.035,w:.14,top:.11,y0:.78,y1:.92,r:.6}],{around:16,along:2}),{color:rn,light:kn,gloss:.8},new tt().makeTranslation(s*.61,0,0)),t.box(.08,.05,.03,s*.56,.71,2,{color:V3,light:G3,gloss:.6}),t.add(new Kr(.15,16,10).scale(1,.8,.5),{color:Iy,light:Py,gloss:1},new tt().makeTranslation(s*.52,.62,-2.02));t.box(.62,.1,.06,0,.56,-2.08,{color:Hs,gloss:.4}),t.box(1.1,.12,.08,0,.36,-2.04,{color:Hs,gloss:.2}),t.box(.46,.1,.02,0,.43,-2.13,{color:li("#e9ecf2")});for(let s of[-1,1])t.box(.16,.025,.025,s*.885,.84,.3,{color:ah,gloss:1});t.box(.9,.04,.05,0,.86,2.02,{color:rn,light:kn,gloss:.8}),t.box(1.16,.035,.2,0,1.425,1.5,{...e},[-.12,0,0]),t.box(.3,.022,.02,0,1.402,1.6,{color:rn,light:kn}),t.box(1.5,.12,3.6,0,.28,0,{color:ll,gloss:0});let a=new _i;a.add(Bn([{z:1.84,w:.86,top:.86,y0:.27,y1:.55,r:.4},{z:2.02,w:.84,top:.84,y0:.27,y1:.55,r:.45},{z:2.12,w:.74,top:.74,y0:.31,y1:.52,r:.6}],{around:24,along:3}),{color:li("#1b1e29"),gloss:.35});for(let s of[-1,1])a.box(.16,.04,.03,s*.62,.42,2.09,{color:rn,light:kn});let n=new _i;return n.add(new Ls(.05,.05,.5,12).rotateX(Math.PI/2),{color:ah,gloss:1}),{body:t.build(),bumper:a.build(),pipe:n.build()}}function Uy(){let e=new _i,t={color:Gs,gloss:.5,paint:!0};e.add(Bn([{z:-2.15,w:.74,top:.66,y0:.32,y1:.68,r:.5},{z:-1.4,w:.9,top:.82,y0:.26,y1:.86,r:.32},{z:1.5,w:.9,top:.84,y0:.26,y1:.98,r:.32},{z:2.15,w:.8,top:.74,y0:.34,y1:.92,r:.45}],{around:18,along:2}),t),e.add(Bn([{z:-.95,w:.74,top:.68,y0:.82,y1:.9,r:.4},{z:-.2,w:.78,top:.6,y0:.88,y1:1.4,r:.35},{z:.9,w:.78,top:.6,y0:.9,y1:1.4,r:.35},{z:1.7,w:.7,top:.62,y0:.9,y1:.98,r:.4}],{around:16,along:2}),{color:Ly,gloss:.9}),e.box(1.16,.07,1.3,0,1.43,.35,t);for(let i of[-1,1]){e.box(.36,.17,.08,i*.6,.77,2.1,{color:rn,light:kn,gloss:.6}),e.box(.34,.14,.08,i*.56,.62,-2.12,{color:Iy,light:Py});for(let r of[-1.36,1.36])e.add(cl(.33,.22,12),{color:nf,gloss:.1},new tt().makeTranslation(i*.82,.33,r))}return e.box(.6,.04,.03,0,1.32,1.27,{color:rn,light:kn}),e.box(.52,.12,.02,0,.55,2.17,{color:li("#c9a93a"),gloss:.2}),e.box(1.6,.16,.12,0,.36,2.12,{color:Hs}),e.box(1.5,.1,3.7,0,.26,0,{color:ll,gloss:0}),e.build()}function Dy(){let e=new _i,t={color:li("#8b93a8"),gloss:.15};e.box(2.4,2.5,6.2,0,2.05,0,t);for(let i of[1,1.7,2.4,3.1])e.box(2.44,.03,6.24,0,i,0,{color:li("#5d6478")});e.box(.05,2.3,.05,0,2.05,3.12,{color:ll}),e.box(2.3,.2,.12,0,.66,3.1,{color:Hs}),e.box(2.2,2,1.8,0,1.6,-4.3,{color:Gs,gloss:.4,paint:!0});for(let i of[-1,1]){e.box(.4,.2,.08,i*.9,.68,3.18,{color:rn,light:kn}),e.box(.12,.08,.06,i*1.08,3.2,3.12,{color:rn,light:nh});for(let r of[-4.2,1.6,2.5])e.add(cl(.46,.3,14),{color:nf},new tt().makeTranslation(i*1.02,.46,r))}return e.build()}function Oy(e){let t=new _i,i={color:li("#3b4056"),gloss:.08};for(let r of[-1,1]){t.box(.34,.86,e,r*8.55,.35,0,i),t.box(.1,.06,e,r*8.55,1.12,0,{color:li("#6a7189"),gloss:.5}),t.box(.02,.045,e,r*8.37,.6,0,{color:li("#ffb347"),light:nh});for(let a=-e/2+1.5;a<e/2;a+=3)t.box(.07,.34,.07,r*8.55,.95,a,i);t.box(.5,1.4,e,r*8.75,-.75,0,{color:li("#262a3c"),gloss:0})}return t.build()}function zy(){let e=new _i,t={color:li("#4b5168"),gloss:.4};for(let i of[-1,1])e.box(.14,8.1,.14,i*8.8,4.1,0,t),e.box(1.7,.09,.1,i*8,8.25,0,t,[0,0,i*-.1]),e.box(.75,.08,.26,i*7.2,8.24,0,{color:li("#fff0cf"),light:nh});return e.build()}function By(e=9.1,t=9.4){let i=new _i,r={color:li("#646c86"),gloss:.4};for(let n of[-1,1])i.box(.34,t,.34,n*e,t/2,0,r),i.box(.7,.5,.7,n*e,.2,0,{color:li("#3b4056")});for(let[n,s]of[[t,-.35],[t,.35],[t-1.1,-.35],[t-1.1,.35]])i.box(e*2,.13,.13,0,n,s-.6,r);let a=14;for(let n=0;n<a;n++)i.box(.08,1.45,.08,-e+(n+.5)*e*2/a,t-.55,-.6,r,[0,0,n%2?.7:-.7]);return i.build()}var H3,kn,Py,G3,nh,li,Gs,ll,nf,ah,Ly,Hs,rn,Iy,V3,_i,cl,sf,ky,Hy,sh=ut(()=>{hr();Fr();H3=0,kn=1,Py=2,G3=3,nh=4,li=e=>new Q(e),Gs=li("#ffffff"),ll=li("#08090d"),nf=li("#101116"),ah=li("#9aa0ad"),Ly=li("#0c1020"),Hs=li("#15171f"),rn=li("#ff2230"),Iy=li("#fff0d2"),V3=li("#ff9a1f"),_i=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[]}add(t,{color:i=Gs,light:r=H3,gloss:a=.2,paint:n=!1}={},s=null){s&&t.applyMatrix4(s),t.attributes.normal||t.computeVertexNormals();let o=this.p.length/3,{position:l,normal:c}=t.attributes;for(let u=0;u<l.count;u++)this.p.push(l.getX(u),l.getY(u),l.getZ(u)),this.n.push(c.getX(u),c.getY(u),c.getZ(u)),this.c.push(i.r,i.g,i.b),this.m.push(r,a,n?1:0);if(t.index)for(let u of t.index.array)this.i.push(u+o);else for(let u=0;u<l.count;u++)this.i.push(o+u);return t.dispose(),this}box(t,i,r,a,n,s,o,l=[0,0,0]){return this.add(new cr(t,i,r),o,new tt().compose(new R(a,n,s),new wi().setFromEuler(new _r(...l)),new R(1,1,1)))}build(){let t=new Ze;return t.setAttribute("position",new Se(this.p,3)),t.setAttribute("normal",new Se(this.n,3)),t.setAttribute("color",new Se(this.c,3)),t.setAttribute("aMat",new Se(this.m,3)),t.setIndex(this.i),t}};cl=(e,t,i=26)=>new Ls(e,e,t,i).rotateZ(Math.PI/2);sf=[[-.8,.34,1.32],[.8,.34,1.32],[-.8,.34,-1.34],[.8,.34,-1.34]];ky=()=>new _i().box(1,1,1,0,0,0,{color:Gs,gloss:.3,paint:!0}).build(),Hy=()=>new _i().box(1,1,1,0,0,0,{color:Gs,light:nh,gloss:.3,paint:!0}).build()});function Vy(e,t,i,r,{max:a=2,weight:n=800,biggest:s=400,lead:o=1.02}={}){let l=String(t).split(/\s+/),c={size:0,lines:[t]};for(let u=1;u<=Math.min(a,l.length);u++){e.font=`${n} 100px ${Vs}`;let h=e.measureText(l.join(" ")).width,d=[],p="";for(let g of l){let v=p?`${p} ${g}`:g;p&&d.length<u-1&&e.measureText(v).width>h/u*1.12?(d.push(p),p=g):p=v}d.push(p);let m=Math.max(...d.map(g=>e.measureText(g).width)),y=Math.min(i/m*100,r/(d.length*o),s);y>c.size&&(c={size:y,lines:d})}return c}function an(e,t,i,r,a,n,s,o={}){let{size:l,lines:c}=Vy(e,t,a,n,o),u=(o.lead||1.02)*l;e.font=`${o.weight||800} ${l}px ${Vs}`,e.fillStyle=s,e.textBaseline="alphabetic",e.textAlign=o.align||"center";let h=r+(n-u*c.length)/2;c.forEach((d,p)=>e.fillText(d,o.align==="left"?i:i+a/2,h+u*p+l*.8))}function Ws(e,t,i=72){let r=document.createElement("canvas");r.width=Math.round(e*i),r.height=Math.round(t*i);let a=r.getContext("2d"),n=new Fn(r);n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=$r;let s=r.width,o=r.height,l=c=>{let u=oh[c]||oh.plain,h=o*.09;a.clearRect(0,0,s,o),a.fillStyle=u.back,a.beginPath(),a.roundRect(1,1,s-2,o-2,h),a.fill(),a.strokeStyle=u.edge,a.lineWidth=Math.max(3,i*.075);let d=i*.14;return a.beginPath(),a.roundRect(d,d,s-d*2,o-d*2,h*.8),a.stroke(),u};return{w:e,h:t,tex:n,sign(c,{face:u="plain",note:h="",lines:d=2,star:p=!1}={}){let m=l(u),y=i*.42,g=h?o*.27:0;if(an(a,c,y,y*.8,s-y*2,o-y*1.6-g,m.ink,{max:d}),h){let v=o-y*.8-g,x=s-y*2,_=Math.min(g*.86,i*.62);if(p&&(x-=_*1.2),an(a,h,y,v,x,g,m.ink,{max:1,weight:700,biggest:_}),p){a.font=`700 ${_}px ${Vs}`;let M=Math.min(x,a.measureText(h).width);a.save(),a.translate(y+x/2+M/2+_*.18,v+g/2-_*.56),a.scale(_/22,_/22),a.fillStyle="#ffc93f",a.fill(new Path2D(of)),a.restore()}}n.needsUpdate=!0},tag(c,{face:u="bad"}={}){let h=oh[u]||oh.bad;a.clearRect(0,0,s,o),a.fillStyle=h.back,a.fillRect(0,0,s,o),a.strokeStyle="#fff",a.lineWidth=o*.045,a.strokeRect(o*.06,o*.06,s-o*.12,o*.88),an(a,c,o*.2,o*.12,s-o*.4,o*.76,"#fff",{max:1}),n.needsUpdate=!0},matrix(c,{color:u="#ffb52e",lines:h=2}={}){a.clearRect(0,0,s,o),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,o,i*.12),a.fill(),an(a,c,i*.35,i*.3,s-i*.7,o-i*.6,u,{max:h});let d=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.72)";for(let p=0;p<s;p+=d)a.fillRect(p,0,d*.28,o);for(let p=0;p<o;p+=d)a.fillRect(0,p,s,d*.28);n.needsUpdate=!0},count(c,u,h){a.clearRect(0,0,s,o),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,o,i*.12),a.fill();let d=i*.3,p=c?s*.62:d;c&&an(a,c,d*1.4,o*.18,p-d*2,o*.64,"#f4ead2",{max:2}),an(a,u,p,d*.4,s-p-d,o-d*.8,h,{max:1});let m=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.42)";for(let y=0;y<s;y+=m)a.fillRect(y,0,m*.28,o);for(let y=0;y<o;y+=m)a.fillRect(0,y,s,m*.28);n.needsUpdate=!0},board(c,u,{face:h="exit",dots:d=!1,ink:p="#ffb52e"}={}){let m={ink:p};d?(a.clearRect(0,0,s,o),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,o,i*.12),a.fill()):m=l(h);let y=i*.5,g=s-y*2,v=o*(u.length>1?.36:.52);an(a,c,y,y*.7,g,v-y*.5,m.ink,{max:1});let x=(o-v-y*.9)/u.length;if(u.forEach(({text:_,star:M},S)=>{let w=v+x*S,{size:f}=Vy(a,_,g-(M?x*.8:0),x*.92,{max:1,weight:700});a.font=`700 ${f}px ${Vs}`,a.fillStyle=m.ink,a.textBaseline="alphabetic",a.textAlign="left";let b=a.measureText(_).width,A=b+(M?f*.95:0),P=(s-A)/2,L=w+x/2+f*.33;if(a.fillText(_,P,L),M){let U=f*.9/24;a.save(),a.translate(P+b+f*.12,L-f*.79),a.scale(U,U),a.fillStyle=d?m.ink:"#ffc93f",a.fill(new Path2D(of)),a.restore()}}),d){let _=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.6)";for(let M=0;M<s;M+=_)a.fillRect(M,0,_*.28,o);for(let M=0;M<o;M+=_)a.fillRect(0,M,s,_*.28)}n.needsUpdate=!0},roof(c){a.clearRect(0,0,s,o),a.fillStyle=c?"#fff3cf":"#8b8468",a.beginPath(),a.roundRect(0,0,s,o,o*.24),a.fill();let u=String(c),h=o*.98;a.font=`800 ${h}px ${Vs}`,a.fillStyle="#1d1607",a.textAlign="left",a.textBaseline="alphabetic";let d=a.measureText(u).width,p=d+h*.86,m=(s-p)/2;a.fillText(u,m,o*.86);let y=h*.8/24;a.save(),a.translate(m+d+h*.08,o*.12),a.scale(y,y),a.fillStyle="#e39200",a.fill(new Path2D(of)),a.restore(),n.needsUpdate=!0},plate(c){a.clearRect(0,0,s,o),a.fillStyle="#f2c230",a.beginPath(),a.roundRect(0,0,s,o,o*.14),a.fill(),an(a,c,s*.06,o*.1,s*.88,o*.82,"#14151b",{max:1}),n.needsUpdate=!0},dispose(){n.dispose()}}}function Wy(e,t=22){let r=document.createElement("canvas");r.width=r.height=t*16;let a=r.getContext("2d",{willReadFrequently:!0});a.font=`800 ${t*16*1.28}px ${Vs}`,a.textAlign="center",a.textBaseline="alphabetic",a.fillStyle="#fff";let n=a.measureText(e),s=n.actualBoundingBoxAscent,o=n.actualBoundingBoxDescent,l=Math.min(1,t*16/(s+o));a.setTransform(l,0,0,l,t*16/2,s*l),a.fillText(e,0,0);let c=a.getImageData(0,0,r.width,r.height).data,u=[];for(let h=0;h<t;h++)for(let d=0;d<t;d++){let p=0;for(let[m,y]of[[4,4],[12,4],[4,12],[12,12],[8,8]])p+=c[((h*16+y)*r.width+d*16+m)*4+3]>128?1:0;p>=3&&u.push([d-t/2+.5,t-h-.5])}return u}var Vs,Gy,of,oh,lf=ut(()=>{hr();Fr();Vs='"Overpass", "Arial Narrow", system-ui, sans-serif',Gy=()=>Promise.race([Promise.all(["800 80px Overpass","700 80px Overpass"].map(e=>document.fonts?.load(e))).catch(()=>{}),new Promise(e=>setTimeout(e,2500))]);of="M12 2.2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.2 6 20.5l1.3-6.7-5-4.6 6.8-.8z",oh={plain:{back:"#12326e",edge:"#ffffff",ink:"#ffffff"},safe:{back:"#14693f",edge:"#ffffff",ink:"#ffffff"},bad:{back:"#c3202e",edge:"#ffffff",ink:"#ffffff"},badcb:{back:"#b85a0c",edge:"#ffffff",ink:"#ffffff"},pick:{back:"#f5b83d",edge:"#1d1607",ink:"#1d1607"},exit:{back:"#1d5fb8",edge:"#ffffff",ink:"#ffffff"}}});var jy={};Js(jy,{LANES:()=>qi,TRAFFIC:()=>js,createStage:()=>X3,ease:()=>hl});function q3(){let e=typeof navigator>"u"?{}:navigator,t=Math.min(screen.width,screen.height)<560||matchMedia("(pointer: coarse)").matches,i=(e.hardwareConcurrency||4)<=4||(e.deviceMemory||4)<=3;return{small:t,weak:i,ratio:Math.min(devicePixelRatio||1,t&&i?1.5:2)}}async function X3(e,{reduced:t=!1,color:i="#F5B83D",name:r="",colourblind:a=!1,place:n="city"}={}){let s,o=q3();try{s=new rl({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{return null}s.outputColorSpace=Fa,await Gy();let l=Ty(),c=new Cs,u=new mi(32,1,.3,2600),h=ga(77),d=[],p=G=>(d.push(G),G),m=(G,he,{order:ve=0}={})=>{let He=new Et(G,he);return He.frustumCulled=!1,He.renderOrder=ve,p(G),p(he),He};a&&l.uRed.value.set("#ff8a1f");let y=m(new Kr(1,24,16),Ry(l),{order:-10}),g=m(new Oi(1400,1500,1,40).rotateX(-Math.PI/2),Ay(l),{order:1});g.position.y=-14;let v={value:60},x=(()=>{let G=o.weak?150:230,he=new cr(1,1,1).translate(0,.5,0),ve=new Yu;ve.index=he.index,ve.attributes.position=he.attributes.position,ve.attributes.normal=he.attributes.normal,ve.instanceCount=G;let He=new Float32Array(G*4),We=new Float32Array(G*4);for(let pt=0;pt<G;pt++){let Ot=pt%2?1:-1,Qt=h.next(),ei=h.range(12,30);He.set([Ot*(nn(62,260,Qt*Qt)+ei/2),0,-(pt/G)*900+h.range(-6,6),0],pt*4),We.set([ei,h.range(22,60)*(.7+Qt*1.5)*(h.next()<.12?1.7:1),h.range(12,30),h.next()],pt*4)}ve.setAttribute("aPlace",new Pr(He,4)),ve.setAttribute("aSize",new Pr(We,4));let ye=m(ve,af(l,{own:{uShift:v}})),gt=m(ve,af(l,{flip:!0,own:{uShift:v}}));return[ye,gt]})();function _(G,he=40,ve=520){let ye=[],gt=[],pt=[];for(let Qt=0;Qt<=150;Qt++){let ei=he-(he+ve)*(Qt/150)**1.6;for(let ai=0;ai<=4;ai++){let Ui=nn(-G,G,ai/4);ye.push(Ui,0,ei),gt.push(Ui)}}for(let Qt=0;Qt<150;Qt++)for(let ei=0;ei<4;ei++){let ai=Qt*5+ei;pt.push(ai,ai+1,ai+4+1,ai+1,ai+4+2,ai+4+1)}let Ot=new Ze;return Ot.setAttribute("position",new Se(ye,3)),Ot.setAttribute("aX",new Se(gt,1)),Ot.setIndex(pt),Ot}let M={value:-1e7},S={value:new re(1e7,1e7)},w=m(_(8.6),ol(l,{uEnd:M}),{order:2}),f=p(Sr(l)),b=(G,he,ve)=>{let He=new Nn(G,he,ve);He.frustumCulled=!1,He.renderOrder=3;let We=new Q(1,1,1);for(let ye=0;ye<ve;ye++)He.setColorAt(ye,We);return p(G),p(he),p(He),He},A=new tt,P=12,L=40,U=13,I=b(Oy(P),Sr(l,{instanced:!0,own:{uEnd:M,uGap:S}}),L);for(let G=0;G<L;G++)I.setMatrixAt(G,A.makeTranslation(0,0,24-G*P));let z=b(zy(),Sr(l,{instanced:!0,own:{uEnd:M,uGap:S}}),U);for(let G=0;G<U;G++)z.setMatrixAt(G,A.makeTranslation(0,0,(1-G)*va.gap));let F=new Ji;if(F.visible=!1,n==="beyond")for(let[G,he,ve,He,We,ye,gt]of[[-190,95,-640,74,"#ff9a5c","#7a2a6a",1],[235,170,-820,46,"#8fd8ff","#23407a",0],[90,60,-900,22,"#ffe9b0","#a0683a",0]]){let pt=m(new Kr(He,40,26),Cy(We,ye),{order:-5});if(pt.position.set(G,he,ve),F.add(pt),gt){let Ot=m(new Gu(He*1.35,He*2.05,70),new br({color:"#d8a8c8",transparent:!0,opacity:.42,side:Li,depthWrite:!1}),{order:-4});Ot.position.set(G,he,ve),Ot.rotation.set(1.25,.32,0),F.add(Ot)}}let J=p(ih(l));function H(G,he=J,ve=8){let He=new Ze,We=new Float32Array(G*3),ye=new Float32Array(G*3),gt=new Float32Array(G*2),pt=(Ui,dt,ze)=>{let Ci=new ft(dt,ze);return Ci.setUsage(Qo),He.setAttribute(Ui,Ci),Ci},Ot=pt("position",We,3),Qt=pt("color",ye,3),ei=pt("aInfo",gt,2),ai=new Ir(He,he);return ai.frustumCulled=!1,ai.renderOrder=ve,p(He),{m:ai,set(Ui,dt,ze,Ci,Ba,ka,Rh){We.set([dt,ze,Ci],Ui*3),Ba&&ye.set([Ba.r,Ba.g,Ba.b],Ui*3),gt.set([ka,Rh],Ui*2)},fade(Ui,dt){gt[Ui*2+1]=dt},done(){Ot.needsUpdate=Qt.needsUpdate=ei.needsUpdate=!0}}}let ie=H(U*2,p(ih(l,{own:{uEnd:M}})));{let G=new Q("#ffd296");for(let he=0;he<U;he++)for(let ve of[0,1])ie.set(he*2+ve,(ve?1:-1)*va.x,va.y-.1,(1-he)*va.gap,G,3.4,.85);ie.done()}let j=m(_(5),ol(l,{uHalf:{value:5}}),{order:2}),Y=27;j.position.set(Y,-2.2,0);let fe=90,Ee=H(fe*2),K=Array.from({length:fe},()=>({z:h.range(0,620),v:h.range(17,26),x:h.next()<.5?-2:2})),le=new Q("#fff1d6"),Te=p(Sr(l));Te.uniforms.uTint.value.set(i),Te.uniforms.uFill.value=.34;let Re=Fy(),me=Ny(),V={x:qi[1],y:0,z:0,vx:0,aim:qi[1],speed:0,want:0,grip:3.2,turn:0,pitch:0,spin:0,brake:0,wobble:0,limp:0,tilt:0,nose:0,heave:0,free:!0,hazard:!1,headlights:1,flicker:0,drop:[0,0,0,0],burst:[!1,!1,!1,!1],scrape:0},qe=new Ji,ct=new Ji;qe.add(ct);let Ge=m(Re.body,Te,{order:4}),Ct=m(Re.bumper,Te,{order:4}),pe=m(Re.pipe,Te,{order:4});pe.position.set(.48,.3,1.8),ct.add(Ge,Ct,pe);let xe=p(Ws(.62,.145,620));xe.plate(r||Ar.name);let ne=m(new Oi(.62,.145),zn(l,xe.tex),{order:5});ne.position.set(0,.63,2.05),ne.rotation.x=-.06,ct.add(ne);let _e=sf.map(([G,he,ve])=>{let He=new Ji,We=new Ji;He.position.set(G,he,ve);let ye=m(me.tyre,Te,{order:4}),gt=m(me.rim,Te,{order:4});return We.add(ye,gt),He.add(We),qe.add(He),{hub:He,roll:We,tyre:ye,rim:gt,x:G,y:he,z:ve}}),Ce=H(6),Ve={x:0,y:0,slope:0},je=72,it=b(Uy(),Sr(l,{instanced:!0}),je);it.count=0,it.material.uniforms.uLit.value.set(1,.25,0,1);let ot=b(Dy(),it.material,6);ot.count=0;let mt=H(je*2+12),O=[],qt=new Q,st=new wi,Kt=new _r,ge=new R,Nt=new R(1,1,1),et=p(Ws(2.1,.56,150)),rt=new Nn(p(new cr(2.1,.56,.3)),p(zn(l,et.tex)),je);rt.frustumCulled=!1,rt.renderOrder=4,rt.count=0,p(rt);let Xt={on:0,text:""};function C(G="",{share:he=1,face:ve="bad"}={}){G&&G!==Xt.text&&et.tag(G,{face:a&&ve==="bad"?"badcb":ve}),Xt.text=G,Xt.on=G?he:0,E()}function E(){let G=0,he=0,ve=0,He=0;for(let We of O){A.compose(ge.set(We.x,We.y||0,We.z),st.setFromEuler(Kt.set(We.tip||0,We.turn||0,0)),Nt.set(1,1,1)),We.kind==="lorry"?ot.setMatrixAt(he++,A):(it.setMatrixAt(G,A),it.setColorAt(G++,qt.set(We.color))),Xt.on&&We.kind!=="lorry"&&(He+.5)/O.length<Xt.on&&(A.compose(ge.set(We.x,(We.y||0)+1.74,We.z+.1),st,Nt),rt.setMatrixAt(He++,A));let ye=We.kind==="lorry"?3.3:2.25,gt=We.kind==="lorry"?.9:.6,pt=We.kind==="lorry"?.7:.78;for(let Ot of[-1,1])ve<je*2+12&&mt.set(ve++,We.x+Ot*gt,pt+(We.y||0),We.z+ye,l.uRed.value,1.5,.8)}for(let We=ve;We<je*2+12;We++)mt.fade(We,0);it.count=G,ot.count=he,rt.count=He,rt.instanceMatrix.needsUpdate=!0,it.instanceMatrix.needsUpdate=ot.instanceMatrix.needsUpdate=!0,it.instanceColor&&(it.instanceColor.needsUpdate=!0),mt.done()}let q=p(By());function ce(G=15.6,he=3.7,ve=6.9){let He=new Ji,We=p(Ws(G,he,o.small?64:80)),ye=zn(l,We.tex),gt=new Et(q,f);gt.frustumCulled=!1,gt.renderOrder=3;let pt=m(new Oi(G,he,6,1),ye,{order:6});pt.position.set(0,ve,.1);let Ot=m(new Oi(G,he).rotateY(Math.PI),te(),{order:3});return Ot.position.set(0,ve,0),He.add(gt,pt,Ot),He.visible=!1,c.add(He),{g:He,face:We,mat:ye,panel:pt,hold:null,place(Qt){He.position.z=Qt,He.visible=!0},hide(){He.visible=!1,this.hold=null}}}function te(){return new br({color:"#1a1e2e"})}let Pe=ce(),Le=ce(13.4,3.2,6.6),k=o.weak?260:420,ue=60,Ae=420,Ye=H(k,J,9),N=H(ue,p(ih(l,{smoke:!0})),7),de=Array.from({length:k},()=>({t:1,life:1})),se=Array.from({length:ue},()=>({t:1,life:1})),Me=0,ke=0,Fe=0,D=["#fff2c4","#ffc65a","#ff8a2a"].map(G=>new Q(G)),W=(G,he)=>G+Math.random()*(he-G);function ee(G,he,ve,He,{vx:We=0,vy:ye=3,vz:gt=0,spread:pt=4,size:Ot=.22,life:Qt=.6,colors:ei=D}={}){if(!t)for(let ai=0;ai<G;ai++){let Ui=de[Me];Me=(Me+1)%k,Object.assign(Ui,{x:he,y:ve,z:He,vx:We+W(-1,1)*pt,vy:ye+W(-.4,1)*pt*.7,vz:gt+W(-1,1)*pt,t:0,life:Qt*W(.5,1.3),size:Ot*W(.6,1.5),c:ei[Math.floor(Math.random()*ei.length)]})}}let oe=new Q("#7f869c");function ae(G,he,ve,He,{up:We=1.4,size:ye=1.6,life:gt=1.6,vz:pt=0,alpha:Ot=.3,tone:Qt=oe}={}){if(!t)for(let ei=0;ei<G;ei++){let ai=se[ke];ke=(ke+1)%ue,Object.assign(ai,{x:he+W(-.3,.3),y:ve,z:He+W(-.3,.3),vx:W(-.6,.6),vy:We*W(.6,1.3),vz:pt+W(-.6,.6),t:0,life:gt*W(.7,1.3),size:ye*W(.7,1.3),alpha:Ot,c:Qt})}}let De=b(ky(),Sr(l,{instanced:!0}),Ae),Ie=b(Hy(),Sr(l,{instanced:!0}),Ae),nt=[...Array(Ae)].map(()=>null),Tt=[...Array(Ae)].map(()=>null);De.count=Ie.count=Ae;for(let G=0;G<Ae;G++)A.makeScale(0,0,0),De.setMatrixAt(G,A),Ie.setMatrixAt(G,A);function Bt(G){nt[Fe%Ae]={rx:W(0,6),ry:W(0,6),wx:W(-9,9),wy:W(-9,9),t:0,life:4,...G},De.setColorAt(Fe%Ae,qt.set(G.color||"#ffffff")),De.instanceColor.needsUpdate=!0,Fe++}let kt=null;function $e(G,{x:he,z:ve,high:He=3.3,color:We="#dd1220"}){At();let ye=22,gt=He/ye,pt=Wy(G,ye).slice(0,Ae);qt.set(We),pt.forEach(([Ot,Qt],ei)=>{Tt[ei]={x:he+Ot*gt,y:Qt*gt+.05,z:ve,s:gt*.985,still:!0,rx:0,ry:0,t:0,life:3},Ie.setColorAt(ei,qt)});for(let Ot=pt.length;Ot<Ae;Ot++)Tt[Ot]=null;return Ie.instanceColor.needsUpdate=!0,Ie.count=pt.length,kt={x:he,z:ve,high:He},Ft(Ie,Tt,0),kt}function at(G){if(kt){for(let he of Tt)he?.still&&Object.assign(he,{still:!1,vx:(he.x-V.x)*W(1.5,5)+W(-2,2),vy:W(1,7)+he.y*1.2,vz:-G*W(.5,1.25),wx:W(-12,12),wy:W(-12,12)});kt=null}}function At(){Tt.fill(null),Ie.count=0,kt=null}let yt=new R;function Ft(G,he,ve){let He=!1;for(let We=0;We<he.length;We++){let ye=he[We];if(!ye)continue;if(He=!0,!ye.still){ye.t+=ve,ye.vy-=14*ve,ye.x+=ye.vx*ve,ye.y+=ye.vy*ve,ye.z+=ye.vz*ve;let pt=Ve.y+(ye.s||ye.sy)*.5;ye.y<pt&&ye.y>pt-1.5&&Math.abs(ye.x-Ve.x)<8.4&&(ye.y=pt,ye.vy=Math.abs(ye.vy)*.35,ye.vx*=.7,ye.vz*=.72,ye.wx*=.6,ye.wy*=.6),ye.rx+=ye.wx*ve,ye.ry+=ye.wy*ve}let gt=ye.t>ye.life?0:ye.t>ye.life-.5?(ye.life-ye.t)*2:1;{let pt=ul((Mi.z-ye.z-2)/3);if(!ye.still&&pt<1){G.setMatrixAt(We,A.compose(ge.set(ye.x,ye.y,ye.z),st,yt.setScalar((ye.s||.1)*gt*pt))),gt===0&&(he[We]=null);continue}}ye.sx?yt.set(ye.sx*gt,ye.sy*gt,ye.sz*gt):yt.setScalar(ye.s*gt),G.setMatrixAt(We,A.compose(ge.set(ye.x,ye.y,ye.z),st.setFromEuler(Kt.set(ye.rx,ye.ry,0)),yt)),gt===0&&(he[We]=null)}He&&(G.instanceMatrix.needsUpdate=!0)}c.add(F,y,...x,g,w,j,I,z,ie.m,Ee.m,qe,Ce.m,it,ot,rt,mt.m,Ye.m,N.m,De,Ie);let _t=zs(),Ut=zs(),Ri=zs(),Fi=1,Bi=0,hi=n==="beyond"?j3:[ma[0],ma[1],ma[2],ma[4],ma[4],ma[5]];ea(Ri,hi[0],hi[0],0),ea(Ut,Ri,Ri,0);function pr(G){if(n!=="beyond")return;let he=G>=2;x.forEach(ve=>{ve.visible=G===1,ve.material.uniforms.uRock.value=1}),x[1].visible=!1,g.visible=!he,g.material.uniforms.uSand.value=G===1?1:0,y.material.uniforms.uStars.value=he?1:0,F.visible=he,j.visible=Ee.m.visible=!he&&G!==1}function xa(G,he=!1){ea(Ut,_t,_t,0);let ve=hi[ul(G,0,hi.length-1)];pr(G),ea(Ri,ve,ve,0),Fi=he?1:0,he&&ea(_t,ve,ve,0)}let Gt={back:8.6,up:2.7,ahead:14,aimY:2.3,swing:0,follow:.72,pull:0,zoom:1,roll:0,x:V.x,hold:null,stay:null},Or={a:0},xl=G=>{t||(Or.a=Math.max(Or.a,G))},T={top:0,bottom:0,right:0},B=1,Z=1,X=o.ratio;function $(){let G=Math.max(120,Z-T.top-T.bottom),he=Math.max(120,B-T.right),ve=he/G,He=Mr.degToRad(34*Gt.zoom),We=Mr.degToRad(33*Gt.zoom),ye=Math.max(We,2*Math.atan(Math.tan(He/2)/ve));u.fov=Mr.radToDeg(ye),u.aspect=ve,u.setViewOffset(he,G,0,-T.top,B,Z),l.uPx.value=G*X/(2*Math.tan(ye/2))}function be(){B=Math.max(1,e.clientWidth),Z=Math.max(1,e.clientHeight),s.setPixelRatio(X),s.setSize(B,Z,!1),$()}let Ue=!1;function Ne(G){if(G===Ue)return;Ue=G;let he=G?-1:1;for(let ve of[w,j,I,z,ie.m])ve.scale.z=he;g.position.z=V.z-500*he,v.value=G?840:60}let we={cam:new mi(24,3,1.5,900),target:null,live:!1,hide:[],n:0,on(G){if(!we.target){let he=o.weak?420:560;we.target=new Zi(he,Math.round(he/G),{samples:o.weak?0:4}),p(we.target)}return we.cam.aspect=G,we.cam.updateProjectionMatrix(),we.live=!0,we.target.texture},draw(){if(!we.live||Ue||we.n++%(o.weak?3:2)&&!we.sharp)return;let G=we.hide.map(He=>He.visible);we.hide.forEach(He=>{He.visible=!1}),Ne(!0);let he=l.uPx.value,ve=l.uCam.value.clone();l.uPx.value=we.target.height/(2*Math.tan(Mr.degToRad(we.cam.fov/2))),l.uCam.value.copy(we.cam.position),y.position.copy(we.cam.position),s.setRenderTarget(we.target),s.render(c,we.cam),s.setRenderTarget(null),l.uCam.value.copy(ve),y.position.copy(Mi),l.uPx.value=he,Ne(!1),we.hide.forEach((He,We)=>{He.visible=G[We]})}},lt=()=>{we.draw(),s.render(c,u)},vt=new ResizeObserver(()=>{ir?Xi=!0:be()});vt.observe(e);let wt=[],Xe=1,Pt=(G,he,ve=hl.both)=>new Promise(He=>{wt.push({t:0,ms:Math.max(1,G),fn:he,e:ve,done:He})}),ii=G=>Pt(G,()=>{}),$t=G=>new Promise(he=>{wt.push({test:G,done:he})}),Yt=(G,he,ve,He=hl.both)=>{let We=Object.fromEntries(Object.keys(he).map(ye=>[ye,G[ye]]));return Pt(ve,ye=>{for(let gt of Object.keys(he))G[gt]=nn(We[gt],he[gt],ye)},He)};async function ri(G,he){t||(Xe=G,await new Promise(ve=>setTimeout(ve,he)),Xe=1)}let Je=new Set,gi=new R,Er=new R,Mi=new R,di=new R,za=0;function Tr(G){za+=G,l.uTime.value+=t?0:G;for(let dt=wt.length-1;dt>=0;dt--){let ze=wt[dt];if(ze.test){ze.test()&&(wt.splice(dt,1),ze.done());continue}ze.t+=G*1e3;let Ci=ul(ze.t/ze.ms);ze.fn(ze.e(Ci),Ci),Ci>=1&&(wt.splice(dt,1),ze.done())}for(let dt of Je)dt(G,za);if(V.free){V.speed=cf(V.speed,V.want,V.brake>.5?3.4:1.7,G);let dt=(V.aim-V.x)*V.grip*2.2-V.vx*V.grip;V.vx+=dt*G*V.grip*.9,V.x+=V.vx*G,V.z-=V.speed*G}let he=V.free?Math.atan2(V.vx,Math.max(6,V.speed)):0,ve=za,He=t?0:V.wobble*Math.min(1,V.speed/14),[We,ye,gt,pt]=V.drop;qe.position.set(V.x+Math.sin(ve*5.1)*He*.1,V.y,V.z),qe.rotation.order="YXZ",qe.rotation.set(V.pitch,-he*1.15+V.turn+Math.sin(ve*4.3)*He*.03,0);let Ot=t?0:Math.sin(ve*31)*.004+Math.sin(ve*17.3)*.004;ct.position.y=V.heave-(We+ye+gt+pt)/4+Ot*Math.min(1,V.speed/20)+Math.abs(Math.sin(ve*13))*He*.035,ct.rotation.set(V.nose-(We+ye-(gt+pt))/2/2.7*-1+(V.want-V.speed)*.0016,0,(We+gt-(ye+pt))/2/1.6-V.vx*.011+V.tilt+Math.sin(ve*9.7)*He*.02),V.spin-=V.speed*G/.34,_e.forEach((dt,ze)=>{dt.roll.rotation.x=V.spin*(V.burst[ze]?1.3:1),dt.hub.position.y=dt.y-(V.burst[ze]?.12:0)+(V.burst[ze]?Math.abs(Math.sin(ve*24+ze))*.02*Math.min(1,V.speed/10):0),dt.hub.rotation.y=ze>1?ul(-he*2.2,-.5,.5):0,dt.hub.rotation.z=V.burst[ze]?Math.sin(ve*9+ze)*.06*Math.min(1,V.speed/10):0,dt.tyre.visible=!V.burst[ze]});let Qt=V.hazard&&ve*1.6%1<.5?1:0,ei=V.flicker&&Math.sin(ve*37)+Math.sin(ve*23.7)>.7?.1:1;l.uCar.value.set(V.x,V.y,V.z),l.uGround.value.set(Ve.y,Ve.slope);let ai=qe.rotation.y;l.uCarDir.value.set(-Math.sin(ai),-Math.cos(ai)),l.uHead.value=V.headlights*ei,l.uTail.value=(.45+V.brake*.9)*ei,Te.uniforms.uLit.value.set((.5+V.brake*.6)*ei,V.headlights,Qt,1);{let dt=Math.cos(ai),ze=Math.sin(ai),Ci=0,Ba=(ka,Rh,zf,c_,u_,h_)=>Ce.set(Ci++,V.x+ka*dt+zf*ze,V.y+Rh+ct.position.y,V.z-ka*ze+zf*dt,c_,u_,h_);for(let ka of[-1,1])Ba(ka*.62,.86,2.1,l.uRed.value,1.2+V.brake*1.3,(.3+V.brake*.6)*ei),Ba(ka*.52,.62,-2.2,le,1.6,.5*V.headlights*ei),Ba(ka*.56,.72,2.12,D[1],.9,Qt*.8);Ce.done()}for(let dt of[Pe,Le])dt.hold!==null&&dt.place(V.z-dt.hold);if(Gt.x=cf(Gt.x,V.x*Gt.follow,5,G),Gt.hold?.update&&Gt.hold.update(G),Gt.hold)gi.copy(Gt.hold.eye),Er.copy(Gt.hold.aim);else{let dt=Math.sin(Gt.swing),ze=Math.cos(Gt.swing);gi.set(Gt.x+dt*Gt.back,Gt.up+V.y*.6,V.z+ze*Gt.back),Er.set(nn(V.x,Gt.x,ze>0?ze:0)*(1-Gt.pull)-dt*Gt.ahead,Gt.aimY+V.y*.6,V.z-ze*Gt.ahead)}Mi.copy(gi),Or.a*=Math.exp(-G*5),Or.a>.002&&(Mi.x+=Math.sin(ve*71)*Or.a*.4,Mi.y+=Math.sin(ve*83+1)*Or.a*.4),u.position.copy(Mi),u.lookAt(Er),u.rotateZ(Gt.roll+(Or.a>.002?Math.sin(ve*57)*Or.a*.03:0)),$(),l.uCam.value.copy(Mi),l.uBend.value.set(t?12e-5:Math.sin(V.z*.0021)*3e-4,-11e-5),y.position.copy(Mi),F.position.set(Mi.x,0,Mi.z);let Ui=Gt.stay??V.z;w.position.z=j.position.z=Math.round(Ui/3)*3+0,g.position.z=Ui-(Ue?-500:500),I.position.z=Math.round(Ui/P)*P,z.position.z=ie.m.position.z=Math.round(Ui/va.gap)*va.gap;for(let dt=0;dt<fe;dt++){let ze=K[dt];ze.z-=(ze.v+V.speed)*G*(t?0:1),ze.z<-30&&(ze.z+=620);for(let Ci of[0,1])Ee.set(dt*2+Ci,Y+ze.x+(Ci?.6:-.6),-1.5,V.z-ze.z,le,1.7,.75)}Ee.done();for(let dt=0;dt<k;dt++){let ze=de[dt];if(ze.t>=ze.life){Ye.fade(dt,0);continue}ze.t+=G,ze.vy-=11*G,ze.x+=ze.vx*G,ze.y+=ze.vy*G,ze.z+=ze.vz*G,ze.y<Ve.y+.04&&ze.y>Ve.y-1&&(ze.y=Ve.y+.04,ze.vy*=-.4),Ye.set(dt,ze.x,ze.y,ze.z,ze.c,ze.size,ul(1-ze.t/ze.life)*1.3)}Ye.done();for(let dt=0;dt<ue;dt++){let ze=se[dt];if(ze.t>=ze.life){N.fade(dt,0);continue}ze.t+=G;let Ci=ze.t/ze.life;ze.x+=ze.vx*G,ze.y+=ze.vy*G,ze.z+=ze.vz*G,N.set(dt,ze.x,ze.y,ze.z,ze.c,ze.size*(.5+Ci*1.6),ze.alpha*Math.min(1,Ci*8)*(1-Ci))}N.done(),Ft(De,nt,G),Ft(Ie,Tt,G),Fi<1&&(Fi=Math.min(1,Fi+G/2.2)),ea(_t,Ut,Ri,Fi),Bi>0&&ea(_t,_t,th,Bi),l.uFog.value.copy(_t.fog),l.uSkyTop.value.copy(_t.skyTop),l.uSkyMid.value.copy(_t.skyMid),l.uHorizon.value.copy(_t.horizon),l.uSun.value=Bi,l.uFlash.value=Math.max(0,l.uFlash.value-G*3.2)}let ir=0,Lt=0,ci=!1,rr=!1,Dt=0,pi=0,Xi=!1;function Ys(G){ir=requestAnimationFrame(Ys);let he=Math.min(80,G-Lt||16);Lt=G,Xi&&(Xi=!1,be()),Tr(he/1e3*Xe),lt(),pi++,pi>20&&X>.8&&(Dt=cf(Dt,he,1,he/1e3),pi>100&&Dt>23&&(X=Math.max(.8,X*.8),pi=0,Dt=0,Xi=!0))}let _l=()=>{!ir&&!ci&&!rr&&!document.hidden&&(Lt=performance.now(),ir=requestAnimationFrame(Ys))},Ml=()=>{cancelAnimationFrame(ir),ir=0},Uf=()=>document.hidden?Ml():_l();document.addEventListener("visibilitychange",Uf),e.addEventListener("webglcontextlost",G=>{G.preventDefault(),Ml()}),e.addEventListener("webglcontextrestored",()=>{be(),_l()}),be();for(let G of[I,z])G.instanceMatrix.needsUpdate=!0;function o_(G){let he=0,ve=G[0][0];G[0][1](),!t&&Je.add(He=>{ve-=He,!(ve>0)&&(he=(he+1)%G.length,ve=G[he][0],G[he][1]())})}function Df(){for(let G of wt.splice(0))G.done();Xe=1,Or.a=0,Bi=0,Je.clear(),Object.assign(V,{x:qi[1],aim:qi[1],vx:0,y:0,speed:22,want:22,grip:3.2,turn:0,pitch:0,brake:0,wobble:0,tilt:0,nose:0,heave:0,free:!0,hazard:!1,headlights:1,flicker:0,scrape:0,drop:[0,0,0,0],burst:[!1,!1,!1,!1]}),Object.assign(Gt,{back:8.6,up:2.7,ahead:14,aimY:2.3,swing:0,follow:.72,pull:0,zoom:1,roll:0,hold:null,stay:null}),Ct.visible=pe.visible=!0;for(let G of[Ct,pe])G.rotation.set(0,0,0);Ct.position.set(0,0,0),ne.rotation.z=0,Pe.hide(),Le.hide(),Of(),At(),Object.assign(Ve,{x:0,y:0,slope:0}),M.value=-1e7,S.value.set(1e7,1e7),l.uChase.value.set(0,0,0),Ne(!1),we.live=!1}let Of=()=>{O.length=0,Xt.on=0,Xt.text="",l.uJam.value.set(0,0,-W3,0),E()};function l_(G,{lanes:he=qi,rows:ve=10,lorryAt:He=null}={}){O.length=0,he.forEach((We,ye)=>{let gt=G-ye%2*1.2;for(let pt=0;pt<ve&&O.length<je;pt++){let Ot=He&&He[0]===ye&&He[1]===pt,Qt=Ot?11.5:W(5.6,6.5);O.push({x:We+W(-.12,.12),z:gt-(Ot?3.4:2.2),turn:W(-.02,.02),kind:Ot?"lorry":"car",color:js[Math.floor(W(0,js.length))],lane:ye,row:pt}),gt-=Qt}}),l.uJam.value.set(0,0,G,1),E()}let Ah={cb:a,THREE:Qi,U:l,scene:c,camera:u,car:V,cam:Gt,root:qe,shell:ct,wheels:_e,parts:{bumper:Ct,pipe:pe,plate:ne,body:Ge},ask:Pe,verdict:Le,jamCars:O,each:Je,cycle:o_,reduced:t,small:o.small,ground:Ve,points:H,glowMat:J,rear:we,faceBack:Ne,solidMat:f,eye:gi,aim:Er,HEADC:le,cutAt(G=-1e7){M.value=G},openEdge(G=1e7,he=1e7){S.value.set(G,he)},setAside(G){Y=G,j.position.x=G},project(G){let he=Math.max(0,Mi.z-G.z-14);return di.set(G.x+l.uBend.value.x*he*he,G.y+l.uBend.value.y*he*he,G.z).project(u),{x:(di.x+1)*B/2,y:(1-di.y)*Z/2,z:di.z}},async cut(G){let he=e.style;he.transition="opacity 110ms linear",he.opacity=0,await new Promise(ve=>setTimeout(ve,120)),G(),he.opacity=1},get floor(){return Z-T.bottom},get wide(){return B/Math.max(120,Z-T.top-T.bottom)},tween:Pt,wait:ii,until:$t,move:Yt,slowMo:ri,jolt:xl,ease:hl,sparks:ee,smoke:ae,toss:Bt,standLetter:$e,burstLetter:at,dropLetter:At,setJam:l_,tagJam:C,writeJam:E,clearJam:Of,setNight:xa,gantry:ce,reset:Df,R:W,get letter(){return kt},get signAt(){return B/Math.max(120,Z-T.top-T.bottom)>1?23:30},flash(G=.5){t||(l.uFlash.value=G)},setFrame(G,he,ve=260,He=0){let We={...T};return Pt(ve,ye=>{T={top:nn(We.top,G,ye),bottom:nn(We.bottom,he,ye),right:nn(We.right,He,ye)}},hl.out)},setSun(G){Bi=G},get sun(){return Bi},setPaint(G){try{Te.uniforms.uTint.value.set(G)}catch{}},setPlate(G){xe.plate(G||Ar.name)},setColorblind(G){Ah.cb=!!G,l.uRed.value.set(G?"#ff8a1f":"#ff2a35")},setPaused(G){ci=!!G,ci?Ml():_l()},stats:()=>({calls:s.info.render.calls,triangles:s.info.render.triangles,ratio:X,ms:Dt}),tick:Tr,step(G){Tr(G),lt()},dispose(){rr=!0,Ml(),vt.disconnect(),document.removeEventListener("visibilitychange",Uf);for(let G of d)G.dispose?.();s.dispose()},goToDistrict:(G,{instant:he=!1}={})=>(xa(G,he),Promise.resolve()),takeSideStreet:()=>Promise.resolve(),deadEnd(){},crash(){},gridlock:()=>Promise.resolve(),recover:()=>Promise.resolve(),escape:()=>Promise.resolve(),setDim(){},setScroll(){},setPointer(){},setHeadColor(G){Ah.setPaint(G)}};return Df(),xa(0,!0),_l(),Ah}var qi,W3,ul,nn,cf,hl,js,lh,j3,ch=ut(()=>{co();hr();Fr();nl();Bs();rh();sh();lf();qi=[-5.4,-1.8,1.8,5.4],W3=9999,ul=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),nn=(e,t,i)=>e+(t-e)*i,cf=(e,t,i,r)=>nn(e,t,1-Math.exp(-i*r)),hl={line:e=>e,out:e=>1-(1-e)**3,in:e=>e*e*e,both:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2},js=["#7d8496","#2c3140","#a7adba","#3b4a6d","#5a2f3a","#d8dbe2","#22364a","#6d6658"],lh=(e,t,i,r,a,n)=>({...ma[0],skyTop:new Q(e),skyMid:new Q(t),horizon:new Q(i),fog:new Q(r),fogNear:a,fogFar:n}),j3=[lh("#0a1f3c","#2a5f8a","#f0a77c","#3f7390",90,900),lh("#2a1030","#8a3a3a","#f2a24e","#a45238",70,620),lh("#04030f","#160a3a","#5a2f9e","#120a2c",160,1400),lh("#0b0626","#3a1a78","#ff9ad0","#3a2070",160,1400)]});var qy={};Js(qy,{createHome:()=>$3});function $3(e,{still:t=null}={}){let{car:i,cam:r}=e,a={...Hn[0]},n=t===null?0:t/dl,s=0,o=!1,l=0,c=0,u=d=>{if(n*dl>.7){e.ask.hide();return}if(e.ask.g.visible||(e.ask.face.sign(uh[l++%uh.length]),e.ask.place(i.z-(e.reduced?e.signAt:70)),c=0),!e.ask.hold){i.z-e.ask.g.position.z<=e.signAt&&(e.ask.hold=e.signAt);return}c+=d,c>4&&!e.reduced&&(c=0,e.ask.face.sign(uh[l++%uh.length]))},h=d=>{let p=Math.min(dl-1e-4,Math.max(0,n*dl)),m=Math.floor(p),y=e.ease.both(p-m),g=e.reduced?1:1-Math.exp(-d*6);for(let x of["back","up","swing","ahead","aimY","zoom"])a[x]+=(Hn[m][x]+(Hn[m+1][x]-Hn[m][x])*y-a[x])*g,r[x]=a[x];let v=Math.round(n*dl);if(v!==s){let x=s<0;s=v,e.setNight(Hn[v].night,x)}u(d)};return{start(){e.reset(),o=!0,l=0,i.speed=i.want=24,s=-1,Object.assign(a,Hn[0]),h(1),e.each.add(h)},stop(){o=!1},setScroll(d){t===null&&(n=Math.min(1,Math.max(0,d)))},setPointer(d){!o||e.reduced||(i.aim=d==null?qi[1]:Math.max(-5,Math.min(5,d*6)))}}}var Hn,dl,uh,Xy=ut(()=>{ch();Hn=[{back:8.6,up:2.7,swing:0,ahead:14,aimY:2.6,zoom:1,night:0},{back:5.8,up:1.5,swing:.72,ahead:4,aimY:1.7,zoom:1,night:0},{back:20,up:15,swing:.24,ahead:34,aimY:0,zoom:1.1,night:0}],dl=Hn.length-1,uh=["Name a pizza topping","Name a crisp flavour","Name a reason to be late","Name something in a fridge"]});async function $y(e,{reduced:t,store:i,still:r=null}){try{let[{createStage:a},{createHome:n}]=await Promise.all([Promise.resolve().then(()=>(ch(),jy)),Promise.resolve().then(()=>(Xy(),qy))]),s=ni(()=>i.getSettings(),{})||{},o=await a(e,{reduced:t,colourblind:!!s.colorblind,name:ni(()=>i.getUsername(),"")||""});if(o){let l=n(o,{still:r});return l.start(),{stage:o,start:l.start,setScroll:l.setScroll,setPointer:l.setPointer,setHeadColor:o.setPaint}}}catch(a){console.warn("[detour] the 3D road could not load",a)}return e.hidden=!0,jm(e.parentElement,{mode:"home",reducedMotion:t})}var Yy=ut(()=>{Zh();qm();Xm()});function Jy(e){let t=Math.max(0,Math.floor(e/1e3)),i=Math.floor(t/3600),r=Math.floor(t%3600/60),a=t%60,n=s=>String(s).padStart(2,"0");return`${i}:${n(r)}:${n(a)}`}var Zy=ut(()=>{});function Y3(){return sn||(sn=document.createElement("div"),sn.className="sr-only",sn.setAttribute("aria-live","polite"),sn.setAttribute("aria-atomic","true"),document.body.appendChild(sn),sn)}function Gn(e){let t=Y3();t.textContent="",setTimeout(()=>{t.textContent=e},40)}var sn,uf=ut(()=>{sn=null});function Ky(e,{youId:t=null,title:i="How many people get",spread:r=null}={}){let a=r?.shares||J3,n=Math.max(1,...a.map(c=>c.share)),s=r?"":" (example)",o=a.map(c=>{let u=e.find(m=>m.id===c.id)||{minSafe:0},h=u.minSafe===10?"All 10":`${u.minSafe} or ${u.minSafe+1}`,d=c.id===t,p=Math.max(1.5,c.share/n*100);return`<li class="bars__row${d?" is-you":""}" style="--i:${a.indexOf(c)}" title="${h}: ${c.share}% of players${s}">
      <span class="bars__name">${h}</span>
      <span class="bars__track"><span class="bars__bar" style="--w:${p.toFixed(1)}%"></span></span>
      <span class="bars__val num">${d?'<span class="bars__you">You</span> ':""}${c.share}%</span>
    </li>`}).join(""),l=r?`${r.players.toLocaleString("en-GB")} players ${r.today?"today":"yesterday"}`:"Example numbers for now";return`<figure class="compare">
    <figcaption class="compare__head">
      <h3 class="compare__title">${i}</h3>
      <p class="${r?"compare__sub":"example-label"}">${l}</p>
    </figcaption>
    <ol class="bars" aria-label="${i}${r?"":", example data"}">${o}</ol>
  </figure>`}function K3(e,{mine:t=null,joinable:i=!1}={}){let r=e?.board||[];return`<section class="board" aria-label="Today's best scores">
    <h3 class="board__title">Today's best scores</h3>
    ${r.length?`<table class="board__table">
      <thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col" class="is-right">Score</th><th scope="col" class="is-right">Stars</th><th scope="col"><span class="sr-only">Report</span></th></tr></thead>
      <tbody>${r.map(n=>`<tr class="${n.you?"is-you":""}${n.rank<=3?" is-top":""}"><td class="num">${n.rank}</td><td><span class="board__plate">${Vn(n.plate)}</span>${n.you?' <span class="bars__you">You</span>':""}</td><td class="num is-right">${n.safe}/10</td><td class="num is-right">${n.stars}\u2605</td><td class="board__flag">${n.you?"":`<button type="button" class="flag-btn" data-report="${Vn(n.plate)}" aria-label="Report the name ${Vn(n.plate)}">${Z3}</button>`}</td></tr>`).join("")}</tbody>
    </table>`:`<p class="board__empty">${e===null?"Loading\u2026":e===!1?"Can't load the leaderboard. Check your internet.":"No names yet today."}</p>${e?`<ol class="board__places" aria-hidden="true">${[1,2,3,4,5].map(n=>`<li style="--i:${n}"><b class="num">${n}</b><i></i></li>`).join("")}</ol>`:""}`}
    ${e&&i?Q3(e.you,t):""}
  </section>`}function Q3(e,t){return e.done?e.plate?.hidden?`<div class="board__join"><p>Other players reported your name, so it's hidden.</p><button class="btn btn--quiet" type="button" data-join="new"><span>Pick a new name</span></button></div>`:e.plate?`<div class="board__join"><p>You're on the leaderboard as ${Vn(e.plate.name)}.</p><button class="link-btn" type="button" data-leave>Take my name off</button></div>`:`<div class="board__join"><p>Only players who add their name are listed.</p><button class="btn btn--quiet" type="button" data-join="${t?"add":"new"}"><span>${t?`Add ${Vn(t)}`:"Add your name"}</span></button></div>`:""}function iR(e){return new Promise(t=>{let i=document.createElement("dialog");i.className="sheet name-sheet",i.setAttribute("aria-labelledby","show-title");let r=s=>{i.open&&i.close(),i.remove(),t(s)},a=()=>{i.innerHTML=`<div class="sheet__inner">
        <h2 id="show-title" tabindex="-1">Show ${Vn(e)} on the leaderboard?</h2>
        <p class="name-sheet__line">Everyone who opens the site can see this name and your score. Don't use your real name.</p>
        <p class="name-sheet__label">How old are you?</p>
        <div class="name-sheet__acts">
          <button class="btn btn--quiet" type="button" data-age="under"><span>Under 13</span></button>
          <button class="btn btn--quiet" type="button" data-age="over"><span>13 or over</span></button>
          <button class="link-btn" type="button" data-no>Don't show it</button>
        </div>
      </div>`},n=()=>{i.innerHTML=`<form class="sheet__inner">
        <h2 id="show-title" tabindex="-1">Ask a parent or guardian</h2>
        <p class="name-sheet__line">Show them this. Everyone who opens the site will be able to see the name ${Vn(e)} and your score. You can take it off at any time.</p>
        <label class="name-sheet__tick"><input type="checkbox" required> <span>I'm their parent or guardian, and I agree.</span></label>
        <div class="name-sheet__acts">
          <button class="btn btn--block" type="submit"><span>Show the name</span></button>
          <button class="link-btn" type="button" data-no>Don't show it</button>
        </div>
      </form>`,i.querySelector("form").addEventListener("submit",s=>{s.preventDefault(),i.querySelector("input").checked&&r("parent")})};i.addEventListener("click",s=>{let o=s.target.closest("[data-age]")?.dataset.age;o==="over"?r("self"):o==="under"?(tR(),n(),i.querySelector("h2").focus()):s.target.closest("[data-no]")&&r(null)}),i.addEventListener("cancel",s=>{s.preventDefault(),r(null)}),eR()?n():a(),document.body.appendChild(i),i.showModal(),i.querySelector("h2").focus()})}function ex({compare:e,board:t,districts:i,youId:r=null,title:a,name:n=()=>null,pickName:s=null,onScores:o=()=>{}}){let l=null,c=()=>{t.innerHTML=K3(l,{mine:n(),joinable:!!s})};e&&!fr()&&(e.classList.add("will-move"),zm(e,()=>e.classList.add("is-moving"),.35));let u=async()=>{try{l=await im()}catch{l=!1}c(),l&&(e&&(e.innerHTML=Ky(i,{youId:r,title:a,spread:l.spread})),o(l))},h=d=>{Gn(d);let p=t.querySelector(".board__join p");p&&(p.textContent=d)};return t.addEventListener("click",async d=>{let p=d.target.closest("[data-report]");if(p){if(!p.classList.contains("is-sure")){p.classList.add("is-sure"),p.textContent="Report?",p.setAttribute("aria-label",`Report ${p.dataset.report}? Press again to report.`);return}p.disabled=!0;try{await nm(p.dataset.report),p.textContent="Reported",Gn("Name reported. Thank you.")}catch(y){p.disabled=!1,p.textContent="Try again",h(y.message)}return}let m=d.target.closest("[data-join], [data-leave]");if(m){m.disabled=!0;try{if(m.matches("[data-leave]")){await am(),await u(),Gn("Your name is off the leaderboard.");return}let y=m.dataset.join==="new"?await s():n();if(!y)return;let g=l.you.plate?void 0:await iR(y);if(g===null)return;await rm(y,g),await u(),Gn(`${y} is on the leaderboard.`)}catch(y){c(),h(y.message);let g=t.querySelector("[data-join]");g&&(y.code==="name_taken"||y.code==="bad_name")&&(g.dataset.join="new",g.querySelector("span").textContent="Pick another name")}finally{m.disabled=!1}}}),e&&(e.innerHTML=Ky(i,{youId:r,title:a})),c(),u(),{reload:u,current:()=>l}}var Vn,J3,Z3,Qy,eR,tR,tx=ut(()=>{Dh();uf();Ha();$h();Vn=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),J3=[{id:"downtown",share:41},{id:"backstreets",share:27},{id:"overpass",share:16},{id:"tunnels",share:10},{id:"pass",share:5},{id:"openroad",share:1}];Z3='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 15V1.5M3 2h9l-2 3.2L12 8.5H3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';Qy="swerved:ask-parent",eR=()=>{try{return localStorage.getItem(Qy)==="1"}catch{return!1}},tR=()=>{try{localStorage.setItem(Qy,"1")}catch{}}});function df(){try{let e=localStorage.getItem(ix);return e==="yes"||e==="no"?e:null}catch{return null}}function rx(e){try{localStorage.setItem(ix,e)}catch{}if(e==="no")for(let t of["__gads","__gpi","__eoi"])for(let i of["",`; domain=${location.hostname}`,`; domain=.${location.hostname}`])document.cookie=`${t}=; path=/; max-age=0${i}`}function ax(e){Dr=e?.supporter?null:e?.ads||null,Dr?.mode==="live"&&df()==="yes"&&hh()}function hh(){if(hf)return;hf=!0,window.adsbygoogle=window.adsbygoogle||[],window.adsbygoogle.requestNonPersonalizedAds=1;let e=document.createElement("script");e.async=!0,e.crossOrigin="anonymous",e.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${Dr.client}`,e.dataset.tagForChildDirectedTreatment="1",e.dataset.tagForUnderAgeOfConsent="1",e.dataset.adFrequencyHint="120s",e.onerror=()=>{hf="failed"},document.head.append(e),Dr.breaks&&nx({preloadAdBreaks:"on",sound:"off"})}function ox(){if(!Ur)return;Ur.className="",Ur.innerHTML="";let e=df();if(!Dr||e==="no")return;if(e===null){Ur.className="ad-ask",Ur.innerHTML=sx("here"),Ur.querySelectorAll("[data-choice]").forEach(i=>i.addEventListener("click",()=>{rx(i.dataset.choice),i.dataset.choice==="yes"&&Dr.mode==="live"&&hh(),ox(),Gn(i.dataset.choice==="yes"?"Thanks. Ads are on.":"No ads, then.")}));return}if(Dr.mode==="live"&&!Dr.slot)return;if(Ur.className="ad-slot",Ur.setAttribute("role","complementary"),Ur.setAttribute("aria-label","Advertisement"),Dr.mode==="placeholder"){Ur.innerHTML='<span class="ad-slot__label">Ad</span><span class="ad-slot__empty">Empty for now. An ad goes here.</span>';return}hh(),Ur.innerHTML='<span class="ad-slot__label">Ad</span>';let t=document.createElement("ins");t.className="adsbygoogle",t.style.display="block",Object.assign(t.dataset,{adClient:Dr.client,adSlot:Dr.slot,adFormat:"horizontal",fullWidthResponsive:"false",tagForAgeTreatment:"1"}),Ur.append(t),nx({})}function rR(e,t){let i=document.createElement("dialog");return i.className="sheet",i.setAttribute("aria-label",t),i.innerHTML=`<div class="sheet__inner">${e}</div>`,i.addEventListener("close",()=>i.remove()),document.body.append(i),i.showModal(),i}function lx(){let e=df(),t=rR(`<div class="sheet__head"><h2>Ad choice</h2></div>${sx(`on ${Ar.name}`)}
    <p class="ad-ask__now">${e==="yes"?"Right now: ads are on.":e==="no"?"Right now: no ads.":"You haven't chosen yet, so there are no ads."}</p>`,"Ad choice");t.querySelectorAll("[data-choice]").forEach(i=>i.addEventListener("click",()=>{rx(i.dataset.choice),i.dataset.choice==="yes"&&Dr?.mode==="live"&&hh(),ox(),t.close()})),t.addEventListener("click",i=>{i.target===t&&t.close()})}var ix,Dr,Ur,hf,nx,sx,pf=ut(()=>{co();uf();ix="ad-choice",Dr=null,Ur=null,hf=null;nx=e=>window.adsbygoogle.push(e),sx=e=>`<p class="ad-ask__q">Can we show an ad ${e}?</p>
  <p class="ad-ask__why">Ads help pay for the game. They aren't based on you. Google saves a cookie to count them.</p>
  <div class="ad-ask__acts">
    <button class="btn btn--quiet btn--small" type="button" data-choice="no"><span>No thanks</span></button>
    <button class="btn btn--quiet btn--small" type="button" data-choice="yes"><span>Yes, show ads</span></button>
  </div>`});function cx({tips:e=null,ads:t=null}={}){document.querySelectorAll("[data-tips]").forEach(i=>{i.hidden=!e,e&&(i.href=e)}),document.querySelectorAll("[data-ad-choice]").forEach(i=>{i.hidden=!t,i.onclick=lx})}var ux=ut(()=>{pf()});function gf(e,{path:t,length:i,step:r=3,left:a=()=>null,right:n=()=>null,lanes:s=-1,half:o=3.4,pillars:l=[],rail:c=aR}){let u=new Ji,h=Math.ceil(i/r),d=4,p=[],m=[],y=[];for(let b=0;b<=h;b++){let A=b/h*i,P=t(A);for(let L=0;L<=d;L++){let U=L/d*2-1;p.push(P.x+U*P.half,P.y,-A),m.push(U*o)}}for(let b=0;b<h;b++)for(let A=0;A<d;A++){let P=b*(d+1)+A,L=P+d+1;y.push(P,P+1,L,P+1,L+1,L)}let g=new Ze;g.setAttribute("position",new Se(p,3)),g.setAttribute("aX",new Se(m,1)),g.setIndex(y);let v=new Et(g,ol(e.U,{uLanes:{value:s},uHalf:{value:o}}));v.frustumCulled=!1,v.renderOrder=2,u.add(v);let x=[],_=[],M=[],S=[],w=[],f=(b,A,P,L,U,I,z,F)=>{let J=x.length/3;for(let H of[b,A,P,L])x.push(...H),_.push(...U),M.push(I.r,I.g,I.b),S.push(z,F,0);w.push(J,J+1,J+2,J,J+2,J+3)};for(let[b,A]of[[-1,a],[1,n]])for(let P=0;P<h;P++){let L=P/h*i,U=(P+1)/h*i,I=A(L),z=A(U);if(I===null||z===null)continue;let F=t(L).y,J=t(U).y,H=(ie,j,Y,fe,Ee)=>[ie+b*fe,j+Ee,-Y];f(H(I,F,L,0,0),H(z,J,U,0,0),H(z,J,U,0,.82),H(I,F,L,0,.82),[-b,0,0],mf,0,.08),f(H(I,F,L,0,.82),H(z,J,U,0,.82),H(z,J,U,.34,.82),H(I,F,L,.34,.82),[0,1,0],mf,0,.1),f(H(I,F,L,.34,.82),H(z,J,U,.34,.82),H(z,J,U,.34,-1.3),H(I,F,L,.34,-1.3),[b,0,0],hx,0,0),f(H(I,F,L,-.02,.56),H(z,J,U,-.02,.56),H(z,J,U,-.02,.61),H(I,F,L,-.02,.61),[-b,0,0],c,4,0)}if(x.length){let b=new Ze;b.setAttribute("position",new Se(x,3)),b.setAttribute("normal",new Se(_,3)),b.setAttribute("color",new Se(M,3)),b.setAttribute("aMat",new Se(S,3)),b.setIndex(w);let A=new Et(b,Sr(e.U));A.material.side=Li,A.frustumCulled=!1,A.renderOrder=3,u.add(A)}if(l.length){let b=new _i;for(let P of l){let L=t(P);b.box(L.half*1.5,16,1.4,L.x,L.y-8.9,-P,{color:hx,gloss:0}),b.box(L.half*2,.8,1.8,L.x,L.y-.9,-P,{color:mf,gloss:0})}let A=new Et(b.build(),Sr(e.U));A.frustumCulled=!1,A.renderOrder=3,u.add(A)}return u.visible=!1,e.scene.add(u),{group:u,path:t,length:i}}function dx(e,t){let i=e(t-1),r=e(t+1);return{yaw:-Math.atan2(r.x-i.x,2),climb:Math.atan2(r.y-i.y,2)}}function px(e){let t=s=>({x:-6.5-34*ff((s-4)/120),y:.02+7*ff((s-30)/110),half:1.75+.9*ff(s/40)}),i=0;for(;t(i).x+t(i).half>-8.9;)i+=1;let r=gf(e,{path:t,length:230,lanes:0,half:2.65,pillars:[70,110,150,190],left:s=>Math.min(-8.38,t(s).x-t(s).half),right:s=>s<i?null:t(s).x+t(s).half}),a=new _i;a.box(1.1,1.1,1.4,-8.5,.55,-i+.2,{color:new Q("#ffc21f"),gloss:.3});let n=new Et(a.build(),e.solidMat);return n.frustumCulled=!1,n.renderOrder=3,r.group.add(n),{...r,away:i}}var ff,mf,hx,aR,fx=ut(()=>{hr();rh();sh();ff=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},mf=new Q("#3b4056"),hx=new Q("#262a3c"),aR=new Q("#ffb347")});var gx={};Js(gx,{LINES:()=>mx,playIntro:()=>uR});function oR(e){let{THREE:t}=e,i=document.createElement("canvas");i.width=512,i.height=160;let r=i.getContext("2d"),a=new t.CanvasTexture(i);a.anisotropy=8;let n=zn(e.U,a);n.uniforms.uLitUp.value=1.08,n.depthTest=!1,n.depthWrite=!1;let s=new t.Mesh(new t.PlaneGeometry(1.12,.35).rotateY(Math.PI),n);s.position.set(0,1.21,-.5),s.renderOrder=12,s.frustumCulled=!1,s.visible=!1,e.shell.add(s);let o={look:0,open:0},l="",c=(h,d)=>{r.beginPath(),r.ellipse(0,0,h,Math.max(.01,d),0,Math.PI,Math.PI*2),r.closePath()};function u(){let h=`${o.look.toFixed(3)}|${o.open.toFixed(3)}`;if(h!==l){if(l=h,r.clearRect(0,0,512,160),o.open>.02)for(let d of[150,362])r.save(),r.translate(d,122),r.rotate((d<256,-.06)),r.shadowColor="rgba(255, 236, 196, 0.95)",r.shadowBlur=30,r.fillStyle="#fffdf6",c(74,78*o.open),r.fill(),r.shadowBlur=0,c(74,78*o.open),r.clip(),r.translate(o.look*33,0),r.fillStyle="#14131f",c(35,52*Math.min(1,o.open*1.1)),r.fill(),r.restore();a.needsUpdate=!0}}return{m:s,state:o,draw:u,async blink(){await e.tween(90,h=>{o.open=1-h}),await e.tween(130,h=>{o.open=h})},dispose(){e.shell.remove(s),s.geometry.dispose(),n.dispose(),a.dispose()}}}function lR(e){let{THREE:t}=e,i=[[-27,-2.4],[27,-2.4],[-46,-5.5],[46,-5.5]].map(([p,m])=>{let y=gf(e,{path:()=>({x:p,y:m,half:5.6}),length:760,step:12,left:()=>p-5.6,right:()=>p+5.6,half:5.6,pillars:[60,120,180,240,300,360,420]});return y.group.position.z=70,y.group.visible=!0,y}),r=[],a=(p,m,y,g)=>{for(let v=y;v>g;v-=e.R(5.7,6.9))r.push([p+e.R(-.15,.15),m,v])};for(let p of qi)a(p,0,70,25),a(p,0,-86,-640);for(let[p,m]of[[-27,-2.4],[27,-2.4],[-46,-5.5],[46,-5.5]])for(let y of[-3.6,0,3.6])a(p+y,m,60,e.small?-430:-640);let n=new _i,s={color:new t.Color("#ffffff"),gloss:.5,paint:!0},o={color:new t.Color("#ff2230"),light:1};n.box(1.76,.62,4.3,0,.62,0,s),n.box(1.4,.5,2.2,0,1.15,.3,{color:new t.Color("#0c1020"),gloss:.9}),n.box(1.24,.08,1.6,0,1.43,.3,s);for(let p of[-1,1])n.box(.4,.18,.08,p*.6,.77,2.14,o);let l=Sr(e.U,{instanced:!0});l.uniforms.uLit.value.set(1,.25,0,1);let c=new t.InstancedMesh(n.build(),l,r.length);c.frustumCulled=!1,c.renderOrder=3;let u=new t.Matrix4,h=new t.Color,d=e.points(r.length);return r.forEach(([p,m,y],g)=>{c.setMatrixAt(g,u.makeTranslation(p,m,y)),c.setColorAt(g,h.set(js[g%js.length])),d.set(g,p,m+.8,y+2.3,e.U.uRed.value,2.5,.85)}),d.done(),e.scene.add(c,d.m),{dispose(){for(let p of[c,d.m,...i.map(m=>m.group)])e.scene.remove(p),p.traverse(m=>{m.geometry?.dispose(),m!==d.m&&m.material?.dispose()});c.dispose()}}}function cR(e,t){let{THREE:i}=e,r=new i.Group,a=new _i,n={color:new i.Color("#646c86"),gloss:.4},s=[];t.forEach((l,c)=>{let u=Ws(4.4,2.7,e.small?90:120);u.sign(sR[c%2],{face:"pick",lines:3});let h=zn(e.U,u.tex);h.uniforms.uLitUp.value=1;let d=new i.Mesh(new i.PlaneGeometry(4.4,2.7),h);d.position.set(10.9,3.5,l),d.rotation.y=-.2,d.frustumCulled=!1,d.renderOrder=6,r.add(d),s.push(u.tex,h,d.geometry);for(let p of[-1.5,1.5])a.box(.14,8,.14,10.9+p,.6,l-.62,n)});let o=new i.Mesh(a.build(),e.solidMat);return o.frustumCulled=!1,o.renderOrder=3,r.add(o),e.scene.add(r),{dispose(){e.scene.remove(r),o.geometry.dispose(),s.forEach(l=>l.dispose())}}}function uR(e,{sound:t,say:i=()=>{},dark:r=()=>{},whisper:a=()=>{},onTitle:n=()=>{}}){let{THREE:s,car:o,cam:l}=e,c=!1,u=e.parts.body.material.uniforms,h=u.uFill.value,d=u.uTint.value.clone(),p=I=>{u.uFill.value=h*I,u.uTint.value.copy(d).multiplyScalar(.35+.65*I)},m=new s.Vector3,y=new s.Vector3,g=.04,v=[],x=I=>(v.push(I),I),_=(I,z)=>{e.reduced||(m.x+=Math.sin(z*1.9)*g*I*3,m.y+=Math.sin(z*2.7+1)*g*I*3)};function M(I,z,F,J=e.ease.both,H=null){let ie=(fe,Ee,K)=>fe+(Ee-fe)*K,j=0,Y=()=>{if(m.set(...z[0].map((fe,Ee)=>ie(fe,F[0][Ee],j))),y.set(...z[1].map((fe,Ee)=>ie(fe,F[1][Ee],j))),H)for(let fe of[m,y])fe.x+=H.x,fe.y+=H.y,fe.z+=H.z;l.zoom=ie(z[2]||1,F[2]||z[2]||1,j)};return l.hold={eye:m,aim:y,update:H?Y:null},e.reduced?(j=.75,Y(),e.wait(I)):(Y(),e.tween(I,fe=>{j=fe,Y()},J))}let S=()=>{if(c)throw new Error("stopped")},w=I=>c?null:(i(I),e.wait(mx[I].ms)),f=(I,z)=>e.wait(I).then(()=>{c||z()}),b=async I=>{S(),e.reduced?I():await e.cut(()=>{c||I()}),S()},A=innerWidth<innerHeight;function P(){v.splice(0).forEach(I=>I.dispose()),p(1),l.stay=null,e.faceBack(!1),e.setAside(27),e.openEdge(),e.root.visible=!0}async function L(){e.reset(),e.setFrame(0,0,1),e.setNight(0,!0),r(!0,0),e.root.visible=!1,e.setAside(500);let I=x(lR(e)),z=x(cR(e,[-30,-66,-102])),F=x(oR(e));e.each.add(F.draw),e.each.add(_),Object.assign(o,{speed:0,want:0,free:!1,headlights:0,x:qi[0],aim:qi[0],z:0}),e.setJam(20,{rows:17}),e.ask.face.sign(nR),e.ask.place(-46),f(900,()=>t.heartbeat()),await w("asks"),S(),r(!1,1100),g=.12;let J=0,H=14;f(2100,()=>{a(),e.tween(e.reduced?1:1700,me=>{let V=Math.ceil(me*H);V>J&&(J=V,e.tagJam(vf,{share:V/H}),t.climbTick(V))},e.ease.line)}),f(4700,()=>w("same")),await M(8200,[[A?0:-16,62,74],[0,-6,-60],1.1],[[0,7.6,22],[0,4.4,-46],1]),S(),await b(()=>{e.ask.hide(),g=.07}),f(300,()=>w("road")),f(3800,()=>w("stuck")),await M(7e3,[[6.85,1.9,6],[A?9.2:7.6,2.5,-18],A?1.25:1.15],[[6.85,2.1,-70],[A?9.2:7.6,2.6,-96],A?1.25:1.15],e.ease.line),S(),await b(()=>{z.dispose(),I.dispose(),v.splice(0,2),e.root.visible=!0,e.setJam(70,{rows:13});for(let me=e.jamCars.length-1;me>=0;me--)e.jamCars[me].z<5.5&&e.jamCars.splice(me,1);e.tagJam(vf),e.faceBack(!0),p(.1),F.m.visible=!0,g=.02});let ie=[500,1700,2900,4100].map(me=>f(me,()=>t.heartbeat()));(async()=>{let me=F.state;await e.wait(900),!c&&(await e.tween(260,V=>{me.open=V}),await e.wait(700),await F.blink(),await e.wait(900),await e.tween(620,V=>{me.look=V,me.open=1-.18*V}))})();let j=o.x;await M(5200,[[j+.5,1.25,A?-13:-9],[j,1,0],.72],[[j,1.2,A?-6.6:-5],[j,1.12,0],.62],e.ease.both),S(),i("yours"),f(80,()=>{o.headlights=1,p(.55),e.flash(.1),t.submit(),F.state.open=1}),await e.wait(1150),S();let Y=px(e),fe=-5;Y.group.position.z=fe,x({dispose(){e.scene.remove(Y.group),Y.group.traverse(me=>{me.geometry?.dispose(),me.material!==e.solidMat&&me.material?.dispose()})}}),await b(()=>{Y.group.visible=!0,e.openEdge(fe,fe-Y.away),e.faceBack(!1),F.m.visible=!1,p(1),l.stay=0,g=.05,e.setJam(30,{rows:17});for(let me=e.jamCars.length-1;me>=0;me--){let V=e.jamCars[me];V.lane===0&&V.z<5.6&&V.z>-17&&e.jamCars.splice(me,1)}e.tagJam(vf)});let{path:Ee}=Y,K=fe,le={v:5};o.speed=5,o.want=30;let Te=me=>{le.v=Math.min(31,le.v+15*me),K+=le.v*me,o.speed=le.v;let V=Math.max(.01,K),qe=Ee(V),ct=dx(Ee,Math.max(1,K)),Ge=e.ease.both(Math.min(1,Math.max(0,(K+5)/17)));o.x=qi[0]+(qe.x-qi[0])*Ge,o.y=qe.y,o.z=fe-K,o.turn=ct.yaw+.34*Math.sin(Math.PI*Math.min(1,Ge)),o.pitch=ct.climb,o.tilt=-.07*Math.sin(Math.PI*Ge)};if(e.reduced)for(let me=0;me<60;me++)Te(.03);else e.each.add(Te),f(60,()=>{e.jolt(.5),t.safe(3);for(let me=0;me<6;me++)f(me*70,()=>e.smoke(4,o.x,.3,o.z+1.8,{size:1.8,alpha:.35}))});U(),await M(3600,[A?[-4.6,7,25]:[-3,7,25],[-6.4,.6,-4],A?1.1:1],[[-12,11.5,12],[-20,3.5,-52],A?1.15:1],me=>me**2.4*(3.4-2.4*me)),S(),await b(()=>{e.each.delete(Te),v.splice(v.length-1,1)[0].dispose(),e.clearJam(),e.openEdge(),l.stay=null,Object.assign(o,{free:!0,x:qi[1],aim:qi[1],vx:0,y:0,z:o.z-200,turn:0,pitch:0,tilt:0,speed:30,want:32}),e.faceBack(!0),F.m.visible=!0,Object.assign(F.state,{look:0,open:1}),g=.03});let Re={get x(){return o.x},y:0,get z(){return o.z}};f(700,()=>e.tween(420,me=>{F.state.look=.9*me})),f(1700,()=>e.tween(300,me=>{F.state.look=.9*(1-me)})),await M(2700,[[1.6,.8,A?-9:-7],[0,1,0],.85],[[-.8,1.05,A?-12:-9.5],[0,1.1,0],.85],e.ease.line,Re),S(),await b(()=>{e.faceBack(!1),F.m.visible=!1,t.secret(),g=.03}),f(1e3,()=>w("left").then(()=>w("you"))),await M(7100,[[.5,2,10],[0,1.5,-14],1],[[0,14,30],[0,A?5:-1,-28],1.05],e.ease.both,Re),S(),e.jolt(1.2),e.flash(.25),t.thud(!0),n(),await e.wait(e.reduced?1500:2600)}function U(){let I=e.jamCars.filter(F=>F.z>5&&F.z<31&&F.lane<3).sort((F,J)=>F.z-J.z),z=0;I.forEach((F,J)=>{let H={x:F.x,z:F.z},ie={x:-4.6+F.lane*2.5+e.R(-.7,.7),z:F.z-9.5+J%3*.7,turn:e.R(.3,1.1)*(F.lane?1:-1)*(J%2?1:.6)};f(e.reduced?1:520+J*120,async()=>{await e.tween(e.reduced?1:520,j=>{F.x=H.x+(ie.x-H.x)*j,F.z=H.z+(ie.z-H.z)*j,F.turn=ie.turn*j,F.tip=0,e.writeJam()},e.ease.in),!c&&(e.sparks(16,F.x,.8,F.z-2,{spread:5,vy:4}),e.smoke(3,F.x,1,F.z-2,{size:2.6,alpha:.3}),e.jolt(.35),t.thud(!0),z++%3===0&&t.crash(),z===4&&t.gridlock(),e.tween(260,j=>{F.y=.5*Math.sin(Math.PI*j),F.tip=.14*Math.sin(Math.PI*j),e.writeJam()}))})})}return{done:L().then(P,I=>{if(!c)throw P(),I}),stop(){c||(c=!0,P(),e.reset())}}}var nR,vf,mx,sR,vx=ut(()=>{ch();sh();lf();rh();fx();nR="Name a pizza topping",vf="Pepperoni",mx={asks:{text:"Every night, the city asks a question.",ms:4300},same:{text:"Everyone gives the same answer.",ms:3300},road:{text:"So everyone takes the same road.",ms:3300},stuck:{text:"It\u2019s been jammed for years.",ms:2900},yours:{text:"Pineapple.",ms:1300,driver:!0},left:{text:"Nobody has ever left the city.",ms:3600},you:{text:"Will you?",ms:2e3}},sR=["DON\u2019T FOLLOW THE CROWD","DON\u2019T SAY THE TOP 3"]});function yf(e){try{return localStorage.getItem(e)}catch{return null}}function dR(e,t){try{localStorage.setItem(e,t)}catch{}}async function xx(e,{hold:t=!1}={}){_f();let i=document.activeElement,r=document.createElement("section");r.className="intro",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Intro"),r.innerHTML=`<div class="intro__title" aria-hidden="true"><img src="${Ar.logo}" alt=""></div><p class="intro__line" aria-live="polite"></p><button class="intro__skip" type="button">Skip</button>`,document.body.append(r),document.body.classList.add("is-intro");let{playIntro:a,LINES:n}=await Promise.resolve().then(()=>(vx(),gx)),s=Am([...Object.keys(n),"crowd"]),o=r.querySelector(".intro__line"),l=0,c=h=>{let{text:d,ms:p,driver:m}=n[h];clearTimeout(l),s.play(h),o.textContent=d,o.classList.toggle("is-driver",!!m),o.getAnimations().forEach(y=>y.cancel()),o.animate([{opacity:0},{opacity:1}],{duration:260,fill:"backwards"}),l=setTimeout(()=>{o.textContent=""},p)},u=(h,d)=>{r.style.setProperty("--dark-ms",`${d}ms`),r.classList.toggle("is-dark",h)};u(!0,0),await new Promise(h=>{let d=null,p=!1,m=async()=>{r.querySelector(".intro__start")?.remove(),!p&&(p=!0,await s.ready("asks"),!d&&(Rm("downtown"),d=a(e,{sound:Ma,say:c,dark:u,whisper:()=>s.play("crowd"),onTitle:()=>{o.textContent="",r.classList.add("is-title")}}),d.done.then(y,y)))},y=()=>{s.stop(),Cm(),removeEventListener("keydown",v,!0),h()},g=()=>{d?.stop(),d||={},clearTimeout(l),y()},v=x=>{if(x.key==="Escape"&&(x.preventDefault(),g()),x.key==="Tab"){x.preventDefault();let _=[...r.querySelectorAll("button")];_[(_.indexOf(document.activeElement)+1)%_.length].focus()}};if(addEventListener("keydown",v,!0),r.querySelector(".intro__skip").addEventListener("click",g),r.tabIndex=-1,r.focus({preventScroll:!0}),navigator.userActivation?.hasBeenActive)m();else{let x=document.createElement("button");x.type="button",x.className="intro__start btn",x.innerHTML="<span>Start</span>",r.insertBefore(x,r.querySelector(".intro__skip"));let _=document.createElement("div");_.className="intro__eyes",_.setAttribute("aria-hidden","true"),_.innerHTML="<i></i><i></i>",x.before(_),x.addEventListener("click",()=>{_.remove(),m()}),x.focus({preventScroll:!0})}}),r.classList.add("is-out"),document.body.classList.remove("is-intro"),t||document.body.classList.remove("is-waiting"),setTimeout(()=>r.remove(),420),i?.focus?.({preventScroll:!0})}var hR,xf,pR,yx,_f,_x=ut(()=>{co();Ll();hR="detour:v1",xf="detour:tour";pR=yf(hR)===null&&yf(xf)===null,yx=()=>pR&&yf(xf)===null,_f=()=>dR(xf,"watched")});var er,tr,ya,pl,Mf,dh=ut(()=>{er=`varying float vFogDepth;
uniform float uFogNear;
uniform float uFogFar;`,tr="vFogDepth = -mvPosition.z;",ya=`
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;
varying float vFogDepth;
float fogAmount() { return smoothstep(uFogNear, uFogFar, vFogDepth); }
`,pl=`
float hash11(float n) { return fract(sin(n * 127.1) * 43758.5453123); }
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`,Mf=`
uniform float uTime;
float tunnelFixture(float v) { return floor(v / 12.0 + 0.5); }
float tunnelFlicker(float n) {
  float r = hash11(n + 3.7);
  if (r < 0.8) return 1.0;
  float t = uTime * (7.0 + r * 9.0) + n * 13.0;
  float f = step(0.35, fract(sin(floor(t)) * 9182.31));
  return mix(0.25, 1.0, f);
}
float tunnelGlow(float v) {
  float d = (fract(v / 12.0 + 0.5) - 0.5) * 12.0;
  return exp(-d * d / 22.0) * tunnelFlicker(tunnelFixture(v));
}
`});function vR(e){let i=new Uint8Array(16384);for(let a=0;a<64;a++){let n=e.next(),s=e.next();for(let o=0;o<64;o++){let l=(a*64+o)*4;i[l]=Math.floor((e.next()*.6+n*.4)*255),i[l+1]=Math.floor(e.next()*255),i[l+2]=Math.floor((e.next()<.25?0:s<.3?.4:1)*255),i[l+3]=255}}let r=new ji(i,64,64,Ni);return r.magFilter=Vt,r.minFilter=Vt,r.wrapS=r.wrapT=An,r.generateMipmaps=!1,r.needsUpdate=!0,r}function yR(e,t,i,r,a,n=-24){e.push({x:t,z:i,R:r,H:a,base:n})}function bx(e,t,i){let r=Math.hypot(t-e.x,i-e.z);return r>=e.R?-1/0:e.base+e.H*(1-r/e.R)}function xR(e){let t=[];yR(t,0,-1535,174,174,-.5);let i=[];for(let n=-1200;n>-2300;n-=6){let s=zi(n);i.push({x:s.x,y:s.y,z:n,tunnel:n<=Ht.z0&&n>=Ht.z1})}let r=n=>{for(let s of i){let o=bx(n,s.x,s.z);if(o!==-1/0){if(s.tunnel){if(o>s.y-3&&o<s.y+Ht.height+4)return!1}else if(o>s.y-5)return!1}}for(let s of t)if(Math.hypot(s.x-n.x,s.z-n.z)<(s.R+n.R)*.45)return!1;return!0},a=0;for(;t.length<26&&a++<900;){let n=e.range(-1480,-2160),o=(e.chance(.5)?-1:1)*e.range(70,520),l=e.range(90,230),c=l*e.range(.75,1.35),u={x:o,z:n,R:l,H:c,base:-30};r(u)&&t.push(u)}for(let n=0;n<34;n++){let s=e.range(400,-3600),l=(e.chance(.5)?-1:1)*e.range(900,1500),c=e.range(220,420);t.push({x:l,z:s,R:c,H:c*e.range(.5,.9),base:-40})}for(let n=0;n<10;n++){let s=e.range(-1400,1400);Math.abs(s)<160||t.push({x:s,z:e.range(-3e3,-3500),R:e.range(200,380),H:e.range(50,120),base:-10})}return t}function _R(e,t,i){let a=new Q("#121625"),n=new Q("#1a2032"),s=new Q("#3b4560"),o=i.next()*Math.PI*2,l=new R(t.x+i.range(-.12,.12)*t.R,t.base+t.H,t.z+i.range(-.12,.12)*t.R),c=[0,.36,.7],u=[1,.62,.3],h=c.map((m,y)=>{let g=[],v=t.x+(l.x-t.x)*m,x=t.z+(l.z-t.z)*m;for(let _=0;_<9;_++){let M=o+_/9*Math.PI*2+i.range(-.18,.18)+y*.3,S=t.R*u[y]*i.range(.78,1.15),w=t.base+t.H*(m+(y?i.range(-.07,.07):0));g.push(new R(v+Math.cos(M)*S,w,x+Math.sin(M)*S))}return g}),d=t.H>120;for(let m=0;m<h.length-1;m++){let y=h[m],g=h[m+1],v=m===0?a:n;for(let x=0;x<9;x++){let _=(x+1)%9;e.tri(y[x],g[x],g[_],v),e.tri(y[x],g[_],y[_],v)}}let p=h[h.length-1];for(let m=0;m<9;m++)e.tri(p[m],l,p[(m+1)%9],d?s:n)}function MR(e,t){let i=[],r={z:[],x:[]},a=new re(tn[3][0].x,tn[3][0].z),n=new re(Wn.x,Wn.z),s=(h,d)=>{let p=n.x-a.x,m=n.y-a.y,y=((h-a.x)*p+(d-a.y)*m)/(p*p+m*m);return y=Math.min(1,Math.max(0,y)),Math.hypot(h-(a.x+p*y),d-(a.y+m*y))},o=(h,d,p,m,y)=>{for(let g of[p,(p+m)/2,m]){let v=zi(g),x=Os(g)+y;if(d>v.x-x&&h<v.x+x)return!1}return!0},l=(h,d)=>t.some(p=>bx(p,h,d)>-4);function c(h){for(let d=h.z0;d>h.z1;d-=h.pitchZ){r.z.push({z:d,x0:h.x0,x1:h.x1,w:h.street,zone:h.zone});let p=d-h.street/2,m=d-h.pitchZ+h.street/2;for(let y=h.x0;y<h.x1;y+=h.pitchX){let g=y+h.street/2,v=y+h.pitchX-h.street/2,x=e.int(1,h.lotsX),_=e.int(1,h.lotsZ);for(let M=0;M<x;M++)for(let S=0;S<_;S++){if(!e.chance(h.density))continue;let w=g+(v-g)*M/x+.6,f=g+(v-g)*(M+1)/x-.6,b=p-(p-m)*S/_-.6,A=p-(p-m)*(S+1)/_+.6,P=(f-w)*e.range(.78,1),L=(b-A)*e.range(.78,1),U=(w+f)/2,I=(b+A)/2;if(P<3||L<3||!o(U-P/2,U+P/2,I+L/2,I-L/2,h.margin)||l(U,I)||h.keep&&!h.keep(U,I))continue;let z=h.height(U,I);s(U,I)<Math.max(P,L)/2+6&&(z=Math.min(z,3.5)),i.push({x:U,z:I,w:P,d:L,h:z,zone:h.zone,lit:h.lit(),tint:h.tint()})}}}}let u=(h,d)=>()=>new Q(h).lerp(new Q(d),e.next());c({zone:"downtown",z0:60,z1:-385,x0:-300,x1:300,pitchZ:46,pitchX:40,street:10,lotsX:2,lotsZ:2,density:.93,margin:4,height:(h,d)=>{let p=1-Mr.smoothstep(Math.abs(h),30,260)*.7,m=26+Math.pow(e.next(),1.5)*120*p;return d>-12&&Math.abs(h)<70&&(m=Math.min(m,46)),m},lit:()=>e.range(.32,.6),tint:u("#141833","#20264d")}),c({zone:"backstreets",z0:-392,z1:-705,x0:-190,x1:260,pitchZ:30,pitchX:26,street:6,lotsX:3,lotsZ:2,density:.9,margin:2.5,height:()=>6+Math.pow(e.next(),1.3)*13,keep:(h,d)=>Math.hypot(h-Wn.x,d-Wn.z)>18,lit:()=>e.range(.18,.42),tint:u("#1f1728","#2b2036")}),c({zone:"overpass",z0:-712,z1:-1125,x0:-420,x1:440,pitchZ:44,pitchX:40,street:9,lotsX:2,lotsZ:2,density:.8,margin:6,height:(h,d)=>{let p=zi(d),m=Math.abs(h-p.x),y=8+Math.pow(e.next(),1.6)*40;return m<60?Math.min(y,p.y-12>6?p.y-12:y):y},keep:(h,d)=>Math.abs(d+985)>14,lit:()=>e.range(.18,.4),tint:u("#141a33","#1d2446")}),c({zone:"tunnels",z0:-1132,z1:-1420,x0:-380,x1:380,pitchZ:50,pitchX:46,street:10,lotsX:2,lotsZ:1,density:.55,margin:14,height:()=>4+e.next()*8,lit:()=>e.range(.02,.12),tint:u("#1b1c2c","#262536")});for(let h of[-1,1])c({zone:"far",z0:100,z1:-1150,x0:h<0?-760:300,x1:h<0?-300:760,pitchZ:60,pitchX:60,street:14,lotsX:1,lotsZ:1,density:.6,margin:0,height:()=>20+Math.pow(e.next(),2)*90,lit:()=>e.range(.25,.45),tint:u("#171c3a","#20264c")});return{lots:i,streets:r}}function bR(e,t,i,r){let a=[];for(let p of e)p.zone!=="far"&&(t.chance(.45)&&p.w>7&&a.push({x:p.x+t.range(-.25,.25)*p.w,z:p.z+t.range(-.25,.25)*p.d,y:p.h,w:t.range(2,4.5),d:t.range(2,4.5),h:t.range(1.5,3.5),tint:p.tint.clone().multiplyScalar(.8),lit:0,roof:!0}),p.h>95&&t.chance(.5)&&a.push({x:p.x,z:p.z,y:p.h,w:.6,d:.6,h:t.range(10,22),tint:new Q("#2b3158"),lit:0,antenna:!0}));let n=[[78,-905,92,.4],[-60,-1010,80,2.2],[120,-760,70,1.4]],s=[];for(let[p,m,y,g]of n)s.push({x:p,z:m,h:y,rot:g});let o=e.map(p=>({...p,y:0})).concat(a),l=new cr(1,1,1);l.translate(0,.5,0);let c=new Nn(l,null,o.length),u=new Float32Array(o.length*3),h=new Float32Array(o.length*4),d=new tt;return o.forEach((p,m)=>{d.makeScale(p.w,p.h,p.d),d.setPosition(p.x,p.y||0,p.z),c.setMatrixAt(m,d),u[m*3]=p.tint.r,u[m*3+1]=p.tint.g,u[m*3+2]=p.tint.b,h[m*4]=p.lit,h[m*4+1]=t.next(),h[m*4+2]=p.lit>0?1:0,h[m*4+3]=p.zone==="backstreets"?1:0}),l.setAttribute("aTint",new Pr(u,3)),l.setAttribute("aInfo",new Pr(h,4)),c.material=new It({uniforms:{...i,uWin:{value:r}},vertexShader:`
      attribute vec3 aTint;
      attribute vec4 aInfo;
      varying vec3 vTint;
      varying vec4 vInfo;
      varying vec2 vFace;
      varying vec3 vN;
      varying float vFaceW;
      varying float vH;
      ${er}
      void main() {
        vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vec3 lp = position * sc;
        bool xFace = abs(normal.x) > 0.5;
        float faceW = xFace ? sc.z : sc.x;
        float along = (xFace ? lp.z : lp.x) + faceW * 0.5;
        vFace = vec2(along, lp.y);
        vFaceW = faceW;
        vH = sc.y;
        vN = normal;
        vTint = aTint;
        vInfo = aInfo;
        vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${tr}
      }`,fragmentShader:`
      uniform sampler2D uWin;
      uniform float uLight;
      uniform vec3 uGlow;
      varying vec3 vTint;
      varying vec4 vInfo;
      varying vec2 vFace;
      varying vec3 vN;
      varying float vFaceW;
      varying float vH;
      ${ya}
      float hash(float n) { return fract(sin(n * 91.7) * 43758.5); }
      void main() {
        float side = 1.0 - step(0.5, abs(vN.y));
        float shade = vN.y > 0.5 ? 0.62 : (abs(vN.x) > 0.5 ? (vN.x > 0.0 ? 0.92 : 0.74) : (vN.z > 0.0 ? 1.0 : 0.82));
        vec3 col = vTint * shade;
        // Faint glow from the street on the lower floors.
        col += uGlow * exp(-vFace.y / 10.0) * 0.16 * side;
        float back = vInfo.w;
        float cw = back > 0.5 ? 3.0 : 2.4;
        float ch = back > 0.5 ? 3.6 : 3.3;
        float cols = max(1.0, floor(vFaceW / cw));
        vec2 g = vec2(vFace.x / (vFaceW / cols), (vFace.y - 1.2) / ch);
        vec2 cell = floor(g);
        vec2 f = fract(g);
        vec2 fw = fwidth(g);
        float mx = smoothstep(0.2 - fw.x, 0.2 + fw.x, f.x) * (1.0 - smoothstep(0.8 - fw.x, 0.8 + fw.x, f.x));
        float my = smoothstep(0.28 - fw.y, 0.28 + fw.y, f.y) * (1.0 - smoothstep(0.82 - fw.y, 0.82 + fw.y, f.y));
        vec2 off = vec2(vInfo.y * 61.0 + dot(vN, vec3(17.0, 0.0, 29.0)), vInfo.y * 37.0);
        vec4 tx = texture2D(uWin, (cell + floor(off) + 0.5) / 64.0);
        float lit = step(tx.r, vInfo.x);
        vec3 warm = vec3(1.0, 0.82, 0.55);
        vec3 cool = vec3(0.62, 0.74, 1.0);
        vec3 wc = mix(cool, warm, tx.b) * (0.45 + 0.55 * tx.g);
        float detail = 1.0 - smoothstep(0.22, 0.55, max(fw.x, fw.y));
        float sharp = mx * my * lit;
        float win = mix(vInfo.x * 0.42, sharp, detail);
        float band = step(1.2 + 0.28 * ch, vFace.y) * step(vFace.y, vH - 1.6) * vInfo.z * side;
        col = mix(col, col * 0.7 + wc * 0.06, band * (1.0 - lit) * detail * mx * my);
        col += wc * win * band * 0.95 * uLight;
        // Lit shop fronts on the ground floor.
        float shop = step(vFace.y, 3.0) * step(0.9, vFace.y) * vInfo.z * side * step(0.55, tx.g) * mx;
        col += warm * 0.22 * shop * uLight;
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`}),c.frustumCulled=!1,{mesh:c,cranes:s,count:o.length}}function wR(e,t){let i=[],r=[],a=[],n=[],s=[],o=0,l=(d,p,m,y,g)=>{for(let v=0;v<d.length;v++){let x=d[v],_=p[v],M=m[v],S=x.z<=Ht.z0+2&&x.z>=Ht.z1-2?1:0;if(i.push(x.x-_.x*M,x.y,x.z-_.z*M,x.x+_.x*M,x.y,x.z+_.z*M),r.push(-M,g[v],M,g[v]),a.push(y,y),n.push(S,S),v>0){let w=o+(v-1)*2;s.push(w,w+1,w+2,w+1,w+3,w+2)}}o+=d.length*2};{let d=[],p=[],m=[],y=[],v=0,x=null;for(let _=0;_<=900;_++){let M=_/900,S=xi.getPoint(M),w=xi.getTangent(M),f=new R(-w.z,0,w.x).normalize();x&&(v+=S.distanceTo(x)),x=S.clone(),d.push(S.clone().add(new R(0,.12,0))),p.push(f),m.push(Os(S.z)),y.push(v)}l(d,p,m,0,y)}for(let d of e.z){if(d.zone==="far"||d.zone==="tunnels")continue;let p=.06,m=new R(d.x0,p,d.z),y=new R(d.x1,p,d.z),g=new R(0,0,1);l([m,y],[g,g],[d.w/2-.5,d.w/2-.5],1,[0,d.x1-d.x0])}for(let d of e.x){let m=new R(d.x,.03,d.z0),y=new R(d.x,.03,d.z1),g=new R(1,0,0);l([m,y],[g,g],[d.w/2,d.w/2],1,[0,d.z0-d.z1])}let c=new Ze;c.setAttribute("position",new Se(i,3)),c.setAttribute("aUV",new Se(r,2)),c.setAttribute("aKind",new Se(a,1)),c.setAttribute("aTunnel",new Se(n,1)),c.setIndex(s),c.computeBoundingSphere();let u=new It({uniforms:{...t},vertexShader:`
      attribute vec2 aUV;
      attribute float aKind;
      attribute float aTunnel;
      varying vec2 vUV;
      varying float vKind;
      varying float vTunnel;
      varying vec3 vWorld;
      ${er}
      void main() {
        vUV = aUV; vKind = aKind; vTunnel = aTunnel;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${tr}
      }`,fragmentShader:`
      uniform vec3 uGlow;
      uniform float uLight;
      varying vec2 vUV;
      varying float vKind;
      varying float vTunnel;
      varying vec3 vWorld;
      ${ya}
      ${pl}
      ${Mf}
      void main() {
        vec3 col = vec3(0.098, 0.106, 0.141);
        float u = vUV.x, v = vUV.y;
        float fu = fwidth(u);
        float detail = 1.0 - smoothstep(0.12, 0.5, fu);
        float m = 0.0;
        if (vKind < 0.5) {
          // lanes every 3.6, dashed; solid edge lines; solid centre pair
          float au = abs(u);
          float dl = abs(fract(au / 3.6 + 0.5) - 0.5) * 3.6;
          float dash = step(0.55, fract(v / 9.0));
          float lane = (1.0 - smoothstep(0.07, 0.07 + fu * 1.5, dl)) * dash * step(1.0, au);
          float centre = 1.0 - smoothstep(0.08, 0.08 + fu * 1.5, abs(au - 0.25));
          m = max(lane, centre * 0.8);
        } else {
          float centre = (1.0 - smoothstep(0.06, 0.06 + fu * 1.5, abs(u))) * step(0.5, fract(v / 6.0));
          m = centre * 0.6;
        }
        col = mix(col, vec3(0.62, 0.64, 0.7), m * detail * 0.55);
        // Wet asphalt: the sky and street glow catch at grazing angles.
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
        col += (uGlow * 0.45 + uFogColor * 0.25) * fres * (1.0 - vTunnel);
        if (vTunnel > 0.5) col += vec3(1.0, 0.5, 0.18) * tunnelGlow(-vWorld.z) * 0.28;
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`}),h=new Et(c,u);return h.frustumCulled=!1,h}function SR(e){let t=new Oi(4400,4800,1,1);t.rotateX(-Math.PI/2),t.translate(0,0,-1500);let i=new It({uniforms:{...e},vertexShader:`
      varying vec3 vWorld;
      ${er}
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${tr}
      }`,fragmentShader:`
      uniform vec3 uGround;
      uniform vec3 uGlow;
      varying vec3 vWorld;
      ${ya}
      void main() {
        if (abs(vWorld.x) < ${dr.half.toFixed(1)} && vWorld.z < ${dr.z0.toFixed(1)} && vWorld.z > ${(dr.z1-1).toFixed(1)}) discard;
        vec3 col = uGround;
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
        col += uGlow * fres * 0.25;
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`}),r=new Et(t,i);return r.frustumCulled=!1,r}function ER(e,t,i){let r=new bf,a=new Q("#2a2f45"),n=new Q("#1c2034"),s=(u,h,d,p)=>{let m=Math.ceil(Math.abs(h-u)/1.6),y=null,g=null,v=null,x=null,_=1/0;for(let M=0;M<=m;M++){let S=u+(h-u)*(M/m),w=Qr(S),f=xi.getPoint(w),b=xi.getTangent(w),A=new R(-b.z,0,b.x).normalize(),P=Os(S)+.4,L=f.clone().addScaledVector(A,-P).add(new R(0,1.1,0)),U=f.clone().addScaledVector(A,P).add(new R(0,1.1,0)),I=L.clone().add(new R(0,-3.2,0)),z=U.clone().add(new R(0,-3.2,0));y&&f.y>p&&(r.quad(v,I,L,y,a,!1),r.quad(z,x,g,U,a,!1),r.quad(v,x,z,I,n,!1)),y=L,g=U,v=I,x=z,f.y>d+8&&Math.abs(_-S)>34&&(_=S,r.box(f.x,(f.y-2+d)/2,f.z,3.2,f.y-2-d,3.2,n))}};s(al.z0,al.z1,0,.5),s(Ht.z1-2,-2105,18,22);let o=dr.z0-dr.z1;for(let u of[-1,1])r.box(u*(dr.half+.5),-8,(dr.z0+dr.z1)/2,1,16.5,o,a);r.box(0,-1.4,dr.z1-.6,dr.half*2+2,3.2,1.2,a);let l=new Q("#3a4062");for(let u of i){r.box(u.x,u.h/2,u.z,1.8,u.h,1.8,l);let h=58,d=16,p=Math.cos(u.rot),m=-Math.sin(u.rot);r.box(u.x+p*(h/2-d/2),u.h+.8,u.z+m*(h/2-d/2),h+d,1.4,1.4,l,u.rot),r.box(u.x-p*(d-2),u.h-.6,u.z-m*(d-2),4,3,3,n,u.rot),r.box(u.x,u.h+3.5,u.z,1.2,5,1.2,l),u.tip=new R(u.x+p*(h-d/2),u.h+.2,u.z+m*(h-d/2)),u.top=new R(u.x,u.h+6.4,u.z)}{let u=Wn,h=tn[3][0],d=Math.atan2(h.x-u.x,h.z-u.z);u.yaw=d;let p=Math.cos(d),m=-Math.sin(d),y=Math.sin(d),g=Math.cos(d),v=new Q("#2c3150");for(let x of[-.32,.32])r.box(u.x+p*u.w*x-y*.6,(u.y-u.h/2)/2,u.z+m*u.w*x-g*.6,1.1,u.y-u.h/2,1.1,v,d);r.box(u.x-y*.35,u.y,u.z-g*.35,u.w+1.2,u.h+1.2,.5,v,d),r.box(u.x+y*.9,u.y+u.h/2+.5,u.z+g*.9,u.w*.9,.3,1.6,v,d)}{let u=zi(Ht.z1+4);r.box(u.x,u.y+Ht.height+1.4,u.z,Ht.half*2+3,3,3,a);for(let h of[-1,1])r.box(u.x+h*(Ht.half+.8),u.y+5,u.z,1.6,Ht.height+8,3,a)}for(let u of t)_R(r,u,e);let c=new Et(r.geometry(),new br({vertexColors:!0,fog:!0}));return c.frustumCulled=!1,c}function TR(e){let t=[[-Ht.half,-.6],[-Ht.half,7.6],[-5.8,Ht.height],[5.8,Ht.height],[Ht.half,7.6],[Ht.half,-.6]],i=0,r=[0];for(let h=1;h<t.length;h++)i+=Math.hypot(t[h][0]-t[h-1][0],t[h][1]-t[h-1][1]),r.push(i);let a=[],n=[],s=[],o=220;for(let h=0;h<=o;h++){let d=Ht.z0+(Ht.z1-Ht.z0)*(h/o),p=Qr(d),m=xi.getPoint(p),y=xi.getTangent(p),g=new R(-y.z,0,y.x).normalize();if(t.forEach(([v,x],_)=>{a.push(m.x+g.x*v,m.y+x,m.z+g.z*v),n.push(r[_]/i)}),h>0){let v=(h-1)*t.length,x=h*t.length;for(let _=0;_<t.length-1;_++)s.push(v+_,x+_,v+_+1,v+_+1,x+_,x+_+1)}}let l=new Ze;l.setAttribute("position",new Se(a,3)),l.setAttribute("aS",new Se(n,1)),l.setIndex(s),l.computeBoundingSphere();let c=new It({uniforms:{...e},side:Li,vertexShader:`
      attribute float aS;
      varying float vS;
      varying vec3 vWorld;
      ${er}
      void main() {
        vS = aS;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${tr}
      }`,fragmentShader:`
      varying float vS;
      varying vec3 vWorld;
      ${ya}
      ${pl}
      ${Mf}
      void main() {
        float v = -vWorld.z;
        float glow = tunnelGlow(v);
        float top = exp(-pow((vS - 0.5) * 4.2, 2.0));
        vec3 orange = vec3(1.0, 0.52, 0.2);
        vec3 col = vec3(0.075, 0.066, 0.06);
        float tiles = step(abs(vS - 0.5), 0.3) > 0.5 ? 1.0 : 0.86 + 0.14 * step(0.5, fract(v / 2.4));
        col *= tiles;
        col += orange * glow * (0.16 + 0.5 * top);
        // a pale reflective strip at shoulder height
        float strip = 1.0 - smoothstep(0.004, 0.012, abs(abs(vS - 0.5) - 0.36));
        col += vec3(0.5, 0.42, 0.36) * strip * 0.25 * (0.4 + glow);
        float fd = (fract(v / 12.0 + 0.5) - 0.5) * 12.0;
        float fixture = (1.0 - smoothstep(0.7, 1.1, abs(fd))) * (1.0 - smoothstep(0.035, 0.05, abs(vS - 0.5)));
        col += vec3(1.0, 0.72, 0.42) * fixture * tunnelFlicker(tunnelFixture(v)) * 1.1;
        if (!gl_FrontFacing) col = vec3(0.07, 0.075, 0.1);
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`}),u=new Et(l,c);return u.frustumCulled=!1,u}function AR(e){let t=new Oi(3600,900,1,1);t.rotateX(-Math.PI/2),t.translate(0,26,-1790);let i=new It({uniforms:{...e},transparent:!0,depthWrite:!0,vertexShader:`
      varying vec3 vWorld;
      ${er}
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${tr}
      }`,fragmentShader:`
      uniform float uTime;
      uniform float uFlash;
      uniform vec3 uGlow;
      varying vec3 vWorld;
      ${ya}
      float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), u.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float a = 0.5, s = 0.0;
        for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; }
        return s;
      }
      void main() {
        vec2 p = vWorld.xz / 140.0 + vec2(uTime * 0.012, uTime * 0.004);
        float n = fbm(p);
        float n2 = fbm(p * 2.7 - vec2(uTime * 0.01, 0.0));
        float d = smoothstep(0.25, 0.85, n * 0.7 + n2 * 0.4);
        vec3 base = uFogColor * 0.62;
        vec3 top = mix(uFogColor, uGlow, 0.5) * 1.15;
        vec3 col = mix(base, top, d);
        float fl = uFlash * smoothstep(0.35, 0.9, fbm(vWorld.xz / 400.0 + 3.0));
        col += vec3(0.55, 0.6, 0.75) * fl * (0.4 + d);
        // fade out at the edges of the layer
        float ex = 1.0 - smoothstep(1450.0, 1790.0, abs(vWorld.x));
        float ez = smoothstep(-1345.0, -1440.0, vWorld.z) * smoothstep(-2235.0, -2150.0, vWorld.z);
        float a = ex * ez * (0.82 + 0.18 * d);
        col = mix(col, uFogColor, fogAmount() * 0.85);
        gl_FragColor = vec4(col, a);
      }`}),r=new Et(t,i);return r.renderOrder=2,r.frustumCulled=!1,r}function RR(){let i=document.createElement("canvas");i.width=1024,i.height=360;let r=i.getContext("2d"),a=r.createLinearGradient(0,0,0,360);a.addColorStop(0,"#2b3266"),a.addColorStop(1,"#1d2350"),r.fillStyle=a,r.fillRect(0,0,1024,360),r.strokeStyle="rgba(238,240,246,0.85)",r.lineWidth=8,r.strokeRect(22,22,980,316),r.fillStyle="#EEF0F6",r.textBaseline="middle",r.font='800 82px Overpass, "Arial Black", Arial, sans-serif',r.fillText("Say what they said.",70,128),r.fillStyle="rgba(238,240,246,0.72)",r.font="700 58px Overpass, Arial, sans-serif",r.fillText("Not what everyone said.",70,236);let n=new Fn(i);n.anisotropy=4;let s=Wn,o=new Et(new Oi(s.w,s.h),new br({map:n,fog:!0}));return o.position.set(s.x,s.y,s.z),o.rotation.y=s.yaw,o}function CR(e,t){let i=[],r=(l,c,u,h)=>i.push({p:l,color:c,size:u,mode:h,seed:e.next()}),a=new Q("#cfd8ff"),n=new Q("#ffe2b0"),s=new Q("#e8ecff"),o=new Q("#ff9a4a");for(let l=50;l>-380;l-=26)for(let c of[-1,1])r(new R(c*12.5,9,l+(c>0?13:0)),a,1.2,0);for(let l=-415;l>-690;l-=15){let c=zi(l),u=xi.getTangent(Qr(l)),h=new R(-u.z,0,u.x).normalize(),d=9;for(let p=0;p<=d;p++){let m=p/d*2-1,y=(1-m*m)*1.6;r(c.clone().addScaledVector(h,m*8.5).add(new R(0,8.4-y,0)),n,.75,1)}}{let l=Wn,c=Math.cos(l.yaw),u=-Math.sin(l.yaw),h=Math.sin(l.yaw),d=Math.cos(l.yaw);for(let p of[-.33,0,.33])r(new R(l.x+c*l.w*p+h*1.4,l.y+l.h/2+.6,l.z+u*l.w*p+d*1.4),n,1,0)}for(let l=al.z0-20;l>al.z1+10;l-=30){let c=Qr(l),u=xi.getPoint(c);if(u.y<6)continue;let h=xi.getTangent(c),d=new R(-h.z,0,h.x).normalize();for(let p of[-1,1])r(u.clone().addScaledVector(d,p*8).add(new R(0,7,0)),a,1.3,0)}for(let l of t)r(l.top,s,1.6,3),r(l.tip,s,1.1,3);for(let l=Math.ceil(-Ht.z0/12)*12;l<-Ht.z1;l+=12){let c=zi(-l);r(c.add(new R(0,Ht.height-.5,0)),o,1.3,2)}for(let l=dr.z0;l>dr.z1;l-=22)for(let c of[-1,1])r(new R(c*(dr.half+1),1.2,l),o,.9,0);return i}function wx(e){let t=ga(20261227),i=xR(t);Mx.length=0,Mx.push(...i);let{lots:r,streets:a}=MR(t,i),n=vR(t),s=bR(r,t,e,n),o=ER(t,i,s.cranes),l=wR(a,e),c=SR(e),u=TR(e),h=AR(e),d=RR(),p=CR(t,s.cranes);return{objects:[c,l,s.mesh,o,u,h,d],lights:p,streets:a,billboard:d,textures:[n,d.material.map],buildingCount:s.count}}var fR,mR,bf,gR,Mx,Wn,Sx=ut(()=>{hr();Fr();Bs();dh();nl();fR=new R,mR=new R,bf=class{constructor(){this.pos=[],this.col=[]}tri(t,i,r,a,n=!0){let s=1;if(n){let o=fR.subVectors(i,t).cross(mR.subVectors(r,t)).normalize();s=.55+.45*Math.max(0,o.dot(gR))+.12*o.y}for(let o of[t,i,r])this.pos.push(o.x,o.y,o.z),this.col.push(a.r*s,a.g*s,a.b*s)}quad(t,i,r,a,n,s=!0){this.tri(t,i,r,n,s),this.tri(t,r,a,n,s)}box(t,i,r,a,n,s,o,l=0){let c=a/2,u=s/2,h=Math.cos(l),d=Math.sin(l),p=(v,x,_)=>new R(t+v*h+_*d,i+x,r-v*d+_*h),m=-n/2,y=n/2,g=[p(-c,m,-u),p(c,m,-u),p(c,m,u),p(-c,m,u),p(-c,y,-u),p(c,y,-u),p(c,y,u),p(-c,y,u)];this.quad(g[4],g[7],g[6],g[5],o),this.quad(g[3],g[2],g[6],g[7],o),this.quad(g[1],g[0],g[4],g[5],o),this.quad(g[2],g[1],g[5],g[6],o),this.quad(g[0],g[3],g[7],g[4],o)}geometry(){let t=new Ze;return t.setAttribute("position",new Se(this.pos,3)),t.setAttribute("color",new Se(this.col,3)),t.computeBoundingSphere(),t}},gR=new R(.45,.75,.35).normalize();Mx=[];Wn={x:62,y:17,z:-556,w:30,h:10.5}});function PR(e){let t=new Float32Array(jn*e.length*4),i=new R;e.forEach((a,n)=>{for(let s=0;s<jn;s++){a.getPointAt(s/(jn-1),i);let o=(n*jn+s)*4;t[o]=i.x,t[o+1]=i.y,t[o+2]=i.z,t[o+3]=1}});let r=new ji(t,jn,e.length,Ni,Ii);return r.magFilter=r.minFilter=Vt,r.generateMipmaps=!1,r.needsUpdate=!0,r}function wf(e,t,{seed:i=7,jam:r=0,mirror:a=!1}={}){let n=ga(i),s=e.map(x=>x.curve),o=PR(s),l=[];e.forEach((x,_)=>{let M=x.curve.getLength();for(let S of x.lanes){let w=S.cars;for(let f=0;f<w;f++){let b=(f+(S.jitter??.35)*(n.next()-.5))/w*(S.span??1);l.push({row:_,t0:b,speed:S.speed/M,offset:S.offset,kind:S.kind,pair:S.pair??.7,seed:n.next(),size:S.size??1,train:S.train?1:0})}}});for(let x=l.length-1;x>0;x--){let _=Math.floor(n.next()*(x+1));[l[x],l[_]]=[l[_],l[x]]}let c=[];for(let x of l)x.pair>0?(c.push({...x,lat:-x.pair/2}),c.push({...x,lat:x.pair/2})):c.push({...x,lat:0});let u=c.length,h=new Float32Array(u*3),d=new Float32Array(u*4),p=new Float32Array(u*4);c.forEach((x,_)=>{d.set([x.row,x.t0,x.speed,x.offset+x.lat],_*4),p.set([x.kind,x.seed,x.size,x.train],_*4)});let m=new Ze;m.setAttribute("position",new ft(h,3)),m.setAttribute("aA",new ft(d,4)),m.setAttribute("aB",new ft(p,4)),m.boundingSphere=new ti(new R,1e5);let y=x=>new It({uniforms:{...t,uCurves:{value:o},uJam:{value:r},uMirror:{value:x?1:0}},transparent:!0,depthWrite:!1,blending:lr,vertexShader:`
      attribute vec4 aA;
      attribute vec4 aB;
      uniform sampler2D uCurves;
      uniform float uTime;
      uniform float uJam;
      uniform float uMirror;
      uniform vec3 uPointer;
      uniform float uPointerOn;
      uniform float uPointSize;
      uniform float uPixelScale;
      uniform vec3 uRed;
      uniform vec3 uWhite;
      uniform float uDimLights;
      uniform vec3 uFlood;   // xyz = player position
      uniform float uFloodOn;
      varying vec3 vColor;
      varying float vAlpha;
      ${er}
      vec3 curveAt(float row, float t) {
        float x = clamp(t, 0.0, 1.0) * ${(jn-1).toFixed(1)};
        float i0 = floor(x);
        float f = x - i0;
        vec3 a = texelFetch(uCurves, ivec2(int(i0), int(row)), 0).xyz;
        vec3 b = texelFetch(uCurves, ivec2(int(min(i0 + 1.0, ${(jn-1).toFixed(1)})), int(row)), 0).xyz;
        return mix(a, b, f);
      }
      void main() {
        float row = aA.x;
        float sp = aA.z;
        float seed = aB.y;
        // Stop-and-go waves when jammed.
        float tm = uTime + uJam * (1.6 * sin(uTime * 0.45 + seed * 0.8 + aA.y * 30.0));
        float t = fract(aA.y + tm * sp);
        vec3 p = curveAt(row, t);
        vec3 q = curveAt(row, t + 0.004);
        vec3 tg = normalize(q - p + vec3(0.0, 0.0, 1e-5));
        vec3 side = normalize(vec3(-tg.z, 0.0, tg.x));
        vec3 pos = p + side * aA.w + vec3(0.0, 0.85 + aB.w * 0.9, 0.0);
        // Swerve around the pointer.
        vec2 d = pos.xz - uPointer.xz;
        float dist = length(d);
        float R = 13.0;
        float k = uPointerOn * (1.0 - smoothstep(0.0, R, dist)) * (1.0 - smoothstep(6.0, 20.0, abs(pos.y - uPointer.y)));
        k = k * k * (3.0 - 2.0 * k);
        float sgn = dot(d, side.xz) >= 0.0 ? 1.0 : -1.0;
        pos += side * sgn * k * 6.5;
        // Flood towards the player when gridlocked.
        vec3 toP = uFlood - pos;
        float fd = length(toP.xz);
        float pull = uFloodOn * (1.0 - smoothstep(10.0, 90.0, fd));
        pos.xz += toP.xz * pull * 0.45;
        if (uMirror > 0.5) {
          // Wet road: the reflection sits on the asphalt where the mirrored ray meets it.
          float H = max(cameraPosition.y, 0.5);
          float k2 = H / (H + pos.y);
          pos.xz = cameraPosition.xz + (pos.xz - cameraPosition.xz) * k2;
          pos.y = 0.2;
        }
        vec4 mvPosition = viewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float size = uPointSize * aB.z * (aB.x > 1.5 ? 0.8 : 1.0) * (uMirror > 0.5 ? 1.9 : 1.0);
        float px = size * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, 1.6, 48.0);
        vColor = aB.x < 0.5 ? uRed : (aB.x < 1.5 ? uWhite : vec3(0.55, 0.85, 1.0));
        ${tr}
        float fog = smoothstep(uFogNear, uFogFar * 1.1, vFogDepth);
        float ends = smoothstep(0.0, 0.03, t) * (1.0 - smoothstep(0.97, 1.0, t));
        vAlpha = (1.0 - fog) * ends * min(1.0, px / 1.6) * uDimLights * (uMirror > 0.5 ? 0.28 : 1.0);
        vAlpha *= aB.x < 0.5 ? 1.0 + uFloodOn * 0.6 : 1.0 - uFloodOn * 0.5;
      }`,fragmentShader:Ex}),g=new Ir(m,y(!1));g.frustumCulled=!1,g.renderOrder=5;let v={points:g,mirror:null,count:u,textures:[o]};return a&&(v.mirror=new Ir(m,y(!0)),v.mirror.frustumCulled=!1,v.mirror.renderOrder=4),v.setFraction=x=>{let _=Math.max(2,Math.floor(u*x/2)*2);m.setDrawRange(0,_)},v}function Tx(e,t){let i=e.length,r=new Float32Array(i*3),a=new Float32Array(i*3),n=new Float32Array(i*3);e.forEach((c,u)=>{r.set([c.p.x,c.p.y,c.p.z],u*3),a.set([c.color.r,c.color.g,c.color.b],u*3),n.set([c.size,c.mode,c.seed],u*3)});let s=new Ze;s.setAttribute("position",new ft(r,3)),s.setAttribute("aColor",new ft(a,3)),s.setAttribute("aInfo",new ft(n,3)),s.computeBoundingSphere();let o=new It({uniforms:{...t},transparent:!0,depthWrite:!1,blending:lr,vertexShader:`
      attribute vec3 aColor;
      attribute vec3 aInfo;
      uniform float uTime;
      uniform float uPointSize;
      uniform float uPixelScale;
      uniform float uDimLights;
      varying vec3 vColor;
      varying float vAlpha;
      ${er}
      ${pl}
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float px = uPointSize * aInfo.x * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, 1.4, 40.0);
        float m = aInfo.y;
        float s = aInfo.z;
        float k = 1.0;
        if (m > 0.5 && m < 1.5) k = 0.75 + 0.25 * sin(uTime * (1.2 + s * 1.5) + s * 40.0);
        if (m > 1.5 && m < 2.5) {
          float r = hash11(floor(-position.z / 12.0 + 0.5) + 3.7);
          if (r >= 0.8) {
            float tt = uTime * (7.0 + r * 9.0) + floor(-position.z / 12.0 + 0.5) * 13.0;
            k = mix(0.25, 1.0, step(0.35, fract(sin(floor(tt)) * 9182.31)));
          }
        }
        if (m > 2.5) k = 0.15 + 0.85 * step(0.82, fract(uTime * 0.5 + s));
        vColor = aColor;
        ${tr}
        float fog = smoothstep(uFogNear, uFogFar * 1.1, vFogDepth);
        vAlpha = k * (1.0 - fog) * min(1.0, px / 1.4) * uDimLights;
      }`,fragmentShader:Ex}),l=new Ir(s,o);return l.frustumCulled=!1,l.renderOrder=5,l}var jn,Ex,Ax=ut(()=>{hr();Fr();dh();Bs();jn=256,Ex=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;
    float core = 1.0 - smoothstep(0.12, 0.3, d);
    float halo = exp(-d * d * 5.0) * 0.55;
    vec3 col = vColor * (core + halo) + vec3(1.0) * core * 0.35;
    gl_FragColor = vec4(col * vAlpha, 1.0);
  }`});function fh(e,t,i=8){let r=[];for(let a=e;a>=t;a-=i)r.push(xi.getPoint(Qr(a)));return new Zr(r,!1,"centripetal")}function Rx(){let e=fh(120,-392,8),t=[];for(let i of[1.8,5.4,9])t.push({offset:i,speed:1.4+i*.05,kind:0,cars:84,pair:.72,jitter:.25});for(let i of[-1.8,-5.4,-9])t.push({offset:i,speed:-(7+Math.abs(i)*.4),kind:1,cars:26,pair:.72,jitter:.6});return[{curve:e,lanes:t}]}function Cx(e){let t=[];return e.z.filter(r=>r.zone==="downtown").forEach((r,a)=>{t.push({curve:ph(new R(r.x0,.06,r.z),new R(r.x1,.06,r.z)),lanes:[{offset:1.6,speed:7+a%3,kind:0,cars:10,pair:0,size:.9},{offset:-1.6,speed:-(8+a%2),kind:1,cars:8,pair:0,size:.9}]})}),e.z.filter(r=>r.zone==="backstreets").forEach((r,a)=>{a%2||t.push({curve:ph(new R(r.x0,.06,r.z),new R(r.x1,.06,r.z)),lanes:[{offset:1.2,speed:5,kind:0,cars:4,pair:0,size:.8},{offset:-1.2,speed:-5,kind:1,cars:3,pair:0,size:.8}]})}),t.push({curve:fh(-392,-1138,8),lanes:[{offset:1.8,speed:11,kind:0,cars:20,pair:.72},{offset:5.2,speed:13,kind:0,cars:12,pair:.72},{offset:-1.8,speed:-12,kind:1,cars:12,pair:.72},{offset:-5.2,speed:-14,kind:1,cars:8,pair:.72}]}),e.z.filter(r=>r.zone==="overpass").forEach((r,a)=>{t.push({curve:ph(new R(r.x0,.06,r.z),new R(r.x1,.06,r.z)),lanes:[{offset:1.6,speed:9+a%3,kind:0,cars:8,pair:0},{offset:-1.6,speed:-10,kind:1,cars:6,pair:0}]})}),t.push({curve:ph(new R(-760,.2,-985),new R(760,.2,-985)),lanes:[{offset:0,speed:34,kind:2,cars:46,pair:0,jitter:0,span:.05,size:.8,train:!0}]}),t.push({curve:fh(Ht.z0+10,Ht.z1-10,6),lanes:[{offset:1.8,speed:14,kind:0,cars:16,pair:.72},{offset:5.2,speed:16,kind:0,cars:10,pair:.72},{offset:-1.8,speed:-16,kind:1,cars:10,pair:.72},{offset:-5.2,speed:-18,kind:1,cars:7,pair:.72}]}),t.push({curve:fh(-1650,-2110,8),lanes:[{offset:1.8,speed:12,kind:0,cars:4,pair:.72},{offset:-1.8,speed:-14,kind:1,cars:3,pair:.72}]}),t}var ph,Px=ut(()=>{hr();Fr();nl();ph=(e,t)=>new Hu(e,t)});function Ux(e){let t=Ix+1,i=new Float32Array(t*3),r=new Float32Array(t*2);for(let ne=0;ne<t;ne++){let _e=ne/Ix;r[ne*2]=ne===0?3.4:1.25*(1-_e*.75),r[ne*2+1]=ne===0?1:.55*Math.pow(1-_e,1.4)}let a=new Ze,n=new ft(i,3);n.setUsage(Qo),a.setAttribute("position",n),a.setAttribute("aInfo",new ft(r,2)),a.boundingSphere=new ti(new R,1e5);let s={uColor:{value:Sf.clone()},uBoost:{value:1}},o=new It({uniforms:{...e,...s},transparent:!0,depthWrite:!1,depthTest:!0,blending:lr,vertexShader:`
      attribute vec2 aInfo;
      uniform float uPixelScale;
      uniform float uBoost;
      varying float vAlpha;
      varying float vHead;
      ${er}
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float px = aInfo.x * (aInfo.y > 0.99 ? uBoost : 1.0) * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, aInfo.y > 0.99 ? 7.0 : 2.0, 96.0);
        vHead = aInfo.y > 0.99 ? 1.0 : 0.0;
        vAlpha = aInfo.y;
        ${tr}
        vAlpha *= 1.0 - 0.7 * smoothstep(uFogNear, uFogFar * 1.4, vFogDepth);
      }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uBoost;
      varying float vAlpha;
      varying float vHead;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float core = 1.0 - smoothstep(0.1, 0.28, d);
        float halo = exp(-d * d * 4.5) * (0.5 + 0.3 * vHead);
        vec3 col = uColor * (core * 1.1 + halo) + vec3(1.0, 0.95, 0.85) * core * 0.55 * vHead;
        gl_FragColor = vec4(col * vAlpha, 1.0);
      }`}),l=new Ir(a,o);l.frustumCulled=!1,l.renderOrder=8;let c=new Oi(1,1,1,1);c.rotateX(-Math.PI/2),c.translate(0,0,-.5);let u=new It({uniforms:{...e,...s},transparent:!0,depthWrite:!1,blending:lr,vertexShader:`
      varying vec2 vUv;
      ${er}
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${tr}
      }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uBoost;
      varying vec2 vUv;
      ${ya}
      void main() {
        float along = vUv.y;               // 0 at the car, 1 far ahead
        float w = mix(0.18, 0.5, along);
        float x = abs(vUv.x - 0.5);
        float cone = 1.0 - smoothstep(w * 0.55, w, x);
        float fall = pow(1.0 - along, 1.6) * smoothstep(0.0, 0.08, along);
        float a = cone * fall * 0.32 * min(uBoost, 1.6);
        a *= 1.0 - fogAmount();
        gl_FragColor = vec4(uColor * a, 1.0);
      }`}),h=new Et(c,u);h.frustumCulled=!1,h.renderOrder=6,h.matrixAutoUpdate=!1;let d=fl*on*2,p=new Float32Array(d*3),m=new Float32Array(d*2),y=[];for(let ne=0;ne<fl;ne++)for(let _e=0;_e<on-1;_e++){let Ce=(ne*on+_e)*2;y.push(Ce,Ce+1,Ce+2,Ce+1,Ce+3,Ce+2)}let g=new Ze,v=new ft(p,3),x=new ft(m,2),_=new ft(new Float32Array(d),1);g.setAttribute("position",v),g.setAttribute("aUV",x),g.setAttribute("aKind",_),g.setIndex(y),g.setDrawRange(0,0),g.boundingSphere=new ti(new R,1e5);let M={uTip:{value:0},uRibbonGlow:{value:1},uAmber:{value:Sf.clone()},uSkyway:{value:Lx.clone()}},S=new It({uniforms:{...e,...M},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
      attribute vec2 aUV;
      attribute float aKind;
      varying vec2 vUV;
      varying float vKind;
      ${er}
      void main() {
        vUV = aUV;
        vKind = aKind;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${tr}
      }`,fragmentShader:`
      uniform vec3 uAmber;
      uniform vec3 uSkyway;
      uniform float uTip;
      uniform float uRibbonGlow;
      uniform float uTime;
      varying vec2 vUV;
      varying float vKind;
      ${ya}
      void main() {
        if (vUV.y > uTip + 0.05) discard;   // the part of the road not built yet
        float x = abs(vUV.x);
        float edge = 1.0 - smoothstep(0.75, 1.0, x);
        float centre = 1.0 - smoothstep(0.0, 0.35, x);
        float behind = max(0.0, uTip - vUV.y);
        float tip = exp(-behind / 10.0);
        float a;
        vec3 col;
        float fogK = 0.75;
        if (vKind < 0.5) {
          a = edge * (0.55 + 0.25 * centre) * (0.7 + 0.5 * tip);
          col = uAmber * (0.8 + 0.6 * centre + 0.6 * tip);
        } else if (vKind < 1.5) {
          // close call: solid bright rails, forward chevrons streaming over a faint bed
          float rail = smoothstep(0.62, 0.8, x) * edge;
          float c = fract((vUV.y + x * 2.2) / 5.0 - uTime * 0.9);
          float chev = smoothstep(0.0, 0.08, c) * (1.0 - smoothstep(0.32, 0.42, c)) * (1.0 - smoothstep(0.55, 0.7, x));
          float streak = exp(-behind / 26.0);
          a = (rail * 0.95 + chev * (0.45 + 0.4 * streak) + 0.14 * edge) * (0.8 + 0.4 * tip);
          col = mix(uAmber, vec3(1.0, 0.56, 0.16), 0.55) * (0.9 + 0.5 * rail + 0.7 * tip);
        } else if (vKind < 2.5) {
          // back alley: thin, dim, a dashed line down the middle
          float dash = step(0.45, fract(vUV.y / 2.6)) * (1.0 - smoothstep(0.18, 0.34, x));
          float side = smoothstep(0.7, 0.85, x) * edge * 0.55;
          a = (0.28 * edge + dash * 0.75 + side) * (0.75 + 0.5 * tip);
          col = uAmber * vec3(0.92, 0.86, 0.78) * (0.75 + 0.5 * dash + 0.5 * tip);
          fogK = 0.85;
        } else {
          // secret skyway: glowing rails, a bright core, pulses of light running along it
          float rail = smoothstep(0.7, 0.86, x) * edge;
          float pulse = exp(-pow(fract(vUV.y / 16.0 - uTime * 0.7) - 0.5, 2.0) * 70.0);
          float shimmer = 0.5 + 0.5 * sin(vUV.y * 1.7 - uTime * 6.0);
          a = (0.4 * edge + 0.35 * centre + rail * 0.9 + pulse * 0.45 * edge) * (0.85 + 0.6 * tip);
          col = uSkyway * (0.9 + 0.5 * centre + 0.35 * shimmer * centre) + vec3(1.0) * (rail * 0.55 + pulse * 0.4 + tip * 0.5);
          fogK = 0.55;
        }
        a *= uRibbonGlow;
        a *= 1.0 - fogK * fogAmount();
        gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
      }`}),w=new Et(g,S);w.frustumCulled=!1,w.renderOrder=6;let f=document.createElement("canvas");f.width=f.height=128;let b=f.getContext("2d");b.fillStyle="#191B24",Nx(b,10,10,108,108,16),b.fill(),b.lineWidth=9,b.strokeStyle="#F2C94C",Nx(b,10,10,108,108,16),b.stroke(),b.fillStyle="#EEF0F6",b.fillRect(56,44,16,52),b.fillRect(34,32,60,15);let A=new Fn(f),P=new zu(new el({map:A,transparent:!0,depthTest:!1,fog:!1,opacity:0}));P.renderOrder=10,P.scale.setScalar(.001),P.visible=!1;let L=ga(911),U=440,I=new Float32Array(U*3),z=new Float32Array(U*3),F=new Float32Array(U);for(let ne=0;ne<U;ne+=2){let _e,Ce;do _e=L.int(-4,4)*3.4+L.range(-.4,.4),Ce=L.range(-34,40);while(Math.abs(_e)<2.6&&Math.abs(Ce)<5);let Ve=Ce>=0?1:-1,je=Ce+Ve*L.range(60,160),it=_e*L.range(1.5,4),ot=L.next();for(let mt of[-.35,.35]){let O=ne+(mt>0?1:0);I.set([it+mt,.85,je],O*3),z.set([_e+mt,.85,Ce],O*3),F[O]=ot}}let J=new Ze;J.setAttribute("position",new ft(z,3)),J.setAttribute("aStart",new ft(I,3)),J.setAttribute("aSeed",new ft(F,1)),J.boundingSphere=new ti(new R,1e5);let H={uCenter:{value:new R},uFwd:{value:new R(0,0,-1)},uSide:{value:new R(1,0,0)},uFloodAmt:{value:0}},ie=new It({uniforms:{...e,...H},transparent:!0,depthWrite:!1,blending:lr,vertexShader:`
      attribute vec3 aStart;
      attribute float aSeed;
      uniform vec3 uCenter, uFwd, uSide;
      uniform float uFloodAmt;
      uniform float uPointSize, uPixelScale;
      uniform vec3 uRed;
      varying vec3 vColor;
      varying float vAlpha;
      ${er}
      void main() {
        float e = clamp((uFloodAmt - aSeed * 0.35) / 0.65, 0.0, 1.0);
        e = 1.0 - pow(1.0 - e, 3.0);
        vec3 l = mix(aStart, position, e);
        vec3 up = normalize(cross(uSide, uFwd));
        vec3 wp = uCenter + uSide * l.x + up * l.y + uFwd * l.z;
        vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float px = uPointSize * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, 1.6, 48.0);
        vColor = uRed;
        ${tr}
        vAlpha = smoothstep(0.0, 0.25, e) * (1.0 - 0.6 * smoothstep(uFogNear, uFogFar, vFogDepth)) * step(0.001, uFloodAmt);
      }`,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float core = 1.0 - smoothstep(0.12, 0.3, d);
        float halo = exp(-d * d * 5.0) * 0.6;
        gl_FragColor = vec4((vColor * (core + halo) + core * 0.3) * vAlpha, 1.0);
      }`}),j=new Ir(J,ie);j.frustumCulled=!1,j.renderOrder=7,j.visible=!1;let Y=new Ze,fe=new ft(new Float32Array(qs*3),3),Ee=new ft(new Float32Array(qs*3),3),K=new ft(new Float32Array(qs*3),3);Y.setAttribute("position",fe),Y.setAttribute("aVel",Ee),Y.setAttribute("aInfo",K),Y.boundingSphere=new ti(new R,1e5);let le={uBurst:{value:-1},uSparkColor:{value:Lx.clone()}},Te=new It({uniforms:{uPixelScale:e.uPixelScale,...le},transparent:!0,depthWrite:!1,blending:lr,vertexShader:`
      attribute vec3 aVel;
      attribute vec3 aInfo;
      uniform float uBurst, uPixelScale;
      varying float vAlpha;
      varying float vWhite;
      void main() {
        float age = uBurst - aInfo.x;
        float k = age / aInfo.y;
        vec3 p = position + aVel * (age - 0.35 * age * age) + vec3(0.0, -2.5 * age * age, 0.0);
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float twinkle = 0.65 + 0.35 * sin(age * 30.0 + aInfo.z * 40.0);
        float live = step(0.0, age) * (1.0 - step(1.0, k));
        vAlpha = live * (1.0 - k * k) * twinkle;
        vWhite = aInfo.z;
        float px = (1.5 + 2.4 * aInfo.z) * (1.0 - 0.5 * k) * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = live * clamp(px, 2.5, 40.0);
      }`,fragmentShader:`
      uniform vec3 uSparkColor;
      varying float vAlpha;
      varying float vWhite;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        float d = length(q) * 2.0;
        if (d > 1.0) discard;
        // four-point star: a bright core with thin cross flares
        float core = 1.0 - smoothstep(0.0, 0.3, d);
        float flare = (exp(-abs(q.x) * 40.0) + exp(-abs(q.y) * 40.0)) * (1.0 - d);
        float halo = exp(-d * d * 6.0) * 0.4;
        vec3 col = mix(uSparkColor, vec3(1.0), 0.35 + 0.5 * vWhite);
        gl_FragColor = vec4(col * (core + flare * 0.8 + halo) * vAlpha, 1.0);
      }`}),Re=new Float32Array(Xs*4*3),me=new Float32Array(Xs*4*2),V=[];for(let ne=0;ne<Xs;ne++){let _e=ne*4;V.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2)}let qe=new Ze,ct=new ft(Re,3),Ge=new ft(me,2);qe.setAttribute("position",ct),qe.setAttribute("aInfo",Ge),qe.setIndex(V),qe.setDrawRange(0,0),qe.boundingSphere=new ti(new R,1e5);let Ct=new It({uniforms:{...e,...M},transparent:!0,depthWrite:!1,blending:lr,side:Li,vertexShader:`
      attribute vec2 aInfo;
      varying vec2 vInfo;
      ${er}
      void main() {
        vInfo = aInfo;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${tr}
      }`,fragmentShader:`
      uniform vec3 uSkyway;
      uniform float uTip;
      uniform float uTime;
      varying vec2 vInfo;
      ${ya}
      void main() {
        float grown = clamp((uTip - vInfo.y) / 14.0, 0.0, 1.0);   // drops from the deck as the head passes
        if (vInfo.x < 1.0 - grown) discard;
        float h = vInfo.x;
        float a = (0.06 + 0.5 * h * h) * (0.85 + 0.15 * sin(uTime * 3.0 + vInfo.y));
        a *= (1.0 - 0.6 * fogAmount()) * smoothstep(12.0, 40.0, vFogDepth);   // no glaring bar right at the lens
        gl_FragColor = vec4(mix(uSkyway, vec3(1.0), 0.25 * h) * a, 1.0);
      }`}),pe=new Et(qe,Ct);pe.frustumCulled=!1,pe.renderOrder=5,pe.visible=!1;let xe=new Ir(Y,Te);return xe.frustumCulled=!1,xe.renderOrder=9,xe.visible=!1,{head:l,beam:h,ribbon:w,sign:P,flood:j,sparks:xe,pylons:pe,amber:Sf,headUniforms:s,ribbonUniforms:M,floodUniforms:H,sparkUniforms:le,posAttr:n,rPosAttr:v,rUVAttr:x,rKindAttr:_,rGeo:g,sPosAttr:fe,sVelAttr:Ee,sInfoAttr:K,yGeo:qe,yPosAttr:ct,yInfoAttr:Ge,textures:[A]}}function Nx(e,t,i,r,a,n){e.beginPath(),e.moveTo(t+n,i),e.arcTo(t+r,i,t+r,i+a,n),e.arcTo(t+r,i+a,t,i+a,n),e.arcTo(t,i+a,t,i,n),e.arcTo(t,i,t+r,i,n),e.closePath()}var Sf,Lx,Fx,qs,Xs,Ix,fl,on,Dx=ut(()=>{hr();Fr();dh();Bs();Sf=new Q("#F5B83D"),Lx=new Q("#C9B8FF"),Fx={side:0,close:1,alley:2,secret:3},qs=240,Xs=48,Ix=14,fl=12,on=48});function Ox(e){let t=new Kr(2600,32,16),i={uSkyTop:{value:new Q},uSkyMid:{value:new Q},uHorizon:{value:new Q},uStars:{value:0},uSun:{value:0}},r=new It({uniforms:{...e,...i},side:yi,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_Position.z = gl_Position.w; // on the far plane
      }`,fragmentShader:`
      uniform vec3 uSkyTop, uSkyMid, uHorizon, uFogColor;
      uniform float uStars, uSun, uFlash, uTime;
      varying vec3 vDir;
      float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uFogColor, uHorizon, smoothstep(-0.02, 0.03, h));
        col = mix(col, uSkyMid, smoothstep(0.03, 0.28, h));
        col = mix(col, uSkyTop, smoothstep(0.22, 0.85, h));
        // stars
        vec3 cell = floor(d * 340.0);
        float s = h3(cell);
        float tw = 0.7 + 0.3 * sin(uTime * 1.3 + s * 60.0);
        col += vec3(0.85, 0.9, 1.0) * step(0.9965, s) * uStars * smoothstep(0.08, 0.4, h) * tw * 0.55;
        // sunrise
        vec3 sd = normalize(vec3(0.0, 0.035, -1.0));
        float k = max(dot(d, sd), 0.0);
        vec3 sunCol = vec3(1.0, 0.82, 0.58);
        col += sunCol * (pow(k, 9.0) * 0.32 + pow(k, 90.0) * 0.5) * uSun;
        col = mix(col, vec3(1.0, 0.94, 0.82), smoothstep(0.99935, 0.99965, k) * min(uSun, 1.0));
        // storm flash lights the sky from behind the clouds
        col += vec3(0.5, 0.56, 0.72) * uFlash * smoothstep(-0.05, 0.5, h) * (0.55 + 0.45 * h3(floor(d * 6.0)));
        gl_FragColor = vec4(col, 1.0);
      }`}),a=new Et(t,r);return a.frustumCulled=!1,a.renderOrder=-10,{mesh:a,uniforms:i}}function zx(){let e={uRedAmt:{value:0},uDimAmt:{value:0},uFade:{value:0},uWhiteAmt:{value:0},uWhiteColor:{value:new Q(1,.93,.8)},uRedColor:{value:new Q("#E5323F")},uAspect:{value:1}},t=new It({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }`,fragmentShader:`
      uniform float uRedAmt, uDimAmt, uFade, uWhiteAmt, uAspect;
      uniform vec3 uRedColor;
      uniform vec3 uWhiteColor;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
        float r = length(p) / length(vec2(uAspect, 1.0) * 0.5);
        vec3 col = vec3(0.0);
        float a = 0.0;
        // red spreading in from the edges
        float red = uRedAmt * (smoothstep(1.05 - uRedAmt * 0.75, 1.05, r) * 0.75 + 0.16);
        col = uRedColor * 0.55; a = red;
        // dim behind the question UI
        float dim = uDimAmt * (0.34 + 0.22 * smoothstep(0.3, 1.0, r));
        col = mix(col, vec3(0.04, 0.05, 0.13), dim / max(a + dim, 1e-4)); a = a + dim * (1.0 - a);
        // white bloom for the escape
        col = mix(col, uWhiteColor, uWhiteAmt / max(a + uWhiteAmt, 1e-4)); a = a + uWhiteAmt * (1.0 - a);
        // full fade used for reduced-motion cuts
        col = mix(col, vec3(0.04, 0.05, 0.12), uFade); a = a + uFade * (1.0 - a);
        gl_FragColor = vec4(col, a);
      }`}),i=new Et(new Oi(1,1),t);return i.frustumCulled=!1,i.renderOrder=100,{mesh:i,uniforms:e}}var Bx=ut(()=>{hr();Fr()});var Vx={};Js(Vx,{createWorld:()=>FR});function NR(){let e=typeof navigator<"u"?navigator:{},t=e.hardwareConcurrency||4,i=e.deviceMemory||4,r=typeof screen<"u"&&Math.min(screen.width,screen.height)||800,a=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,n=r<560||a;return{tier:t<=4||i<=3||n&&t<=6?"low":"high",small:n}}async function FR(e,{mode:t="home",reducedMotion:i=!1,tier:r}={}){if(!e)return null;let a=NR(),n=r||a.tier,s=typeof devicePixelRatio=="number"&&devicePixelRatio||1,o=a.small?1.5:2,l=Math.min(s,o),c;try{c=new rl({canvas:e,antialias:l<1.5&&n==="high",powerPreference:"high-performance",alpha:!1,stencil:!1})}catch{return null}if(!c.capabilities||!c.getContext())return null;c.outputColorSpace=Fa,c.setPixelRatio(l);let u={uTime:{value:0},uFogColor:{value:new Q},uFogNear:{value:50},uFogFar:{value:500},uLight:{value:1},uGlow:{value:new Q},uGround:{value:new Q},uFlash:{value:0},uPointer:{value:new R(0,-999,0)},uPointerOn:{value:0},uPointSize:{value:1.3},uPixelScale:{value:800},uRed:{value:kx.clone()},uWhite:{value:new Q("#EEF0F6")},uDimLights:{value:1},uFlood:{value:new R},uFloodOn:{value:0}},h=new Cs;h.fog=new Du(0,50,500);let d=new mi(50,1,.8,4e3),p=wx(u);p.objects.forEach(D=>h.add(D)),t==="home"&&(p.billboard.visible=!1);let m=Tx(p.lights,u);h.add(m);let y=wf(Rx(),u,{seed:11,jam:1,mirror:!0}),g=wf(Cx(p.streets),u,{seed:23});h.add(y.points,y.mirror,g.points);let v=Ox(u);h.add(v.mesh);let x=zx();h.add(x.mesh);let _=Ux(u);h.add(_.head,_.beam,_.ribbon,_.sign,_.flood,_.sparks,_.pylons);let M=n==="low"?.65:1,S=1,w=()=>{y.setFraction(M),g.setFraction(M)};w();let f={mode:t,target:0,camP:0,playerP:0,shownStop:0,pointerNdc:null,pointerOn:0,pointerHit:new R,parallax:new re,parTarget:new re,dim:0,dimTarget:0,escape:0,rise:0,red:0,flood:0,brake:0,sideCurve:null,sideT:0,segments:0,ribbonV:0,paused:!1,disposed:!1,lost:!1,flashAt:3,flashT:-1,driving:0,fovKick:0,baseFov:50,burst:-1,pylons:0},b=[],A=zs(),P=new R,L=new R,U=new R,I=new R,z=new R(0,0,-1),F=[],J=new Jp,H=new Wr(new R(0,1,0),0),ie={calls:0,triangles:0,points:0},j=D=>{F.length=0;for(let W=0;W<=16;W+=.5)F.push(zi(D+W).add(new R(0,.9,0)))};j(eh[0]);let Y=0,fe=!1,Ee=0,K=0,le=0,Te=!0;function Re(D,W,ee=IR){return new Promise(oe=>{b.push({t:0,duration:Math.max(1,D),fn:W,ease:ee,resolve:oe}),ge()})}let me=D=>Re(D,()=>{},W=>W);function V(D){for(let W=b.length-1;W>=0;W--){let ee=b[W];ee.t+=D*1e3;let oe=ml(ee.t/ee.duration);ee.fn(ee.ease(oe),oe),oe>=1&&(b.splice(W,1),ee.resolve())}}async function qe(D){let W=x.uniforms.uFade.value;await Re(140,ee=>{x.uniforms.uFade.value=W+(1-W)*ee}),D(),await Re(220,ee=>{x.uniforms.uFade.value=1-ee})}function ct(D,W,ee){let oe=Qr(D);return xi.getPoint(oe,W),xi.getTangent(oe,ee),W}function Ge(D,W){let ee=Qr(D),oe=xi.getPoint(ee),ae=xi.getTangent(ee).setY(0).normalize();return oe.add(new R(-ae.z,0,ae.x).multiplyScalar(W))}function Ct(D,W,ee,oe="side"){let ae=Da(D),De=Da(W),Ie=zi(ae),nt=zi(De),Tt=(ae+De)/2,Bt=Tt<Ht.z0+20&&Tt>Ht.z1-20;if(oe==="close"){let Ut=[Ie.clone()],Ri=[.025,.05,.09,.16,.3,.45,.6,.75,.86,.91,.95,.975],Fi=[.25,.65,1,1,1,1,1,1,1,1,.55,.2];return Ri.forEach((Bi,hi)=>{let pr=ae+(De-ae)*Bi,xa=Bt?6.6:Os(pr)+1.7;Ut.push(Ge(pr,xa*Fi[hi]))}),Ut.push(nt.clone()),new Zr(Ut,!1,"centripetal")}let kt=P.subVectors(nt,Ie).setY(0).normalize().clone(),$e=new R(-kt.z,0,kt.x).multiplyScalar(ee),at=Ie.distanceTo(nt),At=Ie.y>5||nt.y>5,yt=Bt?4.2:Math.min(At?12:20,at*.16),Ft=Ut=>new R().lerpVectors(Ie,nt,Ut),_t;if(oe==="alley"){let Ut=Bt?4.2:yt*1.05,Ri=Bt?1.6:Ut*.42;_t=[Ie.clone(),Ft(.04).addScaledVector($e,Ut*.2),Ft(.11).addScaledVector($e,Ut*.8)],[.2,.31,.42,.53,.64,.75,.84].forEach((Bi,hi)=>_t.push(Ft(Bi).addScaledVector($e,Ut+(hi%2?-Ri:Ri)))),_t.push(Ft(.92).addScaledVector($e,Ut*.7),Ft(.97).addScaledVector($e,Ut*.15),nt.clone());for(let Bi of _t)Bi.y=zi(Bi.z).y}else if(oe==="secret"){let Ut=Bt?5.5:Math.min(30,Math.max(18,at*.11)),Ri=Bt?3.5:yt*.7,Fi=(hi,pr,xa)=>{let Gt=ml((xa-hi)/(pr-hi));return Gt*Gt*(3-2*Gt)};_t=[0,.03,.08,.15,.24,.34,.45,.56,.66,.75,.83,.9,.95,.98,1].map(hi=>{let pr=hi===0?Ie.clone():hi===1?nt.clone():Ft(hi).addScaledVector($e,Ri*Math.sin(Math.PI*hi));return pr.y=zi(pr.z).y+Ut*Fi(0,.2,hi)*(1-Fi(.32,1,hi)),pr})}else{_t=[Ie.clone(),Ft(.04).addScaledVector($e,yt*.15),Ft(.12).addScaledVector($e,yt*.85),Ft(.5).addScaledVector($e,yt),Ft(.88).addScaledVector($e,yt*.85),Ft(.96).addScaledVector($e,yt*.15),nt.clone()];for(let Ut of _t)Ut.y=zi(Ut.z).y}return new Zr(_t,!1,"centripetal")}function pe(D,W,ee="side"){let oe=_.rPosAttr.array,ae=_.rUVAttr.array,De=_.rKindAttr.array,Ie=new R,nt=new R,Tt=new R,Bt=f.ribbonV,kt=null,$e=(mh[ee]||mh.side).half,at=Fx[ee]??0;for(let yt=0;yt<on;yt++){let Ft=yt/(on-1);D.getPointAt(Ft,Ie),D.getTangentAt(Ft,nt),Tt.set(-nt.z,0,nt.x).normalize(),kt&&(Bt+=Ie.distanceTo(kt)),kt=Ie.clone();let _t=(W*on+yt)*2;oe.set([Ie.x-Tt.x*$e,Ie.y+.32,Ie.z-Tt.z*$e],_t*3),oe.set([Ie.x+Tt.x*$e,Ie.y+.32,Ie.z+Tt.z*$e],(_t+1)*3),ae.set([-1,Bt,1,Bt],_t*2),De[_t]=De[_t+1]=at}let At=f.ribbonV;return f.ribbonV=Bt,_.rPosAttr.needsUpdate=!0,_.rUVAttr.needsUpdate=!0,_.rKindAttr.needsUpdate=!0,{startV:At,endV:Bt}}function xe(D,W){let ee=_.yPosAttr.array,oe=_.yInfoAttr.array,ae=new R,De=new R,Ie=11;for(let nt=1;nt<=Ie;nt++){let Tt=nt/(Ie+1);D.getPointAt(Tt,ae),D.getTangentAt(Tt,De);let Bt=zi(ae.z).y;if(ae.y-Bt<3)continue;let kt=new R(-De.z,0,De.x).normalize().multiplyScalar(.55),$e=f.pylons%Xs;f.pylons++;let at=ae.y+.1,At=Bt,yt=W.startV+(W.endV-W.startV)*Tt;ee.set([ae.x-kt.x,At,ae.z-kt.z,ae.x+kt.x,At,ae.z+kt.z,ae.x-kt.x,at,ae.z-kt.z,ae.x+kt.x,at,ae.z+kt.z],$e*12),oe.set([0,yt,0,yt,1,yt,1,yt],$e*8)}_.yPosAttr.needsUpdate=_.yInfoAttr.needsUpdate=!0,_.yGeo.setDrawRange(0,Math.min(f.pylons,Xs)*6),_.pylons.visible=f.pylons>0}let ne=ga(4242);function _e(D,W,ee){let oe=_.sPosAttr.array,ae=_.sVelAttr.array,De=_.sInfoAttr.array,Ie=new R,nt=ne,Tt=W/1e3,Bt=80,kt=40;for(let $e=0;$e<qs;$e++){let at,At,yt,Ft;$e<Bt?(at=nt.range(0,.06),At=nt.range(0,.1),yt=nt.range(5,15),Ft=7):$e<qs-kt?(at=nt.range(.04,.97),At=ee(at)*Tt+nt.range(-.03,.05),yt=nt.range(1.5,5),Ft=1.5):(at=nt.range(.95,1),At=Tt*nt.range(.95,1.08),yt=nt.range(4,11),Ft=5),D.getPointAt(Math.min(1,Math.max(0,at)),Ie);let _t=nt.range(0,Math.PI*2),Ut=Math.acos(nt.range(-1,1));oe.set([Ie.x+nt.range(-1,1),Ie.y+.9+nt.range(-.6,.6),Ie.z+nt.range(-1,1)],$e*3),ae.set([Math.sin(Ut)*Math.cos(_t)*yt,Math.cos(Ut)*yt*.6+Ft,Math.sin(Ut)*Math.sin(_t)*yt],$e*3),De.set([Math.max(0,At),nt.range(.55,1.15),nt.next()],$e*3)}_.sPosAttr.needsUpdate=_.sVelAttr.needsUpdate=_.sInfoAttr.needsUpdate=!0}let Ce=(on-1)*6,Ve=0,je=0;function it(D=!1){let W=Math.max(1,e.clientWidth||e.width),ee=Math.max(1,e.clientHeight||e.height);!D&&W===Ve&&je>0&&Math.abs(ee-je)<120||(Ve=W,je=ee,c.setPixelRatio(l),c.setSize(W,ee,!1),d.aspect=W/ee,f.baseFov=d.aspect<.8?64:d.aspect<1.25?56:48,d.fov=f.baseFov+f.fovKick,d.updateProjectionMatrix(),u.uPixelScale.value=ee*l/(2*Math.tan(Mr.degToRad(d.fov)/2)),x.uniforms.uAspect.value=d.aspect,ge())}let ot=typeof ResizeObserver=="function"?new ResizeObserver(()=>it()):null;ot?ot.observe(e):addEventListener("resize",()=>it()),it(!0);let mt=0,O=0,qt=r?2:0,st=!r;function Kt(){qt++,n="low",l=Math.max(qt>=2?.75:1,l*.75),M=qt>=2?.4:.6,S=qt>=2?.75:.85,w(),it(!0)}function ge(){Te=!0,!fe&&!f.paused&&!f.disposed&&!f.lost&&!document.hidden&&Nt()}function Nt(){fe||(fe=!0,Ee=performance.now(),Y=requestAnimationFrame(q))}function et(){fe=!1,cancelAnimationFrame(Y)}function rt(D){le+=D,V(D);let ee=(i?0:1)*(1-f.dim*.65);u.uTime.value+=D*ee,f.mode==="home"&&!i&&!f.sideCurve&&f.driving===0&&(f.camP=vl(f.camP,f.target,3.2,D),Math.abs(f.camP-f.target)<1e-5&&(f.camP=f.target),f.playerP=f.camP),f.pointerOn=vl(f.pointerOn,f.pointerNdc?1:0,5,D),f.parTarget.set(f.pointerNdc&&!i?f.pointerNdc.x:0,f.pointerNdc&&!i?f.pointerNdc.y:0),f.parallax.x=vl(f.parallax.x,f.parTarget.x,2.2,D),f.parallax.y=vl(f.parallax.y,f.parTarget.y,2.2,D),f.dim=vl(f.dim,f.dimTarget,4,D),Ey(A,f.camP),f.escape>0&&ea(A,A,th,f.escape),u.uFogColor.value.copy(A.fog),u.uFogNear.value=A.fogNear*S,u.uFogFar.value=A.fogFar*S,u.uLight.value=A.light,u.uGlow.value.copy(A.glow),u.uGround.value.copy(A.ground),h.fog.color.copy(A.fog),h.fog.near=u.uFogNear.value,h.fog.far=u.uFogFar.value,v.uniforms.uSkyTop.value.copy(A.skyTop),v.uniforms.uSkyMid.value.copy(A.skyMid),v.uniforms.uHorizon.value.copy(A.horizon),v.uniforms.uStars.value=A.stars,v.uniforms.uSun.value=A.sun,c.setClearColor(A.fog,1);let oe=0;if(A.storm>.02&&!i&&(f.flashT<0&&le>f.flashAt&&(f.flashT=0),f.flashT>=0)){f.flashT+=D;let $e=f.flashT,at=At=>At<0?0:At<.06?At/.06:Math.exp(-(At-.06)*10);oe=(at($e)*.8+at($e-.24)*.55)*A.storm,$e>1.2&&(f.flashT=-1,f.flashAt=le+3.5+le*7.31%1*5)}u.uFlash.value=oe*.75;let ae=rf(f.camP);ef.getPoint(ae,L),My.getPoint(ae,U),L.y+=f.rise,U.y+=f.rise*.55;let De=P.subVectors(U,L).normalize(),Ie=new R().crossVectors(De,Ef).normalize(),Tt=L.z<Ht.z0+10&&L.z>Ht.z1&&L.y<zi(L.z).y+14?.35:1;L.addScaledVector(Ie,f.parallax.x*1.6*Tt).addScaledVector(Ef,f.parallax.y*.9*Tt),d.position.copy(L),d.lookAt(U);{let $e=f.baseFov+f.fovKick;Math.abs(d.fov-$e)>.001&&(d.fov=$e,d.updateProjectionMatrix(),u.uPixelScale.value=je*l/(2*Math.tan(Mr.degToRad($e)/2)))}_.sparkUniforms.uBurst.value=f.burst,_.sparks.visible=f.burst>=0,v.mesh.position.copy(L);let Bt=new R;f.sideCurve?(f.sideCurve.getPointAt(f.sideT,I),f.sideCurve.getTangentAt(f.sideT,Bt)):ct(Da(f.playerP)-f.escape*70,I,Bt),z.lerp(Bt,1-Math.exp(-12*D)).normalize(),z.lengthSq()<.5&&z.copy(Bt),I.y+=.9,I.addScaledVector(z,-f.brake*1.6);let kt=F[0];(!kt||kt.distanceTo(I)>.3)&&(F.unshift(I.clone()),F.length>90&&F.pop()),Xt();{let $e=z,at=new R().crossVectors($e,Ef).normalize(),At=new R().crossVectors(at,$e).normalize(),yt=24,Ft=11,_t=_.beam.matrix,Ut=I.clone().addScaledVector(At,-.75).addScaledVector($e,.6);_t.set(at.x*Ft,At.x,-$e.x*yt,Ut.x,at.y*Ft,At.y,-$e.y*yt,Ut.y,at.z*Ft,At.z,-$e.z*yt,Ut.z,0,0,0,1),_.beam.matrixWorldNeedsUpdate=!0,_.floodUniforms.uCenter.value.copy(I).addScaledVector(At,-.9),_.floodUniforms.uFwd.value.copy($e),_.floodUniforms.uSide.value.copy(at)}u.uFlood.value.copy(I),u.uFloodOn.value=f.flood,_.floodUniforms.uFloodAmt.value=f.flood,_.flood.visible=f.flood>.001,x.uniforms.uRedAmt.value=f.red,x.uniforms.uDimAmt.value=f.dim,u.uDimLights.value=1-f.dim*.3;{let $e=I.distanceTo(L),at=Math.max(3,$e*.075)*(f.signPop||0);_.sign.scale.setScalar(Math.max(.001,at)),_.sign.position.copy(I).add(new R(0,1.5+at*.6,0))}if(f.pointerNdc){H.constant=-(I.y-.9),J.setFromCamera(f.pointerNdc,d);let $e=J.ray.intersectPlane(H,P);$e&&$e.distanceTo(L)<700&&(u.uPointer.value.y<-900&&u.uPointer.value.copy($e),u.uPointer.value.lerp($e,1-Math.exp(-10*D)))}u.uPointerOn.value=f.pointerOn}function Xt(){let D=_.posAttr.array;D[0]=I.x,D[1]=I.y,D[2]=I.z;let W=.85,ee=0,oe=0,ae=new R;for(let De=1;De<=14;De++){let Ie=De*W;for(;ee<F.length-1;){let nt=ee===0?I:F[ee],Tt=F[ee+1],Bt=nt.distanceTo(Tt);if(oe+Bt>=Ie){ae.lerpVectors(nt,Tt,(Ie-oe)/(Bt||1));break}oe+=Bt,ee++}ee>=F.length-1&&ae.copy(F[F.length-1]||I),D[De*3]=ae.x,D[De*3+1]=ae.y,D[De*3+2]=ae.z}_.posAttr.needsUpdate=!0}function C(){return!!(b.length||f.mode==="home"&&Math.abs(f.camP-f.target)>1e-5&&!i||Math.abs(f.pointerOn-(f.pointerNdc?1:0))>.002||Math.abs(f.parallax.x-f.parTarget.x)>.002||Math.abs(f.parallax.y-f.parTarget.y)>.002||Math.abs(f.dim-f.dimTarget)>.002||f.flashT>=0)}function E(){c.render(h,d);let D=c.info.render;ie={calls:D.calls,triangles:D.triangles,points:D.points}}function q(D){if(!fe)return;Y=requestAnimationFrame(q);let W=Math.min(100,D-Ee);Ee=D;let ee=W/1e3;rt(ee);let oe=C()||Te||st;if(oe||!i&&D-K>=32){if(E(),K=D,Te=!1,st&&(mt++,mt>8&&(O+=W),mt>=68)){let ae=O/(mt-8);mt=0,O=0,ae>20&&qt<2?Kt():st=!1,qt>=2&&(st=!1)}}else i&&!oe&&et()}let ce=()=>{document.hidden?et():ge()};document.addEventListener("visibilitychange",ce);let te=D=>{D.preventDefault(),f.lost=!0,et()},Pe=()=>{f.lost=!1,it(!0),ge()};e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Pe,!1);let Le=D=>Math.round(ml(D)*5);function k(){f.pylons=0,_.pylons.visible=!1,f.segments=0,f.ribbonV=0,f.burst=-1,_.rGeo.setDrawRange(0,0),_.ribbonUniforms.uTip.value=0}async function ue(D,{instant:W=!1}={}){let ee=Math.min(5,Math.max(0,Math.round(D)))/5;ee<1&&(f.escape>0||f.flood>0)&&(Object.assign(f,{escape:0,rise:0,red:0,flood:0}),_.headUniforms.uColor.value.copy(_.amber),_.headUniforms.uBoost.value=1,_.ribbonUniforms.uRibbonGlow.value=1);let oe=ee<f.camP-1e-4;if(W){oe&&k(),f.camP=f.playerP=f.target=ee,f.shownStop=Math.round(ee*5),j(Da(ee)),ge();return}if(i&&!oe){await qe(()=>{f.camP=f.playerP=f.target=ee,f.shownStop=Math.round(ee*5),j(Da(ee))});return}if(oe&&!W){let nt=x.uniforms.uFade.value;await Re(i?140:200,Tt=>{x.uniforms.uFade.value=nt+(1-nt)*Tt}),k(),Object.assign(f,{camP:ee,playerP:ee,target:ee,sideCurve:null,rise:0,fovKick:0,brake:0}),f.shownStop=Math.round(ee*5),j(Da(ee)),z.set(0,0,-1),await Re(i?220:320,Tt=>{x.uniforms.uFade.value=1-Tt},gl);return}let ae=f.camP,De=f.playerP,Ie=Math.abs(ee-ae)*5;Ie<1e-4&&Math.abs(ee-De)<1e-4||(f.target=ee,f.driving++,await Re(Math.min(3600,1100+Ie*800),nt=>{f.camP=ae+(ee-ae)*nt,f.playerP=De+(ee-De)*nt}),f.driving--)}async function Ae(D="side"){mh[D]||(D="side");let W=mh[D],ee=f.playerP,oe=Math.min(1,ee+.1);if(oe-ee<1e-4){Ye();return}let ae=f.segments%fl,De=Ct(ee,oe,f.segments%2===0?1:-1,D),Ie=pe(De,ae,D);f.segments++,_.rGeo.setDrawRange(0,Math.min(f.segments,fl)*Ce);let nt=at=>{_.ribbonUniforms.uTip.value=Ie.startV+(Ie.endV-Ie.startV)*at};nt(0);let Tt=f.camP;if(i){nt(1),await qe(()=>{f.camP=f.playerP=f.target=oe,j(Da(oe))});return}let Bt=at=>at<1?1-Math.pow(1-at,2.2):1,kt=at=>1-Math.pow(1-Math.min(1,at),1/2.2);f.sideCurve=De,f.sideT=0,f.target=oe;let $e=_.headUniforms;if(D==="close")Re(W.glide*.7,(at,At)=>{let yt=Math.sin(Math.PI*Math.min(1,At/.75));f.fovKick=7*yt*(At<.75?1:0),$e.uBoost.value=1+.6*yt*(At<.75?1:0)},at=>at).then(()=>{f.fovKick=0,$e.uBoost.value=1});else if(D==="alley")Re(W.build+200,(at,At)=>{$e.uBoost.value=1-.3*Math.sin(Math.PI*At)},at=>at).then(()=>{$e.uBoost.value=1});else if(D==="secret"){let at=De.points.reduce((yt,Ft)=>Math.max(yt,Ft.y),-1e9)-Math.max(De.points[0].y,De.points[De.points.length-1].y);_e(De,W.build,kt),xe(De,Ie),f.burst=0,x.uniforms.uWhiteColor.value.copy(Hx);let At=W.glide+500;Re(At,(yt,Ft)=>{let _t=Ft*At;f.burst=_t/1e3;let Ut=_t<90?_t/90:Math.exp(-(_t-90)/220);x.uniforms.uWhiteAmt.value=.22*Ut,f.rise=at*.65*Math.pow(Math.sin(Math.PI*Math.min(1,_t/W.glide)),.8);let Ri=_t<W.build?1:Math.max(0,1-(_t-W.build)/400);$e.uColor.value.copy(_.amber).lerp(Hx,Ri*.85),$e.uBoost.value=1+.8*Ri},yt=>yt).then(()=>{f.burst=-1,f.rise=0,x.uniforms.uWhiteAmt.value=0,x.uniforms.uWhiteColor.value.copy(Gx),$e.uColor.value.copy(_.amber),$e.uBoost.value=1})}f.driving++,Re(W.glide,at=>{f.camP=Tt+(oe-Tt)*at}).then(()=>{f.driving--}),await Re(W.build,at=>{f.sideT=at,nt(at)},Bt),f.playerP=oe,f.sideCurve=null}function Ye(){_.sign.visible=!0;let D=_.sign.material;return Re(300,(W,ee)=>{f.brake=Math.sin(Math.PI*ee)*(i?0:1),_.headUniforms.uBoost.value=1-.45*Math.sin(Math.PI*ee)},W=>W),Re(i?900:760,(W,ee)=>{let oe=ee<.2?gl(ee/.2)*1.12:ee<.3?1.12-.12*(ee-.2)/.1:1;f.signPop=i?1:oe,D.opacity=ee<.7?Math.min(1,ee/.1):1-(ee-.7)/.3},W=>W).then(()=>{_.sign.visible=!1,f.brake=0})}async function N(){let D=i?300:900,W=_.amber.clone(),ee=u.uRed.value.clone();i||Re(2600,oe=>{f.rise=16*oe},gl),await Re(D,oe=>{f.flood=oe,f.red=.9*oe,_.headUniforms.uColor.value.copy(W).lerp(ee,oe),_.headUniforms.uBoost.value=1-.35*oe},gl)}function de(D=700){let W=f.red,ee=f.flood,oe=f.rise,ae=f.escape,De=_.headUniforms.uColor.value.clone();return Re(i?1:D,Ie=>{f.red=W*(1-Ie),f.flood=ee*(1-Ie),f.rise=oe*(1-Ie),f.escape=ae*(1-Ie),_.headUniforms.uColor.value.copy(De).lerp(_.amber,Ie),_.headUniforms.uBoost.value=1},gl)}function se(){return _.sign.visible=!1,i?Re(240,(D,W)=>{_.headUniforms.uBoost.value=1-.5*Math.sin(Math.PI*W)},D=>D).then(()=>{_.headUniforms.uBoost.value=1}):Re(700,(D,W)=>{let ee=W<.18?W/.18:Math.exp(-(W-.18)*6);f.brake=2.2*ee,f.fovKick=-5*ee+2.5*Math.sin(W*40)*Math.exp(-W*6),x.uniforms.uWhiteAmt.value=W<.22?.16*Math.sin(Math.PI*W/.22):0,_.headUniforms.uBoost.value=1-.6*ee+(W>.3&&W<.42?-.3:0)},D=>D).then(()=>{f.brake=0,f.fovKick=0,x.uniforms.uWhiteAmt.value=0,_.headUniforms.uBoost.value=1})}async function Me(){if((f.camP<.999||f.playerP<.999)&&await ue(5),i){await Re(600,D=>{f.escape=D,_.headUniforms.uBoost.value=1+.6*D});return}await Re(2600,(D,W)=>{f.escape=D,f.rise=24*D,_.headUniforms.uBoost.value=1+.7*D,_.ribbonUniforms.uRibbonGlow.value=1+.5*D,x.uniforms.uWhiteAmt.value=.28*Math.sin(Math.PI*ml(W/.55))*(W<.55?1:0)}),x.uniforms.uWhiteAmt.value=0}function ke(){b.length=0,Object.assign(f,{driving:0,escape:0,rise:0,red:0,flood:0,brake:0,sideCurve:null,segments:0,ribbonV:0,camP:0,playerP:0,target:0,fovKick:0,burst:-1}),_.rGeo.setDrawRange(0,0),_.ribbonUniforms.uTip.value=0,f.pylons=0,_.pylons.visible=!1,_.headUniforms.uColor.value.copy(_.amber),x.uniforms.uWhiteColor.value.copy(Gx),_.headUniforms.uBoost.value=1,_.ribbonUniforms.uRibbonGlow.value=1,x.uniforms.uFade.value=0,x.uniforms.uWhiteAmt.value=0,_.sign.visible=!1,j(eh[0]),ge()}let Fe={get tier(){return n},get mode(){return f.mode},districts:_y.slice(),setScroll(D){let W=ml(Number(D)||0);if(i){f.target=W;let ee=Le(W);ee!==f.shownStop&&(f.shownStop=ee,qe(()=>{f.camP=f.playerP=ee/5,j(Da(ee/5))}));return}f.target=W,ge()},setPointer(D,W){D==null||W===null||W===void 0?f.pointerNdc=null:f.pointerNdc=new re(Math.max(-1,Math.min(1,D)),Math.max(-1,Math.min(1,W))),ge()},goToDistrict:ue,takeSideStreet:Ae,deadEnd:Ye,crash:se,recover:de,gridlock:N,escape:Me,reset:ke,setDim(D){f.dimTarget=D?1:0,ge()},setHeadColor(D){try{_.amber.set(D),_.headUniforms.uColor.value.copy(_.amber),ge()}catch{}},setPaused(D){f.paused=!!D,f.paused?et():ge()},setColorblind(D){let W=D?LR:kx;u.uRed.value.copy(W),x.uniforms.uRedColor.value.copy(W),ge()},stats(){return{...ie,tier:n,pixelRatio:l,trafficFraction:M,buildings:p.buildingCount,trafficPoints:y.count+g.count}},dispose(){f.disposed=!0,et(),document.removeEventListener("visibilitychange",ce),e.removeEventListener("webglcontextlost",te),e.removeEventListener("webglcontextrestored",Pe),ot&&ot.disconnect(),h.traverse(D=>{if(D.geometry&&D.geometry.dispose(),D.material){let W=D.material;for(let ee of Object.keys(W.uniforms||{})){let oe=W.uniforms[ee].value;oe&&oe.isTexture&&oe.dispose()}W.map&&W.map.dispose(),W.dispose()}}),[...p.textures,...y.textures,...g.textures,..._.textures].forEach(D=>D.dispose()),c.dispose()}};return t==="game"&&Fe.goToDistrict(0,{instant:!0}),Nt(),Fe}var kx,LR,Ef,Hx,Gx,mh,ml,IR,gl,vl,Wx=ut(()=>{hr();Fr();nl();Sx();Ax();Px();Dx();Bs();Bx();kx=new Q("#E5323F"),LR=new Q("#F07A1A"),Ef=new R(0,1,0),Hx=new Q("#C9B8FF"),Gx=new Q(1,.93,.8),mh={close:{half:1.05,build:380,glide:820},side:{half:1.25,build:620,glide:1150},alley:{half:.72,build:1e3,glide:1500},secret:{half:1.7,build:950,glide:1500}},ml=e=>Math.min(1,Math.max(0,e)),IR=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,gl=e=>1-Math.pow(1-e,3),vl=(e,t,i,r)=>e+(t-e)*(1-Math.exp(-i*r))});async function zR(e,t){let i=document.createElement("canvas");i.className="tour__city",e.prepend(i);try{let{createWorld:r}=await Promise.resolve().then(()=>(Wx(),Vx)),a=await r(i,{mode:"home",reducedMotion:t});if(a)return a}catch(r){console.warn("[detour] the tutorial city could not load",r)}return i.remove(),null}function jx({playHref:e="./play.html",skipHref:t=null}={}){let i=fr();return new Promise(r=>{let a=document.activeElement,n=document.createElement("section");n.className=`tour${i?" is-still":""}`,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Tutorial"),n.innerHTML=`
      <div class="tour__grade" aria-hidden="true"></div>
      <div class="tour__shade" aria-hidden="true"></div>
      <div class="tour__veil is-on" aria-hidden="true"></div>
      <div class="tour__top">
        <ol class="tour__steps" aria-hidden="true">${qn.map(()=>"<li><span></span></li>").join("")}</ol>
        <button class="tour__skip" type="button" data-skip>Skip</button>
      </div>
      <div class="tour__stage" data-stage>
        <article class="tour-card" data-card tabindex="-1" aria-live="polite"></article>
      </div>`,document.body.appendChild(n),document.body.classList.add("is-touring");let s=n.querySelector("[data-card]"),o=[...n.querySelectorAll(".tour__steps li")],l=-1,c=0,u=!1,h=null,d=zR(n,i).then(w=>{if(h=w,n.classList.toggle("has-city",!!w),u){w?.dispose?.();return}w||n.querySelector(".tour__veil").classList.remove("is-on")}),p=w=>new Promise(f=>setTimeout(f,w)),m=0,y=-1;async function g(w){let f=qn[w],b=++m,A=w<y;if(y=w,n.dataset.scene=f.scene,await d,!(!h||b!==m||u)){try{if(h.setDim(!1),A||w===0){let P=n.querySelector(".tour__veil");if(w>0&&!i&&(P.classList.add("is-on"),await p(UR)),b!==m||u)return;h.reset(),h.goToDistrict(f.stop,{instant:!0}),P.classList.remove("is-on")}else{if(await h.recover(),b!==m||u)return;await h.goToDistrict(f.stop)}}catch{}if(!(!f.act||b!==m||u)&&(await p(i?150:DR),!(b!==m||u)))try{f.act==="gridlock"?h.gridlock():f.act==="escape"?h.escape():h.takeSideStreet(f.act)}catch{}}}function v(w){let f=qn[w];s.classList.remove("is-in"),s.offsetWidth,s.innerHTML=`
        ${f.art?`<div class="tour-card__art">${f.art}</div>`:""}
        <h2 class="tour-card__title">${f.title}</h2>
        ${f.text?`<p class="tour-card__text">${f.text}</p>`:""}
        ${f.final?`<div class="tour-card__acts"><a class="btn btn--block" href="${e}" data-play><span>${t?"Play":"Play today's game"}</span></a>
             <button class="link-btn" type="button" data-close>Not now</button></div>`:`<div class="tour-card__nav">
               ${w>0?'<button class="link-btn tour-card__back" type="button" data-back>Back</button>':""}
               <button class="btn tour-card__next" type="button" data-next><span>Next</span></button>
               <span class="tour-card__count">${w+1} of ${qn.length}</span>
             </div>`}`,s.classList.add("is-in"),s.classList.toggle("is-final",!!f.final),n.classList.toggle("is-final",!!f.final),o.forEach((b,A)=>{b.classList.toggle("is-done",A<w),b.classList.toggle("is-now",A===w)}),c=performance.now(),f.final||(s.querySelector("[data-next]").addEventListener("click",b=>{b.stopPropagation(),_(1)}),s.querySelector("[data-back]")?.addEventListener("click",b=>{b.stopPropagation(),_(-1)})),f.final&&(s.querySelector("[data-close]").addEventListener("click",b=>{b.stopPropagation(),M()}),s.querySelector("[data-play]").addEventListener("click",b=>b.stopPropagation()),s.querySelector("[data-play]").focus({preventScroll:!0}))}function x(w){u||w<0||w>=qn.length||(l=w,v(w),g(w))}function _(w){performance.now()-c<OR||w>0&&qn[l]?.final||x(l+w)}function M(){u||(u=!0,m++,removeEventListener("keydown",S,!0),n.classList.add("is-out"),document.body.classList.remove("is-touring"),setTimeout(()=>{n.remove(),h?.dispose?.()},i?0:260),a&&a.focus&&a.focus({preventScroll:!0}),r())}function S(w){if(w.key==="Escape"){w.preventDefault(),M();return}if((w.key===" "||w.key==="ArrowRight"||w.key==="ArrowLeft")&&!qn[l]?.final){if(w.target.closest&&w.target.closest("button, a"))return;w.preventDefault(),_(w.key==="ArrowLeft"?-1:1)}if(w.key==="Tab"){let f=[...n.querySelectorAll("button, a, [data-card]")];if(!f.length)return;let b=f[0],A=f[f.length-1];w.shiftKey&&document.activeElement===b?(w.preventDefault(),A.focus()):!w.shiftKey&&document.activeElement===A&&(w.preventDefault(),b.focus())}}addEventListener("keydown",S,!0),n.querySelector("[data-skip]").addEventListener("click",w=>{if(w.stopPropagation(),t){self.GO(t);return}M()}),x(0),s.focus({preventScroll:!0})})}var gh,Tf,qn,UR,DR,OR,qx=ut(()=>{Ha();io();gh=(e,t,i)=>`<span class="sign sign--${e}"><span class="sign__word">${t}</span>${i?`<span class="sign__note">${i}</span>`:""}</span>`,Tf=(e,t)=>`<span class="sign__road road--${e}"><span class="road-ico">${Mm[e]}</span>${t}</span>`,qn=[{stop:0,scene:"crowd",act:null,title:"Everyone gets the same question.",art:'<div class="tour-q">Name a pizza topping</div>'},{stop:1,scene:"side",act:"side",title:"Give an answer other people gave.",art:gh("safe","Pineapple",Tf("side","Safe"))},{stop:2,scene:"gridlock",act:"gridlock",title:"Say a top 3 answer and you're out.",art:gh("banned","#1 Pepperoni","Top 3 answer")},{stop:3,scene:"close",act:"close",title:"Answers just outside the top 3 earn a star.",art:gh("safe","Ham",Tf("close","You get a star"))},{stop:4,scene:"secret",act:"secret",title:"A few rare answers open a secret road.",art:gh("safe tour-secret","Haggis",Tf("secret","You get a gold star"))},{stop:5,scene:"dawn",act:"escape",title:"You get 10 questions, with a timer on each.",text:"New questions every day.",final:!0}],UR=260,DR=250,OR=450});function Af(e,t,{once:i=!1,reduced:r=!1,onStep:a=()=>{},onEnd:n=()=>{}}={}){let s=0,{steps:o}=t;if(r&&!i)return e.dataset.step=String(Math.min(1,o.length-1)),()=>{};let l=c=>{e.dataset.step=String(c),a(c,o[c]);let u=i?o[c].ms+1300:o[c].ms;s=setTimeout(()=>{c+1<o.length?l(c+1):i?n():l(0)},u)};return l(0),()=>clearTimeout(s)}var vh,yh,BR,Xx,kR,$x,Rf=ut(()=>{io();vh=(e,t,i="")=>`<span class="sc-sign sc-sign--${e} ${i}">${t}</span>`,yh=e=>`<p class="sc-ask">${e}</p>`,BR=e=>`<span class="sc-stars">${e}${Vh(mr.star,14)}</span>`,Xx='<span class="sc-truck"><i></i><i></i><b></b></span>',kR={exit:()=>`${yh("Name a pizza topping")}
    <div class="sc-four">${vh("plain","Olives","is-pick")}${vh("plain","Pepperoni","is-bad")}${vh("plain","Sweetcorn")}${vh("plain","Cheese")}</div>
    <div class="sc-choice"><span class="sc-exit">Stop<b>Keep ${BR(6)}</b></span><span class="sc-on">Next question</span></div>
    <p class="sc-gone">You lose</p>`,endless:()=>'<p class="sc-count"><b>12</b><b>13</b><b>14</b><b>15</b></p><p class="sc-small">in a row</p><span class="sc-lane"></span>',satnav:()=>`<div class="sc-nav"><span class="sc-nav__arrow"></span>
      <p class="sc-say sc-say--a">Say olives.</p><p class="sc-say sc-say--b">Told you.</p><p class="sc-say sc-say--c">Say pepperoni.</p><p class="sc-say sc-say--d">I lied.</p></div>`,mirror:()=>`<div class="sc-mirror"><span class="sc-mirror__road"></span>${Xx}</div><span class="sc-timer">Timer</span><span class="sc-fuel"><i></i></span>`,flat:()=>`${yh("Name an animal")}
    <p class="sc-lost"><span>A</span><span>E</span><span>T</span></p>
    <p class="sc-word sc-word--a"><i>c</i><i class="x">a</i><i class="x">t</i></p><p class="sc-word sc-word--b"><i>d</i><i>o</i><i>g</i></p>`,rush:()=>'<ol class="sc-top"><li>Pepperoni</li><li>Cheese</li><li>Mushroom</li><li>Ham</li><li>Sausage</li></ol><span class="sc-fuel"><i></i></span>',beyond:()=>'<span class="sc-sky sc-sky--a"></span><span class="sc-sky sc-sky--b"></span><span class="sc-sky sc-sky--c"></span><span class="sc-orb"></span><span class="sc-dune"></span><span class="sc-road"></span>',past:()=>'<div class="sc-days"><span>Yesterday</span><span>Two days ago</span><span>Three days ago</span></div>',same:()=>`${yh("Name a pizza topping")}
    <div class="sc-pair"><span class="sc-card"><em>You</em><b class="q">?</b><b class="m">Olives</b><b class="n">Olives</b></span><span class="sc-card"><em>Friend</em><b class="q">?</b><b class="m">Olives</b><b class="n">Ham</b></span></div>`,trap:()=>`${yh("Name a pizza topping")}
    <p class="sc-trap"><em>Trap</em><b>mushroom</b></p><p class="sc-type"><span>mushroom</span></p>${Xx}`},$x=e=>`<div class="scene scene--${e}" data-step="0" aria-hidden="true">${kR[e]()}</div>`});function Yx(e,{list:t,names:i}){let r=fr(),a=[],n=[],s=-1,o=()=>{},l=0,c=0,u=0,h=!1;e.classList.toggle("is-flat",r);let d=()=>$s((scrollY-e.offsetTop)/Math.max(1,e.offsetHeight-innerHeight))*(a.length-1);function p(v){v!==s&&(s=v,o(),a.forEach((x,_)=>{x.inert=!r&&_!==v,x.classList.toggle("is-front",_===v)}),[...i.children].forEach((x,_)=>x.firstChild.setAttribute("aria-current",String(_===v))),e.style.setProperty("--th",n[v].soft),o=h?Af(a[v].querySelector(".scene"),n[v],{reduced:r}):()=>{})}function m(v){let x=innerWidth>=860,_=HR(v);a.forEach((M,S)=>{let w=S-_,f=M.style;if(w>=0)f.transform=`translate3d(${(w*(x?74:0)).toFixed(1)}px, ${(w*(x?-58:-44)).toFixed(1)}px, ${(w*-330).toFixed(1)}px)`,f.opacity=$s(3.4-w).toFixed(3),f.setProperty("--dim",$s(w*.52,0,.8).toFixed(3));else{let b=Math.min(1,-w),A=x||S%2?1:-1;f.transform=`translate3d(${(A*b*(x?90:105)).toFixed(1)}%, ${(b*90).toFixed(1)}px, ${(b*420).toFixed(1)}px) rotateY(${(A*b*-42).toFixed(1)}deg) rotateZ(${(A*b*5).toFixed(1)}deg)`,f.opacity=$s(1.25-b*(x?2:1.5)).toFixed(3),f.setProperty("--dim","0")}f.pointerEvents=S===Math.round(_)?"":"none",f.visibility=w>3.4||w<-.85?"hidden":"",f.zIndex=String(50-S)}),p(Math.round($s(_,0,a.length-1)))}function y(v){c=0;let x=Math.min(.05,(v-u)/1e3||.016);u=v;let _=d()-l;l+=Math.abs(_)<.001?_:_*(1-Math.exp(-x*10)),m(l),_&&g()}let g=()=>{!c&&!r&&a.length&&(c=requestAnimationFrame(y))};return addEventListener("scroll",g,{passive:!0}),addEventListener("resize",g),new IntersectionObserver(v=>{h=v.at(-1).isIntersecting;let x=s;s=-1,h&&a.length?p(Math.max(0,x)):(o(),s=x)}).observe(e),i.addEventListener("click",v=>{let x=v.target.closest("button");if(!x)return;let _=Number(x.dataset.i);scrollTo({top:e.offsetTop+_/Math.max(1,a.length-1)*(e.offsetHeight-innerHeight),behavior:"smooth"})}),(v,x)=>{if(o(),s=-1,n=v,t.innerHTML=v.map(_=>`<li class="dcard">${x(_)}</li>`).join(""),a=[...t.children],i.innerHTML=v.map((_,M)=>`<li><button type="button" data-i="${M}" style="--c:${_.soft}">${_.name}</button></li>`).join(""),e.style.setProperty("--n",v.length),r){a.forEach((_,M)=>Af(_.querySelector(".scene"),n[M],{reduced:r}));return}l=d(),m(l)}}var $s,HR,Jx=ut(()=>{Ha();Rf();$s=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),HR=e=>{let t=Math.floor(e),i=$s((e-t-.24)/.52);return t+i*i*(3-2*i)}});var JR={};function i_(e){let t=e?!!e.daily?.summary:!!ni(()=>Xn.getResult(Mh),null),i=document.getElementById("today-line"),r=`Streak: <strong class="num">${Zx}</strong>`;e?.redemption?.open?(i.innerHTML="You can try today's questions again.",Kx("Try again","./play.html?mode=redemption")):t?(i.innerHTML=`You've played today. ${r}`,Kx("See today's score")):(Hm(Xn)>0||Zx>0)&&(i.innerHTML=`New questions are ready. ${r}`);let a=e?e.supporter:!!ni(()=>Xn.isSupporter(),!1);jR({today:e?.today??Mh,supporter:a}),a&&(document.getElementById("supporter-h").textContent="You're a supporter",document.getElementById("supporter-line").textContent="Thank you. You get new modes a week early, with no ads.",document.querySelector("#supporter-link span").textContent="Your page")}function WR(e){let t=Math.floor(e/Lf);return`${t?`${t} ${t===1?"day":"days"} `:""}${Jy(e%Lf)}`}function jR(e){let t=`${e.today} ${e.supporter}`;if(t===Qx)return;Qx=t;let i=Fh(Xf(e.today,e.supporter)),r=document.getElementById("newest");r.href=i.href,r.style.setProperty("--th",i.soft),r.innerHTML=`<span class="newest__tag">New</span><span class="newest__name">${i.name}</span><span class="newest__rule">${i.rule}</span>`,VR(Kf(e).slice(0,4),l=>{let{state:c,days:u}=Tl(l,e),h=c==="next"?`Free ${Yf(u)}`:c==="free-set"?"10 free questions":c==="locked"?"For supporters":"",d=c==="open"&&l.href;return`<a class="mode glass" data-tilt href="${d?l.href:`/roads#${l.id}`}" style="--th:${l.soft}"><strong class="mode__name">${l.name}</strong>${$x(l.id)}<span class="mode__rule">${l.rule}</span>${h?`<span class="mode__note">${h}</span>`:""}<span class="mode__go btn">${d?"Play":"See how it plays"}</span></a>`}),clearInterval(e_);let a=$f(e.today),n=document.getElementById("next-mode");n.innerHTML=a?`${Fh(a.id).name} is free in <span class="num"></span>`:"";let s=n.querySelector(".num");if(!s)return;let o=()=>{s.textContent=WR(qf(new Date)+(a.days-1)*Lf)};o(),e_=setInterval(o,1e3)}function Sh(){let e=Math.max(1,document.documentElement.scrollHeight-innerHeight);Oa=XR.map(t=>Math.min(e,Math.max(0,t.getBoundingClientRect().top+scrollY))),Oa[0]=0,Oa[Oa.length-1]=e}function Nf(e){for(let t=0;t<Oa.length-1;t++){let i=Oa[t],r=Oa[t+1];if(e<=r||t===Oa.length-2){let a=r>i?Math.min(1,Math.max(0,(e-i)/(r-i))):1;return(t+a)/(Oa.length-1)}}return 1}function $R(e){if(_h||e>1.1)return;let t=Math.max(0,e-.04);If.style.transform=t?`perspective(900px) translate3d(0, ${(-t*90).toFixed(1)}px, ${(t*420).toFixed(1)}px)`:"",If.style.opacity=Math.max(0,1-t*1.9).toFixed(3),bh.style.transform=t?`perspective(900px) translate3d(0, ${(t*240).toFixed(1)}px, ${(-t*900).toFixed(1)}px)`:"",bh.style.opacity=Math.max(0,1-t*2.2).toFixed(3)}function Eh(){Cf||(Cf=!0,requestAnimationFrame(()=>{Cf=!1;let e=scrollY,t=Nf(e);Ai&&!yl&&Ai.setScroll(t),document.body.classList.toggle("is-past-hero",e>innerHeight*.55),$R(e/innerHeight)}))}function r_(e,t){return[e/innerWidth*2-1,-(t/innerHeight*2-1)]}function a_(e){if(!Ai||!e.touches[0])return;let[t,i]=r_(e.touches[0].clientX,e.touches[0].clientY);Ai.setPointer(t,i)}function Th(){if(!(!Ai||!Ai.stage||yl)){if(scrollY>innerHeight*.5){Ai.stage.setFrame(0,0,500);return}Ai.stage.setFrame(Math.max(0,bh.offsetTop+bh.offsetHeight),Math.max(0,innerHeight-If.offsetTop),500)}}function Ff(e){let t=e||(ni(()=>Xn.getUnlocks(),null)||{}).car||"light";n_.then(i=>{i&&typeof i.setHeadColor=="function"&&i.setHeadColor(Um(t))})}async function wh({film:e=!0,tour:t=!0,next:i=null}={}){if(yl)return;yl=!0,_f(),scrollTo(0,0);let r=await n_;if(e&&r.stage&&await xx(r.stage,{hold:t}),t&&(r.stage?.setPaused(!0),await jx({playHref:i||"./play.html",skipHref:i}),r.stage?.setPaused(!1)),yl=!1,i&&!t){self.GO(i);return}document.body.classList.remove("is-waiting"),r.start?.(),Ai.setScroll(Nf(scrollY)),Th()}function YR(){let e={sound:!1,colorblind:!1};return{getProfile:()=>({}),getResult:()=>null,streak:()=>0,bestDistrict:()=>null,tutorialSeen:()=>!1,markTutorialSeen(){},saveResult(){},getRedemption:()=>null,getYesterday:()=>null,getSettings:()=>e,setSettings:t=>{e={...e,...t}}}}var _h,Xn,Mh,GR,Zx,Kx,Qx,VR,e_,Lf,qR,Ai,yl,XR,Oa,If,bh,Cf,t_,n_,xh,Pf,s_=ut(()=>{Lh();Ih();Nh();Qf();Dh();eo();um();Zh();Yy();Ha();Zy();tx();Xh();pf();ux();_x();qx();Gh();Jx();Rf();_h=fr(),Xn=ni(()=>cm(),null)||YR(),Mh=jf(new Date,Gf),GR=Gm({store:Xn,districts:zr,runNumber:Mh,onIntro:()=>wh({tour:!1}),onTour:()=>wh({film:!1})}),Zx=ni(()=>Xn.streak(Mh),0)||0,Kx=(e,t="./play.html")=>document.querySelectorAll("[data-cta-label]").forEach(i=>{i.textContent=e,i.closest("a").setAttribute("href",t)});Qx="",VR=Yx(document.getElementById("deck"),{list:document.getElementById("modes"),names:document.getElementById("deck-names")}),e_=0,Lf=1440*60*1e3;i_(null);tm().then(e=>{GR.setToday(e),i_(e),ax(e),cx(e),Ff()},()=>{});ex({compare:document.getElementById("compare"),board:document.getElementById("board"),districts:zr});ym();qR=document.getElementById("world"),Ai=null,yl=!1,XR=[...document.querySelectorAll("[data-stop]")],Oa=[];If=document.querySelector(".hero__foot"),bh=document.querySelector(".hero__logo");Cf=!1;Sh();addEventListener("resize",()=>{Sh(),Eh()});addEventListener("scroll",Eh,{passive:!0});new ResizeObserver(()=>{Sh(),Eh()}).observe(document.body);Eh();addEventListener("pointermove",e=>{if(!Ai||e.pointerType==="touch")return;let[t,i]=r_(e.clientX,e.clientY);Ai.setPointer(t,i)},{passive:!0});document.addEventListener("pointerleave",()=>Ai&&Ai.setPointer(null));addEventListener("blur",()=>Ai&&Ai.setPointer(null));addEventListener("touchstart",a_,{passive:!0});addEventListener("touchmove",a_,{passive:!0});addEventListener("touchend",()=>Ai&&Ai.setPointer(null),{passive:!0});t_=null;addEventListener("scroll",()=>{let e=scrollY>innerHeight*.5;e!==t_&&(t_=e,Th())},{passive:!0});addEventListener("resize",Th);n_=$y(qR,{reduced:_h,store:Xn}).then(e=>(Ai=e,document.body.classList.toggle("is-fallback",!!e.isFallback),Sh(),Ai.setScroll(Nf(scrollY)),Th(),e));Ff();addEventListener("detour:car",e=>Ff(e.detail));xh=new URLSearchParams(self.PAGE.search),Pf=["intro","tour"].find(e=>xh.get(e)==="1");if(Pf){let e=xh.get("from")==="play",t=new URLSearchParams;for(let i of["mode","run","kind"])xh.has(i)&&t.set(i,xh.get(i));document.body.classList.add("is-waiting"),wh({film:Pf==="intro"&&!_h,tour:Pf==="tour"||e,next:e?`./play.html${t.size?`?${t}`:""}`:null})}else yx()&&(document.body.classList.add("is-waiting"),wh({film:!_h}))});var Ph=new Map,Ch=0,Zs=e=>parent.postMessage(e,"*"),Bf=await new Promise(e=>{addEventListener("message",t=>{t.source===parent&&(t.data.kind==="hello"&&e(t.data),t.data.kind==="api"&&(Ph.get(t.data.n)?.(t.data),Ph.delete(t.data.n)))}),Zs({kind:"hello"})});self.TEST=Bf.test;var kf="";try{kf=decodeURIComponent(location.hash.slice(1))}catch{}var[,p_="",f_=""]=/^(\?[^#]*)?(#.*)?$/s.exec(kf)||[];self.PAGE={search:p_,hash:f_};self.GO=e=>Zs({kind:"go",path:String(e)});var bl={...Bf.store};Object.defineProperty(self,"localStorage",{value:{getItem:e=>bl[e]??null,setItem(e,t){bl[e]=String(t),Zs({kind:"store",key:e,value:bl[e]})},removeItem(e){delete bl[e],Zs({kind:"store",key:e,value:null})}}});var m_=self.fetch.bind(self);self.fetch=(e,t={})=>typeof e!="string"||!e.startsWith("/api/")?m_(e,t):new Promise(i=>{Ch+=1,Ph.set(Ch,r=>i(new Response(r.body,{status:r.status,headers:{"content-type":"application/json"}}))),Zs({kind:"api",n:Ch,path:e,method:t.method||"GET",body:t.body})});addEventListener("click",e=>{let t=e.target.closest?.("a[href]");if(!t||e.defaultPrevented)return;let i=t.getAttribute("href");if(i.startsWith("https://ko-fi.com/")){e.preventDefault(),t.querySelector("span")?.replaceChildren("Opens your Ko-fi page");return}/^(#|https?:|mailto:)/.test(i)||(e.preventDefault(),self.GO(i))});await Promise.resolve().then(()=>(s_(),JR));
