// ============================================================
// AUDIO
// ============================================================
let _ac=null;
const aC=()=>{if(!_ac)_ac=new(window.AudioContext||window.webkitAudioContext)();if(_ac.state==='suspended')_ac.resume();return _ac;};
const sfxBoing=()=>{const c=aC(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.setValueAtTime(240,c.currentTime);o.frequency.exponentialRampToValueAtTime(560,c.currentTime+0.1);o.frequency.exponentialRampToValueAtTime(380,c.currentTime+0.3);g.gain.setValueAtTime(0.3,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+0.32);o.start();o.stop(c.currentTime+0.32);};
const sfxPop=()=>{const c=aC(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.setValueAtTime(800,c.currentTime);o.frequency.exponentialRampToValueAtTime(300,c.currentTime+0.11);g.gain.setValueAtTime(0.16,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+0.13);o.start();o.stop(c.currentTime+0.13);};
const sfxClick=()=>{const c=aC(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='triangle';o.frequency.setValueAtTime(1100,c.currentTime);o.frequency.exponentialRampToValueAtTime(550,c.currentTime+0.08);g.gain.setValueAtTime(0.1,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+0.1);o.start();o.stop(c.currentTime+0.1);};
const sfxChime=()=>{const c=aC();[523,659,784,1046].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.value=f;const t=c.currentTime+i*0.12;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.2,t+0.02);g.gain.exponentialRampToValueAtTime(0.001,t+0.55);o.start(t);o.stop(t+0.6);});};
const sfxWhoosh=()=>{const c=aC(),n=c.createBuffer(1,c.sampleRate*0.3,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=n;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(1800,c.currentTime);f.frequency.exponentialRampToValueAtTime(4400,c.currentTime+0.3);const g=c.createGain();g.gain.setValueAtTime(0.1,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+0.3);s.connect(f);f.connect(g);g.connect(c.destination);s.start();s.stop(c.currentTime+0.3);};
const sfxSparkle=()=>{const c=aC();[2093,1568,2637,3136].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='triangle';o.frequency.value=f;const t=c.currentTime+i*0.07;g.gain.setValueAtTime(0.09,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.24);o.start(t);o.stop(t+0.24);});};

// ============================================================
// DOLL DATA
// ============================================================
const DOLLS=[
  {name:'Tiril',sk:'#FDDBB4',skL:'#FFF3DC',ch:'#FF9090',lip:'#FF5252',
   iL:'#72B8E8',iM:'#1976D2',iD:'#0D3B82',brow:'#6D3E1A',
   defHair:'#8B4513',defTop:0,defHat:-1},
  {name:'Maja',sk:'#E8A87C',skL:'#F5C8A0',ch:'#D4856A',lip:'#BF360C',
   iL:'#A0714A',iM:'#6B4020',iD:'#3E2010',brow:'#3E2010',
   defHair:'#1a1a1a',defTop:2,defHat:1},
  {name:'Nora',sk:'#C68642',skL:'#E0A060',ch:'#A05030',lip:'#BF360C',
   iL:'#C89040',iM:'#8B5C00',iD:'#4A3000',brow:'#2C1810',
   defHair:'#2C1810',defTop:1,defHat:0},
];
const HC=['#8B4513','#C8A850','#1a1a1a','#FF4081','#FF5722','#7B1FA2','#FF6D00','#F5F5F5'];
const HCN=['Brun','Blond','Svart','Rosa','Rød','Lilla','Kobber','Hvit'];
const ROOMS=[
  {t:'🛋️ Stuen – Hus 1'},{t:'🍰 Kjøkkenet – Hus 2'},
  {t:'👸 Prinsessesoverom – Hus 3'},{t:'🎠 Lekerommet – Hus 4'},
  {t:'🔮 Magisk rom – Hus 5'},
];
const state={doll:0,outfit:{hair:0,hc:'#8B4513',top:0,bot:0,shoes:0,hat:-1},cat:'hair'};

// ============================================================
// CHARACTER DRAWING — AVATAR WORLD CHIBI STYLE
// ============================================================
function hlx(h,a){const n=parseInt(h.replace('#',''),16),r=Math.min(255,(n>>16)+a),g=Math.min(255,((n>>8)&0xFF)+a),b=Math.min(255,(n&0xFF)+a);return'#'+((r<<16)|(g<<8)|b).toString(16).padStart(6,'0');}

