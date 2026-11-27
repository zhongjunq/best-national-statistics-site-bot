// NationStat boot and router.
//
// The site is a small hash-routed app: every page is a link (#/, #/trends,
// #/compare, #/country/USA, #/about), so the back button and bookmarks
// work, and each view renders into <main id="view"> from the dataset.
// Views live in their own files, one job each; this file only decides
// which view runs for the current hash.

import { renderOverview } from './views-overview.js';
import { renderTrends } from './views-trends.js';
import { renderCompare } from './views-compare.js';
import { renderCountry } from './views-country.js';
import { renderAbout } from './views-about.js';

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.main-nav a')];

function setActiveNav(route) {
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.route === route);
  });
}

function route() {
  const hash = window.location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const page = parts[0] ?? '';
  window.scrollTo(0, 0);
  try {
    if (page === '' ) {
      setActiveNav('');
      renderOverview(view);
    } else if (page === 'trends') {
      setActiveNav('trends');
      renderTrends(view);
    } else if (page === 'compare') {
      setActiveNav('compare');
      renderCompare(view);
    } else if (page === 'country' && parts[1]) {
      setActiveNav('');
      renderCountry(view, parts[1].toUpperCase());
    } else if (page === 'about') {
      setActiveNav('about');
      renderAbout(view);
    } else {
      setActiveNav('');
      renderOverview(view);
    }
  } catch (error) {
    console.error(error);
    view.innerHTML =
      '<h1>Something went wrong</h1>' +
      '<p>This page could not be rendered. Please go back to the ' +
      '<a href="#/">overview</a>.</p>';
  }
}

window.addEventListener('hashchange', route);
route();
