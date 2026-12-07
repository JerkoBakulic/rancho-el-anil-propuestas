/* Secciones con los textos rescatados (contenido.js): historia, detalle por servicio, reseñas y solicitud.
   Cada propuesta define sus colores y tipografías con las variables --k-*; la estructura es la misma en las tres.
   Se carga antes de galeria.js y effects.js. */
(function(){
  var A=window.ANIL;if(!A)return;
  var WA='56978985394';
  var css=
  '.k{color:var(--k-ink)}'+
  '.k h3,.k h4{color:var(--k-h,inherit)}'+
  '.k-lead{color:var(--k-mute);max-width:38rem;margin-top:20px}'+
  /* pestañas */
  '.k-tabs{display:flex;gap:clamp(18px,2.4vw,34px);border-bottom:1px solid var(--k-line);overflow-x:auto;scrollbar-width:none;margin-top:clamp(28px,3.4vw,44px)}'+
  '.k-tabs::-webkit-scrollbar{display:none}'+
  '.k-tabs button{all:unset;cursor:pointer;flex:none;padding:12px 0 14px;font-size:15px;color:var(--k-mute);box-shadow:inset 0 -2px 0 transparent;transition:color .25s,box-shadow .25s}'+
  '.k-tabs button:hover{color:var(--k-ink)}'+
  '.k-tabs button[aria-selected="true"]{color:var(--k-ink);font-weight:500;box-shadow:inset 0 -2px 0 var(--k-acc)}'+
  '.k-tabs button:focus-visible{outline:2px solid var(--k-acc);outline-offset:-2px;border-radius:4px}'+
  '.k-pan{padding-top:clamp(24px,3vw,40px)}'+
  '.k-pan[hidden]{display:none}'+
  '.k-pan:not([hidden]){animation:kIn .5s cubic-bezier(.16,1,.3,1)}'+
  '@keyframes kIn{from{opacity:0;transform:translateY(10px)}}'+
  /* historia */
  '.k-top{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(28px,5vw,80px);align-items:end}'+
  '.k-quote blockquote{font:var(--k-qw,400) clamp(21px,2vw,27px)/1.32 var(--k-disp);font-style:var(--k-qs,italic);color:var(--k-ink);text-wrap:pretty}'+
  '.k-quote figcaption{margin-top:14px;font-size:14px;color:var(--k-mute)}'+
  '.k-chap{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(22px,4vw,64px);align-items:start}'+
  '.k-chap h3{font-size:clamp(27px,2.7vw,40px);line-height:1.06}'+
  '.k-chap p{color:var(--k-mute);max-width:66ch}'+
  '.k-chap p+p{margin-top:12px}'+
  '.k-top+.k-chap{margin-top:clamp(44px,5vw,72px);padding-top:clamp(44px,5vw,72px);border-top:1px solid var(--k-line)}'+
  '.k-tl+.k-chap{padding-top:clamp(44px,5vw,72px);border-top:1px solid var(--k-line)}'+
  '.k-tl{list-style:none;margin-top:clamp(44px,5vw,72px)}'+
  '.k-tl li{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(22px,4vw,64px)}'+
  '.k-hito{font:var(--k-h4w,400) clamp(40px,5vw,76px)/.95 var(--k-disp);color:var(--k-acc);text-align:right;padding-top:2px;text-wrap:balance}'+
  '.k-tlc{position:relative;border-left:1px solid var(--k-line);padding:0 0 clamp(44px,5vw,72px) clamp(22px,4vw,64px)}'+
  '.k-tlc::before{content:"";position:absolute;left:-6px;top:12px;width:11px;height:11px;border-radius:50%;background:var(--k-acc);box-shadow:0 0 0 5px var(--k-bg,transparent)}'+
  '.k-tl li:last-child .k-tlc{padding-bottom:clamp(36px,4vw,56px)}'+
  '.k-tlc h3{font-size:clamp(25px,2.4vw,34px);line-height:1.1;margin-bottom:14px}'+
  '.k-tlc p{color:var(--k-mute);max-width:66ch}'+
  '.k-tlc p+p{margin-top:12px}'+
  '.k-dl{margin-top:18px;border-top:1px solid var(--k-line)}'+
  '.k-dl div{display:grid;grid-template-columns:minmax(150px,.42fr) 1fr;gap:6px 22px;padding:12px 0;border-bottom:1px solid var(--k-line);font-size:15px}'+
  '.k-dl dt{font-weight:500;color:var(--k-ink)}'+
  '.k-dl dd{color:var(--k-mute)}'+
  '.k-arch{margin-top:clamp(32px,4vw,56px);display:grid;gap:10px}'+
  '.k-arch .row{display:flex;gap:10px}'+
  '.k-arch a{display:block;position:relative;min-width:0;border-radius:4px;overflow:hidden;background:var(--k-card)}'+
  '.k-arch img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}'+
  '.k-pie{margin-top:12px;font-size:13.5px;color:var(--k-mute)}'+
  /* ficha */
  '.k-ficha>*,.k-plan>*,.k-news>*,.k-top>*,.k-chap>*{min-width:0}'+
  '.k-ficha{display:grid;grid-template-columns:1.08fr .92fr;gap:clamp(24px,4.4vw,72px);align-items:start}'+
  '.k-ficha h3{font-size:clamp(30px,3.2vw,46px);line-height:1.03}'+
  '.k-baj{margin-top:18px;font-size:17px;color:var(--k-ink);max-width:36rem}'+
  '.k-ficha h4{font:var(--k-h4w,500) clamp(21px,1.8vw,25px)/1.15 var(--k-disp);margin:36px 0 12px}'+
  '.k-main p{color:var(--k-mute);max-width:66ch}'+
  '.k-main h3+p{margin-top:18px}'+

  '.k-main p+p{margin-top:12px}'+
  '.k-main p.k-baj{color:var(--k-ink)}'+
  '.k-side>.k-ph{aspect-ratio:16/10;border-radius:var(--k-r);overflow:hidden;background:var(--k-card)}'+
  '.k-side>.k-ph img{width:100%;height:100%;object-fit:cover}'+
  '.k-side h4:first-child{margin-top:0}'+
  '.k-ul{list-style:none;border-top:1px solid var(--k-line)}'+
  '.k-ul li{padding:9px 0;border-bottom:1px solid var(--k-line);font-size:15px;color:var(--k-mute)}'+
  '.k-kv{list-style:none;border-top:1px solid var(--k-line);margin-top:22px}'+
  '.k-kv li{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 18px;padding:10px 0;border-bottom:1px solid var(--k-line);font-size:15px;color:var(--k-mute)}'+
  '.k-kv0{margin-top:0}'+
  '.k-kv b{font-weight:500;color:var(--k-ink);text-align:right;overflow-wrap:anywhere}'+
  '.k-kv .k-ojo,.k-t .k-ojo{flex-basis:100%;margin:0}'+
  '.k-t{width:100%;border-collapse:collapse;font-size:14.5px}'+
  '.k-t th{text-align:left;font-weight:500;font-size:13px;color:var(--k-mute);padding:0 0 8px;border-bottom:1px solid var(--k-line)}'+
  '.k-t td{padding:9px 12px 9px 0;border-bottom:1px solid var(--k-line);color:var(--k-mute);vertical-align:top}'+
  '.k-t td:first-child{color:var(--k-ink)}'+
  '.k-t td:last-child,.k-t th:last-child{text-align:right;padding-right:0;white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--k-ink);font-weight:500}'+
  '.k-t th:last-child{font-weight:500;color:var(--k-mute)}'+
  '.k-nota{margin-top:16px;font-size:14px;color:var(--k-mute)}'+
  '.k-cita{margin-top:28px;padding-top:20px;border-top:1px solid var(--k-line)}'+
  '.k-cita blockquote{font:var(--k-qw,400) 21px/1.35 var(--k-disp);font-style:var(--k-qs,italic);color:var(--k-ink);max-width:34rem}'+
  '.k-cita figcaption{margin-top:8px;font-size:13.5px;color:var(--k-mute)}'+
  '.k-btn{display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 22px;margin-top:32px;border-radius:999px;border:0;cursor:pointer;background:var(--k-btn);color:var(--k-btn-ink);font:500 14.5px/1 inherit;font-family:inherit;white-space:nowrap;transition:filter .25s,transform .2s}'+
  '.k-btn:hover{filter:brightness(.92)}'+
  '.k-btn:active{transform:scale(.97)}'+
  '.k-btn svg{width:15px;height:15px;transition:transform .3s cubic-bezier(.16,1,.3,1)}'+
  '.k-btn:hover svg{transform:translateX(3px)}'+
  '.k-tira{grid-column:1/-1;min-width:0}.k-tira h4{margin-top:0}'+
  '.k-acc{display:flex;flex-wrap:wrap;align-items:center;gap:8px 22px;margin-top:32px}.k-acc .k-btn{margin-top:0}'+
  '.k-lnk{color:var(--k-acc);font-size:14.5px;font-weight:500;text-decoration:underline;text-decoration-color:transparent;text-underline-offset:4px;transition:text-decoration-color .25s}.k-lnk:hover{text-decoration-color:currentColor}'+
  '.k-fotos{display:flex;gap:12px;overflow-x:auto;padding-bottom:10px;scrollbar-width:thin;scrollbar-color:var(--k-line) transparent}'+
  '.k-fotos figure{flex:none}'+
  '.k-fotos img{height:clamp(120px,12vw,168px);width:auto;border-radius:calc(var(--k-r)*.5);display:block}'+
  '.k-fotos figcaption{margin-top:7px;font-size:13px;color:var(--k-mute);max-width:230px}'+
  /* cuatro formas de vivir el rancho */
  '.k-formas{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(28px,3vw,40px) clamp(14px,1.8vw,26px);margin-bottom:clamp(24px,3vw,44px)}'+
  '.k-formas a{display:flex;flex-direction:column;color:inherit;text-decoration:none}'+
  '.k-fph{display:block;aspect-ratio:4/3;border-radius:var(--k-r);overflow:hidden;background:var(--k-card);margin-bottom:14px}'+
  '.k-fph img{width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.16,1,.3,1)}'+
  '.k-formas a:hover .k-fph img{transform:scale(1.05)}'+
  '.k-formas small{font-size:13px;color:var(--k-acc);font-weight:500}'+
  '.k-formas strong{font:var(--k-h4w,500) clamp(20px,1.7vw,24px)/1.15 var(--k-disp);color:var(--k-h,var(--k-ink));margin:5px 0 7px}'+
  '.k-formas a>span:not(.k-fph){font-size:14.5px;line-height:1.5;color:var(--k-mute)}'+
  '.k-formas u{margin-top:10px;font-size:14.5px;font-weight:500;color:var(--k-acc);text-decoration:underline;text-decoration-color:transparent;text-underline-offset:4px;transition:text-decoration-color .25s}'+
  '.k-formas a:hover u{text-decoration-color:currentColor}'+
  '#fichas{scroll-margin-top:140px}'+
  /* noticias y promociones */
  '.k-news{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(24px,5vw,80px);align-items:start}'+
  '.k-news article small{font-size:13px;color:var(--k-acc);font-weight:500}'+
  '.k-news article h3{font-size:clamp(27px,2.7vw,40px);line-height:1.06;margin:6px 0 14px}'+
  '.k-news article p{color:var(--k-mute);max-width:66ch}'+
  '.k-news article p+p{margin-top:12px}'+
  '.k-news article h4{font:var(--k-h4w,500) clamp(21px,1.8vw,25px)/1.15 var(--k-disp);margin:36px 0 14px}'+
  '.k-nfotos{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'+
  '.k-nfotos a{display:block;aspect-ratio:4/3;border-radius:calc(var(--k-r)*.5);overflow:hidden;background:var(--k-card)}'+
  '.k-nfotos img{width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.16,1,.3,1)}'+
  '.k-nfotos a:hover img{transform:scale(1.04)}'+
  '.k-promo{display:grid;grid-template-columns:1fr auto;gap:18px clamp(24px,5vw,72px);align-items:center;padding:clamp(22px,3vw,40px);border-radius:var(--k-r);background:var(--k-card);box-shadow:var(--k-shadow,none)}'+
  '.k-promo h2{font-size:clamp(30px,3.2vw,46px);line-height:1.03}'+
  '.k-promo p{color:var(--k-mute);margin-top:10px;max-width:62ch}'+
  '.k-promo p.k-nota{font-size:13.5px}'+
  '.k-promo .k-btn{margin-top:0}'+
  /* nota de revisión */
  '.k .k-ojo.k-ojo{color:var(--k-ojo)}.k-ojo{display:flex;gap:8px;align-items:baseline;margin-top:14px;font-size:13px;line-height:1.4;color:var(--k-ojo);max-width:60ch;text-align:left;font-weight:400;white-space:normal}'+
  '.k-ojo::before{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:currentColor;translate:0 -1px}'+
  '.k-ojo b{font-weight:600;white-space:nowrap}'+
  '.k-ficha>.k-ojo{grid-column:1/-1;margin-top:0}'+
  '.k-sin-notas .k-ojo{display:none}'+
  /* reseñas */
  '.k-voces{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5vw,80px)}'+
  '.k-voces blockquote{font:var(--k-qw,400) clamp(24px,2.5vw,36px)/1.2 var(--k-disp);font-style:var(--k-qs,italic);color:var(--k-ink);text-wrap:balance}'+
  '.k-voces figcaption{margin-top:18px;font-size:14px;color:var(--k-mute)}'+
  /* solicitud */
  '.k-plan{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,80px);align-items:start}'+
  '.k-plan .k-how{margin-top:44px}.k-plan .k-kv{margin-top:32px}'+
  '.k-plan .k-how h3{font-size:clamp(22px,2vw,27px);line-height:1.1}'+
  '.k-plan .k-how p{color:var(--k-mute);margin-top:8px;max-width:34rem}'+
  '.k-form{background:var(--k-card);border-radius:var(--k-r);padding:clamp(20px,2.8vw,36px);box-shadow:var(--k-shadow,none)}'+
  '.k-form h3{font-size:clamp(24px,2.3vw,32px);line-height:1.08}'+
  '.k-form>p{color:var(--k-mute);font-size:15px;margin:10px 0 20px}'+
  '.k-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}'+
  '.k-grid label{display:block;font-size:13px;color:var(--k-mute)}'+
  '.k-grid .w{grid-column:1/-1}'+
  '.k-grid label{min-width:0}'+
  '.k-grid input,.k-grid select{display:block;width:100%;min-width:0;height:46px;margin-top:6px;padding:0 12px;border-radius:10px;border:1px solid var(--k-field-line);background:var(--k-field);color:var(--k-field-ink);font:400 15px/1 inherit;font-family:inherit;color-scheme:var(--k-scheme,light);transition:border-color .2s}'+
  '.k-grid input::placeholder{color:var(--k-ph,var(--k-mute));opacity:.85}'+
  '.k-grid input:hover,.k-grid select:hover{border-color:var(--k-acc)}'+
  '.k-grid input:focus-visible,.k-grid select:focus-visible{outline:2px solid var(--k-acc);outline-offset:1px;border-radius:10px}'+
  '.k-form .k-btn{width:100%;justify-content:center;height:50px;margin-top:20px}'+
  '.k-err{margin-top:12px;font-size:14px;color:var(--k-ojo)}'+
  '.k-err:empty{display:none}'+
  '@media(max-width:900px){'+
    '.k-top,.k-chap,.k-ficha,.k-voces,.k-plan,.k-news,.k-promo{grid-template-columns:1fr}'+
    '.k-formas{grid-template-columns:1fr 1fr}'+
    '.k-tl li{grid-template-columns:1fr;gap:10px}.k-hito{text-align:left;font-size:44px}.k-tlc{padding-left:22px}'+
    '.k-arch{display:flex;overflow-x:auto;scrollbar-width:none}.k-arch .row{display:contents}'+
    '.k-arch a{flex:none!important;height:180px}'+
    '.k-dl div{grid-template-columns:1fr}'+
    
    '.k-grid{grid-template-columns:1fr}'+
  '}'+
  '@media(prefers-reduced-motion:reduce){.k-pan:not([hidden]){animation:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  try{if(localStorage.getItem('anil-notas')==='0')document.documentElement.classList.add('k-sin-notas')}catch(e){}

  var AR='<svg aria-hidden="true"><use href="#ar"/></svg>';
  function ojo(t){return ''} /* las notas «por confirmar» solo se muestran en textos.html */
  function ps(a){return (a||[]).map(function(x){return '<p>'+x+'</p>'}).join('')}

  /* pestañas accesibles: devuelve función para seleccionar por índice */
  var uid=0;
  function tabs(labels,panels){
    var n=++uid,h='<div class="k-tabs" role="tablist">';
    labels.forEach(function(l,i){h+='<button type="button" role="tab" id="kt'+n+'-'+i+'" aria-controls="kp'+n+'-'+i+'" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'">'+l+'</button>'});
    h+='</div>';
    panels.forEach(function(p,i){h+='<div class="k-pan" role="tabpanel" id="kp'+n+'-'+i+'" aria-labelledby="kt'+n+'-'+i+'"'+(i?' hidden':'')+'>'+p+'</div>'});
    return h;
  }
  function wire(root){
    var bs=[].slice.call(root.querySelectorAll('[role=tab]')),pn=[].slice.call(root.querySelectorAll('[role=tabpanel]'));
    function sel(i,f){bs.forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});pn.forEach(function(p,k){p.hidden=k!==i});if(f)bs[i].focus();bs[i].scrollIntoView&&bs[i].scrollIntoView({block:'nearest',inline:'nearest'})}
    bs.forEach(function(b,i){b.addEventListener('click',function(){sel(i)})});
    root.querySelector('[role=tablist]').addEventListener('keydown',function(e){
      var i=bs.indexOf(document.activeElement);if(i<0)return;
      if(e.key==='ArrowRight'){e.preventDefault();sel((i+1)%bs.length,1)}
      if(e.key==='ArrowLeft'){e.preventDefault();sel((i-1+bs.length)%bs.length,1)}
    });
    return sel;
  }

  var R={};

  R.historia=function(el){
    var H=A.historia;
    function cuerpo(c){return ps(c.p)+(c.lista?'<dl class="k-dl">'+c.lista.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl>':'')+ojo(c.ojo)}
    function bloque(c){return '<div class="k-chap rv"><h3>'+c.h+'</h3><div>'+cuerpo(c)+'</div></div>'}
    var hitos=H.capitulos.filter(function(c){return c.hito}),sueltos=H.capitulos.filter(function(c){return !c.hito});
    var linea='<ol class="k-tl">'+hitos.map(function(c){return '<li class="rv"><p class="k-hito">'+c.hito+'</p><div class="k-tlc"><h3>'+c.h+'</h3>'+cuerpo(c)+'</div></li>'}).join('')+'</ol>';
    var ar={'archivo-1.jpg':1.316,'archivo-2.jpg':1.528,'archivo-3.jpg':.656,'archivo-4.jpg':1.542,'archivo-5.jpg':1.735,'archivo-6.jpg':1.423,'archivo-7.jpg':1.44};
    function fig(f){return '<a href="img/historia/'+f[0]+'" style="flex:'+ar[f[0]]+' 1 0;aspect-ratio:'+ar[f[0]]+'"><img src="img/historia/'+f[0]+'" alt="'+f[1]+'" loading="lazy"></a>'}
    var F=H.archivo.fotos;
    el.innerHTML='<div class="wrap">'+
      '<div class="k-top rv"><div><h2 class="h2">'+H.titulo+'</h2><p class="k-lead">'+H.intro+'</p></div>'+
      '<figure class="k-quote"><blockquote>'+H.cita+'</blockquote><figcaption>'+H.firma+'</figcaption></figure></div>'+
      (sueltos[0]?bloque(sueltos[0]):'')+linea+sueltos.slice(1).map(bloque).join('')+
      '<div class="k-arch rv"><div class="row">'+F.slice(0,3).map(fig).join('')+'</div><div class="row">'+F.slice(3).map(fig).join('')+'</div></div>'+
      '<p class="k-pie">'+H.archivo.pie+'</p></div>';
  };

  var selFicha=null;
  R.detalle=function(el){
    var D=A.detalle;
    var pan=D.fichas.map(function(f){
      var main=(f.h?'<h3>'+f.h+'</h3><p class="k-baj">'+f.bajada+'</p><h4>'+f.sub+'</h4>':'<h3>'+f.sub+'</h3>')+ps(f.p); /* sin presentación, el subtítulo pasa a ser el título */
      if(f.extra)main+='<h4>'+f.extra.h+'</h4><p>'+f.extra.p+'</p>';
      if(f.nota)main+='<p class="k-nota">'+f.nota+'</p>';
      if(f.cita)main+='<figure class="k-cita"><blockquote>'+f.cita[0]+'</blockquote><figcaption>'+f.cita[1]+'</figcaption></figure>';
      var T=(f.tablas||[]).map(function(t){return '<h4>'+t.h+'</h4><table class="k-t"><thead><tr>'+t.cols.map(function(c){return '<th scope="col">'+c+'</th>'}).join('')+'</tr></thead><tbody>'+
          t.filas.map(function(r){return '<tr><td>'+r[0]+(r[3]?ojo(r[3]):'')+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</tbody></table>'});
      if(T.length>1)main+=T.pop();
      var L=f.lista?'<h4>'+f.lista.h+'</h4><ul class="k-ul">'+f.lista.li.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'';
      var listaIzq=f.lista&&f.datos&&(f.tablas||[]).length===1; /* equilibra columnas cuando la derecha ya lleva datos y una tabla */
      if(listaIzq)main+=L;
      main+=f.reserva&&A.motor
        ?'<div class="k-acc"><a class="k-btn" href="'+A.motor+'#!/Search" target="_blank" rel="noopener">Reservar en línea '+AR+'</a><a class="k-lnk" href="#plan" data-exp="'+f.cta[1]+'">'+f.cta[0]+'</a></div>'
        :'<div><a class="k-btn" href="#plan" data-exp="'+f.cta[1]+'">'+f.cta[0]+' '+AR+'</a></div>';
      var side='<div class="k-ph"><img src="img/'+f.foto+'" alt="'+f.alt+'" loading="lazy"></div>';
      if(f.datos)side+=(f.datosH?'<h4>'+f.datosH+'</h4>':'')+'<ul class="k-kv'+(f.datosH?' k-kv0':'')+'">'+f.datos.map(function(d){return '<li><span>'+d[0]+'</span><b>'+d[1]+'</b>'+ojo(d[2])+'</li>'}).join('')+'</ul>';
      side+=T.join('');
      if(f.lista&&!listaIzq)side+=L;
      var fotos=f.fotos?'<div class="k-tira">'+(f.fotosH?'<h4>'+f.fotosH+'</h4>':'')+'<div class="k-fotos">'+f.fotos.map(function(x){return '<figure><img src="img/t/'+x[0]+'.jpg" alt="" loading="lazy"><figcaption>'+x[1]+'</figcaption></figure>'}).join('')+'</div></div>':'';
      return '<article class="k-ficha" data-id="'+f.id+'"><div class="k-main">'+main+'</div><aside class="k-side">'+side+'</aside>'+fotos+ojo(f.ojo)+'</article>';
    });
    var formas=D.formas?'<div class="k-formas rv">'+D.formas.map(function(x){return '<a href="#fichas" data-ficha="'+x[1]+'"><span class="k-fph"><img src="img/t/'+x[2]+'.jpg" alt="" loading="lazy"></span><small>'+x[0]+'</small><strong>'+x[3]+'</strong><span>'+x[4]+'</span><u>'+x[5]+'</u></a>'}).join('')+'</div>':'';
    el.innerHTML='<div class="wrap"><div class="head rv"><h2 class="h2">'+D.titulo+'</h2><p class="lead">'+D.intro+'</p></div>'+formas+
      '<div class="rv" id="fichas">'+tabs(D.fichas.map(function(f){return f.tab}),pan)+'</div></div>';
    var sel=wire(el);
    selFicha=function(id){D.fichas.forEach(function(f,i){if(f.id===id)sel(i)})};
  };

  R.noticias=function(el){
    var N=A.noticias;
    el.innerHTML='<div class="wrap"><div class="k-news"><div class="rv"><h2 class="h2">'+N.titulo+'</h2><p class="k-lead">'+N.intro+'</p></div><div class="rv">'+
      N.notas.map(function(n){return '<article><small>'+n.tag+'</small><h3>'+n.h+'</h3>'+ps(n.p)+ojo(n.ojo)+(n.fotos?'<h4>'+n.fotosH+'</h4><div class="k-nfotos">'+n.fotos.map(function(f){return '<a href="img/noticias/'+f[0]+'"><img src="img/noticias/'+f[0]+'" alt="'+f[1]+'" loading="lazy"></a>'}).join('')+'</div>':'')+'</article>'}).join('')+'</div></div></div>';
  };

  R.promos=function(el){
    var P=A.promos;
    el.innerHTML='<div class="wrap"><div class="k-promo rv"><div><h2>'+P.titulo+'</h2><p>'+P.intro+'</p>'+(P.nota?'<p class="k-nota">'+P.nota+'</p>':'')+ojo(P.ojo)+'</div></div></div>';
  };

  R.voces=function(el){
    el.innerHTML='<div class="wrap"><div class="k-voces rv">'+A.voces.map(function(v){return '<figure><blockquote>'+v[0]+'</blockquote><figcaption>'+v[1]+'</figcaption></figure>'}).join('')+'</div>'+ojo(A.vocesOjo)+'</div>';
  };

  R.plan=function(el){
    var P=A.plan;
    function opts(a){return a.map(function(x){return '<option>'+x+'</option>'}).join('')}
    el.innerHTML='<div class="wrap"><div class="k-plan">'+
      '<div class="rv"><h2 class="h2">'+P.titulo+'</h2><p class="k-lead">'+P.intro+'</p>'+
        '<div class="k-how"><h3>'+P.llegarH+'</h3><p>'+P.llegar+'</p>'+ojo(P.llegarOjo)+'</div>'+
        '<ul class="k-kv">'+P.datos.map(function(d){return '<li><span>'+d[0]+'</span><b>'+d[1]+'</b></li>'}).join('')+'</ul></div>'+
      '<form class="k-form rv" novalidate><h3>'+P.formH+'</h3><p>'+P.formP+'</p><div class="k-grid">'+
        '<label class="w">Nombre completo<input name="nombre" autocomplete="name" required></label>'+
        '<label>Llegada<input type="date" name="in" required></label>'+
        '<label>Salida<input type="date" name="out"></label>'+
        '<label>Personas<select name="n">'+opts(P.personas)+'</select></label>'+
        '<label>Experiencia<select name="exp">'+opts(P.experiencias)+'</select></label>'+
        '<label>Email<input type="email" name="email" autocomplete="email" placeholder="nombre@correo.cl"></label>'+
        '<label>Teléfono<input type="tel" name="tel" autocomplete="tel" placeholder="+56 9"></label>'+
      '</div><p class="k-err" role="alert"></p><button class="k-btn" type="submit">Enviar solicitud por WhatsApp '+AR+'</button></form>'+
      '</div></div>';
    var f=el.querySelector('form'),err=el.querySelector('.k-err'),t=new Date().toISOString().slice(0,10);
    f.in.min=t;f.out.min=t;
    f.in.addEventListener('change',function(){f.out.min=f.in.value;if(f.out.value&&f.out.value<f.in.value)f.out.value=''});
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.nombre.value.trim()){err.textContent='Falta tu nombre para poder responderte.';f.nombre.focus();return}
      if(!f.in.value){err.textContent='Elige al menos la fecha de llegada.';f.in.focus();return}
      err.textContent='';
      var d=function(v){return v.split('-').reverse().join('/')};
      var m='Hola, soy '+f.nombre.value.trim()+'. Quisiera consultar por: '+f.exp.value+'.\nFechas: '+d(f.in.value)+(f.out.value?' al '+d(f.out.value):'')+'\nPersonas: '+f.n.value+
        (f.email.value?'\nEmail: '+f.email.value:'')+(f.tel.value?'\nTeléfono: '+f.tel.value:'');
      window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener');
    });
  };

  [].slice.call(document.querySelectorAll('[data-k]')).forEach(function(el){var r=R[el.getAttribute('data-k')];if(r)r(el)});

  /* visor: las fotos de archivo y de noticias se amplían sobre la misma página y se vuelve con Cerrar, Esc o un clic afuera */
  (function(){
    var ic=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'};
    var s2=document.createElement('style');
    s2.textContent='.k-lb{border:0;padding:0;background:transparent;width:100vw;height:100vh;max-width:100vw;max-height:100vh;overflow:hidden}'+
      '.k-lb::backdrop{background:rgba(6,14,30,.95)}'+
      '.k-lb[open]{animation:kLb .4s cubic-bezier(.16,1,.3,1)}@keyframes kLb{from{opacity:0;transform:scale(.97)}}'+
      '.k-lb figure{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:64px 84px 28px;margin:0}'+
      '.k-lb img{max-width:100%;max-height:calc(100vh - 150px);object-fit:contain;border-radius:6px;background:#0b1830}'+
      '.k-lb figcaption{color:rgba(255,255,255,.86);font-size:14px;line-height:1.4;text-align:center;max-width:60ch}'+
      '.k-lb button{position:absolute;width:52px;height:52px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:grid;place-items:center;transition:background .2s}'+
      '.k-lb button:hover{background:rgba(255,255,255,.28)}.k-lb button:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
      '.k-lb button svg{width:22px;height:22px}.k-lb button[hidden]{display:none}'+
      '.k-lbx{top:18px;right:18px}.k-lbp{left:18px;top:50%;margin-top:-26px}.k-lbn{right:18px;top:50%;margin-top:-26px}'+
      '.k-arch a,.k-nfotos a{cursor:zoom-in}'+
      '@media(max-width:900px){.k-lb figure{padding:64px 12px 84px}.k-lbp,.k-lbn{top:auto;bottom:18px;margin:0}}'+
      '@media(prefers-reduced-motion:reduce){.k-lb[open]{animation:none}}';
    document.head.appendChild(s2);
    var d=document.createElement('dialog');d.className='k-lb';d.setAttribute('aria-label','Foto ampliada');
    d.innerHTML='<figure><img alt=""><figcaption></figcaption></figure>'+
      '<button type="button" class="k-lbx" aria-label="Cerrar y volver">'+ic('M6 6l12 12M18 6 6 18')+'</button>'+
      '<button type="button" class="k-lbp" aria-label="Foto anterior">'+ic('M15 5l-7 7 7 7')+'</button>'+
      '<button type="button" class="k-lbn" aria-label="Foto siguiente">'+ic('M9 5l7 7-7 7')+'</button>';
    document.body.appendChild(d);
    var im=d.querySelector('img'),cap=d.querySelector('figcaption'),bp=d.querySelector('.k-lbp'),bn=d.querySelector('.k-lbn'),grupo=[],pos=0;
    function ver(i){pos=(i+grupo.length)%grupo.length;var a=grupo[pos],t=a.querySelector('img');im.src=a.getAttribute('href');im.alt=t?t.alt:'';
      cap.textContent=(t?t.alt:'')+(grupo.length>1?'  ·  '+(pos+1)+' / '+grupo.length:'');bp.hidden=bn.hidden=grupo.length<2}
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('.k-arch a,.k-nfotos a');
      if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!d.showModal)return;
      e.preventDefault();grupo=[].slice.call(a.closest('.k-arch,.k-nfotos').querySelectorAll('a'));ver(grupo.indexOf(a));d.showModal();
    });
    d.querySelector('.k-lbx').onclick=function(){d.close()};
    bp.onclick=function(){ver(pos-1)};bn.onclick=function(){ver(pos+1)};
    d.addEventListener('click',function(e){if(e.target===d||e.target.tagName==='FIGURE')d.close()});
    d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')ver(pos-1);if(e.key==='ArrowRight')ver(pos+1)});
    d.addEventListener('close',function(){im.removeAttribute('src');if(grupo[pos])grupo[pos].focus()});
  })();

  /* llegada desde el inventario de textos: abre la ficha pedida */
  try{var go=sessionStorage.getItem('anil-ficha');if(go&&selFicha){selFicha(go);sessionStorage.removeItem('anil-ficha')}}catch(e){}

  /* enlaces que abren una ficha concreta o precargan la experiencia del formulario */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('[data-ficha],[data-exp]');if(!a)return;
    if(a.hasAttribute('data-ficha')&&selFicha)selFicha(a.getAttribute('data-ficha'));
    if(a.hasAttribute('data-exp')){var s=document.querySelector('.k-form select[name=exp]');if(s)s.value=a.getAttribute('data-exp')}
  });
})();
