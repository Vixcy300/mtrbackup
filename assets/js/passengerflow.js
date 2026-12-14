/* Passenger Flow live data integration */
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

  function fmt(n) {
    if (n === null || n === undefined) return '0';
    return Number(n).toLocaleString('en-IN');
  }

  /* ---- Page elements ---- */
  const today = new Date();
  const pageDateEl = document.getElementById('pageDate');
  const picker = document.getElementById('datePicker');
  const todayBtn = document.getElementById('todayBtn');

  if (pageDateEl) pageDateEl.textContent = formatDate(today);

  let currentDateIndex = 0; // 0 = today, 1 = previous date

  if (picker) {
    picker.value = toISO(today);
    picker.max = toISO(today);

    picker.addEventListener('change', function () {
      const selected = new Date(this.value + 'T00:00:00');
      const isToday = (this.value === toISO(today));
      currentDateIndex = isToday ? 0 : 1;
      if (pageDateEl) pageDateEl.textContent = formatDate(selected);
      loadLiveFlow(currentDateIndex);
    });
  }

  if (todayBtn && picker) {
    todayBtn.addEventListener('click', function () {
      picker.value = toISO(today);
      currentDateIndex = 0;
      if (pageDateEl) pageDateEl.textContent = formatDate(today);
      loadLiveFlow(0);
    });
  }

  /* ---- Ticket types definition ---- */
  const TICKETS_CONFIG = [
    { key: 'noOfSVC', label: 'Store Value Card', cls: 'tc-orange' },
    { key: 'noOfNCMCcard', label: 'Singara Chennai Card', cls: 'tc-teal' },
    { key: 'noOfPaperQR', label: 'Paper QR', cls: 'tc-purple' },
    { key: 'noOfSVP', label: 'SVP QR', cls: 'tc-blue' },
    { key: 'noOfMobileQR', label: 'Mobile QR', cls: 'tc-rose' },
    { key: 'noOfEventQR', label: 'Event QR', cls: 'tc-amber' },
    { key: 'noOfStaticQR', label: 'Static QR', cls: 'tc-indigo' },
    { key: 'noOfWhatsAppQR', label: 'WhatsApp QR', cls: 'tc-green' },
    { key: 'noOfPaytmQR', label: 'Paytm QR', cls: 'tc-cyan' },
    { key: 'noOfPhonePeQR', label: 'PhonePe QR', cls: 'tc-pink' },
    { key: 'noOfCumtaQR', label: 'Integrated QR (CUMTA)', cls: 'tc-purple' },
    { key: 'noOfPromotionalRideQR', label: 'Promotional Ride QR', cls: 'tc-gray' },
    { key: 'noOfRedBusQR', label: 'RedBus QR (ONDC)', cls: 'tc-rose' },
    { key: 'noOfRapidoQR', label: 'Rapido QR (ONDC)', cls: 'tc-orange' },
    { key: 'noOfJusPayQR', label: 'Namma Yatri QR (ONDC)', cls: 'tc-green' },
    { key: 'noOfUberQR', label: 'Uber (ONDC)', cls: 'tc-teal' },
    { key: 'noOfMilesKilometer', label: 'Miles & Km (ONDC)', cls: 'tc-indigo' },
    { key: 'noOfUTPQR', label: 'UTP QR', cls: 'tc-amber' },
    { key: 'noOfTVM', label: 'TVM', cls: 'tc-gray' },
  ];

  /* ---- SVG helpers ---- */
  function svgPeople() {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
  }
  function svgCard() {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="22" height="16" x="1" y="4" rx="2"/><path d="M1 10h22"/></svg>';
  }
  function svgQr() {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3"/><rect width="5" height="5" x="16" y="3"/><rect width="5" height="5" x="3" y="16"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>';
  }

  function statCard(extraCls, iconCls, iconSvg, value, valCls, label, sub) {
    return `<div class="stat-card ${extraCls}">
      <div class="stat-icon ${iconCls}">${iconSvg}</div>
      <div class="stat-body">
        <div class="stat-value ${valCls}">${fmt(value)}</div>
        <div class="stat-label">${label}</div>
        ${sub ? `<div class="stat-sub">${sub}</div>` : ''}
      </div>
    </div>`;
  }

  /* ---- Render stat top cards ---- */
  function renderStats(d) {
    const container = document.getElementById('statsTop');
    if (!container) return;

    container.innerHTML =
      statCard('stat-hero', 'icon-blue', svgPeople(), d.totalTickets, 'color-blue', 'Total Passengers', '') +
      statCard('', 'icon-orange', svgCard(), d.noOfSVC || 0, 'color-orange', 'Total Closed Loop Cards', '') +
      statCard('', 'icon-teal', svgCard(), d.noOfNCMCcard || 0, 'color-teal', 'Total Singara Chennai Cards', '') +
      statCard('', 'icon-purple', svgQr(), d.noOfTotal_QR || 0, 'color-purple', 'Total QR', `Total ONDC QR ${fmt(d.noOfONDCQR || 0)}`);
  }

  /* ---- Render ticket breakdown grid ---- */
  function renderTickets(data) {
    const grid = document.getElementById('ticketsGrid');
    if (!grid) return;
    let html = '';
    TICKETS_CONFIG.forEach(t => {
      const val = data[t.key] !== undefined ? data[t.key] : 0;
      html += `<div class="ticket-card">
        <div class="ticket-value ${t.cls}">${fmt(val)}</div>
        <div class="ticket-label">${t.label}</div>
      </div>`;
    });
    grid.innerHTML = html;
  }

  /* ---- Charts ---- */
  let hourlyChart = null;
  let stationChart = null;
  let cachedStations = [];
  let selectedLine = '01';

  function renderHourly(categories, totalData) {
    const wrap = document.getElementById('hourlyWrap');
    if (!wrap) return;

    const labels = categories.map(c => {
      if (typeof c === 'string' && c.length >= 16) {
        return c.substring(11, 16);
      }
      return c;
    });

    wrap.style.minWidth = Math.max(labels.length * 44, 480) + 'px';
    wrap.innerHTML = '<canvas id="hourlyCanvas" height="300"></canvas>';

    const ctx = document.getElementById('hourlyCanvas').getContext('2d');
    if (hourlyChart) hourlyChart.destroy();

    hourlyChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            type: 'bar',
            label: 'Total',
            data: totalData,
            backgroundColor: '#93c5fdaa',
            borderColor: '#3b82f6',
            borderWidth: 1,
            borderRadius: 4,
            order: 2,
          },
          {
            type: 'line',
            label: 'Trend',
            data: totalData,
            borderColor: '#d97706',
            borderWidth: 2.5,
            pointRadius: 2,
            tension: 0.35,
            fill: false,
            order: 1,
          }
        ]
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
                if (ctx.datasetIndex === 0) {
                  return ' Total: ' + ctx.parsed.y.toLocaleString('en-IN');
                }
                return '';
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: "'Inter', sans-serif", size: 10 }, color: '#6b7280' }
          },
          y: {
            grid: { color: '#f3f4f6' },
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

  function renderStationChart(lineObj) {
    const wrap = document.getElementById('stationWrap');
    if (!wrap || !lineObj) return;

    const labels = lineObj.categories || [];
    const totalSeries = (lineObj.series && lineObj.series.find(s => s.name === 'Total')) || lineObj.series[0];
    const data = totalSeries ? totalSeries.data : [];

    wrap.style.minWidth = Math.max(labels.length * 48, 480) + 'px';
    wrap.innerHTML = '<canvas id="stationCanvas" height="300"></canvas>';

    const ctx = document.getElementById('stationCanvas').getContext('2d');
    if (stationChart) stationChart.destroy();

    stationChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Passengers',
          data: data,
          backgroundColor: '#7c3aedcc',
          borderColor: '#7c3aed',
          borderWidth: 1.5,
          borderRadius: 4,
          borderSkipped: false,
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
              font: { family: "'Inter', sans-serif", size: 9 },
              color: '#6b7280',
              maxRotation: 90,
              minRotation: 45,
            }
          },
          y: {
            grid: { color: '#f3f4f6' },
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

  function updateStationLine(lineCode) {
    selectedLine = lineCode;
    const target = cachedStations.find(s => s.line === lineCode || s.line === String(parseInt(lineCode, 10)));
    if (target) {
      renderStationChart(target);
    }
  }

  /* ---- Line tab click handlers ---- */
  const lineTabs = document.querySelectorAll('.line-tab');
  lineTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      lineTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const line = tab.getAttribute('data-line');
      updateStationLine(line === '1' ? '01' : '02');
    });
  });

  /* ---- Load all live data ---- */
  function loadLiveFlow(dateIndex) {
    const statsTop = document.getElementById('statsTop');
    const hourlyWrap = document.getElementById('hourlyWrap');
    const stationWrap = document.getElementById('stationWrap');

    if (statsTop) statsTop.innerHTML = '<div class="spinner-wrap"><div class="spinner"></div></div>';
    if (hourlyWrap) hourlyWrap.innerHTML = '<div class="spinner-wrap"><div class="spinner"></div></div>';
    if (stationWrap) stationWrap.innerHTML = '<div class="spinner-wrap"><div class="spinner"></div></div>';

    // 1. Fetch ticket counts (disabled in demo backup)
    Promise.reject(new Error('Demo mode'))
      .then(r => r.json())
      .then(ticketData => {
        renderStats(ticketData);
        renderTickets(ticketData);
      })
      .catch(err => {
        console.warn('Ticket count fetch failed:', err);
      });

    // 2. Fetch hourly data (disabled in demo backup)
    Promise.reject(new Error('Demo mode'))
      .then(r => r.json())
      .then(hourlyData => {
        const totalSeries = (hourlyData.series && hourlyData.series.find(s => s.name === 'Total')) || hourlyData.series[0];
        renderHourly(hourlyData.categories || [], totalSeries ? totalSeries.data : []);
      })
      .catch(err => {
        console.warn('Hourly data fetch failed:', err);
      });

    // 3. Fetch station wise data
    fetch(`${API_BASE}/stationData/${dateIndex}`)
      .then(r => r.json())
      .then(stationsData => {
        cachedStations = stationsData || [];
        updateStationLine(selectedLine);
      })
      .catch(err => {
        console.warn('Station data fetch failed:', err);
      });
  }

  // Initial load
  if (document.getElementById('statsTop')) {
    loadLiveFlow(0);
  }
})();