function eye(cx,cy){
  return`
  <ellipse cx="${cx}" cy="${cy}" rx="18.5" ry="20.5" fill="rgba(0,0,0,0.07)"/>
  <ellipse cx="${cx}" cy="${cy}" rx="17" ry="19" fill="white"/>
  <circle cx="${cx}" cy="${cy+1.5}" r="13" fill="url(#ig)"/>
  <circle cx="${cx}" cy="${cy+1.5}" r="13" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="0.8"/>
  <circle cx="${cx}" cy="${cy+1.5}" r="7.5" fill="#07070E"/>
  <ellipse cx="${cx-5}" cy="${cy-6}" rx="5" ry="6.5" fill="white"/>
  <circle cx="${cx+6}" cy="${cy-1.5}" r="2.8" fill="white" opacity="0.9"/>
  <path d="M${cx-17},${cy-4} C${cx-14},${cy-27} ${cx+14},${cy-27} ${cx+17},${cy-6}" stroke="#07070E" stroke-width="8.5" fill="none" stroke-linecap="round"/>
  <line x1="${cx-17}" y1="${cy-5}" x2="${cx-22}" y2="${cy-16}" stroke="#07070E" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="${cx-11}" y1="${cy-20}" x2="${cx-13}" y2="${cy-30}" stroke="#07070E" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="${cx-3}" y1="${cy-24}" x2="${cx-3}" y2="${cy-34}" stroke="#07070E" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="${cx+6}" y1="${cy-23}" x2="${cx+7}" y2="${cy-33}" stroke="#07070E" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="${cx+14}" y1="${cy-19}" x2="${cx+17}" y2="${cy-28}" stroke="#07070E" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="${cx+17}" y1="${cy-7}" x2="${cx+23}" y2="${cy-16}" stroke="#07070E" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M${cx-13},${cy+16} Q${cx},${cy+21} ${cx+13},${cy+16}" stroke="rgba(0,0,0,0.17)" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
}

function face(d){
  return`
  <path d="M43,43 Q56,36 70,43" stroke="${d.brow}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M80,43 Q94,36 107,43" stroke="${d.brow}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  ${eye(55,57)}${eye(95,57)}
  <ellipse cx="29" cy="75" rx="22" ry="15" fill="url(#cg)"/>
  <ellipse cx="121" cy="75" rx="22" ry="15" fill="url(#cg)"/>
  <circle cx="71" cy="78" r="2" fill="rgba(0,0,0,0.12)"/>
  <circle cx="79" cy="78" r="2" fill="rgba(0,0,0,0.12)"/>
  <path d="M62,84 Q69,79 75,82 Q81,79 88,84" stroke="${d.lip}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M64,87 Q75,95 86,87" stroke="${d.lip}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="75" cy="86" r="4.5" fill="white" opacity="0.18"/>`;
}

function hairBack(s,hc){
  const g='url(#hg)';
  return[
    `<rect x="24" y="22" width="102" height="168" fill="${g}" rx="16"/>`,
    `<rect x="24" y="22" width="102" height="82" fill="${g}" rx="16"/>`,
    `<rect x="24" y="22" width="102" height="76" fill="${g}" rx="16"/>
     <ellipse cx="28" cy="148" rx="20" ry="58" fill="${hc}"/>
     <ellipse cx="122" cy="148" rx="20" ry="58" fill="${hc}"/>`,
    `<rect x="24" y="22" width="102" height="168" fill="${g}" rx="16"/>
     <circle cx="24" cy="110" r="20" fill="${hc}"/>
     <circle cx="24" cy="140" r="18" fill="${hc}"/>
     <circle cx="24" cy="168" r="15" fill="${hc}"/>
     <circle cx="126" cy="110" r="20" fill="${hc}"/>
     <circle cx="126" cy="140" r="18" fill="${hc}"/>
     <circle cx="126" cy="168" r="15" fill="${hc}"/>`,
  ][s]||`<rect x="24" y="22" width="102" height="168" fill="${g}" rx="16"/>`;
}

