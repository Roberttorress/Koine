/* Koine · primera pantalla: se elige municipio, distrito local o estado. Después carga los datos de ese territorio y la app. */
(function () {
  var V = '__BUILD__',
    IDX = __INDICE__;
  var q = new URLSearchParams(location.search),
    L = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } } };
  var busca = function (id) { return IDX.filter(function (x) { return x.id === id; })[0]; };
  var id = q.get('t');
  if (id && busca(id)) L.set('koine_ter', id);
  else id = L.get('koine_ter');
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
    document.getElementById('ksc').onclick = function () { try { localStorage.removeItem('koine_ter'); } catch (e) {} location.href = location.pathname; };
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
    try { var s = JSON.parse(L.get('koine_' + t.id) || 'null'); return !!(s && s.v && (s.users || []).length); } catch (e) { return false; }
  }
  function entra(t) { L.set('koine_ter', t.id); location.replace(location.pathname + (location.search && !q.has('t') ? location.search : '')); }
  function datos(t) {
    if (hayDatos(t)) return entra(t);
    var P = [['PAN', 'PAN'], ['PRI', 'PRI'], ['PRD', 'PRD'], ['MC', 'MC'], ['MOR', 'Morena'], ['PVEM', 'PVEM'], ['PT', 'PT'], ['OTR', 'Otro o independiente']], f = {};
    K.innerHTML =
      '<div class="kpag"><button id="kb" class="kback">Cambiar territorio</button><h1>' + esc(t.n) + '</h1><p>' + { m: 'Alcaldía', d: 'Diputación local', e: 'Gubernatura' }[t.t] + '</p><label>Tu nombre<input id="kn" autocomplete="name"></label><label>PIN de 4 a 6 números (opcional)<input id="kp" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></label><label>Nombre de quien compite (opcional)<input id="kc" autocomplete="off"></label><div class="klb">Partidos de la candidatura (opcional)</div><div class="kchips">' +
      P.map(function (p) { return '<button data-p="' + p[0] + '" aria-pressed="false">' + p[1] + '</button>'; }).join('') +
      '</div><div id="ke" role="alert"></div><button id="kok" class="kgo">Empezar</button><p class="knota">Todo se guarda solo en este teléfono. Saca respaldos desde Más.</p></div>';
    if (!K.parentNode) document.body.appendChild(K);
    K.scrollTop = 0;
    document.getElementById('kb').onclick = function () { try { localStorage.removeItem('koine_ter'); } catch (e) {} if (q.has('t')) location.href = location.pathname; else { K.remove(); elegir(); } };
    K.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { f[b.dataset.p] = !f[b.dataset.p]; b.className = f[b.dataset.p] ? 'on' : ''; b.setAttribute('aria-pressed', !!f[b.dataset.p]); }; });
    document.getElementById('kok').onclick = function () {
      var n = document.getElementById('kn').value.trim(), p = document.getElementById('kp').value.replace(/\D/g, ''), e = document.getElementById('ke');
      if (!n) { e.textContent = 'Escribe tu nombre para empezar.'; return; }
      if (p && p.length < 4) { e.textContent = 'El PIN lleva de 4 a 6 números.'; return; }
      var S = {};
      try { S = JSON.parse(L.get('koine_' + t.id) || 'null') || {}; } catch (x) {}
      if (!S.v) S = { v: 3, days: {}, caps: [], tally: [], prefs: { voice: true, hc: false } };
      S.users = [{ id: 'u1', n: n, rol: 'c1', tel: '', pin: p, on: true }];
      S.me = 'u1';
      S.camp = { cand: document.getElementById('kc').value.replace(/[<>&"'`]/g, '').trim(), f: P.map(function (x) { return x[0]; }).filter(function (x) { return f[x]; }) };
      if (!L.set('koine_' + t.id, JSON.stringify(S))) { e.textContent = 'Este navegador no deja guardar datos. Sal del modo privado e intenta otra vez.'; return; }
      entra(t);
    };
    listo();
  }
  var rep = q.has('rep');
  if (!rep && T) { try { rep = !!((JSON.parse(L.get('koine_' + T.id) || '{}') || {}).prefs || {}).rep; } catch (e) {} }
  if (T && (rep || hayDatos(T))) carga(T);
  else if (T && q.has('t')) datos(T);
  else elegir();
})();
