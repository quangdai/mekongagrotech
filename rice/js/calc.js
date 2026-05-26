function calcProfit() {
  const area = parseFloat(document.getElementById('inp-area').value) || 1;
  const yld = parseFloat(document.getElementById('inp-yield').value) || 6;
  const price = parseFloat(document.getElementById('inp-price').value) || 6500;
  const fert = parseFloat(document.getElementById('inp-fert').value) || 4000000;
  const pest = parseFloat(document.getElementById('inp-pest').value) || 2000000;
  const other = parseFloat(document.getElementById('inp-other').value) || 8000000;

  const totalCost = (fert + pest + other) * area;
  const revenue = yld * 1000 * price * area;
  const profit = revenue - totalCost;
  const profitOpt = profit * 1.3;
  const profitTrad = profit * 0.8;
  const costPerKg = totalCost / (yld * 1000 * area);
  const roi = Math.round((profit / totalCost) * 100);

  document.getElementById('res-profit').textContent = fmt(profitOpt) + ' đ';
  document.getElementById('res-area-lbl').textContent = area + ' ha';
  document.getElementById('res-revenue').textContent = fmt(revenue) + ' đ';
  document.getElementById('res-cost').textContent = fmt(totalCost) + ' đ';
  document.getElementById('res-trad').textContent = fmt(profitTrad / area);
  document.getElementById('res-opt').textContent = fmt(profitOpt / area);
  document.getElementById('res-cost-per-kg').textContent = fmt(costPerKg) + ' đ';
  document.getElementById('res-roi').textContent = roi + '%';
}

initLayout({ title: '💰 Tính Lợi Nhuận', activeNav: 'calc' });
calcProfit();
