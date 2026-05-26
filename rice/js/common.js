const NAV_ITEMS = [
  { id: 'home', href: 'index.html', icon: '🏠', label: 'Trang chủ' },
  { id: 'stages', href: 'stages.html', icon: '🌾', label: 'Giai đoạn' },
  { id: 'soil', href: 'soil.html', icon: '🌍', label: 'Loại đất' },
  { id: 'calc', href: 'calc.html', icon: '💰', label: 'Lợi nhuận' },
  { id: 'dashboard', href: 'dashboard.html', icon: '📊', label: 'Đại lý' },
];

function initLayout({ title, activeNav, showBack = false, backHref = 'index.html' }) {
  const navTitle = document.getElementById('navTitle');
  if (navTitle) navTitle.textContent = title;

  const backBtn = document.getElementById('backBtn');
  if (backBtn) {
    if (showBack) {
      backBtn.href = backHref;
      backBtn.classList.remove('hidden');
    } else {
      backBtn.classList.add('hidden');
    }
  }

  renderBottomNav(activeNav);
  window.scrollTo(0, 0);
}

function renderBottomNav(activeNav) {
  const nav = document.getElementById('bottomNav');
  if (!nav) return;
  nav.innerHTML = NAV_ITEMS.map(item => `
    <a class="bnav-item ${item.id === activeNav ? 'active' : ''}" href="${item.href}">
      <span class="bi">${item.icon}</span><span>${item.label}</span>
    </a>
  `).join('');
}

function getQueryParam(name, fallback = null) {
  const val = new URLSearchParams(window.location.search).get(name);
  return val !== null ? val : fallback;
}

function fmt(n) {
  return Math.round(n).toLocaleString('vi-VN');
}

function stageUrl(id) {
  return `stage.html?id=${id}`;
}

function toggleTask(stageId, taskIdx) {
  const item = document.getElementById(`task-${stageId}-${taskIdx}`);
  const box = document.getElementById(`chkbox-${stageId}-${taskIdx}`);
  if (item && box) {
    item.classList.toggle('done');
    box.textContent = item.classList.contains('done') ? '✓' : '';
  }
}

