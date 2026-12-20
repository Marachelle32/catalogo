// "Preventivo in 2 minuti" — Circollettivo Marachelle
// Tutte le tariffe e le regole sono qui in alto: per cambiare un prezzo basta cambiare un numero.
(()=>{
const CFG={
  tel:'393386472147',                 // WhatsApp e telefono di Michele
  natale:{fino:'2027-01-07',sconto:.10,nome:'Regalo di Natale'},
  acconto:.20,
  trasfertaGratisKm:20,
  mesiCalendario:6,
  slot:['8-10','10-12','12-14','14-16','16-18','18-20','20-22','22-24'],
  // come si scompone il budget per scuole ed enti (somma 100)
  voci:[['Progettazione e coordinamento',15],['Conduzione artistica e pedagogica',60],['Attrezzatura e materiali',15],['Trasporto e logistica',10]],
  mostraOperatori:true,              // Rich 20/12: operatori solo nell'offerta finale
  minBambiniGrandi:75,                // Famiglie in gioco, La città del circo, La festa grande
  piccoliInvitati:750,                // cifra fissa
  // Foglio Google pubblicato come CSV (colonne: data AAAA-MM-GG | stato giallo/rosso | fasce occupate es. 14-16 16-18)
  foglioCSV:''
};
// chi scrive → come si presenta il budget: tot = solo totale, quota = totale + quota a bambino, voci = totale scomposto
const CAT=[
  ['famiglia','Famiglia o privato','tot'],
  ['comitato','Comitato genitori o di classe','quota'],
  ['gruppo','Gruppo informale o homeschooling','quota'],
  ['assinf','Associazione informale','quota'],
  ['ass','Associazione (APS, ODV, sportiva)','voci'],
  ['coop','Cooperativa sociale o ente del terzo settore','voci'],
  ['scuola','Scuola pubblica','voci'],
  ['paritaria','Scuola paritaria o privata','voci'],
  ['comune','Comune o ente pubblico','voci'],
  ['centro','Centro estivo','voci'],
  ['azienda','Azienda, locale o wedding planner','tot']];
const F={
  compleanno:{n:'Compleanno al circo',p:21,t:'compleanno',k:'Festa privata',sub:'Uno spettacolo tutto per il festeggiato, poi tutti in pista con palline, piatti e foulard.',m:['2 ore','dai 3 anni','fino a 40 bambini']},
  naso:{n:"Col naso all'insù",p:17,t:'naso',k:'Spettacolo',sub:'Circo-teatro poetico per piazze, feste e teatri, per grandi e piccini.',m:['30 minuti','o 1 ora con laboratorio']},
  famiglie:{n:'Famiglie in gioco',p:18,t:'grandi',k:'Grande festa',sub:'Bambini e genitori in pista insieme, con i genitori volontari preparati da noi.',m:['2 ore','da 75 bambini']},
  citta:{n:'La città del circo',p:19,t:'grandi',k:'Avventura a tappe',sub:'Un passaporto e nove tappe di circo da esplorare: due ore di avventura senza limiti.',m:['2 ore','da 75 bambini']},
  festa:{n:'La festa grande',p:8,t:'grandi',k:'Festa della scuola',sub:'La festa di fine anno diventa un grande evento di circo per tutta la scuola.',m:['2 ore','da 75 bambini']},
  piccoli:{n:'Piccoli invitati',p:22,t:'piccoli',k:'Matrimoni ed eventi',sub:'Un piccolo circo tutto per i bambini, mentre gli adulti si godono la festa.',m:['fino a 40 bambini']},
  circondari:{n:'CIRCOndari',p:7,t:'su',k:'Rassegna nelle scuole',sub:'Settimane di circo e teatro nelle classi, con la relazione finale per la scuola.',m:['1 settimana o 1 mese']},
  primo:{n:'Primo lancio',p:10,t:'su',k:'Laboratorio inclusivo',sub:'Un primo incontro con il circo, a misura di ognuno, per gruppi fragili.',m:['5 incontri','10–12 persone']},
  passaggi:{n:'Passaggi',p:11,t:'su',k:'Formazione',sub:'Il nostro metodo nelle mani di educatori e operatori.',m:['3 moduli da 5 incontri']},
  piazza:{n:'Piazza aperta',p:12,t:'su',k:'Laboratorio aperto',sub:'Il circo arriva nel quartiere, al parco o in palestra, anche senza una sede.',m:['8 incontri','fino a 15 bambini']},
  estate:{n:'Estate in pista',p:14,t:'su',k:'Centri estivi',sub:'Settimane di circo che finiscono sotto i riflettori.',m:['1–3 settimane','fino a 30 bambini']},
  sotto:{n:'Sotto casa',p:15,t:'su',k:'Il circo dove volete voi',sub:'Casa, giardino o parco: ognuno versa la sua quota.',m:['un pomeriggio o una settimana']}};
const GRUPPI=[['Feste, spettacoli ed eventi','Prezzo subito',['compleanno','piccoli','naso','famiglie','citta','festa']],
              ['Percorsi e laboratori','Preventivo su misura entro 24 ore',['circondari','primo','passaggi','piazza','estate','sotto']]];
const INCL={
  compleanno:['Spettacolo di 15 minuti dedicato al festeggiato e laboratorio di 1 ora e 45','Attrezzatura per ogni bambino','Il festeggiato protagonista del gran finale'],
  naso:['Spettacolo di circo-teatro di 30 minuti','Attrezzatura di scena e musica','Funziona al chiuso, all\u2019aperto e in strada'],
  nasolab:['Spettacolo di 30 minuti','Laboratorio di 30 minuti in cui i bambini provano gli attrezzi','Attrezzatura per tutti'],
  famiglie:['Spettacolo d\u2019apertura','Postazioni di circo per bambini e adulti','Preparazione dei genitori volontari'],
  citta:['Spettacolo d\u2019apertura','Passaporto, nove tappe e timbri','Ognuno sceglie il suo percorso, senza code'],
  festa:['Spettacolo d\u2019apertura','Progettazione con la scuola o il comitato','Attrezzatura per tutti'],
  piccoli:['Un piccolo circo tutto per i bambini, in uno spazio dedicato','Bambini sempre seguiti, gli adulti si godono la festa','Attrezzatura per tutti']};
// operatori (Rich 20/12): fino a 20 bambini 1, fino a 80 2, fino a 100 3, fino a 150 4
const OPS=(f,S)=>{const n=(f==='naso'&&S.formula!=='lab')?0:(S.n||0);
  return n<=20?'1':n<=80?'2':n<=100?'3':n<=150?'4':'da definire insieme'};

const D=window.DISPONIBILITA||{giorni:{},slot:{}};
if(CFG.foglioCSV) fetch(CFG.foglioCSV,{cache:'no-store'}).then(r=>r.ok?r.text():Promise.reject()).then(t=>{
  const G={},SL={};
  t.split(/\r?\n/).slice(1).forEach(l=>{const c=l.split(',').map(x=>x.trim().replace(/^"|"$/g,''));
    let d=c[0]; const m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(d); if(m) d=`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
    const st=(c[1]||'').toLowerCase(); if(st==='giallo'||st==='rosso') G[d]=st;
    const f=(c[2]||'').match(/\d{1,2}\s*-\s*\d{1,2}/g); if(f) SL[d]=f.map(x=>x.replace(/\s/g,''));});
  D.giorni=G; D.slot=SL; if(ui.classList.contains('open')&&steps()[step]==='quando') render();
}).catch(()=>{});
const $=s=>document.querySelector(s), esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const eur=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' €';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=new Date(); today.setHours(0,0,0,0);
const natale=()=>iso(today)<=CFG.natale.fino;
const MESI=['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
const GG=['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'];
const dataLunga=s=>{const d=new Date(s+'T12:00');return `${GG[d.getDay()]} ${d.getDate()} ${MESI[d.getMonth()]} ${d.getFullYear()}`};
const fascia=s=>s.replace('-','–');
// contiguous slots become one range: 18-20 + 20-22 → 18–22
const orari=a=>{const o=[]; a.forEach(x=>{const [p,q]=x.split('-'); const l=o[o.length-1]; if(l&&l[1]===p) l[1]=q; else o.push([p,q])}); return o.map(([p,q])=>p+'–'+q).join(' e ')};
const dataBreve=s=>{const d=new Date(s+'T12:00'); return `${GG[d.getDay()]} ${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`};

let S={}, step=0, mese=0;
const reset=()=>{S={cat:'',f:'',eta:'',n:0,formula:'',vol:null,gioc:null,ore:'',part:0,note:'',comune:'',luogo:'',data:'',slot:[],nodata:false,palline:null,nome:'',tel:'',mail:'',rich:'',code:''};step=0;mese=0};
reset();

function steps(){const f=F[S.f], a=['chi','format','dett','dove','quando'];
  if(S.f==='compleanno'&&S.eta==='6') a.push('extra');
  a.push('fine'); return a}

// ---------- calcolo ----------
function calc(){
  const f=F[S.f]; if(!f||f.t==='su') return null;
  const L=[]; let unit=0, nome=f.n, gift='', incl=INCL[S.f], durata='';
  const n=S.n, fx=n<=20?'fino a 20':'da 21 a 40';
  if(f.t==='compleanno'){
    L.push([`${f.n} · ${n} invitati`, S.eta==='35'?(n<=20?400:600):(n<=20?300:600)]);
    if(S.eta==='6'&&S.palline) L.push([`Set di 3 palline per ogni invitato, costruite insieme · ${n} × 5 €`,5*n]);
    durata='2 ore';
  } else if(f.t==='naso'){
    if(S.formula==='lab'){L.push([`${f.n}, spettacolo + laboratorio · ${n} bambini`, n<=20?500:600]); incl=INCL.nasolab; durata='1 ora'}
    else {L.push([`${f.n}, spettacolo di 30 minuti`,300]); durata='30 minuti'}
  } else if(f.t==='piccoli'){
    L.push([`${f.n} · fino a ${n} bambini`, CFG.piccoliInvitati]); durata='concordata con voi';
  } else {
    unit=S.vol?10:15;
    if(S.f!=='festa') {nome=S.vol?F.famiglie.n:F.citta.n; incl=INCL[S.vol?'famiglie':'citta']}
    const nf=Math.max(n,CFG.minBambiniGrandi); L.push([n<CFG.minBambiniGrandi?`${f.n} · quota minima ${nf} bambini × ${unit} €`:`${f.n} · ${n} bambini × ${unit} €`, nf*unit]);
    if(S.vol) gift='Laboratorio di formazione al circo-teatro per i genitori volontari, 2 ore';
    durata='2 ore';
  }
  const sub=L.reduce((a,l)=>a+l[1],0), sc=natale()?Math.round(sub*CFG.natale.sconto):0, tot=sub-sc;
  const sF=S.f==='festa'?F.festa:(f.t==='grandi'?F[S.vol?'famiglie':'citta']:f);
  return {nome,sub:sF.sub,L,subt:sub,sc,tot,unit,gift,incl,durata,ops:OPS(S.f,S),n,acc:Math.round(tot*CFG.acconto)};
}
const catMode=()=>(CAT.find(c=>c[0]===S.cat)||[])[2]||'tot';
const catName=()=>(CAT.find(c=>c[0]===S.cat)||[])[1]||'';

// ---------- interfaccia ----------
const ui=document.createElement('div');
ui.id='pv'; ui.setAttribute('role','dialog'); ui.setAttribute('aria-modal','true'); ui.setAttribute('aria-label','Crea la tua offerta');
ui.innerHTML=`<div id="pvS"><div id="pvH"><div><div class="pvk">Crea la tua offerta</div><div id="pvBar"><i></i></div></div><button id="pvX" aria-label="Chiudi"><svg width="16" height="16" viewBox="0 0 16 16"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><div id="pvB"></div><div id="pvF"><button id="pvBack">Indietro</button><button id="pvNext">Avanti</button></div></div>`;
document.body.appendChild(ui);
const B=$('#pvB'), next=$('#pvNext'), back=$('#pvBack');

const ch=(k,v,l,extra='',cls='')=>`<button class="pvc${cls}${S[k]===v?' on':''}" data-k="${k}" data-v="${esc(v)}">${l}${extra}</button>`;
const yn=(k,q,nota='')=>`<h3>${q}</h3><div class="pvrow">${ch(k,true,'Sì')}${ch(k,false,'No')}</div>${nota}`;
function stepper(min,max,stp,lab,hint,def){const v=S.n||def||min;S.n=v;
  return `<h3>${lab}</h3><div class="pvst"><button data-st="-${stp}" aria-label="Meno">−</button><input id="pvN" type="number" inputmode="numeric" min="${min}" max="${max}" value="${v}"><button data-st="${stp}" aria-label="Più">+</button></div>${hint?`<p class="pvh" id="pvNh">${hint(v)}</p>`:''}`}

function render(){
  const st=steps(), id=st[step];
  $('#pvBar i').style.width=((step+1)/st.length*100)+'%';
  back.style.visibility=step?'visible':'hidden';
  next.style.visibility=id==='fine'?'hidden':'visible';
  let h='';
  if(id==='chi'){h=`<h2>Chi organizza?</h2><p class="pvp">Così il preventivo parla la vostra lingua.</p><div class="pvgrid">${CAT.map(c=>ch('cat',c[0],c[1])).join('')}</div>`}
  else if(id==='format'){h=`<h2>Che cosa vi interessa?</h2><p class="pvp">Toccate la proposta che fa per voi.</p>${GRUPPI.map(([g,b,l])=>`<div class="pvgh"><h4>${g}</h4><span>${b}</span></div><div class="pvgrid">${l.map(k=>ch('f',k,`<span class="pvfk">${F[k].k}</span><b class="pvfn">${F[k].n}</b><span class="pvfs">${F[k].sub}</span><span class="pvfm">${F[k].m.map(x=>`<i>${x}</i>`).join('')}</span>`,'',' pvfmt')).join('')}</div>`).join('')}`}
  else if(id==='dett'){const f=F[S.f];
    h=`<h2>${f.n}</h2>`;
    if(f.t==='compleanno'){
      h+=`<h3>Quanti anni hanno i bambini?</h3><div class="pvrow">${ch('eta','35','3–5 anni')}${ch('eta','6','Dai 6 anni')}</div>`+
        stepper(5,40,1,'Quanti invitati, al massimo?',v=>v<=20?'Fascia fino a 20 invitati':'Fascia da 21 a 40 invitati')+
        `<p class="pvh">Più di 40 bambini? Scriveteci: prepariamo una festa su misura.</p>`;
    } else if(f.t==='naso'){
      h+=`<h3>Quale formula?</h3><div class="pvgrid">${ch('formula','show','<b>Solo spettacolo</b><small>30 minuti, pubblico fino a 500 persone</small>')}${ch('formula','lab','<b>Spettacolo + laboratorio</b><small>1 ora: 30 minuti di spettacolo e 30 in cui i bambini provano</small>')}</div>`;
      if(S.formula==='lab') h+=stepper(5,40,1,'Quanti bambini al laboratorio, al massimo?',v=>v<=20?'Fascia fino a 20 bambini':'Fascia da 21 a 40 bambini');
    } else if(f.t==='grandi'){
      h+=stepper(CFG.minBambiniGrandi,400,5,'Quanti bambini, circa?',()=>`Formato pensato per grandi numeri: da ${CFG.minBambiniGrandi} bambini in su.`,100)+
        yn('vol','Qualche genitore può fare da volontario?',`<p class="pvh pvgift">Con 10–12 genitori volontari la quota scende, e per loro c\u2019è <b>in regalo un laboratorio di formazione al circo-teatro di 2 ore</b>.</p>`)+
        yn('gioc','Anche i genitori vogliono giocare?');
    } else if(f.t==='piccoli'){
      h+=stepper(1,40,1,'Quanti bambini, circa?',()=>'Fino a 40 bambini, per tutta la durata della festa.',15);
    } else {
      h+=`<p class="pvp">Questa proposta la costruiamo su misura: ci servono due dati e vi mandiamo il preventivo entro 24 ore.</p>`+
        stepper(1,300,1,'Quanti partecipanti, circa?')+
        `<h3>Qualcosa da sapere? <small>(facoltativo)</small></h3><textarea id="pvNote" rows="3" placeholder="Età, numero di classi o di settimane, esigenze particolari…">${esc(S.note)}</textarea>`;
    }}
  else if(id==='dove'){h=`<h2>Dove si fa?</h2><h3>Comune</h3><input id="pvCom" type="text" autocomplete="address-level2" placeholder="Es. Treviso" value="${esc(S.comune)}"><h3>Al chiuso o all\u2019aperto?</h3><div class="pvrow">${ch('luogo','Al chiuso','Al chiuso')}${ch('luogo','All\u2019aperto','All\u2019aperto')}${ch('luogo','Da decidere','Da decidere')}</div><p class="pvh">La trasferta è compresa entro ${CFG.trasfertaGratisKm} km. Se piove troviamo insieme un altro spazio o un\u2019altra data.</p>`}
  else if(id==='quando'){h=`<h2>Quando?</h2><p class="pvp">Scegliete un giorno e la fascia oraria: la teniamo da parte per voi finché non ci sentiamo.</p>${cal()}`}
  else if(id==='extra'){h=`<h2>Un regalo per tutti?</h2><div class="pvgrid">${ch('palline',true,'<b>Sì, il set di 3 palline per ogni invitato</b><small>Le costruiamo insieme durante la festa e ognuno se le porta a casa · 5 € a bambino</small>')}${ch('palline',false,'<b>No, grazie</b>')}</div>`}
  else if(id==='fine'){h=fine(); loadPdf().catch(()=>{})}
  B.innerHTML=h; B.scrollTop=0; valid();
  const n=$('#pvN'); if(n) n.oninput=()=>{S.n=+n.value||0; const hh=$('#pvNh'); if(hh&&stepH) hh.textContent=stepH(S.n); valid()};
}
let stepH=null;
const hints={compleanno:v=>v<=20?'Fascia fino a 20 invitati':'Fascia da 21 a 40 invitati', naso:v=>v<=20?'Fascia fino a 20 bambini':'Fascia da 21 a 40 bambini'};

function cal(){
  const first=new Date(today.getFullYear(),today.getMonth()+mese,1), last=new Date(today); last.setMonth(last.getMonth()+CFG.mesiCalendario);
  const off=(first.getDay()+6)%7, dim=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
  let g='';
  for(let i=0;i<off;i++) g+='<span></span>';
  for(let d=1;d<=dim;d++){const dt=new Date(first.getFullYear(),first.getMonth(),d), k=iso(dt);
    const out=dt<=today||dt>last, s=out?'x':(D.giorni[k]==='rosso'?'r':D.giorni[k]==='giallo'?'g':'v');
    g+=`<button class="d ${s}${S.data===k?' on':''}" data-d="${k}" ${out?'disabled':''} aria-label="${dataLunga(k)}">${d}</button>`}
  const maxM=CFG.mesiCalendario;
  let sl='';
  if(S.data){const busy=D.slot[S.data]||[];
    sl=`<h3>${dataLunga(S.data)}: a che ora pensate?</h3>${D.giorni[S.data]==='rosso'?'<p class="pvh pvbusy">In questo giorno siamo già impegnati. Potete indicarlo lo stesso come preferenza: al telefono vi diciamo se si libera o vi proponiamo il giorno più vicino.</p>':D.giorni[S.data]==='giallo'?'<p class="pvh">Giornata con già qualche impegno: ve la confermiamo al telefono.</p>':''}<div class="pvslot">${CFG.slot.map(x=>`<button class="pvc${S.slot.includes(x)?' on':''}" data-sl="${x}" ${busy.includes(x)?'disabled':''}>${fascia(x)}</button>`).join('')}</div>`}
  return `<div class="cal"><div class="calh"><button data-m="-1" ${mese<=0?'disabled':''} aria-label="Mese precedente">‹</button><b>${MESI[first.getMonth()]} ${first.getFullYear()}</b><button data-m="1" ${mese>=maxM?'disabled':''} aria-label="Mese successivo">›</button></div>
  <div class="calg"><i>L</i><i>M</i><i>M</i><i>G</i><i>V</i><i>S</i><i>D</i>${g}</div>
  <div class="leg"><span><i class="v"></i>Libero</span><span><i class="g"></i>Qualche impegno, si può chiedere</span><span><i class="r"></i>Occupato, solo come preferenza</span></div></div>${sl}
  <button class="pvc pvnd${S.nodata?' on':''}" data-nd="1">Non abbiamo ancora una data</button>`}

function offerta(c){
  const m=catMode();
  let rows=c.L.map(([a,v])=>`<tr><td>${esc(a)}</td><td>${eur(v)}</td></tr>`).join('');
  if(c.gift) rows+=`<tr class="gift"><td>In regalo: ${esc(c.gift)}</td><td>0 €</td></tr>`;
  if(c.sc) rows+=`<tr class="sc"><td>${CFG.natale.nome} −${CFG.natale.sconto*100}%</td><td>−${eur(c.sc)}</td></tr>`;
  let after='';
  if(m==='quota'&&c.n&&!(S.f==='naso'&&S.formula!=='lab')) after=`<p class="pvq">Circa <b>${eur(Math.ceil(c.tot/c.n))}</b> a bambino: facile da dividere tra le famiglie.</p>`;
  if(m==='voci'){let r=c.tot; after=`<table class="pvv">${CFG.voci.map(([v,p],i)=>{const x=i<CFG.voci.length-1?Math.round(c.tot*p/100):r; r-=x; return `<tr><td>${v}</td><td>${eur(x)}</td></tr>`}).join('')}</table>`}
  return `<div class="pvo"><div class="pvk">La vostra proposta</div><h2>${esc(c.nome)}</h2><p class="pvp">${esc(c.sub)}</p>
  <ul class="pvi">${c.incl.map(i=>`<li>${esc(i)}</li>`).join('')}<li>Durata: ${c.durata}</li>${CFG.mostraOperatori?`<li>Operatori: ${esc(c.ops)}</li>`:''}</ul>
  <table class="pvt">${rows}<tr class="tot"><td>Totale</td><td>${eur(c.tot)}</td></tr></table>${after}
  <p class="pvh">Prezzo finale, senza IVA da aggiungere. Stima senza impegno, la confermiamo dopo una breve telefonata. Per fermare la data basta un acconto del 20% (${eur(c.acc)}).</p></div>`}

function riepilogo(){
  const f=F[S.f], c=calc(), r=[];
  r.push(['Chi organizza',catName()]);
  r.push(['Proposta',c?c.nome:f.n]);
  if(f.t==='compleanno') r.push(['Invitati',`${S.n}, ${S.eta==='35'?'3–5 anni':'dai 6 anni'}`]);
  else if(f.t==='naso') r.push(['Formula',S.formula==='lab'?`Spettacolo + laboratorio, ${S.n} bambini`:'Solo spettacolo']);
  else if(f.t==='piccoli') r.push(['Bambini',S.n]);
  else if(f.t==='grandi') {r.push(['Bambini',S.n]); r.push(['Genitori volontari',S.vol?'sì':'no']); r.push(['Anche i genitori giocano',S.gioc?'sì':'no'])}
  else {r.push(['Partecipanti',S.n]); if(S.note) r.push(['Note',S.note])}
  if(S.palline) r.push(['Extra','Set di 3 palline per ogni invitato']);
  if(c&&CFG.mostraOperatori) r.push(['Operatori',c.ops]);
  r.push(['Dove',S.comune+(S.luogo?', '+S.luogo.toLowerCase():'')]);
  r.push(['Data',S.nodata?'da decidere':`${dataLunga(S.data)}, ore ${orari(S.slot)}${D.giorni[S.data]==='rosso'?' (giorno occupato, preferenza)':''}`]);
  if(natale()) r.push(['Regalo di Natale',`−${Math.round(CFG.natale.sconto*100)}%, richiesta entro il ${dataLunga(CFG.natale.fino).replace(/^\D+/,'').replace(/ \d{4}$/,'')}`]);
  return r}
function rifCode(){if(!S.code) S.code='MAR-'+iso(today).slice(5).replace('-','')+'-'+String(Math.floor(1000+Math.random()*9000)); return S.code}
function waText(){
  const r=riepilogo(), v=k=>(r.find(x=>x[0]===k)||[])[1];
  const data=S.nodata?'da decidere':`${dataBreve(S.data)}, ${orari(S.slot)}${D.giorni[S.data]==='rosso'?' (preferenza, giorno occupato)':''}`;
  const det=r.filter(x=>!['Chi organizza','Proposta','Dove','Data','Stima'].includes(x[0])).map(([k,x])=>`${k}: ${x}`);
  const st=v('Stima');
  return [`*Richiesta di preventivo*\nRif: ${rifCode()}`,
    [`Proposta: ${v('Proposta')}`,`Chi organizza: ${v('Chi organizza')}`,...det,`Data: ${data}`,`Dove: ${v('Dove')}`].join('\n')+(st?`\n*Stima: ${st}*`:''),
    `Nome: ${S.nome}\nTelefono: ${S.tel}\nEmail: ${S.mail}`+(S.rich?`\nRichiamare: di ${S.rich.toLowerCase()}`:'')
  ].join('\n\n')}
// PDF summary the client can keep (jsPDF loaded only when asked)
function loadPdf(){return window.jspdf?Promise.resolve():new Promise((ok,ko)=>{const t=document.createElement('script'); t.src='jspdf.min.js'; t.onload=ok; t.onerror=ko; document.head.appendChild(t)})}
function pdfRiepilogo(){
  if(!window.jspdf) return loadPdf().then(pdfRiepilogo).catch(()=>alert('Non riesco a creare il PDF: riprovate tra poco.'));
  (()=>{
    const T=x=>String(x).replace(/\u2212/g,'-').replace(/\u00b7/g,'·');
    const doc=new jspdf.jsPDF({unit:'mm',format:'a4'}), c=calc(), r=riepilogo(), W=210, M=20;
    const ink=[27,26,23], red=[217,64,42], grey=[110,104,96];
    let y=24;
    doc.setFillColor(243,234,219); doc.rect(0,0,W,297,'F');
    doc.setFont('helvetica','bold'); doc.setFontSize(15); doc.setTextColor(...ink); doc.text('Circollettivo Marachelle',M,y);
    doc.setFillColor(...red); doc.circle(W-M-3,y-2,3,'F');
    doc.setDrawColor(...grey); doc.setLineDashPattern([0.6,1.6],0); doc.setLineWidth(.5); doc.line(M,y+6,W-M-9,y+6); doc.setLineDashPattern([],0);
    y+=22; doc.setFontSize(22); doc.text(c?'Il vostro preventivo':'Riepilogo della vostra richiesta',M,y);
    y+=8; doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(...grey);
    doc.text(T(`Rif. ${rifCode()} · ${dataLunga(iso(today))}`),M,y);
    const sec=(t)=>{y+=9.5; doc.setFont('helvetica','bold'); doc.setFontSize(9.5); doc.setTextColor(...red); doc.text(t.toUpperCase(),M,y); y+=2.5; doc.setDrawColor(...ink); doc.setLineWidth(.3); doc.line(M,y,W-M,y); y+=6.5};
    const row=(k,v)=>{doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(...grey); doc.text(T(k),M,y);
      doc.setTextColor(...ink); const L=doc.splitTextToSize(T(v),W-M-70); doc.text(L,M+50,y); y+=L.length*5+1.8};
    sec('La richiesta'); r.filter(x=>x[0]!=='Stima').forEach(([k,v])=>row(k,String(v)));
    sec('Contatti'); row('Nome',S.nome); row('Telefono',S.tel); row('Email',S.mail); if(S.rich) row('Richiamateci','di '+S.rich.toLowerCase());
    if(c){sec('Cosa comprende'); [...c.incl,'Durata: '+c.durata].forEach(t=>{doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(...ink); const L=doc.splitTextToSize(T('•  '+t),W-M*2); doc.text(L,M,y); y+=L.length*5+1.2});
      sec('Il preventivo');
      const money=(a,v,b)=>{doc.setFont('helvetica',b?'bold':'normal'); doc.setFontSize(b?12:10.5); doc.setTextColor(...ink); const L=doc.splitTextToSize(T(a),W-M*2-35); doc.text(L,M,y); doc.text(T(v),W-M,y,{align:'right'}); y+=L.length*5+1.8};
      c.L.forEach(([a,v])=>money(a,eur(v)));
      if(c.gift) money('In regalo: '+c.gift,'0 €');
      if(c.sc) money(`${CFG.natale.nome} -${CFG.natale.sconto*100}%`,'-'+eur(c.sc));
      y+=1; doc.setDrawColor(...ink); doc.line(M,y-3.5,W-M,y-3.5); y+=1.5; money('Totale',eur(c.tot),true);
      y+=2; doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(...grey);
      const nt=doc.splitTextToSize(T(`Prezzo finale, senza IVA da aggiungere. Preventivo senza impegno: lo confermiamo insieme con una breve telefonata. Per fermare la data basta un acconto del 20%, cioè ${c.acc} euro. Se piove troviamo insieme un altro spazio o un'altra data, senza costi.`),W-M*2);
      doc.text(nt,M,y); y+=nt.length*4.6}
    else {sec('Il preventivo'); doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(...ink); const nt=doc.splitTextToSize('Questa proposta la costruiamo su misura: vi mandiamo il preventivo entro 24 ore.',W-M*2); doc.text(nt,M,y); y+=nt.length*5}
    const fy=Math.max(268,y+10); doc.setFont('helvetica','bold'); doc.setFontSize(12); doc.setTextColor(...ink); doc.text('Ci sentiamo presto!',M,fy);
    doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(...grey);
    doc.text(T(`Michele · +39 338 647 2147 · marachelle32.github.io/catalogo`),M,fy+7);
    const name=`${c?'Preventivo':'Riepilogo'} Marachelle ${rifCode()}.pdf`;
    let file=null; try{file=new File([doc.output('blob')],name,{type:'application/pdf'})}catch(e){}
    if(file&&navigator.canShare&&navigator.canShare({files:[file]})) navigator.share({files:[file],title:c?'Preventivo Marachelle':'Riepilogo della richiesta'}).catch(e=>{if(e&&e.name!=='AbortError') doc.save(name)});
    else doc.save(name);
  })()}

function fine(){
  const c=calc();
  const rr=riepilogo().filter(x=>x[0]!=='Chi organizza'&&x[0]!=='Proposta');
  return `<div class="pvo"><div class="pvk">Il vostro riepilogo</div><h2>${esc(c?c.nome:F[S.f].n)}</h2><dl class="pvrr">${rr.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p>${c?`Inviate la richiesta: subito dopo potete <b>scaricare il vostro preventivo in PDF</b>${natale()?`, con il regalo di Natale già applicato`:''}.`:`Inviate la richiesta: questa proposta la costruiamo su misura e vi mandiamo il <b>preventivo entro 24 ore</b>.`}</p></div>`+
  `<h3>Come vi chiamate?</h3><input id="pvNome" type="text" autocomplete="name" placeholder="Nome e cognome, o nome dell\u2019ente" value="${esc(S.nome)}">
  <h3>Telefono</h3><input id="pvTel" type="tel" autocomplete="tel" inputmode="tel" placeholder="Es. 333 123 4567" value="${esc(S.tel)}">
  <h3>Email</h3><input id="pvMail" type="email" autocomplete="email" inputmode="email" placeholder="nome@esempio.it" value="${esc(S.mail)}">
  <h3>Quando preferite che vi chiamiamo?</h3><div class="pvrow">${['Mattina','Pomeriggio','Sera'].map(o=>ch('rich',o,o)).join('')}</div>
  <ol class="pvhow"><li><b>1</b><span>Premete <i>Invia la richiesta</i>: si apre WhatsApp con il messaggio già scritto</span></li><li><b>2</b><span>In WhatsApp premete <strong>Invia ➤</strong>, altrimenti la richiesta non ci arriva</span></li><li><b>3</b><span>${c?'Tornate qui e scaricate il vostro preventivo':'Tornate qui: il preventivo su misura arriva entro 24 ore'}</span></li></ol>
  <div class="pvact"><a id="pvWa" class="pvbig wa" target="_blank" rel="noopener" href="#"><span class="ic w"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg></span>Invia la richiesta</a>
  <a class="pvbig" href="tel:+${CFG.tel}"><span class="ic t"><svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg></span>Chiama ora</a></div>
  <p class="pvh pvpriv">Usiamo nome, telefono ed email solo per rispondervi: il sito non salva nulla. <a href="privacy.html" target="_blank" rel="noopener">Informativa privacy</a></p>
  <p class="pvh">La richiesta ci arriva su WhatsApp e uno dei nostri trapezisti vi richiama entro 24 ore per confermare tutto insieme.</p>
  <div id="pvOk" hidden><div id="pvAsk"><b>Avete premuto Invia ➤ in WhatsApp?</b> Controllate la chat: se il messaggio non è partito, la richiesta non ci arriva.<button id="pvSent" class="pvbig wa" type="button">Sì, l’ho inviato</button><a id="pvRe" class="pvbig pvre" target="_blank" rel="noopener" href="#">Non ancora: riapri WhatsApp</a></div><div id="pvDone" hidden><b>Grazie!</b> ${c?'La richiesta è partita. Ecco il vostro preventivo, da tenere o da girare a chi decide con voi.':'La richiesta è partita: entro 24 ore vi mandiamo il preventivo su misura.'}<button id="pvPdf" class="pvbig pvpdf" type="button"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 20h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${c?'Scarica il vostro preventivo (PDF)':'Scarica il riepilogo (PDF)'}</button><a class="pvbig pvcomm" href="https://chat.whatsapp.com/BiCltRM5Xae1Ov2zsv6xjt" target="_blank" rel="noopener">Entrate nella nostra community WhatsApp</a><span class="pvh">Novità, date libere e offerte, sempre aggiornati.</span></div></div>`}

function valid(){
  const id=steps()[step]; let ok=true;
  if(id==='chi') ok=!!S.cat;
  if(id==='format') ok=!!S.f;
  if(id==='dett'){const t=F[S.f].t;
    if(t==='compleanno') ok=!!S.eta&&S.n>=1&&S.n<=40;
    if(t==='naso') ok=S.formula==='show'||(S.formula==='lab'&&S.n>=1&&S.n<=40);
    if(t==='grandi') ok=S.n>=1&&S.vol!==null&&S.gioc!==null;
    if(t==='su'||t==='piccoli') ok=S.n>=1;}
  if(id==='dove') ok=S.comune.trim().length>1&&!!S.luogo;
  if(id==='quando') ok=S.nodata||(!!S.data&&S.slot.length>0);
  if(id==='extra') ok=S.palline!==null;
  next.disabled=!ok;
  if(id==='fine'){const w=$('#pvWa'), good=S.nome.trim().length>1&&S.tel.replace(/\D/g,'').length>=8&&/^\S+@\S+\.\S+$/.test(S.mail.trim()); w.classList.toggle('dis',!good); w.href=good?`https://wa.me/${CFG.tel}?text=${encodeURIComponent(waText())}`:'#'}
}

ui.addEventListener('click',e=>{
  if(e.target===ui) return close();
  const c=e.target.closest('[data-k]');
  if(c){const k=c.dataset.k; let v=c.dataset.v; if(v==='true')v=true; else if(v==='false')v=false;
    if(k==='f'&&S.f!==v){S.n=0;S.formula='';S.vol=null;S.gioc=null;S.eta='';S.palline=null;S.ore=''}
    if(k==='eta'&&v!=='6') S.palline=null;
    S[k]=v; const id=steps()[step];
    if((k==='cat'||k==='f')) {render(); setTimeout(go1,160); return}
    if(k==='formula'||k==='eta'){stepH=hints[S.f]||null; render(); return}
    B.querySelectorAll(`[data-k="${k}"]`).forEach(b=>b.classList.toggle('on',b===c)); valid(); return}
  const st=e.target.closest('[data-st]'); if(st){const n=$('#pvN'); S.n=Math.max(+n.min,Math.min(+n.max,(S.n||0)+ +st.dataset.st)); n.value=S.n; const hh=$('#pvNh'); if(hh&&stepH) hh.textContent=stepH(S.n); valid(); return}
  const m=e.target.closest('[data-m]'); if(m){mese+=+m.dataset.m; render(); return}
  const d=e.target.closest('[data-d]'); if(d){S.data=d.dataset.d; S.slot=[]; S.nodata=false; render(); const h=B.querySelector('.pvslot'); h&&h.scrollIntoView({block:'nearest',behavior:'smooth'}); return}
  if(e.target.closest('#pvPdf')){pdfRiepilogo(); return}
  const sl=e.target.closest('[data-sl]'); if(sl){const x=sl.dataset.sl; S.slot=S.slot.includes(x)?S.slot.filter(y=>y!==x):[...S.slot,x].sort((a,b)=>CFG.slot.indexOf(a)-CFG.slot.indexOf(b)); sl.classList.toggle('on'); valid(); return}
  if(e.target.closest('[data-nd]')){S.nodata=!S.nodata; if(S.nodata){S.data='';S.slot=[]} render(); return}
  const w=e.target.closest('#pvWa'); if(w){if(w.classList.contains('dis')){e.preventDefault(); const f=S.nome.trim().length<2?'#pvNome':S.tel.replace(/\D/g,'').length<8?'#pvTel':'#pvMail'; $(f).focus(); $(f).classList.add('pverr'); return} setTimeout(()=>{$('#pvOk').hidden=false; $('#pvAsk').hidden=false; $('#pvDone').hidden=true; $('#pvRe').href=w.href; $('#pvOk').scrollIntoView({block:'nearest',behavior:'smooth'})},400)}
  if(e.target.closest('#pvSent')){$('#pvAsk').hidden=true; $('#pvDone').hidden=false; $('#pvOk').scrollIntoView({block:'nearest',behavior:'smooth'}); return}
});
ui.addEventListener('input',e=>{
  if(e.target.id==='pvCom') S.comune=e.target.value;
  if(e.target.id==='pvNote') S.note=e.target.value;
  if(e.target.id==='pvNome') S.nome=e.target.value;
  if(e.target.id==='pvTel') S.tel=e.target.value;
  if(e.target.id==='pvMail') S.mail=e.target.value;
  e.target.classList&&e.target.classList.remove('pverr');
  valid()});
function go1(){const st=steps(); if(step<st.length-1&&!next.disabled){step++; if(st[step]==='dett') stepH=hints[S.f]||null; render()}}
next.onclick=go1;
back.onclick=()=>{if(step){step--; render()}};
let lastFocus=null;
function open(p){lastFocus=document.activeElement;
  const k=Object.keys(F).find(k=>F[k].p===+p); if(k&&!S.f) S.f=k;
  if(step===steps().length-1&&$('#pvOk')&&!$('#pvOk').hidden) reset(), k&&(S.f=k);
  render(); ui.classList.add('open'); $('#pvX').focus()}
function close(){ui.classList.remove('open'); lastFocus&&lastFocus.focus()}
$('#pvX').onclick=close;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ui.classList.contains('open')) close()});

