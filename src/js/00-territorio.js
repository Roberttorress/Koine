/* Territorio elegido (municipio, distrito local o estado) y datos de la campaña. Todo lo que distingue a una campaña de otra sale de aquí. */
const TER = window.__D.ter;
const KEY = 'koine_' + TER.id,
  FDB = 'koine_fotos_' + TER.id;
const LUG = { m: 'municipio', d: 'distrito', e: 'estado' }[TER.t],
  DEL = 'del ' + LUG,
  EL = 'el ' + LUG,
  CARGO = { m: 'Alcaldía', d: 'Diputación local', e: 'Gubernatura' }[TER.t];
/* nombre corto para archivos */
const FN = TER.n
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^A-Za-z0-9]+/g, '_');
let CAND = 'la campaña',
  MIA = 'Tu candidatura',
  mia = 'tu candidatura';
/* partidos del acta. b: d = tu fuerza, a = PAN-PRI-PRD, m = Morena y aliados, c = MC, x = otros */
const PARTS = [
  ['PAN', 'PAN', 'a'],
  ['PRI', 'PRI', 'a'],
  ['PRD', 'PRD', 'a'],
  ['MC', 'Movimiento Ciudadano', 'c'],
  ['MOR', 'Morena', 'm'],
  ['PVEM', 'PVEM', 'm'],
  ['PT', 'PT', 'm'],
];
const ddpDe = (f) => {
  f = f || [];
  const mm = f.some((k) => /^(MOR|PVEM|PT)$/.test(k)),
    aa = f.some((k) => /^(PAN|PRI|PRD)$/.test(k)),
    P = PARTS.map((p) => [p[0], p[1], f.includes(p[0]) ? 'd' : p[2]]);
  if (!f.length || f.includes('OTR')) P.push(['PROP', 'Tu candidatura (otro partido o independiente)', 'd']);
  P.push(
    ['CA', 'Combinaciones PAN-PRI-PRD', aa ? 'd' : 'a'],
    ['CM', 'Combinaciones Morena-PVEM-PT', mm ? 'd' : 'm'],
    ['OT', 'Otros partidos e independientes', 'x'],
    ['NR', 'Candidatos no registrados', 'x'],
    ['NU', 'Votos nulos', 'x'],
  );
  return P;
};
/* a qué partidos corresponde cada contendiente de 2024 */
const contPart = (k, n) => (k === 'FyC' ? n.split('-') : k === 'SHH' ? ['MOR', 'PVEM'] : [k === 'MORENA' ? 'MOR' : k]);
