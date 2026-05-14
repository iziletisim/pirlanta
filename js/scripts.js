/* =========================================================
   Türkiye Kuyumculuk Stratejik Rapor Sitesi - Scripts
   ========================================================= */

// Mobil menü
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-button');
  const navMain = document.querySelector('.nav-main');
  if (menuBtn && navMain) {
    menuBtn.addEventListener('click', () => {
      navMain.classList.toggle('open');
    });
  }

  // Scroll fade-in
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Aktif TOC link tracking
  const tocLinks = document.querySelectorAll('.toc a');
  const sections = document.querySelectorAll('section[id], div[id]');
  if (tocLinks.length && sections.length) {
    const tocObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          tocLinks.forEach(link => link.classList.remove('active'));
          const matching = document.querySelector(`.toc a[href="#${entry.target.id}"]`);
          if (matching) matching.classList.add('active');
        }
      });
    }, { rootMargin: '-30% 0% -60% 0%' });
    sections.forEach(s => tocObserver.observe(s));
  }

  // Sayı animasyonu
  const animateNumbers = () => {
    document.querySelectorAll('.stat-num[data-value]').forEach(el => {
      if (el.dataset.animated) return;
      const target = parseFloat(el.dataset.value);
      const decimals = parseInt(el.dataset.decimals || '0');
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const current = target * eased;
        el.textContent = prefix + current.toLocaleString('tr-TR', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        }) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      el.dataset.animated = '1';
      requestAnimationFrame(tick);
    });
  };

  const numObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateNumbers();
        numObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.stats-row, .metric-strip').forEach(el => numObserver.observe(el));
});

