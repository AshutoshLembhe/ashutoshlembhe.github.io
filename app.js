(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const $ = (selector) => document.querySelector(selector);
  const escape = (text) => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const repoURL = (name) => `https://github.com/${encodeURIComponent(data.github)}/${encodeURIComponent(name)}`;
  const external = 'target="_blank" rel="noopener noreferrer"';
  const tags = (items) => `<div class="tag-list">${items.map(t => `<span>${escape(t)}</span>`).join('')}</div>`;
  let filter = 'all';
  let query = '';
  let opener = null;

  function renderProjects() {
    const projects = data.projects.filter(p => (filter === 'all' || p.category === filter) && `${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(query));
    $('#project-count').textContent = `${projects.length} ${projects.length === 1 ? 'project' : 'projects'}${filter === 'all' ? '' : ' in this collection'}`;
    $('#project-grid').innerHTML = projects.length ? projects.map(p => `<article class="project-card reveal"><div class="project-art art-${escape(p.category)}" aria-hidden="true"><span class="art-label">${escape(p.category === 'java' ? 'Application architecture' : p.category === 'hpc' ? 'Compute & performance' : 'Models & data')}</span>${p.art ? `<div class="art-nodes">${p.art.map(t=>`<span class="art-node">${escape(t)}</span>`).join('')}</div>` : `<span class="art-monogram">${escape(p.symbol)}</span>`}<span class="art-subtitle">${escape(p.tags.slice(0,2).join(' / '))}</span></div><div class="project-body"><span class="project-kicker">${escape(p.kicker)}</span><h3>${escape(p.title)}</h3><p>${escape(p.description)}</p>${tags(p.tags)}<div class="card-links"><button data-project="${escape(p.id)}" aria-label="Read case study: ${escape(p.title)}">Read case study</button>${p.repo ? `<a href="${repoURL(p.repo)}" ${external} aria-label="View ${escape(p.title)} on GitHub">Source code</a>` : `<span>${p.type==='course'?'Course project':p.category==='java'?'Coursework project':'Research study'}</span>`}</div></div></article>`).join('') : '<p class="empty-state">No projects match your search. Try another technology or select All work.</p>';
  }
  $('.filters').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    renderProjects();
  });
  $('#project-search').addEventListener('input', event => {query = event.target.value.trim().toLowerCase();renderProjects();});

  const dialog = $('#project-dialog');
  $('#project-grid').addEventListener('click', event => {
    const button = event.target.closest('[data-project]');
    if (!button) return;
    const project = data.projects.find(p => p.id === button.dataset.project);
    if (!project) return;
    opener = button;
    $('#dialog-category').textContent = project.kicker;
    $('#dialog-content').innerHTML = `<h2 id="dialog-title">${escape(project.title)}</h2><h3>The challenge</h3><p>${escape(project.problem)}</p><h3>What I worked on</h3><ul>${project.work.map(w=>`<li>${escape(w)}</li>`).join('')}</ul><h3>Outcome & scope</h3><p>${escape(project.outcome)}</p>${tags(project.tags)}${project.repo ? `<a class="button" href="${repoURL(project.repo)}" ${external}>View repository</a>` : ''}`;
    dialog.showModal();
    dialog.scrollTop = 0;
    $('.dialog-close').focus();
  });
  $('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {if (event.target === dialog) {const r = dialog.getBoundingClientRect();if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();}});
  dialog.addEventListener('close', () => opener?.focus());

  $('#skills-grid').innerHTML = data.skills.map(group => `<article class="skill-group"><h3>${escape(group.title)}</h3><p>${group.items.map(escape).join('<br>')}</p></article>`).join('');
  $('#publications-list').innerHTML = data.publications.map(p=>`<a class="publication-link" href="https://scholar.google.com/citations?view_op=view_citation&amp;hl=en&amp;user=Ch_cq8gAAAAJ&amp;citation_for_view=Ch_cq8gAAAAJ:${encodeURIComponent(p.citation)}" ${external}><span class="publication-year">${escape(p.year)}</span><div><h3>${escape(p.title)}</h3><p>${escape(p.venue)}</p></div><span class="publication-action">View publication</span></a>`).join('');

  const focusData = {
    java:['BACKEND','JAVA','Spring Boot','REST APIs','Kafka','SQL','APIs, event-driven services and secure application architecture.'],
    ai:['RETRIEVAL','AI','Local models','Embeddings','Llama 3','ChromaDB','Retrieval pipelines, model evaluation and local language models.'],
    hpc:['PARALLEL','HPC','Systems research','MPI','GPU memory','Slurm','Measured CPU scaling and analytical GPU capacity planning.']
  };
  $('.focus-tabs').addEventListener('click', event=>{
    const button = event.target.closest('[data-focus]');if(!button)return;
    document.querySelectorAll('[data-focus]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    const values=focusData[button.dataset.focus];
    ['chip-subtitle','chip-title','chip-bottom','sat-a','sat-b','sat-c','focus-caption'].forEach((id,i)=>{$('#'+id).textContent=values[i];});
  });

  const themeButton = $('.theme-toggle');
  function setTheme(theme) {document.documentElement.dataset.theme=theme;themeButton.setAttribute('aria-label',`Switch to ${theme==='dark'?'light':'dark'} theme`);}
  try {const saved=localStorage.getItem('portfolio-theme');if(saved==='light'||saved==='dark')setTheme(saved);} catch {}
  themeButton.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(theme);try{localStorage.setItem('portfolio-theme',theme);}catch{}});
  const menu=$('.menu-toggle');
  function closeMenu(){menu.setAttribute('aria-expanded','false');$('#navigation').classList.remove('is-open');}
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));$('#navigation').classList.toggle('is-open',open);});
  $('#navigation').addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});

  $('#copy-email').addEventListener('click',async()=>{
    try {await navigator.clipboard.writeText(data.email);$('#copy-status').textContent='Email address copied.';}
    catch {$('#copy-status').textContent=`Copy this address: ${data.email}`;}
  });

  const loadButton=$('#load-repos');
  loadButton.addEventListener('click',async()=>{
    loadButton.disabled=true;loadButton.textContent='Loading…';$('#github-status').textContent='Fetching public repositories from GitHub…';
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),12000);
    try {
      const repos=[];
      for(let page=1;page<=10;page++){
        const response=await fetch(`https://api.github.com/users/${encodeURIComponent(data.github)}/repos?sort=updated&per_page=100&page=${page}`,{signal:controller.signal,headers:{Accept:'application/vnd.github+json'}});
        if(!response.ok)throw new Error('GitHub unavailable');
        const batch=await response.json();if(!Array.isArray(batch))throw new Error('Unexpected response');repos.push(...batch);if(batch.length<100)break;
      }
      const selected=new Set(data.projects.map(p=>p.repo).filter(Boolean));
      const extra=repos.filter(r=>!r.fork&&!r.archived&&!selected.has(r.name)&&r.name!==data.github&&r.name.toLowerCase()!==`${data.github.toLowerCase()}.github.io`);
      $('#github-repos').innerHTML=extra.map(r=>`<a class="repo-link" href="${repoURL(r.name)}" ${external}><strong>${escape(r.name.replace(/[-_]/g,' '))}</strong><span>${escape(r.language||'Repository')}${r.description ? ' · '+escape(r.description) : ''}</span></a>`).join('');
      $('#github-status').textContent=extra.length ? `${extra.length} more public repositories loaded. Featured projects appear above.` : 'Your featured projects cover the available public repositories.';
      loadButton.textContent='Refresh repositories';
    }catch{ $('#github-status').innerHTML=`GitHub is temporarily unavailable or its request limit was reached. <a class="text-link" href="https://github.com/${encodeURIComponent(data.github)}?tab=repositories" ${external}>Browse repositories on GitHub</a>`;loadButton.textContent='Try again'; }
    finally{clearTimeout(timeout);loadButton.disabled=false;}
  });

  if('IntersectionObserver' in window){
    const links=[...document.querySelectorAll('#navigation a')];
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)links.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id));}},{rootMargin:'-15% 0px -65% 0px',threshold:0});
    links.forEach(link=>{const section=$(link.hash);if(section)observer.observe(section);});
  }
  renderProjects();
})();
