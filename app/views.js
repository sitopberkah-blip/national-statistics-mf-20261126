// NusaData page views — one function per section of the site.
// Every view is plain HTML built from data.js and charts.js; the
// controls on each page are wired here and really change what is shown.

import {
  HEADLINE,
  GDP_GROWTH,
  GDP_QUARTERS_2025,
  GDP_NOMINAL,
  INFLATION_MONTHLY,
  INFLATION_COMPONENTS,
  POVERTY_TREND,
  TRADE_2024,
  EXPORT_GROUPS,
  AGE_STRUCTURE,
  ISLAND_SHARES,
  PROVINCES,
  COUNTRY_FACTS,
} from './data.js';
import { lineChart, barChart, hbarChart, donutChart } from './charts.js';

function kpiCard(k) {
  return `<article class="kpi">
    <h3>${k.label}</h3>
    <p class="kpi-value">${k.value}</p>
    <p class="kpi-note">${k.note}</p>
    <p class="kpi-source">Source: ${k.source}</p>
    <p class="kpi-detail">${k.detail}</p>
  </article>`;
}

function sectionHead(title, intro) {
  return `<header class="page-head"><h2>${title}</h2><p>${intro}</p></header>`;
}

function sourceLine(text) {
  return `<p class="source-line">Source: ${text}</p>`;
}

// --- Overview -------------------------------------------------------------
const INDICATORS = {
  gdp: {
    label: 'Economic growth',
    caption:
      'Real GDP growth, percent year on year. The economy shrank in 2020, then grew above 5% every year from 2022 to 2024.',
    source: 'Statistics Indonesia (BPS)',
    chart: () =>
      lineChart(
        GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value })),
        { label: 'GDP growth 2019 to 2024', color: '#0f4c5c' },
      ),
  },
  inflation: {
    label: 'Inflation',
    caption:
      'Headline consumer price inflation, percent year on year. It stayed inside Bank Indonesia’s 2.5% ± 1 point target band through 2025.',
    source: 'Statistics Indonesia (BPS), monthly CPI',
    chart: () =>
      barChart(
        INFLATION_MONTHLY.map((d) => ({ label: d.label, value: d.value })),
        { label: 'Inflation March to October 2025', color: '#d9a441' },
      ),
  },
  poverty: {
    label: 'Poverty',
    caption:
      'Share of the population below the national poverty line, March of each year. The March 2025 rate of 8.47% is the lowest in over two decades.',
    source: 'BPS National Socio-Economic Survey (Susenas)',
    chart: () =>
      lineChart(
        POVERTY_TREND.map((d) => ({ label: String(d.year), value: d.value })),
        { label: 'Poverty rate 2014 to 2025', color: '#2e7d6b' },
      ),
  },
};

export function renderOverview(root) {
  root.innerHTML = `
    ${sectionHead(
      'Indonesia in numbers',
      'The headline statistics for Indonesia — population, the economy, prices, work and poverty — each with its source and year. Pick an indicator to redraw the chart.',
    )}
    <section class="kpi-grid" aria-label="Headline indicators">
      ${HEADLINE.map(kpiCard).join('')}
    </section>
    <section class="panel">
      <div class="panel-head">
        <h3 id="chart-title">Economic growth</h3>
        <div class="switcher" role="group" aria-label="Choose indicator">
          <button type="button" data-indicator="gdp" class="active">Growth</button>
          <button type="button" data-indicator="inflation">Inflation</button>
          <button type="button" data-indicator="poverty">Poverty</button>
        </div>
      </div>
      <div id="main-chart"></div>
      <p id="chart-caption" class="caption"></p>
      ${sourceLine('Statistics Indonesia (BPS)')}
    </section>
    <section class="panel">
      <h3>Where people live</h3>
      <p class="caption">More than half of Indonesians live on Java. The six most populous provinces, mid-2025 estimates:</p>
      ${hbarChart(
        PROVINCES.slice(0, 6).map((p) => ({
          label: p.name,
          value: p.population,
          display: p.population.toFixed(1) + 'm',
        })),
        { label: 'Most populous provinces' },
      )}
      ${sourceLine('Statistics Indonesia (BPS), mid-2025 provincial estimates')}
      <p><a class="text-link" href="#/population">See the full provincial table →</a></p>
    </section>`;
  const chartBox = root.querySelector('#main-chart');
  const caption = root.querySelector('#chart-caption');
  const title = root.querySelector('#chart-title');
  const buttons = [...root.querySelectorAll('[data-indicator]')];
  function show(key) {
    const ind = INDICATORS[key];
    chartBox.innerHTML = ind.chart();
    caption.textContent = ind.caption;
    title.textContent = ind.label;
    buttons.forEach((b) => b.classList.toggle('active', b.dataset.indicator === key));
  }
  buttons.forEach((b) => b.addEventListener('click', () => show(b.dataset.indicator)));
  show('gdp');
}

