// Nusantara Stats — page views.
// Each view is a function that returns an HTML string for one hash route.
// All figures come from data.js; charts from charts.js.

import {
  YEARS, POPULATION, GDP_GROWTH, GDP_NOMINAL, UNEMPLOYMENT, POVERTY, HDI,
  INFLATION, ISLAND_GDP_SHARE, AGE_STRUCTURE, PROVINCES, FACTS_2024, INDICATORS,
} from './data.js';
import { lineChart, barChart, hbarChart } from './charts.js';

function kpi(value, label, note) {
  return `<div class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-note">${note}</div></div>`;
}

function sourceLine(source) {
  return `<p class="source">Source: ${source}</p>`;
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function chartToggle(current) {
  return `<div class="toggle" role="group" aria-label="Chart type">
    <button type="button" data-chart="line" class="${current === 'line' ? 'active' : ''}">Line</button>
    <button type="button" data-chart="bar" class="${current === 'bar' ? 'active' : ''}">Bars</button>
  </div>`;
}

function yearFocus(year) {
  const f = (series) => series.values[year];
  return `<div class="year-focus"><h2>Indonesia in ${year}</h2>
  <div class="kpi-grid">
    ${kpi(f(POPULATION).toFixed(1) + 'm', 'Population', 'World Bank WDI')}
    ${kpi(f(GDP_GROWTH).toFixed(2) + '%', 'Real GDP growth', 'BPS')}
    ${kpi('Rp' + f(GDP_NOMINAL).toLocaleString('en-US'), 'Nominal GDP (Rp tn)', 'BPS')}
    ${kpi(f(UNEMPLOYMENT).toFixed(2) + '%', 'Open unemployment', 'BPS, August')}
    ${kpi(f(POVERTY).toFixed(2) + '%', 'Poverty rate', 'BPS, September')}
    ${kpi(f(HDI).toFixed(2), 'Human Development Index', 'BPS')}
  </div></div>`;
}

function indicatorTable(query) {
  const q = (query || '').trim().toLowerCase();
  const rows = INDICATORS.filter((d) => !q || d.name.toLowerCase().includes(q) || d.source.toLowerCase().includes(q));
  if (!rows.length) return '<p class="empty">No indicator matches your search. Try “GDP”, “poverty” or “school”.</p>';
  return `<table class="data-table"><thead><tr>
    <th>Indicator</th><th>Latest value</th><th>Year</th><th>Source</th><th></th>
  </tr></thead><tbody>${rows.map((d) => `<tr>
    <td>${d.name}</td><td><strong>${d.value}</strong></td><td>${d.year}</td><td>${d.source}</td>
    <td><a href="${d.route}">Open →</a></td>
  </tr>`).join('')}</tbody></table>`;
}

export function viewOverview(state) {
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · Official statistics, explained</p>
    <h1>Indonesia in numbers.</h1>
    <p class="lede">Population, the economy, jobs, health, education and prices — real figures
    from BPS and the World Bank, charted so anyone can read them in a minute.</p>
    <div class="hero-actions">
      <a class="btn primary" href="#/economy">Explore the economy →</a>
      <a class="btn" href="#/regions">Compare provinces →</a>
    </div>
  </section>

  <section class="panel">
    <div class="panel-head">
      <h2>At a glance — 2024</h2>
      <label class="year-picker">Year in focus
        <select id="yearSelect" aria-label="Year in focus">${yearOptions(state.year)}</select>
      </label>
    </div>
    ${yearFocus(state.year)}
  </section>

  <section class="panel">
    <div class="panel-head"><h2>Growth and poverty, 2019–2024</h2>${chartToggle(state.chartType)}</div>
    <div class="chart-grid">
      <figure class="chart-card">
        ${state.chartType === 'bar' ? barChart(GDP_GROWTH, YEARS, { color: '#0e7490' }) : lineChart(GDP_GROWTH, YEARS, { color: '#0e7490' })}
        <figcaption>Real GDP growth, % year on year. The 2020 dip is the COVID-19 recession. ${sourceLine(GDP_GROWTH.source)}</figcaption>
      </figure>
      <figure class="chart-card">
        ${state.chartType === 'bar' ? barChart(POVERTY, YEARS, { color: '#b45309' }) : lineChart(POVERTY, YEARS, { color: '#b45309' })}
        <figcaption>Poverty rate, % of population. 8.57% in September 2024 means 24.06 million people. ${sourceLine(POVERTY.source)}</figcaption>
      </figure>
    </div>
  </section>

  <section class="panel">
    <div class="panel-head"><h2>Find an indicator</h2></div>
    <label class="search">Search indicators
      <input id="indicatorSearch" type="search" placeholder="Try “unemployment”, “GDP” or “literacy”…" value="${(state.indicatorQuery || '').replace(/"/g, '&quot;')}">
    </label>
    ${indicatorTable(state.indicatorQuery)}
    <p class="source">Every figure carries its source and year. Full methodology: <a href="#/about">About this site</a>.</p>
  </section>`;
}

export function viewPopulation(state) {
  return `
  <section class="page-head"><h1>Population</h1>
  <p class="lede">283.5 million people in 2024 — the world's fourth-largest population, spread across more than 17,000 islands.</p></section>
  <div class="kpi-grid">
    ${kpi(FACTS_2024.population.value, 'Population, 2024', FACTS_2024.population.note)}
    ${kpi(FACTS_2024.density.value, 'People per km²', FACTS_2024.density.note)}
    ${kpi(FACTS_2024.urban.value, 'Live in urban areas', FACTS_2024.urban.note)}
    ${kpi(FACTS_2024.fertility.value, 'Children per woman', FACTS_2024.fertility.note)}
    ${kpi(FACTS_2024.landArea.value, 'Land area', FACTS_2024.landArea.note)}
  </div>
  <section class="panel">
    <div class="panel-head"><h2>Population, 2019–2024</h2>${chartToggle(state.chartType)}</div>
    ${state.chartType === 'bar' ? barChart(POPULATION, YEARS, { color: '#0e7490' }) : lineChart(POPULATION, YEARS, { color: '#0e7490' })}
    ${sourceLine(POPULATION.source + '. Growth averages about 0.8% a year.')}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Who Indonesians are — age structure, 2024</h2></div>
    ${hbarChart(AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share, display: a.share.toFixed(1) + '%' })), { color: '#0e7490', label: 'Age structure 2024' })}
    <p>Two in three Indonesians are of working age (15–64). The share aged 65 and over is still small at 7.3%, but rising every year.</p>
    ${sourceLine('World Bank, World Development Indicators')}
    <button type="button" class="btn" data-csv="population">Download population data (CSV)</button>
  </section>`;
}

export function viewEconomy(state) {
  const island = state.island || 'All';
  const islandRows = ISLAND_GDP_SHARE.filter((r) => island === 'All' || r.island === island);
  return `
  <section class="page-head"><h1>Economy</h1>
  <p class="lede">A US$1.4 trillion economy that grew 5.03% in 2024 — the fourth straight year above 5% after the pandemic.</p></section>
  <div class="kpi-grid">
    ${kpi(FACTS_2024.gdp.value, 'Nominal GDP, 2024', FACTS_2024.gdp.note)}
    ${kpi(FACTS_2024.gdpUsd.value, 'Nominal GDP in dollars', FACTS_2024.gdpUsd.note)}
    ${kpi(FACTS_2024.gdpPerCapita.value, 'GDP per capita', FACTS_2024.gdpPerCapita.note)}
    ${kpi(FACTS_2024.growth.value, 'Real GDP growth, 2024', FACTS_2024.growth.note)}
    ${kpi(FACTS_2024.inflation.value, 'CPI inflation, Dec 2024', FACTS_2024.inflation.note)}
  </div>
  <section class="panel">
    <div class="panel-head"><h2>Real GDP growth, 2019–2024</h2>${chartToggle(state.chartType)}</div>
    ${state.chartType === 'bar' ? barChart(GDP_GROWTH, YEARS, { color: '#0e7490' }) : lineChart(GDP_GROWTH, YEARS, { color: '#0e7490' })}
    ${sourceLine(GDP_GROWTH.source)}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Nominal GDP, 2019–2024</h2>
      <label class="year-picker">Year in focus
        <select id="yearSelect" aria-label="Year in focus">${yearOptions(state.year)}</select>
      </label>
    </div>
    ${barChart(GDP_NOMINAL, YEARS, { color: '#155e75' })}
    <p>In ${state.year}, nominal GDP was <strong>Rp${GDP_NOMINAL.values[state.year].toLocaleString('en-US')} trillion</strong>, and real growth was <strong>${GDP_GROWTH.values[state.year].toFixed(2)}%</strong>.</p>
    ${sourceLine(GDP_NOMINAL.source)}
    <button type="button" class="btn" data-csv="economy">Download economy data (CSV)</button>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Where GDP is made — by island, 2024</h2>
      <label class="year-picker">Island
        <select id="islandSelect" aria-label="Island group">
          ${['All', ...ISLAND_GDP_SHARE.map((r) => r.island)].map((i) => `<option${i === island ? ' selected' : ''}>${i}</option>`).join('')}
        </select>
      </label>
    </div>
    ${hbarChart(islandRows.map((r) => ({ label: r.island, value: r.share, display: r.share.toFixed(2) + '%' })), { color: '#b45309', label: 'Share of national GDP by island, 2024' })}
    <p>Java alone produces 57.02% of national GDP — more than all other islands combined.</p>
    ${sourceLine('BPS (Statistics Indonesia), 2024')}
  </section>`;
}

export function viewEmployment(state) {
  return `
  <section class="page-head"><h1>Employment</h1>
  <p class="lede">152.1 million people in the labour force in August 2024; 144.9 million of them were working.</p></section>
  <div class="kpi-grid">
    ${kpi(FACTS_2024.labourForce.value, 'Labour force, Aug 2024', FACTS_2024.labourForce.note)}
    ${kpi(FACTS_2024.employed.value, 'People employed', FACTS_2024.employed.note)}
    ${kpi(FACTS_2024.participation.value, 'Participation rate', FACTS_2024.participation.note)}
    ${kpi(FACTS_2024.unemployment.value, 'Open unemployment', FACTS_2024.unemployment.note)}
  </div>
  <section class="panel">
    <div class="panel-head"><h2>Open unemployment, 2019–2024</h2>${chartToggle(state.chartType)}</div>
    ${state.chartType === 'bar' ? barChart(UNEMPLOYMENT, YEARS, { color: '#0e7490' }) : lineChart(UNEMPLOYMENT, YEARS, { color: '#0e7490' })}
    <p>Unemployment spiked to 7.07% in August 2020 as the pandemic hit, then fell every year after, reaching 4.91% in August 2024 — the lowest in the series.</p>
    ${sourceLine(UNEMPLOYMENT.source)}
    <button type="button" class="btn" data-csv="employment">Download employment data (CSV)</button>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Reading the numbers</h2></div>
    <ul class="notes">
      <li><strong>Open unemployment</strong> counts people in the labour force who are not working and are looking for work. It is measured by BPS every February and August.</li>
      <li><strong>Youth unemployment</strong> runs much higher — around 13% for ages 15–24 — because young people entering the labour force take longer to find a first job.</li>
      <li><strong>Informal work</strong> still employs the majority of workers, mostly in agriculture, trade and small services.</li>
    </ul>
  </section>`;
}

export function viewHealth(state) {
  return `
  <section class="page-head"><h1>Health</h1>
  <p class="lede">Indonesians live longer and healthier than a generation ago — life expectancy reached 74.1 years in 2024.</p></section>
  <div class="kpi-grid">
    ${kpi(FACTS_2024.lifeExpectancy.value, 'Life expectancy at birth', FACTS_2024.lifeExpectancy.note)}
    ${kpi(FACTS_2024.hdi.value, 'Human Development Index', FACTS_2024.hdi.note)}
    ${kpi(FACTS_2024.fertility.value, 'Children per woman', FACTS_2024.fertility.note)}
  </div>
  <section class="panel">
    <div class="panel-head"><h2>Human Development Index, 2019–2024</h2>${chartToggle(state.chartType)}</div>
    ${state.chartType === 'bar' ? barChart(HDI, YEARS, { color: '#0e7490' }) : lineChart(HDI, YEARS, { color: '#0e7490' })}
    <p>The HDI combines health, education and income. It stalled in 2020, then rose every year after, passing 75 for the first time in 2024.</p>
    ${sourceLine(HDI.source)}
    <button type="button" class="btn" data-csv="health">Download health data (CSV)</button>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>What drives the index</h2></div>
    <ul class="notes">
      <li><strong>Health:</strong> life expectancy at birth, 74.1 years in 2024 (BPS).</li>
      <li><strong>Education:</strong> 9.0 mean years of schooling and 14.0 expected years of schooling (BPS, 2024).</li>
      <li><strong>Income:</strong> GNI per capita, adjusted for purchasing power.</li>
    </ul>
  </section>`;
}

export function viewEducation(state) {
  return `
  <section class="page-head"><h1>Education</h1>
  <p class="lede">Schooling keeps lengthening: the average Indonesian adult has spent 9.0 years in school, and a child starting today can expect 14.0.</p></section>
  <div class="kpi-grid">
    ${kpi(FACTS_2024.schooling.value, 'Mean years of schooling', FACTS_2024.schooling.note)}
    ${kpi(FACTS_2024.expectedSchooling.value, 'Expected years of schooling', FACTS_2024.expectedSchooling.note)}
    ${kpi(FACTS_2024.literacy.value, 'Adult literacy rate', FACTS_2024.literacy.note)}
  </div>
  <section class="panel">
    <div class="panel-head"><h2>Schooling and the HDI</h2></div>
    <p>Education is one of the three parts of the Human Development Index. Mean years of schooling rose from about 8.3 years in 2019 to 9.0 in 2024, while expected years of schooling held near 14 — roughly a full school career from primary through senior secondary.</p>
    <p>Adult literacy reached 96.4% in 2023, up from about 95% a decade earlier, with the remaining gap concentrated among older Indonesians in rural areas.</p>
    ${sourceLine('BPS (Statistics Indonesia)')}
    <button type="button" class="btn" data-csv="education">Download education data (CSV)</button>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Why it matters</h2></div>
    <ul class="notes">
      <li>Each extra year of schooling is associated with higher earnings and better health outcomes.</li>
      <li>Provinces with the longest schooling — Jakarta, Yogyakarta and East Kalimantan — also top the HDI ranking.</li>
      <li>The gap to close is in rural and eastern Indonesia, where mean schooling is still below 8 years.</li>
    </ul>
  </section>`;
}

function provinceRows(state) {
  const q = (state.regionQuery || '').trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
  if (state.island && state.island !== 'All') rows = rows.filter((p) => p.island === state.island);
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  const key = state.regionSort?.key || 'pop';
  const dir = state.regionSort?.dir || -1;
  rows = [...rows].sort((a, b) => {
    const av = key === 'name' || key === 'island' ? a[key] : a[key];
    const bv = key === 'name' || key === 'island' ? b[key] : b[key];
    if (typeof av === 'string') return dir * av.localeCompare(bv);
    return dir * (av - bv);
  });
  const arrow = (k) => (state.regionSort?.key === k ? (state.regionSort.dir === 1 ? ' ▲' : ' ▼') : '');
  const head = (k, label) => `<th><button type="button" data-sort="${k}">${label}${arrow(k)}</button></th>`;
  return { total, html: `<table class="data-table"><thead><tr>
    ${head('name', 'Province')}${head('island', 'Island')}${head('pop', 'Population (m)')}${head('density', 'Density (/km²)')}
    <th>Share of Indonesia</th>
  </tr></thead><tbody>${rows.map((p) => `<tr>
    <td>${p.name}</td><td>${p.island}</td><td><strong>${p.pop.toFixed(1)}</strong></td>
    <td>${p.density.toLocaleString('en-US')}</td><td>${((p.pop / total) * 100).toFixed(1)}%</td>
  </tr>`).join('') || '<tr><td colspan="5">No province matches your search.</td></tr>'}</tbody></table>` };
}

export function viewRegions(state) {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const table = provinceRows(state);
  const islands = ['All', ...new Set(PROVINCES.map((p) => p.island))];
  return `
  <section class="page-head"><h1>Provinces</h1>
  <p class="lede">Indonesia's 38 provinces range from West Java's 49.9 million people to under a million in the smallest. Click a column heading to sort.</p></section>
  <section class="panel">
    <div class="panel-head"><h2>Largest provinces, 2024</h2></div>
    ${hbarChart(top10.map((p) => ({ label: p.name, value: p.pop, display: p.pop.toFixed(1) + 'm' })), { color: '#0e7490', label: 'Largest provinces by population, 2024' })}
    ${sourceLine('BPS (Statistics Indonesia), mid-year estimates, 2024')}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>All provinces in the table</h2>
      <label class="year-picker">Island
        <select id="islandSelect" aria-label="Island group">
          ${islands.map((i) => `<option${i === (state.island || 'All') ? ' selected' : ''}>${i}</option>`).join('')}
        </select>
      </label>
    </div>
    <label class="search">Search provinces
      <input id="regionSearch" type="search" placeholder="Try “Java”, “Sumatra” or “Bali”…" value="${(state.regionQuery || '').replace(/"/g, '&quot;')}">
    </label>
    ${table.html}
    <p class="source">Population in millions, 2024 · ${sourceLine('BPS (Statistics Indonesia)')}</p>
    <button type="button" class="btn" data-csv="regions">Download province table (CSV)</button>
  </section>`;
}

export function viewPrices(state) {
  return `
  <section class="page-head"><h1>Prices</h1>
  <p class="lede">Inflation fell to 1.57% in December 2024 — inside Bank Indonesia's 1.5–3.5% target range — after the 5.51% spike of 2022.</p></section>
  <div class="kpi-grid">
    ${kpi(FACTS_2024.inflation.value, 'CPI inflation, Dec 2024', FACTS_2024.inflation.note)}
    ${kpi(FACTS_2024.poverty.value, 'Poverty rate, Sep 2024', FACTS_2024.poverty.note)}
    ${kpi(FACTS_2024.povertyPeople.value, 'People in poverty', FACTS_2024.povertyPeople.note)}
    ${kpi(FACTS_2024.gini.value, 'Gini ratio', FACTS_2024.gini.note)}
  </div>
  <section class="panel">
    <div class="panel-head"><h2>Consumer price inflation, 2019–2024</h2>${chartToggle(state.chartType)}</div>
    ${state.chartType === 'bar' ? barChart(INFLATION, YEARS, { color: '#b45309' }) : lineChart(INFLATION, YEARS, { color: '#b45309' })}
    <p>The 2022 spike followed the administered fuel-price rise that September. By 2024, food-price pressures had eased and inflation was back near the bottom of the target range.</p>
    ${sourceLine(INFLATION.source)}
    <button type="button" class="btn" data-csv="prices">Download prices data (CSV)</button>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Prices and poverty</h2></div>
    <p>Inflation hits the poor hardest, because food is a bigger share of their spending. Even so, the poverty rate fell to 8.57% in September 2024 — 24.06 million people — its lowest level on record, as growth stayed above 5% and food inflation cooled.</p>
    <p>The Gini ratio, which measures income inequality, stood at 0.379 in 2024 (BPS).</p>
  </section>`;
}

export function viewAbout() {
  return `
  <section class="page-head"><h1>About this site</h1>
  <p class="lede">Nusantara Stats is an independent, original statistics site about Indonesia. It is not affiliated with BPS or any government body.</p></section>
  <section class="panel">
    <div class="panel-head"><h2>Methodology</h2></div>
    <ul class="notes">
      <li>Every figure on this site is a published official figure. One consistent source is used per series, so a trend never mixes two different methods.</li>
      <li>Population figures are the World Bank's World Development Indicators (2024 vintage). Economic, labour, poverty, health and education figures are from BPS (Statistics Indonesia).</li>
      <li>Years mean calendar years unless a month is stated (unemployment is the August survey; poverty is the September survey; inflation is December, year on year).</li>
      <li>Figures are rounded for reading; the underlying values are the published ones. Where two reputable sources disagree — for example, on life expectancy — this site picks one and names it.</li>
      <li>The site is a set of static files. It makes no network request: every chart is drawn in the browser from the data shipped with the page.</li>
    </ul>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Sources</h2></div>
    <table class="data-table"><thead><tr><th>Source</th><th>What it supplies</th></tr></thead><tbody>
      <tr><td>BPS — Statistics Indonesia (bps.go.id)</td><td>GDP and growth, unemployment, poverty, HDI, schooling, literacy, inflation, provincial populations</td></tr>
      <tr><td>World Bank — World Development Indicators</td><td>National population, age structure, fertility, urban share, density</td></tr>
      <tr><td>OECD Economic Surveys: Indonesia 2024</td><td>Context on growth, inflation and inequality</td></tr>
    </tbody></table>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>About the name</h2></div>
    <p>“Nusantara” is the Indonesian name for the archipelago. The design, text and charts on this site are original work, made for readers who want Indonesia's numbers without wading through a statistical yearbook.</p>
    <p class="source">Figures last checked: November 2026. Data as published for 2019–2024.</p>
  </section>`;
}

export const VIEWS = {
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/employment': viewEmployment,
  '/health': viewHealth,
  '/education': viewEducation,
  '/regions': viewRegions,
  '/prices': viewPrices,
  '/about': viewAbout,
};