function hairFront(s,hc,hl){
  const g='url(#hg)';
  return[
    `<ellipse cx="75" cy="20" rx="55" ry="24" fill="${g}"/>
     <ellipse cx="38" cy="44" rx="24" ry="21" fill="${g}"/>
     <ellipse cx="112" cy="44" rx="24" ry="21" fill="${g}"/>
     <ellipse cx="58" cy="37" rx="16" ry="13" fill="${g}"/>
     <ellipse cx="92" cy="37" rx="16" ry="13" fill="${g}"/>
     <ellipse cx="75" cy="34" rx="14" ry="10" fill="${g}"/>
     <ellipse cx="58" cy="18" rx="16" ry="9" fill="${hl}" opacity="0.38"/>`,
    `<ellipse cx="75" cy="20" rx="55" ry="22" fill="${g}"/>
     <ellipse cx="38" cy="42" rx="22" ry="18" fill="${g}"/>
     <ellipse cx="112" cy="42" rx="22" ry="18" fill="${g}"/>
     <ellipse cx="75" cy="32" rx="18" ry="12" fill="${g}"/>
     <ellipse cx="58" cy="17" rx="14" ry="8" fill="${hl}" opacity="0.38"/>`,
    `<ellipse cx="75" cy="20" rx="55" ry="22" fill="${g}"/>
     <circle cx="36" cy="26" r="24" fill="${g}"/>
     <circle cx="114" cy="26" r="24" fill="${g}"/>
     <ellipse cx="30" cy="18" rx="13" ry="9" fill="${hl}" opacity="0.38"/>
     <ellipse cx="108" cy="18" rx="13" ry="9" fill="${hl}" opacity="0.38"/>
     <ellipse cx="75" cy="34" rx="16" ry="11" fill="${g}"/>`,
    `<ellipse cx="75" cy="14" rx="58" ry="30" fill="${g}"/>
     <ellipse cx="34" cy="36" rx="28" ry="26" fill="${g}"/>
     <ellipse cx="116" cy="36" rx="28" ry="26" fill="${g}"/>
     <circle cx="50" cy="20" r="18" fill="${hl}" opacity="0.22"/>
     <circle cx="75" cy="10" r="18" fill="${hl}" opacity="0.22"/>
     <circle cx="100" cy="20" r="18" fill="${hl}" opacity="0.22"/>`,
  ][s]||`<ellipse cx="75" cy="20" rx="55" ry="24" fill="${g}"/>`;
}

function bodyParts(d){
  return`
  <ellipse cx="22" cy="65" rx="13" ry="11" fill="url(#sg)"/>
  <ellipse cx="22" cy="65" rx="8" ry="7" fill="${d.sk}" opacity="0.45"/>
  <ellipse cx="128" cy="65" rx="13" ry="11" fill="url(#sg)"/>
  <ellipse cx="128" cy="65" rx="8" ry="7" fill="${d.sk}" opacity="0.45"/>
  <rect x="69" y="107" width="12" height="18" fill="url(#sg)" rx="5"/>
  <rect x="53" y="117" width="44" height="36" fill="url(#sg)" rx="10"/>
  <ellipse cx="36" cy="127" rx="14" ry="19" fill="url(#sg)"/>
  <ellipse cx="114" cy="127" rx="14" ry="19" fill="url(#sg)"/>
  <circle cx="23" cy="148" r="13" fill="url(#sg)"/>
  <circle cx="127" cy="148" r="13" fill="url(#sg)"/>
  <circle cx="12" cy="141" r="5.5" fill="url(#sg)"/>
  <circle cx="12" cy="148" r="5.5" fill="url(#sg)"/>
  <circle cx="13" cy="155" r="5.5" fill="url(#sg)"/>
  <circle cx="138" cy="141" r="5.5" fill="url(#sg)"/>
  <circle cx="138" cy="148" r="5.5" fill="url(#sg)"/>
  <circle cx="137" cy="155" r="5.5" fill="url(#sg)"/>
  <rect x="59" y="151" width="14" height="38" fill="url(#sg)" rx="7"/>
  <rect x="77" y="151" width="14" height="38" fill="url(#sg)" rx="7"/>
  <circle cx="75" cy="60" r="53" fill="url(#sg)"/>`;
}

