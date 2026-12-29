(function () {
  'use strict';
  var SEMAINES = window.SEMAINES || [];
  // tous les épisodes à la suite, semaine après semaine
  var EP = [];
  SEMAINES.forEach(function (w, wi) { w.jours.forEach(function (J, k) { EP.push({ w: w, wi: wi, k: k, J: J, id: w.id + '-' + k }); }); });
  // numéro de semaine, sans compter les épisodes spéciaux isolés
  var n = 0; SEMAINES.forEach(function (w) { w.num = w.special ? null : ++n; });
  var S = SEMAINES[0]; // semaine affichée (mise à jour à chaque écran)
  var KEY = 'cesoir-v1';
  // un quiz tous les 3 épisodes terminés ; une bonne réponse repousse la question de 6, 9, 15 puis 24 épisodes
  var TOUS_LES = 3, PAR_QUIZ = 5;
  var INTERVALLES = [1, 6, 9, 15, 24];
  var app = document.getElementById('app');
  // une photo introuvable : on cache le cadre plutôt que d'afficher une image cassée
  document.addEventListener('error', function (e) { var f = e.target && e.target.closest && e.target.closest('.portrait'); if (f) f.style.display = 'none'; }, true);
  var params = new URLSearchParams(location.search);
  // adresse du relais Cloudflare qui interroge Claude (vide = bouton caché)
  var RELAIS = 'https://epopee-relais.melanie-e97.workers.dev/';
  var decalage = parseInt(params.get('decalage') || '0', 10) || 0; // pour tester : ?decalage=3

  // ---------- état ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  var st = load();
  function save() { localStorage.setItem(KEY, JSON.stringify(st)); }
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function now() { var d = new Date(); d.setDate(d.getDate() + decalage); return d; }
  function today() { return ymd(now()); }
  function addDays(s, n) { var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return ymd(d); }
  function diffDays(a, b) { var pa = a.split('-'), pb = b.split('-'); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 864e5); }
  if (!st.start) { st.start = ymd(new Date()); st.done = {}; st.cards = {}; st.mode = 'auto'; st.quiz = {}; save(); }
  st.done = st.done || {}; st.cards = st.cards || {}; st.quiz = st.quiz || {};
  // épisodes terminés (on peut en enchaîner plusieurs le même soir)
  if (!Array.isArray(st.faits)) {
    st.faits = [];
    Object.keys(st.done).forEach(function (k) { if (st.faits.indexOf(st.done[k]) < 0) st.faits.push(st.done[k]); });
  }
  // version 2 : épisodes nommés par semaine, révisions comptées en épisodes et plus en jours
  if (st.v !== 2) {
    st.faits = st.faits.map(function (x) { return typeof x === 'number' ? 'chili-' + x : x; });
    Object.keys(st.done).forEach(function (k) { if (typeof st.done[k] === 'number') st.done[k] = 'chili-' + st.done[k]; });
    var nc = {};
    Object.keys(st.cards).forEach(function (id) {
      var c = st.cards[id];
      var nid = /^\d+-\d+$/.test(id) ? 'chili-' + id : id;
      // les questions déjà en attente reviennent dès la prochaine fois
      nc[nid] = { box: c.box || 0, due: typeof c.due === 'number' ? c.due : st.faits.length };
    });
    st.cards = nc; st.v = 2;
    save();
  }
  function seances() { return st.faits.length; }
  function jourFait(g) { return !!EP[g] && st.faits.indexOf(EP[g].id) >= 0; }
  // le prochain épisode à faire : le premier pas encore terminé
  function jourCourant() { for (var g = 0; g < EP.length; g++) { if (!jourFait(g)) return g; } return EP.length - 1; }
  function toutFini() { return EP.every(function (_, g) { return jourFait(g); }); }
  function debutSemaine(g) { return g - EP[g].k; }
  function semaineFinie(g) { var d = debutSemaine(g); return EP[g].w.jours.every(function (_, k) { return jourFait(d + k); }); }

  // ---------- thème ----------
  function themeActif() {
    if (st.mode === 'jour' || st.mode === 'nuit') return st.mode;
    var h = new Date().getHours();
    return (h >= 20 || h < 6) ? 'nuit' : 'jour';
  }
  function appliquerTheme() {
    var t = themeActif();
    document.documentElement.setAttribute('data-theme', t);
    document.getElementById('theme-color').setAttribute('content', t === 'nuit' ? '#0E1024' : '#F4F3FA');
    document.getElementById('status-style').setAttribute('content', t === 'nuit' ? 'black-translucent' : 'default');
  }
  appliquerTheme();
  setInterval(appliquerTheme, 60000);

  // ---------- utilitaires ----------
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(sec) { var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + String(s).padStart(2, '0'); }
  var ICO = {
    back: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    arrow: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    play: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l12 7-12 7z"/></svg>',
    check: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
    flame: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z"/></svg>',
    redo: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    gear: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    moon: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>'
  };
  // petits dessins des cartes (trait = couleur du texte de la carte)
  var V = {
    urne: '<rect x="30" y="40" width="60" height="44" rx="6"/><path d="M48 40V22h24v18M44 40h32"/><path d="M52 30l6 5 10-10"/>',
    tiers: '<circle cx="60" cy="60" r="34"/><path d="M60 60V26A34 34 0 0 1 89 77Z" fill="currentColor"/>',
    lait: '<path d="M46 30h28l-4 12v40a6 6 0 0 1-6 6H56a6 6 0 0 1-6-6V42z"/><path d="M50 56h20"/><circle cx="92" cy="40" r="8"/><path d="M92 50v18M84 58h16"/>',
    mine: '<path d="M14 86l24-30 14 14 18-26 36 42z"/><path d="M38 56l6-14M70 44l-4-14" /><circle cx="60" cy="28" r="6"/>',
    etau: '<rect x="20" y="44" width="16" height="32" rx="3"/><rect x="84" y="44" width="16" height="32" rx="3"/><path d="M36 60h12M72 60h12"/><circle cx="60" cy="60" r="10"/>',
    fracture: '<path d="M20 34h80v52H20z"/><path d="M62 34l-8 14 10 10-8 14 6 14"/>',
    palais: '<path d="M22 86h76M28 86V50h64v36M24 50l36-22 36 22"/><path d="M40 86V62M60 86V62M80 86V62"/><path d="M86 22l10-8M92 30l12-2"/>',
    stade: '<ellipse cx="60" cy="62" rx="42" ry="24"/><ellipse cx="60" cy="62" rx="22" ry="11"/><path d="M18 62v10c0 13 19 24 42 24s42-11 42-24V62"/>',
    silence: '<circle cx="60" cy="58" r="30"/><path d="M46 66h28"/><path d="M40 40l40 40"/>',
    labo: '<path d="M50 24h20M54 24v22L34 84a4 4 0 0 0 4 6h44a4 4 0 0 0 4-6L66 46V24"/><path d="M40 72h40"/><circle cx="56" cy="80" r="3" fill="currentColor"/><circle cx="66" cy="76" r="2" fill="currentColor"/>',
    cadenas: '<rect x="36" y="54" width="48" height="36" rx="6"/><path d="M46 54V42a14 14 0 0 1 28 0v12"/><path d="M60 68v8"/>',
    chute: '<path d="M18 30l26 22 16-10 28 36"/><path d="M88 62v16H72"/><path d="M18 92h86"/>',
    bulle: '<circle cx="60" cy="54" r="28"/><path d="M48 44a14 14 0 0 1 10-6"/><path d="M60 82v12M52 94h16"/>',
    casserole: '<path d="M28 52h52v20a14 14 0 0 1-14 14H42a14 14 0 0 1-14-14z"/><path d="M80 58h22"/><path d="M40 40l4-8M54 38l2-10M68 40l4-8"/>',
    tirelire: '<ellipse cx="58" cy="64" rx="32" ry="22"/><path d="M50 42h16M40 84l-2 8M76 84l2 8M90 60h8"/><circle cx="74" cy="58" r="2.5" fill="currentColor"/><path d="M58 22v12"/>',
    goutte: '<path d="M60 22C48 42 38 54 38 68a22 22 0 0 0 44 0c0-14-10-26-22-46z"/><path d="M84 30h16M92 22v16"/>',
    ticket: '<path d="M22 40h76v12a8 8 0 0 0 0 16v12H22V68a8 8 0 0 0 0-16z"/><path d="M42 50v20M54 60h30"/>',
    carnet: '<rect x="34" y="20" width="46" height="70" rx="5"/><path d="M44 38h26M44 50h26M44 62h16"/><path d="M92 26l8 8-26 38-10 4 2-10z"/>',
    train: '<rect x="20" y="40" width="34" height="34" rx="4"/><rect x="62" y="30" width="40" height="44" rx="4"/><path d="M54 62h8M12 86h100"/><circle cx="30" cy="80" r="6"/><circle cx="72" cy="80" r="6"/><circle cx="92" cy="80" r="6"/><path d="M74 30V18h12v12"/>',
    usine: '<path d="M14 88V54l22 12V54l22 12V54l22 12V30h14v58z"/><path d="M84 30V18M98 88V40"/><path d="M28 78h8M50 78h8M72 78h8"/>',
    camion: '<rect x="14" y="36" width="56" height="38" rx="3"/><path d="M70 50h20l14 14v10H70z"/><circle cx="32" cy="80" r="8"/><circle cx="88" cy="80" r="8"/>',
    ruines: '<path d="M16 90V46l14-8v20l12-6v38M50 90V30l18 10v14l10-6v42M86 90V56l18-8v42"/><path d="M10 90h100"/><path d="M60 50h0M60 62h0M94 66h0"/>',
    bougie: '<rect x="48" y="50" width="24" height="40" rx="3"/><path d="M60 50v-8"/><path d="M60 20c8 8 8 16 0 20-8-4-8-12 0-20z" fill="currentColor"/><path d="M36 90h48"/>',
    lettre: '<rect x="18" y="32" width="84" height="54" rx="5"/><path d="M18 36l42 30 42-30"/>',
    livre: '<path d="M60 30c-10-6-24-8-40-6v58c16-2 30 0 40 6 10-6 24-8 40-6V24c-16-2-30 0-40 6z"/><path d="M60 30v58"/>',
    etoile: '<path d="M60 16l12 28 30 2-23 19 8 29-27-17-27 17 8-29-23-19 30-2z"/>',
    bateau: '<path d="M14 72h92l-12 18H26z"/><rect x="34" y="50" width="44" height="22" rx="2"/><path d="M56 50V22M48 22h16M64 32l20 8-20 6"/><path d="M8 98c8-4 16-4 24 0s16 4 24 0 16-4 24 0 16 4 24 0"/>',
    chaine: '<rect x="12" y="44" width="30" height="20" rx="10"/><rect x="34" y="44" width="30" height="20" rx="10"/><path d="M70 50l8-8M74 62l10 2M68 40l2-10"/><rect x="82" y="44" width="28" height="20" rx="10"/>',
        balance: '<path d="M60 24v64M40 88h40M26 40h68"/><path d="M26 40l-12 24h24zM94 40l-12 24h24z"/>'
  };
  // marque une partie de la leçon : le bouton « ? » flottant envoie la partie visible à Claude
  function askBtn(passage) { return '<span hidden data-sec="' + esc(passage) + '"></span>'; }
  function avatar(p, size) {
    size = size || 52;
    var hair = {
      court: '<path d="M14 24c0-10 6-15 12-15s12 5 12 15c-3-4-7-6-12-6s-9 2-12 6z" fill="' + p.cheveux + '"/>',
      long: '<path d="M12 40c-2-18 3-31 14-31s16 13 14 31c-2-6-3-12-4-17-3 2-7 3-10 3s-7-1-10-3c-1 5-2 11-4 17z" fill="' + p.cheveux + '"/>',
      casque: '<path d="M11 23c0-9 7-14 15-14s15 5 15 14z" fill="#F2C94C"/><rect x="9" y="21" width="34" height="4" rx="2" fill="#E0B23A"/><circle cx="26" cy="13" r="2.4" fill="#FFF3C4"/>',
      chignon: '<path d="M14 25c0-10 5-16 12-16s12 6 12 16c-3-5-7-7-12-7s-9 2-12 7z" fill="' + p.cheveux + '"/><circle cx="26" cy="8" r="5.5" fill="' + p.cheveux + '"/>',
      queue: '<path d="M14 25c0-10 5-16 12-16s12 6 12 16c-3-5-7-7-12-7s-9 2-12 7z" fill="' + p.cheveux + '"/><path d="M37 17c6 2 7 10 4 15-1-5-3-8-6-10z" fill="' + p.cheveux + '"/>'
    }[p.coupe] || '';
    return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 52 52"><circle cx="26" cy="26" r="26" fill="' + p.fond + '"/>' +
      '<path d="M8 52c2-10 9-14 18-14s16 4 18 14z" fill="#2B2540" opacity=".85"/>' +
      '<rect x="22" y="31" width="8" height="8" rx="3" fill="' + p.peau + '"/>' +
      '<ellipse cx="26" cy="24" rx="11" ry="12" fill="' + p.peau + '"/>' + hair +
      '<circle cx="22" cy="25" r="1.4" fill="#1B1626"/><circle cx="30" cy="25" r="1.4" fill="#1B1626"/>' +
      (p.lunettes ? '<g fill="none" stroke="#1B1626" stroke-width="1.3"><circle cx="21.5" cy="25" r="4"/><circle cx="30.5" cy="25" r="4"/><path d="M25.5 25h1"/></g>' : '') +
      (p.moustache ? '<path d="M21.5 30.5c2-1.5 3.5-1.5 4.5-.5 1-1 2.5-1 4.5.5-2 .8-7 .8-9 0z" fill="' + p.cheveux + '"/>' : '<path d="M22.5 30c2 1.6 5 1.6 7 0" stroke="#7A3B2E" stroke-width="1.4" fill="none" stroke-linecap="round"/>') +
      '</svg>';
  }
  // frise de fin : tous les événements de la semaine dans l'ordre chronologique
  var MOIS = { janvier: 1, 'février': 2, mars: 3, avril: 4, mai: 5, juin: 6, juillet: 7, 'août': 8, septembre: 9, octobre: 10, novembre: 11, 'décembre': 12, 'janv.': 1, 'févr.': 2, 'sept.': 9, 'oct.': 10, 'nov.': 11, 'déc.': 12, hiver: 1, printemps: 4, 'été': 7, automne: 10 };
  function cleDate(txt, avant) {
    var t = txt.toLowerCase(), cle = avant.slice(), an = null, re = /\d+/g, m;
    if (/aujourd/.test(t)) return [9999, 0, 0, 0];
    while ((m = re.exec(t))) {
      var apres = t.slice(m.index + m[0].length), avantTxt = t.slice(0, m.index);
      if (m[0].length > 4 || /^\s*(er\s+)?[a-zéû]/.test(apres) && !/^\s*av\.?\s*j/.test(apres) || /^\s*h/.test(apres) || /h\s*$/.test(avantTxt)) continue;
      an = [m[0]]; an[1] = m[0]; break;
    }
    if (an) { cle = [+an[1] * (/av\.?\s*j|avant notre/.test(t) ? -1 : 1), 0, 0, 0]; if (/années/.test(t)) cle[1] = 6; }
    Object.keys(MOIS).forEach(function (m) { if (new RegExp('(^|[^a-zéû])' + m.replace('.', '\\.') + '([^a-zéû.]|$)').test(t)) cle[1] = MOIS[m]; });
    var j = t.match(/(?:^|\s)(\d{1,2})(?:er)?\s+[a-zéû]/); if (j && !an || (j && +j[1] <= 31 && t.indexOf(j[1]) < t.indexOf(an[1]))) cle[2] = +j[1];
    var h = t.match(/(\d{1,2})\s*h/); cle[3] = h ? +h[1] : (/aube/.test(t) ? 6 : 0);
    return cle;
  }
  function friseChrono(w) {
    var tout = [], i = 0;
    w.jours.forEach(function (jj, k) { var prec = [0, 0, 0, 0]; jj.frise.forEach(function (f) { prec = cleDate(f.date, prec); tout.push({ k: k, date: f.date, texte: f.texte, cle: prec, i: i++ }); }); });
    tout.sort(function (a, b) { for (var n = 0; n < 4; n++) { if (a.cle[n] !== b.cle[n]) return a.cle[n] - b.cle[n]; } return a.i - b.i; });
    return tout;
  }
  function perso(id) { return (S.personnages || []).filter(function (p) { return p.id === id; })[0]; }
  function trouverEp(id) { for (var g = 0; g < EP.length; g++) { if (EP[g].id === id) return g; } return -1; }
  function visuel(key) {
    return '<svg aria-hidden="true" width="120" height="110" viewBox="0 0 120 110" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' + (V[key] || V.bulle) + '</svg>';
  }
  function heroArt() {
    var nuit = themeActif() === 'nuit';
    var astre = nuit
      ? '<circle cx="290" cy="64" r="34" fill="#E9C77B"/><circle cx="305" cy="55" r="31" fill="var(--hero)"/><g fill="#ECE8F5" opacity=".7"><circle cx="40" cy="40" r="1.6"/><circle cx="110" cy="28" r="1.2"/><circle cx="200" cy="50" r="1.4"/><circle cx="350" cy="110" r="1.4"/></g>'
      : '<circle cx="290" cy="64" r="36" fill="var(--sun)"/>';
    return '<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + astre +
      '<path d="M0 150 L60 80 L95 112 L150 50 L205 118 L240 92 L300 150Z" fill="var(--wave)"/>' +
      '<path d="M128 76 L150 50 L172 76 L160 72 L150 80 L140 72Z" fill="' + (nuit ? '#D9D6EE' : '#FFFFFF') + '"/>' +
      '<path d="M220 150 L280 98 L330 130 L370 104 L400 124 V190 H0 V150Z" fill="var(--coral)" opacity="' + (nuit ? '.75' : '1') + '"/>' +
      '<path d="M0 168 Q50 156 100 168 T200 168 T300 168 T400 166 V190 H0Z" fill="' + (nuit ? '#0E1024' : '#15172A') + '" opacity=".35"/>' +
      '</svg>';
  }

  // ---------- répétition espacée ----------
  // id d'une question : <semaine>-<épisode>-<numéro>
  function epDeQ(id) { var i = id.lastIndexOf('-'); return trouverEp(id.slice(0, i)); }
  function getQ(id) { var g = epDeQ(id); return g < 0 ? null : EP[g].J.questions[+id.slice(id.lastIndexOf('-') + 1)]; }
  function planifierJour(g) {
    EP[g].J.questions.forEach(function (_, i) {
      var id = EP[g].id + '-' + i;
      if (!st.cards[id]) st.cards[id] = { box: 0, due: seances() + 2 };
    });
  }
  // questions à revoir maintenant (au plus 3), une seule série par épisode terminé
  function questionsDuSoir() {
    var n = seances();
    if (n - (st.quizN || 0) < TOUS_LES) return [];
    var ids = Object.keys(st.cards).filter(function (id) { return st.cards[id].due <= n && getQ(id); });
    ids.sort(function (a, b) { return st.cards[a].due - st.cards[b].due || (a < b ? -1 : 1); });
    return ids.slice(0, PAR_QUIZ);
  }
  function devinetteDispo(g) { return g >= 0 && EP[g] && EP[g].J.devinette && st.devN !== seances() && st.quizN !== seances(); }
  function repondre(id, juste) {
    var c = st.cards[id];
    if (!c) return;
    if (juste) { c.box = Math.min(c.box + 1, INTERVALLES.length - 1); c.due = seances() + INTERVALLES[c.box]; }
    else { c.box = 0; c.due = seances() + 1; }
    save();
  }
  function serie() {
    var n = 0, d = today();
    if (!st.done[d] && !st.quiz[d]) d = addDays(d, -1);
    while (st.done[d] || st.quiz[d]) { n++; d = addDays(d, -1); }
    return n;
  }

  // ---------- signal pour Axel ----------
  // le lien privé est collé dans Réglages et reste dans le localStorage : ne jamais l'écrire ici
  var AXEL_DEBUT = 'https://in.kinusercontent.com/';
  var axelEnCours = false;
  function lienAxelValide(l) { var i = l.indexOf('#'); return l.indexOf(AXEL_DEBUT) === 0 && i > 0 && i < l.length - 1 && !/\s/.test(l); }
  function prevenirAxel(signal) {
    if (!st.axel) return;
    st.axelFile = (st.axelFile || []).concat([signal]);
    save();
    viderFileAxel();
  }
  // envoie les signaux en attente un par un ; sans réseau, ils restent là jusqu'à la prochaine ouverture
  function viderFileAxel() {
    if (axelEnCours || !st.axel || !(st.axelFile || []).length) return;
    var lien = st.axel, i = lien.indexOf('#'), signal = st.axelFile[0];
    axelEnCours = true;
    // no-cors : la réponse est illisible, on sait seulement si le réseau a répondu
    // no-referrer : retire l'en-tête Referer ; Chrome envoie quand même Origin (l'adresse du site), testé le 25/12
    new Promise(function (ok) {
      ok(fetch(lien.slice(0, i), { method: 'POST', mode: 'no-cors', keepalive: true, referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ code: lien.slice(i + 1) }, signal)) }));
    }).then(function () {
      axelEnCours = false;
      st.axelFile = (st.axelFile || []).filter(function (x) { return x !== signal; });
      save();
      viderFileAxel();
    }).catch(function () { axelEnCours = false; });
  }

  // ---------- écrans ----------
  var vue = { ecran: 'accueil', jour: null };
  function go(ecran, extra) { vue = Object.assign({ ecran: ecran }, extra || {}); render(); window.scrollTo(0, 0); }

  function render() {
    appliquerTheme();
    if (vue.ecran === 'lecon') return renderLecon();
    if (vue.ecran === 'quiz') return renderQuiz();
    if (vue.ecran === 'fin') return renderFin();
    renderAccueil();
  }

  function renderAccueil() {
    var jc = jourCourant();
    var sel = vue.jour == null ? jc : vue.jour;
    var E = EP[sel], J = E.J; S = E.w;
    var d0 = debutSemaine(sel);
    var nuit = themeActif() === 'nuit';
    var nom = st.nom ? ' ' + esc(st.nom) : '';
    var dus = questionsDuSoir();
    var dernier = st.faits.length ? trouverEp(st.faits[st.faits.length - 1]) : -1;
    var curio = dus.length === 0 && devinetteDispo(dernier);
    var week = S.jours.map(function (_, k) {
      var i = d0 + k;
      var lettre = String(k + 1);
      var fait = jourFait(i);
      var cls = fait ? 'done' : (i === jc ? 'today' : (i > jc ? 'lock' : ''));
      if (i === sel && sel !== jc) cls += ' sel';
      var inner = fait ? ICO.check : (i === jc ? '●' : '');
      var lab = 'Épisode ' + (k + 1) + (fait ? ', fait' : i > jc ? ', termine d\'abord le précédent' : '');
      return '<button type="button" class="' + cls + '" data-jour="' + i + '" aria-label="' + lab + '"' + (i > jc ? ' disabled' : '') + '>' + lettre + '<span class="b">' + inner + '</span></button>';
    }).join('');
    var quizTile = '';
    if (dus.length) {
      quizTile = '<button type="button" class="tile sun" data-go="quiz"><span class="ic">' + ICO.redo + '</span><span style="flex-grow:1"><b>Tes questions</b><small>' + dus.length + ' question' + (dus.length > 1 ? 's' : '') + ' sur les épisodes précédents · 1 min</small></span>' + ICO.arrow + '</button>';
    } else if (curio) {
      quizTile = '<button type="button" class="tile sun" data-go="quiz"><span class="ic">?</span><span style="flex-grow:1"><b>Une devinette</b><small>Les questions de révision arrivent au fil des épisodes</small></span>' + ICO.arrow + '</button>';
    } else if (Object.keys(st.cards).length) {
      var reste = Math.max(1, TOUS_LES - (seances() - (st.quizN || 0)));
      quizTile = '<div class="tile"><span class="ic">' + ICO.redo + '</span><span><b>Prochain quiz dans ' + reste + ' épisode' + (reste > 1 ? 's' : '') + '</b><small>Les questions reviennent tous les 3 épisodes terminés</small></span></div>';
    }
    var fini = toutFini();
    app.innerHTML =
      '<div class="row between"><div><h1 class="h-display" style="font-size:24px">' + (nuit ? 'Bonsoir' : 'Salut') + nom + '</h1><div class="muted" style="font-size:13px;margin-top:2px">' + (nuit ? '10 minutes, et au lit.' : 'Une histoire vraie en 10 minutes.') + '</div></div>' +
      '<div class="row" style="gap:8px"><span class="chip" style="display:flex;gap:6px;align-items:center;background:var(--card);color:var(--sun)">' + ICO.flame + '<span style="color:var(--ink)">' + serie() + '</span></span><button type="button" class="icon-btn" data-go="reglages" aria-label="Réglages">' + ICO.gear + '</button></div></div>' +
      '<div class="row between" style="align-items:baseline;margin-bottom:-12px"><b class="h-display" style="font-size:15px">' + (S.special ? 'Épisode spécial, entre deux semaines' : 'Semaine ' + S.num + ' · ' + esc(S.titre)) + '</b>' +
      '<span class="row" style="gap:4px">' + (d0 > 0 ? '<button type="button" class="icon-btn sm" data-sem="' + (d0 - 1) + '" aria-label="Semaine précédente">' + ICO.back + '</button>' : '') + (d0 + S.jours.length < EP.length && d0 + S.jours.length <= jc ? '<button type="button" class="icon-btn sm" data-sem="' + (d0 + S.jours.length) + '" aria-label="Semaine suivante" style="transform:scaleX(-1)">' + ICO.back + '</button>' : '') + '</span></div>' +
      (S.special ? '' : '<div class="week" role="group" aria-label="Les épisodes de la semaine">' + week + '</div>') +
      (fini ? '<div class="tile"><span class="ic">' + ICO.check + '</span><span><b>Tout est fait, bravo !</b><small>La suite arrive bientôt. Tes questions continuent de revenir.</small></span></div>' : '') +
      '<article class="hero"><div class="art">' + heroArt() + '<span class="tag">' + (S.special ? 'Épisode spécial' : 'Épisode ' + (E.k + 1)) + ' · ' + esc(S.titre) + '</span></div><div class="body">' +
      '<h2 class="h-display">' + esc(J.titre) + '</h2><p>' + esc(J.accroche) + '</p>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap">' + (J.video ? '<span class="chip">' + Math.max(1, Math.round((J.video.fin - J.video.debut) / 60)) + ' min de vidéo</span>' : '<span class="chip">Photos d\'époque</span>') + '<span class="chip">3 cartes</span><span class="chip">' + esc(S.fil || 'L\'histoire des Morales') + '</span></div>' +
      '<button type="button" class="pill-cta" data-go="lecon" style="margin-top:4px">' + (jourFait(sel) ? 'Revoir' : (nuit ? 'On y va' : "C'est parti")) + '<span class="dot">' + ICO.arrow + '</span></button></div></article>' +
      quizTile;
    app.querySelectorAll('[data-jour]').forEach(function (b) { b.addEventListener('click', function () { vue.jour = +b.getAttribute('data-jour'); render(); }); });
    app.querySelectorAll('[data-sem]').forEach(function (b) { b.addEventListener('click', function () { vue.jour = Math.min(+b.getAttribute('data-sem'), jc); render(); }); });
    app.querySelector('[data-go="lecon"]').addEventListener('click', function () { go('lecon', { jour: sel }); });
    var q = app.querySelector('[data-go="quiz"]'); if (q) q.addEventListener('click', function () { go('quiz', { suite: false, curioIdx: dernier }); });
    app.querySelector('[data-go="reglages"]').addEventListener('click', ouvrirReglages);
  }

  function renderLecon() {
    var d = vue.jour, E = EP[d], J = E.J, v = J.video; S = E.w;
    var thumb = v ? 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg' : '';
    var cols = [['var(--c1)', 'var(--c1b)'], ['var(--c2)', 'var(--c2b)'], ['var(--c3)', 'var(--c3b)']];
    var cartes = J.cartes.map(function (c, i) {
      return '<article class="kcard" style="background:' + cols[i][0] + '"><div class="vis" style="background:' + cols[i][1] + '">' + visuel(c.visuel) + '</div><div class="txt"><span class="h-display" style="font-size:15px">' + (i + 1) + ' / 3</span><h3>' + esc(c.titre) + '</h3><p>' + esc(c.texte) + '</p>' + askBtn(c.titre + ' : ' + c.texte) + '</div></article>';
    }).join('');
    var frise = J.frise.map(function (f) { return '<li><span class="pt"></span><div><b>' + esc(f.date) + '</b><span>' + esc(f.texte) + '</span></div></li>'; }).join('');
    var total = v ? Math.max(v.duree || v.fin, 1) : 1;
    var tous = S.personnages || [];
    var rappel = tous.length ? '<details class="rappel"><summary>' + tous.map(function (p) { return avatar(p, 28); }).join('') + '<span>' + esc(S.rappel || 'Qui sont les Morales ?') + '</span><i aria-hidden="true">›</i></summary><div class="gens">' + tous.map(function (p) { return '<div class="gen' + ((J.persos || []).indexOf(p.id) >= 0 ? ' ici' : '') + '">' + avatar(p) + '<div><b>' + esc(p.nom) + ((J.persos || []).indexOf(p.id) >= 0 ? ' <em>dans cet épisode</em>' : '') + '</b><span>' + esc(p.role) + '</span></div></div>'; }).join('') + '<p class="fam">' + esc(S.famille) + '</p></div></details>' : '';
    var famille = '';
    var friseSemaine = '';
    if (E.k === S.jours.length - 1 && !S.special) {
      friseSemaine = '<section style="display:flex;flex-direction:column;gap:14px"><h2 class="h-display section-title">Toute la semaine</h2><p class="muted" style="margin:0;font-size:14px">' + esc(S.resumeFrise || 'Toute l\'histoire, en un coup d\'œil.') + '</p><ol class="frise">' +
        friseChrono(S).map(function (f) { return '<li><span class="pt"></span><div><small class="ep">Épisode ' + (f.k + 1) + '</small><b>' + esc(f.date) + '</b><span>' + esc(f.texte) + '</span></div></li>'; }).join('') + '</ol></section>';
    }
    app.innerHTML =
      '<div class="row"><button type="button" class="icon-btn" data-back aria-label="Retour">' + ICO.back + '</button><div class="progress"><i style="width:15%"></i></div><span class="h-display" style="font-size:15px">Épisode ' + (E.k + 1) + '</span></div>' +
      '<header style="display:flex;flex-direction:column;gap:6px"><h1 class="h-display" style="font-size:30px;line-height:1.05;margin:0">' + esc(J.titre) + '</h1><p class="muted" style="margin:0;font-size:15px;line-height:1.45">' + esc(J.accroche) + '</p></header>' +
      rappel +
      (J.photo ? '<figure class="portrait"><div class="ph"><img src="' + esc(J.photo.src) + '" alt="" loading="lazy" referrerpolicy="no-referrer"></div><figcaption><span>' + esc(J.photo.legende) + '</span><small>Photo : ' + esc(J.photo.credit) + '</small></figcaption></figure>' : '') +
      (J.contexte ? '<section class="comprendre"><span class="lab">Pour comprendre</span><ul>' + J.contexte.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' + askBtn('Pour comprendre :\n' + J.contexte.join('\n')) + '</section>' : '') +
      (v ? '<section style="display:flex;flex-direction:column;gap:12px"><h2 class="h-display section-title">En images</h2>' + (v.avant ? '<p class="avant">' + esc(v.avant) + '</p>' : '') +
      '<div class="video"><div class="frame" id="frame"><img src="' + thumb + '" alt=""><button type="button" class="play" id="play" aria-label="Lire l\'extrait de ' + fmt(v.fin - v.debut) + '">' + ICO.play + '</button></div>' +
      '<div class="meta"><div class="bar"><i style="left:' + (v.debut / total * 100) + '%;width:' + Math.max(4, (v.fin - v.debut) / total * 100) + '%"></i></div><div class="row between"><span>' + esc(v.chaine) + '</span><span>' + (v.debut === 0 && v.fin >= (v.duree || v.fin) ? 'Durée <b style="color:#fff">' + fmt(v.fin) + '</b>' : 'On regarde juste <b style="color:#fff">' + fmt(v.debut) + ' → ' + fmt(v.fin) + '</b>') + '</span></div></div></div></section>' : '') +
      '<section class="story"><h2 class="h-display section-title" style="margin-bottom:12px">' + esc(S.titreHistoire || 'Chez les Morales') + '</h2>' + famille + J.histoire.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '<div class="fam">' + esc(S.famille) + '</div>' + askBtn((S.titreHistoire || 'Chez les Morales') + ' :\n' + J.histoire.join('\n')) + '</section>' +
      '<section style="display:flex;flex-direction:column;gap:14px"><div class="row between" style="align-items:baseline"><h2 class="h-display section-title">Les 3 cartes</h2><span class="muted" style="font-size:13px">Glisse pour la suite</span></div><div class="cards" id="cards">' + cartes + '</div><div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div></section>' +
      '<section style="display:flex;flex-direction:column;gap:14px"><h2 class="h-display section-title">La frise</h2><ol class="frise">' + frise + '</ol></section>' +
      '<section class="retenir"><span class="lab">À retenir</span><p>' + esc(J.retenir) + '</p>' + askBtn('À retenir : ' + J.retenir) + '</section>' +
      (J.recul ? '<section class="comprendre recul"><span class="lab">Le regard des historiens</span><p style="margin:0;line-height:1.55">' + esc(J.recul) + '</p>' + askBtn('Le regard des historiens : ' + J.recul) + '</section>' : '') +
      (J.plus ? '<p class="muted" style="margin:0;font-size:14px">' + esc(J.plus) + '</p>' : '') + friseSemaine +
      (RELAIS ? '<button type="button" class="fab" id="fab" aria-label="J\'ai une question">?</button>' : '') +
      '<div class="spacer"></div><button type="button" class="pill-cta alt" id="finir">' + (jourFait(d) ? 'Retour à l\'accueil' : 'J\'ai fini l\'histoire') + '<span class="dot">' + ICO.arrow + '</span></button>';
    app.querySelector('[data-back]').addEventListener('click', function () { go('accueil', { jour: d }); });
    var fab = app.querySelector('#fab');
    if (fab) fab.addEventListener('click', function () {
      // la partie de la leçon qui est au milieu de l'écran
      var milieu = innerHeight / 2, choisi = null, best = 1e9;
      app.querySelectorAll('[data-sec]').forEach(function (m) {
        var r = m.parentElement.getBoundingClientRect();
        var dist = (r.top <= milieu && r.bottom >= milieu) ? 0 : Math.min(Math.abs(r.top - milieu), Math.abs(r.bottom - milieu));
        if (dist < best) { best = dist; choisi = m.getAttribute('data-sec'); }
      });
      var tout = ['Pour comprendre : ' + (J.contexte || []).join(' '), (S.titreHistoire || 'Chez les Morales') + ' : ' + J.histoire.join(' '), 'Cartes : ' + J.cartes.map(function (c) { return c.titre + ' : ' + c.texte; }).join(' | '), 'À retenir : ' + J.retenir, J.recul ? 'Le regard des historiens : ' + J.recul : ''].join('\n');
      ouvrirQuestion(J.titre, choisi || J.accroche, tout);
    });
    var playBtn = app.querySelector('#play');
    if (playBtn) playBtn.addEventListener('click', function () {
      var f = document.getElementById('frame');
      var src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?start=' + v.debut + '&end=' + v.fin + '&autoplay=1&playsinline=1&rel=0&modestbranding=1';
      f.innerHTML = '<iframe src="' + src + '" title="' + esc(v.titre) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    });
    var cardsEl = app.querySelector('#cards'), dots = app.querySelectorAll('.dots i');
    cardsEl.addEventListener('scroll', function () {
      var w = cardsEl.firstElementChild.getBoundingClientRect().width + 12;
      var i = Math.round(cardsEl.scrollLeft / w);
      dots.forEach(function (x, k) { x.classList.toggle('on', k === i); });
    }, { passive: true });
    var bar = app.querySelector('.progress i');
    window.onscroll = function () {
      if (vue.ecran !== 'lecon') return;
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = Math.max(15, Math.min(100, scrollY / Math.max(h, 1) * 100)) + '%';
    };
    app.querySelector('#finir').addEventListener('click', function () {
      var nouveau = !jourFait(d);
      if (nouveau) { st.faits.push(E.id); st.done[today()] = E.id; planifierJour(d); save(); }
      if (nouveau) prevenirAxel({ theme: S.id, themeTitle: S.titre, day: E.k + 1, title: J.titre, keep: J.retenir, cards: J.cartes.map(function (c) { return c.texte; }) });
      if (!nouveau) return go('accueil');
      var dus = questionsDuSoir();
      if (dus.length || devinetteDispo(d)) go('quiz', { suite: true, curioIdx: d }); else go('fin');
    });
  }

  function renderQuiz() {
    if (!vue.liste) {
      var dus = questionsDuSoir();
      var ci = vue.curioIdx != null ? vue.curioIdx : -1;
      vue.liste = dus.length ? dus : (devinetteDispo(ci) ? ['c-' + ci] : []);
      vue.estQuiz = dus.length > 0;
      vue.i = 0; vue.rep = null; vue.score = 0;
    }
    if (vue.i >= vue.liste.length) { if (vue.estQuiz) st.quizN = seances(); else st.devN = seances(); st.quiz[today()] = true; save(); return go('fin', { score: vue.score, n: vue.liste.length }); }
    var id = vue.liste[vue.i];
    var curio = id.indexOf('c-') === 0;
    var Q = curio ? EP[+id.slice(2)].J.devinette : getQ(id);
    var gsrc = curio ? -1 : epDeQ(id);
    var src = curio ? null : EP[gsrc].J;
    var opts = Q.type === 'vf' ? ['Vrai', 'Légende'] : Q.options;
    var bonne = Q.type === 'vf' ? (Q.vrai ? 0 : 1) : Q.bonne;
    var rep = vue.rep;
    var optsHtml = opts.map(function (o, k) {
      var cls = 'opt';
      if (rep != null) { if (k === bonne) cls += ' good'; else if (k === rep) cls += ' bad'; }
      var mark = Q.type === 'vf' ? '' : '<span class="l">' + (rep != null && k === bonne ? '✓' : rep === k ? '✕' : 'ABC'[k]) + '</span>';
      return '<button type="button" class="' + cls + '" data-k="' + k + '"' + (rep != null ? ' disabled' : '') + '>' + mark + '<span>' + esc(o) + '</span></button>';
    }).join('');
    var juste = rep === bonne;
    var card = curio ? null : st.cards[id];
    var boxes = '';
    if (rep != null && !curio) {
      var b = card.box, labels = ['prochain quiz', 'dans 2 quiz', 'dans 3 quiz', 'dans 5 quiz'];
      boxes = '<section style="display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:26px;background:var(--card)"><b class="h-display" style="font-size:17px">' + (juste ? 'Elle reviendra plus tard' : 'Elle revient au prochain quiz') + '</b><div class="boxes">' +
        labels.map(function (l, k) { return '<div class="' + (k === (juste ? Math.min(b, 3) : 0) ? 'on' : '') + '"><span></span>' + l + '</div>'; }).join('') +
        '</div><p class="muted" style="margin:0;font-size:13px;line-height:1.45">Bonne réponse : la question avance d\'une boîte et revient plus tard. Erreur : elle revient vite.</p></section>';
    }
    app.innerHTML =
      '<div class="row"><button type="button" class="icon-btn" data-back aria-label="Retour à l\'accueil">' + ICO.back + '</button><div class="progress"><i style="width:' + ((vue.i + (rep != null ? 1 : 0)) / vue.liste.length * 100) + '%"></i></div><span class="h-display" style="font-size:15px">' + (vue.i + 1) + ' / ' + vue.liste.length + '</span></div>' +
      (src ? '<div class="from">' + ICO.redo + '<span>Ça vient ' + (EP[gsrc].wi !== EP[jourCourant()].wi ? (EP[gsrc].w.special ? 'd\'un épisode spécial, ' : 'de la semaine ' + EP[gsrc].w.num + ', ') : 'de l\'') + 'épisode ' + (EP[gsrc].k + 1) + ' : <b style="color:var(--ink)">' + esc(src.titre) + '</b></span></div>' : '') +
      '<div class="qcard"><span class="lab">' + (curio ? 'Devinette' : Q.type === 'vf' ? 'Vrai ou légende ?' : 'Question') + '</span><h1 class="h-display">' + esc(Q.q) + '</h1></div>' +
      '<div class="opts' + (Q.type === 'vf' ? ' two' : '') + '">' + optsHtml + '</div>' +
      (rep != null ? '<div class="feedback"><b>' + (juste ? (curio ? 'Bien vu !' : 'Bien joué !') : (curio ? 'Raté, mais tu vas voir pourquoi' : 'Pas tout à fait')) + '</b><p>' + esc(Q.expl) + '</p>' + (Q.plus ? '<p class="plus"><b>Le petit plus :</b> ' + esc(Q.plus) + '</p>' : '') + '</div>' + boxes : '<p class="muted" style="margin:0;font-size:14px">Fie-toi à ton instinct.</p>') +
      '<div class="spacer"></div>' +
      (rep != null ? '<button type="button" class="pill-cta alt" id="next">' + (vue.i + 1 < vue.liste.length ? 'Question suivante' : 'Terminer') + '<span class="dot">' + ICO.arrow + '</span></button>' : '');
    app.querySelector('[data-back]').addEventListener('click', function () { go('accueil'); });
    app.querySelectorAll('[data-k]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (vue.rep != null) return;
        vue.rep = +btn.getAttribute('data-k');
        var ok = vue.rep === bonne;
        if (ok) vue.score++;
        if (!curio) repondre(id, ok);
        renderQuiz();
      });
    });
    var nx = app.querySelector('#next');
    if (nx) nx.addEventListener('click', function () { vue.i++; vue.rep = null; renderQuiz(); window.scrollTo(0, 0); });
  }

  function renderFin() {
    var nuit = themeActif() === 'nuit';
    var s = serie();
    var suivant = toutFini() ? null : jourCourant();
    app.innerHTML =
      '<div class="spacer"></div><div class="center" style="display:flex;flex-direction:column;gap:16px">' +
      '<div style="width:120px;height:120px;border-radius:50%;background:var(--sun);display:flex;align-items:center;justify-content:center;color:#15172A">' + (nuit ? ICO.moon.replace('width="22" height="22"', 'width="56" height="56"') : ICO.check.replace('width="14" height="14"', 'width="56" height="56"')) + '</div>' +
      '<h1 class="h-display" style="font-size:32px">' + (nuit ? 'Bonne nuit !' : 'Bien joué !') + '</h1>' +
      '<p class="muted" style="margin:0;font-size:16px;line-height:1.5;max-width:300px">' + (s > 1 ? s + ' soirs d\'affilée. ' : '') + (suivant != null ? 'Tu as encore un peu de temps ? L\'épisode suivant est prêt. Sinon, ton cerveau va trier tout ça pendant que tu dors.' : 'Ton cerveau va trier tout ça pendant que tu dors. Les questions reviendront au bon moment.') + '</p></div>' +
      '<div class="spacer"></div>' +
      (suivant != null
        ? '<div class="suite"><button type="button" class="pill-cta alt" id="next-ep">Enchaîner : ' + (EP[suivant].w.special ? 'épisode spécial' : EP[suivant].k === 0 ? 'semaine ' + EP[suivant].w.num : 'épisode ' + (EP[suivant].k + 1)) + '<span class="dot">' + ICO.arrow + '</span></button><p class="muted center" style="margin:0;font-size:13px">' + esc(EP[suivant].J.titre) + '</p><button type="button" class="lien" id="home">C\'est tout pour ce soir</button></div>'
        : '<button type="button" class="pill-cta alt" id="home">Retour à l\'accueil<span class="dot">' + ICO.arrow + '</span></button>');
    app.querySelector('#home').addEventListener('click', function () { go('accueil'); });
    var ne = app.querySelector('#next-ep'); if (ne) ne.addEventListener('click', function () { go('lecon', { jour: suivant }); });
  }

  function ouvrirQuestion(episode, passage, tout) {
    var echanges = [];
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="J\'ai une question"><div class="row between"><h2 class="h-display" style="font-size:22px">J\'ai une question</h2><button type="button" class="icon-btn" data-close aria-label="Fermer">✕</button></div>' +
      '<div class="qa" id="qa"><div class="ctx"><span>À propos de : ' + esc(passage) + '</span></div></div>' +
      '<div class="ask-row"><textarea id="q" rows="1" placeholder="Pose ta question…" maxlength="600"></textarea><button type="button" id="send" aria-label="Envoyer">' + ICO.arrow + '</button></div></div>';
    document.body.appendChild(bg);
    var qa = bg.querySelector('#qa'), ta = bg.querySelector('#q'), send = bg.querySelector('#send');
    setTimeout(function () { ta.focus(); }, 50);
    function bulle(cls, txt) { var el = document.createElement('div'); el.className = cls; el.textContent = txt; qa.appendChild(el); qa.scrollTop = qa.scrollHeight; return el; }
    function envoyer() {
      var q = ta.value.trim();
      if (!q || send.disabled) return;
      ta.value = ''; send.disabled = true;
      bulle('moi', q);
      var att = bulle('lui', 'Je réfléchis…');
      fetch(RELAIS, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ episode: episode, passage: ('Elle est en train de lire : ' + passage + (tout ? '\n\nTout l\'épisode :\n' + tout : '')).slice(0, 4000), echanges: echanges, question: q }) })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d.texte) { att.textContent = d.texte; echanges.push({ role: 'user', texte: q }, { role: 'assistant', texte: d.texte }); }
          else { att.textContent = d.erreur || 'Oups, pas de réponse. Réessaie.'; att.classList.add('err'); }
        })
        .catch(function () { att.textContent = 'Pas de connexion, réessaie dans un instant.'; att.classList.add('err'); })
        .then(function () { send.disabled = false; qa.scrollTop = qa.scrollHeight; });
    }
    send.addEventListener('click', envoyer);
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); envoyer(); } });
    function fermer() { bg.remove(); }
    bg.querySelector('[data-close]').addEventListener('click', fermer);
    bg.addEventListener('click', function (e) { if (e.target === bg) fermer(); });
  }

  function ouvrirReglages() {
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="Réglages"><h2 class="h-display" style="font-size:24px">Réglages</h2>' +
      '<label class="field">Ton prénom (gardé seulement sur ce téléphone)<input id="nom" type="text" autocomplete="given-name" value="' + esc(st.nom || '') + '"></label>' +
      '<div class="field">Apparence<div class="seg" role="group" aria-label="Apparence"><button type="button" data-m="auto">Auto</button><button type="button" data-m="jour">Jour</button><button type="button" data-m="nuit">Nuit</button></div><span class="muted" style="font-weight:400;font-size:13px">En auto, le mode nuit s\'allume de 20 h à 6 h.</span></div>' +
      '<label class="field">Lien Axel (gardé seulement sur ce téléphone)<input id="axel" type="text" inputmode="url" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="axel-aide" value="' + esc(st.axel || '') + '"><span class="muted" id="axel-aide" role="status" style="font-weight:400;font-size:13px">Axel est prévenu quand tu finis une histoire. Laisse vide pour couper l\'envoi.</span></label>' +
      '<button type="button" class="pill-cta alt" id="ok">C\'est bon<span class="dot">' + ICO.check + '</span></button></div>';
    document.body.appendChild(bg);
    function maj() { bg.querySelectorAll('[data-m]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-m') === (st.mode || 'auto')); }); }
    maj();
    bg.querySelectorAll('[data-m]').forEach(function (b) { b.addEventListener('click', function () { st.mode = b.getAttribute('data-m'); save(); appliquerTheme(); maj(); }); });
    function fermer() {
      var lien = bg.querySelector('#axel').value.trim(), avant = st.axel || '';
      if (lien && lien !== avant && !lienAxelValide(lien)) {
        var aide = bg.querySelector('#axel-aide');
        aide.textContent = 'Ce lien ne marche pas. Il doit commencer par ' + AXEL_DEBUT + ' et contenir un # suivi du code.';
        aide.className = ''; aide.style.color = 'var(--ink)';
        bg.querySelector('#axel').focus();
        return;
      }
      st.nom = bg.querySelector('#nom').value.trim().slice(0, 30);
      if (lien) st.axel = lien; else { delete st.axel; delete st.axelFile; }
      save(); bg.remove(); render();
      if (lien && lien !== avant) prevenirAxel({ test: true });
    }
    bg.querySelector('#ok').addEventListener('click', fermer);
    bg.addEventListener('click', function (e) { if (e.target === bg) fermer(); });
  }

  render();
  viderFileAxel();
  // sur téléphone, rouvrir l'app la fait souvent juste revenir au premier plan
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') viderFileAxel(); });
  if ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); }); }
})();