// --- Economy --------------------------------------------------------------
export function renderEconomy(root) {
  root.innerHTML = `
    ${sectionHead(
      'Economy',
      'How fast Indonesia grows, how big the economy is, and what it sells to the world.',
    )}
    <section class="panel">
      <div class="panel-head">
        <h3 id="gdp-title">Real GDP growth, 2019–2024</h3>
        <div class="switcher" role="group" aria-label="Chart type">
          <button type="button" data-gtype="line" class="active">Line</button>
          <button type="button" data-gtype="bar">Bars</button>
        </div>
      </div>
      <div id="gdp-chart"></div>
      <p class="caption">Percent change on the previous year, constant 2010 prices. Growth rebounded to 5.31% in 2022 after the 2020 contraction, then held just above 5%.</p>
      ${sourceLine('Statistics Indonesia (BPS)')}
    </section>
    <div class="two-col">
      <section class="panel">
        <h3>2025 so far</h3>
        ${barChart(
          GDP_QUARTERS_2025.map((d) => ({ label: d.label, value: d.value })),
          { label: 'Quarterly GDP growth 2025', color: '#0f4c5c', height: 260 },
        )}
        <p class="caption">Quarterly growth, percent year on year.</p>
        ${sourceLine('Statistics Indonesia (BPS)')}
      </section>
      <section class="panel">
        <h3>Size of the economy</h3>
        ${barChart(
          GDP_NOMINAL.map((d) => ({
            label: String(d.year),
            value: d.value,
            display: 'Rp ' + d.value.toLocaleString('en-US') + ' tn',
          })),
          { label: 'GDP at current prices', color: '#2e7d6b', height: 260 },
        )}
        <p class="caption">GDP at current prices, Rp trillion. GDP per capita reached Rp 78.6 million in 2024, about US$4,960.</p>
        ${sourceLine('Statistics Indonesia (BPS)')}
      </section>
    </div>
    <div class="two-col">
      <section class="panel">
        <h3>Trade in 2024</h3>
        ${barChart(
          TRADE_2024.map((d) => ({
            label: d.label,
            value: d.value,
            display: 'US$' + d.value.toFixed(1) + ' bn',
          })),
          { label: 'Exports and imports 2024', color: '#d9a441', height: 260 },
        )}
        <p class="caption">Merchandise exports US$264.7 billion against imports of US$233.7 billion — a surplus of US$31.0 billion.</p>
        ${sourceLine('BPS / customs trade data, 2024')}
      </section>
      <section class="panel">
        <h3>What Indonesia exports</h3>
        ${hbarChart(
          EXPORT_GROUPS.map((g) => ({
            label: g.label,
            value: g.value,
            display: g.value.toFixed(1) + '%',
          })),
          { label: 'Export product groups', labelWidth: 210, rowHeight: 44 },
        )}
        <p class="caption">Share of total goods exports by product group, 2024.</p>
        ${sourceLine('CEPII BACI reconciled trade data, 2024')}
      </section>
    </div>`;
  const box = root.querySelector('#gdp-chart');
  const title = root.querySelector('#gdp-title');
  const buttons = [...root.querySelectorAll('[data-gtype]')];
  function show(type) {
    const pts = GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value }));
    box.innerHTML =
      type === 'bar'
        ? barChart(pts, { label: 'GDP growth 2019 to 2024', color: '#0f4c5c' })
        : lineChart(pts, { label: 'GDP growth 2019 to 2024', color: '#0f4c5c' });
    title.textContent =
      type === 'bar' ? 'Real GDP growth, 2019–2024 (bars)' : 'Real GDP growth, 2019–2024';
    buttons.forEach((b) => b.classList.toggle('active', b.dataset.gtype === type));
  }
  buttons.forEach((b) => b.addEventListener('click', () => show(b.dataset.gtype)));
  show('line');
}

