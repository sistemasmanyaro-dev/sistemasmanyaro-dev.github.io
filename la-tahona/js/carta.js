(function(){
  var D=TAHONA,L=D.local;
  var T={
    es:{volver:'Volver a la portada',carta:'Carta',abierto:'Abierto hasta las '+L.cierra,cerrado:'Cerrado. Abrimos a las '+L.abre.replace(/^0/,''),lleva:'Apunta con la cámara y llévate la carta en el móvil.',muestra:'Precios orientativos, pendientes de confirmar.',alergenos:'¿Alguna alergia o intolerancia? Pregúntanos antes de pedir.',agotado:'Hoy no queda',cerrar:'Cerrar'},
    en:{volver:'Back to home',carta:'Menu',abierto:'Open until '+L.cierra,cerrado:'Closed. We open at '+L.abre.replace(/^0/,''),lleva:'Point your camera here and take the menu with you.',muestra:'Sample prices, to be confirmed.',alergenos:'Any allergy or intolerance? Please ask us before ordering.',agotado:'Sold out today',cerrar:'Close'},
    fr:{volver:"Retour à l'accueil",carta:'Carte',abierto:"Ouvert jusqu'à "+L.cierra,cerrado:'Fermé. Ouverture à '+L.abre.replace(/^0/,''),lleva:'Visez avec votre appareil photo et emportez la carte.',muestra:'Prix indicatifs, à confirmer.',alergenos:'Une allergie ou une intolérance ? Demandez-nous avant de commander.',agotado:"Épuisé aujourd'hui",cerrar:'Fermer'}
  };
  var fondos={};D.rueda.forEach(function(r){fondos[r.foto]=r.fondo});
  var prod={};D.carta.forEach(function(c){c.productos.forEach(function(p){prod[p.id]=p})});
  var $=function(s){return document.querySelector(s)};
  var guardado;try{guardado=localStorage.getItem('tahona-idioma')}catch(e){}
  var nav=(navigator.language||'es').slice(0,2),id=guardado||(T[nav]?nav:(nav==='ca'||nav==='gl'||nav==='eu'||nav==='an'?'es':'en'));

  function precio(p){return p.agotado?T[id].agotado:(p.precio?p.precio+' €':'')}
  function pinta(){
    document.documentElement.lang=id;
    document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=T[id][e.dataset.t]});
    $('.cerrar').setAttribute('aria-label',T[id].cerrar);
    $('#avisoPrecio').hidden=!D.preciosDeMuestra;
    document.title=T[id].carta+' · La Tahona de la Era';
    var a=estaAbierto(),e=$('#estadoCarta');e.textContent=a?T[id].abierto:T[id].cerrado;e.classList.toggle('abierto',a);
    document.querySelectorAll('.idiomas button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.id===id)});
    $('#saltosLista').innerHTML=D.carta.map(function(c){return '<a href="#'+c.id+'">'+c.nombre[id]+'</a>'}).join('');
    $('#lista').innerHTML=D.carta.map(function(c){
      return '<section class="grupo" id="'+c.id+'"><h2>'+c.nombre[id]+'</h2><ul>'+c.productos.map(function(p){
        var et=p.foto?'button':'div';
        return '<li><'+et+(p.foto?' type="button"':'')+' class="plato'+(p.foto?'':' sinfoto')+(p.agotado?' agotado':'')+'" id="p-'+p.id+'" data-p="'+p.id+'">'+
          (p.foto?'<span class="plato-foto" '+(fondos[p.foto]?'style="--fondo:'+fondos[p.foto]+'"':'')+'><img src="../img/m/'+p.foto+'.webp" alt="" loading="lazy"></span>':'')+
          '<strong>'+p.nombre[id]+'</strong><b>'+precio(p)+'</b><span class="txt">'+p.texto[id]+'</span></'+et+'></li>';
      }).join('')+'</ul></section>';
    }).join('');
    vigila();
  }
  document.querySelector('.idiomas').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;id=b.dataset.id;try{localStorage.setItem('tahona-idioma',id)}catch(x){}pinta()});

  /* sección en la que estás */
  var ob,alClic=0;
  function marca(sec){
    document.querySelectorAll('#saltosLista a').forEach(function(a){
      var si=a.hash==='#'+sec;a.setAttribute('aria-current',si);
      if(si){var c=a.parentNode;c.scrollTo({left:a.offsetLeft-c.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}
    });
  }
  function vigila(){
    if(ob)ob.disconnect();
    ob=new IntersectionObserver(function(es){if(Date.now()<alClic)return;es.forEach(function(x){if(x.isIntersecting)marca(x.target.id)})},{rootMargin:'-22% 0px -70% 0px'});
    document.querySelectorAll('.grupo').forEach(function(g){ob.observe(g)});marca(D.carta[0].id);
  }
  $('#saltosLista').addEventListener('click',function(e){var a=e.target.closest('a');if(a){alClic=Date.now()+900;marca(a.hash.slice(1))}});

  /* ficha con la foto grande */
  var f=$('#ficha');
  $('#lista').addEventListener('click',function(e){
    var b=e.target.closest('button.plato');if(!b)return;var p=prod[b.dataset.p];
    $('#fFoto').src='../img/'+p.foto+'.webp';$('#fNombre').textContent=p.nombre[id];$('#fPrecio').textContent=precio(p);$('#fTexto').textContent=p.texto[id];
    f.querySelector('.ficha-foto').style.setProperty('--fondo',fondos[p.foto]||'#CFD8B4');f.showModal();
  });
  f.addEventListener('click',function(e){if(e.target===f)f.close()});

  pinta();
  function va(){
    var h=decodeURIComponent(location.hash.slice(1)),el;
    if(prod[h]){el=document.getElementById('p-'+h);el.scrollIntoView({block:'center',behavior:'instant'});el.classList.remove('marcado');void el.offsetWidth;el.classList.add('marcado')}
    else if(h&&(el=document.getElementById(h))&&el.classList.contains('grupo'))el.scrollIntoView({behavior:'instant'});
  }
  va();addEventListener('hashchange',function(){if(prod[location.hash.slice(1)])va()});
})();
