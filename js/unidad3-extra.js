import {SALIDAS,analizarLineal,analizarCostos} from './unidad3-validador.js?v=1.1.3';
import {crearCaso, crearCostos, evaluarCodigo} from './unidad3-datos.js?v=1.1.3';
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
export const CASOS=18;
export function casoNuevo(id,original=false){
 if(id<12)return crearCaso(id,original);
 const n=rand(3,18),k=rand(2,9),v=rand(2,7);
 const casos=[
 [`int a = ${n};\nint b = a * 0;\nint c = a - 0;`,[`int a = ${n};\nint b = 0;\nint c = a;`,`int a = ${n};\nint b = 0;\nint c = ${n};`],0,'Simplificación algebraica','Multiplicar por cero da cero y restar cero conserva el valor.','Busca operaciones con cero.'],
 [`int a = ${n};\nint b = ${k};\nint p = a * b;\nint q = a * b;`,[`int a = ${n};\nint b = ${k};\nint p = a * b;\nint q = p;`,`int a = ${n};\nint b = ${k};\nint p = ${n*k};\nint q = p;`,`int a = ${n};\nint b = ${k};\nint p = ${n*k};\nint q = ${n*k};`],0,'Subexpresión común','Los operandos no cambian, así que se reutiliza el producto.','Compara p y q.'],
 [`for (int i = 0; i < n; i++) {\n  int factor = ${k} * tasa;\n  B[i] = factor * i;\n}`, [`int factor = ${k} * tasa;\nfor (int i = 0; i < n; i++) {\n  B[i] = factor * i;\n}`],1,'Código invariante','El factor no depende del índice y se puede calcular antes del ciclo.','¿Qué cálculo es idéntico en cada iteración?'],
 [`x = ${n};\nif (condicion) {\n  y = x * ${k};\n} else {\n  y = x - ${v};\n}`, [`x = ${n};\nif (condicion) {\n  y = ${n*k};\n} else {\n  y = ${n-v};\n}`],2,'Propagación global','El valor de x llega sin cambios a ambos bloques y permite plegar sus expresiones.','Analiza el valor de x en los dos caminos.'],
 ['MOV R1, R2\nMOV R3, R1',['MOV R3, R2'],3,'Movimiento redundante','R1 es temporal sin usos posteriores; se copia R2 directamente a R3.','Sigue el valor desde R2.'],
 [`int a = ${n};\nint b = ${k};\nint resultado = a * b;\nint temporal = ${v};`,[`int a = ${n};\nint b = ${k};\nint resultado = a * b;`,`int a = ${n};\nint b = ${k};\nint resultado = ${n*k};`],0,'Código muerto','La variable temporal no se usa y no tiene efectos secundarios.','¿Qué declaración no participa en el resultado?']
 ];const [src,sol,metodo,tecnica,why,pista]=casos[id-12];return {id,original:src,sol,metodo,tecnica,why,pista,nota:SALIDAS[id]?`Salidas necesarias: ${SALIDAS[id].join(', ')}. Las demás variables son temporales y no se usan después. Conserva sus valores si las mantienes.`:id===14?'Supón n positivo, tasa constante y ausencia de efectos secundarios.':id===16?'R1 no se usa después del fragmento.':'Conserva el comportamiento observable; temporal no se usa después cuando aparece.'};
}
export {evaluarCodigo};
export function costosNuevo(original=false){
 const base=crearCostos(original),a=base.a,b=base.b,op=original?'*':['*','+','-'][rand(0,2)],x=op==='*'?a*b:op==='+'?a+b:a-b;
 const expr=`a ${op} b`, originalCode=`int a = ${a};\nint b = ${b};\nint x = ${expr};\nint y = ${expr};\nint resultado = x + y;`,optimizado=`int a = ${a};\nint b = ${b};\nint x = ${expr};\nint resultado = x + x;`;
 return {a,b,x,expr,op,resultado:2*x,original:originalCode,optimizado,sol:[optimizado],metodo:0,labels:['Variables declaradas','Multiplicaciones','Sumas','Restas','Total de operaciones aritméticas','Valor final de resultado'],valores:[[5,4],[op==='*'?2:0,op==='*'?1:0],[op==='+'?3:1,op==='+'?2:1],[op==='-'?2:0,op==='-'?1:0],[3,2],[2*x,2*x]]};
}
export function grafo(c,opt){const nodes=[{id:'a',label:`a = ${c.a}`,x:25,y:12},{id:'b',label:`b = ${c.b}`,x:75,y:12},...(opt?[{id:'x',label:`x = ${c.expr}`,x:50,y:49}]:[{id:'x',label:`x = ${c.expr}`,x:25,y:49},{id:'y',label:`y = ${c.expr}`,x:75,y:49}]),{id:'r',label:opt?'resultado = x + x':'resultado = x + y',x:50,y:87}];return {nodes,edges:opt?['a>x','b>x','x>r']:['a>x','b>x','a>y','b>y','x>r','y>r']};}

export function actualizarCostos(c,valor){const a=analizarCostos(c,valor);if(!a)return false;c.aprobado=a;c.optimizado=valor;const v=[a.declaraciones.length,a.costos['*'],a.costos['+'],a.costos['-'],a.total,a.vars.get('resultado')];c.valores.forEach((fila,i)=>fila[1]=v[i]);return true;}
export function grafoAprobado(c){const a=c.aprobado||analizarLineal(c.optimizado);const levels=new Map();for(const d of a.declaraciones)levels.set(d.nombre,d.deps.length?1+Math.max(...d.deps.map(k=>levels.get(k))):0);const max=Math.max(...levels.values());const nodes=[],edges=[];for(let l=0;l<=max;l++){const ds=a.declaraciones.filter(d=>levels.get(d.nombre)===l);ds.forEach((d,i)=>{nodes.push({id:d.nombre,label:`${d.nombre} = ${d.formula}`,x:(i+1)*100/(ds.length+1),y:max?12+75*l/max:50});d.deps.forEach(k=>edges.push(`${k}>${d.nombre}`));});}return {nodes,edges};}