// --- Population -----------------------------------------------------------
export function renderPopulation(root) {
  root.innerHTML = `
    ${sectionHead(
      'Population',
      '284.7 million people across 38 provinces and more than 17,000 islands — the world’s fourth largest population.',
    )}
    <div class="two-col">
      <section class="panel">
        <h3>Age structure, 2025</h3>
        <div class="donut-wrap">
          ${donutChart(AGE_STRUCTURE, {
            label: 'Age structure 2025',
            centre: '68.3%',
            centreLabel: 'of working age',
          })}
          <ul class="legend">
            ${AGE_STRUCTURE.map(
              (s) =>
                `<li><span class="swatch" style="background:${s.color}"></span>${s.label}: <strong>${s.value}%</strong></li>`,
            ).join('')}
          </ul>
        </div>
        <p class="caption">Median age 31.4 years; fertility 2.13 children per woman — just above replacement level. The working-age share is 68.94%.</p>
        ${sourceLine('UN World Population Prospects 2024; BPS SUPAS 2025')}
      </section>
      <section class="panel">
        <h3>Population by island group</h3>
        ${hbarChart(
          ISLAND_SHARES.map((s) => ({
            label: s.label,
            value: s.value,
            display: s.value.toFixed(2) + '%',
          })),
          { label: 'Share of population by island group', labelWidth: 170, rowHeight: 44 },
        )}
        <p class="caption">Java holds 55.65% of the population on about 7% of the land.</p>
        ${sourceLine('BPS / civil registration data, 2025')}
      </section>
    </div>
    <section class="panel">
      <div class="panel-head">
        <h3>Provinces — ten most populous</h3>
        <label class="search-label">Search <input id="prov-search" type="search" placeholder="e.g. Java" aria-label="Search provinces"></label>
      </div>
      <div class="table-tools">
        <span>Sort by:</span>
        <button type="button" data-sort="population" class="active">Population</button>
        <button type="button" data-sort="density">Density</button>
        <button type="button" data-sort="name">Name</button>
      </div>
      <div class="table-wrap">
        <table id="prov-table">
          <thead><tr><th>Province</th><th>Capital</th><th>Population (m)</th><th>Density (per km²)</th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
      <p class="caption" id="prov-count"></p>
      ${sourceLine('Statistics Indonesia (BPS), mid-2025 provincial estimates')}
    </section>
    <section class="panel facts">
      <h3>Country facts</h3>
      <dl class="fact-grid">
        ${COUNTRY_FACTS.map(
          (f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd><dd class="fact-note">${f.note}</dd></div>`,
        ).join('')}
      </dl>
    </section>`;
  const tbody = root.querySelector('#prov-table tbody');
  const count = root.querySelector('#prov-count');
  const search = root.querySelector('#prov-search');
  const sortButtons = [...root.querySelectorAll('[data-sort]')];
  let sortKey = 'population';
  function draw() {
    const q = search.value.trim().toLowerCase();
    const rows = PROVINCES.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q),
    ).sort((a, b) =>
      sortKey === 'name'
        ? a.name.localeCompare(b.name)
        : b[sortKey] - a[sortKey],
    );
    tbody.innerHTML = rows
      .map(
        (p) =>
          `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.population.toFixed(2)}</td><td>${p.density.toLocaleString('en-US')}</td></tr>`,
      )
      .join('');
    count.textContent = rows.length
      ? `Showing ${rows.length} of the 10 most populous provinces. Jakarta is the densest province in the country at 16,155 people per km².`
      : 'No province matches that search.';
  }
  sortButtons.forEach((b) =>
    b.addEventListener('click', () => {
      sortKey = b.dataset.sort;
      sortButtons.forEach((x) => x.classList.toggle('active', x === b));
      draw();
    }),
  );
  search.addEventListener('input', draw);
  draw();
}

// --- Prices ---------------------------------------------------------------
export function renderPrices(root) {
  root.innerHTML = `
    ${sectionHead(
      'Prices',
      'Inflation as households feel it — the headline rate, its components, and the target it is judged against.',
    )}
    <section class="panel">
      <h3>Headline inflation, March – October 2025</h3>
      ${barChart(
        INFLATION_MONTHLY.map((d) => ({ label: d.label, value: d.value })),
        { label: 'Monthly inflation 2025', color: '#d9a441' },
      )}
      <p class="caption">Consumer Price Index inflation, percent year on year. October 2025 printed 2.86%, up from 2.65% in September, inside Bank Indonesia’s 2.5% ± 1 point target band.</p>
      ${sourceLine('Statistics Indonesia (BPS), CPI base year 2022 = 100')}
    </section>
    <section class="panel">
      <h3>What drove October 2025 inflation</h3>
      <table>
        <thead><tr><th>Component</th><th>Year on year</th><th>Why it moved</th></tr></thead>
        <tbody>
          ${INFLATION_COMPONENTS.map(
            (c) => `<tr><td>${c.label}</td><td>${c.value.toFixed(2)}%</td><td>${c.note}</td></tr>`,
          ).join('')}
        </tbody>
      </table>
      <p class="caption">Volatile food ran hottest at 6.59%, led by eggs, chicken meat and red chillies; gold prices pushed core inflation to 2.36%.</p>
      ${sourceLine('Statistics Indonesia (BPS), October 2025 release')}
    </section>
    <section class="panel">
      <h3>Reading the numbers</h3>
      <p>Bank Indonesia targets inflation of 2.5% a year, with a band of one point either side (1.5%–3.5%). A reading inside the band means the central bank is, by its own measure, on target. Food prices move the headline most from month to month, so the core rate — which strips out volatile food and administered prices — is the cleaner guide to underlying pressure.</p>
    </section>`;
}

// --- People ---------------------------------------------------------------
export function renderPeople(root) {
  root.innerHTML = `
    ${sectionHead(
      'People',
      'Work, poverty and living standards — who has a job, who lives below the poverty line, and how fast that is changing.',
    )}
    <section class="panel">
      <h3>Poverty is falling — slowly</h3>
      ${lineChart(
        POVERTY_TREND.map((d) => ({ label: String(d.year), value: d.value })),
        { label: 'Poverty rate 2014 to 2025', color: '#2e7d6b' },
      )}
      <p class="caption">Share of the population below the national poverty line, March of each year. The rate fell from 11.25% in March 2014 to 8.47% in March 2025 — 23.85 million people, the lowest in over two decades.</p>
      ${sourceLine('BPS National Socio-Economic Survey (Susenas), 2014–2025')}
    </section>
    <div class="two-col">
      <section class="panel">
        <h3>Urban and rural, March 2025</h3>
        ${hbarChart(
          [
            { label: 'Rural areas', value: 11.03, display: '11.03%' },
            { label: 'National', value: 8.47, display: '8.47%' },
            { label: 'Urban areas', value: 6.73, display: '6.73%' },
          ],
          { label: 'Poverty by area', labelWidth: 110, rowHeight: 48, color: '#2e7d6b' },
        )}
        <p class="caption">The poverty line in March 2025 was Rp 609,160 per person per month — Rp 629,561 in cities and Rp 580,349 in villages.</p>
        ${sourceLine('BPS, Poverty Profile March 2025')}
      </section>
      <section class="panel">
        <h3>Work</h3>
        <dl class="stat-list">
          <div><dt>Open unemployment</dt><dd>4.76% <span>— February 2025, down from 4.82% a year earlier</span></dd></div>
          <div><dt>Labour force</dt><dd>143.1 million <span>— 2024 estimate</span></dd></div>
          <div><dt>Youth unemployment (15–24)</dt><dd>13.1% <span>— 2024 estimate</span></dd></div>
          <div><dt>Extreme poverty</dt><dd>0.85% <span>— 2.38 million people, March 2025</span></dd></div>
        </dl>
        <p class="caption">Unemployment has stayed below 5% since February 2024.</p>
        ${sourceLine('Statistics Indonesia (BPS)')}
      </section>
    </div>`;
}

// --- Sources --------------------------------------------------------------
export function renderSources(root) {
  root.innerHTML = `
    ${sectionHead(
      'Sources and method',
      'Every figure on this site comes from a published release. Where two sources disagree, the site says which one it used.',
    )}
    <section class="panel">
      <h3>Where the numbers come from</h3>
      <ul class="source-list">
        <li><strong>Statistics Indonesia (BPS)</strong> — GDP, growth, inflation, unemployment, poverty and trade. Releases used: GDP 2024 (February 2025), Q1–Q3 2025 growth, CPI October 2025, unemployment February 2025, Poverty Profile March 2025.</li>
        <li><strong>BPS Inter-Census Population Survey (SUPAS) 2025</strong> — population 284.7 million, working-age share 68.94%, fertility 2.13.</li>
        <li><strong>BPS National Socio-Economic Survey (Susenas)</strong> — the poverty series, 2014–2025.</li>
        <li><strong>Bank Indonesia</strong> — the 2.5% ± 1 point inflation target band.</li>
        <li><strong>UN World Population Prospects 2024</strong> — age structure and median age 31.4 years.</li>
        <li><strong>CEPII BACI</strong> — export product-group shares, reconciled customs data for 2024.</li>
        <li><strong>Ministry of Home Affairs civil registration</strong> — 288.3 million people at end-2025, island-group shares.</li>
      </ul>
      <h3>Notes</h3>
      <p>Population figures differ slightly between sources because BPS survey estimates and civil-registration counts measure different things; this site uses the BPS survey figure (284.7 million) as its headline and notes the registration count alongside it. Trade totals use merchandise trade as reported by BPS and customs; reconciled partner data (BACI) can give a different total. Figures are shown as published; nothing is rounded beyond one decimal place except where the source itself rounds.</p>
      <p class="caption">NusaData is an independent statistics site built for the make.fun national statistics competition. It is not affiliated with Statistics Indonesia (BPS) or any government body.</p>
    </section>`;
}
