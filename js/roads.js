var Ny=Object.defineProperty;var _t=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(r){throw i=[r],r}};var _h=(e,t)=>{for(var i in t)Ny(e,i,{get:t[i],enumerable:!0})};function bh(e=new Date){let t=new Date(e);return`${t.getFullYear()}-${xp(t.getMonth()+1)}-${xp(t.getDate())}`}function _p(e){let[t,i,r]=e.split("-").map(Number);return Math.round(Date.UTC(t,i-1,r)/864e5)}function Mp(e,t){return Math.max(1,_p(bh(e))-_p(t)+1)}var xp,wh=_t(()=>{xp=e=>String(e).padStart(2,"0")});async function Sp(e,t,i){let r;try{r=await fetch(`/api/${t}`,{method:e,signal:AbortSignal.timeout(12e3),...i?{headers:{"content-type":"application/json"},body:JSON.stringify(i)}:{}})}catch{throw new ds("offline",Eh)}let a=await r.json().catch(()=>null);if(!a)throw new ds("offline",Eh);if(!r.ok)throw new ds(a.error||"broken",a.message||Eh);return a}async function Fy(e,t,i){try{return await Sp(e,t,i)}catch(r){if(r.code!=="offline")throw r;return await new Promise(a=>setTimeout(a,600)),Sp(e,t,i)}}var ds,Eh,bp,wp=_t(()=>{wh();ds=class extends Error{constructor(t,i){super(i),this.code=t}},Eh="Can't connect. Check your internet and try again.";bp=()=>Fy("GET",`state?date=${bh()}`)});var Ep,Tp,Th=_t(()=>{Ep=[{id:"farm-animal",roads:2},{id:"fast-food-chain",roads:2},{id:"ball-sport",roads:2},{id:"dog-breed",roads:2},{id:"chocolate-bar",roads:2},{id:"disney-film",roads:2},{id:"euro-country",roads:2},{id:"flightless-bird",roads:2},{id:"santa-reindeer",roads:2},{id:"fruit",roads:2},{id:"clothing",roads:2},{id:"soft-drink",roads:2},{id:"job",roads:2},{id:"us-city",roads:2},{id:"superhero",roads:2},{id:"car-brand",roads:2},{id:"olympic-sport",roads:2},{id:"south-american-country",roads:1},{id:"weasley",roads:2},{id:"colour",roads:2},{id:"vegetable",roads:2},{id:"sea-creature",roads:2},{id:"instrument",roads:2},{id:"social-media-app",roads:2},{id:"capital-city",roads:2},{id:"board-game",roads:2},{id:"breakfast-cereal",roads:2},{id:"currency",roads:2},{id:"shakespeare-play",roads:2},{id:"kitchen-item",roads:2},{id:"body-part",roads:2},{id:"school-subject",roads:2},{id:"shape",roads:2},{id:"vehicle",roads:2},{id:"bathroom-item",roads:2},{id:"pencil-case",roads:2},{id:"beach-item",roads:2},{id:"chemical-element",roads:2},{id:"shoe-type",roads:2},{id:"sandwich-filling",roads:2},{id:"ice-cream-flavour",roads:2},{id:"dessert",roads:2},{id:"breakfast-food",roads:2},{id:"crisp-flavour",roads:2},{id:"pasta-shape",roads:2},{id:"cheese",roads:2},{id:"herb-spice",roads:2},{id:"bakery-item",roads:2},{id:"supermarket",roads:2},{id:"clothing-brand",roads:2},{id:"tech-company",roads:2},{id:"video-game",roads:2},{id:"cartoon-character",roads:2},{id:"card-game",roads:2},{id:"singer",roads:2},{id:"scientist",roads:2},{id:"painter",roads:2},{id:"footballer",roads:2},{id:"premier-league-club",roads:2},{id:"martial-art",roads:2},{id:"insect",roads:2},{id:"tree",roads:2},{id:"flower",roads:2},{id:"safari-animal",roads:2},{id:"dinosaur",roads:2},{id:"weather",roads:2},{id:"uk-city",roads:2},{id:"landmark",roads:2},{id:"language",roads:2},{id:"pet",roads:2},{id:"condiment",roads:2},{id:"christmas-tree",roads:2},{id:"water-sport",roads:2},{id:"pokemon",roads:2},{id:"airline",roads:2},{id:"river",roads:2},{id:"royal-family",roads:2},{id:"planet",roads:2},{id:"roald-dahl-book",roads:2},{id:"room",roads:2},{id:"celebration",roads:2},{id:"mexican-food",roads:2},{id:"fairground-ride",roads:2},{id:"mountain",roads:2},{id:"reptile",roads:2},{id:"tennis-player",roads:2},{id:"hotel-chain",roads:2},{id:"friends-character",roads:2},{id:"nut",roads:2},{id:"toy",roads:2},{id:"can-fly",roads:2},{id:"hot-drink",roads:2},{id:"sweets",roads:2},{id:"star-wars",roads:2},{id:"indian-dish",roads:2},{id:"desert",roads:2},{id:"bone",roads:2},{id:"f1-team",roads:2},{id:"muppet",roads:2},{id:"furniture",roads:2},{id:"forest-animal",roads:2},{id:"soup",roads:2},{id:"superpower",roads:2},{id:"island",roads:2},{id:"streaming-service",roads:2},{id:"gemstone",roads:2},{id:"us-president",roads:2},{id:"star-sign",roads:1},{id:"toy-story",roads:2},{id:"chore",roads:2},{id:"nursery-rhyme",roads:2},{id:"phobia",roads:2},{id:"day-out",roads:2},{id:"band",roads:2},{id:"chinese-takeaway",roads:2},{id:"simpsons",roads:2},{id:"boxer",roads:2},{id:"winter-olympic-sport",roads:1},{id:"kardashian",roads:2},{id:"garden",roads:2},{id:"stripes",roads:2},{id:"party-game",roads:2},{id:"biscuit",roads:2},{id:"dance",roads:2},{id:"author",roads:2},{id:"theme-park",roads:2},{id:"explorer",roads:2},{id:"bird-of-prey",roads:2},{id:"land-country",roads:2}],Tp=self.TEST.launch});function Ap(e,t,i=!1){let r=Gy(e),a=r===null?null:Math.max(0,ky(r)-t);return a===0?{state:"open",days:a,early:!1}:e===ps.id?{state:i?"open":"free-set",days:a,early:i}:a===null?{state:"hidden",days:a,early:!1}:i&&r>=zy&&a<=By*7?{state:"open",days:a,early:!0}:{state:a<=7?"next":"hidden",days:a,early:!1}}var Co,ps,By,zy,ky,Gy,Ro,Ah=_t(()=>{Co=Object.freeze([{id:"flat",week:0},{id:"exit",week:1},{id:"satnav",week:2},{id:"same",week:3},{id:"trap",week:4}]),ps=Object.freeze({id:"mirror",freeWeek:null}),By=1,zy=2,ky=e=>e*7+1,Gy=e=>e===ps.id?ps.freeWeek:Co.find(t=>t.id===e)?.week??null;Ro=e=>e===1?"tomorrow":`in ${e} days`});function fs(e,{supporter:t=!1,today:i=1}={}){return Rp.includes(e.id)?Ap(e.id,i,t):{state:e.supporters&&!t?"locked":"open",days:null,early:!1}}function ms(e){let t=Cp.filter(r=>fs(r,e).state!=="hidden"),i=r=>Rp.includes(r.id)?fs(r,e).state==="next"?1:-1-Co.findIndex(a=>a.id===r.id):2;return t.sort((r,a)=>i(r)-i(a))}var Cp,Ch,Rp,Lp=_t(()=>{Ah();Cp=Object.freeze([{id:"exit",name:"Take the Exit",who:"solo",soft:"#6FC3FF",rule:"Pick one of 4 answers. If it's one of the 3 most popular, you lose all your stars.",href:"/play?mode=exit",steps:[{ms:1900,say:"You get 4 answers. Some of them are top 3."},{ms:1500,say:"Pick one that isn't top 3 and you win stars."},{ms:2200,say:"You can stop and keep your stars, or keep going to win more."},{ms:1900,say:"Pick a top 3 answer and you lose all your stars."}]},{id:"endless",name:"Endless",who:"solo",soft:"#FFC654",rule:"The questions keep coming until you're out.",href:"/play?mode=endless",steps:[{ms:800},{ms:800},{ms:800},{ms:1300}]},{id:"satnav",name:"Lying Sat Nav",who:"solo",soft:"#FF86CB",rule:"The sat nav gives you the answers, but one of them is a top 3 answer.",lose:"You lose if you say a top 3 answer or run out of time.",href:"/play?mode=satnav",steps:[{ms:2e3,say:"The sat nav gives you an answer to every question."},{ms:1500,say:"Most of them are safe."},{ms:2100,say:"One of them is a top 3 answer."},{ms:1900,say:"Say that one and you're out."}]},{id:"mirror",name:"Don't Look Back",who:"solo",soft:"#FF8F8F",rule:"As the timer goes down, the truck gets closer. The timer never resets.",lose:"You lose if it reaches you or you say a top 3 answer.",href:"/play?mode=mirror",steps:[{ms:1700,say:"There's a truck behind you."},{ms:1500,say:"As the timer goes down, the truck gets closer."},{ms:1500,say:"Each answer gives you some time back, but less every time."},{ms:1400,say:"If it reaches you, you're out. There's a loud jumpscare."}]},{id:"flat",name:"Flat Tyre",who:"solo",soft:"#FF9F57",rule:"Every question, there's one more letter you can't use.",lose:"You lose if you say a top 3 answer or run out of time.",href:"/play?mode=flat",steps:[{ms:1700,say:"Every question, there's one more letter you can't use."},{ms:1900,say:"You can't say cat without an A or a T."},{ms:2e3,say:"Dog still works."}]},{id:"rush",name:"Rush Hour",who:"solo",supporters:!0,soft:"#F6E267",rule:"The top 5 answers are banned and you get less time.",href:"/play?mode=endless&kind=rush",steps:[{ms:1500,say:"Normally, the top 3 answers are banned."},{ms:1700,say:"Here, the top 5 are banned."},{ms:1700,say:"You get less time to answer too."}]},{id:"beyond",name:"Beyond the City",who:"solo",supporters:!0,soft:"#C9B8FF",rule:"10 harder questions, with a new set every week.",href:null,steps:[{ms:1700,say:"10 harder questions. The first few are by the coast."},{ms:1700,say:"Then you reach the desert."},{ms:2e3,say:"The last ones are in outer space."}]},{id:"past",name:"Past games",who:"solo",soft:"#7FE3DA",rule:"Play the questions from days you missed.",href:null,steps:[{ms:1300},{ms:1300},{ms:1500}]},{id:"same",name:"Same Road",who:"friend",soft:"#8FF0A8",rule:"You both have to pick the same answer without talking.",lose:"You lose after 3 wrong goes.",href:"/play?mode=same",steps:[{ms:1800,say:"You each pick an answer in secret."},{ms:1700,say:"Pick the same one and you get a point."},{ms:1500,say:"It can't be a top 3 answer."},{ms:1800,say:"Get it wrong 3 times and you're out."}]},{id:"trap",name:"Set the Trap",who:"friend",soft:"#FF7FA6",rule:"Your friend guesses what you'll say. If they're right, you lose.",lose:"You also lose if you say a top 3 answer or run out of time.",href:"/play?mode=trap",steps:[{ms:2e3,say:"Your friend picks the answer they think you'll give."},{ms:1700,say:"You answer without knowing what they picked."},{ms:1800,say:"If you say their answer, you're out."}]}]),Ch=e=>Cp.find(t=>t.id===e)||null,Rp=[ps.id,...Co.map(e=>e.id)]});var mr,OA,FA,BA,zA,gs=_t(()=>{mr=Object.freeze([{id:"downtown",name:"Downtown",minSafe:0},{id:"backstreets",name:"Back Streets",minSafe:2},{id:"overpass",name:"The Overpass",minSafe:4},{id:"tunnels",name:"The Tunnels",minSafe:6},{id:"pass",name:"The Pass",minSafe:8},{id:"openroad",name:"Open Road",minSafe:10}].map((e,t)=>Object.freeze({...e,index:t}))),OA=Object.freeze([15,15,15,15,13,13,12,12,10,10]),FA=Object.freeze([{id:"coast",name:"The Coast",minSafe:0},{id:"desert",name:"The Desert",minSafe:3},{id:"space",name:"Outer Space",minSafe:6},{id:"stars",name:"The Last Star",minSafe:10}].map((e,t)=>Object.freeze({...e,index:t}))),BA=Object.freeze([14,14,14,12,12,12,11,11,10,10]),zA=Object.freeze([10,10,10,9,9,8,8,7,7,7])});function jy(e){return e.toLowerCase().replace(/0/g,"o").replace(/1/g,"i").replace(/3/g,"e").replace(/4/g,"a").replace(/5/g,"s").replace(/7/g,"t").replace(/8/g,"b")}function qy(e){let i=String(e||"").split("_").map(n=>jy(n.replace(/^\d+|\d+$/g,""))).filter(Boolean),r=i.join(""),a=r;for(let n of Pp)a=a.split(n).join("-");if(Vy.some(n=>a.includes(n)))return!0;for(let n of[...i,r]){for(let s of Pp)n=n.split(s).join("-");for(let s of n.split("-").filter(Boolean))if(Wy.some(o=>s===o||s===`${o}s`||s.startsWith(o)&&/^(er|ers|ed|ing|y|hole|head|face|wipe)$/.test(s.slice(o.length))||s.endsWith(o)&&s.length-o.length<=4))return!0}return!1}function Rh(e){let t=String(e??"").trim();return t.length<3?{ok:!1,reason:"Too short: 3 or more."}:t.length>12?{ok:!1,reason:"Too long: 12 at most."}:Hy.test(t)?/\d/.test(t)?qy(t)?{ok:!1,reason:"That name isn't allowed. Try another."}:{ok:!0,name:t}:{ok:!1,reason:"Add a number."}:{ok:!1,reason:"Letters, numbers and _ only."}}var Hy,Vy,Wy,Pp,Ip=_t(()=>{Hy=/^[A-Za-z0-9_]+$/,Vy=["fuck","fuk","fck","shit","cunt","bitch","bastard","penis","vagina","pussy","twat","wank","slut","whore","porn","rape","nazi","hitler","nigg","retard","bollock","tosser","dildo","wanker"],Wy=["ass","arse","tit","tits","cum","sex","poo","poop","dick","cock","hell","kill","piss","crap","damn","boob","fag","spaz","paki","chink","kkk","prick","nude","suicide","butt","balls","knob","turd"],Pp=["michelle","rochelle","cassie","cassidy","pooja","arsenal","titan","hancock","peacock","scunthorpe","cumbria","cumber","kassim","lassie","hellboy","dickinson","dickens","sextant","class","pass","grass","glass","mass","bass","brass","hello","shell","skill","title","scrap","cocktail","assist","assassin","spoon","pool","poodle","essex","sussex","titanic","helen","button","butter","knobby","shitake","cockpit","dickson","hellas","sassy","jessica","vanessa","melissa","larissa","clarissa","nicholas","thomas","douglas","cumming","buttercup","grasshopper","compass","bassist","massive","passion"]});function Np(){let e=new Map;return{getItem:t=>e.has(t)?e.get(t):null,setItem:(t,i)=>{e.set(t,String(i))}}}function Xy(){try{return globalThis.localStorage||null}catch{return null}}function Lh(e){let t=gr(e)?e:{},i={...Ph};if(gr(t.settings))for(let v of Object.keys(Ph))typeof t.settings[v]=="boolean"&&(i[v]=t.settings[v]);let r={};if(gr(t.results))for(let[v,m]of Object.entries(t.results))gr(m)&&/^\d+$/.test(v)&&(r[v]=m);let a=Array.isArray(t.secrets)?[...new Set(t.secrets.filter(dn))]:[],n=Number.isFinite(t.endlessBest)&&t.endlessBest>0?Math.floor(t.endlessBest):0,s=gr(t.endlessBests)?t.endlessBests:{},o=v=>Number.isFinite(s[v])&&s[v]>0?Math.floor(s[v]):0,l={calm:o("calm"),rush:o("rush")},c=v=>{let m={};if(gr(v))for(let[g,_]of Object.entries(v))/^\d+$/.test(g)&&gr(_)&&(_.declined===!0||gr(_.summary))&&(m[g]=_);return m},h=v=>Array.isArray(v)?[...new Set(v.filter(dn))]:[],u=gr(t.unlocks)?t.unlocks:{},d={cars:h(u.cars),badges:h(u.badges),car:dn(u.car)?u.car:"light"},p=t.supporter===!0;!p&&d.car==="supporter"&&(d.car="light");let f=typeof t.username=="string"&&Rh(t.username).ok?t.username:null;return{results:r,redemption:c(t.redemption),yesterday:c(t.yesterday),tutorialSeen:t.tutorialSeen===!0,settings:i,secrets:a,endlessBest:n,endlessBests:l,username:f,usernameAsked:t.usernameAsked===!0,unlocks:d,supporter:p}}function Up(e=Xy()){let t=e&&typeof e.getItem=="function"&&typeof e.setItem=="function"?e:Np(),i=Np();function r(){let o=null;try{o=t.getItem(Lo)}catch{t=i,o=t.getItem(Lo)}if(!o)return Lh(null);try{return Lh(JSON.parse(o))}catch{return Lh(null)}}function a(o){let l=JSON.stringify(o);try{t.setItem(Lo,l)}catch{t=i,t.setItem(Lo,l)}}let n=o=>{let l=o?.district?.id,c=mr.find(h=>h.id===l);return c?c.index:-1};function s(o,l,c){let h=r(),u=String(l);return h[o][u]||(h[o][u]=c,a(h)),Ur(h[o][u])}return{getProfile:()=>r(),saveResult(o,l,c){let h=r(),u=String(o);return h.results[u]||(h.results[u]={runNumber:o,dateKey:l,summary:Ur(c),savedAt:Date.now()},a(h)),Ur(h.results[u])},getResult(o){let l=r().results[String(o)];return l?Ur(l):null},streak(o){let l=new Set(Object.keys(r().results).map(Number));if(l.size===0)return 0;let c=Math.max(...l);if(Number.isInteger(o)&&c<o-1)return 0;let h=0;for(;l.has(c-h);)h+=1;return h},bestDistrict(){let o=-1;for(let l of Object.values(r().results))o=Math.max(o,n(l.summary));return o>=0?mr[o]:null},getUnlocks(){let o=r();return{...Ur(o.unlocks),cars:[...o.unlocks.cars,...o.supporter?["supporter"]:[]]}},isSupporter:()=>r().supporter,setSupporter(o){let l=r();l.supporter!==!!o&&(l.supporter=!!o,a(l))},addUnlocks({cars:o=[],badges:l=[]}={}){let c=r(),h={cars:o.filter(u=>dn(u)&&!c.unlocks.cars.includes(u)),badges:l.filter(u=>dn(u)&&!c.unlocks.badges.includes(u))};return(h.cars.length||h.badges.length)&&(c.unlocks.cars.push(...h.cars),c.unlocks.badges.push(...h.badges),a(c)),h},setCar(o){let l=r();return o!=="light"&&!l.unlocks.cars.includes(o)&&!(o==="supporter"&&l.supporter)?l.unlocks.car:(l.unlocks.car=o,a(l),o)},getUsername:()=>r().username,setUsername(o){let l=r();if(o===null)return l.username=null,l.usernameAsked=!0,a(l),{ok:!0,name:null};let c=Rh(o);return c.ok&&(l.username=c.name,l.usernameAsked=!0,a(l)),c},usernameAsked:()=>r().usernameAsked,markUsernameAsked(){let o=r();o.usernameAsked||(o.usernameAsked=!0,a(o))},plateInfo(){let o=r(),l=-1,c=null;for(let[h,u]of Object.entries(o.results)){let d=[u.summary,o.redemption[h]?.summary].filter(Boolean);for(let p of d)l=Math.max(l,n(p)),p.status==="escaped"&&u.dateKey&&(!c||u.dateKey<c)&&(c=u.dateKey)}return{bestDistrictId:l>=0?mr[l].id:null,escapedOn:c,supporter:o.supporter}},addSecrets(o){if(!Array.isArray(o))return 0;let l=r(),c=new Set(l.secrets),h=0;for(let u of o)dn(u)&&!c.has(u)&&(c.add(u),l.secrets.push(u),h+=1);return h&&a(l),h},getRedemption(o){let l=r().redemption[String(o)];return l?Ur(l):null},saveRedemption(o,l){return s("redemption",o,{summary:Ur(l)})},declineRedemption(o){return s("redemption",o,{declined:!0})},getYesterday(o){let l=r().yesterday[String(o)];return l?Ur(l):null},saveYesterday(o,l){return s("yesterday",o,{summary:Ur(l)})},secretsFound:()=>[...r().secrets],endlessBest:(o="normal")=>o==="normal"?r().endlessBest:r().endlessBests[o]||0,saveEndlessBest(o,l="normal"){let c=r(),h=Number.isFinite(o)?Math.floor(o):0;return l!=="normal"?(h>(c.endlessBests[l]||0)&&(c.endlessBests[l]=h,a(c)),c.endlessBests[l]||0):(h>c.endlessBest&&(c.endlessBest=h,a(c)),c.endlessBest)},markTutorialSeen(){let o=r();o.tutorialSeen=!0,a(o)},tutorialSeen:()=>r().tutorialSeen,getSettings:()=>({...r().settings}),setSettings(o){let l=r();if(gr(o))for(let c of Object.keys(Ph))typeof o[c]=="boolean"&&(l.settings[c]=o[c]);return a(l),{...l.settings}}}}var Lo,Ph,gr,dn,Ur,Dp=_t(()=>{gs();Ip();Lo="detour:v1",Ph=Object.freeze({sound:!0,colorblind:!1,scares:!0});gr=e=>e!==null&&typeof e=="object"&&!Array.isArray(e),dn=e=>typeof e=="string"&&e.length>0,Ur=e=>e===void 0?e:JSON.parse(JSON.stringify(e))});function pn(){return!!(Op&&Op.matches)}var Op,vs=_t(()=>{Op=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null});function Fp(){let e=".glass, .card, .r-panel, .compare, .board, .nsign__board";if(pn())return;addEventListener("pointermove",i=>{if(i.pointerType==="touch")return;let r=i.target.closest?.(e);if(!r)return;let a=r.getBoundingClientRect(),n=(i.clientX-a.left)/a.width,s=(i.clientY-a.top)/a.height;r.style.setProperty("--lx",`${(n*100).toFixed(1)}%`),r.style.setProperty("--ly",`${(s*100).toFixed(1)}%`),"tilt"in r.dataset&&(r.style.setProperty("--tx",`${((.5-s)*7).toFixed(2)}deg`),r.style.setProperty("--ty",`${((n-.5)*9).toFixed(2)}deg`))},{passive:!0}),document.addEventListener("pointerout",i=>{let r=i.target.closest?.("[data-tilt]");!r||r.contains(i.relatedTarget)||(r.style.setProperty("--tx","0deg"),r.style.setProperty("--ty","0deg"))});let t=!1;addEventListener("scroll",()=>{t||(t=!0,requestAnimationFrame(()=>{t=!1;for(let i of document.querySelectorAll(e)){let r=i.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||i.matches(":hover"))continue;let a=1-(r.top+r.height/2)/innerHeight;i.style.setProperty("--lx",`${(a*130-15).toFixed(1)}%`),i.style.setProperty("--ly","0%")}}))},{passive:!0})}var Bp=_t(()=>{vs()});var ii,zp,wi,$A,$y,Ih,ys=_t(()=>{ii=(e,t="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${t}>${e}</svg>`,zp="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z",wi={streak:ii('<path d="M7 21c0-5 10-6 10-11a5 5 0 0 0-10 0"/><path d="M12 3v2"/><circle cx="7" cy="10" r="1.2" fill="currentColor"/>'),help:ii('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><circle cx="12" cy="17.3" r="0.6" fill="currentColor"/>'),settings:ii('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h4"/><path d="M12 17h8"/><circle cx="10" cy="17" r="2"/>'),close:ii('<path d="M6 6l12 12M18 6L6 18"/>'),check:ii('<path d="M5 12.5l4.5 4.5L19 7"/>'),cross:ii('<path d="M6 6l12 12M18 6L6 18"/>'),share:ii('<path d="M12 15V3"/><path d="M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),fuel:ii('<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M3 21h12"/><path d="M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 7h4"/>'),sun:ii('<circle cx="12" cy="15" r="4"/><path d="M3 19h18M12 6v2M5.6 9.6l1.4 1.4M18.4 9.6 17 11"/>'),soundOn:ii('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>'),soundOff:ii('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),map:ii('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),play:ii('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>'),loop:ii('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 3.5v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20.5v-5h5"/>'),star:ii(`<path d="${zp}" fill="currentColor" stroke="none"/>`),goldStar:ii(`<path d="${zp}" fill="var(--gold)" stroke="var(--secret)" stroke-width="1.6"/>`)},$A={close:wi.star,side:ii('<path d="M7 21v-8a5 5 0 0 1 5-5h6"/><path d="M15 5l3 3-3 3"/>'),alley:ii('<path d="M10 21c0-3.5 5-3.5 5-7s-5-3.5-5-7 2-4 2-4"/>'),secret:ii('<path d="M3 20h3c6 0 6-11 15-11"/><path d="M17 2.5v3.5M15.25 4.25h3.5"/><path d="M11 3v2M10 4h2" stroke-width="1.6"/>')},$y=Object.freeze({close:{line:"Just outside the top 3. You get a star.",tag:"Just outside top 3",say:"Just outside the top 3. You get a star."},side:{line:"Safe",tag:"Safe",say:""},alley:{line:"Safe. Not many people say that.",tag:"Uncommon",say:"Not many people say that."},secret:{line:"Secret road. You get a gold star.",tag:"Secret road",say:"Secret road. You get a gold star."}}),Ih=(e,t)=>e.replace("<svg",`<svg width="${t}" height="${t}"`)});function Gp(){if(Ht)return Ht;let e=typeof window<"u"&&(window.AudioContext||window.webkitAudioContext);if(!e)return null;try{Ht=new e,Ra=Ht.createGain(),Ra.gain.value=No?.9:0;let t=Ht.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,Ra.connect(t).connect(Ht.destination),Io=Ht.createGain(),Io.connect(Ra),fn=Ht.createGain(),fn.gain.value=0,fn.connect(Ra),Dh=Ht.createBuffer(1,Ht.sampleRate,Ht.sampleRate);let i=Dh.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1}catch{Ht=null}return Ht}function Hp(){let e=()=>{let t=Gp();t&&t.state==="suspended"&&t.resume().catch(()=>{})};["pointerdown","keydown","touchend"].forEach(t=>addEventListener(t,e,{capture:!0,passive:!0}))}function Vp(e){No=!!e,Ra&&Ht&&Ra.gain.setTargetAtTime(No?.9:0,Ht.currentTime,.03)}function Rt({freq:e=440,to:t=e,dur:i=.14,type:r="sine",gain:a=.06,delay:n=0,attack:s=.008,out:o=null}){if(Oh())try{let l=Ht.currentTime+n,c=Ht.createOscillator(),h=Ht.createGain();c.type=r,c.frequency.setValueAtTime(e,l),t!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(t,1),l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(a,l+s),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(o||Io),c.start(l),c.stop(l+i+.03)}catch{}}function vr({dur:e=.08,gain:t=.05,delay:i=0,type:r="bandpass",freq:a=2e3,to:n=a,q:s=1,attack:o=.002,out:l=null}){if(Oh())try{let c=Ht.currentTime+i,h=Ht.createBufferSource();h.buffer=Dh;let u=Ht.createBiquadFilter();u.type=r,u.Q.value=s,u.frequency.setValueAtTime(a,c),n!==a&&u.frequency.exponentialRampToValueAtTime(Math.max(n,20),c+e);let d=Ht.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(t,c+o),d.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u).connect(d).connect(l||Io),h.start(c,Math.random()*.5),h.stop(c+e+.03)}catch{}}function Uh(e=.15,t=1.2){if(!Oh()||!Nh)return;let i=Ht.currentTime;fn.gain.cancelScheduledValues(i),fn.gain.setTargetAtTime(Nh.level*e,i,.05),fn.gain.setTargetAtTime(Nh.level,i+t,.4)}var Ht,Ra,Io,fn,Dh,No,Nh,Oh,kp,Po,La,Fh=_t(()=>{Ht=null,Ra=null,Io=null,fn=null,Dh=null,No=!0,Nh=null;Oh=()=>No&&Gp()&&Ht.state==="running";kp=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760],Po=(e,t=.04)=>e*(1+(Math.random()*2-1)*t);La={key(){vr({dur:.03,gain:.05,type:"highpass",freq:Po(3200,.12),q:.7}),Rt({freq:Po(1900,.06),to:1200,dur:.025,type:"triangle",gain:.012})},backspace(){vr({dur:.04,gain:.04,type:"bandpass",freq:1400,to:900,q:1.5})},press(){Rt({freq:190,to:110,dur:.07,type:"sine",gain:.12,attack:.003}),vr({dur:.03,gain:.05,type:"bandpass",freq:2600,q:1.2})},submit(){Rt({freq:150,to:70,dur:.12,type:"sine",gain:.16,attack:.002}),vr({dur:.05,gain:.06,type:"lowpass",freq:900,q:.7}),Rt({freq:600,to:420,dur:.05,type:"triangle",gain:.025,delay:.01})},thud(e=!1){Rt({freq:e?70:82,to:38,dur:e?.5:.32,type:"sine",gain:e?.26:.2,attack:.003}),vr({dur:.12,gain:.05,type:"lowpass",freq:380,q:.8})},climbTick(e=0,t=1){Rt({freq:1200+e*60,dur:.035,type:"square",gain:.018*t})},safe(e=1){Rt({freq:2300,dur:.018,type:"square",gain:.02}),Rt({freq:1700,dur:.018,type:"square",gain:.016,delay:.09});let t=kp[Math.min(kp.length-1,Math.max(0,e-1))];Rt({freq:t,dur:.18,type:"triangle",gain:.07,delay:.14}),Rt({freq:t*1.5,dur:.22,type:"sine",gain:.035,delay:.2}),vr({dur:.45,gain:.05,type:"bandpass",freq:500,to:2600,q:.9,attack:.15,delay:.12})},star(e=1){La.safe(e),[1568,2093,2637].forEach((t,i)=>Rt({freq:t,dur:.16,type:"sine",gain:.03,delay:.32+i*.06}))},secret(){Uh(.02,2.4),[523.25,659.25,783.99,1046.5,1318.51,1567.98,2093].forEach((t,i)=>{Rt({freq:t,dur:1.4-i*.08,type:"sine",gain:.05,delay:.1+i*.085,attack:.03}),Rt({freq:t*2.005,dur:.9,type:"sine",gain:.012,delay:.14+i*.085,attack:.05})}),vr({dur:1.6,gain:.025,type:"highpass",freq:6e3,q:.5,attack:.4,delay:.1})},crash(){Rt({freq:330,to:90,dur:.16,type:"square",gain:.07,attack:.002}),Rt({freq:120,to:60,dur:.2,type:"sine",gain:.16,attack:.002});for(let e=0;e<6;e++){let t=.16+e*(.09-e*.008);vr({dur:.03,gain:.05*(1-e/7),type:"bandpass",freq:Po(5200,.15),q:8,delay:t}),Rt({freq:Po(3400,.1),dur:.03,type:"triangle",gain:.012*(1-e/7),delay:t})}Rt({freq:392,to:370,dur:.16,type:"square",gain:.025,delay:.62}),Rt({freq:330,to:294,dur:.3,type:"square",gain:.025,delay:.8})},gridlock(){Uh(0,3.5),vr({dur:.7,gain:.07,type:"bandpass",freq:3200,to:2200,q:12,attack:.02}),Rt({freq:2900,to:2300,dur:.6,type:"sawtooth",gain:.008,attack:.02}),[[311,.55],[370,.7],[277,.82],[415,.95],[330,1.05],[294,1.15]].forEach(([e,t],i)=>{Rt({freq:e,dur:.5+i*.05,type:"square",gain:.022,delay:t,attack:.01}),Rt({freq:e*1.26,dur:.5+i*.05,type:"square",gain:.014,delay:t,attack:.01})}),Rt({freq:110,to:28,dur:1.4,type:"sawtooth",gain:.05,delay:1.6,attack:.05}),vr({dur:1.2,gain:.03,type:"lowpass",freq:300,to:60,delay:1.6,attack:.05})},heartbeat(e=!1){let t=i=>{Rt({freq:62,to:44,dur:.14,type:"sine",gain:.22,delay:i,attack:.006}),Rt({freq:58,to:42,dur:.12,type:"sine",gain:.15,delay:i+.2,attack:.006})};t(0),e&&t(.5)},tick(){La.heartbeat(!1)},deadend(){La.crash()},escape(){Uh(0,8);let e=.21;[659.25,783.99,880,1046.5,987.77,880,783.99,880,1046.5,1318.51].forEach((i,r)=>Rt({freq:i,dur:e*1.8,type:"triangle",gain:.06,delay:.2+r*e,attack:.02})),[[261.63,329.63,392],[349.23,440,523.25],[392,493.88,587.33],[523.25,659.25,783.99]].forEach((i,r)=>{i.forEach(a=>Rt({freq:a,dur:e*2.6,type:"sine",gain:.035,delay:.2+r*e*2.5,attack:.08})),Rt({freq:i[0]/2,dur:e*2.4,type:"triangle",gain:.06,delay:.2+r*e*2.5,attack:.02})}),[0,1,2].forEach(i=>Rt({freq:2400+i*300,to:3200,dur:.08,type:"sine",gain:.012,delay:2.4+i*.13}))}}});function Wp(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return t>>>0}function jp(e,t=[],i=-1){let r=new Set(t.map(String)),a=Bh.map(s=>({id:s.id,name:s.name,index:s.index,roads:[],cleared:i>s.index})),n=Object.fromEntries(a.map(s=>[s.id,s]));for(let s of e||[]){let o=[...r].filter(l=>l.startsWith(`${s.id}:`)).length;for(let l=0;l<(s.roads||0);l++){let c=`${s.id}#${l}`;n[Yy(s.id)].roads.push({key:c,found:l<o,seed:Wp(c)})}}for(let s of a)s.found=s.roads.filter(o=>o.found).length;return{areas:a,escaped:i>=5,found:a.reduce((s,o)=>s+o.found,0),total:a.reduce((s,o)=>s+o.roads.length,0)}}var xs,zh,Bh,Yy,qp=_t(()=>{gs();xs=[{id:"light",name:"Gold light",color:"#F5B83D",how:"Your first car."},{id:"daredevil",name:"Daredevil",color:"#FF5A3D",how:"Give 3 answers just outside the top 3 in one game."},{id:"skyrunner",name:"Skyrunner",color:"#C9B8FF",how:"Find 3 secret roads in one game."},{id:"photofinish",name:"Photo finish",color:"#4FE0B6",how:"Answer with less than 2 seconds left."},{id:"ghost",name:"Ghost",color:"#DCE6FF",how:"Get all 10 on a redemption."},{id:"nightbus",name:"Night bus",color:"#6FA8FF",how:"Get 25 in a row in Endless with the timer on."},{id:"supporter",name:"Supporter",color:"#FF6FB5",how:"For supporters.",supporters:!0},{id:"legend",name:"Legend",color:"#FFE7A3",how:"Get all 10 on the daily game."}],zh=[{id:"mushroom",name:"The Mushroom",how:"You said a top 3 answer on question 1."},{id:"sheep",name:"Sheep",how:"You said the #1 answer."},{id:"oneaway",name:"So close",how:"You said the #3 answer."},{id:"exitsight",name:"Exit in sight",how:"You lost on question 9 or 10."},{id:"empty",name:"Running on empty",how:"You ran out of time."},{id:"crashtest",name:"Crash test dummy",how:"You gave 5 answers to one question that weren't on our list."},{id:"dejavu",name:"D\xE9j\xE0 vu",how:"You tried an answer you'd already used."}];Bh=mr.filter(e=>e.id!=="openroad"),Yy=e=>Bh[Wp(String(e))%Bh.length].id});function Xp(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e4/1e4)}function Jy(e){let t=e.areas.length,i=_s+t*ra,r=s=>_s+(t-1-s)*ra,a="";a+=`<g class="map__open${e.escaped?" is-lit":""}">
    <rect x="0" y="0" width="${rr}" height="${_s}" rx="10"/>
    <circle class="map__sun" cx="${rr-46}" cy="${_s-8}" r="16"/>
    <text x="14" y="26" class="map__name">Open Road</text>
    <text x="14" y="44" class="map__count">${e.escaped?"You got all 10":"Get all 10 to light this up"}</text>
  </g>`,e.areas.forEach((s,o)=>{let l=r(o),c=Xp(s.index*977+13),h="";for(let d=0;d<16;d++){let p=8+c()*(rr-40),f=10+c()*22,v=8+c()*26;Math.abs(p+f/2-rr/2)<24||(h+=`<rect class="map__block" x="${p.toFixed(1)}" y="${(l+ra-10-v).toFixed(1)}" width="${f.toFixed(1)}" height="${v.toFixed(1)}" rx="2"/>`)}let u="";s.roads.forEach(d=>{let p=Xp(d.seed),f=p()<.5,v=rr/2+(f?-8:8),m=f?20+p()*80:rr-20-p()*80,g=l+22+p()*(ra-40),_=g-14-p()*16;u+=d.found?`<path class="map__secret is-found" d="M${v} ${(g+10).toFixed(1)} Q${((v+m)/2).toFixed(1)} ${_.toFixed(1)} ${m.toFixed(1)} ${g.toFixed(1)}"/>`:`<circle class="map__dot" cx="${m.toFixed(1)}" cy="${g.toFixed(1)}" r="1.6"/>`}),a+=`<g class="map__area${s.cleared?" is-cleared":""}">
      <rect class="map__ground" x="0" y="${l+2}" width="${rr}" height="${ra-4}" rx="10"/>
      ${h}${u}
      <text x="14" y="${l+22}" class="map__name">${Pa(s.name)}</text>
      <text x="14" y="${l+38}" class="map__count">${s.found} of ${s.roads.length} secret roads</text>
    </g>`});let n=`M${rr/2} ${i}`;for(let s=0;s<=t;s++){let o=i-s*ra-(s===t?ra-_s+20:0);n+=` S${rr/2+(s%2?16:-16)} ${o+ra/2} ${rr/2} ${o}`}return a+=`<path class="map__main" d="${n}"/>`,`<svg class="map" viewBox="0 0 ${rr} ${i}" role="img" aria-label="Your map: ${e.found} of ${e.total} secret roads found">${a}</svg>`}function Ky(e,t){return`<svg class="car__art" viewBox="0 0 68 44" aria-hidden="true">
    <path d="${Zy}" fill="${t?"#2A3058":e}"/>
    <path d="M22 16 L33 15.5 Q38 15.5 41 19 L43 21 L20 21 Z" fill="${t?"#1E2346":"rgba(15,18,44,0.55)"}"/>
    <circle cx="18" cy="33" r="5" fill="#0F122C"/><circle cx="50" cy="33" r="5" fill="#0F122C"/>
    ${t?'<text x="34" y="29" text-anchor="middle" class="car__q">?</text>':'<circle cx="60" cy="27" r="2.2" fill="#FFF6D8"/>'}
  </svg>`}function Qy(e){let t=new Set(["light",...e.cars]);return`<p class="city__lead">Unlock cars as you play. Tap one to use it.</p>
  <ul class="garage">${xs.map(i=>{let r=t.has(i.id),a=e.car===i.id;return`<li><button class="car${r?"":" is-locked"}${a?" is-on":""}" type="button" data-car="${i.id}" ${r?"":"disabled"} aria-pressed="${a}">
      ${Ky(i.color,!r)}
      <span class="car__name">${r||i.supporters?Pa(i.name):"Locked"}</span>
      <span class="car__how">${r?a?"In use":Pa(i.how):i.supporters?Pa(i.how):"???"}</span>
    </button></li>`}).join("")}</ul>`}function ex(e){let t=new Set(e.badges);return`<p class="city__lead">Badges for losing badly.</p>
  <ul class="shame">${zh.map(i=>{let r=t.has(i.id);return`<li class="badge${r?"":" is-locked"}">
      <span class="badge__medal" aria-hidden="true">${r?Pa(i.name[0]==="T"&&i.name.startsWith("The ")?i.name[4]:i.name[0]):"?"}</span>
      <span class="badge__name">${r?Pa(i.name):"Locked"}</span>
      <span class="badge__how">${r?Pa(i.how):""}</span>
    </li>`}).join("")}</ul>`}function $p(e,{questions:t=[],bestIndex:i=-1,tab:r="map",onCar:a=()=>{}}={}){let n=document.createElement("dialog");n.className="sheet city",n.setAttribute("aria-labelledby","city-title");let s=c=>{let h=o(()=>e.getUnlocks(),{cars:[],badges:[],car:"light"}),u=jp(t,o(()=>e.secretsFound(),[]),i),d=[["map","Map"],["garage","Cars"],["shame","Badges"]],p={map:`${u.found}/${u.total}`,garage:`${1+h.cars.length}/${xs.length}`,shame:`${h.badges.length}/${zh.length}`};n.innerHTML=`<div class="sheet__inner">
      <div class="sheet__head"><h2 id="city-title">Your collection</h2><button class="sheet__close" type="button" data-close aria-label="Close">\xD7</button></div>
      <div class="city__tabs" role="tablist">${d.map(([f,v])=>`<button type="button" role="tab" class="city__tab${c===f?" is-on":""}" aria-selected="${c===f}" data-tab="${f}">${v} <span class="num">${p[f]}</span></button>`).join("")}</div>
      <div class="city__panel" role="tabpanel">
        ${c==="map"?`<p class="city__lead">Rare answers open secret roads. Each one you find lights up here.</p>${Jy(u)}`:c==="garage"?Qy(h):ex(h)}
      </div>
    </div>`};function o(c,h){try{return c()??h}catch{return h}}let l=r;return s(l),n.addEventListener("click",c=>{if(c.target===n||c.target.closest("[data-close]")){n.close();return}let h=c.target.closest("[data-tab]");if(h){l=h.dataset.tab,s(l),n.querySelector(`[data-tab="${l}"]`)?.focus();return}let u=c.target.closest("[data-car]");u&&!u.disabled&&(o(()=>e.setCar(u.dataset.car)),a(u.dataset.car),s("garage"),n.querySelector(`[data-car="${u.dataset.car}"]`)?.focus())}),n.addEventListener("close",()=>n.remove()),document.body.appendChild(n),n.showModal(),n}var Pa,rr,ra,_s,Zy,Yp,kh=_t(()=>{qp();Pa=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);rr=320,ra=92,_s=64;Zy="M6 30 L10 21 Q13 15 20 14 L34 13 Q40 13 45 18 L52 22 Q60 23 62 27 L62 31 Q62 33 60 33 L56 33 A6 6 0 0 0 44 33 L24 33 A6 6 0 0 0 12 33 L8 33 Q6 33 6 30 Z";Yp=e=>(xs.find(t=>t.id===e)||xs[0]).color});var aa,Gh=_t(()=>{aa=Object.freeze({name:"Swerved",mark:"S",logo:"./img/logo.svg",logoWidth:1077,logoHeight:234,launchDate:self.TEST.launch,paidName:"Supporter",paidPage:"Premium",priceMinor:499,currency:"gbp",priceLabel:"\xA34.99",sellerName:"",sellerAddress:"",contactEmail:"",policyDate:"28 December 2026"})});var Jp=_t(()=>{});var Zp=_t(()=>{Jp()});function Kp(e,t=0){let i=Object.entries(e?.results||{}).map(([o,l])=>[Number(o),Math.max(0,Math.min(10,Number(l.summary?.safeCount)||0))]).sort((o,l)=>o[0]-l[0]);if(!i.length)return null;let r=Array(11).fill(0),a=0,n=0,s=null;for(let[o,l]of i)r[l]++,n=s===o-1?n+1:1,a=Math.max(a,n),s=o;return{played:i.length,streak:t,best:a,average:i.reduce((o,l)=>o+l[1],0)/i.length,counts:r}}function Qp(e,t=null,{title:i="Your games"}={}){let r=Math.max(...e.counts),a=(n,s)=>`<div><dd class="num">${n}</dd><dt>${s}</dt></div>`;return`<section class="${i?"r-panel ":""}r-you"${i?' aria-labelledby="r-you-h"':""}>
    ${i?`<h2 class="r-h" id="r-you-h">${i}</h2>`:""}
    <dl class="r-figs">${a(e.played,e.played===1?"Game":"Games")}${a(e.streak,"Day streak")}${a(e.best,"Best streak")}${a(e.average.toFixed(1).replace(/\.0$/,""),"Average")}</dl>
    <ol class="r-cols" aria-label="How often you've had each score">${e.counts.map((n,s)=>`<li class="${s===t?"is-today":""}${n?"":" is-empty"}" style="--h:${(n/r).toFixed(3)};--i:${s}"><span class="r-cols__n num" aria-hidden="true">${n||""}</span><span class="r-cols__bar" aria-hidden="true"></span><span class="r-cols__x num" aria-hidden="true">${s}</span><span class="sr-only">${s} out of 10: ${n} ${n===1?"time":"times"}</span></li>`).join("")}</ol>
  </section>`}var ef=_t(()=>{Fh();vs();ys();Zp()});function ri(e,t){try{let i=e();return i===void 0?t:i}catch{return t}}function Hh(e){let t=e||{};document.documentElement.classList.toggle("cb",!!t.colorblind),Vp(!!t.sound)}function tf({store:e,districts:t=[],homeHref:i="./",runNumber:r,onIntro:a=null,onTour:n=null}={}){Hh(ri(()=>e.getSettings(),{})),Hp(),addEventListener("click",x=>{let T=x.target.closest&&x.target.closest("button, a.btn, a.link-btn");T&&!T.disabled&&T.id!=="q-go"&&!T.hasAttribute("data-mute")&&La.press()},!0);let s=document.createElement("header");s.className="topbar";let o=document.body.classList,l=new URLSearchParams(self.PAGE.search).has("mode"),c=[["/","Daily game",o.contains("home")||o.contains("play")&&!l],["/roads","Game modes",o.contains("roads")||o.contains("play")&&l]];s.innerHTML=`
    <a class="wordmark" href="${i}" aria-label="${Wh(aa.name)} home"><img src="${aa.logo}" alt="" width="${aa.logoWidth}" height="${aa.logoHeight}"></a>
    <nav class="topnav" aria-label="Pages">${c.map(([x,T,E])=>`<a href="${x}"${E?' aria-current="page"':""}>${T}</a>`).join("")}<i class="topnav__mark" aria-hidden="true"></i></nav>
    <nav class="topbar__nav" aria-label="Game">
      <button class="topbar__btn" type="button" data-open="streak">${wi.streak}<span>Streak <span class="count num" data-streak>0</span></span></button>
      <button class="topbar__btn" type="button" data-open="howto">${wi.help}<span>How to play</span></button>
      <button class="topbar__btn" type="button" data-open="settings">${wi.settings}<span>Settings</span></button>
    </nav>
    <span class="topbar__road" aria-hidden="true"></span>`,document.body.prepend(s),tx(s),Fp();let h=`<button class="sheet__close" type="button" aria-label="Close">${wi.close}</button>`,u=Vh("howto",`
    <div class="sheet__head"><h2 id="howto-title">How to play</h2>${h}</div>
    <ul class="rule-lines">
      <li><span class="dot dot--safe" aria-hidden="true"></span><span><strong>Answer the question.</strong> It has to be an answer other people gave.</span></li>
      <li><span class="dot dot--banned" aria-hidden="true"></span><span><strong>Don't say a top 3 answer.</strong> If you do, you're out.</span></li>
      <li><span class="dot dot--dead" aria-hidden="true"></span><span><strong>Not on our list?</strong> Try another answer before the timer runs out.</span></li>
    </ul>
    <ul class="rule-lines rule-lines--more">
      <li><span class="rule-ico rule-ico--star" aria-hidden="true">${wi.star}</span><span><strong>Win stars.</strong> Answers just outside the top 3 earn a star. A few rare answers open a secret road and earn a gold star.</span></li>
      <li><span class="rule-ico" aria-hidden="true">${wi.loop}</span><span><strong>Extra try.</strong> If you lose, you can try the same questions again. It won't change your score.</span></li>
    </ul>
    <p style="margin-top:20px;color:var(--white-soft);font-size:var(--t-sm)">10 questions a day, the same for everyone.</p>
    <div class="howto-again">
      <a class="btn btn--quiet" href="/?tour=1" data-again="tour"><span>Watch the tutorial</span></a>
      <a class="btn btn--quiet" href="/?intro=1" data-again="intro"><span>Watch the intro</span></a>
    </div>`),d=Vh("settings",`
    <div class="sheet__head"><h2 id="settings-title">Settings</h2>${h}</div>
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
    </div>`),p=Vh("streak",`
    <div class="sheet__head"><h2 id="streak-title">Your stats</h2>${h}</div>
    <div data-s-games></div>
    <button class="btn btn--quiet sheet__more" type="button" data-city><span>Your collection</span></button>`),f={howto:u,settings:d,streak:p};u.querySelectorAll("[data-again]").forEach(x=>x.addEventListener("click",T=>{let E=x.dataset.again==="tour"?n:a;E&&(T.preventDefault(),u.close(),E())})),document.addEventListener("click",x=>{let T=x.target.closest&&x.target.closest("[data-city]");if(!T)return;let E=ri(()=>e.plateInfo(),{})||{},y=E.escapedOn?5:mr.find(S=>S.id===E.bestDistrictId)?.index??-1;$p(e,{questions:Ep,bestIndex:y,tab:T.dataset.city||"map",onCar:S=>dispatchEvent(new CustomEvent("detour:car",{detail:S}))})}),s.querySelectorAll("[data-open]").forEach(x=>{x.addEventListener("click",()=>{let T=f[x.dataset.open];x.dataset.open==="settings"&&m(),x.dataset.open==="streak"&&g(),T.showModal()})});function v(){let x=(ri(()=>e.getSettings(),{})||{}).sound!==!1;document.querySelectorAll("[data-mute]").forEach(T=>{T.innerHTML=`${x?wi.soundOn:wi.soundOff}<span>${x?"Sound on":"Sound off"}</span>`,T.setAttribute("aria-pressed",x?"false":"true"),T.setAttribute("aria-label",x?"Mute sound":"Turn sound on")})}document.addEventListener("click",x=>{if(!(x.target.closest&&x.target.closest("[data-mute]")))return;let E=(ri(()=>e.getSettings(),{})||{}).sound!==!1;ri(()=>e.setSettings({sound:!E})),Hh({...ri(()=>e.getSettings(),{}),sound:!E}),v(),E||La.press()}),v(),d.querySelectorAll("[data-setting]").forEach(x=>{x.addEventListener("change",()=>{let T={[x.dataset.setting]:x.checked};ri(()=>e.setSettings(T)),Hh({...ri(()=>e.getSettings(),{}),...T}),v()})});function m(){let x=ri(()=>e.getSettings(),{})||{};d.querySelector('[data-setting="sound"]').checked=!!x.sound,d.querySelector('[data-setting="colorblind"]').checked=!!x.colorblind,d.querySelector('[data-setting="scares"]').checked=x.scares!==!1,d.querySelector("[data-rm-note]").textContent=pn()?"On, because of your device settings.":"Off. You can turn it on in your device settings."}function g(){let x=Kp(ri(()=>e.getProfile(),null),ri(()=>e.streak(r),0)||0);p.querySelector("[data-s-games]").innerHTML=x?Qp(x,null,{title:""}):"<p>You haven't played yet.</p>"}function _(){let x=ri(()=>e.streak(r),0)||0;s.querySelector("[data-streak]").textContent=x}_();function M(x){r=x.today,ri(()=>e.setSupporter(x.supporter)),_()}return{bar:s,refresh:_,setToday:M,openHowTo:()=>u.showModal()}}function Vh(e,t){let i=document.createElement("dialog");return i.className="sheet",i.id=`dlg-${e}`,i.setAttribute("aria-labelledby",`${e}-title`),i.innerHTML=`<form method="dialog" class="sheet__inner">${t}</form>`,i.addEventListener("keydown",r=>{if(r.key!=="Tab")return;let a=[...i.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(o=>!o.disabled&&o.offsetParent!==null);if(!a.length)return;let n=a[0],s=a[a.length-1];r.shiftKey&&document.activeElement===n?(r.preventDefault(),s.focus()):!r.shiftKey&&document.activeElement===s&&(r.preventDefault(),n.focus())}),i.addEventListener("click",r=>{(r.target===i||r.target.closest(".sheet__close"))&&i.close()}),document.body.appendChild(i),i}function tx(e){let t=e.querySelector(".topnav__mark"),i=[...e.querySelectorAll(".topnav a")],r=o=>{if(!o){t.style.opacity="0";return}t.style.opacity="",t.style.transform=`translateX(${o.offsetLeft+o.offsetWidth*.28}px) scaleX(${o.offsetWidth*.44})`},a=()=>r(e.querySelector(".topnav [aria-current]"));i.forEach(o=>{o.addEventListener("pointerenter",()=>r(o)),o.addEventListener("focus",()=>r(o)),o.addEventListener("blur",a)}),e.querySelector(".topnav").addEventListener("pointerleave",a),new ResizeObserver(a).observe(e),document.fonts?.ready.then(a);let n=scrollY,s=!1;addEventListener("scroll",()=>{s||(s=!0,requestAnimationFrame(()=>{s=!1;let o=scrollY,l=document.documentElement.scrollHeight-innerHeight;e.style.setProperty("--read",l>40?Math.min(1,Math.max(0,o/l)).toFixed(4):"0"),Math.abs(o-n)>6&&(e.classList.toggle("is-tucked",o>n&&o>120),n=o)}))},{passive:!0}),e.addEventListener("focusin",()=>e.classList.remove("is-tucked"))}var Wh,jh=_t(()=>{Bp();ys();Fh();kh();Th();Gh();gs();vs();ef();Wh=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])});function ix(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function af(e,{minH:t,maxH:i,y:r,fill:a,windows:n}){let s=0,o="",l=[];for(;s<1200;){let c=30+e()*70,h=t+e()*(i-t);if(o+=`M${s.toFixed(1)} ${r}V${(r-h).toFixed(1)}H${(s+c).toFixed(1)}V${r}Z`,n)for(let u=0;u<3;u++)e()<.55&&l.push(`<rect x="${(s+6+e()*(c-14)).toFixed(1)}" y="${(r-h+8+e()*(h-20)).toFixed(1)}" width="3" height="4" />`);s+=c+e()*6}return`<path d="${o}" fill="${a}"/>${n?`<g fill="#F5B83D" opacity="0.55">${l.join("")}</g>`:""}`}function nf(e,{mode:t="home",reducedMotion:i=!1}={}){let r=ix(27),a=document.createElement("div");a.className="fallback-scene",a.setAttribute("aria-hidden","true"),a.innerHTML=`
    <div class="fb-sky"></div>
    <div class="fb-sun"></div>
    <svg class="fb-far" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="${rf}">${af(r,{minH:80,maxH:220,y:400,fill:"#2B3266"})}</svg>
    <svg class="fb-near" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="${rf}">${af(r,{minH:40,maxH:170,y:400,fill:"#1A1F45",windows:!0})}</svg>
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
  `,a.appendChild(n),i&&a.querySelectorAll(".fb-lane").forEach(l=>{l.style.animation="none"});let s=1,o={tier:"fallback",isFallback:!0,setScroll(l){let c=Math.max(0,Math.min(1,l));a.style.setProperty("--p",c.toFixed(3)),a.style.setProperty("--dawn",Math.max(0,(c-.78)/.22).toFixed(3))},setPointer(){},goToDistrict(l){let c=t==="beyond"?3:5;return a.style.setProperty("--p",(l/c).toFixed(3)),a.style.setProperty("--dawn",t!=="beyond"&&l>=c?"1":"0"),Promise.resolve()},takeSideStreet(){s*=-1;let l=a.querySelector(".fb-you");return l.style.transform=`translateX(${s*24}px)`,new Promise(c=>setTimeout(c,i?0:600))},deadEnd(){},gridlock(){return a.classList.add("is-gridlock"),new Promise(l=>setTimeout(l,i?0:900))},escape(){return a.style.setProperty("--dawn",t==="beyond"?"0":"1"),new Promise(l=>setTimeout(l,i?0:1200))},setDim(l){a.classList.toggle("is-dim",!!l)},setPaused(){},reset(){a.classList.remove("is-gridlock")},dispose(){a.remove()}};return t==="home"&&o.setScroll(0),o}var rf,sf=_t(()=>{rf="http://www.w3.org/2000/svg"});var of=_t(()=>{});var ma={};_h(ma,{ACESFilmicToneMapping:()=>Ku,AddEquation:()=>Va,AddOperation:()=>g0,AdditiveAnimationBlendMode:()=>cd,AdditiveBlending:()=>js,AgXToneMapping:()=>ed,AlphaFormat:()=>od,AlwaysCompare:()=>dd,AlwaysDepth:()=>Ol,AlwaysStencilFunc:()=>b0,AmbientLight:()=>lv,AnimationAction:()=>xv,AnimationClip:()=>oo,AnimationLoader:()=>j1,AnimationMixer:()=>MM,AnimationObjectGroup:()=>xM,AnimationUtils:()=>z1,ArcCurve:()=>ug,ArrayCamera:()=>mv,ArrowHelper:()=>XM,AttachedBindMode:()=>Du,Audio:()=>vv,AudioAnalyser:()=>cM,AudioContext:()=>Wd,AudioListener:()=>sM,AudioLoader:()=>iM,AxesHelper:()=>$M,BackSide:()=>hi,BasicDepthPacking:()=>M0,BasicShadowMap:()=>ox,BatchedMesh:()=>Z0,BezierInterpolant:()=>ev,Bone:()=>Md,BooleanKeyframeTrack:()=>tn,Box2:()=>Mv,Box3:()=>Mi,Box3Helper:()=>jM,BoxGeometry:()=>Ki,BoxHelper:()=>WM,BufferAttribute:()=>Nt,BufferGeometry:()=>nt,BufferGeometryLoader:()=>fv,ByteType:()=>rd,Cache:()=>Er,Camera:()=>$c,CameraHelper:()=>VM,CanvasTexture:()=>wd,CapsuleGeometry:()=>tg,CatmullRomCurve3:()=>Zn,CineonToneMapping:()=>Zu,CircleGeometry:()=>rg,ClampToEdgeWrapping:()=>Ui,Clock:()=>CM,Color:()=>ue,ColorKeyframeTrack:()=>kd,ColorManagement:()=>mt,Compatibility:()=>$x,CompressedArrayTexture:()=>r1,CompressedCubeTexture:()=>a1,CompressedTexture:()=>Gc,CompressedTextureLoader:()=>q1,ConeGeometry:()=>Ad,ConstantAlphaFactor:()=>p0,ConstantColorFactor:()=>u0,Controls:()=>JM,CubeCamera:()=>Zc,CubeDepthTexture:()=>Ed,CubeReflectionMapping:()=>hr,CubeRefractionMapping:()=>qr,CubeTexture:()=>po,CubeTextureLoader:()=>X1,CubicBezierCurve:()=>Rd,CubicBezierCurve3:()=>dg,CubicInterpolant:()=>Kg,CullFaceBack:()=>Iu,CullFaceFront:()=>Ym,CullFaceFrontBack:()=>sx,CullFaceNone:()=>$m,Curve:()=>Vi,CurvePath:()=>fg,CustomBlending:()=>Zm,CustomToneMapping:()=>Qu,CylinderGeometry:()=>Yn,Cylindrical:()=>LM,Data3DTexture:()=>Oc,DataArrayTexture:()=>Dc,DataTexture:()=>Yi,DataTextureLoader:()=>$1,DataUtils:()=>eS,DecrementStencilOp:()=>Tx,DecrementWrapStencilOp:()=>Cx,DefaultLoadingManager:()=>rv,DepthFormat:()=>Cr,DepthStencilFormat:()=>br,DepthTexture:()=>Ka,DetachedBindMode:()=>v0,DirectionalLight:()=>ov,DirectionalLightHelper:()=>HM,DiscreteInterpolant:()=>Qg,DodecahedronGeometry:()=>lg,DoubleSide:()=>$i,DstAlphaFactor:()=>s0,DstColorFactor:()=>l0,DynamicCopyUsage:()=>Hx,DynamicDrawUsage:()=>pd,DynamicReadUsage:()=>zx,EdgesGeometry:()=>hg,EllipseCurve:()=>Hc,EqualCompare:()=>T0,EqualDepth:()=>Bl,EqualStencilFunc:()=>Ix,EquirectangularReflectionMapping:()=>kn,EquirectangularRefractionMapping:()=>Gn,Euler:()=>Hi,EventDispatcher:()=>pr,ExternalTexture:()=>Td,ExtrudeGeometry:()=>_g,FileLoader:()=>Yr,Float16BufferAttribute:()=>O_,Float32BufferAttribute:()=>Ce,FloatType:()=>xi,Fog:()=>k0,FogExp2:()=>B0,FramebufferTexture:()=>i1,FrontSide:()=>Ar,Frustum:()=>Za,FrustumArray:()=>Sd,GLBufferAttribute:()=>TM,GLSL1:()=>Wx,GLSL3:()=>Fu,GreaterCompare:()=>A0,GreaterDepth:()=>kl,GreaterEqualCompare:()=>ud,GreaterEqualDepth:()=>zl,GreaterEqualStencilFunc:()=>Ox,GreaterStencilFunc:()=>Ux,GridHelper:()=>kM,Group:()=>Gi,HTMLTexture:()=>n1,HalfFloatType:()=>dr,HemisphereLight:()=>av,HemisphereLightHelper:()=>zM,IcosahedronGeometry:()=>Sg,ImageBitmapLoader:()=>tM,ImageLoader:()=>lo,ImageUtils:()=>N0,IncrementStencilOp:()=>Ex,IncrementWrapStencilOp:()=>Ax,InstancedBufferAttribute:()=>$r,InstancedBufferGeometry:()=>Jc,InstancedInterleavedBuffer:()=>pv,InstancedMesh:()=>uo,Int16BufferAttribute:()=>U_,Int32BufferAttribute:()=>D_,Int8BufferAttribute:()=>P_,IntType:()=>Tc,InterleavedBuffer:()=>zc,InterleavedBufferAttribute:()=>io,Interpolant:()=>Kn,InterpolateBezier:()=>Ou,InterpolateDiscrete:()=>Js,InterpolateLinear:()=>xc,InterpolateSmooth:()=>Ll,InterpolationSamplingMode:()=>Xx,InterpolationSamplingType:()=>qx,InvertStencilOp:()=>Rx,KeepStencilOp:()=>Pl,KeyframeTrack:()=>Qi,LOD:()=>q0,LatheGeometry:()=>wg,Layers:()=>Fc,LessCompare:()=>E0,LessDepth:()=>Fl,LessEqualCompare:()=>hd,LessEqualDepth:()=>Vn,LessEqualStencilFunc:()=>Nx,LessStencilFunc:()=>Px,Light:()=>fa,LightProbe:()=>hv,LightShadow:()=>Xc,Line:()=>pa,Line3:()=>UM,LineBasicMaterial:()=>Ci,LineCurve:()=>Ld,LineCurve3:()=>pg,LineDashedMaterial:()=>Yg,LineLoop:()=>K0,LineSegments:()=>Lr,LinearFilter:()=>Wt,LinearInterpolant:()=>zd,LinearMipMapLinearFilter:()=>dx,LinearMipMapNearestFilter:()=>ux,LinearMipmapLinearFilter:()=>ur,LinearMipmapNearestFilter:()=>id,LinearSRGBColorSpace:()=>Ya,LinearToneMapping:()=>Yu,LinearTransfer:()=>Ks,Loader:()=>Oi,LoaderUtils:()=>Hu,LoadingManager:()=>Hd,LoopOnce:()=>y0,LoopPingPong:()=>_0,LoopRepeat:()=>x0,MOUSE:()=>ax,Material:()=>fi,MaterialBlending:()=>lx,MaterialLoader:()=>uv,MathUtils:()=>en,Matrix2:()=>PM,Matrix3:()=>lt,Matrix4:()=>Xe,MaxEquation:()=>t0,Mesh:()=>Kt,MeshBasicMaterial:()=>Rr,MeshDepthMaterial:()=>Fd,MeshDistanceMaterial:()=>Bd,MeshLambertMaterial:()=>Xg,MeshMatcapMaterial:()=>$g,MeshNormalMaterial:()=>qg,MeshPhongMaterial:()=>Wg,MeshPhysicalMaterial:()=>Vg,MeshStandardMaterial:()=>Od,MeshToonMaterial:()=>jg,MinEquation:()=>e0,MirroredRepeatWrapping:()=>Xs,MixOperation:()=>m0,MultiplyBlending:()=>Uu,MultiplyOperation:()=>co,NearestFilter:()=>Ot,NearestMipMapLinearFilter:()=>hx,NearestMipMapNearestFilter:()=>cx,NearestMipmapLinearFilter:()=>Hl,NearestMipmapNearestFilter:()=>Fs,NeutralToneMapping:()=>td,NeverCompare:()=>w0,NeverDepth:()=>Dl,NeverStencilFunc:()=>Lx,NoBlending:()=>qa,NoColorSpace:()=>Hr,NoNormalPacking:()=>_x,NoToneMapping:()=>Tr,NormalAnimationBlendMode:()=>Ic,NormalBlending:()=>ha,NormalGAPacking:()=>Sx,NormalRGPacking:()=>Mx,NotEqualCompare:()=>C0,NotEqualDepth:()=>Gl,NotEqualStencilFunc:()=>Dx,NumberKeyframeTrack:()=>jc,Object3D:()=>Ut,ObjectLoader:()=>Q1,ObjectSpaceNormalMap:()=>S0,OctahedronGeometry:()=>Ud,OneFactor:()=>r0,OneMinusConstantAlphaFactor:()=>f0,OneMinusConstantColorFactor:()=>d0,OneMinusDstAlphaFactor:()=>o0,OneMinusDstColorFactor:()=>c0,OneMinusSrcAlphaFactor:()=>$u,OneMinusSrcColorFactor:()=>n0,OrthographicCamera:()=>Yc,PCFShadowMap:()=>Os,PCFSoftShadowMap:()=>Jm,PMREMGenerator:()=>ju,Path:()=>ro,PerspectiveCamera:()=>ai,Plane:()=>Gr,PlaneGeometry:()=>Jr,PlaneHelper:()=>qM,PointLight:()=>sv,PointLightHelper:()=>FM,Points:()=>kc,PointsMaterial:()=>bd,PolarGridHelper:()=>GM,PolyhedronGeometry:()=>Jn,PositionalAudio:()=>lM,PropertyBinding:()=>It,PropertyMixer:()=>yv,QuadraticBezierCurve:()=>Pd,QuadraticBezierCurve3:()=>Id,Quaternion:()=>ni,QuaternionKeyframeTrack:()=>qc,QuaternionLinearInterpolant:()=>iv,R11_EAC_Format:()=>Jl,RED_GREEN_RGTC2_Format:()=>Ys,RED_RGTC1_Format:()=>gc,REVISION:()=>rx,RG11_EAC_Format:()=>$s,RGBADepthPacking:()=>vx,RGBAFormat:()=>Di,RGBAIntegerFormat:()=>Pc,RGBA_ASTC_10x10_Format:()=>hc,RGBA_ASTC_10x5_Format:()=>oc,RGBA_ASTC_10x6_Format:()=>lc,RGBA_ASTC_10x8_Format:()=>cc,RGBA_ASTC_12x10_Format:()=>uc,RGBA_ASTC_12x12_Format:()=>dc,RGBA_ASTC_4x4_Format:()=>Ql,RGBA_ASTC_5x4_Format:()=>ec,RGBA_ASTC_5x5_Format:()=>tc,RGBA_ASTC_6x5_Format:()=>ic,RGBA_ASTC_6x6_Format:()=>rc,RGBA_ASTC_8x5_Format:()=>ac,RGBA_ASTC_8x6_Format:()=>nc,RGBA_ASTC_8x8_Format:()=>sc,RGBA_BPTC_Format:()=>pc,RGBA_ETC2_EAC_Format:()=>Yl,RGBA_PVRTC_2BPPV1_Format:()=>ql,RGBA_PVRTC_4BPPV1_Format:()=>jl,RGBA_S3TC_DXT1_Format:()=>zs,RGBA_S3TC_DXT3_Format:()=>ks,RGBA_S3TC_DXT5_Format:()=>Gs,RGBDepthPacking:()=>yx,RGBFormat:()=>ld,RGBIntegerFormat:()=>px,RGB_BPTC_SIGNED_Format:()=>fc,RGB_BPTC_UNSIGNED_Format:()=>mc,RGB_ETC1_Format:()=>Xl,RGB_ETC2_Format:()=>$l,RGB_PVRTC_2BPPV1_Format:()=>Wl,RGB_PVRTC_4BPPV1_Format:()=>Vl,RGB_S3TC_DXT1_Format:()=>Bs,RGDepthPacking:()=>xx,RGFormat:()=>ua,RGIntegerFormat:()=>Lc,RawShaderMaterial:()=>Dd,Ray:()=>$n,Raycaster:()=>AM,RectAreaLight:()=>cv,RedFormat:()=>Rc,RedIntegerFormat:()=>ho,ReinhardToneMapping:()=>Ju,RenderObjectRefreshType:()=>Yx,RenderTarget:()=>vd,RenderTarget3D:()=>SM,RepeatWrapping:()=>qs,ReplaceStencilOp:()=>wx,ReverseSubtractEquation:()=>Qm,RingGeometry:()=>Vc,SIGNED_R11_EAC_Format:()=>Zl,SIGNED_RED_GREEN_RGTC2_Format:()=>yc,SIGNED_RED_RGTC1_Format:()=>vc,SIGNED_RG11_EAC_Format:()=>Kl,SRGBColorSpace:()=>Ii,SRGBTransfer:()=>Tt,Scene:()=>Bc,ShaderChunk:()=>pt,ShaderLib:()=>cr,ShaderMaterial:()=>ui,ShadowMaterial:()=>kg,Shape:()=>fo,ShapeGeometry:()=>Rg,ShapePath:()=>YM,ShapeUtils:()=>Wr,ShortType:()=>ad,Skeleton:()=>$0,SkeletonHelper:()=>OM,SkinnedMesh:()=>X0,Source:()=>y_,Sphere:()=>pi,SphereGeometry:()=>Zr,Spherical:()=>RM,SphericalHarmonics3:()=>Vd,SplineCurve:()=>Nd,SpotLight:()=>nv,SpotLightHelper:()=>DM,Sprite:()=>j0,SpriteMaterial:()=>_d,SrcAlphaFactor:()=>Xu,SrcAlphaSaturateFactor:()=>h0,SrcColorFactor:()=>a0,StaticCopyUsage:()=>Gx,StaticDrawUsage:()=>Nc,StaticReadUsage:()=>Bx,StereoCamera:()=>rM,StreamCopyUsage:()=>Vx,StreamDrawUsage:()=>Fx,StreamReadUsage:()=>kx,StringKeyframeTrack:()=>rn,SubtractEquation:()=>Km,SubtractiveBlending:()=>Nu,TOUCH:()=>nx,TangentSpaceNormalMap:()=>Xr,TetrahedronGeometry:()=>Ig,Texture:()=>li,TextureLoader:()=>Y1,TextureSource:()=>wr,TextureUtils:()=>nS,Timer:()=>gv,TimestampQuery:()=>jx,TorusGeometry:()=>Wc,TorusKnotGeometry:()=>Dg,Triangle:()=>to,TriangleFanDrawMode:()=>gx,TriangleStripDrawMode:()=>mx,TrianglesDrawMode:()=>fx,TubeGeometry:()=>Fg,UVMapping:()=>Ec,Uint16BufferAttribute:()=>yd,Uint32BufferAttribute:()=>xd,Uint8BufferAttribute:()=>I_,Uint8ClampedBufferAttribute:()=>N_,Uniform:()=>bM,UniformsGroup:()=>EM,UniformsLib:()=>Te,UniformsUtils:()=>Hg,UnsignedByteType:()=>Ni,UnsignedInt101111Type:()=>sd,UnsignedInt248Type:()=>$a,UnsignedInt5999Type:()=>nd,UnsignedIntType:()=>Ji,UnsignedShort4444Type:()=>Ac,UnsignedShort5551Type:()=>Cc,UnsignedShortType:()=>Wn,VSMShadowMap:()=>Fn,Vector2:()=>K,Vector3:()=>R,Vector4:()=>wt,VectorKeyframeTrack:()=>Gd,VideoFrameTexture:()=>t1,VideoTexture:()=>Q0,WebGL3DRenderTarget:()=>M_,WebGLArrayRenderTarget:()=>__,WebGLCoordinateSystem:()=>ki,WebGLCubeRenderTarget:()=>Kc,WebGLRenderTarget:()=>Ai,WebGLRenderer:()=>Xd,WebGLUtils:()=>Dv,WebGPUCoordinateSystem:()=>Ja,WebXRController:()=>Nl,WireframeGeometry:()=>zg,WrapAroundEnding:()=>Zs,ZeroCurvatureEnding:()=>Wa,ZeroFactor:()=>i0,ZeroSlopeEnding:()=>ja,ZeroStencilOp:()=>bx,createCanvasElement:()=>P0,error:()=>Ve,getConsoleFunction:()=>Kx,log:()=>eo,setConsoleFunction:()=>Zx,warn:()=>be,warnOnce:()=>_i});function Jx(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lf(e,t){let i=e.length;for(e.push(t);i>0;){let r=i-1>>1;if(e[r]<=t)break;e[i]=e[r],i=r}e[i]=t}function cf(e){let t=e[0],i=e.pop(),r=e.length;if(r===0)return t;let a=0,n;for(;(n=2*a+1)<r&&(n+1<r&&e[n+1]<e[n]&&n++,!(e[n]>=i));)e[a]=e[n],a=n;return e[a]=i,t}function Bn(e,t){return new R0[e](t)}function L0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function P0(){let e=Qs("canvas");return e.style.display="block",e}function Zx(e){da=e}function Kx(){return da}function eo(...e){let t="THREE."+e.shift();da?da("log",t,...e):console.log(t,...e)}function I0(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function be(...e){e=I0(e);let t="THREE."+e.shift();if(da)da("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ve(...e){e=I0(e);let t="THREE."+e.shift();if(da)da("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function _i(...e){let t=e.join(" ");t in hf||(hf[t]=!0,be(...e))}function Qx(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function Zi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(gi[e&255]+gi[e>>8&255]+gi[e>>16&255]+gi[e>>24&255]+"-"+gi[t&255]+gi[t>>8&255]+"-"+gi[t>>16&15|64]+gi[t>>24&255]+"-"+gi[i&63|128]+gi[i>>8&255]+"-"+gi[i>>16&255]+gi[i>>24&255]+gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]).toLowerCase()}function Qe(e,t,i){return Math.max(t,Math.min(i,e))}function fd(e,t){return(e%t+t)%t}function t_(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function i_(e,t,i){return e!==t?(i-e)/(t-e):0}function Hs(e,t,i){return(1-i)*e+i*t}function r_(e,t,i,r){return Hs(e,t,1-Math.exp(-i*r))}function a_(e,t=1){return t-Math.abs(fd(e,t*2)-t)}function n_(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function s_(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function o_(e,t){return e+Math.floor(Math.random()*(t-e+1))}function l_(e,t){return e+Math.random()*(t-e)}function c_(e){return e*(.5-Math.random())}function h_(e){e!==void 0&&(uf=e);let t=uf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u_(e){return e*Xa}function d_(e){return e*jn}function p_(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function f_(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function _c(e){return Math.pow(2,Math.floor(Math.log2(e)))}function m_(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),c=n((t+r)/2),h=s((t+r)/2),u=n((t-r)/2),d=s((t-r)/2),p=n((r-t)/2),f=s((r-t)/2);switch(a){case"XYX":e.set(o*h,l*u,l*d,o*c);break;case"YZY":e.set(l*d,o*h,l*u,o*c);break;case"ZXZ":e.set(l*u,l*d,o*h,o*c);break;case"XZX":e.set(o*h,l*f,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*f,o*c);break;case"ZYZ":e.set(l*f,l*p,o*h,o*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Uc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Uc(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function gd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Uc(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function g_(){let e={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Tt&&(a.r=jr(a.r),a.g=jr(a.g),a.b=jr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Tt&&(a.r=Hn(a.r),a.g=Hn(a.g),a.b=Hn(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Hr?Ks:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ya]:{primaries:t,whitePoint:r,transfer:Ks,toXYZ:pf,fromXYZ:ff,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ii},outputColorSpaceConfig:{drawingBufferColorSpace:Ii}},[Ii]:{primaries:t,whitePoint:r,transfer:Tt,toXYZ:pf,fromXYZ:ff,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ii}}}),e}function jr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Hn(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function $h(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?N0.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}function Qh(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function ou(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Ua.fromArray(e,n);let o=a.x*Math.abs(Ua.x)+a.y*Math.abs(Ua.y)+a.z*Math.abs(Ua.z),l=t.dot(Ua),c=i.dot(Ua),h=r.dot(Ua);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function bf(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Zi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}function Wo(e,t,i,r,a,n){Cn.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Ts.x=n*Cn.x-a*Cn.y,Ts.y=a*Cn.x+n*Cn.y):Ts.copy(Cn),e.copy(t),e.x+=Ts.x,e.y+=Ts.y,e.applyMatrix4(W0)}function H_(e,t,i,r,a,n,s,o){let l;if(t.side===hi?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===Ar,o),l===null)return null;il.copy(o),il.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(il);return c<i.near||c>i.far?null:{distance:c,point:il.clone(),object:e}}function rl(e,t,i,r,a,n,s,o,l,c){e.getVertexAttribute("position",o,Yo),e.getVertexAttribute("position",l,Jo),e.getVertexAttribute("position",c,Zo);let h=H_(e,t,i,r,Yo,Jo,Zo,If);if(h){let u=new R;to.getBarycoord(If,Yo,Jo,Zo,u),a&&(e.getVertexAttribute("uv",o,Ko),e.getVertexAttribute("uv",l,Qo),e.getVertexAttribute("uv",c,el),h.uv=new K().addScaledVector(Ko,u.x).addScaledVector(Qo,u.y).addScaledVector(el,u.z)),n&&(e.getVertexAttribute("uv1",o,Ko),e.getVertexAttribute("uv1",l,Qo),e.getVertexAttribute("uv1",c,el),h.uv1=new K().addScaledVector(Ko,u.x).addScaledVector(Qo,u.y).addScaledVector(el,u.z)),s&&(e.getVertexAttribute("normal",o,Rf),e.getVertexAttribute("normal",l,Lf),e.getVertexAttribute("normal",c,Pf),h.normal=new R().addScaledVector(Rf,u.x).addScaledVector(Lf,u.y).addScaledVector(Pf,u.z),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};to.getNormal(Yo,Jo,Zo,d.normal),h.face=d,h.barycoord=u}return h}function q_(e,t){return e-t}function X_(e,t){return e.z-t.z}function $_(e,t){return t.z-e.z}function e1(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function _r(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}function hl(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(Mc.fromBufferAttribute(o,a),Sc.fromBufferAttribute(o,n),i.distanceSqToSegment(Mc,Sc,yu,Wf)>r)return;yu.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(yu);if(!(l<t.near||l>t.far))return{distance:l,point:Wf.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}function $f(e,t,i,r,a,n,s){let o=Bu.distanceSqToPoint(e);if(o<i){let l=new R;Bu.closestPointToPoint(e,l),l.applyMatrix4(r);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function Cd(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,h,u){let d=(s-n)/c-(o-n)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}function Zf(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function s1(e,t){let i=1-e;return i*i*t}function o1(e,t){return 2*(1-e)*e*t}function l1(e,t){return e*e*t}function Vs(e,t,i,r){return s1(e,t)+o1(e,i)+l1(e,r)}function c1(e,t){let i=1-e;return i*i*i*t}function h1(e,t){let i=1-e;return 3*i*i*e*t}function u1(e,t){return 3*(1-e)*e*e*t}function d1(e,t){return e*e*e*t}function Ws(e,t,i,r,a){return c1(e,t)+h1(e,i)+u1(e,r)+d1(e,a)}function p1(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=mg(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,c;if(r&&(n=y1(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let h=o,u=l;for(let d=i;d<a;d+=i){let p=e[d],f=e[d+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ao(n,s,i,o,l,c,0),s}function mg(e,t,i,r,a){let n;if(a===R1(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Kf(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Kf(s/r|0,e[s],e[s+1],n);return n&&qn(n,n.next)&&(so(n),n=n.next),n}function Qa(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(qn(i,i.next)||Vt(i.prev,i,i.next)===0)){if(so(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function ao(e,t,i,r,a,n,s){if(!e)return;!s&&n&&b1(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(n?m1(e,r,a,n):f1(e)){t.push(l.i,e.i,c.i),so(e),e=c.next,o=c.next;continue}if(e=c,e===o){s?s===1?(e=g1(Qa(e),t),ao(e,t,i,r,a,n,2)):s===2&&v1(e,t,i,r,a,n):ao(Qa(e),t,i,r,a,n,1);break}}}function f1(e){let t=e.prev,i=e,r=e.next;if(Vt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,c=r.y,h=Math.min(a,n,s),u=Math.min(o,l,c),d=Math.max(a,n,s),p=Math.max(o,l,c),f=r.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Us(a,o,n,l,s,c,f.x,f.y)&&Vt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function m1(e,t,i,r){let a=e.prev,n=e,s=e.next;if(Vt(a,n,s)>=0)return!1;let o=a.x,l=n.x,c=s.x,h=a.y,u=n.y,d=s.y,p=Math.min(o,l,c),f=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=zu(p,f,t,i,r),_=zu(v,m,t,i,r),M=e.prevZ,x=e.nextZ;for(;M&&M.z>=g&&x&&x.z<=_;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=m&&M!==a&&M!==s&&Us(o,h,l,u,c,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==a&&x!==s&&Us(o,h,l,u,c,d,x.x,x.y)&&Vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=m&&M!==a&&M!==s&&Us(o,h,l,u,c,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=f&&x.y<=m&&x!==a&&x!==s&&Us(o,h,l,u,c,d,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function g1(e,t){let i=e;do{let r=i.prev,a=i.next.next;!qn(r,a)&&vg(r,i,i.next,a)&&no(r,a)&&no(a,r)&&(t.push(r.i,i.i,a.i),so(i),so(i.next),i=e=a),i=i.next}while(i!==e);return Qa(i)}function v1(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&T1(s,o)){let l=yg(s,o);s=Qa(s,s.next),l=Qa(l,l.next),ao(s,t,i,r,a,n,0),ao(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function y1(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,c=mg(e,o,l,r,!1);c===c.next&&(c.steiner=!0),a.push(E1(c))}a.sort(x1);for(let n=0;n<a.length;n++)i=_1(a[n],i);return i}function x1(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function _1(e,t){let i=M1(e,t);if(!i)return t;let r=yg(i,e);return Qa(r,r.next),Qa(i,i.next)}function M1(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(qn(e,i))return i;do{if(qn(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let u=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(u<=r&&u>n&&(n=u,s=i.x<i.next.x?i:i.next,u===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&gg(a<c?r:n,a,l,c,a<c?n:r,a,i.x,i.y)){let u=Math.abs(a-i.y)/(r-i.x);no(i,e)&&(u<h||u===h&&(i.x>s.x||i.x===s.x&&S1(s,i)))&&(s=i,h=u)}i=i.next}while(i!==o);return s}function S1(e,t){return Vt(e.prev,e,t.prev)<0&&Vt(t.next,e,e.next)<0}function b1(e,t,i,r){let a=e;do a.z===0&&(a.z=zu(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,w1(a)}function w1(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let c=0;c<i&&(o++,s=s.nextZ,!!s);c++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function zu(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function E1(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function gg(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Us(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&gg(e,t,i,r,a,n,s,o)}function T1(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!A1(e,t)&&(no(e,t)&&no(t,e)&&C1(e,t)&&(Vt(e.prev,e,t.prev)||Vt(e,t.prev,t))||qn(e,t)&&Vt(e.prev,e,e.next)>0&&Vt(t.prev,t,t.next)>0)}function Vt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function qn(e,t){return e.x===t.x&&e.y===t.y}function vg(e,t,i,r){let a=vl(Vt(e,t,i)),n=vl(Vt(e,t,r)),s=vl(Vt(i,r,e)),o=vl(Vt(i,r,t));return!!(a!==n&&s!==o||a===0&&gl(e,i,t)||n===0&&gl(e,r,t)||s===0&&gl(i,e,r)||o===0&&gl(i,t,r))}function gl(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function vl(e){return e>0?1:e<0?-1:0}function A1(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&vg(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function no(e,t){return Vt(e.prev,e,e.next)<0?Vt(e,t,e.next)>=0&&Vt(e,e.prev,t)>=0:Vt(e,t,e.prev)<0||Vt(e,e.next,t)<0}function C1(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function yg(e,t){let i=ku(e.i,e.x,e.y),r=ku(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Kf(e,t,i,r){let a=ku(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function so(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ku(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R1(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function Qf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function em(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}function I1(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}function N1(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}function tm(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}function Xn(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(rm(a))a.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(rm(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Ti(e){let t={};for(let i=0;i<e.length;i++){let r=Xn(e[i]);for(let a in r)t[a]=r[a]}return t}function rm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function U1(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Gg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mt.workingColorSpace}function lr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function zn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Jg(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function Gu(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let o=i[n]*t;for(let l=0;l!==t;++l)a[s++]=e[o+l]}return a}function Zg(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push(...s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}function F1(e,t,i,r,a=30){let n=e.clone();n.name=t;let s=[];for(let l=0;l<n.tracks.length;++l){let c=n.tracks[l],h=c.getValueSize(),u=[],d=[];for(let p=0;p<c.times.length;++p){let f=c.times[p]*a;if(!(f<i||f>=r)){u.push(c.times[p]);for(let v=0;v<h;++v)d.push(c.values[p*h+v])}}u.length!==0&&(c.times=lr(u,c.times.constructor),c.values=lr(d,c.values.constructor),s.push(c))}n.tracks=s;let o=1/0;for(let l=0;l<n.tracks.length;++l)o>n.tracks[l].times[0]&&(o=n.tracks[l].times[0]);for(let l=0;l<n.tracks.length;++l)n.tracks[l].shift(-1*o);return n.resetDuration(),n}function B1(e,t=0,i=e,r=30){r<=0&&(r=30);let a=i.tracks.length,n=t/r;for(let s=0;s<a;++s){let o=i.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=e.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let f=o.times.length-1,v;if(n<=o.times[0]){let g=h,_=u-h;v=o.values.slice(g,_)}else if(n>=o.times[f]){let g=f*u+h,_=g+u-h;v=o.values.slice(g,_)}else{let g=o.createInterpolant();g.evaluate(n),v=g.resultBuffer.slice()}l==="quaternion"&&new ni().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let _=0;_<p;_+=4){let M=g*p+_;ni.multiplyQuaternionsFlat(c.values,M,v,0,c.values,M)}else{let _=g*p+d,M=p-d*2;for(let x=0;x<M;++x)c.values[_+x]-=v[x]}}return e.blendMode=cd,e}function tv(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function k1(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function G1(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=tv(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=k1(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}function am(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function nm(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function H1(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return jc;case"vector":case"vector2":case"vector3":case"vector4":return Gd;case"color":return kd;case"quaternion":return qc;case"bool":case"boolean":return tn;case"string":return rn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function V1(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=H1(e.type);if(e.times===void 0){let r=[],a=[];Zg(e.keys,r,a,"value"),e.times=r,e.values=a}let i;return t.parse!==void 0?i=t.parse(e):i=new t(e.name,e.times,e.values,e.interpolation),zn(e.settings)&&(i.settings={inTangents:lr(e.settings.inTangents,Float32Array),outTangents:lr(e.settings.outTangents,Float32Array)}),i}function sm(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function aM(){this._document.hidden===!1&&this.reset()}function ym(e,t){return e.distance-t.distance}function Vu(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Vu(n[s],t,i,!0)}}function Sv(e){let t=[];e.isBone===!0&&t.push(e);for(let i=0;i<e.children.length;i++)t.push(...Sv(e.children[i]));return t}function Zt(e,t,i,r,a,n,s){El.set(a,n,s).unproject(r);let o=t[e];if(o!==void 0){let l=i.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],El.x,El.y,El.z)}}function ZM(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(r[l]=1024>>-c-14,r[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(r[l]=c+15<<10,r[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function KM(e){Math.abs(e)>65504&&be("DataUtils.toHalfFloat(): Value out of range."),e=Qe(e,-65504,65504),Vr.floatView[0]=e;let t=Vr.uint32View[0],i=t>>23&511;return Vr.baseTable[i]+((t&8388607)>>Vr.shiftTable[i])}function QM(e){let t=e>>10;return Vr.uint32View[0]=Vr.mantissaTable[Vr.offsetTable[t]+(e&1023)]+Vr.exponentTable[t],Vr.floatView[0]}function tS(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function iS(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function rS(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function Wu(e,t,i,r){let a=aS(r);switch(i){case od:return e*t;case Rc:return e*t/a.components*a.byteLength;case ho:return e*t/a.components*a.byteLength;case ua:return e*t*2/a.components*a.byteLength;case Lc:return e*t*2/a.components*a.byteLength;case ld:return e*t*3/a.components*a.byteLength;case Di:return e*t*4/a.components*a.byteLength;case Pc:return e*t*4/a.components*a.byteLength;case Bs:case zs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ks:case Gs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(e,16)*Math.max(t,8)/4;case Vl:case jl:return Math.max(e,8)*Math.max(t,8)/2;case Xl:case $l:case Jl:case Zl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Yl:case $s:case Kl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case pc:case fc:case mc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case gc:case vc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ys:case yc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function aS(e){switch(e){case Ni:case rd:return{byteLength:1,components:1};case Wn:case ad:case dr:return{byteLength:2,components:1};case Ac:case Cc:return{byteLength:2,components:4};case Ji:case Tc:case xi:return{byteLength:4,components:1};case nd:case sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}function bv(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function sS(e){let t=new WeakMap;function i(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=e.HALF_FLOAT;else if(h instanceof Uint16Array)f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,c,h){let u=c.array,d=c.updateRanges;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(a);let p=0;for(let f=1;f<d.length;f++){let v=d[p],m=d[f];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,v=d.length;f<v;f++){let m=d[f];e.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,i(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,c),h.version=l.version}}return{get:n,remove:s,update:o}}function wc(e,t,i){return new Kc(e,{minFilter:ur,generateMipmaps:t,type:dr,colorSpace:Ya,depthBuffer:i})}function Qn(e,t,i){return new ui({name:e,uniforms:t,vertexShader:pt.cube_vert,fragmentShader:i,side:hi,blending:qa,depthTest:!1,depthWrite:!1})}function Am(e){return Qn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cm(e){return Qn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Vw(){return Qn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function jw(e,t,i,r,a,n){let s=new ue(0),o=a===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function v(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let y=E.mapping;(y===hr||y===qr||y===kn||y===Gn)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(T):E=t.get(E)}return E}function m(T){let E=T.background,y=p.get(T);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(T,y));let S=T.backgroundBlurriness;if(y.texture!==E||y.version!==E.pmremVersion||y.blurriness!==S){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;f===null&&(f=new Hw(e)),y.renderTarget=f.fromTexture(E,S,y.renderTarget),y.texture!==E&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),E.addEventListener("dispose",y.onTextureDispose),y.texture=E),y.version=E.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(T){let E=!1,y=v(T);y===null?M(s,o):y&&y.isColor&&(M(y,1),E=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,n):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(T,E){let y=v(E);y&&y.isCubeTexture?(c===void 0&&(c=new Kt(new Ki(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Xn(cr.backgroundCube.uniforms),vertexShader:cr.backgroundCube.vertexShader,fragmentShader:cr.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ww.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ev),c.material.toneMapped=mt.getTransfer(y.colorSpace)!==Tt,(h!==y||u!==y.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=e.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Kt(new Jr(2,2),new ui({name:"BackgroundMaterial",uniforms:Xn(cr.background.uniforms),vertexShader:cr.background.vertexShader,fragmentShader:cr.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=mt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=e.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,E){T.getRGB(Cl,Gg(e)),i.buffers.color.setClear(Cl.r,Cl.g,Cl.b,E,n)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return s},setClearColor:function(T,E=1){s.set(T),o=E,M(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(s,o)},render:g,addToRenderList:_,dispose:x}}function qw(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(I,B,F,z,W){let J=!1,V=u(I,z,F,B);n!==V&&(n=V,c(n.object)),J=p(I,z,F,W),J&&f(I,z,F,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,x(I,B,F,z),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function h(I){return e.deleteVertexArray(I)}function u(I,B,F,z){let W=z.wireframe===!0,J=r[B.id];J===void 0&&(J={},r[B.id]=J);let V=I.isInstancedMesh===!0?I.id:0,ie=J[V];ie===void 0&&(ie={},J[V]=ie);let X=ie[F.id];X===void 0&&(X={},ie[F.id]=X);let $=X[W];return $===void 0&&($=d(l()),X[W]=$),$}function d(I){let B=[],F=[],z=[];for(let W=0;W<i;W++)B[W]=0,F[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:z,object:I,attributes:{},index:null}}function p(I,B,F,z){let W=n.attributes,J=B.attributes,V=0,ie=F.getAttributes();for(let X in ie)if(ie[X].location>=0){let $=W[X],Ie=J[X];if(Ie===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Ie=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Ie=I.instanceColor)),$===void 0||$.attribute!==Ie||Ie&&$.data!==Ie.data)return!0;V++}return n.attributesNum!==V||n.index!==z}function f(I,B,F,z){let W={},J=B.attributes,V=0,ie=F.getAttributes();for(let X in ie)if(ie[X].location>=0){let $=J[X];$===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let Ie={};Ie.attribute=$,$&&$.data&&(Ie.data=$.data),W[X]=Ie,V++}n.attributes=W,n.attributesNum=V,n.index=z}function v(){let I=n.newAttributes;for(let B=0,F=I.length;B<F;B++)I[B]=0}function m(I){g(I,0)}function g(I,B){let F=n.newAttributes,z=n.enabledAttributes,W=n.attributeDivisors;F[I]=1,z[I]===0&&(e.enableVertexAttribArray(I),z[I]=1),W[I]!==B&&(e.vertexAttribDivisor(I,B),W[I]=B)}function _(){let I=n.newAttributes,B=n.enabledAttributes;for(let F=0,z=B.length;F<z;F++)B[F]!==I[F]&&(e.disableVertexAttribArray(F),B[F]=0)}function M(I,B,F,z,W,J,V){V===!0?e.vertexAttribIPointer(I,B,F,W,J):e.vertexAttribPointer(I,B,F,z,W,J)}function x(I,B,F,z){v();let W=z.attributes,J=F.getAttributes(),V=B.defaultAttributeValues;for(let ie in J){let X=J[ie];if(X.location>=0){let $=W[ie];if($===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let Ie=$.normalized,Oe=$.itemSize,Z=t.get($);if(Z===void 0)continue;let se=Z.buffer,Ae=Z.type,je=Z.bytesPerElement,qe=Ae===e.INT||Ae===e.UNSIGNED_INT||$.gpuType===Tc;if($.isInterleavedBufferAttribute){let j=$.data,Ze=j.isInterleavedBuffer===!0?j.stride:j.itemSize,ct=$.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let ze=0;ze<X.locationSize;ze++)g(X.location+ze,j.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ze=0;ze<X.locationSize;ze++)m(X.location+ze);e.bindBuffer(e.ARRAY_BUFFER,se);for(let ze=0;ze<X.locationSize;ze++)M(X.location+ze,Oe/X.locationSize,Ae,Ie,Ze*je,(ct+Oe/X.locationSize*ze)*je,qe)}else{if($.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)g(X.location+j,$.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<X.locationSize;j++)m(X.location+j);e.bindBuffer(e.ARRAY_BUFFER,se);for(let j=0;j<X.locationSize;j++)M(X.location+j,Oe/X.locationSize,Ae,Ie,Oe*je,Oe/X.locationSize*j*je,qe)}}else if(V!==void 0){let Ie=V[ie];if(Ie!==void 0)switch(Ie.length){case 2:e.vertexAttrib2fv(X.location,Ie);break;case 3:e.vertexAttrib3fv(X.location,Ie);break;case 4:e.vertexAttrib4fv(X.location,Ie);break;default:e.vertexAttrib1fv(X.location,Ie)}}}}_()}function T(){A();for(let I in r){let B=r[I];for(let F in B){let z=B[F];for(let W in z){let J=z[W];for(let V in J)h(J[V].object),delete J[V];delete z[W]}}delete r[I]}}function E(I){if(r[I.id]===void 0)return;let B=r[I.id];for(let F in B){let z=B[F];for(let W in z){let J=z[W];for(let V in J)h(J[V].object),delete J[V];delete z[W]}}delete r[I.id]}function y(I){for(let B in r){let F=r[B];for(let z in F){let W=F[z];if(W[I.id]===void 0)continue;let J=W[I.id];for(let V in J)h(J[V].object),delete J[V];delete W[I.id]}}}function S(I){for(let B in r){let F=r[B],z=I.isInstancedMesh===!0?I.id:0,W=F[z];if(W!==void 0){for(let J in W){let V=W[J];for(let ie in V)h(V[ie].object),delete V[ie];delete W[J]}delete F[z],Object.keys(F).length===0&&delete r[B]}}}function A(){P(),s=!0,n!==a&&(n=a,c(n.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Xw(e,t,i){let r;function a(l){r=l}function n(l,c){e.drawArrays(r,l,c),i.update(c,r,1)}function s(l,c,h){h!==0&&(e.drawArraysInstanced(r,l,c,h),i.update(c,r,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];i.update(u,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function $w(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(y){return!(y!==Di&&r.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ni&&y!==xi&&!S&&r.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&u===!1;i.reversedDepthBuffer===!0&&u===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&u===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,maxSamples:T,samples:E}}function Yw(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Gr,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=e.get(u);if(!a||f===null||f.length===0||n&&!m)n?h(null):c();else{let _=n?0:r,M=_*4,x=g.clippingState||null;l.value=x,x=h(f,d,M,p);for(let T=0;T!==M;++T)x[T]=i[T];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(u,d,p,f){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=p+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,x=p;M!==v;++M,x+=4)s.copy(u[M]).applyMatrix4(_,o),s.normal.toArray(m,x),m[x+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function tE(){return Qn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tv}u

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
	`)}function iE(){return Qn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Av}},`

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
	`)}function rE(){return Qn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zw}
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
	`)}function aE(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,p=!1){return d==null?null:p?s(d):n(d)}function n(d){if(d&&d.isTexture){let p=d.mapping;if(p===kn||p===Gn)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new Kc(f.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===kn||p===Gn,v=p===hr||p===qr;if(f||v){let m=i.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return r===null&&(r=new ju(e)),m=f?r.fromEquirectangular(d,m):r.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,i.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return f&&_&&_.height>0||v&&_&&l(_)?(r===null&&(r=new ju(e)),m=f?r.fromEquirectangular(d):r.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,i.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===kn?d.mapping=hr:p===Gn&&(d.mapping=qr),d}function l(d){let p=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=i.get(p);f!==void 0&&(i.delete(p),f.dispose())}function u(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:u}}function nE(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&_i("WebGLRenderer: "+r+" extension not supported."),a}}}function sE(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(f=>delete a[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete a[f.id],s.unregister(f);let v=n.get(f);v&&(t.remove(v),n.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,i.memory.geometries--}function c(f,v){return a[v.id]!==void 0||(v.addEventListener("dispose",o),a[v.id]=new WeakRef(v),s.register(v,v.id,v),i.memory.geometries++),v}function h(f){let v=f.attributes;for(let m in v)t.update(v[m],e.ARRAY_BUFFER)}function u(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,M=m.count>=65535?xd:yd,x=new M(Math.ceil(_/3)*6,1),T=x.array;if(v!==null){let y=v.array;g=v.version;for(let S=0,A=0;S<_;S+=3){let P=y[S+0],I=y[S+1],B=y[S+2];T[A++]=P,T[A++]=I,T[A++]=I,T[A++]=B,T[A++]=B,T[A++]=P}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let A=y+0,P=y+1,I=y+2;T[S++]=A,T[S++]=P,T[S++]=P,T[S++]=I,T[S++]=I,T[S++]=A}}x.version=g;let E=n.get(f);E&&t.remove(E),n.set(f,x)}function d(f){let v=n.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&u(f)}else u(f);return n.get(f)}function p(){for(let f in a){let v=a[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function oE(e,t,i){let r;function a(u){r=u}let n,s;function o(u){n=u.type,s=u.bytesPerElement}function l(u,d){e.drawElements(r,d,n,u*s),i.update(d,r,1)}function c(u,d,p){p!==0&&(e.drawElementsInstanced(r,d,n,u*s,p),i.update(d,r,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,n,u,0,p);let f=0;for(let v=0;v<p;v++)f+=d[v];i.update(f,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lE(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Ve("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function cE(e,t,i){let r=new WeakMap,a=new wt;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){S.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],x=0;f===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=o.attributes.position.count*x,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let y=new Float32Array(T*E*4*u),S=new Dc(y,T,E,u);S.type=xi,S.needsUpdate=!0;let A=x*4;for(let P=0;P<u;P++){let I=g[P],B=_[P],F=M[P],z=T*E*4*P;for(let W=0;W<I.count;W++){let J=W*A;f===!0&&(a.fromBufferAttribute(I,W),y[z+J+0]=a.x,y[z+J+1]=a.y,y[z+J+2]=a.z,y[z+J+3]=0),v===!0&&(a.fromBufferAttribute(B,W),y[z+J+4]=a.x,y[z+J+5]=a.y,y[z+J+6]=a.z,y[z+J+7]=0),m===!0&&(a.fromBufferAttribute(F,W),y[z+J+8]=a.x,y[z+J+9]=a.y,y[z+J+10]=a.z,y[z+J+11]=F.itemSize===4?a.w:1)}}d={count:u,texture:S,size:new K(T,E)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",f),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function hE(e,t,i,r,a){let n=new WeakMap;function s(c){let h=a.render.frame,u=c.geometry,d=t.get(c,u);if(n.get(d)!==h&&(t.update(d),n.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return d}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:o}}function dE(e,t,i,r,a,n){let s=new Ai(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nt;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new Dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Kt(h,u),p=new Yc(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,_=null,M=[],x=!1,T=performance.now();this.setSize=function(E,y){s.setSize(E,y),o!==null&&o.setSize(E,y),l!==null&&l.setSize(E,y);for(let S=0;S<M.length;S++){let A=M[S];A.setSize&&A.setSize(E,y)}},this.setEffects=function(E){M=E,x=M.length>0&&M[0].isRenderPass===!0;let y=s.width,S=s.height;M.length>0&&o===null&&(o=new Ai(y,S,{type:dr,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(y,S,{type:dr,depthBuffer:!1,stencilBuffer:!1}));let A=a===!0&&M.some(P=>P.needsDepthTexture===!0);A!==(s.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ka(y,S),n===!0&&(c.format=br,c.type=$a)),s.dispose(),s.depthTexture=A?c:null,s.resolveDepthBuffer=A,s.storeMultisampledDepthBuffer=A);for(let P=0;P<M.length;P++){let I=M[P];I.setSize&&I.setSize(y,S),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(E,y){if(m||E.toneMapping===Tr&&M.length===0)return!1;if(_=y,y!==null){let S=y.width,A=y.height;(s.width!==S||s.height!==A)&&this.setSize(S,A)}return x===!1&&E.setRenderTarget(s),g=E.toneMapping,E.toneMapping=Tr,!0},this.hasRenderPass=function(){return x},this.end=function(E){E.toneMapping=g,m=!0;let y=performance.now(),S=(y-T)/1e3;T=y;let A=s,P=o;for(let I=0;I<M.length;I++){let B=M[I];B.enabled!==!1&&(B.render(E,P,A,S),B.needsSwap!==!1&&(A=P,P=P===o?l:o))}if(f!==E.outputColorSpace||v!==E.toneMapping){f=E.outputColorSpace,v=E.toneMapping,u.defines={},mt.getTransfer(f)===Tt&&(u.defines.SRGB_TRANSFER="");let I=uE[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(_),E.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function es(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Pm[a];if(n===void 0&&(n=new Float32Array(a),Pm[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function si(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function oi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Qc(e,t){let i=Im[t];i===void 0&&(i=new Int32Array(t),Im[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function pE(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function fE(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(si(i,t))return;e.uniform2fv(this.addr,t),oi(i,t)}}function mE(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(si(i,t))return;e.uniform3fv(this.addr,t),oi(i,t)}}function gE(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(si(i,t))return;e.uniform4fv(this.addr,t),oi(i,t)}}function vE(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(si(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),oi(i,t)}else{if(si(i,r))return;Dm.set(r),e.uniformMatrix2fv(this.addr,!1,Dm),oi(i,r)}}function yE(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(si(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),oi(i,t)}else{if(si(i,r))return;Um.set(r),e.uniformMatrix3fv(this.addr,!1,Um),oi(i,r)}}function xE(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(si(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),oi(i,t)}else{if(si(i,r))return;Nm.set(r),e.uniformMatrix4fv(this.addr,!1,Nm),oi(i,r)}}function _E(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function ME(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(si(i,t))return;e.uniform2iv(this.addr,t),oi(i,t)}}function SE(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(si(i,t))return;e.uniform3iv(this.addr,t),oi(i,t)}}function bE(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(si(i,t))return;e.uniform4iv(this.addr,t),oi(i,t)}}function wE(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function EE(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(si(i,t))return;e.uniform2uiv(this.addr,t),oi(i,t)}}function TE(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(si(i,t))return;e.uniform3uiv(this.addr,t),oi(i,t)}}function AE(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(si(i,t))return;e.uniform4uiv(this.addr,t),oi(i,t)}}function eh(e){return e.version===0&&(e.compareFunction=dd,e.needsUpdate=!0),e}function CE(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=eh(Lv):n=Rv,i.setTexture2D(t||n,a)}function RE(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Nv,a)}function LE(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=eh(Pv):n=Uv,i.setTextureCube(t||n,a)}function PE(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Iv,a)}function IE(e){switch(e){case 5126:return pE;case 35664:return fE;case 35665:return mE;case 35666:return gE;case 35674:return vE;case 35675:return yE;case 35676:return xE;case 5124:case 35670:return _E;case 35667:case 35671:return ME;case 35668:case 35672:return SE;case 35669:case 35673:return bE;case 5125:return wE;case 36294:return EE;case 36295:return TE;case 36296:return AE;case 35678:case 36198:case 36298:case 36306:case 35682:return CE;case 35679:case 36299:case 36307:return RE;case 35680:case 36300:case 36308:case 36293:return LE;case 36289:case 36303:case 36311:case 36292:return PE}}function NE(e,t){e.uniform1fv(this.addr,t)}function UE(e,t){let i=es(t,this.size,2);e.uniform2fv(this.addr,i)}function DE(e,t){let i=es(t,this.size,3);e.uniform3fv(this.addr,i)}function OE(e,t){let i=es(t,this.size,4);e.uniform4fv(this.addr,i)}function FE(e,t){let i=es(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function BE(e,t){let i=es(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function zE(e,t){let i=es(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function kE(e,t){e.uniform1iv(this.addr,t)}function GE(e,t){e.uniform2iv(this.addr,t)}function HE(e,t){e.uniform3iv(this.addr,t)}function VE(e,t){e.uniform4iv(this.addr,t)}function WE(e,t){e.uniform1uiv(this.addr,t)}function jE(e,t){e.uniform2uiv(this.addr,t)}function qE(e,t){e.uniform3uiv(this.addr,t)}function XE(e,t){e.uniform4uiv(this.addr,t)}function $E(e,t,i){let r=this.cache,a=t.length,n=Qc(i,a);si(r,n)||(e.uniform1iv(this.addr,n),oi(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=eh(Lv):s=Rv;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function YE(e,t,i){let r=this.cache,a=t.length,n=Qc(i,a);si(r,n)||(e.uniform1iv(this.addr,n),oi(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Nv,n[s])}function JE(e,t,i){let r=this.cache,a=t.length,n=Qc(i,a);si(r,n)||(e.uniform1iv(this.addr,n),oi(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=eh(Pv):s=Uv;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function ZE(e,t,i){let r=this.cache,a=t.length,n=Qc(i,a);si(r,n)||(e.uniform1iv(this.addr,n),oi(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Iv,n[s])}function KE(e){switch(e){case 5126:return NE;case 35664:return UE;case 35665:return DE;case 35666:return OE;case 35674:return FE;case 35675:return BE;case 35676:return zE;case 5124:case 35670:return kE;case 35667:case 35671:return GE;case 35668:case 35672:return HE;case 35669:case 35673:return VE;case 5125:return WE;case 36294:return jE;case 36295:return qE;case 36296:return XE;case 35678:case 36198:case 36298:case 36306:case 35682:return $E;case 35679:case 36299:case 36307:return YE;case 35680:case 36300:case 36308:case 36293:return JE;case 36289:case 36303:case 36311:case 36292:return ZE}}function Om(e,t){e.seq.push(t),e.map[t.id]=t}function iT(e,t,i){let r=e.name,a=r.length;for(Lu.lastIndex=0;;){let n=Lu.exec(r),s=Lu.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){Om(i,c===void 0?new QE(o,e,t):new eT(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new tT(o),Om(i,h)),i=h}}}function Fm(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function nT(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function sT(e){mt._getMatrix(Bm,mt.workingColorSpace,e);let t=`mat3( ${Bm.elements.map(i=>i.toFixed(4))} )`;switch(mt.getTransfer(e)){case Ks:return[t,"LinearTransferOETF"];case Tt:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function zm(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+nT(e.getShaderSource(t),s)}else return a}function oT(e,t){let i=sT(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function cT(e,t){let i=lT[t];return i===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function hT(){mt.getLuminanceCoefficients(Rl);let e=Rl.x.toFixed(4),t=Rl.y.toFixed(4),i=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uT(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function dT(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function pT(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Ds(e){return e!==""}function km(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function qu(e){return e.replace(fT,mT)}function mT(e,t){let i=pt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qu(i)}function Hm(e){return e.replace(gT,vT)}function vT(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Vm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function xT(e){return yT[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function MT(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":_T[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function bT(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ST[e.combine]||"ENVMAP_BLENDING_NONE"}function wT(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=xT(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=MT(i),u=bT(i),d=uT(i),p=dT(n),f=a.createProgram(),v,m,g=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Ds).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Ds).join(`
`),m.length>0&&(m+=`
`)):(v=[Vm(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),m=[Vm(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Tr?"#define TONE_MAPPING":"",i.toneMapping!==Tr?pt.tonemapping_pars_fragment:"",i.toneMapping!==Tr?cT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,oT("linearToOutputTexel",i.outputColorSpace),hT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ds).join(`
`)),s=qu(s),s=km(s,i),s=Gm(s,i),o=qu(o),o=km(o,i),o=Gm(o,i),s=Hm(s),o=Hm(o),i.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",i.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+s,M=g+m+o,x=Fm(a,a.VERTEX_SHADER,_),T=Fm(a,a.FRAGMENT_SHADER,M);a.attachShader(f,x),a.attachShader(f,T),i.index0AttributeName!==void 0?a.bindAttribLocation(f,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(f,0,"position"),a.linkProgram(f);function E(P){if(e.debug.checkShaderErrors){let I=a.getProgramInfoLog(f)||"",B=a.getShaderInfoLog(x)||"",F=a.getShaderInfoLog(T)||"",z=I.trim(),W=B.trim(),J=F.trim(),V=!0,ie=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,f,x,T);else{let X=zm(a,x,"vertex"),$=zm(a,T,"fragment");Ve("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+X+`
`+$)}else z!==""?be("WebGLProgram: Program Info Log:",z):(W===""||J==="")&&(ie=!1);ie&&(P.diagnostics={runnable:V,programLog:z,vertexShader:{log:W,prefix:v},fragmentShader:{log:J,prefix:m}})}a.deleteShader(x),a.deleteShader(T),y=new Ul(a,f),S=pT(a,f)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(f,rT)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=aT++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=x,this.fragmentShader=T,this}function CT(e){return e===ua||e===$s||e===Ys}function RT(e,t,i,r,a,n){let s=new Fc,o=new TT,l=new Set,c=[],h=new Map,u=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,S,A,P,I,B){let F=P.fog,z=I.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=t.get(y.envMap||W,J),ie=d[y.type],X=r.precision;y.precision!==null&&(X=r.getMaxPrecision(y.precision),X!==y.precision&&be("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ie=$!==void 0?$.length:0,Oe=0;z.morphAttributes.position!==void 0&&(Oe=1),z.morphAttributes.normal!==void 0&&(Oe=2),z.morphAttributes.color!==void 0&&(Oe=3);let Z,se,Ae,je;if(ie){let Re=cr[ie];Z=Re.vertexShader,se=Re.fragmentShader}else{Z=y.vertexShader,se=y.fragmentShader;let Re=o.getVertexShaderStage(y),ut=o.getFragmentShaderStage(y);o.update(y,Re,ut),Ae=Re.id,je=ut.id}let qe=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),Ze=I.isInstancedMesh===!0,ct=I.isBatchedMesh===!0,ze=!!y.map,Mt=!!y.matcap,ce=!!V,me=ce&&V.isPMREMTexture===!0,he=!!y.aoMap,Le=!!y.lightMap,Ue=!!y.bumpMap&&y.wireframe===!1,Fe=!!y.normalMap,He=!!y.displacementMap,et=!!y.emissiveMap,ot=!!y.metalnessMap,gt=!!y.roughnessMap,U=y.anisotropy>0,qt=y.clearcoat>0,rt=y.diffuseRoughness>0,Bt=y.dispersion>0,ge=y.retroreflectivity>0,Et=y.iridescence>0,Je=y.sheen>0,$e=y.transmission>0,Lt=U&&!!y.anisotropyMap,C=qt&&!!y.clearcoatMap,w=qt&&!!y.clearcoatNormalMap,H=qt&&!!y.clearcoatRoughnessMap,re=rt&&!!y.diffuseRoughnessMap,Y=Et&&!!y.iridescenceMap,_e=Et&&!!y.iridescenceThicknessMap,ye=Je&&!!y.sheenColorMap,D=Je&&!!y.sheenRoughnessMap,ae=!!y.specularMap,ve=!!y.specularColorMap,We=!!y.specularIntensityMap,L=$e&&!!y.transmissionMap,ne=$e&&!!y.thicknessMap,Q=!!y.gradientMap,fe=!!y.alphaMap,Ne=y.alphaTest>0,we=!!y.alphaHash,te=!!y.extensions,Me=Tr;y.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(Me=e.toneMapping);let ft=me?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ye={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:Z,fragmentShader:se,defines:y.defines,customVertexShaderID:Ae,customFragmentShaderID:je,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:ct,batchingColor:ct&&I._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&I.instanceColor!==null,instancingMorph:Ze&&I.morphTexture!==null,outputColorSpace:qe===null?e.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:Mt,envMap:ce,envMapMode:ce&&V.mapping,envMapPMREM:me,envMapMaxLod:me?ft.length-1:null,envMapSize:me?ft[0].width:null,aoMap:he,lightMap:Le,bumpMap:Ue,normalMap:Fe,displacementMap:He,emissiveMap:et,normalMapObjectSpace:Fe&&y.normalMapType===S0,normalMapTangentSpace:Fe&&y.normalMapType===Xr,packedNormalMap:Fe&&y.normalMapType===Xr&&CT(y.normalMap.format),metalnessMap:ot,roughnessMap:gt,anisotropy:U,anisotropyMap:Lt,clearcoat:qt,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:rt,diffuseRoughnessMap:re,dispersion:Bt,retroreflection:ge,iridescence:Et,iridescenceMap:Y,iridescenceThicknessMap:_e,sheen:Je,sheenColorMap:ye,sheenRoughnessMap:D,specularMap:ae,specularColorMap:ve,specularIntensityMap:We,transmission:$e,transmissionMap:L,thicknessMap:ne,gradientMap:Q,opaque:y.transparent===!1&&y.blending===ha&&y.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ne,alphaHash:we,combine:y.combine,mapUv:ze&&p(y.map.channel),aoMapUv:he&&p(y.aoMap.channel),lightMapUv:Le&&p(y.lightMap.channel),bumpMapUv:Ue&&p(y.bumpMap.channel),normalMapUv:Fe&&p(y.normalMap.channel),displacementMapUv:He&&p(y.displacementMap.channel),emissiveMapUv:et&&p(y.emissiveMap.channel),metalnessMapUv:ot&&p(y.metalnessMap.channel),roughnessMapUv:gt&&p(y.roughnessMap.channel),anisotropyMapUv:Lt&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:D&&p(y.sheenRoughnessMap.channel),specularMapUv:ae&&p(y.specularMap.channel),specularColorMapUv:ve&&p(y.specularColorMap.channel),specularIntensityMapUv:We&&p(y.specularIntensityMap.channel),transmissionMapUv:L&&p(y.transmissionMap.channel),thicknessMapUv:ne&&p(y.thicknessMap.channel),alphaMapUv:fe&&p(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Fe||U),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(ze||fe),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&Fe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Re=>Re.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Tt,decodeVideoTextureEmissive:et&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===$i,flipSided:y.side===hi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:te&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&y.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function _(y){let S=d[y.type],A;if(S){let P=cr[S];A=Hg.clone(P.uniforms)}else A=y.uniforms;return A}function M(y,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new wT(e,S,y,a),c.push(A),h.set(S,A)),A}function x(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:E}}function LT(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function PT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Wm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function jm(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,v,m,g){let _=e[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:f,materialVariant:s(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},e[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=f,_.materialVariant=s(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,p,f,v,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(d,p,f,v,m,g);f.transmission>0?r.push(M):f.transparent===!0?a.push(M):i.push(M)}function c(d,p,f,v,m,g){let _=o(d,p,f,v,m,g);f.transmission>0?r.unshift(_):f.transparent===!0?a.unshift(_):i.unshift(_)}function h(d,p){i.length>1&&i.sort(d||PT),r.length>1&&r.sort(p||Wm),a.length>1&&a.sort(p||Wm)}function u(){for(let d=t,p=e.length;d<p;d++){let f=e[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:u,sort:h}}function IT(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new jm,e.set(r,[s])):a>=n.length?(s=new jm,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function NT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new R,color:new ue};break;case"SpotLight":i={position:new R,direction:new R,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new R,color:new ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new R,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":i={color:new ue,position:new R,halfWidth:new R,halfHeight:new R};break}return e[t.id]=i,i}}}function UT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function OT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function FT(e){let t=new NT,i=UT(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new R,n=new Xe,s=new Xe;function o(c){let h=0,u=0,d=0,p=0,f=0,v=0,m=0,g=0,_=0,M=0,x=0,T=0,E=0,y=0,S=0,A=0;c.sort(OT);for(let I=0,B=c.length;I<B;I++){let F=c[I],z=F.color,W=F.intensity,J=F.distance,V=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ua?V=F.shadow.map.texture:V=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*W,u+=z.g*W,d+=z.b*W;else if(F.isSunLight){let ie=t.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,$=i.get(F);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),r.sunShadow[f]=$,r.sunShadowMap[f]=V;let Ie=X.getViewportCount();for(let Oe=0;Oe<Ie;Oe++)r.sunShadowMatrix[v+Oe]=X.getMatrix(Oe),r.sunShadowCascade[v+Oe]=X._cascadeData[Oe];v+=Ie,f++}r.sun[p]=ie,p++}else if(F.isDirectionalLight){let ie=t.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,$=i.get(F);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,r.directionalShadow[m]=$,r.directionalShadowMap[m]=V,r.directionalShadowMatrix[m]=F.shadow.matrix,T++}r.directional[m]=ie,m++}else if(F.isSpotLight){let ie=t.get(F);ie.position.setFromMatrixPosition(F.matrixWorld),ie.color.copy(z).multiplyScalar(W),ie.distance=J,ie.coneCos=Math.cos(F.angle),ie.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ie.decay=F.decay,r.spot[_]=ie;let X=F.shadow;if(F.map&&(r.spotLightMap[S]=F.map,S++,X.updateMatrices(F),F.castShadow&&A++),r.spotLightMatrix[_]=X.matrix,F.castShadow){let $=i.get(F);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,r.spotShadow[_]=$,r.spotShadowMap[_]=V,y++}_++}else if(F.isRectAreaLight){let ie=t.get(F);ie.color.copy(z).multiplyScalar(W),ie.halfWidth.set(F.width*.5,0,0),ie.halfHeight.set(0,F.height*.5,0),r.rectArea[M]=ie,M++}else if(F.isPointLight){let ie=t.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),ie.distance=F.distance,ie.decay=F.decay,F.castShadow){let X=F.shadow,$=i.get(F);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,r.pointShadow[g]=$,r.pointShadowMap[g]=V,r.pointShadowMatrix[g]=F.shadow.matrix,E++}r.point[g]=ie,g++}else if(F.isHemisphereLight){let ie=t.get(F);ie.skyColor.copy(F.color).multiplyScalar(W),ie.groundColor.copy(F.groundColor).multiplyScalar(W),r.hemi[x]=ie,x++}}M>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=u,r.ambient[2]=d;let P=r.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==x||P.numSunShadows!==f||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==y||P.numSpotMaps!==S)&&(r.sun.length=p,r.directional.length=m,r.spot.length=_,r.rectArea.length=M,r.point.length=g,r.hemi.length=x,r.sunShadow.length=f,r.sunShadowMap.length=f,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=E,r.pointShadowMap.length=E,r.pointShadowMatrix.length=E,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+S-A,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=A,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=x,P.numSunShadows=f,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=y,P.numSpotMaps=S,r.version=DT++)}function l(c,h){let u=0,d=0,p=0,f=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let x=c[_];if(x.isSunLight){let T=r.sun[u];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let T=r.directional[d];T.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(g),d++}else if(x.isSpotLight){let T=r.spot[f];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let T=r.rectArea[v];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),s.identity(),n.copy(x.matrixWorld),n.premultiply(g),s.extractRotation(n),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){let T=r.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let T=r.hemi[m];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:r}}function qm(e){let t=new FT(e),i=[],r=[],a=[];function n(u){h.camera=u,i.length=0,r.length=0,a.length=0}function s(u){u.isLightProbeGrid?a.push(u):i.push(u)}function o(u){r.push(u)}function l(){t.setup(i),a.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(i,u)}let h={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function BT(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new qm(e),t.set(a,[o])):n>=s.length?(o=new qm(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}function VT(e,t,i){let r=new Za,a=new K,n=new K,s=new wt,o=new Fd,l=new Bd,c={},h=i.maxTextureSize,u={[Ar]:hi,[hi]:Ar,[$i]:$i},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:zT,fragmentShader:kT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new nt;f.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Kt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let g=this.type;this.render=function(E,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Jm&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let A=e.getRenderTarget(),P=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),B=e.state;B.setBlending(qa),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=g!==this.type;F&&y.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=E.length;z<W;z++){let J=E[z],V=J.shadow;if(V===void 0){be("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let ie=V.getFrameExtents();a.multiply(ie),n.copy(V.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/ie.x),a.x=n.x*ie.x,V.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/ie.y),a.y=n.y*ie.y,V.mapSize.y=n.y));let X=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Fn){if(J.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ai(a.x,a.y,{format:ua,type:dr,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Ka(a.x,a.y,xi),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=Cr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot}else J.isPointLight?(V.map=new Kc(a.x),V.map.depthTexture=new Ed(a.x,Ji)):(V.map=new Ai(a.x,a.y),V.map.depthTexture=new Ka(a.x,a.y,Ji)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=Cr,this.type===Os?(V.map.depthTexture.compareFunction=X?ud:hd,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==a.x||V.map.height!==a.y)&&V.map.setSize(a.x,a.y);let $=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,S);let Ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let Oe=0;Oe<$;Oe++){let Z=V.getCamera(Oe);if(J.isPointLight){let se=V.camera,Ae=V.matrix,je=J.distance||se.far;je!==se.far&&(se.far=je,se.updateProjectionMatrix()),Ns.setFromMatrixPosition(J.matrixWorld),se.position.copy(Ns),Pu.copy(se.position),Pu.add(GT[Oe]),se.up.copy(HT[Oe]),se.lookAt(Pu),se.updateMatrixWorld(),Ae.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Xm.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Xm,se.coordinateSystem,se.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Oe),e.clear();else{Oe===0&&(e.setRenderTarget(V.map),e.clear());let se=V.getViewport(Oe);s.set(n.x*se.x,n.y*se.y,n.x*se.z,n.y*se.w),B.viewport(s)}r=V.getFrustum(Oe),x(y,S,Z,J,Ie,this.type)}V.isPointLightShadow!==!0&&this.type===Fn&&_(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,e.setRenderTarget(A,P,I)};function _(E,y){let S=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ai(a.x,a.y,{format:ua,type:dr}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(y,null,S,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(y,null,S,p,v,null)}function M(E,y,S,A){let P=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)P=I;else if(P=S.isPointLight===!0?l:o,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=P.uuid,F=y.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let W=z[F];W===void 0&&(W=P.clone(),z[F]=W,y.addEventListener("dispose",T)),P=W}if(P.visible=y.visible,P.wireframe=y.wireframe,A===Fn?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:u[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=e.properties.get(P);B.light=S}return P}function x(E,y,S,A,P,I){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Fn)&&(!E.frustumCulled||E.intersectsFrustum(r))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let F=t.update(E),z=E.material;if(Array.isArray(z)){let W=F.groups;for(let J=0,V=W.length;J<V;J++){let ie=W[J],X=z[ie.materialIndex];if(X&&X.visible){let $=M(E,X,A,I);E.onBeforeShadow(e,E,y,S,F,$,ie),e.renderBufferDirect(S,null,F,$,E,ie),E.onAfterShadow(e,E,y,S,F,$,ie)}}}else if(z.visible){let W=M(E,z,A,I);E.onBeforeShadow(e,E,y,S,F,W,null),e.renderBufferDirect(S,null,F,W,E,null),E.onAfterShadow(e,E,y,S,F,W,null)}}let B=E.children;for(let F=0,z=B.length;F<z;F++)x(B[F],y,S,A,P,I)}function T(E){E.target.removeEventListener("dispose",T);for(let y in c){let S=c[y],A=E.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}function WT(e,t){function i(){let L=!1,ne=new wt,Q=null,fe=new wt(0,0,0,0);return{setMask:function(Ne){Q!==Ne&&!L&&(e.colorMask(Ne,Ne,Ne,Ne),Q=Ne)},setLocked:function(Ne){L=Ne},setClear:function(Ne,we,te,Me,ft){ft===!0&&(Ne*=Me,we*=Me,te*=Me),ne.set(Ne,we,te,Me),fe.equals(ne)===!1&&(e.clearColor(Ne,we,te,Me),fe.copy(ne))},reset:function(){L=!1,Q=null,fe.set(-1,0,0,0)}}}function r(){let L=!1,ne=!1,Q=null,fe=null,Ne=null;return{setReversed:function(we){if(ne!==we){let te=t.get("EXT_clip_control");we?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),ne=we;let Me=Ne;Ne=null,this.setClear(Me)}},getReversed:function(){return ne},setTest:function(we){we?j(e.DEPTH_TEST):Ze(e.DEPTH_TEST)},setMask:function(we){Q!==we&&!L&&(e.depthMask(we),Q=we)},setFunc:function(we){if(ne&&(we=e_[we]),fe!==we){switch(we){case Dl:e.depthFunc(e.NEVER);break;case Ol:e.depthFunc(e.ALWAYS);break;case Fl:e.depthFunc(e.LESS);break;case Vn:e.depthFunc(e.LEQUAL);break;case Bl:e.depthFunc(e.EQUAL);break;case zl:e.depthFunc(e.GEQUAL);break;case kl:e.depthFunc(e.GREATER);break;case Gl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=we}},setLocked:function(we){L=we},setClear:function(we){Ne!==we&&(Ne=we,ne&&(we=1-we),e.clearDepth(we))},reset:function(){L=!1,Q=null,fe=null,Ne=null,ne=!1}}}function a(){let L=!1,ne=null,Q=null,fe=null,Ne=null,we=null,te=null,Me=null,ft=null;return{setTest:function(Ye){L||(Ye?j(e.STENCIL_TEST):Ze(e.STENCIL_TEST))},setMask:function(Ye){ne!==Ye&&!L&&(e.stencilMask(Ye),ne=Ye)},setFunc:function(Ye,Re,ut){(Q!==Ye||fe!==Re||Ne!==ut)&&(e.stencilFunc(Ye,Re,ut),Q=Ye,fe=Re,Ne=ut)},setOp:function(Ye,Re,ut){(we!==Ye||te!==Re||Me!==ut)&&(e.stencilOp(Ye,Re,ut),we=Ye,te=Re,Me=ut)},setLocked:function(Ye){L=Ye},setClear:function(Ye){ft!==Ye&&(e.clearStencil(Ye),ft=Ye)},reset:function(){L=!1,ne=null,Q=null,fe=null,Ne=null,we=null,te=null,Me=null,ft=null}}}let n=new i,s=new r,o=new a,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,_=null,M=null,x=null,T=null,E=null,y=null,S=new ue(0,0,0),A=0,P=!1,I=null,B=null,F=null,z=null,W=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ie=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=ie>=2);let $=null,Ie={},Oe=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),se=new wt().fromArray(Oe),Ae=new wt().fromArray(Z);function je(L,ne,Q,fe){let Ne=new Uint8Array(4),we=e.createTexture();e.bindTexture(L,we),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let te=0;te<Q;te++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(ne,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,Ne):e.texImage2D(ne+te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ne);return we}let qe={};qe[e.TEXTURE_2D]=je(e.TEXTURE_2D,e.TEXTURE_2D,1),qe[e.TEXTURE_CUBE_MAP]=je(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[e.TEXTURE_2D_ARRAY]=je(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),qe[e.TEXTURE_3D]=je(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),j(e.DEPTH_TEST),s.setFunc(Vn),Fe(!1),He(Iu),j(e.CULL_FACE),Le(qa);function j(L){h[L]!==!0&&(e.enable(L),h[L]=!0)}function Ze(L){h[L]!==!1&&(e.disable(L),h[L]=!1)}function ct(L,ne){return L===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===ne&&d[e.READ_FRAMEBUFFER]===ne?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ne),d[e.DRAW_FRAMEBUFFER]=ne,d[e.READ_FRAMEBUFFER]=ne,!0):d[L]===ne?!1:(e.bindFramebuffer(L,ne),d[L]=ne,!0)}function ze(L){return L===e.FRAMEBUFFER&&(L=e.DRAW_FRAMEBUFFER),d[L]||null}function Mt(L,ne){let Q=f,fe=!1;if(L){Q=p.get(ne),Q===void 0&&(Q=[],p.set(ne,Q));let Ne=L.textures;if(Q.length!==Ne.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let we=0,te=Ne.length;we<te;we++)Q[we]=e.COLOR_ATTACHMENT0+we;Q.length=Ne.length,fe=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,fe=!0);fe&&e.drawBuffers(Q)}function ce(L){return v!==L?(e.useProgram(L),v=L,!0):!1}let me={[Va]:e.FUNC_ADD,[Km]:e.FUNC_SUBTRACT,[Qm]:e.FUNC_REVERSE_SUBTRACT};me[e0]=e.MIN,me[t0]=e.MAX;let he={[i0]:e.ZERO,[r0]:e.ONE,[a0]:e.SRC_COLOR,[Xu]:e.SRC_ALPHA,[h0]:e.SRC_ALPHA_SATURATE,[l0]:e.DST_COLOR,[s0]:e.DST_ALPHA,[n0]:e.ONE_MINUS_SRC_COLOR,[$u]:e.ONE_MINUS_SRC_ALPHA,[c0]:e.ONE_MINUS_DST_COLOR,[o0]:e.ONE_MINUS_DST_ALPHA,[u0]:e.CONSTANT_COLOR,[d0]:e.ONE_MINUS_CONSTANT_COLOR,[p0]:e.CONSTANT_ALPHA,[f0]:e.ONE_MINUS_CONSTANT_ALPHA};function Le(L,ne,Q,fe,Ne,we,te,Me,ft,Ye){if(L===qa){m===!0&&(Ze(e.BLEND),m=!1);return}if(m===!1&&(j(e.BLEND),m=!0),L!==Zm){if(L!==g||Ye!==P){if((_!==Va||T!==Va)&&(e.blendEquation(e.FUNC_ADD),_=Va,T=Va),Ye)switch(L){case ha:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case js:e.blendFunc(e.ONE,e.ONE);break;case Nu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Uu:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case ha:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case js:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Nu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}M=null,x=null,E=null,y=null,S.set(0,0,0),A=0,g=L,P=Ye}return}Ne=Ne||ne,we=we||Q,te=te||fe,(ne!==_||Ne!==T)&&(e.blendEquationSeparate(me[ne],me[Ne]),_=ne,T=Ne),(Q!==M||fe!==x||we!==E||te!==y)&&(e.blendFuncSeparate(he[Q],he[fe],he[we],he[te]),M=Q,x=fe,E=we,y=te),(Me.equals(S)===!1||ft!==A)&&(e.blendColor(Me.r,Me.g,Me.b,ft),S.copy(Me),A=ft),g=L,P=!1}function Ue(L,ne){L.side===$i?Ze(e.CULL_FACE):j(e.CULL_FACE);let Q=L.side===hi;ne&&(Q=!Q),Fe(Q),L.blending===ha&&L.transparent===!1?Le(qa):Le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(L){I!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),I=L)}function He(L){L!==$m?(j(e.CULL_FACE),L!==B&&(L===Iu?e.cullFace(e.BACK):L===Ym?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ze(e.CULL_FACE),B=L}function et(L){L!==F&&(V&&e.lineWidth(L),F=L)}function ot(L,ne,Q){L?(j(e.POLYGON_OFFSET_FILL),(z!==ne||W!==Q)&&(z=ne,W=Q,s.getReversed()&&(ne=-ne,Q=-Q),e.polygonOffset(ne,Q))):Ze(e.POLYGON_OFFSET_FILL)}function gt(L){L?j(e.SCISSOR_TEST):Ze(e.SCISSOR_TEST)}function U(L){L===void 0&&(L=e.TEXTURE0+J-1),$!==L&&(e.activeTexture(L),$=L)}function qt(L,ne,Q){Q===void 0&&($===null?Q=e.TEXTURE0+J-1:Q=$);let fe=Ie[Q];fe===void 0&&(fe={type:void 0,texture:void 0},Ie[Q]=fe),(fe.type!==L||fe.texture!==ne)&&($!==Q&&(e.activeTexture(Q),$=Q),e.bindTexture(L,ne||qe[L]),fe.type=L,fe.texture=ne)}function rt(){let L=Ie[$];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Bt(){try{e.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ge(){try{e.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Et(){try{e.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Je(){try{e.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function $e(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function C(){try{e.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function w(){try{e.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function H(){try{e.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function re(){try{e.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Y(L){return u[L]!==void 0?u[L]:e.getParameter(L)}function _e(L,ne){u[L]!==ne&&(e.pixelStorei(L,ne),u[L]=ne)}function ye(L){se.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),se.copy(L))}function D(L){Ae.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),Ae.copy(L))}function ae(L,ne){let Q=c.get(ne);Q===void 0&&(Q=new WeakMap,c.set(ne,Q));let fe=Q.get(L);fe===void 0&&(fe=e.getUniformBlockIndex(ne,L.name),e.uniformBlockBinding(ne,fe,fe),Q.set(L,fe))}function ve(L,ne,Q){let fe=c.get(ne).get(L);l[fe]!==Q&&(e.bindBufferBase(e.UNIFORM_BUFFER,fe,Q),l[fe]=Q)}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,Ie={},d={},l={},p=new WeakMap,f=[],v=null,m=!1,g=null,_=null,M=null,x=null,T=null,E=null,y=null,S=new ue(0,0,0),A=0,P=!1,I=null,B=null,F=null,z=null,W=null,se.set(0,0,e.canvas.width,e.canvas.height),Ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:j,disable:Ze,bindFramebuffer:ct,getBoundFramebuffer:ze,drawBuffers:Mt,useProgram:ce,setBlending:Le,setMaterial:Ue,setFlipSided:Fe,setCullFace:He,setLineWidth:et,setPolygonOffset:ot,setScissorTest:gt,activeTexture:U,bindTexture:qt,unbindTexture:rt,compressedTexImage2D:Bt,compressedTexImage3D:ge,texImage2D:H,texImage3D:re,pixelStorei:_e,getParameter:Y,updateUBOMapping:ae,uniformBlockBinding:ve,texStorage2D:C,texStorage3D:w,texSubImage2D:Et,texSubImage3D:Je,compressedTexSubImage2D:$e,compressedTexSubImage3D:Lt,scissor:ye,viewport:D,reset:We}}function jT(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new K,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,v=new FinalizationRegistry(C=>f.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Qs("canvas")}function _(C,w,H){let re=1,Y=Lt(C);if((Y.width>H||Y.height>H)&&(re=H/Math.max(Y.width,Y.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _e=Math.floor(re*Y.width),ye=Math.floor(re*Y.height);d===void 0&&(d=g(_e,ye));let D=w?g(_e,ye):d;return D.width=_e,D.height=ye,D.getContext("2d").drawImage(C,0,0,_e,ye),be("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+_e+"x"+ye+")."),D}else return"data"in C&&be("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function M(C){return C.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function x(C){e.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(C,w,H,re,Y,_e=!1){if(C!==null){if(e[C]!==void 0)return e[C];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;re&&(ye=t.get("EXT_texture_norm16"),ye||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=w;if(w===e.RED&&(H===e.FLOAT&&(D=e.R32F),H===e.HALF_FLOAT&&(D=e.R16F),H===e.UNSIGNED_BYTE&&(D=e.R8),H===e.UNSIGNED_SHORT&&ye&&(D=ye.R16_EXT),H===e.SHORT&&ye&&(D=ye.R16_SNORM_EXT)),w===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(D=e.R8UI),H===e.UNSIGNED_SHORT&&(D=e.R16UI),H===e.UNSIGNED_INT&&(D=e.R32UI),H===e.BYTE&&(D=e.R8I),H===e.SHORT&&(D=e.R16I),H===e.INT&&(D=e.R32I)),w===e.RG&&(H===e.FLOAT&&(D=e.RG32F),H===e.HALF_FLOAT&&(D=e.RG16F),H===e.UNSIGNED_BYTE&&(D=e.RG8),H===e.UNSIGNED_SHORT&&ye&&(D=ye.RG16_EXT),H===e.SHORT&&ye&&(D=ye.RG16_SNORM_EXT)),w===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(D=e.RG8UI),H===e.UNSIGNED_SHORT&&(D=e.RG16UI),H===e.UNSIGNED_INT&&(D=e.RG32UI),H===e.BYTE&&(D=e.RG8I),H===e.SHORT&&(D=e.RG16I),H===e.INT&&(D=e.RG32I)),w===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(D=e.RGB8UI),H===e.UNSIGNED_SHORT&&(D=e.RGB16UI),H===e.UNSIGNED_INT&&(D=e.RGB32UI),H===e.BYTE&&(D=e.RGB8I),H===e.SHORT&&(D=e.RGB16I),H===e.INT&&(D=e.RGB32I)),w===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(D=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(D=e.RGBA16UI),H===e.UNSIGNED_INT&&(D=e.RGBA32UI),H===e.BYTE&&(D=e.RGBA8I),H===e.SHORT&&(D=e.RGBA16I),H===e.INT&&(D=e.RGBA32I)),w===e.RGB&&(H===e.UNSIGNED_SHORT&&ye&&(D=ye.RGB16_EXT),H===e.SHORT&&ye&&(D=ye.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(D=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(D=e.R11F_G11F_B10F)),w===e.RGBA){let ae=_e?Ks:mt.getTransfer(Y);H===e.FLOAT&&(D=e.RGBA32F),H===e.HALF_FLOAT&&(D=e.RGBA16F),H===e.UNSIGNED_BYTE&&(D=ae===Tt?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&ye&&(D=ye.RGBA16_EXT),H===e.SHORT&&ye&&(D=ye.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(D=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(D=e.RGB5_A1)}return(D===e.R16F||D===e.R32F||D===e.RG16F||D===e.RG32F||D===e.RGBA16F||D===e.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function y(C,w){let H;return C?w===null||w===Ji||w===$a?H=e.DEPTH24_STENCIL8:w===xi?H=e.DEPTH32F_STENCIL8:w===Wn&&(H=e.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ji||w===$a?H=e.DEPTH_COMPONENT24:w===xi?H=e.DEPTH_COMPONENT32F:w===Wn&&(H=e.DEPTH_COMPONENT16),H}function S(C,w){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==Wt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){let w=new WeakRef(C);r.get(C).__ref=w,f.add(w),v.register(C,w,w)}function P(C){let w=r.get(C).__ref;w!==void 0&&(f.delete(w),v.unregister(w))}function I(C){F(C.target)}function B(C){z(C.target)}function F(C){C.removeEventListener("dispose",I),P(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function z(C){C.removeEventListener("dispose",B),P(C),ie(C)}function W(){for(let C of f){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):F(w))}f.clear(),u.clear()}function J(C){let w=r.get(C);if(w.__webglInit===void 0)return;let H=C.source,re=p.get(H);if(re){let Y=re[w.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&V(C),Object.keys(re).length===0&&p.delete(H)}r.remove(C)}function V(C){let w=r.get(C);e.deleteTexture(w.__webglTexture);let H=C.source,re=p.get(H);delete re[w.__cacheKey],s.memory.textures--}function ie(C){let w=r.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&F(H),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let _e=0;_e<w.__webglFramebuffer[Y].length;_e++)e.deleteFramebuffer(w.__webglFramebuffer[Y][_e]);else e.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)e.deleteFramebuffer(w.__webglFramebuffer[Y]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let re=C.textures;for(let Y=0,_e=re.length;Y<_e;Y++){let ye=r.get(re[Y]);ye.__webglTexture&&(e.deleteTexture(ye.__webglTexture),s.memory.textures--),r.remove(re[Y])}r.remove(C)}let X=0;function $(){X=0}function Ie(){return X}function Oe(C){X=C}function Z(){let C=X;return C>=a.maxTextures&&be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,C}function se(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Ae(C,w){let H=r.get(C);if(C.isVideoTexture&&Je(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let re=C.image;if(re===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(H,C,w);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+w)}function je(C,w){let H=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Le(H,C,w);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+w)}function qe(C,w){let H=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Le(H,C,w);return}i.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+w)}function j(C,w){let H=r.get(C);if(C.version>0&&H.__version!==C.version){Ue(H,C,w);return}i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+w)}let Ze={[qs]:e.REPEAT,[Ui]:e.CLAMP_TO_EDGE,[Xs]:e.MIRRORED_REPEAT},ct={[Ot]:e.NEAREST,[Fs]:e.NEAREST_MIPMAP_NEAREST,[Hl]:e.NEAREST_MIPMAP_LINEAR,[Wt]:e.LINEAR,[id]:e.LINEAR_MIPMAP_NEAREST,[ur]:e.LINEAR_MIPMAP_LINEAR},ze={[w0]:e.NEVER,[dd]:e.ALWAYS,[E0]:e.LESS,[hd]:e.LEQUAL,[T0]:e.EQUAL,[ud]:e.GEQUAL,[A0]:e.GREATER,[C0]:e.NOTEQUAL};function Mt(C,w){let H=w.magFilter,re=w.minFilter;if(w.type===xi&&w.format!==Cr&&w.format!==br&&t.has("OES_texture_float_linear")===!1&&((H!==Ot||re!==Ot&&re!==Fs)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ot,re=re!==Ot&&re!==Wt&&w.mipmaps.length>0?Fs:Ot),e.texParameteri(C,e.TEXTURE_WRAP_S,Ze[w.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ze[w.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Ze[w.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,ct[H]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,ct[re]),w.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,ze[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ot||w.minFilter!==Hl&&w.minFilter!==ur||w.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function ce(C,w){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),A(w));let re=w.source,Y=p.get(re);Y===void 0&&(Y={},p.set(re,Y));let _e=se(w);if(_e!==C.__cacheKey){Y[_e]===void 0&&(Y[_e]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),Y[_e].usedTimes++;let ye=Y[C.__cacheKey];ye!==void 0&&(Y[C.__cacheKey].usedTimes--,ye.usedTimes===0&&V(w)),C.__cacheKey=_e,C.__webglTexture=Y[_e].texture}return H}function me(C,w,H){return Math.floor(Math.floor(C/H)/w)}function he(C,w,H,re){let Y=C.updateRanges;if(Y.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,w.width,w.height,H,re,w.data);else{Y.sort((ve,We)=>ve.start-We.start);let _e=0;for(let ve=1;ve<Y.length;ve++){let We=Y[_e],L=Y[ve],ne=We.start+We.count,Q=me(L.start,w.width,4),fe=me(We.start,w.width,4);L.start<=ne+1&&Q===fe&&me(L.start+L.count-1,w.width,4)===Q?We.count=Math.max(We.count,L.start+L.count-We.start):(++_e,Y[_e]=L)}Y.length=_e+1;let ye=i.getParameter(e.UNPACK_ROW_LENGTH),D=i.getParameter(e.UNPACK_SKIP_PIXELS),ae=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,w.width);for(let ve=0,We=Y.length;ve<We;ve++){let L=Y[ve],ne=Math.floor(L.start/4),Q=Math.ceil(L.count/4),fe=ne%w.width,Ne=Math.floor(ne/w.width),we=Q;i.pixelStorei(e.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ne),i.texSubImage2D(e.TEXTURE_2D,0,fe,Ne,we,1,H,re,w.data)}C.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ye),i.pixelStorei(e.UNPACK_SKIP_PIXELS,D),i.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function Le(C,w,H){let re=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=e.TEXTURE_3D);let Y=ce(C,w),_e=w.source;i.bindTexture(re,C.__webglTexture,e.TEXTURE0+H);let ye=r.get(_e);if(_e.version!==ye.__version||Y===!0){if(i.activeTexture(e.TEXTURE0+H),!(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)){let te=mt.getPrimaries(mt.workingColorSpace),Me=w.colorSpace===Hr?null:mt.getPrimaries(w.colorSpace),ft=w.colorSpace===Hr||te===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}i.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment);let D=_(w.image,!1,a.maxTextureSize);D=$e(w,D);let ae=n.convert(w.format,w.colorSpace),ve=n.convert(w.type),We=E(w.internalFormat,ae,ve,w.normalized,w.colorSpace,w.isVideoTexture);Mt(re,w);let L,ne=w.mipmaps,Q=w.isVideoTexture!==!0,fe=ye.__version===void 0||Y===!0,Ne=_e.dataReady,we=S(w,D);if(w.isDepthTexture)We=y(w.format===br,w.type),fe&&(Q?i.texStorage2D(e.TEXTURE_2D,1,We,D.width,D.height):i.texImage2D(e.TEXTURE_2D,0,We,D.width,D.height,0,ae,ve,null));else if(w.isDataTexture)if(ne.length>0){Q&&fe&&i.texStorage2D(e.TEXTURE_2D,we,We,ne[0].width,ne[0].height);for(let te=0,Me=ne.length;te<Me;te++)L=ne[te],Q?Ne&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,L.width,L.height,ae,ve,L.data):i.texImage2D(e.TEXTURE_2D,te,We,L.width,L.height,0,ae,ve,L.data);w.generateMipmaps=!1}else Q?(fe&&i.texStorage2D(e.TEXTURE_2D,we,We,D.width,D.height),Ne&&he(w,D,ae,ve)):i.texImage2D(e.TEXTURE_2D,0,We,D.width,D.height,0,ae,ve,D.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Q&&fe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,we,We,ne[0].width,ne[0].height,D.depth);for(let te=0,Me=ne.length;te<Me;te++)if(L=ne[te],w.format!==Di)if(ae!==null)if(Q){if(Ne)if(w.layerUpdates.size>0){let ft=Wu(L.width,L.height,w.format,w.type);for(let Ye of w.layerUpdates){let Re=L.data.subarray(Ye*ft/L.data.BYTES_PER_ELEMENT,(Ye+1)*ft/L.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,Ye,L.width,L.height,1,ae,Re)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,L.width,L.height,D.depth,ae,L.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,te,We,L.width,L.height,D.depth,0,L.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Ne&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,L.width,L.height,D.depth,ae,ve,L.data):i.texImage3D(e.TEXTURE_2D_ARRAY,te,We,L.width,L.height,D.depth,0,ae,ve,L.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Q&&fe&&i.texStorage2D(e.TEXTURE_2D,we,We,ne[0].width,ne[0].height);for(let te=0,Me=ne.length;te<Me;te++)L=ne[te],w.format!==Di?ae!==null?Q?Ne&&i.compressedTexSubImage2D(e.TEXTURE_2D,te,0,0,L.width,L.height,ae,L.data):i.compressedTexImage2D(e.TEXTURE_2D,te,We,L.width,L.height,0,L.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Ne&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,L.width,L.height,ae,ve,L.data):i.texImage2D(e.TEXTURE_2D,te,We,L.width,L.height,0,ae,ve,L.data)}else if(w.isDataArrayTexture)if(Q){if(fe&&i.texStorage3D(e.TEXTURE_2D_ARRAY,we,We,D.width,D.height,D.depth),Ne)if(w.layerUpdates.size>0){let te=Wu(D.width,D.height,w.format,w.type);for(let Me of w.layerUpdates){let ft=D.data.subarray(Me*te/D.data.BYTES_PER_ELEMENT,(Me+1)*te/D.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Me,D.width,D.height,1,ae,ve,ft)}w.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ae,ve,D.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,We,D.width,D.height,D.depth,0,ae,ve,D.data);else if(w.isData3DTexture)Q?(fe&&i.texStorage3D(e.TEXTURE_3D,we,We,D.width,D.height,D.depth),Ne&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ae,ve,D.data)):i.texImage3D(e.TEXTURE_3D,0,We,D.width,D.height,D.depth,0,ae,ve,D.data);else if(w.isFramebufferTexture){if(fe)if(Q)i.texStorage2D(e.TEXTURE_2D,we,We,D.width,D.height);else{let te=D.width,Me=D.height;for(let ft=0;ft<we;ft++)i.texImage2D(e.TEXTURE_2D,ft,We,te,Me,0,ae,ve,null),te>>=1,Me>>=1}}else if(w.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let te=e.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),D.hasAttribute("drawable")||D.setAttribute("drawable",""),D.parentNode!==te){te.appendChild(D),u.add(w),te.onpaint=Re=>{let ut=Re.changedElements;for(let vt of u)ut.includes(vt.image)&&(vt.needsUpdate=!0)},te.requestPaint();return}let Me;try{Me=te.getElementImageDefaultSize(D)}catch(Re){if(Re.name!=="InvalidStateError")throw Re;te.requestPaint();return}let ft=Math.ceil(Me.width),Ye=Math.ceil(Me.height);if(ft===0||Ye===0)return;(fe||C.__width!==ft||C.__height!==Ye)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ft,Ye,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=ft,C.__height=Ye),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,D,{width:ft,height:Ye}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(Q&&fe){let te=Lt(ne[0]);i.texStorage2D(e.TEXTURE_2D,we,We,te.width,te.height)}for(let te=0,Me=ne.length;te<Me;te++)L=ne[te],Q?Ne&&i.texSubImage2D(e.TEXTURE_2D,te,0,0,ae,ve,L):i.texImage2D(e.TEXTURE_2D,te,We,ae,ve,L);w.generateMipmaps=!1}else if(Q){if(fe){let te=Lt(D);i.texStorage2D(e.TEXTURE_2D,we,We,te.width,te.height)}Ne&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,ve,D)}else i.texImage2D(e.TEXTURE_2D,0,We,ae,ve,D);M(w)&&w.mipmapsAutoUpdate===!0&&x(re),ye.__version=_e.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ue(C,w,H){if(w.image.length!==6)return;let re=ce(C,w),Y=w.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);let _e=r.get(Y);if(Y.version!==_e.__version||re===!0){i.activeTexture(e.TEXTURE0+H);let ye=mt.getPrimaries(mt.workingColorSpace),D=w.colorSpace===Hr?null:mt.getPrimaries(w.colorSpace),ae=w.colorSpace===Hr||ye===D?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ve=w.isCompressedTexture||w.image[0].isCompressedTexture,We=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Re=0;Re<6;Re++)!ve&&!We?L[Re]=_(w.image[Re],!0,a.maxCubemapSize):L[Re]=We?w.image[Re].image:w.image[Re],L[Re]=$e(w,L[Re]);let ne=L[0],Q=n.convert(w.format,w.colorSpace),fe=n.convert(w.type),Ne=E(w.internalFormat,Q,fe,w.normalized,w.colorSpace),we=w.isVideoTexture!==!0,te=_e.__version===void 0||re===!0,Me=Y.dataReady,ft=S(w,ne);Mt(e.TEXTURE_CUBE_MAP,w);let Ye;if(w.isDepthTexture){if(Ne=y(w.format===br,w.type),te)if(we)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ne,ne.width,ne.height);else for(let Re=0;Re<6;Re++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ne,ne.width,ne.height,0,Q,fe,null)}else if(ve){we&&te&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ft,Ne,ne.width,ne.height);for(let Re=0;Re<6;Re++){Ye=L[Re].mipmaps;for(let ut=0;ut<Ye.length;ut++){let vt=Ye[ut];w.format!==Di?Q!==null?we?Me&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,0,0,vt.width,vt.height,Q,vt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,Ne,vt.width,vt.height,0,vt.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,0,0,vt.width,vt.height,Q,fe,vt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut,Ne,vt.width,vt.height,0,Q,fe,vt.data)}}}else{if(Ye=w.mipmaps,we&&te){Ye.length>0&&ft++;let Re=Lt(L[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ft,Ne,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(We){we?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,L[Re].width,L[Re].height,Q,fe,L[Re].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ne,L[Re].width,L[Re].height,0,Q,fe,L[Re].data);for(let ut=0;ut<Ye.length;ut++){let vt=Ye[ut].image[Re].image;we?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,0,0,vt.width,vt.height,Q,fe,vt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,Ne,vt.width,vt.height,0,Q,fe,vt.data)}}else{we?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Q,fe,L[Re]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ne,Q,fe,L[Re]);for(let ut=0;ut<Ye.length;ut++){let vt=Ye[ut];we?Me&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,0,0,Q,fe,vt.image[Re]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ut+1,Ne,Q,fe,vt.image[Re])}}}M(w)&&w.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),_e.__version=Y.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Fe(C,w,H,re,Y,_e){let ye=n.convert(H.format,H.colorSpace),D=n.convert(H.type),ae=E(H.internalFormat,ye,D,H.normalized,H.colorSpace),ve=r.get(w),We=r.get(H);if(We.__renderTarget=w,!ve.__hasExternalTextures){let L=Math.max(1,w.width>>_e),ne=Math.max(1,w.height>>_e);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?i.texImage3D(Y,_e,ae,L,ne,w.depth,0,ye,D,null):i.texImage2D(Y,_e,ae,L,ne,0,ye,D,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),Et(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,Y,We.__webglTexture,0,ge(w)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,Y,We.__webglTexture,_e),i.bindFramebuffer(e.FRAMEBUFFER,null)}function He(C,w,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),w.depthBuffer){let re=w.depthTexture,Y=re&&re.isDepthTexture?re.type:null,_e=y(w.stencilBuffer,Y),ye=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Et(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(w),_e,w.width,w.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(w),_e,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,_e,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,C)}else{let re=w.textures;for(let Y=0;Y<re.length;Y++){let _e=re[Y],ye=n.convert(_e.format,_e.colorSpace),D=n.convert(_e.type),ae=E(_e.internalFormat,ye,D,_e.normalized,_e.colorSpace);Et(w)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(w),ae,w.width,w.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(w),ae,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,ae,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(C,w,H){let re=w.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=r.get(w.depthTexture);Y.__renderTarget=w;let _e=re?w.depthTexture.image[0]:w.depthTexture.image;(!Y.__webglTexture||_e.width!==w.width||_e.height!==w.height)&&(_e.width=w.width,_e.height=w.height,w.depthTexture.needsUpdate=!0),re?j(w.depthTexture,0):Ae(w.depthTexture,0);let ye=Y.__webglTexture,D=ge(w),ae=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,ve=w.depthTexture.format===br?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(w.depthTexture.format===Cr)Et(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,ae,ye,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,ve,ae,ye,0);else if(w.depthTexture.format===br)Et(w)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ve,ae,ye,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,ve,ae,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(C){let w=r.get(C),H=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){let Y=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",Y)};re.addEventListener("dispose",Y),w.__depthDisposeCallback=Y}w.__boundDepthTexture=re}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)et(w.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?et(w.__webglFramebuffer[0],C,0):et(w.__webglFramebuffer,C,0);else if(H){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=e.createRenderbuffer(),He(w.__webglDepthbuffer[re],C,!1);else{let Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,_e),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,_e)}}else if(C.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),He(w.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Y)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(C,w,H){let re=r.get(C);w!==void 0&&Fe(re.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&ot(C)}function U(C){let w=C.texture,H=r.get(C),re=r.get(w);C.addEventListener("dispose",B),A(C);let Y=C.textures,_e=C.isWebGLCubeRenderTarget===!0,ye=Y.length>1;if(ye||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=w.version,s.memory.textures++),_e){H.__webglFramebuffer=[];for(let D=0;D<6;D++)if(w.mipmaps.length>0){H.__webglFramebuffer[D]=[];for(let ae=0;ae<w.mipmaps.length;ae++)H.__webglFramebuffer[D][ae]=e.createFramebuffer()}else H.__webglFramebuffer[D]=e.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let D=0;D<w.mipmaps.length;D++)H.__webglFramebuffer[D]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(ye)for(let D=0,ae=Y.length;D<ae;D++){let ve=r.get(Y[D]);ve.__webglTexture===void 0&&(ve.__webglTexture=e.createTexture(),s.memory.textures++)}if(C.samples>0&&Et(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let D=0;D<Y.length;D++){let ae=Y[D];H.__webglColorRenderbuffer[D]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[D]);let ve=n.convert(ae.format,ae.colorSpace),We=n.convert(ae.type),L=E(ae.internalFormat,ve,We,ae.normalized,ae.colorSpace,C.isXRRenderTarget===!0),ne=ge(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,L,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.RENDERBUFFER,H.__webglColorRenderbuffer[D])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),He(H.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(_e){i.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),Mt(e.TEXTURE_CUBE_MAP,w);for(let D=0;D<6;D++)if(w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)Fe(H.__webglFramebuffer[D][ae],C,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,ae);else Fe(H.__webglFramebuffer[D],C,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);M(w)?x(e.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}else if(ye){for(let D=0,ae=Y.length;D<ae;D++){let ve=Y[D],We=r.get(ve),L=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(L,We.__webglTexture),Mt(L,ve),Fe(H.__webglFramebuffer,C,ve,e.COLOR_ATTACHMENT0+D,L,0),M(ve)&&x(L)}i.unbindTexture()}else{let D=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(D,re.__webglTexture),Mt(D,w),w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)Fe(H.__webglFramebuffer[ae],C,w,e.COLOR_ATTACHMENT0,D,ae);else Fe(H.__webglFramebuffer,C,w,e.COLOR_ATTACHMENT0,D,0);M(w)?x(D):w.mipmaps.length>0&&e.texParameteri(D,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),i.unbindTexture()}C.depthBuffer&&ot(C)}function qt(C){let w=C.textures;for(let H=0,re=w.length;H<re;H++){let Y=w[H];if(M(Y)&&Y.mipmapsAutoUpdate===!0){let _e=T(C),ye=r.get(Y).__webglTexture;i.bindTexture(_e,ye),x(_e),i.unbindTexture()}}}let rt=[];function Bt(C){if(C.samples>0){if(Et(C)===!1){let w=C.textures,H=C.width,re=C.height,Y=e.COLOR_BUFFER_BIT,_e=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=r.get(C),D=w.length>1;if(D)for(let ae=0;ae<w.length;ae++)i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ae=0;ae<w.length;ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),D){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ae]);let ve=r.get(w[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve,0)}e.blitFramebuffer(0,0,H,re,0,0,H,re,Y,e.NEAREST),l===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+ae),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&rt.push(_e),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),D)for(let ae=0;ae<w.length;ae++){i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ae]);let ve=r.get(w[ae]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,ve,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function ge(C){return Math.min(a.maxSamples,C.samples)}function Et(C){let w=r.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Je(C){let w=s.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function $e(C,w){let H=C.colorSpace,re=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ya&&H!==Hr&&(mt.getTransfer(H)===Tt?(re!==Di||Y!==Ni)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",H)),w}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=$,this.getTextureUnits=Ie,this.setTextureUnits=Oe,this.setTexture2D=Ae,this.setTexture2DArray=je,this.setTexture3D=qe,this.setTextureCube=j,this.rebindTextures=gt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Et,this.dispose=W}function Dv(e,t){function i(r,a=Hr){let n,s=mt.getTransfer(a);if(r===Ni)return e.UNSIGNED_BYTE;if(r===Ac)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Cc)return e.UNSIGNED_SHORT_5_5_5_1;if(r===nd)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===sd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===rd)return e.BYTE;if(r===ad)return e.SHORT;if(r===Wn)return e.UNSIGNED_SHORT;if(r===Tc)return e.INT;if(r===Ji)return e.UNSIGNED_INT;if(r===xi)return e.FLOAT;if(r===dr)return e.HALF_FLOAT;if(r===od)return e.ALPHA;if(r===ld)return e.RGB;if(r===Di)return e.RGBA;if(r===Cr)return e.DEPTH_COMPONENT;if(r===br)return e.DEPTH_STENCIL;if(r===Rc)return e.RED;if(r===ho)return e.RED_INTEGER;if(r===ua)return e.RG;if(r===Lc)return e.RG_INTEGER;if(r===Pc)return e.RGBA_INTEGER;if(r===Bs||r===zs||r===ks||r===Gs)if(s===Tt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Bs)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===zs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ks)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Gs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Bs)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===zs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ks)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Gs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Vl||r===Wl||r===jl||r===ql)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Vl)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Wl)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jl)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ql)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xl||r===$l||r===Yl||r===Jl||r===Zl||r===$s||r===Kl)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Xl||r===$l)return s===Tt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Yl)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Jl)return n.COMPRESSED_R11_EAC;if(r===Zl)return n.COMPRESSED_SIGNED_R11_EAC;if(r===$s)return n.COMPRESSED_RG11_EAC;if(r===Kl)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Ql||r===ec||r===tc||r===ic||r===rc||r===ac||r===nc||r===sc||r===oc||r===lc||r===cc||r===hc||r===uc||r===dc)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Ql)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ec)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===tc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ic)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===rc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ac)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===nc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===oc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===lc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===cc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===uc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===dc)return s===Tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===pc||r===fc||r===mc)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===pc)return s===Tt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===fc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===mc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gc||r===vc||r===Ys||r===yc)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===gc)return n.COMPRESSED_RED_RGTC1_EXT;if(r===vc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ys)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yc)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$a?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function ZT(e,t){function i(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function r(m,g){g.color.getRGB(m.fogColor.value,Gg(e)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function a(m,g,_,M,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?n(m,g):g.isMeshLambertMaterial?(n(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(n(m,g),u(m,g)):g.isMeshPhongMaterial?(n(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(n(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,x)):g.isMeshMatcapMaterial?(n(m,g),f(m,g)):g.isMeshDepthMaterial?n(m,g):g.isMeshDistanceMaterial?(n(m,g),v(m,g)):g.isMeshNormalMaterial?n(m,g):g.isLineBasicMaterial?(s(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function n(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,i(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,i(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,i(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,i(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,i(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(JT.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ov),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,m.aoMapTransform))}function s(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,i(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,i(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,i(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,i(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function KT(e,t,i,r){let a={},n={};function s(_,M){let x=M.program;r.uniformBlockBinding(_,x,a[_.id])}function o(_,M){let x=a[_.id];x===void 0&&(f(_),x=l(_),a[_.id]=x,_.addEventListener("dispose",m));let T=M.program;r.updateUBOMapping(_,T);let E=t.render.frame;n[_.id]!==E&&(c(_),n[_.id]=E)}function l(_){let M=e.createBuffer(),x=_.__size,T=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,x,T),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function c(_){let M=a[_.id],x=_.uniforms,T=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let E=0,y=x.length;E<y;E++){let S=x[E];if(Array.isArray(S))for(let A=0,P=S.length;A<P;A++)h(S[A],E,A,T);else h(S,E,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(_,M,x,T){if(d(_,M,x,T)===!0){let E=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let A=0;A<y.length;A++){let P=y[A],I=v(P,!0);u(P,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,_.__data)}}function u(_,M,x){typeof _=="number"||typeof _=="boolean"?M[x]=_:_.isMatrix3?(M[x]=_.elements[0],M[x+1]=_.elements[1],M[x+2]=_.elements[2],M[x+3]=0,M[x+4]=_.elements[3],M[x+5]=_.elements[4],M[x+6]=_.elements[5],M[x+7]=0,M[x+8]=_.elements[6],M[x+9]=_.elements[7],M[x+10]=_.elements[8],M[x+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-x),x):_.toArray(M,x)}function d(_,M,x,T){let E=_.value,y=M+"_"+x;if(Array.isArray(E)){T[y]===void 0&&(T[y]=[]);let S=T[y],A=!1;for(let P=0;P<E.length;P++)p(E[P],S,P)===!0&&(A=!0);return A}return p(E,T,y)}function p(_,M,x){if(M[x]===void 0)return typeof _=="number"||typeof _=="boolean"?M[x]=_:ArrayBuffer.isView(_)?M[x]=_.slice():M[x]=_.clone(),!0;{let T=M[x];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function f(_){let M=_.uniforms,x=0,T=16;for(let y=0,S=M.length;y<S;y++){let A=Array.isArray(M[y])?M[y]:[M[y]];for(let P=0,I=A.length;P<I;P++){let B=A[P],F=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(M[y])||Array.isArray(B.value),W=x;for(let V=0,ie=F.length;V<ie;V++){let X=F[V],$=v(X,z),Ie=x%T,Oe=Ie%$.boundary,Z=Ie+Oe;x+=Oe,Z!==0&&T-Z<$.storage&&(x+=T-Z),V===0&&(W=x),x+=$.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((x-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let E=x%T;return E>0&&(x+=T-E),_.__size=x,_.__cache={},this}function v(_,M){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):be("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(_){let M=_.target;M.removeEventListener("dispose",m),e.deleteBuffer(a[M.id]),delete a[M.id],delete n[M.id]}function g(){for(let _ in a)e.deleteBuffer(a[_]);a={},n={}}return{bind:s,update:o,dispose:g}}function eA(){return Sr===null&&(Sr=new Yi(QT,16,16,ua,dr),Sr.name="DFG_LUT",Sr.minFilter=Wt,Sr.magFilter=Wt,Sr.wrapS=Ui,Sr.wrapT=Ui,Sr.generateMipmaps=!1,Sr.needsUpdate=!0),Sr}var rx,ax,nx,$m,Iu,Ym,sx,ox,Os,Jm,Fn,Ar,hi,$i,qa,ha,js,Nu,Uu,Zm,lx,Va,Km,Qm,e0,t0,i0,r0,a0,n0,Xu,$u,s0,o0,l0,c0,h0,u0,d0,p0,f0,Dl,Ol,Fl,Vn,Bl,zl,kl,Gl,co,m0,g0,Tr,Yu,Ju,Zu,Ku,Qu,ed,td,Du,v0,Ec,hr,qr,kn,Gn,qs,Ui,Xs,Ot,Fs,cx,Hl,hx,Wt,id,ux,ur,dx,Ni,rd,ad,Wn,Tc,Ji,xi,dr,Ac,Cc,$a,nd,sd,od,ld,Di,Cr,br,Rc,ho,ua,Lc,px,Pc,Bs,zs,ks,Gs,Vl,Wl,jl,ql,Xl,$l,Yl,Jl,Zl,$s,Kl,Ql,ec,tc,ic,rc,ac,nc,sc,oc,lc,cc,hc,uc,dc,pc,fc,mc,gc,vc,Ys,yc,y0,x0,_0,Js,xc,Ll,Ou,Wa,ja,Zs,Ic,cd,fx,mx,gx,M0,vx,yx,xx,Xr,S0,Hr,Ii,Ya,Ks,Tt,_x,Mx,Sx,bx,Pl,wx,Ex,Tx,Ax,Cx,Rx,Lx,Px,Ix,Nx,Ux,Dx,Ox,b0,w0,E0,T0,hd,A0,C0,ud,dd,Nc,pd,Fx,Bx,zx,kx,Gx,Hx,Vx,Wx,Fu,ki,Ja,jx,qx,Xx,$x,Yx,R0,hf,da,e_,pr,gi,uf,Xa,jn,en,K,ni,R,qh,df,lt,Xh,pf,ff,mt,mn,N0,v_,wr,y_,x_,Yh,li,wt,vd,Ai,Dc,__,Oc,M_,Xe,gn,ar,S_,b_,na,Uo,Bi,mf,gf,Hi,Fc,w_,vf,vn,Dr,Do,Ms,E_,T_,yf,xf,_f,Mf,A_,yn,Jh,Zh,Kh,Ut,Gi,C_,Nl,F0,nr,Ia,ue,vi,B0,k0,Bc,sr,Or,eu,Fr,xn,_n,Sf,tu,iu,ru,au,nu,su,to,Mi,Br,or,Oo,Mn,Sn,bn,sa,oa,Na,Ss,Fo,Bo,Ua,R_,ei,zo,L_,Nt,P_,I_,N_,U_,yd,D_,xd,O_,Ce,F_,bs,lu,pi,B_,Xi,cu,wn,zi,ws,yr,ko,Go,nt,zc,Ei,io,hu,z_,k_,Gr,G_,fi,_d,En,Es,Tn,An,Cn,Ts,W0,Ho,As,Vo,wf,uu,Ef,j0,jo,Tf,q0,zr,du,qo,Xo,$n,Rr,Af,Da,$o,Cf,Yo,Jo,Zo,Rf,Lf,Pf,Ko,Qo,el,pu,tl,If,il,Kt,Cs,Nf,Uf,Df,Rs,al,fu,Of,mu,X0,Md,Yi,Ff,V_,$0,$r,Rn,Bf,nl,zf,W_,Ls,Ps,uo,Oa,j_,sl,Za,kf,Sd,Y_,Pi,J_,Z_,K_,ol,xr,gu,Gf,Hf,Q_,vu,yi,ll,Z0,Ci,Mc,Sc,Vf,Is,cl,yu,Wf,pa,jf,qf,Lr,K0,bd,Xf,Bu,ul,dl,kc,Q0,t1,i1,Gc,r1,a1,po,wd,n1,Ka,Ed,Td,Ki,tg,rg,Yn,Ad,Jn,lg,pl,fl,xu,ml,hg,Vi,Hc,ug,Yf,Jf,_u,Mu,Su,Zn,Rd,dg,Ld,pg,Pd,Id,Nd,bc,fg,ro,fo,L1,Wr,_g,P1,Sg,wg,Ud,Jr,Vc,Rg,Zr,Ig,Wc,Dg,Fg,zg,im,kg,Hg,D1,O1,ui,Dd,Od,Vg,Wg,jg,qg,Xg,Fd,Bd,$g,Yg,z1,Kn,Kg,zd,Qg,ev,Qi,tn,kd,jc,iv,qc,rn,Gd,oo,Er,Hd,rv,Oi,kr,W1,Yr,j1,q1,Ln,lo,X1,$1,Y1,fa,av,bu,om,lm,Xc,yl,xl,Mr,$c,la,cm,hm,ai,J1,nv,Z1,sv,Yc,K1,ov,lv,cv,Vd,hv,um,uv,Hu,Jc,pv,fv,wu,Q1,eM,dm,pm,Eu,tM,_l,Wd,iM,fm,mm,Fa,rM,Pn,In,Zc,mv,gv,Ba,Tu,nM,za,ka,sM,vv,Ga,gm,oM,Ha,lM,cM,yv,jd,hM,qd,uM,dM,pM,fM,mM,gM,vM,Ml,yM,It,xM,xv,_M,MM,SM,bM,wM,EM,TM,vm,AM,CM,RM,LM,PM,xm,Mv,_m,Sl,Nn,Un,Au,IM,NM,UM,Mm,DM,ca,bl,Cu,OM,FM,BM,Sm,bm,zM,kM,GM,wm,wl,Em,HM,El,$t,VM,Tl,WM,jM,qM,Tm,Al,Ru,XM,$M,YM,JM,Vr,eS,nS,oS,lS,cS,hS,uS,dS,pS,fS,mS,gS,vS,yS,xS,_S,MS,SS,bS,wS,ES,TS,AS,CS,RS,LS,PS,IS,NS,US,DS,OS,FS,BS,zS,kS,GS,HS,VS,WS,jS,qS,XS,$S,YS,JS,ZS,KS,QS,eb,tb,ib,rb,ab,nb,sb,ob,lb,cb,hb,ub,db,pb,fb,mb,gb,vb,yb,xb,_b,Mb,Sb,bb,wb,Eb,Tb,Ab,Cb,Rb,Lb,Pb,Ib,Nb,Ub,Db,Ob,Fb,Bb,zb,kb,Gb,Hb,Vb,Wb,jb,qb,Xb,$b,Yb,Jb,Zb,Kb,Qb,ew,tw,iw,rw,aw,nw,sw,ow,lw,cw,hw,uw,dw,pw,fw,mw,gw,vw,yw,xw,_w,Mw,Sw,bw,ww,Ew,Tw,Aw,Cw,Rw,Lw,Pw,Iw,Nw,Uw,Dw,Ow,Fw,Bw,zw,pt,Kc,wv,kw,Rm,Gw,Hw,Te,cr,Cl,Ww,Ev,Lm,Jw,Zw,Tv,Av,Kw,Qw,eE,ju,uE,Rv,Lv,Pv,Iv,Nv,Uv,Pm,Im,Nm,Um,Dm,QE,eT,tT,Lu,Ul,rT,aT,Bm,lT,Rl,fT,gT,yT,_T,ST,ET,TT,AT,DT,zT,kT,GT,HT,Xm,Ns,Pu,qT,XT,$T,YT,JT,Ov,QT,Sr,Xd,an=_t(()=>{rx="188",ax={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},nx={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$m=0,Iu=1,Ym=2,sx=3,ox=0,Os=1,Jm=2,Fn=3,Ar=0,hi=1,$i=2,qa=0,ha=1,js=2,Nu=3,Uu=4,Zm=5,lx=6,Va=100,Km=101,Qm=102,e0=103,t0=104,i0=200,r0=201,a0=202,n0=203,Xu=204,$u=205,s0=206,o0=207,l0=208,c0=209,h0=210,u0=211,d0=212,p0=213,f0=214,Dl=0,Ol=1,Fl=2,Vn=3,Bl=4,zl=5,kl=6,Gl=7,co=0,m0=1,g0=2,Tr=0,Yu=1,Ju=2,Zu=3,Ku=4,Qu=5,ed=6,td=7,Du="attached",v0="detached",Ec=300,hr=301,qr=302,kn=303,Gn=304,qs=1e3,Ui=1001,Xs=1002,Ot=1003,Fs=1004,cx=1004,Hl=1005,hx=1005,Wt=1006,id=1007,ux=1007,ur=1008,dx=1008,Ni=1009,rd=1010,ad=1011,Wn=1012,Tc=1013,Ji=1014,xi=1015,dr=1016,Ac=1017,Cc=1018,$a=1020,nd=35902,sd=35899,od=1021,ld=1022,Di=1023,Cr=1026,br=1027,Rc=1028,ho=1029,ua=1030,Lc=1031,px=1032,Pc=1033,Bs=33776,zs=33777,ks=33778,Gs=33779,Vl=35840,Wl=35841,jl=35842,ql=35843,Xl=36196,$l=37492,Yl=37496,Jl=37488,Zl=37489,$s=37490,Kl=37491,Ql=37808,ec=37809,tc=37810,ic=37811,rc=37812,ac=37813,nc=37814,sc=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,pc=36492,fc=36494,mc=36495,gc=36283,vc=36284,Ys=36285,yc=36286,y0=2200,x0=2201,_0=2202,Js=2300,xc=2301,Ll=2302,Ou=2303,Wa=2400,ja=2401,Zs=2402,Ic=2500,cd=2501,fx=0,mx=1,gx=2,M0=3200,vx=3201,yx=3202,xx=3203,Xr=0,S0=1,Hr="",Ii="srgb",Ya="srgb-linear",Ks="linear",Tt="srgb",_x="",Mx="rg",Sx="ga",bx=0,Pl=7680,wx=7681,Ex=7682,Tx=7683,Ax=34055,Cx=34056,Rx=5386,Lx=512,Px=513,Ix=514,Nx=515,Ux=516,Dx=517,Ox=518,b0=519,w0=512,E0=513,T0=514,hd=515,A0=516,C0=517,ud=518,dd=519,Nc=35044,pd=35048,Fx=35040,Bx=35045,zx=35049,kx=35041,Gx=35046,Hx=35050,Vx=35042,Wx="100",Fu="300 es",ki=2e3,Ja=2001,jx={COMPUTE:"compute",RENDER:"render"},qx={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Xx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},$x={TEXTURE_COMPARE:"depthTextureCompare"},Yx={NONE:0,SHARED:1,FULL:2};R0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(R0.Float16Array=Float16Array);hf={},da=null;e_={[Dl]:Dl,[Fl]:kl,[Bl]:Bl,[Vn]:zl,[Ol]:Ol,[kl]:Fl,[Gl]:Gl,[zl]:Vn},pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,Xa=Math.PI/180,jn=180/Math.PI;en={DEG2RAD:Xa,RAD2DEG:jn,generateUUID:Zi,clamp:Qe,euclideanModulo:fd,mapLinear:t_,inverseLerp:i_,lerp:Hs,damp:r_,pingpong:a_,smoothstep:n_,smootherstep:s_,randInt:o_,randFloat:l_,randFloatSpread:c_,seededRandom:h_,degToRad:u_,radToDeg:d_,isPowerOfTwo:p_,ceilPowerOfTwo:f_,floorPowerOfTwo:_c,setQuaternionFromProperEuler:m_,normalize:gd,denormalize:md},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],f=a[n+3];if(h!==f||o!==u||l!==d||c!==p){let v=o*u+l*d+c*p+h*f;v<0&&(u=-u,d=-d,p=-p,f=-f,v=-v);let m=1-s;if(v<.9995){let g=Math.acos(v),_=Math.sin(g);m=Math.sin(m*g)/_,s=Math.sin(s*g)/_,o=o*m+u*s,l=l*m+d*s,c=c*m+p*s,h=h*m+f*s}else{o=o*m+u*s,l=l*m+d*s,c=c*m+p*s,h=h*m+f*s;let g=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=g,l*=g,c*=g,h*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+c*h+o*d-l*u,e[t+1]=o*p+c*u+l*h-s*d,e[t+2]=l*p+c*d+s*u-o*h,e[t+3]=c*p-s*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=i+s+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>h){let d=2*Math.sqrt(1+i-s-h);this._w=(c-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>h){let d=2*Math.sqrt(1+s-i-h);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),c=2*(s*t-a*r),h=2*(a*i-n*t);return this.x=t+o*l+n*h-s*c,this.y=i+o*c+s*l-a*h,this.z=r+o*h+a*c-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qh.copy(this).projectOnVector(e),this.sub(qh)}reflect(e){return this.sub(qh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new R,df=new ni,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=s,c[3]=t,c[4]=a,c[5]=o,c[6]=i,c[7]=n,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],c=i[4],h=i[7],u=i[2],d=i[5],p=i[8],f=r[0],v=r[3],m=r[6],g=r[1],_=r[4],M=r[7],x=r[2],T=r[5],E=r[8];return a[0]=n*f+s*g+o*x,a[3]=n*v+s*_+o*T,a[6]=n*m+s*M+o*E,a[1]=l*f+c*g+h*x,a[4]=l*v+c*_+h*T,a[7]=l*m+c*M+h*E,a[2]=u*f+d*g+p*x,a[5]=u*v+d*_+p*T,a[8]=u*m+d*M+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8];return t*n*c-t*s*l-i*a*c+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=c*n-s*l,u=s*o-c*a,d=l*a-n*o,p=t*h+i*u+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/p;return e[0]=h*f,e[1]=(r*l-c*i)*f,e[2]=(s*i-r*n)*f,e[3]=u*f,e[4]=(c*t-r*o)*f,e[5]=(r*a-s*t)*f,e[6]=d*f,e[7]=(i*o-l*t)*f,e[8]=(n*t-i*a)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xh=new lt,pf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt=g_();N0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mn===void 0&&(mn=Qs("canvas")),mn.width=e.width,mn.height=e.height;let r=mn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=mn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=jr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(jr(t[i]/255)*255):t[i]=jr(t[i]);return{data:t,width:e.width,height:e.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v_=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push($h(r[n].image)):a.push($h(r[n]))}else a=$h(r);i.url=a}return t||(e.images[this.uuid]=i),i}};y_=class extends wr{constructor(e=null){_i('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},x_=0,Yh=new R,li=class Il extends pr{constructor(t=Il.DEFAULT_IMAGE,i=Il.DEFAULT_MAPPING,r=Ui,a=Ui,n=Wt,s=ur,o=Di,l=Ni,c=Il.DEFAULT_ANISOTROPY,h=Hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Zi(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){be(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){be(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qs:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Xs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qs:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Xs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Ec;li.DEFAULT_ANISOTROPY=1;wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],c=n[1],h=n[5],u=n[9],d=n[2],p=n[6],f=n[10];if(Math.abs(o-c)<.01&&Math.abs(l-d)<.01&&Math.abs(u-p)<.01){if(Math.abs(o+c)<.1&&Math.abs(l+d)<.1&&Math.abs(u+p)<.1&&Math.abs(s+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(s+1)/2,g=(h+1)/2,_=(f+1)/2,M=(o+c)/4,x=(l+d)/4,T=(u+p)/4;return m>g&&m>_?m<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(m),r=M/i,a=x/i):g>_?g<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(g),i=M/r,a=T/r):_<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(_),i=x/a,r=T/a),this.set(i,r,a,t),this}let v=Math.sqrt((p-u)*(p-u)+(l-d)*(l-d)+(c-o)*(c-o));return Math.abs(v)<.001&&(v=1),this.x=(p-u)/v,this.y=(l-d)/v,this.z=(c-o)/v,this.w=Math.acos((s+h+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vd=class extends pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new li({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends vd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Dc=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},__=class extends Ai{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Dc(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Oc=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},M_=class extends Ai{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Oc(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Xe=class U0{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,c,h,u,d,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,h,u,d,p,f,v,m)}set(t,i,r,a,n,s,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=t,g[4]=i,g[8]=r,g[12]=a,g[1]=n,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new U0().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/gn.setFromMatrixColumn(t,0).length(),n=1/gn.setFromMatrixColumn(t,1).length(),s=1/gn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*h,p=s*u,f=o*h,v=o*u;i[0]=l*h,i[4]=-l*u,i[8]=c,i[1]=p+f*c,i[5]=d-v*c,i[9]=-o*l,i[2]=v-d*c,i[6]=f+p*c,i[10]=s*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;i[0]=d+v*o,i[4]=f*o-p,i[8]=s*c,i[1]=s*u,i[5]=s*h,i[9]=-o,i[2]=p*o-f,i[6]=v+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;i[0]=d-v*o,i[4]=-s*u,i[8]=f+p*o,i[1]=p+f*o,i[5]=s*h,i[9]=v-d*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*h,p=s*u,f=o*h,v=o*u;i[0]=l*h,i[4]=f*c-p,i[8]=d*c+v,i[1]=l*u,i[5]=v*c+d,i[9]=p*c-f,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*c,f=o*l,v=o*c;i[0]=l*h,i[4]=v-d*u,i[8]=f*u+p,i[1]=u,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=p*u+f,i[10]=d-v*u}else if(t.order==="XZY"){let d=s*l,p=s*c,f=o*l,v=o*c;i[0]=l*h,i[4]=-u,i[8]=c*h,i[1]=d*u+v,i[5]=s*h,i[9]=p*u-f,i[2]=f*u-p,i[6]=o*h,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S_,t,b_)}lookAt(t,i,r){let a=this.elements;return Bi.subVectors(t,i),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),na.crossVectors(r,Bi),na.lengthSq()===0&&(Math.abs(r.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),na.crossVectors(r,Bi)),na.normalize(),Uo.crossVectors(Bi,na),a[0]=na.x,a[4]=Uo.x,a[8]=Bi.x,a[1]=na.y,a[5]=Uo.y,a[9]=Bi.y,a[2]=na.z,a[6]=Uo.z,a[10]=Bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],u=r[5],d=r[9],p=r[13],f=r[2],v=r[6],m=r[10],g=r[14],_=r[3],M=r[7],x=r[11],T=r[15],E=a[0],y=a[4],S=a[8],A=a[12],P=a[1],I=a[5],B=a[9],F=a[13],z=a[2],W=a[6],J=a[10],V=a[14],ie=a[3],X=a[7],$=a[11],Ie=a[15];return n[0]=s*E+o*P+l*z+c*ie,n[4]=s*y+o*I+l*W+c*X,n[8]=s*S+o*B+l*J+c*$,n[12]=s*A+o*F+l*V+c*Ie,n[1]=h*E+u*P+d*z+p*ie,n[5]=h*y+u*I+d*W+p*X,n[9]=h*S+u*B+d*J+p*$,n[13]=h*A+u*F+d*V+p*Ie,n[2]=f*E+v*P+m*z+g*ie,n[6]=f*y+v*I+m*W+g*X,n[10]=f*S+v*B+m*J+g*$,n[14]=f*A+v*F+m*V+g*Ie,n[3]=_*E+M*P+x*z+T*ie,n[7]=_*y+M*I+x*W+T*X,n[11]=_*S+M*B+x*J+T*$,n[15]=_*A+M*F+x*V+T*Ie,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],v=t[7],m=t[11],g=t[15],_=l*p-c*d,M=o*p-c*u,x=o*d-l*u,T=s*p-c*h,E=s*d-l*h,y=s*u-o*h;return i*(v*_-m*M+g*x)-r*(f*_-m*T+g*E)+a*(f*M-v*T+g*y)-n*(f*x-v*E+m*y)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return i*(s*h-o*c)-r*(n*h-o*l)+a*(n*c-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],v=t[13],m=t[14],g=t[15],_=i*o-r*s,M=i*l-a*s,x=i*c-n*s,T=r*l-a*o,E=r*c-n*o,y=a*c-n*l,S=h*v-u*f,A=h*m-d*f,P=h*g-p*f,I=u*m-d*v,B=u*g-p*v,F=d*g-p*m,z=_*F-M*B+x*I+T*P-E*A+y*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(o*F-l*B+c*I)*W,t[1]=(a*B-r*F-n*I)*W,t[2]=(v*y-m*E+g*T)*W,t[3]=(d*E-u*y-p*T)*W,t[4]=(l*P-s*F-c*A)*W,t[5]=(i*F-a*P+n*A)*W,t[6]=(m*x-f*y-g*M)*W,t[7]=(h*y-d*x+p*M)*W,t[8]=(s*B-o*P+c*S)*W,t[9]=(r*P-i*B-n*S)*W,t[10]=(f*E-v*x+g*_)*W,t[11]=(u*x-h*E-p*_)*W,t[12]=(o*A-s*I-l*S)*W,t[13]=(i*I-r*A+a*S)*W,t[14]=(v*M-f*T-m*_)*W,t[15]=(h*T-u*M+d*_)*W,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,u=o+o,d=n*c,p=n*h,f=n*u,v=s*h,m=s*u,g=o*u,_=l*c,M=l*h,x=l*u,T=r.x,E=r.y,y=r.z;return a[0]=(1-(v+g))*T,a[1]=(p+x)*T,a[2]=(f-M)*T,a[3]=0,a[4]=(p-x)*E,a[5]=(1-(d+g))*E,a[6]=(m+_)*E,a[7]=0,a[8]=(f+M)*y,a[9]=(m-_)*y,a[10]=(1-(d+v))*y,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=gn.set(a[0],a[1],a[2]).length(),o=gn.set(a[4],a[5],a[6]).length(),l=gn.set(a[8],a[9],a[10]).length();n<0&&(s=-s),ar.copy(this);let c=1/s,h=1/o,u=1/l;return ar.elements[0]*=c,ar.elements[1]*=c,ar.elements[2]*=c,ar.elements[4]*=h,ar.elements[5]*=h,ar.elements[6]*=h,ar.elements[8]*=u,ar.elements[9]*=u,ar.elements[10]*=u,i.setFromRotationMatrix(ar),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=ki,l=!1){let c=this.elements,h=2*n/(i-t),u=2*n/(r-a),d=(i+t)/(i-t),p=(r+a)/(r-a),f,v;if(l)f=n/(s-n),v=s*n/(s-n);else if(o===ki)f=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===Ja)f=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=ki,l=!1){let c=this.elements,h=2/(i-t),u=2/(r-a),d=-(i+t)/(i-t),p=-(r+a)/(r-a),f,v;if(l)f=1/(s-n),v=s/(s-n);else if(o===ki)f=-2/(s-n),v=-(s+n)/(s-n);else if(o===Ja)f=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},gn=new R,ar=new Xe,S_=new R(0,0,0),b_=new R(1,1,1),na=new R,Uo=new R,Bi=new R,mf=new Xe,gf=new ni,Hi=class D0{constructor(t=0,i=0,r=0,a=D0.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";Fc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w_=0,vf=new R,vn=new ni,Dr=new Xe,Do=new R,Ms=new R,E_=new R,T_=new ni,yf=new R(1,0,0),xf=new R(0,1,0),_f=new R(0,0,1),Mf={type:"added"},A_={type:"removed"},yn={type:"childadded",child:null},Jh={type:"childremoved",child:null},Zh=!0,Kh=!0,Ut=class O0 extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=O0.DEFAULT_UP.clone();let t=new R,i=new Hi,r=new ni,a=new R(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Xe},normalMatrix:{value:new lt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Zh,this.matrixWorldAutoUpdate=Kh,this.matrixWorldNeedsUpdate=!1,this.layers=new Fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return vn.setFromAxisAngle(t,i),this.quaternion.multiply(vn),this}rotateOnWorldAxis(t,i){return vn.setFromAxisAngle(t,i),this.quaternion.premultiply(vn),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(xf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,i){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(xf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Do.copy(t):Do.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt(Ms,Do,this.up):Dr.lookAt(Do,Ms,this.up),this.quaternion.setFromRotationMatrix(Dr),a&&(Dr.extractRotation(a.matrixWorld),vn.setFromRotationMatrix(Dr),this.quaternion.premultiply(vn.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),yn.child=t,this.dispatchEvent(yn),yn.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(A_),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),yn.child=t,this.dispatchEvent(yn),yn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,E_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,T_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),f=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),f.length>0&&(r.nodes=f)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh=t}};Ut.DEFAULT_UP=new R(0,1,0);Gi=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},C_={type:"move"},Nl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let f of e.hand.values()){let v=t.getJointPose(f,i),m=this._getHandJoint(l,f);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},F0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Ia={h:0,s:0,l:0};ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=fd(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Qh(n,a,e+1/3),this.g=Qh(n,a,e),this.b=Qh(n,a,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ii){function i(a){a!==void 0&&parseFloat(a)<1&&be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ii){let i=F0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}copyLinearToSRGB(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ii){return mt.workingToColorSpace(vi.copy(this),e),Math.round(Qe(vi.r*255,0,255))*65536+Math.round(Qe(vi.g*255,0,255))*256+Math.round(Qe(vi.b*255,0,255))}getHexString(e=Ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(vi.copy(this),t);let i=vi.r,r=vi.g,a=vi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=Ii){mt.workingToColorSpace(vi.copy(this),e);let t=vi.r,i=vi.g,r=vi.b;return e!==Ii?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Ia),nr.s===0&&(nr.h=Ia.h),Ia.s===0&&(Ia.h=nr.h);let i=Hs(nr.h,Ia.h,t),r=Hs(nr.s,Ia.s,t),a=Hs(nr.l,Ia.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new ue;ue.NAMES=F0;B0=class z0{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=i}clone(){return new z0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},k0=class G0{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new ue(t),this.near=i,this.far=r}clone(){return new G0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bc=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sr=new R,Or=new R,eu=new R,Fr=new R,xn=new R,_n=new R,Sf=new R,tu=new R,iu=new R,ru=new R,au=new wt,nu=new wt,su=new wt,to=class Dn{constructor(t=new R,i=new R,r=new R){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),sr.subVectors(t,i),a.cross(sr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){sr.subVectors(a,i),Or.subVectors(r,i),eu.subVectors(t,i);let s=sr.dot(sr),o=sr.dot(Or),l=sr.dot(eu),c=Or.dot(Or),h=Or.dot(eu),u=s*c-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(s*h-o*l)*d;return n.set(1-p-f,f,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Fr)===null?!1:Fr.x>=0&&Fr.y>=0&&Fr.x+Fr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Fr.x),l.addScaledVector(s,Fr.y),l.addScaledVector(o,Fr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return au.setScalar(0),nu.setScalar(0),su.setScalar(0),au.fromBufferAttribute(t,i),nu.fromBufferAttribute(t,r),su.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(au,n.x),s.addScaledVector(nu,n.y),s.addScaledVector(su,n.z),s}static isFrontFacing(t,i,r,a){return sr.subVectors(r,i),Or.subVectors(t,i),sr.cross(Or).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sr.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),sr.cross(Or).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Dn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Dn.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;xn.subVectors(a,r),_n.subVectors(n,r),tu.subVectors(t,r);let l=xn.dot(tu),c=_n.dot(tu);if(l<=0&&c<=0)return i.copy(r);iu.subVectors(t,a);let h=xn.dot(iu),u=_n.dot(iu);if(h>=0&&u<=h)return i.copy(a);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),i.copy(r).addScaledVector(xn,s);ru.subVectors(t,n);let p=xn.dot(ru),f=_n.dot(ru);if(f>=0&&p<=f)return i.copy(n);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),i.copy(r).addScaledVector(_n,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Sf.subVectors(n,a),o=(u-h)/(u-h+(p-f)),i.copy(a).addScaledVector(Sf,o);let g=1/(m+v+d);return s=v*g,o=d*g,i.copy(r).addScaledVector(xn,s).addScaledVector(_n,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,or):or.fromBufferAttribute(a,n),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ss),Fo.subVectors(this.max,Ss),Mn.subVectors(e.a,Ss),Sn.subVectors(e.b,Ss),bn.subVectors(e.c,Ss),!ou(R_,Mn,Sn,bn,Fo)))return!1;sa.subVectors(Sn,Mn),oa.subVectors(bn,Sn),Na.subVectors(Mn,bn);let t=[0,-sa.z,sa.y,0,-oa.z,oa.y,0,-Na.z,Na.y,sa.z,0,-sa.x,oa.z,0,-oa.x,Na.z,0,-Na.x,-sa.y,sa.x,0,-oa.y,oa.x,0,-Na.y,Na.x,0];return ou(t,Mn,Sn,bn,Fo)?(Bo.crossVectors(sa,oa),t=[Bo.x,Bo.y,Bo.z],ou(t,Mn,Sn,bn,Fo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Br),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Br=[new R,new R,new R,new R,new R,new R,new R,new R],or=new R,Oo=new Mi,Mn=new R,Sn=new R,bn=new R,sa=new R,oa=new R,Na=new R,Ss=new R,Fo=new R,Bo=new R,Ua=new R,R_=[1,0,0,0,1,0,0,0,1];ei=new R,zo=new K,L_=0,Nt=class extends pr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nc,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.array)}},P_=class extends Nt{constructor(e,t,i){super(new Int8Array(e),t,i)}},I_=class extends Nt{constructor(e,t,i){super(new Uint8Array(e),t,i)}},N_=class extends Nt{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},U_=class extends Nt{constructor(e,t,i){super(new Int16Array(e),t,i)}},yd=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},D_=class extends Nt{constructor(e,t,i){super(new Int32Array(e),t,i)}},xd=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},O_=class extends Nt{constructor(e,t,i){typeof Float16Array<"u"?super(new Float16Array(e),t,i):(_i("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,i)),this.isFloat16BufferAttribute=!0}},Ce=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},F_=new Mi,bs=new R,lu=new R,pi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):F_.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(bs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(lu)),this.expandByPoint(bs.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},B_=0,Xi=new Xe,cu=new Ut,wn=new R,zi=new Mi,ws=new Mi,yr=new R,ko=new R,Go=new R,nt=class H0 extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jx(t)?xd:yd)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new lt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xi.makeRotationFromQuaternion(t),this.applyMatrix4(Xi),this}rotateX(t){return Xi.makeRotationX(t),this.applyMatrix4(Xi),this}rotateY(t){return Xi.makeRotationY(t),this.applyMatrix4(Xi),this}rotateZ(t){return Xi.makeRotationZ(t),this.applyMatrix4(Xi),this}translate(t,i,r){return Xi.makeTranslation(t,i,r),this.applyMatrix4(Xi),this}scale(t,i,r){return Xi.makeScale(t,i,r),this.applyMatrix4(Xi),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wn).negate(),this.translate(wn.x,wn.y,wn.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ce(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];zi.setFromBufferAttribute(n),this.morphTargetsRelative?(ko.addVectors(this.boundingBox.min,zi.min),Go.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint(ko),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let r=this.boundingSphere.center;if(zi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(ko.addVectors(zi.min,ws.min),Go.addVectors(zi.max,ws.max),zi.expandByPoint(ko),zi.expandByPoint(Go)):(zi.expandByPoint(ws.min),zi.expandByPoint(ws.max))}zi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)yr.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(yr));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yr.fromBufferAttribute(o,c),l&&(wn.fromBufferAttribute(t,c),yr.add(wn)),a=Math.max(a,r.distanceToSquared(yr))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Nt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(r.count);for(let A=0;A<r.count;A++)o[A]=new R,l[A]=new R;let h=new R,u=new R,d=new R,p=new K,f=new K,v=new K,m=new R,g=new R;function _(A,P,I){c[A]=c[P]=c[I]=1,h.fromBufferAttribute(r,A),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,I),p.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),v.fromBufferAttribute(n,I),u.sub(h),d.sub(h),f.sub(p),v.sub(p);let B=1/(f.x*v.y-v.x*f.y);isFinite(B)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(B),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(B),o[A].add(m),o[P].add(m),o[I].add(m),l[A].add(g),l[P].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,P=M.length;A<P;++A){let I=M[A],B=I.start,F=I.count;for(let z=B,W=Math.min(t.count,B+F);z<W;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let x=new R,T=new R,E=new R,y=new R;function S(A){E.fromBufferAttribute(a,A),y.copy(E);let P=o[A];x.copy(P),x.sub(E.multiplyScalar(E.dot(P))).normalize(),x.lengthSq()===0&&(Math.abs(y.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(y,x).normalize()),T.crossVectors(y,P);let I=T.dot(l[A])<0?-1:1;s.setXYZW(A,x.x,x.y,x.z,I)}for(let A=0,P=r.count;A<P;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Nt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new R,n=new R,s=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,f),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),h.subVectors(s,n),u.subVectors(a,n),h.cross(u),o.fromBufferAttribute(r,f),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(f,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),h.subVectors(s,n),u.subVectors(a,n),h.cross(u),r.setXYZ(d+0,h.x,h.y,h.z),r.setXYZ(d+1,h.x,h.y,h.z),r.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)yr.fromBufferAttribute(t,i),yr.normalize(),t.setXYZ(i,yr.x,yr.y,yr.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new Nt(d,h,u)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new H0,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=t.morphAttributes;for(let c in n){let h=[],u=n[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Ei=new R,io=class V0{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t!==void 0?Uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Ei.fromBufferAttribute(this,i),Ei.applyMatrix4(t),this.setXYZ(i,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Ei.fromBufferAttribute(this,i),Ei.applyNormalMatrix(t),this.setXYZ(i,Ei.x,Ei.y,Ei.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Ei.fromBufferAttribute(this,i),Ei.transformDirection(t),this.setXYZ(i,Ei.x,Ei.y,Ei.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new Nt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new V0(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):md(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):gd(t,this.data.array)}},hu=new R,z_=new R,k_=new lt,Gr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=hu.subVectors(i,t).cross(z_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(hu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||k_.getNormalMatrix(e),r=this.coplanarPoint(hu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},G_=0,fi=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=ha,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xu,this.blendDst=$u,this.blendEquation=Va,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Vn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){be(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new K().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_d=class extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Es=new R,Tn=new R,An=new R,Cn=new K,Ts=new K,W0=new Xe,Ho=new R,As=new R,Vo=new R,wf=new K,uu=new K,Ef=new K,j0=class extends Ut{constructor(e=new _d){if(super(),this.isSprite=!0,this.type="Sprite",En===void 0){En=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zc(t,5);En.setIndex([0,1,2,0,2,3]),En.setAttribute("position",new io(i,3,0,!1)),En.setAttribute("uv",new io(i,2,3,!1))}this.geometry=En,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tn.setFromMatrixScale(this.matrixWorld),W0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),An.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tn.multiplyScalar(-An.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;Wo(Ho.set(-.5,-.5,0),An,n,Tn,r,a),Wo(As.set(.5,-.5,0),An,n,Tn,r,a),Wo(Vo.set(.5,.5,0),An,n,Tn,r,a),wf.set(0,0),uu.set(1,0),Ef.set(1,1);let s=e.ray.intersectTriangle(Ho,As,Vo,!1,Es);if(s===null&&(Wo(As.set(-.5,.5,0),An,n,Tn,r,a),uu.set(0,1),s=e.ray.intersectTriangle(Ho,Vo,As,!1,Es),s===null))return;let o=e.ray.origin.distanceTo(Es);o<e.near||o>e.far||t.push({distance:o,point:Es.clone(),uv:to.getInterpolation(Es,Ho,As,Vo,wf,uu,Ef,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};jo=new R,Tf=new R,q0=class extends Ut{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,r=t.length;i<r;i++){let a=t[i];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,i=0){t=Math.abs(t);let r=this.levels,a;for(a=0;a<r.length&&!(t<r[a].distance);a++);return r.splice(a,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let r=t.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),e<a)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){jo.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(jo);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){jo.setFromMatrixPosition(e.matrixWorld),Tf.setFromMatrixPosition(this.matrixWorld);let i=jo.distanceTo(Tf)/e.zoom;t[0].object.visible=!0;let r,a;for(r=1,a=t.length;r<a;r++){let n=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(n-=n*t[r].hysteresis),i>=n)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<a&&t[r].hysteresis>0){let n=t[r].distance,s=n*(1-Math.min(t[r].hysteresis,1));i>s&&(t[r].object.visible=!0,this._transitionProgress=(i-s)/(n-s),r++)}for(;r<a;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let i=this.levels;for(let r=0,a=i.length;r<a;r++){let n=i[r];t.object.levels.push({object:n.object.uuid,distance:n.distance,hysteresis:n.hysteresis})}return t}},zr=new R,du=new R,qo=new R,Xo=new R,$n=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zr.copy(this.origin).addScaledVector(this.direction,t),zr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){du.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(du);let a=e.distanceTo(t)*.5,n=-this.direction.dot(qo),s=Xo.dot(this.direction),o=-Xo.dot(qo),l=Xo.lengthSq(),c=Math.abs(1-n*n),h,u,d,p;if(c>0)if(h=n*o-s,u=n*s-o,p=a*c,h>=0)if(u>=-p)if(u<=p){let f=1/c;h*=f,u*=f,d=h*(h+n*u+2*s)+u*(n*h+u+2*o)+l}else u=a,h=Math.max(0,-(n*u+s)),d=-h*h+u*(u+2*o)+l;else u=-a,h=Math.max(0,-(n*u+s)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-n*a+s)),u=h>0?-a:Math.min(Math.max(-a,-o),a),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(h=Math.max(0,-(n*a+s)),u=h>0?a:Math.min(Math.max(-a,-o),a),d=-h*h+u*(u+2*o)+l);else u=n>0?-a:a,h=Math.max(0,-(n*u+s)),d=-h*h+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(du).addScaledVector(qo,u),d}intersectSphere(e,t){if(e.radius<0)return null;zr.subVectors(e.center,this.origin);let i=zr.dot(this.direction),r=zr.dot(zr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),c>=0?(a=(e.min.y-u.y)*c,n=(e.max.y-u.y)*c):(a=(e.max.y-u.y)*c,n=(e.min.y-u.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h):(s=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,h=e.x-n.x,u=e.y-n.y,d=e.z-n.z,p=t.x-n.x,f=t.y-n.y,v=t.z-n.z,m=i.x-n.x,g=i.y-n.y,_=i.z-n.z,M=Math.abs(o),x=Math.abs(l),T=Math.abs(c),E,y,S,A,P,I,B,F,z,W,J,V;if(M>=x&&M>=T?(S=o,I=h,z=p,V=m,o>=0?(E=l,y=c,A=u,P=d,B=f,F=v,W=g,J=_):(E=c,y=l,A=d,P=u,B=v,F=f,W=_,J=g)):x>=T?(S=l,I=u,z=f,V=g,l>=0?(E=c,y=o,A=d,P=h,B=v,F=p,W=_,J=m):(E=o,y=c,A=h,P=d,B=p,F=v,W=m,J=_)):(S=c,I=d,z=v,V=_,c>=0?(E=o,y=l,A=h,P=u,B=p,F=f,W=m,J=g):(E=l,y=o,A=u,P=h,B=f,F=p,W=g,J=m)),S===0)return null;let ie=E/S,X=y/S,$=1/S,Ie=A-ie*I,Oe=P-X*I,Z=B-ie*z,se=F-X*z,Ae=W-ie*V,je=J-X*V,qe=Ae*se-je*Z,j=Ie*je-Oe*Ae,Ze=Z*Oe-se*Ie;if(r){if(qe<0||j<0||Ze<0)return null}else if((qe<0||j<0||Ze<0)&&(qe>0||j>0||Ze>0))return null;let ct=qe+j+Ze;if(ct===0)return null;let ze=$*(qe*I+j*z+Ze*V);return(ct>0?ze<0:ze>0)?null:this.at(ze/ct,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rr=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Af=new Xe,Da=new $n,$o=new pi,Cf=new R,Yo=new R,Jo=new R,Zo=new R,Rf=new R,Lf=new R,Pf=new R,Ko=new K,Qo=new K,el=new K,pu=new wt,tl=new wt,If=new R,il=new R,Kt=class extends Ut{constructor(e=new nt,t=new Rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){tl.setScalar(0);for(let l=0,c=n.length;l<c;l++){let h=o[l];h!==0&&(pu.fromBufferAttribute(n[l],t),s?tl.addScaledVector(pu,h):tl.addScaledVector(pu.sub(i),h))}i.add(tl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(a),Da.copy(e.ray).recast(e.near),!($o.containsPoint(Da.origin)===!1&&(Da.intersectSphere($o,Cf)===null||Da.origin.distanceToSquared(Cf)>(e.far-e.near)**2))&&(Af.copy(a).invert(),Da.copy(e.ray).applyMatrix4(Af),!(i.boundingBox!==null&&Da.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Da)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,f=u.length;p<f;p++){let v=u[p],m=n[v.materialIndex],g=Math.max(v.start,d.start),_=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let M=g,x=_;M<x;M+=3){let T=s.getX(M),E=s.getX(M+1),y=s.getX(M+2);r=rl(this,m,e,i,l,c,h,T,E,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),f=Math.min(s.count,d.start+d.count);for(let v=p,m=f;v<m;v+=3){let g=s.getX(v),_=s.getX(v+1),M=s.getX(v+2);r=rl(this,n,e,i,l,c,h,g,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,f=u.length;p<f;p++){let v=u[p],m=n[v.materialIndex],g=Math.max(v.start,d.start),_=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let M=g,x=_;M<x;M+=3){let T=M,E=M+1,y=M+2;r=rl(this,m,e,i,l,c,h,T,E,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),f=Math.min(o.count,d.start+d.count);for(let v=p,m=f;v<m;v+=3){let g=v,_=v+1,M=v+2;r=rl(this,n,e,i,l,c,h,g,_,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};Cs=new wt,Nf=new wt,Uf=new wt,Df=new wt,Rs=new wt,al=new R,fu=new pi,Of=new Xe,mu=new $n,X0=class extends Kt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(r),e.ray.intersectsSphere(fu)!==!1&&(Of.copy(r).invert(),mu.copy(e.ray).applyMatrix4(Of),!(this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mu)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Rs.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Rs),i.x=Rs.x,i.y=Rs.y,i.z=Rs.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===v0?this.bindMatrixInverse.copy(this.bindMatrix).invert():be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Nf.fromBufferAttribute(r.attributes.skinIndex,e),Uf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Cs.copy(t),t.set(0,0,0,0)):(Cs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Cs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let n=Uf.getComponent(a);if(n!==0){let s=Nf.getComponent(a);Df.copy(Cs).applyMatrix4(i.boneInverses[s]).applyMatrix4(i.bones[s].matrixWorld),t.addScaledVector(Df,n)}}return t.isVector4&&(t.w=Cs.w),t.applyMatrix4(this.bindMatrixInverse)}},Md=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yi=class extends li{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Ot,c=Ot,h,u){super(null,n,s,o,l,c,r,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new Xe,V_=new Xe,$0=class Y0{constructor(t=[],i=[]){this.uuid=Zi(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new Xe;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:V_;Ff.multiplyMatrices(o,i[n]),Ff.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Y0(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Yi(i,t,t,Di,xi);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(be("Skeleton: No bone found with UUID:",n),s=new Md),this.bones.push(s),this.boneInverses.push(new Xe().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},$r=class extends Nt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rn=new Xe,Bf=new Xe,nl=[],zf=new Mi,W_=new Xe,Ls=new Kt,Ps=new pi,uo=class extends Kt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,W_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rn),zf.copy(e.boundingBox).applyMatrix4(Rn),this.boundingBox.union(zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rn),Ps.copy(e.boundingSphere).applyMatrix4(Rn),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),e.ray.intersectsSphere(Ps)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Rn),Bf.multiplyMatrices(i,Rn),Ls.matrixWorld=Bf,Ls.raycast(e,nl);for(let n=0,s=nl.length;n<s;n++){let o=nl[n];o.instanceId=a,o.object=this,t.push(o)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(r*this.count),r,this.count,Rc,xi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Oa=new pi,j_=new K(.5,.5),sl=new R,Za=class{constructor(e=new Gr,t=new Gr,i=new Gr,r=new Gr,a=new Gr,n=new Gr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ki,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],u=a[6],d=a[7],p=a[8],f=a[9],v=a[10],m=a[11],g=a[12],_=a[13],M=a[14],x=a[15];if(r[0].setComponents(l-n,d-c,m-p,x-g).normalize(),r[1].setComponents(l+n,d+c,m+p,x+g).normalize(),r[2].setComponents(l+s,d+h,m+f,x+_).normalize(),r[3].setComponents(l-s,d-h,m-f,x-_).normalize(),i)r[4].setComponents(o,u,v,M).normalize(),r[5].setComponents(l-o,d-u,m-v,x-M).normalize();else if(r[4].setComponents(l-o,d-u,m-v,x-M).normalize(),t===ki)r[5].setComponents(l+o,d+u,m+v,x+M).normalize();else if(t===Ja)r[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oa)}intersectsSprite(e){Oa.center.set(0,0,0);let t=j_.distanceTo(e.center);return Oa.radius=.7071067811865476+t,Oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oa)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(sl.x=r.normal.x>0?e.max.x:e.min.x,sl.y=r.normal.y>0?e.max.y:e.min.y,sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kf=new Xe,Sd=class J0{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Za),r[a].setFromProjectionMatrix(kf,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Za),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new J0().copy(this)}};Y_=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},Pi=new Xe,J_=new ue(1,1,1),Z_=new Za,K_=new Sd,ol=new Mi,xr=new pi,gu=new R,Gf=new R,Hf=new R,Q_=new R,vu=new Y_,yi=new Kt,ll=[];Z0=class extends Kt{constructor(e,t,i=t*2,r){super(new nt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,i=t[e-1];return i===void 0&&(i=this._createIndirectTexture(),t[e-1]=i),i}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new Yi(t,e,e,ho,Ji)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Yi(t,e,e,Di,xi);this._matricesTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Yi(t,e,e,Di,xi);i.colorSpace=mt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:o,normalized:l}=n,c=new s.constructor(i*o),h=new Nt(c,o,l);t.setAttribute(a,h)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Nt(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,Pi),this.getBoundingBoxAt(a,ol).applyMatrix4(Pi),e.union(ol)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,Pi),this.getBoundingSphereAt(a,xr).applyMatrix4(Pi),e.union(xr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=cf(this._availableInstanceIds),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;Pi.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(J_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(s=cf(this._availableGeometryIds),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let o=s.vertexStart,l=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let c in i.attributes){let h=t.getAttribute(c),u=i.getAttribute(c);e1(h,u,o);let d=h.itemSize;for(let p=h.count,f=l;p<f;p++){let v=o+p;for(let m=0;m<d;m++)u.setComponent(v,m,0)}u.needsUpdate=!0,u.addUpdateRange(o*d,l*d)}if(r){let c=s.indexStart,h=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let u=0;u<n.count;u++)a.setX(c+u,o+n.getX(u));for(let u=n.count,d=h;u<d;u++)a.setX(c+u,o);a.needsUpdate=!0,a.addUpdateRange(c,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,lf(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,lf(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let o=r[n],l=i[o];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:c,vertexStart:h,reservedIndexCount:u}=l,d=a.index,p=d.array,f=e-h;for(let v=c;v<c+u;v++)p[v]=p[v]+f;d.array.copyWithin(t,c,c+u),d.addUpdateRange(t,u),d.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:c,reservedVertexCount:h}=l,u=a.attributes;for(let d in u){let p=u[d],{array:f,itemSize:v}=p;f.copyWithin(e*v,c*v,(c+h)*v),p.addUpdateRange(e*v,h*v),p.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new Mi,n=i.index,s=i.attributes.position;for(let o=r.start,l=r.start+r.count;o<l;o++){let c=o;n&&(c=n.getX(c)),a.expandByPoint(gu.fromBufferAttribute(s,c))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new pi;this.getBoundingBoxAt(e,ol),ol.getCenter(a.center);let n=i.index,s=i.attributes.position,o=0;for(let l=r.start,c=r.start+r.count;l<c;l++){let h=l;n&&(h=n.getX(h)),gu.fromBufferAttribute(s,h),o=Math.max(o,a.center.distanceToSquared(gu))}a.radius=Math.sqrt(o),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(q_);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);_r(this._multiDrawCounts,r),_r(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a;let n=new Int32Array(e),s=new Int32Array(e),o=new Int32Array(e);_r(this._mergedDrawCounts,n),_r(this._mergedDrawStarts,s),_r(this._mergedDrawInstanceCounts,o),this._mergedDrawCounts=n,this._mergedDrawStarts=s,this._mergedDrawInstanceCounts=o,this._maxInstanceCount=e;let l=this._indirectTexture,c=this._matricesTexture,h=this._colorsTexture;l.dispose(),this._indirectTexture=this._createIndirectTexture(),_r(l.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),c.dispose(),this._initMatricesTexture(),_r(c.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),_r(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new nt,this._initializeGeometry(r));let a=this.geometry;r.index&&_r(r.index.array,a.index.array);for(let n in r.attributes)_r(r.attributes[n].array,a.attributes[n].array);this._visibilityChanged=!0}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(a),e.ray.intersectsSphere(xr)!==!1){yi.material=this.material,yi.geometry.index=n.index,yi.geometry.attributes=n.attributes,yi.geometry.boundingBox===null&&(yi.geometry.boundingBox=new Mi),yi.geometry.boundingSphere===null&&(yi.geometry.boundingSphere=new pi);for(let s=0,o=i.length;s<o;s++){if(!i[s].visible||!i[s].active)continue;let l=i[s].geometryIndex,c=r[l];yi.geometry.setDrawRange(c.start,c.count),this.getMatrixAt(s,yi.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,yi.geometry.boundingBox),this.getBoundingSphereAt(l,yi.geometry.boundingSphere),yi.raycast(e,ll);for(let h=0,u=ll.length;h<u;h++){let d=ll[h];d.object=this,d.batchId=s,t.push(d)}ll.length=0}yi.material=null,yi.geometry.index=null,yi.geometry.attributes={},yi.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(i=>({...i})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,i,r="multiDraw",a=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=t.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,o=1;i.wireframe&&(o=2,s=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,f=this._geometryInfo,v=this.perObjectFrustumCulled,m=a.image.data,g=e.isArrayCamera?K_:Z_;v&&(e.isArrayCamera?g.setFromArrayCamera(e):(Pi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),g.setFromProjectionMatrix(Pi,e.coordinateSystem,e.reversedDepth)));let _=0,M=0;if(this.sortObjects){Pi.copy(this.matrixWorld).invert(),Gf.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Pi),Hf.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Pi);for(let E=0,y=l.length;E<y;E++)if(l[E].visible&&l[E].active){let S=l[E].geometryIndex;this.getMatrixAt(E,Pi),this.getBoundingSphereAt(S,xr).applyMatrix4(Pi);let A=!1;if(v&&(A=!g.intersectsSphere(xr)),!A){let P=f[S],I=Q_.subVectors(xr.center,Gf).dot(Hf);vu.push(P.start,P.count,I,E)}}let x=vu.list,T=this.customSort;T===null?x.sort(i.transparent?$_:X_):T.call(this,x,e);for(let E=0,y=x.length;E<y;E++){let S=x[E],A=S.start*s*o,P=S.count*o;r==="merged"?M>0&&u[M-1]===A&&d[M-1]===P?p[M-1]++:(u[M]=A,d[M]=P,p[M]=1,M++):(c[_]=A,h[_]=P),m[_]=S.index,_++}vu.reset()}else for(let x=0,T=l.length;x<T;x++)if(l[x].visible&&l[x].active){let E=l[x].geometryIndex,y=!1;if(v&&(this.getMatrixAt(x,Pi),this.getBoundingSphereAt(E,xr).applyMatrix4(Pi),y=!g.intersectsSphere(xr)),!y){let S=f[E],A=S.start*s*o,P=S.count*o;r==="merged"?M>0&&u[M-1]===A&&d[M-1]===P?p[M-1]++:(u[M]=A,d[M]=P,p[M]=1,M++):(c[_]=A,h[_]=P),m[_]=x,_++}}a.needsUpdate=!0,this._multiDrawCount=_,this._mergedDrawCount=M,this._multiDrawBytesPerElement=s,this._visibilityChanged=!1}onBeforeRender(e,t,i,r,a){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,r,a)}onBeforeShadow(e,t,i,r,a,n){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,a,n)}},Ci=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mc=new R,Sc=new R,Vf=new Xe,Is=new $n,cl=new pi,yu=new R,Wf=new R,pa=class extends Ut{constructor(e=new nt,t=new Ci){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Mc.fromBufferAttribute(t,r-1),Sc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Mc.distanceTo(Sc);e.setAttribute("lineDistance",new Ce(i,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(r),cl.radius+=a,e.ray.intersectsSphere(cl)===!1)return;Vf.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Vf);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let p=u,f=d-1;p<f;p+=l){let v=c.getX(p),m=c.getX(p+1),g=hl(this,e,Is,o,v,m,p);g&&t.push(g)}if(this.isLineLoop){let p=c.getX(d-1),f=c.getX(u),v=hl(this,e,Is,o,p,f,d-1);v&&t.push(v)}}else{let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let p=u,f=d-1;p<f;p+=l){let v=hl(this,e,Is,o,p,p+1,p);v&&t.push(v)}if(this.isLineLoop){let p=hl(this,e,Is,o,d-1,u,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};jf=new R,qf=new R,Lr=class extends pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)jf.fromBufferAttribute(t,r),qf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+jf.distanceTo(qf);e.setAttribute("lineDistance",new Ce(i,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},K0=class extends pa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bd=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new Xe,Bu=new $n,ul=new pi,dl=new R,kc=class extends Ut{constructor(e=new nt,t=new bd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),ul.radius+=a,e.ray.intersectsSphere(ul)===!1)return;Xf.copy(r).invert(),Bu.copy(e.ray).applyMatrix4(Xf);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,c=i.attributes.position;if(l!==null){let h=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=h,p=u;d<p;d++){let f=l.getX(d);dl.fromBufferAttribute(c,f),$f(dl,f,o,r,e,t,this)}}else{let h=Math.max(0,n.start),u=Math.min(c.count,n.start+n.count);for(let d=h,p=u;d<p;d++)dl.fromBufferAttribute(c,d),$f(dl,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};Q0=class extends li{constructor(e,t,i,r,a=Wt,n=Wt,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let c=this;function h(){c.needsUpdate=!0,c._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},t1=class extends Q0{constructor(e,t,i,r,a,n,s,o){super({},e,t,i,r,a,n,s,o),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},i1=class extends li{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ot,this.minFilter=Ot,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this}},Gc=class extends li{constructor(e=[],t,i,r,a,n,s,o,l,c,h,u){super(null,n,s,o,l,c,r,a,h,u),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},r1=class extends Gc{constructor(e,t,i,r,a,n){super(e,t,i,a,n),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Ui,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},a1=class extends Gc{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,hr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},po=class extends li{constructor(e=[],t=hr,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wd=class extends li{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},n1=class extends li{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let c=e?e.parentNode:null;c!==null&&"requestPaint"in c&&(c.onpaint=()=>{this.needsUpdate=!0},c.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Ka=class extends li{constructor(e,t,i=Ji,r,a,n,s=Ot,o=Ot,l,c=Cr,h=1){if(c!==Cr&&c!==br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ed=class extends Ka{constructor(e,t=Ji,i=hr,r,a,n=Ot,s=Ot,o,l=Cr){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Td=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class eg extends nt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,r,i,t,s,n,0),f("z","y","x",1,-1,r,i,-t,s,n,1),f("x","z","y",1,1,t,r,i,a,s,2),f("x","z","y",1,-1,t,r,-i,a,s,3),f("x","y","z",1,-1,t,i,r,a,n,4),f("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function f(v,m,g,_,M,x,T,E,y,S,A){let P=x/y,I=T/S,B=x/2,F=T/2,z=E/2,W=y+1,J=S+1,V=0,ie=0,X=new R;for(let $=0;$<J;$++){let Ie=$*I-F;for(let Oe=0;Oe<W;Oe++){let Z=Oe*P-B;X[v]=Z*_,X[m]=Ie*M,X[g]=z,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(Oe/y),u.push(1-$/S),V+=1}}for(let $=0;$<S;$++)for(let Ie=0;Ie<y;Ie++){let Oe=d+Ie+W*$,Z=d+Ie+W*($+1),se=d+(Ie+1)+W*($+1),Ae=d+(Ie+1)+W*$;l.push(Oe,Z,Ae),l.push(Z,se,Ae),ie+=6}o.addGroup(p,ie,A),p+=ie,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eg(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tg=class ig extends nt{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],c=[],h=i/2,u=Math.PI/2*t,d=i,p=2*u+d,f=r*2+n,v=a+1,m=new R,g=new R;for(let _=0;_<=f;_++){let M=0,x=0,T=0,E=0;if(_<=r){let A=_/r,P=A*Math.PI/2;x=-h-t*Math.cos(P),T=t*Math.sin(P),E=-t*Math.cos(P),M=A*u}else if(_<=r+n){let A=(_-r)/n;x=-h+A*i,T=t,E=0,M=u+A*d}else{let A=(_-r-n)/r,P=A*Math.PI/2;x=h+t*Math.sin(P),T=t*Math.cos(P),E=t*Math.sin(P),M=u+d+A*u}let y=Math.max(0,Math.min(1,M/p)),S=0;_===0?S=-.5/a:_===f&&(S=.5/a);for(let A=0;A<=a;A++){let P=A/a,I=P*Math.PI*2,B=Math.sin(I),F=Math.cos(I);g.x=-T*F,g.y=x,g.z=T*B,o.push(g.x,g.y,g.z),m.set(-T*F,E,T*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+S,y)}if(_>0){let A=(_-1)*v;for(let P=0;P<a;P++){let I=A+P,B=A+P+1,F=_*v+P,z=_*v+P+1;s.push(I,B,F),s.push(B,z,F)}}}this.setIndex(s),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ig(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},rg=class ag extends nt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],c=new R,h=new K;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*a;c.x=t*Math.cos(p),c.y=t*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/t+1)/2,h.y=(s[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ag(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class ng extends nt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],u=[],d=[],p=[],f=0,v=[],m=r/2,g=0;_(),s===!1&&(t>0&&M(!0),i>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2));function _(){let x=new R,T=new R,E=0,y=(i-t)/r;for(let S=0;S<=n;S++){let A=[],P=S/n,I=P*(i-t)+t;for(let B=0;B<=a;B++){let F=B/a,z=F*l+o,W=Math.sin(z),J=Math.cos(z);T.x=I*W,T.y=-P*r+m,T.z=I*J,u.push(T.x,T.y,T.z),x.set(W,y,J).normalize(),d.push(x.x,x.y,x.z),p.push(F,1-P),A.push(f++)}v.push(A)}for(let S=0;S<a;S++)for(let A=0;A<n;A++){let P=v[A][S],I=v[A+1][S],B=v[A+1][S+1],F=v[A][S+1];(t>0||A!==0)&&(h.push(P,I,F),E+=3),(i>0||A!==n-1)&&(h.push(I,B,F),E+=3)}c.addGroup(g,E,0),g+=E}function M(x){let T=f,E=new K,y=new R,S=0,A=x===!0?t:i,P=x===!0?1:-1;for(let B=1;B<=a;B++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),f++;let I=f;for(let B=0;B<=a;B++){let F=B/a*l+o,z=Math.cos(F),W=Math.sin(F);y.x=A*W,y.y=m*P,y.z=A*z,u.push(y.x,y.y,y.z),d.push(0,P,0),E.x=z*.5+.5,E.y=W*.5*P+.5,p.push(E.x,E.y),f++}for(let B=0;B<a;B++){let F=T+B,z=I+B;x===!0?h.push(z,z+1,F):h.push(z+1,z,F),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ng(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ad=class sg extends Yn{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new sg(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jn=class og extends nt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),c(r),h(),this.setAttribute("position",new Ce(n,3)),this.setAttribute("normal",new Ce(n.slice(),3)),this.setAttribute("uv",new Ce(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new R,x=new R,T=new R;for(let E=0;E<i.length;E+=3)p(i[E+0],M),p(i[E+1],x),p(i[E+2],T),l(M,x,T,_)}function l(_,M,x,T){let E=T+1,y=[];for(let S=0;S<=E;S++){y[S]=[];let A=_.clone().lerp(x,S/E),P=M.clone().lerp(x,S/E),I=E-S;for(let B=0;B<=I;B++)B===0&&S===E?y[S][B]=A:y[S][B]=A.clone().lerp(P,B/I)}for(let S=0;S<E;S++)for(let A=0;A<2*(E-S)-1;A++){let P=Math.floor(A/2);A%2===0?(d(y[S][P+1]),d(y[S+1][P]),d(y[S][P])):(d(y[S][P+1]),d(y[S+1][P+1]),d(y[S+1][P]))}}function c(_){let M=new R;for(let x=0;x<n.length;x+=3)M.x=n[x+0],M.y=n[x+1],M.z=n[x+2],M.normalize().multiplyScalar(_),n[x+0]=M.x,n[x+1]=M.y,n[x+2]=M.z}function h(){let _=new R;for(let M=0;M<n.length;M+=3){_.x=n[M+0],_.y=n[M+1],_.z=n[M+2];let x=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;s.push(x,1-T)}f(),u()}function u(){for(let _=0;_<s.length;_+=6){let M=s[_+0],x=s[_+2],T=s[_+4],E=Math.max(M,x,T),y=Math.min(M,x,T);E>.9&&y<.1&&(M<.2&&(s[_+0]+=1),x<.2&&(s[_+2]+=1),T<.2&&(s[_+4]+=1))}}function d(_){n.push(_.x,_.y,_.z)}function p(_,M){let x=_*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function f(){let _=new R,M=new R,x=new R,T=new R,E=new K,y=new K,S=new K;for(let A=0,P=0;A<n.length;A+=9,P+=6){_.set(n[A+0],n[A+1],n[A+2]),M.set(n[A+3],n[A+4],n[A+5]),x.set(n[A+6],n[A+7],n[A+8]),E.set(s[P+0],s[P+1]),y.set(s[P+2],s[P+3]),S.set(s[P+4],s[P+5]),T.copy(_).add(M).add(x).divideScalar(3);let I=m(T);v(E,P+0,_,I),v(y,P+2,M,I),v(S,P+4,x,I)}}function v(_,M,x,T){T<0&&_.x===1&&(s[M]=_.x-1),x.x===0&&x.z===0&&(s[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new og(t.vertices,t.indices,t.radius,t.detail)}},lg=class cg extends Jn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new cg(t.radius,t.detail)}},pl=new R,fl=new R,xu=new R,ml=new to,hg=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Xa*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],c=new Array(3),h=new Map,u=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:f,c:v}=ml;if(p.fromBufferAttribute(n,o[0]),f.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),ml.getNormal(xu),c[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,c[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,c[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let m=0;m<3;m++){let g=(m+1)%3,_=c[m],M=c[g],x=ml[l[m]],T=ml[l[g]],E=`${_}_${M}`,y=`${M}_${_}`,S=h.get(y);S?(xu.dot(S.normal)<=r&&(u.push(x.x,x.y,x.z),u.push(T.x,T.y,T.z)),h.set(y,null)):h.has(E)||h.set(E,{index0:o[m],index1:o[g],normal:xu.clone()})}}for(let d of h.values())if(d){let{index0:p,index1:f}=d;pl.fromBufferAttribute(n,p),fl.fromBufferAttribute(n,f),u.push(pl.x,pl.y,pl.z),u.push(fl.x,fl.y,fl.z)}this.setAttribute("position",new Ce(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let c=i[r],h=i[r+1]-c,u=(n-c)/h;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new K:new R);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,r=[],a=[],n=[],s=new R,o=new Xe;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new R)}a[0]=new R,n[0]=new R;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(Qe(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Qe(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hc=class extends Vi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new K){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ug=class extends Hc{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};Yf=new R,Jf=new R,_u=new Cd,Mu=new Cd,Su=new Cd,Zn=class extends Vi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,c;this.closed||s>0?l=r[(s-1)%a]:(Jf.subVectors(r[0],r[1]).add(r[0]),l=Jf);let h=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?c=r[(s+2)%a]:(Yf.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Yf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),f=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(c),d);f<1e-4&&(f=1),p<1e-4&&(p=f),v<1e-4&&(v=f),_u.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,p,f,v),Mu.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,p,f,v),Su.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,p,f,v)}else this.curveType==="catmullrom"&&(_u.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),Mu.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Su.initCatmullRom(l.z,h.z,u.z,c.z,this.tension));return i.set(_u.calc(o),Mu.calc(o),Su.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Rd=class extends Vi{constructor(e=new K,t=new K,i=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new K){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ws(e,r.x,a.x,n.x,s.x),Ws(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dg=class extends Vi{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ws(e,r.x,a.x,n.x,s.x),Ws(e,r.y,a.y,n.y,s.y),Ws(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ld=class extends Vi{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pg=class extends Vi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pd=class extends Vi{constructor(e=new K,t=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new K){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Vs(e,r.x,a.x,n.x),Vs(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Id=class extends Vi{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Vs(e,r.x,a.x,n.x),Vs(e,r.y,a.y,n.y),Vs(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nd=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],c=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(Zf(s,o.x,l.x,c.x,h.x),Zf(s,o.y,l.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new K().fromArray(r))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:ug,CatmullRomCurve3:Zn,CubicBezierCurve:Rd,CubicBezierCurve3:dg,EllipseCurve:Hc,LineCurve:Ld,LineCurve3:pg,QuadraticBezierCurve:Pd,QuadraticBezierCurve3:Id,SplineCurve:Nd}),fg=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new bc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ro=class extends fg{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ld(this.currentPoint.clone(),new K(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Pd(this.currentPoint.clone(),new K(e,t),new K(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Rd(this.currentPoint.clone(),new K(e,t),new K(i,r),new K(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Nd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Hc(e,t,i,r,a,n,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fo=class extends ro{constructor(e){super(e),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ro().fromJSON(r))}return this}};L1=class{static triangulate(e,t,i=2){return p1(e,t,i)}},Wr=class xg{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return xg.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Qf(t),em(r,t);let s=t.length;i.forEach(Qf);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,em(r,i[l]);let o=L1.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};_g=class Mg extends nt{constructor(t=new fo([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];s(c)}this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(n,2)),this.computeVertexNormals();function s(o){let l=[],c=i.curveSegments!==void 0?i.curveSegments:12,h=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,f=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,g=i.extrudePath,_=i.UVGenerator!==void 0?i.UVGenerator:P1,M,x=!1,T,E,y,S;if(g){M=g.getSpacedPoints(h),x=!0,d=!1;let ce=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,ce),E=new R,y=new R,S=new R}d||(m=0,p=0,f=0,v=0);let A=o.extractPoints(c),P=A.shape,I=A.holes;!Wr.isClockWise(P)&&(P=P.reverse());for(let ce=0,me=I.length;ce<me;ce++){let he=I[ce];Wr.isClockWise(he)&&(I[ce]=he.reverse())}function B(ce){let me=10000000000000001e-36,he=ce[0];for(let Le=1;Le<=ce.length;Le++){let Ue=Le%ce.length,Fe=ce[Ue],He=Fe.x-he.x,et=Fe.y-he.y,ot=He*He+et*et,gt=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(he.x),Math.abs(he.y)),U=me*gt*gt;if(ot<=U){ce.splice(Ue,1),Le--;continue}he=Fe}}B(P),I.forEach(B);let F=I.length,z=P;for(let ce=0;ce<F;ce++){let me=I[ce];P=P.concat(me)}function W(ce,me,he){return me||Ve("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(me,he)}let J=P.length;function V(ce,me,he){let Le,Ue,Fe,He=ce.x-me.x,et=ce.y-me.y,ot=he.x-ce.x,gt=he.y-ce.y,U=He*He+et*et,qt=He*gt-et*ot;if(Math.abs(qt)>Number.EPSILON){let rt=Math.sqrt(U),Bt=Math.sqrt(ot*ot+gt*gt),ge=me.x-et/rt,Et=me.y+He/rt,Je=he.x-gt/Bt,$e=he.y+ot/Bt,Lt=((Je-ge)*gt-($e-Et)*ot)/(He*gt-et*ot);Le=ge+He*Lt-ce.x,Ue=Et+et*Lt-ce.y;let C=Le*Le+Ue*Ue;if(C<=2)return new K(Le,Ue);Fe=Math.sqrt(C/2)}else{let rt=!1;He>Number.EPSILON?ot>Number.EPSILON&&(rt=!0):He<-Number.EPSILON?ot<-Number.EPSILON&&(rt=!0):Math.sign(et)===Math.sign(gt)&&(rt=!0),rt?(Le=-et,Ue=He,Fe=Math.sqrt(U)):(Le=He,Ue=et,Fe=Math.sqrt(U/2))}return new K(Le/Fe,Ue/Fe)}let ie=[];for(let ce=0,me=z.length,he=me-1,Le=ce+1;ce<me;ce++,he++,Le++)he===me&&(he=0),Le===me&&(Le=0),ie[ce]=V(z[ce],z[he],z[Le]);let X=[],$,Ie=ie.concat();for(let ce=0,me=F;ce<me;ce++){let he=I[ce];$=[];for(let Le=0,Ue=he.length,Fe=Ue-1,He=Le+1;Le<Ue;Le++,Fe++,He++)Fe===Ue&&(Fe=0),He===Ue&&(He=0),$[Le]=V(he[Le],he[Fe],he[He]);X.push($),Ie=Ie.concat($)}let Oe;if(m===0)Oe=Wr.triangulateShape(z,I);else{let ce=[],me=[];for(let he=0;he<m;he++){let Le=he/m,Ue=p*Math.cos(Le*Math.PI/2),Fe=f*Math.sin(Le*Math.PI/2)+v;for(let He=0,et=z.length;He<et;He++){let ot=W(z[He],ie[He],Fe);j(ot.x,ot.y,-Ue),Le===0&&ce.push(ot)}for(let He=0,et=F;He<et;He++){let ot=I[He];$=X[He];let gt=[];for(let U=0,qt=ot.length;U<qt;U++){let rt=W(ot[U],$[U],Fe);j(rt.x,rt.y,-Ue),Le===0&&gt.push(rt)}Le===0&&me.push(gt)}}Oe=Wr.triangulateShape(ce,me)}let Z=Oe.length,se=f+v;for(let ce=0;ce<J;ce++){let me=d?W(P[ce],Ie[ce],se):P[ce];x?(y.copy(T.normals[0]).multiplyScalar(me.x),E.copy(T.binormals[0]).multiplyScalar(me.y),S.copy(M[0]).add(y).add(E),j(S.x,S.y,S.z)):j(me.x,me.y,0)}for(let ce=1;ce<=h;ce++)for(let me=0;me<J;me++){let he=d?W(P[me],Ie[me],se):P[me];x?(y.copy(T.normals[ce]).multiplyScalar(he.x),E.copy(T.binormals[ce]).multiplyScalar(he.y),S.copy(M[ce]).add(y).add(E),j(S.x,S.y,S.z)):j(he.x,he.y,u/h*ce)}for(let ce=m-1;ce>=0;ce--){let me=ce/m,he=p*Math.cos(me*Math.PI/2),Le=f*Math.sin(me*Math.PI/2)+v;for(let Ue=0,Fe=z.length;Ue<Fe;Ue++){let He=W(z[Ue],ie[Ue],Le);j(He.x,He.y,u+he)}for(let Ue=0,Fe=I.length;Ue<Fe;Ue++){let He=I[Ue];$=X[Ue];for(let et=0,ot=He.length;et<ot;et++){let gt=W(He[et],$[et],Le);x?j(gt.x,gt.y+M[h-1].y,M[h-1].x+he):j(gt.x,gt.y,u+he)}}}Ae(),je();function Ae(){let ce=a.length/3;if(d){let me=0,he=J*me;for(let Le=0;Le<Z;Le++){let Ue=Oe[Le];Ze(Ue[2]+he,Ue[1]+he,Ue[0]+he)}me=h+m*2,he=J*me;for(let Le=0;Le<Z;Le++){let Ue=Oe[Le];Ze(Ue[0]+he,Ue[1]+he,Ue[2]+he)}}else{for(let me=0;me<Z;me++){let he=Oe[me];Ze(he[2],he[1],he[0])}for(let me=0;me<Z;me++){let he=Oe[me];Ze(he[0]+J*h,he[1]+J*h,he[2]+J*h)}}r.addGroup(ce,a.length/3-ce,0)}function je(){let ce=a.length/3,me=0;qe(z,me),me+=z.length;for(let he=0,Le=I.length;he<Le;he++){let Ue=I[he];qe(Ue,me),me+=Ue.length}r.addGroup(ce,a.length/3-ce,1)}function qe(ce,me){let he=ce.length;for(;--he>=0;){let Le=he,Ue=he-1;Ue<0&&(Ue=ce.length-1);for(let Fe=0,He=h+m*2;Fe<He;Fe++){let et=J*Fe,ot=J*(Fe+1),gt=me+Le+et,U=me+Ue+et,qt=me+Ue+ot,rt=me+Le+ot;ct(gt,U,qt,rt)}}}function j(ce,me,he){l.push(ce),l.push(me),l.push(he)}function Ze(ce,me,he){ze(ce),ze(me),ze(he);let Le=a.length/3,Ue=_.generateTopUV(r,a,Le-3,Le-2,Le-1);Mt(Ue[0]),Mt(Ue[1]),Mt(Ue[2])}function ct(ce,me,he,Le){ze(ce),ze(me),ze(Le),ze(me),ze(he),ze(Le);let Ue=a.length/3,Fe=_.generateSideWallUV(r,a,Ue-6,Ue-3,Ue-2,Ue-1);Mt(Fe[0]),Mt(Fe[1]),Mt(Fe[3]),Mt(Fe[1]),Mt(Fe[2]),Mt(Fe[3])}function ze(ce){a.push(l[ce*3+0]),a.push(l[ce*3+1]),a.push(l[ce*3+2])}function Mt(ce){n.push(ce.x),n.push(ce.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return I1(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new bc[a.type]().fromJSON(a)),new Mg(r,t.options)}},P1={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],c=t[a*3],h=t[a*3+1];return[new K(n,s),new K(o,l),new K(c,h)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],c=t[r*3],h=t[r*3+1],u=t[r*3+2],d=t[a*3],p=t[a*3+1],f=t[a*3+2],v=t[n*3],m=t[n*3+1],g=t[n*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new K(s,1-l),new K(c,1-u),new K(d,1-f),new K(v,1-g)]:[new K(o,1-l),new K(h,1-u),new K(p,1-f),new K(m,1-g)]}};Sg=class bg extends Jn{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new bg(t.radius,t.detail)}},wg=class Eg extends nt{constructor(t=[new K(0,-.5),new K(.5,0),new K(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Qe(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],c=[],h=1/i,u=new R,d=new K,p=new R,f=new R,v=new R,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let _=0;_<=i;_++){let M=r+_*h*a,x=Math.sin(M),T=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*T,s.push(u.x,u.y,u.z),d.x=_/i,d.y=E/(t.length-1),o.push(d.x,d.y);let y=l[3*E+0]*x,S=l[3*E+1],A=l[3*E+0]*T;c.push(y,S,A)}}for(let _=0;_<i;_++)for(let M=0;M<t.length-1;M++){let x=M+_*t.length,T=x,E=x+t.length,y=x+t.length+1,S=x+1;n.push(T,E,S),n.push(y,S,E)}this.setIndex(n),this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eg(t.points,t.segments,t.phiStart,t.phiLength)}},Ud=class Tg extends Jn{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Tg(t.radius,t.detail)}},Jr=class Ag extends nt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,u=t/o,d=i/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-s;for(let M=0;M<c;M++){let x=M*u-n;f.push(x,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,x=_+c*(g+1),T=_+1+c*(g+1),E=_+1+c*g;p.push(M,x,E),p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ag(t.width,t.height,t.widthSegments,t.heightSegments)}},Vc=class Cg extends nt{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],c=[],h=[],u=t,d=(i-t)/a,p=new R,f=new K;for(let v=0;v<=a;v++){for(let m=0;m<=r;m++){let g=n+m/r*s;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/i+1)/2,f.y=(p.y/i+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<a;v++){let m=v*(r+1);for(let g=0;g<r;g++){let _=g+m,M=_,x=_+r+1,T=_+r+2,E=_+1;o.push(M,x,E),o.push(x,T,E)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cg(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Rg=class Lg extends nt{constructor(t=new fo([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(n,3)),this.setAttribute("uv",new Ce(s,2));function c(h){let u=a.length/3,d=h.extractPoints(i),p=d.shape,f=d.holes;Wr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let _=f[m];Wr.isClockWise(_)===!0&&(f[m]=_.reverse())}let v=Wr.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let _=f[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];a.push(_.x,_.y,0),n.push(0,0,1),s.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],M=_[0]+u,x=_[1]+u,T=_[2]+u;r.push(M,x,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return N1(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new Lg(r,t.curveSegments)}};Zr=class Pg extends nt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new R,d=new R,p=[],f=[],v=[],m=[];for(let g=0;g<=r;g++){let _=[],M=g/r,x=s+M*o,T=t*Math.cos(x),E=Math.sqrt(t*t-T*T),y=0;g===0&&s===0?y=.5/i:g===r&&l===Math.PI&&(y=-.5/i);for(let S=0;S<=i;S++){let A=S/i,P=a+A*n;u.x=-E*Math.cos(P),u.y=T,u.z=E*Math.sin(P),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+y,1-M),_.push(c++)}h.push(_)}for(let g=0;g<r;g++)for(let _=0;_<i;_++){let M=h[g][_+1],x=h[g][_],T=h[g+1][_],E=h[g+1][_+1];(g!==0||s>0)&&p.push(M,x,E),(g!==r-1||l<Math.PI)&&p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pg(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ig=class Ng extends Jn{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Ng(t.radius,t.detail)}},Wc=class Ug extends nt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=new R,p=new R,f=new R;for(let v=0;v<=r;v++){let m=s+v/r*o;for(let g=0;g<=a;g++){let _=g/a*n;p.x=(t+i*Math.cos(m))*Math.cos(_),p.y=(t+i*Math.cos(m))*Math.sin(_),p.z=i*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(g/a),u.push(v/r)}}for(let v=1;v<=r;v++)for(let m=1;m<=a;m++){let g=(a+1)*v+m-1,_=(a+1)*(v-1)+m-1,M=(a+1)*(v-1)+m,x=(a+1)*v+m;l.push(g,_,x),l.push(_,M,x)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ug(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Dg=class Og extends nt{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],c=[],h=[],u=new R,d=new R,p=new R,f=new R,v=new R,m=new R,g=new R;for(let M=0;M<=r;++M){let x=M/r*n*Math.PI*2;_(x,n,s,t,p),_(x+.01,n,s,t,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let T=0;T<=a;++T){let E=T/a*Math.PI*2,y=-i*Math.cos(E),S=i*Math.sin(E);u.x=p.x+(y*g.x+S*v.x),u.y=p.y+(y*g.y+S*v.y),u.z=p.z+(y*g.z+S*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(M/r),h.push(T/a)}}for(let M=1;M<=r;M++)for(let x=1;x<=a;x++){let T=(a+1)*(M-1)+(x-1),E=(a+1)*M+(x-1),y=(a+1)*M+x,S=(a+1)*(M-1)+x;o.push(T,E,S),o.push(E,y,S)}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2));function _(M,x,T,E,y){let S=Math.cos(M),A=Math.sin(M),P=T/x*M,I=Math.cos(P);y.x=E*(2+I)*.5*S,y.y=E*(2+I)*A*.5,y.z=E*Math.sin(P)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Og(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Fg=class Bg extends nt{constructor(t=new Id(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new R,l=new R,c=new K,h=new R,u=[],d=[],p=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2));function v(){for(let M=0;M<i;M++)m(M);m(n===!1?i:0),_(),g()}function m(M){h=t.getPointAt(M/i,h);let x=s.normals[M],T=s.binormals[M];for(let E=0;E<=a;E++){let y=E/a*Math.PI*2,S=Math.sin(y),A=-Math.cos(y);l.x=A*x.x+S*T.x,l.y=A*x.y+S*T.y,l.z=A*x.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+r*l.x,o.y=h.y+r*l.y,o.z=h.z+r*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=i;M++)for(let x=1;x<=a;x++){let T=(a+1)*(M-1)+(x-1),E=(a+1)*M+(x-1),y=(a+1)*M+x,S=(a+1)*(M-1)+x;f.push(T,E,S),f.push(E,y,S)}}function _(){for(let M=0;M<=i;M++)for(let x=0;x<=a;x++)c.x=M/i,c.y=x/a,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bg(new bc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},zg=class extends nt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new R,a=new R;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let h=o[l],u=h.start,d=h.count;for(let p=u,f=Math.min(s.count,u+d);p<f;p+=3)for(let v=0;v<3;v++){let m=s.getX(p+v),g=s.getX(p+(v+1)%3);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,g),tm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let c=3*s+l,h=3*s+(l+1)%3;r.fromBufferAttribute(n,c),a.fromBufferAttribute(n,h),tm(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};im=Object.freeze({__proto__:null,BoxGeometry:Ki,CapsuleGeometry:tg,CircleGeometry:rg,ConeGeometry:Ad,CylinderGeometry:Yn,DodecahedronGeometry:lg,EdgesGeometry:hg,ExtrudeGeometry:_g,IcosahedronGeometry:Sg,LatheGeometry:wg,OctahedronGeometry:Ud,PlaneGeometry:Jr,PolyhedronGeometry:Jn,RingGeometry:Vc,ShapeGeometry:Rg,SphereGeometry:Zr,TetrahedronGeometry:Ig,TorusGeometry:Wc,TorusKnotGeometry:Dg,TubeGeometry:Fg,WireframeGeometry:zg}),kg=class extends fi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};Hg={clone:Xn,merge:Ti},D1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xn(e.uniforms),this.uniformsGroups=U1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(r.value);break;case"v2":this.uniforms[i].value=new K().fromArray(r.value);break;case"v3":this.uniforms[i].value=new R().fromArray(r.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dd=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Od=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vg=class extends Od{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Wg=class extends fi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ue(16777215),this.specular=new ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jg=class extends fi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qg=class extends fi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Xg=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fd=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bd=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},$g=class extends fi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ue(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yg=class extends Ci{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};z1=class{static convertArray(e,t){return lr(e,t)}static isTypedArray(e){return L0(e)}static hasTangents(e){return zn(e)}static getKeyframeOrder(e){return Jg(e)}static sortedArray(e,t,i){return Gu(e,t,i)}static flattenJSON(e,t,i,r){Zg(e,t,i,r)}static subclip(e,t,i,r,a=30){return F1(e,t,i,r,a)}static makeClipAdditive(e,t=0,i=e,r=30){return B1(e,t,i,r)}},Kn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kg=class extends Kn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wa,endingEnd:Wa}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case ja:a=e,s=2*t-i;break;case Zs:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ja:n=e,o=2*i-t;break;case Zs:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),f=p*p,v=f*p,m=-u*v+2*u*f-u*p,g=(1+u)*v+(-1.5-2*u)*f+(-.5+u)*p+1,_=(-1-d)*v+(1.5+d)*f+.5*p,M=d*v-d*f;for(let x=0;x!==s;++x)a[x]=m*n[c+x]+g*n[l+x]+_*n[o+x]+M*n[h+x];return a}},zd=class extends Kn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let u=0;u!==s;++u)a[u]=n[l+u]*h+n[o+u]*c;return a}},Qg=class extends Kn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ev=class extends Kn{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-t)/(r-t),f=1-p;for(let v=0;v!==s;++v)a[v]=n[l+v]*f+n[o+v]*p;return a}let u=s*2,d=e-1;for(let p=0;p!==s;++p){let f=n[l+p],v=n[o+p],m=d*u+p*2,g=h[m],_=h[m+1],M=e*u+p*2,x=c[M],T=c[M+1],E=G1(i,t,g,x,r);a[p]=tv(E,f,_,T,v)}return a}};Qi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),zn(e.settings)&&(i.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ev(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break;case Ou:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return Ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;zn(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;zn(this.settings)&&(nm(this.settings.inTangents,e),nm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ve("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ve("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&L0(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ll,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,zn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=xc;tn=class extends Qi{constructor(e,t,i){super(e,t,i)}};tn.prototype.ValueTypeName="bool";tn.prototype.ValueBufferType=Array;tn.prototype.DefaultInterpolation=Js;tn.prototype.InterpolantFactoryMethodLinear=void 0;tn.prototype.InterpolantFactoryMethodSmooth=void 0;kd=class extends Qi{constructor(e,t,i,r){super(e,t,i,r)}};kd.prototype.ValueTypeName="color";jc=class extends Qi{constructor(e,t,i,r){super(e,t,i,r)}};jc.prototype.ValueTypeName="number";iv=class extends Kn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)ni.slerpFlat(a,0,n,l-s,n,l,o);return a}},qc=class extends Qi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new iv(this.times,this.values,this.getValueSize(),e)}};qc.prototype.ValueTypeName="quaternion";qc.prototype.InterpolantFactoryMethodSmooth=void 0;rn=class extends Qi{constructor(e,t,i){super(e,t,i)}};rn.prototype.ValueTypeName="string";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=Js;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;Gd=class extends Qi{constructor(e,t,i,r){super(e,t,i,r)}};Gd.prototype.ValueTypeName="vector";oo=class{constructor(e="",t=-1,i=[],r=Ic){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(V1(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,n=i.length;a!==n;++a)t.push(Qi.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let o=[],l=[];o.push((s+a-1)%a,s,(s+1)%a),l.push(0,1,0);let c=Jg(o);o=Gu(o,1,c),l=Gu(l,1,c),!r&&o[0]===0&&(o.push(a),l.push(l[0])),n.push(new jc(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],c=l.name.match(a);if(c&&c.length>1){let h=c[1],u=r[h];u||(r[h]=u=[]),u.push(l)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Er={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(sm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!sm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};Hd=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rv=new Hd,Oi=class{constructor(e){this.manager=e!==void 0?e:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";kr={},W1=class extends Error{constructor(e,t){super(e),this.response=t}},Yr=class extends Oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Er.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(kr[e]!==void 0){kr[e].push({onLoad:t,onProgress:i,onError:r});return}kr[e]=[],kr[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=kr[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,f=0,v=new ReadableStream({start(m){g();function g(){h.read().then(({done:_,value:M})=>{if(_)m.close();else{f+=M.byteLength;let x=new ProgressEvent("progress",{lengthComputable:p,loaded:f,total:d});for(let T=0,E=c.length;T<E;T++){let y=c[T];y.onProgress&&y.onProgress(x)}m.enqueue(M),g()}},_=>{m.error(_)})}}});return new Response(v)}else throw new W1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,s));case"json":return l.json();default:if(s==="")return l.text();{let c=/charset="?([^;"\s]*)"?/i.exec(s),h=c&&c[1]?c[1].toLowerCase():void 0,u=new TextDecoder(h);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{Er.add(`file:${e}`,l);let c=kr[e];delete kr[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let c=kr[e];if(c===void 0)throw this.manager.itemError(e),l;delete kr[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},j1=class extends Oi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Yr(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):Ve(o),a.manager.itemError(e)}},i,r)}parse(e){let t=[];for(let i=0;i<e.length;i++){let r=oo.parse(e[i]);t.push(r)}return t}},q1=class extends Oi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=[],s=new Gc,o=new Yr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(a.withCredentials);let l=0;function c(h){o.load(e[h],function(u){let d=a.parse(u,!0);n[h]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(s.minFilter=Wt),s.image=n,s.format=d.format,s.needsUpdate=!0,t&&t(s))},i,r)}if(Array.isArray(e))for(let h=0,u=e.length;h<u;++h)c(h);else o.load(e,function(h){let u=a.parse(h,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){n[p]={mipmaps:[]};for(let f=0;f<u.mipmapCount;f++)n[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+f]),n[p].format=u.format,n[p].width=u.width,n[p].height=u.height}s.image=n}else s.image.width=u.width,s.image.height=u.height,s.mipmaps=u.mipmaps;u.mipmapCount===1&&(s.minFilter=Wt),s.format=u.format,s.needsUpdate=!0,t&&t(s)},i,r);return s}},Ln=new WeakMap,lo=class extends Oi{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Er.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let h=Ln.get(n);h===void 0&&(h=[],Ln.set(n,h)),h.push({onLoad:t,onError:r})}return n}let s=Qs("img");function o(){c(),t&&t(this);let h=Ln.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Ln.delete(this),a.manager.itemEnd(e)}function l(h){c(),r&&r(h),Er.remove(`image:${e}`);let u=Ln.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(h)}Ln.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Er.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},X1=class extends Oi{constructor(e){super(e)}load(e,t,i,r){let a=new po;a.colorSpace=Ii;let n=new lo(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path);let s=0;function o(l){n.load(e[l],function(c){a.images[l]=c,s++,s===6&&(a.needsUpdate=!0,t&&t(a))},void 0,r)}for(let l=0;l<e.length;++l)o(l);return a}},$1=class extends Oi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Yi,s=new Yr(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(o){let l;try{l=a.parse(o)}catch(c){r!==void 0?r(c):Ve(c);return}a._applyTexData(n,l),t&&t(n,l)},i,r),n}createDataTexture(e){let t=new Yi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Ui,e.wrapT=t.wrapT!==void 0?t.wrapT:Ui,e.magFilter=t.magFilter!==void 0?t.magFilter:Wt,e.minFilter=t.minFilter!==void 0?t.minFilter:Wt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ur),t.mipmapCount===1&&(e.minFilter=Wt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Y1=class extends Oi{constructor(e){super(e)}load(e,t,i,r){let a=new li,n=new lo(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},fa=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},av=class extends fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bu=new Xe,om=new R,lm=new R,Xc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;om.setFromMatrixPosition(e.matrixWorld),t.position.copy(om),lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Ja||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yl=new R,xl=new ni,Mr=new R,$c=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yl,xl,Mr),Mr.x===1&&Mr.y===1&&Mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,xl,Mr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(yl,xl,Mr),Mr.x===1&&Mr.y===1&&Mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,xl,Mr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},la=new R,cm=new K,hm=new K,ai=class extends $c{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jn*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){la.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(la.x,la.y).multiplyScalar(-e/la.z),la.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(la.x,la.y).multiplyScalar(-e/la.z)}getViewSize(e,t){return this.getViewBounds(e,cm,hm),t.subVectors(hm,cm)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},J1=class extends Xc{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=jn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nv=class extends fa{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new J1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Z1=class extends Xc{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}},sv=class extends fa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Z1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yc=class extends $c{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},K1=class extends Xc{constructor(){super(new Yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ov=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new K1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lv=class extends fa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},cv=class extends fa{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Vd=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new R)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.282095),t.addScaledVector(n[1],.488603*r),t.addScaledVector(n[2],.488603*a),t.addScaledVector(n[3],.488603*i),t.addScaledVector(n[4],1.092548*(i*r)),t.addScaledVector(n[5],1.092548*(r*a)),t.addScaledVector(n[6],.315392*(3*a*a-1)),t.addScaledVector(n[7],1.092548*(i*a)),t.addScaledVector(n[8],.546274*(i*i-r*r)),t}getIrradianceAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.886227),t.addScaledVector(n[1],2*.511664*r),t.addScaledVector(n[2],2*.511664*a),t.addScaledVector(n[3],2*.511664*i),t.addScaledVector(n[4],2*.429043*i*r),t.addScaledVector(n[5],2*.429043*r*a),t.addScaledVector(n[6],.743125*a*a-.247708),t.addScaledVector(n[7],2*.429043*i*a),t.addScaledVector(n[8],.429043*(i*i-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let i=e.x,r=e.y,a=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*a,t[3]=.488603*i,t[4]=1.092548*i*r,t[5]=1.092548*r*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*i*a,t[8]=.546274*(i*i-r*r)}},hv=class extends fa{constructor(e=new Vd,t=1){super(void 0,t),_i('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},um={},uv=class dv extends Oi{constructor(t){super(t),this.textures={}}load(t,i,r,a){let n=this,s=new Yr(n.manager);s.setPriority(n.priority),s.setCache(n.cache),s.setPath(n.path),s.setRequestHeader(n.requestHeader),s.setWithCredentials(n.withCredentials),s.load(t,function(o){try{i(n.parse(JSON.parse(o)))}catch(l){a?a(l):Ve(l),n.manager.itemError(t)}},r,a)}parse(t){let i=this.createMaterialFromType(t.type);return i.fromJSON(t,this.textures),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return dv.createMaterialFromType(t)}static createMaterialFromType(t){let i={ShadowMaterial:kg,SpriteMaterial:_d,RawShaderMaterial:Dd,ShaderMaterial:ui,PointsMaterial:bd,MeshPhysicalMaterial:Vg,MeshStandardMaterial:Od,MeshPhongMaterial:Wg,MeshToonMaterial:jg,MeshNormalMaterial:qg,MeshLambertMaterial:Xg,MeshDepthMaterial:Fd,MeshDistanceMaterial:Bd,MeshBasicMaterial:Rr,MeshMatcapMaterial:$g,LineDashedMaterial:Yg,LineBasicMaterial:Ci,Material:fi,...um}[t],r;return i===void 0?(_i(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),r=new fi):r=new i,r}static registerMaterial(t,i){um[t]=i}},Hu=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Jc=class extends nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pv=class extends zc{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},fv=class extends Oi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Yr(a.manager);n.setPriority(a.priority),n.setCache(a.cache),n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):Ve(o),a.manager.itemError(e)}},i,r)}parse(e){let t={},i={};function r(u,d){if(t[d]!==void 0)return t[d];let p=u.interleavedBuffers[d],f=a(u,p.buffer),v=Bn(p.type,f),m;return p.isInstancedInterleavedBuffer?m=new pv(v,p.stride,p.meshPerAttribute):m=new zc(v,p.stride),m.uuid=p.uuid,p.usage!==void 0&&m.setUsage(p.usage),t[d]=m,m}function a(u,d){if(i[d]!==void 0)return i[d];let p=u.arrayBuffers[d],f=new Uint32Array(p).buffer;return i[d]=f,f}let n=e.isInstancedBufferGeometry?new Jc:new nt;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(n.instanceCount=e.instanceCount);let s=e.data.index;if(s!==void 0){let u=Bn(s.type,s.array);n.setIndex(new Nt(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let f=r(e.data,d.data);p=new io(f,d.itemSize,d.offset,d.normalized)}else{let f=Bn(d.type,d.array);d.isInstancedBufferAttribute?p=new $r(f,d.itemSize,d.normalized,d.meshPerAttribute):p=new Nt(f,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),d.gpuType!==void 0&&(p.gpuType=d.gpuType),n.setAttribute(u,p)}let l=e.data.morphAttributes;if(l)for(let u in l){let d=l[u],p=[];for(let f=0,v=d.length;f<v;f++){let m=d[f],g;if(m.isInterleavedBufferAttribute){let _=r(e.data,m.data);g=new io(_,m.itemSize,m.offset,m.normalized)}else{let _=Bn(m.type,m.array);g=new Nt(_,m.itemSize,m.normalized)}m.name!==void 0&&(g.name=m.name),m.usage!==void 0&&g.setUsage(m.usage),m.gpuType!==void 0&&(g.gpuType=m.gpuType),p.push(g)}n.morphAttributes[u]=p}e.data.morphTargetsRelative&&(n.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let u=0,d=c.length;u!==d;++u){let p=c[u],f=p.count===null?1/0:p.count;n.addGroup(p.start,f,p.materialIndex)}let h=e.data.boundingSphere;return h!==void 0&&(n.boundingSphere=new pi().fromJSON(h)),e.name&&(n.name=e.name),e.userData&&(n.userData=e.userData),n}},wu={},Q1=class extends Oi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=this.path===""?Hu.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let s=new Yr(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){let l=null;try{l=JSON.parse(o)}catch(h){r!==void 0&&r(h),Ve("ObjectLoader: Can't parse "+e+".",h.message);return}let c=l.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),Ve("ObjectLoader: Can't load "+e);return}a.parse(l,t)},i,r)}async loadAsync(e,t){let i=this,r=this.path===""?Hu.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let a=new Yr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials);let n=await a.loadAsync(e,t),s;try{s=JSON.parse(n)}catch(l){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+l.message)}let o=s.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(s)}parse(e,t){let i=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),a=this.parseGeometries(e.geometries,r),n=this.parseImages(e.images,function(){t!==void 0&&t(l)}),s=this.parseTextures(e.textures,n),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,a,o,s,i),c=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,c),this.bindLightTargets(l),t!==void 0){let h=!1;for(let u in n)if(n[u].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=await this.parseImagesAsync(e.images),n=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,n),o=this.parseObject(e.object,r,s,n,t),l=this.parseSkeletons(e.skeletons,o);return this.bindSkeletons(o,l),this.bindLightTargets(o),o}static registerGeometry(e,t){wu[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let a=new fo().fromJSON(e[i]);t[a.uuid]=a}return t}parseSkeletons(e,t){let i={},r={};if(t.traverse(function(a){a.isBone&&(r[a.uuid]=a)}),e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=new $0().fromJSON(e[a],r);i[s.uuid]=s}return i}parseGeometries(e,t){let i={};if(e!==void 0){let r=new fv;for(let a=0,n=e.length;a<n;a++){let s,o=e[a];switch(o.type){case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(o);break;default:o.type in im?s=im[o.type].fromJSON(o,t):o.type in wu?s=wu[o.type].fromJSON(o,t):be(`ObjectLoader: Unknown geometry type "${o.type}". Use .registerGeometry() before starting the deserialization process.`)}s.uuid=o.uuid,o.name!==void 0&&(s.name=o.name),o.userData!==void 0&&(s.userData=o.userData),i[o.uuid]=s}}return i}parseMaterials(e,t){let i={},r={};if(e!==void 0){let a=new uv;a.setTextures(t);for(let n=0,s=e.length;n<s;n++){let o=e[n];i[o.uuid]===void 0&&(i[o.uuid]=a.parse(o)),r[o.uuid]=i[o.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let r=e[i],a=oo.parse(r);t[a.uuid]=a}return t}parseImages(e,t){let i=this,r={},a;function n(o){return o=i.manager.resolveURL(o),i.manager.itemStart(o),a.load(o,function(){i.manager.itemEnd(o)},void 0,function(){i.manager.itemError(o),i.manager.itemEnd(o)})}function s(o){if(typeof o=="string"){let l=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:i.resourcePath+l;return n(c)}else return o.data?{data:Bn(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new Hd(t);a=new lo(o),a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin);for(let l=0,c=e.length;l<c;l++){let h=e[l],u=h.url;if(Array.isArray(u)){let d=[];for(let p=0,f=u.length;p<f;p++){let v=u[p],m=s(v);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new Yi(m.data,m.width,m.height)))}r[h.uuid]=new wr(d)}else{let d=s(h.url);r[h.uuid]=new wr(d)}}}return r}async parseImagesAsync(e){let t=this,i={},r;async function a(n){if(typeof n=="string"){let s=n,o=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await r.loadAsync(o)}else return n.data?{data:Bn(n.type,n.data),width:n.width,height:n.height}:null}if(e!==void 0&&e.length>0){r=new lo(this.manager),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let n=0,s=e.length;n<s;n++){let o=e[n],l=o.url;if(Array.isArray(l)){let c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=await a(d);p!==null&&(p instanceof HTMLImageElement?c.push(p):c.push(new Yi(p.data,p.width,p.height)))}i[o.uuid]=new wr(c)}else{let c=await a(o.url);i[o.uuid]=new wr(c)}}}return i}parseTextures(e,t){function i(a,n){return typeof a=="number"?a:(be("ObjectLoader.parseTexture: Constant should be in numeric form.",a),n[a])}let r={};if(e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=e[a];s.image===void 0&&be('ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&be("ObjectLoader: Undefined image",s.image);let o=t[s.image],l=o.data,c;Array.isArray(l)?(c=new po,l.length===6&&(c.needsUpdate=!0)):(l&&l.data?c=new Yi:c=new li,l&&(c.needsUpdate=!0)),c.source=o,c.uuid=s.uuid,s.name!==void 0&&(c.name=s.name),s.mapping!==void 0&&(c.mapping=i(s.mapping,eM)),s.channel!==void 0&&(c.channel=s.channel),s.offset!==void 0&&c.offset.fromArray(s.offset),s.repeat!==void 0&&c.repeat.fromArray(s.repeat),s.center!==void 0&&c.center.fromArray(s.center),s.rotation!==void 0&&(c.rotation=s.rotation),s.wrap!==void 0&&(c.wrapS=i(s.wrap[0],dm),c.wrapT=i(s.wrap[1],dm)),s.format!==void 0&&(c.format=s.format),s.internalFormat!==void 0&&(c.internalFormat=s.internalFormat),s.type!==void 0&&(c.type=s.type),s.colorSpace!==void 0&&(c.colorSpace=s.colorSpace),s.minFilter!==void 0&&(c.minFilter=i(s.minFilter,pm)),s.magFilter!==void 0&&(c.magFilter=i(s.magFilter,pm)),s.anisotropy!==void 0&&(c.anisotropy=s.anisotropy),s.flipY!==void 0&&(c.flipY=s.flipY),s.generateMipmaps!==void 0&&(c.generateMipmaps=s.generateMipmaps),s.mipmapsAutoUpdate!==void 0&&(c.mipmapsAutoUpdate=s.mipmapsAutoUpdate),s.premultiplyAlpha!==void 0&&(c.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(c.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(c.compareFunction=s.compareFunction),s.normalized!==void 0&&(c.normalized=s.normalized),s.userData!==void 0&&(c.userData=s.userData),r[s.uuid]=c}return r}parseObject(e,t,i,r,a){let n;function s(u){return t[u]===void 0&&be("ObjectLoader: Undefined geometry",u),t[u]}function o(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,f=u.length;p<f;p++){let v=u[p];i[v]===void 0&&be("ObjectLoader: Undefined material",v),d.push(i[v])}return d}return i[u]===void 0&&be("ObjectLoader: Undefined material",u),i[u]}}function l(u){return r[u]===void 0&&be("ObjectLoader: Undefined texture",u),r[u]}let c,h;switch(e.type){case"Scene":n=new Bc,e.background!==void 0&&(Number.isInteger(e.background)?n.background=new ue(e.background):n.background=l(e.background)),e.environment!==void 0&&(n.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?n.fog=new k0(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(n.fog=new B0(e.fog.color,e.fog.density)),e.fog.name!==""&&(n.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(n.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(n.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&n.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(n.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&n.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":n=new ai(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(n.focus=e.focus),e.zoom!==void 0&&(n.zoom=e.zoom),e.filmGauge!==void 0&&(n.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(n.filmOffset=e.filmOffset),e.view!==void 0&&(n.view=Object.assign({},e.view)),n.updateProjectionMatrix();break;case"OrthographicCamera":n=new Yc(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(n.zoom=e.zoom),e.view!==void 0&&(n.view=Object.assign({},e.view)),n.updateProjectionMatrix();break;case"AmbientLight":n=new lv(e.color,e.intensity);break;case"DirectionalLight":n=new ov(e.color,e.intensity),n.target=e.target||"";break;case"PointLight":n=new sv(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":n=new cv(e.color,e.intensity,e.width,e.height);break;case"SpotLight":n=new nv(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),n.target=e.target||"",e.map!==void 0&&(n.map=l(e.map));break;case"HemisphereLight":n=new av(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new Vd().fromArray(e.sh);n=new hv(u,e.intensity);break;case"SkinnedMesh":c=s(e.geometry),h=o(e.material),n=new X0(c,h),e.bindMode!==void 0&&(n.bindMode=e.bindMode),e.bindMatrix!==void 0&&n.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(n.skeleton=e.skeleton);break;case"Mesh":c=s(e.geometry),h=o(e.material),n=new Kt(c,h);break;case"InstancedMesh":c=s(e.geometry),h=o(e.material);let d=e.count,p=e.instanceMatrix,f=e.instanceColor;n=new uo(c,h,d),n.instanceMatrix=new $r(new Float32Array(p.array),16),f!==void 0&&(n.instanceColor=new $r(new Float32Array(f.array),f.itemSize)),e.morphTexture!==void 0&&(n.morphTexture=l(e.morphTexture.uuid));break;case"BatchedMesh":c=s(e.geometry),h=o(e.material),n=new Z0(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,h),n.geometry=c,n.perObjectFrustumCulled=e.perObjectFrustumCulled,n.sortObjects=e.sortObjects,n._drawRanges=e.drawRanges,n._reservedRanges=e.reservedRanges,n._geometryInfo=e.geometryInfo.map(v=>{let m=null,g=null;return v.boundingBox!==void 0&&(m=new Mi().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(g=new pi().fromJSON(v.boundingSphere)),{...v,boundingBox:m,boundingSphere:g}}),n._instanceInfo=e.instanceInfo,n._availableInstanceIds=e.availableInstanceIds.slice().sort((v,m)=>v-m),n._availableGeometryIds=e.availableGeometryIds.slice().sort((v,m)=>v-m),n._nextIndexStart=e.nextIndexStart,n._nextVertexStart=e.nextVertexStart,n._geometryCount=e.geometryCount,n._maxInstanceCount=e.maxInstanceCount,n._maxVertexCount=e.maxVertexCount,n._maxIndexCount=e.maxIndexCount,n._geometryInitialized=e.geometryInitialized,n._matricesTexture=l(e.matricesTexture.uuid),n._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(n._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(n.boundingSphere=new pi().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(n.boundingBox=new Mi().fromJSON(e.boundingBox));break;case"LOD":n=new q0;break;case"Line":n=new pa(s(e.geometry),o(e.material));break;case"LineLoop":n=new K0(s(e.geometry),o(e.material));break;case"LineSegments":n=new Lr(s(e.geometry),o(e.material));break;case"PointCloud":case"Points":n=new kc(s(e.geometry),o(e.material));break;case"Sprite":n=new j0(o(e.material)),e.center!==void 0&&n.center.fromArray(e.center);break;case"Group":n=new Gi;break;case"Bone":n=new Md;break;default:n=new Ut}if(n.uuid=e.uuid,e.name!==void 0&&(n.name=e.name),e.pivot!==void 0&&(n.pivot=new R().fromArray(e.pivot)),e.matrix!==void 0?(n.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(n.matrixAutoUpdate=e.matrixAutoUpdate),n.matrixAutoUpdate&&(n.matrix.decompose(n.position,n.quaternion,n.scale),n.pivot!==null&&n.position.copy(n.pivot).applyMatrix4(n.matrix).sub(n.pivot))):(e.position!==void 0&&n.position.fromArray(e.position),e.rotation!==void 0&&n.rotation.fromArray(e.rotation),e.quaternion!==void 0&&n.quaternion.fromArray(e.quaternion),e.scale!==void 0&&n.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(n.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&n.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(n.castShadow=e.castShadow),e.receiveShadow!==void 0&&(n.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(n.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(n.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(n.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(n.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(n.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(n.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(n.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(n.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&n.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(n.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(n.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(n.visible=e.visible),e.frustumCulled!==void 0&&(n.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),e.static!==void 0&&(n.static=e.static),e.count!==void 0&&(n.count=e.count),e.userData!==void 0&&(n.userData=e.userData),e.layers!==void 0&&(n.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)n.add(this.parseObject(u[d],t,i,r,a))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];n.animations.push(a[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(n.autoUpdate=e.autoUpdate),e.transition!==void 0&&(n.transition=e.transition);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],f=n.getObjectByProperty("uuid",p.object);f!==void 0&&n.addLevel(f,p.distance,p.hysteresis)}}return n}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let r=t[i.skeleton];r===void 0?be("ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(r,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,r=e.getObjectByProperty("uuid",i);r!==void 0?t.target=r:t.target=new Ut}})}},eM={UVMapping:Ec,CubeReflectionMapping:hr,CubeRefractionMapping:qr,EquirectangularReflectionMapping:kn,EquirectangularRefractionMapping:Gn},dm={RepeatWrapping:qs,ClampToEdgeWrapping:Ui,MirroredRepeatWrapping:Xs},pm={NearestFilter:Ot,NearestMipmapNearestFilter:Fs,NearestMipmapLinearFilter:Hl,LinearFilter:Wt,LinearMipmapNearestFilter:id,LinearMipmapLinearFilter:ur},Eu=new WeakMap,tM=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Er.get(`image-bitmap:${e}`);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(l=>{Eu.has(n)===!0?(r&&r(Eu.get(n)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(l),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);return}let s={};s.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",s.headers=this.requestHeader,s.priority=this.priority,s.cache=this.cache,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(l){return Er.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Eu.set(o,l),Er.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Er.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Wd=class{static getContext(){return _l===void 0&&(_l=new(window.AudioContext||window.webkitAudioContext)),_l}static setContext(e){_l=e}},iM=class extends Oi{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Yr(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType("arraybuffer"),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(o){try{let l=o.slice(0),c=Wd.getContext(),h=e+"#decode";a.manager.itemStart(h),c.decodeAudioData(l,function(u){t(u),a.manager.itemEnd(h)}).catch(function(u){s(u),a.manager.itemEnd(h)})}catch(l){s(l)}},i,r);function s(o){r?r(o):Ve(o),a.manager.itemError(e)}}},fm=new Xe,mm=new Xe,Fa=new Xe,rM=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new ai,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new ai,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Fa.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Xa*t.fov*.5)/t.zoom,n,s;mm.elements[12]=-i,fm.elements[12]=i,n=-a*t.aspect+r,s=a*t.aspect+r,Fa.elements[0]=2*t.near/(s-n),Fa.elements[8]=(s+n)/(s-n),this.cameraL.projectionMatrix.copy(Fa),n=-a*t.aspect-r,s=a*t.aspect-r,Fa.elements[0]=2*t.near/(s-n),Fa.elements[8]=(s+n)/(s-n),this.cameraR.projectionMatrix.copy(Fa)}this.cameraL.matrix.copy(e.matrixWorld).multiply(mm),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(fm),this.cameraR.matrixWorldNeedsUpdate=!0}},Pn=-90,In=1,Zc=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ai(Pn,In,e,t);r.layers=this.layers,this.add(r);let a=new ai(Pn,In,e,t);a.layers=this.layers,this.add(a);let n=new ai(Pn,In,e,t);n.layers=this.layers,this.add(n);let s=new ai(Pn,In,e,t);s.layers=this.layers,this.add(s);let o=new ai(Pn,In,e,t);o.layers=this.layers,this.add(o);let l=new ai(Pn,In,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},mv=class extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gv=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=aM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Ba=new R,Tu=new ni,nM=new R,za=new R,ka=new R,sM=class extends Ut{constructor(){super(),this.type="AudioListener",this.context=Wd.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new gv}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ba,Tu,nM),za.set(0,0,-1).applyQuaternion(Tu),ka.set(0,1,0).applyQuaternion(Tu),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Ba.x,i),t.positionY.linearRampToValueAtTime(Ba.y,i),t.positionZ.linearRampToValueAtTime(Ba.z,i),t.forwardX.linearRampToValueAtTime(za.x,i),t.forwardY.linearRampToValueAtTime(za.y,i),t.forwardZ.linearRampToValueAtTime(za.z,i),t.upX.linearRampToValueAtTime(ka.x,i),t.upY.linearRampToValueAtTime(ka.y,i),t.upZ.linearRampToValueAtTime(ka.z,i)}else t.setPosition(Ba.x,Ba.y,Ba.z),t.setOrientation(za.x,za.y,za.z,ka.x,ka.y,ka.z)}},vv=class extends Ut{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){be("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(be("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(be("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Ga=new R,gm=new ni,oM=new R,Ha=new R,lM=class extends vv{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ga,gm,oM),Ha.set(0,0,1).applyQuaternion(gm);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Ga.x,i),t.positionY.linearRampToValueAtTime(Ga.y,i),t.positionZ.linearRampToValueAtTime(Ga.z,i),t.orientationX.linearRampToValueAtTime(Ha.x,i),t.orientationY.linearRampToValueAtTime(Ha.y,i),t.orientationZ.linearRampToValueAtTime(Ha.z,i)}else t.setPosition(Ga.x,Ga.y,Ga.z),t.setOrientation(Ha.x,Ha.y,Ha.z)}},cM=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},yv=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,a,n;switch(t){case"quaternion":r=this._slerp,a=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==r;++s)i[a+s]=i[s];n=t}else{n+=t;let s=t/n;this._mixBufferRegion(i,a,0,s,r)}this.cumulativeWeight=n}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let o=t*this._origIndex;this._mixBufferRegion(i,r,o,1-a,t)}n>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let o=t,l=t+t;o!==l;++o)if(i[o]!==i[o+t]){s.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,n=r;a!==n;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let n=0;n!==a;++n)e[t+n]=e[i+n]}_slerp(e,t,i,r){ni.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let n=this._workIndex*a;ni.multiplyQuaternionsFlat(e,n,e,t,e,i),ni.slerpFlat(e,t,e,t,e,n,r)}_lerp(e,t,i,r,a){let n=1-r;for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]*n+e[i+s]*r}}_lerpAdditive(e,t,i,r,a){for(let n=0;n!==a;++n){let s=t+n;e[s]=e[s]+e[i+n]*r}}},jd="\\[\\]\\.:\\/",hM=new RegExp("["+jd+"]","g"),qd="[^"+jd+"]",uM="[^"+jd.replace("\\.","")+"]",dM=/((?:WC+[\/:])*)/.source.replace("WC",qd),pM=/(WCOD+)?/.source.replace("WCOD",uM),fM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),mM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),gM=new RegExp("^"+dM+pM+fM+mM+"$"),vM=["material","materials","bones","map"],Ml=["__proto__","constructor","prototype"],yM=class{constructor(e,t,i){let r=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class On{constructor(t,i,r){this.path=i,this.parsedPath=r||On.parseTrackName(i),this.node=On.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new On.Composite(t,i,r):new On(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hM,"")}static parseTrackName(t){let i=gM.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);vM.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=On.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ml.includes(r)||Ml.includes(i.objectIndex)||Ml.includes(a)||Ml.includes(n)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=yM;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];xM=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Zi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,r=arguments.length;i!==r;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,r=this._parsedPaths,a=this._bindings,n=a.length,s,o=e.length,l=this.nCachedObjects_;for(let c=0,h=arguments.length;c!==h;++c){let u=arguments[c],d=u.uuid,p=t[d];if(p===void 0){p=o++,t[d]=p,e.push(u);for(let f=0,v=n;f!==v;++f)a[f].push(new It(u,i[f],r[f]))}else if(p<l){s=e[p];let f=--l,v=e[f];t[v.uuid]=p,e[p]=v,t[d]=f,e[f]=u;for(let m=0,g=n;m!==g;++m){let _=a[m],M=_[f],x=_[p];_[p]=M,x===void 0&&(x=new It(u,i[m],r[m])),_[f]=x}}else e[p]!==s&&Ve("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_;for(let n=0,s=arguments.length;n!==s;++n){let o=arguments[n],l=o.uuid,c=t[l];if(c!==void 0&&c>=a){let h=a++,u=e[h];t[u.uuid]=c,e[c]=u,t[l]=h,e[h]=o;for(let d=0,p=r;d!==p;++d){let f=i[d],v=f[h],m=f[c];f[c]=v,f[h]=m}}}this.nCachedObjects_=a}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_,n=e.length;for(let s=0,o=arguments.length;s!==o;++s){let l=arguments[s],c=l.uuid,h=t[c];if(h!==void 0)if(delete t[c],h<a){let u=--a,d=e[u],p=--n,f=e[p];h!==u&&(t[d.uuid]=h),e[h]=d,u!==p&&(t[f.uuid]=u),e[u]=f,e.pop();for(let v=0,m=r;v!==m;++v){let g=i[v],_=g[u],M=g[p];g[h]=_,g[u]=M,g.pop()}}else{let u=--n,d=e[u];h!==u&&(t[d.uuid]=h),e[h]=d,e.pop();for(let p=0,f=r;p!==f;++p){let v=i[p];v[h]=v[u],v.pop()}}}this.nCachedObjects_=a}subscribe_(e,t){let i=this._bindingsIndicesByPath,r=i[e],a=this._bindings;if(r!==void 0)return a[r];let n=this._paths,s=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,h=new Array(l);r=a.length,i[e]=r,n.push(e),s.push(t),a.push(h);for(let u=c,d=o.length;u!==d;++u){let p=o[u];h[u]=new It(p,e,t)}return h}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let r=this._paths,a=this._parsedPaths,n=this._bindings,s=n.length-1,o=n[s],l=r[s];t[l]=i,n[i]=o,n.pop(),a[i]=a[s],a.pop(),r[i]=r[s],r.pop()}}},xv=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,n=a.length,s=new Array(n),o={endingStart:Wa,endingEnd:Wa};for(let l=0;l!==n;++l){let c=a[l].createInterpolant(null);s[l]=c,c.settings=o}this._interpolantSettings=o,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=x0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let r=this._clip.duration,a=e._clip.duration,n=a/r,s=r/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,n,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=r._lendControlInterpolant(),this._timeScaleInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,o[1]=a+i,l[0]=e/n,l[1]=t/n,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let a=this._startTime;if(a!==null){let o=(e-a)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let n=this._updateTime(t),s=this._updateWeight(e);if(s>0){let o=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case cd:for(let c=0,h=o.length;c!==h;++c)o[c].evaluate(n),l[c].accumulateAdditive(s);break;case Ic:default:for(let c=0,h=o.length;c!==h;++c)o[c].evaluate(n),l[c].accumulate(r,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,n=i===_0;if(e===0)return a===-1?r:n&&(a&1)===1?t-r:r;if(i===y0){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),r>=t||r<0){let s=Math.floor(r/t);r-=t*s,a+=Math.abs(s);let o=this.repetitions-a;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let l=e<0;this._setEndings(l,!l,n)}else this._setEndings(!1,!1,n);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this._loopCount=a,this.time=r;if(n&&(a&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings,a=r.endingStart,n=r.endingEnd;if(i?(r.endingStart=ja,r.endingEnd=ja):(e?r.endingStart=this.zeroSlopeAtStart?ja:Wa:r.endingStart=Zs,t?r.endingEnd=this.zeroSlopeAtEnd?ja:Wa:r.endingEnd=Zs),r.endingStart!==a||r.endingEnd!==n){let s=this._interpolants;for(let o=0,l=s.length;o!==l;++o)s[o]._cachedIndex=0}}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,n=this._weightInterpolant;n===null&&(n=r._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,o=n.sampleValues;return s[0]=a,o[0]=t,s[1]=a+e,o[1]=i,this}},_M=new Float32Array(1),MM=class extends pr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,n=e._propertyBindings,s=e._interpolants,o=i.uuid,l=this._bindingsByRootAndName,c=l.get(o);c===void 0&&(c=new Map,l.set(o,c));for(let h=0;h!==a;++h){let u=r[h],d=u.name,p=c.get(d);if(p!==void 0)++p.referenceCount,n[h]=p;else{if(p=n[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,o,d));continue}let f=t&&t._propertyBindings[h].binding.parsedPath;p=new yv(It.create(i,d,f),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),n[h]=p}s[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip.get(r);this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,n=a.get(t);if(n===void 0)n={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,a.set(t,n);else{let s=n.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=r.length,r.push(e),n.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,n=this._actionsByClip,s=n.get(a),o=s.knownActions,l=o[o.length-1],c=e._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),e._byClipCacheIndex=null;let h=s.actionByRoot,u=(e._localRoot||this._root).uuid;h.delete(u),o.length===0&&n.delete(a),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,n=r.get(t);n===void 0&&(n=new Map,r.set(t,n)),n.set(i,e),e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,n=this._bindingsByRootAndName,s=n.get(r),o=t[t.length-1],l=e._cacheIndex;o._cacheIndex=l,t[l]=o,t.pop(),s.delete(a),s.size===0&&n.delete(r)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new zd(new Float32Array(2),new Float32Array(2),1,_M),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,n=typeof e=="string"?oo.findByName(r,e):e,s=n!==null?n.uuid:e,o=this._actionsByClip.get(s),l=null;if(i===void 0&&(n!==null?i=n.blendMode:i=Ic),o!==void 0){let h=o.actionByRoot.get(a);if(h!==void 0&&h.blendMode===i)return h;l=o.knownActions[0],n===null&&(n=l._clip)}if(n===null)return null;let c=new xv(this,n,t,i);return this._bindAction(c,l),this._addInactiveAction(c,s,a),c}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?oo.findByName(i,e):e,n=a?a.uuid:e,s=this._actionsByClip.get(n);return s!==void 0&&s.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),n=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(r,e,a,n);let s=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)s[l].apply(n);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r.get(i);if(a!==void 0){let n=a.knownActions;for(let s=0,o=n.length;s!==o;++s){let l=n[s];this._deactivateAction(l);let c=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=c,t[c]=h,t.pop(),this._removeInactiveBindingsForAction(l)}r.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let n of i.values()){let s=n.actionByRoot.get(t);s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let r=this._bindingsByRootAndName,a=r.get(t);if(a!==void 0)for(let n of a.values())n.restoreOriginalState(),this._removeInactiveBinding(n)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},SM=class extends vd{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=i;for(let a=0;a<this.textures.length;a++){let n=new Oc(null,e,t,i);n.isRenderTargetTexture=!0,n.renderTarget=this,this.textures[a]=n}this._setTextureOptions(r)}},bM=class _v{constructor(t){this.value=t}clone(){return new _v(this.value.clone===void 0?this.value:this.value.clone())}},wM=0,EM=class extends pr{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:wM++}),this.name="",this.usage=Nc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,r=t.length;i<r;i++){let a=t[i];Array.isArray(a)?this.uniforms.push(a.map(n=>n.clone())):this.uniforms.push(a.clone())}return this}clone(){return new this.constructor().copy(this)}},TM=class{constructor(e,t,i,r,a,n=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=r,this.count=a,this.normalized=n,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},vm=new Xe,AM=class{constructor(e,t,i=0,r=1/0){this.ray=new $n(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vm),this}intersectObject(e,t=!0,i=[]){return Vu(e,this,i,t),i.sort(ym),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Vu(e[r],this,i,t);return i.sort(ym),i}};CM=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,be("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},RM=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},LM=class{constructor(e=1,t=0,i=0){this.radius=e,this.theta=t,this.y=i}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},PM=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},xm=new K,Mv=class{constructor(e=new K(1/0,1/0),t=new K(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_m=new R,Sl=new R,Nn=new R,Un=new R,Au=new R,IM=new R,NM=new R,UM=class{constructor(e=new R,t=new R){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_m.subVectors(e,this.start),Sl.subVectors(this.end,this.start);let i=Sl.dot(Sl);if(i===0)return 0;let r=Sl.dot(_m)/i;return t&&(r=Qe(r,0,1)),r}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=IM,i=NM){let r=10000000000000001e-32,a,n,s=this.start,o=e.start,l=this.end,c=e.end;Nn.subVectors(l,s),Un.subVectors(c,o),Au.subVectors(s,o);let h=Nn.dot(Nn),u=Un.dot(Un),d=Un.dot(Au);if(h<=r&&u<=r)return t.copy(s),i.copy(o),t.distanceToSquared(i);if(h<=r)a=0,n=d/u,n=Qe(n,0,1);else{let p=Nn.dot(Au);if(u<=r)n=0,a=Qe(-p/h,0,1);else{let f=Nn.dot(Un),v=h*u-f*f;v!==0?a=Qe((f*d-p*u)/v,0,1):a=0,n=(f*a+d)/u,n<0?(n=0,a=Qe(-p/h,0,1)):n>1&&(n=1,a=Qe((f-p)/h,0,1))}}return t.copy(s).addScaledVector(Nn,a),i.copy(o).addScaledVector(Un,n),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Mm=new R,DM=class extends Ut{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new nt,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let n=0,s=1,o=32;n<o;n++,s++){let l=n/o*Math.PI*2,c=s/o*Math.PI*2;r.push(Math.cos(l),Math.sin(l),1,Math.cos(c),Math.sin(c),1)}i.setAttribute("position",new Ce(r,3));let a=new Ci({fog:!1,toneMapped:!1});this.cone=new Lr(i,a),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Mm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Mm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ca=new R,bl=new Xe,Cu=new Xe,OM=class extends Lr{constructor(e){let t=Sv(e),i=new nt,r=[],a=[];for(let l=0;l<t.length;l++){let c=t[l];c.parent&&c.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),a.push(0,0,0),a.push(0,0,0))}i.setAttribute("position",new Ce(r,3)),i.setAttribute("color",new Ce(a,3));let n=new Ci({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,n),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let s=new ue(255),o=new ue(65280);this.setColors(s,o)}updateMatrixWorld(e){let t=this.bones,i=this.geometry,r=i.getAttribute("position");Cu.copy(this.root.matrixWorld).invert();for(let a=0,n=0;a<t.length;a++){let s=t[a];s.parent&&s.parent.isBone&&(bl.multiplyMatrices(Cu,s.matrixWorld),ca.setFromMatrixPosition(bl),r.setXYZ(n,ca.x,ca.y,ca.z),bl.multiplyMatrices(Cu,s.parent.matrixWorld),ca.setFromMatrixPosition(bl),r.setXYZ(n+1,ca.x,ca.y,ca.z),n+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};FM=class extends Kt{constructor(e,t,i){let r=new Zr(t,4,2),a=new Rr({wireframe:!0,fog:!1,toneMapped:!1});super(r,a),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},BM=new R,Sm=new ue,bm=new ue,zM=class extends Ut{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let r=new Ud(t);r.rotateY(Math.PI*.5),this.material=new Rr({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let a=r.getAttribute("position"),n=new Float32Array(a.count*3);r.setAttribute("color",new Nt(n,3)),this.add(new Kt(r,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Sm.copy(this.light.color),bm.copy(this.light.groundColor);for(let i=0,r=t.count;i<r;i++){let a=i<r/2?Sm:bm;t.setXYZ(i,a.r,a.g,a.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(BM.setFromMatrixPosition(this.light.matrixWorld).negate())}},kM=class extends Lr{constructor(e=10,t=10,i=4473924,r=8947848){i=new ue(i),r=new ue(r);let a=t/2,n=e/t,s=e/2,o=[],l=[];for(let u=0,d=0,p=-s;u<=t;u++,p+=n){o.push(-s,0,p,s,0,p),o.push(p,0,-s,p,0,s);let f=u===a?i:r;f.toArray(l,d),d+=3,f.toArray(l,d),d+=3,f.toArray(l,d),d+=3,f.toArray(l,d),d+=3}let c=new nt;c.setAttribute("position",new Ce(o,3)),c.setAttribute("color",new Ce(l,3));let h=new Ci({vertexColors:!0,toneMapped:!1});super(c,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},GM=class extends Lr{constructor(e=10,t=16,i=8,r=64,a=4473924,n=8947848){a=new ue(a),n=new ue(n);let s=[],o=[];if(t>1)for(let h=0;h<t;h++){let u=h/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;s.push(0,0,0),s.push(d,0,p);let f=h&1?a:n;o.push(f.r,f.g,f.b),o.push(f.r,f.g,f.b)}for(let h=0;h<i;h++){let u=h&1?a:n,d=e-e/i*h;for(let p=0;p<r;p++){let f=p/r*(Math.PI*2),v=Math.sin(f)*d,m=Math.cos(f)*d;s.push(v,0,m),o.push(u.r,u.g,u.b),f=(p+1)/r*(Math.PI*2),v=Math.sin(f)*d,m=Math.cos(f)*d,s.push(v,0,m),o.push(u.r,u.g,u.b)}}let l=new nt;l.setAttribute("position",new Ce(s,3)),l.setAttribute("color",new Ce(o,3));let c=new Ci({vertexColors:!0,toneMapped:!1});super(l,c),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},wm=new R,wl=new R,Em=new R,HM=class extends Ut{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new nt;r.setAttribute("position",new Ce([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let a=new Ci({fog:!1,toneMapped:!1});this.lightPlane=new pa(r,a),this.add(this.lightPlane),r=new nt,r.setAttribute("position",new Ce([0,0,0,0,0,1],3)),this.targetLine=new pa(r,a),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),wm.setFromMatrixPosition(this.light.matrixWorld),wl.setFromMatrixPosition(this.light.target.matrixWorld),Em.subVectors(wl,wm),this.lightPlane.lookAt(wl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(wl),this.targetLine.scale.z=Em.length()}},El=new R,$t=new $c,VM=class extends Lr{constructor(e){let t=new nt,i=new Ci({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],a=[],n={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(p,f){o(p),o(f)}function o(p){r.push(0,0,0),a.push(0,0,0),n[p]===void 0&&(n[p]=[]),n[p].push(r.length/3-1)}t.setAttribute("position",new Ce(r,3)),t.setAttribute("color",new Ce(a,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=n,this.update();let l=new ue(16755200),c=new ue(16711680),h=new ue(43775),u=new ue(16777215),d=new ue(3355443);this.setColors(l,c,h,u,d)}setColors(e,t,i,r,a){let n=this.geometry.getAttribute("color");return n.setXYZ(0,e.r,e.g,e.b),n.setXYZ(1,e.r,e.g,e.b),n.setXYZ(2,e.r,e.g,e.b),n.setXYZ(3,e.r,e.g,e.b),n.setXYZ(4,e.r,e.g,e.b),n.setXYZ(5,e.r,e.g,e.b),n.setXYZ(6,e.r,e.g,e.b),n.setXYZ(7,e.r,e.g,e.b),n.setXYZ(8,e.r,e.g,e.b),n.setXYZ(9,e.r,e.g,e.b),n.setXYZ(10,e.r,e.g,e.b),n.setXYZ(11,e.r,e.g,e.b),n.setXYZ(12,e.r,e.g,e.b),n.setXYZ(13,e.r,e.g,e.b),n.setXYZ(14,e.r,e.g,e.b),n.setXYZ(15,e.r,e.g,e.b),n.setXYZ(16,e.r,e.g,e.b),n.setXYZ(17,e.r,e.g,e.b),n.setXYZ(18,e.r,e.g,e.b),n.setXYZ(19,e.r,e.g,e.b),n.setXYZ(20,e.r,e.g,e.b),n.setXYZ(21,e.r,e.g,e.b),n.setXYZ(22,e.r,e.g,e.b),n.setXYZ(23,e.r,e.g,e.b),n.setXYZ(24,t.r,t.g,t.b),n.setXYZ(25,t.r,t.g,t.b),n.setXYZ(26,t.r,t.g,t.b),n.setXYZ(27,t.r,t.g,t.b),n.setXYZ(28,t.r,t.g,t.b),n.setXYZ(29,t.r,t.g,t.b),n.setXYZ(30,t.r,t.g,t.b),n.setXYZ(31,t.r,t.g,t.b),n.setXYZ(32,i.r,i.g,i.b),n.setXYZ(33,i.r,i.g,i.b),n.setXYZ(34,i.r,i.g,i.b),n.setXYZ(35,i.r,i.g,i.b),n.setXYZ(36,i.r,i.g,i.b),n.setXYZ(37,i.r,i.g,i.b),n.setXYZ(38,r.r,r.g,r.b),n.setXYZ(39,r.r,r.g,r.b),n.setXYZ(40,a.r,a.g,a.b),n.setXYZ(41,a.r,a.g,a.b),n.setXYZ(42,a.r,a.g,a.b),n.setXYZ(43,a.r,a.g,a.b),n.setXYZ(44,a.r,a.g,a.b),n.setXYZ(45,a.r,a.g,a.b),n.setXYZ(46,a.r,a.g,a.b),n.setXYZ(47,a.r,a.g,a.b),n.setXYZ(48,a.r,a.g,a.b),n.setXYZ(49,a.r,a.g,a.b),n.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,i=1,r=1,a,n;if($t.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)a=1,n=0;else if(this.camera.coordinateSystem===ki)a=-1,n=1;else if(this.camera.coordinateSystem===Ja)a=0,n=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Zt("c",t,e,$t,0,0,a),Zt("t",t,e,$t,0,0,n),Zt("n1",t,e,$t,-i,-r,a),Zt("n2",t,e,$t,i,-r,a),Zt("n3",t,e,$t,-i,r,a),Zt("n4",t,e,$t,i,r,a),Zt("f1",t,e,$t,-i,-r,n),Zt("f2",t,e,$t,i,-r,n),Zt("f3",t,e,$t,-i,r,n),Zt("f4",t,e,$t,i,r,n),Zt("u1",t,e,$t,i*.7,r*1.1,a),Zt("u2",t,e,$t,-i*.7,r*1.1,a),Zt("u3",t,e,$t,0,r*2,a),Zt("cf1",t,e,$t,-i,0,n),Zt("cf2",t,e,$t,i,0,n),Zt("cf3",t,e,$t,0,-r,n),Zt("cf4",t,e,$t,0,r,n),Zt("cn1",t,e,$t,-i,0,a),Zt("cn2",t,e,$t,i,0,a),Zt("cn3",t,e,$t,0,-r,a),Zt("cn4",t,e,$t,0,r,a),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};Tl=new Mi,WM=class extends Lr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),a=new nt;a.setIndex(new Nt(i,1)),a.setAttribute("position",new Nt(r,3)),super(a,new Ci({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Tl.setFromObject(this.object),Tl.isEmpty())return;let e=Tl.min,t=Tl.max,i=this.geometry.attributes.position,r=i.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},jM=class extends Lr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],a=new nt;a.setIndex(new Nt(i,1)),a.setAttribute("position",new Ce(r,3)),super(a,new Ci({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},qM=class extends pa{constructor(e,t=1,i=16776960){let r=i,a=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],n=new nt;n.setAttribute("position",new Ce(a,3)),n.computeBoundingSphere(),super(n,new Ci({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new nt;o.setAttribute("position",new Ce(s,3)),o.computeBoundingSphere(),this.add(new Kt(o,new Rr({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Tm=new R,XM=class extends Ut{constructor(e=new R(0,0,1),t=new R(0,0,0),i=1,r=16776960,a=i*.2,n=a*.2){super(),this.type="ArrowHelper",Al===void 0&&(Al=new nt,Al.setAttribute("position",new Ce([0,0,0,0,1,0],3)),Ru=new Ad(.5,1,5,1),Ru.translate(0,-.5,0)),this.position.copy(t),this.line=new pa(Al,new Ci({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Kt(Ru,new Rr({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,n)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Tm.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Tm,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},$M=class extends Lr{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new nt;r.setAttribute("position",new Ce(t,3)),r.setAttribute("color",new Ce(i,3));let a=new Ci({vertexColors:!0,toneMapped:!1});super(r,a),this.type="AxesHelper"}setColors(e,t,i){let r=new ue,a=this.geometry.attributes.color.array;return r.set(e),r.toArray(a,0),r.toArray(a,3),r.set(t),r.toArray(a,6),r.toArray(a,9),r.set(i),r.toArray(a,12),r.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},YM=class{constructor(){this.type="ShapePath",this.color=new ue,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ro,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(o,l){let c=!1,h=l.length;for(let u=0,d=h-1;u<h;d=u++){let p=l[u],f=l[d];p.y>o.y!=f.y>o.y&&o.x<(f.x-p.x)*(o.y-p.y)/(f.y-p.y)+p.x&&(c=!c)}return c}function t(o,l){let c=l.getCenter(new K);if(e(c,o))return c;let h=c.y,u=[],d=o.length;for(let p=0;p<d;p++){let f=o[p],v=o[(p+1)%d];if(f.y>h!=v.y>h){let m=f.x+(h-f.y)*(v.x-f.x)/(v.y-f.y);u.push(m)}}return u.length>1&&(u.sort((p,f)=>p-f),c.x=(u[0]+u[1])/2),c}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(be('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let r=i==="nonzero"?(o=>o!==0):(o=>(o&1)!==0),a=[];for(let o of this.subPaths){let l=o.getPoints();if(l.length<3)continue;let c=Wr.area(l);if(c===0)continue;let h=new Mv;for(let u=0;u<l.length;u++)h.expandByPoint(l[u]);a.push({subPath:o,points:l,boundingBox:h,interiorPoint:t(l,h),absArea:Math.abs(c),winding:c<0?-1:1,container:null,exclude:!1,role:null})}a.sort((o,l)=>l.absArea-o.absArea);for(let o=0;o<a.length;o++){let l=a[o],c=0;for(let h=o-1;h>=0;h--){let u=a[h];if(u.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,u.points)){l.container=u.exclude?u.container:u,c=u.winding,l.winding+=c;break}}r(l.winding)===r(c)&&(l.exclude=!0)}for(let o of a)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let n=[],s=new Map;for(let o of a){if(o.exclude||o.role!=="outer")continue;let l=new fo;l.curves=o.subPath.curves,n.push(l),s.set(o,l)}for(let o of a){if(o.exclude||o.role!=="hole")continue;let l=s.get(o.container);if(!l)continue;let c=new ro;c.curves=o.subPath.curves,l.holes.push(c)}return n}},JM=class extends pr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Vr=ZM();eS=class{static toHalfFloat(e){return KM(e)}static fromHalfFloat(e){return QM(e)}};nS=class{static contain(e,t){return tS(e,t)}static cover(e,t){return iS(e,t)}static fill(e){return rS(e)}static getByteLength(e,t,i,r){return Wu(e,t,i,r)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");oS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lS=`#ifdef USE_ALPHAHASH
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
#endif`,cS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pS=`#ifdef USE_AOMAP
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
#endif`,fS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mS=`#ifdef USE_BATCHING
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
#endif`,gS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_S=`#ifdef USE_IRIDESCENCE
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
#endif`,MS=`#ifdef USE_BUMPMAP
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
#endif`,SS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ES=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,TS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,AS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,CS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,RS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,LS=`#define PI 3.141592653589793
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
} // validated`,PS=`vec3 transformedNormal = objectNormal;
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
#endif`,IS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,US=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OS="gl_FragColor = linearToOutputTexel( gl_FragColor );",FS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BS=`#ifdef USE_ENVMAP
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
#endif`,zS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kS=`#ifdef USE_ENVMAP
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
#endif`,GS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HS=`#ifdef USE_ENVMAP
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
#endif`,VS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XS=`#ifdef USE_GRADIENTMAP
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
}`,$S=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,KS=`#ifdef USE_ANISOTROPY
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
#endif`,QS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rb=`PhysicalMaterial material;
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
#endif`,ab=`uniform sampler2D dfgLUT;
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
}`,nb=`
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gb=`#if defined( USE_POINTS_UV )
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
#endif`,vb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_b=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`#ifdef USE_MORPHTARGETS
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
#endif`,bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rb=`#ifdef USE_NORMALMAP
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
#endif`,Lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ib=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jb=`float getShadowMask() {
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
}`,qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,Jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ew=`#ifdef USE_TRANSMISSION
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
#endif`,tw=`#ifdef USE_TRANSMISSION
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
#endif`,iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ow=`uniform sampler2D t2D;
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
}`,lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cw=`uniform float backgroundBlurriness;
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
}`,hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dw=`#include <common>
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
}`,pw=`#if DEPTH_PACKING == 3200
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
}`,fw=`#define DISTANCE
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
}`,mw=`#define DISTANCE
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
}`,gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yw=`uniform float scale;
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
}`,xw=`uniform vec3 diffuse;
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
}`,_w=`#include <common>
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
}`,Mw=`uniform vec3 diffuse;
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
}`,Sw=`#define LAMBERT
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
}`,bw=`#define LAMBERT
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
}`,ww=`#define MATCAP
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
}`,Ew=`#define MATCAP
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
}`,Tw=`#define NORMAL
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
}`,Aw=`#define NORMAL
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
}`,Cw=`#define PHONG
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
}`,Rw=`#define PHONG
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
}`,Lw=`#define STANDARD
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
}`,Pw=`#define STANDARD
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
}`,Iw=`#define TOON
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
}`,Nw=`#define TOON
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
}`,Uw=`uniform float size;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Ow=`#include <common>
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
}`,Fw=`uniform vec3 color;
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
}`,Bw=`uniform float rotation;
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
}`,zw=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:oS,alphahash_pars_fragment:lS,alphamap_fragment:cS,alphamap_pars_fragment:hS,alphatest_fragment:uS,alphatest_pars_fragment:dS,aomap_fragment:pS,aomap_pars_fragment:fS,batching_pars_vertex:mS,batching_vertex:gS,begin_vertex:vS,beginnormal_vertex:yS,bsdfs:xS,iridescence_fragment:_S,bumpmap_pars_fragment:MS,clipping_planes_fragment:SS,clipping_planes_pars_fragment:bS,clipping_planes_pars_vertex:wS,clipping_planes_vertex:ES,color_fragment:TS,color_pars_fragment:AS,color_pars_vertex:CS,color_vertex:RS,common:LS,defaultnormal_vertex:PS,displacementmap_pars_vertex:IS,displacementmap_vertex:NS,emissivemap_fragment:US,emissivemap_pars_fragment:DS,colorspace_fragment:OS,colorspace_pars_fragment:FS,envmap_fragment:BS,envmap_common_pars_fragment:zS,envmap_pars_fragment:kS,envmap_pars_vertex:GS,envmap_physical_pars_fragment:KS,envmap_vertex:HS,fog_vertex:VS,fog_pars_vertex:WS,fog_fragment:jS,fog_pars_fragment:qS,gradientmap_pars_fragment:XS,lightmap_pars_fragment:$S,lights_lambert_fragment:YS,lights_lambert_pars_fragment:JS,lights_pars_begin:ZS,lights_toon_fragment:QS,lights_toon_pars_fragment:eb,lights_phong_fragment:tb,lights_phong_pars_fragment:ib,lights_physical_fragment:rb,lights_physical_pars_fragment:ab,lights_fragment_begin:nb,lights_fragment_maps:sb,lights_fragment_end:ob,lightprobes_pars_fragment:lb,logdepthbuf_fragment:cb,logdepthbuf_pars_fragment:hb,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:db,map_fragment:pb,map_pars_fragment:fb,map_particle_fragment:mb,map_particle_pars_fragment:gb,metalnessmap_fragment:vb,metalnessmap_pars_fragment:yb,morphinstance_vertex:xb,morphcolor_vertex:_b,morphnormal_vertex:Mb,morphtarget_pars_vertex:Sb,morphtarget_vertex:bb,normal_fragment_begin:wb,normal_fragment_maps:Eb,normal_pars_fragment:Tb,normal_pars_vertex:Ab,normal_vertex:Cb,normalmap_pars_fragment:Rb,clearcoat_normal_fragment_begin:Lb,clearcoat_normal_fragment_maps:Pb,clearcoat_pars_fragment:Ib,iridescence_pars_fragment:Nb,opaque_fragment:Ub,packing:Db,premultiplied_alpha_fragment:Ob,project_vertex:Fb,dithering_fragment:Bb,dithering_pars_fragment:zb,roughnessmap_fragment:kb,roughnessmap_pars_fragment:Gb,shadowmap_pars_fragment:Hb,shadowmap_pars_vertex:Vb,shadowmap_vertex:Wb,shadowmask_pars_fragment:jb,skinbase_vertex:qb,skinning_pars_vertex:Xb,skinning_vertex:$b,skinnormal_vertex:Yb,specularmap_fragment:Jb,specularmap_pars_fragment:Zb,tonemapping_fragment:Kb,tonemapping_pars_fragment:Qb,transmission_fragment:ew,transmission_pars_fragment:tw,uv_pars_fragment:iw,uv_pars_vertex:rw,uv_vertex:aw,worldpos_vertex:nw,background_vert:sw,background_frag:ow,backgroundCube_vert:lw,backgroundCube_frag:cw,cube_vert:hw,cube_frag:uw,depth_vert:dw,depth_frag:pw,distance_vert:fw,distance_frag:mw,equirect_vert:gw,equirect_frag:vw,linedashed_vert:yw,linedashed_frag:xw,meshbasic_vert:_w,meshbasic_frag:Mw,meshlambert_vert:Sw,meshlambert_frag:bw,meshmatcap_vert:ww,meshmatcap_frag:Ew,meshnormal_vert:Tw,meshnormal_frag:Aw,meshphong_vert:Cw,meshphong_frag:Rw,meshphysical_vert:Lw,meshphysical_frag:Pw,meshtoon_vert:Iw,meshtoon_frag:Nw,points_vert:Uw,points_frag:Dw,shadow_vert:Ow,shadow_frag:Fw,sprite_vert:Bw,sprite_frag:zw},Kc=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new po(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),a=new ui({name:"CubemapFromEquirect",uniforms:Xn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:qa});a.uniforms.tEquirect.value=t;let n=new Kt(r,a),s=t.minFilter;return t.minFilter===ur&&(t.minFilter=Wt),new Zc(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},wv=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zc(1,10,null),this._boxMesh=new Kt(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===hr||e.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Am(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};kw=256,Rm=256,Gw=512,Hw=class{constructor(e){this._cubeMapGenerator=new wv(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(_c(6/a),16),kw),s=Math.min(2*n,Rm),o=2/s,l=2/n,c=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=wc(n,!1,!1),i.texture.minFilter=Wt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vw());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/s),u.sourceSize.value=s,u.radius.value=n>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===hr||e.mapping===qr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_c(i),Rm),Gw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Te={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},cr={basic:{uniforms:Ti([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Ti([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Ti([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Ti([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Ti([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ue(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Ti([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Ti([Te.points,Te.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Ti([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Ti([Te.common,Te.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Ti([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Ti([Te.sprite,Te.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Ti([Te.common,Te.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Ti([Te.lights,Te.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};cr.physical={uniforms:Ti([cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};Cl={r:0,b:0,g:0},Ww=new Xe,Ev=new lt;Ev.set(-1,0,0,0,1,0,0,0,1);Lm=256,Jw=3,Zw=20,Tv=256,Av=16,Kw=3,Qw=new R,eE=new ue,ju=class Cv{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wv(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=Qw}=n,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);i>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(eE));let m=new Zc(r,a,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=v,i>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Lm,_c(t))}_fromTexture(t,i){t.mapping===hr||t.mapping===qr?this._setSize(t.image.length===0?Lm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=wc(t,!1,!1),r=Math.log2(t)-Jw;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=wc(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tE(),this._integrationMaterial=iE());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Av);for(let s=0;s<=r;s++){let o=Cv.lodToRoughness(s,r);if(s>r-Kw)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Tv*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=rE());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};uE={[Yu]:"LINEAR_TONE_MAPPING",[Ju]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Ku]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[td]:"NEUTRAL_TONE_MAPPING",[Qu]:"CUSTOM_TONE_MAPPING"};Rv=new li,Lv=new Ka(1,1),Pv=new Ed(1),Iv=new Dc,Nv=new Oc,Uv=new po,Pm=[],Im=[],Nm=new Float32Array(16),Um=new Float32Array(9),Dm=new Float32Array(4);QE=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=IE(t.type)}},eT=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=KE(t.type)}},tT=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;Ul=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);iT(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};rT=37297,aT=0;Bm=new lt;lT={[Yu]:"Linear",[Ju]:"Reinhard",[Zu]:"Cineon",[Ku]:"ACESFilmic",[ed]:"AgX",[td]:"Neutral",[Qu]:"Custom"};Rl=new R;fT=/^[ \t]*#include +<([\w\d./]+)>/gm;gT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;yT={[Os]:"SHADOWMAP_TYPE_PCF",[Fn]:"SHADOWMAP_TYPE_VSM"};_T={[qr]:"ENVMAP_MODE_REFRACTION"};ST={[co]:"ENVMAP_BLENDING_MULTIPLY",[m0]:"ENVMAP_BLENDING_MIX",[g0]:"ENVMAP_BLENDING_ADD"};ET=0,TT=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new AT(e),t.set(e,i)),i}},AT=class{constructor(e){this.id=ET++,this.code=e,this.usedTimes=0}};DT=0;zT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kT=`uniform sampler2D shadow_pass;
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
}`,GT=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],HT=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Xm=new Xe,Ns=new R,Pu=new R;qT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XT=`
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

}`,$T=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Td(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ui({vertexShader:qT,fragmentShader:XT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new Jr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},YT=class extends pr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null,f=typeof XRWebGLBinding<"u",v=new $T,m={},g=t.getContextAttributes(),_=null,M=null,x=[],T=[],E=new K,y=null,S=null,A=new ai;A.viewport=new wt;let P=new ai;P.viewport=new wt;let I=[A,P],B=new mv,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=x[Z];return se===void 0&&(se=new Nl,x[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=x[Z];return se===void 0&&(se=new Nl,x[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=x[Z];return se===void 0&&(se=new Nl,x[Z]=se),se.getHandSpace()};function W(Z){let se=T.indexOf(Z.inputSource);if(se===-1)return;let Ae=x[se];Ae!==void 0&&(Ae.update(Z.inputSource,Z.frame,l||n),Ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function J(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",V);for(let Z=0;Z<x.length;Z++){let se=T[Z];se!==null&&(T[Z]=null,x[Z].disconnect(se))}F=null,z=null,v.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(_),d=null,u=null,h=null,r=null,M=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),S!==null){let Z=S.camera;Z.fov=S.fov,Z.zoom=S.zoom,Z.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){s=Z,i.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&f&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",J),r.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Ae=null,je=null;g.depth&&(je=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=g.stencil?br:Cr,Ae=g.stencil?$a:Ji);let qe={colorFormat:t.RGBA8,depthFormat:je,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(qe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Ai(u.textureWidth,u.textureHeight,{format:Di,type:Ni,depthTexture:new Ka(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ai(d.framebufferWidth,d.framebufferHeight,{format:Di,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Z){for(let se=0;se<Z.removed.length;se++){let Ae=Z.removed[se],je=T.indexOf(Ae);je>=0&&(T[je]=null,x[je].disconnect(Ae))}for(let se=0;se<Z.added.length;se++){let Ae=Z.added[se],je=T.indexOf(Ae);if(je===-1){for(let j=0;j<x.length;j++)if(j>=T.length){T.push(Ae),je=j;break}else if(T[j]===null){T[j]=Ae,je=j;break}if(je===-1)break}let qe=x[je];qe&&qe.connect(Ae)}}function ie(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let se=Z.near,Ae=Z.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(Ae=v.depthFar)),B.near=P.near=A.near=se,B.far=P.far=A.far=Ae,(F!==B.near||z!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),F=B.near,z=B.far),B.layers.mask=Z.layers.mask|6,A.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let je=Z.parent,qe=B.cameras;ie(B,je);for(let j=0;j<qe.length;j++)ie(qe[j],je);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),S===null&&Z.isPerspectiveCamera&&(S={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,B,je)};function X(Z,se,Ae){Ae===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(Ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=jn*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Z){o=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)},this.getCameraTexture=function(Z){return m[Z]};let $=null;function Ie(Z,se){if(c=se.getViewerPose(l||n),p=se,c!==null){let Ae=c.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let je=!1;Ae.length!==B.cameras.length&&(B.cameras.length=0,je=!0);for(let j=0;j<Ae.length;j++){let Ze=Ae[j],ct=null;if(d!==null)ct=d.getViewport(Ze);else{let Mt=h.getViewSubImage(u,Ze);ct=Mt.viewport,j===0&&(e.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(M))}let ze=I[j];ze===void 0&&(ze=new ai,ze.layers.enable(j),ze.viewport=new wt,I[j]=ze),ze.matrix.fromArray(Ze.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ze.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(ct.x,ct.y,ct.width,ct.height),j===0&&(B.matrix.copy(ze.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),je===!0&&B.cameras.push(ze)}let qe=r.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){h=i.getBinding();let j=h.getDepthInformation(Ae[0]);j&&j.isValid&&j.texture&&v.init(j,r.renderState)}if(qe&&qe.includes("camera-access")&&f){e.state.unbindTexture(),h=i.getBinding();for(let j=0;j<Ae.length;j++){let Ze=Ae[j].camera;if(Ze){let ct=m[Ze];ct||(ct=new Td,m[Ze]=ct);let ze=h.getCameraImage(Ze);ct.sourceTexture=ze}}}}for(let Ae=0;Ae<x.length;Ae++){let je=T[Ae],qe=x[Ae];je!==null&&qe!==void 0&&qe.update(je,se,l||n)}$&&$(Z,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let Oe=new bv;Oe.setAnimationLoop(Ie),this.setAnimationLoop=function(Z){$=Z},this.dispose=function(){}}},JT=new Xe,Ov=new lt;Ov.set(-1,0,0,0,1,0,0,0,1);QT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sr=null;Xd=class{constructor(e={}){let{canvas:t=P0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ni}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let f=d,v=new Set([Pc,Lc,ho]),m=new Set([Ni,Ji,Wn,$a,Ac,Cc]),g=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,T=null,E=[],y=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,I=null,B=null,F=null,z=null;this._outputColorSpace=Ii;let W=0,J=0,V=null,ie=-1,X=null,$=new wt,Ie=new wt,Oe=null,Z=new ue(0),se=0,Ae=t.width,je=t.height,qe=1,j=null,Ze=null,ct=new wt(0,0,Ae,je),ze=new wt(0,0,Ae,je),Mt=!1,ce=new Za,me=new Sd,he=!1,Le=!1,Ue=new Xe,Fe=new R,He=new wt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function gt(){return V===null?qe:1}let U=i;function qt(b,N){return t.getContext(b,N)}let rt,Bt,ge,Et,Je,$e,Lt,C,w,H,re,Y,_e,ye,D,ae,ve,We,L,ne,Q,fe,Ne;try{let b={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),U===null){let N="webgl2";if(U=qt(N,b),U===null)throw qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(b){throw t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),Ve("WebGLRenderer: "+b.message),b}function we(){rt=new nE(U),rt.init(),Q=new Dv(U,rt),Bt=new $w(U,rt,e,Q),ge=new WT(U,rt),Bt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),B=U.createFramebuffer(),F=U.createFramebuffer(),z=U.createFramebuffer(),Et=new lE(U),Je=new LT,$e=new jT(U,rt,ge,Je,Bt,Q,Et),Lt=new aE(A),C=new sS(U),fe=new qw(U,C),w=new sE(U,C,Et,fe),H=new hE(U,w,C,fe,Et),We=new cE(U,Bt,$e),D=new Yw(Je),re=new RT(A,Lt,rt,Bt,fe,D),Y=new ZT(A,Je),_e=new IT,ye=new BT(rt),ve=new jw(A,Lt,ge,H,p,o),ae=new VT(A,H,Bt),Ne=new KT(U,Et,Bt,ge),L=new Xw(U,rt,Et),ne=new oE(U,rt,Et),Et.programs=re.programs,A.capabilities=Bt,A.extensions=rt,A.properties=Je,A.renderLists=_e,A.shadowMap=ae,A.state=ge,A.info=Et}f!==Ni&&(S=new dE(f,t.width,t.height,s,r,a));let te=new YT(A,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return qe},this.setPixelRatio=function(b){b===void 0||b===qe||(qe=b,this.setSize(Ae,je,!1))},this.getSize=function(b){return b.set(Ae,je)},this.setSize=function(b,N,q=!0){if(te.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=b,je=N,t.width=Math.floor(b*qe),t.height=Math.floor(N*qe),q===!0&&(t.style.width=b+"px",t.style.height=N+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Ae*qe,je*qe).floor()},this.setDrawingBufferSize=function(b,N,q){Ae=b,je=N,qe=q,t.width=Math.floor(b*q),t.height=Math.floor(N*q),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(f===Ni){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy($)},this.getViewport=function(b){return b.copy(ct)},this.setViewport=function(b,N,q,k){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,N,q,k),ge.viewport($.copy(ct).multiplyScalar(gt()).round())},this.getScissor=function(b){return b.copy(ze)},this.setScissor=function(b,N,q,k){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,N,q,k),ge.scissor(Ie.copy(ze).multiplyScalar(gt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){ge.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){Ze=b},this.getClearColor=function(b){return b.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,q=!0){let k=0;if(b){let G=!1;if(V!==null){let de=V.texture.format;G=v.has(de)}if(G){let de=V.texture.type,Se=m.has(de),xe=ve.getClearColor(),pe=ve.getClearAlpha(),Ke=xe.r,st=xe.g,dt=xe.b;Se?(g[0]=Ke,g[1]=st,g[2]=dt,g[3]=pe,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ke,_[1]=st,_[2]=dt,_[3]=pe,U.clearBufferiv(U.COLOR,0,_))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),S!==null&&S.dispose(),ve.dispose(),_e.dispose(),ye.dispose(),$e.dispose(),Je.dispose(),Lt.dispose(),H.dispose(),w.dispose(),fe.dispose(),Ne.dispose(),re.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ir),te.removeEventListener("sessionend",So),Nr.stop()};function Me(b){b.preventDefault(),eo("WebGLRenderer: Context Lost."),P=!0}function ft(){eo("WebGLRenderer: Context Restored."),P=!1;let b=Et.autoReset,N=ae.enabled,q=ae.autoUpdate,k=ae.needsUpdate,G=ae.type;we(),Et.autoReset=b,ae.enabled=N,ae.autoUpdate=q,ae.needsUpdate=k,ae.type=G}function Ye(b){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Re(b){let N=b.target;N.removeEventListener("dispose",Re),ut(N)}function ut(b){vt(b),Je.remove(b)}function vt(b){let N=Je.get(b).programs;N!==void 0&&(N.forEach(function(q){re.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,q,k,G,de){N===null&&(N=et);let Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,xe=cs(b,N,q,k,G);ge.setMaterial(k,Se);let pe=q.index,Ke=1;if(k.wireframe===!0){if(pe=w.getWireframeAttribute(q),pe===void 0)return;Ke=2}let st=q.drawRange,dt=q.attributes.position,Be=st.start*Ke,yt=(st.start+st.count)*Ke;de!==null&&(Be=Math.max(Be,de.start*Ke),yt=Math.min(yt,(de.start+de.count)*Ke)),pe!==null?(Be=Math.max(Be,0),yt=Math.min(yt,pe.count)):dt!=null&&(Be=Math.max(Be,0),yt=Math.min(yt,dt.count));let zt=yt-Be;if(zt<0||zt===1/0)return;fe.setup(G,k,xe,q,pe);let At,Ct=L;if(pe!==null&&(At=C.get(pe),Ct=ne,Ct.setIndex(At)),G.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*gt()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(G.isLine){let kt=k.linewidth;kt===void 0&&(kt=1),ge.setLineWidth(kt*gt()),G.isLineSegments?Ct.setMode(U.LINES):G.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else G.isPoints?Ct.setMode(U.POINTS):G.isSprite&&Ct.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let kt=G._multiDrawStarts,ke=G._multiDrawCounts,Qt=G._multiDrawCount,ji=pe?C.get(pe).bytesPerElement:1,ti=Je.get(k).currentProgram.getUniforms();for(let Yt=0;Yt<Qt;Yt++)ti.setValue(U,"_gl_DrawID",Yt),Ct.render(kt[Yt]/ji,ke[Yt])}else if(G.isInstancedMesh)Ct.renderInstances(Be,zt,G.count);else if(q.isInstancedBufferGeometry){let kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ke=Math.min(q.instanceCount,kt);Ct.renderInstances(Be,zt,ke)}else Ct.render(Be,zt)};function ls(b,N,q,k){I!==null&&b.isNodeMaterial&&I.setObject(k,b),he===!0&&D.setState(b,q,!1),b.transparent===!0&&b.side===$i&&b.forceSinglePass===!1?(b.side=hi,b.needsUpdate=!0,tr(b,N,k),b.side=Ar,b.needsUpdate=!0,tr(b,N,k),b.side=$i):tr(b,N,k)}this.compile=function(b,N,q=null){q===null&&(q=b),I!==null&&I.renderStart(b,N,q),T=ye.get(q),T.init(N),y.push(T),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),b!==q&&b.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Le=this.localClippingEnabled,he=D.init(this.clippingPlanes,Le),he===!0&&D.setGlobalState(this.clippingPlanes,N),I!==null&&ae.render(T.state.shadowsArray,q,N);let k=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let de=G.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){let xe=de[Se];ls(xe,q,N,G),k.add(xe)}else ls(de,q,N,G),k.add(de)}),T=y.pop(),I!==null&&I.renderEnd(),k},this.compileAsync=function(b,N,q=null){let k=this.compile(b,N,q);return new Promise(G=>{function de(){if(k.forEach(function(Se){let xe=Je.get(Se).currentProgram;(xe===void 0||xe.isReady())&&k.delete(Se)}),k.size===0){G(b);return}setTimeout(de,10)}rt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let fr=null;function vh(b){fr&&fr(b)}function Ir(){Nr.stop()}function So(){Nr.start()}let Nr=new bv;Nr.setAnimationLoop(vh),typeof self<"u"&&Nr.setContext(self),this.setAnimationLoop=function(b){fr=b,te.setAnimationLoop(b),b===null?Nr.stop():Nr.start()},te.addEventListener("sessionstart",Ir),te.addEventListener("sessionend",So),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(b,N);let q=te.enabled===!0&&te.isPresenting===!0,k=S!==null&&(V===null||q)&&S.begin(A,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(N),N=te.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,N,V),T=ye.get(b,y.length),T.init(N),T.state.textureUnits=$e.getTextureUnits(),y.push(T),Ue.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?me.setFromArrayCamera(N):ce.setFromProjectionMatrix(Ue,ki,N.reversedDepth),Le=this.localClippingEnabled,he=D.init(this.clippingPlanes,Le),x=_e.get(b,E.length),x.init(),E.push(x),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let de=A.xr.getDepthSensingMesh();de!==null&&Ta(de,N,-1/0,A.sortObjects)}Ta(b,N,0,A.sortObjects),x.finish(),I!==null&&I.updateLights(T.state.lightsArray),A.sortObjects===!0&&x.sort(j,Ze),ot=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ot&&ve.addToRenderList(x,b),this.info.autoReset===!0&&this.info.reset(),he===!0&&D.beginShadows();let G=T.state.shadowsArray;if(ae.render(G,b,N),he===!0&&D.endShadows(),(k&&S.hasRenderPass())===!1){let de=x.opaque,Se=x.transmissive;if(T.setupLights(),N.isArrayCamera){let xe=N.cameras;if(Se.length>0)for(let pe=0,Ke=xe.length;pe<Ke;pe++){let st=xe[pe];hn(de,Se,b,st)}ot&&ve.render(b);for(let pe=0,Ke=xe.length;pe<Ke;pe++){let st=xe[pe];Aa(x,b,st,st.viewport)}}else Se.length>0&&hn(de,Se,b,N),ot&&ve.render(b),Aa(x,b,N)}V!==null&&J===0&&($e.updateMultisampleRenderTarget(V),$e.updateRenderTargetMipmap(V)),k&&S.end(A),b.isScene===!0&&b.onAfterRender(A,b,N),fe.resetDefaultState(),ie=-1,X=null,y.pop(),y.length>0?(T=y[y.length-1],$e.setTextureUnits(T.state.textureUnits),he===!0&&D.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,E.pop(),E.length>0?x=E[E.length-1]:x=null,I!==null&&I.renderEnd()};function Ta(b,N,q,k){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let de=N.isArrayCamera?me:ce;if(!b.frustumCulled||b.intersectsFrustum(de)){k&&He.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ue);let Se=H.update(b),xe=b.material;xe.visible&&x.push(b,Se,xe,q,He.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let de=N.isArrayCamera?me:ce;if(!b.frustumCulled||b.intersectsFrustum(de)){let Se=H.update(b),xe=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),He.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),He.copy(Se.boundingSphere.center)),He.applyMatrix4(b.matrixWorld).applyMatrix4(Ue)),Array.isArray(xe)){let pe=Se.groups;for(let Ke=0,st=pe.length;Ke<st;Ke++){let dt=pe[Ke],Be=xe[dt.materialIndex];Be&&Be.visible&&x.push(b,Se,Be,q,He.z,dt,N)}}else xe.visible&&x.push(b,Se,xe,q,He.z,null,N)}}}let G=b.children;for(let de=0,Se=G.length;de<Se;de++)Ta(G[de],N,q,k)}function Aa(b,N,q,k){let{opaque:G,transmissive:de,transparent:Se}=b;T.setupLightsView(q),he===!0&&D.setGlobalState(A.clippingPlanes,q),k&&ge.viewport($.copy(k)),G.length>0&&Si(G,N,q),de.length>0&&Si(de,N,q),Se.length>0&&Si(Se,N,q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function hn(b,N,q,k){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let dt=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Ai(1,1,{generateMipmaps:!0,type:dt?dr:Ni,minFilter:ur,samples:Math.max(4,Bt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let G=T.state.transmissionRenderTarget[k.id],de=k.viewport||$;G.setSize(de.z*A.transmissionResolutionScale,de.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),xe=A.getActiveCubeFace(),pe=A.getActiveMipmapLevel();A.setRenderTarget(G),A.getClearColor(Z),se=A.getClearAlpha(),se<1&&A.setClearColor(16777215,.5),A.clear(),ot&&ve.render(q);let Ke=A.toneMapping;A.toneMapping=Tr;let st=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),he===!0&&D.setGlobalState(A.clippingPlanes,k),Si(b,q,k),$e.updateMultisampleRenderTarget(G),$e.updateRenderTargetMipmap(G),rt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Be=0,yt=N.length;Be<yt;Be++){let zt=N[Be],{object:At,geometry:Ct,material:kt,group:ke}=zt;if(kt.side===$i&&At.layers.test(k.layers)){let Qt=kt.side;kt.side=hi,kt.needsUpdate=!0,un(At,q,k,Ct,kt,ke),kt.side=Qt,kt.needsUpdate=!0,dt=!0}}dt===!0&&($e.updateMultisampleRenderTarget(G),$e.updateRenderTargetMipmap(G))}A.setRenderTarget(Se,xe,pe),A.setClearColor(Z,se),st!==void 0&&(k.viewport=st),A.toneMapping=Ke}function Si(b,N,q){let k=N.isScene===!0?N.overrideMaterial:null;for(let G=0,de=b.length;G<de;G++){let Se=b[G],{object:xe,geometry:pe,group:Ke}=Se,st=Se.material;st.allowOverride===!0&&k!==null&&(st=k),xe.layers.test(q.layers)&&un(xe,N,q,pe,st,Ke)}}function un(b,N,q,k,G,de){I!==null&&G.isNodeMaterial&&I.setObject(b,G),b.onBeforeRender(A,N,q,k,G,de),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(A,N,q,k,b,de),G.transparent===!0&&G.side===$i&&G.forceSinglePass===!1?(G.side=hi,G.needsUpdate=!0,A.renderBufferDirect(q,N,k,G,b,de),G.side=Ar,G.needsUpdate=!0,A.renderBufferDirect(q,N,k,G,b,de),G.side=$i):A.renderBufferDirect(q,N,k,G,b,de),b.onAfterRender(A,N,q,k,G,de)}function Kr(b){let N=0;for(let q of b)q.texture!==null&&N++;return N}function tr(b,N,q){N.isScene!==!0&&(N=et);let k=Je.get(b),G=T.state.lights,de=T.state.shadowsArray,Se=G.state.version,xe=re.getParameters(b,G.state,de,N,q,T.state.lightProbeGridArray),pe=re.getProgramCacheKey(xe),Ke=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let st=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=Lt.get(b.envMap||k.environment,st),k.envMapRotation=k.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ke===void 0&&(b.addEventListener("dispose",Re),Ke=new Map,k.programs=Ke,k.programVariants=new Map);let dt=Ke.get(pe);if(dt!==void 0){if(k.currentProgram===dt&&k.lightsStateVersion===Se)return bo(b,xe),dt}else xe.uniforms=re.getUniforms(b),I!==null&&b.isNodeMaterial&&I.build(b,q,xe),b.onBeforeCompile(xe,A),dt=re.acquireProgram(xe,pe),Ke.set(pe,dt),k.uniforms=xe.uniforms;let Be=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=D.uniform),bo(b,xe),k.needsLights=ir(b),k.lightsStateVersion=Se,k.needsLights&&(Be.ambientLightColor.value=G.state.ambient,Be.sunLights.value=G.state.sun,Be.sunLightShadows.value=G.state.sunShadow,Be.directionalLights.value=G.state.directional,Be.directionalLightShadows.value=G.state.directionalShadow,Be.spotLights.value=G.state.spot,Be.spotLightShadows.value=G.state.spotShadow,Be.rectAreaLights.value=G.state.rectArea,Be.ltc_1.value=G.state.rectAreaLTC1,Be.ltc_2.value=G.state.rectAreaLTC2,Be.pointLights.value=G.state.point,Be.pointLightShadows.value=G.state.pointShadow,Be.hemisphereLights.value=G.state.hemi,Be.sunShadowMatrix.value=G.state.sunShadowMatrix,Be.sunShadowCascade.value=G.state.sunShadowCascade,Be.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Be.spotLightMatrix.value=G.state.spotLightMatrix,Be.spotLightMap.value=G.state.spotLightMap,Be.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=Kr(T.state.lightProbeGridArray),k.currentProgram=dt,k.uniformsList=null,dt}function Qr(b,N,q,k,G){let de=Je.get(b),Se=de.currentProgram.id+","+k+","+G,xe=de.programVariants.get(Se);return xe===void 0?(xe=tr(b,N,q),de.programVariants.set(Se,xe)):(de.currentProgram=xe,de.uniformsList=null,de.outputColorSpace=k,de.toneMapping=G),xe}function Ca(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Ul.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function bo(b,N){let q=Je.get(b);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function cs(b,N,q,k,G){N.isScene!==!0&&(N=et),$e.resetTextureUnits();let de=N.fog,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,xe=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:mt.workingColorSpace,pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ke=Lt.get(k.envMap||Se,pe),st=k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,dt=!!q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Be=!!q.morphAttributes.position,yt=!!q.morphAttributes.normal,zt=!!q.morphAttributes.color,At=Tr;k.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(At=A.toneMapping);let Ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,kt=Ct!==void 0?Ct.length:0,ke=Je.get(k),Qt=T.state.lights;if(he===!0&&(Le===!0||b!==X)){let St=b===X&&k.id===ie;D.setState(k,b,St)}let ji=!1,ti=!1;k.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Qt.state.version||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Ke||k.fog===!0&&ke.fog!==de||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==D.numPlanes||ke.numIntersection!==D.numIntersection)||ke.vertexAlphas!==st||ke.vertexTangents!==dt||ke.morphTargets!==Be||ke.morphNormals!==yt||ke.morphColors!==zt||ke.morphTargetsCount!==kt||ke.numLightProbeGrids!==Kr(T.state.lightProbeGridArray)?ji=!0:(ke.outputColorSpace!==xe||ke.toneMapping!==At)&&(ti=!0):(ji=!0,ke.__version=k.version);let Yt=ke.currentProgram;(ji===!0||ti===!0)&&(Yt=ti===!0?Qr(k,N,G,xe,At):tr(k,N,G),I&&k.isNodeMaterial&&I.onUpdateProgram(k,Yt,ke));let ea=!1,qi=!1,Ri=!1,xt=Yt.getUniforms(),Xt=ke.uniforms;if(ge.useProgram(Yt.program)&&(ea=!0,qi=!0,Ri=!0),k.id!==ie&&(ie=k.id,qi=!0),ea||X!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xt.setValue(U,"projectionMatrix",b.projectionMatrix),xt.setValue(U,"viewMatrix",b.matrixWorldInverse);let St=xt.map.cameraPosition;St!==void 0&&St.setValue(U,Fe.setFromMatrixPosition(b.matrixWorld)),Bt.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&xt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,qi=!0,Ri=!0)}if(ke.needsLights&&(Qt.state.sunShadowMap.length>0&&xt.setValue(U,"sunShadowMap",Qt.state.sunShadowMap,$e),Qt.state.directionalShadowMap.length>0&&xt.setValue(U,"directionalShadowMap",Qt.state.directionalShadowMap,$e),Qt.state.spotShadowMap.length>0&&xt.setValue(U,"spotShadowMap",Qt.state.spotShadowMap,$e),Qt.state.pointShadowMap.length>0&&xt.setValue(U,"pointShadowMap",Qt.state.pointShadowMap,$e)),G.isSkinnedMesh){xt.setOptional(U,G,"bindMatrix"),xt.setOptional(U,G,"bindMatrixInverse");let St=G.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),xt.setValue(U,"boneTexture",St.boneTexture,$e))}G.isBatchedMesh&&(xt.setOptional(U,G,"batchingTexture"),xt.setValue(U,"batchingTexture",G._matricesTexture,$e),xt.setOptional(U,G,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",G._indirectTexture,$e),xt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",G._colorsTexture,$e));let Li=q.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&We.update(G,q,Yt),(qi||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,xt.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Xt.envMapIntensity.value=N.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=eA()),qi){if(xt.setValue(U,"toneMappingExposure",A.toneMappingExposure),ke.needsLights&&Pt(Xt,Ri),de&&k.fog===!0&&Y.refreshFogUniforms(Xt,de),Y.refreshMaterialUniforms(Xt,k,qe,je,T.state.transmissionRenderTarget[b.id]),ke.needsLights&&ke.numLightProbeGrids>0){let St=M,Jt=0;for(let bi of T.state.lightProbeGridArray)bi.texture!==null&&(St.textures[Jt]=bi.texture,St.min[Jt]=bi.boundingBox.min,St.max[Jt]=bi.boundingBox.max,St.resolution[Jt]=bi.resolution,St.intensity[Jt]=bi.intensity,Jt++);for(let bi in St)St[bi].length=Jt;Xt.probesSH.value=St.textures,Xt.probesMin.value=St.min,Xt.probesMax.value=St.max,Xt.probesResolution.value=St.resolution,Xt.probesIntensity.value=St.intensity}Ul.upload(U,Ca(ke),Xt,$e)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ul.upload(U,Ca(ke),Xt,$e),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&xt.setValue(U,"center",G.center),xt.setValue(U,"modelViewMatrix",G.modelViewMatrix),xt.setValue(U,"normalMatrix",G.normalMatrix),xt.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let St=k.uniformsGroups;for(let Jt=0,bi=St.length;Jt<bi;Jt++){let hs=St[Jt];Ne.update(hs,Yt),Ne.bind(hs,Yt)}}return Yt}function Pt(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function ir(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,N,q){let k=Je.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Je.get(b.texture).__webglTexture=N,Je.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let q=Je.get(b);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,q=0){V=b,W=N,J=q;let k=null,G=!1,de=!1;if(b){let Se=Je.get(b);if(Se.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,Se.__webglFramebuffer),$.copy(b.viewport),Ie.copy(b.scissor),Oe=b.scissorTest,ge.viewport($),ge.scissor(Ie),ge.setScissorTest(Oe),ie=-1;return}else if(Se.__webglFramebuffer===void 0)$e.setupRenderTarget(b);else if(Se.__hasExternalTextures)$e.rebindTextures(b,Je.get(b.texture).__webglTexture,Je.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ke=b.depthTexture;if(Se.__boundDepthTexture!==Ke){if(Ke!==null&&Je.has(Ke)&&(b.width!==Ke.image.width||b.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(b)}}let xe=b.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(de=!0);let pe=Je.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(pe[N])?k=pe[N][q]:k=pe[N],G=!0):b.samples>0&&$e.useMultisampledRTT(b)===!1?k=Je.get(b).__webglMultisampledFramebuffer:Array.isArray(pe)?k=pe[q]:k=pe,$.copy(b.viewport),Ie.copy(b.scissor),Oe=b.scissorTest}else $.copy(ct).multiplyScalar(qe).round(),Ie.copy(ze).multiplyScalar(qe).round(),Oe=Mt;if(q!==0&&(k=B),ge.bindFramebuffer(U.FRAMEBUFFER,k)&&ge.drawBuffers(b,k),ge.viewport($),ge.scissor(Ie),ge.setScissorTest(Oe),G){let Se=Je.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,q)}else if(de){let Se=N;for(let xe=0;xe<b.textures.length;xe++){let pe=Je.get(b.textures[xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xe,pe.__webglTexture,q,Se)}}else if(b!==null&&q!==0){let Se=Je.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,q)}ie=-1};function wo(b){let N=Je.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Bt.textureFormatReadable(b.format),N.__typeReadable=Bt.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,q,k,G,de,Se,xe=0){if(!(b&&b.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(pe=pe[Se]),Array.isArray(pe)&&(pe=pe[0]),pe){let Ke=ge.getBoundFramebuffer(U.READ_FRAMEBUFFER);ge.bindFramebuffer(U.READ_FRAMEBUFFER,pe);try{let st=b.textures[xe],dt=st.format,Be=st.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let yt=wo(st);if(yt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-k&&q>=0&&q<=b.height-G&&U.readPixels(N,q,k,G,Q.convert(dt),Q.convert(Be),de)}finally{ge.bindFramebuffer(U.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(b,N,q,k,G,de,Se,xe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Je.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(pe=pe[Se]),Array.isArray(pe)&&(pe=pe[0]),pe)if(N>=0&&N<=b.width-k&&q>=0&&q<=b.height-G){let Ke=ge.getBoundFramebuffer(U.READ_FRAMEBUFFER);ge.bindFramebuffer(U.READ_FRAMEBUFFER,pe);let st=b.textures[xe],dt=st.format,Be=st.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let yt=wo(st);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(N,q,k,G,Q.convert(dt),Q.convert(Be),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(U.READ_FRAMEBUFFER,Ke);let At=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qx(U,At,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(zt),U.deleteSync(At),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,q=0){let k=Math.pow(2,-q),G=Math.floor(b.image.width*k),de=Math.floor(b.image.height*k),Se=N!==null?N.x:0,xe=N!==null?N.y:0;$e.setTexture2D(b,0),ge.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Se,xe,G,de),ge.unbindTexture()},this.copyTextureToTexture=function(b,N,q=null,k=null,G=0,de=0){let Se,xe,pe,Ke,st,dt,Be,yt,zt,At=b.isCompressedTexture?b.mipmaps[de]:b.image;if(q!==null)Se=q.max.x-q.min.x,xe=q.max.y-q.min.y,pe=q.isBox3?q.max.z-q.min.z:1,Ke=q.min.x,st=q.min.y,dt=q.isBox3?q.min.z:0;else{let xt=Math.pow(2,-G);Se=Math.floor(b.width*xt),xe=Math.floor(b.height*xt),b.isDataArrayTexture?pe=At.depth:b.isData3DTexture?pe=Math.floor(At.depth*xt):pe=1,Ke=0,st=0,dt=0}k!==null?(Be=k.x,yt=k.y,zt=k.z):(Be=0,yt=0,zt=0);let Ct=Q.convert(N.format),kt=Q.convert(N.type),ke;N.isData3DTexture?($e.setTexture3D(N,0),ke=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($e.setTexture2DArray(N,0),ke=U.TEXTURE_2D_ARRAY):($e.setTexture2D(N,0),ke=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Qt=ge.getParameter(U.UNPACK_ROW_LENGTH),ji=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),ti=ge.getParameter(U.UNPACK_SKIP_PIXELS),Yt=ge.getParameter(U.UNPACK_SKIP_ROWS),ea=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,At.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),ge.pixelStorei(U.UNPACK_SKIP_ROWS,st),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,dt);let qi=b.isDataArrayTexture||b.isData3DTexture,Ri=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let xt=Je.get(b),Xt=Je.get(N),Li=Je.get(xt.__renderTarget),St=Je.get(Xt.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,Li.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Jt=0;Jt<pe;Jt++)qi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.get(b).__webglTexture,G,dt+Jt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.get(N).__webglTexture,de,zt+Jt)),U.blitFramebuffer(Ke,st,Ke+Se,st+xe,Be,yt,Be+Se,yt+xe,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Je.has(b)){let xt=Je.get(b),Xt=Je.get(N);ge.bindFramebuffer(U.READ_FRAMEBUFFER,F),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let Li=0;Li<pe;Li++)qi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.__webglTexture,G,dt+Li):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,G),Ri?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.__webglTexture,de,zt+Li):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xt.__webglTexture,de),G!==0?U.blitFramebuffer(Ke,st,Ke+Se,st+xe,Be,yt,Be+Se,yt+xe,U.COLOR_BUFFER_BIT,U.NEAREST):Ri?U.copyTexSubImage3D(ke,de,Be,yt,zt+Li,Ke,st,Se,xe):U.copyTexSubImage2D(ke,de,Be,yt,Ke,st,Se,xe);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ri?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(ke,de,Be,yt,zt,Se,xe,pe,Ct,kt,At.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(ke,de,Be,yt,zt,At.width,At.height,pe,Ct,At.data):U.texSubImage3D(ke,de,Be,yt,zt,Se,xe,pe,Ct,kt,At):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Be,yt,Se,xe,Ct,kt,At.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Be,yt,At.width,At.height,Ct,At.data):U.texSubImage2D(U.TEXTURE_2D,de,Be,yt,Se,xe,Ct,kt,At);ge.pixelStorei(U.UNPACK_ROW_LENGTH,Qt),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ji),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,ti),ge.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,ea),de===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(ke),ge.unbindTexture()},this.initRenderTarget=function(b){Je.get(b).__webglFramebuffer===void 0&&$e.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$e.setTextureCube(b,0):b.isData3DTexture?$e.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$e.setTexture2DArray(b,0):$e.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){W=0,J=0,V=null,ge.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}});var ts=_t(()=>{an();mt.enabled=!1});function rA(e){if(e>=nn[0])return 0;if(e<=nn[is])return 1;let t=0,i=is;for(;i-t>1;){let a=t+i>>1;nn[a]>e?t=a:i=a}let r=(e-nn[t])/(nn[i]-nn[t]||1);return(t+r)/is}function th(){let e={};return Bv.forEach(t=>{e[t]=new ue}),zv.forEach(t=>{e[t]=0}),e}function ya(e,t,i,r){return Bv.forEach(a=>e[a].copy(t[a]).lerp(i[a],r)),zv.forEach(a=>{e[a]=t[a]+(i[a]-t[a])*r}),e}var Ge,tA,iA,$d,Yd,is,nn,aA,ga,Jd,nA,hL,uL,sA,dL,pL,ht,va,Fv,Bv,zv,kv=_t(()=>{an();ts();Ge=(e,t,i)=>new R(e,t,i),tA=[Ge(0,0,120),Ge(0,0,-100),Ge(0,0,-250),Ge(0,0,-360),Ge(8,0,-430),Ge(28,0,-500),Ge(40,0,-580),Ge(42,0,-650),Ge(38,12,-720),Ge(28,34,-790),Ge(16,45,-860),Ge(6,45,-950),Ge(0,45,-1030),Ge(0,30,-1090),Ge(0,7,-1140),Ge(0,-7,-1195),Ge(0,-14,-1250),Ge(0,-14,-1330),Ge(4,-12,-1420),Ge(2,10,-1505),Ge(0,40,-1585),Ge(-2,56,-1645),Ge(-20,66,-1720),Ge(-30,78,-1800),Ge(-12,86,-1880),Ge(12,80,-1960),Ge(14,60,-2030),Ge(6,30,-2090),Ge(0,8,-2160),Ge(0,0,-2240),Ge(0,0,-2500),Ge(0,0,-2800),Ge(0,0,-3300)],iA=new Zn(tA,!1,"centripetal"),$d=class extends Vi{getPoint(t,i=new R){return iA.getPoint(t,i),(i.z>-1135||i.z<-1660)&&(i.y=Math.max(i.y,0)),i}},Yd=new $d;Yd.arcLengthDivisions=2e3;is=3e3,nn=new Float32Array(is+1);for(let e=0;e<=is;e++)nn[e]=Yd.getPoint(e/is).z;aA=(e,t=new R)=>Yd.getPoint(rA(e),t),ga=(e,t,i=0)=>aA(e).add(Ge(0,t,i)),Jd=[[Ge(16,54,60),Ge(0,4,-170)],[Ge(10,34,-150),Ge(8,5,-330)],[Ge(8,20,-330),Ge(30,9,-480)],[Ge(10,14,-448),Ge(60,17,-556)],[Ge(26,30,-610),Ge(28,34,-800)],[Ge(56,72,-760),Ge(10,40,-960)],[Ge(52,98,-872),Ge(0,26,-1070)],[Ge(22,62,-1046),Ge(0,0,-1175)],[Ge(4,16,-1150),Ge(0,-12,-1232)],[Ge(0,-6,-1222),Ge(0,-11,-1300)],[ga(-1300,6),ga(-1385,4)],[ga(-1410,6),ga(-1500,5)],[ga(-1530,6),ga(-1610,5)],[ga(-1650,7),ga(-1740,8)],[Ge(44,114,-1762),Ge(-12,78,-1905)],[Ge(22,74,-2e3),Ge(0,20,-2160)],[Ge(4,22,-2140),Ge(0,8,-2320)],[Ge(0,8,-2212),Ge(0,7,-2500)]],nA=[0,3,6,10,14,17],hL=new Zn(Jd.map(e=>e[0]),!1,"centripetal"),uL=new Zn(Jd.map(e=>e[1]),!1,"centripetal"),sA=[-40,-505,-935,-1335,-1835,-2300],dL=sA.map((e,t)=>Jd[nA[t]][0].z-e),pL=new R,ht=e=>new ue(e),va=[{skyTop:ht("#090d26"),skyMid:ht("#1a1f48"),horizon:ht("#2b3164"),fog:ht("#1d2250"),fogNear:40,fogFar:560,ground:ht("#0f111d"),light:1,stars:.5,sun:0,storm:0,glow:ht("#3a2a55")},{skyTop:ht("#0e0a22"),skyMid:ht("#221a40"),horizon:ht("#46305a"),fog:ht("#2b2145"),fogNear:20,fogFar:380,ground:ht("#13111f"),light:1.05,stars:.6,sun:0,storm:0,glow:ht("#5a3550")},{skyTop:ht("#071029"),skyMid:ht("#142350"),horizon:ht("#2c4170"),fog:ht("#22305c"),fogNear:90,fogFar:980,ground:ht("#0d1020"),light:.95,stars:.8,sun:0,storm:0,glow:ht("#2a3b6a")},{skyTop:ht("#080605"),skyMid:ht("#140c07"),horizon:ht("#241409"),fog:ht("#1d1109"),fogNear:6,fogFar:175,ground:ht("#0c0a08"),light:.8,stars:0,sun:0,storm:0,glow:ht("#3a1e0c")},{skyTop:ht("#060a15"),skyMid:ht("#141c2e"),horizon:ht("#2d374d"),fog:ht("#28324a"),fogNear:110,fogFar:860,ground:ht("#0c0f17"),light:.9,stars:.15,sun:0,storm:1,glow:ht("#36415a")},{skyTop:ht("#26346e"),skyMid:ht("#7a5a8c"),horizon:ht("#f2a46e"),fog:ht("#c98a78"),fogNear:160,fogFar:1700,ground:ht("#2e2232"),light:.6,stars:0,sun:1,storm:0,glow:ht("#ffc690")}],Fv={skyTop:ht("#3e62ad"),skyMid:ht("#c58aa0"),horizon:ht("#ffd29a"),fog:ht("#eab394"),fogNear:200,fogFar:2200,ground:ht("#4a3440"),light:.4,stars:0,sun:1.6,storm:0,glow:ht("#ffe0b0")},Bv=["skyTop","skyMid","horizon","fog","ground","glow"],zv=["fogNear","fogFar","light","stars","sun","storm"]});function Gv(e=1){let t=e>>>0,i=()=>{t=t+1831565813>>>0;let r=t;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return{next:i,range:(r,a)=>r+(a-r)*i(),int:(r,a)=>Math.floor(r+(a-r+1)*i()),pick:r=>r[Math.floor(i()*r.length)],chance:r=>i()<r}}var Hv=_t(()=>{});function xa(e,{instanced:t=!1,own:i={},transparent:r=!1}={}){return new ui({uniforms:{...e,uTint:{value:new ue("#F5B83D")},uLit:{value:new wt(.5,1,0,1)},uOpacity:{value:1},uFill:{value:0},...i},defines:t?{MANY:1}:{},transparent:r,vertexShader:`
      ${rs}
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
      ${mo}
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
      }`})}function Zd(e,t={}){return new ui({uniforms:{...e,uLanes:{value:1},uWet:{value:.75},uHalf:{value:oA},...t},vertexShader:`
      ${rs}
      attribute float aX;
      varying vec3 vP; varying float vX, vD;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vX = aX;
        vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      ${mo}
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
      }`})}function Kd(e,{flip:t=!1,own:i={}}={}){return new ui({uniforms:{...e,uRock:{value:0},uSpan:{value:900},uShift:{value:60},...i},side:t?hi:Ar,vertexShader:`
      ${rs}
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
      ${mo}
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
      }`})}function Wv(e){return new ui({uniforms:{...e,uSand:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      ${rs}
      varying vec3 vP; varying float vD;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:`
      ${mo}
      varying vec3 vP; varying float vD; uniform float uSand;
      void main() {
        if (uSand > 0.5) { float d = noise(vP.xz * vec2(0.03, 0.05)) * 0.7 + noise(vP.xz * vec2(0.5, 0.16)) * 0.3; gl_FragColor = vec4(fogged(mix(vec3(0.3, 0.12, 0.09), vec3(0.86, 0.45, 0.24), d) * (0.5 + uHorizon * 0.6), vD), 1.0); return; }
        float r = noise(vec2(vP.x * 0.12, vP.z * 0.5 + uTime * 0.7)) * 0.6 + noise(vec2(vP.x * 0.4 - uTime * 0.4, vP.z * 1.6)) * 0.4;
        vec3 c = mix(uFog * 0.35, uHorizon * 0.7, r * 0.5);
        c += uLamp * pow(r, 9.0) * 0.6;
        float a = 0.5 + 0.42 * smoothstep(0.35, 0.65, r);
        gl_FragColor = vec4(fogged(c, vD * 0.6), a);
      }`})}function jv(e){return new ui({uniforms:{...e,uStars:{value:0}},side:hi,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }",fragmentShader:`
      ${mo}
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
      }`})}function ih(e,{smoke:t=!1,own:i={}}={}){return new ui({uniforms:{...e,...i},transparent:!0,depthWrite:!1,blending:t?ha:js,vertexShader:`
      ${rs}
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
      }`})}function rh(e,t){return new ui({uniforms:{...e,uMap:{value:t},uLitUp:{value:.85},uShow:{value:1}},transparent:!0,vertexShader:`
      ${rs}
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
        vec3 c = t.rgb * uLitUp; gl_FragColor = vec4(mix(c, uFog, smoothstep(uFogNear * 1.6, uFogFar, vD) * 0.8), t.a * uShow); }`})}function qv(e,t){return new ui({uniforms:{uA:{value:new ue(e)},uB:{value:new ue(t)}},depthWrite:!1,vertexShader:"varying vec3 vN; varying vec3 vL; void main() { vN = normal; vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uA, uB; varying vec3 vN, vL; void main() { vec3 n = normalize(vN); float l = smoothstep(-0.35, 0.9, dot(n, normalize(vec3(0.7, 0.6, 0.5)))); float band = 0.5 + 0.5 * sin(vL.y * 0.16 + sin(vL.x * 0.05) * 1.6); vec3 c = mix(uB, uA, l) * (0.82 + 0.18 * band); gl_FragColor = vec4(c * (0.12 + 0.95 * l), 1.0); }"})}var Pr,oA,Vv,rs,mo,Xv=_t(()=>{an();ts();Pr={gap:36,x:7.2,y:8.2},oA=8.4,Vv=()=>({uTime:{value:0},uCam:{value:new R},uBend:{value:new K},uFog:{value:new ue},uFogNear:{value:40},uFogFar:{value:330},uSkyTop:{value:new ue},uSkyMid:{value:new ue},uHorizon:{value:new ue},uLamp:{value:new ue("#ffd9a0")},uCar:{value:new R},uCarDir:{value:new K(0,-1)},uHead:{value:1},uTail:{value:.5},uRed:{value:new ue("#ff2a35")},uJam:{value:new wt(0,0,-9999,0)},uChase:{value:new R(0,0,0)},uFlash:{value:0},uSun:{value:0},uPx:{value:800},uGround:{value:new K},uEnd:{value:-1e7},uGap:{value:new K(1e7,1e7)}}),rs=`
uniform vec3 uCam; uniform vec2 uBend;
vec3 bend(vec3 p) { float d = max(0.0, uCam.z - p.z - 14.0); p.xy += uBend * d * d; return p; }`,mo=`
precision highp float;
uniform vec3 uCam, uFog, uSkyTop, uSkyMid, uHorizon, uLamp, uCar, uRed;
uniform vec2 uCarDir; uniform vec4 uJam; uniform vec3 uChase;
uniform float uTime, uFogNear, uFogFar, uHead, uTail, uFlash, uSun, uEnd; uniform vec2 uGround, uGap;
const float GAP = ${Pr.gap.toFixed(1)}; const float LX = ${Pr.x.toFixed(1)}; const float LY = ${Pr.y.toFixed(1)};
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
vec3 fogged(vec3 c, float d) { return mix(c, uFog, smoothstep(uFogNear, uFogFar, d)); }`});function sn(e,{around:t=28,along:i=5,caps:r=!0}={}){let a=(d,p,f)=>Object.fromEntries(Object.keys(d).map(v=>[v,d[v]+(p[v]-d[v])*f])),n=(d,p,f,v,m)=>.5*(2*p+(-d+f)*m+(2*d-5*p+4*f-v)*m*m+(-d+3*p-3*f+v)*m*m*m),s=[];for(let d=0;d<e.length-1;d++){let p=[e[Math.max(0,d-1)],e[d],e[d+1],e[Math.min(e.length-1,d+2)]];for(let f=0;f<i;f++){let v=f/i;s.push(Object.fromEntries(Object.keys(p[1]).map(m=>[m,n(p[0][m],p[1][m],p[2][m],p[3][m],v)])))}}s.push(a(e.at(-1),e.at(-1),0));let o=[],l=[],c=d=>{let p=[];for(let f=0;f<t;f++){let v=f/t*Math.PI*2+Math.PI/t,m=2/(2+(1-d.r)*7),g=Math.sign(Math.cos(v))*Math.abs(Math.cos(v))**m,M=(Math.sign(Math.sin(v))*Math.abs(Math.sin(v))**m+1)/2;p.push([g*(d.w+(d.top-d.w)*M),d.y0+(d.y1-d.y0)*M,d.z])}return p},h=s.map(c);h.forEach(d=>d.forEach(p=>o.push(...p)));for(let d=0;d<h.length-1;d++)for(let p=0;p<t;p++){let f=d*t+p,v=d*t+(p+1)%t,m=f+t,g=v+t;l.push(f,v,m,v,g,m)}if(r)for(let[d,p]of[[0,!0],[h.length-1,!1]]){let f=o.length/3,v=s[d];o.push(0,(v.y0+v.y1)/2,v.z),h[d].forEach(m=>o.push(...m));for(let m=0;m<t;m++){let g=f+1+m,_=f+1+(m+1)%t;p?l.push(f,_,g):l.push(f,g,_)}}let u=new nt;return u.setAttribute("position",new Ce(o,3)),u.setIndex(l),u.computeVertexNormals(),u}function Zv(){let e=new Fi;e.add(new Wc(.255,.092,12,30).rotateY(Math.PI/2).scale(1.35,1,1),{color:Qd,gloss:.12});let t=new Fi;t.add(vo(.215,.2),{color:jt("#3a3e4a"),gloss:.8});for(let i=0;i<5;i++)t.add(new Ki(.225,.36,.06),{color:ah,gloss:1},new Xe().makeRotationX(i/5*Math.PI));return t.add(vo(.05,.25,10),{color:ah,gloss:1}),{tyre:e.build(),rim:t.build()}}function Kv(){let e={color:ns,gloss:.62,paint:!0},t=new Fi;t.add(sn([{z:-2.08,w:.62,top:.56,y0:.36,y1:.62,r:.7},{z:-1.98,w:.8,top:.72,y0:.27,y1:.76,r:.5},{z:-1.45,w:.88,top:.8,y0:.24,y1:.89,r:.35},{z:-.7,w:.9,top:.84,y0:.24,y1:.98,r:.3},{z:.5,w:.9,top:.84,y0:.24,y1:1.02,r:.3},{z:1.4,w:.89,top:.82,y0:.26,y1:1.05,r:.32},{z:1.9,w:.84,top:.77,y0:.32,y1:1.02,r:.45},{z:2.02,w:.74,top:.68,y0:.42,y1:.95,r:.6}],{around:40,along:6}),e);let i=[{z:-.98,w:.72,top:.62,y0:.9,y1:.98,r:.4},{z:-.35,w:.79,top:.6,y0:.94,y1:1.37,r:.35},{z:.2,w:.8,top:.61,y0:.96,y1:1.46,r:.32},{z:.95,w:.79,top:.6,y0:.97,y1:1.45,r:.32},{z:1.45,w:.76,top:.57,y0:.98,y1:1.33,r:.38},{z:1.86,w:.7,top:.6,y0:.96,y1:1.02,r:.45}];t.add(sn(i,{around:32,along:5}),{color:Yv,gloss:1}),t.add(sn([{z:-.3,w:.5,top:.46,y0:1.36,y1:1.4,r:.6},{z:0,w:.63,top:.57,y0:1.39,y1:1.475,r:.5},{z:.5,w:.65,top:.58,y0:1.4,y1:1.5,r:.5},{z:1.05,w:.64,top:.57,y0:1.4,y1:1.485,r:.5},{z:1.42,w:.6,top:.55,y0:1.36,y1:1.41,r:.6}],{around:24,along:4}),e);let r=(s,o,l=.075)=>{for(let c of[-1,1]){let h=new R(s[0]*c,s[1],s[2]),u=new R(o[0]*c,o[1],o[2]),d=new Xe().lookAt(h,u,new R(0,1,0)).setPosition(h.clone().lerp(u,.5));t.add(new Ki(l,l*.8,h.distanceTo(u)),e,d)}};r([.69,.95,-.95],[.6,1.42,-.12]),r([.74,1,1.82],[.6,1.4,1.28],.12),r([.795,1,.42],[.62,1.44,.42],.06);for(let[s,,o]of ep)t.add(vo(.415,.12,30),{color:go,gloss:0},new Xe().makeTranslation(Math.sign(s)*.845,.36,o));for(let s of[-1,1])t.box(.05,.1,1.75,s*.88,.27,0,{color:as,gloss:.1}),t.add(new Zr(.12,12,8).scale(.9,.72,.6),e,new Xe().makeTranslation(s*.98,1.04,-.55)),t.box(.14,.03,.05,s*.88,1,-.55,{color:as});t.box(.012,.3,.012,.3,1.6,1.1,{color:go},[.5,0,0]);for(let s of[-1,1])t.add(sn([{z:1.86,w:.17,top:.14,y0:.74,y1:.96,r:.5},{z:2,w:.17,top:.14,y0:.75,y1:.95,r:.5},{z:2.035,w:.14,top:.11,y0:.78,y1:.92,r:.6}],{around:16,along:2}),{color:_a,light:on,gloss:.8},new Xe().makeTranslation(s*.61,0,0)),t.box(.08,.05,.03,s*.56,.71,2,{color:hA,light:cA,gloss:.6}),t.add(new Zr(.15,16,10).scale(1,.8,.5),{color:Jv,light:$v,gloss:1},new Xe().makeTranslation(s*.52,.62,-2.02));t.box(.62,.1,.06,0,.56,-2.08,{color:as,gloss:.4}),t.box(1.1,.12,.08,0,.36,-2.04,{color:as,gloss:.2}),t.box(.46,.1,.02,0,.43,-2.13,{color:jt("#e9ecf2")});for(let s of[-1,1])t.box(.16,.025,.025,s*.885,.84,.3,{color:ah,gloss:1});t.box(.9,.04,.05,0,.86,2.02,{color:_a,light:on,gloss:.8}),t.box(1.16,.035,.2,0,1.425,1.5,{...e},[-.12,0,0]),t.box(.3,.022,.02,0,1.402,1.6,{color:_a,light:on}),t.box(1.5,.12,3.6,0,.28,0,{color:go,gloss:0});let a=new Fi;a.add(sn([{z:1.84,w:.86,top:.86,y0:.27,y1:.55,r:.4},{z:2.02,w:.84,top:.84,y0:.27,y1:.55,r:.45},{z:2.12,w:.74,top:.74,y0:.31,y1:.52,r:.6}],{around:24,along:3}),{color:jt("#1b1e29"),gloss:.35});for(let s of[-1,1])a.box(.16,.04,.03,s*.62,.42,2.09,{color:_a,light:on});let n=new Fi;return n.add(new Yn(.05,.05,.5,12).rotateX(Math.PI/2),{color:ah,gloss:1}),{body:t.build(),bumper:a.build(),pipe:n.build()}}function Qv(){let e=new Fi,t={color:ns,gloss:.5,paint:!0};e.add(sn([{z:-2.15,w:.74,top:.66,y0:.32,y1:.68,r:.5},{z:-1.4,w:.9,top:.82,y0:.26,y1:.86,r:.32},{z:1.5,w:.9,top:.84,y0:.26,y1:.98,r:.32},{z:2.15,w:.8,top:.74,y0:.34,y1:.92,r:.45}],{around:18,along:2}),t),e.add(sn([{z:-.95,w:.74,top:.68,y0:.82,y1:.9,r:.4},{z:-.2,w:.78,top:.6,y0:.88,y1:1.4,r:.35},{z:.9,w:.78,top:.6,y0:.9,y1:1.4,r:.35},{z:1.7,w:.7,top:.62,y0:.9,y1:.98,r:.4}],{around:16,along:2}),{color:Yv,gloss:.9}),e.box(1.16,.07,1.3,0,1.43,.35,t);for(let i of[-1,1]){e.box(.36,.17,.08,i*.6,.77,2.1,{color:_a,light:on,gloss:.6}),e.box(.34,.14,.08,i*.56,.62,-2.12,{color:Jv,light:$v});for(let r of[-1.36,1.36])e.add(vo(.33,.22,12),{color:Qd,gloss:.1},new Xe().makeTranslation(i*.82,.33,r))}return e.box(.6,.04,.03,0,1.32,1.27,{color:_a,light:on}),e.box(.52,.12,.02,0,.55,2.17,{color:jt("#c9a93a"),gloss:.2}),e.box(1.6,.16,.12,0,.36,2.12,{color:as}),e.box(1.5,.1,3.7,0,.26,0,{color:go,gloss:0}),e.build()}function ey(){let e=new Fi,t={color:jt("#8b93a8"),gloss:.15};e.box(2.4,2.5,6.2,0,2.05,0,t);for(let i of[1,1.7,2.4,3.1])e.box(2.44,.03,6.24,0,i,0,{color:jt("#5d6478")});e.box(.05,2.3,.05,0,2.05,3.12,{color:go}),e.box(2.3,.2,.12,0,.66,3.1,{color:as}),e.box(2.2,2,1.8,0,1.6,-4.3,{color:ns,gloss:.4,paint:!0});for(let i of[-1,1]){e.box(.4,.2,.08,i*.9,.68,3.18,{color:_a,light:on}),e.box(.12,.08,.06,i*1.08,3.2,3.12,{color:_a,light:nh});for(let r of[-4.2,1.6,2.5])e.add(vo(.46,.3,14),{color:Qd},new Xe().makeTranslation(i*1.02,.46,r))}return e.build()}function ty(e){let t=new Fi,i={color:jt("#3b4056"),gloss:.08};for(let r of[-1,1]){t.box(.34,.86,e,r*8.55,.35,0,i),t.box(.1,.06,e,r*8.55,1.12,0,{color:jt("#6a7189"),gloss:.5}),t.box(.02,.045,e,r*8.37,.6,0,{color:jt("#ffb347"),light:nh});for(let a=-e/2+1.5;a<e/2;a+=3)t.box(.07,.34,.07,r*8.55,.95,a,i);t.box(.5,1.4,e,r*8.75,-.75,0,{color:jt("#262a3c"),gloss:0})}return t.build()}function iy(){let e=new Fi,t={color:jt("#4b5168"),gloss:.4};for(let i of[-1,1])e.box(.14,8.1,.14,i*8.8,4.1,0,t),e.box(1.7,.09,.1,i*8,8.25,0,t,[0,0,i*-.1]),e.box(.75,.08,.26,i*7.2,8.24,0,{color:jt("#fff0cf"),light:nh});return e.build()}function ry(e=9.1,t=9.4){let i=new Fi,r={color:jt("#646c86"),gloss:.4};for(let n of[-1,1])i.box(.34,t,.34,n*e,t/2,0,r),i.box(.7,.5,.7,n*e,.2,0,{color:jt("#3b4056")});for(let[n,s]of[[t,-.35],[t,.35],[t-1.1,-.35],[t-1.1,.35]])i.box(e*2,.13,.13,0,n,s-.6,r);let a=14;for(let n=0;n<a;n++)i.box(.08,1.45,.08,-e+(n+.5)*e*2/a,t-.55,-.6,r,[0,0,n%2?.7:-.7]);return i.build()}var lA,on,$v,cA,nh,jt,ns,go,Qd,ah,Yv,as,_a,Jv,hA,Fi,vo,ep,ay,ny,sy=_t(()=>{an();ts();lA=0,on=1,$v=2,cA=3,nh=4,jt=e=>new ue(e),ns=jt("#ffffff"),go=jt("#08090d"),Qd=jt("#101116"),ah=jt("#9aa0ad"),Yv=jt("#0c1020"),as=jt("#15171f"),_a=jt("#ff2230"),Jv=jt("#fff0d2"),hA=jt("#ff9a1f"),Fi=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[]}add(t,{color:i=ns,light:r=lA,gloss:a=.2,paint:n=!1}={},s=null){s&&t.applyMatrix4(s),t.attributes.normal||t.computeVertexNormals();let o=this.p.length/3,{position:l,normal:c}=t.attributes;for(let h=0;h<l.count;h++)this.p.push(l.getX(h),l.getY(h),l.getZ(h)),this.n.push(c.getX(h),c.getY(h),c.getZ(h)),this.c.push(i.r,i.g,i.b),this.m.push(r,a,n?1:0);if(t.index)for(let h of t.index.array)this.i.push(h+o);else for(let h=0;h<l.count;h++)this.i.push(o+h);return t.dispose(),this}box(t,i,r,a,n,s,o,l=[0,0,0]){return this.add(new Ki(t,i,r),o,new Xe().compose(new R(a,n,s),new ni().setFromEuler(new Hi(...l)),new R(1,1,1)))}build(){let t=new nt;return t.setAttribute("position",new Ce(this.p,3)),t.setAttribute("normal",new Ce(this.n,3)),t.setAttribute("color",new Ce(this.c,3)),t.setAttribute("aMat",new Ce(this.m,3)),t.setIndex(this.i),t}};vo=(e,t,i=26)=>new Yn(e,e,t,i).rotateZ(Math.PI/2);ep=[[-.8,.34,1.32],[.8,.34,1.32],[-.8,.34,-1.34],[.8,.34,-1.34]];ay=()=>new Fi().box(1,1,1,0,0,0,{color:ns,gloss:.3,paint:!0}).build(),ny=()=>new Fi().box(1,1,1,0,0,0,{color:ns,light:nh,gloss:.3,paint:!0}).build()});function ly(e,t,i,r,{max:a=2,weight:n=800,biggest:s=400,lead:o=1.02}={}){let l=String(t).split(/\s+/),c={size:0,lines:[t]};for(let h=1;h<=Math.min(a,l.length);h++){e.font=`${n} 100px ${ss}`;let u=e.measureText(l.join(" ")).width,d=[],p="";for(let m of l){let g=p?`${p} ${m}`:m;p&&d.length<h-1&&e.measureText(g).width>u/h*1.12?(d.push(p),p=m):p=g}d.push(p);let f=Math.max(...d.map(m=>e.measureText(m).width)),v=Math.min(i/f*100,r/(d.length*o),s);v>c.size&&(c={size:v,lines:d})}return c}function Ma(e,t,i,r,a,n,s,o={}){let{size:l,lines:c}=ly(e,t,a,n,o),h=(o.lead||1.02)*l;e.font=`${o.weight||800} ${l}px ${ss}`,e.fillStyle=s,e.textBaseline="alphabetic",e.textAlign=o.align||"center";let u=r+(n-h*c.length)/2;c.forEach((d,p)=>e.fillText(d,o.align==="left"?i:i+a/2,u+h*p+l*.8))}function oh(e,t,i=72){let r=document.createElement("canvas");r.width=Math.round(e*i),r.height=Math.round(t*i);let a=r.getContext("2d"),n=new wd(r);n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=ur;let s=r.width,o=r.height,l=c=>{let h=sh[c]||sh.plain,u=o*.09;a.clearRect(0,0,s,o),a.fillStyle=h.back,a.beginPath(),a.roundRect(1,1,s-2,o-2,u),a.fill(),a.strokeStyle=h.edge,a.lineWidth=Math.max(3,i*.075);let d=i*.14;return a.beginPath(),a.roundRect(d,d,s-d*2,o-d*2,u*.8),a.stroke(),h};return{w:e,h:t,tex:n,sign(c,{face:h="plain",note:u="",lines:d=2,star:p=!1}={}){let f=l(h),v=i*.42,m=u?o*.27:0;if(Ma(a,c,v,v*.8,s-v*2,o-v*1.6-m,f.ink,{max:d}),u){let g=o-v*.8-m,_=s-v*2,M=Math.min(m*.86,i*.62);if(p&&(_-=M*1.2),Ma(a,u,v,g,_,m,f.ink,{max:1,weight:700,biggest:M}),p){a.font=`700 ${M}px ${ss}`;let x=Math.min(_,a.measureText(u).width);a.save(),a.translate(v+_/2+x/2+M*.18,g+m/2-M*.56),a.scale(M/22,M/22),a.fillStyle="#ffc93f",a.fill(new Path2D(tp)),a.restore()}}n.needsUpdate=!0},tag(c,{face:h="bad"}={}){let u=sh[h]||sh.bad;a.clearRect(0,0,s,o),a.fillStyle=u.back,a.fillRect(0,0,s,o),a.strokeStyle="#fff",a.lineWidth=o*.045,a.strokeRect(o*.06,o*.06,s-o*.12,o*.88),Ma(a,c,o*.2,o*.12,s-o*.4,o*.76,"#fff",{max:1}),n.needsUpdate=!0},matrix(c,{color:h="#ffb52e",lines:u=2}={}){a.clearRect(0,0,s,o),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,o,i*.12),a.fill(),Ma(a,c,i*.35,i*.3,s-i*.7,o-i*.6,h,{max:u});let d=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.72)";for(let p=0;p<s;p+=d)a.fillRect(p,0,d*.28,o);for(let p=0;p<o;p+=d)a.fillRect(0,p,s,d*.28);n.needsUpdate=!0},count(c,h,u){a.clearRect(0,0,s,o),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,o,i*.12),a.fill();let d=i*.3,p=c?s*.62:d;c&&Ma(a,c,d*1.4,o*.18,p-d*2,o*.64,"#f4ead2",{max:2}),Ma(a,h,p,d*.4,s-p-d,o-d*.8,u,{max:1});let f=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.42)";for(let v=0;v<s;v+=f)a.fillRect(v,0,f*.28,o);for(let v=0;v<o;v+=f)a.fillRect(0,v,s,f*.28);n.needsUpdate=!0},board(c,h,{face:u="exit",dots:d=!1,ink:p="#ffb52e"}={}){let f={ink:p};d?(a.clearRect(0,0,s,o),a.fillStyle="#090a0f",a.beginPath(),a.roundRect(0,0,s,o,i*.12),a.fill()):f=l(u);let v=i*.5,m=s-v*2,g=o*(h.length>1?.36:.52);Ma(a,c,v,v*.7,m,g-v*.5,f.ink,{max:1});let _=(o-g-v*.9)/h.length;if(h.forEach(({text:M,star:x},T)=>{let E=g+_*T,{size:y}=ly(a,M,m-(x?_*.8:0),_*.92,{max:1,weight:700});a.font=`700 ${y}px ${ss}`,a.fillStyle=f.ink,a.textBaseline="alphabetic",a.textAlign="left";let S=a.measureText(M).width,A=S+(x?y*.95:0),P=(s-A)/2,I=E+_/2+y*.33;if(a.fillText(M,P,I),x){let B=y*.9/24;a.save(),a.translate(P+S+y*.12,I-y*.79),a.scale(B,B),a.fillStyle=d?f.ink:"#ffc93f",a.fill(new Path2D(tp)),a.restore()}}),d){let M=Math.max(4,Math.round(i/9));a.fillStyle="rgba(9,10,15,0.6)";for(let x=0;x<s;x+=M)a.fillRect(x,0,M*.28,o);for(let x=0;x<o;x+=M)a.fillRect(0,x,s,M*.28)}n.needsUpdate=!0},roof(c){a.clearRect(0,0,s,o),a.fillStyle=c?"#fff3cf":"#8b8468",a.beginPath(),a.roundRect(0,0,s,o,o*.24),a.fill();let h=String(c),u=o*.98;a.font=`800 ${u}px ${ss}`,a.fillStyle="#1d1607",a.textAlign="left",a.textBaseline="alphabetic";let d=a.measureText(h).width,p=d+u*.86,f=(s-p)/2;a.fillText(h,f,o*.86);let v=u*.8/24;a.save(),a.translate(f+d+u*.08,o*.12),a.scale(v,v),a.fillStyle="#e39200",a.fill(new Path2D(tp)),a.restore(),n.needsUpdate=!0},plate(c){a.clearRect(0,0,s,o),a.fillStyle="#f2c230",a.beginPath(),a.roundRect(0,0,s,o,o*.14),a.fill(),Ma(a,c,s*.06,o*.1,s*.88,o*.82,"#14151b",{max:1}),n.needsUpdate=!0},dispose(){n.dispose()}}}function cy(e,t=22){let r=document.createElement("canvas");r.width=r.height=t*16;let a=r.getContext("2d",{willReadFrequently:!0});a.font=`800 ${t*16*1.28}px ${ss}`,a.textAlign="center",a.textBaseline="alphabetic",a.fillStyle="#fff";let n=a.measureText(e),s=n.actualBoundingBoxAscent,o=n.actualBoundingBoxDescent,l=Math.min(1,t*16/(s+o));a.setTransform(l,0,0,l,t*16/2,s*l),a.fillText(e,0,0);let c=a.getImageData(0,0,r.width,r.height).data,h=[];for(let u=0;u<t;u++)for(let d=0;d<t;d++){let p=0;for(let[f,v]of[[4,4],[12,4],[4,12],[12,12],[8,8]])p+=c[((u*16+v)*r.width+d*16+f)*4+3]>128?1:0;p>=3&&h.push([d-t/2+.5,t-u-.5])}return h}var ss,oy,tp,sh,hy=_t(()=>{an();ts();ss='"Overpass", "Arial Narrow", system-ui, sans-serif',oy=()=>Promise.race([Promise.all(["800 80px Overpass","700 80px Overpass"].map(e=>document.fonts?.load(e))).catch(()=>{}),new Promise(e=>setTimeout(e,2500))]);tp="M12 2.2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.2 6 20.5l1.3-6.7-5-4.6 6.8-.8z",sh={plain:{back:"#12326e",edge:"#ffffff",ink:"#ffffff"},safe:{back:"#14693f",edge:"#ffffff",ink:"#ffffff"},bad:{back:"#c3202e",edge:"#ffffff",ink:"#ffffff"},badcb:{back:"#b85a0c",edge:"#ffffff",ink:"#ffffff"},pick:{back:"#f5b83d",edge:"#1d1607",ink:"#1d1607"},exit:{back:"#1d5fb8",edge:"#ffffff",ink:"#ffffff"}}});var uy={};_h(uy,{LANES:()=>ba,TRAFFIC:()=>rp,createStage:()=>fA,ease:()=>xo});function pA(){let e=typeof navigator>"u"?{}:navigator,t=Math.min(screen.width,screen.height)<560||matchMedia("(pointer: coarse)").matches,i=(e.hardwareConcurrency||4)<=4||(e.deviceMemory||4)<=3;return{small:t,weak:i,ratio:Math.min(devicePixelRatio||1,t&&i?1.5:2)}}async function fA(e,{reduced:t=!1,color:i="#F5B83D",name:r="",colourblind:a=!1,place:n="city"}={}){let s,o=pA();try{s=new Xd({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{return null}s.outputColorSpace=Ya,await oy();let l=Vv(),c=new Bc,h=new ai(32,1,.3,2600),u=Gv(77),d=[],p=O=>(d.push(O),O),f=(O,ee,{order:oe=0}={})=>{let Pe=new Kt(O,ee);return Pe.frustumCulled=!1,Pe.renderOrder=oe,p(O),p(ee),Pe};a&&l.uRed.value.set("#ff8a1f");let v=f(new Zr(1,24,16),jv(l),{order:-10}),m=f(new Jr(1400,1500,1,40).rotateX(-Math.PI/2),Wv(l),{order:1});m.position.y=-14;let g={value:60},_=(()=>{let O=o.weak?150:230,ee=new Ki(1,1,1).translate(0,.5,0),oe=new Jc;oe.index=ee.index,oe.attributes.position=ee.attributes.position,oe.attributes.normal=ee.attributes.normal,oe.instanceCount=O;let Pe=new Float32Array(O*4),De=new Float32Array(O*4);for(let it=0;it<O;it++){let bt=it%2?1:-1,Dt=u.next(),Ft=u.range(12,30);Pe.set([bt*(Sa(62,260,Dt*Dt)+Ft/2),0,-(it/O)*900+u.range(-6,6),0],it*4),De.set([Ft,u.range(22,60)*(.7+Dt*1.5)*(u.next()<.12?1.7:1),u.range(12,30),u.next()],it*4)}oe.setAttribute("aPlace",new $r(Pe,4)),oe.setAttribute("aSize",new $r(De,4));let le=f(oe,Kd(l,{own:{uShift:g}})),at=f(oe,Kd(l,{flip:!0,own:{uShift:g}}));return[le,at]})();function M(O,ee=40,oe=520){let le=[],at=[],it=[];for(let Dt=0;Dt<=150;Dt++){let Ft=ee-(ee+oe)*(Dt/150)**1.6;for(let Gt=0;Gt<=4;Gt++){let di=Sa(-O,O,Gt/4);le.push(di,0,Ft),at.push(di)}}for(let Dt=0;Dt<150;Dt++)for(let Ft=0;Ft<4;Ft++){let Gt=Dt*5+Ft;it.push(Gt,Gt+1,Gt+4+1,Gt+1,Gt+4+2,Gt+4+1)}let bt=new nt;return bt.setAttribute("position",new Ce(le,3)),bt.setAttribute("aX",new Ce(at,1)),bt.setIndex(it),bt}let x={value:-1e7},T={value:new K(1e7,1e7)},E=f(M(8.6),Zd(l,{uEnd:x}),{order:2}),y=p(xa(l)),S=(O,ee,oe)=>{let Pe=new uo(O,ee,oe);Pe.frustumCulled=!1,Pe.renderOrder=3;let De=new ue(1,1,1);for(let le=0;le<oe;le++)Pe.setColorAt(le,De);return p(O),p(ee),p(Pe),Pe},A=new Xe,P=12,I=40,B=13,F=S(ty(P),xa(l,{instanced:!0,own:{uEnd:x,uGap:T}}),I);for(let O=0;O<I;O++)F.setMatrixAt(O,A.makeTranslation(0,0,24-O*P));let z=S(iy(),xa(l,{instanced:!0,own:{uEnd:x,uGap:T}}),B);for(let O=0;O<B;O++)z.setMatrixAt(O,A.makeTranslation(0,0,(1-O)*Pr.gap));let W=new Gi;if(W.visible=!1,n==="beyond")for(let[O,ee,oe,Pe,De,le,at]of[[-190,95,-640,74,"#ff9a5c","#7a2a6a",1],[235,170,-820,46,"#8fd8ff","#23407a",0],[90,60,-900,22,"#ffe9b0","#a0683a",0]]){let it=f(new Zr(Pe,40,26),qv(De,le),{order:-5});if(it.position.set(O,ee,oe),W.add(it),at){let bt=f(new Vc(Pe*1.35,Pe*2.05,70),new Rr({color:"#d8a8c8",transparent:!0,opacity:.42,side:$i,depthWrite:!1}),{order:-4});bt.position.set(O,ee,oe),bt.rotation.set(1.25,.32,0),W.add(bt)}}let J=p(ih(l));function V(O,ee=J,oe=8){let Pe=new nt,De=new Float32Array(O*3),le=new Float32Array(O*3),at=new Float32Array(O*2),it=(di,tt,Ee)=>{let ci=new Nt(tt,Ee);return ci.setUsage(pd),Pe.setAttribute(di,ci),ci},bt=it("position",De,3),Dt=it("color",le,3),Ft=it("aInfo",at,2),Gt=new kc(Pe,ee);return Gt.frustumCulled=!1,Gt.renderOrder=oe,p(Pe),{m:Gt,set(di,tt,Ee,ci,ta,ia,xh){De.set([tt,Ee,ci],di*3),ta&&le.set([ta.r,ta.g,ta.b],di*3),at.set([ia,xh],di*2)},fade(di,tt){at[di*2+1]=tt},done(){bt.needsUpdate=Dt.needsUpdate=Ft.needsUpdate=!0}}}let ie=V(B*2,p(ih(l,{own:{uEnd:x}})));{let O=new ue("#ffd296");for(let ee=0;ee<B;ee++)for(let oe of[0,1])ie.set(ee*2+oe,(oe?1:-1)*Pr.x,Pr.y-.1,(1-ee)*Pr.gap,O,3.4,.85);ie.done()}let X=f(M(5),Zd(l,{uHalf:{value:5}}),{order:2}),$=27;X.position.set($,-2.2,0);let Ie=90,Oe=V(Ie*2),Z=Array.from({length:Ie},()=>({z:u.range(0,620),v:u.range(17,26),x:u.next()<.5?-2:2})),se=new ue("#fff1d6"),Ae=p(xa(l));Ae.uniforms.uTint.value.set(i),Ae.uniforms.uFill.value=.34;let je=Kv(),qe=Zv(),j={x:ba[1],y:0,z:0,vx:0,aim:ba[1],speed:0,want:0,grip:3.2,turn:0,pitch:0,spin:0,brake:0,wobble:0,limp:0,tilt:0,nose:0,heave:0,free:!0,hazard:!1,headlights:1,flicker:0,drop:[0,0,0,0],burst:[!1,!1,!1,!1],scrape:0},Ze=new Gi,ct=new Gi;Ze.add(ct);let ze=f(je.body,Ae,{order:4}),Mt=f(je.bumper,Ae,{order:4}),ce=f(je.pipe,Ae,{order:4});ce.position.set(.48,.3,1.8),ct.add(ze,Mt,ce);let me=p(oh(.62,.145,620));me.plate(r||aa.name);let he=f(new Jr(.62,.145),rh(l,me.tex),{order:5});he.position.set(0,.63,2.05),he.rotation.x=-.06,ct.add(he);let Le=ep.map(([O,ee,oe])=>{let Pe=new Gi,De=new Gi;Pe.position.set(O,ee,oe);let le=f(qe.tyre,Ae,{order:4}),at=f(qe.rim,Ae,{order:4});return De.add(le,at),Pe.add(De),Ze.add(Pe),{hub:Pe,roll:De,tyre:le,rim:at,x:O,y:ee,z:oe}}),Ue=V(6),Fe={x:0,y:0,slope:0},He=72,et=S(Qv(),xa(l,{instanced:!0}),He);et.count=0,et.material.uniforms.uLit.value.set(1,.25,0,1);let ot=S(ey(),et.material,6);ot.count=0;let gt=V(He*2+12),U=[],qt=new ue,rt=new ni,Bt=new Hi,ge=new R,Et=new R(1,1,1),Je=p(oh(2.1,.56,150)),$e=new uo(p(new Ki(2.1,.56,.3)),p(rh(l,Je.tex)),He);$e.frustumCulled=!1,$e.renderOrder=4,$e.count=0,p($e);let Lt={on:0,text:""};function C(O="",{share:ee=1,face:oe="bad"}={}){O&&O!==Lt.text&&Je.tag(O,{face:a&&oe==="bad"?"badcb":oe}),Lt.text=O,Lt.on=O?ee:0,w()}function w(){let O=0,ee=0,oe=0,Pe=0;for(let De of U){A.compose(ge.set(De.x,De.y||0,De.z),rt.setFromEuler(Bt.set(De.tip||0,De.turn||0,0)),Et.set(1,1,1)),De.kind==="lorry"?ot.setMatrixAt(ee++,A):(et.setMatrixAt(O,A),et.setColorAt(O++,qt.set(De.color))),Lt.on&&De.kind!=="lorry"&&(Pe+.5)/U.length<Lt.on&&(A.compose(ge.set(De.x,(De.y||0)+1.74,De.z+.1),rt,Et),$e.setMatrixAt(Pe++,A));let le=De.kind==="lorry"?3.3:2.25,at=De.kind==="lorry"?.9:.6,it=De.kind==="lorry"?.7:.78;for(let bt of[-1,1])oe<He*2+12&&gt.set(oe++,De.x+bt*at,it+(De.y||0),De.z+le,l.uRed.value,1.5,.8)}for(let De=oe;De<He*2+12;De++)gt.fade(De,0);et.count=O,ot.count=ee,$e.count=Pe,$e.instanceMatrix.needsUpdate=!0,et.instanceMatrix.needsUpdate=ot.instanceMatrix.needsUpdate=!0,et.instanceColor&&(et.instanceColor.needsUpdate=!0),gt.done()}let H=p(ry());function re(O=15.6,ee=3.7,oe=6.9){let Pe=new Gi,De=p(oh(O,ee,o.small?64:80)),le=rh(l,De.tex),at=new Kt(H,y);at.frustumCulled=!1,at.renderOrder=3;let it=f(new Jr(O,ee,6,1),le,{order:6});it.position.set(0,oe,.1);let bt=f(new Jr(O,ee).rotateY(Math.PI),Y(),{order:3});return bt.position.set(0,oe,0),Pe.add(at,it,bt),Pe.visible=!1,c.add(Pe),{g:Pe,face:De,mat:le,panel:it,hold:null,place(Dt){Pe.position.z=Dt,Pe.visible=!0},hide(){Pe.visible=!1,this.hold=null}}}function Y(){return new Rr({color:"#1a1e2e"})}let _e=re(),ye=re(13.4,3.2,6.6),D=o.weak?260:420,ae=60,ve=420,We=V(D,J,9),L=V(ae,p(ih(l,{smoke:!0})),7),ne=Array.from({length:D},()=>({t:1,life:1})),Q=Array.from({length:ae},()=>({t:1,life:1})),fe=0,Ne=0,we=0,te=["#fff2c4","#ffc65a","#ff8a2a"].map(O=>new ue(O)),Me=(O,ee)=>O+Math.random()*(ee-O);function ft(O,ee,oe,Pe,{vx:De=0,vy:le=3,vz:at=0,spread:it=4,size:bt=.22,life:Dt=.6,colors:Ft=te}={}){if(!t)for(let Gt=0;Gt<O;Gt++){let di=ne[fe];fe=(fe+1)%D,Object.assign(di,{x:ee,y:oe,z:Pe,vx:De+Me(-1,1)*it,vy:le+Me(-.4,1)*it*.7,vz:at+Me(-1,1)*it,t:0,life:Dt*Me(.5,1.3),size:bt*Me(.6,1.5),c:Ft[Math.floor(Math.random()*Ft.length)]})}}let Ye=new ue("#7f869c");function Re(O,ee,oe,Pe,{up:De=1.4,size:le=1.6,life:at=1.6,vz:it=0,alpha:bt=.3,tone:Dt=Ye}={}){if(!t)for(let Ft=0;Ft<O;Ft++){let Gt=Q[Ne];Ne=(Ne+1)%ae,Object.assign(Gt,{x:ee+Me(-.3,.3),y:oe,z:Pe+Me(-.3,.3),vx:Me(-.6,.6),vy:De*Me(.6,1.3),vz:it+Me(-.6,.6),t:0,life:at*Me(.7,1.3),size:le*Me(.7,1.3),alpha:bt,c:Dt})}}let ut=S(ay(),xa(l,{instanced:!0}),ve),vt=S(ny(),xa(l,{instanced:!0}),ve),ls=[...Array(ve)].map(()=>null),fr=[...Array(ve)].map(()=>null);ut.count=vt.count=ve;for(let O=0;O<ve;O++)A.makeScale(0,0,0),ut.setMatrixAt(O,A),vt.setMatrixAt(O,A);function vh(O){ls[we%ve]={rx:Me(0,6),ry:Me(0,6),wx:Me(-9,9),wy:Me(-9,9),t:0,life:4,...O},ut.setColorAt(we%ve,qt.set(O.color||"#ffffff")),ut.instanceColor.needsUpdate=!0,we++}let Ir=null;function So(O,{x:ee,z:oe,high:Pe=3.3,color:De="#dd1220"}){Ta();let le=22,at=Pe/le,it=cy(O,le).slice(0,ve);qt.set(De),it.forEach(([bt,Dt],Ft)=>{fr[Ft]={x:ee+bt*at,y:Dt*at+.05,z:oe,s:at*.985,still:!0,rx:0,ry:0,t:0,life:3},vt.setColorAt(Ft,qt)});for(let bt=it.length;bt<ve;bt++)fr[bt]=null;return vt.instanceColor.needsUpdate=!0,vt.count=it.length,Ir={x:ee,z:oe,high:Pe},hn(vt,fr,0),Ir}function Nr(O){if(Ir){for(let ee of fr)ee?.still&&Object.assign(ee,{still:!1,vx:(ee.x-j.x)*Me(1.5,5)+Me(-2,2),vy:Me(1,7)+ee.y*1.2,vz:-O*Me(.5,1.25),wx:Me(-12,12),wy:Me(-12,12)});Ir=null}}function Ta(){fr.fill(null),vt.count=0,Ir=null}let Aa=new R;function hn(O,ee,oe){let Pe=!1;for(let De=0;De<ee.length;De++){let le=ee[De];if(!le)continue;if(Pe=!0,!le.still){le.t+=oe,le.vy-=14*oe,le.x+=le.vx*oe,le.y+=le.vy*oe,le.z+=le.vz*oe;let it=Fe.y+(le.s||le.sy)*.5;le.y<it&&le.y>it-1.5&&Math.abs(le.x-Fe.x)<8.4&&(le.y=it,le.vy=Math.abs(le.vy)*.35,le.vx*=.7,le.vz*=.72,le.wx*=.6,le.wy*=.6),le.rx+=le.wx*oe,le.ry+=le.wy*oe}let at=le.t>le.life?0:le.t>le.life-.5?(le.life-le.t)*2:1;{let it=yo((ti.z-le.z-2)/3);if(!le.still&&it<1){O.setMatrixAt(De,A.compose(ge.set(le.x,le.y,le.z),rt,Aa.setScalar((le.s||.1)*at*it))),at===0&&(ee[De]=null);continue}}le.sx?Aa.set(le.sx*at,le.sy*at,le.sz*at):Aa.setScalar(le.s*at),O.setMatrixAt(De,A.compose(ge.set(le.x,le.y,le.z),rt.setFromEuler(Bt.set(le.rx,le.ry,0)),Aa)),at===0&&(ee[De]=null)}Pe&&(O.instanceMatrix.needsUpdate=!0)}c.add(W,v,..._,m,E,X,F,z,ie.m,Oe.m,Ze,Ue.m,et,ot,$e,gt.m,We.m,L.m,ut,vt);let Si=th(),un=th(),Kr=th(),tr=1,Qr=0,Ca=n==="beyond"?dA:[va[0],va[1],va[2],va[4],va[4],va[5]];ya(Kr,Ca[0],Ca[0],0),ya(un,Kr,Kr,0);function bo(O){if(n!=="beyond")return;let ee=O>=2;_.forEach(oe=>{oe.visible=O===1,oe.material.uniforms.uRock.value=1}),_[1].visible=!1,m.visible=!ee,m.material.uniforms.uSand.value=O===1?1:0,v.material.uniforms.uStars.value=ee?1:0,W.visible=ee,X.visible=Oe.m.visible=!ee&&O!==1}function cs(O,ee=!1){ya(un,Si,Si,0);let oe=Ca[yo(O,0,Ca.length-1)];bo(O),ya(Kr,oe,oe,0),tr=ee?1:0,ee&&ya(Si,oe,oe,0)}let Pt={back:8.6,up:2.7,ahead:14,aimY:2.3,swing:0,follow:.72,pull:0,zoom:1,roll:0,x:j.x,hold:null,stay:null},ir={a:0},wo=O=>{t||(ir.a=Math.max(ir.a,O))},b={top:0,bottom:0,right:0},N=1,q=1,k=o.ratio;function G(){let O=Math.max(120,q-b.top-b.bottom),ee=Math.max(120,N-b.right),oe=ee/O,Pe=en.degToRad(34*Pt.zoom),De=en.degToRad(33*Pt.zoom),le=Math.max(De,2*Math.atan(Math.tan(Pe/2)/oe));h.fov=en.radToDeg(le),h.aspect=oe,h.setViewOffset(ee,O,0,-b.top,N,q),l.uPx.value=O*k/(2*Math.tan(le/2))}function de(){N=Math.max(1,e.clientWidth),q=Math.max(1,e.clientHeight),s.setPixelRatio(k),s.setSize(N,q,!1),G()}let Se=!1;function xe(O){if(O===Se)return;Se=O;let ee=O?-1:1;for(let oe of[E,X,F,z,ie.m])oe.scale.z=ee;m.position.z=j.z-500*ee,g.value=O?840:60}let pe={cam:new ai(24,3,1.5,900),target:null,live:!1,hide:[],n:0,on(O){if(!pe.target){let ee=o.weak?420:560;pe.target=new Ai(ee,Math.round(ee/O),{samples:o.weak?0:4}),p(pe.target)}return pe.cam.aspect=O,pe.cam.updateProjectionMatrix(),pe.live=!0,pe.target.texture},draw(){if(!pe.live||Se||pe.n++%(o.weak?3:2)&&!pe.sharp)return;let O=pe.hide.map(Pe=>Pe.visible);pe.hide.forEach(Pe=>{Pe.visible=!1}),xe(!0);let ee=l.uPx.value,oe=l.uCam.value.clone();l.uPx.value=pe.target.height/(2*Math.tan(en.degToRad(pe.cam.fov/2))),l.uCam.value.copy(pe.cam.position),v.position.copy(pe.cam.position),s.setRenderTarget(pe.target),s.render(c,pe.cam),s.setRenderTarget(null),l.uCam.value.copy(oe),v.position.copy(ti),l.uPx.value=ee,xe(!1),pe.hide.forEach((Pe,De)=>{Pe.visible=O[De]})}},Ke=()=>{pe.draw(),s.render(c,h)},st=new ResizeObserver(()=>{Ri?bi=!0:de()});st.observe(e);let dt=[],Be=1,yt=(O,ee,oe=xo.both)=>new Promise(Pe=>{dt.push({t:0,ms:Math.max(1,O),fn:ee,e:oe,done:Pe})}),zt=O=>yt(O,()=>{}),At=O=>new Promise(ee=>{dt.push({test:O,done:ee})}),Ct=(O,ee,oe,Pe=xo.both)=>{let De=Object.fromEntries(Object.keys(ee).map(le=>[le,O[le]]));return yt(oe,le=>{for(let at of Object.keys(ee))O[at]=Sa(De[at],ee[at],le)},Pe)};async function kt(O,ee){t||(Be=O,await new Promise(oe=>setTimeout(oe,ee)),Be=1)}let ke=new Set,Qt=new R,ji=new R,ti=new R,Yt=new R,ea=0;function qi(O){ea+=O,l.uTime.value+=t?0:O;for(let tt=dt.length-1;tt>=0;tt--){let Ee=dt[tt];if(Ee.test){Ee.test()&&(dt.splice(tt,1),Ee.done());continue}Ee.t+=O*1e3;let ci=yo(Ee.t/Ee.ms);Ee.fn(Ee.e(ci),ci),ci>=1&&(dt.splice(tt,1),Ee.done())}for(let tt of ke)tt(O,ea);if(j.free){j.speed=ip(j.speed,j.want,j.brake>.5?3.4:1.7,O);let tt=(j.aim-j.x)*j.grip*2.2-j.vx*j.grip;j.vx+=tt*O*j.grip*.9,j.x+=j.vx*O,j.z-=j.speed*O}let ee=j.free?Math.atan2(j.vx,Math.max(6,j.speed)):0,oe=ea,Pe=t?0:j.wobble*Math.min(1,j.speed/14),[De,le,at,it]=j.drop;Ze.position.set(j.x+Math.sin(oe*5.1)*Pe*.1,j.y,j.z),Ze.rotation.order="YXZ",Ze.rotation.set(j.pitch,-ee*1.15+j.turn+Math.sin(oe*4.3)*Pe*.03,0);let bt=t?0:Math.sin(oe*31)*.004+Math.sin(oe*17.3)*.004;ct.position.y=j.heave-(De+le+at+it)/4+bt*Math.min(1,j.speed/20)+Math.abs(Math.sin(oe*13))*Pe*.035,ct.rotation.set(j.nose-(De+le-(at+it))/2/2.7*-1+(j.want-j.speed)*.0016,0,(De+at-(le+it))/2/1.6-j.vx*.011+j.tilt+Math.sin(oe*9.7)*Pe*.02),j.spin-=j.speed*O/.34,Le.forEach((tt,Ee)=>{tt.roll.rotation.x=j.spin*(j.burst[Ee]?1.3:1),tt.hub.position.y=tt.y-(j.burst[Ee]?.12:0)+(j.burst[Ee]?Math.abs(Math.sin(oe*24+Ee))*.02*Math.min(1,j.speed/10):0),tt.hub.rotation.y=Ee>1?yo(-ee*2.2,-.5,.5):0,tt.hub.rotation.z=j.burst[Ee]?Math.sin(oe*9+Ee)*.06*Math.min(1,j.speed/10):0,tt.tyre.visible=!j.burst[Ee]});let Dt=j.hazard&&oe*1.6%1<.5?1:0,Ft=j.flicker&&Math.sin(oe*37)+Math.sin(oe*23.7)>.7?.1:1;l.uCar.value.set(j.x,j.y,j.z),l.uGround.value.set(Fe.y,Fe.slope);let Gt=Ze.rotation.y;l.uCarDir.value.set(-Math.sin(Gt),-Math.cos(Gt)),l.uHead.value=j.headlights*Ft,l.uTail.value=(.45+j.brake*.9)*Ft,Ae.uniforms.uLit.value.set((.5+j.brake*.6)*Ft,j.headlights,Dt,1);{let tt=Math.cos(Gt),Ee=Math.sin(Gt),ci=0,ta=(ia,xh,gp,Ly,Py,Iy)=>Ue.set(ci++,j.x+ia*tt+gp*Ee,j.y+xh+ct.position.y,j.z-ia*Ee+gp*tt,Ly,Py,Iy);for(let ia of[-1,1])ta(ia*.62,.86,2.1,l.uRed.value,1.2+j.brake*1.3,(.3+j.brake*.6)*Ft),ta(ia*.52,.62,-2.2,se,1.6,.5*j.headlights*Ft),ta(ia*.56,.72,2.12,te[1],.9,Dt*.8);Ue.done()}for(let tt of[_e,ye])tt.hold!==null&&tt.place(j.z-tt.hold);if(Pt.x=ip(Pt.x,j.x*Pt.follow,5,O),Pt.hold?.update&&Pt.hold.update(O),Pt.hold)Qt.copy(Pt.hold.eye),ji.copy(Pt.hold.aim);else{let tt=Math.sin(Pt.swing),Ee=Math.cos(Pt.swing);Qt.set(Pt.x+tt*Pt.back,Pt.up+j.y*.6,j.z+Ee*Pt.back),ji.set(Sa(j.x,Pt.x,Ee>0?Ee:0)*(1-Pt.pull)-tt*Pt.ahead,Pt.aimY+j.y*.6,j.z-Ee*Pt.ahead)}ti.copy(Qt),ir.a*=Math.exp(-O*5),ir.a>.002&&(ti.x+=Math.sin(oe*71)*ir.a*.4,ti.y+=Math.sin(oe*83+1)*ir.a*.4),h.position.copy(ti),h.lookAt(ji),h.rotateZ(Pt.roll+(ir.a>.002?Math.sin(oe*57)*ir.a*.03:0)),G(),l.uCam.value.copy(ti),l.uBend.value.set(t?12e-5:Math.sin(j.z*.0021)*3e-4,-11e-5),v.position.copy(ti),W.position.set(ti.x,0,ti.z);let di=Pt.stay??j.z;E.position.z=X.position.z=Math.round(di/3)*3+0,m.position.z=di-(Se?-500:500),F.position.z=Math.round(di/P)*P,z.position.z=ie.m.position.z=Math.round(di/Pr.gap)*Pr.gap;for(let tt=0;tt<Ie;tt++){let Ee=Z[tt];Ee.z-=(Ee.v+j.speed)*O*(t?0:1),Ee.z<-30&&(Ee.z+=620);for(let ci of[0,1])Oe.set(tt*2+ci,$+Ee.x+(ci?.6:-.6),-1.5,j.z-Ee.z,se,1.7,.75)}Oe.done();for(let tt=0;tt<D;tt++){let Ee=ne[tt];if(Ee.t>=Ee.life){We.fade(tt,0);continue}Ee.t+=O,Ee.vy-=11*O,Ee.x+=Ee.vx*O,Ee.y+=Ee.vy*O,Ee.z+=Ee.vz*O,Ee.y<Fe.y+.04&&Ee.y>Fe.y-1&&(Ee.y=Fe.y+.04,Ee.vy*=-.4),We.set(tt,Ee.x,Ee.y,Ee.z,Ee.c,Ee.size,yo(1-Ee.t/Ee.life)*1.3)}We.done();for(let tt=0;tt<ae;tt++){let Ee=Q[tt];if(Ee.t>=Ee.life){L.fade(tt,0);continue}Ee.t+=O;let ci=Ee.t/Ee.life;Ee.x+=Ee.vx*O,Ee.y+=Ee.vy*O,Ee.z+=Ee.vz*O,L.set(tt,Ee.x,Ee.y,Ee.z,Ee.c,Ee.size*(.5+ci*1.6),Ee.alpha*Math.min(1,ci*8)*(1-ci))}L.done(),hn(ut,ls,O),hn(vt,fr,O),tr<1&&(tr=Math.min(1,tr+O/2.2)),ya(Si,un,Kr,tr),Qr>0&&ya(Si,Si,Fv,Qr),l.uFog.value.copy(Si.fog),l.uSkyTop.value.copy(Si.skyTop),l.uSkyMid.value.copy(Si.skyMid),l.uHorizon.value.copy(Si.horizon),l.uSun.value=Qr,l.uFlash.value=Math.max(0,l.uFlash.value-O*3.2)}let Ri=0,xt=0,Xt=!1,Li=!1,St=0,Jt=0,bi=!1;function hs(O){Ri=requestAnimationFrame(hs);let ee=Math.min(80,O-xt||16);xt=O,bi&&(bi=!1,de()),qi(ee/1e3*Be),Ke(),Jt++,Jt>20&&k>.8&&(St=ip(St,ee,1,ee/1e3),Jt>100&&St>23&&(k=Math.max(.8,k*.8),Jt=0,St=0,bi=!0))}let Eo=()=>{!Ri&&!Xt&&!Li&&!document.hidden&&(xt=performance.now(),Ri=requestAnimationFrame(hs))},To=()=>{cancelAnimationFrame(Ri),Ri=0},pp=()=>document.hidden?To():Eo();document.addEventListener("visibilitychange",pp),e.addEventListener("webglcontextlost",O=>{O.preventDefault(),To()}),e.addEventListener("webglcontextrestored",()=>{de(),Eo()}),de();for(let O of[F,z])O.instanceMatrix.needsUpdate=!0;function Cy(O){let ee=0,oe=O[0][0];O[0][1](),!t&&ke.add(Pe=>{oe-=Pe,!(oe>0)&&(ee=(ee+1)%O.length,oe=O[ee][0],O[ee][1]())})}function fp(){for(let O of dt.splice(0))O.done();Be=1,ir.a=0,Qr=0,ke.clear(),Object.assign(j,{x:ba[1],aim:ba[1],vx:0,y:0,speed:22,want:22,grip:3.2,turn:0,pitch:0,brake:0,wobble:0,tilt:0,nose:0,heave:0,free:!0,hazard:!1,headlights:1,flicker:0,scrape:0,drop:[0,0,0,0],burst:[!1,!1,!1,!1]}),Object.assign(Pt,{back:8.6,up:2.7,ahead:14,aimY:2.3,swing:0,follow:.72,pull:0,zoom:1,roll:0,hold:null,stay:null}),Mt.visible=ce.visible=!0;for(let O of[Mt,ce])O.rotation.set(0,0,0);Mt.position.set(0,0,0),he.rotation.z=0,_e.hide(),ye.hide(),mp(),Ta(),Object.assign(Fe,{x:0,y:0,slope:0}),x.value=-1e7,T.value.set(1e7,1e7),l.uChase.value.set(0,0,0),xe(!1),pe.live=!1}let mp=()=>{U.length=0,Lt.on=0,Lt.text="",l.uJam.value.set(0,0,-uA,0),w()};function Ry(O,{lanes:ee=ba,rows:oe=10,lorryAt:Pe=null}={}){U.length=0,ee.forEach((De,le)=>{let at=O-le%2*1.2;for(let it=0;it<oe&&U.length<He;it++){let bt=Pe&&Pe[0]===le&&Pe[1]===it,Dt=bt?11.5:Me(5.6,6.5);U.push({x:De+Me(-.12,.12),z:at-(bt?3.4:2.2),turn:Me(-.02,.02),kind:bt?"lorry":"car",color:rp[Math.floor(Me(0,rp.length))],lane:le,row:it}),at-=Dt}}),l.uJam.value.set(0,0,O,1),w()}let yh={cb:a,THREE:ma,U:l,scene:c,camera:h,car:j,cam:Pt,root:Ze,shell:ct,wheels:Le,parts:{bumper:Mt,pipe:ce,plate:he,body:ze},ask:_e,verdict:ye,jamCars:U,each:ke,cycle:Cy,reduced:t,small:o.small,ground:Fe,points:V,glowMat:J,rear:pe,faceBack:xe,solidMat:y,eye:Qt,aim:ji,HEADC:se,cutAt(O=-1e7){x.value=O},openEdge(O=1e7,ee=1e7){T.value.set(O,ee)},setAside(O){$=O,X.position.x=O},project(O){let ee=Math.max(0,ti.z-O.z-14);return Yt.set(O.x+l.uBend.value.x*ee*ee,O.y+l.uBend.value.y*ee*ee,O.z).project(h),{x:(Yt.x+1)*N/2,y:(1-Yt.y)*q/2,z:Yt.z}},async cut(O){let ee=e.style;ee.transition="opacity 110ms linear",ee.opacity=0,await new Promise(oe=>setTimeout(oe,120)),O(),ee.opacity=1},get floor(){return q-b.bottom},get wide(){return N/Math.max(120,q-b.top-b.bottom)},tween:yt,wait:zt,until:At,move:Ct,slowMo:kt,jolt:wo,ease:xo,sparks:ft,smoke:Re,toss:vh,standLetter:So,burstLetter:Nr,dropLetter:Ta,setJam:Ry,tagJam:C,writeJam:w,clearJam:mp,setNight:cs,gantry:re,reset:fp,R:Me,get letter(){return Ir},get signAt(){return N/Math.max(120,q-b.top-b.bottom)>1?23:30},flash(O=.5){t||(l.uFlash.value=O)},setFrame(O,ee,oe=260,Pe=0){let De={...b};return yt(oe,le=>{b={top:Sa(De.top,O,le),bottom:Sa(De.bottom,ee,le),right:Sa(De.right,Pe,le)}},xo.out)},setSun(O){Qr=O},get sun(){return Qr},setPaint(O){try{Ae.uniforms.uTint.value.set(O)}catch{}},setPlate(O){me.plate(O||aa.name)},setColorblind(O){yh.cb=!!O,l.uRed.value.set(O?"#ff8a1f":"#ff2a35")},setPaused(O){Xt=!!O,Xt?To():Eo()},stats:()=>({calls:s.info.render.calls,triangles:s.info.render.triangles,ratio:k,ms:St}),tick:qi,step(O){qi(O),Ke()},dispose(){Li=!0,To(),st.disconnect(),document.removeEventListener("visibilitychange",pp);for(let O of d)O.dispose?.();s.dispose()},goToDistrict:(O,{instant:ee=!1}={})=>(cs(O,ee),Promise.resolve()),takeSideStreet:()=>Promise.resolve(),deadEnd(){},crash(){},gridlock:()=>Promise.resolve(),recover:()=>Promise.resolve(),escape:()=>Promise.resolve(),setDim(){},setScroll(){},setPointer(){},setHeadColor(O){yh.setPaint(O)}};return fp(),cs(0,!0),Eo(),yh}var ba,uA,yo,Sa,ip,xo,rp,lh,dA,ap=_t(()=>{Gh();an();ts();kv();Hv();Xv();sy();hy();ba=[-5.4,-1.8,1.8,5.4],uA=9999,yo=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),Sa=(e,t,i)=>e+(t-e)*i,ip=(e,t,i,r)=>Sa(e,t,1-Math.exp(-i*r)),xo={line:e=>e,out:e=>1-(1-e)**3,in:e=>e*e*e,both:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2},rp=["#7d8496","#2c3140","#a7adba","#3b4a6d","#5a2f3a","#d8dbe2","#22364a","#6d6658"],lh=(e,t,i,r,a,n)=>({...va[0],skyTop:new ue(e),skyMid:new ue(t),horizon:new ue(i),fog:new ue(r),fogNear:a,fogFar:n}),dA=[lh("#0a1f3c","#2a5f8a","#f0a77c","#3f7390",90,900),lh("#2a1030","#8a3a3a","#f2a24e","#a45238",70,620),lh("#04030f","#160a3a","#5a2f9e","#120a2c",160,1400),lh("#0b0626","#3a1a78","#ff9ad0","#3a2070",160,1400)]});var dy={};_h(dy,{createHome:()=>mA});function mA(e,{still:t=null}={}){let{car:i,cam:r}=e,a={...ln[0]},n=t===null?0:t/_o,s=0,o=!1,l=0,c=0,h=d=>{if(n*_o>.7){e.ask.hide();return}if(e.ask.g.visible||(e.ask.face.sign(ch[l++%ch.length]),e.ask.place(i.z-(e.reduced?e.signAt:70)),c=0),!e.ask.hold){i.z-e.ask.g.position.z<=e.signAt&&(e.ask.hold=e.signAt);return}c+=d,c>4&&!e.reduced&&(c=0,e.ask.face.sign(ch[l++%ch.length]))},u=d=>{let p=Math.min(_o-1e-4,Math.max(0,n*_o)),f=Math.floor(p),v=e.ease.both(p-f),m=e.reduced?1:1-Math.exp(-d*6);for(let _ of["back","up","swing","ahead","aimY","zoom"])a[_]+=(ln[f][_]+(ln[f+1][_]-ln[f][_])*v-a[_])*m,r[_]=a[_];let g=Math.round(n*_o);if(g!==s){let _=s<0;s=g,e.setNight(ln[g].night,_)}h(d)};return{start(){e.reset(),o=!0,l=0,i.speed=i.want=24,s=-1,Object.assign(a,ln[0]),u(1),e.each.add(u)},stop(){o=!1},setScroll(d){t===null&&(n=Math.min(1,Math.max(0,d)))},setPointer(d){!o||e.reduced||(i.aim=d==null?ba[1]:Math.max(-5,Math.min(5,d*6)))}}}var ln,_o,ch,py=_t(()=>{ap();ln=[{back:8.6,up:2.7,swing:0,ahead:14,aimY:2.6,zoom:1,night:0},{back:5.8,up:1.5,swing:.72,ahead:4,aimY:1.7,zoom:1,night:0},{back:20,up:15,swing:.24,ahead:34,aimY:0,zoom:1.1,night:0}],_o=ln.length-1,ch=["Name a pizza topping","Name a crisp flavour","Name a reason to be late","Name something in a fridge"]});async function fy(e,{reduced:t,store:i,still:r=null}){try{let[{createStage:a},{createHome:n}]=await Promise.all([Promise.resolve().then(()=>(ap(),uy)),Promise.resolve().then(()=>(py(),dy))]),s=ri(()=>i.getSettings(),{})||{},o=await a(e,{reduced:t,colourblind:!!s.colorblind,name:ri(()=>i.getUsername(),"")||""});if(o){let l=n(o,{still:r});return l.start(),{stage:o,start:l.start,setScroll:l.setScroll,setPointer:l.setPointer,setHeadColor:o.setPaint}}}catch(a){console.warn("[detour] the 3D road could not load",a)}return e.hidden=!0,nf(e.parentElement,{mode:"home",reducedMotion:t})}var my=_t(()=>{jh();sf();of()});function sp(e,t,{once:i=!1,reduced:r=!1,onStep:a=()=>{},onEnd:n=()=>{}}={}){let s=0,{steps:o}=t;if(r&&!i)return e.dataset.step=String(Math.min(1,o.length-1)),()=>{};let l=c=>{e.dataset.step=String(c),a(c,o[c]);let h=i?o[c].ms+1300:o[c].ms;s=setTimeout(()=>{c+1<o.length?l(c+1):i?n():l(0)},h)};return l(0),()=>clearTimeout(s)}var hh,uh,gA,gy,vA,np,vy=_t(()=>{ys();hh=(e,t,i="")=>`<span class="sc-sign sc-sign--${e} ${i}">${t}</span>`,uh=e=>`<p class="sc-ask">${e}</p>`,gA=e=>`<span class="sc-stars">${e}${Ih(wi.star,14)}</span>`,gy='<span class="sc-truck"><i></i><i></i><b></b></span>',vA={exit:()=>`${uh("Name a pizza topping")}
    <div class="sc-four">${hh("plain","Olives","is-pick")}${hh("plain","Pepperoni","is-bad")}${hh("plain","Sweetcorn")}${hh("plain","Cheese")}</div>
    <div class="sc-choice"><span class="sc-exit">Stop<b>Keep ${gA(6)}</b></span><span class="sc-on">Next question</span></div>
    <p class="sc-gone">You lose</p>`,endless:()=>'<p class="sc-count"><b>12</b><b>13</b><b>14</b><b>15</b></p><p class="sc-small">in a row</p><span class="sc-lane"></span>',satnav:()=>`<div class="sc-nav"><span class="sc-nav__arrow"></span>
      <p class="sc-say sc-say--a">Say olives.</p><p class="sc-say sc-say--b">Told you.</p><p class="sc-say sc-say--c">Say pepperoni.</p><p class="sc-say sc-say--d">I lied.</p></div>`,mirror:()=>`<div class="sc-mirror"><span class="sc-mirror__road"></span>${gy}</div><span class="sc-timer">Timer</span><span class="sc-fuel"><i></i></span>`,flat:()=>`${uh("Name an animal")}
    <p class="sc-lost"><span>A</span><span>E</span><span>T</span></p>
    <p class="sc-word sc-word--a"><i>c</i><i class="x">a</i><i class="x">t</i></p><p class="sc-word sc-word--b"><i>d</i><i>o</i><i>g</i></p>`,rush:()=>'<ol class="sc-top"><li>Pepperoni</li><li>Cheese</li><li>Mushroom</li><li>Ham</li><li>Sausage</li></ol><span class="sc-fuel"><i></i></span>',beyond:()=>'<span class="sc-sky sc-sky--a"></span><span class="sc-sky sc-sky--b"></span><span class="sc-sky sc-sky--c"></span><span class="sc-orb"></span><span class="sc-dune"></span><span class="sc-road"></span>',past:()=>'<div class="sc-days"><span>Yesterday</span><span>Two days ago</span><span>Three days ago</span></div>',same:()=>`${uh("Name a pizza topping")}
    <div class="sc-pair"><span class="sc-card"><em>You</em><b class="q">?</b><b class="m">Olives</b><b class="n">Olives</b></span><span class="sc-card"><em>Friend</em><b class="q">?</b><b class="m">Olives</b><b class="n">Ham</b></span></div>`,trap:()=>`${uh("Name a pizza topping")}
    <p class="sc-trap"><em>Trap</em><b>mushroom</b></p><p class="sc-type"><span>mushroom</span></p>${gy}`},np=e=>`<div class="scene scene--${e}" data-step="0" aria-hidden="true">${vA[e]()}</div>`});function yA(){return wa||(wa=document.createElement("div"),wa.className="sr-only",wa.setAttribute("aria-live","polite"),wa.setAttribute("aria-atomic","true"),document.body.appendChild(wa),wa)}function op(e){let t=yA();t.textContent="",setTimeout(()=>{t.textContent=e},40)}var wa,yy=_t(()=>{wa=null});var AA={};function _A(e,t){return t==="locked"||t==="next"?`<button class="btn" type="button" data-watch="${e.id}"><span>See how it plays</span></button>`:t==="free-set"?`<a class="btn" href="${e.href}"><span>Play 10 free questions</span></a>`:e.href?`<a class="btn" href="${e.href}"><span>Play</span></a>`:`<button class="btn" type="button" data-pick="${e.id}"><span>${e.id==="beyond"?"Pick a set":"Pick a game"}</span></button>`}function MA(e){let{state:t,days:i,early:r}=fs(e,os()),a=t==="locked",n=t==="next"?`Free ${Ro(i)}.`:t==="free-set"?"Supporters get new questions every game.":r&&i?`Free for everyone ${Ro(i)}.`:"";return`<article class="nsign" data-mode="${e.id}" style="--th:${e.soft}" aria-labelledby="n-${e.id}">
    <div class="nsign__board">
      <h2 class="nsign__name" id="n-${e.id}">${e.name}${a?`<span class="nsign__lock">${by}<span class="sr-only">, for supporters</span></span>`:""}</h2>
      ${np(e.id)}
      <p class="nsign__rule">${e.rule}</p>${n?`
      <p class="nsign__when">${n}</p>`:""}
      <div class="nsign__act">${_A(e,t)}</div>
    </div>
  </article>`}function wy(e,{quiet:t=!1}={}){if(e===Wi)return;Wi=e,fh();let i=[...mi.querySelectorAll(".nsign")];i.forEach((a,n)=>{a.classList.toggle("is-lit",n===e),a.inert=n!==e}),My.querySelectorAll("button").forEach((a,n)=>n===e?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")),document.querySelector('[data-go="-1"]').disabled=e===0,document.querySelector('[data-go="1"]').disabled=e===er.length-1;let r=er[e];Ty(),fh=sp(i[e].querySelector(".scene"),r,{reduced:Mo}),t||op(`${r.name}. ${r.rule}`)}function cn(e,t=!0){let i=Math.max(0,Math.min(er.length-1,e));mi.scrollTo({left:i*up(),behavior:t&&!Mo?"smooth":"instant"})}function mh(e,t=null){let i=ms(os());document.querySelector(".lanes").hidden=!i.some(a=>a.who==="friend"),er=i.filter(a=>a.who===e);let r=Math.max(0,er.findIndex(a=>a.id===t));Sy.forEach(a=>{let n=a.dataset.who===e;a.setAttribute("aria-selected",String(n)),a.tabIndex=n?0:-1}),mi.setAttribute("aria-labelledby",`tab-${e}`),mi.innerHTML=er.map(MA).join(""),My.innerHTML=er.map((a,n)=>`<button type="button" data-lamp="${n}" aria-label="${a.name}"></button>`).join(""),Wi=-1,cn(r,!1),wy(r,{quiet:!0}),gh()}function Ty(){Ey?.setPointer?.(er.length>1?Wi/(er.length-1)*1.4-.7:null)}function SA(){if(Mo)return;let e=up();[...mi.querySelectorAll(".nsign__board")].forEach((t,i)=>{let r=Math.max(-2,Math.min(2,i-mi.scrollLeft/e));t.style.transform=Math.abs(r)<.004?"":`translate3d(${(r*-26).toFixed(1)}px, ${(Math.abs(r)*14).toFixed(1)}px, ${(Math.abs(r)*-190).toFixed(1)}px) rotateY(${(r*-34).toFixed(2)}deg)`})}function gh(){SA(),wy(Math.max(0,Math.min(er.length-1,Math.round(mi.scrollLeft/up()))))}function cp(e,t){let i=document.createElement("dialog");return i.className=`sheet ${e}`,i.innerHTML=`<div class="sheet__inner">${t}</div>`,document.body.appendChild(i),i.addEventListener("click",r=>{(r.target===i||r.target.closest("[data-close]"))&&i.close()}),i.addEventListener("close",()=>{i.remove(),Wi=-1,gh()}),fh(),i.showModal(),i}function wA(e){let t=cp("watch",`${hp(e.name)}
    ${np(e.id)}
    <p class="watch__say" aria-live="polite"></p>
    <div class="watch__end" hidden>
      <p>${bA(e)}</p>
      <div class="watch__acts"><a class="btn btn--quiet" href="/supporter"><span>What supporters get</span></a><button class="link-btn" type="button" data-again>Watch again</button></div>
    </div>`);t.style.setProperty("--th",e.soft);let i=t.querySelector(".watch__say"),r=t.querySelector(".watch__end"),a=()=>{},n=()=>{r.hidden=!0,a=sp(t.querySelector(".scene"),e,{once:!0,reduced:Mo,onStep:(s,o)=>{i.textContent=o.say},onEnd:()=>{r.hidden=!1}})};t.addEventListener("close",()=>a()),t.querySelector("[data-again]").addEventListener("click",n),n()}function EA(e){if(e==="beyond"){cp("pick",`${hp("Beyond the City")}<p class="pick__sub">New questions every week. 3 tries at each set.</p><ul class="pick">${Ea.beyond.map(r=>{let a=r.limit-r.tries,n=r.escaped?"You got all 10":r.playing?"Part way through":r.tries?`Best: ${r.best} out of 10, ${a||"no"} ${a===1?"try":"tries"} left`:"Not played yet";return dh(`/play?mode=beyond&run=${r.run}`,`Set #${r.run}`,n)}).join("")}</ul>`);return}let t=Ea.yesterday,i=Ea.past.filter(r=>r.run<Ea.today-1);cp("pick",`${hp("Past games")}<p class="pick__sub">These don't count for your streak.</p><ul class="pick">
    ${dh("/play?mode=yesterday",t.run===0?"Warm-up":"Yesterday",xy(t.played))}
    ${Ea.supporter?i.map(r=>dh(`/play?mode=past&run=${r.run}`,`Game #${r.run}`,xy(r.played))).join(""):i.length?dh("/supporter","Older games","For supporters",!0):""}</ul>`)}async function dp(){mi.classList.add("is-waiting");try{Ea=await bp()}catch(e){op(e.message),mi.querySelectorAll(".nsign__act").forEach(t=>{t.innerHTML=`<p class="nsign__soon">${Wh(e.message)}</p><button class="link-btn" type="button">Try again</button>`,t.lastElementChild.onclick=dp}),mi.classList.remove("is-waiting");return}mi.classList.remove("is-waiting"),xA.setToday(Ea),mh(er[Wi].who,er[Wi].id)}var Mo,ph,xA,mi,My,Sy,by,Ea,os,er,Wi,fh,up,Ey,lp,hp,bA,xy,dh,TA,_y,Ay=_t(()=>{wp();Th();wh();Ah();Lp();gs();Dp();jh();my();vy();kh();ys();yy();vs();Mo=pn(),ph=Up(),xA=tf({store:ph,districts:mr,homeHref:"/"}),mi=document.getElementById("row"),My=document.getElementById("lamps"),Sy=[...document.querySelectorAll("[data-who]")],by='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="11" rx="2.5" fill="currentColor"/></svg>',Ea=null,os=()=>Ea||{today:Mp(new Date,Tp),supporter:!!ri(()=>ph.isSupporter(),!1)},er=[],Wi=-1,fh=()=>{};up=()=>{let e=mi.querySelectorAll(".nsign");return e.length>1?e[1].offsetLeft-e[0].offsetLeft:mi.clientWidth};Ey=null;fy(document.getElementById("world"),{reduced:Mo,store:ph,still:2}).then(e=>{Ey=e,e.setHeadColor?.(Yp((ri(()=>ph.getUnlocks(),null)||{}).car||"light")),Ty()});lp=!1;mi.addEventListener("scroll",()=>{lp||(lp=!0,requestAnimationFrame(()=>{lp=!1,gh()}))},{passive:!0});addEventListener("resize",()=>cn(Wi,!1));mi.addEventListener("keydown",e=>{e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||(e.preventDefault(),cn(Wi+(e.key==="ArrowRight"?1:-1)))});document.addEventListener("click",e=>{let t=e.target.closest("[data-go], [data-lamp], [data-who], [data-watch], [data-pick], .nsign:not(.is-lit)");t&&(t.dataset.go?cn(Wi+Number(t.dataset.go)):t.dataset.lamp?cn(Number(t.dataset.lamp)):t.dataset.who?t.getAttribute("aria-selected")!=="true"&&mh(t.dataset.who):t.dataset.watch?wA(Ch(t.dataset.watch)):t.dataset.pick&&EA(t.dataset.pick))});mi.addEventListener("click",e=>{if(e.target.closest(".is-lit"))return;let t=mi.querySelector(".is-lit")?.getBoundingClientRect();t&&e.clientX>t.right?cn(Wi+1):t&&e.clientX<t.left&&cn(Wi-1)});document.querySelector('[role="tablist"]').addEventListener("keydown",e=>{if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;let t=Sy.find(i=>i.getAttribute("aria-selected")!=="true");mh(t.dataset.who),t.focus()});hp=e=>`<div class="sheet__head"><h2>${e}</h2><button class="sheet__close" type="button" data-close aria-label="Close">${wi.close}</button></div>`,bA=e=>{let{state:t,days:i}=fs(e,os());return t==="next"?`${e.name} is free ${Ro(i)}.`:`${e.name} is for supporters.`};xy=e=>{if(!e)return"Not played yet";let t=e.summary||e;return t.status==="playing"?"Part way through":t.status==="escaped"?"You got all 10":`${t.safeCount} out of 10`},dh=(e,t,i,r=!1)=>`<li><a href="${e}"><span>${t}${r?`<span class="pick__lock">${by}</span>`:""}</span><span class="pick__note">${i}</span></a></li>`;TA=Ch(self.PAGE.hash.slice(1)),_y=ms(os()).find(e=>e.id===TA?.id)||ms(os()).find(e=>e.who==="solo")||ms(os())[0];mh(_y.who,_y.id);dp();addEventListener("pageshow",e=>{e.persisted&&dp()});document.addEventListener("visibilitychange",()=>{document.hidden?fh():document.querySelector("dialog[open]")||(Wi=-1,gh())})});var Sh=new Map,Mh=0,us=e=>parent.postMessage(e,"*"),vp=await new Promise(e=>{addEventListener("message",t=>{t.source===parent&&(t.data.kind==="hello"&&e(t.data),t.data.kind==="api"&&(Sh.get(t.data.n)?.(t.data),Sh.delete(t.data.n)))}),us({kind:"hello"})});self.TEST=vp.test;var yp="";try{yp=decodeURIComponent(location.hash.slice(1))}catch{}var[,Uy="",Dy=""]=/^(\?[^#]*)?(#.*)?$/s.exec(yp)||[];self.PAGE={search:Uy,hash:Dy};self.GO=e=>us({kind:"go",path:String(e)});var Ao={...vp.store};Object.defineProperty(self,"localStorage",{value:{getItem:e=>Ao[e]??null,setItem(e,t){Ao[e]=String(t),us({kind:"store",key:e,value:Ao[e]})},removeItem(e){delete Ao[e],us({kind:"store",key:e,value:null})}}});var Oy=self.fetch.bind(self);self.fetch=(e,t={})=>typeof e!="string"||!e.startsWith("/api/")?Oy(e,t):new Promise(i=>{Mh+=1,Sh.set(Mh,r=>i(new Response(r.body,{status:r.status,headers:{"content-type":"application/json"}}))),us({kind:"api",n:Mh,path:e,method:t.method||"GET",body:t.body})});addEventListener("click",e=>{let t=e.target.closest?.("a[href]");if(!t||e.defaultPrevented)return;let i=t.getAttribute("href");if(i.startsWith("https://ko-fi.com/")){e.preventDefault(),t.querySelector("span")?.replaceChildren("Opens your Ko-fi page");return}/^(#|https?:|mailto:)/.test(i)||(e.preventDefault(),self.GO(i))});await Promise.resolve().then(()=>(Ay(),AA));
