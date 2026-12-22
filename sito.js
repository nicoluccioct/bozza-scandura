{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)], M=$('#m');
const fermo=matchMedia('(prefers-reduced-motion: reduce)'), stretto=matchMedia('(max-width:900px)');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), ra=(v,a,b)=>cl((v-a)/(b-a)), sm=t=>t*t*(3-2*t);
let via=[]; // pulizia quando si cambia scheda

/* Arancino in stile insegna dipinta */
function insegna(cls=''){
  let s=7; const R=()=>(s=(s*16807)%2147483647)/2147483647;
  const F='M200 30C224 30 252 92 284 176C312 252 336 296 330 332C322 384 262 398 200 398C138 398 78 384 70 332C64 296 88 252 116 176C148 92 176 30 200 30Z';
  const dentro=(x,y,k=1)=>y>70&&y<384&&Math.abs(x-200)<k*Math.min(118,(y-34)*.42);
  let br='',ri='',fi='';
  for(let i=0;i<190;i++){const x=80+R()*240,y=60+R()*325;if(dentro(x,y,.94))br+=`<path d="M${x|0} ${y|0}l${(R()*9-4).toFixed(1)} ${(3+R()*5).toFixed(1)}"/>`}
  for(let i=0;i<560;i++){const x=80+R()*240,y=70+R()*310;if(dentro(x,y,.86)&&y<374)ri+=`<ellipse cx="${x|0}" cy="${y|0}" rx="7" ry="3.1" transform="rotate(${R()*180|0} ${x|0} ${y|0})"/>`}
  const petalo='<path d="M0-12C-9-26-7-40 0-42C7-40 9-26 0-12Z"/>';
  for(let y=0,r=0;y<7;y++)for(let x=0;x<11;x++){const X=x*150+(y%2)*75-60,Y=y*118-10;let p='';for(let k=0;k<12;k++)p+=`<g transform="rotate(${k*30})">${petalo}</g>`;fi+=`<g transform="translate(${X} ${Y}) scale(.92)">${p}</g>`}
  return `<svg class="ins ${cls}" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Disegno di un arancino al ragù che si apre">
  <g fill="#5aa6bb">${fi}</g>
  <path d="M700 40C760 40 780 84 850 84H1010C1040 84 1040 120 1066 134C1110 220 1110 480 1066 566C1040 580 1040 616 1010 616H850C780 616 760 660 700 660C640 660 620 616 550 616H390C360 616 360 580 334 566C290 480 290 220 334 134C360 120 360 84 390 84H550C620 84 640 40 700 40Z" fill="#fdf4e6" stroke="#d9bf9d" stroke-width="7"/>
  <g transform="translate(500 122)"><g class="b"><path d="${F}" fill="#b85a14"/><path d="${F}" fill="#f7cf6b" transform="translate(200 222) scale(.92) translate(-200 -222)"/><g fill="#fff0bd" stroke="#e0ab3e" stroke-width="1.1">${ri}</g>
  <path d="M202 176C232 172 262 226 268 280C272 326 236 344 198 342C158 342 128 322 134 278C140 226 172 180 202 176Z" fill="#c1172c"/><path d="M160 262q14-16 30-4M212 300q16-14 32 0M178 322q14-10 26 0M206 220q12-10 22 4" fill="none" stroke="#8c0d1e" stroke-width="7" stroke-linecap="round"/>
  <g fill="#6f9b34"><circle cx="186" cy="230" r="10"/><circle cx="226" cy="262" r="10"/><circle cx="172" cy="296" r="10"/><circle cx="240" cy="320" r="9"/><circle cx="206" cy="322" r="9"/></g></g>
  <g class="a"><path d="${F}" fill="#d9792a"/><path d="M200 30C224 30 252 92 284 176C312 252 336 296 330 332C322 384 262 398 200 398C268 376 268 200 200 30Z" fill="#b85a14"/><g stroke="#f6b765" stroke-width="3.4" stroke-linecap="round">${br}</g></g></g></svg>`;
}
const figura=(s,a='')=>s.foto?`<img src="${s.foto}" alt="${s.alt||''}" style="object-position:${s.pos}" ${a}>`:insegna();

/* Sottomenu */
const S=$('#sotto');
S.innerHTML=`<ul>${SERVIZI.map((s,i)=>`<li><a href="#${s.id}" data-i="${i}">${s.nome}</a></li>`).join('')}<li class="mob"><a href="#menu-pizzeria">Menù pizzeria</a></li><li class="mob"><a href="#torte">Torte su ordinazione</a></li><li class="mob"><a href="#locale">Il locale</a></li><li class="mob"><a href="#contatti">Contatti</a></li></ul><div class="an" aria-hidden="true">${SERVIZI.map((s,i)=>figura(s).replace('<img','<img loading="lazy"').replace('class="ins ','class="ins ap ')).join('')}</div>`;
const mostra=i=>$$('.an>*',S).forEach((e,k)=>e.classList.toggle('on',k===i)); mostra(0);
const apri=v=>{S.classList.toggle('on',v);['#apri','#burger'].forEach(q=>$(q).setAttribute('aria-expanded',v))};
['#apri','#burger'].forEach(q=>$(q).onclick=()=>apri(!S.classList.contains('on')));
$$('[data-i]',S).forEach(a=>{a.onmouseenter=a.onfocus=()=>mostra(+a.dataset.i)});
S.addEventListener('click',e=>e.target.closest('a')&&apri(false));
addEventListener('keydown',e=>{if(e.key==='Escape')apri(false)});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#sotto,header'))apri(false)});

