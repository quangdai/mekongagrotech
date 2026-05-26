function renderDashboard() {
  const dist = [
    { stage: 1, count: 8, color: STAGES[0].color }, { stage: 2, count: 15, color: STAGES[1].color },
    { stage: 3, count: 32, color: STAGES[2].color }, { stage: 4, count: 28, color: STAGES[3].color },
    { stage: 5, count: 20, color: STAGES[4].color }, { stage: 6, count: 14, color: STAGES[5].color },
    { stage: 7, count: 8, color: STAGES[6].color }, { stage: 8, count: 3, color: STAGES[7].color }
  ];
  const max = Math.max(...dist.map(d => d.count));
  const stageDistCard = document.getElementById('stageDistCard');
  if (stageDistCard) {
    stageDistCard.innerHTML = dist.map(d => `
      <div class="flex items-center gap-2.5 mb-2">
        <a href="${stageUrl(d.stage)}" class="w-11 text-[0.75rem] font-bold shrink-0 no-underline" style="color:${d.color}">GĐ ${d.stage}</a>
        <div class="flex-1 bg-g1 rounded-lg h-[22px] overflow-hidden">
          <div style="width:${Math.round(d.count / max * 100)}%;height:100%;background:${d.color};border-radius:8px;display:flex;align-items:center;padding-left:8px">
            <span style="font-size:.7rem;font-weight:700;color:#fff">${d.count}</span>
          </div>
        </div>
        <div class="w-[30px] text-[0.75rem] text-t3 shrink-0">${d.count}</div>
      </div>`).join('');
  }

  const alertFarmerCard = document.getElementById('alertFarmerCard');
  if (alertFarmerCard) {
    alertFarmerCard.innerHTML = `
      ${[{ n: 'Nguyễn Văn An', r: 'Chưa bón THÚC 2 — 3 ngày trễ', c: '#EF4444' },
          { n: 'Trần Thị Bình', r: 'Đến lịch phun phòng lem lép hạt', c: '#F59E0B' },
          { n: 'Lê Văn Cường', r: 'Cần xử lý rầy nâu ngay', c: '#EF4444' }
          ].map(a => `<div class="py-2.5 border-b border-g1 flex gap-2.5 items-start">
        <span class="text-base" style="color:${a.c}">⚠️</span>
        <div><div class="text-[0.9rem] font-bold">${a.n}</div><div class="text-[0.78rem] text-t3">${a.r}</div></div>
      </div>`).join('')}
      <a class="btn btn-primary btn-sm mt-3" href="notify.html">Gửi Nhắc Nhở</a>`;
  }
}

initLayout({ title: '📊 Dashboard Đại Lý', activeNav: 'dashboard' });
renderDashboard();
