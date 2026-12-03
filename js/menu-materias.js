import { montarRoadmap } from './roadmap.js?v=1.2.0';
import { montarUnidad4 } from './unidad4.js?v=1.2.0-guiado';
import { montarInicio } from './inicio.js?v=1.2.0';
import { SEMESTRES, COMPLEMENTARIOS } from './catalogo-isc.js?v=1.2.0';
import { montarUnidad3 } from './unidad3.js?v=1.1.3';

const CLAVE_ACTIVA = 'SCD-1016';
const NORMALIZAR = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function crear(tag, clase, texto) {
  const el = document.createElement(tag);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function badgeConstruccion(clase='') {
  const span = crear('span', `badge-construccion ${clase}`.trim());
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = `<svg viewBox="0 0 210 34" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="En construcción"><polygon points="0,0 210,0 196,34 0,34" fill="#ffcf33" stroke="#121212" stroke-width="2"/><g fill="#121212" opacity="0.98"><rect x="12" y="0" width="10" height="34"/><rect x="36" y="0" width="10" height="34"/><rect x="60" y="0" width="10" height="34"/><rect x="84" y="0" width="10" height="34"/><rect x="108" y="0" width="10" height="34"/><rect x="132" y="0" width="10" height="34"/><rect x="156" y="0" width="10" height="34"/><rect x="180" y="0" width="10" height="34"/></g><rect x="18" y="6" width="170" height="22" rx="4" fill="#ffcf33"/><text x="103" y="21" text-anchor="middle" font-size="14" font-family="Segoe UI, Arial, sans-serif" font-weight="900" letter-spacing="1.2" fill="#111">EN CONSTRUCCIÓN</text></svg>`;
  return span;
}

/** Catálogo informativo: LyAII U2, U3 y U4 están habilitadas para practicar. */
export function montarMenuMaterias() {
  const nav = document.getElementById('catalogo-materias');
  const entrada = document.getElementById('buscar-materia');
  const contenedor = document.getElementById('catalogo-contenedor');
  if (!nav || !entrada || !contenedor) return;

  // En móviles abrimos el plan bajo demanda; en escritorio queda disponible.
  if (window.matchMedia('(max-width: 650px)').matches) contenedor.open = false;
  const abiertos = new Set([7]);
  const unidad3 = montarUnidad3();
  const unidad4 = montarUnidad4();
  const u2 = document.querySelector('main#inicio');
  const portada = montarInicio({semestres:SEMESTRES, badgeConstruccion, abrirUnidad(materia, unidad){
    if (materia.clave === CLAVE_ACTIVA && unidad.disponible) seleccionarUnidad(unidad.numero);
  }});
  const hoja = document.createElement('link'); hoja.rel = 'stylesheet'; hoja.href = 'css/inicio.css?v=1.1.4-home2'; document.head.append(hoja);
  montarRoadmap();
  const inicio = crear('button','boton secundario etriva-ir-inicio'); inicio.type='button';
  inicio.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10h-6v-7H9v7H3Z"/></svg> Inicio';
  document.querySelector('.sidebar .etriva-version-side')?.after(inicio);
  let unidadActual = null;
  function marcarSeleccion() {
    nav.querySelectorAll('[data-unidad-activa]').forEach(b => {
      const actual = Number(b.dataset.unidadActiva) === unidadActual;
      b.classList.toggle('unidad-actual',actual);
      if(actual)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
    });
    if(unidadActual===null)inicio.setAttribute('aria-current','page');else inicio.removeAttribute('aria-current');
  }
  function seleccionarUnidad(numero) {
    if(![2,3,4].includes(numero))return;
    unidadActual = numero;
    portada.ocultar();
    contenedor.hidden = false;
    unidad3.mostrar(numero === 3);
    unidad4.mostrar(numero === 4);
    u2.hidden = numero !== 2;
    marcarSeleccion();
    if (window.matchMedia('(max-width: 650px)').matches) contenedor.open = false;
    window.scrollTo({top:0,behavior:'instant'});
    const titulo = document.querySelector(numero===4?'#unidad4 h1':numero===3?'#unidad3 h1':'main#inicio h1');
    if(titulo){titulo.tabIndex=-1;titulo.focus({preventScroll:true});}
  }
  function irInicio(foco=true){
    unidadActual=null;unidad3.mostrar(false);unidad4.mostrar(false);u2.hidden=true;
    contenedor.hidden = true;
    contenedor.closest('.sidebar')?.scrollTo({top:0,behavior:'instant'});
    portada.mostrar({foco});marcarSeleccion();
    if(foco)window.scrollTo({top:0,behavior:'instant'});
  }
  unidad3.alVolver(()=>irInicio());
  unidad4.alVolver(()=>irInicio());
  const volver = document.getElementById('u3-volver'); if(volver)volver.textContent='← Inicio';
  inicio.addEventListener('click',()=>irInicio());
  document.querySelector('.marca')?.addEventListener('click',e=>{e.preventDefault();irInicio();});
  const materiasAbiertas = new Set([CLAVE_ACTIVA]);
  const subtotal = SEMESTRES.reduce((acum, semestre) => acum + semestre.creditos, 0);
  const otros = COMPLEMENTARIOS.reduce((acum, concepto) => acum + concepto.creditos, 0);
  document.getElementById('total-creditos-materias').textContent = `${subtotal} cr.`;
  document.getElementById('plan-total-creditos').textContent = `${subtotal + otros} cr.`;
  document.getElementById('creditos-complementarios').textContent = COMPLEMENTARIOS.map(x => `${x.nombre}: ${x.creditos}`).join(' · ');
  if (subtotal !== 235 || subtotal + otros !== 260) console.warn('Revisar suma de créditos del plan de estudios.');

  function renderizar() {
    const consulta = NORMALIZAR(entrada.value.trim());
    nav.replaceChildren();
    let visibles = 0;

    SEMESTRES.forEach(semestre => {
      const materias = semestre.materias.filter(m => !consulta || NORMALIZAR(`${m.nombre} ${m.clave} semestre ${semestre.semestre}`).includes(consulta));
      if (!materias.length) return;
      visibles += materias.length;
      const grupo = crear('details', 'menu-semestre');
      grupo.open = consulta ? true : abiertos.has(semestre.semestre);
      grupo.addEventListener('toggle', () => {
        if (consulta) return;
        if (grupo.open) abiertos.add(semestre.semestre);
        else abiertos.delete(semestre.semestre);
      });
      const tituloSem = crear('summary','menu-semestre-cabecera');
      tituloSem.append(crear('span','menu-semestre-nombre',`Semestre ${semestre.semestre}`));
      const resumenSem = `${materias.length} mat. · ${materias.reduce((s,m)=>s+m.creditos,0)} cr.`;
      tituloSem.append(crear('span','menu-semestre-contador',resumenSem));
      grupo.append(tituloSem);
      const lista = crear('div','menu-lista-materias');

      materias.forEach(materia => {
        const activa = materia.clave === CLAVE_ACTIVA;
        const curso = crear('details',`menu-materia ${activa ? 'con-actividad':'sin-actividad'}`);
        curso.open = consulta ? true : materiasAbiertas.has(materia.clave);
        curso.addEventListener('toggle', () => {
          if (consulta) return;
          if (curso.open) materiasAbiertas.add(materia.clave);
          else materiasAbiertas.delete(materia.clave);
        });
        const resumen = crear('summary','menu-materia-cabecera');
        resumen.append(crear('span', 'menu-materia-icono', activa ? '◈' : '🔒'));
        const info = crear('span','menu-materia-info');
        info.append(crear('span','menu-materia-nombre',materia.nombre));
        info.append(crear('span','menu-materia-clave',`${materia.clave} · ${materia.creditos} créditos · ${materia.numeroUnidades} unidades`));
        if (materia.clavePortal) curso.title = `Clave en el documento: ${materia.clave}. Referencia en el portal: ${materia.clavePortal}.`;
        resumen.append(info);
        curso.append(resumen);
        const unidades = crear('div','menu-unidades');
        if (!materia.unidades.length) {
          const aviso = crear('div','menu-pendiente');
          aviso.append(crear('p','menu-sin-unidades','Unidades por incorporar'));
          aviso.append(badgeConstruccion('menu-unidad-badge'));
          unidades.append(aviso);
        } else {
          materia.unidades.forEach(unidad => {
            const boton = crear('button', `menu-unidad ${unidad.disponible ? 'habilitada' : 'deshabilitada'}`, `Unidad ${unidad.numero}`);
            boton.type = 'button';
            if (unidad.disponible) {
              boton.append(crear('span', 'menu-unidad-estado', 'Disponible'));
              boton.dataset.unidadActiva = unidad.numero;
              if (unidad.numero === unidadActual) { boton.setAttribute('aria-current','page'); boton.classList.add('unidad-actual'); }
              boton.addEventListener('click', () => seleccionarUnidad(unidad.numero));
            } else {
              boton.disabled = true;
              boton.title = 'Esta unidad todavía no tiene ejercicios';
              boton.append(crear('span','menu-unidad-bloqueo','🔒'));
              boton.append(badgeConstruccion('menu-unidad-badge'));
            }
            unidades.append(boton);
          });
        }
        curso.append(unidades);
        lista.append(curso);
      });
      grupo.append(lista);
      nav.append(grupo);
    });
    if (!visibles) nav.append(crear('p','menu-sin-resultados','No encontramos materias con ese nombre.'));
  }
  entrada.addEventListener('input',renderizar);
  renderizar();
  irInicio(false);
}