const contatti=(t='h2')=>`<section class="cont"><div><${t}>Vieni a trovarci</${t}><a class="n" href="tel:+39095983981">095 983981</a><div class="bt"><a class="btn k" href="#prenota">Prenota un tavolo</a><a class="btn k" href="https://goo.gl/maps/n2GvmhueGMdcoCVZ9">Apri la mappa</a></div></div>
<div><dl><div><dt>Martedì – domenica</dt><dd>5:30 – 24:00</dd></div><div><dt>Lunedì</dt><dd>Chiuso</dd></div><div><dt>Indirizzo</dt><dd>Via Vittorio Emanuele 24<br>95033 Biancavilla (CT)</dd></div><div><dt>Email</dt><dd><a href="mailto:info@pasticceriascandura.it">info@pasticceriascandura.it</a></dd></div><div><dt>Social</dt><dd><a href="https://www.instagram.com/scanduradelicatessen/">Instagram</a>, <a href="https://www.facebook.com/SCANDURADELICATESSEN">Facebook</a></dd></div></dl></div></section>`;

/* Home: le sette porte */
function home(){
  const F={pasticceria:['vetrina.jpg','35% 60%'],pizzeria:['r-margherita.jpg','30% 70%'],bar:['bar.jpg','48% 60%'],ristorante:['ristorante.jpg','55% 90%'],gelateria:['granite.jpg','78% 40%'],enoteca:['enoteca.jpg','72% 50%']};
  M.innerHTML=`<section id="porte"><div class="pp">${SERVIZI.map((s,i)=>`<a class="po" href="#${s.id}" style="--i:${i}"><span class="ph">${F[s.id]?`<img src="${F[s.id][0]}" alt="" style="object-position:${F[s.id][1]}">`:insegna()}</span><span class="et">${s.nome}</span><span class="ca"><b>${s.nome}</b><span>${s.breve}</span><i>Entra</i></span></a>`).join('')}</div>
  <div class="ba"><h1>Pasticceria, cucina e pizza a Biancavilla, dal 1971</h1><p id="stato"></p><a class="btn" href="#menu-pizzeria">Sfoglia il menù pizzeria</a></div>
  <div id="sip" aria-hidden="true"><img src="scandura-bianco.png" alt=""></div></section>
  <section id="invito"><a href="#menu-pizzeria" aria-label="Apri il menù della pizzeria"><div class="neon">pizza</div><div class="mini"><div class="pg"><h2>${MENU[0][0]}</h2>${MENU[0][1].map(x=>`<p><span>${x[0]}</span><b>${x[1]}</b></p>`).join('')}</div><div class="cv"><div class="fr"><img src="logo-nero.png" alt=""></div><div class="re"></div></div></div></a>
  <div class="tx"><h2>49 voci, un libro da sfogliare</h2><p>Impasto maturato almeno 48 ore, farina macinata a pietra, lievito fresco.</p><a class="btn" href="#menu-pizzeria">Apri il libro</a></div></section>
  <section class="tre"><button data-f="r-mani.jpg" aria-label="Vedi nella galleria: le mani del pizzaiolo"><img src="r-mani.jpg" alt="Le mani del pizzaiolo aggiungono il basilico" loading="lazy"></button><button data-f="r-sala.jpg" aria-label="Vedi nella galleria: il servizio in sala"><img src="r-sala.jpg" alt="Il servizio in sala" loading="lazy"></button><button data-f="r-pasta.jpg" aria-label="Vedi nella galleria: un primo e un calice"><img src="r-pasta.jpg" alt="Un primo e un calice di rosso" loading="lazy"></button></section>
  <section class="ht"><div><h2>La torta la disegni tu</h2><p>Gusto, piani e scritta: la vedi cambiare mentre scegli, poi mandi la richiesta su WhatsApp.</p><a class="btn" href="#torte">Disegna la tua torta</a></div>${torta({gusto:'Pistacchio',persone:30,occasione:'Compleanno',scritta:'Auguri!'})}</section>
  <section class="st71"><p>Per quarant’anni abbiamo fatto solo dolci. Nel 2013 è arrivata la cucina, e adesso si resta anche a cena.</p><a class="btn k" href="#locale">Guarda il locale</a></section>${contatti()}`;
  document.body.classList.add('scuro'); via.push(()=>document.body.classList.remove('scuro'));
  const po=$$('.po'); let on=-1,auto=0;
  const apre=i=>{if(i===on)return;on=i;po.forEach((p,k)=>p.classList.toggle('on',k===i));const v=$('.ins',po[2]);v.classList.toggle('ap',i===2)};
  const stop=()=>{clearInterval(auto);auto=0};
  po.forEach((p,i)=>{p.onpointerenter=e=>{if(e.pointerType==='mouse'){stop();apre(i)}};p.onfocus=()=>{if(p.matches(':focus-visible')){stop();apre(i)}};p.onclick=e=>{stop();if(on!==i){e.preventDefault();apre(i)}}});
  apre(1);
  if(!fermo.matches){let t=setTimeout(()=>{auto=setInterval(()=>{if(scrollY<innerHeight*.5&&!document.hidden)apre((on+1)%po.length)},4200)},2600);via.push(()=>{clearTimeout(t);stop()});po.forEach(p=>p.addEventListener('pointerenter',()=>clearTimeout(t)));}
  const o=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),q=t=>o.find(x=>x.type===t).value,ap=q('weekday')!=='Mon'&&+q('hour')*60+ +q('minute')>=330;
  $('#stato').textContent=ap?'Aperto ora, fino a mezzanotte':'Chiuso ora. Martedì – domenica, 5:30 – 24:00';
  $$('[data-f]').forEach(e=>e.onclick=()=>{daFoto=e.dataset.f;location.hash='locale'});
  const iv=$('#invito'),cv=$('.cv'); let raf,l=-1;
  const giro=()=>{raf=requestAnimationFrame(giro);const r=iv.getBoundingClientRect(),t=fermo.matches?1:sm(ra(innerHeight-r.top,innerHeight*.45,innerHeight*1.05));if(Math.abs(t-l)<.001)return;l=l<0?t:l+(t-l)*.12;cv.style.transform=`rotateY(${-152*l}deg)`;iv.classList.toggle('acceso',l>.25)};
  giro();via.push(()=>cancelAnimationFrame(raf));
}

