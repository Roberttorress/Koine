/* Campaña y territorio: nombre y partidos de quien compite (los dos opcionales) y cambio de municipio, distrito o estado. */
const PCHIP = PARTS.map((p) => [p[0], p[0] === 'MOR' ? 'Morena' : p[0]]).concat([['OTR', 'Otro o independiente']]);
function openCamp() {
  $('modal').style.display = 'flex';
  const b = $('mbox'),
    f = new Set(S.camp.f);
  b.innerHTML =
    '<h2 style="margin-top:0">Campaña y territorio</h2><div class="card"><b>' +
    esc(TER.n) +
    '</b><div class="mut">' +
    CARGO +
    ' · ' +
    fmt(SECS.length) +
    ' secciones · ' +
    fmt(SECS.reduce((a, x) => a + x.ln, 0)) +
    ' electores</div><button class="btn sec sm" id="kcter" style="margin-top:8px">Cambiar de territorio</button><div class="mut" style="margin-top:6px">Lo capturado aquí se queda guardado en este teléfono y vuelve a aparecer si regresas.</div></div>' +
    '<label><span class="mut">Nombre de quien compite (opcional)</span><input id="kcn" value="' +
    esc(S.camp.cand) +
    '" placeholder="Sale en mensajes y reportes"></label><h3>Partidos de tu candidatura (opcional)</h3><div class="mut">Sirve para saber cuántos votos te faltan por sección y para separar tus votos el Día D.</div><div class="chips kcp" style="flex-wrap:wrap;margin:8px 0">' +
    PCHIP.map((p) => '<button type="button" data-p="' + p[0] + '" class="' + (f.has(p[0]) ? 'on' : '') + '">' + p[1] + '</button>').join('') +
    '</div><button class="btn" id="kcok">Guardar</button>' +
    '<h3>De dónde salen los datos</h3><div class="mut">Resultados: ' +
    TER.src +
    ' por casilla (IEEPCNL, corte del 10 de junio de 2024). Secciones y calles: cartografía del INE. Los partidos que fueron juntos en 2024 aparecen sumados. Los recorridos cubren ' +
    TER.cub +
    ' de ' +
    TER.nsec +
    ' secciones' +
    (TER.cub < TER.nsec ? ': primero las que tienen más votos en disputa por kilómetro.' : '.') +
    ' Las casillas son las de 2024; confirma las de 2027 cuando salga el encarte.</div>';
  b.scrollTop = 0;
  b.querySelectorAll('[data-p]').forEach(
    (e) =>
      (e.onclick = () => {
        f.has(e.dataset.p) ? f.delete(e.dataset.p) : f.add(e.dataset.p);
        e.classList.toggle('on');
      }),
  );
  $('kcok').onclick = () => {
    const nf = PCHIP.map((p) => p[0]).filter((p) => f.has(p)),
      cambia = nf.join() !== S.camp.f.join();
    if (cambia && CASL.some((c) => hasActa(cg(c.id))) && !confirm('Ya hay actas capturadas. Al cambiar los partidos, lo capturado en partidos que desaparezcan deja de sumarse. ¿Seguir?')) return;
    S.camp = { cand: $('kcn').value.replace(/[<>&"'`]/g, '').trim(), f: nf };
    if (cambia) S.dd.cfg.p = ddpDe(nf).map((a) => ({ k: a[0], n: a[1], b: a[2] }));
    guardarLocal(true);
    location.reload();
  };
  $('kcter').onclick = () => {
    guardarLocal(true);
    try {
      localStorage.removeItem('koine_ter');
    } catch (e) {}
    location.href = location.pathname;
  };
}
