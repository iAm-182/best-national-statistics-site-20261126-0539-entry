// NusaStat router: hash routes, one per section, each reached by a link in
// the header. After each render the page's controls are wired up, so every
// control on screen does what it says — the search boxes filter live, the
// year selector re-reads the data, the sort buttons re-order the table, and
// the chart switch re-draws the chart.
//
//   #/              overview — headline indicators, growth chart, topics
//   #/population    population, age structure, provinces
//   #/economy       growth, inflation, sectors, trade (year selector)
//   #/employment    unemployment, labour force
//   #/health        life expectancy, HDI, poverty
//   #/education     literacy, schooling, PISA
//   #/sources       sources & methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { economy, education, employment, health, missing, mountCharts, overview, population, sourcesPage, state } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');

const PAGES = {
  '/': { title: 'NusaStat — Indonesia in numbers', view: overview },
  '/population': { title: 'Population | NusaStat', view: population },
  '/economy': { title: 'Economy | NusaStat', view: economy },
  '/employment': { title: 'Jobs | NusaStat', view: employment },
  '/health': { title: 'Health & wellbeing | NusaStat', view: health },
  '/education': { title: 'Education | NusaStat', view: education },
  '/sources': { title: 'Sources & methods | NusaStat', view: sourcesPage },
};

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return PAGES[hash] ? hash : null;
}

function render() {
  window.__shotReady = false;
  const r = route();
  const page = r ? PAGES[r] : null;
  document.title = page ? page.title : 'Page not found | NusaStat';
  app.innerHTML = page ? page.view() : missing();
  if (page) mountCharts(app, r);
  for (const link of nav.querySelectorAll('a')) {
    link.setAttribute('aria-current', link.getAttribute('href') === `#${r ?? ''}` ? 'page' : 'false');
  }
  wireControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  // Overview search: filters the indicator cards and topic cards live.
  const overviewSearch = document.getElementById('overview-search');
  if (overviewSearch) {
    overviewSearch.addEventListener('input', () => {
      state.overviewQuery = overviewSearch.value;
      const pos = overviewSearch.selectionStart;
      render();
      const again = document.getElementById('overview-search');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  }
  const clear = app.querySelector('[data-clear-search]');
  if (clear) clear.addEventListener('click', () => { state.overviewQuery = ''; render(); });

  // Chart type switch, on the overview and economy pages.
  for (const btn of app.querySelectorAll('[data-chart-type]')) {
    btn.addEventListener('click', () => {
      state.economyChart = btn.getAttribute('data-chart-type');
      render();
    });
  }

  // Province search + sort, on the population page.
  const provinceSearch = document.getElementById('province-search');
  if (provinceSearch) {
    provinceSearch.addEventListener('input', () => {
      state.populationQuery = provinceSearch.value;
      const pos = provinceSearch.selectionStart;
      render();
      const again = document.getElementById('province-search');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  }
  for (const btn of app.querySelectorAll('[data-sort]')) {
    btn.addEventListener('click', () => {
      state.populationSort = btn.getAttribute('data-sort');
      render();
    });
  }

  // Year selector, on the economy page: re-reads every series for that year.
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.economyYear = Number(yearSelect.value);
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
