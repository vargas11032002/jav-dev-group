(function(){
  var root=document.documentElement;
  root.classList.add('js');
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Tema ── */
  var toggle=document.getElementById('themeToggle'),meta=document.querySelector('meta[name="theme-color"]');
  function apply(t){
    root.setAttribute('data-theme',t);
    if(toggle)toggle.setAttribute('aria-label',t==='dark'?'Cambiar a modo claro':'Cambiar a modo oscuro');
    if(meta)meta.setAttribute('content',t==='dark'?'#101010':'#f8f6f1');
  }
  var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
  apply(saved||root.getAttribute('data-theme')||'light');
  if(toggle)toggle.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
    apply(next);
    try{localStorage.setItem('theme',next)}catch(e){}
  });

  /* ── Nav scrolled ── */
  var nav=document.getElementById('navbar');
  if(nav){
    var onScroll=function(){nav.classList.toggle('scrolled',window.scrollY>10)};
    onScroll();
    window.addEventListener('scroll',onScroll,{passive:true});
  }

  /* ── Menú móvil ── */
  var burger=document.getElementById('burger'),menu=document.getElementById('mobileMenu');
  function closeMenu(){
    if(!menu)return;
    menu.classList.remove('open');
    if(burger){burger.classList.remove('open');burger.setAttribute('aria-expanded','false')}
  }
  if(burger&&menu){
    burger.addEventListener('click',function(){
      var o=menu.classList.toggle('open');
      burger.classList.toggle('open',o);
      burger.setAttribute('aria-expanded',o);
    });
    menu.addEventListener('click',function(e){if(e.target.tagName==='A')closeMenu()});
  }

  /* ── Reveal + contadores ── */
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
        e.target.classList.add('in');
        io.unobserve(e.target);
        e.target.querySelectorAll('.n').forEach(count);
      });
    },{threshold:.12});
    rvs.forEach(function(el){io.observe(el)});
  }else{
    rvs.forEach(function(el){el.classList.add('in')});
  }

  /* ── Formulario a WhatsApp ── */
  var form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var n=document.getElementById('nombre').value,
          emp=document.getElementById('empresa').value||'Particular',
          wa=document.getElementById('whatsapp').value,
          svc=document.getElementById('servicio').value,
          m=document.getElementById('mensaje').value;
      var txt='Hola J.A.V. Dev Group! Soy '+n+' de '+emp+'. Me interesa: '+svc+'. Mi WhatsApp: '+wa+'. Detalle: '+m;
      window.open('https://wa.me/573138932217?text='+encodeURIComponent(txt),'_blank','noopener');
    });
  }

  /* ── Privacidad ── */
  var priv=document.getElementById('privacidad');
  document.querySelectorAll('[data-privacy]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      if(priv&&priv.showModal)priv.showModal();
      else if(priv)priv.setAttribute('open','');
    });
  });

  /* ── Año footer ── */
  var yr=document.getElementById('yr');
  if(yr)yr.textContent=new Date().getFullYear();
})();
