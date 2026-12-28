var y_=Object.defineProperty;var lt=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(r){throw i=[r],r}};var $s=(e,t)=>{for(var i in t)y_(e,i,{get:t[i],enumerable:!0})};var Hf,Vf,Th=lt(()=>{Hf=[{id:"farm-animal",roads:2},{id:"fast-food-chain",roads:2},{id:"ball-sport",roads:2},{id:"dog-breed",roads:2},{id:"chocolate-bar",roads:2},{id:"disney-film",roads:2},{id:"euro-country",roads:2},{id:"flightless-bird",roads:2},{id:"santa-reindeer",roads:2},{id:"fruit",roads:2},{id:"clothing",roads:2},{id:"soft-drink",roads:2},{id:"job",roads:2},{id:"us-city",roads:2},{id:"superhero",roads:2},{id:"car-brand",roads:2},{id:"olympic-sport",roads:2},{id:"south-american-country",roads:1},{id:"weasley",roads:2},{id:"colour",roads:2},{id:"vegetable",roads:2},{id:"sea-creature",roads:2},{id:"instrument",roads:2},{id:"social-media-app",roads:2},{id:"capital-city",roads:2},{id:"board-game",roads:2},{id:"breakfast-cereal",roads:2},{id:"currency",roads:2},{id:"shakespeare-play",roads:2},{id:"kitchen-item",roads:2},{id:"body-part",roads:2},{id:"school-subject",roads:2},{id:"shape",roads:2},{id:"vehicle",roads:2},{id:"bathroom-item",roads:2},{id:"pencil-case",roads:2},{id:"beach-item",roads:2},{id:"chemical-element",roads:2},{id:"shoe-type",roads:2},{id:"sandwich-filling",roads:2},{id:"ice-cream-flavour",roads:2},{id:"dessert",roads:2},{id:"breakfast-food",roads:2},{id:"crisp-flavour",roads:2},{id:"pasta-shape",roads:2},{id:"cheese",roads:2},{id:"herb-spice",roads:2},{id:"bakery-item",roads:2},{id:"supermarket",roads:2},{id:"clothing-brand",roads:2},{id:"tech-company",roads:2},{id:"video-game",roads:2},{id:"cartoon-character",roads:2},{id:"card-game",roads:2},{id:"singer",roads:2},{id:"scientist",roads:2},{id:"painter",roads:2},{id:"footballer",roads:2},{id:"premier-league-club",roads:2},{id:"martial-art",roads:2},{id:"insect",roads:2},{id:"tree",roads:2},{id:"flower",roads:2},{id:"safari-animal",roads:2},{id:"dinosaur",roads:2},{id:"weather",roads:2},{id:"uk-city",roads:2},{id:"landmark",roads:2},{id:"language",roads:2},{id:"pet",roads:2},{id:"condiment",roads:2},{id:"christmas-tree",roads:2},{id:"water-sport",roads:2},{id:"pokemon",roads:2},{id:"airline",roads:2},{id:"river",roads:2},{id:"royal-family",roads:2},{id:"planet",roads:2},{id:"roald-dahl-book",roads:2},{id:"room",roads:2},{id:"celebration",roads:2},{id:"mexican-food",roads:2},{id:"fairground-ride",roads:2},{id:"mountain",roads:2},{id:"reptile",roads:2},{id:"tennis-player",roads:2},{id:"hotel-chain",roads:2},{id:"friends-character",roads:2},{id:"nut",roads:2},{id:"toy",roads:2},{id:"can-fly",roads:2},{id:"hot-drink",roads:2},{id:"sweets",roads:2},{id:"star-wars",roads:2},{id:"indian-dish",roads:2},{id:"desert",roads:2},{id:"bone",roads:2},{id:"f1-team",roads:2},{id:"muppet",roads:2},{id:"furniture",roads:2},{id:"forest-animal",roads:2},{id:"soup",roads:2},{id:"superpower",roads:2},{id:"island",roads:2},{id:"streaming-service",roads:2},{id:"gemstone",roads:2},{id:"us-president",roads:2},{id:"star-sign",roads:1},{id:"toy-story",roads:2},{id:"chore",roads:2},{id:"nursery-rhyme",roads:2},{id:"phobia",roads:2},{id:"day-out",roads:2},{id:"band",roads:2},{id:"chinese-takeaway",roads:2},{id:"simpsons",roads:2},{id:"boxer",roads:2},{id:"winter-olympic-sport",roads:1},{id:"kardashian",roads:2},{id:"garden",roads:2},{id:"stripes",roads:2},{id:"party-game",roads:2},{id:"biscuit",roads:2},{id:"dance",roads:2},{id:"author",roads:2},{id:"theme-park",roads:2},{id:"explorer",roads:2},{id:"bird-of-prey",roads:2},{id:"land-country",roads:2}],Vf=self.TEST.launch});function yl(e=new Date){let t=new Date(e);return`${t.getFullYear()}-${Gf(t.getMonth()+1)}-${Gf(t.getDate())}`}function Wf(e){let[t,i,r]=e.split("-").map(Number);return Math.round(Date.UTC(t,i-1,r)/864e5)}function jf(e,t){return Math.max(1,Wf(yl(e))-Wf(t)+1)}function qf(e=new Date){let t=new Date(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate()+1).getTime()-t.getTime()}var Gf,Ah=lt(()=>{Gf=e=>String(e).padStart(2,"0")});function _l(e,t,i=!1){let r=S_(e),a=r===null?null:Math.max(0,xl(r)-t);return a===0?{state:"open",days:a,early:!1}:e===jn.id?{state:i?"open":"free-set",days:a,early:i}:a===null?{state:"hidden",days:a,early:!1}:i&&r>=w_&&a<=b_*7?{state:"open",days:a,early:!0}:{state:a<=7?"next":"hidden",days:a,early:!1}}function $f(e,t=!1){let i=nn.find(r=>_l(r.id,e,t).early);return i?i.id:t&&e<xl(1)?jn.id:nn.filter(r=>_l(r.id,e).state==="open").at(-1).id}function Xf(e){let t=nn.find(i=>xl(i.week)>e);return t?{id:t.id,days:xl(t.week)-e}:null}var nn,jn,b_,w_,xl,S_,Yf,Rh=lt(()=>{nn=Object.freeze([{id:"flat",week:0},{id:"exit",week:1},{id:"satnav",week:2},{id:"same",week:3},{id:"trap",week:4}]),jn=Object.freeze({id:"mirror",freeWeek:null}),b_=1,w_=2,xl=e=>e*7+1,S_=e=>e===jn.id?jn.freeWeek:nn.find(t=>t.id===e)?.week??null;Yf=e=>e===1?"tomorrow":`in ${e} days`});function Ml(e,{supporter:t=!1,today:i=1}={}){return Zf.includes(e.id)?_l(e.id,i,t):{state:e.supporters&&!t?"locked":"open",days:null,early:!1}}function Kf(e){let t=Jf.filter(r=>Ml(r,e).state!=="hidden"),i=r=>Zf.includes(r.id)?Ml(r,e).state==="next"?1:-1-nn.findIndex(a=>a.id===r.id):2;return t.sort((r,a)=>i(r)-i(a))}var Jf,Ch,Zf,Qf=lt(()=>{Rh();Jf=Object.freeze([{id:"exit",name:"Take the Exit",who:"solo",soft:"#6FC3FF",rule:"Pick one of 4 answers. If it's one of the 3 most popular, you lose all your stars.",href:"/play?mode=exit",steps:[{ms:1900,say:"You get 4 answers. Some of them are top 3."},{ms:1500,say:"Pick one that isn't top 3 and you win stars."},{ms:2200,say:"You can stop and keep your stars, or keep going to win more."},{ms:1900,say:"Pick a top 3 answer and you lose all your stars."}]},{id:"endless",name:"Endless",who:"solo",soft:"#FFC654",rule:"The questions keep coming until you're out.",href:"/play?mode=endless",steps:[{ms:800},{ms:800},{ms:800},{ms:1300}]},{id:"satnav",name:"Lying Sat Nav",who:"solo",soft:"#FF86CB",rule:"The sat nav gives you the answers, but one of them is a top 3 answer.",lose:"You lose if you say a top 3 answer or run out of time.",href:"/play?mode=satnav",steps:[{ms:2e3,say:"The sat nav gives you an answer to every question."},{ms:1500,say:"Most of them are safe."},{ms:2100,say:"One of them is a top 3 answer."},{ms:1900,say:"Say that one and you're out."}]},{id:"mirror",name:"Don't Look Back",who:"solo",soft:"#FF8F8F",rule:"As the timer goes down, the truck gets closer. The timer never resets.",lose:"You lose if it reaches you or you say a top 3 answer.",href:"/play?mode=mirror",steps:[{ms:1700,say:"There's a truck behind you."},{ms:1500,say:"As the timer goes down, the truck gets closer."},{ms:1500,say:"Each answer gives you some time back, but less every time."},{ms:1400,say:"If it reaches you, you're out. There's a loud jumpscare."}]},{id:"flat",name:"Flat Tyre",who:"solo",soft:"#FF9F57",rule:"Every question, there's one more letter you can't use.",lose:"You lose if you say a top 3 answer or run out of time.",href:"/play?mode=flat",steps:[{ms:1700,say:"Every question, there's one more letter you can't use."},{ms:1900,say:"You can't say cat without an A or a T."},{ms:2e3,say:"Dog still works."}]},{id:"rush",name:"Rush Hour",who:"solo",supporters:!0,soft:"#F6E267",rule:"The top 5 answers are banned and you get less time.",href:"/play?mode=endless&kind=rush",steps:[{ms:1500,say:"Normally, the top 3 answers are banned."},{ms:1700,say:"Here, the top 5 are banned."},{ms:1700,say:"You get less time to answer too."}]},{id:"beyond",name:"Beyond the City",who:"solo",supporters:!0,soft:"#C9B8FF",rule:"10 harder questions, with a new set every week.",href:null,steps:[{ms:1700,say:"10 harder questions. The first few are by the coast."},{ms:1700,say:"Then you reach the desert."},{ms:2e3,say:"The last ones are in outer space."}]},{id:"past",name:"Past games",who:"solo",soft:"#7FE3DA",rule:"Play the questions from days you missed.",href:null,steps:[{ms:1300},{ms:1300},{ms:1500}]},{id:"same",name:"Same Road",who:"friend",soft:"#8FF0A8",rule:"You both have to pick the same answer without talking.",lose:"You lose after 3 wrong goes.",href:"/play?mode=same",steps:[{ms:1800,say:"You each pick an answer in secret."},{ms:1700,say:"Pick the same one and you get a point."},{ms:1500,say:"It can't be a top 3 answer."},{ms:1800,say:"Get it wrong 3 times and you're out."}]},{id:"trap",name:"Set the Trap",who:"friend",soft:"#FF7FA6",rule:"Your friend guesses what you'll say. If they're right, you lose.",lose:"You also lose if you say a top 3 answer or run out of time.",href:"/play?mode=trap",steps:[{ms:2e3,say:"Your friend picks the answer they think you'll give."},{ms:1700,say:"You answer without knowing what they picked."},{ms:1800,say:"If you say their answer, you're out."}]}]),Ch=e=>Jf.find(t=>t.id===e)||null,Zf=[jn.id,...nn.map(e=>e.id)]});async function em(e,t,i){let r;try{r=await fetch(`/api/${t}`,{method:e,signal:AbortSignal.timeout(12e3),...i?{headers:{"content-type":"application/json"},body:JSON.stringify(i)}:{}})}catch{throw new Ys("offline",Ph)}let a=await r.json().catch(()=>null);if(!a)throw new Ys("offline",Ph);if(!r.ok)throw new Ys(a.error||"broken",a.message||Ph);return a}async function Js(e,t,i){try{return await em(e,t,i)}catch(r){if(r.code!=="offline")throw r;return await new Promise(a=>setTimeout(a,600)),em(e,t,i)}}var Ys,Ph,tm,im,rm,am,nm,Lh=lt(()=>{Ah();Ys=class extends Error{constructor(t,i){super(i),this.code=t}},Ph="Can't connect. Check your internet and try again.";tm=()=>Js("GET",`state?date=${yl()}`),im=()=>Js("GET",`scores?date=${yl()}`),rm=(e,t)=>Js("POST","plates",{plate:e,ok:t}),am=()=>Js("POST","plates/remove",{}),nm=e=>Js("POST","plates/report",{plate:e})});var Ur,pC,fC,mC,gC,Zs=lt(()=>{Ur=Object.freeze([{id:"downtown",name:"Downtown",minSafe:0},{id:"backstreets",name:"Back Streets",minSafe:2},{id:"overpass",name:"The Overpass",minSafe:4},{id:"tunnels",name:"The Tunnels",minSafe:6},{id:"pass",name:"The Pass",minSafe:8},{id:"openroad",name:"Open Road",minSafe:10}].map((e,t)=>Object.freeze({...e,index:t}))),pC=Object.freeze([15,15,15,15,13,13,12,12,10,10]),fC=Object.freeze([{id:"coast",name:"The Coast",minSafe:0},{id:"desert",name:"The Desert",minSafe:3},{id:"space",name:"Outer Space",minSafe:6},{id:"stars",name:"The Last Star",minSafe:10}].map((e,t)=>Object.freeze({...e,index:t}))),mC=Object.freeze([14,14,14,12,12,12,11,11,10,10]),gC=Object.freeze([10,10,10,9,9,8,8,7,7,7])});function R_(e){return e.toLowerCase().replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s").replace(/7/g,"t").replace(/8/g,"b")}function C_(e){let i=String(e||"").split("_").map(n=>R_(n.replace(/^\d+|\d+$/g,""))).filter(Boolean),r=i.join(""),a=r;for(let n of sm)a=a.split(n).join("-");if(T_.some(n=>a.includes(n)))return!0;for(let n of[...i,r]){for(let s of sm)n=n.split(s).join("-");for(let s of n.split("-").filter(Boolean))if(A_.some(l=>s===l||s===`${l}s`||s.startsWith(l)&&/^(er|ers|ed|ing|y|hole|head|face|wipe)$/.test(s.slice(l.length))||s.endsWith(l)&&s.length-l.length<=4))return!0}return!1}function Ih(e){let t=String(e??"").trim();return t.length<3?{ok:!1,reason:"Too short: 3 or more."}:t.length>12?{ok:!1,reason:"Too long: 12 at most."}:E_.test(t)?/\d/.test(t)?C_(t)?{ok:!1,reason:"That name isn't allowed. Try another."}:{ok:!0,name:t}:{ok:!1,reason:"Add a number."}:{ok:!1,reason:"Letters, numbers and _ only."}}var E_,T_,A_,sm,om=lt(()=>{E_=/^[A-Za-z0-9_]+$/,T_=["fuck","fuk","fck","shit","cunt","bitch","bastard","penis","vagina","pussy","twat","wank","slut","whore","porn","rape","nazi","hitler","nigg","retard","bollock","tosser","dildo","wanker"],A_=["ass","arse","tit","tits","cum","sex","poo","poop","dick","cock","hell","kill","piss","crap","damn","boob","fag","spaz","paki","chink","kkk","prick","nude","suicide","butt","balls","knob","turd"],sm=["michelle","rochelle","cassie","cassidy","pooja","arsenal","titan","hancock","peacock","scunthorpe","cumbria","cumber","kassim","lassie","hellboy","dickinson","dickens","sextant","class","pass","grass","glass","mass","bass","brass","hello","shell","skill","title","scrap","cocktail","assist","assassin","spoon","pool","poodle","essex","sussex","titanic","helen","button","butter","knobby","shitake","cockpit","dickson","hellas","sassy","jessica","vanessa","melissa","larissa","clarissa","nicholas","thomas","douglas","cumming","buttercup","grasshopper","compass","bassist","massive","passion"]});function lm(){let e=new Map;return{getItem:t=>e.has(t)?e.get(t):null,setItem:(t,i)=>{e.set(t,String(i))}}}function P_(){try{return globalThis.localStorage||null}catch{return null}}function Nh(e){let t=Qr(e)?e:{},i={...Fh};if(Qr(t.settings))for(let y of Object.keys(Fh))typeof t.settings[y]=="boolean"&&(i[y]=t.settings[y]);let r={};if(Qr(t.results))for(let[y,g]of Object.entries(t.results))Qr(g)&&/^\d+$/.test(y)&&(r[y]=g);let a=Array.isArray(t.secrets)?[...new Set(t.secrets.filter(qn))]:[],n=Number.isFinite(t.endlessBest)&&t.endlessBest>0?Math.floor(t.endlessBest):0,s=Qr(t.endlessBests)?t.endlessBests:{},l=y=>Number.isFinite(s[y])&&s[y]>0?Math.floor(s[y]):0,o={calm:l("calm"),rush:l("rush")},c=y=>{let g={};if(Qr(y))for(let[v,x]of Object.entries(y))/^\d+$/.test(v)&&Qr(x)&&(x.declined===!0||Qr(x.summary))&&(g[v]=x);return g},u=y=>Array.isArray(y)?[...new Set(y.filter(qn))]:[],h=Qr(t.unlocks)?t.unlocks:{},d={cars:u(h.cars),badges:u(h.badges),car:qn(h.car)?h.car:"light"},p=t.supporter===!0;!p&&d.car==="supporter"&&(d.car="light");let m=typeof t.username=="string"&&Ih(t.username).ok?t.username:null;return{results:r,redemption:c(t.redemption),yesterday:c(t.yesterday),tutorialSeen:t.tutorialSeen===!0,settings:i,secrets:a,endlessBest:n,endlessBests:o,username:m,usernameAsked:t.usernameAsked===!0,unlocks:d,supporter:p}}function cm(e=P_()){let t=e&&typeof e.getItem=="function"&&typeof e.setItem=="function"?e:lm(),i=lm();function r(){let l=null;try{l=t.getItem(bl)}catch{t=i,l=t.getItem(bl)}if(!l)return Nh(null);try{return Nh(JSON.parse(l))}catch{return Nh(null)}}function a(l){let o=JSON.stringify(l);try{t.setItem(bl,o)}catch{t=i,t.setItem(bl,o)}}let n=l=>{let o=l?.district?.id,c=Ur.find(u=>u.id===o);return c?c.index:-1};function s(l,o,c){let u=r(),h=String(o);return u[l][h]||(u[l][h]=c,a(u)),xa(u[l][h])}return{getProfile:()=>r(),saveResult(l,o,c){let u=r(),h=String(l);return u.results[h]||(u.results[h]={runNumber:l,dateKey:o,summary:xa(c),savedAt:Date.now()},a(u)),xa(u.results[h])},getResult(l){let o=r().results[String(l)];return o?xa(o):null},streak(l){let o=new Set(Object.keys(r().results).map(Number));if(o.size===0)return 0;let c=Math.max(...o);if(Number.isInteger(l)&&c<l-1)return 0;let u=0;for(;o.has(c-u);)u+=1;return u},bestDistrict(){let l=-1;for(let o of Object.values(r().results))l=Math.max(l,n(o.summary));return l>=0?Ur[l]:null},getUnlocks(){let l=r();return{...xa(l.unlocks),cars:[...l.unlocks.cars,...l.supporter?["supporter"]:[]]}},isSupporter:()=>r().supporter,setSupporter(l){let o=r();o.supporter!==!!l&&(o.supporter=!!l,a(o))},addUnlocks({cars:l=[],badges:o=[]}={}){let c=r(),u={cars:l.filter(h=>qn(h)&&!c.unlocks.cars.includes(h)),badges:o.filter(h=>qn(h)&&!c.unlocks.badges.includes(h))};return(u.cars.length||u.badges.length)&&(c.unlocks.cars.push(...u.cars),c.unlocks.badges.push(...u.badges),a(c)),u},setCar(l){let o=r();return l!=="light"&&!o.unlocks.cars.includes(l)&&!(l==="supporter"&&o.supporter)?o.unlocks.car:(o.unlocks.car=l,a(o),l)},getUsername:()=>r().username,setUsername(l){let o=r();if(l===null)return o.username=null,o.usernameAsked=!0,a(o),{ok:!0,name:null};let c=Ih(l);return c.ok&&(o.username=c.name,o.usernameAsked=!0,a(o)),c},usernameAsked:()=>r().usernameAsked,markUsernameAsked(){let l=r();l.usernameAsked||(l.usernameAsked=!0,a(l))},plateInfo(){let l=r(),o=-1,c=null;for(let[u,h]of Object.entries(l.results)){let d=[h.summary,l.redemption[u]?.summary].filter(Boolean);for(let p of d)o=Math.max(o,n(p)),p.status==="escaped"&&h.dateKey&&(!c||h.dateKey<c)&&(c=h.dateKey)}return{bestDistrictId:o>=0?Ur[o].id:null,escapedOn:c,supporter:l.supporter}},addSecrets(l){if(!Array.isArray(l))return 0;let o=r(),c=new Set(o.secrets),u=0;for(let h of l)qn(h)&&!c.has(h)&&(c.add(h),o.secrets.push(h),u+=1);return u&&a(o),u},getRedemption(l){let o=r().redemption[String(l)];return o?xa(o):null},saveRedemption(l,o){return s("redemption",l,{summary:xa(o)})},declineRedemption(l){return s("redemption",l,{declined:!0})},getYesterday(l){let o=r().yesterday[String(l)];return o?xa(o):null},saveYesterday(l,o){return s("yesterday",l,{summary:xa(o)})},secretsFound:()=>[...r().secrets],endlessBest:(l="normal")=>l==="normal"?r().endlessBest:r().endlessBests[l]||0,saveEndlessBest(l,o="normal"){let c=r(),u=Number.isFinite(l)?Math.floor(l):0;return o!=="normal"?(u>(c.endlessBests[o]||0)&&(c.endlessBests[o]=u,a(c)),c.endlessBests[o]||0):(u>c.endlessBest&&(c.endlessBest=u,a(c)),c.endlessBest)},markTutorialSeen(){let l=r();l.tutorialSeen=!0,a(l)},tutorialSeen:()=>r().tutorialSeen,getSettings:()=>({...r().settings}),setSettings(l){let o=r();if(Qr(l))for(let c of Object.keys(Fh))typeof l[c]=="boolean"&&(o.settings[c]=l[c]);return a(o),{...o.settings}}}}var bl,Fh,Qr,qn,xa,um=lt(()=>{Zs();om();bl="detour:v1",Fh=Object.freeze({sound:!0,colorblind:!1,scares:!0});Qr=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),qn=e=>typeof e=="string"&&e.length>0,xa=e=>e===void 0?e:JSON.parse(JSON.stringify(e))});function dr(){return!!(hm&&hm.matches)}var hm,za=lt(()=>{hm=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null});function I_(e){let t=0;for(let i=e;i;i=i.offsetParent)t+=i.offsetTop;return t}function N_(e){if(e.querySelector("*"))return[e];let t=e.textContent.trim().split(/\s+/);return e.replaceChildren(...t.flatMap((i,r)=>{let a=document.createElement("span");return a.className="come-word",a.textContent=i,r?[" ",a]:[a]})),[...e.children]}function Uh(){fm=Math.max(0,document.documentElement.scrollHeight-innerHeight);for(let e of Ba){if(!e.el.isConnected){Ba.delete(e);continue}e.top=I_(e.el),e.h=e.el.offsetHeight,e.from=e.top-innerHeight*.96+e.late*60,e.to=Math.min(e.from+innerHeight*.36,Math.max(fm,1)),e.first=e.top<innerHeight*.96}}function vm(e){let t=scrollY,i=e.leaves?wl((t+e.edge-e.top)/(innerHeight*.24)):0;if(e.kind!=="words"){let a=1-dm(e.p),n=e.el.style;if(a<.002){gm(n);return}n.willChange="transform, opacity",F_[e.kind](n,a),n.opacity=e.kind==="road"?"":wl(e.p*1.8).toFixed(3);return}let r=e.parts.length;e.parts.forEach((a,n)=>{let s=1-dm(wl(e.p*(1+r*.16)-n*.16)),l=a.style;if(s<.002&&i<=0){gm(l);return}let o=r>1?n/(r-1)-.5:0;l.willChange="transform, opacity",l.transform=`perspective(700px) translate3d(${(i*o*160).toFixed(1)}px, ${(s*60-i*30).toFixed(1)}px, ${(s*-420+i*260).toFixed(1)}px) rotateX(${(s*-48).toFixed(1)}deg)`,l.opacity=((1-s)*(1-i)).toFixed(3),l.filter=s+i>.02?`blur(${((s+i)*9).toFixed(1)}px)`:""})}function U_(e){Dh=0;let t=Math.min(.05,(e-pm)/1e3||.016);pm=e;let i=!1,r=L_();for(let a of Ba){if(!a.el.isConnected){Ba.delete(a);continue}let n=wl((scrollY-a.from)/Math.max(1,a.to-a.from));a.first&&(a.age+=r?0:t,n=a.age>a.late*.09?1:0),r&&(n=0);let s=n-a.p;a.p+=Math.abs(s)<.001?s:s*(1-Math.exp(-t*(a.first?5.2:9))),(Math.abs(n-a.p)>0||r||a.first&&n<1)&&(i=!0),vm(a)}i&&Ks()}function Ks(){Dh||(Dh=requestAnimationFrame(U_))}function ym(e=document){if(dr())return;let t=90,i=0;for(let r of e.querySelectorAll("[data-come]")){let a=r.comeItem;if(a&&Ba.has(a)){if(!a.parts||a.parts[0]?.isConnected)continue;Ba.delete(a)}let n=r.dataset.come||"up",s={el:r,kind:n,p:0,age:0,late:Number(r.dataset.late??i++%5),leaves:n==="words"&&"leaves"in r.dataset,edge:t,parts:n==="words"?N_(r):null};r.comeItem=s,Ba.add(s)}Uh();for(let r of Ba)vm(r);Ks(),!mm&&(mm=!0,addEventListener("scroll",Ks,{passive:!0}),addEventListener("resize",()=>{Uh(),Ks()}),new ResizeObserver(()=>{Uh(),Ks()}).observe(document.body))}function xm(){let e=".glass, .card, .r-panel, .compare, .board, .nsign__board";if(dr())return;addEventListener("pointermove",i=>{if(i.pointerType==="touch")return;let r=i.target.closest?.(e);if(!r)return;let a=r.getBoundingClientRect(),n=(i.clientX-a.left)/a.width,s=(i.clientY-a.top)/a.height;r.style.setProperty("--lx",`${(n*100).toFixed(1)}%`),r.style.setProperty("--ly",`${(s*100).toFixed(1)}%`),"tilt"in r.dataset&&(r.style.setProperty("--tx",`${((.5-s)*7).toFixed(2)}deg`),r.style.setProperty("--ty",`${((n-.5)*9).toFixed(2)}deg`))},{passive:!0}),document.addEventListener("pointerout",i=>{let r=i.target.closest?.("[data-tilt]");!r||r.contains(i.relatedTarget)||(r.style.setProperty("--tx","0deg"),r.style.setProperty("--ty","0deg"))});let t=!1;addEventListener("scroll",()=>{t||(t=!0,requestAnimationFrame(()=>{t=!1;for(let i of document.querySelectorAll(e)){let r=i.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||i.matches(":hover"))continue;let a=1-(r.top+r.height/2)/innerHeight;i.style.setProperty("--lx",`${(a*130-15).toFixed(1)}%`),i.style.setProperty("--ly","0%")}}))},{passive:!0})}var Ba,wl,dm,Dh,pm,fm,mm,L_,F_,gm,Oh=lt(()=>{za();Ba=new Set,wl=e=>Math.min(1,Math.max(0,e)),dm=e=>1-(1-e)**3,Dh=0,pm=0,fm=0,mm=!1,L_=()=>document.body.matches(".is-waiting, .is-intro");F_={up:(e,t)=>{e.transform=`perspective(1100px) translate3d(0, ${(t*110).toFixed(1)}px, ${(t*-320).toFixed(1)}px) rotateX(${(t*26).toFixed(2)}deg)`},left:(e,t)=>{e.transform=`perspective(1100px) translate3d(${(t*-46).toFixed(2)}%, ${(t*50).toFixed(1)}px, ${(t*-200).toFixed(1)}px) rotateY(${(t*34).toFixed(2)}deg)`},right:(e,t)=>{e.transform=`perspective(1100px) translate3d(${(t*46).toFixed(2)}%, ${(t*50).toFixed(1)}px, ${(t*-200).toFixed(1)}px) rotateY(${(t*-34).toFixed(2)}deg)`},road:(e,t)=>{e.transform=`translate3d(${(t*-105).toFixed(2)}%, 0, 0)`}},gm=e=>{e.transform="",e.opacity="",e.filter="",e.willChange=""}});var bi,_m,pr,Mm,D_,zh,Qs=lt(()=>{bi=(e,t="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${t}>${e}</svg>`,_m="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z",pr={streak:bi('<path d="M7 21c0-5 10-6 10-11a5 5 0 0 0-10 0"/><path d="M12 3v2"/><circle cx="7" cy="10" r="1.2" fill="currentColor"/>'),help:bi('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><circle cx="12" cy="17.3" r="0.6" fill="currentColor"/>'),settings:bi('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h4"/><path d="M12 17h8"/><circle cx="10" cy="17" r="2"/>'),close:bi('<path d="M6 6l12 12M18 6L6 18"/>'),check:bi('<path d="M5 12.5l4.5 4.5L19 7"/>'),cross:bi('<path d="M6 6l12 12M18 6L6 18"/>'),share:bi('<path d="M12 15V3"/><path d="M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),fuel:bi('<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M3 21h12"/><path d="M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 7h4"/>'),sun:bi('<circle cx="12" cy="15" r="4"/><path d="M3 19h18M12 6v2M5.6 9.6l1.4 1.4M18.4 9.6 17 11"/>'),soundOn:bi('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>'),soundOff:bi('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),map:bi('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),play:bi('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>'),loop:bi('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 3.5v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20.5v-5h5"/>'),star:bi(`<path d="${_m}" fill="currentColor" stroke="none"/>`),goldStar:bi(`<path d="${_m}" fill="var(--gold)" stroke="var(--secret)" stroke-width="1.6"/>`)},Mm={close:pr.star,side:bi('<path d="M7 21v-8a5 5 0 0 1 5-5h6"/><path d="M15 5l3 3-3 3"/>'),alley:bi('<path d="M10 21c0-3.5 5-3.5 5-7s-5-3.5-5-7 2-4 2-4"/>'),secret:bi('<path d="M3 20h3c6 0 6-11 15-11"/><path d="M17 2.5v3.5M15.25 4.25h3.5"/><path d="M11 3v2M10 4h2" stroke-width="1.6"/>')},D_=Object.freeze({close:{line:"Just outside the top 3. You get a star.",tag:"Just outside top 3",say:"Just outside the top 3. You get a star."},side:{line:"Safe",tag:"Safe",say:""},alley:{line:"Safe. Not many people say that.",tag:"Uncommon",say:"Not many people say that."},secret:{line:"Secret road. You get a gold star.",tag:"Secret road",say:"Secret road. You get a gold star."}}),zh=(e,t)=>e.replace("<svg",`<svg width="${t}" height="${t}"`)});function wm(){if(ni)return ni;let e=typeof window<"u"&&(window.AudioContext||window.webkitAudioContext);if(!e)return null;try{ni=new e,sn=ni.createGain(),sn.gain.value=Tl?.9:0;let t=ni.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,sn.connect(t).connect(ni.destination),El=ni.createGain(),El.connect(sn),$n=ni.createGain(),$n.gain.value=0,$n.connect(sn),Hh=ni.createBuffer(1,ni.sampleRate,ni.sampleRate);let i=Hh.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1}catch{ni=null}return ni}function Sm(){let e=()=>{let t=wm();t&&t.state==="suspended"&&t.resume().catch(()=>{})};["pointerdown","keydown","touchend"].forEach(t=>addEventListener(t,e,{capture:!0,passive:!0}))}function Em(e){Tl=!!e,sn&&ni&&sn.gain.setTargetAtTime(Tl?.9:0,ni.currentTime,.03)}function Yt({freq:e=440,to:t=e,dur:i=.14,type:r="sine",gain:a=.06,delay:n=0,attack:s=.008,out:l=null}){if(Vh())try{let o=ni.currentTime+n,c=ni.createOscillator(),u=ni.createGain();c.type=r,c.frequency.setValueAtTime(e,o),t!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(t,1),o+i),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(a,o+s),u.gain.exponentialRampToValueAtTime(1e-4,o+i),c.connect(u).connect(l||El),c.start(o),c.stop(o+i+.03)}catch{}}function ea({dur:e=.08,gain:t=.05,delay:i=0,type:r="bandpass",freq:a=2e3,to:n=a,q:s=1,attack:l=.002,out:o=null}){if(Vh())try{let c=ni.currentTime+i,u=ni.createBufferSource();u.buffer=Hh;let h=ni.createBiquadFilter();h.type=r,h.Q.value=s,h.frequency.setValueAtTime(a,c),n!==a&&h.frequency.exponentialRampToValueAtTime(Math.max(n,20),c+e);let d=ni.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(t,c+l),d.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(h).connect(d).connect(o||El),u.start(c,Math.random()*.5),u.stop(c+e+.03)}catch{}}function kh(e=.15,t=1.2){if(!Vh()||!Bh)return;let i=ni.currentTime;$n.gain.cancelScheduledValues(i),$n.gain.setTargetAtTime(Bh.level*e,i,.05),$n.gain.setTargetAtTime(Bh.level,i+t,.4)}var ni,sn,El,$n,Hh,Tl,Bh,Vh,bm,Sl,_a,Al=lt(()=>{ni=null,sn=null,El=null,$n=null,Hh=null,Tl=!0,Bh=null;Vh=()=>Tl&&wm()&&ni.state==="running";bm=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760],Sl=(e,t=.04)=>e*(1+(Math.random()*2-1)*t);_a={key(){ea({dur:.03,gain:.05,type:"highpass",freq:Sl(3200,.12),q:.7}),Yt({freq:Sl(1900,.06),to:1200,dur:.025,type:"triangle",gain:.012})},backspace(){ea({dur:.04,gain:.04,type:"bandpass",freq:1400,to:900,q:1.5})},press(){Yt({freq:190,to:110,dur:.07,type:"sine",gain:.12,attack:.003}),ea({dur:.03,gain:.05,type:"bandpass",freq:2600,q:1.2})},submit(){Yt({freq:150,to:70,dur:.12,type:"sine",gain:.16,attack:.002}),ea({dur:.05,gain:.06,type:"lowpass",freq:900,q:.7}),Yt({freq:600,to:420,dur:.05,type:"triangle",gain:.025,delay:.01})},thud(e=!1){Yt({freq:e?70:82,to:38,dur:e?.5:.32,type:"sine",gain:e?.26:.2,attack:.003}),ea({dur:.12,gain:.05,type:"lowpass",freq:380,q:.8})},climbTick(e=0,t=1){Yt({freq:1200+e*60,dur:.035,type:"square",gain:.018*t})},safe(e=1){Yt({freq:2300,dur:.018,type:"square",gain:.02}),Yt({freq:1700,dur:.018,type:"square",gain:.016,delay:.09});let t=bm[Math.min(bm.length-1,Math.max(0,e-1))];Yt({freq:t,dur:.18,type:"triangle",gain:.07,delay:.14}),Yt({freq:t*1.5,dur:.22,type:"sine",gain:.035,delay:.2}),ea({dur:.45,gain:.05,type:"bandpass",freq:500,to:2600,q:.9,attack:.15,delay:.12})},star(e=1){_a.safe(e),[1568,2093,2637].forEach((t,i)=>Yt({freq:t,dur:.16,type:"sine",gain:.03,delay:.32+i*.06}))},secret(){kh(.02,2.4),[523.25,659.25,783.99,1046.5,1318.51,1567.98,2093].forEach((t,i)=>{Yt({freq:t,dur:1.4-i*.08,type:"sine",gain:.05,delay:.1+i*.085,attack:.03}),Yt({freq:t*2.005,dur:.9,type:"sine",gain:.012,delay:.14+i*.085,attack:.05})}),ea({dur:1.6,gain:.025,type:"highpass",freq:6e3,q:.5,attack:.4,delay:.1})},crash(){Yt({freq:330,to:90,dur:.16,type:"square",gain:.07,attack:.002}),Yt({freq:120,to:60,dur:.2,type:"sine",gain:.16,attack:.002});for(let e=0;e<6;e++){let t=.16+e*(.09-e*.008);ea({dur:.03,gain:.05*(1-e/7),type:"bandpass",freq:Sl(5200,.15),q:8,delay:t}),Yt({freq:Sl(3400,.1),dur:.03,type:"triangle",gain:.012*(1-e/7),delay:t})}Yt({freq:392,to:370,dur:.16,type:"square",gain:.025,delay:.62}),Yt({freq:330,to:294,dur:.3,type:"square",gain:.025,delay:.8})},gridlock(){kh(0,3.5),ea({dur:.7,gain:.07,type:"bandpass",freq:3200,to:2200,q:12,attack:.02}),Yt({freq:2900,to:2300,dur:.6,type:"sawtooth",gain:.008,attack:.02}),[[311,.55],[370,.7],[277,.82],[415,.95],[330,1.05],[294,1.15]].forEach(([e,t],i)=>{Yt({freq:e,dur:.5+i*.05,type:"square",gain:.022,delay:t,attack:.01}),Yt({freq:e*1.26,dur:.5+i*.05,type:"square",gain:.014,delay:t,attack:.01})}),Yt({freq:110,to:28,dur:1.4,type:"sawtooth",gain:.05,delay:1.6,attack:.05}),ea({dur:1.2,gain:.03,type:"lowpass",freq:300,to:60,delay:1.6,attack:.05})},heartbeat(e=!1){let t=i=>{Yt({freq:62,to:44,dur:.14,type:"sine",gain:.22,delay:i,attack:.006}),Yt({freq:58,to:42,dur:.12,type:"sine",gain:.15,delay:i+.2,attack:.006})};t(0),e&&t(.5)},tick(){_a.heartbeat(!1)},deadend(){_a.crash()},escape(){kh(0,8);let e=.21;[659.25,783.99,880,1046.5,987.77,880,783.99,880,1046.5,1318.51].forEach((i,r)=>Yt({freq:i,dur:e*1.8,type:"triangle",gain:.06,delay:.2+r*e,attack:.02})),[[261.63,329.63,392],[349.23,440,523.25],[392,493.88,587.33],[523.25,659.25,783.99]].forEach((i,r)=>{i.forEach(a=>Yt({freq:a,dur:e*2.6,type:"sine",gain:.035,delay:.2+r*e*2.5,attack:.08})),Yt({freq:i[0]/2,dur:e*2.4,type:"triangle",gain:.06,delay:.2+r*e*2.5,attack:.02})}),[0,1,2].forEach(i=>Yt({freq:2400+i*300,to:3200,dur:.08,type:"sine",gain:.012,delay:2.4+i*.13}))}}});function Tm(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0}function Am(e,t=[],i=-1){let r=new Set(t.map(String)),a=Gh.map(s=>({id:s.id,name:s.name,index:s.index,roads:[],cleared:i>s.index})),n=Object.fromEntries(a.map(s=>[s.id,s]));for(let s of e||[]){let l=[...r].filter(o=>o.startsWith(`${s.id}:`)).length;for(let o=0;o<(s.roads||0);o++){let c=`${s.id}#${o}`;n[O_(s.id)].roads.push({key:c,found:o<l,seed:Tm(c)})}}for(let s of a)s.found=s.roads.filter(l=>l.found).length;return{areas:a,escaped:i>=5,found:a.reduce((s,l)=>s+l.found,0),total:a.reduce((s,l)=>s+l.roads.length,0)}}var eo,Wh,Gh,O_,Rm=lt(()=>{Zs();eo=[{id:"light",name:"Gold light",color:"#F5B83D",how:"Your first car."},{id:"daredevil",name:"Daredevil",color:"#FF5A3D",how:"Give 3 answers just outside the top 3 in one game."},{id:"skyrunner",name:"Skyrunner",color:"#C9B8FF",how:"Find 3 secret roads in one game."},{id:"photofinish",name:"Photo finish",color:"#4FE0B6",how:"Answer with less than 2 seconds left."},{id:"ghost",name:"Ghost",color:"#DCE6FF",how:"Get all 10 on a redemption."},{id:"nightbus",name:"Night bus",color:"#6FA8FF",how:"Get 25 in a row in Endless with the timer on."},{id:"supporter",name:"Supporter",color:"#FF6FB5",how:"For supporters.",supporters:!0},{id:"legend",name:"Legend",color:"#FFE7A3",how:"Get all 10 on the daily game."}],Wh=[{id:"mushroom",name:"The Mushroom",how:"You said a top 3 answer on question 1."},{id:"sheep",name:"Sheep",how:"You said the #1 answer."},{id:"oneaway",name:"So close",how:"You said the #3 answer."},{id:"exitsight",name:"Exit in sight",how:"You lost on question 9 or 10."},{id:"empty",name:"Running on empty",how:"You ran out of time."},{id:"crashtest",name:"Crash test dummy",how:"You gave 5 answers to one question that weren't on our list."},{id:"dejavu",name:"D\xE9j\xE0 vu",how:"You tried an answer you'd already used."}];Gh=Ur.filter(e=>e.id!=="openroad"),O_=e=>Gh[Tm(String(e))%Gh.length].id});function Cm(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e4/1e4)}function z_(e){let t=e.areas.length,i=to+t*ka,r=s=>to+(t-1-s)*ka,a="";a+=`<g class="map__open${e.escaped?" is-lit":""}">
    <rect x="0" y="0" width="${Dr}" height="${to}" rx="10"/>
    <circle class="map__sun" cx="${Dr-46}" cy="${to-8}" r="16"/>
    <text x="14" y="26" class="map__name">Open Road</text>
    <text x="14" y="44" class="map__count">${e.escaped?"You got all 10":"Get all 10 to light this up"}</text>
  </g>`,e.areas.forEach((s,l)=>{let o=r(l),c=Cm(s.index*977+13),u="";for(let d=0;d<16;d++){let p=8+c()*(Dr-40),m=10+c()*22,y=8+c()*26;Math.abs(p+m/2-Dr/2)<24||(u+=`<rect class="map__block" x="${p.toFixed(1)}" y="${(o+ka-10-y).toFixed(1)}" width="${m.toFixed(1)}" height="${y.toFixed(1)}" rx="2"/>`)}let h="";s.roads.forEach(d=>{let p=Cm(d.seed),m=p()<.5,y=Dr/2+(m?-8:8),g=m?20+p()*80:Dr-20-p()*80,v=o+22+p()*(ka-40),x=v-14-p()*16;h+=d.found?`<path class="map__secret is-found" d="M${y} ${(v+10).toFixed(1)} Q${((y+g)/2).toFixed(1)} ${x.toFixed(1)} ${g.toFixed(1)} ${v.toFixed(1)}"/>`:`<circle class="map__dot" cx="${g.toFixed(1)}" cy="${v.toFixed(1)}" r="1.6"/>`}),a+=`<g class="map__area${s.cleared?" is-cleared":""}">
      <rect class="map__ground" x="0" y="${o+2}" width="${Dr}" height="${ka-4}" rx="10"/>
      ${u}${h}
      <text x="14" y="${o+22}" class="map__name">${on(s.name)}</text>
      <text x="14" y="${o+38}" class="map__count">${s.found} of ${s.roads.length} secret roads</text>
    </g>`});let n=`M${Dr/2} ${i}`;for(let s=0;s<=t;s++){let l=i-s*ka-(s===t?ka-to+20:0);n+=` S${Dr/2+(s%2?16:-16)} ${l+ka/2} ${Dr/2} ${l}`}return a+=`<path class="map__main" d="${n}"/>`,`<svg class="map" viewBox="0 0 ${Dr} ${i}" role="img" aria-label="Your map: ${e.found} of ${e.total} secret roads found">${a}</svg>`}function k_(e,t){return`<svg class="car__art" viewBox="0 0 68 44" aria-hidden="true">
    <path d="${B_}" fill="${t?"#2A3058":e}"/>
    <path d="M22 16 L33 15.5 Q38 15.5 41 19 L43 21 L20 21 Z" fill="${t?"#1E2346":"rgba(15,18,44,0.55)"}"/>
    <circle cx="18" cy="33" r="5" fill="#0F122C"/><circle cx="50" cy="33" r="5" fill="#0F122C"/>
    ${t?'<text x="34" y="29" text-anchor="middle" class="car__q">?</text>':'<circle cx="60" cy="27" r="2.2" fill="#FFF6D8"/>'}
  </svg>`}function H_(e){let t=new Set(["light",...e.cars]);return`<p class="city__lead">Unlock cars as you play. Tap one to use it.</p>
  <ul class="garage">${eo.map(i=>{let r=t.has(i.id),a=e.car===i.id;return`<li><button class="car${r?"":" is-locked"}${a?" is-on":""}" type="button" data-car="${i.id}" ${r?"":"disabled"} aria-pressed="${a}">
      ${k_(i.color,!r)}
      <span class="car__name">${r||i.supporters?on(i.name):"Locked"}</span>
      <span class="car__how">${r?a?"In use":on(i.how):i.supporters?on(i.how):"???"}</span>
    </button></li>`}).join("")}</ul>`}function V_(e){let t=new Set(e.badges);return`<p class="city__lead">Badges for losing badly.</p>
  <ul class="shame">${Wh.map(i=>{let r=t.has(i.id);return`<li class="badge${r?"":" is-locked"}">
      <span class="badge__medal" aria-hidden="true">${r?on(i.name[0]==="T"&&i.name.startsWith("The ")?i.name[4]:i.name[0]):"?"}</span>
      <span class="badge__name">${r?on(i.name):"Locked"}</span>
      <span class="badge__how">${r?on(i.how):""}</span>
    </li>`}).join("")}</ul>`}function Pm(e,{questions:t=[],bestIndex:i=-1,tab:r="map",onCar:a=()=>{}}={}){let n=document.createElement("dialog");n.className="sheet city",n.setAttribute("aria-labelledby","city-title");let s=c=>{let u=l(()=>e.getUnlocks(),{cars:[],badges:[],car:"light"}),h=Am(t,l(()=>e.secretsFound(),[]),i),d=[["map","Map"],["garage","Cars"],["shame","Badges"]],p={map:`${h.found}/${h.total}`,garage:`${1+u.cars.length}/${eo.length}`,shame:`${u.badges.length}/${Wh.length}`};n.innerHTML=`<div class="sheet__inner">
      <div class="sheet__head"><h2 id="city-title">Your collection</h2><button class="sheet__close" type="button" data-close aria-label="Close">\xD7</button></div>
      <div class="city__tabs" role="tablist">${d.map(([m,y])=>`<button type="button" role="tab" class="city__tab${c===m?" is-on":""}" aria-selected="${c===m}" data-tab="${m}">${y} <span class="num">${p[m]}</span></button>`).join("")}</div>
      <div class="city__panel" role="tabpanel">
        ${c==="map"?`<p class="city__lead">Rare answers open secret roads. Each one you find lights up here.</p>${z_(h)}`:c==="garage"?H_(u):V_(u)}
      </div>
    </div>`};function l(c,u){try{return c()??u}catch{return u}}let o=r;return s(o),n.addEventListener("click",c=>{if(c.target===n||c.target.closest("[data-close]")){n.close();return}let u=c.target.closest("[data-tab]");if(u){o=u.dataset.tab,s(o),n.querySelector(`[data-tab="${o}"]`)?.focus();return}let h=c.target.closest("[data-car]");h&&!h.disabled&&(l(()=>e.setCar(h.dataset.car)),a(h.dataset.car),s("garage"),n.querySelector(`[data-car="${h.dataset.car}"]`)?.focus())}),n.addEventListener("close",()=>n.remove()),document.body.appendChild(n),n.showModal(),n}var on,Dr,ka,to,B_,Lm,jh=lt(()=>{Rm();on=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);Dr=320,ka=92,to=64;B_="M6 30 L10 21 Q13 15 20 14 L34 13 Q40 13 45 18 L52 22 Q60 23 62 27 L62 31 Q62 33 60 33 L56 33 A6 6 0 0 0 44 33 L24 33 A6 6 0 0 0 12 33 L8 33 Q6 33 6 30 Z";Lm=e=>(eo.find(t=>t.id===e)||eo[0]).color});var wr,io=lt(()=>{wr=Object.freeze({name:"Swerved",mark:"S",logo:"./img/logo.svg",logoWidth:1077,logoHeight:234,launchDate:self.TEST.launch,paidName:"Supporter",paidPage:"Premium",priceMinor:499,currency:"gbp",priceLabel:"\xA34.99",sellerName:"",sellerAddress:"",contactEmail:"",policyDate:"28 December 2026"})});var Im=lt(()=>{});var Nm=lt(()=>{Im()});function Fm(e,t,i=.35){if(typeof IntersectionObserver!="function"){t();return}let r=new IntersectionObserver(a=>{a.some(n=>n.isIntersecting)&&(r.disconnect(),t())},{threshold:i});r.observe(e)}function Um(e,t=0){let i=Object.entries(e?.results||{}).map(([l,o])=>[Number(l),Math.max(0,Math.min(10,Number(o.summary?.safeCount)||0))]).sort((l,o)=>l[0]-o[0]);if(!i.length)return null;let r=Array(11).fill(0),a=0,n=0,s=null;for(let[l,o]of i)r[o]++,n=s===l-1?n+1:1,a=Math.max(a,n),s=l;return{played:i.length,streak:t,best:a,average:i.reduce((l,o)=>l+o[1],0)/i.length,counts:r}}function Dm(e,t=null,{title:i="Your games"}={}){let r=Math.max(...e.counts),a=(n,s)=>`<div><dd class="num">${n}</dd><dt>${s}</dt></div>`;return`<section class="${i?"r-panel ":""}r-you"${i?' aria-labelledby="r-you-h"':""}>
    ${i?`<h2 class="r-h" id="r-you-h">${i}</h2>`:""}
    <dl class="r-figs">${a(e.played,e.played===1?"Game":"Games")}${a(e.streak,"Day streak")}${a(e.best,"Best streak")}${a(e.average.toFixed(1).replace(/\.0$/,""),"Average")}</dl>
    <ol class="r-cols" aria-label="How often you've had each score">${e.counts.map((n,s)=>`<li class="${s===t?"is-today":""}${n?"":" is-empty"}" style="--h:${(n/r).toFixed(3)};--i:${s}"><span class="r-cols__n num" aria-hidden="true">${n||""}</span><span class="r-cols__bar" aria-hidden="true"></span><span class="r-cols__x num" aria-hidden="true">${s}</span><span class="sr-only">${s} out of 10: ${n} ${n===1?"time":"times"}</span></li>`).join("")}</ol>
  </section>`}var qh=lt(()=>{Al();za();Qs();Nm()});function si(e,t){try{let i=e();return i===void 0?t:i}catch{return t}}function Om(e){let t=si(()=>e.getProfile(),null);if(!t||typeof t!="object")return 0;let i=t.results||t.runs||t.history;return Array.isArray(i)?i.length:i&&typeof i=="object"?Object.keys(i).length:0}function $h(e){let t=e||{};document.documentElement.classList.toggle("cb",!!t.colorblind),Em(!!t.sound)}function zm({store:e,districts:t=[],homeHref:i="./",runNumber:r,onIntro:a=null,onTour:n=null}={}){$h(si(()=>e.getSettings(),{})),Sm(),addEventListener("click",M=>{let S=M.target.closest&&M.target.closest("button, a.btn, a.link-btn");S&&!S.disabled&&S.id!=="q-go"&&!S.hasAttribute("data-mute")&&_a.press()},!0);let s=document.createElement("header");s.className="topbar";let l=document.body.classList,o=new URLSearchParams(self.PAGE.search).has("mode"),c=[["/","Daily game",l.contains("home")||l.contains("play")&&!o],["/roads","Game modes",l.contains("roads")||l.contains("play")&&o]];s.innerHTML=`
    <a class="wordmark" href="${i}" aria-label="${G_(wr.name)} home"><img src="${wr.logo}" alt="" width="${wr.logoWidth}" height="${wr.logoHeight}"></a>
    <nav class="topnav" aria-label="Pages">${c.map(([M,S,w])=>`<a href="${M}"${w?' aria-current="page"':""}>${S}</a>`).join("")}<i class="topnav__mark" aria-hidden="true"></i></nav>
    <nav class="topbar__nav" aria-label="Game">
      <button class="topbar__btn" type="button" data-open="streak">${pr.streak}<span>Streak <span class="count num" data-streak>0</span></span></button>
      <button class="topbar__btn" type="button" data-open="howto">${pr.help}<span>How to play</span></button>
      <button class="topbar__btn" type="button" data-open="settings">${pr.settings}<span>Settings</span></button>
    </nav>
    <span class="topbar__road" aria-hidden="true"></span>`,document.body.prepend(s),W_(s),xm();let u=`<button class="sheet__close" type="button" value="close" aria-label="Close">${pr.close}</button>`,h=Xh("howto",`
    <div class="sheet__head"><h2 id="howto-title">How to play</h2>${u}</div>
    <ul class="rule-lines">
      <li><span class="dot dot--safe" aria-hidden="true"></span><span><strong>Answer the question.</strong> It has to be an answer other people gave.</span></li>
      <li><span class="dot dot--banned" aria-hidden="true"></span><span><strong>Don't say a top 3 answer.</strong> If you do, you're out.</span></li>
      <li><span class="dot dot--dead" aria-hidden="true"></span><span><strong>Not on our list?</strong> Try another answer before the timer runs out.</span></li>
    </ul>
    <ul class="rule-lines rule-lines--more">
      <li><span class="rule-ico rule-ico--star" aria-hidden="true">${pr.star}</span><span><strong>Win stars.</strong> Answers just outside the top 3 earn a star. A few rare answers open a secret road and earn a gold star.</span></li>
      <li><span class="rule-ico" aria-hidden="true">${pr.loop}</span><span><strong>Extra try.</strong> If you lose, you can try the same questions again. It won't change your score.</span></li>
    </ul>
    <p style="margin-top:20px;color:var(--white-soft);font-size:var(--t-sm)">10 questions a day, the same for everyone.</p>
    <div class="howto-again">
      <a class="btn btn--quiet" href="/?tour=1" data-again="tour"><span>Watch the tutorial</span></a>
      <a class="btn btn--quiet" href="/?intro=1" data-again="intro"><span>Watch the intro</span></a>
    </div>`),d=Xh("settings",`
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
    </div>`),p=Xh("streak",`
    <div class="sheet__head"><h2 id="streak-title">Your stats</h2>${u}</div>
    <div data-s-games></div>
    <button class="btn btn--quiet sheet__more" type="button" data-city><span>Your collection</span></button>`),m={howto:h,settings:d,streak:p};h.querySelectorAll("[data-again]").forEach(M=>M.addEventListener("click",S=>{let w=M.dataset.again==="tour"?n:a;w&&(S.preventDefault(),h.close(),w())})),document.addEventListener("click",M=>{let S=M.target.closest&&M.target.closest("[data-city]");if(!S)return;let w=si(()=>e.plateInfo(),{})||{},f=w.escapedOn?5:Ur.find(b=>b.id===w.bestDistrictId)?.index??-1;Pm(e,{questions:Hf,bestIndex:f,tab:S.dataset.city||"map",onCar:b=>dispatchEvent(new CustomEvent("detour:car",{detail:b}))})}),s.querySelectorAll("[data-open]").forEach(M=>{M.addEventListener("click",()=>{let S=m[M.dataset.open];M.dataset.open==="settings"&&g(),M.dataset.open==="streak"&&v(),S.showModal()})});function y(){let M=(si(()=>e.getSettings(),{})||{}).sound!==!1;document.querySelectorAll("[data-mute]").forEach(S=>{S.innerHTML=`${M?pr.soundOn:pr.soundOff}<span>${M?"Sound on":"Sound off"}</span>`,S.setAttribute("aria-pressed",M?"false":"true"),S.setAttribute("aria-label",M?"Mute sound":"Turn sound on")})}document.addEventListener("click",M=>{if(!(M.target.closest&&M.target.closest("[data-mute]")))return;let w=(si(()=>e.getSettings(),{})||{}).sound!==!1;si(()=>e.setSettings({sound:!w})),$h({...si(()=>e.getSettings(),{}),sound:!w}),y(),w||_a.press()}),y(),d.querySelectorAll("[data-setting]").forEach(M=>{M.addEventListener("change",()=>{let S={[M.dataset.setting]:M.checked};si(()=>e.setSettings(S)),$h({...si(()=>e.getSettings(),{}),...S}),y()})});function g(){let M=si(()=>e.getSettings(),{})||{};d.querySelector('[data-setting="sound"]').checked=!!M.sound,d.querySelector('[data-setting="colorblind"]').checked=!!M.colorblind,d.querySelector('[data-setting="scares"]').checked=M.scares!==!1,d.querySelector("[data-rm-note]").textContent=dr()?"On, because of your device settings.":"Off. You can turn it on in your device settings."}function v(){let M=Um(si(()=>e.getProfile(),null),si(()=>e.streak(r),0)||0);p.querySelector("[data-s-games]").innerHTML=M?Dm(M,null,{title:""}):"<p>You haven't played yet.</p>"}function x(){let M=si(()=>e.streak(r),0)||0;s.querySelector("[data-streak]").textContent=M}x();function _(M){r=M.today,si(()=>e.setSupporter(M.supporter)),x()}return{bar:s,refresh:x,setToday:_,openHowTo:()=>h.showModal()}}function Xh(e,t){let i=document.createElement("dialog");return i.className="sheet",i.id=`dlg-${e}`,i.setAttribute("aria-labelledby",`${e}-title`),i.innerHTML=`<form method="dialog" class="sheet__inner">${t}</form>`,i.addEventListener("keydown",r=>{if(r.key!=="Tab")return;let a=[...i.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(l=>!l.disabled&&l.offsetParent!==null);if(!a.length)return;let n=a[0],s=a[a.length-1];r.shiftKey&&document.activeElement===n?(r.preventDefault(),s.focus()):!r.shiftKey&&document.activeElement===s&&(r.preventDefault(),n.focus())}),i.addEventListener("click",r=>{r.target===i&&i.close()}),document.body.appendChild(i),i}function W_(e){let t=e.querySelector(".topnav__mark"),i=[...e.querySelectorAll(".topnav a")],r=l=>{if(!l){t.style.opacity="0";return}t.style.opacity="",t.style.transform=`translateX(${l.offsetLeft+l.offsetWidth*.28}px) scaleX(${l.offsetWidth*.44})`},a=()=>r(e.querySelector(".topnav [aria-current]"));i.forEach(l=>{l.addEventListener("pointerenter",()=>r(l)),l.addEventListener("focus",()=>r(l)),l.addEventListener("blur",a)}),e.querySelector(".topnav").addEventListener("pointerleave",a),new ResizeObserver(a).observe(e),document.fonts?.ready.then(a);let n=scrollY,s=!1;addEventListener("scroll",()=>{s||(s=!0,requestAnimationFrame(()=>{s=!1;let l=scrollY,o=document.documentElement.scrollHeight-innerHeight;e.style.setProperty("--read",o>40?Math.min(1,Math.max(0,l/o)).toFixed(4):"0"),Math.abs(l-n)>6&&(e.classList.toggle("is-tucked",l>n&&l>120),n=l)}))},{passive:!0}),e.addEventListener("focusin",()=>e.classList.remove("is-tucked"))}var G_,Yh=lt(()=>{Oh();Qs();Al();jh();Th();io();Zs();za();qh();G_=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])});function j_(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function km(e,{minH:t,maxH:i,y:r,fill:a,windows:n}){let s=0,l="",o=[];for(;s<1200;){let c=30+e()*70,u=t+e()*(i-t);if(l+=`M${s.toFixed(1)} ${r}V${(r-u).toFixed(1)}H${(s+c).toFixed(1)}V${r}Z`,n)for(let h=0;h<3;h++)e()<.55&&o.push(`<rect x="${(s+6+e()*(c-14)).toFixed(1)}" y="${(r-u+8+e()*(u-20)).toFixed(1)}" width="3" height="4" />`);s+=c+e()*6}return`<path d="${l}" fill="${a}"/>${n?`<g fill="#F5B83D" opacity="0.55">${o.join("")}</g>`:""}`}function Hm(e,{mode:t="home",reducedMotion:i=!1}={}){let r=j_(27),a=document.createElement("div");a.className="fallback-scene",a.setAttribute("aria-hidden","true"),a.innerHTML=`
    <div class="fb-sky"></div>
    <div class="fb-sun"></div>
    <svg class="fb-far" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="${Bm}">${km(r,{minH:80,maxH:220,y:400,fill:"#2B3266"})}</svg>
    <svg class="fb-near" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="${Bm}">${km(r,{minH:40,maxH:170,y:400,fill:"#1A1F45",windows:!0})}</svg>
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
  `,a.appendChild(n),i&&a.querySelectorAll(".fb-lane").forEach(o=>{o.style.animation="none"});let s=1,l={tier:"fallback",isFallback:!0,setScroll(o){let c=Math.max(0,Math.min(1,o));a.style.setProperty("--p",c.toFixed(3)),a.style.setProperty("--dawn",Math.max(0,(c-.78)/.22).toFixed(3))},setPointer(){},goToDistrict(o){let c=t==="beyond"?3:5;return a.style.setProperty("--p",(o/c).toFixed(3)),a.style.setProperty("--dawn",t!=="beyond"&&o>=c?"1":"0"),Promise.resolve()},takeSideStreet(){s*=-1;let o=a.querySelector(".fb-you");return o.style.transform=`translateX(${s*24}px)`,new Promise(c=>setTimeout(c,i?0:600))},deadEnd(){},gridlock(){return a.classList.add("is-gridlock"),new Promise(o=>setTimeout(o,i?0:900))},escape(){return a.style.setProperty("--dawn",t==="beyond"?"0":"1"),new Promise(o=>setTimeout(o,i?0:1200))},setDim(o){a.classList.toggle("is-dim",!!o)},setPaused(){},reset(){a.classList.remove("is-gridlock")},dispose(){a.remove()}};return t==="home"&&l.setScroll(0),l}var Bm,Vm=lt(()=>{Bm="http://www.w3.org/2000/svg"});var Gm=lt(()=>{});var Zi={};$s(Zi,{ACESFilmicToneMapping:()=>ip,AddEquation:()=>xn,AddOperation:()=>Kg,AdditiveAnimationBlendMode:()=>pp,AdditiveBlending:()=>sr,AgXToneMapping:()=>ap,AlphaFormat:()=>hp,AlwaysCompare:()=>gp,AlwaysDepth:()=>Pc,AlwaysStencilFunc:()=>nv,AmbientLight:()=>H1,AnimationAction:()=>K1,AnimationClip:()=>Vo,AnimationLoader:()=>Fw,AnimationMixer:()=>uS,AnimationObjectGroup:()=>lS,AnimationUtils:()=>Rw,ArcCurve:()=>jv,ArrayCamera:()=>X1,ArrowHelper:()=>US,AttachedBindMode:()=>Bd,Audio:()=>J1,AudioAnalyser:()=>Kw,AudioContext:()=>jp,AudioListener:()=>Yw,AudioLoader:()=>jw,AxesHelper:()=>DS,BackSide:()=>xi,BasicDepthPacking:()=>rv,BasicShadowMap:()=>J_,BatchedMesh:()=>Lv,BezierInterpolant:()=>N1,Bone:()=>wp,BooleanKeyframeTrack:()=>In,Box2:()=>ey,Box3:()=>Vi,Box3Helper:()=>NS,BoxGeometry:()=>or,BoxHelper:()=>IS,BufferAttribute:()=>pt,BufferGeometry:()=>Je,BufferGeometryLoader:()=>$1,ByteType:()=>op,Cache:()=>la,Camera:()=>Gu,CameraHelper:()=>LS,CanvasTexture:()=>Ln,CapsuleGeometry:()=>Uv,CatmullRomCurve3:()=>Xr,CineonToneMapping:()=>tp,CircleGeometry:()=>Ov,ClampToEdgeWrapping:()=>nr,Clock:()=>gS,Color:()=>Q,ColorKeyframeTrack:()=>Hp,ColorManagement:()=>Tt,Compatibility:()=>OM,CompressedArrayTexture:()=>qb,CompressedCubeTexture:()=>$b,CompressedTexture:()=>Uu,CompressedTextureLoader:()=>Uw,ConeGeometry:()=>Rp,ConstantAlphaFactor:()=>Yg,ConstantColorFactor:()=>$g,Controls:()=>zS,CubeCamera:()=>qu,CubeDepthTexture:()=>Tp,CubeReflectionMapping:()=>Wr,CubeRefractionMapping:()=>La,CubeTexture:()=>Xo,CubeTextureLoader:()=>Dw,CubicBezierCurve:()=>Pp,CubicBezierCurve3:()=>qv,CubicInterpolant:()=>L1,CullFaceBack:()=>Dd,CullFaceFront:()=>Lg,CullFaceFrontBack:()=>Y_,CullFaceNone:()=>Pg,Curve:()=>_r,CurvePath:()=>$v,CustomBlending:()=>Ng,CustomToneMapping:()=>rp,CylinderGeometry:()=>Cs,Cylindrical:()=>yS,Data3DTexture:()=>Pu,DataArrayTexture:()=>Cu,DataTexture:()=>Gi,DataTextureLoader:()=>Ow,DataUtils:()=>VS,DecrementStencilOp:()=>mM,DecrementWrapStencilOp:()=>vM,DefaultLoadingManager:()=>D1,DepthFormat:()=>ha,DepthStencilFormat:()=>sa,DepthTexture:()=>Rn,DetachedBindMode:()=>Qg,DirectionalLight:()=>k1,DirectionalLightHelper:()=>PS,DiscreteInterpolant:()=>I1,DodecahedronGeometry:()=>Vv,DoubleSide:()=>Ci,DstAlphaFactor:()=>Vg,DstColorFactor:()=>Wg,DynamicCopyUsage:()=>LM,DynamicDrawUsage:()=>qo,DynamicReadUsage:()=>RM,EdgesGeometry:()=>Wv,EllipseCurve:()=>Du,EqualCompare:()=>lv,EqualDepth:()=>Ic,EqualStencilFunc:()=>MM,EquirectangularReflectionMapping:()=>xs,EquirectangularRefractionMapping:()=>_s,Euler:()=>vr,EventDispatcher:()=>$r,ExternalTexture:()=>Ap,ExtrudeGeometry:()=>Qv,FileLoader:()=>Fa,Float16BufferAttribute:()=>Eb,Float32BufferAttribute:()=>we,FloatType:()=>Pi,Fog:()=>Iu,FogExp2:()=>_v,FramebufferTexture:()=>jb,FrontSide:()=>ua,Frustum:()=>An,FrustumArray:()=>Sp,GLBufferAttribute:()=>mS,GLSL1:()=>NM,GLSL3:()=>Hd,GreaterCompare:()=>cv,GreaterDepth:()=>Fc,GreaterEqualCompare:()=>mp,GreaterEqualDepth:()=>Nc,GreaterEqualStencilFunc:()=>EM,GreaterStencilFunc:()=>wM,GridHelper:()=>RS,Group:()=>Xi,HTMLTexture:()=>Xb,HalfFloatType:()=>qr,HemisphereLight:()=>O1,HemisphereLightHelper:()=>AS,IcosahedronGeometry:()=>t1,ImageBitmapLoader:()=>Ww,ImageLoader:()=>Go,ImageUtils:()=>mv,IncrementStencilOp:()=>fM,IncrementWrapStencilOp:()=>gM,InstancedBufferAttribute:()=>Tr,InstancedBufferGeometry:()=>ju,InstancedInterleavedBuffer:()=>q1,InstancedMesh:()=>Pn,Int16BufferAttribute:()=>wb,Int32BufferAttribute:()=>Sb,Int8BufferAttribute:()=>_b,IntType:()=>_u,InterleavedBuffer:()=>Nu,InterleavedBufferAttribute:()=>Oo,Interpolant:()=>Ls,InterpolateBezier:()=>kd,InterpolateDiscrete:()=>Lo,InterpolateLinear:()=>pu,InterpolateSmooth:()=>Sc,InterpolationSamplingMode:()=>DM,InterpolationSamplingType:()=>UM,InvertStencilOp:()=>yM,KeepStencilOp:()=>Ec,KeyframeTrack:()=>Cr,LOD:()=>Tv,LatheGeometry:()=>r1,Layers:()=>Lu,LessCompare:()=>ov,LessDepth:()=>Lc,LessEqualCompare:()=>fp,LessEqualDepth:()=>bs,LessEqualStencilFunc:()=>bM,LessStencilFunc:()=>_M,Light:()=>Ja,LightProbe:()=>G1,LightShadow:()=>Vu,Line:()=>Ya,Line3:()=>bS,LineBasicMaterial:()=>Ji,LineCurve:()=>Lp,LineCurve3:()=>Ou,LineDashedMaterial:()=>R1,LineLoop:()=>Iv,LineSegments:()=>da,LinearFilter:()=>li,LinearInterpolant:()=>kp,LinearMipMapLinearFilter:()=>tM,LinearMipMapNearestFilter:()=>eM,LinearMipmapLinearFilter:()=>jr,LinearMipmapNearestFilter:()=>sp,LinearSRGBColorSpace:()=>Na,LinearToneMapping:()=>Qd,LinearTransfer:()=>No,Loader:()=>lr,LoaderUtils:()=>qd,LoadingManager:()=>Gp,LoopOnce:()=>ev,LoopPingPong:()=>iv,LoopRepeat:()=>tv,MOUSE:()=>$_,Material:()=>Ni,MaterialBlending:()=>Z_,MaterialLoader:()=>W1,MathUtils:()=>yr,Matrix2:()=>xS,Matrix3:()=>xt,Matrix4:()=>tt,MaxEquation:()=>Og,Mesh:()=>At,MeshBasicMaterial:()=>xr,MeshDepthMaterial:()=>zp,MeshDistanceMaterial:()=>Bp,MeshLambertMaterial:()=>T1,MeshMatcapMaterial:()=>A1,MeshNormalMaterial:()=>E1,MeshPhongMaterial:()=>w1,MeshPhysicalMaterial:()=>b1,MeshStandardMaterial:()=>Op,MeshToonMaterial:()=>S1,MinEquation:()=>Dg,MirroredRepeatWrapping:()=>Ro,MixOperation:()=>Zg,MultiplyBlending:()=>zd,MultiplyOperation:()=>Wo,NearestFilter:()=>Vt,NearestMipMapLinearFilter:()=>Q_,NearestMipMapNearestFilter:()=>K_,NearestMipmapLinearFilter:()=>Dc,NearestMipmapNearestFilter:()=>_o,NeutralToneMapping:()=>np,NeverCompare:()=>sv,NeverDepth:()=>Cc,NeverStencilFunc:()=>xM,NoBlending:()=>bn,NoColorSpace:()=>Aa,NoNormalPacking:()=>cM,NoToneMapping:()=>ca,NormalAnimationBlendMode:()=>Tu,NormalBlending:()=>qa,NormalGAPacking:()=>hM,NormalRGPacking:()=>uM,NotEqualCompare:()=>uv,NotEqualDepth:()=>Uc,NotEqualStencilFunc:()=>SM,NumberKeyframeTrack:()=>ku,Object3D:()=>Zt,ObjectLoader:()=>Vw,ObjectSpaceNormalMap:()=>av,OctahedronGeometry:()=>Up,OneFactor:()=>Bg,OneMinusConstantAlphaFactor:()=>Jg,OneMinusConstantColorFactor:()=>Xg,OneMinusDstAlphaFactor:()=>Gg,OneMinusDstColorFactor:()=>jg,OneMinusSrcAlphaFactor:()=>Kd,OneMinusSrcColorFactor:()=>Hg,OrthographicCamera:()=>Wu,PCFShadowMap:()=>xo,PCFSoftShadowMap:()=>Ig,PMREMGenerator:()=>Yd,Path:()=>zo,PerspectiveCamera:()=>gi,Plane:()=>Hr,PlaneGeometry:()=>Fi,PlaneHelper:()=>FS,PointLight:()=>B1,PointLightHelper:()=>ES,Points:()=>Rr,PointsMaterial:()=>Ep,PolarGridHelper:()=>CS,PolyhedronGeometry:()=>Ps,PositionalAudio:()=>Zw,PropertyBinding:()=>Jt,PropertyMixer:()=>Z1,QuadraticBezierCurve:()=>Ip,QuadraticBezierCurve3:()=>Np,Quaternion:()=>wi,QuaternionKeyframeTrack:()=>Hu,QuaternionLinearInterpolant:()=>U1,R11_EAC_Format:()=>Wc,RED_GREEN_RGTC2_Format:()=>Po,RED_RGTC1_Format:()=>uu,REVISION:()=>q_,RG11_EAC_Format:()=>Co,RGBADepthPacking:()=>sM,RGBAFormat:()=>Li,RGBAIntegerFormat:()=>Eu,RGBA_ASTC_10x10_Format:()=>au,RGBA_ASTC_10x5_Format:()=>tu,RGBA_ASTC_10x6_Format:()=>iu,RGBA_ASTC_10x8_Format:()=>ru,RGBA_ASTC_12x10_Format:()=>nu,RGBA_ASTC_12x12_Format:()=>su,RGBA_ASTC_4x4_Format:()=>$c,RGBA_ASTC_5x4_Format:()=>Xc,RGBA_ASTC_5x5_Format:()=>Yc,RGBA_ASTC_6x5_Format:()=>Jc,RGBA_ASTC_6x6_Format:()=>Zc,RGBA_ASTC_8x5_Format:()=>Kc,RGBA_ASTC_8x6_Format:()=>Qc,RGBA_ASTC_8x8_Format:()=>eu,RGBA_BPTC_Format:()=>ou,RGBA_ETC2_EAC_Format:()=>Gc,RGBA_PVRTC_2BPPV1_Format:()=>kc,RGBA_PVRTC_4BPPV1_Format:()=>Bc,RGBA_S3TC_DXT1_Format:()=>bo,RGBA_S3TC_DXT3_Format:()=>wo,RGBA_S3TC_DXT5_Format:()=>So,RGBDepthPacking:()=>oM,RGBFormat:()=>dp,RGBIntegerFormat:()=>iM,RGB_BPTC_SIGNED_Format:()=>lu,RGB_BPTC_UNSIGNED_Format:()=>cu,RGB_ETC1_Format:()=>Hc,RGB_ETC2_Format:()=>Vc,RGB_PVRTC_2BPPV1_Format:()=>zc,RGB_PVRTC_4BPPV1_Format:()=>Oc,RGB_S3TC_DXT1_Format:()=>Mo,RGDepthPacking:()=>lM,RGFormat:()=>$a,RGIntegerFormat:()=>Su,RawShaderMaterial:()=>Dp,Ray:()=>Rs,Raycaster:()=>Xp,RectAreaLight:()=>V1,RedFormat:()=>wu,RedIntegerFormat:()=>jo,ReinhardToneMapping:()=>ep,RenderObjectRefreshType:()=>zM,RenderTarget:()=>_p,RenderTarget3D:()=>hS,RepeatWrapping:()=>Sn,ReplaceStencilOp:()=>pM,ReverseSubtractEquation:()=>Ug,RingGeometry:()=>zu,SIGNED_R11_EAC_Format:()=>jc,SIGNED_RED_GREEN_RGTC2_Format:()=>du,SIGNED_RED_RGTC1_Format:()=>hu,SIGNED_RG11_EAC_Format:()=>qc,SRGBColorSpace:()=>rr,SRGBTransfer:()=>Wt,Scene:()=>As,ShaderChunk:()=>wt,ShaderLib:()=>Gr,ShaderMaterial:()=>Lt,ShadowMaterial:()=>x1,Shape:()=>Yo,ShapeGeometry:()=>l1,ShapePath:()=>OS,ShapeUtils:()=>Ca,ShortType:()=>lp,Skeleton:()=>Rv,SkeletonHelper:()=>SS,SkinnedMesh:()=>Av,Source:()=>ob,Sphere:()=>ti,SphereGeometry:()=>Yr,Spherical:()=>vS,SphericalHarmonics3:()=>Wp,SplineCurve:()=>Fp,SpotLight:()=>z1,SpotLightHelper:()=>wS,Sprite:()=>Fu,SpriteMaterial:()=>$o,SrcAlphaFactor:()=>Zd,SrcAlphaSaturateFactor:()=>qg,SrcColorFactor:()=>kg,StaticCopyUsage:()=>PM,StaticDrawUsage:()=>Au,StaticReadUsage:()=>AM,StereoCamera:()=>qw,StreamCopyUsage:()=>IM,StreamDrawUsage:()=>TM,StreamReadUsage:()=>CM,StringKeyframeTrack:()=>Nn,SubtractEquation:()=>Fg,SubtractiveBlending:()=>Od,TOUCH:()=>X_,TangentSpaceNormalMap:()=>Ia,TetrahedronGeometry:()=>h1,Texture:()=>Ti,TextureLoader:()=>zw,TextureSource:()=>oa,TextureUtils:()=>$S,Timer:()=>Y1,TimestampQuery:()=>FM,TorusGeometry:()=>Bu,TorusKnotGeometry:()=>f1,Triangle:()=>Do,TriangleFanDrawMode:()=>nM,TriangleStripDrawMode:()=>aM,TrianglesDrawMode:()=>rM,TubeGeometry:()=>g1,UVMapping:()=>xu,Uint16BufferAttribute:()=>Mp,Uint32BufferAttribute:()=>bp,Uint8BufferAttribute:()=>Mb,Uint8ClampedBufferAttribute:()=>bb,Uniform:()=>dS,UniformsGroup:()=>fS,UniformsLib:()=>ze,UniformsUtils:()=>M1,UnsignedByteType:()=>ar,UnsignedInt101111Type:()=>up,UnsignedInt248Type:()=>En,UnsignedInt5999Type:()=>cp,UnsignedIntType:()=>Er,UnsignedShort4444Type:()=>Mu,UnsignedShort5551Type:()=>bu,UnsignedShortType:()=>ws,VSMShadowMap:()=>gs,Vector2:()=>re,Vector3:()=>R,Vector4:()=>zt,VectorKeyframeTrack:()=>Vp,VideoFrameTexture:()=>Wb,VideoTexture:()=>Nv,WebGL3DRenderTarget:()=>ub,WebGLArrayRenderTarget:()=>cb,WebGLCoordinateSystem:()=>gr,WebGLCubeRenderTarget:()=>$u,WebGLRenderTarget:()=>Yi,WebGLRenderer:()=>Jo,WebGLUtils:()=>fy,WebGPUCoordinateSystem:()=>Tn,WebXRController:()=>Ac,WireframeGeometry:()=>y1,WrapAroundEnding:()=>Io,ZeroCurvatureEnding:()=>_n,ZeroFactor:()=>zg,ZeroSlopeEnding:()=>Mn,ZeroStencilOp:()=>dM,createCanvasElement:()=>pv,error:()=>Qe,getConsoleFunction:()=>HM,log:()=>Uo,setConsoleFunction:()=>kM,warn:()=>Oe,warnOnce:()=>Hi});function BM(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Wm(e,t){let i=e.length;for(e.push(t);i>0;){let r=i-1>>1;if(e[r]<=t)break;e[i]=e[r],i=r}e[i]=t}function jm(e){let t=e[0],i=e.pop(),r=e.length;if(r===0)return t;let a=0,n;for(;(n=2*a+1)<r&&(n+1<r&&e[n+1]<e[n]&&n++,!(e[n]>=i));)e[a]=e[n],a=n;return e[a]=i,t}function vs(e,t){return new hv[e](t)}function dv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Fo(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function pv(){let e=Fo("canvas");return e.style.display="block",e}function kM(e){Xa=e}function HM(){return Xa}function Uo(...e){let t="THREE."+e.shift();Xa?Xa("log",t,...e):console.log(t,...e)}function fv(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Oe(...e){e=fv(e);let t="THREE."+e.shift();if(Xa)Xa("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Qe(...e){e=fv(e);let t="THREE."+e.shift();if(Xa)Xa("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Hi(...e){let t=e.join(" ");t in qm||(qm[t]=!0,Oe(...e))}function VM(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function Ar(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(zi[e&255]+zi[e>>8&255]+zi[e>>16&255]+zi[e>>24&255]+"-"+zi[t&255]+zi[t>>8&255]+"-"+zi[t>>16&15|64]+zi[t>>24&255]+"-"+zi[i&63|128]+zi[i>>8&255]+"-"+zi[i>>16&255]+zi[i>>24&255]+zi[r&255]+zi[r>>8&255]+zi[r>>16&255]+zi[r>>24&255]).toLowerCase()}function ht(e,t,i){return Math.max(t,Math.min(i,e))}function vp(e,t){return(e%t+t)%t}function WM(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function jM(e,t,i){return e!==t?(i-e)/(t-e):0}function Eo(e,t,i){return(1-i)*e+i*t}function qM(e,t,i,r){return Eo(e,t,1-Math.exp(-i*r))}function $M(e,t=1){return t-Math.abs(vp(e,t*2)-t)}function XM(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function YM(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function JM(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ZM(e,t){return e+Math.random()*(t-e)}function KM(e){return e*(.5-Math.random())}function QM(e){e!==void 0&&($m=e);let t=$m+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eb(e){return e*wn}function tb(e){return e*Ss}function ib(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function rb(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function fu(e){return Math.pow(2,Math.floor(Math.log2(e)))}function ab(e,t,i,r,a){let n=Math.cos,s=Math.sin,l=n(i/2),o=s(i/2),c=n((t+r)/2),u=s((t+r)/2),h=n((t-r)/2),d=s((t-r)/2),p=n((r-t)/2),m=s((r-t)/2);switch(a){case"XYX":e.set(l*u,o*h,o*d,l*c);break;case"YZY":e.set(o*d,l*u,o*h,l*c);break;case"ZXZ":e.set(o*h,o*d,l*u,l*c);break;case"XZX":e.set(l*u,o*m,o*p,l*c);break;case"YXY":e.set(o*p,l*u,o*m,l*c);break;case"ZYZ":e.set(o*m,o*p,l*u,l*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ru(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Ru(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function xp(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Ru(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function nb(){let e={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Wt&&(a.r=Pa(a.r),a.g=Pa(a.g),a.b=Pa(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Wt&&(a.r=Ms(a.r),a.g=Ms(a.g),a.b=Ms(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Aa?No:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Na]:{primaries:t,whitePoint:r,transfer:No,toXYZ:Ym,fromXYZ:Jm,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:rr},outputColorSpaceConfig:{drawingBufferColorSpace:rr}},[rr]:{primaries:t,whitePoint:r,transfer:Wt,toXYZ:Ym,fromXYZ:Jm,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:rr}}}),e}function Pa(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ms(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function Kh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?mv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}function rd(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function hd(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){un.fromArray(e,n);let l=a.x*Math.abs(un.x)+a.y*Math.abs(un.y)+a.z*Math.abs(un.z),o=t.dot(un),c=i.dot(un),u=r.dot(un);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}function n0(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ar()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}function zl(e,t,i,r,a,n){os.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(lo.x=n*os.x-a*os.y,lo.y=a*os.x+n*os.y):lo.copy(os),e.copy(t),e.x+=lo.x,e.y+=lo.y,e.applyMatrix4(Ev)}function Lb(e,t,i,r,a,n,s,l){let o;if(t.side===xi?o=r.intersectTriangle(s,n,a,!0,l):o=r.intersectTriangle(a,n,s,t.side===ua,l),o===null)return null;Jl.copy(l),Jl.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(Jl);return c<i.near||c>i.far?null:{distance:c,point:Jl.clone(),object:e}}function Zl(e,t,i,r,a,n,s,l,o,c){e.getVertexAttribute("position",l,Gl),e.getVertexAttribute("position",o,Wl),e.getVertexAttribute("position",c,jl);let u=Lb(e,t,i,r,Gl,Wl,jl,f0);if(u){let h=new R;Do.getBarycoord(f0,Gl,Wl,jl,h),a&&(e.getVertexAttribute("uv",l,ql),e.getVertexAttribute("uv",o,$l),e.getVertexAttribute("uv",c,Xl),u.uv=new re().addScaledVector(ql,h.x).addScaledVector($l,h.y).addScaledVector(Xl,h.z)),n&&(e.getVertexAttribute("uv1",l,ql),e.getVertexAttribute("uv1",o,$l),e.getVertexAttribute("uv1",c,Xl),u.uv1=new re().addScaledVector(ql,h.x).addScaledVector($l,h.y).addScaledVector(Xl,h.z)),s&&(e.getVertexAttribute("normal",l,h0),e.getVertexAttribute("normal",o,d0),e.getVertexAttribute("normal",c,p0),u.normal=new R().addScaledVector(h0,h.x).addScaledVector(d0,h.y).addScaledVector(p0,h.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new R,materialIndex:0};Do.getNormal(Gl,Wl,jl,d.normal),u.face=d,u.barycoord=h}return u}function Ub(e,t){return e-t}function Db(e,t){return e.z-t.z}function Ob(e,t){return t.z-e.z}function Gb(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function ra(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}function ac(e,t,i,r,a,n,s){let l=e.geometry.attributes.position;if(mu.fromBufferAttribute(l,a),gu.fromBufferAttribute(l,n),i.distanceSqToSegment(mu,gu,bd,T0)>r)return;bd.applyMatrix4(e.matrixWorld);let o=t.ray.origin.distanceTo(bd);if(!(o<t.near||o>t.far))return{distance:o,point:T0.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}function P0(e,t,i,r,a,n,s){let l=Vd.distanceSqToPoint(e);if(l<i){let o=new R;Vd.closestPointToPoint(e,o),o.applyMatrix4(r);let c=a.ray.origin.distanceTo(o);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function Cp(){let e=0,t=0,i=0,r=0;function a(n,s,l,o){e=n,t=l,i=-3*n+3*s-2*l-o,r=2*n-2*s+l+o}return{initCatmullRom:function(n,s,l,o,c){a(s,l,c*(l-n),c*(o-s))},initNonuniformCatmullRom:function(n,s,l,o,c,u,h){let d=(s-n)/c-(l-n)/(c+u)+(l-s)/u,p=(l-s)/u-(o-s)/(u+h)+(o-l)/h;d*=u,p*=u,a(s,l,d,p)},calc:function(n){let s=n*n,l=s*n;return e+t*n+i*s+r*l}}}function N0(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,l=e*e,o=e*l;return(2*i-2*r+n+s)*o+(-3*i+3*r-2*n-s)*l+n*e+i}function Yb(e,t){let i=1-e;return i*i*t}function Jb(e,t){return 2*(1-e)*e*t}function Zb(e,t){return e*e*t}function To(e,t,i,r){return Yb(e,t)+Jb(e,i)+Zb(e,r)}function Kb(e,t){let i=1-e;return i*i*i*t}function Qb(e,t){let i=1-e;return 3*i*i*e*t}function ew(e,t){return 3*(1-e)*e*e*t}function tw(e,t){return e*e*e*t}function Ao(e,t,i,r,a){return Kb(e,t)+Qb(e,i)+ew(e,r)+tw(e,a)}function iw(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Xv(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let l,o,c;if(r&&(n=ow(e,t,n,i)),e.length>80*i){l=e[0],o=e[1];let u=l,h=o;for(let d=i;d<a;d+=i){let p=e[d],m=e[d+1];p<l&&(l=p),m<o&&(o=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-l,h-o),c=c!==0?32767/c:0}return Bo(n,s,i,l,o,c,0),s}function Xv(e,t,i,r,a){let n;if(a===yw(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=F0(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=F0(s/r|0,e[s],e[s+1],n);return n&&Es(n,n.next)&&(Ho(n),n=n.next),n}function Cn(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Es(i,i.next)||oi(i.prev,i,i.next)===0)){if(Ho(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Bo(e,t,i,r,a,n,s){if(!e)return;!s&&n&&dw(e,r,a,n);let l=e;for(;e.prev!==e.next;){let o=e.prev,c=e.next;if(n?aw(e,r,a,n):rw(e)){t.push(o.i,e.i,c.i),Ho(e),e=c.next,l=c.next;continue}if(e=c,e===l){s?s===1?(e=nw(Cn(e),t),Bo(e,t,i,r,a,n,2)):s===2&&sw(e,t,i,r,a,n):Bo(Cn(e),t,i,r,a,n,1);break}}}function rw(e){let t=e.prev,i=e,r=e.next;if(oi(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,l=t.y,o=i.y,c=r.y,u=Math.min(a,n,s),h=Math.min(l,o,c),d=Math.max(a,n,s),p=Math.max(l,o,c),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=p&&vo(a,l,n,o,s,c,m.x,m.y)&&oi(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function aw(e,t,i,r){let a=e.prev,n=e,s=e.next;if(oi(a,n,s)>=0)return!1;let l=a.x,o=n.x,c=s.x,u=a.y,h=n.y,d=s.y,p=Math.min(l,o,c),m=Math.min(u,h,d),y=Math.max(l,o,c),g=Math.max(u,h,d),v=Gd(p,m,t,i,r),x=Gd(y,g,t,i,r),_=e.prevZ,M=e.nextZ;for(;_&&_.z>=v&&M&&M.z<=x;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=g&&_!==a&&_!==s&&vo(l,u,o,h,c,d,_.x,_.y)&&oi(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=g&&M!==a&&M!==s&&vo(l,u,o,h,c,d,M.x,M.y)&&oi(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=v;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=g&&_!==a&&_!==s&&vo(l,u,o,h,c,d,_.x,_.y)&&oi(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=g&&M!==a&&M!==s&&vo(l,u,o,h,c,d,M.x,M.y)&&oi(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function nw(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Es(r,a)&&Jv(r,i,i.next,a)&&ko(r,a)&&ko(a,r)&&(t.push(r.i,i.i,a.i),Ho(i),Ho(i.next),i=e=a),i=i.next}while(i!==e);return Cn(i)}function sw(e,t,i,r,a,n){let s=e;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&mw(s,l)){let o=Zv(s,l);s=Cn(s,s.next),o=Cn(o,o.next),Bo(s,t,i,r,a,n,0),Bo(o,t,i,r,a,n,0);return}l=l.next}s=s.next}while(s!==e)}function ow(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let l=t[n]*r,o=n<s-1?t[n+1]*r:e.length,c=Xv(e,l,o,r,!1);c===c.next&&(c.steiner=!0),a.push(fw(c))}a.sort(lw);for(let n=0;n<a.length;n++)i=cw(a[n],i);return i}function lw(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function cw(e,t){let i=uw(e,t);if(!i)return t;let r=Zv(i,e);return Cn(r,r.next),Cn(i,i.next)}function uw(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(Es(e,i))return i;do{if(Es(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let h=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(h<=r&&h>n&&(n=h,s=i.x<i.next.x?i:i.next,h===r))return s}i=i.next}while(i!==t);if(!s)return null;let l=s,o=s.x,c=s.y,u=1/0;i=s;do{if(r>=i.x&&i.x>=o&&r!==i.x&&Yv(a<c?r:n,a,o,c,a<c?n:r,a,i.x,i.y)){let h=Math.abs(a-i.y)/(r-i.x);ko(i,e)&&(h<u||h===u&&(i.x>s.x||i.x===s.x&&hw(s,i)))&&(s=i,u=h)}i=i.next}while(i!==l);return s}function hw(e,t){return oi(e.prev,e,t.prev)<0&&oi(t.next,e,e.next)<0}function dw(e,t,i,r){let a=e;do a.z===0&&(a.z=Gd(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,pw(a)}function pw(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,l=0;for(let c=0;c<i&&(l++,s=s.nextZ,!!s);c++);let o=i;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,l--):(a=s,s=s.nextZ,o--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function Gd(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function fw(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Yv(e,t,i,r,a,n,s,l){return(a-s)*(t-l)>=(e-s)*(n-l)&&(e-s)*(r-l)>=(i-s)*(t-l)&&(i-s)*(n-l)>=(a-s)*(r-l)}function vo(e,t,i,r,a,n,s,l){return!(e===s&&t===l)&&Yv(e,t,i,r,a,n,s,l)}function mw(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!gw(e,t)&&(ko(e,t)&&ko(t,e)&&vw(e,t)&&(oi(e.prev,e,t.prev)||oi(e,t.prev,t))||Es(e,t)&&oi(e.prev,e,e.next)>0&&oi(t.prev,t,t.next)>0)}function oi(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Es(e,t){return e.x===t.x&&e.y===t.y}function Jv(e,t,i,r){let a=hc(oi(e,t,i)),n=hc(oi(e,t,r)),s=hc(oi(i,r,e)),l=hc(oi(i,r,t));return!!(a!==n&&s!==l||a===0&&uc(e,i,t)||n===0&&uc(e,r,t)||s===0&&uc(i,e,r)||l===0&&uc(i,t,r))}function uc(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function hc(e){return e>0?1:e<0?-1:0}function gw(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Jv(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function ko(e,t){return oi(e.prev,e,e.next)<0?oi(e,t,e.next)>=0&&oi(e,e.prev,t)>=0:oi(e,t,e.prev)<0||oi(e,e.next,t)<0}function vw(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Zv(e,t){let i=Wd(e.i,e.x,e.y),r=Wd(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function F0(e,t,i,r){let a=Wd(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Ho(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Wd(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yw(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function U0(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function D0(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}function Mw(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}function bw(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}function O0(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}function Ts(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(B0(a))a.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(B0(a[0])){let n=[];for(let s=0,l=a.length;s<l;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function $i(e){let t={};for(let i=0;i<e.length;i++){let r=Ts(e[i]);for(let a in r)t[a]=r[a]}return t}function B0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ww(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function _1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tt.workingColorSpace}function Vr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ys(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function C1(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function jd(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let l=i[n]*t;for(let o=0;o!==t;++o)a[s++]=e[l+o]}return a}function P1(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push(...s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}function Tw(e,t,i,r,a=30){let n=e.clone();n.name=t;let s=[];for(let o=0;o<n.tracks.length;++o){let c=n.tracks[o],u=c.getValueSize(),h=[],d=[];for(let p=0;p<c.times.length;++p){let m=c.times[p]*a;if(!(m<i||m>=r)){h.push(c.times[p]);for(let y=0;y<u;++y)d.push(c.values[p*u+y])}}h.length!==0&&(c.times=Vr(h,c.times.constructor),c.values=Vr(d,c.values.constructor),s.push(c))}n.tracks=s;let l=1/0;for(let o=0;o<n.tracks.length;++o)l>n.tracks[o].times[0]&&(l=n.tracks[o].times[0]);for(let o=0;o<n.tracks.length;++o)n.tracks[o].shift(-1*l);return n.resetDuration(),n}function Aw(e,t=0,i=e,r=30){r<=0&&(r=30);let a=i.tracks.length,n=t/r;for(let s=0;s<a;++s){let l=i.tracks[s],o=l.ValueTypeName;if(o==="bool"||o==="string")continue;let c=e.tracks.find(function(v){return v.name===l.name&&v.ValueTypeName===o});if(c===void 0)continue;let u=0,h=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let m=l.times.length-1,y;if(n<=l.times[0]){let v=u,x=h-u;y=l.values.slice(v,x)}else if(n>=l.times[m]){let v=m*h+u,x=v+h-u;y=l.values.slice(v,x)}else{let v=l.createInterpolant();v.evaluate(n),y=v.resultBuffer.slice()}o==="quaternion"&&new wi().fromArray(y).normalize().conjugate().toArray(y);let g=c.times.length;for(let v=0;v<g;++v)if(o==="quaternion")for(let x=0;x<p;x+=4){let _=v*p+x;wi.multiplyQuaternionsFlat(c.values,_,y,0,c.values,_)}else{let x=v*p+d,_=p-d*2;for(let M=0;M<_;++M)c.values[x+M]-=y[M]}}return e.blendMode=pp,e}function F1(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function Cw(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Pw(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let l=F1(n,t,i,r,a)-e;if(Math.abs(l)<1e-10)break;let o=Cw(n,t,i,r,a);if(Math.abs(o)<1e-10)break;n=Math.max(0,Math.min(1,n-l/o))}return n}function k0(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function H0(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function Lw(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ku;case"vector":case"vector2":case"vector3":case"vector4":return Vp;case"color":return Hp;case"quaternion":return Hu;case"bool":case"boolean":return In;case"string":return Nn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Iw(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Lw(e.type);if(e.times===void 0){let r=[],a=[];P1(e.keys,r,a,"value"),e.times=r,e.values=a}let i;return t.parse!==void 0?i=t.parse(e):i=new t(e.name,e.times,e.values,e.interpolation),ys(e.settings)&&(i.settings={inTangents:Vr(e.settings.inTangents,Float32Array),outTangents:Vr(e.settings.outTangents,Float32Array)}),i}function V0(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function $w(){this._document.hidden===!1&&this.reset()}function eg(e,t){return e.distance-t.distance}function $d(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,l=n.length;s<l;s++)$d(n[s],t,i,!0)}}function ty(e){let t=[];e.isBone===!0&&t.push(e);for(let i=0;i<e.children.length;i++)t.push(...ty(e.children[i]));return t}function mi(e,t,i,r,a,n,s){xc.set(a,n,s).unproject(r);let l=t[e];if(l!==void 0){let o=i.getAttribute("position");for(let c=0,u=l.length;c<u;c++)o.setXYZ(l[c],xc.x,xc.y,xc.z)}}function BS(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(r[o]=0,r[o|256]=32768,a[o]=24,a[o|256]=24):c<-14?(r[o]=1024>>-c-14,r[o|256]=1024>>-c-14|32768,a[o]=-c-1,a[o|256]=-c-1):c<=15?(r[o]=c+15<<10,r[o|256]=c+15<<10|32768,a[o]=13,a[o|256]=13):c<128?(r[o]=31744,r[o|256]=64512,a[o]=24,a[o|256]=24):(r[o]=31744,r[o|256]=64512,a[o]=13,a[o|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,n[o]=c|u}for(let o=1024;o<2048;++o)n[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:l}}function kS(e){Math.abs(e)>65504&&Oe("DataUtils.toHalfFloat(): Value out of range."),e=ht(e,-65504,65504),Ra.floatView[0]=e;let t=Ra.uint32View[0],i=t>>23&511;return Ra.baseTable[i]+((t&8388607)>>Ra.shiftTable[i])}function HS(e){let t=e>>10;return Ra.uint32View[0]=Ra.mantissaTable[Ra.offsetTable[t]+(e&1023)]+Ra.exponentTable[t],Ra.floatView[0]}function GS(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function WS(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function jS(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function Xd(e,t,i,r){let a=qS(r);switch(i){case hp:return e*t;case wu:return e*t/a.components*a.byteLength;case jo:return e*t/a.components*a.byteLength;case $a:return e*t*2/a.components*a.byteLength;case Su:return e*t*2/a.components*a.byteLength;case dp:return e*t*3/a.components*a.byteLength;case Li:return e*t*4/a.components*a.byteLength;case Eu:return e*t*4/a.components*a.byteLength;case Mo:case bo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wo:case So:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zc:case kc:return Math.max(e,16)*Math.max(t,8)/4;case Oc:case Bc:return Math.max(e,8)*Math.max(t,8)/2;case Hc:case Vc:case Wc:case jc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Gc:case Co:case qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case eu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case iu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ru:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ou:case lu:case cu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case uu:case hu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Po:case du:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qS(e){switch(e){case ar:case op:return{byteLength:1,components:1};case ws:case lp:case qr:return{byteLength:2,components:1};case Mu:case bu:return{byteLength:2,components:4};case Er:case _u:case Pi:return{byteLength:4,components:1};case cp:case up:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}function iy(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function XS(e){let t=new WeakMap;function i(o,c){let u=o.array,h=o.usage,d=u.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,u,h),o.onUploadCallback();let m;if(u instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=e.HALF_FLOAT;else if(u instanceof Uint16Array)m=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=e.SHORT;else if(u instanceof Uint32Array)m=e.UNSIGNED_INT;else if(u instanceof Int32Array)m=e.INT;else if(u instanceof Int8Array)m=e.BYTE;else if(u instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,c,u){let h=c.array,d=c.updateRanges;if(e.bindBuffer(u,o),d.length===0)e.bufferSubData(u,0,h);else{d.sort(a);let p=0;for(let m=1;m<d.length;m++){let y=d[p],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];e.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o,c){return o.start-c.start}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(e.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,i(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,o,c),u.version=o.version}}return{get:n,remove:s,update:l}}function yu(e,t,i){return new $u(e,{minFilter:jr,generateMipmaps:t,type:qr,colorSpace:Na,depthBuffer:i})}function Is(e,t,i){return new Lt({name:e,uniforms:t,vertexShader:wt.cube_vert,fragmentShader:i,side:xi,blending:bn,depthTest:!1,depthWrite:!1})}function cg(e){return Is(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ug(e){return Is(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function L2(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function N2(e,t,i,r,a,n){let s=new Q(0),l=a===!0?0:1,o,c,u=null,h=0,d=null,p=new WeakMap,m=null;function y(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let f=w.mapping;(f===Wr||f===La||f===xs||f===_s)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(S):w=t.get(w)}return w}function g(S){let w=S.background,f=p.get(S);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(S,f));let b=S.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==b){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new P2(e)),f.renderTarget=m.fromTexture(w,b,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function v(S){let w=!1,f=y(S);f===null?_(s,l):f&&f.isColor&&(_(f,1),w=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(S,w){let f=y(w);f&&f.isCubeTexture?(c===void 0&&(c=new At(new or(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Ts(Gr.backgroundCube.uniforms),vertexShader:Gr.backgroundCube.vertexShader,fragmentShader:Gr.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I2.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ay),c.material.toneMapped=Tt.getTransfer(f.colorSpace)!==Wt,(u!==f||h!==f.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=f,h=f.version,d=e.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new At(new Fi(2,2),new Lt({name:"BackgroundMaterial",uniforms:Ts(Gr.background.uniforms),vertexShader:Gr.background.vertexShader,fragmentShader:Gr.background.fragmentShader,side:ua,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=Tt.getTransfer(f.colorSpace)!==Wt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||h!==f.version||d!==e.toneMapping)&&(o.material.needsUpdate=!0,u=f,h=f.version,d=e.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function _(S,w){S.getRGB(bc,_1(e)),i.buffers.color.setClear(bc.r,bc.g,bc.b,w,n)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return s},setClearColor:function(S,w=1){s.set(S),l=w,_(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,_(s,l)},render:v,addToRenderList:x,dispose:M}}function F2(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function l(P,F,I,D,H){let W=!1,B=h(P,D,I,F);n!==B&&(n=B,c(n.object)),W=p(P,D,I,H),W&&m(P,D,I,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,M(P,F,I,D),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function o(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function u(P){return e.deleteVertexArray(P)}function h(P,F,I,D){let H=D.wireframe===!0,W=r[F.id];W===void 0&&(W={},r[F.id]=W);let B=P.isInstancedMesh===!0?P.id:0,ie=W[B];ie===void 0&&(ie={},W[B]=ie);let Y=ie[I.id];Y===void 0&&(Y={},ie[I.id]=Y);let J=Y[H];return J===void 0&&(J=d(o()),Y[H]=J),J}function d(P){let F=[],I=[],D=[];for(let H=0;H<i;H++)F[H]=0,I[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,F,I,D){let H=n.attributes,W=F.attributes,B=0,ie=I.getAttributes();for(let Y in ie)if(ie[Y].location>=0){let J=H[Y],ye=W[Y];if(ye===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),J===void 0||J.attribute!==ye||ye&&J.data!==ye.data)return!0;B++}return n.attributesNum!==B||n.index!==D}function m(P,F,I,D){let H={},W=F.attributes,B=0,ie=I.getAttributes();for(let Y in ie)if(ie[Y].location>=0){let J=W[Y];J===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let ye={};ye.attribute=J,J&&J.data&&(ye.data=J.data),H[Y]=ye,B++}n.attributes=H,n.attributesNum=B,n.index=D}function y(){let P=n.newAttributes;for(let F=0,I=P.length;F<I;F++)P[F]=0}function g(P){v(P,0)}function v(P,F){let I=n.newAttributes,D=n.enabledAttributes,H=n.attributeDivisors;I[P]=1,D[P]===0&&(e.enableVertexAttribArray(P),D[P]=1),H[P]!==F&&(e.vertexAttribDivisor(P,F),H[P]=F)}function x(){let P=n.newAttributes,F=n.enabledAttributes;for(let I=0,D=F.length;I<D;I++)F[I]!==P[I]&&(e.disableVertexAttribArray(I),F[I]=0)}function _(P,F,I,D,H,W,B){B===!0?e.vertexAttribIPointer(P,F,I,H,W):e.vertexAttribPointer(P,F,I,D,H,W)}function M(P,F,I,D){y();let H=D.attributes,W=I.getAttributes(),B=F.defaultAttributeValues;for(let ie in W){let Y=W[ie];if(Y.location>=0){let J=H[ie];if(J===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let ye=J.normalized,Ee=J.itemSize,ee=t.get(J);if(ee===void 0)continue;let se=ee.buffer,Ce=ee.type,Ie=ee.bytesPerElement,Ke=Ce===e.INT||Ce===e.UNSIGNED_INT||J.gpuType===_u;if(J.isInterleavedBufferAttribute){let j=J.data,qe=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ft=J.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let Ge=0;Ge<Y.locationSize;Ge++)v(Y.location+Ge,j.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ge=0;Ge<Y.locationSize;Ge++)g(Y.location+Ge);e.bindBuffer(e.ARRAY_BUFFER,se);for(let Ge=0;Ge<Y.locationSize;Ge++)_(Y.location+Ge,Ee/Y.locationSize,Ce,ye,qe*Ie,(ft+Ee/Y.locationSize*Ge)*Ie,Ke)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<Y.locationSize;j++)v(Y.location+j,J.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<Y.locationSize;j++)g(Y.location+j);e.bindBuffer(e.ARRAY_BUFFER,se);for(let j=0;j<Y.locationSize;j++)_(Y.location+j,Ee/Y.locationSize,Ce,ye,Ee*Ie,Ee/Y.locationSize*j*Ie,Ke)}}else if(B!==void 0){let ye=B[ie];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(Y.location,ye);break;case 3:e.vertexAttrib3fv(Y.location,ye);break;case 4:e.vertexAttrib4fv(Y.location,ye);break;default:e.vertexAttrib1fv(Y.location,ye)}}}}x()}function S(){E();for(let P in r){let F=r[P];for(let I in F){let D=F[I];for(let H in D){let W=D[H];for(let B in W)u(W[B].object),delete W[B];delete D[H]}}delete r[P]}}function w(P){if(r[P.id]===void 0)return;let F=r[P.id];for(let I in F){let D=F[I];for(let H in D){let W=D[H];for(let B in W)u(W[B].object),delete W[B];delete D[H]}}delete r[P.id]}function f(P){for(let F in r){let I=r[F];for(let D in I){let H=I[D];if(H[P.id]===void 0)continue;let W=H[P.id];for(let B in W)u(W[B].object),delete W[B];delete H[P.id]}}}function b(P){for(let F in r){let I=r[F],D=P.isInstancedMesh===!0?P.id:0,H=I[D];if(H!==void 0){for(let W in H){let B=H[W];for(let ie in B)u(B[ie].object),delete B[ie];delete H[W]}delete I[D],Object.keys(I).length===0&&delete r[F]}}}function E(){C(),s=!0,n!==a&&(n=a,c(n.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:E,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function U2(e,t,i){let r;function a(o){r=o}function n(o,c){e.drawArrays(r,o,c),i.update(c,r,1)}function s(o,c,u){u!==0&&(e.drawArraysInstanced(r,o,c,u),i.update(c,r,u))}function l(o,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,o,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];i.update(h,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=l}function D2(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(f){return!(f!==Li&&r.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let b=f===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==ar&&f!==Pi&&!b&&r.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",u=o(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&h===!1;i.reversedDepthBuffer===!0&&h===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&h===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:w}}function O2(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Hr,l=new xt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||r!==0||a;return a=d,r=h.length,p},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(h,d){i=u(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,v=e.get(h);if(!a||m===null||m.length===0||n&&!g)n?u(null):c();else{let x=n?0:r,_=x*4,M=v.clippingState||null;o.value=M,M=u(m,d,_,p);for(let S=0;S!==_;++S)M[S]=i[S];v.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){o.value!==i&&(o.value=i,o.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(h,d,p,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=o.value,m!==!0||g===null){let v=p+y*4,x=d.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<v)&&(g=new Float32Array(v));for(let _=0,M=p;_!==y;++_,M+=4)s.copy(h[_]).applyMatrix4(x,l),s.normal.toArray(g,M),g[M+3]=s.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function G2(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ny}u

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
	`)}function W2(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sy}},`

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
	`)}function j2(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B2}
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
	`)}function q2(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,p=!1){return d==null?null:p?s(d):n(d)}function n(d){if(d&&d.isTexture){let p=d.mapping;if(p===xs||p===_s)if(t.has(d)){let m=t.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new $u(m.height);return y.fromEquirectangularTexture(e,d),t.set(d,y),d.addEventListener("dispose",c),l(y.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===xs||p===_s,y=p===Wr||p===La;if(m||y){let g=i.get(d),v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return r===null&&(r=new Yd(e)),g=m?r.fromEquirectangular(d,g):r.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||y&&x&&o(x)?(r===null&&(r=new Yd(e)),g=m?r.fromEquirectangular(d):r.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function l(d,p){return p===xs?d.mapping=Wr:p===_s&&(d.mapping=La),d}function o(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=i.get(p);m!==void 0&&(i.delete(p),m.dispose())}function h(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:h}}function $2(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Hi("WebGLRenderer: "+r+" extension not supported."),a}}}function X2(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(m=>delete a[m]);function l(m){o(m.target)}function o(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete a[m.id],s.unregister(m);let y=n.get(m);y&&(t.remove(y),n.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,i.memory.geometries--}function c(m,y){return a[y.id]!==void 0||(y.addEventListener("dispose",l),a[y.id]=new WeakRef(y),s.register(y,y.id,y),i.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)t.update(y[g],e.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let x=y!==null?y.count:g.count-1,_=g.count>=65535?bp:Mp,M=new _(Math.ceil(x/3)*6,1),S=M.array;if(y!==null){let f=y.array;v=y.version;for(let b=0,E=0;b<x;b+=3){let C=f[b+0],P=f[b+1],F=f[b+2];S[E++]=C,S[E++]=P,S[E++]=P,S[E++]=F,S[E++]=F,S[E++]=C}}else{v=g.version;for(let f=0,b=0;f<x;f+=3){let E=f+0,C=f+1,P=f+2;S[b++]=E,S[b++]=C,S[b++]=C,S[b++]=P,S[b++]=P,S[b++]=E}}M.version=v;let w=n.get(m);w&&t.remove(w),n.set(m,M)}function d(m){let y=n.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return n.get(m)}function p(){for(let m in a){let y=a[m].deref();y!==void 0&&o(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Y2(e,t,i){let r;function a(h){r=h}let n,s;function l(h){n=h.type,s=h.bytesPerElement}function o(h,d){e.drawElements(r,d,n,h*s),i.update(d,r,1)}function c(h,d,p){p!==0&&(e.drawElementsInstanced(r,d,n,h*s,p),i.update(d,r,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,n,h,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y];i.update(m,r,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function J2(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,l){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=l*(n/3);break;case e.LINES:i.lines+=l*(n/2);break;case e.LINE_STRIP:i.lines+=l*(n-1);break;case e.LINE_LOOP:i.lines+=l*n;break;case e.POINTS:i.points+=l*n;break;default:Qe("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Z2(e,t,i){let r=new WeakMap,a=new zt;function n(s,l,o){let c=s.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=r.get(l);if(d===void 0||d.count!==h){let p=function(){b.dispose(),r.delete(l),l.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let m=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],M=0;m===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let S=l.attributes.position.count*M,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let f=new Float32Array(S*w*4*h),b=new Cu(f,S,w,h);b.type=Pi,b.needsUpdate=!0;let E=M*4;for(let C=0;C<h;C++){let P=v[C],F=x[C],I=_[C],D=S*w*4*C;for(let H=0;H<P.count;H++){let W=H*E;m===!0&&(a.fromBufferAttribute(P,H),f[D+W+0]=a.x,f[D+W+1]=a.y,f[D+W+2]=a.z,f[D+W+3]=0),y===!0&&(a.fromBufferAttribute(F,H),f[D+W+4]=a.x,f[D+W+5]=a.y,f[D+W+6]=a.z,f[D+W+7]=0),g===!0&&(a.fromBufferAttribute(I,H),f[D+W+8]=a.x,f[D+W+9]=a.y,f[D+W+10]=a.z,f[D+W+11]=I.itemSize===4?a.w:1)}}d={count:h,texture:b,size:new re(S,w)},r.set(l,d),l.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(e,"morphTargetBaseInfluence",m),o.getUniforms().setValue(e,"morphTargetInfluences",c)}o.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),o.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function K2(e,t,i,r,a){let n=new WeakMap;function s(c){let u=a.render.frame,h=c.geometry,d=t.get(c,h);if(n.get(d)!==u&&(t.update(d),n.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==u&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==u&&(p.update(),n.set(p,u))}return d}function l(){n=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),r.releaseStatesOfObject(u),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:s,dispose:l}}function eA(e,t,i,r,a,n){let s=new Yi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new Je;u.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new we([0,2,0,0,2,0],2));let h=new Dp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new At(u,h),p=new Wu(-1,1,1,-1,0,1),m=null,y=null,g=!1,v,x=null,_=[],M=!1,S=performance.now();this.setSize=function(w,f){s.setSize(w,f),l!==null&&l.setSize(w,f),o!==null&&o.setSize(w,f);for(let b=0;b<_.length;b++){let E=_[b];E.setSize&&E.setSize(w,f)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let f=s.width,b=s.height;_.length>0&&l===null&&(l=new Yi(f,b,{type:qr,depthBuffer:!1,stencilBuffer:!1}),o=new Yi(f,b,{type:qr,depthBuffer:!1,stencilBuffer:!1}));let E=a===!0&&_.some(C=>C.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&c===null&&(c=new Rn(f,b),n===!0&&(c.format=sa,c.type=En)),s.dispose(),s.depthTexture=E?c:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let C=0;C<_.length;C++){let P=_[C];P.setSize&&P.setSize(f,b),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,f){if(g||w.toneMapping===ca&&_.length===0)return!1;if(x=f,f!==null){let b=f.width,E=f.height;(s.width!==b||s.height!==E)&&this.setSize(b,E)}return M===!1&&w.setRenderTarget(s),v=w.toneMapping,w.toneMapping=ca,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=v,g=!0;let f=performance.now(),b=(f-S)/1e3;S=f;let E=s,C=l;for(let P=0;P<_.length;P++){let F=_[P];F.enabled!==!1&&(F.render(w,C,E,b),F.needsSwap!==!1&&(E=C,C=C===l?o:l))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,h.defines={},Tt.getTransfer(m)===Wt&&(h.defines.SRGB_TRANSFER="");let P=Q2[y];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(x),w.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Ns(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=pg[a];if(n===void 0&&(n=new Float32Array(a),pg[a]=n),t!==0){r.toArray(n,0);for(let s=1,l=0;s!==t;++s)l+=i,e[s].toArray(n,l)}return n}function Si(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ei(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Xu(e,t){let i=fg[t];i===void 0&&(i=new Int32Array(t),fg[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function tA(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function iA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Si(i,t))return;e.uniform2fv(this.addr,t),Ei(i,t)}}function rA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Si(i,t))return;e.uniform3fv(this.addr,t),Ei(i,t)}}function aA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Si(i,t))return;e.uniform4fv(this.addr,t),Ei(i,t)}}function nA(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Si(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ei(i,t)}else{if(Si(i,r))return;vg.set(r),e.uniformMatrix2fv(this.addr,!1,vg),Ei(i,r)}}function sA(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Si(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ei(i,t)}else{if(Si(i,r))return;gg.set(r),e.uniformMatrix3fv(this.addr,!1,gg),Ei(i,r)}}function oA(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Si(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ei(i,t)}else{if(Si(i,r))return;mg.set(r),e.uniformMatrix4fv(this.addr,!1,mg),Ei(i,r)}}function lA(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function cA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Si(i,t))return;e.uniform2iv(this.addr,t),Ei(i,t)}}function uA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Si(i,t))return;e.uniform3iv(this.addr,t),Ei(i,t)}}function hA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Si(i,t))return;e.uniform4iv(this.addr,t),Ei(i,t)}}function dA(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function pA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Si(i,t))return;e.uniform2uiv(this.addr,t),Ei(i,t)}}function fA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Si(i,t))return;e.uniform3uiv(this.addr,t),Ei(i,t)}}function mA(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Si(i,t))return;e.uniform4uiv(this.addr,t),Ei(i,t)}}function Yu(e){return e.version===0&&(e.compareFunction=gp,e.needsUpdate=!0),e}function gA(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Yu(cy):n=ly,i.setTexture2D(t||n,a)}function vA(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||dy,a)}function yA(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Yu(uy):n=py,i.setTextureCube(t||n,a)}function xA(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||hy,a)}function _A(e){switch(e){case 5126:return tA;case 35664:return iA;case 35665:return rA;case 35666:return aA;case 35674:return nA;case 35675:return sA;case 35676:return oA;case 5124:case 35670:return lA;case 35667:case 35671:return cA;case 35668:case 35672:return uA;case 35669:case 35673:return hA;case 5125:return dA;case 36294:return pA;case 36295:return fA;case 36296:return mA;case 35678:case 36198:case 36298:case 36306:case 35682:return gA;case 35679:case 36299:case 36307:return vA;case 35680:case 36300:case 36308:case 36293:return yA;case 36289:case 36303:case 36311:case 36292:return xA}}function MA(e,t){e.uniform1fv(this.addr,t)}function bA(e,t){let i=Ns(t,this.size,2);e.uniform2fv(this.addr,i)}function wA(e,t){let i=Ns(t,this.size,3);e.uniform3fv(this.addr,i)}function SA(e,t){let i=Ns(t,this.size,4);e.uniform4fv(this.addr,i)}function EA(e,t){let i=Ns(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function TA(e,t){let i=Ns(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function AA(e,t){let i=Ns(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function RA(e,t){e.uniform1iv(this.addr,t)}function CA(e,t){e.uniform2iv(this.addr,t)}function PA(e,t){e.uniform3iv(this.addr,t)}function LA(e,t){e.uniform4iv(this.addr,t)}function IA(e,t){e.uniform1uiv(this.addr,t)}function NA(e,t){e.uniform2uiv(this.addr,t)}function FA(e,t){e.uniform3uiv(this.addr,t)}function UA(e,t){e.uniform4uiv(this.addr,t)}function DA(e,t,i){let r=this.cache,a=t.length,n=Xu(i,a);Si(r,n)||(e.uniform1iv(this.addr,n),Ei(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Yu(cy):s=ly;for(let l=0;l!==a;++l)i.setTexture2D(t[l]||s,n[l])}function OA(e,t,i){let r=this.cache,a=t.length,n=Xu(i,a);Si(r,n)||(e.uniform1iv(this.addr,n),Ei(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||dy,n[s])}function zA(e,t,i){let r=this.cache,a=t.length,n=Xu(i,a);Si(r,n)||(e.uniform1iv(this.addr,n),Ei(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Yu(uy):s=py;for(let l=0;l!==a;++l)i.setTextureCube(t[l]||s,n[l])}function BA(e,t,i){let r=this.cache,a=t.length,n=Xu(i,a);Si(r,n)||(e.uniform1iv(this.addr,n),Ei(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||hy,n[s])}function kA(e){switch(e){case 5126:return MA;case 35664:return bA;case 35665:return wA;case 35666:return SA;case 35674:return EA;case 35675:return TA;case 35676:return AA;case 5124:case 35670:return RA;case 35667:case 35671:return CA;case 35668:case 35672:return PA;case 35669:case 35673:return LA;case 5125:return IA;case 36294:return NA;case 36295:return FA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return DA;case 35679:case 36299:case 36307:return OA;case 35680:case 36300:case 36308:case 36293:return zA;case 36289:case 36303:case 36311:case 36292:return BA}}function yg(e,t){e.seq.push(t),e.map[t.id]=t}function WA(e,t,i){let r=e.name,a=r.length;for(Fd.lastIndex=0;;){let n=Fd.exec(r),s=Fd.lastIndex,l=n[1],o=n[2]==="]",c=n[3];if(o&&(l=l|0),c===void 0||c==="["&&s+2===a){yg(i,c===void 0?new HA(l,e,t):new VA(l,e,t));break}else{let u=i.map[l];u===void 0&&(u=new GA(l),yg(i,u)),i=u}}}function xg(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function $A(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let l=s+1;r.push(`${l===t?">":" "} ${l}: ${i[s]}`)}return r.join(`
`)}function XA(e){Tt._getMatrix(_g,Tt.workingColorSpace,e);let t=`mat3( ${_g.elements.map(i=>i.toFixed(4))} )`;switch(Tt.getTransfer(e)){case No:return[t,"LinearTransferOETF"];case Wt:return[t,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Mg(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+$A(e.getShaderSource(t),s)}else return a}function YA(e,t){let i=XA(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function ZA(e,t){let i=JA[t];return i===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function KA(){Tt.getLuminanceCoefficients(wc);let e=wc.x.toFixed(4),t=wc.y.toFixed(4),i=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QA(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function e3(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function t3(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,l=1;n.type===e.FLOAT_MAT2&&(l=2),n.type===e.FLOAT_MAT3&&(l=3),n.type===e.FLOAT_MAT4&&(l=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:l}}return i}function yo(e){return e!==""}function bg(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Jd(e){return e.replace(i3,r3)}function r3(e,t){let i=wt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jd(i)}function Sg(e){return e.replace(a3,n3)}function n3(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Eg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function o3(e){return s3[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function c3(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":l3[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function h3(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":u3[e.combine]||"ENVMAP_BLENDING_NONE"}function d3(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,l=i.fragmentShader,o=o3(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=c3(i),h=h3(i),d=QA(i),p=e3(n),m=a.createProgram(),y,g,v=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(yo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(y=[Eg(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+o:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[Eg(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",i.envMap?"#define "+h:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+o:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ca?"#define TONE_MAPPING":"",i.toneMapping!==ca?wt.tonemapping_pars_fragment:"",i.toneMapping!==ca?ZA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,YA("linearToOutputTexel",i.outputColorSpace),KA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yo).join(`
`)),s=Jd(s),s=bg(s,i),s=wg(s,i),l=Jd(l),l=bg(l,i),l=wg(l,i),s=Sg(s),l=Sg(l),i.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",i.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+y+s,_=v+g+l,M=xg(a,a.VERTEX_SHADER,x),S=xg(a,a.FRAGMENT_SHADER,_);a.attachShader(m,M),a.attachShader(m,S),i.index0AttributeName!==void 0?a.bindAttribLocation(m,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(m,0,"position"),a.linkProgram(m);function w(C){if(e.debug.checkShaderErrors){let P=a.getProgramInfoLog(m)||"",F=a.getShaderInfoLog(M)||"",I=a.getShaderInfoLog(S)||"",D=P.trim(),H=F.trim(),W=I.trim(),B=!0,ie=!0;if(a.getProgramParameter(m,a.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,m,M,S);else{let Y=Mg(a,M,"vertex"),J=Mg(a,S,"fragment");Qe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(m,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Y+`
`+J)}else D!==""?Oe("WebGLProgram: Program Info Log:",D):(H===""||W==="")&&(ie=!1);ie&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:H,prefix:y},fragmentShader:{log:W,prefix:g}})}a.deleteShader(M),a.deleteShader(S),f=new Rc(a,m),b=t3(a,m)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(m,jA)),E},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=qA++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}function g3(e){return e===$a||e===Co||e===Po}function v3(e,t,i,r,a,n){let s=new Lu,l=new f3,o=new Set,c=[],u=new Map,h=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return o.add(f),f===0?"uv":`uv${f}`}function m(f,b,E,C,P,F){let I=C.fog,D=P.geometry,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,B=t.get(f.envMap||H,W),ie=d[f.type],Y=r.precision;f.precision!==null&&(Y=r.getMaxPrecision(f.precision),Y!==f.precision&&Oe("WebGLProgram.getParameters:",f.precision,"not supported, using",Y,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ye=J!==void 0?J.length:0,Ee=0;D.morphAttributes.position!==void 0&&(Ee=1),D.morphAttributes.normal!==void 0&&(Ee=2),D.morphAttributes.color!==void 0&&(Ee=3);let ee,se,Ce,Ie;if(ie){let ae=Gr[ie];ee=ae.vertexShader,se=ae.fragmentShader}else{ee=f.vertexShader,se=f.fragmentShader;let ae=l.getVertexShaderStage(f),De=l.getFragmentShaderStage(f);l.update(f,ae,De),Ce=ae.id,Ie=De.id}let Ke=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),qe=P.isInstancedMesh===!0,ft=P.isBatchedMesh===!0,Ge=!!f.map,Rt=!!f.matcap,pe=!!B,ve=pe&&B.isPMREMTexture===!0,ne=!!f.aoMap,xe=!!f.lightMap,Te=!!f.bumpMap&&f.wireframe===!1,He=!!f.normalMap,We=!!f.displacementMap,it=!!f.emissiveMap,ct=!!f.metalnessMap,mt=!!f.roughnessMap,O=f.anisotropy>0,jt=f.clearcoat>0,ot=f.diffuseRoughness>0,Kt=f.dispersion>0,fe=f.retroreflectivity>0,Nt=f.iridescence>0,et=f.sheen>0,rt=f.transmission>0,qt=O&&!!f.anisotropyMap,L=jt&&!!f.clearcoatMap,T=jt&&!!f.clearcoatNormalMap,q=jt&&!!f.clearcoatRoughnessMap,ce=ot&&!!f.diffuseRoughnessMap,te=Nt&&!!f.iridescenceMap,Ae=Nt&&!!f.iridescenceThicknessMap,Re=et&&!!f.sheenColorMap,k=et&&!!f.sheenRoughnessMap,ue=!!f.specularMap,Se=!!f.specularColorMap,Xe=!!f.specularIntensityMap,N=rt&&!!f.transmissionMap,de=rt&&!!f.thicknessMap,oe=!!f.gradientMap,_e=!!f.alphaMap,Be=f.alphaTest>0,Ne=!!f.alphaHash,U=!!f.extensions,G=ca;f.toneMapped&&(Ke===null||Ke.isXRRenderTarget===!0)&&(G=e.toneMapping);let K=ve?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,le={shaderID:ie,shaderType:f.type,shaderName:f.name,vertexShader:ee,fragmentShader:se,defines:f.defines,customVertexShaderID:Ce,customFragmentShaderID:Ie,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:Y,batching:ft,batchingColor:ft&&P._colorsTexture!==null,instancing:qe,instancingColor:qe&&P.instanceColor!==null,instancingMorph:qe&&P.morphTexture!==null,outputColorSpace:Ke===null?e.outputColorSpace:Ke.isXRRenderTarget===!0?Ke.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ge,matcap:Rt,envMap:pe,envMapMode:pe&&B.mapping,envMapPMREM:ve,envMapMaxLod:ve?K.length-1:null,envMapSize:ve?K[0].width:null,aoMap:ne,lightMap:xe,bumpMap:Te,normalMap:He,displacementMap:We,emissiveMap:it,normalMapObjectSpace:He&&f.normalMapType===av,normalMapTangentSpace:He&&f.normalMapType===Ia,packedNormalMap:He&&f.normalMapType===Ia&&g3(f.normalMap.format),metalnessMap:ct,roughnessMap:mt,anisotropy:O,anisotropyMap:qt,clearcoat:jt,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:ot,diffuseRoughnessMap:ce,dispersion:Kt,retroreflection:fe,iridescence:Nt,iridescenceMap:te,iridescenceThicknessMap:Ae,sheen:et,sheenColorMap:Re,sheenRoughnessMap:k,specularMap:ue,specularColorMap:Se,specularIntensityMap:Xe,transmission:rt,transmissionMap:N,thicknessMap:de,gradientMap:oe,opaque:f.transparent===!1&&f.blending===qa&&f.alphaToCoverage===!1,alphaMap:_e,alphaTest:Be,alphaHash:Ne,combine:f.combine,mapUv:Ge&&p(f.map.channel),aoMapUv:ne&&p(f.aoMap.channel),lightMapUv:xe&&p(f.lightMap.channel),bumpMapUv:Te&&p(f.bumpMap.channel),normalMapUv:He&&p(f.normalMap.channel),displacementMapUv:We&&p(f.displacementMap.channel),emissiveMapUv:it&&p(f.emissiveMap.channel),metalnessMapUv:ct&&p(f.metalnessMap.channel),roughnessMapUv:mt&&p(f.roughnessMap.channel),anisotropyMapUv:qt&&p(f.anisotropyMap.channel),clearcoatMapUv:L&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:k&&p(f.sheenRoughnessMap.channel),specularMapUv:ue&&p(f.specularMap.channel),specularColorMapUv:Se&&p(f.specularColorMap.channel),specularIntensityMapUv:Xe&&p(f.specularIntensityMap.channel),transmissionMapUv:N&&p(f.transmissionMap.channel),thicknessMapUv:de&&p(f.thicknessMap.channel),alphaMapUv:_e&&p(f.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(He||O),vertexNormals:!!D.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Ge||_e),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||D.attributes.normal===void 0&&He===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ae=>ae.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:G,decodeVideoTexture:Ge&&f.map.isVideoTexture===!0&&Tt.getTransfer(f.map.colorSpace)===Wt,decodeVideoTextureEmissive:it&&f.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(f.emissiveMap.colorSpace)===Wt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ci,flipSided:f.side===xi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:U&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(U&&f.extensions.multiDraw===!0||ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return le.vertexUv1s=o.has(1),le.vertexUv2s=o.has(2),le.vertexUv3s=o.has(3),o.clear(),le}function y(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let E in f.defines)b.push(E),b.push(f.defines[E]);return f.isRawShaderMaterial===!1&&(g(b,f),v(b,f)),b.push(f.customProgramCacheKey),b.join()}function g(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function v(f,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.diffuseRoughness&&s.enable(25),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),f.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),f.push(s.mask)}function x(f){let b=d[f.type],E;if(b){let C=Gr[b];E=M1.clone(C.uniforms)}else E=f.uniforms;return E}function _(f,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new d3(e,b,f,a),c.push(E),u.set(b,E)),E}function M(f){if(--f.usedTimes===0){let b=c.indexOf(f);c[b]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function S(f){l.remove(f)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:w}}function y3(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let l=e.get(s);return l===void 0&&(l={},e.set(s,l)),l}function r(s){e.delete(s)}function a(s,l,o){e.get(s)[l]=o}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function x3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Tg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ag(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,m,y,g,v){let x=e[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:m,materialVariant:s(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:v},e[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=m,x.materialVariant=s(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=g,x.group=v),t++,x}function o(d,p,m,y,g,v,x){x.reversedDepth===!0&&(g=-g);let _=l(d,p,m,y,g,v);m.transmission>0?r.push(_):m.transparent===!0?a.push(_):i.push(_)}function c(d,p,m,y,g,v){let x=l(d,p,m,y,g,v);m.transmission>0?r.unshift(x):m.transparent===!0?a.unshift(x):i.unshift(x)}function u(d,p){i.length>1&&i.sort(d||x3),r.length>1&&r.sort(p||Tg),a.length>1&&a.sort(p||Tg)}function h(){for(let d=t,p=e.length;d<p;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:c,finish:h,sort:u}}function _3(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Ag,e.set(r,[s])):a>=n.length?(s=new Ag,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function M3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new R,color:new Q};break;case"SpotLight":i={position:new R,direction:new R,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new R,color:new Q,distance:0,decay:0};break;case"HemisphereLight":i={direction:new R,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":i={color:new Q,position:new R,halfWidth:new R,halfHeight:new R};break}return e[t.id]=i,i}}}function b3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function S3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function E3(e){let t=new M3,i=b3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new R,n=new tt,s=new tt;function l(c){let u=0,h=0,d=0,p=0,m=0,y=0,g=0,v=0,x=0,_=0,M=0,S=0,w=0,f=0,b=0,E=0;c.sort(S3);for(let P=0,F=c.length;P<F;P++){let I=c[P],D=I.color,H=I.intensity,W=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$a?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=D.r*H,h+=D.g*H,d+=D.b*H;else if(I.isSunLight){let ie=t.get(I);if(ie.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,J=i.get(I);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),r.sunShadow[m]=J,r.sunShadowMap[m]=B;let ye=Y.getViewportCount();for(let Ee=0;Ee<ye;Ee++)r.sunShadowMatrix[y+Ee]=Y.getMatrix(Ee),r.sunShadowCascade[y+Ee]=Y._cascadeData[Ee];y+=ye,m++}r.sun[p]=ie,p++}else if(I.isDirectionalLight){let ie=t.get(I);if(ie.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,J=i.get(I);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,r.directionalShadow[g]=J,r.directionalShadowMap[g]=B,r.directionalShadowMatrix[g]=I.shadow.matrix,S++}r.directional[g]=ie,g++}else if(I.isSpotLight){let ie=t.get(I);ie.position.setFromMatrixPosition(I.matrixWorld),ie.color.copy(D).multiplyScalar(H),ie.distance=W,ie.coneCos=Math.cos(I.angle),ie.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ie.decay=I.decay,r.spot[x]=ie;let Y=I.shadow;if(I.map&&(r.spotLightMap[b]=I.map,b++,Y.updateMatrices(I),I.castShadow&&E++),r.spotLightMatrix[x]=Y.matrix,I.castShadow){let J=i.get(I);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,r.spotShadow[x]=J,r.spotShadowMap[x]=B,f++}x++}else if(I.isRectAreaLight){let ie=t.get(I);ie.color.copy(D).multiplyScalar(H),ie.halfWidth.set(I.width*.5,0,0),ie.halfHeight.set(0,I.height*.5,0),r.rectArea[_]=ie,_++}else if(I.isPointLight){let ie=t.get(I);if(ie.color.copy(I.color).multiplyScalar(I.intensity),ie.distance=I.distance,ie.decay=I.decay,I.castShadow){let Y=I.shadow,J=i.get(I);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,r.pointShadow[v]=J,r.pointShadowMap[v]=B,r.pointShadowMatrix[v]=I.shadow.matrix,w++}r.point[v]=ie,v++}else if(I.isHemisphereLight){let ie=t.get(I);ie.skyColor.copy(I.color).multiplyScalar(H),ie.groundColor.copy(I.groundColor).multiplyScalar(H),r.hemi[M]=ie,M++}}_>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=h,r.ambient[2]=d;let C=r.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==v||C.spotLength!==x||C.rectAreaLength!==_||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==f||C.numSpotMaps!==b)&&(r.sun.length=p,r.directional.length=g,r.spot.length=x,r.rectArea.length=_,r.point.length=v,r.hemi.length=M,r.sunShadow.length=m,r.sunShadowMap.length=m,r.sunShadowMatrix.length=y,r.sunShadowCascade.length=y,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.directionalShadowMatrix.length=S,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=f,r.spotShadowMap.length=f,r.spotLightMatrix.length=f+b-E,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=E,C.sunLength=p,C.directionalLength=g,C.pointLength=v,C.spotLength=x,C.rectAreaLength=_,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=f,C.numSpotMaps=b,r.version=w3++)}function o(c,u){let h=0,d=0,p=0,m=0,y=0,g=0,v=u.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let S=r.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(v),h++}else if(M.isDirectionalLight){let S=r.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(v),d++}else if(M.isSpotLight){let S=r.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(v),m++}else if(M.isRectAreaLight){let S=r.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),s.identity(),n.copy(M.matrixWorld),n.premultiply(v),s.extractRotation(n),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),y++}else if(M.isPointLight){let S=r.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(v),p++}else if(M.isHemisphereLight){let S=r.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(v),g++}}}return{setup:l,setupView:o,state:r}}function Rg(e){let t=new E3(e),i=[],r=[],a=[];function n(h){u.camera=h,i.length=0,r.length=0,a.length=0}function s(h){h.isLightProbeGrid?a.push(h):i.push(h)}function l(h){r.push(h)}function o(){t.setup(i),a.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(i,h)}let u={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:u,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:l}}function T3(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),l;return s===void 0?(l=new Rg(e),t.set(a,[l])):n>=s.length?(l=new Rg(e),s.push(l)):l=s[n],l}function r(){t=new WeakMap}return{get:i,dispose:r}}function L3(e,t,i){let r=new An,a=new re,n=new re,s=new zt,l=new zp,o=new Bp,c={},u=i.maxTextureSize,h={[ua]:xi,[xi]:ua,[Ci]:Ci},d=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:A3,fragmentShader:R3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let v=this.type;this.render=function(w,f,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Ig&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let E=e.getRenderTarget(),C=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),F=e.state;F.setBlending(bn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=v!==this.type;I&&f.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=w.length;D<H;D++){let W=w[D],B=W.shadow;if(B===void 0){Oe("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);let ie=B.getFrameExtents();a.multiply(ie),n.copy(B.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/ie.x),a.x=n.x*ie.x,B.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/ie.y),a.y=n.y*ie.y,B.mapSize.y=n.y));let Y=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===gs){if(W.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Yi(a.x,a.y,{format:$a,type:qr,minFilter:li,magFilter:li,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Rn(a.x,a.y,Pi),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=ha,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Vt,B.map.depthTexture.magFilter=Vt}else W.isPointLight?(B.map=new $u(a.x),B.map.depthTexture=new Tp(a.x,Er)):(B.map=new Yi(a.x,a.y),B.map.depthTexture=new Rn(a.x,a.y,Er)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=ha,this.type===xo?(B.map.depthTexture.compareFunction=Y?mp:fp,B.map.depthTexture.minFilter=li,B.map.depthTexture.magFilter=li):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Vt,B.map.depthTexture.magFilter=Vt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==a.x||B.map.height!==a.y)&&B.map.setSize(a.x,a.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,b);let ye=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Ee=0;Ee<J;Ee++){let ee=B.getCamera(Ee);if(W.isPointLight){let se=B.camera,Ce=B.matrix,Ie=W.distance||se.far;Ie!==se.far&&(se.far=Ie,se.updateProjectionMatrix()),go.setFromMatrixPosition(W.matrixWorld),se.position.copy(go),Ud.copy(se.position),Ud.add(C3[Ee]),se.up.copy(P3[Ee]),se.lookAt(Ud),se.updateMatrixWorld(),Ce.makeTranslation(-go.x,-go.y,-go.z),Cg.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Cg,se.coordinateSystem,se.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,Ee),e.clear();else{Ee===0&&(e.setRenderTarget(B.map),e.clear());let se=B.getViewport(Ee);s.set(n.x*se.x,n.y*se.y,n.x*se.z,n.y*se.w),F.viewport(s)}r=B.getFrustum(Ee),M(f,b,ee,W,ye,this.type)}B.isPointLightShadow!==!0&&this.type===gs&&x(B,b),B.needsUpdate=!1}v=this.type,g.needsUpdate=!1,e.setRenderTarget(E,C,P)};function x(w,f){let b=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Yi(a.x,a.y,{format:$a,type:qr}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(f,null,b,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(f,null,b,p,y,null)}function _(w,f,b,E){let C=null,P=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)C=P;else if(C=b.isPointLight===!0?o:l,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let F=C.uuid,I=f.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let H=D[I];H===void 0&&(H=C.clone(),D[I]=H,f.addEventListener("dispose",S)),C=H}if(C.visible=f.visible,C.wireframe=f.wireframe,E===gs?C.side=f.shadowSide!==null?f.shadowSide:f.side:C.side=f.shadowSide!==null?f.shadowSide:h[f.side],C.alphaMap=f.alphaMap,C.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,C.map=f.map,C.clipShadows=f.clipShadows,C.clippingPlanes=f.clippingPlanes,C.clipIntersection=f.clipIntersection,C.displacementMap=f.displacementMap,C.displacementScale=f.displacementScale,C.displacementBias=f.displacementBias,C.wireframeLinewidth=f.wireframeLinewidth,C.linewidth=f.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=e.properties.get(C);F.light=b}return C}function M(w,f,b,E,C,P){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===gs)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=t.update(w),D=w.material;if(Array.isArray(D)){let H=I.groups;for(let W=0,B=H.length;W<B;W++){let ie=H[W],Y=D[ie.materialIndex];if(Y&&Y.visible){let J=_(w,Y,E,P);w.onBeforeShadow(e,w,f,b,I,J,ie),e.renderBufferDirect(b,null,I,J,w,ie),w.onAfterShadow(e,w,f,b,I,J,ie)}}}else if(D.visible){let H=_(w,D,E,P);w.onBeforeShadow(e,w,f,b,I,H,null),e.renderBufferDirect(b,null,I,H,w,null),w.onAfterShadow(e,w,f,b,I,H,null)}}let F=w.children;for(let I=0,D=F.length;I<D;I++)M(F[I],f,b,E,C,P)}function S(w){w.target.removeEventListener("dispose",S);for(let f in c){let b=c[f],E=w.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function I3(e,t){function i(){let N=!1,de=new zt,oe=null,_e=new zt(0,0,0,0);return{setMask:function(Be){oe!==Be&&!N&&(e.colorMask(Be,Be,Be,Be),oe=Be)},setLocked:function(Be){N=Be},setClear:function(Be,Ne,U,G,K){K===!0&&(Be*=G,Ne*=G,U*=G),de.set(Be,Ne,U,G),_e.equals(de)===!1&&(e.clearColor(Be,Ne,U,G),_e.copy(de))},reset:function(){N=!1,oe=null,_e.set(-1,0,0,0)}}}function r(){let N=!1,de=!1,oe=null,_e=null,Be=null;return{setReversed:function(Ne){if(de!==Ne){let U=t.get("EXT_clip_control");Ne?U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT):U.clipControlEXT(U.LOWER_LEFT_EXT,U.NEGATIVE_ONE_TO_ONE_EXT),de=Ne;let G=Be;Be=null,this.setClear(G)}},getReversed:function(){return de},setTest:function(Ne){Ne?j(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(Ne){oe!==Ne&&!N&&(e.depthMask(Ne),oe=Ne)},setFunc:function(Ne){if(de&&(Ne=GM[Ne]),_e!==Ne){switch(Ne){case Cc:e.depthFunc(e.NEVER);break;case Pc:e.depthFunc(e.ALWAYS);break;case Lc:e.depthFunc(e.LESS);break;case bs:e.depthFunc(e.LEQUAL);break;case Ic:e.depthFunc(e.EQUAL);break;case Nc:e.depthFunc(e.GEQUAL);break;case Fc:e.depthFunc(e.GREATER);break;case Uc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=Ne}},setLocked:function(Ne){N=Ne},setClear:function(Ne){Be!==Ne&&(Be=Ne,de&&(Ne=1-Ne),e.clearDepth(Ne))},reset:function(){N=!1,oe=null,_e=null,Be=null,de=!1}}}function a(){let N=!1,de=null,oe=null,_e=null,Be=null,Ne=null,U=null,G=null,K=null;return{setTest:function(le){N||(le?j(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(le){de!==le&&!N&&(e.stencilMask(le),de=le)},setFunc:function(le,ae,De){(oe!==le||_e!==ae||Be!==De)&&(e.stencilFunc(le,ae,De),oe=le,_e=ae,Be=De)},setOp:function(le,ae,De){(Ne!==le||U!==ae||G!==De)&&(e.stencilOp(le,ae,De),Ne=le,U=ae,G=De)},setLocked:function(le){N=le},setClear:function(le){K!==le&&(e.clearStencil(le),K=le)},reset:function(){N=!1,de=null,oe=null,_e=null,Be=null,Ne=null,U=null,G=null,K=null}}}let n=new i,s=new r,l=new a,o={},c=new WeakMap,u={},h={},d={},p=new WeakMap,m=[],y=null,g=!1,v=null,x=null,_=null,M=null,S=null,w=null,f=null,b=new Q(0,0,0),E=0,C=!1,P=null,F=null,I=null,D=null,H=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ie=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=ie>=1):Y.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=ie>=2);let J=null,ye={},Ee=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),se=new zt().fromArray(Ee),Ce=new zt().fromArray(ee);function Ie(N,de,oe,_e){let Be=new Uint8Array(4),Ne=e.createTexture();e.bindTexture(N,Ne),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let U=0;U<oe;U++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(de,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,Be):e.texImage2D(de+U,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Be);return Ne}let Ke={};Ke[e.TEXTURE_2D]=Ie(e.TEXTURE_2D,e.TEXTURE_2D,1),Ke[e.TEXTURE_CUBE_MAP]=Ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[e.TEXTURE_2D_ARRAY]=Ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ke[e.TEXTURE_3D]=Ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),l.setClear(0),j(e.DEPTH_TEST),s.setFunc(bs),He(!1),We(Dd),j(e.CULL_FACE),xe(bn);function j(N){u[N]!==!0&&(e.enable(N),u[N]=!0)}function qe(N){u[N]!==!1&&(e.disable(N),u[N]=!1)}function ft(N,de){return N===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===de&&d[e.READ_FRAMEBUFFER]===de?!1:(e.bindFramebuffer(e.FRAMEBUFFER,de),d[e.DRAW_FRAMEBUFFER]=de,d[e.READ_FRAMEBUFFER]=de,!0):d[N]===de?!1:(e.bindFramebuffer(N,de),d[N]=de,!0)}function Ge(N){return N===e.FRAMEBUFFER&&(N=e.DRAW_FRAMEBUFFER),d[N]||null}function Rt(N,de){let oe=m,_e=!1;if(N){oe=p.get(de),oe===void 0&&(oe=[],p.set(de,oe));let Be=N.textures;if(oe.length!==Be.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let Ne=0,U=Be.length;Ne<U;Ne++)oe[Ne]=e.COLOR_ATTACHMENT0+Ne;oe.length=Be.length,_e=!0}}else oe[0]!==e.BACK&&(oe[0]=e.BACK,_e=!0);_e&&e.drawBuffers(oe)}function pe(N){return y!==N?(e.useProgram(N),y=N,!0):!1}let ve={[xn]:e.FUNC_ADD,[Fg]:e.FUNC_SUBTRACT,[Ug]:e.FUNC_REVERSE_SUBTRACT};ve[Dg]=e.MIN,ve[Og]=e.MAX;let ne={[zg]:e.ZERO,[Bg]:e.ONE,[kg]:e.SRC_COLOR,[Zd]:e.SRC_ALPHA,[qg]:e.SRC_ALPHA_SATURATE,[Wg]:e.DST_COLOR,[Vg]:e.DST_ALPHA,[Hg]:e.ONE_MINUS_SRC_COLOR,[Kd]:e.ONE_MINUS_SRC_ALPHA,[jg]:e.ONE_MINUS_DST_COLOR,[Gg]:e.ONE_MINUS_DST_ALPHA,[$g]:e.CONSTANT_COLOR,[Xg]:e.ONE_MINUS_CONSTANT_COLOR,[Yg]:e.CONSTANT_ALPHA,[Jg]:e.ONE_MINUS_CONSTANT_ALPHA};function xe(N,de,oe,_e,Be,Ne,U,G,K,le){if(N===bn){g===!0&&(qe(e.BLEND),g=!1);return}if(g===!1&&(j(e.BLEND),g=!0),N!==Ng){if(N!==v||le!==C){if((x!==xn||S!==xn)&&(e.blendEquation(e.FUNC_ADD),x=xn,S=xn),le)switch(N){case qa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case sr:e.blendFunc(e.ONE,e.ONE);break;case Od:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case zd:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",N);break}else switch(N){case qa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case sr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Od:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zd:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",N);break}_=null,M=null,w=null,f=null,b.set(0,0,0),E=0,v=N,C=le}return}Be=Be||de,Ne=Ne||oe,U=U||_e,(de!==x||Be!==S)&&(e.blendEquationSeparate(ve[de],ve[Be]),x=de,S=Be),(oe!==_||_e!==M||Ne!==w||U!==f)&&(e.blendFuncSeparate(ne[oe],ne[_e],ne[Ne],ne[U]),_=oe,M=_e,w=Ne,f=U),(G.equals(b)===!1||K!==E)&&(e.blendColor(G.r,G.g,G.b,K),b.copy(G),E=K),v=N,C=!1}function Te(N,de){N.side===Ci?qe(e.CULL_FACE):j(e.CULL_FACE);let oe=N.side===xi;de&&(oe=!oe),He(oe),N.blending===qa&&N.transparent===!1?xe(bn):xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),n.setMask(N.colorWrite);let _e=N.stencilWrite;l.setTest(_e),_e&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ct(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function He(N){P!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),P=N)}function We(N){N!==Pg?(j(e.CULL_FACE),N!==F&&(N===Dd?e.cullFace(e.BACK):N===Lg?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),F=N}function it(N){N!==I&&(B&&e.lineWidth(N),I=N)}function ct(N,de,oe){N?(j(e.POLYGON_OFFSET_FILL),(D!==de||H!==oe)&&(D=de,H=oe,s.getReversed()&&(de=-de,oe=-oe),e.polygonOffset(de,oe))):qe(e.POLYGON_OFFSET_FILL)}function mt(N){N?j(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function O(N){N===void 0&&(N=e.TEXTURE0+W-1),J!==N&&(e.activeTexture(N),J=N)}function jt(N,de,oe){oe===void 0&&(J===null?oe=e.TEXTURE0+W-1:oe=J);let _e=ye[oe];_e===void 0&&(_e={type:void 0,texture:void 0},ye[oe]=_e),(_e.type!==N||_e.texture!==de)&&(J!==oe&&(e.activeTexture(oe),J=oe),e.bindTexture(N,de||Ke[N]),_e.type=N,_e.texture=de)}function ot(){let N=ye[J];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Kt(){try{e.compressedTexImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Nt(){try{e.texSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function et(){try{e.texSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function qt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function L(){try{e.texStorage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function T(){try{e.texStorage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function q(){try{e.texImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function ce(){try{e.texImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function te(N){return h[N]!==void 0?h[N]:e.getParameter(N)}function Ae(N,de){h[N]!==de&&(e.pixelStorei(N,de),h[N]=de)}function Re(N){se.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),se.copy(N))}function k(N){Ce.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),Ce.copy(N))}function ue(N,de){let oe=c.get(de);oe===void 0&&(oe=new WeakMap,c.set(de,oe));let _e=oe.get(N);_e===void 0&&(_e=e.getUniformBlockIndex(de,N.name),e.uniformBlockBinding(de,_e,_e),oe.set(N,_e))}function Se(N,de,oe){let _e=c.get(de).get(N);o[_e]!==oe&&(e.bindBufferBase(e.UNIFORM_BUFFER,_e,oe),o[_e]=oe)}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,ye={},d={},o={},p=new WeakMap,m=[],y=null,g=!1,v=null,x=null,_=null,M=null,S=null,w=null,f=null,b=new Q(0,0,0),E=0,C=!1,P=null,F=null,I=null,D=null,H=null,se.set(0,0,e.canvas.width,e.canvas.height),Ce.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),l.reset()}return{buffers:{color:n,depth:s,stencil:l},enable:j,disable:qe,bindFramebuffer:ft,getBoundFramebuffer:Ge,drawBuffers:Rt,useProgram:pe,setBlending:xe,setMaterial:Te,setFlipSided:He,setCullFace:We,setLineWidth:it,setPolygonOffset:ct,setScissorTest:mt,activeTexture:O,bindTexture:jt,unbindTexture:ot,compressedTexImage2D:Kt,compressedTexImage3D:fe,texImage2D:q,texImage3D:ce,pixelStorei:Ae,getParameter:te,updateUBOMapping:ue,uniformBlockBinding:Se,texStorage2D:L,texStorage3D:T,texSubImage2D:Nt,texSubImage3D:et,compressedTexSubImage2D:rt,compressedTexSubImage3D:qt,scissor:Re,viewport:k,reset:Xe}}function N3(e,t,i,r,a,n,s){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,T){return g?new OffscreenCanvas(L,T):Fo("canvas")}function x(L,T,q){let ce=1,te=qt(L);if((te.width>q||te.height>q)&&(ce=q/Math.max(te.width,te.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ae=Math.floor(ce*te.width),Re=Math.floor(ce*te.height);d===void 0&&(d=v(Ae,Re));let k=T?v(Ae,Re):d;return k.width=Ae,k.height=Re,k.getContext("2d").drawImage(L,0,0,Ae,Re),Oe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Ae+"x"+Re+")."),k}else return"data"in L&&Oe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),L;return L}function _(L){return L.type===Pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){e.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(L,T,q,ce,te,Ae=!1){if(L!==null){if(e[L]!==void 0)return e[L];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Re;ce&&(Re=t.get("EXT_texture_norm16"),Re||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=T;if(T===e.RED&&(q===e.FLOAT&&(k=e.R32F),q===e.HALF_FLOAT&&(k=e.R16F),q===e.UNSIGNED_BYTE&&(k=e.R8),q===e.UNSIGNED_SHORT&&Re&&(k=Re.R16_EXT),q===e.SHORT&&Re&&(k=Re.R16_SNORM_EXT)),T===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(k=e.R8UI),q===e.UNSIGNED_SHORT&&(k=e.R16UI),q===e.UNSIGNED_INT&&(k=e.R32UI),q===e.BYTE&&(k=e.R8I),q===e.SHORT&&(k=e.R16I),q===e.INT&&(k=e.R32I)),T===e.RG&&(q===e.FLOAT&&(k=e.RG32F),q===e.HALF_FLOAT&&(k=e.RG16F),q===e.UNSIGNED_BYTE&&(k=e.RG8),q===e.UNSIGNED_SHORT&&Re&&(k=Re.RG16_EXT),q===e.SHORT&&Re&&(k=Re.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(k=e.RG8UI),q===e.UNSIGNED_SHORT&&(k=e.RG16UI),q===e.UNSIGNED_INT&&(k=e.RG32UI),q===e.BYTE&&(k=e.RG8I),q===e.SHORT&&(k=e.RG16I),q===e.INT&&(k=e.RG32I)),T===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(k=e.RGB8UI),q===e.UNSIGNED_SHORT&&(k=e.RGB16UI),q===e.UNSIGNED_INT&&(k=e.RGB32UI),q===e.BYTE&&(k=e.RGB8I),q===e.SHORT&&(k=e.RGB16I),q===e.INT&&(k=e.RGB32I)),T===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),q===e.UNSIGNED_INT&&(k=e.RGBA32UI),q===e.BYTE&&(k=e.RGBA8I),q===e.SHORT&&(k=e.RGBA16I),q===e.INT&&(k=e.RGBA32I)),T===e.RGB&&(q===e.UNSIGNED_SHORT&&Re&&(k=Re.RGB16_EXT),q===e.SHORT&&Re&&(k=Re.RGB16_SNORM_EXT),q===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),T===e.RGBA){let ue=Ae?No:Tt.getTransfer(te);q===e.FLOAT&&(k=e.RGBA32F),q===e.HALF_FLOAT&&(k=e.RGBA16F),q===e.UNSIGNED_BYTE&&(k=ue===Wt?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT&&Re&&(k=Re.RGBA16_EXT),q===e.SHORT&&Re&&(k=Re.RGBA16_SNORM_EXT),q===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function f(L,T){let q;return L?T===null||T===Er||T===En?q=e.DEPTH24_STENCIL8:T===Pi?q=e.DEPTH32F_STENCIL8:T===ws&&(q=e.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Er||T===En?q=e.DEPTH_COMPONENT24:T===Pi?q=e.DEPTH_COMPONENT32F:T===ws&&(q=e.DEPTH_COMPONENT16),q}function b(L,T){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vt&&L.minFilter!==li?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){let T=new WeakRef(L);r.get(L).__ref=T,m.add(T),y.register(L,T,T)}function C(L){let T=r.get(L).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function P(L){I(L.target)}function F(L){D(L.target)}function I(L){L.removeEventListener("dispose",P),C(L),W(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function D(L){L.removeEventListener("dispose",F),C(L),ie(L)}function H(){for(let L of m){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):I(T))}m.clear(),h.clear()}function W(L){let T=r.get(L);if(T.__webglInit===void 0)return;let q=L.source,ce=p.get(q);if(ce){let te=ce[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(L),Object.keys(ce).length===0&&p.delete(q)}r.remove(L)}function B(L){let T=r.get(L);e.deleteTexture(T.__webglTexture);let q=L.source,ce=p.get(q);delete ce[T.__cacheKey],s.memory.textures--}function ie(L){let T=r.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&I(q),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let Ae=0;Ae<T.__webglFramebuffer[te].length;Ae++)e.deleteFramebuffer(T.__webglFramebuffer[te][Ae]);else e.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)e.deleteFramebuffer(T.__webglFramebuffer[te]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ce=L.textures;for(let te=0,Ae=ce.length;te<Ae;te++){let Re=r.get(ce[te]);Re.__webglTexture&&(e.deleteTexture(Re.__webglTexture),s.memory.textures--),r.remove(ce[te])}r.remove(L)}let Y=0;function J(){Y=0}function ye(){return Y}function Ee(L){Y=L}function ee(){let L=Y;return L>=a.maxTextures&&Oe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+a.maxTextures),Y+=1,L}function se(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Ce(L,T){let q=r.get(L);if(L.isVideoTexture&&et(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ce=L.image;if(ce===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(q,L,T);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+T)}function Ie(L,T){let q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){xe(q,L,T);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+T)}function Ke(L,T){let q=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){xe(q,L,T);return}i.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+T)}function j(L,T){let q=r.get(L);if(L.version>0&&q.__version!==L.version){Te(q,L,T);return}i.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+T)}let qe={[Sn]:e.REPEAT,[nr]:e.CLAMP_TO_EDGE,[Ro]:e.MIRRORED_REPEAT},ft={[Vt]:e.NEAREST,[_o]:e.NEAREST_MIPMAP_NEAREST,[Dc]:e.NEAREST_MIPMAP_LINEAR,[li]:e.LINEAR,[sp]:e.LINEAR_MIPMAP_NEAREST,[jr]:e.LINEAR_MIPMAP_LINEAR},Ge={[sv]:e.NEVER,[gp]:e.ALWAYS,[ov]:e.LESS,[fp]:e.LEQUAL,[lv]:e.EQUAL,[mp]:e.GEQUAL,[cv]:e.GREATER,[uv]:e.NOTEQUAL};function Rt(L,T){let q=T.magFilter,ce=T.minFilter;if(T.type===Pi&&T.format!==ha&&T.format!==sa&&t.has("OES_texture_float_linear")===!1&&((q!==Vt||ce!==Vt&&ce!==_o)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Vt,ce=ce!==Vt&&ce!==li&&T.mipmaps.length>0?_o:Vt),e.texParameteri(L,e.TEXTURE_WRAP_S,qe[T.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,qe[T.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,qe[T.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,ft[q]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,ft[ce]),T.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,Ge[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vt||T.minFilter!==Dc&&T.minFilter!==jr||T.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function pe(L,T){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),E(T));let ce=T.source,te=p.get(ce);te===void 0&&(te={},p.set(ce,te));let Ae=se(T);if(Ae!==L.__cacheKey){te[Ae]===void 0&&(te[Ae]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,q=!0),te[Ae].usedTimes++;let Re=te[L.__cacheKey];Re!==void 0&&(te[L.__cacheKey].usedTimes--,Re.usedTimes===0&&B(T)),L.__cacheKey=Ae,L.__webglTexture=te[Ae].texture}return q}function ve(L,T,q){return Math.floor(Math.floor(L/q)/T)}function ne(L,T,q,ce){let te=L.updateRanges;if(te.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,q,ce,T.data);else{te.sort((Se,Xe)=>Se.start-Xe.start);let Ae=0;for(let Se=1;Se<te.length;Se++){let Xe=te[Ae],N=te[Se],de=Xe.start+Xe.count,oe=ve(N.start,T.width,4),_e=ve(Xe.start,T.width,4);N.start<=de+1&&oe===_e&&ve(N.start+N.count-1,T.width,4)===oe?Xe.count=Math.max(Xe.count,N.start+N.count-Xe.start):(++Ae,te[Ae]=N)}te.length=Ae+1;let Re=i.getParameter(e.UNPACK_ROW_LENGTH),k=i.getParameter(e.UNPACK_SKIP_PIXELS),ue=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let Se=0,Xe=te.length;Se<Xe;Se++){let N=te[Se],de=Math.floor(N.start/4),oe=Math.ceil(N.count/4),_e=de%T.width,Be=Math.floor(de/T.width),Ne=oe;i.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(e.UNPACK_SKIP_ROWS,Be),i.texSubImage2D(e.TEXTURE_2D,0,_e,Be,Ne,1,q,ce,T.data)}L.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Re),i.pixelStorei(e.UNPACK_SKIP_PIXELS,k),i.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function xe(L,T,q){let ce=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=e.TEXTURE_3D);let te=pe(L,T),Ae=T.source;i.bindTexture(ce,L.__webglTexture,e.TEXTURE0+q);let Re=r.get(Ae);if(Ae.version!==Re.__version||te===!0){if(i.activeTexture(e.TEXTURE0+q),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let U=Tt.getPrimaries(Tt.workingColorSpace),G=T.colorSpace===Aa?null:Tt.getPrimaries(T.colorSpace),K=T.colorSpace===Aa||U===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K)}i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let k=x(T.image,!1,a.maxTextureSize);k=rt(T,k);let ue=n.convert(T.format,T.colorSpace),Se=n.convert(T.type),Xe=w(T.internalFormat,ue,Se,T.normalized,T.colorSpace,T.isVideoTexture);Rt(ce,T);let N,de=T.mipmaps,oe=T.isVideoTexture!==!0,_e=Re.__version===void 0||te===!0,Be=Ae.dataReady,Ne=b(T,k);if(T.isDepthTexture)Xe=f(T.format===sa,T.type),_e&&(oe?i.texStorage2D(e.TEXTURE_2D,1,Xe,k.width,k.height):i.texImage2D(e.TEXTURE_2D,0,Xe,k.width,k.height,0,ue,Se,null));else if(T.isDataTexture)if(de.length>0){oe&&_e&&i.texStorage2D(e.TEXTURE_2D,Ne,Xe,de[0].width,de[0].height);for(let U=0,G=de.length;U<G;U++)N=de[U],oe?Be&&i.texSubImage2D(e.TEXTURE_2D,U,0,0,N.width,N.height,ue,Se,N.data):i.texImage2D(e.TEXTURE_2D,U,Xe,N.width,N.height,0,ue,Se,N.data);T.generateMipmaps=!1}else oe?(_e&&i.texStorage2D(e.TEXTURE_2D,Ne,Xe,k.width,k.height),Be&&ne(T,k,ue,Se)):i.texImage2D(e.TEXTURE_2D,0,Xe,k.width,k.height,0,ue,Se,k.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,Xe,de[0].width,de[0].height,k.depth);for(let U=0,G=de.length;U<G;U++)if(N=de[U],T.format!==Li)if(ue!==null)if(oe){if(Be)if(T.layerUpdates.size>0){let K=Xd(N.width,N.height,T.format,T.type);for(let le of T.layerUpdates){let ae=N.data.subarray(le*K/N.data.BYTES_PER_ELEMENT,(le+1)*K/N.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,U,0,0,le,N.width,N.height,1,ue,ae)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,U,0,0,0,N.width,N.height,k.depth,ue,N.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,U,Xe,N.width,N.height,k.depth,0,N.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Be&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,U,0,0,0,N.width,N.height,k.depth,ue,Se,N.data):i.texImage3D(e.TEXTURE_2D_ARRAY,U,Xe,N.width,N.height,k.depth,0,ue,Se,N.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&_e&&i.texStorage2D(e.TEXTURE_2D,Ne,Xe,de[0].width,de[0].height);for(let U=0,G=de.length;U<G;U++)N=de[U],T.format!==Li?ue!==null?oe?Be&&i.compressedTexSubImage2D(e.TEXTURE_2D,U,0,0,N.width,N.height,ue,N.data):i.compressedTexImage2D(e.TEXTURE_2D,U,Xe,N.width,N.height,0,N.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Be&&i.texSubImage2D(e.TEXTURE_2D,U,0,0,N.width,N.height,ue,Se,N.data):i.texImage2D(e.TEXTURE_2D,U,Xe,N.width,N.height,0,ue,Se,N.data)}else if(T.isDataArrayTexture)if(oe){if(_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,Xe,k.width,k.height,k.depth),Be)if(T.layerUpdates.size>0){let U=Xd(k.width,k.height,T.format,T.type);for(let G of T.layerUpdates){let K=k.data.subarray(G*U/k.data.BYTES_PER_ELEMENT,(G+1)*U/k.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,G,k.width,k.height,1,ue,Se,K)}T.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ue,Se,k.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Xe,k.width,k.height,k.depth,0,ue,Se,k.data);else if(T.isData3DTexture)oe?(_e&&i.texStorage3D(e.TEXTURE_3D,Ne,Xe,k.width,k.height,k.depth),Be&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ue,Se,k.data)):i.texImage3D(e.TEXTURE_3D,0,Xe,k.width,k.height,k.depth,0,ue,Se,k.data);else if(T.isFramebufferTexture){if(_e)if(oe)i.texStorage2D(e.TEXTURE_2D,Ne,Xe,k.width,k.height);else{let U=k.width,G=k.height;for(let K=0;K<Ne;K++)i.texImage2D(e.TEXTURE_2D,K,Xe,U,G,0,ue,Se,null),U>>=1,G>>=1}}else if(T.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let U=e.canvas;if(U.getAttribute("content")!=="drawable"&&U.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==U){U.appendChild(k),h.add(T),U.onpaint=ae=>{let De=ae.changedElements;for(let Pe of h)De.includes(Pe.image)&&(Pe.needsUpdate=!0)},U.requestPaint();return}let G;try{G=U.getElementImageDefaultSize(k)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;U.requestPaint();return}let K=Math.ceil(G.width),le=Math.ceil(G.height);if(K===0||le===0)return;(_e||L.__width!==K||L.__height!==le)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,K,le,0,e.RGBA,e.UNSIGNED_BYTE,null),L.__width=K,L.__height=le),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,k,{width:K,height:le}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(de.length>0){if(oe&&_e){let U=qt(de[0]);i.texStorage2D(e.TEXTURE_2D,Ne,Xe,U.width,U.height)}for(let U=0,G=de.length;U<G;U++)N=de[U],oe?Be&&i.texSubImage2D(e.TEXTURE_2D,U,0,0,ue,Se,N):i.texImage2D(e.TEXTURE_2D,U,Xe,ue,Se,N);T.generateMipmaps=!1}else if(oe){if(_e){let U=qt(k);i.texStorage2D(e.TEXTURE_2D,Ne,Xe,U.width,U.height)}Be&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Se,k)}else i.texImage2D(e.TEXTURE_2D,0,Xe,ue,Se,k);_(T)&&T.mipmapsAutoUpdate===!0&&M(ce),Re.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Te(L,T,q){if(T.image.length!==6)return;let ce=pe(L,T),te=T.source;i.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+q);let Ae=r.get(te);if(te.version!==Ae.__version||ce===!0){i.activeTexture(e.TEXTURE0+q);let Re=Tt.getPrimaries(Tt.workingColorSpace),k=T.colorSpace===Aa?null:Tt.getPrimaries(T.colorSpace),ue=T.colorSpace===Aa||Re===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Se=T.isCompressedTexture||T.image[0].isCompressedTexture,Xe=T.image[0]&&T.image[0].isDataTexture,N=[];for(let ae=0;ae<6;ae++)!Se&&!Xe?N[ae]=x(T.image[ae],!0,a.maxCubemapSize):N[ae]=Xe?T.image[ae].image:T.image[ae],N[ae]=rt(T,N[ae]);let de=N[0],oe=n.convert(T.format,T.colorSpace),_e=n.convert(T.type),Be=w(T.internalFormat,oe,_e,T.normalized,T.colorSpace),Ne=T.isVideoTexture!==!0,U=Ae.__version===void 0||ce===!0,G=te.dataReady,K=b(T,de);Rt(e.TEXTURE_CUBE_MAP,T);let le;if(T.isDepthTexture){if(Be=f(T.format===sa,T.type),U)if(Ne)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Be,de.width,de.height);else for(let ae=0;ae<6;ae++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,de.width,de.height,0,oe,_e,null)}else if(Se){Ne&&U&&i.texStorage2D(e.TEXTURE_CUBE_MAP,K,Be,de.width,de.height);for(let ae=0;ae<6;ae++){le=N[ae].mipmaps;for(let De=0;De<le.length;De++){let Pe=le[De];T.format!==Li?oe!==null?Ne?G&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Pe.width,Pe.height,oe,Pe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,Be,Pe.width,Pe.height,0,Pe.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Pe.width,Pe.height,oe,_e,Pe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,Be,Pe.width,Pe.height,0,oe,_e,Pe.data)}}}else{if(le=T.mipmaps,Ne&&U){le.length>0&&K++;let ae=qt(N[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,K,Be,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Xe){Ne?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,N[ae].width,N[ae].height,oe,_e,N[ae].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,N[ae].width,N[ae].height,0,oe,_e,N[ae].data);for(let De=0;De<le.length;De++){let Pe=le[De].image[ae].image;Ne?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,Pe.width,Pe.height,oe,_e,Pe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,Be,Pe.width,Pe.height,0,oe,_e,Pe.data)}}else{Ne?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,oe,_e,N[ae]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,oe,_e,N[ae]);for(let De=0;De<le.length;De++){let Pe=le[De];Ne?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,oe,_e,Pe.image[ae]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,Be,oe,_e,Pe.image[ae])}}}_(T)&&T.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),Ae.__version=te.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function He(L,T,q,ce,te,Ae){let Re=n.convert(q.format,q.colorSpace),k=n.convert(q.type),ue=w(q.internalFormat,Re,k,q.normalized,q.colorSpace),Se=r.get(T),Xe=r.get(q);if(Xe.__renderTarget=T,!Se.__hasExternalTextures){let N=Math.max(1,T.width>>Ae),de=Math.max(1,T.height>>Ae);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?i.texImage3D(te,Ae,ue,N,de,T.depth,0,Re,k,null):i.texImage2D(te,Ae,ue,N,de,0,Re,k,null)}i.bindFramebuffer(e.FRAMEBUFFER,L),Nt(T)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,te,Xe.__webglTexture,0,fe(T)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ce,te,Xe.__webglTexture,Ae),i.bindFramebuffer(e.FRAMEBUFFER,null)}function We(L,T,q){if(e.bindRenderbuffer(e.RENDERBUFFER,L),T.depthBuffer){let ce=T.depthTexture,te=ce&&ce.isDepthTexture?ce.type:null,Ae=f(T.stencilBuffer,te),Re=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Nt(T)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(T),Ae,T.width,T.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(T),Ae,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,Ae,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Re,e.RENDERBUFFER,L)}else{let ce=T.textures;for(let te=0;te<ce.length;te++){let Ae=ce[te],Re=n.convert(Ae.format,Ae.colorSpace),k=n.convert(Ae.type),ue=w(Ae.internalFormat,Re,k,Ae.normalized,Ae.colorSpace);Nt(T)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(T),ue,T.width,T.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(T),ue,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,ue,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function it(L,T,q){let ce=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=r.get(T.depthTexture);te.__renderTarget=T;let Ae=ce?T.depthTexture.image[0]:T.depthTexture.image;(!te.__webglTexture||Ae.width!==T.width||Ae.height!==T.height)&&(Ae.width=T.width,Ae.height=T.height,T.depthTexture.needsUpdate=!0),ce?j(T.depthTexture,0):Ce(T.depthTexture,0);let Re=te.__webglTexture,k=fe(T),ue=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+q:e.TEXTURE_2D,Se=T.depthTexture.format===sa?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===ha)Nt(T)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ue,Re,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Se,ue,Re,0);else if(T.depthTexture.format===sa)Nt(T)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ue,Re,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,Se,ue,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(L){let T=r.get(L),q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",te)};ce.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=ce}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ce=0;ce<6;ce++)it(T.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?it(T.__webglFramebuffer[0],L,0):it(T.__webglFramebuffer,L,0);else if(q){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=e.createRenderbuffer(),We(T.__webglDepthbuffer[ce],L,!1);else{let te=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,Ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,Ae)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),We(T.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,te)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(L,T,q){let ce=r.get(L);T!==void 0&&He(ce.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&ct(L)}function O(L){let T=L.texture,q=r.get(L),ce=r.get(T);L.addEventListener("dispose",F),E(L);let te=L.textures,Ae=L.isWebGLCubeRenderTarget===!0,Re=te.length>1;if(Re||(ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture()),ce.__version=T.version,s.memory.textures++),Ae){q.__webglFramebuffer=[];for(let k=0;k<6;k++)if(T.mipmaps.length>0){q.__webglFramebuffer[k]=[];for(let ue=0;ue<T.mipmaps.length;ue++)q.__webglFramebuffer[k][ue]=e.createFramebuffer()}else q.__webglFramebuffer[k]=e.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let k=0;k<T.mipmaps.length;k++)q.__webglFramebuffer[k]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Re)for(let k=0,ue=te.length;k<ue;k++){let Se=r.get(te[k]);Se.__webglTexture===void 0&&(Se.__webglTexture=e.createTexture(),s.memory.textures++)}if(L.samples>0&&Nt(L)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let k=0;k<te.length;k++){let ue=te[k];q.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[k]);let Se=n.convert(ue.format,ue.colorSpace),Xe=n.convert(ue.type),N=w(ue.internalFormat,Se,Xe,ue.normalized,ue.colorSpace,L.isXRRenderTarget===!0),de=fe(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,de,N,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,q.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),We(q.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ae){i.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),Rt(e.TEXTURE_CUBE_MAP,T);for(let k=0;k<6;k++)if(T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)He(q.__webglFramebuffer[k][ue],L,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue);else He(q.__webglFramebuffer[k],L,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);_(T)?M(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Re){for(let k=0,ue=te.length;k<ue;k++){let Se=te[k],Xe=r.get(Se),N=e.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(N=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(N,Xe.__webglTexture),Rt(N,Se),He(q.__webglFramebuffer,L,Se,e.COLOR_ATTACHMENT0+k,N,0),_(Se)&&M(N)}i.unbindTexture()}else{let k=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,ce.__webglTexture),Rt(k,T),T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)He(q.__webglFramebuffer[ue],L,T,e.COLOR_ATTACHMENT0,k,ue);else He(q.__webglFramebuffer,L,T,e.COLOR_ATTACHMENT0,k,0);_(T)?M(k):T.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&ct(L)}function jt(L){let T=L.textures;for(let q=0,ce=T.length;q<ce;q++){let te=T[q];if(_(te)&&te.mipmapsAutoUpdate===!0){let Ae=S(L),Re=r.get(te).__webglTexture;i.bindTexture(Ae,Re),M(Ae),i.unbindTexture()}}}let ot=[];function Kt(L){if(L.samples>0){if(Nt(L)===!1){let T=L.textures,q=L.width,ce=L.height,te=e.COLOR_BUFFER_BIT,Ae=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Re=r.get(L),k=T.length>1;if(k)for(let ue=0;ue<T.length;ue++)i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Re.__webglColorRenderbuffer[ue]);let Se=r.get(T[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Se,0)}e.blitFramebuffer(0,0,q,ce,0,0,q,ce,te,e.NEAREST),o===!0&&(ot.length=0,ot.push(e.COLOR_ATTACHMENT0+ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ot.push(Ae),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ot))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let ue=0;ue<T.length;ue++){i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,Re.__webglColorRenderbuffer[ue]);let Se=r.get(T[ue]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,Se,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let T=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function fe(L){return Math.min(a.maxSamples,L.samples)}function Nt(L){let T=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(L){let T=s.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function rt(L,T){let q=L.colorSpace,ce=L.format,te=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Na&&q!==Aa&&(Tt.getTransfer(q)===Wt?(ce!==Li||te!==ar)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",q)),T}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=J,this.getTextureUnits=ye,this.setTextureUnits=Ee,this.setTexture2D=Ce,this.setTexture2DArray=Ie,this.setTexture3D=Ke,this.setTextureCube=j,this.rebindTextures=mt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Nt,this.dispose=H}function fy(e,t){function i(r,a=Aa){let n,s=Tt.getTransfer(a);if(r===ar)return e.UNSIGNED_BYTE;if(r===Mu)return e.UNSIGNED_SHORT_4_4_4_4;if(r===bu)return e.UNSIGNED_SHORT_5_5_5_1;if(r===cp)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===up)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===op)return e.BYTE;if(r===lp)return e.SHORT;if(r===ws)return e.UNSIGNED_SHORT;if(r===_u)return e.INT;if(r===Er)return e.UNSIGNED_INT;if(r===Pi)return e.FLOAT;if(r===qr)return e.HALF_FLOAT;if(r===hp)return e.ALPHA;if(r===dp)return e.RGB;if(r===Li)return e.RGBA;if(r===ha)return e.DEPTH_COMPONENT;if(r===sa)return e.DEPTH_STENCIL;if(r===wu)return e.RED;if(r===jo)return e.RED_INTEGER;if(r===$a)return e.RG;if(r===Su)return e.RG_INTEGER;if(r===Eu)return e.RGBA_INTEGER;if(r===Mo||r===bo||r===wo||r===So)if(s===Wt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Mo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===So)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Mo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===So)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Oc||r===zc||r===Bc||r===kc)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Oc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hc||r===Vc||r===Gc||r===Wc||r===jc||r===Co||r===qc)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Hc||r===Vc)return s===Wt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Gc)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Wc)return n.COMPRESSED_R11_EAC;if(r===jc)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Co)return n.COMPRESSED_RG11_EAC;if(r===qc)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===$c||r===Xc||r===Yc||r===Jc||r===Zc||r===Kc||r===Qc||r===eu||r===tu||r===iu||r===ru||r===au||r===nu||r===su)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===$c)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xc)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yc)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Jc)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zc)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Kc)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qc)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===eu)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===tu)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===iu)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ru)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===au)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===nu)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===su)return s===Wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ou||r===lu||r===cu)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===ou)return s===Wt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===lu)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===cu)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===uu||r===hu||r===Po||r===du)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===uu)return n.COMPRESSED_RED_RGTC1_EXT;if(r===hu)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Po)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===du)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===En?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function B3(e,t){function i(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function r(g,v){v.color.getRGB(g.fogColor.value,_1(e)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function a(g,v,x,_,M){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?n(g,v):v.isMeshLambertMaterial?(n(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(n(g,v),h(g,v)):v.isMeshPhongMaterial?(n(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(n(g,v),d(g,v),v.isMeshPhysicalMaterial&&p(g,v,M)):v.isMeshMatcapMaterial?(n(g,v),m(g,v)):v.isMeshDepthMaterial?n(g,v):v.isMeshDistanceMaterial?(n(g,v),y(g,v)):v.isMeshNormalMaterial?n(g,v):v.isLineBasicMaterial?(s(g,v),v.isLineDashedMaterial&&l(g,v)):v.isPointsMaterial?o(g,v,x,_):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,i(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,i(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===xi&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,i(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===xi&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,i(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,i(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let x=t.get(v),_=x.envMap,M=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(z3.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(my),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,g.aoMapTransform))}function s(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,i(v.map,g.mapTransform))}function l(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function o(g,v,x,_){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*x,g.scale.value=_*.5,v.map&&(g.map.value=v.map,i(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,i(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,i(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function h(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function d(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function p(g,v,x){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,i(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===xi&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function y(g,v){let x=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function k3(e,t,i,r){let a={},n={};function s(x,_){let M=_.program;r.uniformBlockBinding(x,M,a[x.id])}function l(x,_){let M=a[x.id];M===void 0&&(m(x),M=o(x),a[x.id]=M,x.addEventListener("dispose",g));let S=_.program;r.updateUBOMapping(x,S);let w=t.render.frame;n[x.id]!==w&&(c(x),n[x.id]=w)}function o(x){let _=e.createBuffer(),M=x.__size,S=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,S),e.bindBuffer(e.UNIFORM_BUFFER,null),_}function c(x){let _=a[x.id],M=x.uniforms,S=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let w=0,f=M.length;w<f;w++){let b=M[w];if(Array.isArray(b))for(let E=0,C=b.length;E<C;E++)u(b[E],w,E,S);else u(b,w,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(x,_,M,S){if(d(x,_,M,S)===!0){let w=x.__offset,f=x.value;if(Array.isArray(f)){let b=0;for(let E=0;E<f.length;E++){let C=f[E],P=y(C,!0);h(C,x.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,x.__data)}}function h(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function d(x,_,M,S){let w=x.value,f=_+"_"+M;if(Array.isArray(w)){S[f]===void 0&&(S[f]=[]);let b=S[f],E=!1;for(let C=0;C<w.length;C++)p(w[C],b,C)===!0&&(E=!0);return E}return p(w,S,f)}function p(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let S=_[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){let _=x.uniforms,M=0,S=16;for(let f=0,b=_.length;f<b;f++){let E=Array.isArray(_[f])?_[f]:[_[f]];for(let C=0,P=E.length;C<P;C++){let F=E[C],I=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(_[f])||Array.isArray(F.value),H=M;for(let B=0,ie=I.length;B<ie;B++){let Y=I[B],J=y(Y,D),ye=M%S,Ee=ye%J.boundary,ee=ye+Ee;M+=Ee,ee!==0&&S-ee<J.storage&&(M+=S-ee),B===0&&(H=M),M+=J.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let w=M%S;return w>0&&(M+=S-w),x.__size=M,x.__cache={},this}function y(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let _=x.target;_.removeEventListener("dispose",g),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function v(){for(let x in a)e.deleteBuffer(a[x]);a={},n={}}return{bind:s,update:l,dispose:v}}function V3(){return na===null&&(na=new Gi(H3,16,16,$a,qr),na.name="DFG_LUT",na.minFilter=li,na.magFilter=li,na.wrapS=nr,na.wrapT=nr,na.generateMipmaps=!1,na.needsUpdate=!0),na}var q_,$_,X_,Pg,Dd,Lg,Y_,J_,xo,Ig,gs,ua,xi,Ci,bn,qa,sr,Od,zd,Ng,Z_,xn,Fg,Ug,Dg,Og,zg,Bg,kg,Hg,Zd,Kd,Vg,Gg,Wg,jg,qg,$g,Xg,Yg,Jg,Cc,Pc,Lc,bs,Ic,Nc,Fc,Uc,Wo,Zg,Kg,ca,Qd,ep,tp,ip,rp,ap,np,Bd,Qg,xu,Wr,La,xs,_s,Sn,nr,Ro,Vt,_o,K_,Dc,Q_,li,sp,eM,jr,tM,ar,op,lp,ws,_u,Er,Pi,qr,Mu,bu,En,cp,up,hp,dp,Li,ha,sa,wu,jo,$a,Su,iM,Eu,Mo,bo,wo,So,Oc,zc,Bc,kc,Hc,Vc,Gc,Wc,jc,Co,qc,$c,Xc,Yc,Jc,Zc,Kc,Qc,eu,tu,iu,ru,au,nu,su,ou,lu,cu,uu,hu,Po,du,ev,tv,iv,Lo,pu,Sc,kd,_n,Mn,Io,Tu,pp,rM,aM,nM,rv,sM,oM,lM,Ia,av,Aa,rr,Na,No,Wt,cM,uM,hM,dM,Ec,pM,fM,mM,gM,vM,yM,xM,_M,MM,bM,wM,SM,EM,nv,sv,ov,lv,fp,cv,uv,mp,gp,Au,qo,TM,AM,RM,CM,PM,LM,IM,NM,Hd,gr,Tn,FM,UM,DM,OM,zM,hv,qm,Xa,GM,$r,zi,$m,wn,Ss,yr,re,wi,R,Jh,Xm,xt,Zh,Ym,Jm,Tt,Xn,mv,sb,oa,ob,lb,Qh,Ti,zt,_p,Yi,Cu,cb,Pu,ub,tt,Yn,Or,hb,db,Ha,Rl,fr,Zm,Km,vr,Lu,pb,Qm,Jn,Ma,Cl,ro,fb,mb,e0,t0,i0,r0,gb,Zn,ed,td,id,Zt,Xi,vb,Ac,xv,zr,ln,Q,Bi,_v,Iu,As,Br,ba,ad,wa,Kn,Qn,a0,nd,sd,od,ld,cd,ud,Do,Vi,Sa,kr,Pl,es,ts,is,Va,Ga,cn,ao,Ll,Il,un,yb,yi,Nl,xb,pt,_b,Mb,bb,wb,Mp,Sb,bp,Eb,we,Tb,no,dd,ti,Ab,Sr,pd,rs,mr,so,ta,Fl,Ul,Je,Nu,qi,Oo,fd,Rb,Cb,Hr,Pb,Ni,$o,as,oo,ns,ss,os,lo,Ev,Dl,co,Ol,s0,md,o0,Fu,Bl,l0,Tv,Ea,gd,kl,Hl,Rs,xr,c0,hn,Vl,u0,Gl,Wl,jl,h0,d0,p0,ql,$l,Xl,vd,Yl,f0,Jl,At,uo,m0,g0,v0,ho,Kl,yd,y0,xd,Av,wp,Gi,x0,Ib,Rv,Tr,ls,_0,Ql,M0,Nb,po,fo,Pn,dn,Fb,ec,An,b0,Sp,zb,ir,Bb,kb,Hb,tc,ia,_d,w0,S0,Vb,Md,ki,ic,Lv,Ji,mu,gu,E0,mo,rc,bd,T0,Ya,A0,R0,da,Iv,Ep,C0,Vd,nc,sc,Rr,Nv,Wb,jb,Uu,qb,$b,Xo,Ln,Xb,Rn,Tp,Ap,or,Uv,Ov,Cs,Rp,Ps,Vv,oc,lc,wd,cc,Wv,_r,Du,jv,L0,I0,Sd,Ed,Td,Xr,Pp,qv,Lp,Ou,Ip,Np,Fp,vu,$v,zo,Yo,xw,Ca,Qv,_w,t1,r1,Up,Fi,zu,l1,Yr,h1,Bu,f1,g1,y1,z0,x1,M1,Sw,Ew,Lt,Dp,Op,b1,w1,S1,E1,T1,zp,Bp,A1,R1,Rw,Ls,L1,kp,I1,N1,Cr,In,Hp,ku,U1,Hu,Nn,Vp,Vo,la,Gp,D1,lr,Ta,Nw,Fa,Fw,Uw,cs,Go,Dw,Ow,zw,Ja,O1,Ad,G0,W0,Vu,dc,pc,aa,Gu,Wa,j0,q0,gi,Bw,z1,kw,B1,Wu,Hw,k1,H1,V1,Wp,G1,$0,W1,qd,ju,q1,$1,Rd,Vw,Gw,X0,Y0,Cd,Ww,fc,jp,jw,J0,Z0,pn,qw,us,hs,qu,X1,Y1,fn,Pd,Xw,mn,gn,Yw,J1,vn,K0,Jw,yn,Zw,Kw,Z1,qp,Qw,$p,eS,tS,iS,rS,aS,nS,sS,mc,oS,Jt,lS,K1,cS,uS,hS,dS,pS,fS,mS,Q0,Xp,gS,vS,yS,xS,tg,ey,ig,gc,ds,ps,Ld,_S,MS,bS,rg,wS,ja,vc,Id,SS,ES,TS,ag,ng,AS,RS,CS,sg,yc,og,PS,xc,hi,LS,_c,IS,NS,FS,lg,Mc,Nd,US,DS,OS,zS,Ra,VS,$S,YS,JS,ZS,KS,QS,eE,tE,iE,rE,aE,nE,sE,oE,lE,cE,uE,hE,dE,pE,fE,mE,gE,vE,yE,xE,_E,ME,bE,wE,SE,EE,TE,AE,RE,CE,PE,LE,IE,NE,FE,UE,DE,OE,zE,BE,kE,HE,VE,GE,WE,jE,qE,$E,XE,YE,JE,ZE,KE,QE,eT,tT,iT,rT,aT,nT,sT,oT,lT,cT,uT,hT,dT,pT,fT,mT,gT,vT,yT,xT,_T,MT,bT,wT,ST,ET,TT,AT,RT,CT,PT,LT,IT,NT,FT,UT,DT,OT,zT,BT,kT,HT,VT,GT,WT,jT,qT,$T,XT,YT,JT,ZT,KT,QT,e2,t2,i2,r2,a2,n2,s2,o2,l2,c2,u2,h2,d2,p2,f2,m2,g2,v2,y2,x2,_2,M2,b2,w2,S2,E2,T2,A2,wt,$u,ry,R2,hg,C2,P2,ze,Gr,bc,I2,ay,dg,z2,B2,ny,sy,k2,H2,V2,Yd,Q2,ly,cy,uy,hy,dy,py,pg,fg,mg,gg,vg,HA,VA,GA,Fd,Rc,jA,qA,_g,JA,wc,i3,a3,s3,l3,u3,p3,f3,m3,w3,A3,R3,C3,P3,Cg,go,Ud,F3,U3,D3,O3,z3,my,H3,na,Jo,cr=lt(()=>{q_="188",$_={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},X_={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pg=0,Dd=1,Lg=2,Y_=3,J_=0,xo=1,Ig=2,gs=3,ua=0,xi=1,Ci=2,bn=0,qa=1,sr=2,Od=3,zd=4,Ng=5,Z_=6,xn=100,Fg=101,Ug=102,Dg=103,Og=104,zg=200,Bg=201,kg=202,Hg=203,Zd=204,Kd=205,Vg=206,Gg=207,Wg=208,jg=209,qg=210,$g=211,Xg=212,Yg=213,Jg=214,Cc=0,Pc=1,Lc=2,bs=3,Ic=4,Nc=5,Fc=6,Uc=7,Wo=0,Zg=1,Kg=2,ca=0,Qd=1,ep=2,tp=3,ip=4,rp=5,ap=6,np=7,Bd="attached",Qg="detached",xu=300,Wr=301,La=302,xs=303,_s=304,Sn=1e3,nr=1001,Ro=1002,Vt=1003,_o=1004,K_=1004,Dc=1005,Q_=1005,li=1006,sp=1007,eM=1007,jr=1008,tM=1008,ar=1009,op=1010,lp=1011,ws=1012,_u=1013,Er=1014,Pi=1015,qr=1016,Mu=1017,bu=1018,En=1020,cp=35902,up=35899,hp=1021,dp=1022,Li=1023,ha=1026,sa=1027,wu=1028,jo=1029,$a=1030,Su=1031,iM=1032,Eu=1033,Mo=33776,bo=33777,wo=33778,So=33779,Oc=35840,zc=35841,Bc=35842,kc=35843,Hc=36196,Vc=37492,Gc=37496,Wc=37488,jc=37489,Co=37490,qc=37491,$c=37808,Xc=37809,Yc=37810,Jc=37811,Zc=37812,Kc=37813,Qc=37814,eu=37815,tu=37816,iu=37817,ru=37818,au=37819,nu=37820,su=37821,ou=36492,lu=36494,cu=36495,uu=36283,hu=36284,Po=36285,du=36286,ev=2200,tv=2201,iv=2202,Lo=2300,pu=2301,Sc=2302,kd=2303,_n=2400,Mn=2401,Io=2402,Tu=2500,pp=2501,rM=0,aM=1,nM=2,rv=3200,sM=3201,oM=3202,lM=3203,Ia=0,av=1,Aa="",rr="srgb",Na="srgb-linear",No="linear",Wt="srgb",cM="",uM="rg",hM="ga",dM=0,Ec=7680,pM=7681,fM=7682,mM=7683,gM=34055,vM=34056,yM=5386,xM=512,_M=513,MM=514,bM=515,wM=516,SM=517,EM=518,nv=519,sv=512,ov=513,lv=514,fp=515,cv=516,uv=517,mp=518,gp=519,Au=35044,qo=35048,TM=35040,AM=35045,RM=35049,CM=35041,PM=35046,LM=35050,IM=35042,NM="100",Hd="300 es",gr=2e3,Tn=2001,FM={COMPUTE:"compute",RENDER:"render"},UM={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},DM={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},OM={TEXTURE_COMPARE:"depthTextureCompare"},zM={NONE:0,SHARED:1,FULL:2};hv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hv.Float16Array=Float16Array);qm={},Xa=null;GM={[Cc]:Cc,[Lc]:Fc,[Ic]:Ic,[bs]:Nc,[Pc]:Pc,[Fc]:Lc,[Uc]:Uc,[Nc]:bs},$r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},zi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$m=1234567,wn=Math.PI/180,Ss=180/Math.PI;yr={DEG2RAD:wn,RAD2DEG:Ss,generateUUID:Ar,clamp:ht,euclideanModulo:vp,mapLinear:WM,inverseLerp:jM,lerp:Eo,damp:qM,pingpong:$M,smoothstep:XM,smootherstep:YM,randInt:JM,randFloat:ZM,randFloatSpread:KM,seededRandom:QM,degToRad:eb,radToDeg:tb,isPowerOfTwo:ib,ceilPowerOfTwo:rb,floorPowerOfTwo:fu,setQuaternionFromProperEuler:ab,normalize:xp,denormalize:yp},re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let l=i[r+0],o=i[r+1],c=i[r+2],u=i[r+3],h=a[n+0],d=a[n+1],p=a[n+2],m=a[n+3];if(u!==m||l!==h||o!==d||c!==p){let y=l*h+o*d+c*p+u*m;y<0&&(h=-h,d=-d,p=-p,m=-m,y=-y);let g=1-s;if(y<.9995){let v=Math.acos(y),x=Math.sin(v);g=Math.sin(g*v)/x,s=Math.sin(s*v)/x,l=l*g+h*s,o=o*g+d*s,c=c*g+p*s,u=u*g+m*s}else{l=l*g+h*s,o=o*g+d*s,c=c*g+p*s,u=u*g+m*s;let v=1/Math.sqrt(l*l+o*o+c*c+u*u);l*=v,o*=v,c*=v,u*=v}}e[t]=l,e[t+1]=o,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],l=i[r+1],o=i[r+2],c=i[r+3],u=a[n],h=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+c*u+l*d-o*h,e[t+1]=l*p+c*h+o*u-s*d,e[t+2]=o*p+c*d+s*h-l*u,e[t+3]=c*p-s*u-l*h-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,l=Math.sin,o=s(i/2),c=s(r/2),u=s(a/2),h=l(i/2),d=l(r/2),p=l(a/2);switch(n){case"XYZ":this._x=h*c*u+o*d*p,this._y=o*d*u-h*c*p,this._z=o*c*p+h*d*u,this._w=o*c*u-h*d*p;break;case"YXZ":this._x=h*c*u+o*d*p,this._y=o*d*u-h*c*p,this._z=o*c*p-h*d*u,this._w=o*c*u+h*d*p;break;case"ZXY":this._x=h*c*u-o*d*p,this._y=o*d*u+h*c*p,this._z=o*c*p+h*d*u,this._w=o*c*u-h*d*p;break;case"ZYX":this._x=h*c*u-o*d*p,this._y=o*d*u+h*c*p,this._z=o*c*p-h*d*u,this._w=o*c*u+h*d*p;break;case"YZX":this._x=h*c*u+o*d*p,this._y=o*d*u+h*c*p,this._z=o*c*p-h*d*u,this._w=o*c*u-h*d*p;break;case"XZY":this._x=h*c*u-o*d*p,this._y=o*d*u-h*c*p,this._z=o*c*p+h*d*u,this._w=o*c*u+h*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],l=t[9],o=t[2],c=t[6],u=t[10],h=i+s+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-l)*d,this._y=(a-o)*d,this._z=(n-r)*d}else if(i>s&&i>u){let d=2*Math.sqrt(1+i-s-u);this._w=(c-l)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+o)/d}else if(s>u){let d=2*Math.sqrt(1+s-i-u);this._w=(a-o)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-s);this._w=(n-r)/d,this._x=(a+o)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,l=t._y,o=t._z,c=t._w;return this._x=i*c+n*s+r*o-a*l,this._y=r*c+n*l+a*s-i*o,this._z=a*c+n*o+i*l-r*s,this._w=n*c-i*s-r*l-a*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let l=1-t;if(s<.9995){let o=Math.acos(s),c=Math.sin(o);l=Math.sin(l*o)/c,t=Math.sin(t*o)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,l=e.w,o=2*(n*r-s*i),c=2*(s*t-a*r),u=2*(a*i-n*t);return this.x=t+l*o+n*u-s*c,this.y=i+l*c+s*o-a*u,this.z=r+l*u+a*c-n*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,l=t.z;return this.x=r*l-a*s,this.y=a*n-i*l,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jh.copy(this).projectOnVector(e),this.sub(Jh)}reflect(e){return this.sub(Jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jh=new R,Xm=new wi,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,l,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,l,o)}set(e,t,i,r,a,n,s,l,o){let c=this.elements;return c[0]=e,c[1]=r,c[2]=s,c[3]=t,c[4]=a,c[5]=l,c[6]=i,c[7]=n,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],l=i[6],o=i[1],c=i[4],u=i[7],h=i[2],d=i[5],p=i[8],m=r[0],y=r[3],g=r[6],v=r[1],x=r[4],_=r[7],M=r[2],S=r[5],w=r[8];return a[0]=n*m+s*v+l*M,a[3]=n*y+s*x+l*S,a[6]=n*g+s*_+l*w,a[1]=o*m+c*v+u*M,a[4]=o*y+c*x+u*S,a[7]=o*g+c*_+u*w,a[2]=h*m+d*v+p*M,a[5]=h*y+d*x+p*S,a[8]=h*g+d*_+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],l=e[6],o=e[7],c=e[8];return t*n*c-t*s*o-i*a*c+i*s*l+r*a*o-r*n*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],l=e[6],o=e[7],c=e[8],u=c*n-s*o,h=s*l-c*a,d=o*a-n*l,p=t*u+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*o-c*i)*m,e[2]=(s*i-r*n)*m,e[3]=h*m,e[4]=(c*t-r*l)*m,e[5]=(r*a-s*t)*m,e[6]=d*m,e[7]=(i*l-o*t)*m,e[8]=(n*t-i*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let l=Math.cos(a),o=Math.sin(a);return this.set(i*l,i*o,-i*(l*n+o*s)+n+e,-r*o,r*l,-r*(-o*n+l*s)+s+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zh=new xt,Ym=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jm=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt=nb();mv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xn===void 0&&(Xn=Fo("canvas")),Xn.width=e.width,Xn.height=e.height;let r=Xn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Pa(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pa(t[i]/255)*255):t[i]=Pa(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sb=0,oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Kh(r[n].image)):a.push(Kh(r[n]))}else a=Kh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};ob=class extends oa{constructor(e=null){Hi('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},lb=0,Qh=new R,Ti=class Tc extends $r{constructor(t=Tc.DEFAULT_IMAGE,i=Tc.DEFAULT_MAPPING,r=nr,a=nr,n=li,s=jr,l=Li,o=ar,c=Tc.DEFAULT_ANISOTROPY,u=Aa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=Ar(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Oe(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=xu;Ti.DEFAULT_ANISOTROPY=1;zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],l=n[4],o=n[8],c=n[1],u=n[5],h=n[9],d=n[2],p=n[6],m=n[10];if(Math.abs(l-c)<.01&&Math.abs(o-d)<.01&&Math.abs(h-p)<.01){if(Math.abs(l+c)<.1&&Math.abs(o+d)<.1&&Math.abs(h+p)<.1&&Math.abs(s+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(s+1)/2,v=(u+1)/2,x=(m+1)/2,_=(l+c)/4,M=(o+d)/4,S=(h+p)/4;return g>v&&g>x?g<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(g),r=_/i,a=M/i):v>x?v<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),i=_/r,a=S/r):x<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(x),i=M/a,r=S/a),this.set(i,r,a,t),this}let y=Math.sqrt((p-h)*(p-h)+(o-d)*(o-d)+(c-l)*(c-l));return Math.abs(y)<.001&&(y=1),this.x=(p-h)/y,this.y=(o-d)/y,this.z=(c-l)/y,this.w=Math.acos((s+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_p=class extends $r{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Ti({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],l=s.images?s.images[0]:s.image;l.width=e,l.height=t,l.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends _p{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Cu=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cb=class extends Yi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Cu(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Pu=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ub=class extends Yi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Pu(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},tt=class gv{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,l,o,c,u,h,d,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,l,o,c,u,h,d,p,m,y,g)}set(t,i,r,a,n,s,l,o,c,u,h,d,p,m,y,g){let v=this.elements;return v[0]=t,v[4]=i,v[8]=r,v[12]=a,v[1]=n,v[5]=s,v[9]=l,v[13]=o,v[2]=c,v[6]=u,v[10]=h,v[14]=d,v[3]=p,v[7]=m,v[11]=y,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gv().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Yn.setFromMatrixColumn(t,0).length(),n=1/Yn.setFromMatrixColumn(t,1).length(),s=1/Yn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),l=Math.sin(r),o=Math.cos(a),c=Math.sin(a),u=Math.cos(n),h=Math.sin(n);if(t.order==="XYZ"){let d=s*u,p=s*h,m=l*u,y=l*h;i[0]=o*u,i[4]=-o*h,i[8]=c,i[1]=p+m*c,i[5]=d-y*c,i[9]=-l*o,i[2]=y-d*c,i[6]=m+p*c,i[10]=s*o}else if(t.order==="YXZ"){let d=o*u,p=o*h,m=c*u,y=c*h;i[0]=d+y*l,i[4]=m*l-p,i[8]=s*c,i[1]=s*h,i[5]=s*u,i[9]=-l,i[2]=p*l-m,i[6]=y+d*l,i[10]=s*o}else if(t.order==="ZXY"){let d=o*u,p=o*h,m=c*u,y=c*h;i[0]=d-y*l,i[4]=-s*h,i[8]=m+p*l,i[1]=p+m*l,i[5]=s*u,i[9]=y-d*l,i[2]=-s*c,i[6]=l,i[10]=s*o}else if(t.order==="ZYX"){let d=s*u,p=s*h,m=l*u,y=l*h;i[0]=o*u,i[4]=m*c-p,i[8]=d*c+y,i[1]=o*h,i[5]=y*c+d,i[9]=p*c-m,i[2]=-c,i[6]=l*o,i[10]=s*o}else if(t.order==="YZX"){let d=s*o,p=s*c,m=l*o,y=l*c;i[0]=o*u,i[4]=y-d*h,i[8]=m*h+p,i[1]=h,i[5]=s*u,i[9]=-l*u,i[2]=-c*u,i[6]=p*h+m,i[10]=d-y*h}else if(t.order==="XZY"){let d=s*o,p=s*c,m=l*o,y=l*c;i[0]=o*u,i[4]=-h,i[8]=c*u,i[1]=d*h+y,i[5]=s*u,i[9]=p*h-m,i[2]=m*h-p,i[6]=l*u,i[10]=y*h+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hb,t,db)}lookAt(t,i,r){let a=this.elements;return fr.subVectors(t,i),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),Ha.crossVectors(r,fr),Ha.lengthSq()===0&&(Math.abs(r.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),Ha.crossVectors(r,fr)),Ha.normalize(),Rl.crossVectors(fr,Ha),a[0]=Ha.x,a[4]=Rl.x,a[8]=fr.x,a[1]=Ha.y,a[5]=Rl.y,a[9]=fr.y,a[2]=Ha.z,a[6]=Rl.z,a[10]=fr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],l=r[4],o=r[8],c=r[12],u=r[1],h=r[5],d=r[9],p=r[13],m=r[2],y=r[6],g=r[10],v=r[14],x=r[3],_=r[7],M=r[11],S=r[15],w=a[0],f=a[4],b=a[8],E=a[12],C=a[1],P=a[5],F=a[9],I=a[13],D=a[2],H=a[6],W=a[10],B=a[14],ie=a[3],Y=a[7],J=a[11],ye=a[15];return n[0]=s*w+l*C+o*D+c*ie,n[4]=s*f+l*P+o*H+c*Y,n[8]=s*b+l*F+o*W+c*J,n[12]=s*E+l*I+o*B+c*ye,n[1]=u*w+h*C+d*D+p*ie,n[5]=u*f+h*P+d*H+p*Y,n[9]=u*b+h*F+d*W+p*J,n[13]=u*E+h*I+d*B+p*ye,n[2]=m*w+y*C+g*D+v*ie,n[6]=m*f+y*P+g*H+v*Y,n[10]=m*b+y*F+g*W+v*J,n[14]=m*E+y*I+g*B+v*ye,n[3]=x*w+_*C+M*D+S*ie,n[7]=x*f+_*P+M*H+S*Y,n[11]=x*b+_*F+M*W+S*J,n[15]=x*E+_*I+M*B+S*ye,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],l=t[5],o=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],m=t[3],y=t[7],g=t[11],v=t[15],x=o*p-c*d,_=l*p-c*h,M=l*d-o*h,S=s*p-c*u,w=s*d-o*u,f=s*h-l*u;return i*(y*x-g*_+v*M)-r*(m*x-g*S+v*w)+a*(m*_-y*S+v*f)-n*(m*M-y*w+g*f)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],l=t[9],o=t[2],c=t[6],u=t[10];return i*(s*u-l*c)-r*(n*u-l*o)+a*(n*c-s*o)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],l=t[5],o=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],m=t[12],y=t[13],g=t[14],v=t[15],x=i*l-r*s,_=i*o-a*s,M=i*c-n*s,S=r*o-a*l,w=r*c-n*l,f=a*c-n*o,b=u*y-h*m,E=u*g-d*m,C=u*v-p*m,P=h*g-d*y,F=h*v-p*y,I=d*v-p*g,D=x*I-_*F+M*P+S*C-w*E+f*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return t[0]=(l*I-o*F+c*P)*H,t[1]=(a*F-r*I-n*P)*H,t[2]=(y*f-g*w+v*S)*H,t[3]=(d*w-h*f-p*S)*H,t[4]=(o*C-s*I-c*E)*H,t[5]=(i*I-a*C+n*E)*H,t[6]=(g*M-m*f-v*_)*H,t[7]=(u*f-d*M+p*_)*H,t[8]=(s*F-l*C+c*b)*H,t[9]=(r*C-i*F-n*b)*H,t[10]=(m*w-y*M+v*x)*H,t[11]=(h*M-u*w-p*x)*H,t[12]=(l*E-s*P-o*b)*H,t[13]=(i*P-r*E+a*b)*H,t[14]=(y*_-m*S-g*x)*H,t[15]=(u*S-h*_+d*x)*H,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,l=t.y,o=t.z,c=n*s,u=n*l;return this.set(c*s+r,c*l-a*o,c*o+a*l,0,c*l+a*o,u*l+r,u*o-a*s,0,c*o-a*l,u*o+a*s,n*o*o+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,l=i._z,o=i._w,c=n+n,u=s+s,h=l+l,d=n*c,p=n*u,m=n*h,y=s*u,g=s*h,v=l*h,x=o*c,_=o*u,M=o*h,S=r.x,w=r.y,f=r.z;return a[0]=(1-(y+v))*S,a[1]=(p+M)*S,a[2]=(m-_)*S,a[3]=0,a[4]=(p-M)*w,a[5]=(1-(d+v))*w,a[6]=(g+x)*w,a[7]=0,a[8]=(m+_)*f,a[9]=(g-x)*f,a[10]=(1-(d+y))*f,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Yn.set(a[0],a[1],a[2]).length(),l=Yn.set(a[4],a[5],a[6]).length(),o=Yn.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Or.copy(this);let c=1/s,u=1/l,h=1/o;return Or.elements[0]*=c,Or.elements[1]*=c,Or.elements[2]*=c,Or.elements[4]*=u,Or.elements[5]*=u,Or.elements[6]*=u,Or.elements[8]*=h,Or.elements[9]*=h,Or.elements[10]*=h,i.setFromRotationMatrix(Or),r.x=s,r.y=l,r.z=o,this}makePerspective(t,i,r,a,n,s,l=gr,o=!1){let c=this.elements,u=2*n/(i-t),h=2*n/(r-a),d=(i+t)/(i-t),p=(r+a)/(r-a),m,y;if(o)m=n/(s-n),y=s*n/(s-n);else if(l===gr)m=-(s+n)/(s-n),y=-2*s*n/(s-n);else if(l===Tn)m=-s/(s-n),y=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,l=gr,o=!1){let c=this.elements,u=2/(i-t),h=2/(r-a),d=-(i+t)/(i-t),p=-(r+a)/(r-a),m,y;if(o)m=1/(s-n),y=s/(s-n);else if(l===gr)m=-2/(s-n),y=-(s+n)/(s-n);else if(l===Tn)m=-1/(s-n),y=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Yn=new R,Or=new tt,hb=new R(0,0,0),db=new R(1,1,1),Ha=new R,Rl=new R,fr=new R,Zm=new tt,Km=new wi,vr=class vv{constructor(t=0,i=0,r=0,a=vv.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],l=a[8],o=a[1],c=a[5],u=a[9],h=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,n),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,n));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(o,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,n)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,n)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Zm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zm,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Km.setFromEuler(this),this.setFromQuaternion(Km,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER="XYZ";Lu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pb=0,Qm=new R,Jn=new wi,Ma=new tt,Cl=new R,ro=new R,fb=new R,mb=new wi,e0=new R(1,0,0),t0=new R(0,1,0),i0=new R(0,0,1),r0={type:"added"},gb={type:"removed"},Zn={type:"childadded",child:null},ed={type:"childremoved",child:null},td=!0,id=!0,Zt=class yv extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yv.DEFAULT_UP.clone();let t=new R,i=new vr,r=new wi,a=new R(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new tt},normalMatrix:{value:new xt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=td,this.matrixWorldAutoUpdate=id,this.matrixWorldNeedsUpdate=!1,this.layers=new Lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Jn.setFromAxisAngle(t,i),this.quaternion.multiply(Jn),this}rotateOnWorldAxis(t,i){return Jn.setFromAxisAngle(t,i),this.quaternion.premultiply(Jn),this}rotateX(t){return this.rotateOnAxis(e0,t)}rotateY(t){return this.rotateOnAxis(t0,t)}rotateZ(t){return this.rotateOnAxis(i0,t)}translateOnAxis(t,i){return Qm.copy(t).applyQuaternion(this.quaternion),this.position.add(Qm.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(e0,t)}translateY(t){return this.translateOnAxis(t0,t)}translateZ(t){return this.translateOnAxis(i0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Cl.copy(t):Cl.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(ro,Cl,this.up):Ma.lookAt(Cl,ro,this.up),this.quaternion.setFromRotationMatrix(Ma),a&&(Ma.extractRotation(a.matrixWorld),Jn.setFromRotationMatrix(Ma),this.quaternion.premultiply(Jn.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r0),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(gb),ed.child=t,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ma.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ma),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r0),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,fb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,mb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];n(t.shapes,h)}else n(t.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(n(t.materials,this.material[o]));a.material=l}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];a.animations.push(n(t.animations,o))}}if(i){let l=s(t.geometries),o=s(t.materials),c=s(t.textures),u=s(t.images),h=s(t.shapes),d=s(t.skeletons),p=s(t.animations),m=s(t.nodes);l.length>0&&(r.geometries=l),o.length>0&&(r.materials=o),c.length>0&&(r.textures=c),u.length>0&&(r.images=u),h.length>0&&(r.shapes=h),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),m.length>0&&(r.nodes=m)}return r.object=a,r;function s(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),id=t}};Zt.DEFAULT_UP=new R(0,1,0);Xi=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vb={type:"move"},Ac=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){n=!0;for(let m of e.hand.values()){let y=t.getJointPose(m,i),g=this._getHandJoint(o,m);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let c=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,p=.005;o.inputState.pinching&&h>d+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&h<=d-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=a!==null),o!==null&&(o.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zr={h:0,s:0,l:0},ln={h:0,s:0,l:0};Q=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Tt.workingColorSpace){if(e=vp(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=rd(n,a,e+1/3),this.g=rd(n,a,e),this.b=rd(n,a,e-1/3)}return Tt.colorSpaceToWorking(this,r),this}setStyle(e,t=rr){function i(a){a!==void 0&&parseFloat(a)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rr){let i=xv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rr){return Tt.workingToColorSpace(Bi.copy(this),e),Math.round(ht(Bi.r*255,0,255))*65536+Math.round(ht(Bi.g*255,0,255))*256+Math.round(ht(Bi.b*255,0,255))}getHexString(e=rr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Bi.copy(this),t);let i=Bi.r,r=Bi.g,a=Bi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),l,o,c=(s+n)/2;if(s===n)l=0,o=0;else{let u=n-s;switch(o=c<=.5?u/(n+s):u/(2-n-s),n){case i:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-i)/u+2;break;case a:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=o,e.l=c,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Bi.copy(this),t),e.r=Bi.r,e.g=Bi.g,e.b=Bi.b,e}getStyle(e=rr){Tt.workingToColorSpace(Bi.copy(this),e);let t=Bi.r,i=Bi.g,r=Bi.b;return e!==rr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zr),this.setHSL(zr.h+e,zr.s+t,zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zr),e.getHSL(ln),zr.s===0&&(zr.h=ln.h),ln.s===0&&(ln.h=zr.h);let i=Eo(zr.h,ln.h,t),r=Eo(zr.s,ln.s,t),a=Eo(zr.l,ln.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new Q;Q.NAMES=xv;_v=class Mv{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(t),this.density=i}clone(){return new Mv(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Iu=class bv{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Q(t),this.near=i,this.far=r}clone(){return new bv(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},As=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Br=new R,ba=new R,ad=new R,wa=new R,Kn=new R,Qn=new R,a0=new R,nd=new R,sd=new R,od=new R,ld=new zt,cd=new zt,ud=new zt,Do=class fs{constructor(t=new R,i=new R,r=new R){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Br.subVectors(t,i),a.cross(Br);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Br.subVectors(a,i),ba.subVectors(r,i),ad.subVectors(t,i);let s=Br.dot(Br),l=Br.dot(ba),o=Br.dot(ad),c=ba.dot(ba),u=ba.dot(ad),h=s*c-l*l;if(h===0)return n.set(0,0,0),null;let d=1/h,p=(c*o-l*u)*d,m=(s*u-l*o)*d;return n.set(1-p-m,m,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(t,i,r,a,n,s,l,o){return this.getBarycoord(t,i,r,a,wa)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(n,wa.x),o.addScaledVector(s,wa.y),o.addScaledVector(l,wa.z),o)}static getInterpolatedAttribute(t,i,r,a,n,s){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(t,i),cd.fromBufferAttribute(t,r),ud.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(ld,n.x),s.addScaledVector(cd,n.y),s.addScaledVector(ud,n.z),s}static isFrontFacing(t,i,r,a){return Br.subVectors(r,i),ba.subVectors(t,i),Br.cross(ba).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Br.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),Br.cross(ba).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return fs.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return fs.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return fs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,l;Kn.subVectors(a,r),Qn.subVectors(n,r),nd.subVectors(t,r);let o=Kn.dot(nd),c=Qn.dot(nd);if(o<=0&&c<=0)return i.copy(r);sd.subVectors(t,a);let u=Kn.dot(sd),h=Qn.dot(sd);if(u>=0&&h<=u)return i.copy(a);let d=o*h-u*c;if(d<=0&&o>=0&&u<=0&&o-u>0)return s=o/(o-u),i.copy(r).addScaledVector(Kn,s);od.subVectors(t,n);let p=Kn.dot(od),m=Qn.dot(od);if(m>=0&&p<=m)return i.copy(n);let y=p*c-o*m;if(y<=0&&c>=0&&m<=0)return l=c/(c-m),i.copy(r).addScaledVector(Qn,l);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return a0.subVectors(n,a),l=(h-u)/(h-u+(p-m)),i.copy(a).addScaledVector(a0,l);let v=1/(g+y+d);return s=y*v,l=d*v,i.copy(r).addScaledVector(Kn,s).addScaledVector(Qn,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=kr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,kr):kr.fromBufferAttribute(a,n),kr.applyMatrix4(e.matrixWorld),this.expandByPoint(kr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,kr),kr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ao),Ll.subVectors(this.max,ao),es.subVectors(e.a,ao),ts.subVectors(e.b,ao),is.subVectors(e.c,ao),!hd(yb,es,ts,is,Ll)))return!1;Va.subVectors(ts,es),Ga.subVectors(is,ts),cn.subVectors(es,is);let t=[0,-Va.z,Va.y,0,-Ga.z,Ga.y,0,-cn.z,cn.y,Va.z,0,-Va.x,Ga.z,0,-Ga.x,cn.z,0,-cn.x,-Va.y,Va.x,0,-Ga.y,Ga.x,0,-cn.y,cn.x,0];return hd(t,es,ts,is,Ll)?(Il.crossVectors(Va,Ga),t=[Il.x,Il.y,Il.z],hd(t,es,ts,is,Ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sa=[new R,new R,new R,new R,new R,new R,new R,new R],kr=new R,Pl=new Vi,es=new R,ts=new R,is=new R,Va=new R,Ga=new R,cn=new R,ao=new R,Ll=new R,Il=new R,un=new R,yb=[1,0,0,0,1,0,0,0,1];yi=new R,Nl=new re,xb=0,pt=class extends $r{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?Ru(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix3(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xp(e,this.array)}},_b=class extends pt{constructor(e,t,i){super(new Int8Array(e),t,i)}},Mb=class extends pt{constructor(e,t,i){super(new Uint8Array(e),t,i)}},bb=class extends pt{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},wb=class extends pt{constructor(e,t,i){super(new Int16Array(e),t,i)}},Mp=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Sb=class extends pt{constructor(e,t,i){super(new Int32Array(e),t,i)}},bp=class extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Eb=class extends pt{constructor(e,t,i){typeof Float16Array<"u"?super(new Float16Array(e),t,i):(Hi("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,i)),this.isFloat16BufferAttribute=!0}},we=class extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tb=new Vi,no=new R,dd=new R,ti=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tb.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(no,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(dd)),this.expandByPoint(no.copy(e.center).sub(dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ab=0,Sr=new tt,pd=new Zt,rs=new R,mr=new Vi,so=new Vi,ta=new R,Fl=new R,Ul=new R,Je=class wv extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(BM(t)?bp:Mp)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new xt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sr.makeRotationFromQuaternion(t),this.applyMatrix4(Sr),this}rotateX(t){return Sr.makeRotationX(t),this.applyMatrix4(Sr),this}rotateY(t){return Sr.makeRotationY(t),this.applyMatrix4(Sr),this}rotateZ(t){return Sr.makeRotationZ(t),this.applyMatrix4(Sr),this}translate(t,i,r){return Sr.makeTranslation(t,i,r),this.applyMatrix4(Sr),this}scale(t,i,r){return Sr.makeScale(t,i,r),this.applyMatrix4(Sr),this}lookAt(t){return pd.lookAt(t),pd.updateMatrix(),this.applyMatrix4(pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new we(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Fl.addVectors(this.boundingBox.min,mr.min),Ul.addVectors(this.boundingBox.max,mr.max),this.boundingBox.expandByPoint(Fl),this.boundingBox.expandByPoint(Ul)):(this.boundingBox.expandByPoint(mr.min),this.boundingBox.expandByPoint(mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let r=this.boundingSphere.center;if(mr.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let l=i[n];so.setFromBufferAttribute(l),this.morphTargetsRelative?(Fl.addVectors(mr.min,so.min),Ul.addVectors(mr.max,so.max),mr.expandByPoint(Fl),mr.expandByPoint(Ul)):(mr.expandByPoint(so.min),mr.expandByPoint(so.max))}mr.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)ta.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(ta));if(i)for(let n=0,s=i.length;n<s;n++){let l=i[n],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)ta.fromBufferAttribute(l,c),o&&(rs.fromBufferAttribute(t,c),ta.add(rs)),a=Math.max(a,r.distanceToSquared(ta))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new pt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let l=[],o=[],c=new Uint8Array(r.count);for(let E=0;E<r.count;E++)l[E]=new R,o[E]=new R;let u=new R,h=new R,d=new R,p=new re,m=new re,y=new re,g=new R,v=new R;function x(E,C,P){c[E]=c[C]=c[P]=1,u.fromBufferAttribute(r,E),h.fromBufferAttribute(r,C),d.fromBufferAttribute(r,P),p.fromBufferAttribute(n,E),m.fromBufferAttribute(n,C),y.fromBufferAttribute(n,P),h.sub(u),d.sub(u),m.sub(p),y.sub(p);let F=1/(m.x*y.y-y.x*m.y);isFinite(F)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(F),v.copy(d).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(F),l[E].add(g),l[C].add(g),l[P].add(g),o[E].add(v),o[C].add(v),o[P].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,C=_.length;E<C;++E){let P=_[E],F=P.start,I=P.count;for(let D=F,H=Math.min(t.count,F+I);D<H;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new R,S=new R,w=new R,f=new R;function b(E){w.fromBufferAttribute(a,E),f.copy(w);let C=l[E];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),S.crossVectors(f,C);let P=S.dot(o[E])<0?-1:1;s.setXYZW(E,M.x,M.y,M.z,P)}for(let E=0,C=r.count;E<C;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new pt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new R,n=new R,s=new R,l=new R,o=new R,c=new R,u=new R,h=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);a.fromBufferAttribute(i,m),n.fromBufferAttribute(i,y),s.fromBufferAttribute(i,g),u.subVectors(s,n),h.subVectors(a,n),u.cross(h),l.fromBufferAttribute(r,m),o.fromBufferAttribute(r,y),c.fromBufferAttribute(r,g),l.add(u),o.add(u),c.add(u),r.setXYZ(m,l.x,l.y,l.z),r.setXYZ(y,o.x,o.y,o.z),r.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),u.subVectors(s,n),h.subVectors(a,n),u.cross(h),r.setXYZ(d+0,u.x,u.y,u.z),r.setXYZ(d+1,u.x,u.y,u.z),r.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)ta.fromBufferAttribute(t,i),ta.normalize(),t.setXYZ(i,ta.x,ta.y,ta.z)}toNonIndexed(){function t(l,o){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(o.length*u),p=0,m=0;for(let y=0,g=o.length;y<g;y++){l.isInterleavedBufferAttribute?p=o[y]*l.data.stride+l.offset:p=o[y]*u;for(let v=0;v<u;v++)d[m++]=c[p++]}return new pt(d,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new wv,r=this.index.array,a=this.attributes;for(let l in a){let o=a[l],c=t(o,r);i.setAttribute(l,c)}let n=this.morphAttributes;for(let l in n){let o=[],c=n[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,r);o.push(p)}i.morphAttributes[l]=o}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let c=s[l];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let o in r){let c=r[o];t.data.attributes[o]=c.toJSON(t.data)}let a={},n=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(a[o]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(i))}let n=t.morphAttributes;for(let c in n){let u=[],h=n[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(i));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=Ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=n0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=n0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};qi=new R,Oo=class Sv{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t!==void 0?Ru(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)qi.fromBufferAttribute(this,i),qi.applyMatrix4(t),this.setXYZ(i,qi.x,qi.y,qi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)qi.fromBufferAttribute(this,i),qi.applyNormalMatrix(t),this.setXYZ(i,qi.x,qi.y,qi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)qi.fromBufferAttribute(this,i),qi.transformDirection(t),this.setXYZ(i,qi.x,qi.y,qi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){Uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new pt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sv(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):yp(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):xp(t,this.data.array)}},fd=new R,Rb=new R,Cb=new xt,Hr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=fd.subVectors(i,t).cross(Rb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(fd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cb.getNormalMatrix(e),r=this.coplanarPoint(fd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pb=0,Ni=class extends $r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=qa,this.side=ua,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Kd,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ec,this.stencilZFail=Ec,this.stencilZPass=Ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let l=a[s];delete l.metadata,n.push(l)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$o=class extends Ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oo=new R,ns=new R,ss=new R,os=new re,lo=new re,Ev=new tt,Dl=new R,co=new R,Ol=new R,s0=new re,md=new re,o0=new re,Fu=class extends Zt{constructor(e=new $o){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new Je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Nu(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new Oo(i,3,0,!1)),as.setAttribute("uv",new Oo(i,2,3,!1))}this.geometry=as,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Ev.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-ss.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;zl(Dl.set(-.5,-.5,0),ss,n,ns,r,a),zl(co.set(.5,-.5,0),ss,n,ns,r,a),zl(Ol.set(.5,.5,0),ss,n,ns,r,a),s0.set(0,0),md.set(1,0),o0.set(1,1);let s=e.ray.intersectTriangle(Dl,co,Ol,!1,oo);if(s===null&&(zl(co.set(-.5,.5,0),ss,n,ns,r,a),md.set(0,1),s=e.ray.intersectTriangle(Dl,Ol,co,!1,oo),s===null))return;let l=e.ray.origin.distanceTo(oo);l<e.near||l>e.far||t.push({distance:l,point:oo.clone(),uv:Do.getInterpolation(oo,Dl,co,Ol,s0,md,o0,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Bl=new R,l0=new R,Tv=class extends Zt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,r=t.length;i<r;i++){let a=t[i];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,i=0){t=Math.abs(t);let r=this.levels,a;for(a=0;a<r.length&&!(t<r[a].distance);a++);return r.splice(a,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let r=t.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),e<a)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){Bl.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Bl);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Bl.setFromMatrixPosition(e.matrixWorld),l0.setFromMatrixPosition(this.matrixWorld);let i=Bl.distanceTo(l0)/e.zoom;t[0].object.visible=!0;let r,a;for(r=1,a=t.length;r<a;r++){let n=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(n-=n*t[r].hysteresis),i>=n)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<a&&t[r].hysteresis>0){let n=t[r].distance,s=n*(1-Math.min(t[r].hysteresis,1));i>s&&(t[r].object.visible=!0,this._transitionProgress=(i-s)/(n-s),r++)}for(;r<a;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let i=this.levels;for(let r=0,a=i.length;r<a;r++){let n=i[r];t.object.levels.push({object:n.object.uuid,distance:n.distance,hysteresis:n.hysteresis})}return t}},Ea=new R,gd=new R,kl=new R,Hl=new R,Rs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ea)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ea.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ea.copy(this.origin).addScaledVector(this.direction,t),Ea.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){gd.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(gd);let a=e.distanceTo(t)*.5,n=-this.direction.dot(kl),s=Hl.dot(this.direction),l=-Hl.dot(kl),o=Hl.lengthSq(),c=Math.abs(1-n*n),u,h,d,p;if(c>0)if(u=n*l-s,h=n*s-l,p=a*c,u>=0)if(h>=-p)if(h<=p){let m=1/c;u*=m,h*=m,d=u*(u+n*h+2*s)+h*(n*u+h+2*l)+o}else h=a,u=Math.max(0,-(n*h+s)),d=-u*u+h*(h+2*l)+o;else h=-a,u=Math.max(0,-(n*h+s)),d=-u*u+h*(h+2*l)+o;else h<=-p?(u=Math.max(0,-(-n*a+s)),h=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+h*(h+2*l)+o):h<=p?(u=0,h=Math.min(Math.max(-a,-l),a),d=h*(h+2*l)+o):(u=Math.max(0,-(n*a+s)),h=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+h*(h+2*l)+o);else h=n>0?-a:a,u=Math.max(0,-(n*h+s)),d=-u*u+h*(h+2*l)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gd).addScaledVector(kl,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ea.subVectors(e.center,this.origin);let i=Ea.dot(this.direction),r=Ea.dot(Ea)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,l=i+n;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,l,o=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return o>=0?(i=(e.min.x-h.x)*o,r=(e.max.x-h.x)*o):(i=(e.max.x-h.x)*o,r=(e.min.x-h.x)*o),c>=0?(a=(e.min.y-h.y)*c,n=(e.max.y-h.y)*c):(a=(e.max.y-h.y)*c,n=(e.min.y-h.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(s=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||s>r)||((s>i||i!==i)&&(i=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ea)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,l=s.x,o=s.y,c=s.z,u=e.x-n.x,h=e.y-n.y,d=e.z-n.z,p=t.x-n.x,m=t.y-n.y,y=t.z-n.z,g=i.x-n.x,v=i.y-n.y,x=i.z-n.z,_=Math.abs(l),M=Math.abs(o),S=Math.abs(c),w,f,b,E,C,P,F,I,D,H,W,B;if(_>=M&&_>=S?(b=l,P=u,D=p,B=g,l>=0?(w=o,f=c,E=h,C=d,F=m,I=y,H=v,W=x):(w=c,f=o,E=d,C=h,F=y,I=m,H=x,W=v)):M>=S?(b=o,P=h,D=m,B=v,o>=0?(w=c,f=l,E=d,C=u,F=y,I=p,H=x,W=g):(w=l,f=c,E=u,C=d,F=p,I=y,H=g,W=x)):(b=c,P=d,D=y,B=x,c>=0?(w=l,f=o,E=u,C=h,F=p,I=m,H=g,W=v):(w=o,f=l,E=h,C=u,F=m,I=p,H=v,W=g)),b===0)return null;let ie=w/b,Y=f/b,J=1/b,ye=E-ie*P,Ee=C-Y*P,ee=F-ie*D,se=I-Y*D,Ce=H-ie*B,Ie=W-Y*B,Ke=Ce*se-Ie*ee,j=ye*Ie-Ee*Ce,qe=ee*Ee-se*ye;if(r){if(Ke<0||j<0||qe<0)return null}else if((Ke<0||j<0||qe<0)&&(Ke>0||j>0||qe>0))return null;let ft=Ke+j+qe;if(ft===0)return null;let Ge=J*(Ke*P+j*D+qe*B);return(ft>0?Ge<0:Ge>0)?null:this.at(Ge/ft,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xr=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},c0=new tt,hn=new Rs,Vl=new ti,u0=new R,Gl=new R,Wl=new R,jl=new R,h0=new R,d0=new R,p0=new R,ql=new re,$l=new re,Xl=new re,vd=new zt,Yl=new zt,f0=new R,Jl=new R,At=class extends Zt{constructor(e=new Je,t=new xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(n&&l){Yl.setScalar(0);for(let o=0,c=n.length;o<c;o++){let u=l[o];u!==0&&(vd.fromBufferAttribute(n[o],t),s?Yl.addScaledVector(vd,u):Yl.addScaledVector(vd.sub(i),u))}i.add(Yl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(a),hn.copy(e.ray).recast(e.near),!(Vl.containsPoint(hn.origin)===!1&&(hn.intersectSphere(Vl,u0)===null||hn.origin.distanceToSquared(u0)>(e.far-e.near)**2))&&(c0.copy(a).invert(),hn.copy(e.ray).applyMatrix4(c0),!(i.boundingBox!==null&&hn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hn)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,l=a.attributes.position,o=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,h=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,m=h.length;p<m;p++){let y=h[p],g=n[y.materialIndex],v=Math.max(y.start,d.start),x=Math.min(s.count,Math.min(y.start+y.count,d.start+d.count));for(let _=v,M=x;_<M;_+=3){let S=s.getX(_),w=s.getX(_+1),f=s.getX(_+2);r=Zl(this,g,e,i,o,c,u,S,w,f),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(s.count,d.start+d.count);for(let y=p,g=m;y<g;y+=3){let v=s.getX(y),x=s.getX(y+1),_=s.getX(y+2);r=Zl(this,n,e,i,o,c,u,v,x,_),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(n))for(let p=0,m=h.length;p<m;p++){let y=h[p],g=n[y.materialIndex],v=Math.max(y.start,d.start),x=Math.min(l.count,Math.min(y.start+y.count,d.start+d.count));for(let _=v,M=x;_<M;_+=3){let S=_,w=_+1,f=_+2;r=Zl(this,g,e,i,o,c,u,S,w,f),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let y=p,g=m;y<g;y+=3){let v=y,x=y+1,_=y+2;r=Zl(this,n,e,i,o,c,u,v,x,_),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};uo=new zt,m0=new zt,g0=new zt,v0=new zt,ho=new zt,Kl=new R,yd=new ti,y0=new tt,xd=new Rs,Av=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bd,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kl),this.boundingBox.expandByPoint(Kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kl),this.boundingSphere.expandByPoint(Kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yd.copy(this.boundingSphere),yd.applyMatrix4(r),e.ray.intersectsSphere(yd)!==!1&&(y0.copy(r).invert(),xd.copy(e.ray).applyMatrix4(y0),!(this.boundingBox!==null&&xd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xd)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(ho.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,ho),i.x=ho.x,i.y=ho.y,i.z=ho.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new zt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;m0.fromBufferAttribute(r.attributes.skinIndex,e),g0.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(uo.copy(t),t.set(0,0,0,0)):(uo.set(t.x,t.y,t.z,1),t.set(0,0,0)),uo.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let n=g0.getComponent(a);if(n!==0){let s=m0.getComponent(a);v0.copy(uo).applyMatrix4(i.boneInverses[s]).applyMatrix4(i.bones[s].matrixWorld),t.addScaledVector(v0,n)}}return t.isVector4&&(t.w=uo.w),t.applyMatrix4(this.bindMatrixInverse)}},wp=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gi=class extends Ti{constructor(e=null,t=1,i=1,r,a,n,s,l,o=Vt,c=Vt,u,h){super(null,n,s,l,o,c,r,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x0=new tt,Ib=new tt,Rv=class Cv{constructor(t=[],i=[]){this.uuid=Ar(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new tt;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let l=t[n]?t[n].matrixWorld:Ib;x0.multiplyMatrices(l,i[n]),x0.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Cv(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Gi(i,t,t,Li,Pi);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(Oe("Skeleton: No bone found with UUID:",n),s=new wp),this.bones.push(s),this.boneInverses.push(new tt().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let l=r[a];t.boneInverses.push(l.toArray())}return t}},Tr=class extends pt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ls=new tt,_0=new tt,Ql=[],M0=new Vi,Nb=new tt,po=new At,fo=new ti,Pn=class extends At{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Nb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ls),M0.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(M0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ls),fo.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),e.ray.intersectsSphere(fo)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ls),_0.multiplyMatrices(i,ls),po.matrixWorld=_0,po.raycast(e,Ql);for(let n=0,s=Ql.length;n<s;n++){let l=Ql[n];l.instanceId=a,l.object=this,t.push(l)}Ql.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(r*this.count),r,this.count,wu,Pi));let a=this.morphTexture.source.data.data,n=0;for(let o=0;o<i.length;o++)n+=i[o];let s=this.geometry.morphTargetsRelative?1:1-n,l=r*e;return a[l]=s,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dn=new ti,Fb=new re(.5,.5),ec=new R,An=class{constructor(e=new Hr,t=new Hr,i=new Hr,r=new Hr,a=new Hr,n=new Hr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gr,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],l=a[2],o=a[3],c=a[4],u=a[5],h=a[6],d=a[7],p=a[8],m=a[9],y=a[10],g=a[11],v=a[12],x=a[13],_=a[14],M=a[15];if(r[0].setComponents(o-n,d-c,g-p,M-v).normalize(),r[1].setComponents(o+n,d+c,g+p,M+v).normalize(),r[2].setComponents(o+s,d+u,g+m,M+x).normalize(),r[3].setComponents(o-s,d-u,g-m,M-x).normalize(),i)r[4].setComponents(l,h,y,_).normalize(),r[5].setComponents(o-l,d-h,g-y,M-_).normalize();else if(r[4].setComponents(o-l,d-h,g-y,M-_).normalize(),t===gr)r[5].setComponents(o+l,d+h,g+y,M+_).normalize();else if(t===Tn)r[5].setComponents(l,h,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dn)}intersectsSprite(e){dn.center.set(0,0,0);let t=Fb.distanceTo(e.center);return dn.radius=.7071067811865476+t,dn.applyMatrix4(e.matrixWorld),this.intersectsSphere(dn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},b0=new tt,Sp=class Pv{constructor(){this.coordinateSystem=gr,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];b0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new An),r[a].setFromProjectionMatrix(b0,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new An),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Pv().copy(this)}};zb=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},ir=new tt,Bb=new Q(1,1,1),kb=new An,Hb=new Sp,tc=new Vi,ia=new ti,_d=new R,w0=new R,S0=new R,Vb=new R,Md=new zb,ki=new At,ic=[];Lv=class extends At{constructor(e,t,i=t*2,r){super(new Je,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,i=t[e-1];return i===void 0&&(i=this._createIndirectTexture(),t[e-1]=i),i}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new Gi(t,e,e,jo,Er)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Gi(t,e,e,Li,Pi);this._matricesTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Gi(t,e,e,Li,Pi);i.colorSpace=Tt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:l,normalized:o}=n,c=new s.constructor(i*l),u=new pt(c,l,o);t.setAttribute(a,u)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new pt(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,ir),this.getBoundingBoxAt(a,tc).applyMatrix4(ir),e.union(tc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,ir),this.getBoundingSphereAt(a,ia).applyMatrix4(ir),e.union(ia)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=jm(this._availableInstanceIds),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;ir.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Bb.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(s=jm(this._availableGeometryIds),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=s.vertexStart,o=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let c in i.attributes){let u=t.getAttribute(c),h=i.getAttribute(c);Gb(u,h,l);let d=u.itemSize;for(let p=u.count,m=o;p<m;p++){let y=l+p;for(let g=0;g<d;g++)h.setComponent(y,g,0)}h.needsUpdate=!0,h.addUpdateRange(l*d,o*d)}if(r){let c=s.indexStart,u=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let h=0;h<n.count;h++)a.setX(c+h,l+n.getX(h));for(let h=n.count,d=u;h<d;h++)a.setX(c+h,l);a.needsUpdate=!0,a.addUpdateRange(c,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,Wm(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Wm(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let l=r[n],o=i[l];if(o.active!==!1){if(a.index!==null){if(o.indexStart!==t){let{indexStart:c,vertexStart:u,reservedIndexCount:h}=o,d=a.index,p=d.array,m=e-u;for(let y=c;y<c+h;y++)p[y]=p[y]+m;d.array.copyWithin(t,c,c+h),d.addUpdateRange(t,h),d.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:c,reservedVertexCount:u}=o,h=a.attributes;for(let d in h){let p=h[d],{array:m,itemSize:y}=p;m.copyWithin(e*y,c*y,(c+u)*y),p.addUpdateRange(e*y,u*y),p.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=a.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new Vi,n=i.index,s=i.attributes.position;for(let l=r.start,o=r.start+r.count;l<o;l++){let c=l;n&&(c=n.getX(c)),a.expandByPoint(_d.fromBufferAttribute(s,c))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new ti;this.getBoundingBoxAt(e,tc),tc.getCenter(a.center);let n=i.index,s=i.attributes.position,l=0;for(let o=r.start,c=r.start+r.count;o<c;o++){let u=o;n&&(u=n.getX(u)),_d.fromBufferAttribute(s,u),l=Math.max(l,a.center.distanceToSquared(_d))}a.radius=Math.sqrt(l),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Ub);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);ra(this._multiDrawCounts,r),ra(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a;let n=new Int32Array(e),s=new Int32Array(e),l=new Int32Array(e);ra(this._mergedDrawCounts,n),ra(this._mergedDrawStarts,s),ra(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=n,this._mergedDrawStarts=s,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let o=this._indirectTexture,c=this._matricesTexture,u=this._colorsTexture;o.dispose(),this._indirectTexture=this._createIndirectTexture(),ra(o.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),c.dispose(),this._initMatricesTexture(),ra(c.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),ra(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Je,this._initializeGeometry(r));let a=this.geometry;r.index&&ra(r.index.array,a.index.array);for(let n in r.attributes)ra(r.attributes[n].array,a.attributes[n].array);this._visibilityChanged=!0}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(a),e.ray.intersectsSphere(ia)!==!1){ki.material=this.material,ki.geometry.index=n.index,ki.geometry.attributes=n.attributes,ki.geometry.boundingBox===null&&(ki.geometry.boundingBox=new Vi),ki.geometry.boundingSphere===null&&(ki.geometry.boundingSphere=new ti);for(let s=0,l=i.length;s<l;s++){if(!i[s].visible||!i[s].active)continue;let o=i[s].geometryIndex,c=r[o];ki.geometry.setDrawRange(c.start,c.count),this.getMatrixAt(s,ki.matrixWorld).premultiply(a),this.getBoundingBoxAt(o,ki.geometry.boundingBox),this.getBoundingSphereAt(o,ki.geometry.boundingSphere),ki.raycast(e,ic);for(let u=0,h=ic.length;u<h;u++){let d=ic[u];d.object=this,d.batchId=s,t.push(d)}ic.length=0}ki.material=null,ki.geometry.index=null,ki.geometry.attributes={},ki.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(i=>({...i})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,i,r="multiDraw",a=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=t.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,s=t.attributes.position.count>65535?4:2);let o=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,y=this.perObjectFrustumCulled,g=a.image.data,v=e.isArrayCamera?Hb:kb;y&&(e.isArrayCamera?v.setFromArrayCamera(e):(ir.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(ir,e.coordinateSystem,e.reversedDepth)));let x=0,_=0;if(this.sortObjects){ir.copy(this.matrixWorld).invert(),w0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ir),S0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(ir);for(let w=0,f=o.length;w<f;w++)if(o[w].visible&&o[w].active){let b=o[w].geometryIndex;this.getMatrixAt(w,ir),this.getBoundingSphereAt(b,ia).applyMatrix4(ir);let E=!1;if(y&&(E=!v.intersectsSphere(ia)),!E){let C=m[b],P=Vb.subVectors(ia.center,w0).dot(S0);Md.push(C.start,C.count,P,w)}}let M=Md.list,S=this.customSort;S===null?M.sort(i.transparent?Ob:Db):S.call(this,M,e);for(let w=0,f=M.length;w<f;w++){let b=M[w],E=b.start*s*l,C=b.count*l;r==="merged"?_>0&&h[_-1]===E&&d[_-1]===C?p[_-1]++:(h[_]=E,d[_]=C,p[_]=1,_++):(c[x]=E,u[x]=C),g[x]=b.index,x++}Md.reset()}else for(let M=0,S=o.length;M<S;M++)if(o[M].visible&&o[M].active){let w=o[M].geometryIndex,f=!1;if(y&&(this.getMatrixAt(M,ir),this.getBoundingSphereAt(w,ia).applyMatrix4(ir),f=!v.intersectsSphere(ia)),!f){let b=m[w],E=b.start*s*l,C=b.count*l;r==="merged"?_>0&&h[_-1]===E&&d[_-1]===C?p[_-1]++:(h[_]=E,d[_]=C,p[_]=1,_++):(c[x]=E,u[x]=C),g[x]=M,x++}}a.needsUpdate=!0,this._multiDrawCount=x,this._mergedDrawCount=_,this._multiDrawBytesPerElement=s,this._visibilityChanged=!1}onBeforeRender(e,t,i,r,a){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,r,a)}onBeforeShadow(e,t,i,r,a,n){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,a,n)}},Ji=class extends Ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mu=new R,gu=new R,E0=new tt,mo=new Rs,rc=new ti,bd=new R,T0=new R,Ya=class extends Zt{constructor(e=new Je,t=new Ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)mu.fromBufferAttribute(t,r-1),gu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=mu.distanceTo(gu);e.setAttribute("lineDistance",new we(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),rc.radius+=a,e.ray.intersectsSphere(rc)===!1)return;E0.copy(r).invert(),mo.copy(e.ray).applyMatrix4(E0);let s=a/r.getMaxScaleOnAxis(),l=s*s,o=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let p=h,m=d-1;p<m;p+=o){let y=c.getX(p),g=c.getX(p+1),v=ac(this,e,mo,l,y,g,p);v&&t.push(v)}if(this.isLineLoop){let p=c.getX(d-1),m=c.getX(h),y=ac(this,e,mo,l,p,m,d-1);y&&t.push(y)}}else{let h=Math.max(0,n.start),d=Math.min(u.count,n.start+n.count);for(let p=h,m=d-1;p<m;p+=o){let y=ac(this,e,mo,l,p,p+1,p);y&&t.push(y)}if(this.isLineLoop){let p=ac(this,e,mo,l,d-1,h,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};A0=new R,R0=new R,da=class extends Ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)A0.fromBufferAttribute(t,r),R0.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+A0.distanceTo(R0);e.setAttribute("lineDistance",new we(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Iv=class extends Ya{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ep=class extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},C0=new tt,Vd=new Rs,nc=new ti,sc=new R,Rr=class extends Zt{constructor(e=new Je,t=new Ep){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),nc.radius+=a,e.ray.intersectsSphere(nc)===!1)return;C0.copy(r).invert(),Vd.copy(e.ray).applyMatrix4(C0);let s=a/r.getMaxScaleOnAxis(),l=s*s,o=i.index,c=i.attributes.position;if(o!==null){let u=Math.max(0,n.start),h=Math.min(o.count,n.start+n.count);for(let d=u,p=h;d<p;d++){let m=o.getX(d);sc.fromBufferAttribute(c,m),P0(sc,m,l,r,e,t,this)}}else{let u=Math.max(0,n.start),h=Math.min(c.count,n.start+n.count);for(let d=u,p=h;d<p;d++)sc.fromBufferAttribute(c,d),P0(sc,d,l,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};Nv=class extends Ti{constructor(e,t,i,r,a=li,n=li,s,l,o){super(e,t,i,r,a,n,s,l,o),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let c=this;function u(){c.needsUpdate=!0,c._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Wb=class extends Nv{constructor(e,t,i,r,a,n,s,l){super({},e,t,i,r,a,n,s,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},jb=class extends Ti{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Vt,this.minFilter=Vt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this}},Uu=class extends Ti{constructor(e=[],t,i,r,a,n,s,l,o,c,u,h){super(null,n,s,l,o,c,r,a,u,h),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},qb=class extends Uu{constructor(e,t,i,r,a,n){super(e,t,i,a,n),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=nr,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$b=class extends Uu{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,Wr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Xo=class extends Ti{constructor(e=[],t=Wr,i,r,a,n,s,l,o,c){super(e,t,i,r,a,n,s,l,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ln=class extends Ti{constructor(e,t,i,r,a,n,s,l,o){super(e,t,i,r,a,n,s,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xb=class extends Ti{constructor(e,t,i,r,a,n,s,l,o){super(e,t,i,r,a,n,s,l,o),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let c=e?e.parentNode:null;c!==null&&"requestPaint"in c&&(c.onpaint=()=>{this.needsUpdate=!0},c.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Rn=class extends Ti{constructor(e,t,i=Er,r,a,n,s=Vt,l=Vt,o,c=ha,u=1){if(c!==ha&&c!==sa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,a,n,s,l,c,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tp=class extends Rn{constructor(e,t=Er,i=Wr,r,a,n=Vt,s=Vt,l,o=ha){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,i,r,a,n,s,l,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ap=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},or=class Fv extends Je{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let l=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],h=[],d=0,p=0;m("z","y","x",-1,-1,r,i,t,s,n,0),m("z","y","x",1,-1,r,i,-t,s,n,1),m("x","z","y",1,1,t,r,i,a,s,2),m("x","z","y",1,-1,t,r,-i,a,s,3),m("x","y","z",1,-1,t,i,r,a,n,4),m("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(h,2));function m(y,g,v,x,_,M,S,w,f,b,E){let C=M/f,P=S/b,F=M/2,I=S/2,D=w/2,H=f+1,W=b+1,B=0,ie=0,Y=new R;for(let J=0;J<W;J++){let ye=J*P-I;for(let Ee=0;Ee<H;Ee++){let ee=Ee*C-F;Y[y]=ee*x,Y[g]=ye*_,Y[v]=D,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[g]=0,Y[v]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(Ee/f),h.push(1-J/b),B+=1}}for(let J=0;J<b;J++)for(let ye=0;ye<f;ye++){let Ee=d+ye+H*J,ee=d+ye+H*(J+1),se=d+(ye+1)+H*(J+1),Ce=d+(ye+1)+H*J;o.push(Ee,ee,Ce),o.push(ee,se,Ce),ie+=6}l.addGroup(p,ie,E),p+=ie,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fv(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Uv=class Dv extends Je{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],l=[],o=[],c=[],u=i/2,h=Math.PI/2*t,d=i,p=2*h+d,m=r*2+n,y=a+1,g=new R,v=new R;for(let x=0;x<=m;x++){let _=0,M=0,S=0,w=0;if(x<=r){let E=x/r,C=E*Math.PI/2;M=-u-t*Math.cos(C),S=t*Math.sin(C),w=-t*Math.cos(C),_=E*h}else if(x<=r+n){let E=(x-r)/n;M=-u+E*i,S=t,w=0,_=h+E*d}else{let E=(x-r-n)/r,C=E*Math.PI/2;M=u+t*Math.sin(C),S=t*Math.cos(C),w=t*Math.sin(C),_=h+d+E*h}let f=Math.max(0,Math.min(1,_/p)),b=0;x===0?b=-.5/a:x===m&&(b=.5/a);for(let E=0;E<=a;E++){let C=E/a,P=C*Math.PI*2,F=Math.sin(P),I=Math.cos(P);v.x=-S*I,v.y=M,v.z=S*F,l.push(v.x,v.y,v.z),g.set(-S*I,w,S*F),g.normalize(),o.push(g.x,g.y,g.z),c.push(C+b,f)}if(x>0){let E=(x-1)*y;for(let C=0;C<a;C++){let P=E+C,F=E+C+1,I=x*y+C,D=x*y+C+1;s.push(P,F,I),s.push(F,D,I)}}}this.setIndex(s),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dv(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ov=class zv extends Je{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],l=[],o=[],c=new R,u=new re;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,d=3;h<=i;h++,d+=3){let p=r+h/i*a;c.x=t*Math.cos(p),c.y=t*Math.sin(p),s.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(s[d]/t+1)/2,u.y=(s[d+1]/t+1)/2,o.push(u.x,u.y)}for(let h=1;h<=i;h++)n.push(h,h+1,0);this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zv(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cs=class Bv extends Je{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:l,thetaLength:o};let c=this;a=Math.floor(a),n=Math.floor(n);let u=[],h=[],d=[],p=[],m=0,y=[],g=r/2,v=0;x(),s===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2));function x(){let M=new R,S=new R,w=0,f=(i-t)/r;for(let b=0;b<=n;b++){let E=[],C=b/n,P=C*(i-t)+t;for(let F=0;F<=a;F++){let I=F/a,D=I*o+l,H=Math.sin(D),W=Math.cos(D);S.x=P*H,S.y=-C*r+g,S.z=P*W,h.push(S.x,S.y,S.z),M.set(H,f,W).normalize(),d.push(M.x,M.y,M.z),p.push(I,1-C),E.push(m++)}y.push(E)}for(let b=0;b<a;b++)for(let E=0;E<n;E++){let C=y[E][b],P=y[E+1][b],F=y[E+1][b+1],I=y[E][b+1];(t>0||E!==0)&&(u.push(C,P,I),w+=3),(i>0||E!==n-1)&&(u.push(P,F,I),w+=3)}c.addGroup(v,w,0),v+=w}function _(M){let S=m,w=new re,f=new R,b=0,E=M===!0?t:i,C=M===!0?1:-1;for(let F=1;F<=a;F++)h.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),m++;let P=m;for(let F=0;F<=a;F++){let I=F/a*o+l,D=Math.cos(I),H=Math.sin(I);f.x=E*H,f.y=g*C,f.z=E*D,h.push(f.x,f.y,f.z),d.push(0,C,0),w.x=D*.5+.5,w.y=H*.5*C+.5,p.push(w.x,w.y),m++}for(let F=0;F<a;F++){let I=S+F,D=P+F;M===!0?u.push(D,D+1,I):u.push(D+1,D,I),b+=3}c.addGroup(v,b,M===!0?1:2),v+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bv(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rp=class kv extends Cs{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,l=Math.PI*2){super(0,t,i,r,a,n,s,l),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:l}}static fromJSON(t){return new kv(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ps=class Hv extends Je{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];l(a),c(r),u(),this.setAttribute("position",new we(n,3)),this.setAttribute("normal",new we(n.slice(),3)),this.setAttribute("uv",new we(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let _=new R,M=new R,S=new R;for(let w=0;w<i.length;w+=3)p(i[w+0],_),p(i[w+1],M),p(i[w+2],S),o(_,M,S,x)}function o(x,_,M,S){let w=S+1,f=[];for(let b=0;b<=w;b++){f[b]=[];let E=x.clone().lerp(M,b/w),C=_.clone().lerp(M,b/w),P=w-b;for(let F=0;F<=P;F++)F===0&&b===w?f[b][F]=E:f[b][F]=E.clone().lerp(C,F/P)}for(let b=0;b<w;b++)for(let E=0;E<2*(w-b)-1;E++){let C=Math.floor(E/2);E%2===0?(d(f[b][C+1]),d(f[b+1][C]),d(f[b][C])):(d(f[b][C+1]),d(f[b+1][C+1]),d(f[b+1][C]))}}function c(x){let _=new R;for(let M=0;M<n.length;M+=3)_.x=n[M+0],_.y=n[M+1],_.z=n[M+2],_.normalize().multiplyScalar(x),n[M+0]=_.x,n[M+1]=_.y,n[M+2]=_.z}function u(){let x=new R;for(let _=0;_<n.length;_+=3){x.x=n[_+0],x.y=n[_+1],x.z=n[_+2];let M=g(x)/2/Math.PI+.5,S=v(x)/Math.PI+.5;s.push(M,1-S)}m(),h()}function h(){for(let x=0;x<s.length;x+=6){let _=s[x+0],M=s[x+2],S=s[x+4],w=Math.max(_,M,S),f=Math.min(_,M,S);w>.9&&f<.1&&(_<.2&&(s[x+0]+=1),M<.2&&(s[x+2]+=1),S<.2&&(s[x+4]+=1))}}function d(x){n.push(x.x,x.y,x.z)}function p(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let x=new R,_=new R,M=new R,S=new R,w=new re,f=new re,b=new re;for(let E=0,C=0;E<n.length;E+=9,C+=6){x.set(n[E+0],n[E+1],n[E+2]),_.set(n[E+3],n[E+4],n[E+5]),M.set(n[E+6],n[E+7],n[E+8]),w.set(s[C+0],s[C+1]),f.set(s[C+2],s[C+3]),b.set(s[C+4],s[C+5]),S.copy(x).add(_).add(M).divideScalar(3);let P=g(S);y(w,C+0,x,P),y(f,C+2,_,P),y(b,C+4,M,P)}}function y(x,_,M,S){S<0&&x.x===1&&(s[_]=x.x-1),M.x===0&&M.z===0&&(s[_]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function v(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hv(t.vertices,t.indices,t.radius,t.detail)}},Vv=class Gv extends Ps{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Gv(t.radius,t.detail)}},oc=new R,lc=new R,wd=new R,cc=new Do,Wv=class extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(wn*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,l=[0,0,0],o=["a","b","c"],c=new Array(3),u=new Map,h=[];for(let d=0;d<s;d+=3){a?(l[0]=a.getX(d),l[1]=a.getX(d+1),l[2]=a.getX(d+2)):(l[0]=d,l[1]=d+1,l[2]=d+2);let{a:p,b:m,c:y}=cc;if(p.fromBufferAttribute(n,l[0]),m.fromBufferAttribute(n,l[1]),y.fromBufferAttribute(n,l[2]),cc.getNormal(wd),c[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,c[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,c[2]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let g=0;g<3;g++){let v=(g+1)%3,x=c[g],_=c[v],M=cc[o[g]],S=cc[o[v]],w=`${x}_${_}`,f=`${_}_${x}`,b=u.get(f);b?(wd.dot(b.normal)<=r&&(h.push(M.x,M.y,M.z),h.push(S.x,S.y,S.z)),u.set(f,null)):u.has(w)||u.set(w,{index0:l[g],index1:l[v],normal:wd.clone()})}}for(let d of u.values())if(d){let{index0:p,index1:m}=d;oc.fromBufferAttribute(n,p),lc.fromBufferAttribute(n,m),h.push(oc.x,oc.y,oc.z),h.push(lc.x,lc.y,lc.z)}this.setAttribute("position",new we(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_r=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,l=a-1,o;for(;s<=l;)if(r=Math.floor(s+(l-s)/2),o=i[r]-n,o<0)s=r+1;else if(o>0)l=r-1;else{l=r;break}if(r=l,i[r]===n)return r/(a-1);let c=i[r],u=i[r+1]-c,h=(n-c)/u;return(r+h)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new re:new R);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,r=[],a=[],n=[],s=new R,l=new tt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new R)}a[0]=new R,n[0]=new R;let o=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=o&&(o=c,i.set(1,0,0)),u<=o&&(o=u,i.set(0,1,0)),h<=o&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(ht(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(ht(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Du=class extends _r{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new re){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(s),o=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=o-this.aY;l=h*c-d*u+this.aX,o=h*u+d*c+this.aY}return i.set(l,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jv=class extends Du{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};L0=new R,I0=new R,Sd=new Cp,Ed=new Cp,Td=new Cp,Xr=class extends _r{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),l=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:l===0&&s===a-1&&(s=a-2,l=1);let o,c;this.closed||s>0?o=r[(s-1)%a]:(I0.subVectors(r[0],r[1]).add(r[0]),o=I0);let u=r[s%a],h=r[(s+1)%a];if(this.closed||s+2<a?c=r[(s+2)%a]:(L0.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=L0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(c),d);m<1e-4&&(m=1),p<1e-4&&(p=m),y<1e-4&&(y=m),Sd.initNonuniformCatmullRom(o.x,u.x,h.x,c.x,p,m,y),Ed.initNonuniformCatmullRom(o.y,u.y,h.y,c.y,p,m,y),Td.initNonuniformCatmullRom(o.z,u.z,h.z,c.z,p,m,y)}else this.curveType==="catmullrom"&&(Sd.initCatmullRom(o.x,u.x,h.x,c.x,this.tension),Ed.initCatmullRom(o.y,u.y,h.y,c.y,this.tension),Td.initCatmullRom(o.z,u.z,h.z,c.z,this.tension));return i.set(Sd.calc(l),Ed.calc(l),Td.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Pp=class extends _r{constructor(e=new re,t=new re,i=new re,r=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new re){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ao(e,r.x,a.x,n.x,s.x),Ao(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qv=class extends _r{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ao(e,r.x,a.x,n.x,s.x),Ao(e,r.y,a.y,n.y,s.y),Ao(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lp=class extends _r{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ou=class extends _r{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ip=class extends _r{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(To(e,r.x,a.x,n.x),To(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Np=class extends _r{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(To(e,r.x,a.x,n.x),To(e,r.y,a.y,n.y),To(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fp=class extends _r{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,l=r[n===0?n:n-1],o=r[n],c=r[n>r.length-2?r.length-1:n+1],u=r[n>r.length-3?r.length-1:n+2];return i.set(N0(s,l.x,o.x,c.x,u.x),N0(s,l.y,o.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new re().fromArray(r))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:jv,CatmullRomCurve3:Xr,CubicBezierCurve:Pp,CubicBezierCurve3:qv,EllipseCurve:Du,LineCurve:Lp,LineCurve3:Ou,QuadraticBezierCurve:Ip,QuadraticBezierCurve3:Np,SplineCurve:Fp}),$v=class extends _r{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],l=s.getLength(),o=l===0?0:1-n/l;return s.getPointAt(o,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,l=n.getPoints(s);for(let o=0;o<l.length;o++){let c=l[o];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new vu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},zo=class extends $v{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Lp(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ip(this.currentPoint.clone(),new re(e,t),new re(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Pp(this.currentPoint.clone(),new re(e,t),new re(i,r),new re(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+s,t+l,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,l){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+o,t+c,i,r,a,n,s,l),this}absellipse(e,t,i,r,a,n,s,l){let o=new Du(e,t,i,r,a,n,s,l);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let c=o.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yo=class extends zo{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new zo().fromJSON(r))}return this}};xw=class{static triangulate(e,t,i=2){return iw(e,t,i)}},Ca=class Kv{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Kv.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];U0(t),D0(r,t);let s=t.length;i.forEach(U0);for(let o=0;o<i.length;o++)a.push(s),s+=i[o].length,D0(r,i[o]);let l=xw.triangulate(r,a);for(let o=0;o<l.length;o+=3)n.push(l.slice(o,o+3));return n}};Qv=class e1 extends Je{constructor(t=new Yo([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let l=0,o=t.length;l<o;l++){let c=t[l];s(c)}this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(n,2)),this.computeVertexNormals();function s(l){let o=[],c=i.curveSegments!==void 0?i.curveSegments:12,u=i.steps!==void 0?i.steps:1,h=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,m=i.bevelSize!==void 0?i.bevelSize:p-.1,y=i.bevelOffset!==void 0?i.bevelOffset:0,g=i.bevelSegments!==void 0?i.bevelSegments:3,v=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:_w,_,M=!1,S,w,f,b;if(v){_=v.getSpacedPoints(u),M=!0,d=!1;let pe=v.isCatmullRomCurve3?v.closed:!1;S=v.computeFrenetFrames(u,pe),w=new R,f=new R,b=new R}d||(g=0,p=0,m=0,y=0);let E=l.extractPoints(c),C=E.shape,P=E.holes;!Ca.isClockWise(C)&&(C=C.reverse());for(let pe=0,ve=P.length;pe<ve;pe++){let ne=P[pe];Ca.isClockWise(ne)&&(P[pe]=ne.reverse())}function F(pe){let ve=10000000000000001e-36,ne=pe[0];for(let xe=1;xe<=pe.length;xe++){let Te=xe%pe.length,He=pe[Te],We=He.x-ne.x,it=He.y-ne.y,ct=We*We+it*it,mt=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(ne.x),Math.abs(ne.y)),O=ve*mt*mt;if(ct<=O){pe.splice(Te,1),xe--;continue}ne=He}}F(C),P.forEach(F);let I=P.length,D=C;for(let pe=0;pe<I;pe++){let ve=P[pe];C=C.concat(ve)}function H(pe,ve,ne){return ve||Qe("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(ve,ne)}let W=C.length;function B(pe,ve,ne){let xe,Te,He,We=pe.x-ve.x,it=pe.y-ve.y,ct=ne.x-pe.x,mt=ne.y-pe.y,O=We*We+it*it,jt=We*mt-it*ct;if(Math.abs(jt)>Number.EPSILON){let ot=Math.sqrt(O),Kt=Math.sqrt(ct*ct+mt*mt),fe=ve.x-it/ot,Nt=ve.y+We/ot,et=ne.x-mt/Kt,rt=ne.y+ct/Kt,qt=((et-fe)*mt-(rt-Nt)*ct)/(We*mt-it*ct);xe=fe+We*qt-pe.x,Te=Nt+it*qt-pe.y;let L=xe*xe+Te*Te;if(L<=2)return new re(xe,Te);He=Math.sqrt(L/2)}else{let ot=!1;We>Number.EPSILON?ct>Number.EPSILON&&(ot=!0):We<-Number.EPSILON?ct<-Number.EPSILON&&(ot=!0):Math.sign(it)===Math.sign(mt)&&(ot=!0),ot?(xe=-it,Te=We,He=Math.sqrt(O)):(xe=We,Te=it,He=Math.sqrt(O/2))}return new re(xe/He,Te/He)}let ie=[];for(let pe=0,ve=D.length,ne=ve-1,xe=pe+1;pe<ve;pe++,ne++,xe++)ne===ve&&(ne=0),xe===ve&&(xe=0),ie[pe]=B(D[pe],D[ne],D[xe]);let Y=[],J,ye=ie.concat();for(let pe=0,ve=I;pe<ve;pe++){let ne=P[pe];J=[];for(let xe=0,Te=ne.length,He=Te-1,We=xe+1;xe<Te;xe++,He++,We++)He===Te&&(He=0),We===Te&&(We=0),J[xe]=B(ne[xe],ne[He],ne[We]);Y.push(J),ye=ye.concat(J)}let Ee;if(g===0)Ee=Ca.triangulateShape(D,P);else{let pe=[],ve=[];for(let ne=0;ne<g;ne++){let xe=ne/g,Te=p*Math.cos(xe*Math.PI/2),He=m*Math.sin(xe*Math.PI/2)+y;for(let We=0,it=D.length;We<it;We++){let ct=H(D[We],ie[We],He);j(ct.x,ct.y,-Te),xe===0&&pe.push(ct)}for(let We=0,it=I;We<it;We++){let ct=P[We];J=Y[We];let mt=[];for(let O=0,jt=ct.length;O<jt;O++){let ot=H(ct[O],J[O],He);j(ot.x,ot.y,-Te),xe===0&&mt.push(ot)}xe===0&&ve.push(mt)}}Ee=Ca.triangulateShape(pe,ve)}let ee=Ee.length,se=m+y;for(let pe=0;pe<W;pe++){let ve=d?H(C[pe],ye[pe],se):C[pe];M?(f.copy(S.normals[0]).multiplyScalar(ve.x),w.copy(S.binormals[0]).multiplyScalar(ve.y),b.copy(_[0]).add(f).add(w),j(b.x,b.y,b.z)):j(ve.x,ve.y,0)}for(let pe=1;pe<=u;pe++)for(let ve=0;ve<W;ve++){let ne=d?H(C[ve],ye[ve],se):C[ve];M?(f.copy(S.normals[pe]).multiplyScalar(ne.x),w.copy(S.binormals[pe]).multiplyScalar(ne.y),b.copy(_[pe]).add(f).add(w),j(b.x,b.y,b.z)):j(ne.x,ne.y,h/u*pe)}for(let pe=g-1;pe>=0;pe--){let ve=pe/g,ne=p*Math.cos(ve*Math.PI/2),xe=m*Math.sin(ve*Math.PI/2)+y;for(let Te=0,He=D.length;Te<He;Te++){let We=H(D[Te],ie[Te],xe);j(We.x,We.y,h+ne)}for(let Te=0,He=P.length;Te<He;Te++){let We=P[Te];J=Y[Te];for(let it=0,ct=We.length;it<ct;it++){let mt=H(We[it],J[it],xe);M?j(mt.x,mt.y+_[u-1].y,_[u-1].x+ne):j(mt.x,mt.y,h+ne)}}}Ce(),Ie();function Ce(){let pe=a.length/3;if(d){let ve=0,ne=W*ve;for(let xe=0;xe<ee;xe++){let Te=Ee[xe];qe(Te[2]+ne,Te[1]+ne,Te[0]+ne)}ve=u+g*2,ne=W*ve;for(let xe=0;xe<ee;xe++){let Te=Ee[xe];qe(Te[0]+ne,Te[1]+ne,Te[2]+ne)}}else{for(let ve=0;ve<ee;ve++){let ne=Ee[ve];qe(ne[2],ne[1],ne[0])}for(let ve=0;ve<ee;ve++){let ne=Ee[ve];qe(ne[0]+W*u,ne[1]+W*u,ne[2]+W*u)}}r.addGroup(pe,a.length/3-pe,0)}function Ie(){let pe=a.length/3,ve=0;Ke(D,ve),ve+=D.length;for(let ne=0,xe=P.length;ne<xe;ne++){let Te=P[ne];Ke(Te,ve),ve+=Te.length}r.addGroup(pe,a.length/3-pe,1)}function Ke(pe,ve){let ne=pe.length;for(;--ne>=0;){let xe=ne,Te=ne-1;Te<0&&(Te=pe.length-1);for(let He=0,We=u+g*2;He<We;He++){let it=W*He,ct=W*(He+1),mt=ve+xe+it,O=ve+Te+it,jt=ve+Te+ct,ot=ve+xe+ct;ft(mt,O,jt,ot)}}}function j(pe,ve,ne){o.push(pe),o.push(ve),o.push(ne)}function qe(pe,ve,ne){Ge(pe),Ge(ve),Ge(ne);let xe=a.length/3,Te=x.generateTopUV(r,a,xe-3,xe-2,xe-1);Rt(Te[0]),Rt(Te[1]),Rt(Te[2])}function ft(pe,ve,ne,xe){Ge(pe),Ge(ve),Ge(xe),Ge(ve),Ge(ne),Ge(xe);let Te=a.length/3,He=x.generateSideWallUV(r,a,Te-6,Te-3,Te-2,Te-1);Rt(He[0]),Rt(He[1]),Rt(He[3]),Rt(He[1]),Rt(He[2]),Rt(He[3])}function Ge(pe){a.push(o[pe*3+0]),a.push(o[pe*3+1]),a.push(o[pe*3+2])}function Rt(pe){n.push(pe.x),n.push(pe.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Mw(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let l=i[t.shapes[n]];r.push(l)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new vu[a.type]().fromJSON(a)),new e1(r,t.options)}},_w={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],l=t[r*3],o=t[r*3+1],c=t[a*3],u=t[a*3+1];return[new re(n,s),new re(l,o),new re(c,u)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],l=t[i*3+1],o=t[i*3+2],c=t[r*3],u=t[r*3+1],h=t[r*3+2],d=t[a*3],p=t[a*3+1],m=t[a*3+2],y=t[n*3],g=t[n*3+1],v=t[n*3+2];return Math.abs(l-u)<Math.abs(s-c)?[new re(s,1-o),new re(c,1-h),new re(d,1-m),new re(y,1-v)]:[new re(l,1-o),new re(u,1-h),new re(p,1-m),new re(g,1-v)]}};t1=class i1 extends Ps{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new i1(t.radius,t.detail)}},r1=class a1 extends Je{constructor(t=[new re(0,-.5),new re(.5,0),new re(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=ht(a,0,Math.PI*2);let n=[],s=[],l=[],o=[],c=[],u=1/i,h=new R,d=new re,p=new R,m=new R,y=new R,g=0,v=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,v=t[x+1].y-t[x].y,p.x=v*1,p.y=-g,p.z=v*0,y.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),o.push(y.x,y.y,y.z);break;default:g=t[x+1].x-t[x].x,v=t[x+1].y-t[x].y,p.x=v*1,p.y=-g,p.z=v*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),o.push(p.x,p.y,p.z),y.copy(m)}for(let x=0;x<=i;x++){let _=r+x*u*a,M=Math.sin(_),S=Math.cos(_);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*M,h.y=t[w].y,h.z=t[w].x*S,s.push(h.x,h.y,h.z),d.x=x/i,d.y=w/(t.length-1),l.push(d.x,d.y);let f=o[3*w+0]*M,b=o[3*w+1],E=o[3*w+0]*S;c.push(f,b,E)}}for(let x=0;x<i;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,S=M,w=M+t.length,f=M+t.length+1,b=M+1;n.push(S,w,b),n.push(f,b,w)}this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(l,2)),this.setAttribute("normal",new we(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a1(t.points,t.segments,t.phiStart,t.phiLength)}},Up=class n1 extends Ps{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new n1(t.radius,t.detail)}},Fi=class s1 extends Je{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,l=Math.floor(r),o=Math.floor(a),c=l+1,u=o+1,h=t/l,d=i/o,p=[],m=[],y=[],g=[];for(let v=0;v<u;v++){let x=v*d-s;for(let _=0;_<c;_++){let M=_*h-n;m.push(M,-x,0),y.push(0,0,1),g.push(_/l),g.push(1-v/o)}}for(let v=0;v<o;v++)for(let x=0;x<l;x++){let _=x+c*v,M=x+c*(v+1),S=x+1+c*(v+1),w=x+1+c*v;p.push(_,M,w),p.push(M,S,w)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(y,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s1(t.width,t.height,t.widthSegments,t.heightSegments)}},zu=class o1 extends Je{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let l=[],o=[],c=[],u=[],h=t,d=(i-t)/a,p=new R,m=new re;for(let y=0;y<=a;y++){for(let g=0;g<=r;g++){let v=n+g/r*s;p.x=h*Math.cos(v),p.y=h*Math.sin(v),o.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/i+1)/2,m.y=(p.y/i+1)/2,u.push(m.x,m.y)}h+=d}for(let y=0;y<a;y++){let g=y*(r+1);for(let v=0;v<r;v++){let x=v+g,_=x,M=x+r+1,S=x+r+2,w=x+1;l.push(_,M,w),l.push(M,S,w)}}this.setIndex(l),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o1(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},l1=class c1 extends Je{constructor(t=new Yo([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],l=0,o=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(l,o,u),l+=o,o=0;this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(n,3)),this.setAttribute("uv",new we(s,2));function c(u){let h=a.length/3,d=u.extractPoints(i),p=d.shape,m=d.holes;Ca.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,v=m.length;g<v;g++){let x=m[g];Ca.isClockWise(x)===!0&&(m[g]=x.reverse())}let y=Ca.triangulateShape(p,m);for(let g=0,v=m.length;g<v;g++){let x=m[g];p=p.concat(x)}for(let g=0,v=p.length;g<v;g++){let x=p[g];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let g=0,v=y.length;g<v;g++){let x=y[g],_=x[0]+h,M=x[1]+h,S=x[2]+h;r.push(_,M,S),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return bw(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new c1(r,t.curveSegments)}};Yr=class u1 extends Je{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:l},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let o=Math.min(s+l,Math.PI),c=0,u=[],h=new R,d=new R,p=[],m=[],y=[],g=[];for(let v=0;v<=r;v++){let x=[],_=v/r,M=s+_*l,S=t*Math.cos(M),w=Math.sqrt(t*t-S*S),f=0;v===0&&s===0?f=.5/i:v===r&&o===Math.PI&&(f=-.5/i);for(let b=0;b<=i;b++){let E=b/i,C=a+E*n;h.x=-w*Math.cos(C),h.y=S,h.z=w*Math.sin(C),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(E+f,1-_),x.push(c++)}u.push(x)}for(let v=0;v<r;v++)for(let x=0;x<i;x++){let _=u[v][x+1],M=u[v][x],S=u[v+1][x],w=u[v+1][x+1];(v!==0||s>0)&&p.push(_,M,w),(v!==r-1||o<Math.PI)&&p.push(M,S,w)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(y,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u1(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},h1=class d1 extends Ps{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new d1(t.radius,t.detail)}},Bu=class p1 extends Je{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:l},r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],h=[],d=new R,p=new R,m=new R;for(let y=0;y<=r;y++){let g=s+y/r*l;for(let v=0;v<=a;v++){let x=v/a*n;p.x=(t+i*Math.cos(g))*Math.cos(x),p.y=(t+i*Math.cos(g))*Math.sin(x),p.z=i*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(p,d).normalize(),u.push(m.x,m.y,m.z),h.push(v/a),h.push(y/r)}}for(let y=1;y<=r;y++)for(let g=1;g<=a;g++){let v=(a+1)*y+g-1,x=(a+1)*(y-1)+g-1,_=(a+1)*(y-1)+g,M=(a+1)*y+g;o.push(v,x,M),o.push(x,_,M)}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new p1(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},f1=class m1 extends Je{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let l=[],o=[],c=[],u=[],h=new R,d=new R,p=new R,m=new R,y=new R,g=new R,v=new R;for(let _=0;_<=r;++_){let M=_/r*n*Math.PI*2;x(M,n,s,t,p),x(M+.01,n,s,t,m),g.subVectors(m,p),v.addVectors(m,p),y.crossVectors(g,v),v.crossVectors(y,g),y.normalize(),v.normalize();for(let S=0;S<=a;++S){let w=S/a*Math.PI*2,f=-i*Math.cos(w),b=i*Math.sin(w);h.x=p.x+(f*v.x+b*y.x),h.y=p.y+(f*v.y+b*y.y),h.z=p.z+(f*v.z+b*y.z),o.push(h.x,h.y,h.z),d.subVectors(h,p).normalize(),c.push(d.x,d.y,d.z),u.push(_/r),u.push(S/a)}}for(let _=1;_<=r;_++)for(let M=1;M<=a;M++){let S=(a+1)*(_-1)+(M-1),w=(a+1)*_+(M-1),f=(a+1)*_+M,b=(a+1)*(_-1)+M;l.push(S,w,b),l.push(w,f,b)}this.setIndex(l),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(u,2));function x(_,M,S,w,f){let b=Math.cos(_),E=Math.sin(_),C=S/M*_,P=Math.cos(C);f.x=w*(2+P)*.5*b,f.y=w*(2+P)*E*.5,f.z=w*Math.sin(C)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new m1(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},g1=class v1 extends Je{constructor(t=new Np(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new R,o=new R,c=new re,u=new R,h=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2));function y(){for(let _=0;_<i;_++)g(_);g(n===!1?i:0),x(),v()}function g(_){u=t.getPointAt(_/i,u);let M=s.normals[_],S=s.binormals[_];for(let w=0;w<=a;w++){let f=w/a*Math.PI*2,b=Math.sin(f),E=-Math.cos(f);o.x=E*M.x+b*S.x,o.y=E*M.y+b*S.y,o.z=E*M.z+b*S.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=u.x+r*o.x,l.y=u.y+r*o.y,l.z=u.z+r*o.z,h.push(l.x,l.y,l.z)}}function v(){for(let _=1;_<=i;_++)for(let M=1;M<=a;M++){let S=(a+1)*(_-1)+(M-1),w=(a+1)*_+(M-1),f=(a+1)*_+M,b=(a+1)*(_-1)+M;m.push(S,w,b),m.push(w,f,b)}}function x(){for(let _=0;_<=i;_++)for(let M=0;M<=a;M++)c.x=_/i,c.y=M/a,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new v1(new vu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},y1=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new R,a=new R;if(e.index!==null){let n=e.attributes.position,s=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:s.count,materialIndex:0}]);for(let o=0,c=l.length;o<c;++o){let u=l[o],h=u.start,d=u.count;for(let p=h,m=Math.min(s.count,h+d);p<m;p+=3)for(let y=0;y<3;y++){let g=s.getX(p+y),v=s.getX(p+(y+1)%3);r.fromBufferAttribute(n,g),a.fromBufferAttribute(n,v),O0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,l=n.count/3;s<l;s++)for(let o=0;o<3;o++){let c=3*s+o,u=3*s+(o+1)%3;r.fromBufferAttribute(n,c),a.fromBufferAttribute(n,u),O0(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};z0=Object.freeze({__proto__:null,BoxGeometry:or,CapsuleGeometry:Uv,CircleGeometry:Ov,ConeGeometry:Rp,CylinderGeometry:Cs,DodecahedronGeometry:Vv,EdgesGeometry:Wv,ExtrudeGeometry:Qv,IcosahedronGeometry:t1,LatheGeometry:r1,OctahedronGeometry:Up,PlaneGeometry:Fi,PolyhedronGeometry:Ps,RingGeometry:zu,ShapeGeometry:l1,SphereGeometry:Yr,TetrahedronGeometry:h1,TorusGeometry:Bu,TorusKnotGeometry:f1,TubeGeometry:g1,WireframeGeometry:y1}),x1=class extends Ni{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Q(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};M1={clone:Ts,merge:$i},Sw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ew=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sw,this.fragmentShader=Ew,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=ww(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Q().setHex(r.value);break;case"v2":this.uniforms[i].value=new re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new R().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dp=class extends Lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Op=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},b1=class extends Op{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},w1=class extends Ni{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Q(16777215),this.specular=new Q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=Wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},S1=class extends Ni{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Q(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},E1=class extends Ni{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},T1=class extends Ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=Wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zp=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bp=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},A1=class extends Ni{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Q(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},R1=class extends Ji{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Rw=class{static convertArray(e,t){return Vr(e,t)}static isTypedArray(e){return dv(e)}static hasTangents(e){return ys(e)}static getKeyframeOrder(e){return C1(e)}static sortedArray(e,t,i){return jd(e,t,i)}static flattenJSON(e,t,i,r){P1(e,t,i,r)}static subclip(e,t,i,r,a=30){return Tw(e,t,i,r,a)}static makeClipAdditive(e,t=0,i=e,r=30){return Aw(e,t,i,r)}},Ls=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},L1=class extends Ls{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_n,endingEnd:_n}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],l=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Mn:a=e,s=2*t-i;break;case Io:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mn:n=e,l=2*i-t;break;case Io:n=1,l=i+r[1]-r[0];break;default:n=e-1,l=t}let o=(i-t)*.5,c=this.valueSize;this._weightPrev=o/(t-s),this._weightNext=o/(l-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),m=p*p,y=m*p,g=-h*y+2*h*m-h*p,v=(1+h)*y+(-1.5-2*h)*m+(-.5+h)*p+1,x=(-1-d)*y+(1.5+d)*m+.5*p,_=d*y-d*m;for(let M=0;M!==s;++M)a[M]=g*n[c+M]+v*n[o+M]+x*n[l+M]+_*n[u+M];return a}},kp=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,c=(i-t)/(r-t),u=1-c;for(let h=0;h!==s;++h)a[h]=n[o+h]*u+n[l+h]*c;return a}},I1=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},N1=class extends Ls{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(i-t)/(r-t),m=1-p;for(let y=0;y!==s;++y)a[y]=n[o+y]*m+n[l+y]*p;return a}let h=s*2,d=e-1;for(let p=0;p!==s;++p){let m=n[o+p],y=n[l+p],g=d*h+p*2,v=u[g],x=u[g+1],_=e*h+p*2,M=c[_],S=c[_+1],w=Pw(i,t,v,M,r);a[p]=F1(w,m,x,S,y)}return a}};Cr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vr(t,this.TimeBufferType),this.values=Vr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vr(e.times,Array),values:Vr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ys(e.settings)&&(i.settings={inTangents:Vr(e.settings.inTangents,Array),outTangents:Vr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new I1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new L1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new N1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lo:t=this.InterpolantFactoryMethodDiscrete;break;case pu:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break;case kd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return pu;case this.InterpolantFactoryMethodSmooth:return Sc;case this.InterpolantFactoryMethodBezier:return kd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ys(this.settings)&&(k0(this.settings.inTangents,e),k0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ys(this.settings)&&(H0(this.settings.inTangents,e),H0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let l=i[s];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(n!==null&&n>l){Qe("KeyframeTrack: Out of order keys.",this,s,l,n),e=!1;break}n=l}if(r!==void 0&&dv(r))for(let s=0,l=r.length;s!==l;++s){let o=r[s];if(isNaN(o)){Qe("KeyframeTrack: Value is not a valid number.",this,s,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Sc,a=e.length-1,n=1;for(let s=1;s<a;++s){let l=!1,o=e[s],c=e[s+1];if(o!==c&&(s!==1||o!==e[0]))if(r)l=!0;else{let u=s*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let m=t[u+p];if(m!==t[h+p]||m!==t[d+p]){l=!0;break}}}if(l){if(s!==n){e[n]=e[s];let u=s*i,h=n*i;for(let d=0;d!==i;++d)t[h+d]=t[u+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,l=n*i,o=0;o!==i;++o)t[l+o]=t[s+o];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ys(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Cr.prototype.ValueTypeName="";Cr.prototype.TimeBufferType=Float32Array;Cr.prototype.ValueBufferType=Float32Array;Cr.prototype.DefaultInterpolation=pu;In=class extends Cr{constructor(e,t,i){super(e,t,i)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=Lo;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;Hp=class extends Cr{constructor(e,t,i,r){super(e,t,i,r)}};Hp.prototype.ValueTypeName="color";ku=class extends Cr{constructor(e,t,i,r){super(e,t,i,r)}};ku.prototype.ValueTypeName="number";U1=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=(i-t)/(r-t),o=e*s;for(let c=o+s;o!==c;o+=4)wi.slerpFlat(a,0,n,o-s,n,o,l);return a}},Hu=class extends Cr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new U1(this.times,this.values,this.getValueSize(),e)}};Hu.prototype.ValueTypeName="quaternion";Hu.prototype.InterpolantFactoryMethodSmooth=void 0;Nn=class extends Cr{constructor(e,t,i){super(e,t,i)}};Nn.prototype.ValueTypeName="string";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Lo;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;Vp=class extends Cr{constructor(e,t,i,r){super(e,t,i,r)}};Vp.prototype.ValueTypeName="vector";Vo=class{constructor(e="",t=-1,i=[],r=Tu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Ar(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(Iw(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,n=i.length;a!==n;++a)t.push(Cr.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let l=[],o=[];l.push((s+a-1)%a,s,(s+1)%a),o.push(0,1,0);let c=C1(l);l=jd(l,1,c),o=jd(o,1,c),!r&&l[0]===0&&(l.push(a),o.push(o[0])),n.push(new ku(".morphTargetInfluences["+t[s].name+"]",l,o).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,l=e.length;s<l;s++){let o=e[s],c=o.name.match(a);if(c&&c.length>1){let u=c[1],h=r[u];h||(r[u]=h=[]),h.push(o)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};la={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(V0(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!V0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};Gp=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,l,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return o.push(c,u),this},this.removeHandler=function(c){let u=o.indexOf(c);return u!==-1&&o.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=o.length;u<h;u+=2){let d=o[u],p=o[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D1=new Gp,lr=class{constructor(e){this.manager=e!==void 0?e:D1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";Ta={},Nw=class extends Error{constructor(e,t){super(e),this.response=t}},Fa=class extends lr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=la.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Ta[e]!==void 0){Ta[e].push({onLoad:t,onProgress:i,onError:r});return}Ta[e]=[],Ta[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,l=this.responseType;fetch(n).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let c=Ta[e],u=o.body.getReader(),h=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,m=0,y=new ReadableStream({start(g){v();function v(){u.read().then(({done:x,value:_})=>{if(x)g.close();else{m+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:d});for(let S=0,w=c.length;S<w;S++){let f=c[S];f.onProgress&&f.onProgress(M)}g.enqueue(_),v()}},x=>{g.error(x)})}}});return new Response(y)}else throw new Nw(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(l){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(c=>new DOMParser().parseFromString(c,s));case"json":return o.json();default:if(s==="")return o.text();{let c=/charset="?([^;"\s]*)"?/i.exec(s),u=c&&c[1]?c[1].toLowerCase():void 0,h=new TextDecoder(u);return o.arrayBuffer().then(d=>h.decode(d))}}}).then(o=>{la.add(`file:${e}`,o);let c=Ta[e];delete Ta[e];for(let u=0,h=c.length;u<h;u++){let d=c[u];d.onLoad&&d.onLoad(o)}}).catch(o=>{let c=Ta[e];if(c===void 0)throw this.manager.itemError(e),o;delete Ta[e];for(let u=0,h=c.length;u<h;u++){let d=c[u];d.onError&&d.onError(o)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Fw=class extends lr{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Fa(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(l){r?r(l):Qe(l),a.manager.itemError(e)}},i,r)}parse(e){let t=[];for(let i=0;i<e.length;i++){let r=Vo.parse(e[i]);t.push(r)}return t}},Uw=class extends lr{constructor(e){super(e)}load(e,t,i,r){let a=this,n=[],s=new Uu,l=new Fa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(a.withCredentials);let o=0;function c(u){l.load(e[u],function(h){let d=a.parse(h,!0);n[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},o+=1,o===6&&(d.mipmapCount===1&&(s.minFilter=li),s.image=n,s.format=d.format,s.needsUpdate=!0,t&&t(s))},i,r)}if(Array.isArray(e))for(let u=0,h=e.length;u<h;++u)c(u);else l.load(e,function(u){let h=a.parse(u,!0);if(h.isCubemap){let d=h.mipmaps.length/h.mipmapCount;for(let p=0;p<d;p++){n[p]={mipmaps:[]};for(let m=0;m<h.mipmapCount;m++)n[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+m]),n[p].format=h.format,n[p].width=h.width,n[p].height=h.height}s.image=n}else s.image.width=h.width,s.image.height=h.height,s.mipmaps=h.mipmaps;h.mipmapCount===1&&(s.minFilter=li),s.format=h.format,s.needsUpdate=!0,t&&t(s)},i,r);return s}},cs=new WeakMap,Go=class extends lr{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=la.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let u=cs.get(n);u===void 0&&(u=[],cs.set(n,u)),u.push({onLoad:t,onError:r})}return n}let s=Fo("img");function l(){c(),t&&t(this);let u=cs.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}cs.delete(this),a.manager.itemEnd(e)}function o(u){c(),r&&r(u),la.remove(`image:${e}`);let h=cs.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(u)}cs.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function c(){s.removeEventListener("load",l,!1),s.removeEventListener("error",o,!1)}return s.addEventListener("load",l,!1),s.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),la.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},Dw=class extends lr{constructor(e){super(e)}load(e,t,i,r){let a=new Xo;a.colorSpace=rr;let n=new Go(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path);let s=0;function l(o){n.load(e[o],function(c){a.images[o]=c,s++,s===6&&(a.needsUpdate=!0,t&&t(a))},void 0,r)}for(let o=0;o<e.length;++o)l(o);return a}},Ow=class extends lr{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Gi,s=new Fa(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(l){let o;try{o=a.parse(l)}catch(c){r!==void 0?r(c):Qe(c);return}a._applyTexData(n,o),t&&t(n,o)},i,r),n}createDataTexture(e){let t=new Gi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:nr,e.wrapT=t.wrapT!==void 0?t.wrapT:nr,e.magFilter=t.magFilter!==void 0?t.magFilter:li,e.minFilter=t.minFilter!==void 0?t.minFilter:li,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=jr),t.mipmapCount===1&&(e.minFilter=li),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},zw=class extends lr{constructor(e){super(e)}load(e,t,i,r){let a=new Ti,n=new Go(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Ja=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},O1=class extends Ja{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ad=new tt,G0=new R,W0=new R,Vu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=ar,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new An,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;G0.setFromMatrixPosition(e.matrixWorld),t.position.copy(G0),W0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(W0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ad.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ad,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,l=r?r.x/a.x:0,o=r?r.y/a.y:0;e.coordinateSystem===Tn||e.reversedDepth?t.set(.5*n,0,0,.5*n+l,0,.5*s,0,.5*s+o,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+l,0,.5*s,0,.5*s+o,0,0,.5,.5,0,0,0,1),t.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dc=new R,pc=new wi,aa=new R,Gu=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=gr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dc,pc,aa),aa.x===1&&aa.y===1&&aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,pc,aa.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(dc,pc,aa),aa.x===1&&aa.y===1&&aa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,pc,aa.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Wa=new R,j0=new re,q0=new re,gi=class extends Gu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(wn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wa.x,Wa.y).multiplyScalar(-e/Wa.z),Wa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wa.x,Wa.y).multiplyScalar(-e/Wa.z)}getViewSize(e,t){return this.getViewBounds(e,j0,q0),t.subVectors(q0,j0)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wn*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let l=n.fullWidth,o=n.fullHeight;a+=n.offsetX*r/l,t-=n.offsetY*i/o,r*=n.width/l,i*=n.height/o}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bw=class extends Vu{constructor(){super(new gi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ss*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},z1=class extends Ja{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new Bw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},kw=class extends Vu{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}},B1=class extends Ja{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new kw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Wu=class extends Gu{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,n=a+o*this.view.width,s-=c*this.view.offsetY,l=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hw=class extends Vu{constructor(){super(new Wu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},k1=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Hw}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},H1=class extends Ja{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},V1=class extends Ja{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Wp=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new R)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.282095),t.addScaledVector(n[1],.488603*r),t.addScaledVector(n[2],.488603*a),t.addScaledVector(n[3],.488603*i),t.addScaledVector(n[4],1.092548*(i*r)),t.addScaledVector(n[5],1.092548*(r*a)),t.addScaledVector(n[6],.315392*(3*a*a-1)),t.addScaledVector(n[7],1.092548*(i*a)),t.addScaledVector(n[8],.546274*(i*i-r*r)),t}getIrradianceAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.886227),t.addScaledVector(n[1],2*.511664*r),t.addScaledVector(n[2],2*.511664*a),t.addScaledVector(n[3],2*.511664*i),t.addScaledVector(n[4],2*.429043*i*r),t.addScaledVector(n[5],2*.429043*r*a),t.addScaledVector(n[6],.743125*a*a-.247708),t.addScaledVector(n[7],2*.429043*i*a),t.addScaledVector(n[8],.429043*(i*i-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let i=e.x,r=e.y,a=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*a,t[3]=.488603*i,t[4]=1.092548*i*r,t[5]=1.092548*r*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*i*a,t[8]=.546274*(i*i-r*r)}},G1=class extends Ja{constructor(e=new Wp,t=1){super(void 0,t),Hi('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},$0={},W1=class j1 extends lr{constructor(t){super(t),this.textures={}}load(t,i,r,a){let n=this,s=new Fa(n.manager);s.setPriority(n.priority),s.setCache(n.cache),s.setPath(n.path),s.setRequestHeader(n.requestHeader),s.setWithCredentials(n.withCredentials),s.load(t,function(l){try{i(n.parse(JSON.parse(l)))}catch(o){a?a(o):Qe(o),n.manager.itemError(t)}},r,a)}parse(t){let i=this.createMaterialFromType(t.type);return i.fromJSON(t,this.textures),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return j1.createMaterialFromType(t)}static createMaterialFromType(t){let i={ShadowMaterial:x1,SpriteMaterial:$o,RawShaderMaterial:Dp,ShaderMaterial:Lt,PointsMaterial:Ep,MeshPhysicalMaterial:b1,MeshStandardMaterial:Op,MeshPhongMaterial:w1,MeshToonMaterial:S1,MeshNormalMaterial:E1,MeshLambertMaterial:T1,MeshDepthMaterial:zp,MeshDistanceMaterial:Bp,MeshBasicMaterial:xr,MeshMatcapMaterial:A1,LineDashedMaterial:R1,LineBasicMaterial:Ji,Material:Ni,...$0}[t],r;return i===void 0?(Hi(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),r=new Ni):r=new i,r}static registerMaterial(t,i){$0[t]=i}},qd=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ju=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},q1=class extends Nu{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},$1=class extends lr{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Fa(a.manager);n.setPriority(a.priority),n.setCache(a.cache),n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(l){r?r(l):Qe(l),a.manager.itemError(e)}},i,r)}parse(e){let t={},i={};function r(h,d){if(t[d]!==void 0)return t[d];let p=h.interleavedBuffers[d],m=a(h,p.buffer),y=vs(p.type,m),g;return p.isInstancedInterleavedBuffer?g=new q1(y,p.stride,p.meshPerAttribute):g=new Nu(y,p.stride),g.uuid=p.uuid,p.usage!==void 0&&g.setUsage(p.usage),t[d]=g,g}function a(h,d){if(i[d]!==void 0)return i[d];let p=h.arrayBuffers[d],m=new Uint32Array(p).buffer;return i[d]=m,m}let n=e.isInstancedBufferGeometry?new ju:new Je;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(n.instanceCount=e.instanceCount);let s=e.data.index;if(s!==void 0){let h=vs(s.type,s.array);n.setIndex(new pt(h,1))}let l=e.data.attributes;for(let h in l){let d=l[h],p;if(d.isInterleavedBufferAttribute){let m=r(e.data,d.data);p=new Oo(m,d.itemSize,d.offset,d.normalized)}else{let m=vs(d.type,d.array);d.isInstancedBufferAttribute?p=new Tr(m,d.itemSize,d.normalized,d.meshPerAttribute):p=new pt(m,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),d.gpuType!==void 0&&(p.gpuType=d.gpuType),n.setAttribute(h,p)}let o=e.data.morphAttributes;if(o)for(let h in o){let d=o[h],p=[];for(let m=0,y=d.length;m<y;m++){let g=d[m],v;if(g.isInterleavedBufferAttribute){let x=r(e.data,g.data);v=new Oo(x,g.itemSize,g.offset,g.normalized)}else{let x=vs(g.type,g.array);v=new pt(x,g.itemSize,g.normalized)}g.name!==void 0&&(v.name=g.name),g.usage!==void 0&&v.setUsage(g.usage),g.gpuType!==void 0&&(v.gpuType=g.gpuType),p.push(v)}n.morphAttributes[h]=p}e.data.morphTargetsRelative&&(n.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let h=0,d=c.length;h!==d;++h){let p=c[h],m=p.count===null?1/0:p.count;n.addGroup(p.start,m,p.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(n.boundingSphere=new ti().fromJSON(u)),e.name&&(n.name=e.name),e.userData&&(n.userData=e.userData),n}},Rd={},Vw=class extends lr{constructor(e){super(e)}load(e,t,i,r){let a=this,n=this.path===""?qd.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let s=new Fa(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(l){let o=null;try{o=JSON.parse(l)}catch(u){r!==void 0&&r(u),Qe("ObjectLoader: Can't parse "+e+".",u.message);return}let c=o.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),Qe("ObjectLoader: Can't load "+e);return}a.parse(o,t)},i,r)}async loadAsync(e,t){let i=this,r=this.path===""?qd.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let a=new Fa(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials);let n=await a.loadAsync(e,t),s;try{s=JSON.parse(n)}catch(o){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+o.message)}let l=s.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(s)}parse(e,t){let i=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),a=this.parseGeometries(e.geometries,r),n=this.parseImages(e.images,function(){t!==void 0&&t(o)}),s=this.parseTextures(e.textures,n),l=this.parseMaterials(e.materials,s),o=this.parseObject(e.object,a,l,s,i),c=this.parseSkeletons(e.skeletons,o);if(this.bindSkeletons(o,c),this.bindLightTargets(o),t!==void 0){let u=!1;for(let h in n)if(n[h].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(o)}return o}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=await this.parseImagesAsync(e.images),n=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,n),l=this.parseObject(e.object,r,s,n,t),o=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,o),this.bindLightTargets(l),l}static registerGeometry(e,t){Rd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let a=new Yo().fromJSON(e[i]);t[a.uuid]=a}return t}parseSkeletons(e,t){let i={},r={};if(t.traverse(function(a){a.isBone&&(r[a.uuid]=a)}),e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=new Rv().fromJSON(e[a],r);i[s.uuid]=s}return i}parseGeometries(e,t){let i={};if(e!==void 0){let r=new $1;for(let a=0,n=e.length;a<n;a++){let s,l=e[a];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(l);break;default:l.type in z0?s=z0[l.type].fromJSON(l,t):l.type in Rd?s=Rd[l.type].fromJSON(l,t):Oe(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}s.uuid=l.uuid,l.name!==void 0&&(s.name=l.name),l.userData!==void 0&&(s.userData=l.userData),i[l.uuid]=s}}return i}parseMaterials(e,t){let i={},r={};if(e!==void 0){let a=new W1;a.setTextures(t);for(let n=0,s=e.length;n<s;n++){let l=e[n];i[l.uuid]===void 0&&(i[l.uuid]=a.parse(l)),r[l.uuid]=i[l.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let r=e[i],a=Vo.parse(r);t[a.uuid]=a}return t}parseImages(e,t){let i=this,r={},a;function n(l){return l=i.manager.resolveURL(l),i.manager.itemStart(l),a.load(l,function(){i.manager.itemEnd(l)},void 0,function(){i.manager.itemError(l),i.manager.itemEnd(l)})}function s(l){if(typeof l=="string"){let o=l,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:i.resourcePath+o;return n(c)}else return l.data?{data:vs(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new Gp(t);a=new Go(l),a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin);for(let o=0,c=e.length;o<c;o++){let u=e[o],h=u.url;if(Array.isArray(h)){let d=[];for(let p=0,m=h.length;p<m;p++){let y=h[p],g=s(y);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new Gi(g.data,g.width,g.height)))}r[u.uuid]=new oa(d)}else{let d=s(u.url);r[u.uuid]=new oa(d)}}}return r}async parseImagesAsync(e){let t=this,i={},r;async function a(n){if(typeof n=="string"){let s=n,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await r.loadAsync(l)}else return n.data?{data:vs(n.type,n.data),width:n.width,height:n.height}:null}if(e!==void 0&&e.length>0){r=new Go(this.manager),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let n=0,s=e.length;n<s;n++){let l=e[n],o=l.url;if(Array.isArray(o)){let c=[];for(let u=0,h=o.length;u<h;u++){let d=o[u],p=await a(d);p!==null&&(p instanceof HTMLImageElement?c.push(p):c.push(new Gi(p.data,p.width,p.height)))}i[l.uuid]=new oa(c)}else{let c=await a(l.url);i[l.uuid]=new oa(c)}}}return i}parseTextures(e,t){function i(a,n){return typeof a=="number"?a:(Oe("ObjectLoader.parseTexture: Constant should be in numeric form.",a),n[a])}let r={};if(e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=e[a];s.image===void 0&&Oe('ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&Oe("ObjectLoader: Undefined image",s.image);let l=t[s.image],o=l.data,c;Array.isArray(o)?(c=new Xo,o.length===6&&(c.needsUpdate=!0)):(o&&o.data?c=new Gi:c=new Ti,o&&(c.needsUpdate=!0)),c.source=l,c.uuid=s.uuid,s.name!==void 0&&(c.name=s.name),s.mapping!==void 0&&(c.mapping=i(s.mapping,Gw)),s.channel!==void 0&&(c.channel=s.channel),s.offset!==void 0&&c.offset.fromArray(s.offset),s.repeat!==void 0&&c.repeat.fromArray(s.repeat),s.center!==void 0&&c.center.fromArray(s.center),s.rotation!==void 0&&(c.rotation=s.rotation),s.wrap!==void 0&&(c.wrapS=i(s.wrap[0],X0),c.wrapT=i(s.wrap[1],X0)),s.format!==void 0&&(c.format=s.format),s.internalFormat!==void 0&&(c.internalFormat=s.internalFormat),s.type!==void 0&&(c.type=s.type),s.colorSpace!==void 0&&(c.colorSpace=s.colorSpace),s.minFilter!==void 0&&(c.minFilter=i(s.minFilter,Y0)),s.magFilter!==void 0&&(c.magFilter=i(s.magFilter,Y0)),s.anisotropy!==void 0&&(c.anisotropy=s.anisotropy),s.flipY!==void 0&&(c.flipY=s.flipY),s.generateMipmaps!==void 0&&(c.generateMipmaps=s.generateMipmaps),s.mipmapsAutoUpdate!==void 0&&(c.mipmapsAutoUpdate=s.mipmapsAutoUpdate),s.premultiplyAlpha!==void 0&&(c.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(c.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(c.compareFunction=s.compareFunction),s.normalized!==void 0&&(c.normalized=s.normalized),s.userData!==void 0&&(c.userData=s.userData),r[s.uuid]=c}return r}parseObject(e,t,i,r,a){let n;function s(h){return t[h]===void 0&&Oe("ObjectLoader: Undefined geometry",h),t[h]}function l(h){if(h!==void 0){if(Array.isArray(h)){let d=[];for(let p=0,m=h.length;p<m;p++){let y=h[p];i[y]===void 0&&Oe("ObjectLoader: Undefined material",y),d.push(i[y])}return d}return i[h]===void 0&&Oe("ObjectLoader: Undefined material",h),i[h]}}function o(h){return r[h]===void 0&&Oe("ObjectLoader: Undefined texture",h),r[h]}let c,u;switch(e.type){case"Scene":n=new As,e.background!==void 0&&(Number.isInteger(e.background)?n.background=new Q(e.background):n.background=o(e.background)),e.environment!==void 0&&(n.environment=o(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?n.fog=new Iu(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(n.fog=new _v(e.fog.color,e.fog.density)),e.fog.name!==""&&(n.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(n.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(n.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&n.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(n.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&n.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":n=new gi(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(n.focus=e.focus),e.zoom!==void 0&&(n.zoom=e.zoom),e.filmGauge!==void 0&&(n.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(n.filmOffset=e.filmOffset),e.view!==void 0&&(n.view=Object.assign({},e.view)),n.updateProjectionMatrix();break;case"OrthographicCamera":n=new Wu(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(n.zoom=e.zoom),e.view!==void 0&&(n.view=Object.assign({},e.view)),n.updateProjectionMatrix();break;case"AmbientLight":n=new H1(e.color,e.intensity);break;case"DirectionalLight":n=new k1(e.color,e.intensity),n.target=e.target||"";break;case"PointLight":n=new B1(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":n=new V1(e.color,e.intensity,e.width,e.height);break;case"SpotLight":n=new z1(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),n.target=e.target||"",e.map!==void 0&&(n.map=o(e.map));break;case"HemisphereLight":n=new O1(e.color,e.groundColor,e.intensity);break;case"LightProbe":let h=new Wp().fromArray(e.sh);n=new G1(h,e.intensity);break;case"SkinnedMesh":c=s(e.geometry),u=l(e.material),n=new Av(c,u),e.bindMode!==void 0&&(n.bindMode=e.bindMode),e.bindMatrix!==void 0&&n.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(n.skeleton=e.skeleton);break;case"Mesh":c=s(e.geometry),u=l(e.material),n=new At(c,u);break;case"InstancedMesh":c=s(e.geometry),u=l(e.material);let d=e.count,p=e.instanceMatrix,m=e.instanceColor;n=new Pn(c,u,d),n.instanceMatrix=new Tr(new Float32Array(p.array),16),m!==void 0&&(n.instanceColor=new Tr(new Float32Array(m.array),m.itemSize)),e.morphTexture!==void 0&&(n.morphTexture=o(e.morphTexture.uuid));break;case"BatchedMesh":c=s(e.geometry),u=l(e.material),n=new Lv(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),n.geometry=c,n.perObjectFrustumCulled=e.perObjectFrustumCulled,n.sortObjects=e.sortObjects,n._drawRanges=e.drawRanges,n._reservedRanges=e.reservedRanges,n._geometryInfo=e.geometryInfo.map(y=>{let g=null,v=null;return y.boundingBox!==void 0&&(g=new Vi().fromJSON(y.boundingBox)),y.boundingSphere!==void 0&&(v=new ti().fromJSON(y.boundingSphere)),{...y,boundingBox:g,boundingSphere:v}}),n._instanceInfo=e.instanceInfo,n._availableInstanceIds=e.availableInstanceIds.slice().sort((y,g)=>y-g),n._availableGeometryIds=e.availableGeometryIds.slice().sort((y,g)=>y-g),n._nextIndexStart=e.nextIndexStart,n._nextVertexStart=e.nextVertexStart,n._geometryCount=e.geometryCount,n._maxInstanceCount=e.maxInstanceCount,n._maxVertexCount=e.maxVertexCount,n._maxIndexCount=e.maxIndexCount,n._geometryInitialized=e.geometryInitialized,n._matricesTexture=o(e.matricesTexture.uuid),n._indirectTexture=o(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(n._colorsTexture=o(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(n.boundingSphere=new ti().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(n.boundingBox=new Vi().fromJSON(e.boundingBox));break;case"LOD":n=new Tv;break;case"Line":n=new Ya(s(e.geometry),l(e.material));break;case"LineLoop":n=new Iv(s(e.geometry),l(e.material));break;case"LineSegments":n=new da(s(e.geometry),l(e.material));break;case"PointCloud":case"Points":n=new Rr(s(e.geometry),l(e.material));break;case"Sprite":n=new Fu(l(e.material)),e.center!==void 0&&n.center.fromArray(e.center);break;case"Group":n=new Xi;break;case"Bone":n=new wp;break;default:n=new Zt}if(n.uuid=e.uuid,e.name!==void 0&&(n.name=e.name),e.pivot!==void 0&&(n.pivot=new R().fromArray(e.pivot)),e.matrix!==void 0?(n.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(n.matrixAutoUpdate=e.matrixAutoUpdate),n.matrixAutoUpdate&&(n.matrix.decompose(n.position,n.quaternion,n.scale),n.pivot!==null&&n.position.copy(n.pivot).applyMatrix4(n.matrix).sub(n.pivot))):(e.position!==void 0&&n.position.fromArray(e.position),e.rotation!==void 0&&n.rotation.fromArray(e.rotation),e.quaternion!==void 0&&n.quaternion.fromArray(e.quaternion),e.scale!==void 0&&n.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(n.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&n.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(n.castShadow=e.castShadow),e.receiveShadow!==void 0&&(n.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(n.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(n.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(n.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(n.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(n.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(n.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(n.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(n.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&n.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(n.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(n.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(n.visible=e.visible),e.frustumCulled!==void 0&&(n.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),e.static!==void 0&&(n.static=e.static),e.count!==void 0&&(n.count=e.count),e.userData!==void 0&&(n.userData=e.userData),e.layers!==void 0&&(n.layers.mask=e.layers),e.children!==void 0){let h=e.children;for(let d=0;d<h.length;d++)n.add(this.parseObject(h[d],t,i,r,a))}if(e.animations!==void 0){let h=e.animations;for(let d=0;d<h.length;d++){let p=h[d];n.animations.push(a[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(n.autoUpdate=e.autoUpdate),e.transition!==void 0&&(n.transition=e.transition);let h=e.levels;for(let d=0;d<h.length;d++){let p=h[d],m=n.getObjectByProperty("uuid",p.object);m!==void 0&&n.addLevel(m,p.distance,p.hysteresis)}}return n}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let r=t[i.skeleton];r===void 0?Oe("ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(r,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,r=e.getObjectByProperty("uuid",i);r!==void 0?t.target=r:t.target=new Zt}})}},Gw={UVMapping:xu,CubeReflectionMapping:Wr,CubeRefractionMapping:La,EquirectangularReflectionMapping:xs,EquirectangularRefractionMapping:_s},X0={RepeatWrapping:Sn,ClampToEdgeWrapping:nr,MirroredRepeatWrapping:Ro},Y0={NearestFilter:Vt,NearestMipmapNearestFilter:_o,NearestMipmapLinearFilter:Dc,LinearFilter:li,LinearMipmapNearestFilter:sp,LinearMipmapLinearFilter:jr},Cd=new WeakMap,Ww=class extends lr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=la.get(`image-bitmap:${e}`);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(o=>{Cd.has(n)===!0?(r&&r(Cd.get(n)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(o),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);return}let s={};s.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",s.headers=this.requestHeader,s.priority=this.priority,s.cache=this.cache,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,s).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(o){return la.add(`image-bitmap:${e}`,o),t&&t(o),a.manager.itemEnd(e),o}).catch(function(o){r&&r(o),Cd.set(l,o),la.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});la.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},jp=class{static getContext(){return fc===void 0&&(fc=new(window.AudioContext||window.webkitAudioContext)),fc}static setContext(e){fc=e}},jw=class extends lr{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Fa(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType("arraybuffer"),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(l){try{let o=l.slice(0),c=jp.getContext(),u=e+"#decode";a.manager.itemStart(u),c.decodeAudioData(o,function(h){t(h),a.manager.itemEnd(u)}).catch(function(h){s(h),a.manager.itemEnd(u)})}catch(o){s(o)}},i,r);function s(l){r?r(l):Qe(l),a.manager.itemError(e)}}},J0=new tt,Z0=new tt,pn=new tt,qw=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new gi,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new gi,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,pn.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(wn*t.fov*.5)/t.zoom,n,s;Z0.elements[12]=-i,J0.elements[12]=i,n=-a*t.aspect+r,s=a*t.aspect+r,pn.elements[0]=2*t.near/(s-n),pn.elements[8]=(s+n)/(s-n),this.cameraL.projectionMatrix.copy(pn),n=-a*t.aspect-r,s=a*t.aspect-r,pn.elements[0]=2*t.near/(s-n),pn.elements[8]=(s+n)/(s-n),this.cameraR.projectionMatrix.copy(pn)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Z0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(J0),this.cameraR.matrixWorldNeedsUpdate=!0}},us=-90,hs=1,qu=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gi(us,hs,e,t);r.layers=this.layers,this.add(r);let a=new gi(us,hs,e,t);a.layers=this.layers,this.add(a);let n=new gi(us,hs,e,t);n.layers=this.layers,this.add(n);let s=new gi(us,hs,e,t);s.layers=this.layers,this.add(s);let l=new gi(us,hs,e,t);l.layers=this.layers,this.add(l);let o=new gi(us,hs,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,l]=t;for(let o of t)this.remove(o);if(e===gr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,l,o,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},X1=class extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Y1=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=$w.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};fn=new R,Pd=new wi,Xw=new R,mn=new R,gn=new R,Yw=class extends Zt{constructor(){super(),this.type="AudioListener",this.context=jp.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Y1}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(fn,Pd,Xw),mn.set(0,0,-1).applyQuaternion(Pd),gn.set(0,1,0).applyQuaternion(Pd),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(fn.x,i),t.positionY.linearRampToValueAtTime(fn.y,i),t.positionZ.linearRampToValueAtTime(fn.z,i),t.forwardX.linearRampToValueAtTime(mn.x,i),t.forwardY.linearRampToValueAtTime(mn.y,i),t.forwardZ.linearRampToValueAtTime(mn.z,i),t.upX.linearRampToValueAtTime(gn.x,i),t.upY.linearRampToValueAtTime(gn.y,i),t.upZ.linearRampToValueAtTime(gn.z,i)}else t.setPosition(fn.x,fn.y,fn.z),t.setOrientation(mn.x,mn.y,mn.z,gn.x,gn.y,gn.z)}},J1=class extends Zt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Oe("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Oe("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Oe("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},vn=new R,K0=new wi,Jw=new R,yn=new R,Zw=class extends J1{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(vn,K0,Jw),yn.set(0,0,1).applyQuaternion(K0);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(vn.x,i),t.positionY.linearRampToValueAtTime(vn.y,i),t.positionZ.linearRampToValueAtTime(vn.z,i),t.orientationX.linearRampToValueAtTime(yn.x,i),t.orientationY.linearRampToValueAtTime(yn.y,i),t.orientationZ.linearRampToValueAtTime(yn.z,i)}else t.setPosition(vn.x,vn.y,vn.z),t.setOrientation(yn.x,yn.y,yn.z)}},Kw=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},Z1=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,a,n;switch(t){case"quaternion":r=this._slerp,a=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==r;++s)i[a+s]=i[s];n=t}else{n+=t;let s=t/n;this._mixBufferRegion(i,a,0,s,r)}this.cumulativeWeight=n}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let l=t*this._origIndex;this._mixBufferRegion(i,r,l,1-a,t)}n>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let l=t,o=t+t;l!==o;++l)if(i[l]!==i[l+t]){s.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,n=r;a!==n;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let n=0;n!==a;++n)e[t+n]=e[i+n]}_slerp(e,t,i,r){wi.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let n=this._workIndex*a;wi.multiplyQuaternionsFlat(e,n,e,t,e,i),wi.slerpFlat(e,t,e,t,e,n,r)}_lerp(e,t,i,r,a){let n=1-r;for(let s=0;s!==a;++s){let l=t+s;e[l]=e[l]*n+e[i+s]*r}}_lerpAdditive(e,t,i,r,a){for(let n=0;n!==a;++n){let s=t+n;e[s]=e[s]+e[i+n]*r}}},qp="\\[\\]\\.:\\/",Qw=new RegExp("["+qp+"]","g"),$p="[^"+qp+"]",eS="[^"+qp.replace("\\.","")+"]",tS=/((?:WC+[\/:])*)/.source.replace("WC",$p),iS=/(WCOD+)?/.source.replace("WCOD",eS),rS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$p),aS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$p),nS=new RegExp("^"+tS+iS+rS+aS+"$"),sS=["material","materials","bones","map"],mc=["__proto__","constructor","prototype"],oS=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class ms{constructor(t,i,r){this.path=i,this.parsedPath=r||ms.parseTrackName(i),this.node=ms.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ms.Composite(t,i,r):new ms(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qw,"")}static parseTrackName(t){let i=nS.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);sS.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let l=n[s];if(l.name===i||l.uuid===i)return l;let o=r(l.children);if(o)return o}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ms.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(mc.includes(r)||mc.includes(i.objectIndex)||mc.includes(a)||mc.includes(n)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=oS;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];lS=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ar(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,r=arguments.length;i!==r;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,r=this._parsedPaths,a=this._bindings,n=a.length,s,l=e.length,o=this.nCachedObjects_;for(let c=0,u=arguments.length;c!==u;++c){let h=arguments[c],d=h.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(h);for(let m=0,y=n;m!==y;++m)a[m].push(new Jt(h,i[m],r[m]))}else if(p<o){s=e[p];let m=--o,y=e[m];t[y.uuid]=p,e[p]=y,t[d]=m,e[m]=h;for(let g=0,v=n;g!==v;++g){let x=a[g],_=x[m],M=x[p];x[p]=_,M===void 0&&(M=new Jt(h,i[g],r[g])),x[m]=M}}else e[p]!==s&&Qe("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=o}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_;for(let n=0,s=arguments.length;n!==s;++n){let l=arguments[n],o=l.uuid,c=t[o];if(c!==void 0&&c>=a){let u=a++,h=e[u];t[h.uuid]=c,e[c]=h,t[o]=u,e[u]=l;for(let d=0,p=r;d!==p;++d){let m=i[d],y=m[u],g=m[c];m[c]=y,m[u]=g}}}this.nCachedObjects_=a}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_,n=e.length;for(let s=0,l=arguments.length;s!==l;++s){let o=arguments[s],c=o.uuid,u=t[c];if(u!==void 0)if(delete t[c],u<a){let h=--a,d=e[h],p=--n,m=e[p];u!==h&&(t[d.uuid]=u),e[u]=d,h!==p&&(t[m.uuid]=h),e[h]=m,e.pop();for(let y=0,g=r;y!==g;++y){let v=i[y],x=v[h],_=v[p];v[u]=x,v[h]=_,v.pop()}}else{let h=--n,d=e[h];u!==h&&(t[d.uuid]=u),e[u]=d,e.pop();for(let p=0,m=r;p!==m;++p){let y=i[p];y[u]=y[h],y.pop()}}}this.nCachedObjects_=a}subscribe_(e,t){let i=this._bindingsIndicesByPath,r=i[e],a=this._bindings;if(r!==void 0)return a[r];let n=this._paths,s=this._parsedPaths,l=this._objects,o=l.length,c=this.nCachedObjects_,u=new Array(o);r=a.length,i[e]=r,n.push(e),s.push(t),a.push(u);for(let h=c,d=l.length;h!==d;++h){let p=l[h];u[h]=new Jt(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let r=this._paths,a=this._parsedPaths,n=this._bindings,s=n.length-1,l=n[s],o=r[s];t[o]=i,n[i]=l,n.pop(),a[i]=a[s],a.pop(),r[i]=r[s],r.pop()}}},K1=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,n=a.length,s=new Array(n),l={endingStart:_n,endingEnd:_n};for(let o=0;o!==n;++o){let c=a[o].createInterpolant(null);s[o]=c,c.settings=l}this._interpolantSettings=l,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=tv,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let r=this._clip.duration,a=e._clip.duration,n=a/r,s=r/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,n,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=r._lendControlInterpolant(),this._timeScaleInterpolant=s);let l=s.parameterPositions,o=s.sampleValues;return l[0]=a,l[1]=a+i,o[0]=e/n,o[1]=t/n,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let a=this._startTime;if(a!==null){let l=(e-a)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let n=this._updateTime(t),s=this._updateWeight(e);if(s>0){let l=this._interpolants,o=this._propertyBindings;switch(this.blendMode){case pp:for(let c=0,u=l.length;c!==u;++c)l[c].evaluate(n),o[c].accumulateAdditive(s);break;case Tu:default:for(let c=0,u=l.length;c!==u;++c)l[c].evaluate(n),o[c].accumulate(r,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,n=i===iv;if(e===0)return a===-1?r:n&&(a&1)===1?t-r:r;if(i===ev){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),r>=t||r<0){let s=Math.floor(r/t);r-=t*s,a+=Math.abs(s);let l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let o=e<0;this._setEndings(o,!o,n)}else this._setEndings(!1,!1,n);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this._loopCount=a,this.time=r;if(n&&(a&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings,a=r.endingStart,n=r.endingEnd;if(i?(r.endingStart=Mn,r.endingEnd=Mn):(e?r.endingStart=this.zeroSlopeAtStart?Mn:_n:r.endingStart=Io,t?r.endingEnd=this.zeroSlopeAtEnd?Mn:_n:r.endingEnd=Io),r.endingStart!==a||r.endingEnd!==n){let s=this._interpolants;for(let l=0,o=s.length;l!==o;++l)s[l]._cachedIndex=0}}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,n=this._weightInterpolant;n===null&&(n=r._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,l=n.sampleValues;return s[0]=a,l[0]=t,s[1]=a+e,l[1]=i,this}},cS=new Float32Array(1),uS=class extends $r{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,n=e._propertyBindings,s=e._interpolants,l=i.uuid,o=this._bindingsByRootAndName,c=o.get(l);c===void 0&&(c=new Map,o.set(l,c));for(let u=0;u!==a;++u){let h=r[u],d=h.name,p=c.get(d);if(p!==void 0)++p.referenceCount,n[u]=p;else{if(p=n[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let m=t&&t._propertyBindings[u].binding.parsedPath;p=new Z1(Jt.create(i,d,m),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),n[u]=p}s[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip.get(r);this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,n=a.get(t);if(n===void 0)n={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,a.set(t,n);else{let s=n.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=r.length,r.push(e),n.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,n=this._actionsByClip,s=n.get(a),l=s.knownActions,o=l[l.length-1],c=e._byClipCacheIndex;o._byClipCacheIndex=c,l[c]=o,l.pop(),e._byClipCacheIndex=null;let u=s.actionByRoot,h=(e._localRoot||this._root).uuid;u.delete(h),l.length===0&&n.delete(a),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,n=r.get(t);n===void 0&&(n=new Map,r.set(t,n)),n.set(i,e),e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,n=this._bindingsByRootAndName,s=n.get(r),l=t[t.length-1],o=e._cacheIndex;l._cacheIndex=o,t[o]=l,t.pop(),s.delete(a),s.size===0&&n.delete(r)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new kp(new Float32Array(2),new Float32Array(2),1,cS),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,n=typeof e=="string"?Vo.findByName(r,e):e,s=n!==null?n.uuid:e,l=this._actionsByClip.get(s),o=null;if(i===void 0&&(n!==null?i=n.blendMode:i=Tu),l!==void 0){let u=l.actionByRoot.get(a);if(u!==void 0&&u.blendMode===i)return u;o=l.knownActions[0],n===null&&(n=o._clip)}if(n===null)return null;let c=new K1(this,n,t,i);return this._bindAction(c,o),this._addInactiveAction(c,s,a),c}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Vo.findByName(i,e):e,n=a?a.uuid:e,s=this._actionsByClip.get(n);return s!==void 0&&s.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),n=this._accuIndex^=1;for(let o=0;o!==i;++o)t[o]._update(r,e,a,n);let s=this._bindings,l=this._nActiveBindings;for(let o=0;o!==l;++o)s[o].apply(n);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r.get(i);if(a!==void 0){let n=a.knownActions;for(let s=0,l=n.length;s!==l;++s){let o=n[s];this._deactivateAction(o);let c=o._cacheIndex,u=t[t.length-1];o._cacheIndex=null,o._byClipCacheIndex=null,u._cacheIndex=c,t[c]=u,t.pop(),this._removeInactiveBindingsForAction(o)}r.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let n of i.values()){let s=n.actionByRoot.get(t);s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let r=this._bindingsByRootAndName,a=r.get(t);if(a!==void 0)for(let n of a.values())n.restoreOriginalState(),this._removeInactiveBinding(n)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},hS=class extends _p{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=i;for(let a=0;a<this.textures.length;a++){let n=new Pu(null,e,t,i);n.isRenderTargetTexture=!0,n.renderTarget=this,this.textures[a]=n}this._setTextureOptions(r)}},dS=class Q1{constructor(t){this.value=t}clone(){return new Q1(this.value.clone===void 0?this.value:this.value.clone())}},pS=0,fS=class extends $r{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:pS++}),this.name="",this.usage=Au,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,r=t.length;i<r;i++){let a=t[i];Array.isArray(a)?this.uniforms.push(a.map(n=>n.clone())):this.uniforms.push(a.clone())}return this}clone(){return new this.constructor().copy(this)}},mS=class{constructor(e,t,i,r,a,n=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=r,this.count=a,this.normalized=n,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Q0=new tt,Xp=class{constructor(e,t,i=0,r=1/0){this.ray=new Rs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Lu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Q0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Q0),this}intersectObject(e,t=!0,i=[]){return $d(e,this,i,t),i.sort(eg),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)$d(e[r],this,i,t);return i.sort(eg),i}};gS=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Oe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},vS=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},yS=class{constructor(e=1,t=0,i=0){this.radius=e,this.theta=t,this.y=i}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},xS=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},tg=new re,ey=class{constructor(e=new re(1/0,1/0),t=new re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=tg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ig=new R,gc=new R,ds=new R,ps=new R,Ld=new R,_S=new R,MS=new R,bS=class{constructor(e=new R,t=new R){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ig.subVectors(e,this.start),gc.subVectors(this.end,this.start);let i=gc.dot(gc);if(i===0)return 0;let r=gc.dot(ig)/i;return t&&(r=ht(r,0,1)),r}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=_S,i=MS){let r=10000000000000001e-32,a,n,s=this.start,l=e.start,o=this.end,c=e.end;ds.subVectors(o,s),ps.subVectors(c,l),Ld.subVectors(s,l);let u=ds.dot(ds),h=ps.dot(ps),d=ps.dot(Ld);if(u<=r&&h<=r)return t.copy(s),i.copy(l),t.distanceToSquared(i);if(u<=r)a=0,n=d/h,n=ht(n,0,1);else{let p=ds.dot(Ld);if(h<=r)n=0,a=ht(-p/u,0,1);else{let m=ds.dot(ps),y=u*h-m*m;y!==0?a=ht((m*d-p*h)/y,0,1):a=0,n=(m*a+d)/h,n<0?(n=0,a=ht(-p/u,0,1)):n>1&&(n=1,a=ht((m-p)/u,0,1))}}return t.copy(s).addScaledVector(ds,a),i.copy(l).addScaledVector(ps,n),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},rg=new R,wS=class extends Zt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new Je,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let n=0,s=1,l=32;n<l;n++,s++){let o=n/l*Math.PI*2,c=s/l*Math.PI*2;r.push(Math.cos(o),Math.sin(o),1,Math.cos(c),Math.sin(c),1)}i.setAttribute("position",new we(r,3));let a=new Ji({fog:!1,toneMapped:!1});this.cone=new da(i,a),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),rg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(rg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ja=new R,vc=new tt,Id=new tt,SS=class extends da{constructor(e){let t=ty(e),i=new Je,r=[],a=[];for(let o=0;o<t.length;o++){let c=t[o];c.parent&&c.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),a.push(0,0,0),a.push(0,0,0))}i.setAttribute("position",new we(r,3)),i.setAttribute("color",new we(a,3));let n=new Ji({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,n),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let s=new Q(255),l=new Q(65280);this.setColors(s,l)}updateMatrixWorld(e){let t=this.bones,i=this.geometry,r=i.getAttribute("position");Id.copy(this.root.matrixWorld).invert();for(let a=0,n=0;a<t.length;a++){let s=t[a];s.parent&&s.parent.isBone&&(vc.multiplyMatrices(Id,s.matrixWorld),ja.setFromMatrixPosition(vc),r.setXYZ(n,ja.x,ja.y,ja.z),vc.multiplyMatrices(Id,s.parent.matrixWorld),ja.setFromMatrixPosition(vc),r.setXYZ(n+1,ja.x,ja.y,ja.z),n+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};ES=class extends At{constructor(e,t,i){let r=new Yr(t,4,2),a=new xr({wireframe:!0,fog:!1,toneMapped:!1});super(r,a),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},TS=new R,ag=new Q,ng=new Q,AS=class extends Zt{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let r=new Up(t);r.rotateY(Math.PI*.5),this.material=new xr({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let a=r.getAttribute("position"),n=new Float32Array(a.count*3);r.setAttribute("color",new pt(n,3)),this.add(new At(r,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");ag.copy(this.light.color),ng.copy(this.light.groundColor);for(let i=0,r=t.count;i<r;i++){let a=i<r/2?ag:ng;t.setXYZ(i,a.r,a.g,a.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(TS.setFromMatrixPosition(this.light.matrixWorld).negate())}},RS=class extends da{constructor(e=10,t=10,i=4473924,r=8947848){i=new Q(i),r=new Q(r);let a=t/2,n=e/t,s=e/2,l=[],o=[];for(let h=0,d=0,p=-s;h<=t;h++,p+=n){l.push(-s,0,p,s,0,p),l.push(p,0,-s,p,0,s);let m=h===a?i:r;m.toArray(o,d),d+=3,m.toArray(o,d),d+=3,m.toArray(o,d),d+=3,m.toArray(o,d),d+=3}let c=new Je;c.setAttribute("position",new we(l,3)),c.setAttribute("color",new we(o,3));let u=new Ji({vertexColors:!0,toneMapped:!1});super(c,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},CS=class extends da{constructor(e=10,t=16,i=8,r=64,a=4473924,n=8947848){a=new Q(a),n=new Q(n);let s=[],l=[];if(t>1)for(let u=0;u<t;u++){let h=u/t*(Math.PI*2),d=Math.sin(h)*e,p=Math.cos(h)*e;s.push(0,0,0),s.push(d,0,p);let m=u&1?a:n;l.push(m.r,m.g,m.b),l.push(m.r,m.g,m.b)}for(let u=0;u<i;u++){let h=u&1?a:n,d=e-e/i*u;for(let p=0;p<r;p++){let m=p/r*(Math.PI*2),y=Math.sin(m)*d,g=Math.cos(m)*d;s.push(y,0,g),l.push(h.r,h.g,h.b),m=(p+1)/r*(Math.PI*2),y=Math.sin(m)*d,g=Math.cos(m)*d,s.push(y,0,g),l.push(h.r,h.g,h.b)}}let o=new Je;o.setAttribute("position",new we(s,3)),o.setAttribute("color",new we(l,3));let c=new Ji({vertexColors:!0,toneMapped:!1});super(o,c),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},sg=new R,yc=new R,og=new R,PS=class extends Zt{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new Je;r.setAttribute("position",new we([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let a=new Ji({fog:!1,toneMapped:!1});this.lightPlane=new Ya(r,a),this.add(this.lightPlane),r=new Je,r.setAttribute("position",new we([0,0,0,0,0,1],3)),this.targetLine=new Ya(r,a),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),sg.setFromMatrixPosition(this.light.matrixWorld),yc.setFromMatrixPosition(this.light.target.matrixWorld),og.subVectors(yc,sg),this.lightPlane.lookAt(yc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(yc),this.targetLine.scale.z=og.length()}},xc=new R,hi=new Gu,LS=class extends da{constructor(e){let t=new Je,i=new Ji({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],a=[],n={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(p,m){l(p),l(m)}function l(p){r.push(0,0,0),a.push(0,0,0),n[p]===void 0&&(n[p]=[]),n[p].push(r.length/3-1)}t.setAttribute("position",new we(r,3)),t.setAttribute("color",new we(a,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=n,this.update();let o=new Q(16755200),c=new Q(16711680),u=new Q(43775),h=new Q(16777215),d=new Q(3355443);this.setColors(o,c,u,h,d)}setColors(e,t,i,r,a){let n=this.geometry.getAttribute("color");return n.setXYZ(0,e.r,e.g,e.b),n.setXYZ(1,e.r,e.g,e.b),n.setXYZ(2,e.r,e.g,e.b),n.setXYZ(3,e.r,e.g,e.b),n.setXYZ(4,e.r,e.g,e.b),n.setXYZ(5,e.r,e.g,e.b),n.setXYZ(6,e.r,e.g,e.b),n.setXYZ(7,e.r,e.g,e.b),n.setXYZ(8,e.r,e.g,e.b),n.setXYZ(9,e.r,e.g,e.b),n.setXYZ(10,e.r,e.g,e.b),n.setXYZ(11,e.r,e.g,e.b),n.setXYZ(12,e.r,e.g,e.b),n.setXYZ(13,e.r,e.g,e.b),n.setXYZ(14,e.r,e.g,e.b),n.setXYZ(15,e.r,e.g,e.b),n.setXYZ(16,e.r,e.g,e.b),n.setXYZ(17,e.r,e.g,e.b),n.setXYZ(18,e.r,e.g,e.b),n.setXYZ(19,e.r,e.g,e.b),n.setXYZ(20,e.r,e.g,e.b),n.setXYZ(21,e.r,e.g,e.b),n.setXYZ(22,e.r,e.g,e.b),n.setXYZ(23,e.r,e.g,e.b),n.setXYZ(24,t.r,t.g,t.b),n.setXYZ(25,t.r,t.g,t.b),n.setXYZ(26,t.r,t.g,t.b),n.setXYZ(27,t.r,t.g,t.b),n.setXYZ(28,t.r,t.g,t.b),n.setXYZ(29,t.r,t.g,t.b),n.setXYZ(30,t.r,t.g,t.b),n.setXYZ(31,t.r,t.g,t.b),n.setXYZ(32,i.r,i.g,i.b),n.setXYZ(33,i.r,i.g,i.b),n.setXYZ(34,i.r,i.g,i.b),n.setXYZ(35,i.r,i.g,i.b),n.setXYZ(36,i.r,i.g,i.b),n.setXYZ(37,i.r,i.g,i.b),n.setXYZ(38,r.r,r.g,r.b),n.setXYZ(39,r.r,r.g,r.b),n.setXYZ(40,a.r,a.g,a.b),n.setXYZ(41,a.r,a.g,a.b),n.setXYZ(42,a.r,a.g,a.b),n.setXYZ(43,a.r,a.g,a.b),n.setXYZ(44,a.r,a.g,a.b),n.setXYZ(45,a.r,a.g,a.b),n.setXYZ(46,a.r,a.g,a.b),n.setXYZ(47,a.r,a.g,a.b),n.setXYZ(48,a.r,a.g,a.b),n.setXYZ(49,a.r,a.g,a.b),n.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,i=1,r=1,a,n;if(hi.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)a=1,n=0;else if(this.camera.coordinateSystem===gr)a=-1,n=1;else if(this.camera.coordinateSystem===Tn)a=0,n=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);mi("c",t,e,hi,0,0,a),mi("t",t,e,hi,0,0,n),mi("n1",t,e,hi,-i,-r,a),mi("n2",t,e,hi,i,-r,a),mi("n3",t,e,hi,-i,r,a),mi("n4",t,e,hi,i,r,a),mi("f1",t,e,hi,-i,-r,n),mi("f2",t,e,hi,i,-r,n),mi("f3",t,e,hi,-i,r,n),mi("f4",t,e,hi,i,r,n),mi("u1",t,e,hi,i*.7,r*1.1,a),mi("u2",t,e,hi,-i*.7,r*1.1,a),mi("u3",t,e,hi,0,r*2,a),mi("cf1",t,e,hi,-i,0,n),mi("cf2",t,e,hi,i,0,n),mi("cf3",t,e,hi,0,-r,n),mi("cf4",t,e,hi,0,r,n),mi("cn1",t,e,hi,-i,0,a),mi("cn2",t,e,hi,i,0,a),mi("cn3",t,e,hi,0,-r,a),mi("cn4",t,e,hi,0,r,a),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};_c=new Vi,IS=class extends da{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),a=new Je;a.setIndex(new pt(i,1)),a.setAttribute("position",new pt(r,3)),super(a,new Ji({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&_c.setFromObject(this.object),_c.isEmpty())return;let e=_c.min,t=_c.max,i=this.geometry.attributes.position,r=i.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},NS=class extends da{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],a=new Je;a.setIndex(new pt(i,1)),a.setAttribute("position",new we(r,3)),super(a,new Ji({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},FS=class extends Ya{constructor(e,t=1,i=16776960){let r=i,a=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],n=new Je;n.setAttribute("position",new we(a,3)),n.computeBoundingSphere(),super(n,new Ji({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Je;l.setAttribute("position",new we(s,3)),l.computeBoundingSphere(),this.add(new At(l,new xr({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},lg=new R,US=class extends Zt{constructor(e=new R(0,0,1),t=new R(0,0,0),i=1,r=16776960,a=i*.2,n=a*.2){super(),this.type="ArrowHelper",Mc===void 0&&(Mc=new Je,Mc.setAttribute("position",new we([0,0,0,0,1,0],3)),Nd=new Rp(.5,1,5,1),Nd.translate(0,-.5,0)),this.position.copy(t),this.line=new Ya(Mc,new Ji({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new At(Nd,new xr({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,n)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{lg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(lg,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},DS=class extends da{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Je;r.setAttribute("position",new we(t,3)),r.setAttribute("color",new we(i,3));let a=new Ji({vertexColors:!0,toneMapped:!1});super(r,a),this.type="AxesHelper"}setColors(e,t,i){let r=new Q,a=this.geometry.attributes.color.array;return r.set(e),r.toArray(a,0),r.toArray(a,3),r.set(t),r.toArray(a,6),r.toArray(a,9),r.set(i),r.toArray(a,12),r.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},OS=class{constructor(){this.type="ShapePath",this.color=new Q,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new zo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,o){let c=!1,u=o.length;for(let h=0,d=u-1;h<u;d=h++){let p=o[h],m=o[d];p.y>l.y!=m.y>l.y&&l.x<(m.x-p.x)*(l.y-p.y)/(m.y-p.y)+p.x&&(c=!c)}return c}function t(l,o){let c=o.getCenter(new re);if(e(c,l))return c;let u=c.y,h=[],d=l.length;for(let p=0;p<d;p++){let m=l[p],y=l[(p+1)%d];if(m.y>u!=y.y>u){let g=m.x+(u-m.y)*(y.x-m.x)/(y.y-m.y);h.push(g)}}return h.length>1&&(h.sort((p,m)=>p-m),c.x=(h[0]+h[1])/2),c}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(Oe('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let r=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),a=[];for(let l of this.subPaths){let o=l.getPoints();if(o.length<3)continue;let c=Ca.area(o);if(c===0)continue;let u=new ey;for(let h=0;h<o.length;h++)u.expandByPoint(o[h]);a.push({subPath:l,points:o,boundingBox:u,interiorPoint:t(o,u),absArea:Math.abs(c),winding:c<0?-1:1,container:null,exclude:!1,role:null})}a.sort((l,o)=>o.absArea-l.absArea);for(let l=0;l<a.length;l++){let o=a[l],c=0;for(let u=l-1;u>=0;u--){let h=a[u];if(h.boundingBox.containsBox(o.boundingBox)&&e(o.interiorPoint,h.points)){o.container=h.exclude?h.container:h,c=h.winding,o.winding+=c;break}}r(o.winding)===r(c)&&(o.exclude=!0)}for(let l of a)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let n=[],s=new Map;for(let l of a){if(l.exclude||l.role!=="outer")continue;let o=new Yo;o.curves=l.subPath.curves,n.push(o),s.set(l,o)}for(let l of a){if(l.exclude||l.role!=="hole")continue;let o=s.get(l.container);if(!o)continue;let c=new zo;c.curves=l.subPath.curves,o.holes.push(c)}return n}},zS=class extends $r{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Ra=BS();VS=class{static toHalfFloat(e){return kS(e)}static fromHalfFloat(e){return HS(e)}};$S=class{static contain(e,t){return GS(e,t)}static cover(e,t){return WS(e,t)}static fill(e){return jS(e)}static getByteLength(e,t,i,r){return Xd(e,t,i,r)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");YS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JS=`#ifdef USE_ALPHAHASH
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
#endif`,ZS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tE=`#ifdef USE_AOMAP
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
#endif`,iE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rE=`#ifdef USE_BATCHING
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
#endif`,aE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lE=`#ifdef USE_IRIDESCENCE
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
#endif`,cE=`#ifdef USE_BUMPMAP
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
#endif`,uE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yE=`#define PI 3.141592653589793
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
} // validated`,xE=`vec3 transformedNormal = objectNormal;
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
#endif`,_E=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ME=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SE="gl_FragColor = linearToOutputTexel( gl_FragColor );",EE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TE=`#ifdef USE_ENVMAP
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
#endif`,AE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RE=`#ifdef USE_ENVMAP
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
#endif`,CE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UE=`#ifdef USE_GRADIENTMAP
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
}`,DE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kE=`#ifdef USE_ANISOTROPY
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
#endif`,HE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jE=`PhysicalMaterial material;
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
#endif`,qE=`uniform sampler2D dfgLUT;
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
}`,$E=`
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
#endif`,XE=`#if defined( RE_IndirectDiffuse )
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
#endif`,YE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,KE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,aT=`#if defined( USE_POINTS_UV )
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
#endif`,nT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lT=`#if defined( USE_MORPHCOLORS )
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
#endif`,cT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uT=`#ifdef USE_MORPHTARGETS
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
#endif`,hT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vT=`#ifdef USE_NORMALMAP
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
#endif`,yT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_T=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ST=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ET=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NT=`float getShadowMask() {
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
}`,FT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UT=`#ifdef USE_SKINNING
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
#endif`,DT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OT=`#ifdef USE_SKINNING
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
#endif`,zT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VT=`#ifdef USE_TRANSMISSION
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
#endif`,GT=`#ifdef USE_TRANSMISSION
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
#endif`,WT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$T=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YT=`uniform sampler2D t2D;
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
}`,JT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZT=`uniform float backgroundBlurriness;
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
}`,KT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`#include <common>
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
}`,t2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,r2=`#define DISTANCE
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
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`uniform float scale;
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
}`,o2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,c2=`uniform vec3 diffuse;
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
}`,u2=`#define LAMBERT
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
}`,h2=`#define LAMBERT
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
}`,d2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,f2=`#define NORMAL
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
}`,m2=`#define NORMAL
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
}`,g2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,y2=`#define STANDARD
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
}`,x2=`#define STANDARD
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
}`,_2=`#define TOON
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
}`,M2=`#define TOON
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
}`,b2=`uniform float size;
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
}`,w2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,A2=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:YS,alphahash_pars_fragment:JS,alphamap_fragment:ZS,alphamap_pars_fragment:KS,alphatest_fragment:QS,alphatest_pars_fragment:eE,aomap_fragment:tE,aomap_pars_fragment:iE,batching_pars_vertex:rE,batching_vertex:aE,begin_vertex:nE,beginnormal_vertex:sE,bsdfs:oE,iridescence_fragment:lE,bumpmap_pars_fragment:cE,clipping_planes_fragment:uE,clipping_planes_pars_fragment:hE,clipping_planes_pars_vertex:dE,clipping_planes_vertex:pE,color_fragment:fE,color_pars_fragment:mE,color_pars_vertex:gE,color_vertex:vE,common:yE,defaultnormal_vertex:xE,displacementmap_pars_vertex:_E,displacementmap_vertex:ME,emissivemap_fragment:bE,emissivemap_pars_fragment:wE,colorspace_fragment:SE,colorspace_pars_fragment:EE,envmap_fragment:TE,envmap_common_pars_fragment:AE,envmap_pars_fragment:RE,envmap_pars_vertex:CE,envmap_physical_pars_fragment:kE,envmap_vertex:PE,fog_vertex:LE,fog_pars_vertex:IE,fog_fragment:NE,fog_pars_fragment:FE,gradientmap_pars_fragment:UE,lightmap_pars_fragment:DE,lights_lambert_fragment:OE,lights_lambert_pars_fragment:zE,lights_pars_begin:BE,lights_toon_fragment:HE,lights_toon_pars_fragment:VE,lights_phong_fragment:GE,lights_phong_pars_fragment:WE,lights_physical_fragment:jE,lights_physical_pars_fragment:qE,lights_fragment_begin:$E,lights_fragment_maps:XE,lights_fragment_end:YE,lightprobes_pars_fragment:JE,logdepthbuf_fragment:ZE,logdepthbuf_pars_fragment:KE,logdepthbuf_pars_vertex:QE,logdepthbuf_vertex:eT,map_fragment:tT,map_pars_fragment:iT,map_particle_fragment:rT,map_particle_pars_fragment:aT,metalnessmap_fragment:nT,metalnessmap_pars_fragment:sT,morphinstance_vertex:oT,morphcolor_vertex:lT,morphnormal_vertex:cT,morphtarget_pars_vertex:uT,morphtarget_vertex:hT,normal_fragment_begin:dT,normal_fragment_maps:pT,normal_pars_fragment:fT,normal_pars_vertex:mT,normal_vertex:gT,normalmap_pars_fragment:vT,clearcoat_normal_fragment_begin:yT,clearcoat_normal_fragment_maps:xT,clearcoat_pars_fragment:_T,iridescence_pars_fragment:MT,opaque_fragment:bT,packing:wT,premultiplied_alpha_fragment:ST,project_vertex:ET,dithering_fragment:TT,dithering_pars_fragment:AT,roughnessmap_fragment:RT,roughnessmap_pars_fragment:CT,shadowmap_pars_fragment:PT,shadowmap_pars_vertex:LT,shadowmap_vertex:IT,shadowmask_pars_fragment:NT,skinbase_vertex:FT,skinning_pars_vertex:UT,skinning_vertex:DT,skinnormal_vertex:OT,specularmap_fragment:zT,specularmap_pars_fragment:BT,tonemapping_fragment:kT,tonemapping_pars_fragment:HT,transmission_fragment:VT,transmission_pars_fragment:GT,uv_pars_fragment:WT,uv_pars_vertex:jT,uv_vertex:qT,worldpos_vertex:$T,background_vert:XT,background_frag:YT,backgroundCube_vert:JT,backgroundCube_frag:ZT,cube_vert:KT,cube_frag:QT,depth_vert:e2,depth_frag:t2,distance_vert:i2,distance_frag:r2,equirect_vert:a2,equirect_frag:n2,linedashed_vert:s2,linedashed_frag:o2,meshbasic_vert:l2,meshbasic_frag:c2,meshlambert_vert:u2,meshlambert_frag:h2,meshmatcap_vert:d2,meshmatcap_frag:p2,meshnormal_vert:f2,meshnormal_frag:m2,meshphong_vert:g2,meshphong_frag:v2,meshphysical_vert:y2,meshphysical_frag:x2,meshtoon_vert:_2,meshtoon_frag:M2,points_vert:b2,points_frag:w2,shadow_vert:S2,shadow_frag:E2,sprite_vert:T2,sprite_frag:A2},$u=class extends Yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new or(5,5,5),a=new Lt({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:bn});a.uniforms.tEquirect.value=t;let n=new At(r,a),s=t.minFilter;return t.minFilter===jr&&(t.minFilter=li),new qu(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},ry=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qu(1,10,null),this._boxMesh=new At(new or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Wr||e.mapping===La?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};R2=256,hg=256,C2=512,P2=class{constructor(e){this._cubeMapGenerator=new ry(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(fu(6/a),16),R2),s=Math.min(2*n,hg),l=2/s,o=2/n,c=Math.max(Math.sqrt(Math.max(a*a-o*o/3-l*l/6,0)),.25*o);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=yu(n,!1,!1),i.texture.minFilter=li);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=L2());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/s),h.sourceSize.value=s,h.radius.value=n>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Wr||e.mapping===La?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fu(i),hg),C2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};ze={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Gr={basic:{uniforms:$i([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:$i([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:$i([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:$i([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:$i([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Q(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:$i([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:$i([ze.points,ze.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:$i([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:$i([ze.common,ze.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:$i([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:$i([ze.sprite,ze.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:$i([ze.common,ze.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:$i([ze.lights,ze.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Gr.physical={uniforms:$i([Gr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};bc={r:0,b:0,g:0},I2=new tt,ay=new xt;ay.set(-1,0,0,0,1,0,0,0,1);dg=256,z2=3,B2=20,ny=256,sy=16,k2=3,H2=new R,V2=new Q,Yd=class oy{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ry(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:l=H2}=n,o=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);i>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,d=o.autoClearColor,p=o.autoClearDepth,m=o.autoClearStencil,y=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null&&(t.background=o.getClearColor(V2));let g=new qu(r,a,u);return g.position.copy(l),g.update(o,t),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=p,o.autoClearStencil=m,t.background=y,i>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(dg,fu(t))}_fromTexture(t,i){t.mapping===Wr||t.mapping===La?this._setSize(t.image.length===0?dg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=yu(t,!1,!1),r=Math.log2(t)-z2;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=yu(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G2(),this._integrationMaterial=W2());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/sy);for(let s=0;s<=r;s++){let l=oy.lodToRoughness(s,r);if(s>r-k2)n.roughness.value=l,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let o=l>0?Math.log2(i)+.5*Math.log2(6/(ny*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=j2());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};Q2={[Qd]:"LINEAR_TONE_MAPPING",[ep]:"REINHARD_TONE_MAPPING",[tp]:"CINEON_TONE_MAPPING",[ip]:"ACES_FILMIC_TONE_MAPPING",[ap]:"AGX_TONE_MAPPING",[np]:"NEUTRAL_TONE_MAPPING",[rp]:"CUSTOM_TONE_MAPPING"};ly=new Ti,cy=new Rn(1,1),uy=new Tp(1),hy=new Cu,dy=new Pu,py=new Xo,pg=[],fg=[],mg=new Float32Array(16),gg=new Float32Array(9),vg=new Float32Array(4);HA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_A(t.type)}},VA=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kA(t.type)}},GA=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Fd=/(\w+)(\])?(\[|\.)?/g;Rc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),l=e.getUniformLocation(t,s.name);WA(s,l,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};jA=37297,qA=0;_g=new xt;JA={[Qd]:"Linear",[ep]:"Reinhard",[tp]:"Cineon",[ip]:"ACESFilmic",[ap]:"AgX",[np]:"Neutral",[rp]:"Custom"};wc=new R;i3=/^[ \t]*#include +<([\w\d./]+)>/gm;a3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;s3={[xo]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};l3={[La]:"ENVMAP_MODE_REFRACTION"};u3={[Wo]:"ENVMAP_BLENDING_MULTIPLY",[Zg]:"ENVMAP_BLENDING_MIX",[Kg]:"ENVMAP_BLENDING_ADD"};p3=0,f3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new m3(e),t.set(e,i)),i}},m3=class{constructor(e){this.id=p3++,this.code=e,this.usedTimes=0}};w3=0;A3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R3=`uniform sampler2D shadow_pass;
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
}`,C3=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],P3=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Cg=new tt,go=new R,Ud=new R;F3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U3=`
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

}`,D3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ap(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Lt({vertexShader:F3,fragmentShader:U3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},O3=class extends $r{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",l=1,o=null,c=null,u=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",y=new D3,g={},v=t.getContextAttributes(),x=null,_=null,M=[],S=[],w=new re,f=null,b=null,E=new gi;E.viewport=new zt;let C=new gi;C.viewport=new zt;let P=[E,C],F=new X1,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let se=M[ee];return se===void 0&&(se=new Ac,M[ee]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ee){let se=M[ee];return se===void 0&&(se=new Ac,M[ee]=se),se.getGripSpace()},this.getHand=function(ee){let se=M[ee];return se===void 0&&(se=new Ac,M[ee]=se),se.getHandSpace()};function H(ee){let se=S.indexOf(ee.inputSource);if(se===-1)return;let Ce=M[se];Ce!==void 0&&(Ce.update(ee.inputSource,ee.frame,o||n),Ce.dispatchEvent({type:ee.type,data:ee.inputSource}))}function W(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",B);for(let ee=0;ee<M.length;ee++){let se=S[ee];se!==null&&(S[ee]=null,M[ee].disconnect(se))}I=null,D=null,y.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(x),d=null,h=null,u=null,r=null,_=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(f),e.setSize(w.width,w.height,!1),b!==null){let ee=b.camera;ee.fov=b.fov,ee.zoom=b.zoom,ee.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){s=ee,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||n},this.setReferenceSpace=function(ee){o=ee},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",W),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(w),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Ce=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?sa:ha,Ce=v.stencil?En:Er);let Ke={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(Ke),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Yi(h.textureWidth,h.textureHeight,{format:Li,type:ar,depthTexture:new Rn(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Yi(d.framebufferWidth,d.framebufferHeight,{format:Li,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),o=null,n=await r.requestReferenceSpace(s),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(ee){for(let se=0;se<ee.removed.length;se++){let Ce=ee.removed[se],Ie=S.indexOf(Ce);Ie>=0&&(S[Ie]=null,M[Ie].disconnect(Ce))}for(let se=0;se<ee.added.length;se++){let Ce=ee.added[se],Ie=S.indexOf(Ce);if(Ie===-1){for(let j=0;j<M.length;j++)if(j>=S.length){S.push(Ce),Ie=j;break}else if(S[j]===null){S[j]=Ce,Ie=j;break}if(Ie===-1)break}let Ke=M[Ie];Ke&&Ke.connect(Ce)}}function ie(ee,se){se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let se=ee.near,Ce=ee.far;y.texture!==null&&(y.depthNear>0&&(se=y.depthNear),y.depthFar>0&&(Ce=y.depthFar)),F.near=C.near=E.near=se,F.far=C.far=E.far=Ce,(I!==F.near||D!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,D=F.far),F.layers.mask=ee.layers.mask|6,E.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;let Ie=ee.parent,Ke=F.cameras;ie(F,Ie);for(let j=0;j<Ke.length;j++)ie(Ke[j],Ie);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),b===null&&ee.isPerspectiveCamera&&(b={camera:ee,fov:ee.fov,zoom:ee.zoom}),Y(ee,F,Ie)};function Y(ee,se,Ce){Ce===null?ee.matrix.copy(se.matrixWorld):(ee.matrix.copy(Ce.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ss*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(F)},this.getCameraTexture=function(ee){return g[ee]};let J=null;function ye(ee,se){if(c=se.getViewerPose(o||n),p=se,c!==null){let Ce=c.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ie=!1;Ce.length!==F.cameras.length&&(F.cameras.length=0,Ie=!0);for(let j=0;j<Ce.length;j++){let qe=Ce[j],ft=null;if(d!==null)ft=d.getViewport(qe);else{let Rt=u.getViewSubImage(h,qe);ft=Rt.viewport,j===0&&(e.setRenderTargetTextures(_,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(_))}let Ge=P[j];Ge===void 0&&(Ge=new gi,Ge.layers.enable(j),Ge.viewport=new zt,P[j]=Ge),Ge.matrix.fromArray(qe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(qe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ft.x,ft.y,ft.width,ft.height),j===0&&(F.matrix.copy(Ge.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ie===!0&&F.cameras.push(Ge)}let Ke=r.enabledFeatures;if(Ke&&Ke.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let j=u.getDepthInformation(Ce[0]);j&&j.isValid&&j.texture&&y.init(j,r.renderState)}if(Ke&&Ke.includes("camera-access")&&m){e.state.unbindTexture(),u=i.getBinding();for(let j=0;j<Ce.length;j++){let qe=Ce[j].camera;if(qe){let ft=g[qe];ft||(ft=new Ap,g[qe]=ft);let Ge=u.getCameraImage(qe);ft.sourceTexture=Ge}}}}for(let Ce=0;Ce<M.length;Ce++){let Ie=S[Ce],Ke=M[Ce];Ie!==null&&Ke!==void 0&&Ke.update(Ie,se,o||n)}J&&J(ee,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let Ee=new iy;Ee.setAnimationLoop(ye),this.setAnimationLoop=function(ee){J=ee},this.dispose=function(){}}},z3=new tt,my=new xt;my.set(-1,0,0,0,1,0,0,0,1);H3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),na=null;Jo=class{constructor(e={}){let{canvas:t=pv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ar}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let m=d,y=new Set([Eu,Su,jo]),g=new Set([ar,Er,ws,En,Mu,bu]),v=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,w=[],f=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ca,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,P=null,F=null,I=null,D=null;this._outputColorSpace=rr;let H=0,W=0,B=null,ie=-1,Y=null,J=new zt,ye=new zt,Ee=null,ee=new Q(0),se=0,Ce=t.width,Ie=t.height,Ke=1,j=null,qe=null,ft=new zt(0,0,Ce,Ie),Ge=new zt(0,0,Ce,Ie),Rt=!1,pe=new An,ve=new Sp,ne=!1,xe=!1,Te=new tt,He=new R,We=new zt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function mt(){return B===null?Ke:1}let O=i;function jt(A,z){return t.getContext(A,z)}let ot,Kt,fe,Nt,et,rt,qt,L,T,q,ce,te,Ae,Re,k,ue,Se,Xe,N,de,oe,_e,Be;try{let A={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",G,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",le,!1),O===null){let z="webgl2";if(O=jt(z,A),O===null)throw jt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(A){throw t.removeEventListener("webglcontextlost",G,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Qe("WebGLRenderer: "+A.message),A}function Ne(){ot=new $2(O),ot.init(),oe=new fy(O,ot),Kt=new D2(O,ot,e,oe),fe=new I3(O,ot),Kt.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),F=O.createFramebuffer(),I=O.createFramebuffer(),D=O.createFramebuffer(),Nt=new J2(O),et=new y3,rt=new N3(O,ot,fe,et,Kt,oe,Nt),qt=new q2(E),L=new XS(O),_e=new F2(O,L),T=new X2(O,L,Nt,_e),q=new K2(O,T,L,_e,Nt),Xe=new Z2(O,Kt,rt),k=new O2(et),ce=new v3(E,qt,ot,Kt,_e,k),te=new B3(E,et),Ae=new _3,Re=new T3(ot),Se=new N2(E,qt,fe,q,p,l),ue=new L3(E,q,Kt),Be=new k3(O,Nt,Kt,fe),N=new U2(O,ot,Nt),de=new Y2(O,ot,Nt),Nt.programs=ce.programs,E.capabilities=Kt,E.extensions=ot,E.properties=et,E.renderLists=Ae,E.shadowMap=ue,E.state=fe,E.info=Nt}m!==ar&&(b=new eA(m,t.width,t.height,s,r,a));let U=new O3(E,O);this.xr=U,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ke},this.setPixelRatio=function(A){A===void 0||A===Ke||(Ke=A,this.setSize(Ce,Ie,!1))},this.getSize=function(A){return A.set(Ce,Ie)},this.setSize=function(A,z,Z=!0){if(U.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,Ie=z,t.width=Math.floor(A*Ke),t.height=Math.floor(z*Ke),Z===!0&&(t.style.width=A+"px",t.style.height=z+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Ce*Ke,Ie*Ke).floor()},this.setDrawingBufferSize=function(A,z,Z){Ce=A,Ie=z,Ke=Z,t.width=Math.floor(A*Z),t.height=Math.floor(z*Z),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(m===ar){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,z,Z,$){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,z,Z,$),fe.viewport(J.copy(ft).multiplyScalar(mt()).round())},this.getScissor=function(A){return A.copy(Ge)},this.setScissor=function(A,z,Z,$){A.isVector4?Ge.set(A.x,A.y,A.z,A.w):Ge.set(A,z,Z,$),fe.scissor(ye.copy(Ge).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(A){fe.setScissorTest(Rt=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){qe=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Z=!0){let $=0;if(A){let X=!1;if(B!==null){let Me=B.texture.format;X=y.has(Me)}if(X){let Me=B.texture.type,Fe=g.has(Me),Le=Se.getClearColor(),be=Se.getClearAlpha(),ut=Le.r,vt=Le.g,bt=Le.b;Fe?(v[0]=ut,v[1]=vt,v[2]=bt,v[3]=be,O.clearBufferuiv(O.COLOR,0,v)):(x[0]=ut,x[1]=vt,x[2]=bt,x[3]=be,O.clearBufferiv(O.COLOR,0,x))}else $|=O.COLOR_BUFFER_BIT}z&&($|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){t.removeEventListener("webglcontextlost",G,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",le,!1),b!==null&&b.dispose(),Se.dispose(),Ae.dispose(),Re.dispose(),rt.dispose(),et.dispose(),qt.dispose(),q.dispose(),T.dispose(),_e.dispose(),Be.dispose(),ce.dispose(),U.dispose(),U.removeEventListener("sessionstart",kt),U.removeEventListener("sessionend",$e),nt.stop()};function G(A){A.preventDefault(),Uo("WebGLRenderer: Context Lost."),C=!0}function K(){Uo("WebGLRenderer: Context Restored."),C=!1;let A=Nt.autoReset,z=ue.enabled,Z=ue.autoUpdate,$=ue.needsUpdate,X=ue.type;Ne(),Nt.autoReset=A,ue.enabled=z,ue.autoUpdate=Z,ue.needsUpdate=$,ue.type=X}function le(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ae(A){let z=A.target;z.removeEventListener("dispose",ae),De(z)}function De(A){Pe(A),et.remove(A)}function Pe(A){let z=et.get(A).programs;z!==void 0&&(z.forEach(function(Z){ce.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Z,$,X,Me){z===null&&(z=it);let Fe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Le=va(A,z,Z,$,X);fe.setMaterial($,Fe);let be=Z.index,ut=1;if($.wireframe===!0){if(be=T.getWireframeAttribute(Z),be===void 0)return;ut=2}let vt=Z.drawRange,bt=Z.attributes.position,je=vt.start*ut,Ct=(vt.start+vt.count)*ut;Me!==null&&(je=Math.max(je,Me.start*ut),Ct=Math.min(Ct,(Me.start+Me.count)*ut)),be!==null?(je=Math.max(je,0),Ct=Math.min(Ct,be.count)):bt!=null&&(je=Math.max(je,0),Ct=Math.min(Ct,bt.count));let ii=Ct-je;if(ii<0||ii===1/0)return;_e.setup(X,$,Le,Z,be);let $t,Xt=N;if(be!==null&&($t=L.get(be),Xt=de,Xt.setIndex($t)),X.isMesh)$.wireframe===!0?(fe.setLineWidth($.wireframeLinewidth*mt()),Xt.setMode(O.LINES)):Xt.setMode(O.TRIANGLES);else if(X.isLine){let ri=$.linewidth;ri===void 0&&(ri=1),fe.setLineWidth(ri*mt()),X.isLineSegments?Xt.setMode(O.LINES):X.isLineLoop?Xt.setMode(O.LINE_LOOP):Xt.setMode(O.LINE_STRIP)}else X.isPoints?Xt.setMode(O.POINTS):X.isSprite&&Xt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ri=X._multiDrawStarts,Ye=X._multiDrawCounts,vi=X._multiDrawCount,Mr=be?L.get(be).bytesPerElement:1,Mi=et.get($).currentProgram.getUniforms();for(let pi=0;pi<vi;pi++)Mi.setValue(O,"_gl_DrawID",pi),Xt.render(ri[pi]/Mr,Ye[pi])}else if(X.isInstancedMesh)Xt.renderInstances(je,ii,X.count);else if(Z.isInstancedBufferGeometry){let ri=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ye=Math.min(Z.instanceCount,ri);Xt.renderInstances(je,ii,Ye)}else Xt.render(je,ii)};function st(A,z,Z,$){P!==null&&A.isNodeMaterial&&P.setObject($,A),ne===!0&&k.setState(A,Z,!1),A.transparent===!0&&A.side===Ci&&A.forceSinglePass===!1?(A.side=xi,A.needsUpdate=!0,Ii(A,z,$),A.side=ua,A.needsUpdate=!0,Ii(A,z,$),A.side=Ci):Ii(A,z,$)}this.compile=function(A,z,Z=null){Z===null&&(Z=A),P!==null&&P.renderStart(A,z,Z),S=Re.get(Z),S.init(z),f.push(S),Z.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),xe=this.localClippingEnabled,ne=k.init(this.clippingPlanes,xe),ne===!0&&k.setGlobalState(this.clippingPlanes,z),P!==null&&ue.render(S.state.shadowsArray,Z,z);let $=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let Le=Me[Fe];st(Le,Z,z,X),$.add(Le)}else st(Me,Z,z,X),$.add(Me)}),S=f.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(A,z,Z=null){let $=this.compile(A,z,Z);return new Promise(X=>{function Me(){if($.forEach(function(Fe){let Le=et.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&$.delete(Fe)}),$.size===0){X(A);return}setTimeout(Me,10)}ot.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let St=null;function Bt(A){St&&St(A)}function kt(){nt.stop()}function $e(){nt.start()}let nt=new iy;nt.setAnimationLoop(Bt),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(A){St=A,U.setAnimationLoop(A),A===null?nt.stop():nt.start()},U.addEventListener("sessionstart",kt),U.addEventListener("sessionend",$e),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(A,z);let Z=U.enabled===!0&&U.isPresenting===!0,$=b!==null&&(B===null||Z)&&b.begin(E,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(z),z=U.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,z,B),S=Re.get(A,f.length),S.init(z),S.state.textureUnits=rt.getTextureUnits(),f.push(S),Te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ve.setFromArrayCamera(z):pe.setFromProjectionMatrix(Te,gr,z.reversedDepth),xe=this.localClippingEnabled,ne=k.init(this.clippingPlanes,xe),M=Ae.get(A,w.length),M.init(),w.push(M),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){let Me=E.xr.getDepthSensingMesh();Me!==null&&Et(Me,z,-1/0,E.sortObjects)}Et(A,z,0,E.sortObjects),M.finish(),P!==null&&P.updateLights(S.state.lightsArray),E.sortObjects===!0&&M.sort(j,qe),ct=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,ct&&Se.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),ne===!0&&k.beginShadows();let X=S.state.shadowsArray;if(ue.render(X,A,z),ne===!0&&k.endShadows(),($&&b.hasRenderPass())===!1){let Me=M.opaque,Fe=M.transmissive;if(S.setupLights(),z.isArrayCamera){let Le=z.cameras;if(Fe.length>0)for(let be=0,ut=Le.length;be<ut;be++){let vt=Le[be];Ft(Me,Fe,A,vt)}ct&&Se.render(A);for(let be=0,ut=Le.length;be<ut;be++){let vt=Le[be];yt(M,A,vt,vt.viewport)}}else Fe.length>0&&Ft(Me,Fe,A,z),ct&&Se.render(A),yt(M,A,z)}B!==null&&W===0&&(rt.updateMultisampleRenderTarget(B),rt.updateRenderTargetMipmap(B)),$&&b.end(E),A.isScene===!0&&A.onAfterRender(E,A,z),_e.resetDefaultState(),ie=-1,Y=null,f.pop(),f.length>0?(S=f[f.length-1],rt.setTextureUnits(S.state.textureUnits),ne===!0&&k.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,P!==null&&P.renderEnd()};function Et(A,z,Z,$){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Me=z.isArrayCamera?ve:pe;if(!A.frustumCulled||A.intersectsFrustum(Me)){$&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let Fe=q.update(A),Le=A.material;Le.visible&&M.push(A,Fe,Le,Z,We.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Me=z.isArrayCamera?ve:pe;if(!A.frustumCulled||A.intersectsFrustum(Me)){let Fe=q.update(A),Le=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),We.copy(Fe.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(Le)){let be=Fe.groups;for(let ut=0,vt=be.length;ut<vt;ut++){let bt=be[ut],je=Le[bt.materialIndex];je&&je.visible&&M.push(A,Fe,je,Z,We.z,bt,z)}}else Le.visible&&M.push(A,Fe,Le,Z,We.z,null,z)}}}let X=A.children;for(let Me=0,Fe=X.length;Me<Fe;Me++)Et(X[Me],z,Z,$)}function yt(A,z,Z,$){let{opaque:X,transmissive:Me,transparent:Fe}=A;S.setupLightsView(Z),ne===!0&&k.setGlobalState(E.clippingPlanes,Z),$&&fe.viewport(J.copy($)),X.length>0&&_t(X,z,Z),Me.length>0&&_t(Me,z,Z),Fe.length>0&&_t(Fe,z,Z),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ft(A,z,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let bt=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Yi(1,1,{generateMipmaps:!0,type:bt?qr:ar,minFilter:jr,samples:Math.max(4,Kt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let X=S.state.transmissionRenderTarget[$.id],Me=$.viewport||J;X.setSize(Me.z*E.transmissionResolutionScale,Me.w*E.transmissionResolutionScale);let Fe=E.getRenderTarget(),Le=E.getActiveCubeFace(),be=E.getActiveMipmapLevel();E.setRenderTarget(X),E.getClearColor(ee),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),ct&&Se.render(Z);let ut=E.toneMapping;E.toneMapping=ca;let vt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),ne===!0&&k.setGlobalState(E.clippingPlanes,$),_t(A,Z,$),rt.updateMultisampleRenderTarget(X),rt.updateRenderTargetMipmap(X),ot.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let je=0,Ct=z.length;je<Ct;je++){let ii=z[je],{object:$t,geometry:Xt,material:ri,group:Ye}=ii;if(ri.side===Ci&&$t.layers.test($.layers)){let vi=ri.side;ri.side=xi,ri.needsUpdate=!0,Ut($t,Z,$,Xt,ri,Ye),ri.side=vi,ri.needsUpdate=!0,bt=!0}}bt===!0&&(rt.updateMultisampleRenderTarget(X),rt.updateRenderTargetMipmap(X))}E.setRenderTarget(Fe,Le,be),E.setClearColor(ee,se),vt!==void 0&&($.viewport=vt),E.toneMapping=ut}function _t(A,z,Z){let $=z.isScene===!0?z.overrideMaterial:null;for(let X=0,Me=A.length;X<Me;X++){let Fe=A[X],{object:Le,geometry:be,group:ut}=Fe,vt=Fe.material;vt.allowOverride===!0&&$!==null&&(vt=$),Le.layers.test(Z.layers)&&Ut(Le,z,Z,be,vt,ut)}}function Ut(A,z,Z,$,X,Me){P!==null&&X.isNodeMaterial&&P.setObject(A,X),A.onBeforeRender(E,z,Z,$,X,Me),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(E,z,Z,$,A,Me),X.transparent===!0&&X.side===Ci&&X.forceSinglePass===!1?(X.side=xi,X.needsUpdate=!0,E.renderBufferDirect(Z,z,$,X,A,Me),X.side=ua,X.needsUpdate=!0,E.renderBufferDirect(Z,z,$,X,A,Me),X.side=Ci):E.renderBufferDirect(Z,z,$,X,A,Me),A.onAfterRender(E,z,Z,$,X,Me)}function Ri(A){let z=0;for(let Z of A)Z.texture!==null&&z++;return z}function Ii(A,z,Z){z.isScene!==!0&&(z=it);let $=et.get(A),X=S.state.lights,Me=S.state.shadowsArray,Fe=X.state.version,Le=ce.getParameters(A,X.state,Me,z,Z,S.state.lightProbeGridArray),be=ce.getProgramCacheKey(Le),ut=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let vt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=qt.get(A.envMap||$.environment,vt),$.envMapRotation=$.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,ut===void 0&&(A.addEventListener("dispose",ae),ut=new Map,$.programs=ut,$.programVariants=new Map);let bt=ut.get(be);if(bt!==void 0){if($.currentProgram===bt&&$.lightsStateVersion===Fe)return hr(A,Le),bt}else Le.uniforms=ce.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,Z,Le),A.onBeforeCompile(Le,E),bt=ce.acquireProgram(Le,be),ut.set(be,bt),$.uniforms=Le.uniforms;let je=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(je.clippingPlanes=k.uniform),hr(A,Le),$.needsLights=Nr(A),$.lightsStateVersion=Fe,$.needsLights&&(je.ambientLightColor.value=X.state.ambient,je.sunLights.value=X.state.sun,je.sunLightShadows.value=X.state.sunShadow,je.directionalLights.value=X.state.directional,je.directionalLightShadows.value=X.state.directionalShadow,je.spotLights.value=X.state.spot,je.spotLightShadows.value=X.state.spotShadow,je.rectAreaLights.value=X.state.rectArea,je.ltc_1.value=X.state.rectAreaLTC1,je.ltc_2.value=X.state.rectAreaLTC2,je.pointLights.value=X.state.point,je.pointLightShadows.value=X.state.pointShadow,je.hemisphereLights.value=X.state.hemi,je.sunShadowMatrix.value=X.state.sunShadowMatrix,je.sunShadowCascade.value=X.state.sunShadowCascade,je.directionalShadowMatrix.value=X.state.directionalShadowMatrix,je.spotLightMatrix.value=X.state.spotLightMatrix,je.spotLightMap.value=X.state.spotLightMap,je.pointShadowMatrix.value=X.state.pointShadowMatrix),$.numLightProbeGrids=Ri(S.state.lightProbeGridArray),$.currentProgram=bt,$.uniformsList=null,bt}function Di(A,z,Z,$,X){let Me=et.get(A),Fe=Me.currentProgram.id+","+$+","+X,Le=Me.programVariants.get(Fe);return Le===void 0?(Le=Ii(A,z,Z),Me.programVariants.set(Fe,Le)):(Me.currentProgram=Le,Me.uniformsList=null,Me.outputColorSpace=$,Me.toneMapping=X),Le}function di(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Rc.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function hr(A,z){let Z=et.get(A);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function va(A,z,Z,$,X){z.isScene!==!0&&(z=it),rt.resetTextureUnits();let Me=z.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,Le=B===null?E.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Tt.workingColorSpace,be=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ut=qt.get($.envMap||Fe,be),vt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,bt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),je=!!Z.morphAttributes.position,Ct=!!Z.morphAttributes.normal,ii=!!Z.morphAttributes.color,$t=ca;$.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&($t=E.toneMapping);let Xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ri=Xt!==void 0?Xt.length:0,Ye=et.get($),vi=S.state.lights;if(ne===!0&&(xe===!0||A!==Y)){let Dt=A===Y&&$.id===ie;k.setState($,A,Dt)}let Mr=!1,Mi=!1;$.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==vi.state.version||X.isBatchedMesh&&Ye.batching===!1||!X.isBatchedMesh&&Ye.batching===!0||X.isBatchedMesh&&Ye.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ye.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ye.instancing===!1||!X.isInstancedMesh&&Ye.instancing===!0||X.isSkinnedMesh&&Ye.skinning===!1||!X.isSkinnedMesh&&Ye.skinning===!0||X.isInstancedMesh&&Ye.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ye.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ye.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ye.instancingMorph===!1&&X.morphTexture!==null||Ye.envMap!==ut||$.fog===!0&&Ye.fog!==Me||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==k.numPlanes||Ye.numIntersection!==k.numIntersection)||Ye.vertexAlphas!==vt||Ye.vertexTangents!==bt||Ye.morphTargets!==je||Ye.morphNormals!==Ct||Ye.morphColors!==ii||Ye.morphTargetsCount!==ri||Ye.numLightProbeGrids!==Ri(S.state.lightProbeGridArray)?Mr=!0:(Ye.outputColorSpace!==Le||Ye.toneMapping!==$t)&&(Mi=!0):(Mr=!0,Ye.__version=$.version);let pi=Ye.currentProgram;(Mr===!0||Mi===!0)&&(pi=Mi===!0?Di($,z,X,Le,$t):Ii($,z,X),P&&$.isNodeMaterial&&P.onUpdateProgram($,pi,Ye));let Oa=!1,br=!1,er=!1,Pt=pi.getUniforms(),ui=Ye.uniforms;if(fe.useProgram(pi.program)&&(Oa=!0,br=!0,er=!0),$.id!==ie&&(ie=$.id,br=!0),Oa||Y!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pt.setValue(O,"projectionMatrix",A.projectionMatrix),Pt.setValue(O,"viewMatrix",A.matrixWorldInverse);let Dt=Pt.map.cameraPosition;Dt!==void 0&&Dt.setValue(O,He.setFromMatrixPosition(A.matrixWorld)),Kt.logarithmicDepthBuffer&&Pt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,br=!0,er=!0)}if(Ye.needsLights&&(vi.state.sunShadowMap.length>0&&Pt.setValue(O,"sunShadowMap",vi.state.sunShadowMap,rt),vi.state.directionalShadowMap.length>0&&Pt.setValue(O,"directionalShadowMap",vi.state.directionalShadowMap,rt),vi.state.spotShadowMap.length>0&&Pt.setValue(O,"spotShadowMap",vi.state.spotShadowMap,rt),vi.state.pointShadowMap.length>0&&Pt.setValue(O,"pointShadowMap",vi.state.pointShadowMap,rt)),X.isSkinnedMesh){Pt.setOptional(O,X,"bindMatrix"),Pt.setOptional(O,X,"bindMatrixInverse");let Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Pt.setValue(O,"boneTexture",Dt.boneTexture,rt))}X.isBatchedMesh&&(Pt.setOptional(O,X,"batchingTexture"),Pt.setValue(O,"batchingTexture",X._matricesTexture,rt),Pt.setOptional(O,X,"batchingIdTexture"),Pt.setValue(O,"batchingIdTexture",X._indirectTexture,rt),Pt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Pt.setValue(O,"batchingColorTexture",X._colorsTexture,rt));let tr=Z.morphAttributes;if((tr.position!==void 0||tr.normal!==void 0||tr.color!==void 0)&&Xe.update(X,Z,pi),(br||Ye.receiveShadow!==X.receiveShadow)&&(Ye.receiveShadow=X.receiveShadow,Pt.setValue(O,"receiveShadow",X.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(ui.envMapIntensity.value=z.environmentIntensity),ui.dfgLUT!==void 0&&(ui.dfgLUT.value=V3()),br){if(Pt.setValue(O,"toneMappingExposure",E.toneMappingExposure),Ye.needsLights&&Gt(ui,er),Me&&$.fog===!0&&te.refreshFogUniforms(ui,Me),te.refreshMaterialUniforms(ui,$,Ke,Ie,S.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Dt=_,fi=0;for(let ji of S.state.lightProbeGridArray)ji.texture!==null&&(Dt.textures[fi]=ji.texture,Dt.min[fi]=ji.boundingBox.min,Dt.max[fi]=ji.boundingBox.max,Dt.resolution[fi]=ji.resolution,Dt.intensity[fi]=ji.intensity,fi++);for(let ji in Dt)Dt[ji].length=fi;ui.probesSH.value=Dt.textures,ui.probesMin.value=Dt.min,ui.probesMax.value=Dt.max,ui.probesResolution.value=Dt.resolution,ui.probesIntensity.value=Dt.intensity}Rc.upload(O,di(Ye),ui,rt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Rc.upload(O,di(Ye),ui,rt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pt.setValue(O,"center",X.center),Pt.setValue(O,"modelViewMatrix",X.modelViewMatrix),Pt.setValue(O,"normalMatrix",X.normalMatrix),Pt.setValue(O,"modelMatrix",X.matrixWorld),$.uniformsGroups!==void 0){let Dt=$.uniformsGroups;for(let fi=0,ji=Dt.length;fi<ji;fi++){let qs=Dt[fi];Be.update(qs,pi),Be.bind(qs,pi)}}return pi}function Gt(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Nr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,z,Z){let $=et.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),et.get(A.texture).__webglTexture=z,et.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Z=et.get(A);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Z=0){B=A,H=z,W=Z;let $=null,X=!1,Me=!1;if(A){let Fe=et.get(A);if(Fe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,Fe.__webglFramebuffer),J.copy(A.viewport),ye.copy(A.scissor),Ee=A.scissorTest,fe.viewport(J),fe.scissor(ye),fe.setScissorTest(Ee),ie=-1;return}else if(Fe.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(Fe.__hasExternalTextures)rt.rebindTextures(A,et.get(A.texture).__webglTexture,et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ut=A.depthTexture;if(Fe.__boundDepthTexture!==ut){if(ut!==null&&et.has(ut)&&(A.width!==ut.image.width||A.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Me=!0);let be=et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(be[z])?$=be[z][Z]:$=be[z],X=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?$=et.get(A).__webglMultisampledFramebuffer:Array.isArray(be)?$=be[Z]:$=be,J.copy(A.viewport),ye.copy(A.scissor),Ee=A.scissorTest}else J.copy(ft).multiplyScalar(Ke).round(),ye.copy(Ge).multiplyScalar(Ke).round(),Ee=Rt;if(Z!==0&&($=F),fe.bindFramebuffer(O.FRAMEBUFFER,$)&&fe.drawBuffers(A,$),fe.viewport(J),fe.scissor(ye),fe.setScissorTest(Ee),X){let Fe=et.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Fe.__webglTexture,Z)}else if(Me){let Fe=z;for(let Le=0;Le<A.textures.length;Le++){let be=et.get(A.textures[Le]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Le,be.__webglTexture,Z,Fe)}}else if(A!==null&&Z!==0){let Fe=et.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fe.__webglTexture,Z)}ie=-1};function pl(A){let z=et.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Kt.textureFormatReadable(A.format),z.__typeReadable=Kt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Z,$,X,Me,Fe,Le=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(be=be[Fe]),Array.isArray(be)&&(be=be[0]),be){let ut=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,be);try{let vt=A.textures[Le],bt=vt.format,je=vt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);let Ct=pl(vt);if(Ct.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-$&&Z>=0&&Z<=A.height-X&&O.readPixels(z,Z,$,X,oe.convert(bt),oe.convert(je),Me)}finally{fe.bindFramebuffer(O.READ_FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(A,z,Z,$,X,Me,Fe,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(be=be[Fe]),Array.isArray(be)&&(be=be[0]),be)if(z>=0&&z<=A.width-$&&Z>=0&&Z<=A.height-X){let ut=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,be);let vt=A.textures[Le],bt=vt.format,je=vt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Le);let Ct=pl(vt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ii=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ii),O.bufferData(O.PIXEL_PACK_BUFFER,Me.byteLength,O.STREAM_READ),O.readPixels(z,Z,$,X,oe.convert(bt),oe.convert(je),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(O.READ_FRAMEBUFFER,ut);let $t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await VM(O,$t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ii),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ii),O.deleteSync($t),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Z=0){let $=Math.pow(2,-Z),X=Math.floor(A.image.width*$),Me=Math.floor(A.image.height*$),Fe=z!==null?z.x:0,Le=z!==null?z.y:0;rt.setTexture2D(A,0),fe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Fe,Le,X,Me),fe.unbindTexture()},this.copyTextureToTexture=function(A,z,Z=null,$=null,X=0,Me=0){let Fe,Le,be,ut,vt,bt,je,Ct,ii,$t=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(Z!==null)Fe=Z.max.x-Z.min.x,Le=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,ut=Z.min.x,vt=Z.min.y,bt=Z.isBox3?Z.min.z:0;else{let Pt=Math.pow(2,-X);Fe=Math.floor(A.width*Pt),Le=Math.floor(A.height*Pt),A.isDataArrayTexture?be=$t.depth:A.isData3DTexture?be=Math.floor($t.depth*Pt):be=1,ut=0,vt=0,bt=0}$!==null?(je=$.x,Ct=$.y,ii=$.z):(je=0,Ct=0,ii=0);let Xt=oe.convert(z.format),ri=oe.convert(z.type),Ye;z.isData3DTexture?(rt.setTexture3D(z,0),Ye=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(rt.setTexture2DArray(z,0),Ye=O.TEXTURE_2D_ARRAY):(rt.setTexture2D(z,0),Ye=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let vi=fe.getParameter(O.UNPACK_ROW_LENGTH),Mr=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),Mi=fe.getParameter(O.UNPACK_SKIP_PIXELS),pi=fe.getParameter(O.UNPACK_SKIP_ROWS),Oa=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,$t.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,$t.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,ut),fe.pixelStorei(O.UNPACK_SKIP_ROWS,vt),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,bt);let br=A.isDataArrayTexture||A.isData3DTexture,er=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Pt=et.get(A),ui=et.get(z),tr=et.get(Pt.__renderTarget),Dt=et.get(ui.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,tr.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let fi=0;fi<be;fi++)br&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.get(A).__webglTexture,X,bt+fi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.get(z).__webglTexture,Me,ii+fi)),O.blitFramebuffer(ut,vt,ut+Fe,vt+Le,je,Ct,je+Fe,Ct+Le,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||et.has(A)){let Pt=et.get(A),ui=et.get(z);fe.bindFramebuffer(O.READ_FRAMEBUFFER,I),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,D);for(let tr=0;tr<be;tr++)br?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,X,bt+tr):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,X),er?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ui.__webglTexture,Me,ii+tr):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ui.__webglTexture,Me),X!==0?O.blitFramebuffer(ut,vt,ut+Fe,vt+Le,je,Ct,je+Fe,Ct+Le,O.COLOR_BUFFER_BIT,O.NEAREST):er?O.copyTexSubImage3D(Ye,Me,je,Ct,ii+tr,ut,vt,Fe,Le):O.copyTexSubImage2D(Ye,Me,je,Ct,ut,vt,Fe,Le);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else er?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ye,Me,je,Ct,ii,Fe,Le,be,Xt,ri,$t.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ye,Me,je,Ct,ii,$t.width,$t.height,be,Xt,$t.data):O.texSubImage3D(Ye,Me,je,Ct,ii,Fe,Le,be,Xt,ri,$t):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Me,je,Ct,Fe,Le,Xt,ri,$t.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Me,je,Ct,$t.width,$t.height,Xt,$t.data):O.texSubImage2D(O.TEXTURE_2D,Me,je,Ct,Fe,Le,Xt,ri,$t);fe.pixelStorei(O.UNPACK_ROW_LENGTH,vi),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Mr),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Mi),fe.pixelStorei(O.UNPACK_SKIP_ROWS,pi),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,Oa),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Ye),fe.unbindTexture()},this.initRenderTarget=function(A){et.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){H=0,W=0,B=null,fe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}});var Pr=lt(()=>{cr();Tt.enabled=!1});function Jr(e){if(e>=Fn[0])return 0;if(e<=Fn[Fs])return 1;let t=0,i=Fs;for(;i-t>1;){let a=t+i>>1;Fn[a]>e?t=a:i=a}let r=(e-Fn[t])/(Fn[i]-Fn[t]||1);return(t+r)/Fs}function Us(e){return e>-380?11:e>-420?11-(-380-e)/40*4:7}function yy(e){return e-Math.sin(2*Math.PI*e)/(2*Math.PI)*.55}function Qp(e){let t=Math.min(Math.max(e,0),1)*5,i=Math.min(4,Math.floor(t));return{k:i,u:t-i}}function ef(e){let{k:t,u:i}=Qp(e),r=Zp[t],a=Zp[t+1];return(r+(a-r)*yy(i))/(Ka.length-1)}function Ua(e){let{k:t,u:i}=Qp(e),r=yy(i),a=Yp[t]+(Yp[t+1]-Yp[t])*r+Math.sin(Math.PI*r)*70;return Kp.getPoint(ef(e),j3).z-a}function Ds(){let e={};return xy.forEach(t=>{e[t]=new Q}),_y.forEach(t=>{e[t]=0}),e}function Zr(e,t,i,r){return xy.forEach(a=>e[a].copy(t[a]).lerp(i[a],r)),_y.forEach(a=>{e[a]=t[a]+(i[a]-t[a])*r}),e}function My(e,t){let{k:i,u:r}=Qp(t),a=yr.smoothstep(r,.3,.72);return Zr(e,pa[i],pa[Math.min(5,i+1)],a)}var Ze,gy,G3,W3,Jp,_i,Fs,Fn,Ui,Ht,ur,Zo,Za,Ka,Zp,Kp,vy,Ju,Yp,j3,Mt,pa,Zu,xy,_y,Ko=lt(()=>{cr();Pr();Ze=(e,t,i)=>new R(e,t,i),gy=["downtown","backstreets","overpass","tunnels","pass","openroad"],G3=[Ze(0,0,120),Ze(0,0,-100),Ze(0,0,-250),Ze(0,0,-360),Ze(8,0,-430),Ze(28,0,-500),Ze(40,0,-580),Ze(42,0,-650),Ze(38,12,-720),Ze(28,34,-790),Ze(16,45,-860),Ze(6,45,-950),Ze(0,45,-1030),Ze(0,30,-1090),Ze(0,7,-1140),Ze(0,-7,-1195),Ze(0,-14,-1250),Ze(0,-14,-1330),Ze(4,-12,-1420),Ze(2,10,-1505),Ze(0,40,-1585),Ze(-2,56,-1645),Ze(-20,66,-1720),Ze(-30,78,-1800),Ze(-12,86,-1880),Ze(12,80,-1960),Ze(14,60,-2030),Ze(6,30,-2090),Ze(0,8,-2160),Ze(0,0,-2240),Ze(0,0,-2500),Ze(0,0,-2800),Ze(0,0,-3300)],W3=new Xr(G3,!1,"centripetal"),Jp=class extends _r{getPoint(t,i=new R){return W3.getPoint(t,i),(i.z>-1135||i.z<-1660)&&(i.y=Math.max(i.y,0)),i}},_i=new Jp;_i.arcLengthDivisions=2e3;Fs=3e3,Fn=new Float32Array(Fs+1);for(let e=0;e<=Fs;e++)Fn[e]=_i.getPoint(e/Fs).z;Ui=(e,t=new R)=>_i.getPoint(Jr(e),t);Ht={z0:-1250,z1:-1645,height:11,half:8},ur={z0:-1135,z1:-1250,half:9},Zo={z0:-705,z1:-1135},Za=(e,t,i=0)=>Ui(e).add(Ze(0,t,i)),Ka=[[Ze(16,54,60),Ze(0,4,-170)],[Ze(10,34,-150),Ze(8,5,-330)],[Ze(8,20,-330),Ze(30,9,-480)],[Ze(10,14,-448),Ze(60,17,-556)],[Ze(26,30,-610),Ze(28,34,-800)],[Ze(56,72,-760),Ze(10,40,-960)],[Ze(52,98,-872),Ze(0,26,-1070)],[Ze(22,62,-1046),Ze(0,0,-1175)],[Ze(4,16,-1150),Ze(0,-12,-1232)],[Ze(0,-6,-1222),Ze(0,-11,-1300)],[Za(-1300,6),Za(-1385,4)],[Za(-1410,6),Za(-1500,5)],[Za(-1530,6),Za(-1610,5)],[Za(-1650,7),Za(-1740,8)],[Ze(44,114,-1762),Ze(-12,78,-1905)],[Ze(22,74,-2e3),Ze(0,20,-2160)],[Ze(4,22,-2140),Ze(0,8,-2320)],[Ze(0,8,-2212),Ze(0,7,-2500)]],Zp=[0,3,6,10,14,17],Kp=new Xr(Ka.map(e=>e[0]),!1,"centripetal"),vy=new Xr(Ka.map(e=>e[1]),!1,"centripetal"),Ju=[-40,-505,-935,-1335,-1835,-2300];Yp=Ju.map((e,t)=>Ka[Zp[t]][0].z-e),j3=new R;Mt=e=>new Q(e),pa=[{skyTop:Mt("#090d26"),skyMid:Mt("#1a1f48"),horizon:Mt("#2b3164"),fog:Mt("#1d2250"),fogNear:40,fogFar:560,ground:Mt("#0f111d"),light:1,stars:.5,sun:0,storm:0,glow:Mt("#3a2a55")},{skyTop:Mt("#0e0a22"),skyMid:Mt("#221a40"),horizon:Mt("#46305a"),fog:Mt("#2b2145"),fogNear:20,fogFar:380,ground:Mt("#13111f"),light:1.05,stars:.6,sun:0,storm:0,glow:Mt("#5a3550")},{skyTop:Mt("#071029"),skyMid:Mt("#142350"),horizon:Mt("#2c4170"),fog:Mt("#22305c"),fogNear:90,fogFar:980,ground:Mt("#0d1020"),light:.95,stars:.8,sun:0,storm:0,glow:Mt("#2a3b6a")},{skyTop:Mt("#080605"),skyMid:Mt("#140c07"),horizon:Mt("#241409"),fog:Mt("#1d1109"),fogNear:6,fogFar:175,ground:Mt("#0c0a08"),light:.8,stars:0,sun:0,storm:0,glow:Mt("#3a1e0c")},{skyTop:Mt("#060a15"),skyMid:Mt("#141c2e"),horizon:Mt("#2d374d"),fog:Mt("#28324a"),fogNear:110,fogFar:860,ground:Mt("#0c0f17"),light:.9,stars:.15,sun:0,storm:1,glow:Mt("#36415a")},{skyTop:Mt("#26346e"),skyMid:Mt("#7a5a8c"),horizon:Mt("#f2a46e"),fog:Mt("#c98a78"),fogNear:160,fogFar:1700,ground:Mt("#2e2232"),light:.6,stars:0,sun:1,storm:0,glow:Mt("#ffc690")}],Zu={skyTop:Mt("#3e62ad"),skyMid:Mt("#c58aa0"),horizon:Mt("#ffd29a"),fog:Mt("#eab394"),fogNear:200,fogFar:2200,ground:Mt("#4a3440"),light:.4,stars:0,sun:1.6,storm:0,glow:Mt("#ffe0b0")},xy=["skyTop","skyMid","horizon","fog","ground","glow"],_y=["fogNear","fogFar","light","stars","sun","storm"]});function fa(e=1){let t=e>>>0,i=()=>{t=t+1831565813>>>0;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return{next:i,range:(r,a)=>r+(a-r)*i(),int:(r,a)=>Math.floor(r+(a-r+1)*i()),pick:r=>r[Math.floor(i()*r.length)],chance:r=>i()<r}}var Os=lt(()=>{});function Kr(e,{instanced:t=!1,own:i={},transparent:r=!1}={}){return new Lt({uniforms:{...e,uTint:{value:new Q("#F5B83D")},uLit:{value:new zt(.5,1,0,1)},uOpacity:{value:1},uFill:{value:0},...i},defines:t?{MANY:1}:{},transparent:r,vertexShader:`
      ${zs}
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
      ${Qo}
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
      }`})}function el(e,t={}){return new Lt({uniforms:{...e,uLanes:{value:1},uWet:{value:.75},uHalf:{value:q3},...t},vertexShader:`
      ${zs}
      attribute float aX;
      varying vec3 vP; varying float vX, vD;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vX = aX;
        vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      ${Qo}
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
      }`})}function tf(e,{flip:t=!1,own:i={}}={}){return new Lt({uniforms:{...e,uRock:{value:0},uSpan:{value:900},uShift:{value:60},...i},side:t?xi:ua,vertexShader:`
      ${zs}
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
      ${Qo}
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
      }`})}function wy(e){return new Lt({uniforms:{...e,uSand:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      ${zs}
      varying vec3 vP; varying float vD;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:`
      ${Qo}
      varying vec3 vP; varying float vD; uniform float uSand;
      void main() {
        if (uSand > 0.5) { float d = noise(vP.xz * vec2(0.03, 0.05)) * 0.7 + noise(vP.xz * vec2(0.5, 0.16)) * 0.3; gl_FragColor = vec4(fogged(mix(vec3(0.3, 0.12, 0.09), vec3(0.86, 0.45, 0.24), d) * (0.5 + uHorizon * 0.6), vD), 1.0); return; }
        float r = noise(vec2(vP.x * 0.12, vP.z * 0.5 + uTime * 0.7)) * 0.6 + noise(vec2(vP.x * 0.4 - uTime * 0.4, vP.z * 1.6)) * 0.4;
        vec3 c = mix(uFog * 0.35, uHorizon * 0.7, r * 0.5);
        c += uLamp * pow(r, 9.0) * 0.6;
        float a = 0.5 + 0.42 * smoothstep(0.35, 0.65, r);
        gl_FragColor = vec4(fogged(c, vD * 0.6), a);
      }`})}function Sy(e){return new Lt({uniforms:{...e,uStars:{value:0}},side:xi,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }",fragmentShader:`
      ${Qo}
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
      }`})}function Ku(e,{smoke:t=!1,own:i={}}={}){return new Lt({uniforms:{...e,...i},transparent:!0,depthWrite:!1,blending:t?qa:sr,vertexShader:`
      ${zs}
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
      }`})}function Qu(e,t){return new Lt({uniforms:{...e,uMap:{value:t},uLitUp:{value:.85},uShow:{value:1}},transparent:!0,vertexShader:`
      ${zs}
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
        vec3 c = t.rgb * uLitUp; gl_FragColor = vec4(mix(c, uFog, smoothstep(uFogNear * 1.6, uFogFar, vD) * 0.8), t.a * uShow); }`})}function Ey(e,t){return new Lt({uniforms:{uA:{value:new Q(e)},uB:{value:new Q(t)}},depthWrite:!1,vertexShader:"varying vec3 vN; varying vec3 vL; void main() { vN = normal; vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uA, uB; varying vec3 vN, vL; void main() { vec3 n = normalize(vN); float l = smoothstep(-0.35, 0.9, dot(n, normalize(vec3(0.7, 0.6, 0.5)))); float band = 0.5 + 0.5 * sin(vL.y * 0.16 + sin(vL.x * 0.05) * 1.6); vec3 c = mix(uB, uA, l) * (0.82 + 0.18 * band); gl_FragColor = vec4(c * (0.12 + 0.95 * l), 1.0); }"})}var ma,q3,by,zs,Qo,rf=lt(()=>{cr();Pr();ma={gap:36,x:7.2,y:8.2},q3=8.4,by=()=>({uTime:{value:0},uCam:{value:new R},uBend:{value:new re},uFog:{value:new Q},uFogNear:{value:40},uFogFar:{value:330},uSkyTop:{value:new Q},uSkyMid:{value:new Q},uHorizon:{value:new Q},uLamp:{value:new Q("#ffd9a0")},uCar:{value:new R},uCarDir:{value:new re(0,-1)},uHead:{value:1},uTail:{value:.5},uRed:{value:new Q("#ff2a35")},uJam:{value:new zt(0,0,-9999,0)},uChase:{value:new R(0,0,0)},uFlash:{value:0},uSun:{value:0},uPx:{value:800},uGround:{value:new re},uEnd:{value:-1e7},uGap:{value:new re(1e7,1e7)}}),zs=`
uniform vec3 uCam; uniform vec2 uBend;
vec3 bend(vec3 p) { float d = max(0.0, uCam.z - p.z - 14.0); p.xy += uBend * d * d; return p; }`,Qo=`
precision highp float;
uniform vec3 uCam, uFog, uSkyTop, uSkyMid, uHorizon, uLamp, uCar, uRed;
uniform vec2 uCarDir; uniform vec4 uJam; uniform vec3 uChase;
uniform float uTime, uFogNear, uFogFar, uHead, uTail, uFlash, uSun, uEnd; uniform vec2 uGround, uGap;
const float GAP = ${ma.gap.toFixed(1)}; const float LX = ${ma.x.toFixed(1)}; const float LY = ${ma.y.toFixed(1)};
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
vec3 fogged(vec3 c, float d) { return mix(c, uFog, smoothstep(uFogNear, uFogFar, d)); }`});function Un(e,{around:t=28,along:i=5,caps:r=!0}={}){let a=(d,p,m)=>Object.fromEntries(Object.keys(d).map(y=>[y,d[y]+(p[y]-d[y])*m])),n=(d,p,m,y,g)=>.5*(2*p+(-d+m)*g+(2*d-5*p+4*m-y)*g*g+(-d+3*p-3*m+y)*g*g*g),s=[];for(let d=0;d<e.length-1;d++){let p=[e[Math.max(0,d-1)],e[d],e[d+1],e[Math.min(e.length-1,d+2)]];for(let m=0;m<i;m++){let y=m/i;s.push(Object.fromEntries(Object.keys(p[1]).map(g=>[g,n(p[0][g],p[1][g],p[2][g],p[3][g],y)])))}}s.push(a(e.at(-1),e.at(-1),0));let l=[],o=[],c=d=>{let p=[];for(let m=0;m<t;m++){let y=m/t*Math.PI*2+Math.PI/t,g=2/(2+(1-d.r)*7),v=Math.sign(Math.cos(y))*Math.abs(Math.cos(y))**g,_=(Math.sign(Math.sin(y))*Math.abs(Math.sin(y))**g+1)/2;p.push([v*(d.w+(d.top-d.w)*_),d.y0+(d.y1-d.y0)*_,d.z])}return p},u=s.map(c);u.forEach(d=>d.forEach(p=>l.push(...p)));for(let d=0;d<u.length-1;d++)for(let p=0;p<t;p++){let m=d*t+p,y=d*t+(p+1)%t,g=m+t,v=y+t;o.push(m,y,g,y,v,g)}if(r)for(let[d,p]of[[0,!0],[u.length-1,!1]]){let m=l.length/3,y=s[d];l.push(0,(y.y0+y.y1)/2,y.z),u[d].forEach(g=>l.push(...g));for(let g=0;g<t;g++){let v=m+1+g,x=m+1+(g+1)%t;p?o.push(m,x,v):o.push(m,v,x)}}let h=new Je;return h.setAttribute("position",new we(l,3)),h.setIndex(o),h.computeVertexNormals(),h}function Cy(){let e=new Wi;e.add(new Bu(.255,.092,12,30).rotateY(Math.PI/2).scale(1.35,1,1),{color:af,gloss:.12});let t=new Wi;t.add(il(.215,.2),{color:ci("#3a3e4a"),gloss:.8});for(let i=0;i<5;i++)t.add(new or(.225,.36,.06),{color:eh,gloss:1},new tt().makeRotationX(i/5*Math.PI));return t.add(il(.05,.25,10),{color:eh,gloss:1}),{tyre:e.build(),rim:t.build()}}function Py(){let e={color:ks,gloss:.62,paint:!0},t=new Wi;t.add(Un([{z:-2.08,w:.62,top:.56,y0:.36,y1:.62,r:.7},{z:-1.98,w:.8,top:.72,y0:.27,y1:.76,r:.5},{z:-1.45,w:.88,top:.8,y0:.24,y1:.89,r:.35},{z:-.7,w:.9,top:.84,y0:.24,y1:.98,r:.3},{z:.5,w:.9,top:.84,y0:.24,y1:1.02,r:.3},{z:1.4,w:.89,top:.82,y0:.26,y1:1.05,r:.32},{z:1.9,w:.84,top:.77,y0:.32,y1:1.02,r:.45},{z:2.02,w:.74,top:.68,y0:.42,y1:.95,r:.6}],{around:40,along:6}),e);let i=[{z:-.98,w:.72,top:.62,y0:.9,y1:.98,r:.4},{z:-.35,w:.79,top:.6,y0:.94,y1:1.37,r:.35},{z:.2,w:.8,top:.61,y0:.96,y1:1.46,r:.32},{z:.95,w:.79,top:.6,y0:.97,y1:1.45,r:.32},{z:1.45,w:.76,top:.57,y0:.98,y1:1.33,r:.38},{z:1.86,w:.7,top:.6,y0:.96,y1:1.02,r:.45}];t.add(Un(i,{around:32,along:5}),{color:Ay,gloss:1}),t.add(Un([{z:-.3,w:.5,top:.46,y0:1.36,y1:1.4,r:.6},{z:0,w:.63,top:.57,y0:1.39,y1:1.475,r:.5},{z:.5,w:.65,top:.58,y0:1.4,y1:1.5,r:.5},{z:1.05,w:.64,top:.57,y0:1.4,y1:1.485,r:.5},{z:1.42,w:.6,top:.55,y0:1.36,y1:1.41,r:.6}],{around:24,along:4}),e);let r=(s,l,o=.075)=>{for(let c of[-1,1]){let u=new R(s[0]*c,s[1],s[2]),h=new R(l[0]*c,l[1],l[2]),d=new tt().lookAt(u,h,new R(0,1,0)).setPosition(u.clone().lerp(h,.5));t.add(new or(o,o*.8,u.distanceTo(h)),e,d)}};r([.69,.95,-.95],[.6,1.42,-.12]),r([.74,1,1.82],[.6,1.4,1.28],.12),r([.795,1,.42],[.62,1.44,.42],.06);for(let[s,,l]of nf)t.add(il(.415,.12,30),{color:tl,gloss:0},new tt().makeTranslation(Math.sign(s)*.845,.36,l));for(let s of[-1,1])t.box(.05,.1,1.75,s*.88,.27,0,{color:Bs,gloss:.1}),t.add(new Yr(.12,12,8).scale(.9,.72,.6),e,new tt().makeTranslation(s*.98,1.04,-.55)),t.box(.14,.03,.05,s*.88,1,-.55,{color:Bs});t.box(.012,.3,.012,.3,1.6,1.1,{color:tl},[.5,0,0]);for(let s of[-1,1])t.add(Un([{z:1.86,w:.17,top:.14,y0:.74,y1:.96,r:.5},{z:2,w:.17,top:.14,y0:.75,y1:.95,r:.5},{z:2.035,w:.14,top:.11,y0:.78,y1:.92,r:.6}],{around:16,along:2}),{color:Qa,light:Dn,gloss:.8},new tt().makeTranslation(s*.61,0,0)),t.box(.08,.05,.03,s*.56,.71,2,{color:Y3,light:X3,gloss:.6}),t.add(new Yr(.15,16,10).scale(1,.8,.5),{color:Ry,light:Ty,gloss:1},new tt().makeTranslation(s*.52,.62,-2.02));t.box(.62,.1,.06,0,.56,-2.08,{color:Bs,gloss:.4}),t.box(1.1,.12,.08,0,.36,-2.04,{color:Bs,gloss:.2}),t.box(.46,.1,.02,0,.43,-2.13,{color:ci("#e9ecf2")});for(let s of[-1,1])t.box(.16,.025,.025,s*.885,.84,.3,{color:eh,gloss:1});t.box(.9,.04,.05,0,.86,2.02,{color:Qa,light:Dn,gloss:.8}),t.box(1.16,.035,.2,0,1.425,1.5,{...e},[-.12,0,0]),t.box(.3,.022,.02,0,1.402,1.6,{color:Qa,light:Dn}),t.box(1.5,.12,3.6,0,.28,0,{color:tl,gloss:0});let a=new Wi;a.add(Un([{z:1.84,w:.86,top:.86,y0:.27,y1:.55,r:.4},{z:2.02,w:.84,top:.84,y0:.27,y1:.55,r:.45},{z:2.12,w:.74,top:.74,y0:.31,y1:.52,r:.6}],{around:24,along:3}),{color:ci("#1b1e29"),gloss:.35});for(let s of[-1,1])a.box(.16,.04,.03,s*.62,.42,2.09,{color:Qa,light:Dn});let n=new Wi;return n.add(new Cs(.05,.05,.5,12).rotateX(Math.PI/2),{color:eh,gloss:1}),{body:t.build(),bumper:a.build(),pipe:n.build()}}function Ly(){let e=new Wi,t={color:ks,gloss:.5,paint:!0};e.add(Un([{z:-2.15,w:.74,top:.66,y0:.32,y1:.68,r:.5},{z:-1.4,w:.9,top:.82,y0:.26,y1:.86,r:.32},{z:1.5,w:.9,top:.84,y0:.26,y1:.98,r:.32},{z:2.15,w:.8,top:.74,y0:.34,y1:.92,r:.45}],{around:18,along:2}),t),e.add(Un([{z:-.95,w:.74,top:.68,y0:.82,y1:.9,r:.4},{z:-.2,w:.78,top:.6,y0:.88,y1:1.4,r:.35},{z:.9,w:.78,top:.6,y0:.9,y1:1.4,r:.35},{z:1.7,w:.7,top:.62,y0:.9,y1:.98,r:.4}],{around:16,along:2}),{color:Ay,gloss:.9}),e.box(1.16,.07,1.3,0,1.43,.35,t);for(let i of[-1,1]){e.box(.36,.17,.08,i*.6,.77,2.1,{color:Qa,light:Dn,gloss:.6}),e.box(.34,.14,.08,i*.56,.62,-2.12,{color:Ry,light:Ty});for(let r of[-1.36,1.36])e.add(il(.33,.22,12),{color:af,gloss:.1},new tt().makeTranslation(i*.82,.33,r))}return e.box(.6,.04,.03,0,1.32,1.27,{color:Qa,light:Dn}),e.box(.52,.12,.02,0,.55,2.17,{color:ci("#c9a93a"),gloss:.2}),e.box(1.6,.16,.12,0,.36,2.12,{color:Bs}),e.box(1.5,.1,3.7,0,.26,0,{color:tl,gloss:0}),e.build()}function Iy(){let e=new Wi,t={color:ci("#8b93a8"),gloss:.15};e.box(2.4,2.5,6.2,0,2.05,0,t);for(let i of[1,1.7,2.4,3.1])e.box(2.44,.03,6.24,0,i,0,{color:ci("#5d6478")});e.box(.05,2.3,.05,0,2.05,3.12,{color:tl}),e.box(2.3,.2,.12,0,.66,3.1,{color:Bs}),e.box(2.2,2,1.8,0,1.6,-4.3,{color:ks,gloss:.4,paint:!0});for(let i of[-1,1]){e.box(.4,.2,.08,i*.9,.68,3.18,{color:Qa,light:Dn}),e.box(.12,.08,.06,i*1.08,3.2,3.12,{color:Qa,light:th});for(let r of[-4.2,1.6,2.5])e.add(il(.46,.3,14),{color:af},new tt().makeTranslation(i*1.02,.46,r))}return e.build()}function Ny(e){let t=new Wi,i={color:ci("#3b4056"),gloss:.08};for(let r of[-1,1]){t.box(.34,.86,e,r*8.55,.35,0,i),t.box(.1,.06,e,r*8.55,1.12,0,{color:ci("#6a7189"),gloss:.5}),t.box(.02,.045,e,r*8.37,.6,0,{color:ci("#ffb347"),light:th});for(let a=-e/2+1.5;a<e/2;a+=3)t.box(.07,.34,.07,r*8.55,.95,a,i);t.box(.5,1.4,e,r*8.75,-.75,0,{color:ci("#262a3c"),gloss:0})}return t.build()}function Fy(){let e=new Wi,t={color:ci("#4b5168"),gloss:.4};for(let i of[-1,1])e.box(.14,8.1,.14,i*8.8,4.1,0,t),e.box(1.7,.09,.1,i*8,8.25,0,t,[0,0,i*-.1]),e.box(.75,.08,.26,i*7.2,8.24,0,{color:ci("#fff0cf"),light:th});return e.build()}function Uy(e=9.1,t=9.4){let i=new Wi,r={color:ci("#646c86"),gloss:.4};for(let n of[-1,1])i.box(.34,t,.34,n*e,t/2,0,r),i.box(.7,.5,.7,n*e,.2,0,{color:ci("#3b4056")});for(let[n,s]of[[t,-.35],[t,.35],[t-1.1,-.35],[t-1.1,.35]])i.box(e*2,.13,.13,0,n,s-.6,r);let a=14;for(let n=0;n<a;n++)i.box(.08,1.45,.08,-e+(n+.5)*e*2/a,t-.55,-.6,r,[0,0,n%2?.7:-.7]);return i.build()}var $3,Dn,Ty,X3,th,ci,ks,tl,af,eh,Ay,Bs,Qa,Ry,Y3,Wi,il,nf,Dy,Oy,sf=lt(()=>{cr();Pr();$3=0,Dn=1,Ty=2,X3=3,th=4,ci=e=>new Q(e),ks=ci("#ffffff"),tl=ci("#08090d"),af=ci("#101116"),eh=ci("#9aa0ad"),Ay=ci("#0c1020"),Bs=ci("#15171f"),Qa=ci("#ff2230"),Ry=ci("#fff0d2"),Y3=ci("#ff9a1f"),Wi=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[]}add(t,{color:i=ks,light:r=$3,gloss:a=.2,paint:n=!1}={},s=null){s&&t.applyMatrix4(s),t.attributes.normal||t.computeVertexNormals();let l=this.p.length/3,{position:o,normal:c}=t.attributes;for(let u=0;u<o.count;u++)this.p.push(o.getX(u),o.getY(u),o.getZ(u)),this.n.push(c.getX(u),c.getY(u),c.getZ(u)),this.c.push(i.r,i.g,i.b),this.m.push(r,a,n?1:0);if(t.index)for(let u of t.index.array)this.i.push(u+l);else for(let u=0;u<o.count;u++)this.i.push(l+u);return t.dispose(),this}box(t,i,r,a,n,s,l,o=[0,0,0]){return this.add(new or(t,i,r),l,new tt().compose(new R(a,n,s),new wi().setFromEuler(new vr(...o)),new R(1,1,1)))}build(){let t=new Je;return t.setAttribute("position",new we(this.p,3)),t.setAttribute("normal",new we(this.n,3)),t.setAttribute("color",new we(this.c,3)),t.setAttribute("aMat",new we(this.m,3)),t.setIndex(this.i),t}};il=(e,t,i=26)=>new Cs(e,e,t,i).rotateZ(Math.PI/2);nf=[[-.8,.34,1.32],[.8,.34,1.32],[-.8,.34,-1.34],[.8,.34,-1.34]];Dy=()=>new Wi().box(1,1,1,0,0,0,{color:ks,gloss:.3,paint:!0}).build(),Oy=()=>new Wi().box(1,1,1,0,0,0,{color:ks,light:th,gloss:.3,paint:!0}).build()});function By(e,t,i,r,{max:a=2,weight:n=800,biggest:s=400,lead:l=1.02}={}){let o=String(t).split(/\s+/),c={size:0,lines:[t]};for(let u=1;u<=Math.min(a,o.length);u++){e.font=`${n} 100px ${Hs}`;let h=e.measureText(o.join(" ")).width,d=[],p="";for(let g of o){let v=p?`${p} ${g}`:g;p&&d.length<u-1&&e.measureText(v).width>h/u*1.12?(d.push(p),p=g):p=v}d.push(p);let m=Math.max(...d.map(g=>e.measureText(g).width)),y=Math.min(i/m*100,r/(d.length*l),s);y>c.size&&(c={size:y,lines:d})}return c}function en(e,t,i,r,a,n,s,l={}){let{size:o,lines:c}=By(e,t,a,n,l),u=(l.lead||1.02)*o;e.font=`${l.weight||800} ${o}px ${Hs}`,e.fillStyle=s,e.textBaseline="alphabetic",e.textAlign=l.align||"center";let h=r+(n-u*c.length)/2;c.forEach((d,p)=>e.fillText(d,l.align==="left"?i:i+a/2,h+u*p+o*.8))}function rh(e,t,i=72){let r=document.createElement("canvas");r.width=Math.round(e*i),r.height=Math.round(t*i);let a=r.getContext("2d"),n=new Ln(r);n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=jr;let s=r.width,l=r.height,o=c=>{let u=ih[c]||ih.plain,h=l*.09;a.clearRect(0,0,s,l),a.fillStyle=u.back,a.beginPath(),a.roundRect(1,1,s-2,l-2,h),a.fill(),a.strokeStyle=u.edge,a.lineWidth=Math.max(3,i*.075);let d=i*.14;return a.beginPath(),a.roundRect(d,d,s-d*2,l-d*2,h*.8),a.stroke(),u};return{w:e,h:t,tex:n,sign(c,{face:u="plain",note:h="",lines:d=2,star:p=!1}={}){let m=o(u),y=i*.42,g=h?l*.27:0;if(en(a,c,y,y*.8,s-y*2,l-y*1.6-g,m.ink,{max:d}),h){let v=l-y*.8-g,x=s-y*2,_=Math.min(g*.86,i*.62);if(p&&(x-=_*1.2),en(a,h,y,v,x,g,m.ink,{max:1,weight:700,biggest:_}),p){a.font=`700 ${_}px ${Hs}`;let M=Math.min(x,a.measureText(h).width);a.save(),a.translate(y+x/2+M/2+_*.18,v+g/2-_*.56),a.scale(_/22,_/22),a.fillStyle="#ffc93f",a.fill(new Path2D(of)),a.restore()}}n.needsUpdate=!0},tag(c,{face:u="bad"}={}){let h=ih[u]||ih.bad;a.clearRect(0,0,s,l),a.fillStyle=h.back,a.fillRect(0,0,s,l),a.strokeStyle="#fff",a.lineWidth=l*.045,a.strokeRect(l*.06,l*.06,s-l*.12,l*.88),en(a,c,l*.2,l*.12,s-l*.4,l*.76,"#fff",{max:1}),n.needsUpdate=!0},matrix(c,{color:u="#ffb52e",lines:h=2}={}){a.clearRect(0,0,s,l),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,l,i*.12),a.fill(),en(a,c,i*.35,i*.3,s-i*.7,l-i*.6,u,{max:h});let d=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.72)";for(let p=0;p<s;p+=d)a.fillRect(p,0,d*.28,l);for(let p=0;p<l;p+=d)a.fillRect(0,p,s,d*.28);n.needsUpdate=!0},count(c,u,h){a.clearRect(0,0,s,l),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,l,i*.12),a.fill();let d=i*.3,p=c?s*.62:d;c&&en(a,c,d*1.4,l*.18,p-d*2,l*.64,"#f4ead2",{max:2}),en(a,u,p,d*.4,s-p-d,l-d*.8,h,{max:1});let m=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.42)";for(let y=0;y<s;y+=m)a.fillRect(y,0,m*.28,l);for(let y=0;y<l;y+=m)a.fillRect(0,y,s,m*.28);n.needsUpdate=!0},board(c,u,{face:h="exit",dots:d=!1,ink:p="#ffb52e"}={}){let m={ink:p};d?(a.clearRect(0,0,s,l),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,l,i*.12),a.fill()):m=o(h);let y=i*.5,g=s-y*2,v=l*(u.length>1?.36:.52);en(a,c,y,y*.7,g,v-y*.5,m.ink,{max:1});let x=(l-v-y*.9)/u.length;if(u.forEach(({text:_,star:M},S)=>{let w=v+x*S,{size:f}=By(a,_,g-(M?x*.8:0),x*.92,{max:1,weight:700});a.font=`700 ${f}px ${Hs}`,a.fillStyle=m.ink,a.textBaseline="alphabetic",a.textAlign="left";let b=a.measureText(_).width,E=b+(M?f*.95:0),C=(s-E)/2,P=w+x/2+f*.33;if(a.fillText(_,C,P),M){let F=f*.9/24;a.save(),a.translate(C+b+f*.12,P-f*.79),a.scale(F,F),a.fillStyle=d?m.ink:"#ffc93f",a.fill(new Path2D(of)),a.restore()}}),d){let _=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.6)";for(let M=0;M<s;M+=_)a.fillRect(M,0,_*.28,l);for(let M=0;M<l;M+=_)a.fillRect(0,M,s,_*.28)}n.needsUpdate=!0},roof(c){a.clearRect(0,0,s,l),a.fillStyle=c?"#fff3cf":"#8b8468",a.beginPath(),a.roundRect(0,0,s,l,l*.24),a.fill();let u=String(c),h=l*.98;a.font=`800 ${h}px ${Hs}`,a.fillStyle="#1d1607",a.textAlign="left",a.textBaseline="alphabetic";let d=a.measureText(u).width,p=d+h*.86,m=(s-p)/2;a.fillText(u,m,l*.86);let y=h*.8/24;a.save(),a.translate(m+d+h*.08,l*.12),a.scale(y,y),a.fillStyle="#e39200",a.fill(new Path2D(of)),a.restore(),n.needsUpdate=!0},plate(c){a.clearRect(0,0,s,l),a.fillStyle="#f2c230",a.beginPath(),a.roundRect(0,0,s,l,l*.14),a.fill(),en(a,c,s*.06,l*.1,s*.88,l*.82,"#14151b",{max:1}),n.needsUpdate=!0},dispose(){n.dispose()}}}function ky(e,t=22){let r=document.createElement("canvas");r.width=r.height=t*16;let a=r.getContext("2d",{willReadFrequently:!0});a.font=`800 ${t*16*1.28}px ${Hs}`,a.textAlign="center",a.textBaseline="alphabetic",a.fillStyle="#fff";let n=a.measureText(e),s=n.actualBoundingBoxAscent,l=n.actualBoundingBoxDescent,o=Math.min(1,t*16/(s+l));a.setTransform(o,0,0,o,t*16/2,s*o),a.fillText(e,0,0);let c=a.getImageData(0,0,r.width,r.height).data,u=[];for(let h=0;h<t;h++)for(let d=0;d<t;d++){let p=0;for(let[m,y]of[[4,4],[12,4],[4,12],[12,12],[8,8]])p+=c[((h*16+y)*r.width+d*16+m)*4+3]>128?1:0;p>=3&&u.push([d-t/2+.5,t-h-.5])}return u}var Hs,zy,of,ih,Hy=lt(()=>{cr();Pr();Hs='"Overpass", "Arial Narrow", system-ui, sans-serif',zy=()=>Promise.race([Promise.all(["800 80px Overpass","700 80px Overpass"].map(e=>document.fonts?.load(e))).catch(()=>{}),new Promise(e=>setTimeout(e,2500))]);of="M12 2.2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.2 6 20.5l1.3-6.7-5-4.6 6.8-.8z",ih={plain:{back:"#12326e",edge:"#ffffff",ink:"#ffffff"},safe:{back:"#14693f",edge:"#ffffff",ink:"#ffffff"},bad:{back:"#c3202e",edge:"#ffffff",ink:"#ffffff"},badcb:{back:"#b85a0c",edge:"#ffffff",ink:"#ffffff"},pick:{back:"#f5b83d",edge:"#1d1607",ink:"#1d1607"},exit:{back:"#1d5fb8",edge:"#ffffff",ink:"#ffffff"}}});var Vy={};$s(Vy,{LANES:()=>It,TRAFFIC:()=>cf,createStage:()=>Q3,ease:()=>al});function K3(){let e=typeof navigator>"u"?{}:navigator,t=Math.min(screen.width,screen.height)<560||matchMedia("(pointer: coarse)").matches,i=(e.hardwareConcurrency||4)<=4||(e.deviceMemory||4)<=3;return{small:t,weak:i,ratio:Math.min(devicePixelRatio||1,t&&i?1.5:2)}}async function Q3(e,{reduced:t=!1,color:i="#F5B83D",name:r="",colourblind:a=!1,place:n="city"}={}){let s,l=K3();try{s=new Jo({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{return null}s.outputColorSpace=Na,await zy();let o=by(),c=new As,u=new gi(32,1,.3,2600),h=fa(77),d=[],p=V=>(d.push(V),V),m=(V,he,{order:me=0}={})=>{let ke=new At(V,he);return ke.frustumCulled=!1,ke.renderOrder=me,p(V),p(he),ke};a&&o.uRed.value.set("#ff8a1f");let y=m(new Yr(1,24,16),Sy(o),{order:-10}),g=m(new Fi(1400,1500,1,40).rotateX(-Math.PI/2),wy(o),{order:1});g.position.y=-14;let v={value:60},x=(()=>{let V=l.weak?150:230,he=new or(1,1,1).translate(0,.5,0),me=new ju;me.index=he.index,me.attributes.position=he.attributes.position,me.attributes.normal=he.attributes.normal,me.instanceCount=V;let ke=new Float32Array(V*4),Ve=new Float32Array(V*4);for(let dt=0;dt<V;dt++){let Ot=dt%2?1:-1,Qt=h.next(),ei=h.range(12,30);ke.set([Ot*(tn(62,260,Qt*Qt)+ei/2),0,-(dt/V)*900+h.range(-6,6),0],dt*4),Ve.set([ei,h.range(22,60)*(.7+Qt*1.5)*(h.next()<.12?1.7:1),h.range(12,30),h.next()],dt*4)}me.setAttribute("aPlace",new Tr(ke,4)),me.setAttribute("aSize",new Tr(Ve,4));let ge=m(me,tf(o,{own:{uShift:v}})),gt=m(me,tf(o,{flip:!0,own:{uShift:v}}));return[ge,gt]})();function _(V,he=40,me=520){let ge=[],gt=[],dt=[];for(let Qt=0;Qt<=150;Qt++){let ei=he-(he+me)*(Qt/150)**1.6;for(let ai=0;ai<=4;ai++){let at=tn(-V,V,ai/4);ge.push(at,0,ei),gt.push(at)}}for(let Qt=0;Qt<150;Qt++)for(let ei=0;ei<4;ei++){let ai=Qt*5+ei;dt.push(ai,ai+1,ai+4+1,ai+1,ai+4+2,ai+4+1)}let Ot=new Je;return Ot.setAttribute("position",new we(ge,3)),Ot.setAttribute("aX",new we(gt,1)),Ot.setIndex(dt),Ot}let M={value:-1e7},S={value:new re(1e7,1e7)},w=m(_(8.6),el(o,{uEnd:M}),{order:2}),f=p(Kr(o)),b=(V,he,me)=>{let ke=new Pn(V,he,me);ke.frustumCulled=!1,ke.renderOrder=3;let Ve=new Q(1,1,1);for(let ge=0;ge<me;ge++)ke.setColorAt(ge,Ve);return p(V),p(he),p(ke),ke},E=new tt,C=12,P=40,F=13,I=b(Ny(C),Kr(o,{instanced:!0,own:{uEnd:M,uGap:S}}),P);for(let V=0;V<P;V++)I.setMatrixAt(V,E.makeTranslation(0,0,24-V*C));let D=b(Fy(),Kr(o,{instanced:!0,own:{uEnd:M,uGap:S}}),F);for(let V=0;V<F;V++)D.setMatrixAt(V,E.makeTranslation(0,0,(1-V)*ma.gap));let H=new Xi;if(H.visible=!1,n==="beyond")for(let[V,he,me,ke,Ve,ge,gt]of[[-190,95,-640,74,"#ff9a5c","#7a2a6a",1],[235,170,-820,46,"#8fd8ff","#23407a",0],[90,60,-900,22,"#ffe9b0","#a0683a",0]]){let dt=m(new Yr(ke,40,26),Ey(Ve,ge),{order:-5});if(dt.position.set(V,he,me),H.add(dt),gt){let Ot=m(new zu(ke*1.35,ke*2.05,70),new xr({color:"#d8a8c8",transparent:!0,opacity:.42,side:Ci,depthWrite:!1}),{order:-4});Ot.position.set(V,he,me),Ot.rotation.set(1.25,.32,0),H.add(Ot)}}let W=p(Ku(o));function B(V,he=W,me=8){let ke=new Je,Ve=new Float32Array(V*3),ge=new Float32Array(V*3),gt=new Float32Array(V*2),dt=(at,Ue,Oi)=>{let ya=new pt(Ue,Oi);return ya.setUsage(qo),ke.setAttribute(at,ya),ya},Ot=dt("position",Ve,3),Qt=dt("color",ge,3),ei=dt("aInfo",gt,2),ai=new Rr(ke,he);return ai.frustumCulled=!1,ai.renderOrder=me,p(ke),{m:ai,set(at,Ue,Oi,ya,Fr,wh,gl){Ve.set([Ue,Oi,ya],at*3),Fr&&ge.set([Fr.r,Fr.g,Fr.b],at*3),gt.set([wh,gl],at*2)},fade(at,Ue){gt[at*2+1]=Ue},done(){Ot.needsUpdate=Qt.needsUpdate=ei.needsUpdate=!0}}}let ie=B(F*2,p(Ku(o,{own:{uEnd:M}})));{let V=new Q("#ffd296");for(let he=0;he<F;he++)for(let me of[0,1])ie.set(he*2+me,(me?1:-1)*ma.x,ma.y-.1,(1-he)*ma.gap,V,3.4,.85);ie.done()}let Y=m(_(5),el(o,{uHalf:{value:5}}),{order:2}),J=27;Y.position.set(J,-2.2,0);let ye=90,Ee=B(ye*2),ee=Array.from({length:ye},()=>({z:h.range(0,620),v:h.range(17,26),x:h.next()<.5?-2:2})),se=new Q("#fff1d6"),Ce=p(Kr(o));Ce.uniforms.uTint.value.set(i),Ce.uniforms.uFill.value=.34;let Ie=Py(),Ke=Cy(),j={x:It[1],y:0,z:0,vx:0,aim:It[1],speed:0,want:0,grip:3.2,turn:0,pitch:0,spin:0,brake:0,wobble:0,limp:0,tilt:0,nose:0,heave:0,free:!0,hazard:!1,headlights:1,flicker:0,drop:[0,0,0,0],burst:[!1,!1,!1,!1],scrape:0},qe=new Xi,ft=new Xi;qe.add(ft);let Ge=m(Ie.body,Ce,{order:4}),Rt=m(Ie.bumper,Ce,{order:4}),pe=m(Ie.pipe,Ce,{order:4});pe.position.set(.48,.3,1.8),ft.add(Ge,Rt,pe);let ve=p(rh(.62,.145,620));ve.plate(r||wr.name);let ne=m(new Fi(.62,.145),Qu(o,ve.tex),{order:5});ne.position.set(0,.63,2.05),ne.rotation.x=-.06,ft.add(ne);let xe=nf.map(([V,he,me])=>{let ke=new Xi,Ve=new Xi;ke.position.set(V,he,me);let ge=m(Ke.tyre,Ce,{order:4}),gt=m(Ke.rim,Ce,{order:4});return Ve.add(ge,gt),ke.add(Ve),qe.add(ke),{hub:ke,roll:Ve,tyre:ge,rim:gt,x:V,y:he,z:me}}),Te=B(6),He={x:0,y:0,slope:0},We=72,it=b(Ly(),Kr(o,{instanced:!0}),We);it.count=0,it.material.uniforms.uLit.value.set(1,.25,0,1);let ct=b(Iy(),it.material,6);ct.count=0;let mt=B(We*2+12),O=[],jt=new Q,ot=new wi,Kt=new vr,fe=new R,Nt=new R(1,1,1),et=p(rh(2.1,.56,150)),rt=new Pn(p(new or(2.1,.56,.3)),p(Qu(o,et.tex)),We);rt.frustumCulled=!1,rt.renderOrder=4,rt.count=0,p(rt);let qt={on:0,text:""};function L(V="",{share:he=1,face:me="bad"}={}){V&&V!==qt.text&&et.tag(V,{face:a&&me==="bad"?"badcb":me}),qt.text=V,qt.on=V?he:0,T()}function T(){let V=0,he=0,me=0,ke=0;for(let Ve of O){E.compose(fe.set(Ve.x,Ve.y||0,Ve.z),ot.setFromEuler(Kt.set(Ve.tip||0,Ve.turn||0,0)),Nt.set(1,1,1)),Ve.kind==="lorry"?ct.setMatrixAt(he++,E):(it.setMatrixAt(V,E),it.setColorAt(V++,jt.set(Ve.color))),qt.on&&Ve.kind!=="lorry"&&(ke+.5)/O.length<qt.on&&(E.compose(fe.set(Ve.x,(Ve.y||0)+1.74,Ve.z+.1),ot,Nt),rt.setMatrixAt(ke++,E));let ge=Ve.kind==="lorry"?3.3:2.25,gt=Ve.kind==="lorry"?.9:.6,dt=Ve.kind==="lorry"?.7:.78;for(let Ot of[-1,1])me<We*2+12&&mt.set(me++,Ve.x+Ot*gt,dt+(Ve.y||0),Ve.z+ge,o.uRed.value,1.5,.8)}for(let Ve=me;Ve<We*2+12;Ve++)mt.fade(Ve,0);it.count=V,ct.count=he,rt.count=ke,rt.instanceMatrix.needsUpdate=!0,it.instanceMatrix.needsUpdate=ct.instanceMatrix.needsUpdate=!0,it.instanceColor&&(it.instanceColor.needsUpdate=!0),mt.done()}let q=p(Uy());function ce(V=15.6,he=3.7,me=6.9){let ke=new Xi,Ve=p(rh(V,he,l.small?64:80)),ge=Qu(o,Ve.tex),gt=new At(q,f);gt.frustumCulled=!1,gt.renderOrder=3;let dt=m(new Fi(V,he,6,1),ge,{order:6});dt.position.set(0,me,.1);let Ot=m(new Fi(V,he).rotateY(Math.PI),te(),{order:3});return Ot.position.set(0,me,0),ke.add(gt,dt,Ot),ke.visible=!1,c.add(ke),{g:ke,face:Ve,mat:ge,panel:dt,hold:null,place(Qt){ke.position.z=Qt,ke.visible=!0},hide(){ke.visible=!1,this.hold=null}}}function te(){return new xr({color:"#1a1e2e"})}let Ae=ce(),Re=ce(13.4,3.2,6.6),k=l.weak?260:420,ue=60,Se=420,Xe=B(k,W,9),N=B(ue,p(Ku(o,{smoke:!0})),7),de=Array.from({length:k},()=>({t:1,life:1})),oe=Array.from({length:ue},()=>({t:1,life:1})),_e=0,Be=0,Ne=0,U=["#fff2c4","#ffc65a","#ff8a2a"].map(V=>new Q(V)),G=(V,he)=>V+Math.random()*(he-V);function K(V,he,me,ke,{vx:Ve=0,vy:ge=3,vz:gt=0,spread:dt=4,size:Ot=.22,life:Qt=.6,colors:ei=U}={}){if(!t)for(let ai=0;ai<V;ai++){let at=de[_e];_e=(_e+1)%k,Object.assign(at,{x:he,y:me,z:ke,vx:Ve+G(-1,1)*dt,vy:ge+G(-.4,1)*dt*.7,vz:gt+G(-1,1)*dt,t:0,life:Qt*G(.5,1.3),size:Ot*G(.6,1.5),c:ei[Math.floor(Math.random()*ei.length)]})}}let le=new Q("#7f869c");function ae(V,he,me,ke,{up:Ve=1.4,size:ge=1.6,life:gt=1.6,vz:dt=0,alpha:Ot=.3,tone:Qt=le}={}){if(!t)for(let ei=0;ei<V;ei++){let ai=oe[Be];Be=(Be+1)%ue,Object.assign(ai,{x:he+G(-.3,.3),y:me,z:ke+G(-.3,.3),vx:G(-.6,.6),vy:Ve*G(.6,1.3),vz:dt+G(-.6,.6),t:0,life:gt*G(.7,1.3),size:ge*G(.7,1.3),alpha:Ot,c:Qt})}}let De=b(Dy(),Kr(o,{instanced:!0}),Se),Pe=b(Oy(),Kr(o,{instanced:!0}),Se),st=[...Array(Se)].map(()=>null),St=[...Array(Se)].map(()=>null);De.count=Pe.count=Se;for(let V=0;V<Se;V++)E.makeScale(0,0,0),De.setMatrixAt(V,E),Pe.setMatrixAt(V,E);function Bt(V){st[Ne%Se]={rx:G(0,6),ry:G(0,6),wx:G(-9,9),wy:G(-9,9),t:0,life:4,...V},De.setColorAt(Ne%Se,jt.set(V.color||"#ffffff")),De.instanceColor.needsUpdate=!0,Ne++}let kt=null;function $e(V,{x:he,z:me,high:ke=3.3,color:Ve="#dd1220"}){Et();let ge=22,gt=ke/ge,dt=ky(V,ge).slice(0,Se);jt.set(Ve),dt.forEach(([Ot,Qt],ei)=>{St[ei]={x:he+Ot*gt,y:Qt*gt+.05,z:me,s:gt*.985,still:!0,rx:0,ry:0,t:0,life:3},Pe.setColorAt(ei,jt)});for(let Ot=dt.length;Ot<Se;Ot++)St[Ot]=null;return Pe.instanceColor.needsUpdate=!0,Pe.count=dt.length,kt={x:he,z:me,high:ke},Ft(Pe,St,0),kt}function nt(V){if(kt){for(let he of St)he?.still&&Object.assign(he,{still:!1,vx:(he.x-j.x)*G(1.5,5)+G(-2,2),vy:G(1,7)+he.y*1.2,vz:-V*G(.5,1.25),wx:G(-12,12),wy:G(-12,12)});kt=null}}function Et(){St.fill(null),Pe.count=0,kt=null}let yt=new R;function Ft(V,he,me){let ke=!1;for(let Ve=0;Ve<he.length;Ve++){let ge=he[Ve];if(!ge)continue;if(ke=!0,!ge.still){ge.t+=me,ge.vy-=14*me,ge.x+=ge.vx*me,ge.y+=ge.vy*me,ge.z+=ge.vz*me;let dt=He.y+(ge.s||ge.sy)*.5;ge.y<dt&&ge.y>dt-1.5&&Math.abs(ge.x-He.x)<8.4&&(ge.y=dt,ge.vy=Math.abs(ge.vy)*.35,ge.vx*=.7,ge.vz*=.72,ge.wx*=.6,ge.wy*=.6),ge.rx+=ge.wx*me,ge.ry+=ge.wy*me}let gt=ge.t>ge.life?0:ge.t>ge.life-.5?(ge.life-ge.t)*2:1;{let dt=rl((Mi.z-ge.z-2)/3);if(!ge.still&&dt<1){V.setMatrixAt(Ve,E.compose(fe.set(ge.x,ge.y,ge.z),ot,yt.setScalar((ge.s||.1)*gt*dt))),gt===0&&(he[Ve]=null);continue}}ge.sx?yt.set(ge.sx*gt,ge.sy*gt,ge.sz*gt):yt.setScalar(ge.s*gt),V.setMatrixAt(Ve,E.compose(fe.set(ge.x,ge.y,ge.z),ot.setFromEuler(Kt.set(ge.rx,ge.ry,0)),yt)),gt===0&&(he[Ve]=null)}ke&&(V.instanceMatrix.needsUpdate=!0)}c.add(H,y,...x,g,w,Y,I,D,ie.m,Ee.m,qe,Te.m,it,ct,rt,mt.m,Xe.m,N.m,De,Pe);let _t=Ds(),Ut=Ds(),Ri=Ds(),Ii=1,Di=0,di=n==="beyond"?Z3:[pa[0],pa[1],pa[2],pa[4],pa[4],pa[5]];Zr(Ri,di[0],di[0],0),Zr(Ut,Ri,Ri,0);function hr(V){if(n!=="beyond")return;let he=V>=2;x.forEach(me=>{me.visible=V===1,me.material.uniforms.uRock.value=1}),x[1].visible=!1,g.visible=!he,g.material.uniforms.uSand.value=V===1?1:0,y.material.uniforms.uStars.value=he?1:0,H.visible=he,Y.visible=Ee.m.visible=!he&&V!==1}function va(V,he=!1){Zr(Ut,_t,_t,0);let me=di[rl(V,0,di.length-1)];hr(V),Zr(Ri,me,me,0),Ii=he?1:0,he&&Zr(_t,me,me,0)}let Gt={back:8.6,up:2.7,ahead:14,aimY:2.3,swing:0,follow:.72,pull:0,zoom:1,roll:0,x:j.x,hold:null},Nr={a:0},pl=V=>{t||(Nr.a=Math.max(Nr.a,V))},A={top:0,bottom:0,right:0},z=1,Z=1,$=l.ratio;function X(){let V=Math.max(120,Z-A.top-A.bottom),he=Math.max(120,z-A.right),me=he/V,ke=yr.degToRad(34*Gt.zoom),Ve=yr.degToRad(33*Gt.zoom),ge=Math.max(Ve,2*Math.atan(Math.tan(ke/2)/me));u.fov=yr.radToDeg(ge),u.aspect=me,u.setViewOffset(he,V,0,-A.top,z,Z),o.uPx.value=V*$/(2*Math.tan(ge/2))}function Me(){z=Math.max(1,e.clientWidth),Z=Math.max(1,e.clientHeight),s.setPixelRatio($),s.setSize(z,Z,!1),X()}let Fe=!1;function Le(V){if(V===Fe)return;Fe=V;let he=V?-1:1;for(let me of[w,Y,I,D,ie.m])me.scale.z=he;g.position.z=j.z-500*he,v.value=V?840:60}let be={cam:new gi(24,3,1.5,900),target:null,live:!1,hide:[],n:0,on(V){if(!be.target){let he=l.weak?420:560;be.target=new Yi(he,Math.round(he/V),{samples:l.weak?0:4}),p(be.target)}return be.cam.aspect=V,be.cam.updateProjectionMatrix(),be.live=!0,be.target.texture},draw(){if(!be.live||Fe||be.n++%(l.weak?3:2)&&!be.sharp)return;let V=be.hide.map(ke=>ke.visible);be.hide.forEach(ke=>{ke.visible=!1}),Le(!0);let he=o.uPx.value,me=o.uCam.value.clone();o.uPx.value=be.target.height/(2*Math.tan(yr.degToRad(be.cam.fov/2))),o.uCam.value.copy(be.cam.position),y.position.copy(be.cam.position),s.setRenderTarget(be.target),s.render(c,be.cam),s.setRenderTarget(null),o.uCam.value.copy(me),y.position.copy(Mi),o.uPx.value=he,Le(!1),be.hide.forEach((ke,Ve)=>{ke.visible=V[Ve]})}},ut=()=>{be.draw(),s.render(c,u)},vt=new ResizeObserver(()=>{er?ji=!0:Me()});vt.observe(e);let bt=[],je=1,Ct=(V,he,me=al.both)=>new Promise(ke=>{bt.push({t:0,ms:Math.max(1,V),fn:he,e:me,done:ke})}),ii=V=>Ct(V,()=>{}),$t=V=>new Promise(he=>{bt.push({test:V,done:he})}),Xt=(V,he,me,ke=al.both)=>{let Ve=Object.fromEntries(Object.keys(he).map(ge=>[ge,V[ge]]));return Ct(me,ge=>{for(let gt of Object.keys(he))V[gt]=tn(Ve[gt],he[gt],ge)},ke)};async function ri(V,he){t||(je=V,await new Promise(me=>setTimeout(me,he)),je=1)}let Ye=new Set,vi=new R,Mr=new R,Mi=new R,pi=new R,Oa=0;function br(V){Oa+=V,o.uTime.value+=t?0:V;for(let at=bt.length-1;at>=0;at--){let Ue=bt[at];if(Ue.test){Ue.test()&&(bt.splice(at,1),Ue.done());continue}Ue.t+=V*1e3;let Oi=rl(Ue.t/Ue.ms);Ue.fn(Ue.e(Oi),Oi),Oi>=1&&(bt.splice(at,1),Ue.done())}for(let at of Ye)at(V,Oa);if(j.free){j.speed=lf(j.speed,j.want,j.brake>.5?3.4:1.7,V);let at=(j.aim-j.x)*j.grip*2.2-j.vx*j.grip;j.vx+=at*V*j.grip*.9,j.x+=j.vx*V,j.z-=j.speed*V}let he=j.free?Math.atan2(j.vx,Math.max(6,j.speed)):0,me=Oa,ke=t?0:j.wobble*Math.min(1,j.speed/14),[Ve,ge,gt,dt]=j.drop;qe.position.set(j.x+Math.sin(me*5.1)*ke*.1,j.y,j.z),qe.rotation.order="YXZ",qe.rotation.set(j.pitch,-he*1.15+j.turn+Math.sin(me*4.3)*ke*.03,0);let Ot=t?0:Math.sin(me*31)*.004+Math.sin(me*17.3)*.004;ft.position.y=j.heave-(Ve+ge+gt+dt)/4+Ot*Math.min(1,j.speed/20)+Math.abs(Math.sin(me*13))*ke*.035,ft.rotation.set(j.nose-(Ve+ge-(gt+dt))/2/2.7*-1+(j.want-j.speed)*.0016,0,(Ve+gt-(ge+dt))/2/1.6-j.vx*.011+j.tilt+Math.sin(me*9.7)*ke*.02),j.spin-=j.speed*V/.34,xe.forEach((at,Ue)=>{at.roll.rotation.x=j.spin*(j.burst[Ue]?1.3:1),at.hub.position.y=at.y-(j.burst[Ue]?.12:0)+(j.burst[Ue]?Math.abs(Math.sin(me*24+Ue))*.02*Math.min(1,j.speed/10):0),at.hub.rotation.y=Ue>1?rl(-he*2.2,-.5,.5):0,at.hub.rotation.z=j.burst[Ue]?Math.sin(me*9+Ue)*.06*Math.min(1,j.speed/10):0,at.tyre.visible=!j.burst[Ue]});let Qt=j.hazard&&me*1.6%1<.5?1:0,ei=j.flicker&&Math.sin(me*37)+Math.sin(me*23.7)>.7?.1:1;o.uCar.value.set(j.x,j.y,j.z),o.uGround.value.set(He.y,He.slope);let ai=qe.rotation.y;o.uCarDir.value.set(-Math.sin(ai),-Math.cos(ai)),o.uHead.value=j.headlights*ei,o.uTail.value=(.45+j.brake*.9)*ei,Ce.uniforms.uLit.value.set((.5+j.brake*.6)*ei,j.headlights,Qt,1);{let at=Math.cos(ai),Ue=Math.sin(ai),Oi=0,ya=(Fr,wh,gl,m_,g_,v_)=>Te.set(Oi++,j.x+Fr*at+gl*Ue,j.y+wh+ft.position.y,j.z-Fr*Ue+gl*at,m_,g_,v_);for(let Fr of[-1,1])ya(Fr*.62,.86,2.1,o.uRed.value,1.2+j.brake*1.3,(.3+j.brake*.6)*ei),ya(Fr*.52,.62,-2.2,se,1.6,.5*j.headlights*ei),ya(Fr*.56,.72,2.12,U[1],.9,Qt*.8);Te.done()}for(let at of[Ae,Re])at.hold!==null&&at.place(j.z-at.hold);if(Gt.x=lf(Gt.x,j.x*Gt.follow,5,V),Gt.hold?.update&&Gt.hold.update(V),Gt.hold)vi.copy(Gt.hold.eye),Mr.copy(Gt.hold.aim);else{let at=Math.sin(Gt.swing),Ue=Math.cos(Gt.swing);vi.set(Gt.x+at*Gt.back,Gt.up+j.y*.6,j.z+Ue*Gt.back),Mr.set(tn(j.x,Gt.x,Ue>0?Ue:0)*(1-Gt.pull)-at*Gt.ahead,Gt.aimY+j.y*.6,j.z-Ue*Gt.ahead)}Mi.copy(vi),Nr.a*=Math.exp(-V*5),Nr.a>.002&&(Mi.x+=Math.sin(me*71)*Nr.a*.4,Mi.y+=Math.sin(me*83+1)*Nr.a*.4),u.position.copy(Mi),u.lookAt(Mr),u.rotateZ(Gt.roll+(Nr.a>.002?Math.sin(me*57)*Nr.a*.03:0)),X(),o.uCam.value.copy(Mi),o.uBend.value.set(t?12e-5:Math.sin(j.z*.0021)*3e-4,-11e-5),y.position.copy(Mi),H.position.set(Mi.x,0,Mi.z),w.position.z=Y.position.z=Math.round(j.z/3)*3+0,g.position.z=j.z-(Fe?-500:500),I.position.z=Math.round(j.z/C)*C,D.position.z=ie.m.position.z=Math.round(j.z/ma.gap)*ma.gap;for(let at=0;at<ye;at++){let Ue=ee[at];Ue.z-=(Ue.v+j.speed)*V*(t?0:1),Ue.z<-30&&(Ue.z+=620);for(let Oi of[0,1])Ee.set(at*2+Oi,J+Ue.x+(Oi?.6:-.6),-1.5,j.z-Ue.z,se,1.7,.75)}Ee.done();for(let at=0;at<k;at++){let Ue=de[at];if(Ue.t>=Ue.life){Xe.fade(at,0);continue}Ue.t+=V,Ue.vy-=11*V,Ue.x+=Ue.vx*V,Ue.y+=Ue.vy*V,Ue.z+=Ue.vz*V,Ue.y<He.y+.04&&Ue.y>He.y-1&&(Ue.y=He.y+.04,Ue.vy*=-.4),Xe.set(at,Ue.x,Ue.y,Ue.z,Ue.c,Ue.size,rl(1-Ue.t/Ue.life)*1.3)}Xe.done();for(let at=0;at<ue;at++){let Ue=oe[at];if(Ue.t>=Ue.life){N.fade(at,0);continue}Ue.t+=V;let Oi=Ue.t/Ue.life;Ue.x+=Ue.vx*V,Ue.y+=Ue.vy*V,Ue.z+=Ue.vz*V,N.set(at,Ue.x,Ue.y,Ue.z,Ue.c,Ue.size*(.5+Oi*1.6),Ue.alpha*Math.min(1,Oi*8)*(1-Oi))}N.done(),Ft(De,st,V),Ft(Pe,St,V),Ii<1&&(Ii=Math.min(1,Ii+V/2.2)),Zr(_t,Ut,Ri,Ii),Di>0&&Zr(_t,_t,Zu,Di),o.uFog.value.copy(_t.fog),o.uSkyTop.value.copy(_t.skyTop),o.uSkyMid.value.copy(_t.skyMid),o.uHorizon.value.copy(_t.horizon),o.uSun.value=Di,o.uFlash.value=Math.max(0,o.uFlash.value-V*3.2)}let er=0,Pt=0,ui=!1,tr=!1,Dt=0,fi=0,ji=!1;function qs(V){er=requestAnimationFrame(qs);let he=Math.min(80,V-Pt||16);Pt=V,ji&&(ji=!1,Me()),br(he/1e3*je),ut(),fi++,fi>20&&$>.8&&(Dt=lf(Dt,he,1,he/1e3),fi>100&&Dt>23&&($=Math.max(.8,$*.8),fi=0,Dt=0,ji=!0))}let fl=()=>{!er&&!ui&&!tr&&!document.hidden&&(Pt=performance.now(),er=requestAnimationFrame(qs))},ml=()=>{cancelAnimationFrame(er),er=0},Df=()=>document.hidden?ml():fl();document.addEventListener("visibilitychange",Df),e.addEventListener("webglcontextlost",V=>{V.preventDefault(),ml()}),e.addEventListener("webglcontextrestored",()=>{Me(),fl()}),Me();for(let V of[I,D])V.instanceMatrix.needsUpdate=!0;function p_(V){let he=0,me=V[0][0];V[0][1](),!t&&Ye.add(ke=>{me-=ke,!(me>0)&&(he=(he+1)%V.length,me=V[he][0],V[he][1]())})}function Of(){for(let V of bt.splice(0))V.done();je=1,Nr.a=0,Di=0,Ye.clear(),Object.assign(j,{x:It[1],aim:It[1],vx:0,y:0,speed:22,want:22,grip:3.2,turn:0,pitch:0,brake:0,wobble:0,tilt:0,nose:0,heave:0,free:!0,hazard:!1,headlights:1,flicker:0,scrape:0,drop:[0,0,0,0],burst:[!1,!1,!1,!1]}),Object.assign(Gt,{back:8.6,up:2.7,ahead:14,aimY:2.3,swing:0,follow:.72,pull:0,zoom:1,roll:0,hold:null}),Rt.visible=pe.visible=!0;for(let V of[Rt,pe])V.rotation.set(0,0,0);Rt.position.set(0,0,0),ne.rotation.z=0,Ae.hide(),Re.hide(),zf(),Et(),Object.assign(He,{x:0,y:0,slope:0}),M.value=-1e7,S.value.set(1e7,1e7),o.uChase.value.set(0,0,0),Le(!1),be.live=!1}let zf=()=>{O.length=0,qt.on=0,qt.text="",o.uJam.value.set(0,0,-J3,0),T()};function f_(V,{lanes:he=It,rows:me=10,lorryAt:ke=null}={}){O.length=0,he.forEach((Ve,ge)=>{let gt=V-ge%2*1.2;for(let dt=0;dt<me&&O.length<We;dt++){let Ot=ke&&ke[0]===ge&&ke[1]===dt,Qt=Ot?11.5:G(5.6,6.5);O.push({x:Ve+G(-.12,.12),z:gt-(Ot?3.4:2.2),turn:G(-.02,.02),kind:Ot?"lorry":"car",color:cf[Math.floor(G(0,cf.length))],lane:ge,row:dt}),gt-=Qt}}),o.uJam.value.set(0,0,V,1),T()}let bh={cb:a,THREE:Zi,U:o,scene:c,camera:u,car:j,cam:Gt,root:qe,shell:ft,wheels:xe,parts:{bumper:Rt,pipe:pe,plate:ne,body:Ge},ask:Ae,verdict:Re,jamCars:O,each:Ye,cycle:p_,reduced:t,small:l.small,ground:He,points:B,glowMat:W,rear:be,faceBack:Le,solidMat:f,eye:vi,aim:Mr,HEADC:se,cutAt(V=-1e7){M.value=V},openEdge(V=1e7,he=1e7){S.value.set(V,he)},setAside(V){J=V,Y.position.x=V},project(V){let he=Math.max(0,Mi.z-V.z-14);return pi.set(V.x+o.uBend.value.x*he*he,V.y+o.uBend.value.y*he*he,V.z).project(u),{x:(pi.x+1)*z/2,y:(1-pi.y)*Z/2,z:pi.z}},async cut(V){let he=e.style;he.transition="opacity 110ms linear",he.opacity=0,await new Promise(me=>setTimeout(me,120)),V(),he.opacity=1},get floor(){return Z-A.bottom},get wide(){return z/Math.max(120,Z-A.top-A.bottom)},tween:Ct,wait:ii,until:$t,move:Xt,slowMo:ri,jolt:pl,ease:al,sparks:K,smoke:ae,toss:Bt,standLetter:$e,burstLetter:nt,dropLetter:Et,setJam:f_,tagJam:L,writeJam:T,clearJam:zf,setNight:va,gantry:ce,reset:Of,R:G,get letter(){return kt},get signAt(){return z/Math.max(120,Z-A.top-A.bottom)>1?23:30},flash(V=.5){t||(o.uFlash.value=V)},setFrame(V,he,me=260,ke=0){let Ve={...A};return Ct(me,ge=>{A={top:tn(Ve.top,V,ge),bottom:tn(Ve.bottom,he,ge),right:tn(Ve.right,ke,ge)}},al.out)},setSun(V){Di=V},get sun(){return Di},setPaint(V){try{Ce.uniforms.uTint.value.set(V)}catch{}},setPlate(V){ve.plate(V||wr.name)},setColorblind(V){bh.cb=!!V,o.uRed.value.set(V?"#ff8a1f":"#ff2a35")},setPaused(V){ui=!!V,ui?ml():fl()},stats:()=>({calls:s.info.render.calls,triangles:s.info.render.triangles,ratio:$,ms:Dt}),tick:br,step(V){br(V),ut()},dispose(){tr=!0,ml(),vt.disconnect(),document.removeEventListener("visibilitychange",Df);for(let V of d)V.dispose?.();s.dispose()},goToDistrict:(V,{instant:he=!1}={})=>(va(V,he),Promise.resolve()),takeSideStreet:()=>Promise.resolve(),deadEnd(){},crash(){},gridlock:()=>Promise.resolve(),recover:()=>Promise.resolve(),escape:()=>Promise.resolve(),setDim(){},setScroll(){},setPointer(){},setHeadColor(V){bh.setPaint(V)}};return Of(),va(0,!0),fl(),bh}var It,J3,rl,tn,lf,al,cf,ah,Z3,Vs=lt(()=>{io();cr();Pr();Ko();Os();rf();sf();Hy();It=[-5.4,-1.8,1.8,5.4],J3=9999,rl=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),tn=(e,t,i)=>e+(t-e)*i,lf=(e,t,i,r)=>tn(e,t,1-Math.exp(-i*r)),al={line:e=>e,out:e=>1-(1-e)**3,in:e=>e*e*e,both:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2},cf=["#7d8496","#2c3140","#a7adba","#3b4a6d","#5a2f3a","#d8dbe2","#22364a","#6d6658"],ah=(e,t,i,r,a,n)=>({...pa[0],skyTop:new Q(e),skyMid:new Q(t),horizon:new Q(i),fog:new Q(r),fogNear:a,fogFar:n}),Z3=[ah("#0a1f3c","#2a5f8a","#f0a77c","#3f7390",90,900),ah("#2a1030","#8a3a3a","#f2a24e","#a45238",70,620),ah("#04030f","#160a3a","#5a2f9e","#120a2c",160,1400),ah("#0b0626","#3a1a78","#ff9ad0","#3a2070",160,1400)]});var Gy={};$s(Gy,{createHome:()=>eR});function eR(e,{still:t=null}={}){let{car:i,cam:r}=e,a={...On[0]},n=t===null?0:t/nl,s=0,l=!1,o=0,c=0,u=d=>{if(n*nl>.7){e.ask.hide();return}if(e.ask.g.visible||(e.ask.face.sign(nh[o++%nh.length]),e.ask.place(i.z-(e.reduced?e.signAt:70)),c=0),!e.ask.hold){i.z-e.ask.g.position.z<=e.signAt&&(e.ask.hold=e.signAt);return}c+=d,c>4&&!e.reduced&&(c=0,e.ask.face.sign(nh[o++%nh.length]))},h=d=>{let p=Math.min(nl-1e-4,Math.max(0,n*nl)),m=Math.floor(p),y=e.ease.both(p-m),g=e.reduced?1:1-Math.exp(-d*6);for(let x of["back","up","swing","ahead","aimY","zoom"])a[x]+=(On[m][x]+(On[m+1][x]-On[m][x])*y-a[x])*g,r[x]=a[x];let v=Math.round(n*nl);if(v!==s){let x=s<0;s=v,e.setNight(On[v].night,x)}u(d)};return{start(){e.reset(),l=!0,o=0,i.speed=i.want=24,s=-1,Object.assign(a,On[0]),h(1),e.each.add(h)},stop(){l=!1},setScroll(d){t===null&&(n=Math.min(1,Math.max(0,d)))},setPointer(d){!l||e.reduced||(i.aim=d==null?It[1]:Math.max(-5,Math.min(5,d*6)))}}}var On,nl,nh,Wy=lt(()=>{Vs();On=[{back:8.6,up:2.7,swing:0,ahead:14,aimY:2.6,zoom:1,night:0},{back:5.8,up:1.5,swing:.72,ahead:4,aimY:1.7,zoom:1,night:0},{back:20,up:15,swing:.24,ahead:34,aimY:0,zoom:1.1,night:0}],nl=On.length-1,nh=["Name a pizza topping","Name a crisp flavour","Name a reason to be late","Name something in a fridge"]});async function jy(e,{reduced:t,store:i,still:r=null}){try{let[{createStage:a},{createHome:n}]=await Promise.all([Promise.resolve().then(()=>(Vs(),Vy)),Promise.resolve().then(()=>(Wy(),Gy))]),s=si(()=>i.getSettings(),{})||{},l=await a(e,{reduced:t,colourblind:!!s.colorblind,name:si(()=>i.getUsername(),"")||""});if(l){let o=n(l,{still:r});return o.start(),{stage:l,start:o.start,setScroll:o.setScroll,setPointer:o.setPointer,setHeadColor:l.setPaint}}}catch(a){console.warn("[detour] the 3D road could not load",a)}return e.hidden=!0,Hm(e.parentElement,{mode:"home",reducedMotion:t})}var qy=lt(()=>{Yh();Vm();Gm()});function $y(e){let t=Math.max(0,Math.floor(e/1e3)),i=Math.floor(t/3600),r=Math.floor(t%3600/60),a=t%60,n=s=>String(s).padStart(2,"0");return`${i}:${n(r)}:${n(a)}`}var Xy=lt(()=>{});function tR(){return rn||(rn=document.createElement("div"),rn.className="sr-only",rn.setAttribute("aria-live","polite"),rn.setAttribute("aria-atomic","true"),document.body.appendChild(rn),rn)}function zn(e){let t=tR();t.textContent="",setTimeout(()=>{t.textContent=e},40)}var rn,uf=lt(()=>{rn=null});function Yy(e,{youId:t=null,title:i="How many people get",spread:r=null}={}){let a=r?.shares||iR,n=Math.max(1,...a.map(c=>c.share)),s=r?"":" (example)",l=a.map(c=>{let u=e.find(m=>m.id===c.id)||{minSafe:0},h=u.minSafe===10?"All 10":`${u.minSafe} or ${u.minSafe+1}`,d=c.id===t,p=Math.max(1.5,c.share/n*100);return`<li class="bars__row${d?" is-you":""}" style="--i:${a.indexOf(c)}" title="${h}: ${c.share}% of players${s}">
      <span class="bars__name">${h}</span>
      <span class="bars__track"><span class="bars__bar" style="--w:${p.toFixed(1)}%"></span></span>
      <span class="bars__val num">${d?'<span class="bars__you">You</span> ':""}${c.share}%</span>
    </li>`}).join(""),o=r?`${r.players.toLocaleString("en-GB")} players ${r.today?"today":"yesterday"}`:"Example numbers for now";return`<figure class="compare">
    <figcaption class="compare__head">
      <h3 class="compare__title">${i}</h3>
      <p class="${r?"compare__sub":"example-label"}">${o}</p>
    </figcaption>
    <ol class="bars" aria-label="${i}${r?"":", example data"}">${l}</ol>
  </figure>`}function aR(e,{mine:t=null,joinable:i=!1}={}){let r=e?.board||[];return`<section class="board" aria-label="Today's best scores">
    <h3 class="board__title">Today's best scores</h3>
    ${r.length?`<table class="board__table">
      <thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col" class="is-right">Score</th><th scope="col" class="is-right">Stars</th><th scope="col"><span class="sr-only">Report</span></th></tr></thead>
      <tbody>${r.map(n=>`<tr class="${n.you?"is-you":""}${n.rank<=3?" is-top":""}"><td class="num">${n.rank}</td><td><span class="board__plate">${Bn(n.plate)}</span>${n.you?' <span class="bars__you">You</span>':""}</td><td class="num is-right">${n.safe}/10</td><td class="num is-right">${n.stars}\u2605</td><td class="board__flag">${n.you?"":`<button type="button" class="flag-btn" data-report="${Bn(n.plate)}" aria-label="Report the name ${Bn(n.plate)}">${rR}</button>`}</td></tr>`).join("")}</tbody>
    </table>`:`<p class="board__empty">${e===null?"Loading\u2026":e===!1?"Can't load the leaderboard. Check your internet.":"No names yet today."}</p>${e?`<ol class="board__places" aria-hidden="true">${[1,2,3,4,5].map(n=>`<li style="--i:${n}"><b class="num">${n}</b><i></i></li>`).join("")}</ol>`:""}`}
    ${e&&i?nR(e.you,t):""}
  </section>`}function nR(e,t){return e.done?e.plate?.hidden?`<div class="board__join"><p>Other players reported your name, so it's hidden.</p><button class="btn btn--quiet" type="button" data-join="new"><span>Pick a new name</span></button></div>`:e.plate?`<div class="board__join"><p>You're on the leaderboard as ${Bn(e.plate.name)}.</p><button class="link-btn" type="button" data-leave>Take my name off</button></div>`:`<div class="board__join"><p>Only players who add their name are listed.</p><button class="btn btn--quiet" type="button" data-join="${t?"add":"new"}"><span>${t?`Add ${Bn(t)}`:"Add your name"}</span></button></div>`:""}function lR(e){return new Promise(t=>{let i=document.createElement("dialog");i.className="sheet name-sheet",i.setAttribute("aria-labelledby","show-title");let r=s=>{i.open&&i.close(),i.remove(),t(s)},a=()=>{i.innerHTML=`<div class="sheet__inner">
        <h2 id="show-title" tabindex="-1">Show ${Bn(e)} on the leaderboard?</h2>
        <p class="name-sheet__line">Everyone who opens the site can see this name and your score. Don't use your real name.</p>
        <p class="name-sheet__label">How old are you?</p>
        <div class="name-sheet__acts">
          <button class="btn btn--quiet" type="button" data-age="under"><span>Under 13</span></button>
          <button class="btn btn--quiet" type="button" data-age="over"><span>13 or over</span></button>
          <button class="link-btn" type="button" data-no>Don't show it</button>
        </div>
      </div>`},n=()=>{i.innerHTML=`<form class="sheet__inner">
        <h2 id="show-title" tabindex="-1">Ask a parent or guardian</h2>
        <p class="name-sheet__line">Show them this. Everyone who opens the site will be able to see the name ${Bn(e)} and your score. You can take it off at any time.</p>
        <label class="name-sheet__tick"><input type="checkbox" required> <span>I'm their parent or guardian, and I agree.</span></label>
        <div class="name-sheet__acts">
          <button class="btn btn--block" type="submit"><span>Show the name</span></button>
          <button class="link-btn" type="button" data-no>Don't show it</button>
        </div>
      </form>`,i.querySelector("form").addEventListener("submit",s=>{s.preventDefault(),i.querySelector("input").checked&&r("parent")})};i.addEventListener("click",s=>{let l=s.target.closest("[data-age]")?.dataset.age;l==="over"?r("self"):l==="under"?(oR(),n(),i.querySelector("h2").focus()):s.target.closest("[data-no]")&&r(null)}),i.addEventListener("cancel",s=>{s.preventDefault(),r(null)}),sR()?n():a(),document.body.appendChild(i),i.showModal(),i.querySelector("h2").focus()})}function Zy({compare:e,board:t,districts:i,youId:r=null,title:a,name:n=()=>null,pickName:s=null,onScores:l=()=>{}}){let o=null,c=()=>{t.innerHTML=aR(o,{mine:n(),joinable:!!s})};e&&!dr()&&(e.classList.add("will-move"),Fm(e,()=>e.classList.add("is-moving"),.35));let u=async()=>{try{o=await im()}catch{o=!1}c(),o&&(e&&(e.innerHTML=Yy(i,{youId:r,title:a,spread:o.spread})),l(o))},h=d=>{zn(d);let p=t.querySelector(".board__join p");p&&(p.textContent=d)};return t.addEventListener("click",async d=>{let p=d.target.closest("[data-report]");if(p){if(!p.classList.contains("is-sure")){p.classList.add("is-sure"),p.textContent="Report?",p.setAttribute("aria-label",`Report ${p.dataset.report}? Press again to report.`);return}p.disabled=!0;try{await nm(p.dataset.report),p.textContent="Reported",zn("Name reported. Thank you.")}catch(y){p.disabled=!1,p.textContent="Try again",h(y.message)}return}let m=d.target.closest("[data-join], [data-leave]");if(m){m.disabled=!0;try{if(m.matches("[data-leave]")){await am(),await u(),zn("Your name is off the leaderboard.");return}let y=m.dataset.join==="new"?await s():n();if(!y)return;let g=o.you.plate?void 0:await lR(y);if(g===null)return;await rm(y,g),await u(),zn(`${y} is on the leaderboard.`)}catch(y){c(),h(y.message);let g=t.querySelector("[data-join]");g&&(y.code==="name_taken"||y.code==="bad_name")&&(g.dataset.join="new",g.querySelector("span").textContent="Pick another name")}finally{m.disabled=!1}}}),e&&(e.innerHTML=Yy(i,{youId:r,title:a})),c(),u(),{reload:u,current:()=>o}}var Bn,iR,rR,Jy,sR,oR,Ky=lt(()=>{Lh();uf();za();qh();Bn=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),iR=[{id:"downtown",share:41},{id:"backstreets",share:27},{id:"overpass",share:16},{id:"tunnels",share:10},{id:"pass",share:5},{id:"openroad",share:1}];rR='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 15V1.5M3 2h9l-2 3.2L12 8.5H3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';Jy="swerved:ask-parent",sR=()=>{try{return localStorage.getItem(Jy)==="1"}catch{return!1}},oR=()=>{try{localStorage.setItem(Jy,"1")}catch{}}});function df(){try{let e=localStorage.getItem(Qy);return e==="yes"||e==="no"?e:null}catch{return null}}function ex(e){try{localStorage.setItem(Qy,e)}catch{}if(e==="no")for(let t of["__gads","__gpi","__eoi"])for(let i of["",`; domain=${location.hostname}`,`; domain=.${location.hostname}`])document.cookie=`${t}=; path=/; max-age=0${i}`}function tx(e){Ir=e?.supporter?null:e?.ads||null,Ir?.mode==="live"&&df()==="yes"&&sh()}function sh(){if(hf)return;hf=!0,window.adsbygoogle=window.adsbygoogle||[],window.adsbygoogle.requestNonPersonalizedAds=1;let e=document.createElement("script");e.async=!0,e.crossOrigin="anonymous",e.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${Ir.client}`,e.dataset.tagForChildDirectedTreatment="1",e.dataset.tagForUnderAgeOfConsent="1",e.dataset.adFrequencyHint="120s",e.onerror=()=>{hf="failed"},document.head.append(e),Ir.breaks&&ix({preloadAdBreaks:"on",sound:"off"})}function ax(){if(!Lr)return;Lr.className="",Lr.innerHTML="";let e=df();if(!Ir||e==="no")return;if(e===null){Lr.className="ad-ask",Lr.innerHTML=rx("here"),Lr.querySelectorAll("[data-choice]").forEach(i=>i.addEventListener("click",()=>{ex(i.dataset.choice),i.dataset.choice==="yes"&&Ir.mode==="live"&&sh(),ax(),zn(i.dataset.choice==="yes"?"Thanks. Ads are on.":"No ads, then.")}));return}if(Ir.mode==="live"&&!Ir.slot)return;if(Lr.className="ad-slot",Lr.setAttribute("role","complementary"),Lr.setAttribute("aria-label","Advertisement"),Ir.mode==="placeholder"){Lr.innerHTML='<span class="ad-slot__label">Ad</span><span class="ad-slot__empty">Empty for now. An ad goes here.</span>';return}sh(),Lr.innerHTML='<span class="ad-slot__label">Ad</span>';let t=document.createElement("ins");t.className="adsbygoogle",t.style.display="block",Object.assign(t.dataset,{adClient:Ir.client,adSlot:Ir.slot,adFormat:"horizontal",fullWidthResponsive:"false",tagForAgeTreatment:"1"}),Lr.append(t),ix({})}function cR(e,t){let i=document.createElement("dialog");return i.className="sheet",i.setAttribute("aria-label",t),i.innerHTML=`<div class="sheet__inner">${e}</div>`,i.addEventListener("close",()=>i.remove()),document.body.append(i),i.showModal(),i}function nx(){let e=df(),t=cR(`<div class="sheet__head"><h2>Ad choice</h2></div>${rx(`on ${wr.name}`)}
    <p class="ad-ask__now">${e==="yes"?"Right now: ads are on.":e==="no"?"Right now: no ads.":"You haven't chosen yet, so there are no ads."}</p>`,"Ad choice");t.querySelectorAll("[data-choice]").forEach(i=>i.addEventListener("click",()=>{ex(i.dataset.choice),i.dataset.choice==="yes"&&Ir?.mode==="live"&&sh(),ax(),t.close()})),t.addEventListener("click",i=>{i.target===t&&t.close()})}var Qy,Ir,Lr,hf,ix,rx,pf=lt(()=>{io();uf();Qy="ad-choice",Ir=null,Lr=null,hf=null;ix=e=>window.adsbygoogle.push(e),rx=e=>`<p class="ad-ask__q">Can we show an ad ${e}?</p>
  <p class="ad-ask__why">Ads help pay for the game. They aren't based on you. Google saves a cookie to count them.</p>
  <div class="ad-ask__acts">
    <button class="btn btn--quiet btn--small" type="button" data-choice="no"><span>No thanks</span></button>
    <button class="btn btn--quiet btn--small" type="button" data-choice="yes"><span>Yes, show ads</span></button>
  </div>`});function sx({tips:e=null,ads:t=null}={}){document.querySelectorAll("[data-tips]").forEach(i=>{i.hidden=!e,e&&(i.href=e)}),document.querySelectorAll("[data-ad-choice]").forEach(i=>{i.hidden=!t,i.onclick=nx})}var ox=lt(()=>{pf()});function cx(e,{path:t,length:i,step:r=3,left:a=()=>null,right:n=()=>null,lanes:s=-1,half:l=3.4,pillars:o=[],rail:c=uR}){let u=new Xi,h=Math.ceil(i/r),d=4,p=[],m=[],y=[];for(let b=0;b<=h;b++){let E=b/h*i,C=t(E);for(let P=0;P<=d;P++){let F=P/d*2-1;p.push(C.x+F*C.half,C.y,-E),m.push(F*l)}}for(let b=0;b<h;b++)for(let E=0;E<d;E++){let C=b*(d+1)+E,P=C+d+1;y.push(C,C+1,P,C+1,P+1,P)}let g=new Je;g.setAttribute("position",new we(p,3)),g.setAttribute("aX",new we(m,1)),g.setIndex(y);let v=new At(g,el(e.U,{uLanes:{value:s},uHalf:{value:l}}));v.frustumCulled=!1,v.renderOrder=2,u.add(v);let x=[],_=[],M=[],S=[],w=[],f=(b,E,C,P,F,I,D,H)=>{let W=x.length/3;for(let B of[b,E,C,P])x.push(...B),_.push(...F),M.push(I.r,I.g,I.b),S.push(D,H,0);w.push(W,W+1,W+2,W,W+2,W+3)};for(let[b,E]of[[-1,a],[1,n]])for(let C=0;C<h;C++){let P=C/h*i,F=(C+1)/h*i,I=E(P),D=E(F);if(I===null||D===null)continue;let H=t(P).y,W=t(F).y,B=(ie,Y,J,ye,Ee)=>[ie+b*ye,Y+Ee,-J];f(B(I,H,P,0,0),B(D,W,F,0,0),B(D,W,F,0,.82),B(I,H,P,0,.82),[-b,0,0],ff,0,.08),f(B(I,H,P,0,.82),B(D,W,F,0,.82),B(D,W,F,.34,.82),B(I,H,P,.34,.82),[0,1,0],ff,0,.1),f(B(I,H,P,.34,.82),B(D,W,F,.34,.82),B(D,W,F,.34,-1.3),B(I,H,P,.34,-1.3),[b,0,0],lx,0,0),f(B(I,H,P,-.02,.56),B(D,W,F,-.02,.56),B(D,W,F,-.02,.61),B(I,H,P,-.02,.61),[-b,0,0],c,4,0)}if(x.length){let b=new Je;b.setAttribute("position",new we(x,3)),b.setAttribute("normal",new we(_,3)),b.setAttribute("color",new we(M,3)),b.setAttribute("aMat",new we(S,3)),b.setIndex(w);let E=new At(b,Kr(e.U));E.material.side=Ci,E.frustumCulled=!1,E.renderOrder=3,u.add(E)}if(o.length){let b=new Wi;for(let C of o){let P=t(C);b.box(P.half*1.5,16,1.4,P.x,P.y-8.9,-C,{color:lx,gloss:0}),b.box(P.half*2,.8,1.8,P.x,P.y-.9,-C,{color:ff,gloss:0})}let E=new At(b.build(),Kr(e.U));E.frustumCulled=!1,E.renderOrder=3,u.add(E)}return u.visible=!1,e.scene.add(u),{group:u,path:t,length:i}}function ux(e,t){let i=e(t-1),r=e(t+1);return{yaw:-Math.atan2(r.x-i.x,2),climb:Math.atan2(r.y-i.y,2)}}var mf,ff,lx,uR,hx=lt(()=>{cr();rf();sf();mf=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},ff=new Q("#3b4056"),lx=new Q("#262a3c"),uR=new Q("#ffb347")});function vx(e,{sound:t}){let{car:i,cam:r,ask:a,verdict:n}=e,s=null;function l(d,p,m){let y=p-m,g=y<=1?e.cb?px:hR:y===2?px:dx;n.face.count(d,`#${p}`,g),e.tween(150,v=>{let x=1.16-.16*v;n.panel.scale.set(x,x,1)},e.ease.out)}async function o(d,p,m){let y=Math.max(p,m+1);n.hold=a.hold??e.signAt,a.hide(),n.place(i.z-n.hold);for(let g=10;g>=y;g--){let v=(10-g)/(9-m);l(d,g,m),t.climbTick(10-g,1+v*2.2),e.jolt(.04+v*.22),g>y&&await e.wait(fR[g])}}function c(){let d=y=>({x:0,y:.03+(y<sl?gx*mf((y-6)/(sl-6)):gx*(1-mf((y-sl)/(kn-sl-6)))),half:3.1}),p=y=>g=>d(g).y>.5?y*3.1:null;return cx(e,{path:d,length:kn,step:2,half:3.1,left:p(-1),right:p(1),rail:new e.THREE.Color(dR)})}async function u(d,{label:p,onTop:m}){s||=c();let{group:y,path:g}=s,v=i.z-12;y.position.set(mx,0,v),y.visible=!0,i.aim=mx,i.want=i.speed=pR,i.grip=5;let x=()=>Math.max(0,v-i.z);e.setJam(v-34,{rows:23});let _=a.hold??e.signAt;a.hide(),n.hold=_,n.place(i.z-_),n.g.children[0].visible=!1;let M=new e.THREE.Vector3,S=new e.THREE.Vector3,w=r.up,f=!r.hold,b={eye:M,aim:S,update(W=0){let B=x(),ie=r.back+.6,Y=Math.max(g(B).y,g(Math.max(0,B-ie)).y)+r.up;w+=(Y-w)*(W?1-Math.exp(-W*9):1);let J=Math.sin(Math.PI*Math.min(1,B/kn))**2;n.g.position.x=-4.6*J,M.set(r.x+4.2*J,w+1.4*J,i.z+ie),S.set(i.x-3*J,r.aimY+g(Math.min(kn,B+12)).y*.65+g(B).y*.35,i.z-r.ahead)}};b.update(),f&&(r.hold=b);let E=()=>{let W=x();if(W>=kn)return;let B=g(W),ie=W>1?ux(g,W):{climb:0};i.y=B.y,i.pitch=ie.climb,e.ground.y=B.y,e.ground.slope=Math.tan(ie.climb),n.g.position.y=g(Math.min(kn,W+_)).y*.8+B.y*.2};e.each.add(E);let C=Math.log10(d),P="",F=0,I=0,D=W=>{let B=p(W);B!==P&&(P=B,n.face.count("",B,W>100?fx:dx),t.climbTick(Math.min(16,I++*.6),.8+W/d))},H=W=>{let B=10**Math.max(0,Math.floor(Math.log10(W))-1);return Math.min(d,Math.round(W/B)*B)};D(10),await e.until(()=>{let W=Math.min(1,x()/(sl-8)),B=performance.now();return(W>=1||B-F>55)&&(F=B,D(W>=1?d:H(10**(1+(C-1)*Math.sin(W*Math.PI/2))))),W>=1}),m(),e.flash(.22),e.jolt(.35),e.sparks(46,i.x,i.y+1,i.z-3,{vz:-22,vy:5,spread:7,colors:[new e.THREE.Color(fx),new e.THREE.Color("#ffd257"),new e.THREE.Color("#ffffff")],size:.3,life:1.3}),e.slowMo(.45,700),await e.until(()=>x()>=kn-7),e.each.delete(E),Object.assign(e.ground,{y:0,slope:0}),i.y=0,i.pitch=0,f&&r.hold===b&&(r.hold=null),i.grip=3.2,e.jolt(.9),t.thud(!0);for(let W of[-.8,.8])e.sparks(20,i.x+W,.1,i.z+1,{vz:-18,spread:5});e.tween(420,W=>{i.heave=-.16*Math.sin(Math.PI*W)*(1-W)}).then(()=>{i.heave=0})}function h(){n.hide(),n.g.position.x=n.g.position.y=0,n.g.children[0].visible=!0,n.panel.scale.set(1,1,1),s&&(s.group.visible=!1)}return{climb:o,showPlace:l,oddsClimb:u,clear:h}}var dx,px,hR,fx,dR,mx,gx,sl,kn,pR,fR,yx=lt(()=>{Vs();hx();dx="#ffb52e",px="#ff8a2a",hR="#ff3a44",fx="#e0d6ff",dR="#7a5cff",mx=It[1],gx=17,sl=132,kn=214,pR=38,fR={10:190,9:210,8:250,7:320,6:420,5:560}});function vR(e){let{THREE:t}=e,i=new t.Group,r=new t.BufferGeometry,a=1.75,n=1.9,s=9;r.setAttribute("position",new t.Float32BufferAttribute([-a,.03,s,a,.03,s,-a,n,0,a,n,0,-a,0,0,a,0,0],3)),r.setIndex([0,1,2,1,3,2,0,2,4,1,5,3,2,3,4,3,5,4]);let l=document.createElement("canvas");l.width=128,l.height=512;let o=l.getContext("2d");o.fillStyle="#241d4a",o.fillRect(0,0,128,512),o.strokeStyle=gf,o.lineWidth=20,o.lineJoin="round";for(let h=40;h<540;h+=96)o.beginPath(),o.moveTo(18,h+40),o.lineTo(64,h),o.lineTo(110,h+40),o.stroke();o.fillStyle="#ffffff",o.fillRect(0,0,7,512),o.fillRect(121,0,7,512);let c=new t.CanvasTexture(l);r.setAttribute("uv",new t.Float32BufferAttribute([0,0,1,0,0,1,1,1,0,0,1,0],2));let u=new t.Mesh(r,new t.ShaderMaterial({uniforms:{uCam:e.U.uCam,uBend:e.U.uBend,uMap:{value:c}},side:t.DoubleSide,vertexShader:"uniform vec3 uCam; uniform vec2 uBend; varying vec2 vUv; void main() { vUv = uv; vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = max(0.0, uCam.z - p.z - 14.0); p.xy += uBend * d * d; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",fragmentShader:"uniform sampler2D uMap; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(uMap, vUv).rgb * 1.15, 1.0); }"}));return u.frustumCulled=!1,u.renderOrder=3,i.add(u),i.visible=!1,e.scene.add(i),{g:i,length:s,height:n}}function xx(e,{sound:t,scares:i=()=>!1}={}){let{car:r,cam:a,ask:n,verdict:s}=e,l=null,o=1,c=vx(e,{sound:t}),u={back:8.6,up:2.7,ahead:14,aimY:2.3,swing:0,zoom:1,roll:0,follow:.72};function h(M,{from:S=95,ms:w=800,to:f=e.signAt}={}){return n.face.sign(M),n.mat.uniforms.uShow.value=1,n.hold=S,e.tween(e.reduced?1:w,b=>{n.hold=S+(f-S)*b},e.ease.out)}function d(M){let S=null,w=()=>{let f=Math.floor(r.z/6.2);S!==null&&f!==S&&e.jolt(.1),S=f};e.each.add(w),M.then(()=>e.each.delete(w))}async function p(M,{cruise:S=26,onFate:w=()=>{},onRoute:f=()=>{}}={}){let b=M.result==="banned",E=b?"banned":M.road||"side";if(e.reduced)return v(M,E,w);let C=E!=="secret"&&M.reveal?.rank<=10?M.reveal.rank:0,P=M.reveal?.top.length||3,F=E==="secret"?Number(String(M.odds||"").replace(/^1 in |\D/g,"")):0;if(!C&&!F&&(n.hold=null),r.want=Math.max(S,30),r.speed=Math.max(r.speed,r.want*.8),t.thud(),e.move(a,{back:7.4,zoom:1.1,ahead:18},900,e.ease.out),F)return m(M,F,{cruise:S,onFate:w,onRoute:f});C&&await c.climb(M.answer||"",C,P);let I=C&&C<=P+1,D=r.z-r.want*(mR/1e3)-8;o=-o;let H=E==="side"?o>0?[It[1],It[2],It[3]]:[It[0],It[1],It[3]]:E==="close"?[-5.75,-2.4,2.4,5.75]:E==="alley"?[-4.75,-1.5,1.9,5.4]:It,W=I?11:E==="banned"?14:9;if(e.setJam(D,{lanes:I?It:H,rows:W,lorryAt:E==="secret"?null:[H.length-1,2]}),E==="secret"){l||=vR(e),l.g.position.set(It[1],0,D+1.5),l.g.visible=!0;for(let ye=e.jamCars.length-1;ye>=0;ye--)e.jamCars[ye].lane===1&&e.jamCars[ye].row===0&&e.jamCars.splice(ye,1);e.writeJam()}C||(s.face.matrix("?",{color:"#ffb52e",lines:1}),s.place(D-12)),setTimeout(()=>t.thud(),520),setTimeout(()=>t.thud(!0),1080),f({kind:E,at:D,x:{side:o>0?It[0]:It[2],close:0,alley:-7.25}[E]??It[1]});let B=D+(E==="secret"?15:E==="banned"?17:21);await e.until(()=>r.z<=B),w(),s.hold=null;let ie=M.answer||"";if(b&&C)return c.showPlace(ie,P,P),t.climbTick(8,3.2),e.wait(170).then(()=>s.face.sign(ie,{face:e.cb?"badcb":"bad",note:`#${M.rank} answer`,lines:1})),g(D);if(b)return s.face.sign(ie,{face:e.cb?"badcb":"bad",note:`#${M.rank} answer`,lines:1}),g(D);if(s.face.sign(ie,{face:"safe",note:{close:`Just outside top ${P}`,secret:"Secret road"}[E]||(C?`#${C}, est.`:"Safe"),lines:1,star:E==="close"||E==="secret"}),I){let ye=e.jamCars.map(Ee=>Ee.x);e.tween(340,Ee=>{e.jamCars.forEach((ee,se)=>{ee.x=ye[se]+(H[ee.lane]-It[ee.lane])*Ee}),e.writeJam()},e.ease.out)}let Y=D-W*6.1-4,J=e.until(()=>r.z<=Y);if(d(J),E==="secret")await y(D,Y);else{let ye=E==="side"?o>0?It[0]:It[2]:E==="close"?0:-7.25;if(r.grip=5.2,r.aim=ye,r.want=36,e.move(a,{zoom:1.2,back:6.6,up:2.2,follow:.95},420,e.ease.out),E!=="side"){let Ee=ee=>{if(Math.abs(r.x-ye)>.45||r.z>D)return;let se=Math.random()<ee*60?3:0;if(E==="close")for(let Ce of[-1,1])e.sparks(se,r.x+Ce,1.02,r.z-.5,{vz:-r.speed*.55,spread:2.2,colors:void 0,size:.16,life:.4});else e.sparks(se*2,r.x-.95,.7,r.z+.5,{vz:-r.speed*.5,spread:2.6,size:.18}),se&&e.jolt(.14)};e.each.add(Ee),J.then(()=>e.each.delete(Ee))}await J,r.aim=It[1],r.grip=3.2}r.want=S,e.move(a,u,1e3,e.ease.both),await e.wait(420),c.clear(),n.hide(),e.clearJam(),l&&(l.g.visible=!1)}async function m(M,S,{cruise:w,onFate:f,onRoute:b}){b({kind:"secret",at:r.z-60,x:It[1]}),await c.oddsClimb(S,{label:E=>`1 in ${E.toLocaleString("en-GB")}`,onTop:()=>{f(),s.face.sign(M.answer||"",{face:"safe",note:`Secret road, ${M.odds}${M.oddsReal?"":" (est.)"}`,lines:1,star:!0})}}),r.want=w,e.move(a,u,1e3,e.ease.both),await e.wait(520),c.clear(),n.hide(),e.clearJam()}async function y(M,S){let w=l.g.position.z;r.want=r.speed=34,r.aim=It[1],e.move(a,{back:9.5,zoom:1.15,up:2.4},500,e.ease.out),await e.until(()=>{let C=1-(r.z-w)/l.length;return C>0&&(r.y=Math.min(1,C)*l.height*.9,r.nose=.2*Math.min(1,C*2)),r.z<=w});let f=r.z,b=r.y,E=S-2;e.jolt(.5),e.flash(.12),e.sparks(26,r.x,1.6,r.z+2,{vz:-20,spread:5,colors:[new e.THREE.Color(gf),new e.THREE.Color("#ffffff")],life:1}),e.move(a,{up:1.5,back:10.5,swing:.32},700,e.ease.out).then(()=>e.move(a,{up:2.7,swing:0},700)),e.slowMo(.55,650),await e.until(()=>{let C=Math.min(1,(f-r.z)/(f-E));return r.y=b*(1-C)+Math.sin(Math.PI*C)*5.4,r.nose=.2-.42*C,r.tilt=Math.sin(C*Math.PI)*.1,Math.random()<.7&&e.sparks(1,r.x,r.y+.4,r.z+2.2,{vz:-14,vy:0,spread:1.4,colors:[new e.THREE.Color(gf),new e.THREE.Color(gR)],size:.3,life:.8}),C>=1}),r.y=0,r.nose=0,r.tilt=0,e.jolt(1),t.thud(!0);for(let C of[-.8,.8])e.sparks(22,r.x+C,.1,r.z+1,{vz:-18,spread:5});e.tween(420,C=>{r.heave=-.16*Math.sin(Math.PI*C)*(1-C)}).then(()=>{r.heave=0})}async function g(M){r.brake=1,r.want=9,r.grip=1.4,t.gridlock(),e.move(a,{back:6.4,up:1.9,zoom:1.02},260,e.ease.out);let S=I=>{if(r.turn+=I*.55,Math.random()<I*30)for(let D of[-.8,.8])e.smoke(1,r.x+D,.2,r.z+1.4,{vz:0,size:1.5,alpha:.35})};e.each.add(S),await e.until(()=>r.z<=M+2.35),e.each.delete(S);let w=e.jamCars.find(I=>I.lane===1&&I.row===0);r.free=!1,r.speed=0,r.want=0,r.brake=1,r.hazard=!0,r.wobble=0,e.jolt(2.6),e.flash(.9),t.crash();let f=r.z-2.1;e.sparks(90,r.x,.8,f,{vy:4,vz:3,spread:9,life:1.1,size:.26}),e.smoke(14,r.x,.9,f,{up:1.8,size:2.6,life:2.6,alpha:.4});for(let I=0;I<46;I++)e.toss({x:r.x+e.R(-.8,.8),y:e.R(.5,1.3),z:f,vx:e.R(-6,6),vy:e.R(2,8),vz:e.R(-2,8),sx:e.R(.05,.3),sy:e.R(.03,.1),sz:e.R(.05,.3),color:["#1b1e29","#9aa0ad","#ff2230","#cfe6ff"][I%4],life:5});e.slowMo(.22,900);let b=w?.z||0,E=r.x,C=r.turn,P=r.z;e.tween(620,I=>{w&&(w.z=b-1.5*I,w.turn=-.16*I,w.tip=-.12*Math.sin(Math.PI*I),e.writeJam()),r.z=P-1.1*I,r.x=E+.35*I,r.turn=C+.5*I,r.nose=-.16*Math.sin(Math.PI*I)*(1-I*.4),r.tilt=.06*I},e.ease.out),r.flicker=1,await e.move(a,{back:8.4,up:3.4,swing:.5,ahead:6,aimY:1.4},900,e.ease.out);let F=I=>{Math.random()<I*9&&e.smoke(1,r.x,1,r.z-1.9,{up:2.2,size:1.8,life:2.4,alpha:.35}),Math.random()<I*2.2&&e.sparks(9,r.x+e.R(-.6,.6),.9,r.z-2,{spread:3})};e.each.add(F),e.move(a,{back:17,up:11,swing:-.18,ahead:26,aimY:0,zoom:1.35},3600,e.ease.both),await e.wait(2300)}async function v(M,S,w){n.hide(),w();let f=S==="banned";e.setJam(r.z-(f?6:30),{lanes:f?It:[It[0],It[2],It[3]]}),r.want=r.speed=0,r.hazard=f,s.hold=30,s.face.sign(M.answer||"",{face:f?e.cb?"badcb":"bad":"safe",note:f?`#${M.rank} answer`:S==="secret"&&M.odds?`Secret road, ${M.odds}${M.oddsReal?"":" (est.)"}`:M.reveal?.rank>M.reveal?.top.length?`#${M.reveal.rank}, est.`:"Safe",lines:1}),await e.wait(1500),!f&&(s.hide(),e.clearJam())}async function x(){if(t.crash(),e.reduced)return;let M=r.x>0?1:-1,S=r.aim;r.aim=M*7.3,r.grip=7,await e.wait(260),e.jolt(.9),e.sparks(40,M*8.3,.7,r.z-1,{vx:-M*5,vz:-r.speed*.6,spread:4});for(let w=0;w<6;w++)e.toss({x:M*8,y:.8,z:r.z-1,vx:-M*e.R(1,5),vy:e.R(2,5),vz:-r.speed*e.R(.4,.8),sx:.2,sy:.05,sz:.14,color:"#3b4056",life:2.5});r.speed*=.72,r.tilt=-M*.07,r.vx=-M*7,r.aim=S,await e.tween(520,w=>{r.tilt=-M*.07*(1-w)}),r.grip=3.2}async function _(){n.hide(),r.want=0,r.flicker=1,r.hazard=!0,e.move(a,{back:7,up:1.8,swing:.55},1800),await e.tween(1500,M=>{r.headlights=1-.85*M})}return{askOnSign:h,meet:p,clip:x,rollOut:_,home:u}}var mR,gf,gR,_x=lt(()=>{Vs();yx();mR=1650,gf="#c9b8ff",gR="#ffd257"});var bx={};$s(bx,{playIntro:()=>yR});function yR(e,{sound:t,onTitle:i=()=>{}}){let{THREE:r,car:a,cam:n}=e,s=xx(e,{sound:t}),l=!1,o=new r.Vector3,c=new r.Vector3,u=.04,h=(x,_)=>{e.reduced||(o.x+=Math.sin(_*1.9)*u*x*3,o.y+=Math.sin(_*2.7+1)*u*x*3)};function d(x,_,M,S=e.ease.both){n.hold={eye:o,aim:c};let w=(b,E,C)=>b+(E-b)*C,f=b=>{o.set(..._[0].map((E,C)=>w(E,M[0][C],b))),c.set(..._[1].map((E,C)=>w(E,M[1][C],b)))};return e.reduced?(f(.75),e.wait(Math.min(x,1700))):(f(0),e.tween(x,f,S))}let p=()=>{if(l)throw new Error("stopped")},m=x=>{for(let _ of e.jamCars)_.z-=x*.9;e.writeJam()},y=()=>{e.verdict.hide(),e.verdict.g.position.y=0,e.verdict.g.children[0].visible=!0};async function g(){e.reset(),e.setFrame(0,0,1),e.setNight(0,!0),e.each.add(h),Object.assign(a,{speed:0,want:0,free:!1,headlights:0,x:It[1],aim:It[1]}),e.setJam(-9,{rows:18}),e.each.add(m),e.ask.face.sign(Mx),e.ask.place(-62),await d(3300,[[0,34,52],[0,10,-40]],[[0,7.2,-30],[0,7.4,-62]]),p(),await v(()=>{e.ask.hide(),u=.09});let x=0,_=12,M=e.tween(e.reduced?1:1500,F=>{let I=Math.ceil(F*_);I>x&&(x=I,e.tagJam(vf,{share:I/_}),t.climbTick(I),I===_&&t.thud(!0))},e.ease.line);await d(3e3,[[-7.7,2.5,4],[1.5,1.7,-16]],[[-7.7,2.1,-27],[2.2,1.7,-47]],e.ease.line),await M,p(),await v(()=>{e.setJam(-26,{rows:12}),e.tagJam(vf),e.each.delete(m),a.headlights=0,u=.05,n.zoom=.62}),e.wait(620).then(()=>{l||(a.headlights=1,e.flash(.12),t.press())}),await d(1900,[[2.6,.75,-9.4],[-1.75,1,0]],[[1.2,.85,-8],[-1.8,.95,0]]),p();let S=F=>e.verdict.face.matrix(yf.slice(0,F),{lines:1});await v(()=>{n.zoom=1,a.headlights=1,e.ask.face.sign(Mx),e.ask.place(-21),S(0),e.verdict.place(-20.6),e.verdict.g.position.y=-3.5,e.verdict.g.children[0].visible=!1,u=.03});let w=(async()=>{for(let F=1;F<=yf.length;F++){if(await e.wait(e.reduced?1:F===1?260:105),l)return;S(F),t.key()}})(),f=innerWidth<innerHeight?11:6.5;await d(2100,[[-.6,3,f],[-.2,4.4,-20]],[[-.4,3.3,f-2.2],[-.1,4.7,-20]],e.ease.out),await w,p(),t.submit(),await v(()=>{e.clearJam(),e.ask.hide(),y(),n.hold=null,Object.assign(n,{back:5.4,up:1.25,swing:.28,ahead:12,aimY:1.5,zoom:1.05}),a.free=!0,a.speed=8,a.want=30});let b=!1,E=innerWidth<innerHeight?10.4:8.6,C=()=>{if(e.reduced||l||a.y<1.2||b)return;b=!0;let F={eye:new r.Vector3,aim:new r.Vector3,t:0,update(I){F.t+=I;let D=-.35+F.t*1.15;F.eye.set(a.x+Math.cos(D)*E,a.y+2.4,a.z+Math.sin(D)*E),F.aim.set(a.x,a.y*.78+.2,a.z-.3),a.y<.1&&(n.hold=null)}};F.update(0),n.hold=F};e.each.add(C);let P=e.reduced?null:e.until(()=>e.jamCars.length>0).then(()=>{l||e.tagJam(vf)});await s.meet({result:"safe",road:"secret",answer:yf},{cruise:26,onFate:()=>t.secret()}),await P,p(),e.each.delete(C),n.hold=null,Object.assign(n,{back:7,up:1.6,swing:.1,ahead:14,aimY:3}),a.want=40,a.aim=-1.8,e.jolt(1.2),e.flash(.25),t.thud(!0),i(),e.move(n,{back:15,up:3.4,swing:0,aimY:4.6},2200,e.ease.out),await e.wait(e.reduced?1200:2300)}let v=async x=>{if(e.reduced){x();return}await e.cut(x)};return{done:g().catch(x=>{if(!l)throw x}),stop(){l=!0,y(),e.reset()}}}var Mx,vf,yf,wx=lt(()=>{Vs();_x();Mx="Name a pizza topping",vf="Pepperoni",yf="Pineapple"});function xf(e){try{return localStorage.getItem(e)}catch{return null}}function _R(e,t){try{localStorage.setItem(e,t)}catch{}}async function Ex(e,{hold:t=!1}={}){Mf();let i=document.activeElement,r=document.createElement("section");r.className="intro",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Intro"),r.innerHTML=`<div class="intro__title" aria-hidden="true"><img src="${wr.logo}" alt=""></div><button class="intro__skip" type="button">Skip</button>`,document.body.append(r),document.body.classList.add("is-intro");let{playIntro:a}=await Promise.resolve().then(()=>(wx(),bx));await new Promise(n=>{let s=a(e,{sound:_a,onTitle:()=>r.classList.add("is-title")}),l=()=>{removeEventListener("keydown",c,!0),n()},o=()=>{s.stop(),l()},c=u=>{u.key==="Escape"&&(u.preventDefault(),o()),u.key==="Tab"&&(u.preventDefault(),r.querySelector("button").focus())};addEventListener("keydown",c,!0),r.querySelector("button").addEventListener("click",o),r.tabIndex=-1,r.focus({preventScroll:!0}),s.done.then(l,l)}),r.classList.add("is-out"),document.body.classList.remove("is-intro"),t||document.body.classList.remove("is-waiting"),setTimeout(()=>r.remove(),420),i?.focus?.({preventScroll:!0})}var xR,_f,MR,Sx,Mf,Tx=lt(()=>{io();Al();xR="detour:v1",_f="detour:tour";MR=xf(xR)===null&&xf(_f)===null,Sx=()=>MR&&xf(_f)===null,Mf=()=>_R(_f,"watched")});var Ki,Qi,ga,ol,bf,oh=lt(()=>{Ki=`varying float vFogDepth;
uniform float uFogNear;
uniform float uFogFar;`,Qi="vFogDepth = -mvPosition.z;",ga=`
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;
varying float vFogDepth;
float fogAmount() { return smoothstep(uFogNear, uFogFar, vFogDepth); }
`,ol=`
float hash11(float n) { return fract(sin(n * 127.1) * 43758.5453123); }
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`,bf=`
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
`});function ER(e){let i=new Uint8Array(16384);for(let a=0;a<64;a++){let n=e.next(),s=e.next();for(let l=0;l<64;l++){let o=(a*64+l)*4;i[o]=Math.floor((e.next()*.6+n*.4)*255),i[o+1]=Math.floor(e.next()*255),i[o+2]=Math.floor((e.next()<.25?0:s<.3?.4:1)*255),i[o+3]=255}}let r=new Gi(i,64,64,Li);return r.magFilter=Vt,r.minFilter=Vt,r.wrapS=r.wrapT=Sn,r.generateMipmaps=!1,r.needsUpdate=!0,r}function TR(e,t,i,r,a,n=-24){e.push({x:t,z:i,R:r,H:a,base:n})}function Rx(e,t,i){let r=Math.hypot(t-e.x,i-e.z);return r>=e.R?-1/0:e.base+e.H*(1-r/e.R)}function AR(e){let t=[];TR(t,0,-1535,174,174,-.5);let i=[];for(let n=-1200;n>-2300;n-=6){let s=Ui(n);i.push({x:s.x,y:s.y,z:n,tunnel:n<=Ht.z0&&n>=Ht.z1})}let r=n=>{for(let s of i){let l=Rx(n,s.x,s.z);if(l!==-1/0){if(s.tunnel){if(l>s.y-3&&l<s.y+Ht.height+4)return!1}else if(l>s.y-5)return!1}}for(let s of t)if(Math.hypot(s.x-n.x,s.z-n.z)<(s.R+n.R)*.45)return!1;return!0},a=0;for(;t.length<26&&a++<900;){let n=e.range(-1480,-2160),l=(e.chance(.5)?-1:1)*e.range(70,520),o=e.range(90,230),c=o*e.range(.75,1.35),u={x:l,z:n,R:o,H:c,base:-30};r(u)&&t.push(u)}for(let n=0;n<34;n++){let s=e.range(400,-3600),o=(e.chance(.5)?-1:1)*e.range(900,1500),c=e.range(220,420);t.push({x:o,z:s,R:c,H:c*e.range(.5,.9),base:-40})}for(let n=0;n<10;n++){let s=e.range(-1400,1400);Math.abs(s)<160||t.push({x:s,z:e.range(-3e3,-3500),R:e.range(200,380),H:e.range(50,120),base:-10})}return t}function RR(e,t,i){let a=new Q("#121625"),n=new Q("#1a2032"),s=new Q("#3b4560"),l=i.next()*Math.PI*2,o=new R(t.x+i.range(-.12,.12)*t.R,t.base+t.H,t.z+i.range(-.12,.12)*t.R),c=[0,.36,.7],u=[1,.62,.3],h=c.map((m,y)=>{let g=[],v=t.x+(o.x-t.x)*m,x=t.z+(o.z-t.z)*m;for(let _=0;_<9;_++){let M=l+_/9*Math.PI*2+i.range(-.18,.18)+y*.3,S=t.R*u[y]*i.range(.78,1.15),w=t.base+t.H*(m+(y?i.range(-.07,.07):0));g.push(new R(v+Math.cos(M)*S,w,x+Math.sin(M)*S))}return g}),d=t.H>120;for(let m=0;m<h.length-1;m++){let y=h[m],g=h[m+1],v=m===0?a:n;for(let x=0;x<9;x++){let _=(x+1)%9;e.tri(y[x],g[x],g[_],v),e.tri(y[x],g[_],y[_],v)}}let p=h[h.length-1];for(let m=0;m<9;m++)e.tri(p[m],o,p[(m+1)%9],d?s:n)}function CR(e,t){let i=[],r={z:[],x:[]},a=new re(Ka[3][0].x,Ka[3][0].z),n=new re(Hn.x,Hn.z),s=(h,d)=>{let p=n.x-a.x,m=n.y-a.y,y=((h-a.x)*p+(d-a.y)*m)/(p*p+m*m);return y=Math.min(1,Math.max(0,y)),Math.hypot(h-(a.x+p*y),d-(a.y+m*y))},l=(h,d,p,m,y)=>{for(let g of[p,(p+m)/2,m]){let v=Ui(g),x=Us(g)+y;if(d>v.x-x&&h<v.x+x)return!1}return!0},o=(h,d)=>t.some(p=>Rx(p,h,d)>-4);function c(h){for(let d=h.z0;d>h.z1;d-=h.pitchZ){r.z.push({z:d,x0:h.x0,x1:h.x1,w:h.street,zone:h.zone});let p=d-h.street/2,m=d-h.pitchZ+h.street/2;for(let y=h.x0;y<h.x1;y+=h.pitchX){let g=y+h.street/2,v=y+h.pitchX-h.street/2,x=e.int(1,h.lotsX),_=e.int(1,h.lotsZ);for(let M=0;M<x;M++)for(let S=0;S<_;S++){if(!e.chance(h.density))continue;let w=g+(v-g)*M/x+.6,f=g+(v-g)*(M+1)/x-.6,b=p-(p-m)*S/_-.6,E=p-(p-m)*(S+1)/_+.6,C=(f-w)*e.range(.78,1),P=(b-E)*e.range(.78,1),F=(w+f)/2,I=(b+E)/2;if(C<3||P<3||!l(F-C/2,F+C/2,I+P/2,I-P/2,h.margin)||o(F,I)||h.keep&&!h.keep(F,I))continue;let D=h.height(F,I);s(F,I)<Math.max(C,P)/2+6&&(D=Math.min(D,3.5)),i.push({x:F,z:I,w:C,d:P,h:D,zone:h.zone,lit:h.lit(),tint:h.tint()})}}}}let u=(h,d)=>()=>new Q(h).lerp(new Q(d),e.next());c({zone:"downtown",z0:60,z1:-385,x0:-300,x1:300,pitchZ:46,pitchX:40,street:10,lotsX:2,lotsZ:2,density:.93,margin:4,height:(h,d)=>{let p=1-yr.smoothstep(Math.abs(h),30,260)*.7,m=26+Math.pow(e.next(),1.5)*120*p;return d>-12&&Math.abs(h)<70&&(m=Math.min(m,46)),m},lit:()=>e.range(.32,.6),tint:u("#141833","#20264d")}),c({zone:"backstreets",z0:-392,z1:-705,x0:-190,x1:260,pitchZ:30,pitchX:26,street:6,lotsX:3,lotsZ:2,density:.9,margin:2.5,height:()=>6+Math.pow(e.next(),1.3)*13,keep:(h,d)=>Math.hypot(h-Hn.x,d-Hn.z)>18,lit:()=>e.range(.18,.42),tint:u("#1f1728","#2b2036")}),c({zone:"overpass",z0:-712,z1:-1125,x0:-420,x1:440,pitchZ:44,pitchX:40,street:9,lotsX:2,lotsZ:2,density:.8,margin:6,height:(h,d)=>{let p=Ui(d),m=Math.abs(h-p.x),y=8+Math.pow(e.next(),1.6)*40;return m<60?Math.min(y,p.y-12>6?p.y-12:y):y},keep:(h,d)=>Math.abs(d+985)>14,lit:()=>e.range(.18,.4),tint:u("#141a33","#1d2446")}),c({zone:"tunnels",z0:-1132,z1:-1420,x0:-380,x1:380,pitchZ:50,pitchX:46,street:10,lotsX:2,lotsZ:1,density:.55,margin:14,height:()=>4+e.next()*8,lit:()=>e.range(.02,.12),tint:u("#1b1c2c","#262536")});for(let h of[-1,1])c({zone:"far",z0:100,z1:-1150,x0:h<0?-760:300,x1:h<0?-300:760,pitchZ:60,pitchX:60,street:14,lotsX:1,lotsZ:1,density:.6,margin:0,height:()=>20+Math.pow(e.next(),2)*90,lit:()=>e.range(.25,.45),tint:u("#171c3a","#20264c")});return{lots:i,streets:r}}function PR(e,t,i,r){let a=[];for(let p of e)p.zone!=="far"&&(t.chance(.45)&&p.w>7&&a.push({x:p.x+t.range(-.25,.25)*p.w,z:p.z+t.range(-.25,.25)*p.d,y:p.h,w:t.range(2,4.5),d:t.range(2,4.5),h:t.range(1.5,3.5),tint:p.tint.clone().multiplyScalar(.8),lit:0,roof:!0}),p.h>95&&t.chance(.5)&&a.push({x:p.x,z:p.z,y:p.h,w:.6,d:.6,h:t.range(10,22),tint:new Q("#2b3158"),lit:0,antenna:!0}));let n=[[78,-905,92,.4],[-60,-1010,80,2.2],[120,-760,70,1.4]],s=[];for(let[p,m,y,g]of n)s.push({x:p,z:m,h:y,rot:g});let l=e.map(p=>({...p,y:0})).concat(a),o=new or(1,1,1);o.translate(0,.5,0);let c=new Pn(o,null,l.length),u=new Float32Array(l.length*3),h=new Float32Array(l.length*4),d=new tt;return l.forEach((p,m)=>{d.makeScale(p.w,p.h,p.d),d.setPosition(p.x,p.y||0,p.z),c.setMatrixAt(m,d),u[m*3]=p.tint.r,u[m*3+1]=p.tint.g,u[m*3+2]=p.tint.b,h[m*4]=p.lit,h[m*4+1]=t.next(),h[m*4+2]=p.lit>0?1:0,h[m*4+3]=p.zone==="backstreets"?1:0}),o.setAttribute("aTint",new Tr(u,3)),o.setAttribute("aInfo",new Tr(h,4)),c.material=new Lt({uniforms:{...i,uWin:{value:r}},vertexShader:`
      attribute vec3 aTint;
      attribute vec4 aInfo;
      varying vec3 vTint;
      varying vec4 vInfo;
      varying vec2 vFace;
      varying vec3 vN;
      varying float vFaceW;
      varying float vH;
      ${Ki}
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
        ${Qi}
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
      ${ga}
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
      }`}),c.frustumCulled=!1,{mesh:c,cranes:s,count:l.length}}function LR(e,t){let i=[],r=[],a=[],n=[],s=[],l=0,o=(d,p,m,y,g)=>{for(let v=0;v<d.length;v++){let x=d[v],_=p[v],M=m[v],S=x.z<=Ht.z0+2&&x.z>=Ht.z1-2?1:0;if(i.push(x.x-_.x*M,x.y,x.z-_.z*M,x.x+_.x*M,x.y,x.z+_.z*M),r.push(-M,g[v],M,g[v]),a.push(y,y),n.push(S,S),v>0){let w=l+(v-1)*2;s.push(w,w+1,w+2,w+1,w+3,w+2)}}l+=d.length*2};{let d=[],p=[],m=[],y=[],v=0,x=null;for(let _=0;_<=900;_++){let M=_/900,S=_i.getPoint(M),w=_i.getTangent(M),f=new R(-w.z,0,w.x).normalize();x&&(v+=S.distanceTo(x)),x=S.clone(),d.push(S.clone().add(new R(0,.12,0))),p.push(f),m.push(Us(S.z)),y.push(v)}o(d,p,m,0,y)}for(let d of e.z){if(d.zone==="far"||d.zone==="tunnels")continue;let p=.06,m=new R(d.x0,p,d.z),y=new R(d.x1,p,d.z),g=new R(0,0,1);o([m,y],[g,g],[d.w/2-.5,d.w/2-.5],1,[0,d.x1-d.x0])}for(let d of e.x){let m=new R(d.x,.03,d.z0),y=new R(d.x,.03,d.z1),g=new R(1,0,0);o([m,y],[g,g],[d.w/2,d.w/2],1,[0,d.z0-d.z1])}let c=new Je;c.setAttribute("position",new we(i,3)),c.setAttribute("aUV",new we(r,2)),c.setAttribute("aKind",new we(a,1)),c.setAttribute("aTunnel",new we(n,1)),c.setIndex(s),c.computeBoundingSphere();let u=new Lt({uniforms:{...t},vertexShader:`
      attribute vec2 aUV;
      attribute float aKind;
      attribute float aTunnel;
      varying vec2 vUV;
      varying float vKind;
      varying float vTunnel;
      varying vec3 vWorld;
      ${Ki}
      void main() {
        vUV = aUV; vKind = aKind; vTunnel = aTunnel;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${Qi}
      }`,fragmentShader:`
      uniform vec3 uGlow;
      uniform float uLight;
      varying vec2 vUV;
      varying float vKind;
      varying float vTunnel;
      varying vec3 vWorld;
      ${ga}
      ${ol}
      ${bf}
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
      }`}),h=new At(c,u);return h.frustumCulled=!1,h}function IR(e){let t=new Fi(4400,4800,1,1);t.rotateX(-Math.PI/2),t.translate(0,0,-1500);let i=new Lt({uniforms:{...e},vertexShader:`
      varying vec3 vWorld;
      ${Ki}
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${Qi}
      }`,fragmentShader:`
      uniform vec3 uGround;
      uniform vec3 uGlow;
      varying vec3 vWorld;
      ${ga}
      void main() {
        if (abs(vWorld.x) < ${ur.half.toFixed(1)} && vWorld.z < ${ur.z0.toFixed(1)} && vWorld.z > ${(ur.z1-1).toFixed(1)}) discard;
        vec3 col = uGround;
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
        col += uGlow * fres * 0.25;
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`}),r=new At(t,i);return r.frustumCulled=!1,r}function NR(e,t,i){let r=new wf,a=new Q("#2a2f45"),n=new Q("#1c2034"),s=(u,h,d,p)=>{let m=Math.ceil(Math.abs(h-u)/1.6),y=null,g=null,v=null,x=null,_=1/0;for(let M=0;M<=m;M++){let S=u+(h-u)*(M/m),w=Jr(S),f=_i.getPoint(w),b=_i.getTangent(w),E=new R(-b.z,0,b.x).normalize(),C=Us(S)+.4,P=f.clone().addScaledVector(E,-C).add(new R(0,1.1,0)),F=f.clone().addScaledVector(E,C).add(new R(0,1.1,0)),I=P.clone().add(new R(0,-3.2,0)),D=F.clone().add(new R(0,-3.2,0));y&&f.y>p&&(r.quad(v,I,P,y,a,!1),r.quad(D,x,g,F,a,!1),r.quad(v,x,D,I,n,!1)),y=P,g=F,v=I,x=D,f.y>d+8&&Math.abs(_-S)>34&&(_=S,r.box(f.x,(f.y-2+d)/2,f.z,3.2,f.y-2-d,3.2,n))}};s(Zo.z0,Zo.z1,0,.5),s(Ht.z1-2,-2105,18,22);let l=ur.z0-ur.z1;for(let u of[-1,1])r.box(u*(ur.half+.5),-8,(ur.z0+ur.z1)/2,1,16.5,l,a);r.box(0,-1.4,ur.z1-.6,ur.half*2+2,3.2,1.2,a);let o=new Q("#3a4062");for(let u of i){r.box(u.x,u.h/2,u.z,1.8,u.h,1.8,o);let h=58,d=16,p=Math.cos(u.rot),m=-Math.sin(u.rot);r.box(u.x+p*(h/2-d/2),u.h+.8,u.z+m*(h/2-d/2),h+d,1.4,1.4,o,u.rot),r.box(u.x-p*(d-2),u.h-.6,u.z-m*(d-2),4,3,3,n,u.rot),r.box(u.x,u.h+3.5,u.z,1.2,5,1.2,o),u.tip=new R(u.x+p*(h-d/2),u.h+.2,u.z+m*(h-d/2)),u.top=new R(u.x,u.h+6.4,u.z)}{let u=Hn,h=Ka[3][0],d=Math.atan2(h.x-u.x,h.z-u.z);u.yaw=d;let p=Math.cos(d),m=-Math.sin(d),y=Math.sin(d),g=Math.cos(d),v=new Q("#2c3150");for(let x of[-.32,.32])r.box(u.x+p*u.w*x-y*.6,(u.y-u.h/2)/2,u.z+m*u.w*x-g*.6,1.1,u.y-u.h/2,1.1,v,d);r.box(u.x-y*.35,u.y,u.z-g*.35,u.w+1.2,u.h+1.2,.5,v,d),r.box(u.x+y*.9,u.y+u.h/2+.5,u.z+g*.9,u.w*.9,.3,1.6,v,d)}{let u=Ui(Ht.z1+4);r.box(u.x,u.y+Ht.height+1.4,u.z,Ht.half*2+3,3,3,a);for(let h of[-1,1])r.box(u.x+h*(Ht.half+.8),u.y+5,u.z,1.6,Ht.height+8,3,a)}for(let u of t)RR(r,u,e);let c=new At(r.geometry(),new xr({vertexColors:!0,fog:!0}));return c.frustumCulled=!1,c}function FR(e){let t=[[-Ht.half,-.6],[-Ht.half,7.6],[-5.8,Ht.height],[5.8,Ht.height],[Ht.half,7.6],[Ht.half,-.6]],i=0,r=[0];for(let h=1;h<t.length;h++)i+=Math.hypot(t[h][0]-t[h-1][0],t[h][1]-t[h-1][1]),r.push(i);let a=[],n=[],s=[],l=220;for(let h=0;h<=l;h++){let d=Ht.z0+(Ht.z1-Ht.z0)*(h/l),p=Jr(d),m=_i.getPoint(p),y=_i.getTangent(p),g=new R(-y.z,0,y.x).normalize();if(t.forEach(([v,x],_)=>{a.push(m.x+g.x*v,m.y+x,m.z+g.z*v),n.push(r[_]/i)}),h>0){let v=(h-1)*t.length,x=h*t.length;for(let _=0;_<t.length-1;_++)s.push(v+_,x+_,v+_+1,v+_+1,x+_,x+_+1)}}let o=new Je;o.setAttribute("position",new we(a,3)),o.setAttribute("aS",new we(n,1)),o.setIndex(s),o.computeBoundingSphere();let c=new Lt({uniforms:{...e},side:Ci,vertexShader:`
      attribute float aS;
      varying float vS;
      varying vec3 vWorld;
      ${Ki}
      void main() {
        vS = aS;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${Qi}
      }`,fragmentShader:`
      varying float vS;
      varying vec3 vWorld;
      ${ga}
      ${ol}
      ${bf}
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
      }`}),u=new At(o,c);return u.frustumCulled=!1,u}function UR(e){let t=new Fi(3600,900,1,1);t.rotateX(-Math.PI/2),t.translate(0,26,-1790);let i=new Lt({uniforms:{...e},transparent:!0,depthWrite:!0,vertexShader:`
      varying vec3 vWorld;
      ${Ki}
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${Qi}
      }`,fragmentShader:`
      uniform float uTime;
      uniform float uFlash;
      uniform vec3 uGlow;
      varying vec3 vWorld;
      ${ga}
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
      }`}),r=new At(t,i);return r.renderOrder=2,r.frustumCulled=!1,r}function DR(){let i=document.createElement("canvas");i.width=1024,i.height=360;let r=i.getContext("2d"),a=r.createLinearGradient(0,0,0,360);a.addColorStop(0,"#2b3266"),a.addColorStop(1,"#1d2350"),r.fillStyle=a,r.fillRect(0,0,1024,360),r.strokeStyle="rgba(238,240,246,0.85)",r.lineWidth=8,r.strokeRect(22,22,980,316),r.fillStyle="#EEF0F6",r.textBaseline="middle",r.font='800 82px Overpass, "Arial Black", Arial, sans-serif',r.fillText("Say what they said.",70,128),r.fillStyle="rgba(238,240,246,0.72)",r.font="700 58px Overpass, Arial, sans-serif",r.fillText("Not what everyone said.",70,236);let n=new Ln(i);n.anisotropy=4;let s=Hn,l=new At(new Fi(s.w,s.h),new xr({map:n,fog:!0}));return l.position.set(s.x,s.y,s.z),l.rotation.y=s.yaw,l}function OR(e,t){let i=[],r=(o,c,u,h)=>i.push({p:o,color:c,size:u,mode:h,seed:e.next()}),a=new Q("#cfd8ff"),n=new Q("#ffe2b0"),s=new Q("#e8ecff"),l=new Q("#ff9a4a");for(let o=50;o>-380;o-=26)for(let c of[-1,1])r(new R(c*12.5,9,o+(c>0?13:0)),a,1.2,0);for(let o=-415;o>-690;o-=15){let c=Ui(o),u=_i.getTangent(Jr(o)),h=new R(-u.z,0,u.x).normalize(),d=9;for(let p=0;p<=d;p++){let m=p/d*2-1,y=(1-m*m)*1.6;r(c.clone().addScaledVector(h,m*8.5).add(new R(0,8.4-y,0)),n,.75,1)}}{let o=Hn,c=Math.cos(o.yaw),u=-Math.sin(o.yaw),h=Math.sin(o.yaw),d=Math.cos(o.yaw);for(let p of[-.33,0,.33])r(new R(o.x+c*o.w*p+h*1.4,o.y+o.h/2+.6,o.z+u*o.w*p+d*1.4),n,1,0)}for(let o=Zo.z0-20;o>Zo.z1+10;o-=30){let c=Jr(o),u=_i.getPoint(c);if(u.y<6)continue;let h=_i.getTangent(c),d=new R(-h.z,0,h.x).normalize();for(let p of[-1,1])r(u.clone().addScaledVector(d,p*8).add(new R(0,7,0)),a,1.3,0)}for(let o of t)r(o.top,s,1.6,3),r(o.tip,s,1.1,3);for(let o=Math.ceil(-Ht.z0/12)*12;o<-Ht.z1;o+=12){let c=Ui(-o);r(c.add(new R(0,Ht.height-.5,0)),l,1.3,2)}for(let o=ur.z0;o>ur.z1;o-=22)for(let c of[-1,1])r(new R(c*(ur.half+1),1.2,o),l,.9,0);return i}function Cx(e){let t=fa(20261227),i=AR(t);Ax.length=0,Ax.push(...i);let{lots:r,streets:a}=CR(t,i),n=ER(t),s=PR(r,t,e,n),l=NR(t,i,s.cranes),o=LR(a,e),c=IR(e),u=FR(e),h=UR(e),d=DR(),p=OR(t,s.cranes);return{objects:[c,o,s.mesh,l,u,h,d],lights:p,streets:a,billboard:d,textures:[n,d.material.map],buildingCount:s.count}}var bR,wR,wf,SR,Ax,Hn,Px=lt(()=>{cr();Pr();Os();oh();Ko();bR=new R,wR=new R,wf=class{constructor(){this.pos=[],this.col=[]}tri(t,i,r,a,n=!0){let s=1;if(n){let l=bR.subVectors(i,t).cross(wR.subVectors(r,t)).normalize();s=.55+.45*Math.max(0,l.dot(SR))+.12*l.y}for(let l of[t,i,r])this.pos.push(l.x,l.y,l.z),this.col.push(a.r*s,a.g*s,a.b*s)}quad(t,i,r,a,n,s=!0){this.tri(t,i,r,n,s),this.tri(t,r,a,n,s)}box(t,i,r,a,n,s,l,o=0){let c=a/2,u=s/2,h=Math.cos(o),d=Math.sin(o),p=(v,x,_)=>new R(t+v*h+_*d,i+x,r-v*d+_*h),m=-n/2,y=n/2,g=[p(-c,m,-u),p(c,m,-u),p(c,m,u),p(-c,m,u),p(-c,y,-u),p(c,y,-u),p(c,y,u),p(-c,y,u)];this.quad(g[4],g[7],g[6],g[5],l),this.quad(g[3],g[2],g[6],g[7],l),this.quad(g[1],g[0],g[4],g[5],l),this.quad(g[2],g[1],g[5],g[6],l),this.quad(g[0],g[3],g[7],g[4],l)}geometry(){let t=new Je;return t.setAttribute("position",new we(this.pos,3)),t.setAttribute("color",new we(this.col,3)),t.computeBoundingSphere(),t}},SR=new R(.45,.75,.35).normalize();Ax=[];Hn={x:62,y:17,z:-556,w:30,h:10.5}});function zR(e){let t=new Float32Array(Vn*e.length*4),i=new R;e.forEach((a,n)=>{for(let s=0;s<Vn;s++){a.getPointAt(s/(Vn-1),i);let l=(n*Vn+s)*4;t[l]=i.x,t[l+1]=i.y,t[l+2]=i.z,t[l+3]=1}});let r=new Gi(t,Vn,e.length,Li,Pi);return r.magFilter=r.minFilter=Vt,r.generateMipmaps=!1,r.needsUpdate=!0,r}function Sf(e,t,{seed:i=7,jam:r=0,mirror:a=!1}={}){let n=fa(i),s=e.map(x=>x.curve),l=zR(s),o=[];e.forEach((x,_)=>{let M=x.curve.getLength();for(let S of x.lanes){let w=S.cars;for(let f=0;f<w;f++){let b=(f+(S.jitter??.35)*(n.next()-.5))/w*(S.span??1);o.push({row:_,t0:b,speed:S.speed/M,offset:S.offset,kind:S.kind,pair:S.pair??.7,seed:n.next(),size:S.size??1,train:S.train?1:0})}}});for(let x=o.length-1;x>0;x--){let _=Math.floor(n.next()*(x+1));[o[x],o[_]]=[o[_],o[x]]}let c=[];for(let x of o)x.pair>0?(c.push({...x,lat:-x.pair/2}),c.push({...x,lat:x.pair/2})):c.push({...x,lat:0});let u=c.length,h=new Float32Array(u*3),d=new Float32Array(u*4),p=new Float32Array(u*4);c.forEach((x,_)=>{d.set([x.row,x.t0,x.speed,x.offset+x.lat],_*4),p.set([x.kind,x.seed,x.size,x.train],_*4)});let m=new Je;m.setAttribute("position",new pt(h,3)),m.setAttribute("aA",new pt(d,4)),m.setAttribute("aB",new pt(p,4)),m.boundingSphere=new ti(new R,1e5);let y=x=>new Lt({uniforms:{...t,uCurves:{value:l},uJam:{value:r},uMirror:{value:x?1:0}},transparent:!0,depthWrite:!1,blending:sr,vertexShader:`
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
      ${Ki}
      vec3 curveAt(float row, float t) {
        float x = clamp(t, 0.0, 1.0) * ${(Vn-1).toFixed(1)};
        float i0 = floor(x);
        float f = x - i0;
        vec3 a = texelFetch(uCurves, ivec2(int(i0), int(row)), 0).xyz;
        vec3 b = texelFetch(uCurves, ivec2(int(min(i0 + 1.0, ${(Vn-1).toFixed(1)})), int(row)), 0).xyz;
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
        ${Qi}
        float fog = smoothstep(uFogNear, uFogFar * 1.1, vFogDepth);
        float ends = smoothstep(0.0, 0.03, t) * (1.0 - smoothstep(0.97, 1.0, t));
        vAlpha = (1.0 - fog) * ends * min(1.0, px / 1.6) * uDimLights * (uMirror > 0.5 ? 0.28 : 1.0);
        vAlpha *= aB.x < 0.5 ? 1.0 + uFloodOn * 0.6 : 1.0 - uFloodOn * 0.5;
      }`,fragmentShader:Lx}),g=new Rr(m,y(!1));g.frustumCulled=!1,g.renderOrder=5;let v={points:g,mirror:null,count:u,textures:[l]};return a&&(v.mirror=new Rr(m,y(!0)),v.mirror.frustumCulled=!1,v.mirror.renderOrder=4),v.setFraction=x=>{let _=Math.max(2,Math.floor(u*x/2)*2);m.setDrawRange(0,_)},v}function Ix(e,t){let i=e.length,r=new Float32Array(i*3),a=new Float32Array(i*3),n=new Float32Array(i*3);e.forEach((c,u)=>{r.set([c.p.x,c.p.y,c.p.z],u*3),a.set([c.color.r,c.color.g,c.color.b],u*3),n.set([c.size,c.mode,c.seed],u*3)});let s=new Je;s.setAttribute("position",new pt(r,3)),s.setAttribute("aColor",new pt(a,3)),s.setAttribute("aInfo",new pt(n,3)),s.computeBoundingSphere();let l=new Lt({uniforms:{...t},transparent:!0,depthWrite:!1,blending:sr,vertexShader:`
      attribute vec3 aColor;
      attribute vec3 aInfo;
      uniform float uTime;
      uniform float uPointSize;
      uniform float uPixelScale;
      uniform float uDimLights;
      varying vec3 vColor;
      varying float vAlpha;
      ${Ki}
      ${ol}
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
        ${Qi}
        float fog = smoothstep(uFogNear, uFogFar * 1.1, vFogDepth);
        vAlpha = k * (1.0 - fog) * min(1.0, px / 1.4) * uDimLights;
      }`,fragmentShader:Lx}),o=new Rr(s,l);return o.frustumCulled=!1,o.renderOrder=5,o}var Vn,Lx,Nx=lt(()=>{cr();Pr();oh();Os();Vn=256,Lx=`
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
  }`});function ch(e,t,i=8){let r=[];for(let a=e;a>=t;a-=i)r.push(_i.getPoint(Jr(a)));return new Xr(r,!1,"centripetal")}function Fx(){let e=ch(120,-392,8),t=[];for(let i of[1.8,5.4,9])t.push({offset:i,speed:1.4+i*.05,kind:0,cars:84,pair:.72,jitter:.25});for(let i of[-1.8,-5.4,-9])t.push({offset:i,speed:-(7+Math.abs(i)*.4),kind:1,cars:26,pair:.72,jitter:.6});return[{curve:e,lanes:t}]}function Ux(e){let t=[];return e.z.filter(r=>r.zone==="downtown").forEach((r,a)=>{t.push({curve:lh(new R(r.x0,.06,r.z),new R(r.x1,.06,r.z)),lanes:[{offset:1.6,speed:7+a%3,kind:0,cars:10,pair:0,size:.9},{offset:-1.6,speed:-(8+a%2),kind:1,cars:8,pair:0,size:.9}]})}),e.z.filter(r=>r.zone==="backstreets").forEach((r,a)=>{a%2||t.push({curve:lh(new R(r.x0,.06,r.z),new R(r.x1,.06,r.z)),lanes:[{offset:1.2,speed:5,kind:0,cars:4,pair:0,size:.8},{offset:-1.2,speed:-5,kind:1,cars:3,pair:0,size:.8}]})}),t.push({curve:ch(-392,-1138,8),lanes:[{offset:1.8,speed:11,kind:0,cars:20,pair:.72},{offset:5.2,speed:13,kind:0,cars:12,pair:.72},{offset:-1.8,speed:-12,kind:1,cars:12,pair:.72},{offset:-5.2,speed:-14,kind:1,cars:8,pair:.72}]}),e.z.filter(r=>r.zone==="overpass").forEach((r,a)=>{t.push({curve:lh(new R(r.x0,.06,r.z),new R(r.x1,.06,r.z)),lanes:[{offset:1.6,speed:9+a%3,kind:0,cars:8,pair:0},{offset:-1.6,speed:-10,kind:1,cars:6,pair:0}]})}),t.push({curve:lh(new R(-760,.2,-985),new R(760,.2,-985)),lanes:[{offset:0,speed:34,kind:2,cars:46,pair:0,jitter:0,span:.05,size:.8,train:!0}]}),t.push({curve:ch(Ht.z0+10,Ht.z1-10,6),lanes:[{offset:1.8,speed:14,kind:0,cars:16,pair:.72},{offset:5.2,speed:16,kind:0,cars:10,pair:.72},{offset:-1.8,speed:-16,kind:1,cars:10,pair:.72},{offset:-5.2,speed:-18,kind:1,cars:7,pair:.72}]}),t.push({curve:ch(-1650,-2110,8),lanes:[{offset:1.8,speed:12,kind:0,cars:4,pair:.72},{offset:-1.8,speed:-14,kind:1,cars:3,pair:.72}]}),t}var lh,Dx=lt(()=>{cr();Pr();Ko();lh=(e,t)=>new Ou(e,t)});function Hx(e){let t=zx+1,i=new Float32Array(t*3),r=new Float32Array(t*2);for(let ne=0;ne<t;ne++){let xe=ne/zx;r[ne*2]=ne===0?3.4:1.25*(1-xe*.75),r[ne*2+1]=ne===0?1:.55*Math.pow(1-xe,1.4)}let a=new Je,n=new pt(i,3);n.setUsage(qo),a.setAttribute("position",n),a.setAttribute("aInfo",new pt(r,2)),a.boundingSphere=new ti(new R,1e5);let s={uColor:{value:Ef.clone()},uBoost:{value:1}},l=new Lt({uniforms:{...e,...s},transparent:!0,depthWrite:!1,depthTest:!0,blending:sr,vertexShader:`
      attribute vec2 aInfo;
      uniform float uPixelScale;
      uniform float uBoost;
      varying float vAlpha;
      varying float vHead;
      ${Ki}
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float px = aInfo.x * (aInfo.y > 0.99 ? uBoost : 1.0) * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, aInfo.y > 0.99 ? 7.0 : 2.0, 96.0);
        vHead = aInfo.y > 0.99 ? 1.0 : 0.0;
        vAlpha = aInfo.y;
        ${Qi}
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
      }`}),o=new Rr(a,l);o.frustumCulled=!1,o.renderOrder=8;let c=new Fi(1,1,1,1);c.rotateX(-Math.PI/2),c.translate(0,0,-.5);let u=new Lt({uniforms:{...e,...s},transparent:!0,depthWrite:!1,blending:sr,vertexShader:`
      varying vec2 vUv;
      ${Ki}
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${Qi}
      }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uBoost;
      varying vec2 vUv;
      ${ga}
      void main() {
        float along = vUv.y;               // 0 at the car, 1 far ahead
        float w = mix(0.18, 0.5, along);
        float x = abs(vUv.x - 0.5);
        float cone = 1.0 - smoothstep(w * 0.55, w, x);
        float fall = pow(1.0 - along, 1.6) * smoothstep(0.0, 0.08, along);
        float a = cone * fall * 0.32 * min(uBoost, 1.6);
        a *= 1.0 - fogAmount();
        gl_FragColor = vec4(uColor * a, 1.0);
      }`}),h=new At(c,u);h.frustumCulled=!1,h.renderOrder=6,h.matrixAutoUpdate=!1;let d=ll*an*2,p=new Float32Array(d*3),m=new Float32Array(d*2),y=[];for(let ne=0;ne<ll;ne++)for(let xe=0;xe<an-1;xe++){let Te=(ne*an+xe)*2;y.push(Te,Te+1,Te+2,Te+1,Te+3,Te+2)}let g=new Je,v=new pt(p,3),x=new pt(m,2),_=new pt(new Float32Array(d),1);g.setAttribute("position",v),g.setAttribute("aUV",x),g.setAttribute("aKind",_),g.setIndex(y),g.setDrawRange(0,0),g.boundingSphere=new ti(new R,1e5);let M={uTip:{value:0},uRibbonGlow:{value:1},uAmber:{value:Ef.clone()},uSkyway:{value:Ox.clone()}},S=new Lt({uniforms:{...e,...M},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:`
      attribute vec2 aUV;
      attribute float aKind;
      varying vec2 vUV;
      varying float vKind;
      ${Ki}
      void main() {
        vUV = aUV;
        vKind = aKind;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${Qi}
      }`,fragmentShader:`
      uniform vec3 uAmber;
      uniform vec3 uSkyway;
      uniform float uTip;
      uniform float uRibbonGlow;
      uniform float uTime;
      varying vec2 vUV;
      varying float vKind;
      ${ga}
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
      }`}),w=new At(g,S);w.frustumCulled=!1,w.renderOrder=6;let f=document.createElement("canvas");f.width=f.height=128;let b=f.getContext("2d");b.fillStyle="#191B24",Bx(b,10,10,108,108,16),b.fill(),b.lineWidth=9,b.strokeStyle="#F2C94C",Bx(b,10,10,108,108,16),b.stroke(),b.fillStyle="#EEF0F6",b.fillRect(56,44,16,52),b.fillRect(34,32,60,15);let E=new Ln(f),C=new Fu(new $o({map:E,transparent:!0,depthTest:!1,fog:!1,opacity:0}));C.renderOrder=10,C.scale.setScalar(.001),C.visible=!1;let P=fa(911),F=440,I=new Float32Array(F*3),D=new Float32Array(F*3),H=new Float32Array(F);for(let ne=0;ne<F;ne+=2){let xe,Te;do xe=P.int(-4,4)*3.4+P.range(-.4,.4),Te=P.range(-34,40);while(Math.abs(xe)<2.6&&Math.abs(Te)<5);let He=Te>=0?1:-1,We=Te+He*P.range(60,160),it=xe*P.range(1.5,4),ct=P.next();for(let mt of[-.35,.35]){let O=ne+(mt>0?1:0);I.set([it+mt,.85,We],O*3),D.set([xe+mt,.85,Te],O*3),H[O]=ct}}let W=new Je;W.setAttribute("position",new pt(D,3)),W.setAttribute("aStart",new pt(I,3)),W.setAttribute("aSeed",new pt(H,1)),W.boundingSphere=new ti(new R,1e5);let B={uCenter:{value:new R},uFwd:{value:new R(0,0,-1)},uSide:{value:new R(1,0,0)},uFloodAmt:{value:0}},ie=new Lt({uniforms:{...e,...B},transparent:!0,depthWrite:!1,blending:sr,vertexShader:`
      attribute vec3 aStart;
      attribute float aSeed;
      uniform vec3 uCenter, uFwd, uSide;
      uniform float uFloodAmt;
      uniform float uPointSize, uPixelScale;
      uniform vec3 uRed;
      varying vec3 vColor;
      varying float vAlpha;
      ${Ki}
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
        ${Qi}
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
      }`}),Y=new Rr(W,ie);Y.frustumCulled=!1,Y.renderOrder=7,Y.visible=!1;let J=new Je,ye=new pt(new Float32Array(Gs*3),3),Ee=new pt(new Float32Array(Gs*3),3),ee=new pt(new Float32Array(Gs*3),3);J.setAttribute("position",ye),J.setAttribute("aVel",Ee),J.setAttribute("aInfo",ee),J.boundingSphere=new ti(new R,1e5);let se={uBurst:{value:-1},uSparkColor:{value:Ox.clone()}},Ce=new Lt({uniforms:{uPixelScale:e.uPixelScale,...se},transparent:!0,depthWrite:!1,blending:sr,vertexShader:`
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
      }`}),Ie=new Float32Array(Ws*4*3),Ke=new Float32Array(Ws*4*2),j=[];for(let ne=0;ne<Ws;ne++){let xe=ne*4;j.push(xe,xe+1,xe+2,xe+1,xe+3,xe+2)}let qe=new Je,ft=new pt(Ie,3),Ge=new pt(Ke,2);qe.setAttribute("position",ft),qe.setAttribute("aInfo",Ge),qe.setIndex(j),qe.setDrawRange(0,0),qe.boundingSphere=new ti(new R,1e5);let Rt=new Lt({uniforms:{...e,...M},transparent:!0,depthWrite:!1,blending:sr,side:Ci,vertexShader:`
      attribute vec2 aInfo;
      varying vec2 vInfo;
      ${Ki}
      void main() {
        vInfo = aInfo;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${Qi}
      }`,fragmentShader:`
      uniform vec3 uSkyway;
      uniform float uTip;
      uniform float uTime;
      varying vec2 vInfo;
      ${ga}
      void main() {
        float grown = clamp((uTip - vInfo.y) / 14.0, 0.0, 1.0);   // drops from the deck as the head passes
        if (vInfo.x < 1.0 - grown) discard;
        float h = vInfo.x;
        float a = (0.06 + 0.5 * h * h) * (0.85 + 0.15 * sin(uTime * 3.0 + vInfo.y));
        a *= (1.0 - 0.6 * fogAmount()) * smoothstep(12.0, 40.0, vFogDepth);   // no glaring bar right at the lens
        gl_FragColor = vec4(mix(uSkyway, vec3(1.0), 0.25 * h) * a, 1.0);
      }`}),pe=new At(qe,Rt);pe.frustumCulled=!1,pe.renderOrder=5,pe.visible=!1;let ve=new Rr(J,Ce);return ve.frustumCulled=!1,ve.renderOrder=9,ve.visible=!1,{head:o,beam:h,ribbon:w,sign:C,flood:Y,sparks:ve,pylons:pe,amber:Ef,headUniforms:s,ribbonUniforms:M,floodUniforms:B,sparkUniforms:se,posAttr:n,rPosAttr:v,rUVAttr:x,rKindAttr:_,rGeo:g,sPosAttr:ye,sVelAttr:Ee,sInfoAttr:ee,yGeo:qe,yPosAttr:ft,yInfoAttr:Ge,textures:[E]}}function Bx(e,t,i,r,a,n){e.beginPath(),e.moveTo(t+n,i),e.arcTo(t+r,i,t+r,i+a,n),e.arcTo(t+r,i+a,t,i+a,n),e.arcTo(t,i+a,t,i,n),e.arcTo(t,i,t+r,i,n),e.closePath()}var Ef,Ox,kx,Gs,Ws,zx,ll,an,Vx=lt(()=>{cr();Pr();oh();Os();Ef=new Q("#F5B83D"),Ox=new Q("#C9B8FF"),kx={side:0,close:1,alley:2,secret:3},Gs=240,Ws=48,zx=14,ll=12,an=48});function Gx(e){let t=new Yr(2600,32,16),i={uSkyTop:{value:new Q},uSkyMid:{value:new Q},uHorizon:{value:new Q},uStars:{value:0},uSun:{value:0}},r=new Lt({uniforms:{...e,...i},side:xi,depthWrite:!1,depthTest:!1,vertexShader:`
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
      }`}),a=new At(t,r);return a.frustumCulled=!1,a.renderOrder=-10,{mesh:a,uniforms:i}}function Wx(){let e={uRedAmt:{value:0},uDimAmt:{value:0},uFade:{value:0},uWhiteAmt:{value:0},uWhiteColor:{value:new Q(1,.93,.8)},uRedColor:{value:new Q("#E5323F")},uAspect:{value:1}},t=new Lt({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),i=new At(new Fi(1,1),t);return i.frustumCulled=!1,i.renderOrder=100,{mesh:i,uniforms:e}}var jx=lt(()=>{cr();Pr()});var Yx={};$s(Yx,{createWorld:()=>VR});function HR(){let e=typeof navigator<"u"?navigator:{},t=e.hardwareConcurrency||4,i=e.deviceMemory||4,r=typeof screen<"u"&&Math.min(screen.width,screen.height)||800,a=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,n=r<560||a;return{tier:t<=4||i<=3||n&&t<=6?"low":"high",small:n}}async function VR(e,{mode:t="home",reducedMotion:i=!1,tier:r}={}){if(!e)return null;let a=HR(),n=r||a.tier,s=typeof devicePixelRatio=="number"&&devicePixelRatio||1,l=a.small?1.5:2,o=Math.min(s,l),c;try{c=new Jo({canvas:e,antialias:o<1.5&&n==="high",powerPreference:"high-performance",alpha:!1,stencil:!1})}catch{return null}if(!c.capabilities||!c.getContext())return null;c.outputColorSpace=Na,c.setPixelRatio(o);let u={uTime:{value:0},uFogColor:{value:new Q},uFogNear:{value:50},uFogFar:{value:500},uLight:{value:1},uGlow:{value:new Q},uGround:{value:new Q},uFlash:{value:0},uPointer:{value:new R(0,-999,0)},uPointerOn:{value:0},uPointSize:{value:1.3},uPixelScale:{value:800},uRed:{value:qx.clone()},uWhite:{value:new Q("#EEF0F6")},uDimLights:{value:1},uFlood:{value:new R},uFloodOn:{value:0}},h=new As;h.fog=new Iu(0,50,500);let d=new gi(50,1,.8,4e3),p=Cx(u);p.objects.forEach(U=>h.add(U)),t==="home"&&(p.billboard.visible=!1);let m=Ix(p.lights,u);h.add(m);let y=Sf(Fx(),u,{seed:11,jam:1,mirror:!0}),g=Sf(Ux(p.streets),u,{seed:23});h.add(y.points,y.mirror,g.points);let v=Gx(u);h.add(v.mesh);let x=Wx();h.add(x.mesh);let _=Hx(u);h.add(_.head,_.beam,_.ribbon,_.sign,_.flood,_.sparks,_.pylons);let M=n==="low"?.65:1,S=1,w=()=>{y.setFraction(M),g.setFraction(M)};w();let f={mode:t,target:0,camP:0,playerP:0,shownStop:0,pointerNdc:null,pointerOn:0,pointerHit:new R,parallax:new re,parTarget:new re,dim:0,dimTarget:0,escape:0,rise:0,red:0,flood:0,brake:0,sideCurve:null,sideT:0,segments:0,ribbonV:0,paused:!1,disposed:!1,lost:!1,flashAt:3,flashT:-1,driving:0,fovKick:0,baseFov:50,burst:-1,pylons:0},b=[],E=Ds(),C=new R,P=new R,F=new R,I=new R,D=new R(0,0,-1),H=[],W=new Xp,B=new Hr(new R(0,1,0),0),ie={calls:0,triangles:0,points:0},Y=U=>{H.length=0;for(let G=0;G<=16;G+=.5)H.push(Ui(U+G).add(new R(0,.9,0)))};Y(Ju[0]);let J=0,ye=!1,Ee=0,ee=0,se=0,Ce=!0;function Ie(U,G,K=kR){return new Promise(le=>{b.push({t:0,duration:Math.max(1,U),fn:G,ease:K,resolve:le}),fe()})}let Ke=U=>Ie(U,()=>{},G=>G);function j(U){for(let G=b.length-1;G>=0;G--){let K=b[G];K.t+=U*1e3;let le=cl(K.t/K.duration);K.fn(K.ease(le),le),le>=1&&(b.splice(G,1),K.resolve())}}async function qe(U){let G=x.uniforms.uFade.value;await Ie(140,K=>{x.uniforms.uFade.value=G+(1-G)*K}),U(),await Ie(220,K=>{x.uniforms.uFade.value=1-K})}function ft(U,G,K){let le=Jr(U);return _i.getPoint(le,G),_i.getTangent(le,K),G}function Ge(U,G){let K=Jr(U),le=_i.getPoint(K),ae=_i.getTangent(K).setY(0).normalize();return le.add(new R(-ae.z,0,ae.x).multiplyScalar(G))}function Rt(U,G,K,le="side"){let ae=Ua(U),De=Ua(G),Pe=Ui(ae),st=Ui(De),St=(ae+De)/2,Bt=St<Ht.z0+20&&St>Ht.z1-20;if(le==="close"){let Ut=[Pe.clone()],Ri=[.025,.05,.09,.16,.3,.45,.6,.75,.86,.91,.95,.975],Ii=[.25,.65,1,1,1,1,1,1,1,1,.55,.2];return Ri.forEach((Di,di)=>{let hr=ae+(De-ae)*Di,va=Bt?6.6:Us(hr)+1.7;Ut.push(Ge(hr,va*Ii[di]))}),Ut.push(st.clone()),new Xr(Ut,!1,"centripetal")}let kt=C.subVectors(st,Pe).setY(0).normalize().clone(),$e=new R(-kt.z,0,kt.x).multiplyScalar(K),nt=Pe.distanceTo(st),Et=Pe.y>5||st.y>5,yt=Bt?4.2:Math.min(Et?12:20,nt*.16),Ft=Ut=>new R().lerpVectors(Pe,st,Ut),_t;if(le==="alley"){let Ut=Bt?4.2:yt*1.05,Ri=Bt?1.6:Ut*.42;_t=[Pe.clone(),Ft(.04).addScaledVector($e,Ut*.2),Ft(.11).addScaledVector($e,Ut*.8)],[.2,.31,.42,.53,.64,.75,.84].forEach((Di,di)=>_t.push(Ft(Di).addScaledVector($e,Ut+(di%2?-Ri:Ri)))),_t.push(Ft(.92).addScaledVector($e,Ut*.7),Ft(.97).addScaledVector($e,Ut*.15),st.clone());for(let Di of _t)Di.y=Ui(Di.z).y}else if(le==="secret"){let Ut=Bt?5.5:Math.min(30,Math.max(18,nt*.11)),Ri=Bt?3.5:yt*.7,Ii=(di,hr,va)=>{let Gt=cl((va-di)/(hr-di));return Gt*Gt*(3-2*Gt)};_t=[0,.03,.08,.15,.24,.34,.45,.56,.66,.75,.83,.9,.95,.98,1].map(di=>{let hr=di===0?Pe.clone():di===1?st.clone():Ft(di).addScaledVector($e,Ri*Math.sin(Math.PI*di));return hr.y=Ui(hr.z).y+Ut*Ii(0,.2,di)*(1-Ii(.32,1,di)),hr})}else{_t=[Pe.clone(),Ft(.04).addScaledVector($e,yt*.15),Ft(.12).addScaledVector($e,yt*.85),Ft(.5).addScaledVector($e,yt),Ft(.88).addScaledVector($e,yt*.85),Ft(.96).addScaledVector($e,yt*.15),st.clone()];for(let Ut of _t)Ut.y=Ui(Ut.z).y}return new Xr(_t,!1,"centripetal")}function pe(U,G,K="side"){let le=_.rPosAttr.array,ae=_.rUVAttr.array,De=_.rKindAttr.array,Pe=new R,st=new R,St=new R,Bt=f.ribbonV,kt=null,$e=(uh[K]||uh.side).half,nt=kx[K]??0;for(let yt=0;yt<an;yt++){let Ft=yt/(an-1);U.getPointAt(Ft,Pe),U.getTangentAt(Ft,st),St.set(-st.z,0,st.x).normalize(),kt&&(Bt+=Pe.distanceTo(kt)),kt=Pe.clone();let _t=(G*an+yt)*2;le.set([Pe.x-St.x*$e,Pe.y+.32,Pe.z-St.z*$e],_t*3),le.set([Pe.x+St.x*$e,Pe.y+.32,Pe.z+St.z*$e],(_t+1)*3),ae.set([-1,Bt,1,Bt],_t*2),De[_t]=De[_t+1]=nt}let Et=f.ribbonV;return f.ribbonV=Bt,_.rPosAttr.needsUpdate=!0,_.rUVAttr.needsUpdate=!0,_.rKindAttr.needsUpdate=!0,{startV:Et,endV:Bt}}function ve(U,G){let K=_.yPosAttr.array,le=_.yInfoAttr.array,ae=new R,De=new R,Pe=11;for(let st=1;st<=Pe;st++){let St=st/(Pe+1);U.getPointAt(St,ae),U.getTangentAt(St,De);let Bt=Ui(ae.z).y;if(ae.y-Bt<3)continue;let kt=new R(-De.z,0,De.x).normalize().multiplyScalar(.55),$e=f.pylons%Ws;f.pylons++;let nt=ae.y+.1,Et=Bt,yt=G.startV+(G.endV-G.startV)*St;K.set([ae.x-kt.x,Et,ae.z-kt.z,ae.x+kt.x,Et,ae.z+kt.z,ae.x-kt.x,nt,ae.z-kt.z,ae.x+kt.x,nt,ae.z+kt.z],$e*12),le.set([0,yt,0,yt,1,yt,1,yt],$e*8)}_.yPosAttr.needsUpdate=_.yInfoAttr.needsUpdate=!0,_.yGeo.setDrawRange(0,Math.min(f.pylons,Ws)*6),_.pylons.visible=f.pylons>0}let ne=fa(4242);function xe(U,G,K){let le=_.sPosAttr.array,ae=_.sVelAttr.array,De=_.sInfoAttr.array,Pe=new R,st=ne,St=G/1e3,Bt=80,kt=40;for(let $e=0;$e<Gs;$e++){let nt,Et,yt,Ft;$e<Bt?(nt=st.range(0,.06),Et=st.range(0,.1),yt=st.range(5,15),Ft=7):$e<Gs-kt?(nt=st.range(.04,.97),Et=K(nt)*St+st.range(-.03,.05),yt=st.range(1.5,5),Ft=1.5):(nt=st.range(.95,1),Et=St*st.range(.95,1.08),yt=st.range(4,11),Ft=5),U.getPointAt(Math.min(1,Math.max(0,nt)),Pe);let _t=st.range(0,Math.PI*2),Ut=Math.acos(st.range(-1,1));le.set([Pe.x+st.range(-1,1),Pe.y+.9+st.range(-.6,.6),Pe.z+st.range(-1,1)],$e*3),ae.set([Math.sin(Ut)*Math.cos(_t)*yt,Math.cos(Ut)*yt*.6+Ft,Math.sin(Ut)*Math.sin(_t)*yt],$e*3),De.set([Math.max(0,Et),st.range(.55,1.15),st.next()],$e*3)}_.sPosAttr.needsUpdate=_.sVelAttr.needsUpdate=_.sInfoAttr.needsUpdate=!0}let Te=(an-1)*6,He=0,We=0;function it(U=!1){let G=Math.max(1,e.clientWidth||e.width),K=Math.max(1,e.clientHeight||e.height);!U&&G===He&&We>0&&Math.abs(K-We)<120||(He=G,We=K,c.setPixelRatio(o),c.setSize(G,K,!1),d.aspect=G/K,f.baseFov=d.aspect<.8?64:d.aspect<1.25?56:48,d.fov=f.baseFov+f.fovKick,d.updateProjectionMatrix(),u.uPixelScale.value=K*o/(2*Math.tan(yr.degToRad(d.fov)/2)),x.uniforms.uAspect.value=d.aspect,fe())}let ct=typeof ResizeObserver=="function"?new ResizeObserver(()=>it()):null;ct?ct.observe(e):addEventListener("resize",()=>it()),it(!0);let mt=0,O=0,jt=r?2:0,ot=!r;function Kt(){jt++,n="low",o=Math.max(jt>=2?.75:1,o*.75),M=jt>=2?.4:.6,S=jt>=2?.75:.85,w(),it(!0)}function fe(){Ce=!0,!ye&&!f.paused&&!f.disposed&&!f.lost&&!document.hidden&&Nt()}function Nt(){ye||(ye=!0,Ee=performance.now(),J=requestAnimationFrame(q))}function et(){ye=!1,cancelAnimationFrame(J)}function rt(U){se+=U,j(U);let K=(i?0:1)*(1-f.dim*.65);u.uTime.value+=U*K,f.mode==="home"&&!i&&!f.sideCurve&&f.driving===0&&(f.camP=hl(f.camP,f.target,3.2,U),Math.abs(f.camP-f.target)<1e-5&&(f.camP=f.target),f.playerP=f.camP),f.pointerOn=hl(f.pointerOn,f.pointerNdc?1:0,5,U),f.parTarget.set(f.pointerNdc&&!i?f.pointerNdc.x:0,f.pointerNdc&&!i?f.pointerNdc.y:0),f.parallax.x=hl(f.parallax.x,f.parTarget.x,2.2,U),f.parallax.y=hl(f.parallax.y,f.parTarget.y,2.2,U),f.dim=hl(f.dim,f.dimTarget,4,U),My(E,f.camP),f.escape>0&&Zr(E,E,Zu,f.escape),u.uFogColor.value.copy(E.fog),u.uFogNear.value=E.fogNear*S,u.uFogFar.value=E.fogFar*S,u.uLight.value=E.light,u.uGlow.value.copy(E.glow),u.uGround.value.copy(E.ground),h.fog.color.copy(E.fog),h.fog.near=u.uFogNear.value,h.fog.far=u.uFogFar.value,v.uniforms.uSkyTop.value.copy(E.skyTop),v.uniforms.uSkyMid.value.copy(E.skyMid),v.uniforms.uHorizon.value.copy(E.horizon),v.uniforms.uStars.value=E.stars,v.uniforms.uSun.value=E.sun,c.setClearColor(E.fog,1);let le=0;if(E.storm>.02&&!i&&(f.flashT<0&&se>f.flashAt&&(f.flashT=0),f.flashT>=0)){f.flashT+=U;let $e=f.flashT,nt=Et=>Et<0?0:Et<.06?Et/.06:Math.exp(-(Et-.06)*10);le=(nt($e)*.8+nt($e-.24)*.55)*E.storm,$e>1.2&&(f.flashT=-1,f.flashAt=se+3.5+se*7.31%1*5)}u.uFlash.value=le*.75;let ae=ef(f.camP);Kp.getPoint(ae,P),vy.getPoint(ae,F),P.y+=f.rise,F.y+=f.rise*.55;let De=C.subVectors(F,P).normalize(),Pe=new R().crossVectors(De,Tf).normalize(),St=P.z<Ht.z0+10&&P.z>Ht.z1&&P.y<Ui(P.z).y+14?.35:1;P.addScaledVector(Pe,f.parallax.x*1.6*St).addScaledVector(Tf,f.parallax.y*.9*St),d.position.copy(P),d.lookAt(F);{let $e=f.baseFov+f.fovKick;Math.abs(d.fov-$e)>.001&&(d.fov=$e,d.updateProjectionMatrix(),u.uPixelScale.value=We*o/(2*Math.tan(yr.degToRad($e)/2)))}_.sparkUniforms.uBurst.value=f.burst,_.sparks.visible=f.burst>=0,v.mesh.position.copy(P);let Bt=new R;f.sideCurve?(f.sideCurve.getPointAt(f.sideT,I),f.sideCurve.getTangentAt(f.sideT,Bt)):ft(Ua(f.playerP)-f.escape*70,I,Bt),D.lerp(Bt,1-Math.exp(-12*U)).normalize(),D.lengthSq()<.5&&D.copy(Bt),I.y+=.9,I.addScaledVector(D,-f.brake*1.6);let kt=H[0];(!kt||kt.distanceTo(I)>.3)&&(H.unshift(I.clone()),H.length>90&&H.pop()),qt();{let $e=D,nt=new R().crossVectors($e,Tf).normalize(),Et=new R().crossVectors(nt,$e).normalize(),yt=24,Ft=11,_t=_.beam.matrix,Ut=I.clone().addScaledVector(Et,-.75).addScaledVector($e,.6);_t.set(nt.x*Ft,Et.x,-$e.x*yt,Ut.x,nt.y*Ft,Et.y,-$e.y*yt,Ut.y,nt.z*Ft,Et.z,-$e.z*yt,Ut.z,0,0,0,1),_.beam.matrixWorldNeedsUpdate=!0,_.floodUniforms.uCenter.value.copy(I).addScaledVector(Et,-.9),_.floodUniforms.uFwd.value.copy($e),_.floodUniforms.uSide.value.copy(nt)}u.uFlood.value.copy(I),u.uFloodOn.value=f.flood,_.floodUniforms.uFloodAmt.value=f.flood,_.flood.visible=f.flood>.001,x.uniforms.uRedAmt.value=f.red,x.uniforms.uDimAmt.value=f.dim,u.uDimLights.value=1-f.dim*.3;{let $e=I.distanceTo(P),nt=Math.max(3,$e*.075)*(f.signPop||0);_.sign.scale.setScalar(Math.max(.001,nt)),_.sign.position.copy(I).add(new R(0,1.5+nt*.6,0))}if(f.pointerNdc){B.constant=-(I.y-.9),W.setFromCamera(f.pointerNdc,d);let $e=W.ray.intersectPlane(B,C);$e&&$e.distanceTo(P)<700&&(u.uPointer.value.y<-900&&u.uPointer.value.copy($e),u.uPointer.value.lerp($e,1-Math.exp(-10*U)))}u.uPointerOn.value=f.pointerOn}function qt(){let U=_.posAttr.array;U[0]=I.x,U[1]=I.y,U[2]=I.z;let G=.85,K=0,le=0,ae=new R;for(let De=1;De<=14;De++){let Pe=De*G;for(;K<H.length-1;){let st=K===0?I:H[K],St=H[K+1],Bt=st.distanceTo(St);if(le+Bt>=Pe){ae.lerpVectors(st,St,(Pe-le)/(Bt||1));break}le+=Bt,K++}K>=H.length-1&&ae.copy(H[H.length-1]||I),U[De*3]=ae.x,U[De*3+1]=ae.y,U[De*3+2]=ae.z}_.posAttr.needsUpdate=!0}function L(){return!!(b.length||f.mode==="home"&&Math.abs(f.camP-f.target)>1e-5&&!i||Math.abs(f.pointerOn-(f.pointerNdc?1:0))>.002||Math.abs(f.parallax.x-f.parTarget.x)>.002||Math.abs(f.parallax.y-f.parTarget.y)>.002||Math.abs(f.dim-f.dimTarget)>.002||f.flashT>=0)}function T(){c.render(h,d);let U=c.info.render;ie={calls:U.calls,triangles:U.triangles,points:U.points}}function q(U){if(!ye)return;J=requestAnimationFrame(q);let G=Math.min(100,U-Ee);Ee=U;let K=G/1e3;rt(K);let le=L()||Ce||ot;if(le||!i&&U-ee>=32){if(T(),ee=U,Ce=!1,ot&&(mt++,mt>8&&(O+=G),mt>=68)){let ae=O/(mt-8);mt=0,O=0,ae>20&&jt<2?Kt():ot=!1,jt>=2&&(ot=!1)}}else i&&!le&&et()}let ce=()=>{document.hidden?et():fe()};document.addEventListener("visibilitychange",ce);let te=U=>{U.preventDefault(),f.lost=!0,et()},Ae=()=>{f.lost=!1,it(!0),fe()};e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ae,!1);let Re=U=>Math.round(cl(U)*5);function k(){f.pylons=0,_.pylons.visible=!1,f.segments=0,f.ribbonV=0,f.burst=-1,_.rGeo.setDrawRange(0,0),_.ribbonUniforms.uTip.value=0}async function ue(U,{instant:G=!1}={}){let K=Math.min(5,Math.max(0,Math.round(U)))/5;K<1&&(f.escape>0||f.flood>0)&&(Object.assign(f,{escape:0,rise:0,red:0,flood:0}),_.headUniforms.uColor.value.copy(_.amber),_.headUniforms.uBoost.value=1,_.ribbonUniforms.uRibbonGlow.value=1);let le=K<f.camP-1e-4;if(G){le&&k(),f.camP=f.playerP=f.target=K,f.shownStop=Math.round(K*5),Y(Ua(K)),fe();return}if(i&&!le){await qe(()=>{f.camP=f.playerP=f.target=K,f.shownStop=Math.round(K*5),Y(Ua(K))});return}if(le&&!G){let st=x.uniforms.uFade.value;await Ie(i?140:200,St=>{x.uniforms.uFade.value=st+(1-st)*St}),k(),Object.assign(f,{camP:K,playerP:K,target:K,sideCurve:null,rise:0,fovKick:0,brake:0}),f.shownStop=Math.round(K*5),Y(Ua(K)),D.set(0,0,-1),await Ie(i?220:320,St=>{x.uniforms.uFade.value=1-St},ul);return}let ae=f.camP,De=f.playerP,Pe=Math.abs(K-ae)*5;Pe<1e-4&&Math.abs(K-De)<1e-4||(f.target=K,f.driving++,await Ie(Math.min(3600,1100+Pe*800),st=>{f.camP=ae+(K-ae)*st,f.playerP=De+(K-De)*st}),f.driving--)}async function Se(U="side"){uh[U]||(U="side");let G=uh[U],K=f.playerP,le=Math.min(1,K+.1);if(le-K<1e-4){Xe();return}let ae=f.segments%ll,De=Rt(K,le,f.segments%2===0?1:-1,U),Pe=pe(De,ae,U);f.segments++,_.rGeo.setDrawRange(0,Math.min(f.segments,ll)*Te);let st=nt=>{_.ribbonUniforms.uTip.value=Pe.startV+(Pe.endV-Pe.startV)*nt};st(0);let St=f.camP;if(i){st(1),await qe(()=>{f.camP=f.playerP=f.target=le,Y(Ua(le))});return}let Bt=nt=>nt<1?1-Math.pow(1-nt,2.2):1,kt=nt=>1-Math.pow(1-Math.min(1,nt),1/2.2);f.sideCurve=De,f.sideT=0,f.target=le;let $e=_.headUniforms;if(U==="close")Ie(G.glide*.7,(nt,Et)=>{let yt=Math.sin(Math.PI*Math.min(1,Et/.75));f.fovKick=7*yt*(Et<.75?1:0),$e.uBoost.value=1+.6*yt*(Et<.75?1:0)},nt=>nt).then(()=>{f.fovKick=0,$e.uBoost.value=1});else if(U==="alley")Ie(G.build+200,(nt,Et)=>{$e.uBoost.value=1-.3*Math.sin(Math.PI*Et)},nt=>nt).then(()=>{$e.uBoost.value=1});else if(U==="secret"){let nt=De.points.reduce((yt,Ft)=>Math.max(yt,Ft.y),-1e9)-Math.max(De.points[0].y,De.points[De.points.length-1].y);xe(De,G.build,kt),ve(De,Pe),f.burst=0,x.uniforms.uWhiteColor.value.copy($x);let Et=G.glide+500;Ie(Et,(yt,Ft)=>{let _t=Ft*Et;f.burst=_t/1e3;let Ut=_t<90?_t/90:Math.exp(-(_t-90)/220);x.uniforms.uWhiteAmt.value=.22*Ut,f.rise=nt*.65*Math.pow(Math.sin(Math.PI*Math.min(1,_t/G.glide)),.8);let Ri=_t<G.build?1:Math.max(0,1-(_t-G.build)/400);$e.uColor.value.copy(_.amber).lerp($x,Ri*.85),$e.uBoost.value=1+.8*Ri},yt=>yt).then(()=>{f.burst=-1,f.rise=0,x.uniforms.uWhiteAmt.value=0,x.uniforms.uWhiteColor.value.copy(Xx),$e.uColor.value.copy(_.amber),$e.uBoost.value=1})}f.driving++,Ie(G.glide,nt=>{f.camP=St+(le-St)*nt}).then(()=>{f.driving--}),await Ie(G.build,nt=>{f.sideT=nt,st(nt)},Bt),f.playerP=le,f.sideCurve=null}function Xe(){_.sign.visible=!0;let U=_.sign.material;return Ie(300,(G,K)=>{f.brake=Math.sin(Math.PI*K)*(i?0:1),_.headUniforms.uBoost.value=1-.45*Math.sin(Math.PI*K)},G=>G),Ie(i?900:760,(G,K)=>{let le=K<.2?ul(K/.2)*1.12:K<.3?1.12-.12*(K-.2)/.1:1;f.signPop=i?1:le,U.opacity=K<.7?Math.min(1,K/.1):1-(K-.7)/.3},G=>G).then(()=>{_.sign.visible=!1,f.brake=0})}async function N(){let U=i?300:900,G=_.amber.clone(),K=u.uRed.value.clone();i||Ie(2600,le=>{f.rise=16*le},ul),await Ie(U,le=>{f.flood=le,f.red=.9*le,_.headUniforms.uColor.value.copy(G).lerp(K,le),_.headUniforms.uBoost.value=1-.35*le},ul)}function de(U=700){let G=f.red,K=f.flood,le=f.rise,ae=f.escape,De=_.headUniforms.uColor.value.clone();return Ie(i?1:U,Pe=>{f.red=G*(1-Pe),f.flood=K*(1-Pe),f.rise=le*(1-Pe),f.escape=ae*(1-Pe),_.headUniforms.uColor.value.copy(De).lerp(_.amber,Pe),_.headUniforms.uBoost.value=1},ul)}function oe(){return _.sign.visible=!1,i?Ie(240,(U,G)=>{_.headUniforms.uBoost.value=1-.5*Math.sin(Math.PI*G)},U=>U).then(()=>{_.headUniforms.uBoost.value=1}):Ie(700,(U,G)=>{let K=G<.18?G/.18:Math.exp(-(G-.18)*6);f.brake=2.2*K,f.fovKick=-5*K+2.5*Math.sin(G*40)*Math.exp(-G*6),x.uniforms.uWhiteAmt.value=G<.22?.16*Math.sin(Math.PI*G/.22):0,_.headUniforms.uBoost.value=1-.6*K+(G>.3&&G<.42?-.3:0)},U=>U).then(()=>{f.brake=0,f.fovKick=0,x.uniforms.uWhiteAmt.value=0,_.headUniforms.uBoost.value=1})}async function _e(){if((f.camP<.999||f.playerP<.999)&&await ue(5),i){await Ie(600,U=>{f.escape=U,_.headUniforms.uBoost.value=1+.6*U});return}await Ie(2600,(U,G)=>{f.escape=U,f.rise=24*U,_.headUniforms.uBoost.value=1+.7*U,_.ribbonUniforms.uRibbonGlow.value=1+.5*U,x.uniforms.uWhiteAmt.value=.28*Math.sin(Math.PI*cl(G/.55))*(G<.55?1:0)}),x.uniforms.uWhiteAmt.value=0}function Be(){b.length=0,Object.assign(f,{driving:0,escape:0,rise:0,red:0,flood:0,brake:0,sideCurve:null,segments:0,ribbonV:0,camP:0,playerP:0,target:0,fovKick:0,burst:-1}),_.rGeo.setDrawRange(0,0),_.ribbonUniforms.uTip.value=0,f.pylons=0,_.pylons.visible=!1,_.headUniforms.uColor.value.copy(_.amber),x.uniforms.uWhiteColor.value.copy(Xx),_.headUniforms.uBoost.value=1,_.ribbonUniforms.uRibbonGlow.value=1,x.uniforms.uFade.value=0,x.uniforms.uWhiteAmt.value=0,_.sign.visible=!1,Y(Ju[0]),fe()}let Ne={get tier(){return n},get mode(){return f.mode},districts:gy.slice(),setScroll(U){let G=cl(Number(U)||0);if(i){f.target=G;let K=Re(G);K!==f.shownStop&&(f.shownStop=K,qe(()=>{f.camP=f.playerP=K/5,Y(Ua(K/5))}));return}f.target=G,fe()},setPointer(U,G){U==null||G===null||G===void 0?f.pointerNdc=null:f.pointerNdc=new re(Math.max(-1,Math.min(1,U)),Math.max(-1,Math.min(1,G))),fe()},goToDistrict:ue,takeSideStreet:Se,deadEnd:Xe,crash:oe,recover:de,gridlock:N,escape:_e,reset:Be,setDim(U){f.dimTarget=U?1:0,fe()},setHeadColor(U){try{_.amber.set(U),_.headUniforms.uColor.value.copy(_.amber),fe()}catch{}},setPaused(U){f.paused=!!U,f.paused?et():fe()},setColorblind(U){let G=U?BR:qx;u.uRed.value.copy(G),x.uniforms.uRedColor.value.copy(G),fe()},stats(){return{...ie,tier:n,pixelRatio:o,trafficFraction:M,buildings:p.buildingCount,trafficPoints:y.count+g.count}},dispose(){f.disposed=!0,et(),document.removeEventListener("visibilitychange",ce),e.removeEventListener("webglcontextlost",te),e.removeEventListener("webglcontextrestored",Ae),ct&&ct.disconnect(),h.traverse(U=>{if(U.geometry&&U.geometry.dispose(),U.material){let G=U.material;for(let K of Object.keys(G.uniforms||{})){let le=G.uniforms[K].value;le&&le.isTexture&&le.dispose()}G.map&&G.map.dispose(),G.dispose()}}),[...p.textures,...y.textures,...g.textures,..._.textures].forEach(U=>U.dispose()),c.dispose()}};return t==="game"&&Ne.goToDistrict(0,{instant:!0}),Nt(),Ne}var qx,BR,Tf,$x,Xx,uh,cl,kR,ul,hl,Jx=lt(()=>{cr();Pr();Ko();Px();Nx();Dx();Vx();Os();jx();qx=new Q("#E5323F"),BR=new Q("#F07A1A"),Tf=new R(0,1,0),$x=new Q("#C9B8FF"),Xx=new Q(1,.93,.8),uh={close:{half:1.05,build:380,glide:820},side:{half:1.25,build:620,glide:1150},alley:{half:.72,build:1e3,glide:1500},secret:{half:1.7,build:950,glide:1500}},cl=e=>Math.min(1,Math.max(0,e)),kR=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,ul=e=>1-Math.pow(1-e,3),hl=(e,t,i,r)=>e+(t-e)*(1-Math.exp(-i*r))});async function qR(e,t){let i=document.createElement("canvas");i.className="tour__city",e.prepend(i);try{let{createWorld:r}=await Promise.resolve().then(()=>(Jx(),Yx)),a=await r(i,{mode:"home",reducedMotion:t});if(a)return a}catch(r){console.warn("[detour] the tutorial city could not load",r)}return i.remove(),null}function Zx({playHref:e="./play.html",skipHref:t=null}={}){let i=dr();return new Promise(r=>{let a=document.activeElement,n=document.createElement("section");n.className=`tour${i?" is-still":""}`,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Tutorial"),n.innerHTML=`
      <div class="tour__grade" aria-hidden="true"></div>
      <div class="tour__shade" aria-hidden="true"></div>
      <div class="tour__veil is-on" aria-hidden="true"></div>
      <div class="tour__top">
        <ol class="tour__steps" aria-hidden="true">${Gn.map(()=>"<li><span></span></li>").join("")}</ol>
        <button class="tour__skip" type="button" data-skip>Skip</button>
      </div>
      <div class="tour__stage" data-stage>
        <article class="tour-card" data-card tabindex="-1" aria-live="polite"></article>
      </div>`,document.body.appendChild(n),document.body.classList.add("is-touring");let s=n.querySelector("[data-card]"),l=[...n.querySelectorAll(".tour__steps li")],o=-1,c=0,u=!1,h=null,d=qR(n,i).then(w=>{if(h=w,n.classList.toggle("has-city",!!w),u){w?.dispose?.();return}w||n.querySelector(".tour__veil").classList.remove("is-on")}),p=w=>new Promise(f=>setTimeout(f,w)),m=0,y=-1;async function g(w){let f=Gn[w],b=++m,E=w<y;if(y=w,n.dataset.scene=f.scene,await d,!(!h||b!==m||u)){try{if(h.setDim(!1),E||w===0){let C=n.querySelector(".tour__veil");if(w>0&&!i&&(C.classList.add("is-on"),await p(GR)),b!==m||u)return;h.reset(),h.goToDistrict(f.stop,{instant:!0}),C.classList.remove("is-on")}else{if(await h.recover(),b!==m||u)return;await h.goToDistrict(f.stop)}}catch{}if(!(!f.act||b!==m||u)&&(await p(i?150:WR),!(b!==m||u)))try{f.act==="gridlock"?h.gridlock():f.act==="escape"?h.escape():h.takeSideStreet(f.act)}catch{}}}function v(w){let f=Gn[w];s.classList.remove("is-in"),s.offsetWidth,s.innerHTML=`
        ${f.art?`<div class="tour-card__art">${f.art}</div>`:""}
        <h2 class="tour-card__title">${f.title}</h2>
        ${f.text?`<p class="tour-card__text">${f.text}</p>`:""}
        ${f.final?`<div class="tour-card__acts"><a class="btn btn--block" href="${e}" data-play><span>${t?"Play":"Play today's game"}</span></a>
             <button class="link-btn" type="button" data-close>Not now</button></div>`:`<div class="tour-card__nav">
               ${w>0?'<button class="link-btn tour-card__back" type="button" data-back>Back</button>':""}
               <button class="btn tour-card__next" type="button" data-next><span>Next</span></button>
               <span class="tour-card__count">${w+1} of ${Gn.length}</span>
             </div>`}`,s.classList.add("is-in"),s.classList.toggle("is-final",!!f.final),n.classList.toggle("is-final",!!f.final),l.forEach((b,E)=>{b.classList.toggle("is-done",E<w),b.classList.toggle("is-now",E===w)}),c=performance.now(),f.final||(s.querySelector("[data-next]").addEventListener("click",b=>{b.stopPropagation(),_(1)}),s.querySelector("[data-back]")?.addEventListener("click",b=>{b.stopPropagation(),_(-1)})),f.final&&(s.querySelector("[data-close]").addEventListener("click",b=>{b.stopPropagation(),M()}),s.querySelector("[data-play]").addEventListener("click",b=>b.stopPropagation()),s.querySelector("[data-play]").focus({preventScroll:!0}))}function x(w){u||w<0||w>=Gn.length||(o=w,v(w),g(w))}function _(w){performance.now()-c<jR||w>0&&Gn[o]?.final||x(o+w)}function M(){u||(u=!0,m++,removeEventListener("keydown",S,!0),n.classList.add("is-out"),document.body.classList.remove("is-touring"),setTimeout(()=>{n.remove(),h?.dispose?.()},i?0:260),a&&a.focus&&a.focus({preventScroll:!0}),r())}function S(w){if(w.key==="Escape"){w.preventDefault(),M();return}if((w.key===" "||w.key==="ArrowRight"||w.key==="ArrowLeft")&&!Gn[o]?.final){if(w.target.closest&&w.target.closest("button, a"))return;w.preventDefault(),_(w.key==="ArrowLeft"?-1:1)}if(w.key==="Tab"){let f=[...n.querySelectorAll("button, a, [data-card]")];if(!f.length)return;let b=f[0],E=f[f.length-1];w.shiftKey&&document.activeElement===b?(w.preventDefault(),E.focus()):!w.shiftKey&&document.activeElement===E&&(w.preventDefault(),b.focus())}}addEventListener("keydown",S,!0),n.querySelector("[data-skip]").addEventListener("click",w=>{if(w.stopPropagation(),t){self.GO(t);return}M()}),x(0),s.focus({preventScroll:!0})})}var hh,Af,Gn,GR,WR,jR,Kx=lt(()=>{za();Qs();hh=(e,t,i)=>`<span class="sign sign--${e}"><span class="sign__word">${t}</span>${i?`<span class="sign__note">${i}</span>`:""}</span>`,Af=(e,t)=>`<span class="sign__road road--${e}"><span class="road-ico">${Mm[e]}</span>${t}</span>`,Gn=[{stop:0,scene:"crowd",act:null,title:"Everyone gets the same question.",art:'<div class="tour-q">Name a pizza topping</div>'},{stop:1,scene:"side",act:"side",title:"Give an answer other people gave.",art:hh("safe","Pineapple",Af("side","Safe"))},{stop:2,scene:"gridlock",act:"gridlock",title:"Say a top 3 answer and you're out.",art:hh("banned","#1 Pepperoni","Top 3 answer")},{stop:3,scene:"close",act:"close",title:"Answers just outside the top 3 earn a star.",art:hh("safe","Ham",Af("close","You get a star"))},{stop:4,scene:"secret",act:"secret",title:"A few rare answers open a secret road.",art:hh("safe tour-secret","Haggis",Af("secret","You get a gold star"))},{stop:5,scene:"dawn",act:"escape",title:"You get 10 questions, with a timer on each.",text:"New questions every day.",final:!0}],GR=260,WR=250,jR=450});function Rf(e,t,{once:i=!1,reduced:r=!1,onStep:a=()=>{},onEnd:n=()=>{}}={}){let s=0,{steps:l}=t;if(r&&!i)return e.dataset.step=String(Math.min(1,l.length-1)),()=>{};let o=c=>{e.dataset.step=String(c),a(c,l[c]);let u=i?l[c].ms+1300:l[c].ms;s=setTimeout(()=>{c+1<l.length?o(c+1):i?n():o(0)},u)};return o(0),()=>clearTimeout(s)}var dh,ph,$R,Qx,XR,e_,Cf=lt(()=>{Qs();dh=(e,t,i="")=>`<span class="sc-sign sc-sign--${e} ${i}">${t}</span>`,ph=e=>`<p class="sc-ask">${e}</p>`,$R=e=>`<span class="sc-stars">${e}${zh(pr.star,14)}</span>`,Qx='<span class="sc-truck"><i></i><i></i><b></b></span>',XR={exit:()=>`${ph("Name a pizza topping")}
    <div class="sc-four">${dh("plain","Olives","is-pick")}${dh("plain","Pepperoni","is-bad")}${dh("plain","Sweetcorn")}${dh("plain","Cheese")}</div>
    <div class="sc-choice"><span class="sc-exit">Stop<b>Keep ${$R(6)}</b></span><span class="sc-on">Next question</span></div>
    <p class="sc-gone">You lose</p>`,endless:()=>'<p class="sc-count"><b>12</b><b>13</b><b>14</b><b>15</b></p><p class="sc-small">in a row</p><span class="sc-lane"></span>',satnav:()=>`<div class="sc-nav"><span class="sc-nav__arrow"></span>
      <p class="sc-say sc-say--a">Say olives.</p><p class="sc-say sc-say--b">Told you.</p><p class="sc-say sc-say--c">Say pepperoni.</p><p class="sc-say sc-say--d">I lied.</p></div>`,mirror:()=>`<div class="sc-mirror"><span class="sc-mirror__road"></span>${Qx}</div><span class="sc-timer">Timer</span><span class="sc-fuel"><i></i></span>`,flat:()=>`${ph("Name an animal")}
    <p class="sc-lost"><span>A</span><span>E</span><span>T</span></p>
    <p class="sc-word sc-word--a"><i>c</i><i class="x">a</i><i class="x">t</i></p><p class="sc-word sc-word--b"><i>d</i><i>o</i><i>g</i></p>`,rush:()=>'<ol class="sc-top"><li>Pepperoni</li><li>Cheese</li><li>Mushroom</li><li>Ham</li><li>Sausage</li></ol><span class="sc-fuel"><i></i></span>',beyond:()=>'<span class="sc-sky sc-sky--a"></span><span class="sc-sky sc-sky--b"></span><span class="sc-sky sc-sky--c"></span><span class="sc-orb"></span><span class="sc-dune"></span><span class="sc-road"></span>',past:()=>'<div class="sc-days"><span>Yesterday</span><span>Two days ago</span><span>Three days ago</span></div>',same:()=>`${ph("Name a pizza topping")}
    <div class="sc-pair"><span class="sc-card"><em>You</em><b class="q">?</b><b class="m">Olives</b><b class="n">Olives</b></span><span class="sc-card"><em>Friend</em><b class="q">?</b><b class="m">Olives</b><b class="n">Ham</b></span></div>`,trap:()=>`${ph("Name a pizza topping")}
    <p class="sc-trap"><em>Trap</em><b>mushroom</b></p><p class="sc-type"><span>mushroom</span></p>${Qx}`},e_=e=>`<div class="scene scene--${e}" data-step="0" aria-hidden="true">${XR[e]()}</div>`});function t_(e,{list:t,names:i}){let r=dr(),a=[],n=[],s=-1,l=()=>{},o=0,c=0,u=0,h=!1;e.classList.toggle("is-flat",r);let d=()=>js((scrollY-e.offsetTop)/Math.max(1,e.offsetHeight-innerHeight))*(a.length-1);function p(v){v!==s&&(s=v,l(),a.forEach((x,_)=>{x.inert=!r&&_!==v,x.classList.toggle("is-front",_===v)}),[...i.children].forEach((x,_)=>x.firstChild.setAttribute("aria-current",String(_===v))),e.style.setProperty("--th",n[v].soft),l=h?Rf(a[v].querySelector(".scene"),n[v],{reduced:r}):()=>{})}function m(v){let x=innerWidth>=860,_=YR(v);a.forEach((M,S)=>{let w=S-_,f=M.style;if(w>=0)f.transform=`translate3d(${(w*(x?74:0)).toFixed(1)}px, ${(w*(x?-58:-44)).toFixed(1)}px, ${(w*-330).toFixed(1)}px)`,f.opacity=js(3.4-w).toFixed(3),f.setProperty("--dim",js(w*.52,0,.8).toFixed(3));else{let b=Math.min(1,-w),E=x||S%2?1:-1;f.transform=`translate3d(${(E*b*(x?90:105)).toFixed(1)}%, ${(b*90).toFixed(1)}px, ${(b*420).toFixed(1)}px) rotateY(${(E*b*-42).toFixed(1)}deg) rotateZ(${(E*b*5).toFixed(1)}deg)`,f.opacity=js(1.25-b*(x?2:1.5)).toFixed(3),f.setProperty("--dim","0")}f.pointerEvents=S===Math.round(_)?"":"none",f.visibility=w>3.4||w<-.85?"hidden":"",f.zIndex=String(50-S)}),p(Math.round(js(_,0,a.length-1)))}function y(v){c=0;let x=Math.min(.05,(v-u)/1e3||.016);u=v;let _=d()-o;o+=Math.abs(_)<.001?_:_*(1-Math.exp(-x*10)),m(o),_&&g()}let g=()=>{!c&&!r&&a.length&&(c=requestAnimationFrame(y))};return addEventListener("scroll",g,{passive:!0}),addEventListener("resize",g),new IntersectionObserver(v=>{h=v.at(-1).isIntersecting;let x=s;s=-1,h&&a.length?p(Math.max(0,x)):(l(),s=x)}).observe(e),i.addEventListener("click",v=>{let x=v.target.closest("button");if(!x)return;let _=Number(x.dataset.i);scrollTo({top:e.offsetTop+_/Math.max(1,a.length-1)*(e.offsetHeight-innerHeight),behavior:"smooth"})}),(v,x)=>{if(l(),s=-1,n=v,t.innerHTML=v.map(_=>`<li class="dcard">${x(_)}</li>`).join(""),a=[...t.children],i.innerHTML=v.map((_,M)=>`<li><button type="button" data-i="${M}" style="--c:${_.soft}">${_.name}</button></li>`).join(""),e.style.setProperty("--n",v.length),r){a.forEach((_,M)=>Rf(_.querySelector(".scene"),n[M],{reduced:r}));return}o=d(),m(o)}}var js,YR,i_=lt(()=>{za();Cf();js=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),YR=e=>{let t=Math.floor(e),i=js((e-t-.24)/.52);return t+i*i*(3-2*i)}});var aC={};function l_(e){let t=e?!!e.daily?.summary:!!si(()=>Wn.getResult(gh),null),i=document.getElementById("today-line"),r=`Streak: <strong class="num">${r_}</strong>`;e?.redemption?.open?(i.innerHTML="You can try today's questions again.",a_("Try again","./play.html?mode=redemption")):t?(i.innerHTML=`You've played today. ${r}`,a_("See today's score")):(Om(Wn)>0||r_>0)&&(i.innerHTML=`New questions are ready. ${r}`);let a=e?e.supporter:!!si(()=>Wn.isSupporter(),!1);QR({today:e?.today??gh,supporter:a}),a&&(document.getElementById("supporter-h").textContent="You're a supporter",document.getElementById("supporter-line").textContent="Thank you. You get new modes a week early, with no ads.",document.querySelector("#supporter-link span").textContent="Your page")}function KR(e){let t=Math.floor(e/If);return`${t?`${t} ${t===1?"day":"days"} `:""}${$y(e%If)}`}function QR(e){let t=`${e.today} ${e.supporter}`;if(t===n_)return;n_=t;let i=Ch($f(e.today,e.supporter)),r=document.getElementById("newest");r.href=i.href,r.style.setProperty("--th",i.soft),r.innerHTML=`<span class="newest__tag">New</span><span class="newest__name">${i.name}</span><span class="newest__rule">${i.rule}</span>`,ZR(Kf(e).slice(0,4),o=>{let{state:c,days:u}=Ml(o,e),h=c==="next"?`Free ${Yf(u)}`:c==="free-set"?"10 free questions":c==="locked"?"For supporters":"",d=c==="open"&&o.href;return`<a class="mode glass" data-tilt href="${d?o.href:`/roads#${o.id}`}" style="--th:${o.soft}"><strong class="mode__name">${o.name}</strong>${e_(o.id)}<span class="mode__rule">${o.rule}</span>${h?`<span class="mode__note">${h}</span>`:""}<span class="mode__go btn">${d?"Play":"See how it plays"}</span></a>`}),clearInterval(s_);let a=Xf(e.today),n=document.getElementById("next-mode");n.innerHTML=a?`${Ch(a.id).name} is free in <span class="num"></span>`:"";let s=n.querySelector(".num");if(!s)return;let l=()=>{s.textContent=KR(qf(new Date)+(a.days-1)*If)};l(),s_=setInterval(l,1e3)}function xh(){let e=Math.max(1,document.documentElement.scrollHeight-innerHeight);Da=tC.map(t=>Math.min(e,Math.max(0,t.getBoundingClientRect().top+scrollY))),Da[0]=0,Da[Da.length-1]=e}function Ff(e){for(let t=0;t<Da.length-1;t++){let i=Da[t],r=Da[t+1];if(e<=r||t===Da.length-2){let a=r>i?Math.min(1,Math.max(0,(e-i)/(r-i))):1;return(t+a)/(Da.length-1)}}return 1}function iC(e){if(mh||e>1.1)return;let t=Math.max(0,e-.04);Nf.style.transform=t?`perspective(900px) translate3d(0, ${(-t*90).toFixed(1)}px, ${(t*420).toFixed(1)}px)`:"",Nf.style.opacity=Math.max(0,1-t*1.9).toFixed(3),vh.style.transform=t?`perspective(900px) translate3d(0, ${(t*240).toFixed(1)}px, ${(-t*900).toFixed(1)}px)`:"",vh.style.opacity=Math.max(0,1-t*2.2).toFixed(3)}function _h(){Pf||(Pf=!0,requestAnimationFrame(()=>{Pf=!1;let e=scrollY,t=Ff(e);Ai&&!dl&&Ai.setScroll(t),document.body.classList.toggle("is-past-hero",e>innerHeight*.55),iC(e/innerHeight)}))}function c_(e,t){return[e/innerWidth*2-1,-(t/innerHeight*2-1)]}function u_(e){if(!Ai||!e.touches[0])return;let[t,i]=c_(e.touches[0].clientX,e.touches[0].clientY);Ai.setPointer(t,i)}function Mh(){if(!(!Ai||!Ai.stage||dl)){if(scrollY>innerHeight*.5){Ai.stage.setFrame(0,0,500);return}Ai.stage.setFrame(Math.max(0,vh.offsetTop+vh.offsetHeight),Math.max(0,innerHeight-Nf.offsetTop),500)}}function Uf(e){let t=e||(si(()=>Wn.getUnlocks(),null)||{}).car||"light";h_.then(i=>{i&&typeof i.setHeadColor=="function"&&i.setHeadColor(Lm(t))})}async function yh({film:e=!0,tour:t=!0,next:i=null}={}){if(dl)return;dl=!0,Mf(),scrollTo(0,0);let r=await h_;if(e&&r.stage&&await Ex(r.stage,{hold:t}),t&&(r.stage?.setPaused(!0),await Zx({playHref:i||"./play.html",skipHref:i}),r.stage?.setPaused(!1)),dl=!1,i&&!t){self.GO(i);return}document.body.classList.remove("is-waiting"),r.start?.(),Ai.setScroll(Ff(scrollY)),Mh()}function rC(){let e={sound:!1,colorblind:!1};return{getProfile:()=>({}),getResult:()=>null,streak:()=>0,bestDistrict:()=>null,tutorialSeen:()=>!1,markTutorialSeen(){},saveResult(){},getRedemption:()=>null,getYesterday:()=>null,getSettings:()=>e,setSettings:t=>{e={...e,...t}}}}var mh,Wn,gh,JR,r_,a_,n_,ZR,s_,If,eC,Ai,dl,tC,Da,Nf,vh,Pf,o_,h_,fh,Lf,d_=lt(()=>{Th();Ah();Rh();Qf();Lh();Zs();um();Yh();qy();za();Xy();Ky();jh();pf();ox();Tx();Kx();Oh();i_();Cf();mh=dr(),Wn=si(()=>cm(),null)||rC(),gh=jf(new Date,Vf),JR=zm({store:Wn,districts:Ur,runNumber:gh,onIntro:()=>yh({tour:!1}),onTour:()=>yh({film:!1})}),r_=si(()=>Wn.streak(gh),0)||0,a_=(e,t="./play.html")=>document.querySelectorAll("[data-cta-label]").forEach(i=>{i.textContent=e,i.closest("a").setAttribute("href",t)});n_="",ZR=t_(document.getElementById("deck"),{list:document.getElementById("modes"),names:document.getElementById("deck-names")}),s_=0,If=1440*60*1e3;l_(null);tm().then(e=>{JR.setToday(e),l_(e),tx(e),sx(e),Uf()},()=>{});Zy({compare:document.getElementById("compare"),board:document.getElementById("board"),districts:Ur});ym();eC=document.getElementById("world"),Ai=null,dl=!1,tC=[...document.querySelectorAll("[data-stop]")],Da=[];Nf=document.querySelector(".hero__foot"),vh=document.querySelector(".hero__logo");Pf=!1;xh();addEventListener("resize",()=>{xh(),_h()});addEventListener("scroll",_h,{passive:!0});new ResizeObserver(()=>{xh(),_h()}).observe(document.body);_h();addEventListener("pointermove",e=>{if(!Ai||e.pointerType==="touch")return;let[t,i]=c_(e.clientX,e.clientY);Ai.setPointer(t,i)},{passive:!0});document.addEventListener("pointerleave",()=>Ai&&Ai.setPointer(null));addEventListener("blur",()=>Ai&&Ai.setPointer(null));addEventListener("touchstart",u_,{passive:!0});addEventListener("touchmove",u_,{passive:!0});addEventListener("touchend",()=>Ai&&Ai.setPointer(null),{passive:!0});o_=null;addEventListener("scroll",()=>{let e=scrollY>innerHeight*.5;e!==o_&&(o_=e,Mh())},{passive:!0});addEventListener("resize",Mh);h_=jy(eC,{reduced:mh,store:Wn}).then(e=>(Ai=e,document.body.classList.toggle("is-fallback",!!e.isFallback),xh(),Ai.setScroll(Ff(scrollY)),Mh(),e));Uf();addEventListener("detour:car",e=>Uf(e.detail));fh=new URLSearchParams(self.PAGE.search),Lf=["intro","tour"].find(e=>fh.get(e)==="1");if(Lf){let e=fh.get("from")==="play",t=new URLSearchParams;for(let i of["mode","run","kind"])fh.has(i)&&t.set(i,fh.get(i));document.body.classList.add("is-waiting"),yh({film:Lf==="intro"&&!mh,tour:Lf==="tour"||e,next:e?`./play.html${t.size?`?${t}`:""}`:null})}else Sx()&&(document.body.classList.add("is-waiting"),yh({film:!mh}))});var Eh=new Map,Sh=0,Xs=e=>parent.postMessage(e,"*"),Bf=await new Promise(e=>{addEventListener("message",t=>{t.source===parent&&(t.data.kind==="hello"&&e(t.data),t.data.kind==="api"&&(Eh.get(t.data.n)?.(t.data),Eh.delete(t.data.n)))}),Xs({kind:"hello"})});self.TEST=Bf.test;var kf="";try{kf=decodeURIComponent(location.hash.slice(1))}catch{}var[,x_="",__=""]=/^(\?[^#]*)?(#.*)?$/s.exec(kf)||[];self.PAGE={search:x_,hash:__};self.GO=e=>Xs({kind:"go",path:String(e)});var vl={...Bf.store};Object.defineProperty(self,"localStorage",{value:{getItem:e=>vl[e]??null,setItem(e,t){vl[e]=String(t),Xs({kind:"store",key:e,value:vl[e]})},removeItem(e){delete vl[e],Xs({kind:"store",key:e,value:null})}}});var M_=self.fetch.bind(self);self.fetch=(e,t={})=>typeof e!="string"||!e.startsWith("/api/")?M_(e,t):new Promise(i=>{Sh+=1,Eh.set(Sh,r=>i(new Response(r.body,{status:r.status,headers:{"content-type":"application/json"}}))),Xs({kind:"api",n:Sh,path:e,method:t.method||"GET",body:t.body})});addEventListener("click",e=>{let t=e.target.closest?.("a[href]");if(!t||e.defaultPrevented)return;let i=t.getAttribute("href");if(i.startsWith("https://ko-fi.com/")){e.preventDefault(),t.querySelector("span")?.replaceChildren("Opens your Ko-fi page");return}/^(#|https?:|mailto:)/.test(i)||(e.preventDefault(),self.GO(i))});await Promise.resolve().then(()=>(d_(),aC));