/* Torta disegnata in base alle scelte */
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const strati=n=>n<=15?1:n<=40?2:3;
function torta(f,entra){
  const [pa,gl,de]=TORTE.gusti[f.gusto]||TORTE.gusti.Pistacchio,n=strati(f.persone),H=n===1?150:n===2?122:104,Wb=n===1?380:410;
  let g='',y=470,topY=0,topW=0;
  for(let i=0;i<n;i++){const w=Wb-i*112,x=300-w/2,t=y-H,ry=w*.085;let d=`M${x} ${t}`,k=Math.round(w/38),st=w/k;
    for(let j=0;j<k;j++){const c=Math.sin((j+.5)/k*Math.PI)*ry,l=22+((j*7+i*3)%5)*8;d+=`c0 ${l+c*.5} ${st} ${l+c*.5} ${st} 0`}
    let gr='';for(let j=0;j<w/11;j++){const a=j*2.4,q=Math.sqrt((j+.5)/(w/11));gr+=`<ellipse cx="${(300+Math.cos(a)*q*w*.44).toFixed(1)}" cy="${(t+Math.sin(a)*q*ry*.8).toFixed(1)}" rx="4.4" ry="2.4" transform="rotate(${j*47%180} ${(300+Math.cos(a)*q*w*.44).toFixed(1)} ${(t+Math.sin(a)*q*ry*.8).toFixed(1)})"/>`}
    let pe='';const m=Math.round(w/24);for(let j=0;j<=m;j++){const u=j/m*2-1;pe+=`<circle cx="${300+u*w/2}" cy="${y+Math.sqrt(1-u*u)*ry-2}" r="10"/>`}
    g+=`<g class="${entra?'pi':''}" style="animation-delay:${i*.12}s"><path d="M${x} ${t}V${y}A${w/2} ${ry} 0 0 0 ${x+w} ${y}V${t}Z" fill="${pa}"/><path d="M${x+w*.8} ${t}V${y+ry*.62}A${w/2} ${ry} 0 0 0 ${x+w} ${y}V${t}Z" fill="#17110f" opacity=".13"/><path d="${d}Z" fill="${gl}"/><ellipse cx="300" cy="${t}" rx="${w/2}" ry="${ry}" fill="${gl}"/><ellipse cx="300" cy="${t}" rx="${w/2-9}" ry="${ry-4}" fill="#fff" opacity=".16"/><g fill="${de}">${gr}</g><g fill="${gl}" stroke="#17110f" stroke-opacity=".14">${pe}</g></g>`;
    topY=t;topW=w;y=t+4}
  let to='';const o=f.occasione,fiore=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length:10},(_,k)=>`<path transform="rotate(${k*36})" d="M0-9C-9-20-7-32 0-34C7-32 9-20 0-9Z" fill="#fff" stroke="#d9c6a8"/>`).join('')}<circle r="10" fill="#f4cf46"/></g>`;
  if(o==='Compleanno')to=[-2,-1,0,1,2].map(k=>{const x=300+k*topW*.15,b=topY+(Math.abs(k)%2?-5:5);return `<rect x="${x-5}" y="${b-56}" width="10" height="56" fill="#fff"/><path d="M${x-5} ${b-10}l10-10M${x-5} ${b-28}l10-10M${x-5} ${b-46}l10-10" stroke="#d3142c" stroke-width="5"/><path class="fi" style="animation-delay:${k*.17}s" d="M${x} ${b-86}c9 12 9 24 0 26c-9-2-9-14 0-26Z" fill="#f79a1f"/>`}).join('');
  else if(o==='Laurea')to=`<g transform="translate(300 ${topY-28})"><path d="M-34 0V24Q0 40 34 24V0Z" fill="#17110f"/><path d="M0-26L74 0L0 26L-74 0Z" fill="#2b211d"/><path d="M0 0L52 8V34" fill="none" stroke="#d3142c" stroke-width="4"/><circle cx="52" cy="38" r="6" fill="#d3142c"/></g>`;
  else if(o==='Matrimonio')to=`<g fill="none" stroke="#c99a35" stroke-width="8"><circle cx="280" cy="${topY-34}" r="30"/><circle cx="320" cy="${topY-34}" r="30"/></g>`;
  else to=fiore(300,topY-14,1.05)+fiore(300-topW*.2,topY-2,.75)+fiore(300+topW*.2,topY-2,.75);
  const s=(f.scritta||'').trim(),fs=Math.min(58,Wb*.84/Math.max(1,s.length*.43)),scura=['#7a4326'].includes(pa);
  return `<svg class="torta" viewBox="0 0 600 560" role="img" aria-label="Disegno della torta: ${esc(f.gusto)}, ${n===1?'un piano':n+' piani'}"><path class="cart" d="M300-14C346-14 361 20 414 20H536C559 20 559 49 579 59C612 124 612 400 579 465C559 475 559 545 536 545H64C41 545 41 475 21 465C-12 400-12 124 21 59C41 49 41 20 64 20H186C239 20 254-14 300-14Z" fill="#fdf4e6" stroke="#d9bf9d" stroke-width="5"/><ellipse cx="300" cy="498" rx="262" ry="34" fill="#cfd6d6"/><ellipse cx="300" cy="490" rx="262" ry="34" fill="#fff"/>${g}<g class="${entra?'pi':''}" style="animation-delay:${n*.12}s">${to}</g>${s?`<text x="300" y="${470-H*.5+34}" text-anchor="middle" font-family="Yellowtail,cursive" font-size="${fs}" fill="${scura?'#fff6e6':'#a50f22'}" stroke="${pa}" stroke-width="7" paint-order="stroke">${esc(s)}</text>`:''}</svg>`;
}

/* Prenotazione e torte: il modulo compone il messaggio WhatsApp */
const DEMO=/^390*$/.test(WHATSAPP);
const FORM={prenota:{dove:'Ristorante',persone:2},torte:{occasione:'Compleanno',persone:12,gusto:'Pistacchio',scritta:'Auguri Sofia'}};
const G=864e5,oggi=()=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome'}).format(new Date()).split('-');return Date.UTC(+p[0],p[1]-1,+p[2],12)};
const adesso=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
const chiave=t=>new Date(t).toISOString().slice(0,10),daIso=s=>Date.parse(s+'T12:00:00Z');
const data=(t,o)=>new Intl.DateTimeFormat('it-IT',{timeZone:'UTC',...o}).format(t),lunga=s=>data(daIso(s),{weekday:'long',day:'numeric',month:'long'});
const lunedi=t=>new Date(t).getUTCDay()===TAVOLI.chiuso;
function modulo(tipo){
  const f=FORM[tipo],P=tipo==='prenota';
  const rad=(n,L)=>`<div class="sc ${n}">${L.map(x=>`<label><input type="radio" name="${n}" id="${tipo}-${n}-${x.v.replace(/\W/g,'')}" value="${x.v}" ${f[n]===x.v?'checked':''} ${x.no?'disabled':''}><span>${x.l||x.v}</span></label>`).join('')}</div>`;
  const ca=(id,l,c,cls='')=>`<div class="campo ${cls}" data-c="${id}"><label class="la" for="${tipo}-${id}">${l}</label>${c}<p class="err" id="e-${id}" hidden></p></div>`;
  const gr=(id,l,c)=>`<fieldset class="campo" data-c="${id}"><legend class="la">${l}</legend>${c}<p class="err" id="e-${id}" hidden></p></fieldset>`;
  const inp=(id,a='')=>`<input class="in" id="${tipo}-${id}" name="${id}" value="${esc(f[id]||'')}" ${a}>`;
  const pas=(a,b)=>`<div class="passo"><button type="button" data-p="-1" aria-label="Una persona in meno">−</button><input id="${tipo}-persone" name="persone" type="number" inputmode="numeric" min="${a}" max="${b}" value="${f.persone}"><button type="button" data-p="1" aria-label="Una persona in più">+</button></div>`;
  const t0=oggi(),gg=Array.from({length:TAVOLI.giorni},(_,i)=>t0+i*G);
  if(P&&f.giorno&&!gg.some(t=>chiave(t)===f.giorno))delete f.giorno;
  M.innerHTML=`<section class="ord ${P?'':'to'}"><form id="fo" novalidate><h1>${P?'Prenota un tavolo':'La torta la disegni tu'}</h1><p class="sot">${P?'Scegli, poi invia il messaggio già scritto. Il tavolo è tuo quando il locale risponde.':'Scegli e guardala cambiare. Poi invii la richiesta e il laboratorio risponde con disponibilità e prezzo.'}</p>
  ${P?gr('dove','Dove',rad('dove',[{v:'Ristorante'},{v:'Pizzeria'}]))+gr('giorno','Giorno',rad('giorno',gg.map((t,i)=>({v:chiave(t),no:lunedi(t),l:`<small>${i?data(t,{weekday:'short'}):'oggi'}</small><b>${data(t,{day:'numeric'})}</b><small>${lunedi(t)?'chiuso':data(t,{month:'short'})}</small>`}))))+gr('ora','Ora','<div id="ore"></div>')+ca('persone','Persone',pas(1,30))
   :gr('occasione','Occasione',rad('occasione',TORTE.occasioni.map(v=>({v}))))+gr('gusto','Gusto',rad('gusto',Object.entries(TORTE.gusti).map(([v,c])=>({v,l:`<i style="background:linear-gradient(${c[1]} 45%,${c[0]} 45%)"></i>${v}`}))))+ca('persone','Per quante persone',pas(4,150))+ca('scritta','Scritta sulla torta',inp('scritta','maxlength="24" autocomplete="off"'))+ca('ritiro','Giorno del ritiro',inp('ritiro',`type="date" min="${chiave(t0+TORTE.preavviso*G)}"`))}
  ${ca('nome','Il tuo nome',inp('nome','autocomplete="name"'))}${ca('note',P?'Note (seggiolone, allergie, tavolo tranquillo)':'Note (allergie, decorazioni, idee)',`<textarea class="in" id="${tipo}-note" name="note" rows="2">${esc(f.note||'')}</textarea>`)}
  <div class="inv"><button class="btn" type="submit">Invia su WhatsApp</button><a href="tel:+39095983981">oppure chiama 095 983981</a></div><p id="esito" role="status"></p>
  <p class="nt">${P?'Fasce orarie di esempio, da confermare con il locale.':`Gusti e preavviso di ${TORTE.preavviso} giorni sono di esempio, da confermare con il laboratorio.`}</p></form>
  <aside>${P?'<img data-d="Ristorante" src="r-sala.jpg" alt="Il servizio in sala"><img data-d="Pizzeria" src="r-mani.jpg" alt="Il pizzaiolo completa una pizza">':'<div id="tt"></div>'}<div class="msg"><span>Il messaggio che parte</span><p id="bolla"></p></div></aside></section>`;
  const fo=$('#fo'),pe=fo.elements.persone; let ns=0;
  const ore=()=>{const o=f.giorno===chiave(t0)?adesso():'00:00',b=(t,l)=>`<div class="tu"><span>${t}</span>${rad('ora',l.map(v=>({v,no:v<=o})))}</div>`;if(f.ora&&f.ora<=o)delete f.ora;$('#ore').innerHTML=b('Pranzo',TAVOLI.pranzo)+b('Cena',TAVOLI.cena)};
  const testo=()=>{const n=+f.persone,ps=n===1?'1 persona':n+' persone',L=P?['Ciao Scandura, vorrei prenotare un tavolo.','',`Dove: ${f.dove}`,`Quando: ${f.giorno?lunga(f.giorno):'…'}, ore ${f.ora||'…'}`,`Persone: ${n}`]:['Ciao Scandura, vorrei ordinare una torta.','',`Occasione: ${f.occasione}`,`Gusto: ${f.gusto}`,`Per: ${ps}`,`Scritta: ${(f.scritta||'').trim()||'nessuna'}`,`Ritiro: ${f.ritiro?lunga(f.ritiro):'…'}`];
    L.push(`Nome: ${(f.nome||'').trim()||'…'}`);if((f.note||'').trim())L.push(`Note: ${f.note.trim()}`);return L.join('\n')};
  const agg=()=>{$('#bolla').textContent=testo();if(P)$$('aside img').forEach(i=>i.classList.toggle('on',i.dataset.d===f.dove));else{const n=strati(f.persone);$('#tt').innerHTML=torta(f,n!==ns);ns=n}};
  const err=(id,t)=>{const e=$('#e-'+id);e.textContent=t||'';e.hidden=!t};
  const leggi=()=>{const g=f.giorno;['dove','giorno','ora','occasione','gusto','scritta','ritiro','nome','note'].forEach(k=>{const e=fo.elements[k];if(e&&e.value)f[k]=e.value;else if(e&&!(e instanceof RadioNodeList))f[k]=''});const v=parseInt(pe.value,10);if(v)f.persone=cl(v,+pe.min,+pe.max);if(P&&f.giorno!==g)ore();agg()};
  if(P)ore();agg();
  fo.oninput=e=>{leggi();const c=e.target.closest('[data-c]');if(c)err(c.dataset.c);$('#esito').textContent=''};
  pe.onchange=()=>{pe.value=f.persone};
  $$('[data-p]').forEach(b=>b.onclick=()=>{pe.value=cl((+pe.value||0)+ +b.dataset.p,+pe.min,+pe.max);leggi();$('#esito').textContent=''});
  fo.onsubmit=e=>{e.preventDefault();leggi();const X=[];
    if(P){if(!f.giorno)X.push(['giorno','Scegli un giorno.']);if(!f.ora)X.push(['ora','Scegli un orario.'])}
    else if(!f.ritiro)X.push(['ritiro','Scegli il giorno del ritiro.']);else if(daIso(f.ritiro)<t0+TORTE.preavviso*G)X.push(['ritiro',`Servono almeno ${TORTE.preavviso} giorni: dal ${lunga(chiave(t0+TORTE.preavviso*G))} in poi.`]);else if(lunedi(daIso(f.ritiro)))X.push(['ritiro','Il lunedì siamo chiusi. Scegli un altro giorno.']);
    if(!(f.nome||'').trim())X.push(['nome','Scrivi il tuo nome.']);
    ['giorno','ora','ritiro','nome'].forEach(k=>$('#e-'+k)&&err(k));X.forEach(x=>err(...x));
    if(X.length){const c=$(`[data-c="${X[0][0]}"]`);c.scrollIntoView({block:'center',behavior:fermo.matches?'auto':'smooth'});c.querySelector('input:not(:disabled)')?.focus({preventScroll:true});return}
    if(DEMO){$('#esito').textContent='Demo: qui si apre WhatsApp con il messaggio già scritto. Non è partito nulla.';return}
    const a=document.createElement('a');a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(testo())}`;a.target='_blank';a.rel='noopener';a.click()};
}

