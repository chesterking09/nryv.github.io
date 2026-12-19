let perfumes = [];

async function loadPerfumes() {
  const res = await fetch('perfumes.json');
  perfumes = await res.json();
  renderGrid(perfumes);
}

function renderGrid(list) {
  const grid = document.getElementById('perfume-grid');
  grid.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h2>${p.name}</h2>
      <div class="conc">${p.concentration}</div>
      <p>${p.description}</p>
    `;
    card.onclick = () => openModal(p);
    grid.appendChild(card);
  });
}

function openModal(p) {
  const accordsHtml = p.accords.map(a =>
    `<div class="accord-bar" style="width:${a.strength}%; background:${a.color};">${a.name}</div>`
  ).join('');

  document.getElementById('modal-body').innerHTML = `
    <h2>${p.name}</h2>
    <div class="conc">${p.concentration}</div>
    <p style="margin: 0.8rem 0;">${p.description}</p>
    <h3>Main Accords</h3>
    ${accordsHtml}
    <div class="notes-section">
      <h3>Top Notes</h3><p>${p.notes.top.join(', ')}</p>
      <h3>Heart Notes</h3><p>${p.notes.heart.join(', ')}</p>
      <h3>Base Notes</h3><p>${p.notes.base.join(', ')}</p>
    </div>
    <div class="specs">
      <div><strong>Longevity:</strong><br>${p.longevity}</div>
      <div><strong>Sillage:</strong><br>${p.sillage}</div>
      <div><strong>Best For:</strong><br>${p.bestFor}</div>
    </div>
  `;
  document.getElementById('modal').classList.remove('hidden');
}

document.getElementById('close-modal').onclick = () =>
  document.getElementById('modal').classList.add('hidden');

document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  const filtered = perfumes.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.notes.top.join(' ').toLowerCase().includes(q) ||
    p.notes.heart.join(' ').toLowerCase().includes(q) ||
    p.notes.base.join(' ').toLowerCase().includes(q)
  );
  renderGrid(filtered);
});

loadPerfumes();
