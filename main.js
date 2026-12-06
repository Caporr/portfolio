// ---------- menu a comparsa della nav (sotto 720px) ----------
(function navMenu(){
  const nav = document.querySelector('nav');
  const toggle = nav ? nav.querySelector('.nav-toggle') : null;
  if(!toggle) return;

  const setOpen = (open)=>{
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  };

  toggle.addEventListener('click', ()=> setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('.nav-links a').forEach(a=> a.addEventListener('click', ()=> setOpen(false)));
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', (e)=>{ if(!nav.contains(e.target)) setOpen(false); });
  window.matchMedia('(min-width:721px)').addEventListener('change', (e)=>{ if(e.matches) setOpen(false); });
})();

// ---------- popola email, copyright e social dai dati (dati-sito.js) ----------
(function renderSiteInfo(){
  if(typeof SITE === 'undefined') return;

  const emailEl = document.getElementById('footerEmail');
  if(emailEl){
    emailEl.href = `mailto:${SITE.email}`;
    emailEl.textContent = SITE.email;
  }

  const copyEl = document.getElementById('footerCopy');
  if(copyEl){
    const year = new Date().getFullYear();
    copyEl.textContent = `© ${year} ${SITE.copyrightName}, ${SITE.copyrightLocation}`;
  }

  const socialsEl = document.getElementById('footerSocials');
  if(socialsEl && Array.isArray(SITE.socials)){
    socialsEl.innerHTML = SITE.socials.map(s=>
      `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`
    ).join('');
  }
})();

// ---------- icone strumenti: cambiano il media nel riquadro (strumenti-data.js) ----------
(function renderTools(){
  const frame = document.getElementById('toolsFrame');
  const note = document.getElementById('toolsFrameNote');
  const iconsWrap = document.getElementById('toolsIcons');
  if(!frame || !iconsWrap || typeof TOOLS === 'undefined' || !TOOLS.length) return;

  const isVideoPath = (path)=> /\.(mp4|webm|mov)$/i.test(path || '');

  function showTool(tool){
    frame.querySelectorAll('img, video').forEach(el=>el.remove());
    if(note){
      note.textContent = tool.fallbackLabel || 'Immagine in arrivo';
      note.classList.remove('hidden');
    }
    if(!tool.media) return;

    const el = document.createElement(isVideoPath(tool.media) ? 'video' : 'img');
    el.src = tool.media;
    if(isVideoPath(tool.media)){
      el.muted = true; el.loop = true; el.playsInline = true; el.autoplay = true; el.preload = 'metadata';
      el.addEventListener('loadeddata', ()=>{ if(note) note.classList.add('hidden'); });
    } else {
      el.alt = tool.label;
      el.addEventListener('load', ()=>{ if(note) note.classList.add('hidden'); });
    }
    el.addEventListener('error', ()=> el.remove());
    frame.appendChild(el);
  }

  iconsWrap.innerHTML = TOOLS.map((t, i)=>
    `<button type="button" class="tool-icon${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="${t.label}" title="${t.label}">${t.short}</button>`
  ).join('');

  const buttons = iconsWrap.querySelectorAll('.tool-icon');
  buttons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      buttons.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      showTool(TOOLS[Number(btn.dataset.index)]);
    });
  });

  showTool(TOOLS[0]);
})();

// ---------- genera l'elenco progetti dai dati (progetti/progetti-data.js) ----------
(function renderWorkList(){
  const list = document.getElementById('workList');
  const countEl = document.getElementById('workCount');
  if(!list || typeof PROJECTS === 'undefined') return;

  const inProgress = PROJECTS.some(p => p.statusClass === 'progress');
  if(countEl){
    countEl.textContent = `${PROJECTS.length} · ${inProgress ? 'alcuni in corso' : 'tutti completati'}`;
  }

  const isVideo = (path)=> /\.(mp4|webm|mov)$/i.test(path || '');
  const mediaFill = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;';

  list.innerHTML = PROJECTS.map((p, i)=>{
    const idx = String(i + 1).padStart(2, '0');
    const media = isVideo(p.cardImage)
      ? `<video src="${p.cardImage}" class="work-card-video" muted loop playsinline preload="metadata"
               style="${mediaFill}"
               onloadeddata="this.nextElementSibling.style.display='none'"
               onerror="this.style.display='none'"></video>`
      : `<img src="${p.cardImage}" alt="${p.title}"
             style="${mediaFill}"
             onload="this.nextElementSibling.style.display='none'"
             onerror="this.style.display='none'">`;
    return `
    <div class="work-item">
      <a class="work-row" href="progetti/${p.slug}.html">
        <span class="idx mono">${idx}</span>
        <span class="work-title display">${p.title}</span>
        <span class="work-tags">${p.tags}</span>
        <span class="work-status ${p.statusClass}">${p.status}</span>
      </a>
      <div class="work-detail">
        <div class="work-detail-media" style="background:${p.fallbackGradient}">
          ${media}
          <span class="media-tag">${p.fallbackLabel}</span>
        </div>
        <div>
          <p class="work-detail-desc">${p.desc}</p>
          <a class="open-hint mono" href="progetti/${p.slug}.html">Apri il progetto →</a>
        </div>
      </div>
    </div>`;
  }).join('');
})();

