let comboFilter = parseInt(getQueryParam('stage', '0'), 10) || 0;

function renderComboFilter() {
  const el = document.getElementById('comboFilterRow');
  if (!el) return;
  const filters = [{ id: 0, label: 'Tất cả' }, ...STAGES.map(s => ({ id: s.id, label: `GĐ ${s.id}` }))];
  el.innerHTML = filters.map(f => `
    <span class="chip ${f.id === comboFilter ? 'selected' : ''}" onclick="setComboFilter(${f.id})">${f.label}</span>
  `).join('');
}

function setComboFilter(id) {
  comboFilter = id;
  const url = new URL(window.location.href);
  if (id === 0) url.searchParams.delete('stage');
  else url.searchParams.set('stage', id);
  history.replaceState(null, '', url);
  renderComboFilter();
  renderComboList();
}

function renderComboList() {
  const el = document.getElementById('comboListContainer');
  if (!el) return;
  const items = comboFilter === 0 ? COMBOS : COMBOS.filter(c => c.stage === comboFilter || c.stage === 0);
  el.innerHTML = items.map(c => `
    <div class="combo-card">
      <div class="flex justify-between items-start mb-1">
        <div>
          <div class="text-[0.72rem] text-g7 font-bold mb-0.5">${c.stageLabel}</div>
          <div class="combo-title">${c.name}</div>
        </div>
        ${c.badge ? `<span class="badge badge-green">${c.badge}</span>` : ''}
      </div>
      <div class="combo-subtitle">${c.effect}</div>
      <div class="combo-items">${c.items.map(i => `<span class="combo-item">${i}</span>`).join('')}</div>
      <div class="combo-footer">
        <div>
          <div class="combo-price">${c.price} đ</div>
          <div class="combo-ha">/ ${c.ha}</div>
        </div>
        <button class="btn btn-primary btn-sm !w-auto py-2.5 px-[18px]">Đặt Ngay</button>
      </div>
    </div>`).join('');
}

initLayout({ title: '📦 Combo Sản Phẩm', activeNav: 'calc', showBack: true, backHref: 'calc.html' });
renderComboFilter();
renderComboList();
