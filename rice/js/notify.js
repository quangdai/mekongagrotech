function renderNotifyTimeline() {
  const el = document.getElementById('notifyTimelineContainer');
  if (!el) return;
  el.innerHTML = STAGES.map(s => `
    <div class="notify-card border-l-4" style="border-left-color:${s.color}">
      <div class="notify-header">
        <div>
          <div class="text-[0.72rem] font-bold" style="color:${s.color}">${s.days}</div>
          <div class="notify-title">${s.name}</div>
        </div>
        <button class="toggle on" onclick="this.classList.toggle('on')"></button>
      </div>
      <div class="text-[0.82rem] text-t3 mb-2.5">Tự động gửi link <a href="${stageUrl(s.id)}" class="text-g7 font-bold">${stageUrl(s.id)}</a></div>
      <div class="channel-row">
        <button class="channel-btn zalo py-[7px] px-3 text-[0.78rem]">Zalo</button>
        <button class="channel-btn sms py-[7px] px-3 text-[0.78rem]">SMS</button>
      </div>
    </div>`).join('');
}

function renderFarmerList() {
  const farmers = [
    { name: 'Nguyễn Văn An', ha: '2.5 ha', stage: 3, phone: '0901234567' },
    { name: 'Trần Thị Bình', ha: '1.0 ha', stage: 5, phone: '0912345678' },
    { name: 'Lê Văn Cường', ha: '3.0 ha', stage: 1, phone: '0923456789' },
    { name: 'Phạm Thị Dung', ha: '1.5 ha', stage: 7, phone: '0934567890' },
  ];
  const el = document.getElementById('farmerListContainer');
  if (!el) return;
  el.innerHTML = `<div class="card">
    ${farmers.map(f => {
      const s = STAGES.find(x => x.id === f.stage);
      return `<div class="farmer-row">
        <div class="farmer-avatar">${f.name[0]}</div>
        <div>
          <div class="farmer-name">${f.name}</div>
          <div class="farmer-meta">${f.ha} • ${f.phone}</div>
        </div>
        <div class="farmer-stage">
          <a href="${stageUrl(s.id)}" class="badge no-underline" style="background:${s.color}20;color:${s.color}">GĐ ${s.id}</a>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

initLayout({ title: '🔔 Thông Báo Mùa Vụ', activeNav: 'dashboard', showBack: true, backHref: 'dashboard.html' });
renderNotifyTimeline();
renderFarmerList();