/* Scheda di un servizio */
function scheda(s){
  const i=SERVIZI.indexOf(s),N=SERVIZI.length,a=SERVIZI[(i+N-1)%N],b=SERVIZI[(i+1)%N],f=[[s.foto2,s.alt2],[s.foto3,s.alt3]].filter(x=>x[0]);
  M.innerHTML=`<section class="testa ${s.spenta?'lit':''}">${s.spenta?`<img src="${s.spenta}" alt="" style="object-position:${s.pos}"><img class="acc" style="object-position:${s.pos};animation-delay:.7s" src="${s.foto}" alt="${s.alt}">`:figura(s,'class="ap0"')}<h1>${s.titolo}</h1></section>
  <section class="info"><p>${s.testo}</p><div><ul>${s.punti.map(x=>`<li>${x}</li>`).join('')}</ul>${s.esempio?'<small>Elenco di esempio, da confermare con il locale.</small>':''}<div class="bt">${s.id==='pizzeria'?'<a class="btn" href="#menu-pizzeria">Sfoglia il menù</a><a class="btn k" href="#prenota" data-dove="Pizzeria">Prenota un tavolo</a>':s.id==='ristorante'?'<a class="btn" href="#prenota" data-dove="Ristorante">Prenota un tavolo</a>':s.id==='pasticceria'?'<a class="btn" href="#torte">Ordina una torta</a>':`<a class="btn" href="tel:+39095983981">Chiama 095 983981</a>`}</div></div></section>
  ${f.length?`<section class="foto n${f.length}">${f.map(x=>`<button aria-label="Vedi nella galleria: ${x[1]}" data-f="${x[0]}"><img src="${x[0]}" alt="${x[1]}" loading="lazy"></button>`).join('')}</section>`:''}
  <nav class="altri" aria-label="Altri servizi"><a href="#${a.id}"><span>Prima</span>${a.nome}</a><a href="#${b.id}"><span>Dopo</span>${b.nome}</a></nav>`;
  $$('[data-dove]').forEach(e=>e.onclick=()=>{FORM.prenota.dove=e.dataset.dove});
  $$('[data-f]').forEach(e=>e.onclick=()=>{daFoto=e.dataset.f;location.hash='locale'});
  const v=$('.testa .ins'); if(v){const t=setTimeout(()=>v.classList.add('ap'),500);via.push(()=>clearTimeout(t))}
}

