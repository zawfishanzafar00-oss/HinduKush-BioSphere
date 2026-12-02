
/* Standalone offline Chitral map + network-status repair.
   Deliberately independent of script.js so a runtime error in the main UI
   cannot prevent the regional map or connection indicator from working. */
(() => {
  'use strict';

  const studyAreas = [

  {

    name: 'Torkhow Valley',

    coords: [36.45309, 72.42228],

    note: 'Upper Chitral biodiversity research area.',

    flora: [

      'Himalayan birch — Betula utilis',

      'Juniper — Juniperus excelsa',

      'Willow — Salix spp.',

      'Poplar — Populus spp.',

      'Ephedra — Ephedra spp.',

      'Artemisia — Artemisia spp.'

    ],

    fauna: [

      'Snow leopard — Panthera uncia',

      'Himalayan ibex — Capra sibirica',

      'Grey wolf — Canis lupus',

      'Golden jackal — Canis aureus',

      'Red fox — Vulpes vulpes',

      'Long-tailed marmot — Marmota caudata',

      'Cape hare — Lepus capensis',

      'Himalayan snowcock — Tetraogallus himalayensis',

      'Chukar — Alectoris chukar'

    ],

    research: 'Din and Nawaz (2011), based on field surveys conducted in 2007.',

    source: 'https://psa.pastic.gov.pk/article/2478/status-of-snow-leopard-and-prey-species-in-torkhow-valley-district-chitral-pakistan'

  },

  {

    name: 'Terich Valley',

    coords: [36.34458, 72.13311],

    note: 'Upper Chitral biodiversity research area, extending towards Tirich Mir.',

    flora: [

      'Himalayan birch — Betula utilis',

      'Sea buckthorn — Hippophae rhamnoides',

      'Willow — Salix acmophylla',

      'Wild thyme — Thymus linearis',

      'Common wormwood — Artemisia absinthium',

      'Stinging nettle — Urtica dioica',

      'Wild mint — Mentha longifolia',

      'Ephedra — Ephedra gerardiana',

      'Astragalus species — Astragalus spp.',

      'Kobresia species — Kobresia spp.'

    ],

    fauna: [

      'Snow leopard — Panthera uncia',

      'Siberian ibex — Capra sibirica',

      'Brown bear — Ursus arctos',

      'Eurasian lynx — Lynx lynx',

      'Red fox — Vulpes vulpes',

      'Grey wolf — Canis lupus',

      'Himalayan monal — Lophophorus impejanus',

      'Golden eagle — Aquila chrysaetos'

    ],

    research: 'Floristic survey (2017–2019): 445 plant species, 272 genera and 71 families. Irano-Turanian was the dominant chorotype. Fauna entries are regional reports requiring locality-specific verification.',

    source: 'https://doi.org/10.36899/JAPS.2021.6.0376'

  },

  {

    name: 'Reshun',

    coords: [36.15365, 72.09928],

    note: 'Reshun biodiversity and geological research area, Upper Chitral.',

    flora: [

      'Juniper — Juniperus spp.',

      'Himalayan birch — Betula utilis',

      'Willow — Salix spp.',

      'Wild rose — Rosa spp.',

      'Mulberry — Morus spp.',

      'Walnut — Juglans regia',

      'Apricot — Prunus armeniaca',

      'Apple — Malus domestica'

    ],

    fauna: [

      'Snow leopard — Panthera uncia',

      'Siberian ibex — Capra sibirica',

      'Himalayan lynx — Lynx lynx',

      'Tibetan wolf — Canis lupus chanco',

      'Chukar — Alectoris chukar',

      'Himalayan griffon vulture — Gyps himalayensis',

      'Bearded vulture — Gypaetus barbatus'

    ],

    research: 'Flora and fauna entries are regional research leads supplied for Reshun. Species-level occurrence requires locality-specific verification. Geological formations and fossils should be displayed in a separate geology layer.',

    source: ''

  },

  {

    name: 'Lotkuh Valley',

    coords: [35.99301, 71.55936],

    note: 'Lotkuh ethnobotanical and biodiversity research area.',

    flora: [

      'Astragalus — Astragalus oihorensis',

      'Astragalus — Astragalus owirensis',

      'Cicer — Cicer nuristanicum',

      'Geranium — Geranium parmiricum',

      'Rochelia — Rochelia chitralensis',

      'Oriental plane — Platanus orientalis',

      'Walnut — Juglans regia',

      'Capparis — Capparis spinosa',

      'White mulberry — Morus alba',

      'Wild thyme — Thymus linearis',

      'Holm oak — Quercus baloot'

    ],

    fauna: [],

    research: '2024 ethnobotanical study documented 150 plant species across 59 families, based on interviews and workshops with 120 local respondents. Traditional-use reports are not population counts.',

    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10865068/'

  },

  {

    name: 'Laspur Valley',

    coords: [36.04784, 72.46796],

    note: 'Laspur Valley floristic and wildlife research area.',

    flora: [

      'Astragalus — Astragalus spp.',

      'Artemisia — Artemisia spp.',

      'Nepeta — Nepeta spp.',

      'Potentilla — Potentilla spp.',

      'Allium — Allium spp.',

      'Birch — Betula spp.',

      'Juniper — Juniperus spp.',

      'Willow — Salix spp.'

    ],

    fauna: [

      'Himalayan brown bear — Ursus arctos isabellinus',

      'Kashmir markhor — Capra falconeri',

      'Siberian ibex — Capra sibirica',

      'Ladakh urial — Ovis vignei',

      'Snow leopard — Panthera uncia',

      'Golden eagle — Aquila chrysaetos',

      'Eurasian griffon vulture — Gyps fulvus'

    ],

    research: 'Floristic study documented 376 vascular plant species, 62 families and 210 genera. Wildlife entries are regional reports requiring locality-specific verification.',

    source: 'https://www.researchgate.net/publication/376_Floristic_studies_biological_spectrum_and_phenology_of_Laspur_Valley'

  },

  {

    name: 'Lower Chitral',

    coords: [35.85, 71.78],

    note: 'Lower Chitral biodiversity research area, including Chitral Gol National Park.',

    flora: [

      'Deodar cedar — Cedrus deodara',

      'Oak — Quercus spp.',

      'Chilgoza pine — Pinus gerardiana',

      'Kail pine — Pinus wallichiana',

      'Wild almond — Prunus spp.'

    ],

    fauna: [

      'Kashmir markhor — Capra falconeri',

      'Himalayan lynx — Lynx lynx isabellinus',

      'Grey wolf — Canis lupus',

      'Red fox — Vulpes vulpes',

      'Golden jackal — Canis aureus',

      'Stone marten — Martes foina',

      'Cape hare — Lepus capensis',

      'Leopard cat — Prionailurus bengalensis',

      'Himalayan monal — Lophophorus impejanus',

      'Chukar — Alectoris chukar',

      'Himalayan snowcock — Tetraogallus himalayensis'

    ],

    research: 'Chitral Gol camera-trap survey (2019) documented mammals and birds including markhor, lynx, wolf, fox, jackal, stone marten, monal, chukar and snowcock. These are park records, not records for every part of Lower Chitral. Snow leopard was not detected in that particular survey.',

    source: 'https://researcherslinks.com/current-issues/Relative-Abundance-Mammalian-Fauna-Chitral-Gol-National-Park-Pakistan/20/1/5508/html'

  },

  {

    name: 'Mastuj Valley',

    coords: [36.28356, 72.51942],

    note: 'Mastuj Valley alpine flora and fauna research area.',

    flora: [

      'Birch — Betula spp.',

      'Juniper — Juniperus excelsa',

      'Willow — Salix spp.',

      'Wild rose — Rosa spp.',

      'Ephedra — Ephedra spp.',

      'Artemisia — Artemisia spp.',

      'Ribes — Ribes spp.',

      'Acantholimon — Acantholimon spp.'

    ],

    fauna: [

      'Markhor — Capra falconeri',

      'Snow leopard — Panthera uncia',

      'Himalayan lynx — Lynx lynx'

    ],

    research: 'Flora inventory documented 571 plant species across 82 families and 334 genera. Alpine vegetation research identified seven plant communities. Fauna entries are reported regional records awaiting locality-specific verification.',

    source: 'https://inis.iaea.org/records/x7g4q-25e06'

  },

  {

    name: 'Mulkhow Valley',

    coords: [36.193173, 72.143999],

    note: 'Upper Chitral medicinal-plant and ethnobotanical research area.',

    flora: [

      'Medicinal herbs — multiple documented species',

      'Medicinal shrubs — multiple documented species',

      'Medicinal trees — multiple documented species',

      'Poplar — Populus spp. (locally planted)',

      'Robinia — Robinia pseudoacacia (locally planted)'

    ],

    fauna: [],

    research: 'One medicinal-plant study documented 41 species from 38 genera and 26 families. A separate ethnobotanical study documented 60 useful plant taxa. Poplar and Robinia are included as locally planted trees, not confirmed native wild flora.',

    source: 'https://academicjournals.org/journal/JMPR/article-in-press-abstract/ethno_botanical_perspective_of_medicinal_plants_in_mulkhow_valley'

  }

];
  const protectedAreas = [
    {
      name: 'Chitral Gol National Park',
      coords: [35.933, 71.667],
      note: 'Protected-area reference documented in published sources. This marker is generalized and does not represent a live wildlife sighting.',
      source: 'https://www.pakbs.org/pjbot/PDFs/45%28S1%29/75.pdf'
    },
    {
      name: 'Chitral Bashkar Garmchashm Biosphere Reserve',
      coords: [35.9337, 71.6487],
      note: 'UNESCO biosphere-reserve reference area. This marker is generalized and does not represent a live wildlife sighting.',
      source: 'https://www.unesco.org/en/mab/chitral-bashkar-garmchashm'
    }
  ];

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])
  );

  function updateConnection() {
    const el = document.getElementById('connection-status');
    if (!el) return;
    el.textContent = navigator.onLine ? '● Online' : '● Offline';
    el.classList.toggle('is-offline', !navigator.onLine);
    el.setAttribute('aria-label', navigator.onLine
      ? 'Browser reports a network connection'
      : 'Browser reports no network connection');
  }

  function addStyles() {
    if (document.getElementById('hk-offline-map-standalone-style')) return;
    const style = document.createElement('style');
    style.id = 'hk-offline-map-standalone-style';
    style.textContent = `
      #regional-map{min-height:560px!important;height:auto!important;background:#e8eadc!important;border-radius:14px;overflow:hidden}
      #regional-map .hk-offline-map{padding:15px;color:#183b2c;font-family:inherit}
      .hk-offline-map .hk-map-head{display:flex;justify-content:space-between;gap:12px;align-items:center;margin-bottom:12px}
      .hk-offline-map .hk-map-head b{display:block;font-size:18px}
      .hk-offline-map .hk-map-head small{display:block;color:#557064;font-size:12px;margin-top:3px}
      .hk-offline-map .hk-ready{background:#d6e8d6;border-radius:20px;padding:7px 10px;font-size:11px;font-weight:800;white-space:nowrap}
      .hk-offline-map .hk-map-grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(230px,.85fr);gap:12px}
      .hk-offline-map svg{display:block;width:100%;height:auto;border:1px solid #a7b8a2;border-radius:12px;background:#dfe8d9}
      .hk-offline-map .map-pin{cursor:pointer;outline:none}
      .hk-offline-map .map-pin .halo{fill:white;opacity:.8}
      .hk-offline-map .map-pin .dot{fill:#1e6749;stroke:white;stroke-width:3}
      .hk-offline-map .map-pin.protected .dot{fill:#b36a2e}
      .hk-offline-map .map-pin text{fill:white;font-size:11px;font-weight:800;pointer-events:none}
      .hk-offline-map .map-pin.selected .halo{fill:#f3c45b;opacity:.9}
      .hk-offline-map .map-pin.selected .dot{stroke:#f3c45b;stroke-width:5}
      .hk-offline-map .map-list{background:#f7f7ef;border:1px solid #d0d9c9;border-radius:12px;padding:10px;min-width:0}
      .hk-offline-map .map-list h3{font-size:14px;margin:0 0 8px}
      .hk-offline-map .map-buttons{display:grid;gap:5px;max-height:240px;overflow:auto}
      .hk-offline-map .map-place{display:flex;gap:8px;align-items:center;text-align:left;border:1px solid transparent;background:#edf1e8;color:#234333;border-radius:8px;padding:7px;cursor:pointer;font:inherit}
      .hk-offline-map .map-place.active{border-color:#317653;background:#dceadd}
      .hk-offline-map .map-number{display:grid;place-items:center;flex:0 0 24px;height:24px;border-radius:50%;background:#1e6749;color:white;font-size:11px;font-weight:800}
      .hk-offline-map .map-place.protected .map-number{background:#b36a2e}
      .hk-offline-map .map-place b{display:block;font-size:12px}
      .hk-offline-map .map-place small{display:block;color:#62776a;font-size:10px}
      .hk-offline-map .map-detail{background:white;border-radius:9px;padding:10px;margin-top:9px;font-size:12px;max-height:245px;overflow:auto}
      .hk-offline-map .map-detail h4{margin:8px 0 3px}
      .hk-offline-map .map-detail ul{margin:3px 0;padding-left:18px}
      .hk-offline-map .map-detail a{color:#176342;font-weight:700}
      .hk-offline-map .map-disclaimer{font-size:11px;color:#50695b;margin:9px 1px 0}
      @media(max-width:760px){.hk-offline-map .hk-map-grid{grid-template-columns:1fr}.hk-offline-map .map-buttons{grid-template-columns:repeat(2,minmax(0,1fr));max-height:230px}}
      @media(max-width:430px){.hk-offline-map .map-buttons{grid-template-columns:1fr}.hk-offline-map .hk-map-head{align-items:flex-start;flex-direction:column}}
    `;
    document.head.appendChild(style);
  }

  function renderMap() {
    const host = document.getElementById('regional-map');
    if (!host) return;
    if (host.dataset.offlineMapRendered === 'yes') return;

    try {
      addStyles();
      const points = studyAreas.map((p, i) => ({...p, type:'study', n:i+1}))
        .concat(protectedAreas.map((p, i) => ({...p, type:'protected', n:studyAreas.length+i+1, flora:[], fauna:[], research:''})));

      const lats = points.map(p => p.coords[0]);
      const lons = points.map(p => p.coords[1]);
      const minLat = Math.min(...lats) - 0.07, maxLat = Math.max(...lats) + 0.07;
      const minLon = Math.min(...lons) - 0.09, maxLon = Math.max(...lons) + 0.09;
      const xy = ([lat, lon]) => ({
        x: 48 + ((lon-minLon)/(maxLon-minLon))*804,
        y: 38 + ((maxLat-lat)/(maxLat-minLat))*455
      });

      const pins = points.map(p => {
        const q = xy(p.coords);
        const cls = p.type === 'protected' ? 'protected' : '';
        return `<g class="map-pin ${cls}" data-index="${p.n-1}" tabindex="0" role="button" aria-label="${escapeHTML(p.name)}">
          <circle class="halo" cx="${q.x}" cy="${q.y}" r="17"></circle>
          <circle class="dot" cx="${q.x}" cy="${q.y}" r="11"></circle>
          <text x="${q.x}" y="${q.y+4}" text-anchor="middle">${p.n}</text>
        </g>`;
      }).join('');

      const buttons = points.map((p, i) => `<button type="button" class="map-place ${p.type==='protected'?'protected':''}" data-index="${i}">
        <span class="map-number">${p.n}</span><span><b>${escapeHTML(p.name)}</b><small>${p.type==='protected'?'Protected-area reference':'Biodiversity study area'}</small></span>
      </button>`).join('');

      host.innerHTML = `<div class="hk-offline-map">
        <div class="hk-map-head"><div><b>Chitral · Hindu Kush</b><small>Interactive offline regional orientation map · generalized research locations</small></div><span class="hk-ready">OFFLINE READY</span></div>
        <div class="hk-map-grid">
          <div>
            <svg viewBox="0 0 900 540" role="img" aria-label="Offline schematic map of Chitral showing biodiversity study locations">
              <defs>
                <linearGradient id="hkOfflineBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#edf0df"/><stop offset="1" stop-color="#cbdcc9"/></linearGradient>
                <pattern id="hkOfflineGrid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#829b83" stroke-opacity=".25"/></pattern>
              </defs>
              <rect width="900" height="540" rx="14" fill="url(#hkOfflineBg)"/>
              <rect width="900" height="540" rx="14" fill="url(#hkOfflineGrid)"/>
              <g fill="none" stroke="#91a98e" stroke-width="2" opacity=".55">
                <path d="M-20 105Q100 20 220 105T460 95T700 100T930 90"/>
                <path d="M-20 150Q100 65 220 150T460 140T700 145T930 135"/>
                <path d="M-20 380Q100 295 220 380T460 370T700 375T930 365"/>
                <path d="M-20 425Q100 340 220 425T460 415T700 420T930 410"/>
              </g>
              <path d="M-20 300C100 245 180 335 300 285S480 225 590 275S770 340 930 250" fill="none" stroke="#6a9fb0" stroke-width="9" stroke-linecap="round" opacity=".75"/>
              <path d="M-20 300C100 245 180 335 300 285S480 225 590 275S770 340 930 250" fill="none" stroke="#e0f1ef" stroke-width="2"/>
              <g fill="#607c66" font-family="sans-serif"><text x="28" y="30" font-size="15" font-weight="700">N ↑</text><text x="28" y="516" font-size="11">SCHEMATIC · NOT FOR NAVIGATION</text><text x="700" y="516" font-size="13" font-weight="700">HINDU KUSH</text></g>
              ${pins}
            </svg>
            <div class="map-disclaimer">Green pins: study areas · Brown pins: protected-area references</div>
          </div>
          <aside class="map-list"><h3>Mapped locations</h3><div class="map-buttons">${buttons}</div>
            <div class="map-detail" aria-live="polite"><b>Select a location</b><p>Choose a numbered pin or a location name to view its research notes.</p></div>
          </aside>
        </div>
        <p class="map-disclaimer">Pins are generalized study-area references, not exact species coordinates or live animal sightings. The map and location notes work without internet; external research links require a connection.</p>
      </div>`;

      const detail = host.querySelector('.map-detail');
      const select = index => {
        const p = points[index];
        if (!p) return;
        host.querySelectorAll('.map-place').forEach(el => el.classList.toggle('active', Number(el.dataset.index)===index));
        host.querySelectorAll('.map-pin').forEach(el => el.classList.toggle('selected', Number(el.dataset.index)===index));
        const flora = p.flora?.length ? `<h4>Flora</h4><ul>${p.flora.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul>` : '';
        const fauna = p.fauna?.length ? `<h4>Fauna</h4><ul>${p.fauna.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul>` : '';
        detail.innerHTML = `<b>${escapeHTML(p.name)}</b><p>${escapeHTML(p.note||'Regional reference location.')}</p>${flora}${fauna}${p.research?`<p><b>Research:</b> ${escapeHTML(p.research)}</p>`:''}${p.source?`<a href="${escapeHTML(p.source)}" target="_blank" rel="noopener noreferrer">Read research source ↗</a>`:''}<small>Generalized reference · not a live sighting</small>`;
      };
      host.querySelectorAll('[data-index]').forEach(el => {
        el.addEventListener('click', () => select(Number(el.dataset.index)));
        if (el.tagName.toLowerCase()==='g') el.addEventListener('keydown', e => {
          if (e.key==='Enter' || e.key===' ') { e.preventDefault(); select(Number(el.dataset.index)); }
        });
      });
      host.dataset.offlineMapRendered = 'yes';
      select(0);
    } catch (error) {
      host.dataset.offlineMapRendered = 'error';
      host.innerHTML = '<div style="padding:20px;color:#7a241f;background:#fff4ef;border-radius:12px"><b>Offline map could not render.</b><p>Please refresh the page. The location data is included with the website.</p></div>';
      console.error('[BioSphere offline map]', error);
    }
  }

  function maybeRender() {
    const view = document.getElementById('view-map');
    if (view && (view.classList.contains('active') || getComputedStyle(view).display !== 'none')) {
      renderMap();
    }
  }

  function init() {
    updateConnection();
    window.addEventListener('online', updateConnection);
    window.addEventListener('offline', updateConnection);

    document.addEventListener('click', event => {
      const button = event.target.closest('[data-view="map"],[data-go="map"]');
      if (button) window.setTimeout(renderMap, 120);
    }, true);

    const view = document.getElementById('view-map');
    if (view && window.MutationObserver) {
      new MutationObserver(maybeRender).observe(view, {attributes:true, attributeFilter:['class','style']});
    }
    maybeRender();
    window.setTimeout(maybeRender, 250);
    window.setTimeout(maybeRender, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {once:true});
  } else {
    init();
  }
})();
