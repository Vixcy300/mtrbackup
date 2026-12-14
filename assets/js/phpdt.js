/* PHPDT live data integration */
(function () {
  const API_BASE = '';

  function formatDate(d) {
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function toISO(d) {
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const dy = String(d.getDate()).padStart(2, '0');
    return yr + '-' + mo + '-' + dy;
  }

  function formatTime(isoStr) {
    if (!isoStr) return '';
    try {
      const dt = new Date(isoStr);
      const hh = String(dt.getHours()).padStart(2, '0');
      const mm = String(dt.getMinutes()).padStart(2, '0');
      return hh + ':' + mm;
    } catch (e) {
      return '';
    }
  }

  function formatSegmentName(key) {
    // e.g. saP_SME -> SAP - SME, scC1_SHC -> SCC_C1 - SHC
    const parts = key.split('_');
    if (parts.length === 2) {
      let p1 = parts[0].toUpperCase();
      let p2 = parts[1].toUpperCase();
      if (p1.endsWith('1')) p1 = p1.slice(0, -1) + '_C1';
      if (p2.endsWith('1')) p2 = p2.slice(0, -1) + '_C1';
      return p1 + ' - ' + p2;
    }
    return key.toUpperCase();
  }

  // Fallback mock
  function getFallbackData() {
    const STATIONS = [
      'SAP', 'SME', 'SOT', 'SAL_C1', 'SGU', 'SLM', 'SSA', 'SCR',
      'STE', 'SGM', 'STL', 'SLI', 'SGE', 'SCC_C1', 'SHC', 'SMA',
      'SWA', 'STC', 'STR', 'SNW', 'STG', 'SKP', 'STT', 'STV', 'SWN', 'SWD'
    ];
    const segA = STATIONS.slice(0, -1).map((s, i) => s + ' - ' + STATIONS[i + 1]);
    const segB = segA.slice().reverse();
    const dataA = [617, 882, 946, 1938, 2964, 3503, 3689, 5611, 5825, 5946, 6888, 7017, 6634, 7681, 8039, 7886, 6948, 6109, 5253, 4605, 4256, 3415, 2436, 1734, 783];
    const dataB = [1492, 2314, 3051, 4002, 4923, 5375, 6114, 7122, 7875, 9353, 9575, 8952, 14135, 13804, 12407, 9512, 8667, 7166, 6639, 6190, 5075, 3727, 3763, 1612, 1145];
    return {
      labelsA: segA,
      dataA: dataA,
      labelsB: segB,
      dataB: dataB,
      peakA: '19:00 - 20:00',
      peakB: '09:00 - 10:00'
    };
  }

  /* ---- Page elements ---- */
  const today = new Date();
  const pageDateEl = document.getElementById('pageDate');
  const picker = document.getElementById('datePicker');
  const todayBtn = document.getElementById('todayBtn');

  if (pageDateEl) pageDateEl.textContent = formatDate(today);

  if (picker) {
    picker.value = toISO(today);
    picker.max = toISO(today);

    picker.addEventListener('change', function () {
      const d = new Date(this.value + 'T00:00:00');
      if (pageDateEl) pageDateEl.textContent = formatDate(d);
      loadLivePHPDT(this.value);
    });
  }

  if (todayBtn && picker) {
    todayBtn.addEventListener('click', function () {
      picker.value = toISO(today);
      if (pageDateEl) pageDateEl.textContent = formatDate(today);
      loadLivePHPDT(toISO(today));
    });
  }

  /* ---- Charts ---- */
  let chartA = null;
  let chartB = null;

  function isMobile() { return window.innerWidth < 640; }

  function buildChart(canvasId, labels, data, colorHex) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    return new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Passengers',
          data: data,
          backgroundColor: colorHex + 'dd',
          borderColor: colorHex,
          borderWidth: 1.5,
          borderRadius: 4,
          hoverBackgroundColor: colorHex,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1f2937',
            titleFont: { family: "'Inter', sans-serif", size: 12, weight: '600' },
            bodyFont: { family: "'Inter', sans-serif", size: 12 },
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: function (ctx) {
                return ' ' + ctx.parsed.y.toLocaleString('en-IN') + ' passengers';
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              font: { family: "'Inter', sans-serif", size: isMobile() ? 9 : 10 },
              color: '#6b7280',
              maxRotation: 90,
              minRotation: 45,
            }
          },
          y: {
            grid: { color: '#f3f4f6', lineWidth: 1 },
            border: { dash: [3, 3] },
            ticks: {
              font: { family: "'Inter', sans-serif", size: 10 },
              color: '#6b7280',
              callback: function (v) { return (v / 1000).toFixed(0) + 'k'; }
            }
          }
        }
      }
    });
  }

  function renderChartA(labels, data) {
    const wrap = document.getElementById('chartWrapA');
    if (!wrap) return;
    wrap.innerHTML = '<canvas id="canvasA" height="300"></canvas>';
    wrap.style.minWidth = Math.max(labels.length * (isMobile() ? 32 : 46), 480) + 'px';

    if (chartA) chartA.destroy();
    chartA = buildChart('canvasA', labels, data, '#1a56db');
  }

  function renderChartB(labels, data) {
    const wrap = document.getElementById('chartWrapB');
    if (!wrap) return;
    wrap.innerHTML = '<canvas id="canvasB" height="300"></canvas>';
    wrap.style.minWidth = Math.max(labels.length * (isMobile() ? 32 : 46), 480) + 'px';

    if (chartB) chartB.destroy();
    chartB = buildChart('canvasB', labels, data, '#0d9488');
  }

  function updateTable(labelsA, dataA, labelsB, dataB) {
    const tbody = document.getElementById('dataTableBody');
    if (!tbody) return;

    const maxA = dataA.indexOf(Math.max(...dataA));
    const maxB = dataB.indexOf(Math.max(...dataB));

    let rows = '';
    labelsA.forEach((seg, i) => {
      const isPeakA = (i === maxA);
      const isPeakB = (labelsB.length - 1 - i === maxB);
      const cls = (isPeakA || isPeakB) ? ' class="peak-row"' : '';
      const bVal = dataB[labelsA.length - 1 - i] !== undefined ? dataB[labelsA.length - 1 - i] : 0;
      rows += `<tr${cls}>
        <td>${seg}</td>
        <td>${dataA[i].toLocaleString('en-IN')}</td>
        <td>${bVal.toLocaleString('en-IN')}</td>
      </tr>`;
    });
    tbody.innerHTML = rows;
  }

  function parseViewModel(vm) {
    if (!vm || !vm.length) return null;
    const item = vm[0];
    const labels = [];
    const data = [];
    const ignore = ['transfromdate', 'transtodate', 'sap', 'swd'];

    Object.keys(item).forEach(key => {
      if (!ignore.includes(key.toLowerCase()) && typeof item[key] === 'number') {
        labels.push(formatSegmentName(key));
        data.push(item[key]);
      }
    });

    const peakRange = (item.transfromdate && item.transtodate)
      ? `${formatTime(item.transfromdate)} - ${formatTime(item.transtodate)}`
      : 'Peak Hour';

    return { labels, data, peakRange };
  }

  function loadLivePHPDT(dateStr) {
    const wA = document.getElementById('chartWrapA');
    const wB = document.getElementById('chartWrapB');
    if (wA) wA.innerHTML = '<div class="spinner-wrap"><div class="spinner"></div></div>';
    if (wB) wB.innerHTML = '<div class="spinner-wrap"><div class="spinner"></div></div>';

    const tbody = document.getElementById('dataTableBody');
    if (tbody) tbody.innerHTML = '<tr><td colspan="3" class="table-loading">Loading live data...</td></tr>';

    throw new Error('Demo mode');
    const url = '';

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Network error: ' + res.status);
        return res.json();
      })
      .then(json => {
        const parsedA = parseViewModel(json.saPtoSWDViewModel);
        const parsedB = parseViewModel(json.swDtoSAPViewModel);

        if (!parsedA || !parsedB) throw new Error('Incomplete data received');

        const peakAEl = document.getElementById('peakA');
        const peakBEl = document.getElementById('peakB');
        if (peakAEl) {
          peakAEl.textContent = `System Suggested Peak Hour is ${parsedA.peakRange} | Chennai International Airport - Wimco Nagar Depot Metro`;
        }
        if (peakBEl) {
          peakBEl.textContent = `System Suggested Peak Hour is ${parsedB.peakRange} | Wimco Nagar Depot Metro - Chennai International Airport`;
        }

        renderChartA(parsedA.labels, parsedA.data);
        renderChartB(parsedB.labels, parsedB.data);
        updateTable(parsedA.labels, parsedA.data, parsedB.labels, parsedB.data);
      })
      .catch(err => {
        console.warn('Live API error, using backup dataset:', err);
        const fb = getFallbackData();
        const peakAEl = document.getElementById('peakA');
        const peakBEl = document.getElementById('peakB');
        if (peakAEl) peakAEl.textContent = `System Suggested Peak Hour is ${fb.peakA} | Chennai International Airport - Wimco Nagar Depot Metro (Offline backup)`;
        if (peakBEl) peakBEl.textContent = `System Suggested Peak Hour is ${fb.peakB} | Wimco Nagar Depot Metro - Chennai International Airport (Offline backup)`;
        renderChartA(fb.labelsA, fb.dataA);
        renderChartB(fb.labelsB, fb.dataB);
        updateTable(fb.labelsA, fb.dataA, fb.labelsB, fb.dataB);
      });
  }

  // Initial load
  if (document.getElementById('chartWrapA')) {
    loadLivePHPDT(toISO(today));
  }
})();