/* Il libro del menù */
function libro(){
  const facce=[`<div class="fc cop"><img class="l" src="logo-nero.png" alt="Scandura Delicatessen"><div class="neon">pizza</div><p>Tocca per aprire</p></div>`,
   `<div class="fc"><div class="in"><h2>Gli impasti</h2><div class="vo"><b>Classico</b><p>Il nostro impasto contemporaneo.</p></div><div class="vo"><b>Romano</b><p>Per una pizza sottile e friabile.</p></div><div class="vo"><b>Integrale semplice</b><p>Per gustare la qualità delle farine.</p></div><div class="vo"><b>Integrale panato con semi misti</b><p>Una nota croccante e tostata.</p></div><h2 style="margin-top:1em">Le farine</h2><p>Tipo 0 macinata a pietra, semola rimacinata di grano duro, semola di riso, farina integrale da mulini siciliani e italiani.</p><p style="margin-top:.8em">Maturazione di almeno 48 ore. Solo lievito fresco e olio d’oliva.</p></div></div>`,
   ...MENU.map(([t,v],i)=>`<div class="fc"><div class="in"><h2>${t}</h2>${v.map(x=>`<div class="vo"><b><span>${x[0]}</span><i>${x[1]}</i></b><p>${x[2]}</p></div>`).join('')}<span class="nu">${i+2}</span></div></div>`),
   `<div class="fc"><img class="pf" src="r-margherita.jpg" alt="Pizza con burrata, basilico e pesto"></div>`,
   `<div class="fc cop"><img class="l" src="logo-nero.png" alt=""><p>Per prenotare: 095 983981</p></div>`];
  const CAT=[...new Set(MENU.map(x=>x[0]))];
  M.innerHTML=`<section id="libro-p" class="muro"><h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">Menù della pizzeria</h1><div id="cat" role="group" aria-label="Capitoli del menù">${['Impasti',...CAT].map(c=>`<button>${c}</button>`).join('')}</div><div id="scena"><div id="libro"></div></div>
  <div class="tasti"><button id="ind" aria-label="Pagina precedente"><svg width="22" height="16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 8H2M9 1L2 8l7 7"/></svg></button><span aria-live="polite"></span><button id="ava" aria-label="Pagina successiva"><svg width="22" height="16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M1 8h19M13 1l7 7-7 7"/></svg></button></div></section>`;
  const sc=$('#scena'),L=$('#libro'),cb=$$('#cat button'),nF=facce.length; let uno,fg,k=0,F=0;
  const fogli=()=>uno?nF-1:nF/2, faccia=()=>uno?k:Math.max(0,k*2-1);
  function zeta(){fg.forEach((f,i)=>f.style.zIndex=i<k?i+1:fg.length-i+1)}
  function vai(n,da=k){
    n=cl(n,0,fogli()); const passi=Math.abs(n-da); k=n;
    fg.forEach((f,i)=>{const d=n>da?i-da:da-1-i; f.classList.remove('drag'); f.style.transitionDelay=passi>1&&d>=0&&d<passi?d*90+'ms':'0ms'; const gi=i<k; if(f._g!==gi){f._g=gi;f.style.zIndex=60+(gi?i:fg.length-i);clearTimeout(f._t);f._t=setTimeout(()=>zeta(),1000+passi*90)} f.style.transform=`rotateY(${gi?-180:0}deg)`;
      const vis=uno?[i===k,false]:[i===k,i===k-1]; [...f.children].forEach((c,j)=>c.inert=!vis[j])});
    L.style.transform=uno?'':k===0?'translateX(-25%)':k===fogli()?'translateX(25%)':'';
    $('#ind').disabled=k===0;$('#ava').disabled=k===fogli();
    const a=faccia(),fs=uno?[a]:[k*2-1,k*2]; const nomi=fs.map(x=>x===1?'Impasti':x>=2&&x<2+MENU.length?MENU[x-2][0]:null);
    cb.forEach(b=>b.classList.toggle('on',nomi.includes(b.textContent))); const at=$('#cat .on'); if(at)$('#cat').scrollTo({left:at.offsetLeft-60,behavior:fermo.matches?'auto':'smooth'});
    $('.tasti span').textContent=k===0?'Copertina':k===fogli()?'Fine del menù':uno?`Pagina ${a} di ${nF-2}`:`Pagine ${k*2-1} e ${k*2} di ${nF-2}`;
  }
  function monta(){
    const era=faccia0; uno=stretto.matches; const alt=innerHeight-(uno?86+58+66+70:94+56+54+16+24+28);
    let ph=cl(alt,uno?640:620,860),pw=ph*(uno?.64:.86); const lim=uno?innerWidth-24:(innerWidth-80)/2; if(pw>lim){pw=lim; ph=uno?Math.max(ph,pw*1.5):pw/.86}
    sc.classList.toggle('uno',uno); sc.style.setProperty('--pw',pw+'px'); sc.style.setProperty('--ph',ph+'px');
    const n=uno?nF:nF/2; L.innerHTML=''; fg=[];
    for(let i=0;i<n;i++){const d=document.createElement('div');d.className='fg';d.innerHTML=uno?facce[i]:facce[i*2]+facce[i*2+1].replace('class="fc','class="fc v');L.append(d);fg.push(d);d._g=false}
    k=uno?era:Math.ceil(era/2); fg.forEach((f,i)=>f._g=i<k); vai(k); zeta();
  }
  let faccia0=0; monta();
  const memo=()=>faccia0=faccia();
  $('#ava').onclick=()=>{vai(k+1);memo()}; $('#ind').onclick=()=>{vai(k-1);memo()};
  cb.forEach((b,i)=>b.onclick=()=>{const x=i===0?1:2+MENU.findIndex(m=>m[0]===b.textContent);const da=k;vai(uno?x:Math.ceil(x/2),da);memo()});
  let g=null;
  sc.onpointerdown=e=>{if(e.button)return;g={x:e.clientX,m:0,f:null}};
  const mv=e=>{if(!g)return;const d=e.clientX-g.x;if(!g.f&&Math.abs(d)<8)return;g.m=1;if(!g.f){g.s=d<0?1:-1;const i=g.s>0?k:k-1;if(i<0||(g.s>0&&k>=fogli())){g=null;return}g.f=fg[i];g.f.classList.add('drag');g.f.style.transitionDelay='0ms';g.f.style.zIndex=90}
    const W=sc.clientWidth*(uno?1:.9),t=cl(g.s>0?-d/W:d/W);g.t=t;g.f.style.transform=`rotateY(${g.s>0?-180*t:-180+180*t}deg)`};
  const up=e=>{if(!g)return;const h=g;g=null;if(h.f){h.f.classList.remove('drag');h.f._g=null;vai(h.t>.18?k+h.s:k);memo()}else if(e.type==='pointerup'&&e.target.closest('#scena')){const r=sc.getBoundingClientRect();vai(k===0||e.clientX>r.left+r.width/2?k+1:k-1);memo()}};
  const ky=e=>{if(e.key==='ArrowRight'){vai(k+1);memo()}if(e.key==='ArrowLeft'){vai(k-1);memo()}};
  let lw=innerWidth; const rz=()=>{if(innerWidth!==lw){lw=innerWidth;monta()}};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('keydown',ky);addEventListener('resize',rz);
  via.push(()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('keydown',ky);removeEventListener('resize',rz)});
  if(!fermo.matches){const t=setTimeout(()=>{if(k===0){vai(1);memo()}},900);via.push(()=>clearTimeout(t))}
}

