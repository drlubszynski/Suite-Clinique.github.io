(() => {
  'use strict';

  const APPS = {
    risques: {
      baseUrl: './apps/risques-implantologie.html',
      title: 'Risques Implantologie — Suite Clinique'
    },
    atb: {
      baseUrl: './apps/atb-has-2026.html',
      title: 'ATB HAS 2026 — Suite Clinique'
    },
    bluetube: {
      baseUrl: './apps/bluetube/index.html',
      title: 'BlueTube — Suite Clinique'
    }
  };

  let activeApp = 'risques';

  function getStoredApp() {
    try {
      return window.localStorage?.getItem('suite-clinique-active-app') || null;
    } catch {
      return null;
    }
  }

  function setStoredApp(appId) {
    try {
      window.localStorage?.setItem('suite-clinique-active-app', appId);
    } catch {
      // Ignore storage failures
    }
  }

  function switchApp(appId, queryStr = '') {
    if (!APPS[appId]) return;
    activeApp = appId;

    document.querySelectorAll('.hub-tab').forEach((btn) => {
      const selected = btn.dataset.app === appId;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
    });

    Object.keys(APPS).forEach((id) => {
      const frame = document.getElementById(`frame-${id}`);
      if (frame) frame.classList.toggle('is-active', id === appId);
    });

    const targetFrame = document.getElementById(`frame-${appId}`);
    const nextUrl = queryStr ? `${APPS[appId].baseUrl}${queryStr.startsWith('?') ? queryStr : `?${queryStr}`}` : APPS[appId].baseUrl;
    if (queryStr && targetFrame) {
      targetFrame.src = nextUrl;
    }

    const directLink = document.getElementById('openDirectLink');
    if (directLink) {
      directLink.href = targetFrame?.getAttribute('src') || nextUrl;
    }

    document.title = APPS[appId].title;
    setStoredApp(appId);
    if (window.location.hash !== `#${appId}`) {
      try {
        history.replaceState(null, '', `#${appId}`);
      } catch {
        window.location.hash = `#${appId}`;
      }
    }
  }

  // Injecte la règle d'intégration propre dans les deux applications HTML locales
  function setupEmbeddedApp(appId) {
    const frame = document.getElementById(`frame-${appId}`);
    if (!frame) return;
    frame.addEventListener('load', () => {
      try {
        const doc = frame.contentDocument;
        if (!doc) return;
        if (!doc.getElementById('hub-embed-style')) {
          const style = doc.createElement('style');
          style.id = 'hub-embed-style';
          style.textContent = `
            nav[aria-label="Mes pages"],
            #projectSwitcher,
            #companionNavLink,
            #companionAtbLink {
              display: none !important;
            }
          `;
          doc.head.appendChild(style);
        }

        // Intercepte les liens croisés entre Risques Implantologie et ATB HAS 2026 pour rester dans l'onglet du portail
        doc.addEventListener('click', (e) => {
          if (e.defaultPrevented) return;
          const link = e.target.closest?.('a[href]');
          if (!link) return;
          const href = link.getAttribute('href') || '';
          if (href.includes('ATB_HAS_2026') || href.includes('ATB-HAS-2026') || href.includes('atb-has-2026')) {
            e.preventDefault();
            const qIdx = href.indexOf('?');
            switchApp('atb', qIdx >= 0 ? href.slice(qIdx) : '');
          } else if (href.includes('Aide_Clinique_Implantologie') || href.includes('Arbre-Decisionnel-Patient-risque') || href.includes('risques-implantologie')) {
            e.preventDefault();
            const qIdx = href.indexOf('?');
            switchApp('risques', qIdx >= 0 ? href.slice(qIdx) : '');
          }
        });
      } catch {
        // Ignore cross-origin safety if ever hosted differently
      }
    });
  }

  document.querySelectorAll('.hub-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchApp(btn.dataset.app));
  });

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (data && data.type === 'suite-switch' && APPS[data.target]) {
      switchApp(data.target, data.search || '');
    }
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (APPS[h]) switchApp(h);
  });

  setupEmbeddedApp('risques');
  setupEmbeddedApp('atb');

  const hashApp = window.location.hash.replace('#', '');
  const initial = APPS[hashApp] ? hashApp : (APPS[getStoredApp()] ? getStoredApp() : 'risques');
  switchApp(initial);
})();