function renderStageDetail(id) {
  const s = STAGES.find(x => x.id === id);
  if (!s) return;

  const pct = Math.round((id / 8) * 100);
  const tasks = s.tasks.map((t, i) => `
    <div class="checklist-item" id="task-${id}-${i}" onclick="toggleTask(${id},${i})">
      <div class="check-box" id="chkbox-${id}-${i}"></div>
      <span class="check-label">${t}</span>
    </div>`).join('');

  const products = s.products.length ? s.products.map(p => `
    <div class="product-card">
      <div class="flex justify-between items-start mb-1">
        <div class="product-name">${p.n}</div>
        ${p.badge ? `<span class="badge badge-green">${p.badge}</span>` : ''}
      </div>
      <div class="product-amount">📦 ${p.a}</div>
      <div class="product-use">${p.u}</div>
    </div>`).join('') : `<div class="alert">⛔ Không bón phân trong giai đoạn này. Tập trung quản lý nước và thu hoạch.</div>`;

  const diseases = s.diseases.map(d => `
    <div class="disease-card">
      <div class="disease-icon">${d.icon}</div>
      <div><div class="disease-name">${d.name}</div><div class="disease-tip">${d.tip}</div></div>
    </div>`).join('');

  const el = document.getElementById('stageDetailContent');
  if (!el) return;

  el.innerHTML = `
    <div class="stage-hero" style="background:${s.bg}">
      <div class="stage-rice-icon">${s.icon}</div>
      <div class="text-[0.8rem] opacity-70 tracking-wide">GIAI ĐOẠN ${s.id} / 8</div>
      <h2>${s.name}</h2>
      <div class="stage-days">⏱ ${s.days}</div>
      <div class="stage-progress">
        <div class="progress-bar flex-1"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span>${pct}%</span>
      </div>
      <div class="flex gap-1.5 overflow-x-auto py-1">
        ${STAGES.map(x => `<a href="${stageUrl(x.id)}" style="flex-shrink:0;width:32px;height:32px;border-radius:50%;background:${x.id === s.id ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.2)'};color:${x.id === s.id ? s.color : '#fff'};display:flex;align-items:center;justify-content:center;font-size:.9rem;cursor:pointer;font-weight:900;text-decoration:none">${x.id}</a>`).join('')}
      </div>
    </div>

    <div class="section">
      <div class="info-row">
        <div class="card-sm border-t-[3px]" style="border-top-color:${s.color}">
          <div class="info-label">🎯 Mục Tiêu</div>
          <div class="text-[0.9rem] font-bold text-t1 leading-snug">${s.goal.replace('\n', '<br>')}</div>
        </div>
        <div class="card-sm border-t-[3px] border-y5">
          <div class="info-label">💊 Loại Phân</div>
          <div class="text-[0.9rem] font-extrabold text-y6">${s.phase}</div>
        </div>
      </div>
    </div>

    <div class="section pt-1">
      <div class="section-title">🔬 Tình Trạng Cây Lúa</div>
      <div class="card">
        ${s.bio.map(b => `<div class="flex gap-2.5 py-2 border-b border-g1"><span class="text-g6 text-base">●</span><span class="text-[0.9rem] text-t2">${b}</span></div>`).join('')}
      </div>
    </div>

    <div class="divider"></div>

    <div class="section">
      <div class="section-title">🌿 Phân Bón Cần Dùng</div>
      <div class="bg-g1 rounded-[10px] py-2.5 px-3 mb-3 text-[0.82rem] text-g8">
        📍 Cách bón: <strong>${s.method}</strong>
      </div>
      ${products}
    </div>

    <div class="divider"></div>

    <div class="section">
      <div class="section-title">⚠️ Bệnh Cần Phòng</div>
      ${diseases}
    </div>

    <div class="divider"></div>

    <div class="section">
      <div class="section-title">✅ Việc Cần Làm Hôm Nay</div>
      <div class="card">${tasks}</div>
    </div>

    <div class="section">
      <div class="section-title">💡 Lưu Ý Kỹ Thuật</div>
      <div class="card">
        ${s.notes.map(n => `<div class="flex gap-2.5 py-2 border-b border-g1 text-[0.88rem] text-t2"><span>💡</span><span>${n}</span></div>`).join('')}
      </div>
    </div>

    <div class="section">
      <div class="section-title">📺 Video Hướng Dẫn</div>
      <div class="video-thumb" style="background:linear-gradient(135deg,${s.color},${s.color}88)">
        <span class="text-[4rem] absolute opacity-30">${s.icon}</span>
      </div>
      <div class="video-title">Hướng dẫn chăm sóc lúa giai đoạn ${s.name} — ${s.days}</div>
    </div>

    <div class="flex gap-2.5 p-4">
      ${s.id > 1 ? `<a class="btn btn-outline btn-sm flex-1" href="${stageUrl(s.id - 1)}">← Giai đoạn ${s.id - 1}</a>` : '<div class="flex-1"></div>'}
      ${s.id < 8 ? `<a class="btn btn-primary btn-sm flex-1" href="${stageUrl(s.id + 1)}">Giai đoạn ${s.id + 1} →</a>` : '<div class="flex-1"></div>'}
    </div>
  `;
}

function renderStagesList(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = STAGES.map(s => `
    <a href="${stageUrl(s.id)}" class="bg-white rounded-[14px] p-4 mb-2.5 flex items-center gap-3.5 shadow-card cursor-pointer border-l-[5px] no-underline" style="border-left-color:${s.color}">
      <div class="text-[2.2rem] shrink-0">${s.icon}</div>
      <div class="flex-1">
        <div class="text-[0.72rem] font-bold mb-0.5" style="color:${s.color}">GIAI ĐOẠN ${s.id} • ${s.days}</div>
        <div class="text-base font-extrabold text-t1 mb-0.5">${s.name}</div>
        <div class="text-[0.78rem] text-t3">${s.phase} • ${s.goal.replace('\n', ' — ')}</div>
      </div>
      <div class="text-xl text-t4">›</div>
    </a>`).join('');
}

function renderHomeTimeline(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = STAGES.map(s => `
    <a href="${stageUrl(s.id)}" class="tl-item ${s.id === 1 ? 'active' : ''}">
      <div class="tl-dot" style="background:${s.color}20;color:${s.color};font-size:1.5rem">${s.icon}</div>
      <div class="tl-label">${s.short}</div>
      <div class="tl-days">${s.days}</div>
    </a>`).join('');
}