function topCloth(s){
  const p=[['#FF6EB4','#E91E63','#FF9EC7'],['#CE93D8','#7B1FA2','#F3E5F5'],['#80DEEA','#006064','#E0F7FA'],['#FFD54F','#E65100','#FFF9C4']];
  const[c1,c2,c3]=p[s]||p[0];
  const dg=`<linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient>`;
  const shirts=[
    `<defs>${dg}</defs>
     <rect x="53" y="117" width="44" height="34" fill="url(#tg)" rx="9"/>
     <rect x="27" y="120" width="28" height="16" fill="url(#tg)" rx="8"/>
     <rect x="95" y="120" width="28" height="16" fill="url(#tg)" rx="8"/>
     <rect x="53" y="117" width="44" height="7" fill="white" opacity="0.12" rx="9"/>
     <circle cx="75" cy="128" r="5" fill="${c3}" opacity="0.7"/>`,
    `<defs>${dg}</defs>
     <rect x="53" y="117" width="44" height="34" fill="url(#tg)" rx="9"/>
     <rect x="27" y="120" width="28" height="16" fill="url(#tg)" rx="8"/>
     <rect x="95" y="120" width="28" height="16" fill="url(#tg)" rx="8"/>
     <polygon points="40,148 110,148 126,192 24,192" fill="${c2}"/>
     <polygon points="40,148 110,148 110,158 40,158" fill="${c1}" opacity="0.4"/>
     <line x1="55" y1="155" x2="40" y2="190" stroke="${c3}" stroke-width="1.8" opacity="0.55"/>
     <line x1="75" y1="152" x2="75" y2="192" stroke="${c3}" stroke-width="1.8" opacity="0.55"/>
     <line x1="95" y1="155" x2="110" y2="190" stroke="${c3}" stroke-width="1.8" opacity="0.55"/>
     <rect x="53" y="117" width="44" height="7" fill="white" opacity="0.12" rx="9"/>`,
    `<defs>${dg}</defs>
     <rect x="53" y="117" width="44" height="34" fill="url(#tg)" rx="9"/>
     <rect x="25" y="119" width="30" height="22" fill="url(#tg)" rx="9"/>
     <rect x="95" y="119" width="30" height="22" fill="url(#tg)" rx="9"/>
     <rect x="53" y="117" width="44" height="7" fill="white" opacity="0.12" rx="9"/>
     <rect x="53" y="120" width="44" height="7" fill="${c2}" opacity="0.4"/>
     <rect x="68" y="117" width="14" height="10" fill="${c1}" rx="0 0 4 4"/>
     <rect x="70" y="122" width="10" height="5" fill="${c3}" rx="2"/>`,
    `<defs>${dg}</defs>
     <rect x="53" y="117" width="44" height="34" fill="url(#tg)" rx="9"/>
     <rect x="27" y="120" width="28" height="16" fill="url(#tg)" rx="8"/>
     <rect x="95" y="120" width="28" height="16" fill="url(#tg)" rx="8"/>
     <polygon points="34,148 116,148 134,195 16,195" fill="${c2}"/>
     <polygon points="34,148 116,148 112,160 38,160" fill="${c1}" opacity="0.5"/>
     <circle cx="75" cy="125" r="6" fill="${c3}"/>
     <circle cx="64" cy="130" r="4" fill="${c3}" opacity="0.7"/>
     <circle cx="86" cy="130" r="4" fill="${c3}" opacity="0.7"/>
     <path d="M42,165 Q75,172 108,165" stroke="${c3}" stroke-width="2" fill="none" opacity="0.6"/>
     <path d="M38,176 Q75,183 112,176" stroke="${c3}" stroke-width="2" fill="none" opacity="0.6"/>
     <path d="M34,186 Q75,193 116,186" stroke="${c3}" stroke-width="2" fill="none" opacity="0.6"/>
     <rect x="53" y="117" width="44" height="7" fill="white" opacity="0.12" rx="9"/>`,
  ];
  return shirts[s]||shirts[0];
}

