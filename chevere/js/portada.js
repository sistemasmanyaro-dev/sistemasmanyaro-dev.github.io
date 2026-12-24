(function(){
  var D=CHEVERE,G=D.gritos,N=G.length;
  var $=function(s){return document.querySelector(s)};
  var anima=document.documentElement.classList.contains('anima')&&window.gsap;
  var prod={},cats={};D.carta.forEach(function(c){cats[c.id]=c;c.platos.forEach(function(p){prod[p.id]=p})});
  var euros=function(p){return p.precio?p.precio+' €':''};
  var actual=0,ocupado=false,movido=false;
  var hero=$('#hero'),ga=$('#ga'),gb=$('#gb'),caja=$('#platos');

  /* ---------- Platos sobre la barra ---------- */
  var platos=G.map(function(g,i){
    var b=document.createElement('button');b.type='button';b.className='plato';b.style.setProperty('--w',g.ancho);b.tabIndex=-1;b.setAttribute('aria-hidden','true');
    var im=document.createElement('img');im.src='img/'+g.foto+'.webp';im.alt='';im.draggable=false;b.appendChild(im);caja.appendChild(b);im.addEventListener('load',function(){if(i===actual)encaja()});
    b.addEventListener('click',function(){if(!movido)location.href=$('#ir').href});
    return b;
  });
  function parte(el,txt){el.innerHTML='';txt.split('').forEach(function(c){var s=document.createElement('span');s.className='letra';s.textContent=c===' '?'\u00a0':c;s.setAttribute('aria-hidden','true');el.appendChild(s)});var v=document.createElement('span');v.textContent=txt+' ';v.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';el.appendChild(v)}
  /* cada grito ocupa todo el sitio que le deja su plato: el nombre corto suena más fuerte */
  function encaja(){
    var estrecho=matchMedia('(max-width:860px),(max-aspect-ratio:1/1)').matches,caj=$('#grito');
    var im=platos[actual].firstChild,alt=im.naturalWidth?platos[actual].offsetWidth*im.naturalHeight/im.naturalWidth:0;
    var H=hero.clientHeight,W=caj.clientWidth,techo=estrecho?74:84;
    var cs=getComputedStyle(platos[actual]),suelo=H-parseFloat(cs.bottom),cima=suelo-alt;
    var barra=H-$('.mostrador').offsetHeight;
    gb.style.fontSize='100px';var w=0;gb.querySelectorAll('.letra').forEach(function(l){w+=l.offsetWidth});
    ga.style.fontSize='100px';var wa=0;ga.querySelectorAll('.letra').forEach(function(l){wa+=l.offsetWidth});
    var fa,fb,y;
    if(estrecho){
      fb=Math.min(98.5*W/w,H*.2);fa=Math.min(fb*.86,98.5*W/wa);
      y=techo+Math.max(0,(Math.min(cima,barra)-techo-(fa+fb)*.82)*.42);
    }else{
      fb=Math.min(98.5*W/w,H*.37);fa=Math.min(H*.145,fb*.62);y=techo+H*.012;
      var base=y+(fa+fb)*.8;
      if(base-cima>fb*.2){ /* taparía el nombre: se queda a la izquierda del plato */
        var libre=platos[actual].offsetLeft+platos[actual].offsetWidth*.06-caj.offsetLeft;
        fb=Math.min(98.5*libre/w,H*.4);fa=Math.min(H*.16,fb*.7,98.5*libre/wa);
        y=techo+Math.max(0,(barra-techo-(fa+fb)*.8)*.5);
      }
    }
    ga.style.fontSize=fa+'px';gb.style.fontSize=fb+'px';caj.style.top=y+'px';
  }
  function ponTexto(i){
    var g=G[i],p=prod[g.id];parte(ga,g.a);parte(gb,g.b);encaja();
    $('#irNombre').textContent=p.nombre.es;$('#irPrecio').textContent=euros(p);$('#ir').href='carta/#'+g.id;
  }
  ponTexto(0);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(encaja);
  addEventListener('resize',encaja);

  var va;
  if(!anima){
    platos[0].style.visibility='visible';
    va=function(i){platos[actual].style.visibility='hidden';actual=(i+N)%N;platos[actual].style.visibility='visible';ponTexto(actual)};
    $('#elige').addEventListener('click',function(){va(actual+1+Math.floor(Math.random()*(N-1)))});
  }else{
    gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
    va=montaBarra();
  }
  $('#antes').addEventListener('click',function(){va(actual-1,-1)});
  $('#despues').addEventListener('click',function(){va(actual+1,1)});

  function montaBarra(){
    var reloj=null,parado=false,encima=false,visible=true;
    function programa(){if(reloj)reloj.kill();if(!parado&&!encima&&visible)reloj=gsap.delayedCall(2.9,function(){desliza(actual+1,1)})}

    /* el plato llega resbalando y las letras saltan cuando pasa por debajo */
    function desliza(i,dir,rapido,fin){
      if(ocupado&&!rapido)return;ocupado=true;if(reloj)reloj.kill();
      var sale=platos[actual];actual=(i+N)%N;var entra=platos[actual];dir=dir||1;
      var d=rapido||1.05,W=innerWidth;
      gsap.killTweensOf(entra);
      gsap.to(sale,{x:-dir*W*1.15,skewX:dir*9,duration:d*.55,ease:'power2.in',overwrite:true,onComplete:function(){if(sale!==platos[actual])gsap.set(sale,{visibility:'hidden'})}});
      gsap.set(entra,{visibility:'visible',x:dir*W*1.1,skewX:dir*10});
      gsap.to(entra,{x:0,duration:d*1.15,ease:rapido?'power2.out':'expo.out',delay:d*.2});
      gsap.to(entra,{skewX:-dir*5,duration:d*.36,ease:'power2.out',delay:d*.28});
      gsap.to(entra,{skewX:0,duration:.8,ease:'elastic.out(1.2,.4)',delay:d*.64});
      gsap.delayedCall(d*.2,function(){
        ponTexto(actual);
        var l=gsap.utils.toArray('#gb .letra'),a=gsap.utils.toArray('#ga .letra');
        gsap.from(a,{yPercent:-60,scaleY:.4,autoAlpha:0,duration:Math.min(.4,d*.5),ease:'back.out(2.4)',stagger:.015});
        gsap.from(l,{yPercent:46,scaleY:.12,duration:Math.min(.75,d*.8),ease:'elastic.out(1,.5)',stagger:{each:d*.028,from:dir>0?'end':'start'}});
        if(!rapido)gsap.fromTo('.mostrador',{y:5},{y:0,duration:.5,ease:'elastic.out(1.4,.3)',delay:.12});
      });
      gsap.delayedCall(d*(rapido?.72:.95),function(){ocupado=false;if(fin)fin();else programa()});
    }
    gsap.set(platos[0],{visibility:'visible'});
    /* entrada */
    ocupado=true;
    gsap.from('.mostrador',{yPercent:100,duration:.7,ease:'expo.out'});
    gsap.from('.frente>*',{y:60,autoAlpha:0,duration:.7,stagger:.08,ease:'expo.out',delay:.35});
    gsap.fromTo(platos[0],{x:innerWidth*1.1,skewX:10},{x:0,duration:1.25,ease:'expo.out',delay:.35});
    gsap.to(platos[0],{skewX:0,duration:.9,ease:'elastic.out(1.2,.4)',delay:.8});
    gsap.from('#ga .letra',{yPercent:-60,autoAlpha:0,duration:.4,stagger:.02,ease:'back.out(2.4)',delay:.45});
    gsap.from('#gb .letra',{yPercent:60,scaleY:.05,autoAlpha:0,duration:.9,stagger:{each:.04,from:'end'},ease:'elastic.out(1,.5)',delay:.6});
    gsap.delayedCall(1.5,function(){ocupado=false;programa()});

    /* que decida la barra */
    var pick=$('#elige');
    pick.addEventListener('click',function(){
      if(ocupado)return;var fin=(actual+1+Math.floor(Math.random()*(N-1)))%N,saltos=7,seq=[];
      for(var k=saltos;k>0;k--)seq.push((fin-k+1+N*3)%N);
      var ds=[.26,.26,.3,.36,.46,.62,1.05];
      (function sig(k){if(k===saltos-1){ocupado=false;desliza(seq[k],1);return}desliza(seq[k],1,ds[k],function(){sig(k+1)})})(0);
    });

    /* arrastrar o deslizar con el dedo */
    var p0=null;
    hero.addEventListener('pointerdown',function(e){if(e.button||e.target.closest('.frente'))return;p0={x:e.clientX,id:e.pointerId};movido=false});
    addEventListener('pointermove',function(e){if(!p0||e.pointerId!==p0.id||ocupado)return;var dx=e.clientX-p0.x;if(Math.abs(dx)>8)movido=true;if(movido){if(reloj)reloj.kill();gsap.set(platos[actual],{x:dx*.8,skewX:gsap.utils.clamp(-8,8,dx*-.05)})}});
    function fin(e){if(!p0)return;var dx=e.clientX-p0.x;p0=null;if(!movido)return;setTimeout(function(){movido=false},80);if(ocupado)return;if(Math.abs(dx)>50&&e.type==='pointerup')desliza(actual+(dx<0?1:-1),dx<0?1:-1);else{gsap.to(platos[actual],{x:0,skewX:0,duration:.6,ease:'elastic.out(1,.5)'});programa()}}
    addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
    $('.frente').addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){encima=true;if(reloj)reloj.kill()}});
    $('.frente').addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){encima=false;if(!ocupado)programa()}});
    var pausa=$('#pausa');pausa.addEventListener('click',function(){parado=!parado;pausa.classList.toggle('parado',parado);pausa.setAttribute('aria-label',parado?'Seguir con el movimiento':'Parar el movimiento');if(parado){if(reloj)reloj.kill()}else{encima=false;programa()}});
    ScrollTrigger.create({trigger:hero,start:'top bottom',end:'bottom 30%',onToggle:function(s){visible=s.isActive;if(visible){if(!ocupado)programa()}else if(reloj)reloj.kill()}});
    document.addEventListener('visibilitychange',function(){visible=!document.hidden;if(visible&&!ocupado)programa();else if(reloj)reloj.kill()});
    return function(i,dir){desliza(i,dir)};
  }

  /* ---------- Comandas ---------- */
  $('#tickets').innerHTML=D.comandas.map(function(c){
    var cat=cats[c.cat];
    return '<li class="ticket"><a href="carta/#'+c.cat+'"><h3>'+cat.nombre.es+'</h3><dl>'+c.platos.map(function(id){var p=prod[id];return '<div><dt>'+p.nombre.es.replace(/, 1 kg$/,'')+'</dt><dd>'+p.precio+'</dd></div>'}).join('')+'</dl><div class="ticket-foto"><img class="'+(c.redonda?'redonda':c.foto==='vino'?'alta':'')+'" src="img/m/'+c.foto+'.webp" alt="" loading="lazy"></div></a></li>';
  }).join('');

  var cab=$('#cabecera');
  function cabecera(){cab.classList.toggle('corta',scrollY>hero.offsetHeight*.7)}
  addEventListener('scroll',cabecera,{passive:true});cabecera();
  if(!anima)return;

  /* cuelgan del riel y se balancean con el movimiento */
  var riel=$('#riel'),tk=gsap.utils.toArray('.ticket').map(function(el,i){return{el:el,a:0,v:0,k:.020+i%3*.004}});
  var sl=0,sy=scrollY,enVista=false;
  ScrollTrigger.create({trigger:riel,start:'top bottom',end:'bottom top',onToggle:function(s){enVista=s.isActive;sy=scrollY}});
  ScrollTrigger.create({trigger:riel,start:'top 78%',once:true,onEnter:function(){tk.forEach(function(t,i){t.v+=(i%2?1:-1)*(1.5+Math.random())})}});
  gsap.ticker.add(function(){
    if(!enVista)return;
    var dl=riel.scrollLeft-sl,dy=scrollY-sy;sl=riel.scrollLeft;sy=scrollY;
    var f=gsap.utils.clamp(-1,1,dl*.045)+gsap.utils.clamp(-.35,.35,dy*.006);
    tk.forEach(function(t,i){t.v+=-t.a*t.k*1.6+f*(.7+i%3*.2);t.v*=.955;t.a=gsap.utils.clamp(-24,24,t.a+t.v);t.el.style.transform='rotate('+t.a.toFixed(3)+'deg)'});
  });
  tk.forEach(function(t){t.el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')t.v+=gsap.utils.clamp(-3,3,(e.movementX||1)*.22)})});
  /* arrastrar el riel con el ratón */
  var r0=null,rm=false;
  riel.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;r0={x:e.clientX,s:riel.scrollLeft};rm=false});
  addEventListener('pointermove',function(e){if(!r0)return;var dx=e.clientX-r0.x;if(Math.abs(dx)>6)rm=true;if(rm){riel.style.scrollSnapType='none';riel.scrollLeft=r0.s-dx}});
  addEventListener('pointerup',function(){r0=null});
  riel.addEventListener('click',function(e){if(rm){e.preventDefault();rm=false}},true);
  riel.addEventListener('dragstart',function(e){e.preventDefault()});

  /* ---------- El resto ---------- */
  gsap.utils.toArray('.comandas h2,.encargo h2,.impresora h2,.visita h2').forEach(function(h){
    gsap.from(h,{yPercent:40,scaleY:.35,autoAlpha:0,transformOrigin:'0 100%',duration:.95,ease:'elastic.out(1,.62)',scrollTrigger:{trigger:h,start:'top 88%'}});
  });
  gsap.fromTo('.chuleton img',{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:'.chuleton',start:'top bottom',end:'bottom bottom',scrub:.6}});
  gsap.from('.chuleton-texto>*',{y:70,autoAlpha:0,duration:.9,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'.chuleton-texto',start:'top 76%'}});
  gsap.fromTo('.paella',{xPercent:-46,rotate:-26},{xPercent:0,rotate:0,ease:'none',scrollTrigger:{trigger:'.encargo',start:'top 92%',end:'top 18%',scrub:.7}});
  /* la impresora saca el papel a tirones */
  var papel=$('#papel'),tl=gsap.timeline({scrollTrigger:{trigger:'.maquina',start:'top 66%'}});
  [86,70,58,41,27,12,0].forEach(function(y,i){tl.fromTo(papel,{yPercent:-(i?[86,70,58,41,27,12,0][i-1]:101)},{yPercent:-y,duration:.2,ease:'power1.inOut',immediateRender:i===0},i*.27)});
  tl.to(papel,{rotate:1.6,transformOrigin:'50% 0',duration:.12}).to(papel,{rotate:0,duration:1.1,ease:'elastic.out(1.3,.3)'});
  gsap.fromTo('.visita-foto',{scale:1.14},{scale:1,transformOrigin:'50% 0',ease:'none',scrollTrigger:{trigger:'.visita',start:'top bottom',end:'top top',scrub:true}});
})();
