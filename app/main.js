// Nusantara Stats — router and controls.
// Hash router: #/overview is the home page; every page is reached by a link.
// Controls on each page (year picker, chart toggle, island picker, search,
// sortable tables, CSV download) all work in the browser with no network.

import { VIEWS } from './views.js';
import {
  YEARS, POPULATION, GDP_GROWTH, GDP_NOMINAL, UNEMPLOYMENT, POVERTY, HDI,
  INFLATION, PROVINCES,
} from './data.js';

const app = document.getElementById('app');

const state = {
  year: 2024,
  chartType: 'line',
  island: 'All',
  regionQuery: '',
  indicatorQuery: '',
  regionSort: { key: 'pop', dir: -1 },
};

const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/employment', 'Employment'],
  ['#/health', 'Health'],
  ['#/education', 'Education'],
  ['#/regions', 'Provinces'],
  ['#/prices', 'Prices'],
  ['#/about', 'About'],
];

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  return VIEWS[path] ? path : '/';
}

function render() {
  const route = currentRoute();
  const view = VIEWS[route];
  app.innerHTML = view(state);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
  });
  document.title = 'Nusantara Stats — Indonesia in Numbers';
  wireControls();
  window.__shotReady = true;
}

function downloadCsv(filename, rows) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function seriesCsv(series) {
  return [['year', series.label + ' (' + series.unit + ')', 'source'],
    ...YEARS.map((y) => [y, series.values[y], series.source])];
}

function csvFor(kind) {
  if (kind === 'population') return ['population-2019-2024.csv', seriesCsv(POPULATION)];
  if (kind === 'economy') return ['economy-2019-2024.csv', [
    ['year', 'Real GDP growth (% yoy)', 'Nominal GDP (Rp trillion)', 'source'],
    ...YEARS.map((y) => [y, GDP_GROWTH.values[y], GDP_NOMINAL.values[y], 'BPS']),
  ]];
  if (kind === 'employment') return ['employment-2019-2024.csv', seriesCsv(UNEMPLOYMENT)];
  if (kind === 'health') return ['health-2019-2024.csv', seriesCsv(HDI)];
  if (kind === 'education') return ['education-2024.csv', [
    ['indicator', 'value', 'year', 'source'],
    ['Mean years of schooling', 9.0, 2024, 'BPS'],
    ['Expected years of schooling', 14.0, 2024, 'BPS'],
    ['Adult literacy rate (%)', 96.4, 2023, 'BPS'],
  ]];
  if (kind === 'regions') return ['provinces-2024.csv', [
    ['province', 'island', 'population (million)', 'density (per km2)', 'source'],
    ...PROVINCES.map((p) => [p.name, p.island, p.pop, p.density, 'BPS 2024']),
  ]];
  if (kind === 'prices') return ['prices-2019-2024.csv', seriesCsv(INFLATION)];
  return null;
}

function wireControls() {
  const yearSelect = document.getElementById('yearSelect');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }
  const islandSelect = document.getElementById('islandSelect');
  if (islandSelect) {
    islandSelect.addEventListener('change', () => {
      state.island = islandSelect.value;
      render();
    });
  }
  document.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chartType = btn.getAttribute('data-chart');
      render();
    });
  });
  const indicatorSearch = document.getElementById('indicatorSearch');
  if (indicatorSearch) {
    indicatorSearch.addEventListener('input', () => {
      state.indicatorQuery = indicatorSearch.value;
      const panel = indicatorSearch.closest('.panel');
      render();
      const again = document.getElementById('indicatorSearch');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
      void panel;
    });
  }
  const regionSearch = document.getElementById('regionSearch');
  if (regionSearch) {
    regionSearch.addEventListener('input', () => {
      state.regionQuery = regionSearch.value;
      render();
      const again = document.getElementById('regionSearch');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (state.regionSort.key === key) state.regionSort.dir *= -1;
      else state.regionSort = { key, dir: key === 'name' || key === 'island' ? 1 : -1 };
      render();
    });
  });
  document.querySelectorAll('[data-csv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const made = csvFor(btn.getAttribute('data-csv'));
      if (made) downloadCsv(made[0], made[1]);
    });
  });
}

window.addEventListener('hashchange', render);
render();