const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

// ---------- scroll reveal ----------
const revealEls = document.querySelectorAll('[data-reveal]');
if(revealEls.length){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.15});
  revealEls.forEach(el=>io.observe(el));
}

// ---------- work item: espansione al passaggio del mouse / tocco (solo home) ----------
const workRows = document.querySelectorAll('.work-row');
workRows.forEach(row=>{
  const item = row.closest('.work-item');
  const cardVideo = item ? item.querySelector('.work-card-video') : null;

  row.addEventListener('mouseenter', ()=>{
    if(cardVideo) cardVideo.play().catch(()=>{});
  });
  row.addEventListener('mouseleave', ()=>{
    if(cardVideo){ cardVideo.pause(); cardVideo.currentTime = 0; }
  });

  if(isTouch && item){
    row.addEventListener('click', (e)=>{
      // primo tocco: mostra l'anteprima. Secondo tocco sulla stessa riga: segue il link.
      if(!item.classList.contains('active')){
        e.preventDefault();
        document.querySelectorAll('.work-item.active').forEach(el=>{
          el.classList.remove('active');
          const v = el.querySelector('.work-card-video');
          if(v){ v.pause(); v.currentTime = 0; }
        });
        item.classList.add('active');
        if(cardVideo) cardVideo.play().catch(()=>{});
      }
    });
  }
});

// ---------- copia email (footer) ----------
const mailLink = document.querySelector('.contact-big a[href^="mailto:"]');
if(mailLink){
  mailLink.addEventListener('click', (e)=>{
    if(navigator.clipboard){
      navigator.clipboard.writeText('caporalettimarco11@gmail.com');
    }
  });
}

// ---------- sezione metodo: step a scatto fisso ----------
const methodSteps = document.querySelectorAll('.method-step');
if(methodSteps.length){
  const methodVideo = document.getElementById('methodVideo');
  const methodNote = document.getElementById('methodFrameNote');

  // nasconde la nota placeholder solo se il video ha davvero una sorgente valida
  if(methodVideo){
    methodVideo.addEventListener('loadedmetadata', ()=>{
      if(methodNote) methodNote.classList.add('hidden');
    });
    methodVideo.addEventListener('error', ()=>{
      if(methodNote) methodNote.textContent = 'Animazione in arrivo';
    });
  }

  const setActiveStep = (step)=>{
    methodSteps.forEach(s=>s.classList.remove('active'));
    step.classList.add('active');
    if(methodVideo && methodVideo.readyState >= 1){
      const t = parseFloat(step.dataset.time || '0');
      methodVideo.currentTime = t;
      methodVideo.pause();
    }
  };

  const methodIo = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) setActiveStep(entry.target);
    });
  }, { threshold: 0.6 });

  methodSteps.forEach(step=>methodIo.observe(step));
}

// ---------- carosello stampe ----------
const printsTrack = document.getElementById('printsTrack');
if(printsTrack){
  const prevBtn = document.getElementById('printsPrev');
  const nextBtn = document.getElementById('printsNext');
  const cards = printsTrack.querySelectorAll('.print-card');

  const scrollAmount = ()=> (printsTrack.querySelector('.print-card')?.offsetWidth || 220) + 24;

  if(prevBtn){
    prevBtn.addEventListener('click', ()=>{
      printsTrack.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });
  }
  if(nextBtn){
    nextBtn.addEventListener('click', ()=>{
      printsTrack.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });
  }

  cards.forEach(card=>{
    card.addEventListener('click', ()=>{
      cards.forEach(c=>c.classList.remove('active'));
      card.classList.add('active');
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  });
}
