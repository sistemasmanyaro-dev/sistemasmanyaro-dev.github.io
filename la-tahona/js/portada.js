(function(){
  var D=TAHONA,N=D.rueda.length,PASO=360/N;
  var $=function(s){return document.querySelector(s)};
  var hero=$('#hero'),rueda=$('#rueda'),pa=$('#pa'),pb=$('#pb'),info=$('#info'),infoT=$('#infoTexto'),infoP=$('#infoPrecio');
  var anima=document.documentElement.classList.contains('anima')&&window.gsap;
  var prod={};D.carta.forEach(function(c){c.productos.forEach(function(p){prod[p.id]=p})});
  var euros=function(p){return p&&p.precio?p.precio+' €':'Ver en la carta'};

  /* ---------- Rueda ---------- */
  var vasos=D.rueda.map(function(b,i){
    var v=document.createElement('div');v.className='vaso';
    v.style.setProperty('--a',i*PASO+'deg');v.style.setProperty('--h',b.alto);v.style.setProperty('--dx',b.dx+'px');
    var bt=document.createElement('button');bt.type='button';bt.setAttribute('aria-label',b.a+' '+b.b);
    var im=document.createElement('img');im.src='img/'+b.foto+'.webp';im.alt='';im.draggable=false;if(i===0)im.fetchPriority='high';
    bt.appendChild(im);v.appendChild(bt);rueda.appendChild(v);
    bt.addEventListener('click',function(){if(!arrastrado)irA(i)});
    return bt;
  });

  var actual=-1;
  function textos(i){
    var b=D.rueda[i];pa.textContent=b.a;pb.textContent=b.b;infoT.textContent=b.texto;
    infoP.textContent=euros(prod[b.id]);infoP.href='carta/#'+b.id;
  }

  /* ---------- Sin animación: rueda fija con flechas ---------- */
  var irA,arrastrado=false,indice=0;
  if(!anima){
    irA=function(i){indice=(i+N)%N;rueda.style.transform='rotate('+(-indice*PASO)+'deg)';hero.style.setProperty('--fondo',D.rueda[indice].fondo);textos(indice)};
    irA(0);
  }else{
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ignoreMobileResize:true});
    montaPortada();montaResto();
  }
  $('#antes').addEventListener('click',function(){irA(indice-1)});
  $('#despues').addEventListener('click',function(){irA(indice+1)});

  /* ---------- Vitrina (siempre) ---------- */
  function pintaVitrina(){
    $('#balda').innerHTML=D.vitrina.map(function(id){
      var p=prod[id];
      return '<li class="pieza"><a href="carta/#'+id+'"><div class="pieza-foto"><img src="img/'+p.foto+'.webp" alt="" loading="lazy"></div><div class="tabla"></div><div class="etiqueta"><strong>'+p.nombre.es+'</strong><b>'+euros(p)+'</b><span>'+p.texto.es+'</span></div></a></li>';
    }).join('');
  }

  /* ================================================================== */
  function montaPortada(){
    var qrh=$('.qr-hero'),escena=$('.escena'),disco=$('.disco'),cab=$('.cabecera');
    var arbol=new Image();arbol.src='img/arbol.svg';arbol.alt='';arbol.className='arbol-hero';hero.appendChild(arbol);
    var fondos=gsap.utils.interpolate(D.rueda.map(function(b){return b.fondo}));
    var TRAMO=.70; /* parte del recorrido dedicada a los cafés; el resto, la era que crece */
    var alto=0,arriba=0,cubre=2;
    function mide(){
      alto=escena.offsetHeight-innerHeight;arriba=escena.offsetTop;
      var d=disco.offsetWidth/2,cy=disco.offsetTop+d;
      cubre=Math.hypot(innerWidth/2,Math.max(cy,innerHeight-cy))/d*1.03;
    }
    mide();addEventListener('resize',mide);ScrollTrigger.addEventListener('refresh',mide);
    var pasoPx=function(){return alto*TRAMO/(N-1)};

    irA=function(i){i=(i+N)%N;scrollTo({top:arriba+i*pasoPx(),behavior:'smooth'})};

    /* cada café se queda un momento quieto arriba antes de dejar sitio al siguiente */
    function reposo(p){var i=Math.floor(p),f=p-i;f=gsap.utils.clamp(0,1,(f-.18)/.64);return i+f*f*(3-2*f)}

    var cambio=gsap.timeline();
    function cambia(i,dir){
      indice=i;actual=i;
      cambio.kill();
      cambio=gsap.timeline()
        .to([pa,pb],{yPercent:-118*dir,duration:.26,ease:'power2.in',stagger:.03,overwrite:true})
        .to(info.children,{autoAlpha:0,y:-8*dir,duration:.18,overwrite:true},0)
        .add(function(){textos(i)})
        .set([pa,pb],{yPercent:118*dir})
        .to([pa,pb],{yPercent:0,duration:.6,ease:'expo.out',stagger:.05})
        .fromTo(info.children,{autoAlpha:0,y:12*dir},{autoAlpha:1,y:0,duration:.4,stagger:.05,ease:'power3.out'},'<.08');
      empuja(dir);
    }

    /* ---------- cosas que vuelan ---------- */
    var movil=innerWidth<760||innerHeight>innerWidth;
    var piezas=(movil?[
      ['grano-1',.10,.30,20],['grano-2',.90,.33,24],['grano-3',.16,.50,22],['nuez-1',.88,.52,46],['grano-4',.80,.44,18]
    ]:[
      ['grano-1',.345,.2,26],['grano-2',.63,.20,30],['nuez-1',.29,.52,78],['grano-3',.40,.13,24],['nuez-2',.72,.47,64],['grano-4',.59,.49,28],['vainas',.655,.13,34],['grano-5',.35,.505,22],['grano-2',.77,.60,22]
    ]).map(function(p,k){
      var im=new Image();im.src='img/'+p[0]+'.webp';im.alt='';im.className='vuela';im.width=p[3];hero.appendChild(im);
      return{el:im,hx:p[1],hy:p[2],x:0,y:0,vx:0,vy:0,r:k*47,vr:0,f:.6+k%3*.25,m:p[3]>40?1.6:1,k:k};
    });
    var rat={x:-999,y:-999};
    hero.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){rat.x=e.clientX;rat.y=e.clientY}});
    hero.addEventListener('pointerleave',function(){rat.x=rat.y=-999});
    function empuja(dir){
      piezas.forEach(function(p){p.vx+=dir*-1*(9+Math.random()*10)/p.m;p.vy-=(9+Math.random()*13)/p.m;p.vr+=(Math.random()-.5)*26});
    }

    /* ---------- bucle ---------- */
    var p=0,giro=0,vel=0,lado=0,crece=0,intro={r:62,e:0},t0=0;
    function objetivo(){return gsap.utils.clamp(0,1,(scrollY-arriba)/alto)}
    gsap.ticker.add(function(t,dt){
      var y=scrollY-arriba;if(y>alto+innerHeight)return;
      var k=1-Math.exp(-dt/110),q=objetivo();
      var meta=reposo(gsap.utils.clamp(0,1,q/TRAMO)*(N-1));
      var antes=p;p+=(meta-p)*k;vel+=((p-antes)*PASO/(dt||16)*16-vel)*.25;
      rueda.style.transform='rotate('+(-p*PASO+intro.r)+'deg) scale('+(1+(cubre-1)*Math.pow(crece,1.6))+')';
      /* las copas se inclinan con la inercia del giro */
      var inc=gsap.utils.clamp(-13,13,vel*2.6);lado+=(inc-lado)*.16;
      vasos.forEach(function(b,i){
        var d=Math.abs(((i-p)%N+N*1.5)%N-N/2);
        if(d<2.2)b.style.transform='rotate('+lado+'deg) scale('+intro.e*(1-Math.min(d,1)*.12)+')';
      });
      var i=Math.round(p);if(i!==actual&&actual>=0)cambia(i,i>actual?1:-1);
      hero.style.setProperty('--fondo',fondos(p/(N-1)));

      /* final: la era crece hasta llenar la pantalla y aparece el logo */
      var c=gsap.utils.clamp(0,1,(q-TRAMO-.02)/(.92-TRAMO));crece+=(c-crece)*k;if(crece<.0005)crece=0;
      disco.style.transform='scale('+(1+(cubre-1)*Math.pow(crece,1.6))+')';
      var a=gsap.utils.clamp(0,1,(crece-.35)/.5);
      arbol.style.transform='translateY('+38*(1-gsap.parseEase('power2.inOut')(gsap.utils.clamp(0,1,crece/.9)))+'svh) scale('+(1.12-.12*crece)+')';
      arbol.style.opacity=.09*intro.e+a*.91;
      var f=gsap.utils.clamp(0,1,1-crece*3.4);
      info.style.opacity=f;info.style.visibility=f?'visible':'hidden';
      pa.parentNode.style.transform='translateX('+-70*crece+'vw)';pb.parentNode.style.transform='translateX('+70*crece+'vw)';
      hero.style.setProperty('--resto',f);if(qrh)qrh.style.visibility=f?'visible':'hidden';
      cab.classList.toggle('clara',enOscuro());

      var W=hero.clientWidth,H=hero.clientHeight,s=Math.min(dt,40)/16;
      piezas.forEach(function(o){
        var bx=o.hx*W+o.x,by=o.hy*H+o.y,dx=bx-rat.x,dy=by-rat.y,d=Math.hypot(dx,dy);
        if(d<150){o.vx+=dx/d*(150-d)*.012;o.vy+=dy/d*(150-d)*.012}
        o.vx+=-o.x*.012*s;o.vy+=(-o.y*.012)*s;o.vx*=Math.pow(.94,s);o.vy*=Math.pow(.94,s);
        o.x+=o.vx*s;o.y+=o.vy*s;o.vr*=Math.pow(.96,s);o.r+=(o.vr*.4+.12*o.f)*s;
        o.el.style.transform='translate('+(bx-o.el.width/2)+'px,'+(by+Math.sin(t*o.f+o.k)*9-crece*innerHeight*1.1*o.f)+'px) rotate('+o.r+'deg) scale('+intro.e+')';
      });
    });

    /* ---------- entrada ---------- */
    textos(0);actual=0;
    var ini=gsap.timeline({delay:.05});
    ini.from(disco,{y:'60svh',duration:1.1,ease:'expo.out'})
       .to(intro,{r:0,duration:1.5,ease:'expo.out'},.1)
       .to(intro,{e:1,duration:.9,ease:'back.out(1.5)'},.15)
       .from([pa,pb],{yPercent:118,duration:.9,ease:'expo.out',stagger:.07},.45)
       .from('.hero h1,.qr-hero',{y:-120,duration:.8,stagger:.08,ease:'expo.out'},.6)
       .from(info.children,{autoAlpha:0,y:16,duration:.6,stagger:.08,ease:'power3.out'},.75);

    /* ---------- arrastrar ---------- */
    var ini0=null;
    hero.addEventListener('pointerdown',function(e){if(e.button)return;ini0={x:e.clientX,y0:scrollY,id:e.pointerId,v:0,ux:e.clientX,ut:e.timeStamp};arrastrado=false});
    addEventListener('pointermove',function(e){
      if(!ini0||e.pointerId!==ini0.id)return;var dx=e.clientX-ini0.x;
      if(!arrastrado&&Math.abs(dx)<8)return;
      if(!arrastrado){arrastrado=true;ini0.y0=scrollY;ini0.x=e.clientX;return}
      ini0.v=(e.clientX-ini0.ux)/Math.max(1,e.timeStamp-ini0.ut);ini0.ux=e.clientX;ini0.ut=e.timeStamp;
      var ancho=Math.min(innerWidth*.62,420);
      scrollTo(0,gsap.utils.clamp(arriba,arriba+alto*TRAMO,ini0.y0-dx/ancho*pasoPx()));
    });
    function suelta(){
      if(!ini0)return;var v=ini0.v;ini0=null;
      if(arrastrado){var q=(scrollY-arriba)/pasoPx()-gsap.utils.clamp(-1,1,v*.45);irA(gsap.utils.clamp(0,N-1,Math.round(q)));setTimeout(function(){arrastrado=false},60)}
    }
    addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);
    addEventListener('keydown',function(e){
      if(scrollY>arriba+alto*TRAMO+10)return;
      if(e.key==='ArrowRight'){irA(Math.min(N-1,indice+1))}if(e.key==='ArrowLeft'){irA(Math.max(0,indice-1))}
    });

    var oscuras=[$('#historia'),$('#visita'),$('footer')];
    function enOscuro(){
      cab.classList.toggle('corta',scrollY>arriba+escena.offsetHeight-innerHeight*.98);
      if(crece>.55&&scrollY<arriba+escena.offsetHeight-60)return true;
      return oscuras.some(function(s){var r=s.getBoundingClientRect();return r.top<44&&r.bottom>44});
    }
    addEventListener('scroll',function(){cab.classList.toggle('clara',enOscuro())},{passive:true});
  }

  function montaResto(){
    pintaVitrina();
    var salir=gsap.utils.toArray('.historia-texto>*');
    gsap.from(salir,{y:50,autoAlpha:0,duration:.9,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.historia-texto',start:'top 82%'}});

    /* la bollería cae sobre la balda */
    gsap.utils.toArray('.pieza').forEach(function(pz,i){
      var f=pz.querySelector('.pieza-foto'),e=pz.querySelector('.etiqueta');
      gsap.timeline({scrollTrigger:{trigger:pz,start:'top 74%'},delay:i%3*.12})
        .from(f,{autoAlpha:0,duration:.12},0)
        .from(f,{y:-innerHeight*.55,rotate:i%2?16:-14,duration:.55,ease:'power2.in'},0)
        .from(f,{scaleY:1,duration:.01})
        .to(f,{scaleY:.86,scaleX:1.07,duration:.09,ease:'power1.out'})
        .to(f,{scaleY:1,scaleX:1,duration:.7,ease:'elastic.out(1.1,.42)'})
        .from(e,{rotationX:-90,transformPerspective:700,duration:.6,ease:'back.out(1.8)'},'-=.62');
    });
    gsap.utils.toArray('.nueces img').forEach(function(n,i){
      gsap.fromTo(n,{y:-90-60*i,rotate:-70+40*i},{y:240+90*i,rotate:130+80*i,ease:'none',scrollTrigger:{trigger:'.vitrina',start:'top bottom',end:'bottom top',scrub:.8}});
    });

    /* el cartel se levanta sobre la mesa y sigue al ratón */
    var cartel=$('.cartel');
    gsap.timeline({scrollTrigger:{trigger:'#mesa',start:'top 72%'}})
      .from('.tablero',{scale:.6,autoAlpha:0,duration:.7,ease:'expo.out'})
      .from(cartel,{rotationX:-88,autoAlpha:0,duration:1,ease:'back.out(1.5)'},.15)
      .from('.m-latte',{x:-160,rotate:-14,autoAlpha:0,duration:.8,ease:'power3.out'},.35)
      .from('.m-croissant',{x:200,rotate:40,autoAlpha:0,duration:.9,ease:'power3.out'},.45);
    if(matchMedia('(hover:hover)').matches){
      var ry=gsap.quickTo('.cartel-cara','rotationY',{duration:.6,ease:'power3'}),rx=gsap.quickTo('.cartel-cara','rotationX',{duration:.6,ease:'power3'});
      $('#mesa').addEventListener('pointermove',function(e){var r=this.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*22);rx(-((e.clientY-r.top)/r.height-.5)*10)});
      $('#mesa').addEventListener('pointerleave',function(){ry(0);rx(0)});
    }
    gsap.from('.visita h2',{y:90,autoAlpha:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.visita h2',start:'top 84%'}});
    gsap.fromTo('.visita-cafe',{y:160,rotate:14},{y:0,rotate:-4,ease:'none',scrollTrigger:{trigger:'.visita',start:'top 80%',end:'bottom bottom',scrub:.8}});
  }
  if(!anima)pintaVitrina();
})();
