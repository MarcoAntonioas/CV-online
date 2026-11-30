(function(){
  var root=document.documentElement;
  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function load(k){try{return localStorage.getItem(k)}catch(e){return null}}

  // Color de acento
  var sw=document.querySelectorAll('#sw button');
  function setColor(c){
    root.style.setProperty('--accent',c);
    sw.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===c?'true':'false')});
  }
  sw.forEach(function(b){b.addEventListener('click',function(){setColor(b.dataset.c);store('cv-color',b.dataset.c)})});
  var sc=load('cv-color'); if(sc) setColor(sc);

  // Tema
  var modeBtn=document.getElementById('mode');
  var mq=window.matchMedia('(prefers-color-scheme: dark)');
  function isDark(){var t=root.getAttribute('data-theme');return t?t==='dark':mq.matches}
  function label(){modeBtn.textContent=isDark()?'Modo claro':'Modo oscuro'}
  modeBtn.addEventListener('click',function(){var n=isDark()?'light':'dark';root.setAttribute('data-theme',n);store('cv-theme',n);label()});
  var st=load('cv-theme'); if(st) root.setAttribute('data-theme',st);
  label();

  // Etapas del proyecto
  var steps=[
    ['Planificación','Participo en la planificación y el diseño de cada proyecto antes de empezar a construirlo.'],
    ['Maquetación','Armo interfaces atractivas y adaptables, con foco en la experiencia del usuario.'],
    ['Prueba','Pruebo cada proyecto y resuelvo los errores que aparecen.'],
    ['Mejora','Aplico buenas prácticas de programación y optimizo el rendimiento en entornos simples.']
  ];
  var tabs=document.querySelectorAll('#steps button'), panel=document.getElementById('panel');
  function show(i){
    tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i?'true':'false')});
    panel.innerHTML='<b></b><p style="margin:6px 0 0"></p>';
    panel.firstChild.textContent=steps[i][0];
    panel.lastChild.textContent=steps[i][1];
  }
  tabs.forEach(function(t,i){t.addEventListener('click',function(){show(i)})});
  show(0);

  // Tecnologías
  document.querySelectorAll('#tech button').forEach(function(b){
    b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')==='true'?'false':'true')});
  });
  // Habilidades blandas
  document.querySelectorAll('#chips button').forEach(function(b){
    b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true')});
  });

  // Copiar contacto
  var live=document.getElementById('live');
  function done(t){live.textContent='Copiado: '+t}
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.dataset.copy;
      function fallback(){
        try{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');document.body.removeChild(a);done(t)}
        catch(e){live.textContent='No se pudo copiar. Seleccioná el texto a mano.'}
      }
      try{navigator.clipboard.writeText(t).then(function(){done(t)},fallback)}catch(e){fallback()}
    });
  });

  // Sección activa en el menú
  var links=document.querySelectorAll('nav a');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}
      });
    },{rootMargin:'-40% 0px -55% 0px'});
    document.querySelectorAll('#inicio,section').forEach(function(s){io.observe(s)});
  }
})();
