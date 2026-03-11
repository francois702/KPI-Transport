// ====== DATE ======
const now = new Date();
const dateStr = now.toLocaleDateString('fr-FR', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
});
const timeStr = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

const fullDate = document.getElementById('fullDate');
if (fullDate) fullDate.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);

const sidebarDate = document.getElementById('sidebarDate');
if (sidebarDate) sidebarDate.textContent = timeStr;

// Update time every minute
setInterval(() => {
  const t = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  if (sidebarDate) sidebarDate.textContent = t;
}, 60000);

// ====== SIDEBAR TOGGLE ======
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');
const sidebarToggle = document.getElementById('sidebarToggle');
const menuBtn = document.getElementById('menuBtn');

if (sidebarToggle) {
  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
  });
}

// Mobile menu
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
  });
}

// ====== PERIOD BUTTONS ======
document.querySelectorAll('.period-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.period-select').querySelectorAll('.period-btn')
      .forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ====== FILTER CHIPS ======
document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.closest('.filter-group').querySelectorAll('.filter-chip')
      .forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

// ====== ALERT BANNER ======
const alertClose = document.querySelector('.alert-close');
if (alertClose) {
  alertClose.addEventListener('click', () => {
    alertClose.closest('.alert-banner').style.display = 'none';
  });
}

// ====== ANIMATE PROGRESS BARS ======
window.addEventListener('load', () => {
  document.querySelectorAll('.rb-fill, .fuel-fill, .rc-bar-fill').forEach(bar => {
    const targetWidth = bar.style.width;
    bar.style.width = '0';
    bar.style.transition = 'width 1.2s cubic-bezier(.4,0,.2,1)';
    setTimeout(() => { bar.style.width = targetWidth; }, 200);
  });
});

// ====== LIVE CLOCK PULSE ======
// Simulated live update: subtle KPI flicker every 8s
setInterval(() => {
  document.querySelectorAll('.kpi-value').forEach(el => {
    el.style.opacity = '0.7';
    setTimeout(() => { el.style.opacity = '1'; }, 300);
  });
}, 8000);

// ====== SEARCH (tournees page) ======
const searchInput = document.querySelector('.search-input');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    document.querySelectorAll('.data-table tbody tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(val) ? '' : 'none';
    });
  });
}
