// Portada curricular: utiliza el mismo catálogo que el menú lateral.
export function montarInicio({semestres, abrirUnidad, badgeConstruccion}) {
  const root = document.createElement('main');
  root.id = 'etriva-inicio'; root.className = 'contenido portada-etriva';
  root.innerHTML = `<header class="cabecera portada-cabecera"><div><div class="miga">ETRIVA / INICIO</div><h1>¿Qué quieres practicar hoy? <span class="titular-chispa" aria-hidden="true">✧</span></h1><p class="descripcion">Elige tu semestre, materia y unidad. Aprende haciendo y domina un ejercicio a la vez.</p></div></header>
  <div class="portada-resumen" aria-label="Cobertura académica"></div>
  <section class="panel portada-selector" aria-labelledby="portada-pregunta"><nav class="portada-pasos" aria-label="Pasos de selección"></nav><div class="portada-titular"><div><h2 id="portada-pregunta" tabindex="-1"></h2><p class="descripcion" id="portada-contexto"></p></div><button type="button" class="boton secundario" id="portada-atras" hidden>← Volver</button></div><div class="portada-tarjetas"></div></section><footer>Ingeniería en Sistemas Computacionales · Etriva</footer>`;
  document.querySelector('main#inicio').before(root);
  const $ = s => root.querySelector(s);
  const todas = semestres.flatMap(s=>s.materias);
  const disponibles = m=>m.unidades.filter(u=>u.disponible).length;
  const total = todas.reduce((n,m)=>n+disponibles(m),0);
  const totalUnidades = todas.reduce((n,m)=>n+m.unidades.length,0);
  for(const [valor,etiqueta] of [[semestres.length,'Semestres'],[todas.length,'Materias'],[`${total} / ${totalUnidades}`,'Unidades disponibles']]) {
    const stat = document.createElement('div');stat.className='portada-stat';
    const strong=document.createElement('strong');strong.textContent=valor;
    const small=document.createElement('span');small.textContent=etiqueta;stat.append(strong,small);$('.portada-resumen').append(stat);
  }
  let semestre=null,materia=null;
  const tarjeta = ({numero,titulo,detalle,estado,accion,pendiente=false,bloqueada=false})=>{
    const b=document.createElement('button');b.type='button';b.className=`portada-tarjeta ${pendiente?'pendiente':'disponible'}`;
    b.disabled=bloqueada;
    const top=document.createElement('span');top.className='portada-tarjeta-top';
    const icon=document.createElement('span');icon.className='portada-numero';icon.textContent=numero;
    const flecha=document.createElement('span');flecha.className='portada-flecha';flecha.textContent=bloqueada?'🔒':'→';flecha.setAttribute('aria-hidden','true');top.append(icon,flecha);
    const name=document.createElement('strong');name.textContent=titulo;
    const meta=document.createElement('span');meta.className='portada-meta';meta.textContent=detalle;
    const status=document.createElement('span');status.className='portada-estado';status.textContent=estado;
    b.append(top,name,meta,status);
    if(pendiente)b.append(badgeConstruccion('portada-aviso'));
    if(!bloqueada)b.addEventListener('click',accion);
    return b;
  };
  function render(foco=false){
    const paso=materia?3:semestre?2:1;
    root.dataset.paso=String(paso);
    const pasos=$('.portada-pasos');pasos.replaceChildren();
    ['Semestre','Materia','Unidad'].forEach((label,i)=>{
      const n=i+1,b=document.createElement('button');b.type='button';b.className='portada-paso';b.textContent=`${n}. ${label}`;
      b.disabled=n>=paso;if(n===paso)b.setAttribute('aria-current','step');if(n<paso)b.classList.add('completo');
      b.addEventListener('click',()=>{if(n===1)semestre=null;if(n<=2)materia=null;render(true);});pasos.append(b);
    });
    $('#portada-atras').hidden=paso===1;
    const pregunta=$('#portada-pregunta'),contexto=$('#portada-contexto'),grid=$('.portada-tarjetas');grid.replaceChildren();
    if(!semestre){
      pregunta.textContent='¿En qué semestre quieres practicar?';contexto.textContent='Selecciona uno de los nueve semestres del plan de estudios.';
      for(const s of semestres){const n=s.materias.reduce((a,m)=>a+disponibles(m),0);grid.append(tarjeta({numero:String(s.semestre).padStart(2,'0'),titulo:`Semestre ${s.semestre}`,detalle:`${s.materias.length} materias · ${s.creditos} créditos`,estado:n?`${n} unidades disponibles`:'Sin prácticas disponibles',pendiente:!n,accion:()=>{semestre=s;render(true);}}));}
    }else if(!materia){
      pregunta.textContent='¿Qué materia quieres practicar?';contexto.textContent=`Semestre ${semestre.semestre} · ${semestre.materias.length} materias`;
      for(const m of semestre.materias){const n=disponibles(m);grid.append(tarjeta({numero:m.clave,titulo:m.nombre,detalle:`${m.creditos} créditos · ${m.unidades.length} unidades`,estado:n?`${n} unidades disponibles`:'Sin prácticas disponibles',pendiente:!n,accion:()=>{materia=m;render(true);}}));}
    }else{
      pregunta.textContent='¿Qué unidad quieres practicar?';contexto.textContent=`Semestre ${semestre.semestre} / ${materia.nombre}`;
      for(const u of materia.unidades){const nombres={2:'Generación de código intermedio',3:'Optimización de código',4:'Generación de código objeto'};const nombre=materia.clave==='SCD-1016'?nombres[u.numero]:null;grid.append(tarjeta({numero:`U${u.numero}`,titulo:`Unidad ${u.numero}`,detalle:nombre||materia.nombre,estado:u.disponible?'Empezar a practicar':'Próximamente',pendiente:!u.disponible,bloqueada:!u.disponible,accion:()=>abrirUnidad(materia,u)}));}
      if(!materia.unidades.length){const p=document.createElement('p');p.textContent='Unidades por incorporar.';grid.append(p,badgeConstruccion('portada-aviso'));}
    }
    if(foco){pregunta.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'auto'});}
  }
  $('#portada-atras').addEventListener('click',()=>{if(materia)materia=null;else semestre=null;render(true);});
  render();
  return {root, mostrar({reiniciar=true,foco=true}={}){root.hidden=false;if(reiniciar){semestre=null;materia=null;}render(foco);},ocultar(){root.hidden=true;}};
}