function botCloth(s,top){
  if(top===1||top===3)return'';
  return[
    `<polygon points="52,152 98,152 114,192 36,192" fill="#F48FB1"/>
     <polygon points="52,152 98,152 98,163 52,163" fill="#F06292" opacity="0.45"/>`,
    `<rect x="58" y="151" width="15" height="40" fill="#5C6BC0" rx="7"/>
     <rect x="77" y="151" width="15" height="40" fill="#5C6BC0" rx="7"/>
     <rect x="53" y="149" width="44" height="14" fill="#3949AB" rx="5"/>`,
    `<rect x="53" y="151" width="44" height="26" fill="#80CBC4" rx="8"/>
     <line x1="75" y1="151" x2="75" y2="177" stroke="white" stroke-width="2" opacity="0.5"/>`,
  ][s]||'';
}

function shoes(s){
  return[
    `<rect x="50" y="186" width="24" height="13" fill="#5D4037" rx="6"/>
     <rect x="76" y="186" width="24" height="13" fill="#5D4037" rx="6"/>
     <rect x="49" y="180" width="26" height="9" fill="#795548" rx="4"/>
     <rect x="75" y="180" width="26" height="9" fill="#795548" rx="4"/>
     <rect x="52" y="182" width="9" height="3" fill="white" opacity="0.18" rx="1"/>
     <rect x="78" y="182" width="9" height="3" fill="white" opacity="0.18" rx="1"/>`,
    `<rect x="50" y="184" width="24" height="13" fill="white" rx="7"/>
     <rect x="76" y="184" width="24" height="13" fill="white" rx="7"/>
     <rect x="50" y="180" width="24" height="7" fill="#FF5722" rx="4"/>
     <rect x="76" y="180" width="24" height="7" fill="#FF5722" rx="4"/>
     <rect x="52" y="184" width="11" height="3.5" fill="white" opacity="0.4" rx="1"/>
     <rect x="78" y="184" width="11" height="3.5" fill="white" opacity="0.4" rx="1"/>`,
    `<ellipse cx="62" cy="192" rx="16" ry="9" fill="#FFCCBC"/>
     <ellipse cx="88" cy="192" rx="16" ry="9" fill="#FFCCBC"/>
     <path d="M50,190 Q62,196 74,190" stroke="#FF80AB" stroke-width="2.2" fill="none"/>
     <path d="M76,190 Q88,196 100,190" stroke="#FF80AB" stroke-width="2.2" fill="none"/>`,
  ][s]||'';
}

function hat(s,hc,hl){
  if(s===-1)return'';
  return[
    `<polygon points="55,32 66,8 75,22 84,8 95,32" fill="#FFD700"/>
     <rect x="52" y="30" width="46" height="11" fill="#FFC107" rx="5"/>
     <circle cx="66" cy="12" r="7" fill="#FF1744"/>
     <circle cx="75" cy="22" r="6" fill="#2196F3"/>
     <circle cx="84" cy="12" r="7" fill="#4CAF50"/>
     <ellipse cx="75" cy="31" rx="23" ry="4.5" fill="#FFB300" opacity="0.45"/>`,
    `<path d="M50,24 Q75,10 100,24 Q75,40 50,24Z" fill="#FF80AB"/>
     <circle cx="75" cy="26" r="10" fill="#FF4081"/>
     <circle cx="75" cy="26" r="6" fill="#FF80AB"/>
     <ellipse cx="64" cy="22" rx="9" ry="5" fill="white" opacity="0.28"/>`,
    `<ellipse cx="75" cy="37" rx="38" ry="10" fill="#4E342E"/>
     <rect x="57" y="5" width="36" height="35" fill="#3E2723" rx="5"/>
     <rect x="59" y="33" width="32" height="7" fill="#6D4C41"/>
     <ellipse cx="75" cy="15" rx="9" ry="6" fill="${hl}" opacity="0.35"/>`,
  ][s]||'';
}

