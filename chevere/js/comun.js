/* Datos del local y QR que apunta siempre a donde esté publicada la web */
(function(){
  var raiz=new URL('.',document.currentScript.src.replace(/js\/[^/]*$/,'')).href;
  window.RAIZ=raiz;
  window.pintaQR=function(el,url){
    var q=qrcode(0,'M');q.addData(url);q.make();
    var n=q.getModuleCount(),d='';
    for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(q.isDark(y,x))d+='M'+(x+1)+' '+(y+1)+'h1v1h-1z';
    el.innerHTML='<svg viewBox="0 0 '+(n+2)+' '+(n+2)+'" role="img" aria-label="Código QR de la carta" shape-rendering="crispEdges"><path fill="currentColor" d="'+d+'"/></svg>';
  };
  document.querySelectorAll('[data-qr]').forEach(function(el){pintaQR(el,new URL(el.dataset.qr,raiz).href)});
  var L=window.CHEVERE&&CHEVERE.local;if(!L)return;
  function pon(s,f){document.querySelectorAll(s).forEach(f)}
  var hora=function(h){return h.replace(/^0/,'').replace('24:00','0:00')};
  pon('[data-direccion]',function(e){e.textContent=L.direccion});
  pon('[data-ciudad]',function(e){e.textContent=L.ciudad});
  pon('[data-horario]',function(e){e.textContent='Todos los días, de '+hora(L.abre)+' a '+hora(L.cierra)});
  pon('[data-mapa]',function(e){e.href=L.mapa});
  pon('[data-reservas]',function(e){e.href=L.reservas});
  pon('[data-ig]',function(e){e.href=L.instagram});
  pon('[data-fb]',function(e){e.href=L.facebook});
  pon('[data-tel]',function(e){e.href='tel:+34'+L.telefono.replace(/\s/g,'')});
  pon('[data-telnum]',function(e){e.textContent=L.telefono});
  window.estaAbierto=function(){
    var h=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
    return h>=L.abre&&h<L.cierra;
  };
  pon('[data-estado]',function(e){var a=estaAbierto();e.textContent=a?'Ahora estamos abiertos':'Ahora estamos cerrados';e.classList.toggle('abierto',a)});
})();
