// NusaData router — hash routes, one page per section, no page reload.
// The nav highlights the current section; unknown routes fall back to
// the overview. Views are rendered by views.js.

import {
  renderOverview,
  renderEconomy,
  renderPopulation,
  renderPrices,
  renderPeople,
  renderSources,
} from './views.js';

const ROUTES = {
  '/overview': renderOverview,
  '/economy': renderEconomy,
  '/population': renderPopulation,
  '/prices': renderPrices,
  '/people': renderPeople,
  '/sources': renderSources,
};

const NAV = [...document.querySelectorAll('.site-nav a')];
const view = document.getElementById('view');

function currentRoute() {
  const hash = window.location.hash || '#/overview';
  const path = hash.slice(1);
  return ROUTES[path] ? path : '/overview';
}

function render() {
  const path = currentRoute();
  const renderPage = ROUTES[path];
  renderPage(view);
  for (const link of NAV) {
    link.classList.toggle('active', link.getAttribute('href') === '#' + path);
    if (link.getAttribute('href') === '#' + path) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
