(function(){
  var root=document.documentElement;
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Modo oscuro ── */
  var toggle=document.getElementById('themeToggle'),meta=document.querySelector('meta[name="theme-color"]');
  function apply(t){
    root.setAttribute('data-theme',t);
    toggle.setAttribute('aria-label',t==='dark'?'Cambiar a modo claro':'Cambiar a modo oscuro');
    if(meta)meta.setAttribute('content',t==='dark'?'#11110f':'#f8f6f1');
  }
  apply(root.getAttribute('data-theme')||'light');
  toggle.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.classList.add('theme-anim');apply(next);
    try{localStorage.setItem('theme',next)}catch(e){}
    setTimeout(function(){root.classList.remove('theme-anim')},400);
  });

  /* ── Barra de navegación ── */
  var nav=document.getElementById('navbar');
  window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>10)},{passive:true});

  /* ── Menú móvil ── */
  var burger=document.getElementById('burger'),menu=document.getElementById('menu');
  function closeMenu(){menu.classList.remove('open');burger.classList.remove('open');burger.setAttribute('aria-expanded','false')}
  burger.addEventListener('click',function(){
    var o=menu.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)
  });
  menu.addEventListener('click',function(e){if(e.target.tagName==='A')closeMenu()});

  /* ── Filtros del portafolio ── */
  var pfs=document.querySelectorAll('.pf'),cards=document.querySelectorAll('.card');
  pfs.forEach(function(b){b.addEventListener('click',function(){
    pfs.forEach(function(x){x.classList.remove('active')});b.classList.add('active');
    var f=b.getAttribute('data-f');
    cards.forEach(function(c){
      var cats=(c.getAttribute('data-cat')||'').split(' ');
      c.classList.toggle('hidden',!(f==='all'||cats.indexOf(f)>-1));
    });
  })});

  /* ── Escaparate de proyectos ── */
  var slides=document.querySelectorAll('.slide'),dots=document.getElementById('dots'),stage=document.getElementById('stage'),cur=0,timer;
  slides.forEach(function(s,i){
    var d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Ver proyecto '+(i+1));
    d.addEventListener('click',function(){show(i);restart()});dots.appendChild(d);
  });
  function show(i){
    cur=(i+slides.length)%slides.length;
    slides.forEach(function(s,k){s.classList.toggle('on',k===cur)});
    Array.prototype.forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===cur)});
  }
  function restart(){
    clearInterval(timer);
    if(reduced)return;
    timer=setInterval(function(){show(cur+1)},4500);
  }
  stage.addEventListener('mouseenter',function(){clearInterval(timer)});
  stage.addEventListener('mouseleave',restart);
  stage.addEventListener('focusin',function(){clearInterval(timer)});
  show(0);restart();

  /* ── Aparición al hacer scroll y cifras animadas ── */
  var nums=document.querySelectorAll('.n');
  function count(el){
    var to=+el.getAttribute('data-n'),t0=null;
    function step(ts){
      if(!t0)t0=ts;
      var p=Math.min((ts-t0)/1300,1);
      el.textContent=Math.round(to*(1-Math.pow(1-p,3)));
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var rvs=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window&&!reduced){
    nums.forEach(function(n){n.textContent='0'});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting)return;
        e.target.classList.add('in');io.unobserve(e.target);
        e.target.querySelectorAll('.n').forEach(count);
      });
    },{threshold:.12});
    rvs.forEach(function(el){
      var i=Array.prototype.indexOf.call(el.parentNode.children,el);
      el.style.transitionDelay=((i%3)*80)+'ms';
      io.observe(el);
    });
  }else{
    rvs.forEach(function(el){el.classList.add('in')});
  }

  /* ── Formulario a WhatsApp ── */
  document.getElementById('mainContactForm').addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('nombre').value,
        emp=document.getElementById('empresa').value||'Particular',
        em=document.getElementById('email').value,
        m=document.getElementById('mensaje').value;
    var txt='Hola J.A.V. Dev Group! Mi nombre es '+n+' de la empresa '+emp+'. Mi correo es '+em+' y me gustaría consultar por: '+m;
    window.open('https://wa.me/573138932217?text='+encodeURIComponent(txt),'_blank','noopener');
  });

  document.getElementById('yr').textContent=new Date().getFullYear();
})();
