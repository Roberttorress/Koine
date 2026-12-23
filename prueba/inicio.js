/* Koine · primera pantalla: entrar con usuario y PIN, unirse con el enlace de invitación o ver la demostración. Después carga el territorio y la app. */
(function () {
  var V = '6cf21f64',
    IDX = [{"id":"m1","t":"m","n":"Abasolo","s":2,"ln":2596,"muns":[]},{"id":"m2","t":"m","n":"Agualeguas","s":9,"ln":4583,"muns":[]},{"id":"m4","t":"m","n":"Allende","s":19,"ln":31211,"muns":[]},{"id":"m5","t":"m","n":"Anáhuac","s":16,"ln":14690,"muns":[]},{"id":"m6","t":"m","n":"Apodaca","s":313,"ln":484172,"muns":[]},{"id":"m7","t":"m","n":"Aramberri","s":17,"ln":12641,"muns":[]},{"id":"m8","t":"m","n":"Bustamante","s":4,"ln":3529,"muns":[]},{"id":"m9","t":"m","n":"Cadereyta Jiménez","s":61,"ln":93702,"muns":[]},{"id":"m11","t":"m","n":"Cerralvo","s":8,"ln":7562,"muns":[]},{"id":"m13","t":"m","n":"China","s":12,"ln":10567,"muns":[]},{"id":"m12","t":"m","n":"Ciénega de Flores","s":20,"ln":50126,"muns":[]},{"id":"m14","t":"m","n":"Doctor Arroyo","s":37,"ln":30230,"muns":[]},{"id":"m15","t":"m","n":"Doctor Coss","s":8,"ln":2900,"muns":[]},{"id":"m16","t":"m","n":"Doctor González","s":4,"ln":3331,"muns":[]},{"id":"m10","t":"m","n":"El Carmen","s":4,"ln":48786,"muns":[]},{"id":"m17","t":"m","n":"Galeana","s":37,"ln":30786,"muns":[]},{"id":"m18","t":"m","n":"García","s":144,"ln":247932,"muns":[]},{"id":"m20","t":"m","n":"General Bravo","s":7,"ln":6497,"muns":[]},{"id":"m21","t":"m","n":"General Escobedo","s":170,"ln":345349,"muns":[]},{"id":"m22","t":"m","n":"General Terán","s":15,"ln":13935,"muns":[]},{"id":"m23","t":"m","n":"General Treviño","s":3,"ln":2134,"muns":[]},{"id":"m24","t":"m","n":"General Zaragoza","s":5,"ln":5131,"muns":[]},{"id":"m25","t":"m","n":"General Zuazua","s":45,"ln":58333,"muns":[]},{"id":"m26","t":"m","n":"Guadalupe","s":310,"ln":553176,"muns":[]},{"id":"m28","t":"m","n":"Hidalgo","s":9,"ln":13313,"muns":[]},{"id":"m29","t":"m","n":"Higueras","s":2,"ln":1541,"muns":[]},{"id":"m30","t":"m","n":"Hualahuises","s":9,"ln":6568,"muns":[]},{"id":"m31","t":"m","n":"Iturbide","s":4,"ln":3299,"muns":[]},{"id":"m32","t":"m","n":"Juárez","s":172,"ln":302849,"muns":[]},{"id":"m33","t":"m","n":"Lampazos de Naranjo","s":5,"ln":5240,"muns":[]},{"id":"m34","t":"m","n":"Linares","s":47,"ln":68791,"muns":[]},{"id":"m3","t":"m","n":"Los Aldamas","s":5,"ln":2195,"muns":[]},{"id":"m27","t":"m","n":"Los Herreras","s":6,"ln":3073,"muns":[]},{"id":"m43","t":"m","n":"Los Ramones","s":12,"ln":5936,"muns":[]},{"id":"m35","t":"m","n":"Marín","s":3,"ln":5319,"muns":[]},{"id":"m36","t":"m","n":"Melchor Ocampo","s":2,"ln":2087,"muns":[]},{"id":"m37","t":"m","n":"Mier y Noriega","s":10,"ln":6927,"muns":[]},{"id":"m38","t":"m","n":"Mina","s":7,"ln":5093,"muns":[]},{"id":"m39","t":"m","n":"Montemorelos","s":42,"ln":57737,"muns":[]},{"id":"m40","t":"m","n":"Monterrey","s":752,"ln":963309,"muns":[]},{"id":"m41","t":"m","n":"Parás","s":3,"ln":2195,"muns":[]},{"id":"m42","t":"m","n":"Pesquería","s":46,"ln":91887,"muns":[]},{"id":"m44","t":"m","n":"Rayones","s":5,"ln":3040,"muns":[]},{"id":"m45","t":"m","n":"Sabinas Hidalgo","s":24,"ln":30770,"muns":[]},{"id":"m46","t":"m","n":"Salinas Victoria","s":27,"ln":60909,"muns":[]},{"id":"m47","t":"m","n":"San Nicolás de los Garza","s":243,"ln":360347,"muns":[]},{"id":"m19","t":"m","n":"San Pedro Garza García","s":62,"ln":112767,"muns":[]},{"id":"m48","t":"m","n":"Santa Catarina","s":107,"ln":235975,"muns":[]},{"id":"m49","t":"m","n":"Santiago","s":25,"ln":44318,"muns":[]},{"id":"m50","t":"m","n":"Vallecillo","s":7,"ln":2445,"muns":[]},{"id":"m51","t":"m","n":"Villaldama","s":6,"ln":3841,"muns":[]},{"id":"d1","t":"d","n":"Distrito Local 01","s":67,"ln":177071,"muns":["Monterrey"]},{"id":"d2","t":"d","n":"Distrito Local 02","s":125,"ln":205409,"muns":["Monterrey"]},{"id":"d3","t":"d","n":"Distrito Local 03","s":105,"ln":182254,"muns":["Monterrey"]},{"id":"d4","t":"d","n":"Distrito Local 04","s":59,"ln":138067,"muns":["Abasolo","Bustamante","El Carmen","Hidalgo","Mina","Salinas Victoria","Villaldama"]},{"id":"d5","t":"d","n":"Distrito Local 05","s":102,"ln":147991,"muns":["Apodaca"]},{"id":"d6","t":"d","n":"Distrito Local 06","s":352,"ln":213578,"muns":["Monterrey"]},{"id":"d7","t":"d","n":"Distrito Local 07","s":110,"ln":166018,"muns":["Apodaca"]},{"id":"d8","t":"d","n":"Distrito Local 08","s":103,"ln":184997,"muns":["Monterrey"]},{"id":"d9","t":"d","n":"Distrito Local 09","s":114,"ln":175766,"muns":["San Nicolás de los Garza"]},{"id":"d10","t":"d","n":"Distrito Local 10","s":129,"ln":184581,"muns":["San Nicolás de los Garza"]},{"id":"d11","t":"d","n":"Distrito Local 11","s":131,"ln":157423,"muns":["Los Aldamas","Cerralvo","China","Doctor Coss","Doctor González","General Bravo","General Terán","General Treviño","Los Herreras","Marín","Melchor Ocampo","Pesquería","Los Ramones"]},{"id":"d12","t":"d","n":"Distrito Local 12","s":62,"ln":132909,"muns":["García"]},{"id":"d13","t":"d","n":"Distrito Local 13","s":80,"ln":183055,"muns":["Guadalupe"]},{"id":"d14","t":"d","n":"Distrito Local 14","s":86,"ln":176443,"muns":["Guadalupe"]},{"id":"d15","t":"d","n":"Distrito Local 15","s":144,"ln":193678,"muns":["Guadalupe"]},{"id":"d16","t":"d","n":"Distrito Local 16","s":101,"ln":170163,"muns":["Apodaca"]},{"id":"d17","t":"d","n":"Distrito Local 17","s":72,"ln":179285,"muns":["General Escobedo"]},{"id":"d18","t":"d","n":"Distrito Local 18","s":93,"ln":181760,"muns":["San Pedro Garza García","Santa Catarina"]},{"id":"d19","t":"d","n":"Distrito Local 19","s":76,"ln":166982,"muns":["Santa Catarina"]},{"id":"d20","t":"d","n":"Distrito Local 20","s":82,"ln":115023,"muns":["García"]},{"id":"d21","t":"d","n":"Distrito Local 21","s":131,"ln":169923,"muns":["Agualeguas","Anáhuac","Ciénega de Flores","General Zuazua","Higueras","Lampazos de Naranjo","Parás","Sabinas Hidalgo","Vallecillo"]},{"id":"d22","t":"d","n":"Distrito Local 22","s":80,"ln":148278,"muns":["Juárez"]},{"id":"d23","t":"d","n":"Distrito Local 23","s":92,"ln":154571,"muns":["Juárez"]},{"id":"d24","t":"d","n":"Distrito Local 24","s":196,"ln":211731,"muns":["Aramberri","Doctor Arroyo","Galeana","General Zaragoza","Hualahuises","Iturbide","Linares","Mier y Noriega","Rayones","Santiago"]},{"id":"d25","t":"d","n":"Distrito Local 25","s":98,"ln":166064,"muns":["General Escobedo"]},{"id":"d26","t":"d","n":"Distrito Local 26","s":122,"ln":182650,"muns":["Allende","Cadereyta Jiménez","Montemorelos"]},{"id":"e","t":"e","n":"Nuevo León","s":2912,"ln":4465670,"muns":[]}],
    SB = {"url":"https://chlqpizlrjcnateovbeq.supabase.co","key":"sb_publishable_aEBfw08vZTboQL_V73jZaQ_FRDGf3qw"};
  window.__SB = SB;
  /* territorio que abre la demostración: uno solo, para no regalar los demás */
  var MUESTRA = 'm34';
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
      '<div class="kpag"><button id="kb" class="kback">Volver</button><h1>Demostración</h1><p>Escoge el territorio que quieres ver.</p><div class="kseg" role="tablist"><button data-t="m">Municipio</button><button data-t="d">Distrito local</button><button data-t="e">Todo el estado</button></div><input id="kq" type="search" autocomplete="off"><div id="kl"></div></div>';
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
      K.querySelectorAll('[data-id]').forEach(function (b) { b.onclick = function () { L.set('koine_demo', JSON.stringify({ id: b.dataset.id })); location.replace(location.pathname); }; });
    };
    K.querySelectorAll('.kseg button').forEach(function (b) { b.onclick = function () { tp = b.dataset.t; document.getElementById('kq').value = ''; pinta(); }; });
    document.getElementById('kq').oninput = pinta;
    document.getElementById('kb').onclick = function () { entrada(); };
    pinta();
    listo();
  }
  function hayDatos(t) {
    try { var s = JSON.parse(L.get('koine_' + t.id) || 'null'); return !!(s && s.v && (s.users || []).length); } catch (e) { return false; }
  }
  /* ---------- servidor ---------- */
  function pide(o) {
    return fetch(SB.url + '/functions/v1/acceso', { method: 'POST', headers: { apikey: SB.key, 'Content-Type': 'application/json' }, body: JSON.stringify(o) }).then(
      function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); },
      function () { return { ok: false, d: { error: 'No se pudo conectar. Revisa tu señal.' } }; }
    );
  }
  function api(o, tk) {
    return fetch(SB.url + '/functions/v1/acceso', { method: 'POST', headers: { apikey: SB.key, Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' }, body: JSON.stringify(o) }).then(
      function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); },
      function () { return { ok: false, d: { error: 'No se pudo conectar. Revisa tu señal.' } }; }
    );
  }
  function lee() { try { return JSON.parse(L.get('koine_sb') || 'null'); } catch (e) { return null; } }
  var SES = lee();
  if (SES && !(SES.yo && SES.camp && busca(SES.camp.ter))) SES = null;
  /* deja lista la memoria de esta campaña en el teléfono */
  function guarda(d) {
    SES = { access_token: d.session.access_token, refresh_token: d.session.refresh_token, expires_at: d.session.expires_at, yo: d.yo, camp: d.camp, perms: d.perms };
    return L.set('koine_sb', JSON.stringify(SES));
  }
  function memoria() {
    var k = 'koine_c_' + SES.camp.id, S = null;
    try { S = JSON.parse(L.get(k) || 'null'); } catch (e) {}
    if (!S || !S.v) S = { v: 3, days: {}, caps: [], tally: [], prefs: { voice: true, hc: false }, users: [] };
    var f = SES.camp.partidos || [];
    if (S.dd && S.dd.cfg && S.camp && (S.camp.f || []).join() !== f.join()) delete S.dd.cfg.p;
    S.camp = { cand: SES.camp.cand || '', f: f };
    L.set(k, JSON.stringify(S));
  }
  var ini = function (h) { K.innerHTML = '<div class="kpag">' + h + '</div>'; if (!K.parentNode) document.body.appendChild(K); K.scrollTop = 0; listo(); };
  var el = function (x) { return document.getElementById(x); };
  var ocupa = function (b, t) { var a = b.textContent; b.disabled = true; b.textContent = t; return function () { b.disabled = false; b.textContent = a; }; };
  var MEM = 'Este navegador no deja guardar datos. Sal del modo privado e intenta otra vez.';
  function abre() { memoria(); location.replace(location.pathname); }

  function entrada(msg, usuario) {
    ini('<h1>Koine</h1>' + (SB
      ? '<p>Entra con tu usuario y tu PIN.</p><form id="kf"><label>Usuario<input id="ku" autocomplete="username" autocapitalize="none" spellcheck="false" value="' + esc(usuario || '') + '"></label><label>PIN<input id="kp" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password"></label><div id="ke" role="alert">' + esc(msg || '') + '</div><button class="kgo" id="kok">Entrar</button></form><p class="knota">Si es tu primera vez, abre el enlace de invitación que te mandaron.</p>'
      : '<p>Inteligencia electoral y territorial de Nuevo León.</p>') + '<button class="klink" id="kd">Ver la demostración</button>');
    el('kd').onclick = function () { L.set('koine_demo', JSON.stringify({ id: MUESTRA })); location.replace(location.pathname); };
    if (!SB) return;
    el('kf').onsubmit = function (ev) {
      ev.preventDefault();
      var u = el('ku').value.trim(), p = el('kp').value.trim(), e = el('ke');
      e.textContent = '';
      if (!u) { e.textContent = 'Escribe tu usuario.'; return; }
      if (!/^\d{6}$/.test(p)) { e.textContent = 'El PIN lleva 6 números.'; return; }
      var ya = ocupa(el('kok'), 'Entrando…');
      pide({ accion: 'entrar', usuario: u, pin: p }).then(function (r) {
        if (!r.ok || !r.d.session) { ya(); el('kp').value = ''; e.textContent = (r.d.error || 'Algo falló. Intenta otra vez.') + (r.d.quedan ? ' Te quedan ' + r.d.quedan + (r.d.quedan === 1 ? ' intento.' : ' intentos.') : ''); return; }
        if (!guarda(r.d)) { ya(); e.textContent = MEM; return; }
        abre();
      });
    };
  }

  var NIV = { c1: 'Responsable', c2: 'Administrador', c31: 'Gestoría', c32: 'Chofer y agenda', c4: 'Seccional', c5: 'Manzanera', c6: 'Promotor' };
  function unirse(cod) {
    ini('<h1>Koine</h1><p>Abriendo tu invitación…</p>');
    pide({ accion: 'invitacion', codigo: cod }).then(function (r) {
      if (!r.ok) {
        var red = !r.d.error || /conectar/.test(r.d.error);
        ini('<h1>Koine</h1><p>' + esc(r.d.error || 'No se pudo abrir la invitación.') + '</p><button class="kgo" id="kok">' + (red ? 'Intentar de nuevo' : 'Entrar con mi usuario') + '</button>');
        el('kok').onclick = function () { if (red) unirse(cod); else { history.replaceState(null, '', location.pathname); entrada(); } };
        return;
      }
      var i = r.d;
      ini('<h1>' + esc(i.campana) + '</h1><p>Te invitaron como ' + NIV[i.rol].toLowerCase() + '. Crea tu acceso.</p><form id="kf"><label>Nombre y apellido<input id="kn" autocomplete="name" value="' + esc(i.nombre) + '"></label><label>PIN de 6 números<input id="kp1" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></label><label>Repite tu PIN<input id="kp2" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></label><div id="ke" role="alert"></div><button class="kgo" id="kok">Crear mi acceso</button></form>');
      el('kf').onsubmit = function (ev) {
        ev.preventDefault();
        var n = el('kn').value.trim(), p = el('kp1').value, e = el('ke');
        e.textContent = '';
        if (n.length < 3) { e.textContent = 'Escribe tu nombre.'; return; }
        if (!/^\d{6}$/.test(p)) { e.textContent = 'El PIN lleva 6 números.'; return; }
        if (p !== el('kp2').value) { e.textContent = 'Los dos PIN no son iguales.'; return; }
        var ya = ocupa(el('kok'), 'Creando…');
        pide({ accion: 'unirse', codigo: cod, nombre: n, pin: p }).then(function (r) {
          if (!r.ok) { ya(); e.textContent = r.d.error || 'Algo falló. Intenta otra vez.'; return; }
          history.replaceState(null, '', location.pathname);
          if (r.d.pendiente || r.d.entra) {
            acceso(r.d.usuario, r.d.pendiente ? 'Falta que te aprueben' : 'Tu acceso está listo', r.d.pendiente ? 'Avísale a tu responsable. Cuando te apruebe, entra con este usuario y tu PIN.' : 'Entra con este usuario y tu PIN.', 'Ir a la entrada', function () { entrada('', r.d.usuario); });
            return;
          }
          if (!guarda(r.d)) { ya(); e.textContent = MEM; return; }
          if (SES.yo.rol === 'c1' && !SES.camp.inicio_ok) campana();
          else fin();
        });
      };
    });
  }
  function acceso(usuario, t, txt, bt, f) {
    ini('<h1>' + t + '</h1><p>' + txt + '</p><div class="kdato"><span>Tu usuario</span><b>' + esc(usuario) + '</b></div><button class="kgo" id="kok">' + bt + '</button>');
    el('kok').onclick = f;
  }
  var fin = function () { acceso(SES.yo.usuario, 'Ya tienes acceso', 'Guarda tu usuario. Con él y tu PIN entras en cualquier teléfono.', 'Abrir Koine', abre); };
  /* primera vez del responsable: de quién es la campaña */
  function campana() {
    var P = [['PAN', 'PAN'], ['PRI', 'PRI'], ['PRD', 'PRD'], ['MC', 'MC'], ['MOR', 'Morena'], ['PVEM', 'PVEM'], ['PT', 'PT'], ['OTR', 'Otro o independiente']], f = {}, t = busca(SES.camp.ter);
    ini('<h1>Tu campaña</h1><p>' + esc(t.n) + ', ' + { m: 'alcaldía', d: 'diputación local', e: 'gubernatura' }[t.t] + '. ' + nf(t.s) + ' secciones y ' + nf(t.ln) + ' electores.</p><label>Nombre de quien compite<input id="kc" autocomplete="off" value="' + esc(SES.camp.cand) + '"></label><div class="klb">Partidos de la candidatura</div><div class="kchips">' +
      P.map(function (p) { return '<button type="button" data-p="' + p[0] + '" aria-pressed="false">' + p[1] + '</button>'; }).join('') + '</div><div id="ke" role="alert"></div><button class="kgo" id="kok">Guardar y seguir</button><button class="klink" id="kno">Lo hago después</button>');
    K.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { f[b.dataset.p] = !f[b.dataset.p]; b.className = f[b.dataset.p] ? 'on' : ''; b.setAttribute('aria-pressed', !!f[b.dataset.p]); }; });
    el('kno').onclick = fin;
    el('kok').onclick = function () {
      var ya = ocupa(el('kok'), 'Guardando…');
      api({ accion: 'campana', cand: el('kc').value.trim(), partidos: P.map(function (x) { return x[0]; }).filter(function (x) { return f[x]; }), inicio_ok: true }, SES.access_token).then(function (r) {
        if (!r.ok) { ya(); el('ke').textContent = r.d.error || 'No se pudo guardar.'; return; }
        SES.camp = r.d.camp;
        L.set('koine_sb', JSON.stringify(SES));
        fin();
      });
    };
  }

  /* ---------- demostración: datos de ejemplo que se borran cada día ---------- */
  function demo() { try { return JSON.parse(L.get('koine_demo') || 'null'); } catch (e) { return null; } }
  function abreDemo(d, t) {
    var h = new Date(), hoy = h.getFullYear() + '-' + (h.getMonth() + 1) + '-' + h.getDate(), k = 'koine_demo_' + t.id;
    if (d.dia !== hoy || !L.get(k)) {
      try { indexedDB.deleteDatabase('koine_fotos_demo_' + t.id); } catch (e) {}
      L.set(k, JSON.stringify({ v: 3, days: {}, caps: [], tally: [], prefs: { voice: true, hc: false, demoOn: 1 }, users: [{ id: 'u1', n: 'Equipo demo', rol: 'c1', tel: '', pin: '', on: true }], me: 'u1', camp: { cand: '', f: [] } }));
      L.set('koine_demo', JSON.stringify({ id: t.id, dia: hoy }));
    }
    window.__K = { modo: 'demo' };
    carga(t);
  }

  var rep = q.has('rep');
  if (!rep && T) { try { rep = !!((JSON.parse(L.get('koine_' + T.id) || '{}') || {}).prefs || {}).rep; } catch (e) {} }
  var D = demo(), DT = D && D.id === MUESTRA && busca(D.id), cod = q.get('i');
  if (T && rep) carga(T);
  else if (cod && SB && SES) {
    ini('<h1>Ya tienes acceso</h1><p>En este teléfono está abierta la sesión de ' + esc(SES.yo.nombre) + ' en ' + esc(SES.camp.nombre) + '. Para usar el enlace nuevo, primero cierra sesión en Más y ábrelo otra vez.</p><button class="kgo" id="kok">Abrir Koine</button>');
    el('kok').onclick = function () { location.replace(location.pathname); };
  } else if (cod && SB) unirse(cod);
  else if (SES && SB) { window.__K = { modo: 'cuenta', camp: SES.camp.id }; memoria(); carga(busca(SES.camp.ter)); }
  else if (DT) abreDemo(D, DT);
  else if (!SB && T && hayDatos(T)) carga(T);
  else { var m = ''; try { m = sessionStorage.getItem('sb_msg') || ''; sessionStorage.removeItem('sb_msg'); } catch (e) {} entrada(m); }
})();