// pulsante nella barra, a sinistra di Chiama
const btn=document.createElement('button');
btn.id='pvOpen'; btn.className='pill';
btn.innerHTML=`<span class="ic p"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg></span>Crea la tua offerta`;
const row2=$('#row2'), ct=$('#contact'); if(row2) row2.insertBefore(btn,row2.querySelector('#contact')); else ct.insertBefore(btn,ct.firstChild);
btn.onclick=()=>open(($('#read')||{}).dataset?.p);
// e dentro ogni scheda
const cardB=$('#cardB');
if(cardB) new MutationObserver(()=>{const ac=cardB.querySelector('.ac'); if(ac&&!ac.querySelector('.pvcard')){const b=document.createElement('a'); b.href='#'; b.className='pvcard'; b.innerHTML='<span class="ic p"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg></span>Crea la tua offerta'; b.onclick=e=>{e.preventDefault(); const p=($('#read')||{}).dataset?.p; $('#cardC').click(); open(p)}; ac.insertBefore(b,ac.firstChild)}}).observe(cardB,{childList:true});
if(location.hash==='#preventivo') setTimeout(()=>open(),300);
// link diretto: …/#offerta-21 apre il modulo con quel format
{const m=/^#offerta-(\d+)$/.exec(location.hash); if(m) setTimeout(()=>open(m[1]),500)}
// Regalo di Natale: etichetta sul pulsante e riga nel menu, spariscono da sole dopo CFG.natale.fino
if(natale()){
  const pc=Math.round(CFG.natale.sconto*100), fino=dataLunga(CFG.natale.fino).replace(/^\D+/,'').replace(/ \d{4}$/,'');
  const tag=document.createElement('span'); tag.className='xmas'; tag.textContent=`Natale −${pc}% · entro il ${fino}`; btn.appendChild(tag);
  btn.setAttribute('aria-label',`Crea la tua offerta: regalo di Natale −${pc}% prenotando entro il ${fino}`);
  const how=$('#howto'); if(how){const x=document.createElement('button'); x.id='xmasM'; x.innerHTML=`<b>Regalo di Natale</b> −${pc}% se prenotate una data entro il ${fino}`; x.onclick=()=>{$('#close')&&$('#close').click(); open()}; how.after(x)}
}
{const h2=document.querySelector('#howto [data-pv]'); if(h2) h2.onclick=()=>{$('#close')&&$('#close').click(); open()}}
})();