function drawChar(el,di,outfit){
  const d=DOLLS[di];
  const hc=outfit.hc;
  const hl=hlx(hc,62);
  el.innerHTML=`<defs>
    <radialGradient id="sg" cx="34%" cy="26%" r="70%">
      <stop offset="0%" stop-color="${d.skL}"/>
      <stop offset="100%" stop-color="${d.sk}"/>
    </radialGradient>
    <radialGradient id="ig" cx="36%" cy="26%" r="64%">
      <stop offset="0%" stop-color="${d.iL}"/>
      <stop offset="55%" stop-color="${d.iM}"/>
      <stop offset="100%" stop-color="${d.iD}"/>
    </radialGradient>
    <radialGradient id="cg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${d.ch}" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="${d.ch}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hg" x1="12%" y1="0%" x2="88%" y2="55%">
      <stop offset="0%" stop-color="${hc}"/>
      <stop offset="40%" stop-color="${hl}"/>
      <stop offset="100%" stop-color="${hc}"/>
    </linearGradient>
  </defs>
  ${hairBack(outfit.hair,hc)}
  ${bodyParts(d)}
  ${topCloth(outfit.top)}
  ${botCloth(outfit.bot,outfit.top)}
  ${shoes(outfit.shoes)}
  ${face(d)}
  ${hat(outfit.hat,hc,hl)}
  ${hairFront(outfit.hair,hc,hl)}`;
}

// ============================================================
// DRESS-UP UI
// ============================================================
const CATS={
  hair:{names:['Langt','Kort','Dobbelknut','Krøller'],icons:['🦱','💇','🎀','💫']},
  hcolor:{names:HCN,colors:HC},
  top:{names:['T-skjorte','Kjole','Hettejakke','Prinsessekjole'],icons:['👕','👗','🧥','👸']},
  bottom:{names:['Skjørt','Bukse','Shorts'],icons:['🩱','👖','🩳']},
  shoes:{names:['Støvler','Sneakers','Ballerina'],icons:['🥾','👟','🩰']},
  hat:{names:['Ingen','Krone','Sløyfe','Hatt'],icons:['❌','👑','🎀','🎩']},
};

function setCat(c,btn){
  sfxClick();
  state.cat=c;
  document.querySelectorAll('.cat').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  renderItems();
}

function renderItems(){
  const cat=state.cat,cfg=CATS[cat],row=document.getElementById('item-row');
  if(cat==='hcolor'){
    row.innerHTML=HC.map((c,i)=>`
      <button class="ibtn${state.outfit.hc===c?' sel':''}" onclick="applyItem('hcolor',${i})" title="${HCN[i]}">
        <div style="width:38px;height:38px;border-radius:50%;background:${c};box-shadow:inset 0 3px 8px rgba(255,255,255,0.3),inset 0 -2px 5px rgba(0,0,0,0.15)"></div>
      </button>`).join('');
    return;
  }
  const isHat=cat==='hat';
  row.innerHTML=cfg.names.map((n,i)=>{
    const sel=isHat?(i===0?state.outfit.hat===-1:state.outfit.hat===i-1):(state.outfit[cat]===i);
    return`<button class="ibtn${sel?' sel':''}" onclick="applyItem('${cat}',${i})" title="${n}">
      <div style="font-size:1.6rem;line-height:1">${cfg.icons[i]}</div>
      <div style="font-size:0.48rem;margin-top:2px;color:#666;font-weight:800;max-width:50px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${n}</div>
    </button>`;
  }).join('');
}

function applyItem(cat,i){
  const isSpecial=cat==='hat'||cat==='hcolor';
  isSpecial?sfxSparkle():sfxPop();
  const btn=event.currentTarget;
  btn.classList.add('sparkle-anim');
  setTimeout(()=>btn.classList.remove('sparkle-anim'),320);
  switch(cat){
    case'hair':    state.outfit.hair=i;break;
    case'hcolor':  state.outfit.hc=HC[i];break;
    case'top':     state.outfit.top=i;break;
    case'bottom':  state.outfit.bot=i;break;
    case'shoes':   state.outfit.shoes=i;break;
    case'hat':     state.outfit.hat=i===0?-1:i-1;break;
  }
  updateAv();renderItems();
}

function updateAv(){
  const el=document.getElementById('main-av');
  if(el)drawChar(el,state.doll,state.outfit);
}

