// Subconjunto didáctico de C: declaraciones int inicializadas y expresiones enteras.
// No ejecuta código del estudiante ni usa eval. Los costos cuentan operadores binarios escritos.
const limite = n => { if (!Number.isInteger(n) || n < -2147483648 || n > 2147483647) throw Error('Valor fuera del rango int.'); return n; };
export function analizarLineal(texto) {
 const src=String(texto); if(src.length>4000)return null;
 const limpio=src.replace(/\/\*[\s\S]*?\*\//g,' ').replace(/\/\/[^\n]*/g,' ');
 if(/\+\+|--/.test(limpio))return null;
 const tokens=limpio.match(/[A-Za-z_][A-Za-z_0-9]*|\d+|[^\s]/g)||[];
 let i=0;const vars=new Map(),declaraciones=[],costos={'+':0,'-':0,'*':0,'/':0,'%':0};
 const tomar=t=>{if(tokens[i]!==t)throw Error('Se esperaba '+t);i++;};
 const id=t=>/^[A-Za-z_][A-Za-z_0-9]*$/.test(t||'')&&!['int','for','if','else','return','while','float','void','long','short','char','const','printf','switch','break','continue','do','signed','unsigned','static','extern','volatile','double','struct','union','enum','typedef','sizeof','auto','register','case','default','goto'].includes(t);
 let deps;
 function atom(){const t=tokens[i++];if(t==='('){const v=expr();tomar(')');return v;}if(t==='+'||t==='-'){const n=tokens[i++];if(!/^(0|[1-9]\d*)$/.test(n||''))throw Error('Signo solo en literal decimal.');return limite((t==='-'?-1:1)*Number(n));}if(/^\d+$/.test(t||'')){if(t.length>1&&t[0]==='0')throw Error('Solo constantes decimales.');return limite(Number(t));}if(id(t)&&vars.has(t)){deps.add(t);return vars.get(t);}throw Error('Operando inválido o variable no inicializada.');}
 function operar(a,op,b){costos[op]++;if((op==='/'||op==='%')&&b===0)throw Error('División por cero.');if((op==='/'||op==='%')&&a===-2147483648&&b===-1)throw Error('Desbordamiento.');return limite(op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?Math.trunc(a/b):a%b);}
 function term(){let v=atom();while(['*','/','%'].includes(tokens[i])){const op=tokens[i++];v=operar(v,op,atom());}return v;}
 function expr(){let v=term();while(['+','-'].includes(tokens[i])){const op=tokens[i++];v=operar(v,op,term());}return v;}
 try{while(i<tokens.length){tomar('int');do{const nombre=tokens[i++];if(!id(nombre)||vars.has(nombre))throw Error('Declaración inválida.');tomar('=');const inicio=i;deps=new Set();const valor=expr();const formula=tokens.slice(inicio,i).join(' ');vars.set(nombre,valor);declaraciones.push({nombre,valor,formula,deps:[...deps]});if(declaraciones.length>20)throw Error('Demasiadas declaraciones.');if(tokens[i]!==',')break;i++;}while(true);tomar(';');}if(!declaraciones.length)return null;return {vars,declaraciones,costos,total:Object.values(costos).reduce((a,b)=>a+b,0)};}catch{return null;}
}
// Los nombres indicados son las salidas que deben quedar disponibles después del fragmento.
export const SALIDAS={0:['y'],1:['c'],4:['y','z'],5:['z'],12:['b','c'],13:['q'],17:['resultado']};
export function validarLineal(caso,valor,salidas=SALIDAS[caso.id]){
 if(!salidas)return null;
 const a=analizarLineal(caso.original),b=analizarLineal(valor);if(!a||!b)return false;
 if(!salidas.every(k=>b.vars.has(k)&&a.vars.get(k)===b.vars.get(k)))return false;
 // Las variables originales que se conserven no pueden cambiar de valor.
 for(const [k,v] of b.vars)if(a.vars.has(k)&&a.vars.get(k)!==v)return false;
 // Debe existir una mejora medible, sin aumentar declaraciones ni operadores.
 if(b.declaraciones.length>a.declaraciones.length||b.total>a.total)return false;
 return b.declaraciones.length<a.declaraciones.length||b.total<a.total;
}
export function analizarCostos(caso,valor){
 if(!validarLineal(caso,valor,['resultado']))return null;
 const a=analizarLineal(valor);
 // La tabla actual distingue +, -, *. No admitir otros operadores en esta modalidad.
 if(a.costos['/']||a.costos['%'])return null;
 return a;
}
