function selectSoilChip(el, id) {
  document.querySelectorAll('#soilChips .chip').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  const soilReco = {
    phen: { label: 'Đất Phèn', notes: ['Tăng Canxi + Bo — Phòng lem lép hạt', 'Bổ sung Humic — Giải phóng lân bị khoá', 'Vôi 300–500 kg/ha — Nâng pH đất'] },
    man: { label: 'Đất Mặn', notes: ['Tăng Kali KCl', 'Giảm đạm 25%', 'Tăng hữu cơ vi sinh'] },
    phusa: { label: 'Đất Phù Sa', notes: ['Bón cân đối NPK', 'Giảm 10% khuyến cáo', 'Bổ sung Kẽm'] },
    xam: { label: 'Đất Xám', notes: ['Tăng đạm 15%', 'Nhiều hữu cơ', 'Giữ ẩm tốt hơn'] },
    huuco: { label: 'Thiếu Hữu Cơ', notes: ['Ưu tiên hữu cơ vi sinh', 'Phân chuồng ủ hoai', 'Cải tạo đất trước vụ'] }
  };
  const r = soilReco[id];
  document.getElementById('soilRecoCard').innerHTML = `
    <div class="text-[0.8rem] text-t3 mb-2 font-black">💡 Khuyến nghị cho <strong class="text-g7">${r.label}</strong></div>
    <div class="flex flex-col gap-2">
      ${r.notes.map(n => `<div class="flex gap-2.5 items-center"><span class="text-[0.9rem]"><strong>${n}</strong></span></div>`).join('')}
    </div>
    <a class="btn btn-outline btn-sm mt-3" href="soil.html">Xem Phác Đồ Chi Tiết →</a>`;
}

function renderHomeCombo() {
  const el = document.getElementById('homeComboScroll');
  if (!el) return;
  el.innerHTML = COMBOS.slice(0, 4).map(c => `
    <a href="combo.html" class="bg-white rounded-[14px] p-3.5 shadow-card border-t-4 border-g6 cursor-pointer no-underline block">
      <div class="text-[0.7rem] text-g7 font-bold mb-1">${c.stageLabel}</div>
      <div class="text-[0.95rem] font-extrabold mb-1.5 text-t1">${c.name}</div>
      <div class="text-[0.75rem] text-t3 mb-2">${c.effect}</div>
      <div class="text-base font-black text-g7">${c.price} đ</div>
    </a>`).join('');
}

initLayout({ title: '🌾 Phác Đồ Cây Lúa', activeNav: 'home' });
renderHomeTimeline('homeTimeline');
renderHomeCombo();