// ==================== Chart: 2025-2026 Aylık İhracat ====================
function renderMonthlyExportChart(canvasId) {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const labels = [
    '2025 Oca', '2025 Şub', '2025 Mar', '2025 Nis', '2025 May', '2025 Haz',
    '2025 Tem', '2025 Ağu', '2025 Eyl', '2025 Eki', '2025 Kas', '2025 Ara',
    '2026 Oca', '2026 Şub', '2026 Mar', '2026 Nis'
  ];
  const aylik = [1163.99, 861.57, 545.53, 502.87, 842.49, 381.03, 739.68, 587.67, 503.24, 553.97, 601.27, 554.45, 477.07, 571.61, 352.74, 601.53];
  const kumulatif = [1163.99, 2025.56, 2570.01, 3072.12, 3914.36, 4309.94, 5071.05, 5660.70, 6175.02, 6728.39, 7345.55, 7900.00, 477.07, 1047.59, 1397.57, 1998.21];

  Chart.defaults.color = 'rgba(255,255,255,0.75)';
  Chart.defaults.font.family = 'Inter, sans-serif';
  Chart.defaults.font.size = 11;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          type: 'bar',
          label: 'Aylık ihracat (milyon USD)',
          data: aylik,
          backgroundColor: 'rgba(201, 165, 82, 0.55)',
          borderColor: '#C9A552',
          borderWidth: 1,
          yAxisID: 'y',
          order: 2
        },
        {
          type: 'line',
          label: 'Yıl içi kümülatif (milyon USD)',
          data: kumulatif,
          borderColor: '#E5C97A',
          backgroundColor: 'rgba(229, 201, 122, 0.06)',
          tension: 0.32,
          borderWidth: 2.5,
          pointBackgroundColor: '#E5C97A',
          pointBorderColor: '#0B1929',
          pointRadius: 4,
          yAxisID: 'y1',
          order: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          align: 'end',
          labels: { color: 'rgba(255,255,255,0.85)', usePointStyle: true, padding: 14 }
        },
        tooltip: {
          backgroundColor: '#0B1929',
          borderColor: '#C9A552',
          borderWidth: 1,
          padding: 12,
          titleColor: '#E5C97A',
          callbacks: {
            label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString('tr-TR')} milyon $`
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: 'rgba(255,255,255,0.55)' }
        },
        y: {
          position: 'left',
          beginAtZero: true,
          grid: { color: 'rgba(255,255,255,0.06)' },
          ticks: {
            color: 'rgba(255,255,255,0.55)',
            callback: v => v.toLocaleString('tr-TR') + ' M$'
          },
          title: { display: true, text: 'Aylık (milyon USD)', color: 'rgba(201, 165, 82, 0.85)', font: { size: 11 } }
        },
        y1: {
          position: 'right',
          beginAtZero: true,
          grid: { drawOnChartArea: false },
          ticks: {
            color: 'rgba(229,201,122,0.65)',
            callback: v => v.toLocaleString('tr-TR') + ' M$'
          },
          title: { display: true, text: 'Yıl içi kümülatif (milyon USD)', color: 'rgba(229,201,122,0.85)', font: { size: 11 } }
        }
      }
    }
  });
}

// ==================== Chart: Yıllık ihracat 2013-2025 ====================
function renderYearlyChart(canvasId) {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const labels = ['2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'];
  const values = [3.307,4.244,3.660,3.676,4.035,4.308,5.000,3.800,6.800,5.900,7.700,7.500,7.900];

  Chart.defaults.color = 'rgba(255,255,255,0.75)';

  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Mücevherat İhracatı (milyar USD)',
        data: values,
        borderColor: '#E5C97A',
        backgroundColor: 'rgba(229, 201, 122, 0.15)',
        fill: true,
        tension: 0.35,
        borderWidth: 2.5,
        pointBackgroundColor: '#E5C97A',
        pointBorderColor: '#0B1929',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0B1929',
          borderColor: '#C9A552',
          borderWidth: 1,
          padding: 12,
          titleColor: '#E5C97A',
          callbacks: { label: ctx => ctx.parsed.y.toFixed(1) + ' milyar USD' }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: 'rgba(255,255,255,0.55)' }
        },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(255,255,255,0.06)' },
          ticks: {
            color: 'rgba(255,255,255,0.55)',
            callback: v => v + ' Mrd$'
          }
        }
      }
    }
  });
}

// ==================== Chart: Pazar dağılımı ====================
function renderMarketChart(canvasId) {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['BAE', 'Hong Kong', 'İsviçre', 'ABD', 'Libya', 'Diğer'],
      datasets: [{
        data: [2862, 609, 416, 409, 356, 3248],
        backgroundColor: ['#C9A552', '#E5C97A', '#8B6F2E', '#6B5523', '#F5E6B8', '#1A3550'],
        borderColor: '#0B1929',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: { color: 'rgba(255,255,255,0.85)', padding: 12, font: { size: 12 } }
        },
        tooltip: {
          backgroundColor: '#0B1929',
          borderColor: '#C9A552',
          borderWidth: 1,
          callbacks: {
            label: ctx => `${ctx.label}: ${ctx.parsed.toLocaleString('tr-TR')} milyon USD`
          }
        }
      },
      cutout: '60%'
    }
  });
}

// ==================== Chart: kg başı birim değer karşılaştırma ====================
function renderUnitValueChart(canvasId) {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Sanayi ortalama', 'Otomotiv', 'Hazır giyim', 'Savunma', 'Kuyumculuk'],
      datasets: [{
        label: 'kg başına ihracat değeri (USD)',
        data: [1.85, 13, 16, 67, 30000],
        backgroundColor: ['rgba(255,255,255,0.18)', 'rgba(255,255,255,0.25)', 'rgba(255,255,255,0.3)', 'rgba(229,201,122,0.55)', '#C9A552'],
        borderColor: '#C9A552',
        borderWidth: 1
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0B1929',
          borderColor: '#C9A552',
          borderWidth: 1,
          callbacks: { label: ctx => `${ctx.parsed.x.toLocaleString('tr-TR')} USD/kg` }
        }
      },
      scales: {
        x: {
          type: 'logarithmic',
          grid: { color: 'rgba(255,255,255,0.06)' },
          ticks: {
            color: 'rgba(255,255,255,0.55)',
            callback: v => v.toLocaleString('tr-TR')
          }
        },
        y: {
          grid: { display: false },
          ticks: { color: 'rgba(255,255,255,0.85)', font: { size: 13 } }
        }
      }
    }
  });
}

// ==================== Chart: Altın ithalatı kota öncesi/sonrası ====================
function renderImportImpactChart(canvasId) {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['2022 yıllık', '2023 Oca-Tem', '2023 Ağu-Ara', '2024 Oca-Şub (aylık)'],
      datasets: [{
        label: 'İşlenmemiş altın ithalatı (ton)',
        data: [379.2, 320, 169.6, 33.1],
        backgroundColor: ['rgba(229,201,122,0.85)', 'rgba(229,201,122,0.65)', 'rgba(184,69,58,0.7)', 'rgba(184,69,58,0.85)'],
        borderColor: '#C9A552',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0B1929',
          borderColor: '#C9A552',
          borderWidth: 1,
          callbacks: { label: ctx => ctx.parsed.y + ' ton' }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.7)' } },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(255,255,255,0.06)' },
          ticks: { color: 'rgba(255,255,255,0.55)', callback: v => v + ' ton' }
        }
      }
    }
  });
}

// ==================== Chart: Mücevher ithalatı 12 aylık kümülatif (kompozisyon değişimi) ====================
function renderCompositionChart(canvasId) {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Ağu 2023', 'Kas 2023', 'Şub 2024', 'May 2024', 'Ağu 2024', 'Kas 2024'],
      datasets: [
        {
          label: 'Mücevher ithalatı 12 aylık kümülatif (milyar USD)',
          data: [1.6, 2.3, 3.1, 4.4, 5.6, 6.4],
          borderColor: '#B8453A',
          backgroundColor: 'rgba(184, 69, 58, 0.12)',
          fill: true,
          tension: 0.3,
          borderWidth: 2.5,
          pointBackgroundColor: '#B8453A',
          pointBorderColor: '#0B1929',
          pointRadius: 5
        },
        {
          label: 'İşlenmemiş altın ithalatı 12 aylık (milyar USD)',
          data: [34, 30, 26, 22, 19, 17],
          borderColor: '#E5C97A',
          backgroundColor: 'rgba(229, 201, 122, 0.08)',
          fill: false,
          tension: 0.3,
          borderWidth: 2.5,
          pointBackgroundColor: '#E5C97A',
          pointBorderColor: '#0B1929',
          pointRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', labels: { color: 'rgba(255,255,255,0.85)', usePointStyle: true } },
        tooltip: {
          backgroundColor: '#0B1929',
          borderColor: '#C9A552',
          borderWidth: 1,
          callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y} milyar USD` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.7)' } },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(255,255,255,0.06)' },
          ticks: { color: 'rgba(255,255,255,0.55)', callback: v => v + ' Mrd$' }
        }
      }
    }
  });
}
