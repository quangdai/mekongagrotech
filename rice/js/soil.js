let selectedSoil = getQueryParam('type', 'phen');

function renderSoilGrid() {
  const el = document.getElementById('soilGrid');
  if (!el) return;
  el.innerHTML = SOILS.map(s => `
    <div class="soil-card ${s.id === selectedSoil ? 'selected' : ''}" onclick="selectSoil('${s.id}')">
      <div class="soil-icon">${s.icon}</div>
      <div class="soil-name">${s.name}</div>
      <div class="soil-desc">${s.desc}</div>
    </div>`).join('');
  renderSoilDetail();
}

function selectSoil(id) {
  selectedSoil = id;
  const url = new URL(window.location.href);
  url.searchParams.set('type', id);
  history.replaceState(null, '', url);
  renderSoilGrid();
}

function renderSoilDetail() {
  const s = SOILS.find(x => x.id === selectedSoil);
  const el = document.getElementById('soilDetailPanel');
  if (!s || !el) return;

  el.innerHTML = `
    <div class="card border-t-4" style="border-top-color:${s.color}">
      <div class="text-base font-extrabold text-t1 mb-3">${s.icon} ${s.name}</div>

      <div class="text-[0.85rem] font-bold text-t2 mb-2.5">Tỷ Lệ NPK Khuyến Nghị</div>
      <div class="npk-bar">
        <div class="npk-label"><span style="color:#27AE60">N – Đạm</span><span>${s.reco.n} kg/ha</span></div>
        <div class="npk-track"><div class="npk-fill npk-n" style="width:${Math.round(s.reco.n / 180 * 100)}%"></div></div>
      </div>
      <div class="npk-bar">
        <div class="npk-label"><span style="color:#F59E0B">P – Lân</span><span>${s.reco.p} kg/ha</span></div>
        <div class="npk-track"><div class="npk-fill npk-p" style="width:${Math.round(s.reco.p / 180 * 100)}%"></div></div>
      </div>
      <div class="npk-bar mb-3.5">
        <div class="npk-label"><span style="color:#3B82F6">K – Kali</span><span>${s.reco.k} kg/ha</span></div>
        <div class="npk-track"><div class="npk-fill npk-k" style="width:${Math.round(s.reco.k / 180 * 100)}%"></div></div>
      </div>

      <div class="text-[0.85rem] font-bold text-t2 mb-2">💡 Khuyến Nghị Đặc Biệt</div>
      ${s.notes.map(n => `<div class="flex gap-2 py-[7px] border-b border-g1 text-[0.85rem] text-t2"><span>${n}</span></div>`).join('')}

      <div class="flex gap-2.5 mt-3.5">
        <div class="flex-1 bg-g1 rounded-[10px] p-3 text-center">
          <div class="text-[0.72rem] text-t3 mb-1">Năng suất dự kiến</div>
          <div class="text-base font-extrabold text-g7">${s.yield}</div>
        </div>
        <div class="flex-1 bg-y1 rounded-[10px] p-3 text-center">
          <div class="text-[0.72rem] text-t3 mb-1">Lưu ý</div>
          <div class="text-[0.78rem] font-bold text-y6">${s.special}</div>
        </div>
      </div>

      <a class="btn btn-primary mt-3.5" href="stages.html">Xem Phác Đồ 8 Giai Đoạn →</a>
    </div>`;
}

initLayout({ title: 'Phác Đồ Theo Đất', activeNav: 'soil' });
if (!SOILS.find(s => s.id === selectedSoil)) selectedSoil = 'phen';
renderSoilGrid();
