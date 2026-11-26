// AR Anatomy Viewer — single-page shell with hash routing, per-model SEO,
// a lightweight onboarding tour, and a local AI guide stub.

const SITE = {
  base: 'https://dnzengou.github.io/ar-model-viewer-su/',
  name: 'AR Anatomy Viewer',
};

const MODELS = {
  skull: {
    title: 'Human Skull',
    region: 'Cranium',
    anatomy: 'Skull',
    src: './assets/models/Skull.glb',
    iosSrc: './assets/models/Skull.usdc',
    thumb: './assets/img/Skull.png',
    description: 'The cranial bones protecting the brain and shaping the face.',
    facts: [
      '22 bones (8 cranial, 14 facial)',
      'Fused at sutures by adulthood',
      'Protects the brain, eyes, and inner ear',
    ],
    license: 'CC BY 4.0',
    source: 'Sketchfab (community-contributed)',
  },
  'skull-full': {
    title: 'Full Skull (with mandible)',
    region: 'Cranium',
    anatomy: 'Skull with mandible',
    src: './assets/models/Skull_full.glb',
    iosSrc: './assets/models/Skull_full.usdc',
    thumb: './assets/img/Skull_full.png',
    description: 'The complete skull including the mandible — useful for studying occlusion and craniofacial anatomy.',
    facts: [
      'Includes mandible (lower jaw)',
      'Shows temporomandibular joint (TMJ)',
      'Reference for orthodontic planning',
    ],
    license: 'CC BY 4.0',
    source: 'Sketchfab (community-contributed)',
  },
  jaw: {
    title: 'Mandible (Jaw)',
    region: 'Mandible',
    anatomy: 'Mandible',
    src: './assets/models/Jaw.glb',
    iosSrc: './assets/models/Jaw.usdc',
    thumb: './assets/img/Jaw.png',
    description: 'The mandible — the only movable bone of the skull — holds the lower teeth.',
    facts: [
      'Largest and strongest facial bone',
      'Articulates at the TMJ',
      'Carries 16 permanent lower teeth',
    ],
    license: 'CC BY 4.0',
    source: 'Sketchfab (community-contributed)',
  },
  'lower-teeth': {
    title: 'Lower Teeth',
    region: 'Dentition',
    anatomy: 'Lower dental arch',
    src: './assets/models/Lower_teeth.glb',
    iosSrc: './assets/models/Lower_teeth.usdc',
    thumb: './assets/img/Lower_teeth.png',
    description: 'The lower dental arch — incisors, canines, premolars, and molars.',
    facts: [
      '16 permanent teeth in the adult lower arch',
      'Used for teaching occlusion and hygiene',
      'Great for dental-education AR demos',
    ],
    license: 'CC BY 4.0',
    source: 'Sketchfab (community-contributed)',
  },
  vertebrae: {
    title: 'Vertebrae',
    region: 'Spine',
    anatomy: 'Vertebral column',
    src: './assets/models/Vertebrae.glb',
    iosSrc: './assets/models/Vertebrae.usdc',
    thumb: './assets/img/Vertebrae.png',
    description: 'Vertebrae from the spinal column — the central axis of the skeleton.',
    facts: [
      '33 vertebrae in total (adult)',
      'Cervical, thoracic, lumbar, sacral, coccygeal',
      'Houses and protects the spinal cord',
    ],
    license: 'CC BY 4.0',
    source: 'Sketchfab (community-contributed)',
  },
};

const DEFAULT_SLUG = 'skull';

// ---------- Router ----------

function currentSlug() {
  const h = (location.hash || '').replace(/^#\/?/, '');
  return MODELS[h] ? h : DEFAULT_SLUG;
}

function go(slug) {
  if (!MODELS[slug]) slug = DEFAULT_SLUG;
  if (location.hash !== `#/${slug}`) {
    history.pushState({}, '', `#/${slug}`);
  }
  render(slug);
}

// ---------- Rendering ----------

const mv = document.getElementById('mv');
const titleEl = document.getElementById('model-title');
const descEl = document.getElementById('model-desc');
const factsEl = document.getElementById('model-facts');
const slidesEl = document.getElementById('slides');
const ldModelEl = document.getElementById('ld-model');

function render(slug) {
  const m = MODELS[slug];

  mv.setAttribute('src', m.src);
  mv.setAttribute('ios-src', m.iosSrc);
  mv.setAttribute('alt', `A 3D model of a ${m.anatomy.toLowerCase()}`);

  titleEl.textContent = m.title;
  descEl.textContent = m.description;
  factsEl.innerHTML = m.facts.map(f => `<li>${f}</li>`).join('');

  document.title = `${m.title} — ${SITE.name}`;
  setMeta('description', m.description);
  setMeta('og:title', `${m.title} — ${SITE.name}`, 'property');
  setMeta('og:description', m.description, 'property');
  setMeta('og:image', m.thumb, 'property');
  setMeta('og:url', `${SITE.base}#/${slug}`, 'property');
  setCanonical(`${SITE.base}#/${slug}`);

  ldModelEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': '3DModel',
        name: m.title,
        description: m.description,
        encodingFormat: 'model/gltf-binary',
        contentUrl: new URL(m.src, SITE.base).href,
        thumbnailUrl: new URL(m.thumb, SITE.base).href,
        license: 'https://creativecommons.org/licenses/by/4.0/',
      },
      {
        '@type': 'AnatomicalStructure',
        name: m.anatomy,
        bodyLocation: m.region,
      },
      {
        '@type': 'LearningResource',
        name: `${m.title} — AR study model`,
        educationalLevel: 'Higher education, Vocational',
        learningResourceType: '3D model',
        inLanguage: 'en',
        isAccessibleForFree: true,
      },
    ],
  });

  for (const b of slidesEl.querySelectorAll('button')) {
    b.setAttribute('aria-selected', b.dataset.slug === slug ? 'true' : 'false');
  }
}

