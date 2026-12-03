// Banco original de repaso; basado en actividades Registros y Glosario, acordeón y examen de prueba.
export const BANCO_U4 = [
  {
    "tema": "General",
    "subtema": "Generación de código objeto",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué transforma la generación de código objeto?",
    "opciones": [
      "Código intermedio en instrucciones de destino",
      "Código fuente en tokens",
      "Tokens en árbol sintáctico",
      "Código objeto en código fuente"
    ],
    "respuesta": 0,
    "explicacion": "Es la etapa que selecciona instrucciones adecuadas para la arquitectura de destino.",
    "id": "u4-001",
    "pista": "Piensa en qué información recibe esta etapa después de las fases de análisis y optimización."
  },
  {
    "tema": "General",
    "subtema": "Generación de código objeto",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué actividad pertenece a la generación de código objeto?",
    "opciones": [
      "Asignación de registros",
      "Reconocimiento de lexemas",
      "Construcción de expresiones regulares",
      "Comprobación de la gramática"
    ],
    "respuesta": 0,
    "explicacion": "La asignación de registros decide dónde conservar operandos y resultados durante la traducción.",
    "id": "u4-002",
    "pista": "Distingue las tareas del análisis inicial de las decisiones sobre recursos del procesador."
  },
  {
    "tema": "General",
    "subtema": "Generación de código objeto",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En el flujo de compilación estudiado, ¿qué etapa precede inmediatamente a la generación de código objeto?",
    "opciones": [
      "Optimización",
      "Análisis léxico",
      "Análisis sintáctico",
      "Análisis semántico"
    ],
    "respuesta": 0,
    "explicacion": "En el flujo de referencia, el código intermedio se optimiza antes de generar el objeto.",
    "id": "u4-003",
    "pista": "Recuerda la posición de las fases de análisis frente a las de transformación del código."
  },
  {
    "tema": "General",
    "subtema": "Generación de código objeto",
    "nivel": "Básico",
    "tipo": "vf",
    "pregunta": "La selección de instrucciones debe tener en cuenta la arquitectura de destino.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "El repertorio de instrucciones depende del procesador objetivo.",
    "id": "u4-004",
    "pista": "Compara las instrucciones disponibles en dos familias de procesadores distintas."
  },
  {
    "tema": "General",
    "subtema": "Generación de código objeto",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "Todo compilador debe generar un archivo .ASM antes de producir código objeto.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "Un compilador puede emitir código objeto directamente; el archivo ensamblador no es obligatorio.",
    "id": "u4-005",
    "pista": "Piensa si un compilador puede emitir bytes directamente, sin escribir un archivo de texto intermedio."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué distingue un registro del microprocesador de la RAM?",
    "opciones": [
      "Es almacenamiento interno de acceso rápido de la CPU",
      "Es almacenamiento persistente de archivos",
      "Es una zona del heap administrada por el SO",
      "Es un selector de proceso del sistema operativo"
    ],
    "respuesta": 0,
    "explicacion": "Los registros permiten conservar operandos, direcciones y resultados dentro del procesador.",
    "id": "u4-006",
    "pista": "Compara dónde se encuentran físicamente los dos tipos de almacenamiento."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué tamaño tienen EAX, EBX, ECX y EDX en IA-32?",
    "opciones": [
      "32 bits",
      "16 bits",
      "20 bits",
      "64 bits"
    ],
    "respuesta": 0,
    "explicacion": "Son registros de propósito general de 32 bits.",
    "id": "u4-007",
    "pista": "Recuerda el significado del número de bits en el nombre IA-32."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Cuál es el uso tradicional de EAX?",
    "opciones": [
      "Acumulador",
      "Índice de destino",
      "Puntero base",
      "Puntero de instrucciones"
    ],
    "respuesta": 0,
    "explicacion": "EAX es el acumulador tradicional, aunque su uso no es exclusivo.",
    "id": "u4-008",
    "pista": "Piensa en el papel tradicional de los registros al hacer operaciones aritméticas; no todos tienen la misma función característica."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué registro de IA-32 se asocia tradicionalmente con el conteo?",
    "opciones": [
      "ECX",
      "EBX",
      "EDI",
      "EBP"
    ],
    "respuesta": 0,
    "explicacion": "ECX tiene el uso característico de contador.",
    "id": "u4-009",
    "pista": "Recuerda qué recurso suele controlar cuántas veces se repite una operación."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Cuál se asocia tradicionalmente al registro base?",
    "opciones": [
      "EBX",
      "EDX",
      "EIP",
      "ESI"
    ],
    "respuesta": 0,
    "explicacion": "EBX es el registro base tradicional.",
    "id": "u4-010",
    "pista": "Distingue entre los registros asociados a datos, conteo y referencias de direcciones."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Cuál es el registro de datos tradicional?",
    "opciones": [
      "EDX",
      "ECX",
      "ESP",
      "EDI"
    ],
    "respuesta": 0,
    "explicacion": "EDX tiene el papel tradicional de registro de datos.",
    "id": "u4-011",
    "pista": "Recuerda los registros que intervienen tradicionalmente en operaciones de multiplicación y división."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "En operaciones con cadenas, ¿qué registro se asocia con el índice de origen en IA-32?",
    "opciones": [
      "ESI",
      "EDI",
      "EBP",
      "ECX"
    ],
    "respuesta": 0,
    "explicacion": "ESI es el índice de origen.",
    "id": "u4-012",
    "pista": "Distingue el lugar del que se leen los datos del lugar al que se copian en una operación de cadenas."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "En operaciones con cadenas, ¿qué registro se asocia con el índice de destino?",
    "opciones": [
      "EDI",
      "ESI",
      "EBX",
      "EDX"
    ],
    "respuesta": 0,
    "explicacion": "EDI es el índice de destino.",
    "id": "u4-013",
    "pista": "Imagina una copia de memoria: separa la dirección de lectura de la dirección de escritura."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "Las funciones características de los registros de propósito general son necesariamente exclusivas.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "Sus usos tradicionales no impiden emplearlos para otras operaciones admitidas por la arquitectura.",
    "id": "u4-014",
    "pista": "Considera si MOV y ADD pueden usar diferentes registros generales como operandos."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Cuál de estos grupos contiene únicamente registros de propósito general de IA-32?",
    "opciones": [
      "EAX, EBP, ESP",
      "CS, DS, SS",
      "EIP, EFLAGS, EAX",
      "FS, GS, EDI"
    ],
    "respuesta": 0,
    "explicacion": "EBP y ESP también pertenecen a los registros de propósito general.",
    "id": "u4-015",
    "pista": "Distingue las familias de registros: generales, segmentos y control de ejecución."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué registro de segmento corresponde al código?",
    "opciones": [
      "CS",
      "DS",
      "SS",
      "ES"
    ],
    "respuesta": 0,
    "explicacion": "CS identifica el segmento de código.",
    "id": "u4-016",
    "pista": "Recuerda qué parte de un programa contiene las instrucciones que se ejecutan."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué registro se asocia al segmento de datos?",
    "opciones": [
      "DS",
      "CS",
      "SS",
      "EIP"
    ],
    "respuesta": 0,
    "explicacion": "DS identifica el segmento de datos.",
    "id": "u4-017",
    "pista": "Piensa en la región donde se almacenan datos del programa, frente a las instrucciones o la pila."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué registro identifica el segmento de pila?",
    "opciones": [
      "SS",
      "ESP",
      "EBP",
      "ES"
    ],
    "respuesta": 0,
    "explicacion": "SS es el registro de segmento de pila; ESP y EBP son generales.",
    "id": "u4-018",
    "pista": "Distingue entre un registro que identifica una región de memoria y otro que apunta a su cima."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué pareja corresponde a segmentos adicionales de IA-32?",
    "opciones": [
      "FS y GS",
      "ESI y EDI",
      "ESP y EBP",
      "EAX y EBX"
    ],
    "respuesta": 0,
    "explicacion": "FS y GS son registros de segmento adicionales.",
    "id": "u4-019",
    "pista": "Repasa cuáles registros de segmento se incorporan además de los cuatro tradicionales."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En modo protegido de IA-32, ¿qué contienen los registros de segmento visibles?",
    "opciones": [
      "Selectores de 16 bits",
      "Direcciones físicas completas de 20 bits",
      "Instrucciones de 32 bits",
      "Resultados aritméticos de 32 bits"
    ],
    "respuesta": 0,
    "explicacion": "El selector identifica un descriptor de segmento.",
    "id": "u4-020",
    "pista": "Recuerda que el modo protegido usa tablas de descriptores; distingue una referencia a la tabla de la dirección completa."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué describe un descriptor de segmento en el modelo estudiado?",
    "opciones": [
      "Base, límite y permisos",
      "Opcode, operandos y mnemónico",
      "Acarreo, cero y signo",
      "Contador, índice y acumulador"
    ],
    "respuesta": 0,
    "explicacion": "Los descriptores contienen información de ubicación, límites y atributos de acceso.",
    "id": "u4-021",
    "pista": "Piensa qué información necesita el procesador para ubicar una región y comprobar si el acceso es válido."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué contiene EIP en IA-32?",
    "opciones": [
      "Desplazamiento de la siguiente instrucción",
      "Código binario de la instrucción actual",
      "Cima de la pila",
      "Resultado de la última comparación"
    ],
    "respuesta": 0,
    "explicacion": "EIP referencia la siguiente instrucción dentro del segmento de código.",
    "id": "u4-022",
    "pista": "Distingue una dirección o desplazamiento del contenido que se encuentra en esa dirección."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué distingue EIP del IR conceptual?",
    "opciones": [
      "EIP referencia la siguiente instrucción; IR representa la instrucción en proceso",
      "EIP guarda el opcode; IR apunta a la pila",
      "Ambos guardan la cima de la pila",
      "IR guarda los selectores; EIP guarda los datos"
    ],
    "respuesta": 0,
    "explicacion": "No debe confundirse un puntero de instrucciones con el contenido de la instrucción.",
    "id": "u4-023",
    "pista": "Compara el lugar donde se buscará una instrucción con la instrucción que ya está siendo procesada."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Básico",
    "tipo": "vf",
    "pregunta": "EIP almacena la instrucción de máquina propiamente dicha.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "EIP contiene su desplazamiento, no los bytes de la instrucción.",
    "id": "u4-024",
    "pista": "Imagina que la CPU busca bytes de código en memoria mediante una referencia."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Segmentos y ejecución",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "Un salto puede modificar la secuencia de ejecución al cambiar el valor del puntero de instrucciones.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "Las instrucciones de transferencia de control cambian el destino de ejecución.",
    "id": "u4-025",
    "pista": "Piensa qué debe cambiar cuando un programa deja de ejecutar instrucciones en orden consecutivo."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué registro contiene las banderas de estado y control de IA-32?",
    "opciones": [
      "EFLAGS",
      "EIP",
      "EDX",
      "ES"
    ],
    "respuesta": 0,
    "explicacion": "EFLAGS contiene bits que describen resultados y control del procesador.",
    "id": "u4-026",
    "pista": "Distingue entre el registro que guarda información de estado y el que controla la ubicación de la instrucción."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera identifica un resultado cero?",
    "opciones": [
      "ZF",
      "SF",
      "PF",
      "CF"
    ],
    "respuesta": 0,
    "explicacion": "ZF indica que el resultado de una operación aplicable es cero.",
    "id": "u4-027",
    "pista": "Imagina una comparación entre dos operandos iguales y su resta interna."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera se relaciona con acarreo o préstamo sin signo?",
    "opciones": [
      "CF",
      "OF",
      "DF",
      "TF"
    ],
    "respuesta": 0,
    "explicacion": "CF permite detectar acarreo o préstamo en aritmética sin signo.",
    "id": "u4-028",
    "pista": "Distingue la aritmética con signo de la aritmética sin signo al superar la capacidad del registro."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera detecta desbordamiento aritmético con signo?",
    "opciones": [
      "OF",
      "CF",
      "AF",
      "IF"
    ],
    "respuesta": 0,
    "explicacion": "OF indica que el resultado con signo no cabe en el tamaño del operando.",
    "id": "u4-029",
    "pista": "Considera la suma de dos enteros positivos con signo que produce un resultado aparentemente negativo."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera refleja el signo del resultado?",
    "opciones": [
      "SF",
      "ZF",
      "PF",
      "DF"
    ],
    "respuesta": 0,
    "explicacion": "SF refleja el bit de signo del resultado.",
    "id": "u4-030",
    "pista": "Piensa en qué bit del resultado permite interpretar si un número con signo es negativo."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera refleja la paridad del byte bajo del resultado?",
    "opciones": [
      "PF",
      "AF",
      "OF",
      "SF"
    ],
    "respuesta": 0,
    "explicacion": "PF indica paridad par de los ocho bits inferiores del resultado.",
    "id": "u4-031",
    "pista": "Recuerda que algunas banderas se calculan sobre todo el resultado y otras sobre una parte de él."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera está asociada al acarreo entre los bits 3 y 4?",
    "opciones": [
      "AF",
      "CF",
      "TF",
      "ZF"
    ],
    "respuesta": 0,
    "explicacion": "AF es la bandera de acarreo auxiliar.",
    "id": "u4-032",
    "pista": "Piensa en las operaciones que cruzan el límite entre los dos grupos de cuatro bits de un byte."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera controla la dirección de procesamiento de cadenas?",
    "opciones": [
      "DF",
      "TF",
      "IF",
      "OF"
    ],
    "respuesta": 0,
    "explicacion": "DF controla la dirección en que avanzan los índices de operaciones de cadenas.",
    "id": "u4-033",
    "pista": "Imagina una copia de varios caracteres: ¿en qué sentido se recorren las posiciones de memoria?"
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera controla las interrupciones enmascarables?",
    "opciones": [
      "IF",
      "DF",
      "PF",
      "SF"
    ],
    "respuesta": 0,
    "explicacion": "IF controla la aceptación de interrupciones externas enmascarables.",
    "id": "u4-034",
    "pista": "Distingue las señales externas que pueden bloquearse de las excepciones generadas por la CPU."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué bandera permite la ejecución paso a paso?",
    "opciones": [
      "TF",
      "IF",
      "CF",
      "AF"
    ],
    "respuesta": 0,
    "explicacion": "TF se relaciona con la depuración paso a paso.",
    "id": "u4-035",
    "pista": "Piensa en un depurador que ejecuta una instrucción y se detiene antes de continuar."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Básico",
    "tipo": "vf",
    "pregunta": "CF y OF son registros independientes de EFLAGS.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "Son bits dentro del registro EFLAGS, no registros separados.",
    "id": "u4-036",
    "pista": "Considera cómo se guardan varias condiciones booleanas dentro de una palabra de estado."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "CF y OF representan condiciones diferentes en las operaciones aritméticas.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "CF se asocia a acarreo sin signo y OF a desbordamiento con signo.",
    "id": "u4-037",
    "pista": "Compara qué ocurre cuando una operación rebasa un rango sin signo y cuando rebasa un rango con signo."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Pila",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué registro indica la cima de la pila en IA-32?",
    "opciones": [
      "ESP",
      "EBP",
      "EIP",
      "ESI"
    ],
    "respuesta": 0,
    "explicacion": "ESP es el puntero de pila.",
    "id": "u4-038",
    "pista": "Distingue el puntero que cambia al introducir elementos del que puede permanecer estable durante una función."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Pila",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué registro se usa convencionalmente para referenciar parámetros y variables locales de un marco de pila?",
    "opciones": [
      "EBP",
      "ECX",
      "EIP",
      "DS"
    ],
    "respuesta": 0,
    "explicacion": "EBP es el puntero base convencional de un marco de pila.",
    "id": "u4-039",
    "pista": "Imagina acceder a parámetros mientras la cima de la pila cambia con nuevas operaciones."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Pila",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué principio sigue la pila?",
    "opciones": [
      "LIFO",
      "FIFO",
      "Round Robin",
      "Acceso por prioridad"
    ],
    "respuesta": 0,
    "explicacion": "El último valor introducido es el primero que se recupera.",
    "id": "u4-040",
    "pista": "Imagina una pila de platos: solo puedes retirar el que está arriba."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Pila",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué instrucción introduce un valor en la pila?",
    "opciones": [
      "PUSH",
      "POP",
      "CMP",
      "RET"
    ],
    "respuesta": 0,
    "explicacion": "PUSH coloca un valor en la pila.",
    "id": "u4-041",
    "pista": "Piensa en la operación inversa a recuperar el último dato almacenado."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Pila",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En una pila IA-32 de 32 bits, ¿cómo cambia ESP al ejecutar PUSH EAX?",
    "opciones": [
      "Disminuye 4",
      "Aumenta 4",
      "Disminuye 2",
      "No cambia"
    ],
    "respuesta": 0,
    "explicacion": "Un valor de 32 bits ocupa cuatro bytes y la pila crece hacia direcciones menores.",
    "id": "u4-042",
    "pista": "Cada registro general ocupa cuatro bytes; recuerda en qué sentido crece la pila x86 tradicional."
  },
  {
    "tema": "4.1 Registros",
    "subtema": "Pila",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "EBP y ESP son registros de propósito general, aunque tengan usos relacionados con la pila.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "Ambos forman parte de los ocho registros generales de IA-32.",
    "id": "u4-043",
    "pista": "Recuerda que una función convencional no impide que un registro pertenezca a una familia más amplia."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué caracteriza al lenguaje ensamblador?",
    "opciones": [
      "Representa instrucciones mediante mnemónicos dependientes de la arquitectura",
      "Utiliza exclusivamente expresiones regulares",
      "Es código binario que la CPU ejecuta sin traducción",
      "Utiliza instrucciones idénticas en todas las arquitecturas"
    ],
    "respuesta": 0,
    "explicacion": "El ensamblador ofrece representación simbólica del repertorio de instrucciones.",
    "id": "u4-044",
    "pista": "Compara una instrucción escrita para humanos con los bytes que interpreta la CPU."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué hace MOV en los ejemplos de ensamblador estudiados?",
    "opciones": [
      "Copia datos del origen al destino",
      "Compara dos operandos",
      "Suma el origen al destino",
      "Extrae un valor de la pila"
    ],
    "respuesta": 0,
    "explicacion": "MOV transfiere datos sin realizar una operación aritmética.",
    "id": "u4-045",
    "pista": "En sintaxis Intel, el destino está a la izquierda; piensa si se copia el valor o se transforma."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué instrucción resta el operando fuente del destino y guarda el resultado?",
    "opciones": [
      "SUB",
      "ADD",
      "DEC",
      "CMP"
    ],
    "respuesta": 0,
    "explicacion": "SUB resta el operando fuente del destino y almacena el resultado.",
    "id": "u4-046",
    "pista": "Sigue el orden destino, fuente de la sintaxis Intel y distingue una diferencia de una comparación."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Cuál realiza multiplicación sin signo?",
    "opciones": [
      "MUL",
      "DIV",
      "ADD",
      "INC"
    ],
    "respuesta": 0,
    "explicacion": "MUL realiza la multiplicación sin signo.",
    "id": "u4-047",
    "pista": "Distingue las instrucciones de multiplicación para números con signo y sin signo."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué instrucción divide sin signo?",
    "opciones": [
      "DIV",
      "MUL",
      "SUB",
      "DEC"
    ],
    "respuesta": 0,
    "explicacion": "DIV corresponde a división sin signo.",
    "id": "u4-048",
    "pista": "Considera la diferencia entre obtener un cociente y obtener un producto."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Cuál decrementa un operando en una unidad?",
    "opciones": [
      "DEC",
      "INC",
      "ADD",
      "MOV"
    ],
    "respuesta": 0,
    "explicacion": "DEC disminuye el operando en uno.",
    "id": "u4-049",
    "pista": "Piensa en la operación inversa a incrementar."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué hace CMP respecto a los operandos comparados?",
    "opciones": [
      "Actualiza banderas sin guardar la resta en los operandos",
      "Guarda la resta en el destino",
      "Copia el origen al destino",
      "Siempre coloca cero en el destino"
    ],
    "respuesta": 0,
    "explicacion": "CMP compara mediante una resta cuyos efectos quedan en las banderas.",
    "id": "u4-050",
    "pista": "Imagina que quieres comparar dos valores sin perder ninguno antes de un salto condicional."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué instrucción representa un salto incondicional?",
    "opciones": [
      "JMP",
      "JE",
      "JNE",
      "CMP"
    ],
    "respuesta": 0,
    "explicacion": "JMP cambia el flujo sin comprobar una condición de igualdad.",
    "id": "u4-051",
    "pista": "Distingue cambiar siempre el flujo de hacerlo solo cuando se cumple una condición."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "Después de CMP, ¿qué salto corresponde a operandos diferentes?",
    "opciones": [
      "JNE",
      "JE",
      "RET",
      "CALL"
    ],
    "respuesta": 0,
    "explicacion": "JNE realiza el salto cuando ZF es cero.",
    "id": "u4-052",
    "pista": "Piensa qué ocurre con ZF al comparar valores distintos; relaciona eso con el mnemónico del salto."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué pareja se asocia con una llamada y el retorno de un procedimiento?",
    "opciones": [
      "CALL y RET",
      "PUSH y CMP",
      "JMP y MOV",
      "ADD y SUB"
    ],
    "respuesta": 0,
    "explicacion": "CALL transfiere el control al procedimiento y RET retorna al llamador.",
    "id": "u4-053",
    "pista": "Recuerda que una función necesita guardar un punto de regreso y recuperarlo al terminar."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Básico",
    "tipo": "vf",
    "pregunta": "El lenguaje ensamblador depende de la arquitectura para la que se programa.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "Los mnemónicos representan instrucciones del repertorio del procesador.",
    "id": "u4-054",
    "pista": "Compara los conjuntos de instrucciones de x86 y de otra arquitectura."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Instrucciones",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "CMP modifica directamente el primer operando para conservar la diferencia.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "CMP modifica las banderas, pero no escribe la diferencia en el operando.",
    "id": "u4-055",
    "pista": "Distingue una resta almacenada de una comparación que solo informa del resultado."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Direccionamiento 8086",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "En 8086, ¿qué modo utiliza el operando fuente de MOV AX, 5?",
    "opciones": [
      "Inmediato",
      "Por registro",
      "Directo a memoria",
      "Indirecto por registro"
    ],
    "respuesta": 0,
    "explicacion": "El valor 5 se especifica en la propia instrucción.",
    "id": "u4-056",
    "pista": "Observa si el operando fuente es un número literal o una referencia a otro lugar."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Direccionamiento 8086",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "En 8086, ¿qué modo utiliza el operando fuente de MOV AX, BX?",
    "opciones": [
      "Por registro",
      "Inmediato",
      "Directo a memoria",
      "Indirecto por registro"
    ],
    "respuesta": 0,
    "explicacion": "El dato se obtiene del contenido del registro BX.",
    "id": "u4-057",
    "pista": "Observa si existen corchetes alrededor del operando fuente."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Direccionamiento 8086",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "En 8086, ¿qué modo utiliza el operando fuente de MOV AX, [0200h]?",
    "opciones": [
      "Directo a memoria",
      "Inmediato",
      "Por registro",
      "Indirecto por registro"
    ],
    "respuesta": 0,
    "explicacion": "El desplazamiento de memoria se especifica como constante.",
    "id": "u4-058",
    "pista": "Los corchetes indican acceso a memoria: distingue una dirección escrita de una calculada mediante un registro."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Direccionamiento 8086",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "En 8086, ¿qué modo utiliza el operando fuente de MOV AX, [BX]?",
    "opciones": [
      "Indirecto por registro",
      "Por registro",
      "Inmediato",
      "Directo a memoria"
    ],
    "respuesta": 0,
    "explicacion": "BX contiene el desplazamiento de la ubicación de memoria que se consulta.",
    "id": "u4-059",
    "pista": "Observa qué hay dentro de los corchetes y de dónde sale la dirección utilizada."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Direccionamiento 8086",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué diferencia existe entre MOV AX, BX y MOV AX, [BX] en 8086?",
    "opciones": [
      "La primera copia BX; la segunda lee memoria usando BX como desplazamiento",
      "Ambas leen memoria usando BX",
      "La primera usa una constante; la segunda copia BX",
      "La segunda almacena AX en BX"
    ],
    "respuesta": 0,
    "explicacion": "Los corchetes denotan el acceso al operando de memoria.",
    "id": "u4-060",
    "pista": "En sintaxis Intel, los corchetes cambian la interpretación del operando; sigue de dónde se obtiene el dato."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Direccionamiento 8086",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "Los modos de direccionamiento especifican cómo se obtiene o localiza un operando.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "Una misma operación puede usar constantes, registros o referencias a memoria.",
    "id": "u4-061",
    "pista": "Piensa en la diferencia entre la operación de una instrucción y la forma de encontrar sus datos."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Ensamblado y enlazado",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué herramienta convierte un archivo .ASM en .OBJ en el entorno tradicional estudiado?",
    "opciones": [
      "TASM",
      "TLINK",
      "Cargador de DOS",
      "Analizador sintáctico de alto nivel"
    ],
    "respuesta": 0,
    "explicacion": "TASM es el ensamblador; traduce el archivo fuente.",
    "id": "u4-062",
    "pista": "Distingue el programa que traduce mnemónicos del que combina módulos traducidos."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Ensamblado y enlazado",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué función cumple TLINK en el flujo tradicional de DOS?",
    "opciones": [
      "Enlazar módulos objeto y resolver referencias",
      "Convertir mnemónicos en instrucciones objeto",
      "Ejecutar instrucciones de máquina una a una",
      "Reconocer tokens del lenguaje fuente"
    ],
    "respuesta": 0,
    "explicacion": "TLINK es el enlazador que produce el ejecutable a partir de los objetos necesarios.",
    "id": "u4-063",
    "pista": "Piensa qué falta cuando varios archivos objeto contienen referencias a símbolos de otros módulos."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Ensamblado y enlazado",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué secuencia corresponde al flujo tradicional estudiado?",
    "opciones": [
      ".ASM → .OBJ → .EXE",
      ".OBJ → .ASM → .EXE",
      ".EXE → .OBJ → .ASM",
      ".ASM → .EXE → .OBJ"
    ],
    "respuesta": 0,
    "explicacion": "Primero se ensambla el archivo fuente y después se enlaza el objeto.",
    "id": "u4-064",
    "pista": "Sigue la transformación desde el texto fuente hasta el resultado del enlazado."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Ensamblado y enlazado",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "En el flujo TASM/TLINK, ensamblar y enlazar son la misma operación.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "El ensamblador traduce y el enlazador combina objetos y resuelve referencias.",
    "id": "u4-065",
    "pista": "Considera si traducir cada módulo y resolver referencias entre módulos son tareas idénticas."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué define una interrupción en el tema estudiado?",
    "opciones": [
      "Transferencia de control a una rutina de atención",
      "Reserva de memoria dinámica",
      "Traducción de un mnemónico",
      "Asignación de un registro general"
    ],
    "respuesta": 0,
    "explicacion": "Una interrupción permite atender un acontecimiento o solicitud mediante una rutina.",
    "id": "u4-066",
    "pista": "Piensa qué ocurre con el flujo normal de ejecución cuando hay un evento que requiere atención."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "Una pulsación de tecla que origina una solicitud de atención de un dispositivo corresponde a ¿qué categoría?",
    "opciones": [
      "Interrupción de hardware",
      "Interrupción por software INT",
      "Excepción aritmética de CPU",
      "Enlazado de módulos"
    ],
    "respuesta": 0,
    "explicacion": "El origen de la solicitud es un dispositivo externo.",
    "id": "u4-067",
    "pista": "Identifica si la solicitud nace en un periférico, una instrucción del programa o un error de la CPU."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué tipo de evento representa una instrucción INT ejecutada por un programa?",
    "opciones": [
      "Interrupción por software",
      "Interrupción de hardware",
      "Asignación dinámica",
      "Ensamblado"
    ],
    "respuesta": 0,
    "explicacion": "INT solicita explícitamente una transferencia de control por software.",
    "id": "u4-068",
    "pista": "Observa si el evento se genera explícitamente al ejecutar una instrucción."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué categoría corresponde a una condición de error detectada por la CPU durante una instrucción?",
    "opciones": [
      "Excepción",
      "Interrupción externa de hardware",
      "Llamada a enlazador",
      "Asignación automática"
    ],
    "respuesta": 0,
    "explicacion": "Las excepciones se originan por condiciones detectadas por el procesador.",
    "id": "u4-069",
    "pista": "Distingue un evento detectado durante una operación interna de una petición de un periférico."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Cuál es el propósito de una llamada a servicios del sistema?",
    "opciones": [
      "Solicitar una función al sistema operativo",
      "Traducir mnemónicos a binario",
      "Asignar un opcode a una instrucción",
      "Cambiar el tipo de dato de un registro"
    ],
    "respuesta": 0,
    "explicacion": "El programa accede a funciones del SO mediante su interfaz.",
    "id": "u4-070",
    "pista": "Piensa en la frontera entre lo que realiza directamente un programa y los servicios que solicita al sistema."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "En 8086/DOS, ¿qué interrupción se utiliza para solicitar servicios de DOS?",
    "opciones": [
      "INT 21h",
      "INT 10h",
      "CALL 21h",
      "JMP 10h"
    ],
    "respuesta": 0,
    "explicacion": "INT 21h proporciona la interfaz tradicional de servicios de DOS.",
    "id": "u4-071",
    "pista": "Distingue los servicios de DOS de los servicios de video del BIOS."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En DOS, ¿qué servicio de INT 21h muestra el carácter almacenado en DL?",
    "opciones": [
      "AH = 02h",
      "AH = 01h",
      "AH = 09h",
      "AH = 4Ch"
    ],
    "respuesta": 0,
    "explicacion": "El servicio 02h escribe el carácter contenido en DL.",
    "id": "u4-072",
    "pista": "Recuerda qué registro contiene el dato que se quiere mostrar; distingue ese servicio del de cadenas."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En DOS, ¿qué servicio de INT 21h lee un carácter del teclado con eco?",
    "opciones": [
      "AH = 01h",
      "AH = 02h",
      "AH = 09h",
      "AH = 4Ch"
    ],
    "respuesta": 0,
    "explicacion": "El servicio 01h lee un carácter y lo muestra mediante eco.",
    "id": "u4-073",
    "pista": "Diferencia una operación de entrada del teclado de las operaciones de salida de caracteres o cadenas."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En DOS, ¿qué servicio de INT 21h imprime una cadena terminada en $?",
    "opciones": [
      "AH = 09h",
      "AH = 02h",
      "AH = 01h",
      "AH = 4Ch"
    ],
    "respuesta": 0,
    "explicacion": "El servicio 09h recibe la referencia DS:DX a la cadena terminada en $.",
    "id": "u4-074",
    "pista": "Observa si el servicio procesa un solo carácter o una secuencia almacenada en memoria."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En DOS, ¿qué valor de AH selecciona la terminación del programa mediante INT 21h?",
    "opciones": [
      "4Ch",
      "09h",
      "02h",
      "01h"
    ],
    "respuesta": 0,
    "explicacion": "El servicio 4Ch termina el proceso y puede devolver un código de salida.",
    "id": "u4-075",
    "pista": "Recuerda que los números de función de DOS seleccionan servicios distintos, incluidos entrada, salida y salida del programa."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En el servicio DOS AH=09h, ¿qué pareja localiza la cadena?",
    "opciones": [
      "DS:DX",
      "CS:IP",
      "SS:SP",
      "ES:DI"
    ],
    "respuesta": 0,
    "explicacion": "DS identifica el segmento y DX el desplazamiento de la cadena.",
    "id": "u4-076",
    "pista": "Para ubicar datos en 8086 se necesita una pareja segmento:desplazamiento."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "INT 10h corresponde a servicios de video del BIOS en el entorno estudiado.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "El BIOS ofrece servicios de video mediante INT 10h; DOS usa INT 21h para sus funciones.",
    "id": "u4-077",
    "pista": "Distingue el firmware que controla video de las funciones generales proporcionadas por DOS."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interrupciones y servicios",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "El servicio DOS AH=09h muestra también el símbolo $ que termina la cadena.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "El símbolo $ es un terminador y no se muestra como parte de la cadena.",
    "id": "u4-078",
    "pista": "Piensa si el delimitador de una cadena forma parte del contenido que se desea imprimir."
  },
  {
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación y objeto",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué es el lenguaje máquina?",
    "opciones": [
      "Instrucciones codificadas que la CPU puede interpretar directamente",
      "Mnemónicos que requieren ensamblado",
      "Árboles sintácticos del compilador",
      "Declaraciones de variables de alto nivel"
    ],
    "respuesta": 0,
    "explicacion": "El código máquina es la representación binaria de las operaciones de la arquitectura.",
    "id": "u4-079",
    "pista": "Compara el texto con mnemónicos, los archivos objeto y las instrucciones binarias."
  },
  {
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación y objeto",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué identifica el opcode?",
    "opciones": [
      "La operación que debe realizarse",
      "El nombre del archivo objeto",
      "La dirección del enlazador",
      "El tipo de almacenamiento del programa"
    ],
    "respuesta": 0,
    "explicacion": "El opcode codifica la operación de una instrucción.",
    "id": "u4-080",
    "pista": "Separa la parte de una instrucción que decide qué hacer de la que identifica con qué datos hacerlo."
  },
  {
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación y objeto",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué representan los operandos?",
    "opciones": [
      "Datos, registros o referencias empleados por la instrucción",
      "La herramienta que genera el ejecutable",
      "La extensión del archivo fuente",
      "La totalidad del repertorio de instrucciones"
    ],
    "respuesta": 0,
    "explicacion": "Los operandos especifican sobre qué elementos actúa una instrucción.",
    "id": "u4-081",
    "pista": "Piensa qué cambia en MOV AX, 5 si solo sustituyes el número o el registro."
  },
  {
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación y objeto",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "En el ejemplo 8086 MOV AX, 5, ¿cuál es su representación hexadecimal estudiada?",
    "opciones": [
      "B8 05 00",
      "B8 00 05",
      "05 B8 00",
      "B8 05"
    ],
    "respuesta": 0,
    "explicacion": "El ejemplo usa el opcode B8 y el inmediato de 16 bits 0005h en orden bajo-alto.",
    "id": "u4-082",
    "pista": "Recuerda que en 8086 el inmediato de 16 bits se guarda con el byte menos significativo primero."
  },
  {
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación y objeto",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Cuántos bits ocupa la secuencia de bytes B8 05 00?",
    "opciones": [
      "24 bits",
      "16 bits",
      "20 bits",
      "32 bits"
    ],
    "respuesta": 0,
    "explicacion": "Son tres bytes de ocho bits cada uno.",
    "id": "u4-083",
    "pista": "Cuenta los bytes escritos; cada par de dígitos hexadecimales corresponde a un byte."
  },
  {
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación y objeto",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué información adicional puede contener un archivo objeto?",
    "opciones": [
      "Símbolos y reubicaciones",
      "Únicamente mnemónicos sin traducir",
      "Solo el árbol sintáctico",
      "Exclusivamente código fuente original"
    ],
    "respuesta": 0,
    "explicacion": "El objeto puede incluir código máquina y metadatos necesarios para el enlazado.",
    "id": "u4-084",
    "pista": "Imagina un módulo que todavía necesita resolver referencias a otros módulos al enlazar."
  },
  {
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación y objeto",
    "nivel": "Básico",
    "tipo": "vf",
    "pregunta": "Todo archivo objeto puede ejecutarse directamente sin enlazado ni carga.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "Un archivo objeto puede necesitar resolución de referencias y preparación para ejecución.",
    "id": "u4-085",
    "pista": "Distingue un archivo objeto reubicable de un programa ejecutable ya enlazado."
  },
  {
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación y objeto",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "La representación hexadecimal de una instrucción puede expresar los mismos bytes que su representación binaria.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "Hexadecimal y binario son formas de representar los mismos valores.",
    "id": "u4-086",
    "pista": "Recuerda que cada dígito hexadecimal representa cuatro bits."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿En qué zona se conservan las instrucciones del programa?",
    "opciones": [
      "Segmento de código",
      "Segmento de datos",
      "Heap",
      "Stack"
    ],
    "respuesta": 0,
    "explicacion": "El área de código contiene las instrucciones.",
    "id": "u4-087",
    "pista": "Distingue las regiones destinadas a instrucciones de las destinadas a valores o datos temporales."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué zona se asocia con variables globales o estáticas en el modelo de repaso?",
    "opciones": [
      "Segmento de datos",
      "Pila de llamadas",
      "Heap",
      "Registro EIP"
    ],
    "respuesta": 0,
    "explicacion": "La zona de datos contiene variables de almacenamiento estático.",
    "id": "u4-088",
    "pista": "Piensa en variables cuya duración abarca toda la ejecución, no solo una llamada a una función."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Qué región se asocia a memoria solicitada dinámicamente durante la ejecución?",
    "opciones": [
      "Heap",
      "Segmento de código",
      "Registro de banderas",
      "Puntero de instrucciones"
    ],
    "respuesta": 0,
    "explicacion": "El heap se usa para almacenamiento de asignación dinámica.",
    "id": "u4-089",
    "pista": "Distingue entre almacenamiento solicitado durante la ejecución y espacio reservado para un marco de función."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué tipo de asignación tiene una duración ligada al bloque o función, en el modelo estudiado?",
    "opciones": [
      "Automática",
      "Estática",
      "Dinámica",
      "Por reubicación"
    ],
    "respuesta": 0,
    "explicacion": "La asignación automática suele asociarse a variables locales de una función.",
    "id": "u4-090",
    "pista": "Considera cuándo empieza y termina la vida de una variable local no estática."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué tipo de asignación se determina antes de la ejecución según el repaso?",
    "opciones": [
      "Estática",
      "Dinámica",
      "Automática",
      "Por paginación"
    ],
    "respuesta": 0,
    "explicacion": "La asignación estática se determina previamente y mantiene almacenamiento durante el programa.",
    "id": "u4-091",
    "pista": "Distingue entre memoria reservada de antemano y memoria solicitada durante la ejecución."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué distingue paginación de segmentación?",
    "opciones": [
      "Paginación usa bloques de tamaño fijo; segmentación divide por regiones lógicas",
      "Paginación usa solo regiones lógicas; segmentación bloques fijos",
      "Ambas requieren bloques de tamaño variable",
      "Ambas son instrucciones del procesador"
    ],
    "respuesta": 0,
    "explicacion": "La paginación divide en páginas de tamaño fijo y la segmentación en regiones lógicas.",
    "id": "u4-092",
    "pista": "Compara una división uniforme en bloques con una división basada en la organización lógica del programa."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué es la fragmentación interna?",
    "opciones": [
      "Espacio desperdiciado dentro de un bloque asignado",
      "Huecos libres dispersos entre bloques asignados",
      "Traducción de instrucciones a binario",
      "Selección de un registro de propósito general"
    ],
    "respuesta": 0,
    "explicacion": "La fragmentación interna aparece cuando una asignación ocupa más espacio del necesario dentro de su bloque.",
    "id": "u4-093",
    "pista": "Imagina reservar un bloque de tamaño fijo para una solicitud que no utiliza todos sus bytes."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué es la fragmentación externa?",
    "opciones": [
      "Espacio libre disperso en huecos separados",
      "Espacio sobrante dentro de un bloque asignado",
      "El opcode de una instrucción",
      "La pila de retornos del programa"
    ],
    "respuesta": 0,
    "explicacion": "La fragmentación externa se refiere a huecos libres no contiguos.",
    "id": "u4-094",
    "pista": "Imagina que hay suficiente memoria libre en total, pero repartida en huecos no contiguos."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Básico",
    "tipo": "vf",
    "pregunta": "El heap se asocia con asignación dinámica de memoria.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 0,
    "explicacion": "El heap permite obtener almacenamiento durante la ejecución.",
    "id": "u4-095",
    "pista": "Distingue la región que atiende solicitudes durante la ejecución de la región de llamadas a funciones."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización y asignación",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "La paginación utiliza exclusivamente regiones lógicas de tamaño variable.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "En el modelo estudiado, las páginas son bloques de tamaño fijo.",
    "id": "u4-096",
    "pista": "Compara la unidad de división de la paginación con las regiones lógicas de la segmentación."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "8086 e IA-32",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Qué fórmula calcula la dirección física en el 8086, sin desbordamiento de 20 bits?",
    "opciones": [
      "Segmento × 16 + desplazamiento",
      "Segmento + desplazamiento × 16",
      "Segmento × 256 + desplazamiento",
      "Segmento − desplazamiento"
    ],
    "respuesta": 0,
    "explicacion": "El segmento se desplaza cuatro bits a la izquierda y se suma el desplazamiento.",
    "id": "u4-097",
    "pista": "Recuerda que un segmento de 8086 empieza en una frontera de 16 bytes."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "8086 e IA-32",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Cuántos bits tiene el espacio de direcciones físicas del 8086 original?",
    "opciones": [
      "20 bits",
      "16 bits",
      "24 bits",
      "32 bits"
    ],
    "respuesta": 0,
    "explicacion": "El 8086 original direcciona físicamente con 20 bits.",
    "id": "u4-098",
    "pista": "Distingue el tamaño de los registros de 16 bits del ancho del bus de direcciones del 8086 original."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "8086 e IA-32",
    "nivel": "Básico",
    "tipo": "opcion",
    "pregunta": "¿Cuál es la capacidad del espacio físico direccionable del 8086 original?",
    "opciones": [
      "1 MiB",
      "64 KiB",
      "4 GiB",
      "16 MiB"
    ],
    "respuesta": 0,
    "explicacion": "2 elevado a 20 bytes equivale a 1 MiB.",
    "id": "u4-099",
    "pista": "La cantidad de direcciones posibles se obtiene a partir del ancho del espacio de direcciones; usa potencias de dos."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "8086 e IA-32",
    "nivel": "Intermedio",
    "tipo": "opcion",
    "pregunta": "¿Cuál es el tamaño del espacio de direcciones lineales de IA-32?",
    "opciones": [
      "4 GiB",
      "1 MiB",
      "64 KiB",
      "16 MiB"
    ],
    "respuesta": 0,
    "explicacion": "Un espacio lineal de 32 bits contiene 2 elevado a 32 bytes.",
    "id": "u4-100",
    "pista": "Cada dirección lineal identifica un byte; piensa en cuántas combinaciones tiene una dirección de 32 bits."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "8086 e IA-32",
    "nivel": "Intermedio",
    "tipo": "vf",
    "pregunta": "El espacio físico de 20 bits del 8086 y el espacio lineal de 32 bits de IA-32 tienen la misma capacidad.",
    "opciones": [
      "Verdadero",
      "Falso"
    ],
    "respuesta": 1,
    "explicacion": "El primero abarca 1 MiB y el segundo 4 GiB.",
    "id": "u4-101",
    "pista": "Compara cuántas direcciones distintas permiten 20 y 32 bits."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "IA-32: ¿qué valor final tiene EAX?\nMOV EAX, 10\nMOV EBX, 5\nADD EAX, EBX",
    "opciones": [
      "15",
      "10",
      "5",
      "0"
    ],
    "respuesta": 0,
    "explicacion": "ADD suma el contenido de EBX al de EAX: 10 + 5 = 15.",
    "id": "u4-102",
    "pista": "Sigue los valores de ambos registros línea por línea; ADD cambia el destino."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "IA-32: ¿qué ocurre con JE?\nMOV EAX, 7\nCMP EAX, 7\nJE iguales",
    "opciones": [
      "Se realiza el salto porque ZF = 1",
      "No se realiza el salto porque ZF = 0",
      "EAX pasa a cero",
      "Se guarda EAX en la pila"
    ],
    "respuesta": 0,
    "explicacion": "Los operandos iguales producen ZF = 1 y JE toma el salto.",
    "id": "u4-103",
    "pista": "Recuerda qué indica la bandera ZF cuando CMP compara dos valores y cómo la usa un salto condicional."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "IA-32: ¿cuál es el valor final de EAX?\nMOV EAX, 12\nSUB EAX, 5",
    "opciones": [
      "7",
      "17",
      "5",
      "12"
    ],
    "respuesta": 0,
    "explicacion": "SUB calcula 12 − 5 = 7 y lo escribe en EAX.",
    "id": "u4-104",
    "pista": "Sigue el valor del destino antes y después de SUB."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "IA-32: ¿qué valor queda en EBX?\nMOV EAX, 8\nPUSH EAX\nMOV EAX, 3\nPOP EBX",
    "opciones": [
      "8",
      "3",
      "11",
      "0"
    ],
    "respuesta": 0,
    "explicacion": "PUSH guardó el 8 y POP lo recupera en EBX; el cambio posterior de EAX no altera el dato apilado.",
    "id": "u4-105",
    "pista": "Anota qué valor se guardó en la pila antes de cambiar EAX; POP toma el último valor almacenado."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "IA-32: ¿qué valor final tiene ECX?\nMOV ECX, 4\nINC ECX\nINC ECX\nDEC ECX",
    "opciones": [
      "5",
      "6",
      "3",
      "4"
    ],
    "respuesta": 0,
    "explicacion": "Los dos incrementos y el decremento producen 4 + 1 + 1 − 1 = 5.",
    "id": "u4-106",
    "pista": "Cuenta por separado los incrementos y decrementos de ECX."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "IA-32: ¿se toma el salto?\nMOV EAX, 3\nCMP EAX, 9\nJNE distintos",
    "opciones": [
      "Sí, porque ZF = 0",
      "No, porque ZF = 1",
      "No, porque EAX se convierte en 9",
      "Sí, porque EAX se guarda en la pila"
    ],
    "respuesta": 0,
    "explicacion": "3 y 9 son distintos; CMP deja ZF en cero y JNE salta.",
    "id": "u4-107",
    "pista": "Calcula conceptualmente la diferencia que CMP evalúa y revisa qué condición comprueba JNE."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "8086/DOS: ¿qué muestra este fragmento?\nMOV AH, 02h\nMOV DL, 'A'\nINT 21h",
    "opciones": [
      "El carácter A",
      "La cadena AH",
      "El número 02",
      "El contenido de DS:DX como cadena"
    ],
    "respuesta": 0,
    "explicacion": "El servicio 02h muestra el carácter de DL.",
    "id": "u4-108",
    "pista": "Distingue el número de servicio en AH del dato que se pasa en DL."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "8086: si BX = 0200h y la palabra en DS:0200h vale 0007h, ¿qué queda en AX después de MOV AX, [BX]?",
    "opciones": [
      "0007h",
      "0200h",
      "0000h",
      "0207h"
    ],
    "respuesta": 0,
    "explicacion": "Los corchetes indican leer la palabra en memoria, no copiar el desplazamiento de BX.",
    "id": "u4-109",
    "pista": "Los corchetes indican que se debe leer el contenido de memoria, no necesariamente el valor de BX."
  },
  {
    "tema": "4.2 Ensamblador",
    "subtema": "Interpretación de instrucciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "IA-32: ¿qué valor queda en ESP si inicialmente vale 1000h y se ejecuta PUSH EAX?",
    "opciones": [
      "0FFCh",
      "1004h",
      "0FFEh",
      "1000h"
    ],
    "respuesta": 0,
    "explicacion": "Una inserción de 32 bits resta cuatro bytes a ESP: 1000h − 4 = 0FFCh.",
    "id": "u4-110",
    "pista": "Un PUSH de 32 bits ocupa cuatro bytes; considera el sentido de crecimiento de la pila y la resta hexadecimal."
  },
  {
    "tema": "4.4 Administración de memoria",
    "subtema": "Interpretación de direcciones",
    "nivel": "Intermedio",
    "tipo": "interpretacion",
    "pregunta": "8086: ¿qué dirección física resulta de segmento 1000h y desplazamiento 0020h?",
    "opciones": [
      "10020h",
      "01020h",
      "10200h",
      "10002h"
    ],
    "respuesta": 0,
    "explicacion": "1000h × 10h = 10000h; al sumar 0020h se obtiene 10020h.",
    "id": "u4-111",
    "pista": "Convierte el segmento en su base desplazándolo cuatro bits a la izquierda y después incorpora el desplazamiento."
  },
  {
    "tipo": "relacion",
    "tema": "4.1 Registros",
    "subtema": "Propósito general",
    "nivel": "Intermedio",
    "pregunta": "Relaciona cada registro IA-32 con su función tradicional.",
    "respuesta": [
      "Acumulador",
      "Contador",
      "Índice de origen",
      "Índice de destino"
    ],
    "explicacion": "EAX acumula; ECX cuenta; ESI y EDI identifican origen y destino.",
    "pares": [
      "EAX",
      "ECX",
      "ESI",
      "EDI"
    ],
    "id": "u4-112",
    "pista": "Distingue el papel aritmético, el conteo y los dos extremos de una copia de datos."
  },
  {
    "tipo": "relacion",
    "tema": "4.1 Registros",
    "subtema": "Banderas",
    "nivel": "Intermedio",
    "pregunta": "Relaciona cada bandera con su condición.",
    "respuesta": [
      "Cero",
      "Acarreo sin signo",
      "Desbordamiento con signo",
      "Signo"
    ],
    "explicacion": "ZF indica cero, CF acarreo, OF desbordamiento y SF signo.",
    "pares": [
      "ZF",
      "CF",
      "OF",
      "SF"
    ],
    "id": "u4-113",
    "pista": "Compara condiciones aritméticas con y sin signo y los casos de resultado nulo o negativo."
  },
  {
    "tipo": "relacion",
    "tema": "4.1 Registros",
    "subtema": "Pila",
    "nivel": "Intermedio",
    "pregunta": "Relaciona cada registro o instrucción con su función en la pila.",
    "respuesta": [
      "Cima de la pila",
      "Referencia al marco",
      "Segmento de pila",
      "Recuperar valor"
    ],
    "explicacion": "ESP apunta a la cima, EBP al marco, SS al segmento y POP recupera.",
    "pares": [
      "ESP",
      "EBP",
      "SS",
      "POP"
    ],
    "id": "u4-114",
    "pista": "Separa el puntero variable de cima, la referencia al marco, el segmento y la instrucción de recuperación."
  },
  {
    "tipo": "relacion",
    "tema": "4.2 Ensamblador",
    "subtema": "Direccionamiento 8086",
    "nivel": "Intermedio",
    "pregunta": "Relaciona la instrucción con el modo de direccionamiento del operando fuente.",
    "respuesta": [
      "Inmediato",
      "Por registro",
      "Directo",
      "Indirecto por registro"
    ],
    "explicacion": "Los corchetes acceden a memoria; un literal sin corchetes es inmediato.",
    "pares": [
      "MOV AX, 5",
      "MOV AX, BX",
      "MOV AX, [0200h]",
      "MOV AX, [BX]"
    ],
    "id": "u4-115",
    "pista": "Observa si el operando es literal, registro o acceso a memoria; en este último caso identifica cómo se calcula la dirección."
  },
  {
    "tipo": "relacion",
    "tema": "4.2 Ensamblador",
    "subtema": "Servicios DOS",
    "nivel": "Intermedio",
    "pregunta": "Relaciona el valor de AH con el servicio de INT 21h.",
    "respuesta": [
      "Leer carácter",
      "Mostrar carácter de DL",
      "Mostrar cadena DS:DX",
      "Finalizar programa"
    ],
    "explicacion": "01h, 02h, 09h y 4Ch seleccionan respectivamente esos servicios.",
    "pares": [
      "01h",
      "02h",
      "09h",
      "4Ch"
    ],
    "id": "u4-116",
    "pista": "Agrupa primero servicios de entrada, salida y terminación; distingue carácter de cadena."
  },
  {
    "tipo": "orden",
    "tema": "4.2 Ensamblador",
    "subtema": "Ensamblado y enlazado",
    "nivel": "Intermedio",
    "pregunta": "Ordena el flujo tradicional de ensamblado y enlazado.",
    "respuesta": [
      "Archivo .ASM",
      "TASM (ensamblador)",
      "Archivo .OBJ",
      "TLINK (enlazador)",
      "Archivo .EXE"
    ],
    "explicacion": "El ensamblador traduce el fuente y el enlazador prepara el ejecutable a partir del objeto.",
    "id": "u4-117",
    "pista": "Separa las herramientas de los tipos de archivo; primero se traduce cada módulo y después se combinan módulos."
  },
  {
    "tipo": "orden",
    "tema": "General",
    "subtema": "Etapas del compilador",
    "nivel": "Intermedio",
    "pregunta": "Ordena las etapas del flujo de compilación estudiado.",
    "respuesta": [
      "Análisis léxico",
      "Análisis sintáctico",
      "Análisis semántico",
      "Generación de código intermedio",
      "Optimización",
      "Generación de código objeto"
    ],
    "explicacion": "Este es el orden del modelo académico de referencia.",
    "id": "u4-118",
    "pista": "Organiza primero las etapas de análisis, luego las de generación y transformación."
  },
  {
    "tipo": "relacion",
    "tema": "4.4 Administración de memoria",
    "subtema": "Organización",
    "nivel": "Intermedio",
    "pregunta": "Relaciona la zona de memoria con su contenido característico.",
    "respuesta": [
      "Instrucciones",
      "Variables globales/estáticas",
      "Retornos y variables locales",
      "Asignaciones dinámicas"
    ],
    "explicacion": "Código, datos, pila y heap tienen funciones diferenciadas.",
    "pares": [
      "Código",
      "Datos",
      "Stack",
      "Heap"
    ],
    "id": "u4-119",
    "pista": "Piensa en qué datos son permanentes, cuáles dependen de una llamada y cuáles se solicitan explícitamente."
  },
  {
    "tipo": "completar",
    "tema": "4.3 Lenguaje máquina",
    "subtema": "Representación",
    "nivel": "Intermedio",
    "pregunta": "El nombre del campo que identifica la operación de una instrucción es _____.",
    "respuesta": [
      "opcode",
      "código de operación",
      "codigo de operacion"
    ],
    "explicacion": "Opcode significa código de operación.",
    "id": "u4-120",
    "pista": "Una instrucción de máquina tiene campos para la acción y para los datos; busca el término del primero."
  },
  {
    "tipo": "completar",
    "tema": "4.1 Registros",
    "subtema": "Pila",
    "nivel": "Intermedio",
    "pregunta": "Escribe la sigla del principio «último en entrar, primero en salir».",
    "respuesta": [
      "LIFO"
    ],
    "explicacion": "LIFO significa Last In, First Out.",
    "id": "u4-121",
    "pista": "Recuerda que la sigla se forma a partir del orden de entrada y salida en inglés."
  },
  {
    "tipo": "completar",
    "tema": "4.4 Administración de memoria",
    "subtema": "Asignación",
    "nivel": "Intermedio",
    "pregunta": "Completa: la región de memoria para asignación dinámica se denomina _____.",
    "respuesta": [
      "heap",
      "montículo",
      "monticulo"
    ],
    "explicacion": "Heap o montículo es la zona de almacenamiento dinámico.",
    "id": "u4-122",
    "pista": "Distingue la región para solicitudes dinámicas de la pila de llamadas y de los datos estáticos."
  }
];
