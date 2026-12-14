(() => {
  const grid = document.querySelector('#skill-grid');
  const search = document.querySelector('#search');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty');
  const buttons = [...document.querySelectorAll('.filter')];
  let active = 'all';
  const art = skill => {
    if (skill.visual === 'ascii') return '<div class="glyph">·:-=+*#%@<br>░▒▓██▓▒░<br>@#*+=-:.</div>';
    if (skill.visual === 'circle') return `<div class="circle">${skill.art || 'FRAME<br>STUDIO'}</div>`;
    if (skill.visual === 'pill') return `<div class="pill">${skill.art}</div>`;
    if (skill.visual === 'matrix') return `<div class="matrix">${Array.from({length:35},(_,i)=>`<i style="--o:${.18+(i*17%72)/100}"></i>`).join('')}</div>`;
    return '<div class="bars"><i></i><i></i><i></i></div>';
  };
  const card = skill => `<article class="skill-card" data-category="${skill.category}">
    <div class="cover" style="--cover:${skill.color};--cover-ink:${skill.ink}">
      <span class="cover-index">${skill.number} / ${skill.category.toUpperCase()}</span><span class="cover-type">AGENT SKILL</span>
      <div class="cover-art">${art(skill)}</div>
    </div>
    <div class="card-body"><div class="card-meta"><span>${skill.status}</span><span>PUBLIC</span></div>
      <h3>${skill.title}</h3><p>${skill.description}</p><div class="tags">${skill.tags.map(tag=>`<span>${tag}</span>`).join('')}</div>
      <div class="card-links"><a href="https://github.com/sushuqiong/${skill.repo}">GitHub 仓库 ↗</a><a href="https://sushuqiong.github.io/${skill.repo}/">查看展示页 →</a></div>
    </div></article>`;
  function render() {
    const query = search.value.trim().toLowerCase();
    const results = window.SKILLS.filter(skill => (active === 'all' || skill.category === active) && (!query || [skill.title,skill.repo,skill.description,...skill.tags].join(' ').toLowerCase().includes(query)));
    grid.innerHTML = results.map(card).join('');
    count.textContent = results.length === 13 && !query && active === 'all' ? '显示全部 13 个 Skills' : `找到 ${results.length} 个匹配的 Skills`;
    empty.hidden = results.length !== 0;
    grid.hidden = results.length === 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    active = button.dataset.filter;
    buttons.forEach(item => { const selected = item === button; item.classList.toggle('active',selected); item.setAttribute('aria-pressed',String(selected)); });
    render();
  }));
  search.addEventListener('input',render);
  document.querySelector('#reset').addEventListener('click',() => { search.value=''; active='all'; buttons[0].click(); search.focus(); });
  document.addEventListener('keydown',event => { if (event.key === '/' && document.activeElement !== search) { event.preventDefault(); search.focus(); } if (event.key === 'Escape' && document.activeElement === search) { search.value=''; render(); search.blur(); } });
  render();
})();