// ============================================================
// FURNITURE
// ============================================================
const ROOM_FURNITURE=[
  [{id:'sofa',e:'🛋️',l:'Sofa'},{id:'tv',e:'📺',l:'TV'},{id:'plant',e:'🪴',l:'Plante'},
   {id:'lamp',e:'💡',l:'Lampe'},{id:'coffee',e:'☕',l:'Kaffe'},{id:'books',e:'📚',l:'Bøker'}],
  [{id:'cake',e:'🍰',l:'Kake'},{id:'chair',e:'🪑',l:'Stol'},{id:'muffin',e:'🧁',l:'Muffins'},
   {id:'pan',e:'🍳',l:'Panne'},{id:'tea',e:'🫖',l:'Te'},{id:'bowl',e:'🥣',l:'Bolle'}],
  [{id:'bed',e:'🛏️',l:'Seng'},{id:'crown',e:'👑',l:'Krone'},{id:'mirror',e:'🪞',l:'Speil'},
   {id:'gem',e:'💎',l:'Smykke'},{id:'flower',e:'🌸',l:'Blomst'},{id:'bow',e:'🎀',l:'Sløyfe'}],
  [{id:'bear',e:'🧸',l:'Bamse'},{id:'target',e:'🎯',l:'Mål'},{id:'palette',e:'🎨',l:'Maling'},
   {id:'ball',e:'⚽',l:'Ball'},{id:'blocks',e:'🧱',l:'Klosser'},{id:'kite',e:'🪁',l:'Drage'}],
  [{id:'crystal',e:'🔮',l:'Krystall'},{id:'star',e:'⭐',l:'Stjerne'},{id:'moon',e:'🌙',l:'Måne'},
   {id:'wand',e:'🪄',l:'Tryllestav'},{id:'sparkle',e:'💫',l:'Gnist'},{id:'rainbow',e:'🌈',l:'Regnbue'}],
];
const FURN_DEFAULTS=[
  [{id:'sofa',x:30,y:62},{id:'tv',x:72,y:44},{id:'plant',x:90,y:72}],
  [{id:'cake',x:50,y:54},{id:'chair',x:28,y:66},{id:'tea',x:74,y:62}],
  [{id:'bed',x:24,y:58},{id:'mirror',x:72,y:44},{id:'flower',x:88,y:72}],
  [{id:'bear',x:34,y:62},{id:'ball',x:66,y:66},{id:'palette',x:82,y:44}],
  [{id:'crystal',x:45,y:54},{id:'star',x:24,y:42},{id:'moon',x:76,y:42}],
];
const furnPos=[null,null,null,null,null];

function initRoomFurniture(idx){
  if(furnPos[idx])return;
  furnPos[idx]={};
  FURN_DEFAULTS[idx].forEach(d=>{furnPos[idx][d.id]={x:d.x,y:d.y};});
}

function renderFurniture(idx){
  const layer=document.getElementById('furn-layer');
  if(!layer||!furnPos[idx])return;
  layer.innerHTML='';
  ROOM_FURNITURE[idx].forEach(item=>{
    const p=furnPos[idx][item.id];
    if(!p)return;
    const el=document.createElement('div');
    el.className='furn-item';
    el.dataset.id=item.id;
    el.dataset.room=idx;
    el.style.left=p.x+'%';
    el.style.top=p.y+'%';
    el.innerHTML=`<div class="furn-inner"><span class="furn-emoji">${item.e}</span><span class="furn-lbl">${item.l}</span></div>`;
    el.addEventListener('pointerdown',startDrag);
    layer.appendChild(el);
  });
}

function renderFurnShop(idx){
  const shop=document.getElementById('furn-shop');
  if(!shop)return;
  const pos=furnPos[idx]||{};
  shop.innerHTML=ROOM_FURNITURE[idx].map(item=>{
    const placed=!!pos[item.id];
    return`<button class="fshop-btn${placed?' fshop-placed':''}" onclick="toggleFurniture(${idx},'${item.id}')" title="${placed?'Klikk for å fjerne '+item.l:'Legg til '+item.l}">
      <span style="font-size:1.6rem;line-height:1">${item.e}</span>
      <span style="font-size:0.48rem;font-weight:800;color:#666">${item.l}</span>
    </button>`;
  }).join('');
}

function toggleFurniture(idx,id){
  if(!furnPos[idx])furnPos[idx]={};
  if(furnPos[idx][id]){
    sfxClick();
    delete furnPos[idx][id];
  } else {
    sfxPop();
    furnPos[idx][id]={x:50,y:45};
  }
  renderFurniture(idx);
  renderFurnShop(idx);
}

