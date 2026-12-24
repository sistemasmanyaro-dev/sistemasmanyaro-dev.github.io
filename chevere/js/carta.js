(function(){
  var D=CHEVERE,L=D.local,$=function(s){return document.querySelector(s)};
  var T={
    es:{carta:'Carta',titulo:'¿Qué te pongo?',guia:'Dale al + en lo que te apetezca y luego enseña tu comanda.',busca:'Busca: bravas, huevos, sin gas…',lleva:'Apunta con la cámara y sigue en el móvil',muestra:'Precios orientativos, pendientes de confirmar.',alergenos:'¿Alguna alergia o intolerancia? Pregúntanos antes de pedir.',micomanda:'Mi comanda',mesa:'Mesa',total:'Total',ensena:'Enseña esta pantalla a quien te atienda. Aún no hemos enviado nada a cocina.',vaciar:'Vaciar la comanda',encargo:'Por encargo',agotado:'Hoy no queda',nada:'No tenemos nada con «%». Prueba con otra palabra.',poner:'Añadir %',quitar:'Quitar %',puesto:'% en tu comanda',cerrar:'Cerrar'},
    en:{carta:'Menu',titulo:'What can I get you?',guia:'Tap + on anything you fancy, then show us your order.',busca:'Search: bravas, eggs, fish…',lleva:'Point your camera here and carry on with your phone',muestra:'Sample prices, to be confirmed.',alergenos:'Any allergy or intolerance? Please ask us before ordering.',micomanda:'My order',mesa:'Table',total:'Total',ensena:'Show this screen to your waiter. Nothing has been sent to the kitchen yet.',vaciar:'Clear the order',encargo:'Order ahead',agotado:'Sold out today',nada:'Nothing found for “%”. Try another word.',poner:'Add %',quitar:'Remove %',puesto:'% added to your order',cerrar:'Close'},
    fr:{carta:'Carte',titulo:'Je vous sers quoi ?',guia:'Touchez + sur ce qui vous tente, puis montrez-nous votre commande.',busca:'Chercher : bravas, œufs, poisson…',lleva:'Visez avec votre appareil photo et continuez sur le mobile',muestra:'Prix indicatifs, à confirmer.',alergenos:'Une allergie ou une intolérance ? Demandez-nous avant de commander.',micomanda:'Ma commande',mesa:'Table',total:'Total',ensena:"Montrez cet écran au serveur. Rien n'a encore été envoyé en cuisine.",vaciar:'Vider la commande',encargo:'Sur commande',agotado:"Épuisé aujourd'hui",nada:'Rien trouvé pour « % ». Essayez un autre mot.',poner:'Ajouter %',quitar:'Retirer %',puesto:'% dans votre commande',cerrar:'Fermer'}
  };
  function lee(k){try{return localStorage.getItem('chevere-'+k)}catch(e){return null}}
  function guarda(k,v){try{localStorage.setItem('chevere-'+k,v)}catch(e){}}
  var prod={},orden=[];D.carta.forEach(function(c){c.platos.forEach(function(p){prod[p.id]=p;orden.push(p.id)})});
  var nav=(navigator.language||'es').slice(0,2),id=lee('idioma');if(!T[id])id=T[nav]?nav:(/^(ca|gl|eu|an)$/.test(nav)?'es':'en');
  /* la comanda se guarda en el propio móvil y caduca a las 6 horas */
  var com={};try{var g=JSON.parse(lee('comanda')||'{}');if(g.t&&Date.now()-g.t<216e5)Object.keys(g.c).forEach(function(k){if(prod[k]&&!prod[k].agotado&&g.c[k]>0)com[k]=Math.min(99,g.c[k]|0)})}catch(e){}
  var num=function(p){return Math.round(parseFloat((p.precio||'0').replace(',','.'))*100)};
  var eur=function(c){return (c/100).toFixed(2).replace('.',',')+' €'};
  var esc=function(t){return t.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var MAS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  function pinta(){
    document.documentElement.lang=id;document.title=T[id].carta+' · Chévere';
    document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=T[id][e.dataset.t]});
    $('#busca').placeholder=T[id].busca;$('#busca').setAttribute('aria-label',T[id].busca);$('.cerrar').setAttribute('aria-label',T[id].cerrar);
    $('#avisoPrecio').hidden=$('#cMuestra').hidden=!D.preciosDeMuestra;
    document.querySelectorAll('.idiomas button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.id===id)});
    $('#saltos').innerHTML=D.carta.map(function(c){return '<a href="#'+c.id+'">'+c.nombre[id]+'</a>'}).join('');
    $('#lista').innerHTML=D.carta.map(function(c){
      return '<section class="grupo" id="'+c.id+'"><h2>'+c.nombre[id]+'</h2>'+(c.nota?'<p>'+c.nota[id]+'</p>':'')+'<ul>'+c.platos.map(function(p){
        return '<li class="plato'+(p.foto?'':' sinfoto')+(p.agotado?' agotado':'')+'" id="p-'+p.id+'">'+
          (p.foto?'<span class="foto"><img class="'+(p.redonda?'redonda':'')+'" src="../img/m/'+p.foto+'.webp" alt="" loading="lazy"></span>':'')+
          '<div><h3>'+p.nombre[id]+'</h3>'+(p.texto[id]?'<p>'+p.texto[id]+'</p>':'')+
          (p.agotado?'<div class="aviso">'+T[id].agotado+'</div>':'<div class="pvp">'+(p.precio?p.precio+' €':'')+(p.encargo?'<span class="encargo">'+T[id].encargo+'</span>':'')+'</div>')+'</div>'+
          (p.agotado?'<span></span>':'<button type="button" class="mas" data-p="'+p.id+'"></button>')+'</li>';
      }).join('')+'</ul></section>';
    }).join('');
    botones();cuenta();filtra();vigila();
  }
  function botones(solo){
    document.querySelectorAll('.mas').forEach(function(b){
      if(solo&&b.dataset.p!==solo)return;var n=com[b.dataset.p]||0;
      b.innerHTML=n?String(n):MAS;b.classList.toggle('puesto',!!n);
      b.setAttribute('aria-label',T[id].poner.replace('%',prod[b.dataset.p].nombre[id])+(n?' ('+n+')':''));
    });
  }
  function cuenta(){
    var n=0,t=0;orden.forEach(function(k){if(com[k]){n+=com[k];t+=com[k]*num(prod[k])}});
    var b=$('#abre');if(n&&b.hidden){b.hidden=false;b.classList.add('entra')}if(!n){b.hidden=true;b.classList.remove('entra')}
    $('#cuenta').textContent=n;$('#total').textContent=eur(t);$('#cTotal').textContent=eur(t);
    $('#lineas').innerHTML=orden.filter(function(k){return com[k]}).map(function(k){
      var p=prod[k],nm=p.nombre[id];
      return '<li><span class="pasos"><button type="button" data-m="'+k+'" aria-label="'+esc(T[id].quitar.replace('%',nm))+'">−</button><span>'+com[k]+'</span><button type="button" data-s="'+k+'" aria-label="'+esc(T[id].poner.replace('%',nm))+'">+</button></span><span>'+nm+'</span><b>'+eur(com[k]*num(p))+'</b></li>';
    }).join('');
    guarda('comanda',JSON.stringify({t:Date.now(),c:com}));
    return n;
  }
  function cambia(k,d){com[k]=Math.min(99,(com[k]||0)+d);if(com[k]<=0)delete com[k];botones(k);return cuenta()}

  $('#lista').addEventListener('click',function(e){
    var b=e.target.closest('.mas');if(!b)return;cambia(b.dataset.p,1);
    b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
    if(navigator.vibrate)navigator.vibrate(12);
    $('#voz').textContent=T[id].puesto.replace('%',prod[b.dataset.p].nombre[id]);
  });
  var dl=$('#comanda');
  $('#abre').addEventListener('click',function(){
    $('#hora').textContent=new Date().toLocaleDateString(id==='en'?'en-GB':id,{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
    dl.showModal();dl.scrollTop=0;
  });
  $('#lineas').addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;var k=b.dataset.m||b.dataset.s,mas=!!b.dataset.s;
    if(!cambia(k,mas?1:-1)){dl.close();return}
    var f=document.querySelector('[data-'+(mas?'s':'m')+'="'+k+'"]')||$('.cerrar');f.focus({preventScroll:true});
  });
  $('#vaciar').addEventListener('click',function(){com={};botones();cuenta();dl.close()});
  dl.addEventListener('click',function(e){if(e.target===dl)dl.close()});
  $('#mesa').value=lee('mesa')||'';$('#mesa').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'');guarda('mesa',this.value)});

  $('.idiomas').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;id=b.dataset.id;guarda('idioma',id);pinta()});

  /* buscador: sin tildes y en los tres idiomas */
  var llano=function(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe')};
  function filtra(){
    var q=llano($('#busca').value.trim()),hay=0;
    D.carta.forEach(function(c){
      var n=0,enCat=q&&llano([c.nombre.es,c.nombre.en,c.nombre.fr].join(' ')).indexOf(q)>-1;
      c.platos.forEach(function(p){
        var si=!q||enCat||llano([p.nombre.es,p.nombre.en,p.nombre.fr,p.texto.es,p.texto[id]].join(' ')).indexOf(q)>-1;
        document.getElementById('p-'+p.id).hidden=!si;document.getElementById('p-'+p.id).style.display=si?'':'none';if(si)n++;
      });
      document.getElementById(c.id).style.display=n?'':'none';hay+=n;
    });
    $('#nada').hidden=!!hay;if(!hay)$('#nada').textContent=T[id].nada.replace('%',$('#busca').value.trim());
  }
  $('#busca').addEventListener('input',function(){filtra();var y=$('#lista').getBoundingClientRect().top+scrollY-$('.herramientas').offsetHeight;if(scrollY>y)scrollTo({top:y,behavior:'instant'})});

  var ob,clic=0;
  function marca(s){document.querySelectorAll('#saltos a').forEach(function(a){var si=a.hash==='#'+s;a.setAttribute('aria-current',si);if(si){var c=a.parentNode;c.scrollTo({left:a.offsetLeft-c.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}
  function vigila(){if(ob)ob.disconnect();ob=new IntersectionObserver(function(es){if(Date.now()<clic)return;es.forEach(function(x){if(x.isIntersecting)marca(x.target.id)})},{rootMargin:'-25% 0px -68% 0px'});document.querySelectorAll('.grupo').forEach(function(g){ob.observe(g)});marca(D.carta[0].id)}
  $('#saltos').addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;if($('#busca').value){$('#busca').value='';filtra()}clic=Date.now()+900;marca(a.hash.slice(1))});

  pinta();
  function va(){
    var h=decodeURIComponent(location.hash.slice(1)),el;
    if(prod[h]){el=document.getElementById('p-'+h);el.scrollIntoView({block:'center',behavior:'instant'});el.classList.remove('marcado');void el.offsetWidth;el.classList.add('marcado')}
    else if(h&&(el=document.getElementById(h))&&el.classList.contains('grupo'))el.scrollIntoView({behavior:'instant'});
  }
  va();addEventListener('hashchange',function(){if(prod[location.hash.slice(1)])va()});
})();
