/* Galería compartida: filtros + visor a pantalla completa. Uso: galeria(document.getElementById('gal')) */
const FOTOS=[
  ['rueda','Hostería','La hostería, con la rueda de carreta en la entrada'],
  ['fachada-azul','Hostería','La hostería iluminada en la hora azul'],
  ['checkin','Hostería','Recepción de la hostería'],
  ['lobby-lectura','Hostería','Sala de estar del lobby'],
  ['brindis','Hostería','El corredor al atardecer'],
  ['fachada-otono','Hostería','La hostería en otoño'],
  ['cabanas-noche','Alojamiento','Cabañas del bosque de noche'],
  ['cabana-guirnaldas','Alojamiento','Cabaña del mirador con guirnaldas'],
  ['cabana-living','Alojamiento','Living y cocina de una cabaña'],
  ['cabana-desayuno','Alojamiento','Dormitorio de cabaña con desayuno'],
  ['hab-velas','Alojamiento','Habitación matrimonial de la hostería'],
  ['hab-azul','Alojamiento','Habitación doble'],
  ['piscina-atardecer','Piscinas','Piscina con cascada al atardecer'],
  ['piscina-dia','Piscinas','Piscinas de agua de vertiente'],
  ['piscina-tobogan','Piscinas','Tobogán de la piscina'],
  ['piscina-noche','Piscinas','La piscina iluminada de noche'],
  ['domo','Piscinas','Piscina temperada bajo el domo'],
  ['domo-familia','Piscinas','Familia en la piscina temperada'],
  ['spa','Spa','Sala de masajes del Spa Añil'],
  ['spa-piedras','Spa','Masaje con piedras calientes'],
  ['sauna','Spa','El sauna'],
  ['comedor','Restaurante','Comedor con velas'],
  ['desayuno','Restaurante','Mesa de desayuno'],
  ['cumpleanos','Restaurante','Celebración familiar en el comedor'],
  ['carreta-verde','Carretas','Carreta verde entre geranios'],
  ['carreta-roja','Carretas','Carreta roja junto al cartel'],
  ['carreta-puma','Carretas','Carreta con el puma tallado'],
  ['carreta-atardecer','Carretas','Carreta antigua al atardecer'],
  ['carreta-azul','Carretas','Carreta con faroles en la hora azul'],
  ['mirador-amanecer','Naturaleza','Amanecer sobre la cordillera'],
  ['mirador-picnic','Naturaleza','Atardecer en el mirador'],
  ['jardin','Naturaleza','Jardines con la cordillera de fondo'],
  ['cabalgata','Naturaleza','Cabalgata por el sendero'],
  ['canopy','Naturaleza','Tirolesa sobre el valle'],
  ['fogata','Naturaleza','Fogata bajo la Vía Láctea'],
  ['tenis','Naturaleza','Cancha de tenis iluminada'],
  ['pool','Naturaleza','Sala de pool, solo adultos'],
  ['gala','Eventos','Salón de eventos en cena de gala'],
  ['matrimonio','Eventos','Matrimonio en el salón'],
  ['charla','Eventos','Seminario en el salón Quillay'],
  ['mesa-larga','Eventos','Evento al aire libre en la explanada'],
  ['inclusivo','Naturaleza','Trekking inclusivo en silla joëlette'],
];
const MOM=(window.ANIL&&ANIL.momentos)?ANIL.momentos.fotos:[];
const N_FOTOS=FOTOS.length;
MOM.forEach(m=>FOTOS.push([m[0],'Momentos',m[1]]));
function galeria(root,opt={}){
  const cats=['Todas',...(MOM.length?['Momentos']:[]),...new Set(FOTOS.slice(0,N_FOTOS).map(f=>f[1]))];
  const bar=document.createElement('div');bar.className='g-chips';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Filtrar fotos');
  const grid=document.createElement('div');grid.className='g-grid';
  cats.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.setAttribute('aria-pressed',i===0);b.onclick=()=>filtrar(c);bar.append(b)});
  const groups={};FOTOS.forEach((f,i)=>(groups[f[1]]=groups[f[1]]||[]).push(i));
  const order=[];const gl=Object.values(groups);for(let r=0;order.length<FOTOS.length;r++)gl.forEach(g=>{if(g[r]!==undefined)order.push(g[r])});
  order.forEach(i=>{const f=FOTOS[i];
    const b=document.createElement('button');b.type='button';b.className='g-it';b.dataset.c=f[1];b.dataset.i=i;
    b.setAttribute('aria-label','Ampliar: '+f[2]);
    b.innerHTML='<img src="img/t/'+f[0]+'.jpg" alt="'+f[2]+'" loading="lazy">';
    b.onclick=()=>abrir(i);grid.append(b);
  });
  const lim=opt.limit||12;let all=false;
  const more=document.createElement('button');more.type='button';more.className='g-more';
  more.textContent='Ver las '+N_FOTOS+' fotos';more.onclick=()=>{all=true;filtrar('Todas')};
  root.append(bar,grid,more);
  let vis=FOTOS.map((_,i)=>i);
  function filtrar(c){
    [...bar.children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===c));
    vis=[];let n=0;/* grid order */[...grid.children].forEach(el=>{const ok=c==='Todas'?el.dataset.c!=='Momentos':el.dataset.c===c;const cut=ok&&c==='Todas'&&!all&&n>=lim;el.hidden=!ok||cut;if(ok){n++;if(!cut)vis.push(+el.dataset.i)}});
    more.hidden=all||c!=='Todas';
  }
  filtrar('Todas');
  // visor
  const d=document.createElement('dialog');d.className='g-lb';d.setAttribute('aria-label','Visor de fotos');
  d.innerHTML='<figure><img alt=""><figcaption></figcaption></figure><button type="button" class="g-x" aria-label="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><button type="button" class="g-p" aria-label="Foto anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="g-n" aria-label="Foto siguiente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>';
  document.body.append(d);
  const im=d.querySelector('img'),cap=d.querySelector('figcaption');let cur=0;
  function show(i){cur=i;const f=FOTOS[i];im.src='img/'+f[0]+'.jpg';im.alt=f[2];cap.textContent=f[2]+'  ·  '+(vis.indexOf(i)+1)+' / '+vis.length}
  function abrir(i){show(i);d.showModal()}
  function mov(s){const k=vis.indexOf(cur);show(vis[(k+s+vis.length)%vis.length])}
  d.querySelector('.g-x').onclick=()=>d.close();
  d.querySelector('.g-p').onclick=()=>mov(-1);
  d.querySelector('.g-n').onclick=()=>mov(1);
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')mov(-1);if(e.key==='ArrowRight')mov(1)});
  let x0=null;d.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
  d.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)mov(dx<0?1:-1);x0=null});
}