function toggleFurnPanel(){
  sfxClick();
  const p=document.getElementById('furn-panel');
  const b=document.querySelector('.furn-btn');
  p.classList.toggle('open');
  if(b)b.classList.toggle('open',p.classList.contains('open'));
}

// drag-and-drop for furniture
let _drag=null;

function startDrag(e){
  e.preventDefault();
  const el=e.currentTarget;
  el.setPointerCapture(e.pointerId);
  const cr=document.getElementById('r-container').getBoundingClientRect();
  _drag={el,room:+el.dataset.room,id:el.dataset.id,
    sx:e.clientX,sy:e.clientY,
    ox:parseFloat(el.style.left),oy:parseFloat(el.style.top),cr};
  el.classList.add('dragging');
  el.onpointermove=onDrag;
  el.onpointerup=el.onpointercancel=endDrag;
}

function onDrag(e){
  if(!_drag)return;
  const{el,cr,sx,sy,ox,oy}=_drag;
  const nx=Math.max(4,Math.min(96,ox+(e.clientX-sx)/cr.width*100));
  const ny=Math.max(4,Math.min(96,oy+(e.clientY-sy)/cr.height*100));
  el.style.left=nx+'%';
  el.style.top=ny+'%';
}

function endDrag(e){
  if(!_drag)return;
  const{el,room,id}=_drag;
  el.classList.remove('dragging');
  el.onpointermove=el.onpointerup=el.onpointercancel=null;
  furnPos[room][id]={x:parseFloat(el.style.left),y:parseFloat(el.style.top)};
  sfxClick();
  _drag=null;
}

// ============================================================
// NAVIGATION
// ============================================================
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>{s.classList.remove('active','screen-pop');});
  const el=document.getElementById('screen-'+id);
  el.classList.add('active');
  requestAnimationFrame(()=>el.classList.add('screen-pop'));
}
function pickDoll(i){
  sfxBoing();
  state.doll=i;
  const d=DOLLS[i];
  state.outfit={hair:i%4,hc:d.defHair,top:d.defTop,bot:0,shoes:i%3,hat:d.defHat};
  document.getElementById('av-name').textContent=d.name;
  showScreen('neighborhood');
  updateAv();renderItems();
}
function goSelect(){sfxClick();showScreen('select');}
function enterRoom(idx){
  if(!ROOM_SVGS[idx])return;
  sfxChime();
  const g=document.getElementById('h'+idx);
  if(g){g.classList.add('hglow-on');setTimeout(()=>g.classList.remove('hglow-on'),1200);}
  state.room=idx;
  document.getElementById('r-ttl').textContent=ROOMS[idx].t;
  document.getElementById('room-bg').innerHTML=ROOM_SVGS[idx];
  const fp=document.getElementById('furn-panel');
  if(fp)fp.classList.remove('open');
  const fb=document.querySelector('.furn-btn');
  if(fb)fb.classList.remove('open');
  initRoomFurniture(idx);
  renderFurniture(idx);
  renderFurnShop(idx);
  setTimeout(()=>showScreen('room'),400);
}
function leaveRoom(){
  sfxWhoosh();
  const fp=document.getElementById('furn-panel');
  if(fp)fp.classList.remove('open');
  showScreen('neighborhood');
}

// ============================================================
// ASSET LOADING
// ============================================================
const ROOM_SVGS=[];

async function loadAssets(){
  const files=['neighborhood','room1','room2','room3','room4','room5'];
  const [nb,...rooms]=await Promise.all(
    files.map(f=>fetch(`svg/${f}.svg`).then(r=>r.text()))
  );
  document.querySelector('.nb-scene').innerHTML=nb;
  rooms.forEach((svg,i)=>{ROOM_SVGS[i]=svg;});
}

// ============================================================
// INIT
// ============================================================
loadAssets();

DOLLS.forEach((d,i)=>{
  const el=document.getElementById('sd'+i);
  const pre={hair:i%4,hc:d.defHair,top:d.defTop,bot:0,shoes:i%3,hat:d.defHat};
  drawChar(el,i,pre);
});