function setMeta(name, value, kind = 'name') {
  let el = document.head.querySelector(`meta[${kind}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(kind, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}
function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function buildSlides() {
  slidesEl.innerHTML = Object.entries(MODELS).map(([slug, m]) => `
    <button class="slide" role="tab" data-slug="${slug}"
      style="background-image:url('${m.thumb}')"
      aria-label="${m.title}" title="${m.title}">
      <span class="slide-label">${m.title}</span>
    </button>
  `).join('');
  slidesEl.addEventListener('click', e => {
    const b = e.target.closest('button[data-slug]');
    if (b) go(b.dataset.slug);
  });
}

// ---------- Onboarding tour ----------

const TOUR = [
  { title: 'Rotate & pan', body: 'Drag to rotate. Right-click or two-finger drag to pan. Scroll or pinch to zoom.' },
  { title: 'View in AR', body: 'On a phone, tap "View in AR" to place the model in your space.' },
  { title: 'Ask the guide', body: 'Tap "Ask the guide" for a quick primer on any selected model.' },
];

function initTour() {
  const tour = document.getElementById('tour');
  const title = document.getElementById('tour-title');
  const body = document.getElementById('tour-body');
  const next = document.getElementById('tour-next');
  const skip = document.getElementById('tour-skip');
  let i = 0;

  const show = () => {
    const step = TOUR[i];
    title.textContent = `${i + 1}. ${step.title}`;
    body.textContent = step.body;
    next.textContent = i === TOUR.length - 1 ? 'Got it' : 'Next';
    tour.hidden = false;
  };
  const done = () => {
    tour.hidden = true;
    try { localStorage.setItem('mv-tour-done', '1'); } catch {}
  };

  next.addEventListener('click', () => {
    if (i < TOUR.length - 1) { i++; show(); } else done();
  });
  skip.addEventListener('click', done);

  document.getElementById('help-btn').addEventListener('click', () => { i = 0; show(); });

  let seen = false;
  try { seen = localStorage.getItem('mv-tour-done') === '1'; } catch {}
  if (!seen) show();
}

// ---------- Local AI guide (offline keyword stub) ----------

const AI_SUGGEST = [
  'What am I looking at?',
  'Key features?',
  'Clinical relevance?',
  'How accurate is this model?',
];

function answerFor(slug, q) {
  const m = MODELS[slug];
  const t = q.toLowerCase().trim();
  if (!t) return 'Ask me anything about the current model.';
  if (/looking at|what is|describe/.test(t)) return `${m.description} Region: ${m.region}.`;
  if (/feature|fact|key|important/.test(t)) return `Key facts: ${m.facts.join('; ')}.`;
  if (/clinic|relevan|used|why/.test(t)) return clinicalNote(slug);
  if (/accura|source|where.*from|licence|license|credit/.test(t)) {
    return `Source: ${m.source}. License: ${m.license}. Treat as educational reference, not diagnostic data.`;
  }
  if (/ar|augmented|phone/.test(t)) return 'Tap "View in AR" on a compatible phone (Android / iOS 12+).';
  return `I don't have that answer locally. For ${m.title}: ${m.facts[0]}.`;
}

function clinicalNote(slug) {
  switch (slug) {
    case 'skull': return 'Used in neuroanatomy, trauma assessment, and surgical planning references.';
    case 'skull-full': return 'Useful for occlusion, orthognathic surgery planning, and TMJ study.';
    case 'jaw': return 'Relevant to mandibular fractures, orthodontic alignment, and TMJ disorders.';
    case 'lower-teeth': return 'Reference for periodontal mapping, hygiene instruction, and prosthodontics.';
    case 'vertebrae': return 'Used in spine biomechanics, posture assessment, and surgical approach study.';
    default: return 'Educational reference only.';
  }
}

function initAI() {
  const panel = document.getElementById('ai-panel');
  const openBtn = document.getElementById('ai-btn');
  const closeBtn = document.getElementById('ai-close');
  const form = document.getElementById('ai-form');
  const input = document.getElementById('ai-input');
  const log = document.getElementById('ai-log');
  const suggest = document.getElementById('ai-suggest');

  const open = () => {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    input.focus();
  };
  const close = () => {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
  };

  openBtn.addEventListener('click', () => (panel.classList.contains('open') ? close() : open()));
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  suggest.innerHTML = AI_SUGGEST.map(s => `<button type="button" class="chip">${s}</button>`).join('');
  suggest.addEventListener('click', e => {
    const b = e.target.closest('button.chip');
    if (b) { input.value = b.textContent; form.requestSubmit(); }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    const a = answerFor(currentSlug(), q);
    log.insertAdjacentHTML('beforeend', `
      <div class="msg user"><span>${escapeHTML(q)}</span></div>
      <div class="msg bot"><span>${escapeHTML(a)}</span></div>
    `);
    log.scrollTop = log.scrollHeight;
    input.value = '';
  });
}

function escapeHTML(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------- Boot ----------

buildSlides();
render(currentSlug());
initTour();
initAI();
window.addEventListener('hashchange', () => render(currentSlug()));

mv.addEventListener('error', () => {
  descEl.textContent = 'Could not load this model. Check your connection and try another from the picker below.';
});