/* Il locale: galleria */
let daFoto=null;
function locale(){
  M.innerHTML=`<section id="gal"><h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">Il locale</h1><div class="g" tabindex="0" aria-label="Foto del locale">${GALLERIA.map((x,i)=>`<figure><img src="${x[0]}" alt="${x[2]}" ${''}></figure>`).join('')}</div><div class="bs"><p aria-live="polite"></p><div class="mi">${GALLERIA.map(x=>`<button aria-label="${x[1]}"><img src="${x[0]}" alt="" loading="lazy"></button>`).join('')}</div></div></section>${contatti()}`;
  const g=$('.g'),b=$$('.mi button'),mi=$('.mi'),fi=$$('figure',g); let c=-1;
  const seg=()=>{const i=cl(fi.map((f,k)=>[Math.abs(f.offsetLeft+f.offsetWidth/2-g.scrollLeft-g.clientWidth/2),k]).sort((a,b)=>a[0]-b[0])[0][1]);if(i===c)return;c=i;$('.bs p').textContent=GALLERIA[i][1];b.forEach((x,k)=>x.classList.toggle('on',k===i));mi.scrollTo({left:b[i].offsetLeft-mi.offsetLeft-120,behavior:'smooth'})};
  const va=(i,s)=>g.scrollTo({left:(f=>f.offsetLeft+f.offsetWidth/2-g.clientWidth/2)(fi[cl(i,0,b.length-1)]),behavior:s||fermo.matches?'auto':'smooth'});
  g.onscroll=seg;b.forEach((x,i)=>x.onclick=()=>va(i));
  const ky=e=>{if(e.key==='ArrowRight'){e.preventDefault();va(c+1)}if(e.key==='ArrowLeft'){e.preventDefault();va(c-1)}};addEventListener('keydown',ky);via.push(()=>removeEventListener('keydown',ky));
  const i0=daFoto?GALLERIA.findIndex(x=>x[0]===daFoto):0;daFoto=null; seg(); Promise.allSettled($$("img",g).map(x=>x.decode())).then(()=>{if(g.isConnected){va(i0,1);seg()}});
}

function rotta(){
  via.forEach(f=>f());via=[];apri(false); const h=location.hash.slice(1)||'home',s=SERVIZI.find(x=>x.id===h);
  scrollTo(0,0);
  if(s)scheda(s);else if(h==='prenota'||h==='torte')modulo(h);else if(h==='menu-pizzeria')libro();else if(h==='locale')locale();else if(h==='contatti'){M.innerHTML=contatti('h1')+`<section class="foto n1"><button aria-label="Vedi nella galleria: la sala"><img src="sala.jpg" alt="La sala del ristorante"></button></section>`;$('.foto button').onclick=()=>{daFoto='sala.jpg';location.hash='locale'}}else home();
  $$('header a,#sotto a').forEach(a=>a.getAttribute('href')==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
}
const via0=d=>{for(const k in FORM)Object.assign(FORM[k],d?.[k]);addEventListener('hashchange',rotta);rotta()},hot=window.claude?.hot;
hot?.snapshot?.(()=>FORM);hot?.ready?hot.ready(via0):via0(hot?.data);
}
