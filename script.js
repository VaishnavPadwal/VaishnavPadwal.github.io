// ===== AI Softwares — shared behavior =====

document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  initNodeCanvas();
  initTerminal();
  initAccordion();
  initContactForm();
  initChipFilter();
});

/* Mobile nav toggle */
function initNavToggle(){
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if(!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
  }));
}

/* Animated neural node network behind the hero */
function initNodeCanvas(){
  const canvas = document.getElementById('node-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w, h, nodes;
  const COUNT = 46;

  function resize(){
    const rect = canvas.getBoundingClientRect();
    w = canvas.width = rect.width;
    h = canvas.height = rect.height;
  }

  function makeNodes(){
    nodes = Array.from({length: COUNT}, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 1
    }));
  }

  function step(){
    ctx.clearRect(0, 0, w, h);
    for(const n of nodes){
      n.x += n.vx; n.y += n.vy;
      if(n.x < 0 || n.x > w) n.vx *= -1;
      if(n.y < 0 || n.y > h) n.vy *= -1;
    }
    for(let i = 0; i < nodes.length; i++){
      for(let j = i + 1; j < nodes.length; j++){
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < 150){
          ctx.strokeStyle = `rgba(124,108,240,${(1 - dist/150) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    for(const n of nodes){
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(25,224,196,0.85)';
      ctx.fill();
    }
    if(!reduceMotion) requestAnimationFrame(step);
  }

  resize();
  makeNodes();
  step();
  window.addEventListener('resize', () => { resize(); makeNodes(); if(reduceMotion) step(); });
}

/* Typed terminal effect on the home hero */
function initTerminal(){
  const el = document.getElementById('terminal-output');
  if(!el) return;

  const script = [
    { type: 'cmd', text: 'aisoftwares deploy --project client-app' },
    { type: 'out', text: 'Resolving stack ...................... done' },
    { type: 'out', text: 'Provisioning cloud infrastructure .... done' },
    { type: 'out', text: 'Running AI model checks .............. passed' },
    { type: 'out', text: 'Build artifacts ....................... 3' },
    { type: 'ok',  text: 'Deployed in 41s → status: live' },
    { type: 'cmd', text: 'aisoftwares team --available' },
    { type: 'out', text: '12 engineers online · avg reply 18m' },
  ];

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(reduceMotion){
    el.innerHTML = script.map(lineHTML).join('');
    return;
  }

  let i = 0;
  function typeLine(){
    if(i >= script.length){
      const cursor = document.createElement('span');
      cursor.className = 'cursor';
      el.appendChild(cursor);
      return;
    }
    const item = script[i];
    const div = document.createElement('div');
    div.className = 'line';
    el.appendChild(div);

    if(item.type === 'cmd'){
      const prompt = document.createElement('span');
      prompt.className = 'prompt';
      prompt.textContent = '$ ';
      div.appendChild(prompt);
      let c = 0;
      const speed = 26;
      const typer = setInterval(() => {
        div.appendChild(document.createTextNode(item.text[c]));
        c++;
        if(c >= item.text.length){
          clearInterval(typer);
          i++;
          setTimeout(typeLine, 260);
        }
      }, speed);
    } else {
      div.classList.add('out');
      if(item.type === 'ok') div.style.color = 'var(--teal)';
      div.textContent = item.text;
      i++;
      setTimeout(typeLine, 220);
    }
  }
  typeLine();
}

/* FAQ accordion (used on Help page) */
function initAccordion(){
  const items = document.querySelectorAll('.acc-item');
  if(!items.length) return;
  items.forEach(item => {
    const trigger = item.querySelector('.acc-trigger');
    const panel = item.querySelector('.acc-panel');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.acc-panel').style.maxHeight = null;
        other.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
      });
      if(!isOpen){
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* Help page category chip filter */
function initChipFilter(){
  const chips = document.querySelectorAll('.chip[data-filter]');
  if(!chips.length) return;
  const items = document.querySelectorAll('.acc-item[data-cat]');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;
      items.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.style.display = match ? '' : 'none';
      });
    });
  });
}

/* Contact form — client-side demo submission */
function initContactForm(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  const success = document.getElementById('form-success');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }
    success.classList.add('show');
    form.reset();
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function lineHTML(item){
  if(item.type === 'cmd') return `<div class="line"><span class="prompt">$ </span>${item.text}</div>`;
  const color = item.type === 'ok' ? ' style="color:var(--teal)"' : '';
  return `<div class="line out"${color}>${item.text}</div>`;
}
