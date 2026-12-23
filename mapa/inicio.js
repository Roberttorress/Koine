/* Koine · primera pantalla: se elige municipio, distrito local o estado. Después carga los datos de ese territorio y la app. */
(function () {
  var V = '5cf2b344',
    IDX = [{"id":"m1","t":"m","n":"Abasolo","s":2,"ln":2596,"muns":[]},{"id":"m2","t":"m","n":"Agualeguas","s":9,"ln":4583,"muns":[]},{"id":"m4","t":"m","n":"Allende","s":19,"ln":31211,"muns":[]},{"id":"m5","t":"m","n":"Anáhuac","s":16,"ln":14690,"muns":[]},{"id":"m6","t":"m","n":"Apodaca","s":313,"ln":484172,"muns":[]},{"id":"m7","t":"m","n":"Aramberri","s":17,"ln":12641,"muns":[]},{"id":"m8","t":"m","n":"Bustamante","s":4,"ln":3529,"muns":[]},{"id":"m9","t":"m","n":"Cadereyta Jiménez","s":61,"ln":93702,"muns":[]},{"id":"m11","t":"m","n":"Cerralvo","s":8,"ln":7562,"muns":[]},{"id":"m13","t":"m","n":"China","s":12,"ln":10567,"muns":[]},{"id":"m12","t":"m","n":"Ciénega de Flores","s":20,"ln":50126,"muns":[]},{"id":"m14","t":"m","n":"Doctor Arroyo","s":37,"ln":30230,"muns":[]},{"id":"m15","t":"m","n":"Doctor Coss","s":8,"ln":2900,"muns":[]},{"id":"m16","t":"m","n":"Doctor González","s":4,"ln":3331,"muns":[]},{"id":"m10","t":"m","n":"El Carmen","s":4,"ln":48786,"muns":[]},{"id":"m17","t":"m","n":"Galeana","s":37,"ln":30786,"muns":[]},{"id":"m18","t":"m","n":"García","s":144,"ln":247932,"muns":[]},{"id":"m20","t":"m","n":"General Bravo","s":7,"ln":6497,"muns":[]},{"id":"m21","t":"m","n":"General Escobedo","s":170,"ln":345349,"muns":[]},{"id":"m22","t":"m","n":"General Terán","s":15,"ln":13935,"muns":[]},{"id":"m23","t":"m","n":"General Treviño","s":3,"ln":2134,"muns":[]},{"id":"m24","t":"m","n":"General Zaragoza","s":5,"ln":5131,"muns":[]},{"id":"m25","t":"m","n":"General Zuazua","s":45,"ln":58333,"muns":[]},{"id":"m26","t":"m","n":"Guadalupe","s":310,"ln":553176,"muns":[]},{"id":"m28","t":"m","n":"Hidalgo","s":9,"ln":13313,"muns":[]},{"id":"m29","t":"m","n":"Higueras","s":2,"ln":1541,"muns":[]},{"id":"m30","t":"m","n":"Hualahuises","s":9,"ln":6568,"muns":[]},{"id":"m31","t":"m","n":"Iturbide","s":4,"ln":3299,"muns":[]},{"id":"m32","t":"m","n":"Juárez","s":172,"ln":302849,"muns":[]},{"id":"m33","t":"m","n":"Lampazos de Naranjo","s":5,"ln":5240,"muns":[]},{"id":"m34","t":"m","n":"Linares","s":47,"ln":68791,"muns":[]},{"id":"m3","t":"m","n":"Los Aldamas","s":5,"ln":2195,"muns":[]},{"id":"m27","t":"m","n":"Los Herreras","s":6,"ln":3073,"muns":[]},{"id":"m43","t":"m","n":"Los Ramones","s":12,"ln":5936,"muns":[]},{"id":"m35","t":"m","n":"Marín","s":3,"ln":5319,"muns":[]},{"id":"m36","t":"m","n":"Melchor Ocampo","s":2,"ln":2087,"muns":[]},{"id":"m37","t":"m","n":"Mier y Noriega","s":10,"ln":6927,"muns":[]},{"id":"m38","t":"m","n":"Mina","s":7,"ln":5093,"muns":[]},{"id":"m39","t":"m","n":"Montemorelos","s":42,"ln":57737,"muns":[]},{"id":"m40","t":"m","n":"Monterrey","s":752,"ln":963309,"muns":[]},{"id":"m41","t":"m","n":"Parás","s":3,"ln":2195,"muns":[]},{"id":"m42","t":"m","n":"Pesquería","s":46,"ln":91887,"muns":[]},{"id":"m44","t":"m","n":"Rayones","s":5,"ln":3040,"muns":[]},{"id":"m45","t":"m","n":"Sabinas Hidalgo","s":24,"ln":30770,"muns":[]},{"id":"m46","t":"m","n":"Salinas Victoria","s":27,"ln":60909,"muns":[]},{"id":"m47","t":"m","n":"San Nicolás de los Garza","s":243,"ln":360347,"muns":[]},{"id":"m19","t":"m","n":"San Pedro Garza García","s":62,"ln":112767,"muns":[]},{"id":"m48","t":"m","n":"Santa Catarina","s":107,"ln":235975,"muns":[]},{"id":"m49","t":"m","n":"Santiago","s":25,"ln":44318,"muns":[]},{"id":"m50","t":"m","n":"Vallecillo","s":7,"ln":2445,"muns":[]},{"id":"m51","t":"m","n":"Villaldama","s":6,"ln":3841,"muns":[]},{"id":"d1","t":"d","n":"Distrito Local 01","s":67,"ln":177071,"muns":["Monterrey"]},{"id":"d2","t":"d","n":"Distrito Local 02","s":125,"ln":205409,"muns":["Monterrey"]},{"id":"d3","t":"d","n":"Distrito Local 03","s":105,"ln":182254,"muns":["Monterrey"]},{"id":"d4","t":"d","n":"Distrito Local 04","s":59,"ln":138067,"muns":["Abasolo","Bustamante","El Carmen","Hidalgo","Mina","Salinas Victoria","Villaldama"]},{"id":"d5","t":"d","n":"Distrito Local 05","s":102,"ln":147991,"muns":["Apodaca"]},{"id":"d6","t":"d","n":"Distrito Local 06","s":352,"ln":213578,"muns":["Monterrey"]},{"id":"d7","t":"d","n":"Distrito Local 07","s":110,"ln":166018,"muns":["Apodaca"]},{"id":"d8","t":"d","n":"Distrito Local 08","s":103,"ln":184997,"muns":["Monterrey"]},{"id":"d9","t":"d","n":"Distrito Local 09","s":114,"ln":175766,"muns":["San Nicolás de los Garza"]},{"id":"d10","t":"d","n":"Distrito Local 10","s":129,"ln":184581,"muns":["San Nicolás de los Garza"]},{"id":"d11","t":"d","n":"Distrito Local 11","s":131,"ln":157423,"muns":["Los Aldamas","Cerralvo","China","Doctor Coss","Doctor González","General Bravo","General Terán","General Treviño","Los Herreras","Marín","Melchor Ocampo","Pesquería","Los Ramones"]},{"id":"d12","t":"d","n":"Distrito Local 12","s":62,"ln":132909,"muns":["García"]},{"id":"d13","t":"d","n":"Distrito Local 13","s":80,"ln":183055,"muns":["Guadalupe"]},{"id":"d14","t":"d","n":"Distrito Local 14","s":86,"ln":176443,"muns":["Guadalupe"]},{"id":"d15","t":"d","n":"Distrito Local 15","s":144,"ln":193678,"muns":["Guadalupe"]},{"id":"d16","t":"d","n":"Distrito Local 16","s":101,"ln":170163,"muns":["Apodaca"]},{"id":"d17","t":"d","n":"Distrito Local 17","s":72,"ln":179285,"muns":["General Escobedo"]},{"id":"d18","t":"d","n":"Distrito Local 18","s":93,"ln":181760,"muns":["San Pedro Garza García","Santa Catarina"]},{"id":"d19","t":"d","n":"Distrito Local 19","s":76,"ln":166982,"muns":["Santa Catarina"]},{"id":"d20","t":"d","n":"Distrito Local 20","s":82,"ln":115023,"muns":["García"]},{"id":"d21","t":"d","n":"Distrito Local 21","s":131,"ln":169923,"muns":["Agualeguas","Anáhuac","Ciénega de Flores","General Zuazua","Higueras","Lampazos de Naranjo","Parás","Sabinas Hidalgo","Vallecillo"]},{"id":"d22","t":"d","n":"Distrito Local 22","s":80,"ln":148278,"muns":["Juárez"]},{"id":"d23","t":"d","n":"Distrito Local 23","s":92,"ln":154571,"muns":["Juárez"]},{"id":"d24","t":"d","n":"Distrito Local 24","s":196,"ln":211731,"muns":["Aramberri","Doctor Arroyo","Galeana","General Zaragoza","Hualahuises","Iturbide","Linares","Mier y Noriega","Rayones","Santiago"]},{"id":"d25","t":"d","n":"Distrito Local 25","s":98,"ln":166064,"muns":["General Escobedo"]},{"id":"d26","t":"d","n":"Distrito Local 26","s":122,"ln":182650,"muns":["Allende","Cadereyta Jiménez","Montemorelos"]},{"id":"e","t":"e","n":"Nuevo León","s":2912,"ln":4465670,"muns":[]}];
  var q = new URLSearchParams(location.search),
    L = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } } };
  var busca = function (id) { return IDX.filter(function (x) { return x.id === id; })[0]; };
  var id = q.get('t');
  if (id && busca(id)) L.set('koinem_ter', id);
  else id = L.get('koinem_ter');
  var T = id && busca(id);
  var nz = function (s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
  var nf = function (n) { return Number(n).toLocaleString('es-MX'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function carga(t) {
    var a = document.createElement('script');
    a.src = 'datos/' + t.id + '.js?v=' + V;
    a.onload = function () {
      var b = document.createElement('script');
      b.src = 'app.js?v=' + V;
      b.onload = function () { var x = document.getElementById('boot'); if (x) x.remove(); };
      b.onerror = falla;
      document.body.appendChild(b);
    };
    a.onerror = falla;
    document.body.appendChild(a);
  }
  function falla() {
    window.__booted = true;
    var m = document.getElementById('bootmsg');
    if (m) m.innerHTML = 'No se pudieron bajar los datos. Revisa tu señal.<br><button id="ksr" style="margin-top:16px;font:600 17px system-ui;padding:12px 22px;border-radius:12px;border:0;background:#fff;color:#1f2b36">Intentar de nuevo</button><br><button id="ksc" style="margin-top:12px;font:15px system-ui;padding:10px;border:0;background:none;color:#fff;text-decoration:underline">Elegir otro territorio</button>';
    document.getElementById('ksr').onclick = function () { location.reload(); };
    document.getElementById('ksc').onclick = function () { try { localStorage.removeItem('koinem_ter'); } catch (e) {} location.href = location.pathname; };
  }
  function listo() {
    window.__booted = true;
    var x = document.getElementById('boot');
    if (x) x.remove();
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  var K = document.createElement('div');
  K.id = 'kini';
  /* los que coinciden con la búsqueda salen primero */
  var corta = function (M, s) {
    var A = M.filter(function (m) { return s && nz(m).indexOf(s) >= 0; }), R = A.concat(M.filter(function (m) { return A.indexOf(m) < 0; }));
    return R.slice(0, 5).join(', ') + (R.length > 5 ? ' y ' + (R.length - 5) + ' más' : '');
  };
  function elegir() {
    var tp = 'm';
    K.innerHTML =
      '<div class="kpag"><h1>Koine</h1><p>¿Para qué campaña es?</p><div class="kseg" role="tablist"><button data-t="m">Municipio</button><button data-t="d">Distrito local</button><button data-t="e">Todo el estado</button></div><input id="kq" type="search" autocomplete="off"><div id="kl"></div></div>';
    document.body.appendChild(K);
    var pinta = function () {
      K.querySelectorAll('.kseg button').forEach(function (b) { b.className = b.dataset.t === tp ? 'on' : ''; });
      var i = document.getElementById('kq'), s = nz(i.value.trim());
      i.style.display = tp === 'e' ? 'none' : '';
      i.placeholder = tp === 'm' ? 'Buscar municipio' : 'Buscar distrito o municipio';
      var R = IDX.filter(function (x) { return x.t === tp && (!s || nz(x.n + ' ' + x.muns.join(' ')).indexOf(s) >= 0); });
      document.getElementById('kl').innerHTML = R.length
        ? R.map(function (x) {
            return '<button data-id="' + x.id + '"><b>' + esc(x.n) + '</b><span>' + (x.muns.length ? esc(corta(x.muns, s)) + '<br>' : '') + (tp === 'e' ? 'Gubernatura · ' : '') + nf(x.s) + ' secciones · ' + nf(x.ln) + ' electores</span></button>';
          }).join('')
        : '<p>No hay ninguno con ese nombre.</p>';
      K.querySelectorAll('[data-id]').forEach(function (b) { b.onclick = function () { datos(busca(b.dataset.id)); }; });
    };
    K.querySelectorAll('.kseg button').forEach(function (b) { b.onclick = function () { tp = b.dataset.t; document.getElementById('kq').value = ''; pinta(); }; });
    document.getElementById('kq').oninput = pinta;
    pinta();
    listo();
  }
  function hayDatos(t) {
    try { var s = JSON.parse(L.get('koinem_' + t.id) || 'null'); return !!(s && s.v && (s.users || []).length); } catch (e) { return false; }
  }
  function entra(t) { L.set('koinem_ter', t.id); location.replace(location.pathname + (location.search && !q.has('t') ? location.search : '')); }
  function datos(t) {
    if (hayDatos(t)) return entra(t);
    var P = [['PAN', 'PAN'], ['PRI', 'PRI'], ['PRD', 'PRD'], ['MC', 'MC'], ['MOR', 'Morena'], ['PVEM', 'PVEM'], ['PT', 'PT'], ['OTR', 'Otro o independiente']], f = {};
    K.innerHTML =
      '<div class="kpag"><button id="kb" class="kback">Cambiar territorio</button><h1>' + esc(t.n) + '</h1><p>' + { m: 'Alcaldía', d: 'Diputación local', e: 'Gubernatura' }[t.t] + '</p><label>Tu nombre<input id="kn" autocomplete="name"></label><label>PIN de 4 a 6 números (opcional)<input id="kp" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></label><label>Nombre de quien compite (opcional)<input id="kc" autocomplete="off"></label><div class="klb">Partidos de la candidatura (opcional)</div><div class="kchips">' +
      P.map(function (p) { return '<button data-p="' + p[0] + '" aria-pressed="false">' + p[1] + '</button>'; }).join('') +
      '</div><div id="ke" role="alert"></div><button id="kok" class="kgo">Empezar</button><p class="knota">Todo se guarda solo en este teléfono. Saca respaldos desde Más.</p></div>';
    if (!K.parentNode) document.body.appendChild(K);
    K.scrollTop = 0;
    document.getElementById('kb').onclick = function () { try { localStorage.removeItem('koinem_ter'); } catch (e) {} if (q.has('t')) location.href = location.pathname; else { K.remove(); elegir(); } };
    K.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { f[b.dataset.p] = !f[b.dataset.p]; b.className = f[b.dataset.p] ? 'on' : ''; b.setAttribute('aria-pressed', !!f[b.dataset.p]); }; });
    document.getElementById('kok').onclick = function () {
      var n = document.getElementById('kn').value.trim(), p = document.getElementById('kp').value.replace(/\D/g, ''), e = document.getElementById('ke');
      if (!n) { e.textContent = 'Escribe tu nombre para empezar.'; return; }
      if (p && p.length < 4) { e.textContent = 'El PIN lleva de 4 a 6 números.'; return; }
      var S = {};
      try { S = JSON.parse(L.get('koinem_' + t.id) || 'null') || {}; } catch (x) {}
      if (!S.v) S = { v: 3, days: {}, caps: [], tally: [], prefs: { voice: true, hc: false } };
      S.users = [{ id: 'u1', n: n, rol: 'c1', tel: '', pin: p, on: true }];
      S.me = 'u1';
      S.camp = { cand: document.getElementById('kc').value.replace(/[<>&"'`]/g, '').trim(), f: P.map(function (x) { return x[0]; }).filter(function (x) { return f[x]; }) };
      if (!L.set('koinem_' + t.id, JSON.stringify(S))) { e.textContent = 'Este navegador no deja guardar datos. Sal del modo privado e intenta otra vez.'; return; }
      entra(t);
    };
    listo();
  }
  var rep = q.has('rep');
  if (!rep && T) { try { rep = !!((JSON.parse(L.get('koinem_' + T.id) || '{}') || {}).prefs || {}).rep; } catch (e) {} }
  if (T && (rep || hayDatos(T))) carga(T);
  else if (T && q.has('t')) datos(T);
  else elegir();
})();
