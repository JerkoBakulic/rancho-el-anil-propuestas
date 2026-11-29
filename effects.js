/* Efectos compartidos: fotos con movimiento, títulos que aparecen y galería en cascada.
   Se carga al final del <body>, después de galeria.js. Respeta "reducir movimiento". */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css=
  /* 1. Fotos: cortina que se abre + leve parallax (propiedades translate/scale, no chocan con los hover) */
  '.fx-clip{clip-path:inset(100% 0 0 0);transition:clip-path 1.25s cubic-bezier(.77,0,.18,1)}'+
  '.fx-clip.fx-in{clip-path:inset(0 0 0 0)}'+
  '.fx-clip img{scale:1.28;transition:scale 1.8s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1)!important}'+
  '.fx-clip.fx-in img{scale:var(--fx-s,1.1)}'+
  '.fx-par{translate:0 var(--fx-y,0px);scale:var(--fx-s,1.1);will-change:translate}'+
  /* 2. Títulos palabra por palabra */
  '.fx-w{display:inline-block;overflow:clip;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em}'+
  '.fx-w>span{display:inline-block;transform:translateY(108%);transition:transform 1s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--i)*55ms)}'+
  '.fx-split.fx-in .fx-w>span{transform:none}'+
  /* 3. Galería: cascada, rótulo al pasar el mouse y visor con transición */
  '.g-it{position:relative;opacity:0;translate:0 26px;scale:.97;transition:opacity .7s ease,translate .8s cubic-bezier(.16,1,.3,1),scale .8s cubic-bezier(.16,1,.3,1);transition-delay:calc(var(--d,0)*70ms)}'+
  '.g-it.fx-in{opacity:1;translate:0 0;scale:1}'+
  '.g-it img{filter:saturate(.92) brightness(.97);transition:transform .9s cubic-bezier(.16,1,.3,1),filter .5s!important}'+
  '.g-it:hover img{filter:saturate(1.08) brightness(1.04)}'+
  '.g-cap{position:absolute;left:0;right:0;bottom:0;padding:28px 14px 12px;text-align:left;font-size:13px;line-height:1.3;color:#fff;background:linear-gradient(0deg,rgba(8,16,32,.78),rgba(8,16,32,0));opacity:0;translate:0 10px;transition:opacity .35s,translate .45s cubic-bezier(.16,1,.3,1);pointer-events:none}'+
  '.g-it:hover .g-cap,.g-it:focus-visible .g-cap{opacity:1;translate:0 0}'+
  '.g-lb[open]{animation:fxLb .45s cubic-bezier(.16,1,.3,1)}'+
  '.g-lb[open]::backdrop{animation:fxFade .45s ease}'+
  '@keyframes fxLb{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}'+
  '@keyframes fxFade{from{opacity:0}to{opacity:1}}'+
  '@media(hover:none){.g-cap{opacity:1;translate:0 0;font-size:12px;padding:22px 10px 8px}}'+
  '@media(prefers-reduced-motion:reduce){.fx-clip,.fx-clip img,.fx-w>span,.g-it,.fx-par{clip-path:none!important;transform:none!important;translate:none!important;scale:none!important;opacity:1!important;transition:none!important}.g-lb[open],.g-lb[open]::backdrop{animation:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  if(reduce)return;

  var io=function(cb,th){return new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)cb(e.target)})},{threshold:th||.15,rootMargin:'0px 0px -6% 0px'})};

  /* --- 1. Fotos --- */
  var boxes=[].slice.call(document.querySelectorAll('.ph,.ar,.tile,.dc,.fd,.band,.panel .ph,.incl,.welcome .ph,.cover,.frame,.hero'));
  boxes=boxes.filter(function(b){return !b.closest('.g-grid')&&b.querySelector('img')});
  var par=[],clips=[];
  boxes.forEach(function(b){
    var img=b.querySelector(':scope > img')||b.querySelector('img');if(!img)return;
    var isHero=b.matches('.cover,.frame,.hero');
    var r=b.getBoundingClientRect();
    if(!isHero&&b.matches('.ph,.ar,.dc,.tile')&&r.top>innerHeight*.9&&!b.closest('.rail,.panel,.day')){b.classList.add('fx-clip');clips.push(b)}
    img.classList.add('fx-par');par.push([b,img]);
  });
  var tick=false;
  function frame(){
    tick=false;var vh=innerHeight;
    for(var j=clips.length-1;j>=0;j--){var cr=clips[j].getBoundingClientRect();if(cr.top<vh*.9&&cr.bottom>0){clips[j].classList.add('fx-in');clips.splice(j,1)}else if(cr.bottom<=0){clips[j].classList.add('fx-in');clips.splice(j,1)}}
    for(var i=0;i<par.length;i++){
      var b=par[i][0],img=par[i][1],r=b.getBoundingClientRect();
      if(r.bottom<-100||r.top>vh+100||!r.height)continue;
      var c=(r.top+r.height/2-vh/2)/vh;           /* -1..1 aprox */
      var max=Math.min(70,r.height*.05);
      img.style.setProperty('--fx-y',(-c*max*1.6).toFixed(1)+'px');
    }
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});
  addEventListener('resize',frame);frame();

  /* --- 2. Títulos --- */
  function split(el){
    var i=0;
    (function walk(n){
      [].slice.call(n.childNodes).forEach(function(c){
        if(c.nodeType===3){
          var parts=c.textContent.split(/(\s+)/),frag=document.createDocumentFragment();
          parts.forEach(function(p){
            if(!p)return;
            if(/^\s+$/.test(p)){frag.appendChild(document.createTextNode(' '));return}
            var w=document.createElement('span');w.className='fx-w';
            var s=document.createElement('span');s.style.setProperty('--i',i++);s.textContent=p;
            w.appendChild(s);frag.appendChild(w);
          });
          c.parentNode.replaceChild(frag,c);
        }else if(c.nodeType===1&&c.tagName!=='BR'&&c.tagName!=='SVG'){walk(c)}
      });
    })(el);
    el.classList.add('fx-split');
  }
  var heads=[].slice.call(document.querySelectorAll('main h2, footer h2, #contacto h2'));
  var headIO=io(function(t){t.classList.add('fx-in');headIO.unobserve(t)},.3);
  heads.forEach(function(h){
    if(h.closest('.g-lb'))return;
    if(h.classList.contains('rv')){h.classList.remove('rv');}
    var p=h.closest('.rv');if(p&&p.children.length===1){p.classList.remove('rv')}
    split(h);headIO.observe(h);
  });

  /* --- 3. Galería --- */
  var grid=document.querySelector('.g-grid');
  if(grid){
    [].slice.call(grid.querySelectorAll('.g-it')).forEach(function(b){
      var c=document.createElement('span');c.className='g-cap';c.textContent=b.querySelector('img').alt;b.appendChild(c);
    });
    var batch=[],bt=0;
    var gIO=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){batch.push(e.target);gIO.unobserve(e.target)}});
      clearTimeout(bt);bt=setTimeout(function(){batch.forEach(function(el,k){el.style.setProperty('--d',k);el.classList.add('fx-in')});batch=[]},16);
    },{threshold:.1});
    function arm(){
      var vis=[].slice.call(grid.querySelectorAll('.g-it')).filter(function(x){return !x.hidden});
      vis.forEach(function(x,k){x.classList.remove('fx-in');x.style.setProperty('--d',Math.min(k,14));});
      requestAnimationFrame(function(){requestAnimationFrame(function(){vis.forEach(function(x){gIO.observe(x)})})});
    }
    arm();
    document.querySelectorAll('.g-chips button, .g-more').forEach(function(b){b.addEventListener('click',function(){setTimeout(arm,0)})});
    var lbImg=document.querySelector('.g-lb img');
    if(lbImg&&lbImg.animate){new MutationObserver(function(){lbImg.animate([{opacity:0,transform:'scale(.98)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'})}).observe(lbImg,{attributes:true,attributeFilter:['src']})}
  }
})();
