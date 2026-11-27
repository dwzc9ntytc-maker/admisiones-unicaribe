(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Iconos ---------- */
const P = {
  home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  file:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  folder:'<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
  list:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  up:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

/* ---------- Datos del formulario ---------- */
const required = v => '';
const idDoc = v => /^[A-Za-z0-9-]{6,20}$/.test(v) ? '' : 'Ingresa entre 6 y 20 caracteres, sin espacios.';
const email = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Escribe un correo válido, por ejemplo nombre@correo.com.';
const phone = v => v.replace(/\D/g, '').length >= 10 ? '' : 'Incluye los 10 dígitos, por ejemplo 809-555-0123.';
const birth = v => { const d = new Date(v), a = (Date.now() - d) / 31557600000; return isNaN(a) || a < 15 || a > 80 ? 'Revisa la fecha: debes tener al menos 15 años.' : ''; };
const avg = v => v >= 0 && v <= 100 && v !== '' ? '' : 'Ingresa un promedio entre 0 y 100.';
const year = v => v >= 1990 && v <= new Date().getFullYear() + 1 ? '' : 'Ingresa un año válido (1990 en adelante).';
const text = v => v.trim().length >= 2 ? '' : 'Escribe al menos 2 caracteres.';

const SECTIONS = {
  personales: { title: 'Datos personales', sub: 'Cuéntanos quién eres. Usa tus datos tal como aparecen en tu documento de identidad.', groups: [
    { t: 'Identidad', d: 'Información básica del aspirante.', f: [
      { id: 'nombres', l: 'Nombres', v: text },
      { id: 'apellidos', l: 'Apellidos', v: text },
      { id: 'nacimiento', l: 'Fecha de nacimiento', type: 'date', v: birth },
      { id: 'sexo', l: 'Sexo', type: 'select', o: ['Femenino', 'Masculino', 'Prefiero no decirlo'] },
      { id: 'nacionalidad', l: 'Nacionalidad', v: text },
      { id: 'documento', l: 'Cédula o pasaporte', v: idDoc, ph: '001-1234567-8' }] },
    { t: 'Contacto', d: 'Usaremos estos datos para comunicarnos contigo.', f: [
      { id: 'email', l: 'Correo electrónico', type: 'email', v: email },
      { id: 'telefono', l: 'Teléfono', type: 'tel', v: phone, ph: '809-555-0123' },
      { id: 'direccion', l: 'Dirección', v: text, full: 1 },
      { id: 'ciudad', l: 'Ciudad', v: text }] }] },
  academica: { title: 'Información académica', sub: 'Dinos de dónde vienes y qué quieres estudiar.', groups: [
    { t: 'Estudios previos', d: 'Datos de tu bachillerato.', f: [
      { id: 'colegio', l: 'Centro educativo', v: text, full: 1 },
      { id: 'anioGrad', l: 'Año de graduación', type: 'number', v: year, ph: '2026' },
      { id: 'promedio', l: 'Promedio general (0-100)', type: 'number', v: avg, ph: '88' }] },
    { t: 'Programa de interés', d: 'Elige la carrera y cómo quieres cursarla.', f: [
      { id: 'carrera', l: 'Carrera', type: 'select', full: 1, o: ['Administración de Empresas', 'Derecho', 'Psicología', 'Ingeniería de Software', 'Ingeniería Civil', 'Medicina', 'Mercadeo', 'Contabilidad', 'Comunicación Social'] },
      { id: 'turno', l: 'Turno', type: 'select', o: ['Matutino', 'Vespertino', 'Nocturno', 'Fin de semana'] },
      { id: 'modalidad', l: 'Modalidad', type: 'select', o: ['Presencial', 'Semipresencial', 'Virtual'] }] }] }
};
const DOCS = [
  { id: 'identidad', n: 'Cédula o pasaporte', d: 'Copia legible por ambos lados.' },
  { id: 'acta', n: 'Acta de nacimiento', d: 'Original o copia certificada.' },
  { id: 'notas', n: 'Récord de notas', d: 'Certificado de bachillerato o notas de último año.' },
  { id: 'foto', n: 'Foto 2x2', d: 'Fondo claro, rostro visible.' },
  { id: 'medico', n: 'Certificado médico', d: 'Emitido en los últimos 6 meses.' }
];
const REQS = [
  ['Haber completado el bachillerato o estar por graduarte', 'Presenta tu certificado o una constancia de estudios.'],
  ['Completar el formulario de admisión', 'Datos personales e información académica.'],
  ['Subir los 5 documentos solicitados', 'PDF, JPG o PNG de hasta 5 MB cada uno.'],
  ['Presentar la prueba de orientación académica', 'Te contactaremos con fecha y hora tras enviar tu solicitud.'],
  ['Pagar los derechos de admisión', 'Se realiza una vez la solicitud sea aprobada.']
];
const ROUTES = [
  ['inicio', 'Inicio', 'home'], ['solicitud', 'Mi solicitud', 'file'], ['personales', 'Datos personales', 'user'],
  ['academica', 'Información académica', 'cap'], ['documentos', 'Documentos', 'folder'],
  ['requisitos', 'Requisitos', 'list'], ['ayuda', 'Ayuda', 'help']
];
const STEPS = [['personales', 'Datos personales'], ['academica', 'Información académica'], ['documentos', 'Documentos'], ['solicitud', 'Revisión y envío']];

/* ---------- Estado ---------- */
const KEY = 'unicaribe-admision-v1';
let S = { data: {}, docs: {}, sent: false, read: '' };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const val = id => (S.data[id] ?? '').toString();
const allFields = k => SECTIONS[k].groups.flatMap(g => g.f);
const fDone = f => { const v = val(f.id).trim(); return v !== '' && !(f.v && f.v(v)); };
const secStat = k => { const f = allFields(k); return { done: f.filter(fDone).length, total: f.length }; };
const docsDone = () => DOCS.filter(d => S.docs[d.id]).length;
const stats = () => {
  const a = secStat('personales'), b = secStat('academica');
  const done = a.done + b.done + docsDone(), total = a.total + b.total + DOCS.length;
  const pct = Math.round(done / total * 100);
  const status = S.sent ? 'enviada' : pct === 100 ? 'lista' : pct > 0 ? 'progreso' : 'nuevo';
  return { a, b, done, total, pct, status, pending: (a.total - a.done) + (b.total - b.done) };
};
const STATUS = { nuevo: 'Sin iniciar', progreso: 'En progreso', lista: 'Lista para enviar', enviada: 'Solicitud enviada' };
const secState = k => { const s = k === 'documentos' ? { done: docsDone(), total: DOCS.length } : k === 'solicitud' ? null : secStat(k); return !s ? (S.sent ? 'done' : '') : s.done === s.total ? 'done' : s.done ? 'part' : ''; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Toasts ---------- */
function toast(msg, type = 'ok') {
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.innerHTML = ic(type === 'ok' ? 'ok' : 'bell') + `<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.style.opacity = 0; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 300); }, 3200);
}

/* ---------- Cromado: sidebar, header, notificaciones ---------- */
function notifications() {
  const s = stats(), n = [];
  if (S.sent) n.push(['ok', 'ok', 'Solicitud enviada', 'La estamos revisando. Te escribiremos por correo.']);
  else {
    if (s.pct === 0) n.push(['info', 'bell', '¡Bienvenido a UNICARIBE!', 'Empieza por tus datos personales.']);
    if (s.pending > 0 && s.pct > 0) n.push(['warn', 'clock', `${s.pending} datos pendientes`, 'Completa el formulario para avanzar.']);
    if (docsDone() < DOCS.length) n.push(['warn', 'folder', `Faltan ${DOCS.length - docsDone()} documentos`, 'Súbelos en la sección Documentos.']);
    if (s.pct === 100) n.push(['ok', 'ok', 'Todo listo', 'Ya puedes enviar tu solicitud.']);
  }
  return n;
}
function chrome() {
  const s = stats(), name = `${val('nombres')} ${val('apellidos')}`.trim();
  const hr = new Date().getHours(), g = hr < 12 ? 'Buenos días' : hr < 19 ? 'Buenas tardes' : 'Buenas noches';
  const first = val('nombres').trim().split(' ')[0];
  const both = fDone({ id: 'nombres', v: text }) && fDone({ id: 'apellidos', v: text });
  $('#greet').textContent = both ? `${g}, ${name}` : `${g}, aspirante`;
  $('#greetSub').textContent = both ? 'Aspirante · Proceso de admisión 2027' : 'Completa tus datos para personalizar tu portal';
  $('#avatar').textContent = both ? (first[0] + val('apellidos').trim()[0]).toUpperCase() : 'A';
  $('#statusBadge').className = 'badge ' + s.status;
  $('#statusBadge').textContent = STATUS[s.status];
  $$('[data-bind="pct"]').forEach(e => e.textContent = s.pct + '%');
  $$('[data-bind="bar"]').forEach(e => e.style.width = s.pct + '%');
  $$('[data-sec]').forEach(e => { const k = e.dataset.sec, x = k === 'documentos' ? { done: docsDone(), total: DOCS.length } : secStat(k); e.textContent = `${x.done} de ${x.total} completados`; });
  $$('.nav-item').forEach(a => { const d = $('.dot', a); if (d) d.className = 'dot ' + secState(a.dataset.r); });
  const list = notifications(), key = list.map(x => x[2]).join('|');
  $('#bellBtn').innerHTML = ic('bell') + (key !== S.read ? '<span class="pip"></span>' : '');
  $('#notifPop').innerHTML = `<h4>Notificaciones <button data-act="readall">Marcar como leídas</button></h4>` +
    list.map(([t, i, a, b]) => `<div class="notif"><div class="ni ${t}">${ic(i)}</div><div><b>${a}</b><span>${b}</span></div></div>`).join('');
}
function buildNav() {
  $('#nav').innerHTML = ROUTES.map(([r, l, i]) => `<a class="nav-item" href="#${r}" data-r="${r}">${ic(i)}<span>${l}</span>${['personales', 'academica', 'documentos', 'solicitud'].includes(r) ? '<i class="dot"></i>' : ''}</a>`).join('');
  $('#menuBtn').innerHTML = ic('menu');
}

/* ---------- Vistas ---------- */
const ring = pct => { const r = 52, c = 2 * Math.PI * r; return `<svg class="ring" width="132" height="132" viewBox="0 0 132 132"><circle class="tr" cx="66" cy="66" r="${r}"/><circle class="pg" cx="66" cy="66" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/></svg><b style="position:absolute;font-size:28px">${pct}%</b>`; };
const nextRoute = () => { const o = ['personales', 'academica', 'documentos', 'solicitud']; const s = stats(); if (secStat('personales').done < s.a.total) return 'personales'; if (s.b.done < s.b.total) return 'academica'; if (docsDone() < DOCS.length) return 'documentos'; return 'solicitud'; };

function stepper(cur) {
  return `<div class="stepper">${STEPS.map(([k, l], i) => {
    const st = secState(k), c = k === cur ? 'current' : st === 'done' ? 'done' : '';
    return `<a class="step ${c}" href="#${k}"><span class="n">${st === 'done' && k !== cur ? '✓' : i + 1}</span>${l}</a>`;
  }).join('')}</div>`;
}

function viewInicio() {
  const s = stats(), dc = docsDone();
  const dState = dc === DOCS.length ? 'ok' : dc ? 'warn' : '';
  const label = s.status === 'nuevo' ? 'Empezar solicitud' : s.status === 'enviada' ? 'Ver mi solicitud' : 'Continuar proceso';
  return `<div class="page">
  <section class="card hero"><div><h2>¡Bienvenido al proceso de admisión!</h2>
    <p>Completa tus datos y documentos para avanzar en tu solicitud de ingreso.</p>
    <a class="btn light" href="#${s.status === 'enviada' ? 'solicitud' : nextRoute()}">${label} ${ic('arrow')}</a></div>
    <div class="ring-wrap" style="position:relative">${ring(s.pct)}</div></section>
  <div class="grid stats">
    <div class="card stat"><div class="stat-top">Progreso de inscripción<span class="stat-ico">${ic('pen')}</span></div><div class="stat-val" data-bind="pct">${s.pct}%</div><div class="bar"><i data-bind="bar" style="width:${s.pct}%"></i></div></div>
    <div class="card stat"><div class="stat-top">Documentos completados<span class="stat-ico ok">${ic('folder')}</span></div><div class="stat-val">${dc}<small> / ${DOCS.length}</small></div><div class="bar ok"><i style="width:${dc / DOCS.length * 100}%"></i></div></div>
    <div class="card stat"><div class="stat-top">Datos pendientes<span class="stat-ico warn">${ic('clock')}</span></div><div class="stat-val">${s.pending}<small> campos</small></div><div class="bar warn"><i style="width:${(1 - s.pending / (s.a.total + s.b.total)) * 100}%"></i></div></div>
    <div class="card stat"><div class="stat-top">Estado de la solicitud<span class="stat-ico">${ic('ok')}</span></div><span class="badge ${s.status}" style="margin-top:6px">${STATUS[s.status]}</span><small style="color:var(--muted)">${S.sent ? 'En revisión por admisiones.' : 'Aún no ha sido enviada.'}</small></div>
  </div>
  <div class="grid two">
    <section class="card"><h3>Tu ruta de admisión</h3><p class="desc">Sigue estos pasos en orden.</p><div class="list" style="margin-top:12px">
      ${STEPS.map(([k, l]) => { const st = secState(k); const x = k === 'documentos' ? `${dc} de ${DOCS.length} documentos` : k === 'solicitud' ? (S.sent ? 'Enviada' : s.pct === 100 ? 'Lista para enviar' : 'Disponible al llegar al 100%') : `${secStat(k).done} de ${secStat(k).total} campos`;
        return `<div class="row"><div class="ri ${st === 'done' ? 'ok' : st ? 'warn' : ''}">${ic(st === 'done' ? 'ok' : k === 'documentos' ? 'folder' : k === 'solicitud' ? 'file' : k === 'academica' ? 'cap' : 'user')}</div><div class="rt"><b>${l}</b><span>${x}</span></div><a class="btn ghost sm" href="#${k}">${st === 'done' ? 'Revisar' : 'Abrir'}</a></div>`; }).join('')}</div></section>
    <section class="card"><h3>¿Necesitas ayuda?</h3><p class="desc">El equipo de admisiones te responde de lunes a viernes, de 8:00 a. m. a 5:00 p. m.</p>
      <div class="list" style="margin-top:12px"><div class="row"><div class="ri">${ic('mail')}</div><div class="rt"><b>admisiones@unicaribe.edu.do</b><span>Correo de admisiones</span></div></div></div>
      <a class="btn ghost" style="margin-top:12px" href="#ayuda">Ver preguntas frecuentes</a></section>
  </div></div>`;
}

function fieldHTML(f) {
  const v = val(f.id), dis = S.sent ? 'disabled' : '';
  const input = f.type === 'select'
    ? `<select id="${f.id}" data-f="${f.id}" ${dis}><option value="">Selecciona una opción</option>${f.o.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`
    : `<input id="${f.id}" data-f="${f.id}" type="${f.type || 'text'}" value="${esc(v)}" placeholder="${f.ph || ''}" ${f.type === 'number' ? 'min="0" step="any"' : ''} ${dis} autocomplete="off">`;
  return `<div class="field ${f.full ? 'full' : ''} ${fDone(f) ? 'ok' : ''}"><label for="${f.id}">${f.l} <em>*</em></label>${input}<div class="msg"></div></div>`;
}

function viewForm(k) {
  const sec = SECTIONS[k], s = stats(), st = secStat(k), idx = STEPS.findIndex(x => x[0] === k);
  const prev = idx ? STEPS[idx - 1][0] : null, next = STEPS[idx + 1][0];
  return `<div class="page">${stepper(k)}
  <div class="page-head"><div><h2>${sec.title}</h2><p>${sec.sub}</p></div>
    <div class="mini"><span data-sec="${k}">${st.done} de ${st.total} completados</span><div class="bar"><i data-bind="bar"></i></div></div></div>
  <div class="stack">${sec.groups.map(g => `<section class="card"><h3>${g.t}</h3><p class="desc">${g.d}</p><div class="form-grid">${g.f.map(fieldHTML).join('')}</div></section>`).join('')}
  <div class="form-foot">${prev ? `<a class="btn ghost" href="#${prev}">Anterior</a>` : '<span></span>'}<button class="btn" data-act="next" data-k="${k}" data-next="${next}">Guardar y continuar ${ic('arrow')}</button></div></div></div>`;
}

function docRow(d) {
  const f = S.docs[d.id];
  return `<div class="doc ${f ? 'has' : ''}"><div class="doc-ico">${ic(f ? 'ok' : 'file')}</div>
    <div class="doc-info"><b>${d.n}</b><span>${f ? esc(f.name) + ' · ' + f.size : d.d}</span></div>
    <div class="doc-act"><span class="badge ${f ? 'ok' : 'warn'}">${f ? 'Cargado' : 'Pendiente'}</span>
    ${S.sent ? '' : `<label class="btn ghost sm" style="cursor:pointer">${ic('up')} ${f ? 'Reemplazar' : 'Subir'}<input class="file-in" type="file" accept=".pdf,.jpg,.jpeg,.png" data-doc="${d.id}"></label>${f ? `<button class="btn danger" data-act="rmdoc" data-id="${d.id}">Quitar</button>` : ''}`}</div></div>`;
}
function viewDocs() {
  return `<div class="page">${stepper('documentos')}
  <div class="page-head"><div><h2>Documentos</h2><p>Sube cada documento en PDF, JPG o PNG (máximo 5 MB).</p></div>
    <div class="mini"><span data-sec="documentos">${docsDone()} de ${DOCS.length} completados</span><div class="bar ok"><i style="width:${docsDone() / DOCS.length * 100}%"></i></div></div></div>
  <section class="card">${DOCS.map(docRow).join('')}</section>
  <div class="form-foot" style="margin-top:20px"><a class="btn ghost" href="#academica">Anterior</a><button class="btn" data-act="next" data-k="documentos" data-next="solicitud">Guardar y continuar ${ic('arrow')}</button></div></div>`;
}

function viewSolicitud() {
  const s = stats();
  const rows = [['personales', 'Datos personales', 'user'], ['academica', 'Información académica', 'cap'], ['documentos', 'Documentos', 'folder']].map(([k, l, i]) => {
    const st = secState(k), x = k === 'documentos' ? { done: docsDone(), total: DOCS.length } : secStat(k);
    return `<div class="row"><div class="ri ${st === 'done' ? 'ok' : 'warn'}">${ic(st === 'done' ? 'ok' : i)}</div><div class="rt"><b>${l}</b><span>${x.done} de ${x.total} completados</span></div><span class="badge ${st === 'done' ? 'ok' : 'warn'}">${st === 'done' ? 'Completo' : 'Pendiente'}</span>${S.sent ? '' : `<a class="btn ghost sm" href="#${k}">${st === 'done' ? 'Editar' : 'Completar'}</a>`}</div>`;
  }).join('');
  const summary = [['Aspirante', `${val('nombres')} ${val('apellidos')}`.trim()], ['Carrera', val('carrera')], ['Turno', val('turno')], ['Modalidad', val('modalidad')], ['Correo', val('email')]].filter(x => x[1]);
  return `<div class="page">${stepper('solicitud')}
  <div class="page-head"><div><h2>Mi solicitud</h2><p>Revisa tu información antes de enviarla a admisiones.</p></div><span class="badge ${s.status}">${STATUS[s.status]}</span></div>
  <div class="grid two"><div class="stack">
    <section class="card"><h3>Resumen del progreso</h3><p class="desc">Tu solicitud está completa al ${s.pct}%.</p><div class="bar" style="margin:14px 0 6px"><i data-bind="bar" style="width:${s.pct}%"></i></div><div class="list">${rows}</div></section>
    ${summary.length ? `<section class="card"><h3>Datos principales</h3><div class="list" style="margin-top:8px">${summary.map(([a, b]) => `<div class="row"><div class="rt"><span>${a}</span><b>${esc(b)}</b></div></div>`).join('')}</div></section>` : ''}</div>
    <section class="card" style="align-self:start"><h3>${S.sent ? 'Solicitud enviada' : 'Enviar solicitud'}</h3>
      <p class="desc" style="margin-bottom:16px">${S.sent ? 'Admisiones revisará tu información y te contactará por correo y teléfono.' : s.pct === 100 ? 'Todo está completo. Una vez enviada no podrás editar tus datos.' : `Te falta completar ${100 - s.pct}% para poder enviarla.`}</p>
      ${S.sent ? `<span class="badge enviada">Enviada correctamente</span><br><button class="btn danger" style="margin-top:12px" data-act="reset">Reiniciar demostración</button>` : `<button class="btn" data-act="send" ${s.pct < 100 ? 'disabled' : ''}>Enviar solicitud ${ic('arrow')}</button>`}</section></div></div>`;
}

function viewReq() {
  const s = stats(), auto = [null, s.a.done + s.b.done === s.a.total + s.b.total, docsDone() === DOCS.length, S.sent, S.sent];
  return `<div class="page"><div class="page-head"><div><h2>Requisitos</h2><p>Lo que necesitas para ingresar a la universidad.</p></div></div>
  <section class="card"><div class="list">${REQS.map(([t, d], i) => `<div class="row"><div class="ri ${auto[i] ? 'ok' : ''}">${ic(auto[i] ? 'ok' : 'list')}</div><div class="rt"><b>${t}</b><span>${d}</span></div>${auto[i] !== null ? `<span class="badge ${auto[i] ? 'ok' : 'warn'}">${auto[i] ? 'Listo' : 'Pendiente'}</span>` : ''}</div>`).join('')}</div></section></div>`;
}

function viewAyuda() {
  const q = [['¿Puedo guardar mi avance y continuar después?', 'Sí. Tus datos se guardan automáticamente en este navegador mientras los escribes.'],
    ['¿Qué formatos de archivo aceptan?', 'PDF, JPG y PNG, de hasta 5 MB por documento.'],
    ['¿Puedo editar la solicitud después de enviarla?', 'No. Si necesitas corregir algo, escribe a admisiones y te ayudarán.'],
    ['¿Cuánto tarda la revisión?', 'Normalmente entre 3 y 5 días laborables.'],
    ['No tengo mi récord de notas, ¿qué hago?', 'Sube una constancia de estudios provisional y entrega el original más adelante.']];
  return `<div class="page"><div class="page-head"><div><h2>Ayuda</h2><p>Respuestas rápidas y datos de contacto.</p></div></div>
  <div class="grid two"><section class="card"><h3>Preguntas frecuentes</h3><div style="margin-top:8px">${q.map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></section>
  <section class="card" style="align-self:start"><h3>Contacto</h3><div class="list" style="margin-top:8px">
    <div class="row"><div class="ri">${ic('mail')}</div><div class="rt"><b>admisiones@unicaribe.edu.do</b><span>Respondemos en 24 horas</span></div></div>
    <div class="row"><div class="ri">${ic('clock')}</div><div class="rt"><b>Lunes a viernes</b><span>8:00 a. m. a 5:00 p. m.</span></div></div></div></section></div></div>`;
}

/* ---------- Router ---------- */
const VIEWS = { inicio: viewInicio, solicitud: viewSolicitud, personales: () => viewForm('personales'), academica: () => viewForm('academica'), documentos: viewDocs, requisitos: viewReq, ayuda: viewAyuda };
function route() {
  const r = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'inicio';
  $('#view').innerHTML = VIEWS[r]();
  $$('.nav-item').forEach(a => a.classList.toggle('active', a.dataset.r === r));
  document.body.classList.remove('nav-open');
  $('#notifPop').hidden = true;
  chrome();
  window.scrollTo(0, 0);
}

/* ---------- Eventos ---------- */
function validateField(el, show) {
  const f = allFields(el.closest('[data-k]') ? '' : location.hash.slice(1)).find(x => x.id === el.dataset.f);
  if (!f) return;
  const v = el.value.trim(), box = el.closest('.field'), msg = f.v && v ? f.v(v) : '';
  box.classList.toggle('ok', v !== '' && !msg);
  if (show || box.classList.contains('err')) { box.classList.toggle('err', !!msg); $('.msg', box).textContent = msg; }
}
$('#view').addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.f) { S.data[el.dataset.f] = el.value; save(); validateField(el, false); chrome(); }
});
$('#view').addEventListener('focusout', e => { if (e.target.dataset && e.target.dataset.f) validateField(e.target, true); });
$('#view').addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.doc) {
    const file = el.files[0]; if (!file) return;
    if (!/\.(pdf|jpe?g|png)$/i.test(file.name)) return toast('Formato no admitido. Usa PDF, JPG o PNG.', 'err');
    if (file.size > 5 * 1024 * 1024) return toast('El archivo supera los 5 MB.', 'err');
    S.docs[el.dataset.doc] = { name: file.name, size: (file.size / 1024 < 1024 ? Math.max(1, Math.round(file.size / 1024)) + ' KB' : (file.size / 1048576).toFixed(1) + ' MB') };
    save(); route(); toast('Documento cargado correctamente');
  }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) { if (!e.target.closest('.pop-wrap')) $('#notifPop').hidden = true; return; }
  const a = b.dataset.act;
  if (a === 'readall') { S.read = notifications().map(x => x[2]).join('|'); save(); chrome(); }
  if (a === 'rmdoc') { delete S.docs[b.dataset.id]; save(); route(); toast('Documento eliminado', 'warn'); }
  if (a === 'next') {
    const k = b.dataset.k, left = k === 'documentos' ? DOCS.length - docsDone() : secStat(k).total - secStat(k).done;
    $$('[data-f]').forEach(el => validateField(el, true));
    toast(left ? `Avance guardado. Te faltan ${left} por completar.` : 'Sección completa. ¡Buen trabajo!', left ? 'warn' : 'ok');
    location.hash = b.dataset.next;
  }
  if (a === 'send') { S.sent = true; save(); route(); toast('Solicitud enviada. Te contactaremos pronto.'); }
  if (a === 'reset') { S = { data: {}, docs: {}, sent: false, read: '' }; save(); route(); toast('Solicitud reiniciada', 'warn'); }
});
$('#bellBtn').addEventListener('click', e => { e.stopPropagation(); const p = $('#notifPop'); p.hidden = !p.hidden; if (!p.hidden) { S.read = notifications().map(x => x[2]).join('|'); save(); setTimeout(chrome, 600); } });
$('#menuBtn').addEventListener('click', () => document.body.classList.add('nav-open'));
$('#overlay').addEventListener('click', () => document.body.classList.remove('nav-open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.body.classList.remove('nav-open'); $('#notifPop').hidden = true; } });
window.addEventListener('hashchange', route);

buildNav();
route();
})();