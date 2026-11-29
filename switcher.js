/* Barra para cambiar entre las 3 propuestas. Se carga justo después de <body>. */
(function(){
  var V=[['index.html','La Rueda'],['hora-azul.html','Hora Azul'],['postal.html','Postal']];
  var here=(location.pathname.split('/').pop()||'index.html');
  var css='.switcher{position:fixed;inset:0 0 auto 0;z-index:1000;height:52px;display:flex;align-items:center;justify-content:center;gap:14px;background:#0B1830;color:#F2F5FA;font:400 14px/1 Manrope,Inter,Outfit,system-ui,sans-serif}'+
  '.switcher__label{color:#9DB0CF}'+
  '.switcher__track{position:relative;display:flex;padding:4px;border-radius:999px;background:rgba(242,245,250,.09)}'+
  '.switcher__thumb{position:absolute;top:4px;left:0;height:calc(100% - 8px);width:10px;border-radius:999px;background:#fff;transition:transform .5s cubic-bezier(.16,1,.3,1),width .5s cubic-bezier(.16,1,.3,1)}'+
  '.switcher__btn{position:relative;z-index:1;padding:8px 16px;border-radius:999px;color:#F2F5FA;text-decoration:none;white-space:nowrap;transition:color .3s}'+
  '.switcher__btn b{font-weight:600;opacity:.55;margin-right:4px}'+
  '.switcher__btn[aria-current="page"]{color:#1B4D94}'+
  '.switcher__btn:hover:not([aria-current="page"]){color:#9DB0CF}'+
  '.switcher__btn:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
  'body{padding-top:52px}'+
  'html{scroll-padding-top:132px!important}'+
  '.nav{top:52px!important}'+
  '@media(max-width:560px){.switcher__label{display:none}.switcher__btn{padding:8px 11px;font-size:13px}}'+
  '@media(prefers-reduced-motion:reduce){.switcher__thumb{transition:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var bar=document.createElement('nav');bar.className='switcher';bar.setAttribute('aria-label','Selector de propuesta');
  var h='<span class="switcher__label">Propuesta</span><div class="switcher__track"><span class="switcher__thumb" aria-hidden="true"></span>';
  V.forEach(function(v,i){h+='<a class="switcher__btn" href="'+v[0]+'"'+(v[0]===here?' aria-current="page"':'')+'><b>'+(i+1)+'</b>'+v[1]+'</a>'});
  bar.innerHTML=h+'</div>';
  document.body.insertBefore(bar,document.body.firstChild);
  var thumb=bar.querySelector('.switcher__thumb');
  function place(el,anim){if(!el)return;if(!anim)thumb.style.transition='none';thumb.style.width=el.offsetWidth+'px';thumb.style.transform='translateX('+(el.offsetLeft)+'px)';if(!anim){thumb.offsetWidth;thumb.style.transition=''}}
  var cur=bar.querySelector('[aria-current]');
  place(cur,false);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place(cur,false)});
  addEventListener('resize',function(){place(cur,false)});
  bar.querySelectorAll('.switcher__btn').forEach(function(a){
    a.addEventListener('click',function(e){
      if(a===cur||e.metaKey||e.ctrlKey)return;e.preventDefault();place(a,true);
      a.setAttribute('aria-current','page');cur.removeAttribute('aria-current');
      setTimeout(function(){location.href=a.getAttribute('href')},320);
    });
  });
})();
