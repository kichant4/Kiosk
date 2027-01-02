{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('kiosk_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('kiosk_'+k,JSON.stringify(v));return true}catch(e){return false}}};

const P={
home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
unread:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5" fill="currentColor"/>',
bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
bookmarkf:'<path d="M6 3h12v18l-6-4-6 4z" fill="currentColor"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
sort:'<path d="M7 20V4M3 8l4-4 4 4M17 4v16M13 16l4 4 4-4"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
refresh:'<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
back:'<path d="M15 18l-6-6 6-6"/>',
up:'<path d="m18 15-6-6-6 6"/>',
down:'<path d="m6 9 6 6 6-6"/>',
chev:'<path d="m9 6 6 6-6 6"/>',
ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
share:'<path d="M12 3v13M7 8l5-5 5 5M5 14v7h14v-7"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
book:'<path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM20 19v2H6"/>',
paw:'<ellipse cx="12" cy="16" rx="4.6" ry="3.9"/><circle cx="5.8" cy="10.6" r="1.9"/><circle cx="9.5" cy="6.6" r="1.9"/><circle cx="14.5" cy="6.6" r="1.9"/><circle cx="18.2" cy="10.6" r="1.9"/>',
cathouse:'<path d="M3 11.5 12 4l9 7.5V21H3z"/><path d="M6.5 8.6 6 3.5l3.6 2.6M17.5 8.6l.5-5.1-3.6 2.6"/><path d="M10 21v-3.5a2 2 0 0 1 4 0V21"/>',
cathead:'<path d="M12 21c-5 0-8.5-2.8-8.5-7.2L4 3.5l5 3.4a9 9 0 0 1 6 0l5-3.4.5 10.3C20.5 18.2 17 21 12 21z"/><circle cx="9" cy="13" r=".9" fill="currentColor"/><circle cx="15" cy="13" r=".9" fill="currentColor"/><path d="M11 16h2l-1 1z"/>',
yarn:'<circle cx="12" cy="12" r="8"/><path d="M5.2 8.5c4.5 0 9 2.5 11.5 8.6M8.2 5c1.2 4.3 5 8.8 11 9.8M4.3 13.8c3.2-.8 7 .3 9.2 4.6"/><path d="M18.5 18.5c1.4 1.3 2.6 1.4 3.5.4"/>',
bookpaw:'<path d="M6 3h12v18l-6-4-6 4z"/><ellipse cx="12" cy="11.6" rx="2" ry="1.7"/><circle cx="9.4" cy="8.7" r=".9"/><circle cx="12" cy="7.5" r=".9"/><circle cx="14.6" cy="8.7" r=".9"/>',
eyeoff:'<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 22 12a17 17 0 0 1-3 3.9M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
wifi:'<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

const TOPICS={
 'Samsung & Android':[['https://news.google.com/rss/search?q=site:sammobile.com&hl=en-US&gl=US&ceid=US:en','SamMobile'],['https://9to5google.com/feed/','9to5Google'],['https://www.androidauthority.com/feed/','Android Authority']],
 'Tech':[['https://www.theverge.com/rss/index.xml','The Verge'],['https://feeds.arstechnica.com/arstechnica/index','Ars Technica'],['https://feeds.bbci.co.uk/news/technology/rss.xml','BBC Technology']],
 'World news':[['https://feeds.bbci.co.uk/news/world/rss.xml','BBC World'],['https://www.theguardian.com/world/rss','Guardian World'],['https://feeds.npr.org/1004/rss.xml','NPR World']],
 'Science':[['https://feeds.bbci.co.uk/news/science_and_environment/rss.xml','BBC Science'],['https://feeds.arstechnica.com/arstechnica/science','Ars Science'],['https://www.nasa.gov/news-release/feed/','NASA']],
 'Business':[['https://feeds.bbci.co.uk/news/business/rss.xml','BBC Business'],['https://feeds.npr.org/1006/rss.xml','NPR Business']],
 'Health':[['https://feeds.bbci.co.uk/news/health/rss.xml','BBC Health'],['https://feeds.npr.org/1128/rss.xml','NPR Health']],
 'Gaming':[['https://www.eurogamer.net/feed','Eurogamer'],['https://kotaku.com/rss','Kotaku']],
 'Sport':[['https://feeds.bbci.co.uk/sport/rss.xml','BBC Sport']],
 'Photography':[['https://www.dpreview.com/feeds/news.xml','DPReview']],
 'Apple':[['https://9to5mac.com/feed/','9to5Mac']],
 'US news':[['https://feeds.npr.org/1003/rss.xml','NPR National']],
 'California':[['https://calmatters.org/feed/','CalMatters']],
 'Foldables':[['https://news.google.com/rss/search?hl=en-US&gl=US&ceid=US:en&q=%22Galaxy%20Z%20Fold%22%20OR%20%22foldable%20phone%22','Foldable phone news']],
 'Video news':[['https://www.youtube.com/feeds/videos.xml?channel_id=UC69lYlsiYfZRmMUtJ0Hvq_Q','Interval News']],
 'Lemmy':[['https://lemmy.world/feeds/c/technology.xml?sort=Hot','Lemmy Technology'],['https://lemmy.world/feeds/c/world.xml?sort=Hot','Lemmy World'],['https://lemmy.world/feeds/c/android.xml?sort=Hot','Lemmy Android']]};
const DEFAULT_TOPICS=['Samsung & Android','Tech','World news','Science','US news','California','Lemmy','Foldables'];
const topicFeeds=t=>(TOPICS[t]||[]).map(([url,title])=>({url,title,topic:t}));
const DEFAULT_FEEDS=DEFAULT_TOPICS.flatMap(topicFeeds);
const CELEB=['celebrity','celebrities','celeb','Kardashian','red carpet','gossip','showbiz','reality TV','Love Island','influencer','royal family','A-list','entertainment'];
const ACCENTS={
 sage:{a:'#8fc59b',ai:'#10241a',bg1:'#1f2e27',bg2:'#0b1210'},
 rose:{a:'#f6a8c8',ai:'#3a0f22',bg1:'#33202b',bg2:'#120a0f'},
 sky:{a:'#93c5fd',ai:'#0b2140',bg1:'#1c2635',bg2:'#090e16'},
 amber:{a:'#f5c26b',ai:'#3a2600',bg1:'#2f281b',bg2:'#12100a'}};
const SIZES=[15,17,19,21,23];

const arr=v=>Array.isArray(v)?v:[];
let feeds=LS.get('feeds',null);if(!Array.isArray(feeds))feeds=DEFAULT_FEEDS.map(f=>({...f}));
feeds=feeds.filter(f=>f&&typeof f==='object');
let items=arr(LS.get('items',[]));
let readSet=new Set(arr(LS.get('read',[])).filter(x=>typeof x==='string'));
const normU=u=>String(u||'').trim().toLowerCase().replace(/^https?:\/\/(www\.)?/,'').replace(/\/+$/,'');
/* older Kiosk versions may have saved slightly different addresses for the built-in feeds: line them up */
for(const f of feeds){if(!f.topic||!TOPICS[f.topic])continue;
 const m=TOPICS[f.topic].find(([u,t])=>normU(u)===normU(f.url))||TOPICS[f.topic].find(([u,t])=>t===f.title);
 if(m&&m[0]!==f.url){const old=f.url;f.url=m[0];for(const i of items)if(i.feed===old)i.feed=m[0]}}
/* version 12 adds NPR National and CalMatters: switch them on once */
for(const [flag,ts] of [['added12',['US news','California']],['added12l',['Lemmy']],['added12f',['Foldables']]])
 if(LS.get('feeds',null)!==null&&!LS.get(flag,false)){for(const t of ts)for(const f of topicFeeds(t))if(!feeds.some(x=>x.url===f.url))feeds.push(f);LS.set('feeds',feeds);LS.set(flag,true)}
let saved=LS.get('saved',{});
/* catch up: "since" = when you last left Kiosk, if you were away for at least half an hour */
{const p0=LS.get('prefs',{})||{},seen=Number.isFinite(p0.seenAt)?p0.seenAt:0;
 if(seen&&Date.now()-seen>30*6e4)LS.set('prefs',Object.assign(p0,{since:seen}))}
let prefs=Object.assign({accent:'sage',size:17,sort:'new',filter:'unread',name:'Kat',last:0,muted:CELEB.slice(),cat:true,full:true,cats:[{name:'Alexander',fur:'alexander'},{name:'Matilda',fur:'matilda'}],who:'both'},LS.get('prefs',{}));
/* ---------- check saved data (it may come from a backup file) ---------- */
const isWeb=u=>typeof u==='string'&&/^https?:\/\//i.test(u.trim());
const safeLink=u=>isWeb(u)?u.trim():'';
const str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
{const D={accent:'sage',size:17,sort:'new',filter:'unread',who:'both'},p=prefs;
 if(!p||typeof p!=='object'||Array.isArray(p))prefs=p={};
 if(!Object.prototype.hasOwnProperty.call(ACCENTS,p.accent))p.accent=D.accent;
 if(!SIZES.includes(p.size))p.size=D.size;
 if(!['new','old'].includes(p.sort))p.sort=D.sort;
 if(!['unread','all'].includes(p.filter))p.filter=D.filter;
 if(!['both','0','1'].includes(p.who))p.who=D.who;
 p.name=str(p.name??'Kat',30);
 p.last=Number.isFinite(p.last)?p.last:0;
 p.cat=p.cat!==false;
 p.full=p.full!==false;
 p.listw=Number.isFinite(p.listw)?Math.min(3000,Math.max(200,p.listw)):null;
 p.listOff=p.listOff===true;
 p.since=Number.isFinite(p.since)?p.since:0;p.seenAt=Number.isFinite(p.seenAt)?p.seenAt:0;
 {const okPos=q=>q&&typeof q==='object'&&[q.x,q.y].every(n=>Number.isFinite(n)&&n>=0&&n<=1)?{x:q.x,y:q.y}:null;
  if(Array.isArray(p.catPos))p.catPos=[okPos(p.catPos[0]),okPos(p.catPos[1])];
  else{const o=okPos(p.catPos);p.catPos=o?[o,{x:o.x>.75?o.x-.25:o.x+.25,y:o.y}]:[null,null]}}
 p.order=Array.isArray(p.order)?p.order.filter(t=>typeof t==='string').slice(0,60):[];
 p.freeOnly=p.freeOnly!==false;
 p.blocked=Array.isArray(p.blocked)?p.blocked.filter(t=>typeof t==='string'&&t).slice(0,300):[];
 p.muted=Array.isArray(p.muted)?p.muted.filter(w=>typeof w==='string'&&w.trim()).map(w=>w.slice(0,40)):CELEB.slice();
 const dc=[{name:'Alexander',fur:'alexander'},{name:'Matilda',fur:'matilda'}];
 p.cats=[0,1].map(i=>{const c=Array.isArray(p.cats)&&p.cats[i]&&typeof p.cats[i]==='object'?p.cats[i]:dc[i];
  return{name:str(c.name,20),fur:typeof c.fur==='string'&&/^[a-z]+$/.test(c.fur)?c.fur:dc[i].fur}})}
const okItem=i=>i&&typeof i==='object'&&typeof i.id==='string'&&typeof i.title==='string';
const fixItem=i=>({...i,link:safeLink(i.link),img:safeLink(i.img),feed:str(i.feed,2000),html:str(i.html,15000),text:str(i.text,400),fullHtml:str(i.fullHtml,120000),author:str(i.author,80),src:str(i.src,80),srcUrl:safeLink(i.srcUrl),comments:safeLink(i.comments),savedAt:Number.isFinite(i.savedAt)?i.savedAt:0,openedAt:Number.isFinite(i.openedAt)?i.openedAt:0,nagAt:Number.isFinite(i.nagAt)?i.nagAt:0,date:Number.isFinite(i.date)?i.date:Date.now()});
feeds=feeds.filter(f=>f&&isWeb(f.url)).map(f=>({url:f.url.trim(),title:str(f.title,200),topic:str(f.topic,60)||'My feeds',err:!!f.err}));
items=Array.isArray(items)?items.filter(okItem).map(fixItem):[];
if(!saved||typeof saved!=='object'||Array.isArray(saved))saved={};
saved=Object.fromEntries(Object.entries(saved).filter(([k,v])=>okItem(v)).map(([k,v])=>[k,fixItem(v)]));
const FURS={
 alexander:{collar:'#4da3ff',fur:'#fbf8f4',edge:'#dccfc2',patch:'#eb9a4f',stripe:'#c97633',earfur:'#eb9a4f',tail:'#eb9a4f',iris:'#a8923f',eye:'#1f1a1d',line:'#4a3a33',sw:'linear-gradient(135deg,#eb9a4f 50%,#fbf8f4 50%)'},
 matilda:{fur:'#2a2830',edge:'#151318',patch:'#2a2830',stripe:'transparent',earfur:'#2a2830',tail:'#2a2830',iris:'#dfe08f',eye:'#1a2420',line:'#2a2630',shutc:'#e4dfea',whisk:'#efedf3',inner:'#6e5560',nose:'#141217',nosed:'#000',muzzle:'#fbf8f4',goatee:'#2a2830',bib:'#fbf8f4',paw:'#fbf8f4',prx:'3.3px',pry:'4.6px',sw:'linear-gradient(135deg,#2a2830 55%,#fbf8f4 55%)'},
 snow:{fur:'#f7f2ec',edge:'#d8cdc1',patch:'#f7f2ec',stripe:'transparent',earfur:'#f7f2ec',tail:'#f7f2ec',iris:'#2a2430',eye:'#2a2430',line:'#3a2e35'},
 ginger:{fur:'#f4a95e',edge:'#d6853a',patch:'#f4a95e',stripe:'#d6853a',earfur:'#f4a95e',tail:'#f4a95e',iris:'#2a2430',eye:'#2a2430',line:'#5a3216'},
 grey:{fur:'#b4b8c3',edge:'#8d92a0',patch:'#b4b8c3',stripe:'#8d92a0',earfur:'#b4b8c3',tail:'#b4b8c3',iris:'#2a2430',eye:'#2a2430',line:'#3b3d47'},
 black:{fur:'#35333d',edge:'#1f1d25',patch:'#35333d',stripe:'transparent',earfur:'#35333d',tail:'#35333d',iris:'#f5d76e',eye:'#f5d76e',line:'#e6e1ee'}};
const BASE={collar:'#ff7eb6',inner:'#ffb3cb',nose:'#f4a3a8',nosed:'#e08890',muzzle:'transparent',goatee:'transparent',bib:'transparent',prx:'4.4px',pry:'5.7px'};
function lookOf(k){const b={...BASE,...(FURS[k]||FURS.snow)};b.shutc=b.shutc||b.line;b.whisk=b.whisk||b.edge;b.paw=b.paw||b.fur;delete b.sw;return b}
function catSVG(k){const st=Object.entries(lookOf(k)).map(([n,v])=>`--${n}:${v}`).join(';');return`<svg viewBox="0 0 100 100" aria-hidden="true" style="${st}">
<defs><clipPath id="kh"><ellipse cx="50" cy="46" rx="32" ry="26"/></clipPath><clipPath id="kb"><ellipse cx="50" cy="80" rx="22" ry="15"/></clipPath></defs>
<path class="tail" d="M69 85c14 2 21-7 19-17-1-6 3-10 7-7" fill="none" stroke="var(--edge)" stroke-width="9" stroke-linecap="round"/>
<path class="tail" d="M69 85c14 2 21-7 19-17-1-6 3-10 7-7" fill="none" stroke="var(--tail)" stroke-width="6.5" stroke-linecap="round"/>
<path class="tail" d="M74 86c10 0 15-8 14-16" fill="none" stroke="var(--stripe)" stroke-width="6.5" stroke-dasharray="2.5 5"/>
<ellipse cx="50" cy="80" rx="22" ry="15" fill="var(--fur)"/>
<g clip-path="url(#kb)"><ellipse cx="66" cy="71" rx="15" ry="10" fill="var(--patch)"/><path d="M60 64l3 8M66 63l2 8" stroke="var(--stripe)" stroke-width="2" stroke-linecap="round"/><path d="M37 64Q50 94 63 64Z" fill="var(--bib)"/></g>
<ellipse cx="50" cy="80" rx="22" ry="15" fill="none" stroke="var(--edge)" stroke-width="2"/>
<ellipse cx="41" cy="93" rx="6.5" ry="4.2" fill="var(--paw)" stroke="var(--edge)" stroke-width="2"/>
<ellipse cx="59" cy="93" rx="6.5" ry="4.2" fill="var(--paw)" stroke="var(--edge)" stroke-width="2"/>
<g class="head">
<path d="M19 38Q12 9 25 8.5Q34 8.5 45 22Z" fill="var(--earfur)" stroke="var(--edge)" stroke-width="2" stroke-linejoin="round"/>
<path d="M81 38Q88 9 75 8.5Q66 8.5 55 22Z" fill="var(--earfur)" stroke="var(--edge)" stroke-width="2" stroke-linejoin="round"/>
<path d="M24.5 30Q20 15.5 27 15Q32.5 15.5 38 22.5Z" fill="var(--inner)"/><path d="M75.5 30Q80 15.5 73 15Q67.5 15.5 62 22.5Z" fill="var(--inner)"/>
<ellipse cx="50" cy="46" rx="32" ry="26" fill="var(--fur)"/>
<g clip-path="url(#kh)">
<path d="M14 62C14 32 30 17 50 17S86 32 86 62L73 59C67 53 61 46 57.5 39 55.5 34 52.5 30 50 29 47.5 30 44.5 34 42.5 39 39 46 33 53 27 59Z" fill="var(--patch)"/>
<path d="M45.5 21v6.5M50 20v8M54.5 21v6.5M30 29l5 6M70 29l-5 6M23 40l6 3M77 40l-6 3" stroke="var(--stripe)" stroke-width="2.4" stroke-linecap="round"/>
<ellipse cx="50" cy="61" rx="9.5" ry="6.5" fill="var(--muzzle)"/><ellipse cx="50" cy="66.5" rx="3.6" ry="3.2" fill="var(--goatee)"/>
</g>
<ellipse cx="50" cy="46" rx="32" ry="26" fill="none" stroke="var(--edge)" stroke-width="2"/>
<g class="eyes"><ellipse cx="37.5" cy="47" rx="5.4" ry="6.6" fill="var(--iris)"/><ellipse cx="62.5" cy="47" rx="5.4" ry="6.6" fill="var(--iris)"/><ellipse cx="37.5" cy="47.3" rx="4.4" ry="5.7" style="rx:var(--prx);ry:var(--pry)" fill="var(--eye)"/><ellipse cx="62.5" cy="47.3" rx="4.4" ry="5.7" style="rx:var(--prx);ry:var(--pry)" fill="var(--eye)"/><circle cx="39.3" cy="44.4" r="1.8" fill="#fff"/><circle cx="64.3" cy="44.4" r="1.8" fill="#fff"/></g>
<path class="shut" d="M32.5 48q5 4 10 0M57.5 48q5 4 10 0" fill="none" stroke="var(--shutc)" stroke-width="2.6" stroke-linecap="round"/>
<ellipse cx="28" cy="57" rx="5.5" ry="3.2" fill="#ff8fb3" opacity=".45"/><ellipse cx="72" cy="57" rx="5.5" ry="3.2" fill="#ff8fb3" opacity=".45"/>
<path d="M47 53.5h6L50 57z" fill="var(--nose)" stroke="var(--nosed)" stroke-width=".8" stroke-linejoin="round"/>
<path d="M44.5 58.5q2.8 3 5.5 0q2.7 3 5.5 0" fill="none" stroke="var(--line)" stroke-width="2" stroke-linecap="round"/>
<path d="M30 55l-12-2M30 59l-12 2M70 55l12-2M70 59l12 2" stroke="var(--whisk)" stroke-width="1.2" stroke-linecap="round"/>
</g>
<path d="M31 67q19 8 38 0" fill="none" stroke="#141016" stroke-width="7.6" stroke-linecap="round"/><path d="M31 67q19 8 38 0" fill="none" stroke="var(--collar)" stroke-width="5" stroke-linecap="round"/><path d="M33 66.3q17 6.6 34 0" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/>
<circle cx="50" cy="72" r="3.8" fill="#f5c26b" stroke="#c9952f" stroke-width="1.2"/>
</svg>`}
const shownCats=()=>prefs.who==='both'?[0,1]:[+prefs.who||0];
const nap=()=>`<div class="nap">${shownCats().map(i=>catSVG(prefs.cats[i].fur)).join('')}</div>`;
function renderCats(){const c=$('#cat');c.querySelectorAll('.kitty').forEach(k=>k.remove());const sh=shownCats();
 sh.forEach((i,n)=>{const b=document.createElement('button');b.className='kitty';b.dataset.cat=i;b.style.setProperty('--ki',n);b.style.setProperty('--kn',sh.length);b.setAttribute('aria-label','Pet '+(prefs.cats[i].name||'cat'));b.innerHTML=catSVG(prefs.cats[i].fur)+'<span class="zz">z</span>';c.appendChild(b)});
 c.classList.toggle('off',!prefs.cat);requestAnimationFrame(placeCats)}
let hidden=new Set(arr(LS.get('hidden',[])).filter(x=>typeof x==='string'));
const firstRun=LS.get('feeds',null)===null;
let muteRe=null;
function buildMute(){const w=prefs.muted.filter(Boolean).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));muteRe=w.length?new RegExp('(^|[^a-z0-9])('+w.join('|')+')','i'):null}
/* sites that mostly ask you to pay or sign up. Not every paywall can be spotted, so there is also a Block button */
const PAYWALLED=('law360.com nytimes.com wsj.com washingtonpost.com bloomberg.com ft.com economist.com theatlantic.com newyorker.com wired.com businessinsider.com theinformation.com '
 +'barrons.com marketwatch.com latimes.com bostonglobe.com sfchronicle.com seattletimes.com chicagotribune.com nydailynews.com mercurynews.com denverpost.com telegraph.co.uk thetimes.com thetimes.co.uk '
 +'foreignpolicy.com foreignaffairs.com hbr.org statnews.com nytimes.com puck.news politicopro.com haaretz.com scmp.com asia.nikkei.com theglobeandmail.com afr.com theaustralian.com.au seekingalpha.com bizjournals.com forbes.com medium.com').split(' ');
/* topic searches (Google News) show only these outlets while "Only free sources" is on */
const FREE=('apnews.com npr.org pbs.org bbc.com bbc.co.uk theguardian.com aljazeera.com abcnews.com abcnews.go.com cbsnews.com nbcnews.com cnbc.com axios.com thehill.com politico.com '
 +'propublica.org calmatters.org c-span.org usnews.com upi.com dw.com france24.com euronews.com cbc.ca yahoo.com '
 +'arstechnica.com techcrunch.com engadget.com 9to5google.com 9to5mac.com androidauthority.com androidcentral.com sammobile.com gsmarena.com tomsguide.com techradar.com zdnet.com theregister.com bleepingcomputer.com therecord.media eff.org '
 +'nasa.gov phys.org sciencedaily.com livescience.com space.com catster.com thedodo.com deadline.com tvline.com tvinsider.com ew.com').split(' ');
const onList=(list,h)=>list.some(d=>h===d||h.endsWith('.'+d));
const PAY_NAMES=/^(law360|the new york times|the washington post|the wall street journal|wsj|bloomberg(\.com| law)?|financial times|the economist|the atlantic|business insider|barron's|the information)\b/i;
const srcHost=i=>{try{return new URL(i.srcUrl||i.link).hostname.toLowerCase().replace(/^www\./,'')}catch(e){return''}};
const srcKey=i=>{const h=srcHost(i);return h&&h!=='news.google.com'?h:str0(i.src).toLowerCase()};
const str0=v=>typeof v==='string'?v:'';
function sourceBlocked(i){const h=srcHost(i),k=srcKey(i);
 if(k&&prefs.blocked.includes(k))return true;
 if(!prefs.freeOnly)return false;
 if(str0(i.feed).startsWith('https://news.google.com/')&&!onList(FREE,h))return true;
 return onList(PAYWALLED,h)||PAY_NAMES.test(str0(i.src))}
const shown=i=>!sourceBlocked(i)&&!hidden.has(i.id)&&!(muteRe&&muteRe.test(i.title+' '+i.text+' '+i.link));
const pool=()=>items.filter(shown);
const topicOf=fid=>(feedOf(fid)||{}).topic||'My feeds';
/* your own topic order; topics you haven't moved keep their usual place after the moved ones */
const rank=t=>{const i=prefs.order.indexOf(t);return i<0?prefs.order.length:i};
const topicsOn=()=>[...new Set(feeds.map(f=>f.topic||'My feeds'))].sort((a,b)=>rank(a)-rank(b));
let reorder=false;
function moveTopic(t,d){const a=topicsOn(),i=a.indexOf(t),j=i+d;if(i<0||j<0||j>=a.length)return;
 [a[i],a[j]]=[a[j],a[i]];prefs.order=a.concat(prefs.order.filter(x=>!a.includes(x)));persist();paintOrder();renderChips()}
function paintOrder(){const b=$('#hbody');if(b&&view.name==='home')b.innerHTML=hbodyHTML()}
const topicActive=t=>(TOPICS[t]||[]).every(([u])=>feeds.some(f=>f.url===u));
let view={name:'home'},current=null,reading=false,query='',busy=false,status='',demo=false,navIds=[],seen=new Set();
const wide=()=>innerWidth>=700;

/* ---------- storage ---------- */
let pt=0;
function persist(){clearTimeout(pt);pt=setTimeout(()=>{
 LS.set('feeds',feeds.map(({url,title,err,topic})=>({url,title,err,topic})));
 LS.set('hidden',[...hidden].slice(-3000));
 LS.set('prefs',prefs);
 LS.set('saved',saved);
 LS.set('read',[...readSet].slice(-4000));
 const real=items.filter(i=>!i.sample);
 if(!LS.set('items',real)) LS.set('items',real.map(i=>({...i,html:i.html.slice(0,1500)})));
},250)}

/* ---------- helpers ---------- */
const first=(n,t)=>n&&n.getElementsByTagName(t)[0];
const txt=n=>n?n.textContent.trim():'';
const strip=h=>{if(!h)return'';const d=new DOMParser().parseFromString(h,'text/html');return(d.body.textContent||'').replace(/\s+/g,' ').trim()};
const feedOf=id=>feeds.find(f=>f.url===id);
const feedName=id=>(feedOf(id)||{}).title||(id&&id.startsWith('http')?new URL(id).hostname.replace(/^www\./,''):'Sample');
function hue(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h}
const feedColor=id=>`hsl(${hue(id||'x')} 60% 66%)`;
const sameDay=(a,b)=>a.toDateString()===b.toDateString();
const isToday=ts=>sameDay(new Date(ts),new Date());
function ago(ts){const m=Math.round((Date.now()-ts)/6e4);if(m<1)return'just now';if(m<60)return m+(m==1?' minute':' minutes')+' ago';const h=Math.round(m/60);if(h<24)return h+(h==1?' hour':' hours')+' ago';const d=Math.round(h/24);return d+(d==1?' day':' days')+' ago'}
const fmtDate=ts=>new Date(ts).toLocaleString(undefined,{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function label(ts){const d=new Date(ts),now=new Date();if(sameDay(d,now)){const h=d.getHours();return h<5?'Overnight':h<12?'Morning':h<17?'Afternoon':'Evening'}const y=new Date(now);y.setDate(now.getDate()-1);if(sameDay(d,y))return'Yesterday';return d.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'short'})}
function toast(m){if(prefs.cat)return say(m);const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2400)}
const byId=id=>items.find(i=>i.id===id)||saved[id];

/* ---------- sanitizing feed HTML ---------- */
const OK=new Set('P A IMG UL OL LI H2 H3 H4 H5 BLOCKQUOTE EM STRONG B I U BR FIGURE FIGCAPTION PRE CODE HR TABLE THEAD TBODY TR TD TH SPAN DIV SMALL SUP SUB PICTURE'.split(' '));
const DROP=new Set('SCRIPT STYLE IFRAME OBJECT EMBED FORM INPUT BUTTON NOSCRIPT svg SVG VIDEO AUDIO SOURCE LINK META TEMPLATE'.split(' '));
function walk(el){for(const c of[...el.children]){
 if(DROP.has(c.tagName)){c.remove();continue}
 if(!OK.has(c.tagName)){walk(c);c.replaceWith(...c.childNodes);continue}
 if(c.tagName==='IMG'&&(c.getAttribute('width')==='1'||c.getAttribute('height')==='1')){c.remove();continue}
 for(const a of[...c.attributes]){const n=a.name;if(!((n==='href'&&c.tagName==='A')||(n==='src'&&c.tagName==='IMG')||n==='alt'))c.removeAttribute(n)}
 if(c.tagName==='A'){if(!/^https?:/i.test(c.getAttribute('href')||''))c.removeAttribute('href');c.setAttribute('target','_blank');c.setAttribute('rel','noopener noreferrer')}
 if(c.tagName==='IMG'){if(!/^https?:/i.test(c.getAttribute('src')||'')){c.remove();continue}c.setAttribute('loading','lazy');c.setAttribute('referrerpolicy','no-referrer')}
 walk(c)}}
function clean(html){const d=new DOMParser().parseFromString(html||'','text/html');walk(d.body);return d.body.innerHTML}

/* ---------- fetching & parsing ---------- */
const RELAYS=[u=>'https://api.allorigins.win/raw?url='+encodeURIComponent(u),u=>'https://api.codetabs.com/v1/proxy?quest='+encodeURIComponent(u)];
/* Copies of the feeds that Kiosk's GitHub helper fetches every half hour, stored next to the app */
let cacheIdx=null;
const slugOf=u=>u.replace(/[^A-Za-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,150)+'.txt';
async function loadIdx(){try{const r=await fetch('feeds/index.json',{cache:'no-store'});cacheIdx=r.ok?await r.json():{}}catch(e){cacheIdx={}}}
const cacheKey=url=>!cacheIdx?null:cacheIdx[url]?url:Object.keys(cacheIdx).find(k=>normU(k)===normU(url))||null;
async function fromCache(url){
 const k=cacheKey(url);if(!k)return null;
 try{const r=await fetch('feeds/'+slugOf(k),{cache:'no-store'});if(r.ok){const s=await r.text();if(s&&s.includes('<'))return s}}catch(e){}
 return null}
async function tryFetch(u){
 try{const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);
  const r=await fetch(u,{signal:c.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});clearTimeout(t);
  if(r.ok){const s=await r.text();if(s&&s.includes('<'))return s}}catch(e){}
 return null}
/* Order: fresh GitHub copy, the site itself, any older GitHub copy, and only then a public relay */
async function getText(url){
 if(!isWeb(url))throw new Error('not a web address');
 if(cacheIdx===null)await loadIdx();
 const k=cacheKey(url),fresh=k&&Date.now()-cacheIdx[k]*1000<3*36e5;
 if(fresh){const s=await fromCache(url);if(s)return s}
 let s=await tryFetch(url);if(s)return s;
 s=await fromCache(url);if(s)return s;
 for(const p of RELAYS){s=await tryFetch(p(url));if(s)return s}
 throw new Error('unreachable');
}
async function eachLimited(arr,fn,n=4){let i=0;await Promise.all(Array.from({length:Math.min(n,arr.length)},async()=>{while(i<arr.length)await fn(arr[i++])}))}
function parseItem(n,fid){
 let link='';
 for(const l of n.getElementsByTagName('link')){const h=l.getAttribute('href');const rel=l.getAttribute('rel');
  if(h){if(!rel||rel==='alternate'){link=h;break}}else if(txt(l)){link=txt(l);break}}
 const guid=txt(first(n,'guid'))||txt(first(n,'id'));
 if(!link&&/^https?:/.test(guid))link=guid;
 const raw=txt(first(n,'content:encoded'))||txt(first(n,'content'))||txt(first(n,'description'))||txt(first(n,'summary'));
 const ds=txt(first(n,'pubDate'))||txt(first(n,'published'))||txt(first(n,'updated'))||txt(first(n,'dc:date'));
 let date=Date.parse(ds);if(isNaN(date))date=Date.now();
 const au=first(n,'author');
 const author=txt(first(n,'dc:creator'))||(au?(txt(first(au,'name'))||txt(au)):'');
 let img='';
 for(const t of['media:thumbnail','media:content','enclosure']){
  for(const m of n.getElementsByTagName(t)){const u=m.getAttribute('url');const ty=(m.getAttribute('type')||'')+(m.getAttribute('medium')||'');
   if(u&&(t==='media:thumbnail'||/image/.test(ty)||/\.(jpe?g|png|webp|gif)/i.test(u))){img=u;break}}
  if(img)break}
 if(!img){const mm=raw.match(/<img[^>]+src=["']([^"']+)/i);if(mm)img=mm[1].replace(/&amp;/g,'&')}
 if(!img){const bi=txt(first(n,'News:Image'));if(isWeb(bi))img=bi}
 let title=strip(txt(first(n,'title')));if(/news\.google\.com/.test(fid))title=title.replace(/\s+-\s+[^-]+$/,'');
 link=safeLink(unwrap(link));
 let comments='';
 if(/\/feeds\/(c|u)\/[^/]+\.xml|\/feeds\/(all|local)\.xml/.test(fid)){
  comments=link;
  for(const e of n.getElementsByTagName('enclosure')){const u=safeLink(e.getAttribute('url')||'');if(u&&!/image|video/.test(e.getAttribute('type')||'')){link=u;break}}
  if(link===comments)comments='';
 }
 const src=strip(txt(first(n,'source'))||txt(first(n,'News:Source'))).slice(0,80);
 const srcUrl=safeLink((first(n,'source')||{getAttribute:()=>''}).getAttribute('url')||'');
 return{id:guid||link,feed:fid,title,link,date,author:strip(author).slice(0,80),src,srcUrl,comments,
  img:safeLink(img),html:raw.slice(0,15000),text:strip(raw).slice(0,400)};
}
/* Bing wraps each story link in a click-counter address: use the real article address inside it */
function unwrap(u){try{const x=new URL(u);if(/(^|\.)bing\.com$/i.test(x.hostname)){const r=x.searchParams.get('url');if(isWeb(r))return r.trim()}}catch(e){}return u}
function parseFeed(xml,fid){
 const d=new DOMParser().parseFromString(xml.trim().replace(/^﻿/,''),'application/xml');
 if(d.getElementsByTagName('parsererror').length)throw new Error('bad xml');
 const root=d.documentElement.nodeName.toLowerCase();
 const nodes=[...d.getElementsByTagName('item'),...d.getElementsByTagName('entry')];
 if(!nodes.length&&!/rss|feed|rdf/.test(root))throw new Error('not a feed');
 const ch=first(d,'channel')||d.documentElement;
 const tn=[...ch.children].find(c=>c.nodeName==='title');
 return{title:strip(txt(tn)),items:nodes.slice(0,fid.startsWith('https://news.google.com/')?100:50).map(n=>parseItem(n,fid)).filter(i=>i.title&&i.id)};
}
function merge(fid,arr){
 const map=new Map(items.filter(i=>i.feed===fid&&!i.sample).map(i=>[i.id,i]));
 for(const it of arr)map.set(it.id,it);
 const cutoff=Date.now()-21*864e5;
 const keep=[...map.values()].filter(i=>i.date>cutoff&&!sourceBlocked(i)).sort((a,b)=>b.date-a.date).slice(0,(feedOf(fid)||{}).topic==='My topics'?15:50);
 items=items.filter(i=>i.feed!==fid&&!i.sample).concat(keep);
}
/* My topics: the words in topics.txt, turned into news searches by the GitHub helper */
async function syncTopics(){
 let list;
 try{const r=await fetch('feeds/topics.json',{cache:'no-store'});if(!r.ok)return;list=await r.json()}catch(e){return}
 if(!Array.isArray(list))return;
 const want=list.filter(t=>t&&typeof t.url==='string'&&t.url.startsWith('https://news.google.com/rss/search?')&&str(t.title,80).trim()).slice(0,40);
 feeds=feeds.filter(f=>f.topic!=='My topics'||want.some(t=>t.url===f.url));
 for(const t of want)if(!feeds.some(f=>f.url===t.url))feeds.push({url:t.url,title:str(t.title,80).trim(),topic:'My topics'});
 /* same order as the lines in topics.txt */
 const line=u=>want.findIndex(t=>t.url===u);
 const mine=feeds.filter(f=>f.topic==='My topics').sort((x,y)=>line(x.url)-line(y.url));let n=0;
 feeds=feeds.map(f=>f.topic==='My topics'?mine[n++]:f);
}
async function refresh(){
 if(busy)return;busy=true;let ok=0,done=0;const before=new Set(items.map(i=>i.id));say('Fetching your stories…',60000);status=`Updating 0/${feeds.length}`;renderRail();renderHomeBits();
 await loadIdx();await syncTopics();
 await eachLimited(feeds,async f=>{
  try{const p=parseFeed(await getText(f.url),f.url);if(!f.title&&p.title)f.title=p.title;merge(f.url,p.items);f.err=false;ok++}
  catch(e){f.err=true}
  done++;status=`Updating ${done}/${feeds.length}`;renderHomeBits();
 });
 busy=false;status='';
 if(ok){demo=false;items=items.filter(i=>!i.sample);prefs.last=Date.now()}
 else if(!items.length)loadDemo();
 items=items.filter(i=>i.sample||feeds.some(f=>f.url===i.feed));
 persist();render();
 const fresh=pool().filter(i=>!before.has(i.id)&&!readSet.has(i.id)).length,miss=feeds.length-ok;
 const tail=ok&&miss?` (${miss} ${miss==1?'feed':'feeds'} didn’t answer)`:'';
 hop();toast(!ok?'I couldn’t reach your feeds. Try again soon?':fresh?`Found ${fresh} new ${fresh==1?'story':'stories'}!${tail}`:`No new stories. Back to napping.${tail}`);
}
function lemmyFeed(u){
 let m=u.match(/^!?([A-Za-z0-9_]+)@([A-Za-z0-9.-]+\.[A-Za-z]{2,})$/);if(m)return`https://${m[2]}/feeds/c/${m[1]}.xml?sort=Hot`;
 m=u.match(/^(?:https?:\/\/)?([A-Za-z0-9.-]+\.[A-Za-z]{2,})\/c\/([A-Za-z0-9_]+)(?:@([A-Za-z0-9.-]+\.[A-Za-z]{2,}))?\/?$/);
 if(m&&/lemmy|lemm\.ee|sh\.itjust|beehaw|feddit|programming\.dev|midwest\.social|startrek\.website|lemmy\.zip/i.test(m[1]))return`https://${m[3]||m[1]}/feeds/c/${m[2]}.xml?sort=Hot`;
 return null}
async function addFeed(url){
 url=(url||'').trim();if(!url)return;{const l=lemmyFeed(url);if(l)url=l}if(!/^https?:\/\//i.test(url))url='https://'+url;
 if(feeds.some(f=>f.url===url))return toast('Already in your feeds');
 toast('Looking for a feed…');
 try{
  let xml=await getText(url),p;
  try{p=parseFeed(xml,url)}catch(e){
   const d=new DOMParser().parseFromString(xml,'text/html');
   const l=d.querySelector('link[type="application/rss+xml"],link[type="application/atom+xml"]');
   if(!l)throw e;url=new URL(l.getAttribute('href'),url).href;
   if(feeds.some(f=>f.url===url))return toast('Already in your feeds');
   p=parseFeed(await getText(url),url)}
  feeds.push({url,title:p.title||new URL(url).hostname.replace(/^www\./,''),topic:'My feeds'});
  if(demo){demo=false;items=items.filter(i=>!i.sample)}
  merge(url,p.items);persist();render();renderSheet();toast('Added '+feedName(url));
 }catch(e){toast('Couldn’t find a feed at that address')}
}

/* ---------- web search: opens Google News in the browser ---------- */
const newsSearchUrl=q=>'https://news.google.com/search?hl=en-US&gl=US&ceid=US:en&q='+encodeURIComponent(q.slice(0,120));
/* ---------- news channel search: feeds you follow and the built-in outlets ---------- */
const builtIn=()=>Object.entries(TOPICS).filter(([t])=>t!=='Foldables').flatMap(([,a])=>a.map(([url,title])=>({url,title,site:''})));
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return''}};
function chanHTML(){
 const q=query.toLowerCase();if(q.length<2)return'';
 const seen=new Set(),list=[];
 const add=x=>{const k=normU(x.url);if(!seen.has(k)){seen.add(k);list.push(x)}};
 feeds.filter(f=>(f.title||f.url).toLowerCase().includes(q)).forEach(f=>add({url:f.url,title:f.title||f.url,site:'',mine:f.url}));
 const have=x=>{const f=feeds.find(f=>normU(f.url)===normU(x.url));return f?{...x,mine:f.url}:x};
 builtIn().filter(x=>x.title.toLowerCase().includes(q)).forEach(x=>add(have(x)));
 const rows=list.map(x=>x.mine
  ?`<button class="feed" data-feed="${esc(x.mine)}"><span>${esc(x.title)}</span><small>following</small>${ic('chev')}</button>`
  :`<button class="feed" data-act="addchan" data-url="${esc(x.url)}"><span>${esc(x.title)}</span><small>${esc(x.site||hostOf(x.url))}</small>${ic('plus')}</button>`).join('');
 return rows?`<div class="grp">News channels</div>${rows}`:'';
}
/* outlets known for straight news reporting get a badge on stories saved from earlier web searches */
const TRUSTED_SITES=['npr.org','apnews.com','reuters.com','bbc.com','bbc.co.uk','pbs.org','calmatters.org'];
const TRUSTED_NAMES=/\b(NPR|Associated Press|AP News|Reuters|BBC|PBS|CalMatters)\b/i;
function trusted(it){let h='';try{h=new URL(it.link).hostname.toLowerCase()}catch(e){}
 return TRUSTED_SITES.some(d=>h===d||h.endsWith('.'+d))||TRUSTED_NAMES.test(it.src||'')}
/* add the website a story came from (Kiosk looks for its feed) */
function followSite(it){const l=safeLink(it&&it.link);if(!l)return;try{addFeed(new URL(l).origin)}catch(e){}}

/* ---------- sample stories (only when no feed can be reached) ---------- */
function loadDemo(){
 demo=true;const h=36e5,now=Date.now();
 const S=[
  ['SamMobile',.3,'Hands-on: a week of reading news on a big foldable screen','Two panes, one thumb. What changes when your news app knows the phone is open.'],
  ['BBC News',.8,'City council approves riverside cycle lane after long consultation','The new route will link the station with the old market district, with work due to start in spring.'],
  ['The Verge',1.5,'The best e-ink tablets for reading this winter','We tried six of them on the train, in bed and in direct sun.'],
  ['Ars Technica',2.4,'Researchers map how deep-sea vents feed life in total darkness','A new survey finds far more microbial diversity than expected around active vents.'],
  ['9to5Google',4,'Chrome on Android gets smarter tab groups for large screens','Tablets and foldables now show groups side by side when there is room.'],
  ['Android Authority',6,'Five settings to change on a new foldable first','Start with the taskbar, then the cover-screen layout and app scaling.'],
  ['BBC News',20,'Library opens late on Fridays after record winter visits','Staff say the late opening has been popular with students and shift workers.'],
  ['The Verge',27,'Why RSS readers are having a quiet comeback','People want a feed they control, in order, with no algorithm.']];
 items=S.map(([fn,ago,t,d],k)=>{const f=feeds.find(x=>x.title===fn);return{id:'sample-'+k,sample:true,feed:f?f.url:'sample',title:t,link:'https://example.com/',date:now-ago*h,author:'Sample',img:'',html:`<p>${d}</p><p>This is a sample story. Live articles from your feeds appear here once Kiosk can reach them.</p>`,text:d}});
}


/* ---------- full stories (reader view, done on this phone) ---------- */
/* videos and Google News redirect links have no article page Kiosk can read */
const noFull=u=>/^https?:\/\/((www\.)?youtube\.com|news\.google\.com)\//i.test(u);
const full=new Map();
const bodyOf=it=>{const f=full.get(it.id);const h=f&&f.state==='ok'?f.html:it.fullHtml||it.html;return clean(h)};
function fullNote(it){
 if(!prefs.full||it.sample||it.fullHtml||!safeLink(it.link)||noFull(it.link))return'';
 const f=full.get(it.id);
 if(!f||f.state==='loading')return'<p class="note fullnote" id="fullnote">Fetching the full story…</p>';
 if(f.state==='fail')return'<p class="note fullnote" id="fullnote">Only the summary is available here. Tap “Read on the site” for the rest.</p>';
 return'';
}
async function fetchArticle(url){
 let s=await tryFetch(url);
 if(!s)for(const p of RELAYS){s=await tryFetch(p(url));if(s)break}
 if(!s||s.length>5e6)return null;
 return s;
}
async function loadFull(it){
 if(!it||!prefs.full||it.sample||it.fullHtml||!safeLink(it.link)||noFull(it.link))return;
 const id=it.id,f0=full.get(id);if(f0&&f0.state!=='fail')return;
 full.set(id,{state:'loading'});
 let res={state:'fail'};
 try{
  const page=await fetchArticle(safeLink(it.link));
  if(page&&typeof Readability==='function'){
   const d=new DOMParser().parseFromString(page,'text/html');
   const base=d.createElement('base');base.href=safeLink(it.link);(d.head||d.documentElement).prepend(base);
   const a=new Readability(d,{charThreshold:300}).parse();
   const words=a&&a.textContent?a.textContent.trim().split(/\s+/).length:0;
   if(a&&a.content&&words>120&&words>it.text.split(/\s+/).length*1.5)res={state:'ok',html:clean(a.content).slice(0,120000)};
  }
 }catch(e){}
 full.set(id,res);
 if(res.state==='ok'&&saved[id]){saved[id].fullHtml=res.html;persist()}
 if(current&&current.id===id){
  const c=$('#content'),n=$('#fullnote');
  if(res.state==='ok'&&c){c.innerHTML=bodyOf(current);const h=$('#reader .hero');if(h&&c.innerHTML.includes(current.img.split('?')[0]))h.remove();if(n)n.remove();say('Here’s the whole story!',2200)}
  else if(n)n.outerHTML=fullNote(current);
 }
}

/* ---------- lists ---------- */
function counts(){let today=0,unread=0,fresh=0;const t=sinceTs();for(const i of pool()){if(!readSet.has(i.id)){unread++;if(isToday(i.date))today++;if(i.date>t)fresh++}}return{today,unread,fresh,saved:Object.keys(saved).length}}
const unreadIn=fid=>pool().filter(i=>i.feed===fid&&!readSet.has(i.id)).length;
const unreadTopic=t=>pool().filter(i=>topicOf(i.feed)===t&&!readSet.has(i.id)).length;
const sortIt=a=>a.slice().sort((x,y)=>prefs.sort==='new'?y.date-x.date:x.date-y.date);
const sinceTs=()=>prefs.since||Date.now()-24*36e5;
const catchList=()=>pool().filter(i=>i.date>sinceTs()&&(!readSet.has(i.id)||seen.has(i.id)));
function listFor(v){
 if(v.name==='saved')return sortIt(Object.values(saved));
 if(v.name==='catchup')return catchList().sort((x,y)=>x.date-y.date);
 let a=pool();
 if(v.name==='today')a=a.filter(i=>isToday(i.date));
 if(v.name==='feed')a=a.filter(i=>i.feed===v.feed);
 if(v.name==='topic')a=a.filter(i=>topicOf(i.feed)===v.topic);
 const keep=i=>!readSet.has(i.id)||seen.has(i.id);
 if(v.name==='unread'||prefs.filter==='unread')a=a.filter(keep);
 return sortIt(a);
}
function searchList(){const q=query.toLowerCase();return sortIt(pool().concat(Object.values(saved).filter(s=>!items.some(i=>i.id===s.id))).filter(i=>(i.title+' '+i.text+' '+feedName(i.feed)).toLowerCase().includes(q)))}
const visible=()=>view.name==='home'?(query?searchList():[]):listFor(view);
const viewTitle=()=>view.name==='feed'?feedName(view.feed):view.name==='topic'?view.topic:{today:'Today',unread:'Unread',saved:'Saved',catchup:'Catch up'}[view.name];

function rowHTML(it){
 return `<button class="art${readSet.has(it.id)&&view.name!=='saved'?' read':''}${current&&current.id===it.id?' on':''}" data-id="${esc(it.id)}">
 <div><div class="m"><i style="background:${feedColor(it.feed)}"></i>${esc(it.src||feedName(it.feed))}${it.src&&!feedOf(it.feed)&&trusted(it)?' <span class="tb">trusted</span>':''} · ${ago(it.date)}</div><div class="t">${esc(it.title)}</div></div>
 ${it.img?`<img class="th" src="${esc(it.img)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}</button>`;
}
function groupsHTML(a){
 if(!a.length)return`<div class="none">${nap()}${view.name==='saved'?'Nothing saved yet. Tap the bookmark on any story to keep it here.':view.name==='catchup'?'You’re all caught up! Nothing new since you were last here.':prefs.filter==='unread'&&view.name!=='unread'?'All caught up. Switch to All to see read stories.':'All caught up.'}</div>`;
 let last='',out='';
 for(const it of a){const l=label(it.date);if(l!==last){out+=`<div class="grp">${esc(l)}</div>`;last=l}out+=rowHTML(it)}
 return out;
}
const updatedText=()=>status||(prefs.last?'Updated '+ago(prefs.last):'Not updated yet');
function hbodyHTML(){
 if(query){const r=searchList();return`${chanHTML()}${webHTML()}<div class="grp">In your Kiosk · ${r.length}</div>${r.map(rowHTML).join('')||'<p class="note wnote">None of your stories match.</p>'}`}
 const c=counts();
 return `<div class="tiles">
 <button class="tile big" data-go="today"><svg class="pm" viewBox="0 0 24 24" aria-hidden="true">${P.paw}</svg><svg class="pm pm2" viewBox="0 0 24 24" aria-hidden="true">${P.paw}</svg>Today<div><b>${c.today}</b>unread today</div></button>
 <button class="tile" data-go="unread">Unread<b>${c.unread}</b></button>
 <button class="tile" data-go="saved">Saved<b>${c.saved}</b></button>
 <button class="tile wide" data-go="catchup"><span>Catch up<small>${prefs.since?'since you were last here, '+ago(prefs.since):'from the last day'}</small></span><b>${c.fresh}</b></button></div>
 <div class="sec"><h2>Your topics</h2><small id="upd">${feeds.length} feeds · ${esc(updatedText())}</small><button class="reo" data-act="reorder" aria-pressed="${reorder}">${reorder?'Done':'Reorder'}</button></div>
 ${reorder?topicsOn().map((t,i,a)=>`<div class="mvrow"><span>${esc(t)}</span><button class="ib" data-mv="${esc(t)}" data-d="-1" aria-label="Move ${esc(t)} up"${i?'':' disabled'}>${ic('up')}</button><button class="ib" data-mv="${esc(t)}" data-d="1" aria-label="Move ${esc(t)} down"${i<a.length-1?'':' disabled'}>${ic('down')}</button></div>`).join(''):topicsOn().map(t=>`<button class="topic" data-topic="${esc(t)}"><span>${esc(t)}</span><span class="n">${unreadTopic(t)||''}</span>${ic('chev')}</button>
  ${feeds.filter(f=>(f.topic||'My feeds')===t).map(f=>`<button class="feed sub" data-feed="${esc(f.url)}"><span>${esc(f.title||f.url)}</span>${f.err?'<small class="err">couldn’t load</small>':''}<span class="n">${unreadIn(f.url)||''}</span>${ic('chev')}</button>`).join('')}`).join('')}
 ${feeds.length?'':'<p class="none">No topics yet. Tap + to choose what you want to read.</p>'}
 <button class="pick" data-act="topics">${ic('plus')} Choose topics and block words</button>`;
}
function webHTML(){
 return`<div class="grp">From the web</div><a class="pick wpick" href="${esc(newsSearchUrl(query))}" target="_blank" rel="noopener noreferrer">${ic('search')} Search Google News for “${esc(query)}” ${ic('ext')}</a>`;
}
/* a saved story you haven't gone back to after 3 days (asked about once every 3 days at most) */
const DAY=864e5;
function nagId(){const now=Date.now();const c=Object.values(saved).filter(s=>s.savedAt&&!s.openedAt&&now-s.savedAt>3*DAY&&now-(s.nagAt||0)>3*DAY).sort((a,b)=>a.savedAt-b.savedAt)[0];return c?c.id:null}
function nagHTML(){const id=nagId();if(!id)return'';const s=saved[id],d=Math.floor((Date.now()-s.savedAt)/DAY);
 return`<div class="remind"><div class="note">Saved ${d} days ago and not read yet</div><button class="rt2" data-id="${esc(id)}">${esc(s.title)}</button><div class="row"><button class="ghost" data-id="${esc(id)}">Read it now</button><button class="ghost" data-act="snooze" data-sid="${esc(id)}">Remind me later</button></div></div>`}
function homeHTML(){
 const h=new Date().getHours(),g=h<5?'Good night':h<12?'Good morning':h<17?'Good afternoon':'Good evening';
 return `${demo?'<div class="banner">Showing sample stories: your feeds couldn’t be reached from here. Open Kiosk in Chrome on your phone to load live news.</div>':''}
 <h1 class="hello">${g}${prefs.name?', '+esc(prefs.name):''}</h1>
 <label class="search">${ic('search')}<input id="q" type="search" placeholder="Search stories and channels" value="${esc(query)}" enterkeyhint="search" autocomplete="off"></label>
 ${query?'':nagHTML()}<div id="hbody">${hbodyHTML()}</div>`;
}
function listHTML(){
 const a=listFor(view),un=a.filter(i=>!readSet.has(i.id)).length;
 const seg=view.name==='today'||view.name==='feed'||view.name==='topic'?`<div class="seg"><button data-filter="unread" class="${prefs.filter==='unread'?'on':''}">Unread</button><button data-filter="all" class="${prefs.filter==='all'?'on':''}">All</button></div>`:'';
 return `<div class="lh"><div class="vt">${esc(viewTitle())}</div><div class="bar"><span class="c">${view.name==='saved'?a.length+' saved':un+' unread'}</span>${seg}${view.name!=='saved'?`<button class="ib" data-act="markall" aria-label="Mark all as read">${ic('paw')}</button>`:''}</div></div>${groupsHTML(a)}`;
}
/* YouTube stories play in the reader */
const ytId=u=>{const m=String(u||'').match(/^https?:\/\/(?:www\.)?youtube\.com\/(?:watch\?v=|shorts\/)([A-Za-z0-9_-]{6,20})/);return m?m[1]:''};
function readerHTML(){
 if(!current)return`<div class="empty"><div>${ic('book')}<p>Pick a story to read it here.</p></div></div>`;
 const it=current,s=!!saved[it.id],k=navIds.indexOf(it.id),html=bodyOf(it);
 const vid=ytId(it.link),player=vid?`<iframe class="yt" data-v="${vid}" src="https://www.youtube-nocookie.com/embed/${vid}?playsinline=1" title="Video player" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:'';
 const hero=!vid&&it.img&&!html.includes(it.img.split('?')[0])?`<img class="hero" src="${esc(it.img)}" alt="" referrerpolicy="no-referrer">`:'';
 return `<div class="rtop"><button class="ib back" data-act="close" aria-label="Back">${ic('back')}</button><button class="ib wonly${prefs.listOff?' on':''}" data-act="listtoggle" id="listbtn" aria-pressed="${prefs.listOff}" aria-label="${prefs.listOff?'Show story list':'Hide story list'}" title="${prefs.listOff?'Show story list':'Hide story list'}">${ic('panel')}</button><span class="sp"></span>
 <button class="ib" data-act="hide" aria-label="Hide this story" title="Not interested">${ic('eyeoff')}</button>
 <button class="ib" data-act="size" aria-label="Text size">Aa</button>
 <button class="ib${s?' on':''}" data-act="save" id="savebtn" aria-label="${s?'Unsave':'Save'}">${ic(s?'bookmarkf':'bookmark')}</button>
 <button class="ib" data-act="share" aria-label="Share">${ic('share')}</button>
 ${safeLink(it.link)?`<a class="ib" href="${esc(safeLink(it.link))}" target="_blank" rel="noopener noreferrer" aria-label="Open original">${ic('ext')}</a>`:''}</div>
 <div class="rbody" id="rbody">${hero}<div class="rin">
 <div class="rmeta">${esc(it.src||feedName(it.feed))} · ${esc(fmtDate(it.date))}</div>
 <h1 class="rt">${esc(it.title)}</h1>${it.author?`<div class="rby">By ${esc(it.author)}</div>`:''}<div class="rule"></div>
 ${player}<div class="content" id="content">${html||'<p>'+esc(it.text)+'</p>'}</div>${fullNote(it)}
 ${safeLink(it.link)?`<a class="btn" href="${esc(safeLink(it.link))}" target="_blank" rel="noopener noreferrer">${vid?'Open in YouTube':'Read on the site'} ${ic('ext')}</a>`:''}
 ${safeLink(it.comments)?`<a class="btn ghostbtn" href="${esc(safeLink(it.comments))}" target="_blank" rel="noopener noreferrer">Comments on Lemmy ${ic('ext')}</a>`:''}
 ${!it.sample&&srcKey(it)?`<button class="btn ghostbtn" data-act="blocksrc">${ic('eyeoff')} Block ${esc(it.src||feedName(it.feed))}</button>`:''}
 ${!it.sample&&safeLink(it.link)&&!feedOf(it.feed)?`<button class="btn ghostbtn" data-act="followsite">${ic('plus')} Add ${esc(it.src||new URL(safeLink(it.link)).hostname.replace(/^www\./,''))} to my feeds</button>`:''}</div></div>
 <div class="rnav"><button class="ib" data-act="prev" aria-label="Previous story"${k<=0?' disabled style="opacity:.35"':''}>${ic('up')}</button>
 <span class="note">${k>=0?(k+1)+' of '+navIds.length:''}</span>
 <button class="ib" data-act="next" aria-label="Next story"${k<0||k>=navIds.length-1?' disabled style="opacity:.35"':''}>${ic('down')}</button></div>`;
}

/* ---------- rail, chips ---------- */
function renderRail(){
 const c=counts(),nb=(v,icn,lab,n)=>`<button class="rb${view.name===v?' on':''}" data-go="${v}">${ic(icn)}${lab}${n?`<em>${n>99?'99+':n}</em>`:''}</button>`;
 const r=$('#rail'),bat=r.querySelector('.bat');
 r.innerHTML=`<div class="clock" id="clock"></div><div class="bat" id="bat"></div>
 <button class="rb" data-act="settings" aria-label="Settings">${ic('gear')}</button>
 <button class="rb${busy?' busy':''}" data-act="refresh" aria-label="Refresh">${ic('refresh')}</button>
 <button class="rb" data-act="sort" aria-label="Sort ${prefs.sort==='new'?'oldest':'newest'} first">${ic('sort')}<span>${prefs.sort==='new'?'Newest':'Oldest'}</span></button>
 <button class="rb add" data-act="add" aria-label="Add feed">${ic('paw')}</button>
 <div class="sp"></div>
 ${nb('home','cathouse','Home')}${nb('today','cathead','Today',c.today)}${nb('unread','yarn','Unread')}${nb('saved','bookpaw','Saved')}`;
 if(bat)r.querySelector('.bat').replaceWith(bat);else drawBat();
 tick();
}
function renderChips(){
 $('#chips').innerHTML=feeds.slice().sort((a,b)=>topicsOn().indexOf(a.topic||'My feeds')-topicsOn().indexOf(b.topic||'My feeds')).map(f=>{const n=unreadIn(f.url);return`<button data-feed="${esc(f.url)}" class="${view.name==='feed'&&view.feed===f.url?'on':''}">${esc(f.title||f.url)}${n?`<b>${n}</b>`:''}</button>`}).join('');
}
function tick(){const el=$('#clock');if(el)el.textContent=new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false})}
let batt=null;
function drawBat(){
 const el=$('#bat');if(!el)return;
 const pct=batt?Math.round(batt.level*100):null,on=navigator.onLine,C=2*Math.PI*21;
 const fill=pct==null?C:C*pct/100;
 el.innerHTML=`<svg viewBox="0 0 50 50" width="50" height="50"><circle cx="25" cy="25" r="21" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="4"/><circle cx="25" cy="25" r="21" fill="none" stroke="${batt&&batt.charging?'var(--a)':'currentColor'}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${fill} ${C}"/></svg>${pct!=null?pct:ic('wifi')}`;
 el.title=(pct!=null?pct+'% battery, ':'')+(on?'online':'offline');
 el.style.opacity=on?1:.5;
}

/* ---------- render ---------- */
function render(){
 document.body.classList.toggle('reading',reading&&!wide());
 const L=$('#list'),st=L.scrollTop;
 L.innerHTML=view.name==='home'?homeHTML():listHTML();
 L.scrollTop=st;
 renderReader();renderRail();renderChips();applySplit();
}
function renderReader(){const v=$('#reader iframe');if(v&&current&&(wide()||reading)&&v.dataset.v===ytId(current.link))return;/* don't restart a playing video */$('#reader').innerHTML=readerHTML();$('#reader').style.setProperty('--fs',prefs.size+'px');const b=$('#rbody');if(b)b.scrollTop=0}
function renderHomeBits(){const u=$('#upd');if(u)u.textContent=feeds.length+' · '+updatedText();const b=$('.rb[data-act=refresh]');if(b)b.classList.toggle('busy',busy)}
function applyPrefs(){const a=ACCENTS[prefs.accent]||ACCENTS.sage,s=document.documentElement.style;
 renderCats();s.setProperty('--a',a.a);s.setProperty('--ai',a.ai);s.setProperty('--bg1',a.bg1);s.setProperty('--bg2',a.bg2);document.querySelector('meta[name=theme-color]').content=a.bg2}

/* ---------- cat companion ---------- */
let bt=0,idle=0;
function anim(c){const el=$('#cat');el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),800)}
function wake(){$('#cat').classList.remove('sleep');clearTimeout(idle);idle=setTimeout(()=>{if(prefs.cat&&!busy)$('#cat').classList.add('sleep')},45000)}
let turn=0;
function say(m,ms=3400,who){if(!prefs.cat)return;wake();const b=$('#bub'),ks=[...document.querySelectorAll('#cat .kitty')];
 const k=who!=null?ks.find(x=>x.dataset.cat==who):ks[(turn++)%Math.max(ks.length,1)];
 b.textContent=m;placeBub(k);b.classList.add('show');
 if(k){k.classList.remove('talk');void k.offsetWidth;k.classList.add('talk');setTimeout(()=>k.classList.remove('talk'),800)}clearTimeout(bt);bt=setTimeout(()=>b.classList.remove('show'),ms)}
function placeBub(k){const b=$('#bub');if(!k)return;const r=k.getBoundingClientRect(),w=b.offsetWidth,h=b.offsetHeight,right=r.left+r.width/2>innerWidth/2;
 const x=Math.max(8,Math.min(innerWidth-w-8,right?r.right-18-w:r.left+18)),below=r.top<h+16;
 b.style.left=x+'px';if(below){b.style.bottom='auto';b.style.top=(r.bottom+8)+'px'}else{b.style.top='auto';b.style.bottom=(innerHeight-r.top+4)+'px'}
 b.classList.toggle('r',right);b.classList.toggle('below',below)}
function hopOne(k){if(!prefs.cat||!k)return;wake();k.classList.remove('hop');void k.offsetWidth;k.classList.add('hop');setTimeout(()=>k.classList.remove('hop'),800)}
function hop(){if(prefs.cat){wake();anim('hop')}}
const PUNS=['Purr-fect pick.','Paws for thought.','Meow-velous choice.','This one’s the cat’s whiskers.','Ooh, I’ll read along.','Claw-some story.'];
const MEOWS=n=>['Meow!','Mrrp?','*purrs*','Pet me later, read now.',`${n} is helping.`,'Is it snack time?','Head boop!',`${n} wants chin scratches.`,`${n} is judging these headlines.`];
function greet(){const c=counts(),n=prefs.name||'there';let m;
 if(view.name==='home')m=c.unread?`Hi ${n}! ${c.unread} ${c.unread==1?'story':'stories'} waiting.`:`All caught up, ${n}. Nap time.`;
 else if(view.name==='today')m=c.today?`${c.today} fresh ${c.today==1?'story':'stories'} today!`:'Nothing new today yet.';
 else if(view.name==='unread')m=c.unread?`${c.unread} to go. You’ve got this.`:'Not a single unread. Purr.';
 else if(view.name==='catchup')m=c.fresh?`${c.fresh} new since you were last here. Oldest first, so you can finish!`:'You’re all caught up. Purr.';
 else if(view.name==='saved')m=c.saved?`Your ${c.saved} saved ${c.saved==1?'story':'stories'}, guarded by me.`:'Nothing saved yet. Bookmark one!';
 else m=`Sniffing out ${viewTitle()}…`;
 hop();say(m);if(view.name==='home'&&!c.unread&&items.length)setTimeout(()=>$('#cat').classList.add('sleep'),3600)}
$('#cat').addEventListener('click',e=>{const k=e.target.closest('.kitty');if(!k)return;e.stopPropagation();if(catDragged){catDragged=false;return}hopOne(k);
 const i=+k.dataset.cat,L=MEOWS(prefs.cats[i].name||'Kitty');say(L[Math.floor(Math.random()*L.length)],2200,i);
 const h=document.createElement('span');h.className='heart';h.textContent='♥';k.appendChild(h);setTimeout(()=>h.remove(),1000)});


/* ---------- resizable story list (unfolded only) ---------- */
const panesEl=$('#panes'),splitEl=$('#split');
function clampW(w){const max=Math.max(280,(panesEl.clientWidth||innerWidth)*0.65);return Math.round(Math.min(max,Math.max(240,w)))}
function applySplit(){
 const off=prefs.listOff&&!!current&&!peek&&wide();
 document.body.classList.toggle('listoff',off);
 if(prefs.listw)panesEl.style.setProperty('--listw',prefs.listw+'px');else panesEl.style.removeProperty('--listw');
 splitEl.title=off?'Tap to show the story list':'Drag to resize · tap to hide the story list';
 const b=$('#listbtn');if(b){b.classList.toggle('on',off);b.setAttribute('aria-pressed',off);const l=off?'Show story list':'Hide story list';b.setAttribute('aria-label',l);b.title=l}
}
function toggleList(){const off=document.body.classList.contains('listoff');if(!off&&!current)return toast('Pick a story first');peek=false;prefs.listOff=!off;applySplit();persist();if(!off)toast('Titles hidden while you read. Tap the edge to bring them back')}
let drag=null,peek=false;
splitEl.addEventListener('pointerdown',e=>{if(!wide()||e.button>0)return;e.preventDefault();try{splitEl.setPointerCapture(e.pointerId)}catch(_){}
 drag={x:e.clientX,w:document.body.classList.contains('listoff')?0:$('#list').getBoundingClientRect().width,moved:false}});
splitEl.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<6)return;
 if(!drag.moved){drag.moved=true;document.body.classList.add('dragging')}
 const w=drag.w+dx;if(w<170&&current){prefs.listOff=true;peek=false}else{prefs.listOff=false;prefs.listw=clampW(w)}applySplit()});
function endDrag(cancel){if(!drag)return;const moved=drag.moved;drag=null;document.body.classList.remove('dragging');if(moved)persist();else if(!cancel)toggleList()}
splitEl.addEventListener('pointerup',()=>endDrag(false));
splitEl.addEventListener('pointercancel',()=>endDrag(true));
splitEl.addEventListener('keydown',e=>{
 if(e.key==='Enter'||e.key===' '){e.preventDefault();return toggleList()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(document.body.classList.contains('listoff')){if(e.key==='ArrowRight'){prefs.listOff=false;applySplit();persist()}return}
  const w=(prefs.listw||$('#list').getBoundingClientRect().width)+(e.key==='ArrowRight'?32:-32);prefs.listw=clampW(w);applySplit();persist()}});


/* ---------- drag each cat anywhere, on its own ---------- */
let catDrag=null,catDragged=false;
function placeCats(){
 for(const k of document.querySelectorAll('#cat .kitty')){
  const pos=prefs.catPos[+k.dataset.cat];k.classList.toggle('moved',!!pos);
  if(!pos){k.style.left=k.style.top='';continue}
  const w=k.offsetWidth||78,h=k.offsetHeight||78;
  k.style.left=Math.round(pos.x*Math.max(0,innerWidth-w))+'px';k.style.top=Math.round(pos.y*Math.max(0,innerHeight-h))+'px';
 }
}
$('#cat').addEventListener('pointerdown',e=>{
 const k=e.target.closest('.kitty');if(!k||e.button>0)return;
 const r=k.getBoundingClientRect();
 catDrag={k,i:+k.dataset.cat,id:e.pointerId,sx:e.clientX,sy:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,w:r.width,h:r.height,moved:false};
});
addEventListener('pointermove',e=>{
 if(!catDrag||e.pointerId!==catDrag.id)return;
 if(!catDrag.moved){if(Math.hypot(e.clientX-catDrag.sx,e.clientY-catDrag.sy)<8)return;catDrag.moved=true;catDrag.k.classList.add('dragging');$('#bub').classList.remove('show')}
 e.preventDefault();
 const maxX=Math.max(1,innerWidth-catDrag.w),maxY=Math.max(1,innerHeight-catDrag.h);
 const x=Math.min(maxX,Math.max(0,e.clientX-catDrag.ox)),y=Math.min(maxY,Math.max(0,e.clientY-catDrag.oy));
 prefs.catPos[catDrag.i]={x:x/maxX,y:y/maxY};placeCats();
},{passive:false});
function catDrop(e){
 if(!catDrag||(e&&e.pointerId!==catDrag.id))return;
 const {moved,k,i}=catDrag;catDrag=null;k.classList.remove('dragging');
 if(moved){catDragged=true;setTimeout(()=>catDragged=false,400);persist();wake();say(['Ooh, new spot!','Wheee!','This is comfy.','Purr-fect view.','My own spot!'][Math.floor(Math.random()*5)],1800,i)}
}
addEventListener('pointerup',catDrop);addEventListener('pointercancel',catDrop);

/* ---------- navigation ---------- */
function go(v){
 view=v;reorder=false;seen=new Set();if(v.name!=='home')query='';peek=true;
 if(!wide())reading=false;
 history.pushState({v},'');render();$('#list').scrollTop=0;greet();
}
function openArticle(id,fromList){
 const it=byId(id);if(!it)return;
 if(fromList)navIds=visible().map(i=>i.id);
 current=it;seen.add(id);peek=false;
 if(saved[id]&&!saved[id].openedAt){saved[id].openedAt=Date.now();persist()}
 if(!readSet.has(id)){readSet.add(id);persist()}
 if(!wide()&&!reading){reading=true;history.pushState({v:view,r:true},'')}
 render();loadFull(it);hop();if(fromList&&Math.random()<.25)say(PUNS[Math.floor(Math.random()*PUNS.length)],2400);
 if(wide()){const b=document.querySelector(`.art.on`);if(b)b.scrollIntoView({block:'nearest'})}
}
function step(d){const k=navIds.indexOf(current&&current.id);const id=navIds[k+d];if(id)openArticle(id,false)}
function closeReader(){if(history.state&&history.state.r)history.back();else{reading=false;render()}}
addEventListener('popstate',e=>{const s=e.state||{v:{name:'home'}};view=s.v||{name:'home'};reading=!!s.r;if(!$('#modal').classList.contains('open')||true)closeModal(true);render()});

/* ---------- settings sheet ---------- */
function renderSheet(){
 const celebOn=CELEB.every(w=>prefs.muted.some(m=>m.toLowerCase()===w.toLowerCase()));
 $('#sheet').innerHTML=`<div class="row"><h2>${firstRunOpen?'What do you want to read?':'Settings'}</h2><button class="ib" data-act="closemodal" aria-label="Close">${ic('x')}</button></div>
 <h3>Topics: tap to turn on or off</h3>
 <div class="row">${Object.keys(TOPICS).map(t=>`<button class="tp${topicActive(t)?' on':''}" data-tp="${esc(t)}" aria-pressed="${topicActive(t)}">${esc(t)}</button>`).join('')}</div>
 <p class="note">Your own topics: add one per line to topics.txt on GitHub. They show up under My topics a few minutes later, after a refresh.</p>
 <h3>Blocked words: stories that mention these are hidden</h3>
 <div class="row">${prefs.muted.map((w,k)=>`<span class="mw">${esc(w)}<button data-unmute="${k}" aria-label="Unblock ${esc(w)}">${ic('x')}</button></span>`).join('')||'<span class="note">Nothing blocked.</span>'}</div>
 <form class="row" id="mutef" style="margin-top:10px"><input class="inp" id="mword" placeholder="Block a word or name" autocomplete="off"><button class="go" type="submit">Block</button></form>
 <div class="row" style="margin-top:10px"><button class="ghost" data-act="celeb">${celebOn?'Allow celebrity news again':'Block celebrity & gossip'}</button>${hidden.size?`<button class="ghost" data-act="unhide">Show ${hidden.size} hidden ${hidden.size==1?'story':'stories'}</button>`:''}</div>
 <h3>Sources</h3><div class="row"><button class="tp${prefs.freeOnly?' on':''}" data-act="freetoggle" aria-pressed="${prefs.freeOnly}">Only free sources</button></div>
 <p class="note">Topic searches show only well-known free news sites. Turn this off to see every source.</p>
 <div class="row" style="margin-top:10px">${prefs.blocked.map((w,k)=>`<span class="mw">${esc(w)}<button data-unblock="${k}" aria-label="Unblock ${esc(w)}">${ic('x')}</button></span>`).join('')||'<span class="note">No sources blocked by you.</span>'}</div>
 <h3>Cat companions</h3><p class="note" style="margin:-4px 0 10px">Drag each cat anywhere on the screen. They each keep their own spot.${prefs.catPos.some(Boolean)?' <button class="ghost" data-act="catreset" style="margin-left:6px">Put them back in the corner</button>':''}</p>
 <div class="row">${[['both','Both'],['0',prefs.cats[0].name||'Cat 1'],['1',prefs.cats[1].name||'Cat 2']].map(([v,l])=>`<button class="tp${prefs.cat&&prefs.who===v?' on':''}" data-who="${v}">${esc(l)}</button>`).join('')}<button class="tp${prefs.cat?'':' on'}" data-who="off">No cats</button></div>
 ${prefs.cats.map((c,i)=>`<div class="row" style="margin-top:14px"><input class="inp" data-cn="${i}" value="${esc(c.name)}" placeholder="Cat’s name" autocomplete="off"></div><div class="row" style="margin-top:8px">${Object.entries(FURS).map(([k,v])=>`<button class="sw${c.fur===k?' on':''}" data-fur="${k}" data-ci="${i}" style="background:${v.sw||v.fur}" aria-label="${k} look for ${esc(c.name)}"></button>`).join('')}</div>`).join('')}
 <h3>Your name</h3><input class="inp" id="nm" value="${esc(prefs.name)}" placeholder="Shown in the greeting" autocomplete="off" style="width:100%">
 <h3>Accent</h3><div class="row">${Object.entries(ACCENTS).map(([k,v])=>`<button class="sw${prefs.accent===k?' on':''}" data-acc="${k}" style="background:${v.a}" aria-label="${k}"></button>`).join('')}</div>
 <h3>Reading text size</h3><div class="row"><button class="ghost" data-act="smaller">A−</button><span class="note" style="min-width:48px;text-align:center">${prefs.size}px</span><button class="ghost" data-act="bigger">A+</button></div>
 <h3>Full stories</h3><div class="row"><button class="tp${prefs.full?' on':''}" data-act="fulltoggle" aria-pressed="${prefs.full}">Load full stories in Kiosk</button></div>
 <p class="note">When you open a story, Kiosk fetches the article from the news site and shows just the text and pictures. Most news sites only allow this through a public relay service, which can see which article you opened. Paywalled stories only show the summary.</p>
 <h3>Add a feed</h3><form class="row" id="addf"><input class="inp" id="furl" type="text" inputmode="url" autocapitalize="off" placeholder="Feed, website, or !community@lemmy.world" autocomplete="off"><button class="go" type="submit">Add</button></form>
 <p class="note">Paste an RSS link, or just a site’s address and Kiosk will look for its feed. It goes under My feeds.</p>
 <h3>Your feeds (${feeds.length})</h3>
 ${feeds.map(f=>`<div class="fl"><span>${esc(f.title||f.url)}<small>${esc(f.topic||'My feeds')} · ${esc(f.url)}</small></span><button class="ib" data-rm="${esc(f.url)}" aria-label="Remove ${esc(f.title)}">${ic('x')}</button></div>`).join('')}
 <h3>Backup</h3><div class="row"><button class="ghost" data-act="export">Save a backup file</button><button class="ghost" data-act="import">Load a backup</button></div>
 <p class="note">The backup holds your feeds, saved stories, read list, blocked words and cat settings. Use it to move Kiosk to a new link or a new phone.</p>
 <h3>Reading</h3><div class="row"><button class="ghost" data-act="readall">Mark everything read</button><button class="ghost" data-act="unsaveall">Clear saved</button></div>
 <p class="note" style="margin-top:22px">Feeds come from Kiosk’s own GitHub copies or straight from the news site. A public relay service is only used as a last resort, when neither answers. Everything you save stays on this phone.</p>
 <p class="note">Kiosk version 22 · ${cacheIdx&&Object.keys(cacheIdx).length?Object.keys(cacheIdx).length+' feeds ready from GitHub':'GitHub feed copies not found'}</p>`;
}
let firstRunOpen=false;
function openModal(focusAdd){renderSheet();$('#modal').classList.add('open');history.pushState({v:view,r:reading,m:true},'');setTimeout(()=>(focusAdd?$('#furl'):$('#sheet button')).focus(),50)}
function closeModal(fromPop){const m=$('#modal');if(!m.classList.contains('open'))return;m.classList.remove('open');if(firstRunOpen){firstRunOpen=false;refresh()}if(!fromPop&&history.state&&history.state.m)history.back()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 if(e.target.id==='modal')return closeModal();
 wake();
 const t=e.target.closest('[data-go],[data-feed],[data-id],[data-act],[data-filter],[data-acc],[data-rm],[data-sug],[data-topic],[data-tp],[data-unmute],[data-fur],[data-who],[data-mv],[data-unblock]');if(!t)return;
 const d=t.dataset;
 if(d.mv)return moveTopic(d.mv,+d.d);
 if(d.unblock){prefs.blocked.splice(+d.unblock,1);persist();render();renderSheet();return refresh()}
 if(d.go)return go({name:d.go});
 if(d.topic)return go({name:'topic',topic:d.topic});
 if(d.tp){const tp=d.tp;
  if(topicActive(tp)){const urls=new Set(TOPICS[tp].map(x=>x[0]));feeds=feeds.filter(f=>!urls.has(f.url));items=items.filter(i=>!urls.has(i.feed));if(view.topic===tp||urls.has(view.feed))view={name:'home'};toast(tp+' turned off')}
  else{for(const f of topicFeeds(tp))if(!feeds.some(x=>x.url===f.url))feeds.push(f);toast(tp+' added');if(!firstRunOpen)setTimeout(refresh,300)}
  persist();render();return renderSheet()}
 if(d.fur){const ci=+d.ci;prefs.cats[ci].fur=d.fur;renderCats();persist();renderSheet();return say('New look! Do you like it?',3000,ci)}
 if(d.who){if(d.who==='off')prefs.cat=false;else{prefs.cat=true;prefs.who=d.who}renderCats();persist();renderSheet();if(prefs.cat)say(d.who==='both'?'Together again!':`${prefs.cats[+d.who].name||'Kitty'} reporting for duty.`);return}
 if(d.unmute){prefs.muted.splice(+d.unmute,1);buildMute();persist();render();return renderSheet()}
 if(d.feed)return go({name:'feed',feed:d.feed});
 if(d.id)return openArticle(d.id,true);
 if(d.filter){prefs.filter=d.filter;seen=new Set();persist();return render()}
 if(d.acc){prefs.accent=d.acc;applyPrefs();persist();return renderSheet()}
 if(d.sug)return addFeed(d.sug);
 if(d.rm){feeds=feeds.filter(f=>f.url!==d.rm);items=items.filter(i=>i.feed!==d.rm);if(view.feed===d.rm)view={name:'home'};persist();render();return renderSheet()}
 switch(d.act){
  case'settings':return openModal(false);
  case'add':return openModal(true);
  case'closemodal':return closeModal();
  case'refresh':return refresh();
  case'sort':prefs.sort=prefs.sort==='new'?'old':'new';persist();return render();
  case'markall':for(const i of listFor(view))readSet.add(i.id);seen=new Set();persist();render();return toast('All read. Purr.');
  case'readall':for(const i of items)readSet.add(i.id);persist();render();return toast('Everything marked as read');
  case'export':return exportBackup();
  case'import':return importBackup();
  case'unsaveall':saved={};persist();render();return toast('Saved list cleared');
  case'topics':return openModal(false);
  case'freetoggle':prefs.freeOnly=!prefs.freeOnly;persist();render();renderSheet();return refresh();
  case'blocksrc':{if(!current)return;const k=srcKey(current);if(!k||prefs.blocked.includes(k))return;prefs.blocked.push(k);persist();
   toast('Blocked '+(current.src||k)+'. Undo in Settings.');navIds=navIds.filter(x=>{const i=byId(x);return i&&!sourceBlocked(i)});current=null;if(reading&&!wide())return closeReader();return render()}
  case'reorder':reorder=!reorder;return paintOrder();
  case'cattoggle':prefs.cat=!prefs.cat;applyPrefs();persist();renderSheet();return;
  case'celeb':{const on=CELEB.every(w=>prefs.muted.some(m=>m.toLowerCase()===w.toLowerCase()));const low=new Set(CELEB.map(w=>w.toLowerCase()));
   prefs.muted=on?prefs.muted.filter(m=>!low.has(m.toLowerCase())):prefs.muted.concat(CELEB.filter(w=>!prefs.muted.some(m=>m.toLowerCase()===w.toLowerCase())));
   buildMute();persist();render();toast(on?'Celebrity news allowed':'Celebrity & gossip blocked');return renderSheet()}
  case'fulltoggle':prefs.full=!prefs.full;persist();renderSheet();if(prefs.full&&current)loadFull(current);else if(current)renderReader();return toast(prefs.full?'Full stories on':'Full stories off: summaries only');
  case'catreset':prefs.catPos=[null,null];placeCats();persist();renderSheet();return say('Back to our favourite spot!',2400);
  case'listtoggle':return toggleList();
  case'addchan':return addFeed(d.url);
  case'snooze':{const s=saved[d.sid];if(s){s.nagAt=Date.now();persist()}render();return toast('Okay, I’ll ask again in a few days.')}
  case'followsite':return followSite(current);
  case'unhide':hidden=new Set();persist();render();toast('Hidden stories are back');return renderSheet();
  case'hide':{if(!current)return;const id=current.id,k=navIds.indexOf(id);hidden.add(id);persist();
   const next=navIds.slice(k+1).find(x=>!hidden.has(x))||navIds.slice(0,Math.max(k,0)).reverse().find(x=>!hidden.has(x));
   navIds=navIds.filter(x=>x!==id);toast('Shoo! Story hidden.');
   if(next)return openArticle(next,false);current=null;if(reading&&!wide())return closeReader();return render()}
  case'close':return closeReader();
  case'prev':return step(-1);
  case'next':return step(1);
  case'size':prefs.size=SIZES[(SIZES.indexOf(prefs.size)+1)%SIZES.length]||17;persist();return $('#reader').style.setProperty('--fs',prefs.size+'px');
  case'smaller':case'bigger':{const k=Math.max(0,Math.min(SIZES.length-1,SIZES.indexOf(prefs.size)+(d.act==='bigger'?1:-1)));prefs.size=SIZES[k]??17;persist();$('#reader').style.setProperty('--fs',prefs.size+'px');return renderSheet()}
  case'save':{const it=current;if(!it)return;if(saved[it.id]){delete saved[it.id];toast('Removed from Saved')}else{const f=full.get(it.id);saved[it.id]={...it,savedAt:Date.now(),openedAt:0,nagAt:0,...(f&&f.state==='ok'?{fullHtml:f.html}:{})};toast('Saved! I’ll guard it.')}persist();
   const b=$('#savebtn'),s=!!saved[it.id];b.classList.toggle('on',s);b.innerHTML=ic(s?'bookmarkf':'bookmark');renderRail();if(view.name==='saved'||view.name==='home')$('#list').innerHTML=view.name==='home'?homeHTML():listHTML();return}
  case'share':{const it=current;if(!it||!safeLink(it.link))return toast('This story has no link to share');
   if(navigator.share)navigator.share({title:it.title,url:it.link}).catch(()=>{});
   else navigator.clipboard.writeText(it.link).then(()=>toast('Link copied'),()=>toast(it.link));return}
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='q'){query=e.target.value.trim();$('#hbody').innerHTML=hbodyHTML()}
 if(e.target.dataset&&e.target.dataset.cn!=null){prefs.cats[+e.target.dataset.cn].name=e.target.value.trim().slice(0,20);persist();renderCats()}
 if(e.target.id==='nm'){prefs.name=e.target.value.trim().slice(0,30);persist();if(view.name==='home'){const h=$('.hello');if(h){const x=new Date().getHours();h.textContent=(x<5?'Good night':x<12?'Good morning':x<17?'Good afternoon':'Good evening')+(prefs.name?', '+prefs.name:'')}}}
});
document.addEventListener('submit',e=>{
 if(e.target.id==='addf'){e.preventDefault();addFeed($('#furl').value);$('#furl').value=''}
 if(e.target.id==='mutef'){e.preventDefault();const w=$('#mword').value.trim().slice(0,40);
  if(w&&!prefs.muted.some(m=>m.toLowerCase()===w.toLowerCase())){prefs.muted.push(w);buildMute();persist();render();toast('Blocked “'+w+'”')}
  renderSheet();setTimeout(()=>$('#mword').focus(),30)}
});
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.id==='q'){e.preventDefault();query=e.target.value.trim();e.target.blur();return}
 if(e.key==='Escape'){if($('#modal').classList.contains('open'))closeModal();else if(reading&&!wide())closeReader()}
 if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
 if(e.key==='j'||e.key==='ArrowDown'&&e.altKey)step(1);
 if(e.key==='k'||e.key==='ArrowUp'&&e.altKey)step(-1);
});
let lw=wide();
addEventListener('resize',()=>{placeCats();if(prefs.listw)prefs.listw=clampW(prefs.listw);applySplit();const w=wide();if(w!==lw){lw=w;if(!w&&current&&!reading){/* folded: stay on list */}render()}});
addEventListener('online',drawBat);addEventListener('offline',drawBat);
const markSeen=()=>{prefs.seenAt=Date.now();try{LS.set('prefs',prefs)}catch(e){}};
addEventListener('pagehide',markSeen);setInterval(()=>{if(!document.hidden)markSeen()},60000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)return markSeen();if(prefs.seenAt&&Date.now()-prefs.seenAt>30*6e4){prefs.since=prefs.seenAt;persist();if(view.name==='home')render()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-prefs.last>15*6e4)refresh()});

/* ---------- backup ---------- */
function flush(){clearTimeout(pt);
 LS.set('feeds',feeds.map(({url,title,err,topic})=>({url,title,err,topic})));LS.set('hidden',[...hidden].slice(-3000));
 LS.set('prefs',prefs);LS.set('saved',saved);LS.set('read',[...readSet].slice(-4000));
 const real=items.filter(i=>!i.sample);if(!LS.set('items',real))LS.set('items',real.map(i=>({...i,html:i.html.slice(0,1500)})))}
function exportBackup(){
 flush();const data={};
 for(let k=0;k<localStorage.length;k++){const key=localStorage.key(k);if(key&&key.startsWith('kiosk_')&&key!=='kiosk_items')data[key.slice(6)]=LS.get(key.slice(6),null)}
 const blob=new Blob([JSON.stringify({app:'Kiosk',version:1,made:new Date().toISOString(),data})],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Kiosk-backup-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 toast('Backup saved to Downloads');say('All packed! Keep it somewhere safe.',3000)}
function importBackup(){
 const f=document.createElement('input');f.type='file';f.accept='.json,application/json';
 f.onchange=()=>{const file=f.files&&f.files[0];if(!file)return;const r=new FileReader();
  r.onload=()=>{let b;try{b=JSON.parse(r.result)}catch(e){return toast('That file isn’t a Kiosk backup')}
   if(!b||b.app!=='Kiosk'||!b.data||typeof b.data!=='object')return toast('That file isn’t a Kiosk backup');
   const n=Object.keys(b.data.saved||{}).length;
   if(!confirm(`Load this backup from ${String(b.made||'').slice(0,10)||'an earlier date'}? It has ${n} saved ${n==1?'story':'stories'} and will replace what’s on this phone now.`))return;
   clearTimeout(pt);
   for(const[k,v]of Object.entries(b.data))if(['feeds','hidden','prefs','saved','read'].includes(k))LS.set(k,v);
   LS.set('items',[]);toast('Backup loaded! Restarting…');setTimeout(()=>location.reload(),900)};
  r.readAsText(file)};
 f.click()}

/* ---------- keep clear of a host's bottom banner ---------- */
(function(){
 const tiiny=/(^|\.)tiiny\.(site|host|io|co)$/i.test(location.hostname);
 if(!tiiny)return;
 const root=document.documentElement,mine=new Set(['app','cat','modal','toast']);
 let hb=-1;
 function measure(){
  let h=0;
  for(const el of [...document.body.children,...document.documentElement.children]){
   if(mine.has(el.id)||/^(SCRIPT|STYLE|HEAD|BODY|LINK|META)$/.test(el.tagName))continue;
   const cs=getComputedStyle(el);if(cs.position!=='fixed'&&cs.position!=='sticky')continue;
   const r=el.getBoundingClientRect();
   if(r.height>0&&r.height<220&&r.bottom>=innerHeight-4&&r.width>innerWidth*.5)h=Math.max(h,Math.ceil(innerHeight-r.top));
  }
  if(!h)h=60; /* banner not found yet: leave room anyway */
  if(h!==hb){hb=h;root.style.setProperty('--hb',h+'px')}
 }
 measure();
 new MutationObserver(measure).observe(document.body,{childList:true});
 addEventListener('resize',measure);addEventListener('load',measure);
 [500,1500,4000].forEach(t=>setTimeout(measure,t));
})();

/* broken pictures just disappear */
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG')t.remove()},true);

/* ---------- start ---------- */
applyPrefs();buildMute();loadIdx();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
history.replaceState({v:view},'');
if(!items.length&&!navigator.onLine)loadDemo();
render();
setInterval(tick,15000);
if(navigator.getBattery)navigator.getBattery().then(b=>{batt=b;drawBat();b.addEventListener('levelchange',drawBat);b.addEventListener('chargingchange',drawBat)}).catch(()=>{});
if(firstRun){persist();firstRunOpen=true;openModal(false);setTimeout(()=>say(prefs.who==='both'?`Hi! We’re ${prefs.cats[0].name} and ${prefs.cats[1].name}. Pick what you like to read.`:`Hi! I’m ${prefs.cats[+prefs.who].name}. Pick what you like to read.`,5000),400)}
else if(!items.length||Date.now()-prefs.last>10*6e4)refresh();
else setTimeout(greet,500);
setTimeout(()=>{const id=nagId();if(id&&view.name==='home')say(`Psst! You saved “${saved[id].title.slice(0,50)}${saved[id].title.length>50?'…':''}” a while ago.`,5000)},4200);
}
