/* Progressive enhancement: the résumé, all text and schematic fallback images work without JS. */
(() => {
  'use strict';
  const manifestPath = 'assets/portfolio/manifest.json';
  const dialog = document.getElementById('model-dialog');
  const frame = document.getElementById('viewer-frame');
  const title = document.getElementById('model-title');
  const localAsset = (path, extension) => typeof path === 'string' && /^assets\/portfolio\/[a-zA-Z0-9._/-]+$/.test(path) && !path.includes('..') && extension.test(path);
  let viewerModule;
  let prevFocus;
  function loadViewer() {
    if (customElements.get('model-viewer')) return Promise.resolve();
    if (!viewerModule) viewerModule = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js';
      let timeout = setTimeout(() => reject(new Error('3D viewer unavailable')), 15000);
      script.addEventListener('error', () => { clearTimeout(timeout); reject(new Error('3D viewer unavailable')); });
      customElements.whenDefined('model-viewer').then(() => { clearTimeout(timeout); resolve(); });
      document.head.append(script);
    });
    return viewerModule;
  }
  function showError(src) {
    const message = document.createElement('div'); message.className = 'viewer-status';
    message.append('The interactive viewer could not load. ');
    const fallback = document.createElement('a'); fallback.className = 'text-link'; fallback.href = src; fallback.textContent = 'Download the illustrative GLB';
    message.append(fallback); frame.replaceChildren(message);
  }
  async function showModel(data, trigger) {
    if (!dialog || !frame || !localAsset(data.src, /\.glb$/i)) return;
    prevFocus = trigger;
    title.textContent = data.label || 'Engineering model';
    const loading = document.createElement('div'); loading.className='viewer-status'; loading.textContent='Loading the interactive reconstruction…'; frame.replaceChildren(loading);
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else { dialog.setAttribute('open',''); }
    try {
      await loadViewer();
      if (!dialog.open) return;
      const viewer = document.createElement('model-viewer');
      viewer.setAttribute('src', data.src);
      viewer.setAttribute('alt', `${data.label || 'Engineering model'}, simplified illustrative reconstruction`);
      viewer.setAttribute('camera-controls', '');
      viewer.setAttribute('touch-action', 'pan-y');
      viewer.setAttribute('shadow-intensity','0.85');
      viewer.setAttribute('exposure','1');
      viewer.setAttribute('loading','eager');
      viewer.addEventListener('error', () => showError(data.src), {once:true});
      frame.replaceChildren(viewer);
    } catch(e) { if(dialog.open) showError(data.src); }
  }
  if (dialog) {
    dialog.querySelectorAll('.close-dialog').forEach(button=>button.addEventListener('click',()=>dialog.close()));
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { frame.replaceChildren(); if (prevFocus) prevFocus.focus(); });
  }
  function applyManifest(manifest) {
    if (!manifest || typeof manifest.cases !== 'object') return;
    document.querySelectorAll('[data-case]').forEach(figure=>{
      const entry=manifest.cases[figure.dataset.case]; if(!entry) return;
      const img=figure.querySelector('.case-poster');
      if (img && localAsset(entry.poster, /\.(png|webp|jpe?g)$/i) && !img.getAttribute('src').endsWith(entry.poster)) {
        const oldSrc=img.src;
        img.addEventListener('error',()=>{ img.src=oldSrc; },{once:true});
        img.src=entry.poster;
        if (entry.alt) img.alt = entry.alt;
      }
      const actions=figure.querySelector('.model-actions');
      if(actions && Array.isArray(entry.models)) {
        const valid=entry.models.filter(model=>localAsset(model.src,/\.glb$/i));
        valid.forEach(model=>{
          const button=document.createElement('button'); button.type='button';
          button.className='model-choice';
          if (localAsset(model.poster, /\.(png|webp|jpe?g)$/i)) {
            const thumb = document.createElement('img'); thumb.src=model.poster; thumb.alt=''; thumb.loading='lazy'; thumb.width=160;thumb.height=100;button.append(thumb);
          }
          const caption=document.createElement('span');caption.textContent=(model.label||'Model');
          const action=document.createElement('small');action.textContent='View in 3D ↗';caption.append(action);button.append(caption);
          button.addEventListener('click',()=>showModel(model,button)); actions.append(button);
        });
        if(valid.length) actions.hidden=false;
      }
    });
  }
  fetch(manifestPath,{cache:'no-cache'}).then(response=>response.ok?response.json():null).then(applyManifest).catch(()=>{});
})();
