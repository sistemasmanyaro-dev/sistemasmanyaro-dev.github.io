/* QR que apunta siempre a la dirección donde esté publicada la web */
(function(){
  var raiz=new URL('.',document.currentScript.src.replace(/js\/[^/]*$/,'')).href;
  window.RAIZ=raiz;
  window.pintaQR=function(el,url,color){
    var q=qrcode(0,'M');q.addData(url);q.make();
    var n=q.getModuleCount(),d='',m=1;
    for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(q.isDark(y,x))d+='M'+(x+m)+' '+(y+m)+'h1v1h-1z';
    var t=n+m*2;
    el.innerHTML='<svg viewBox="0 0 '+t+' '+t+'" role="img" aria-label="Código QR de la carta" shape-rendering="crispEdges"><path fill="'+(color||'currentColor')+'" d="'+d+'"/></svg>';
    el.dataset.url=url;
  };
  document.querySelectorAll('[data-qr]').forEach(function(el){pintaQR(el,new URL(el.dataset.qr,raiz).href)});

  var L=window.TAHONA&&TAHONA.local;if(!L)return;
  function pon(s,f){document.querySelectorAll(s).forEach(f)}
  pon('[data-direccion]',function(e){e.textContent=L.direccion});
  pon('[data-ciudad]',function(e){e.textContent=L.ciudad});
  pon('[data-abre]',function(e){e.textContent=L.abre.replace(/^0/,'')});
  pon('[data-cierra]',function(e){e.textContent=L.cierra.replace(/^0/,'')});
  pon('[data-mapa]',function(e){e.href=L.mapa});
  pon('[data-ig]',function(e){e.href=L.instagram});
  pon('[data-tel]',function(e){e.href='tel:+34'+L.telefono.replace(/\s/g,'');e.textContent='Llamar al '+L.telefono});

  /* Abierto o cerrado, con la hora de aquí aunque te mire alguien desde fuera */
  window.estaAbierto=function(){
    var h=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
    return h>=L.abre&&h<L.cierra;
  };
  pon('#estado',function(e){
    var a=estaAbierto();
    e.textContent=a?'Ahora estamos abiertos':'Ahora estamos cerrados';
    e.classList.toggle('abierto',a);
  });
})();
