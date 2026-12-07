/*
 * Código Ético — contenido del juego
 * Licencia del contenido: CC BY-SA 4.0 (ver LICENSE-CONTENIDO.md)
 *
 * Tipos de nodo:
 *   lesson -> preguntas (mc = opción múltiple, tf = verdadero/falso)
 *   case   -> caso práctico con decisiones y consecuencias
 *   chest  -> cofre con dato curioso y XP extra
 *   boss   -> reto final cronometrado (toma preguntas al azar de las lecciones de la unidad)
 *
 * En "mc", la respuesta correcta es SIEMPRE la primera opción (índice 0);
 * el juego baraja las opciones al mostrarlas.
 */

/* ===== Edita aquí los datos del equipo ===== */
const PROJECT = {
  name: "Código Ético",
  tagline: "La ruta del ingeniero responsable",
  team: ["Rigoberto Sánchez Jiménez", "Ricardo Jaciel Loza Chávez", "Miguel Emiliano Basilio Gardea"],
  group: "Grupo 7°D",
  subject: "Ética y Legislación en Tecnologías de la Información (E-ELTI-3)",
  teacher: "Mtra. Iris Nayeli Corona Aceves",
  year: 2026,
  company: "Nexo Digital" // empresa ficticia de la historia
};

const UNITS = [
  /* =====================================================================
   * UNIDAD I — FUNDAMENTOS DE LA ÉTICA EN LAS TIC
   * ===================================================================== */
  {
    id: "u1",
    number: "I",
    title: "Fundamentos de la ética en las TIC",
    story: "Primer día en " + PROJECT.company + ". Antes de tocar código, aprende qué significa actuar con ética en tecnología.",
    color: "#8b5cf6",
    dark: "#6d3fe0",
    icon: "scale",
    nodes: [
      {
        id: "u1-l1", type: "lesson", title: "Moral, ética y valores", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "¿Cuál es la diferencia principal entre moral y ética?",
            options: [
              "La moral son las normas y costumbres de un grupo; la ética es la reflexión crítica y racional sobre esas normas",
              "Son sinónimos exactos y se usan igual",
              "La ética es obligatoria por ley y la moral no",
              "La moral solo aplica a empresas y la ética a personas"
            ],
            explain: "La moral describe lo que un grupo considera correcto (costumbres, normas). La ética reflexiona y cuestiona por qué algo es correcto o no.",
            law: "Conceptos básicos de ética — Unidad I"
          },
          {
            type: "mc",
            q: "Un valor es…",
            options: [
              "Una cualidad que se considera deseable y que orienta la conducta (honestidad, respeto, responsabilidad)",
              "Una ley publicada en el Diario Oficial",
              "Una sanción que impone la empresa",
              "Una métrica de rendimiento del software"
            ],
            explain: "Los valores guían nuestras decisiones. En TI, valores como la honestidad y la responsabilidad se traducen en código seguro y trato justo a los usuarios.",
            law: "Conceptos básicos de ética — Unidad I"
          },
          {
            type: "mc",
            q: "¿Qué es un dilema ético?",
            options: [
              "Una situación donde debes elegir entre opciones que chocan con valores o principios, y ninguna es perfecta",
              "Un error de compilación difícil de resolver",
              "Una pregunta con una única respuesta correcta y obvia",
              "Un conflicto que solo puede resolver un juez"
            ],
            explain: "En un dilema ético hay valores en tensión (p. ej., lealtad a tu jefe vs. seguridad de los usuarios). Por eso se necesita un proceso de toma de decisiones.",
            law: "Dilemas éticos — Unidad I"
          },
          {
            type: "tf",
            q: "Si algo es legal, automáticamente es ético.",
            answer: false,
            explain: "Falso. La ley marca un mínimo obligatorio; la ética va más allá. Por ejemplo, diseñar una suscripción casi imposible de cancelar puede no estar prohibido de forma expresa, pero manipula al usuario.",
            law: "Ética vs. normatividad — Unidad I"
          },
          {
            type: "mc",
            q: "Según el temario, los elementos éticos fundamentales en las TIC son privacidad, seguridad, responsabilidad, propiedad intelectual y…",
            options: ["Acceso equitativo", "Velocidad de la red", "Rentabilidad", "Popularidad en redes"],
            explain: "El acceso equitativo busca que la tecnología no excluya a nadie (brecha digital, accesibilidad para personas con discapacidad).",
            law: "Elementos éticos fundamentales en las TIC — Unidad I"
          }
        ]
      },
      {
        id: "u1-l2", type: "lesson", title: "Ética en el desarrollo de software", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "Según el Código de Ética de Ingeniería de Software (ACM/IEEE-CS), ¿qué debe tener prioridad sobre los demás intereses?",
            options: ["El interés público: la salud, seguridad y bienestar de las personas", "Las ganancias del cliente", "La fecha de entrega", "La opinión del líder de proyecto"],
            explain: "El primer principio del código es «Público»: el ingeniero actúa de forma congruente con el interés público. La seguridad y el bienestar de las personas van primero.",
            law: "Código de Ética y Práctica Profesional de la Ingeniería de Software (ACM/IEEE-CS)"
          },
          {
            type: "mc",
            q: "Encuentras una falla que expone datos de usuarios. El lanzamiento es mañana y tu líder dice «luego lo arreglamos». ¿Qué es lo más ético?",
            options: [
              "Documentar el riesgo y escalarlo por escrito, proponiendo corregir antes de liberar",
              "Callarte para no retrasar el proyecto",
              "Publicar la falla en redes para presionar a la empresa",
              "Arreglarlo a escondidas en producción sin avisar a nadie"
            ],
            explain: "La responsabilidad profesional implica no liberar productos que pongan en riesgo a los usuarios y comunicarlo por los canales adecuados, dejando evidencia.",
            law: "Código ACM/IEEE-CS — Principios «Producto» y «Público»"
          },
          {
            type: "mc",
            q: "¿Qué es un «patrón oscuro» (dark pattern)?",
            options: [
              "Un diseño de interfaz que manipula al usuario para que haga algo que no quería",
              "Un tema de color oscuro para la app",
              "Un patrón de diseño de software como Singleton",
              "Un virus que se oculta en el sistema"
            ],
            explain: "Ejemplos: casillas premarcadas, botones de «cancelar» escondidos o cargos que aparecen al final. Son poco éticos y pueden violar la protección al consumidor.",
            law: "Ética en el desarrollo de software — Unidad I"
          },
          {
            type: "tf",
            q: "Copiar código de internet sin revisar su licencia ni dar crédito es ético siempre que funcione.",
            answer: false,
            explain: "Falso. El código tiene autor y licencia. Por ejemplo, el contenido de Stack Overflow se publica con licencia CC BY-SA, que exige atribución.",
            law: "LFDA, Art. 102 — el software se protege como obra literaria"
          },
          {
            type: "mc",
            q: "Eres administrador de sistemas y puedes leer el correo de todos los empleados. ¿Cuál es la conducta ética?",
            options: [
              "Acceder solo cuando tu función lo requiera, según la política, y guardar confidencialidad",
              "Revisar correos cuando tengas curiosidad",
              "Compartir con RR.HH. lo que te parezca sospechoso sin que te lo pidan",
              "Dar acceso a cualquiera que te lo pida"
            ],
            explain: "Tener acceso técnico no da permiso ético. Aplica el principio de mínimo privilegio y la confidencialidad. Además, las comunicaciones privadas son inviolables (Art. 16 constitucional).",
            law: "Ética para empleados de TI — Art. 16 CPEUM"
          }
        ]
      },
      {
        id: "u1-case", type: "case", title: "Caso: La presión del equipo", icon: "split",
        intro: "Llevas un mes en " + PROJECT.company + " desarrollando una app escolar. Las cosas se ponen difíciles…",
        steps: [
          {
            situation: "En el chat del trabajo, unos compañeros comparten una captura con el nombre y la foto de una usuaria de la app para burlarse de ella. Todos ponen emojis de risa.",
            options: [
              { text: "Reaccionar con un emoji para no quedar mal con el equipo.", effect: -20, grade: "bad",
                consequence: "Al sumarte, normalizas el ciberacoso. Además se expusieron datos personales (nombre e imagen) de una usuaria." },
              { text: "Pedir que borren la captura y reportarlo a tu líder según el código de conducta.", effect: 20, grade: "good",
                consequence: "Detuviste un caso de ciberacoso y protegiste los datos de la usuaria. El líder agradece tu reporte y recuerda la política a todo el equipo." },
              { text: "Ignorarlo: no es tu problema.", effect: -5, grade: "meh",
                consequence: "No participaste, pero la omisión permite que el acoso continúe. La ética también implica actuar." }
            ],
            law: "Dilema ético: ciberacoso — datos personales (Art. 16 CPEUM)"
          },
          {
            situation: "Debes entregar un módulo mañana. Encuentras un repositorio que hace justo eso, con licencia GPL. La app de la empresa es privativa (código cerrado).",
            options: [
              { text: "Copiarlo, borrar los créditos y entregarlo como propio.", effect: -25, grade: "bad",
                consequence: "Es plagio y viola la licencia. Quitar los créditos atenta contra los derechos morales del autor, que son irrenunciables." },
              { text: "Avisar a tu líder: la GPL obliga a liberar el código derivado. Proponer una alternativa con licencia compatible (MIT) con atribución, o programarlo.", effect: 20, grade: "good",
                consequence: "Tomaste una decisión informada. El equipo usa una librería MIT respetando su aviso de copyright y entrega a tiempo." },
              { text: "Usarlo sin decir nada; nadie revisa las licencias.", effect: -15, grade: "bad",
                consequence: "Meses después, una auditoría encuentra código GPL en un producto cerrado. La empresa enfrenta un conflicto legal y debe reescribir el módulo." }
            ],
            law: "LFDA, Arts. 18-19 (derechos morales) — Licencia GPL (copyleft)"
          },
          {
            situation: "Las pruebas de la app fallan en un 30%. Tu jefe te pide «maquillar» el reporte para que el cliente vea un 100% de éxito.",
            options: [
              { text: "Entregar el reporte real con un plan para corregir las fallas.", effect: 20, grade: "good",
                consequence: "La honestidad cuesta hoy, pero el cliente confía en el equipo. Las fallas se corrigen antes de que afecten a los estudiantes." },
              { text: "Maquillar el reporte; órdenes son órdenes.", effect: -25, grade: "bad",
                consequence: "La app sale con errores, el cliente descubre el engaño y la empresa pierde el contrato. Obedecer no te libera de responsabilidad." },
              { text: "Entregar el reporte sin resultados detallados para no mentir ni contradecir al jefe.", effect: 0, grade: "meh",
                consequence: "Evitaste mentir, pero ocultar información también afecta la transparencia. Lo mejor es decir la verdad con propuestas." }
            ],
            law: "Toma de decisiones éticas — Código ACM/IEEE-CS, principio «Juicio» (integridad)"
          }
        ]
      },
      {
        id: "u1-chest", type: "chest", title: "Cofre del conocimiento", icon: "gift",
        fact: "El Código de Ética de Ingeniería de Software de ACM/IEEE-CS tiene 8 principios: Público, Cliente y empleador, Producto, Juicio, Gestión, Profesión, Colegas y Personal. ¡El primero siempre es el público!",
        xp: 20
      },
      {
        id: "u1-l3", type: "lesson", title: "Dilemas y toma de decisiones", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "Compartir sin verificar una noticia falsa que daña la reputación de alguien es un caso de…",
            options: ["Desinformación", "Libertad de prensa", "Acceso equitativo", "Cumplimiento normativo"],
            explain: "La desinformación es uno de los dilemas éticos de las TIC señalados en el temario, junto con el ciberacoso, el plagio y la discriminación.",
            law: "Dilemas éticos en el uso de las TIC — Unidad I"
          },
          {
            type: "mc",
            q: "En un modelo de toma de decisiones éticas, ¿cuál es el primer paso?",
            options: [
              "Identificar el problema y reunir los hechos",
              "Elegir la opción más rápida",
              "Preguntar qué opina la mayoría",
              "Aplicar la decisión y ver qué pasa"
            ],
            explain: "Pasos típicos: 1) identificar el problema y los hechos, 2) identificar a los afectados, 3) plantear alternativas, 4) evaluarlas con principios éticos, 5) decidir y actuar, 6) reflexionar sobre el resultado.",
            law: "Toma de decisiones éticas — Unidad I"
          },
          {
            type: "mc",
            q: "«¿Me sentiría cómodo si mi decisión apareciera en primera plana del periódico?» Esta es la prueba…",
            options: ["Del periódico (publicidad)", "De Turing", "De penetración", "Unitaria"],
            explain: "La prueba del periódico ayuda a detectar decisiones que no podrías justificar en público. Si te daría vergüenza que se supiera, probablemente no es ética.",
            law: "Herramientas para la toma de decisiones éticas"
          },
          {
            type: "mc",
            q: "«Una acción es correcta si produce el mayor bienestar para el mayor número de personas.» ¿Qué corriente ética es?",
            options: ["Utilitarismo", "Deontología (ética del deber)", "Relativismo", "Ética de la virtud"],
            explain: "El utilitarismo evalúa las consecuencias. La deontología (Kant), en cambio, dice que hay deberes que se cumplen sin importar el resultado, como no mentir.",
            law: "Fundamentos de la ética — Unidad I"
          },
          {
            type: "mc",
            q: "En cumplimiento normativo, el documento que dice QUÉ se debe hacer es una ___, y el que explica CÓMO hacerlo paso a paso es un ___.",
            options: ["Política / Procedimiento", "Procedimiento / Política", "Ley / Reglamento", "Contrato / Manual de usuario"],
            explain: "Ejemplo de política: «Las contraseñas deben cambiarse cada 90 días». El procedimiento detalla los pasos para cambiarla. Ambos forman la base del cumplimiento normativo.",
            law: "Cumplimiento normativo: políticas y procedimientos — Unidad I"
          }
        ]
      },
      {
        id: "u1-boss", type: "boss", title: "Reto de la Unidad I", icon: "trophy"
      }
    ]
  },

  /* =====================================================================
   * UNIDAD II — DATOS PERSONALES Y DERECHO DE LA PROPIEDAD
   * ===================================================================== */
  {
    id: "u2",
    number: "II",
    title: "Datos personales y derecho de la propiedad",
    story: "Te asignan al equipo que maneja los datos de los clientes. Aquí la ley es estricta: conoce tus derechos y obligaciones.",
    color: "#06b6d4",
    dark: "#0891b2",
    icon: "shield-check",
    nodes: [
      {
        id: "u2-l1", type: "lesson", title: "Derecho a la información", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "¿Qué artículo de la Constitución garantiza el derecho a la información y establece que la manifestación de las ideas no será objeto de inquisición judicial o administrativa?",
            options: ["Artículo 6º", "Artículo 8º", "Artículo 27", "Artículo 123"],
            explain: "El Art. 6º reconoce la libertad de expresión y el derecho a la información. El Estado debe garantizarlo.",
            law: "Art. 6º CPEUM"
          },
          {
            type: "mc",
            q: "El derecho de petición (Art. 8º constitucional) exige que la petición se haga…",
            options: [
              "Por escrito, de manera pacífica y respetuosa; y la autoridad debe responder por escrito en breve término",
              "De forma verbal y anónima",
              "Solo a través de un abogado",
              "Únicamente por redes sociales"
            ],
            explain: "Los funcionarios deben respetar el derecho de petición si se formula por escrito, de manera pacífica y respetuosa. A toda petición debe recaer un acuerdo escrito que se haga saber al peticionario en breve término.",
            law: "Art. 8º CPEUM"
          },
          {
            type: "mc",
            q: "¿Qué establece el Art. 7º constitucional?",
            options: [
              "Que es inviolable la libertad de difundir opiniones, información e ideas a través de cualquier medio",
              "Que los datos personales deben registrarse ante el gobierno",
              "Que el software es propiedad del Estado",
              "Que internet es un servicio opcional"
            ],
            explain: "El Art. 7º protege la difusión de ideas por cualquier medio, incluidos los digitales, y prohíbe restringirla por vías indirectas.",
            law: "Art. 7º CPEUM"
          },
          {
            type: "tf",
            q: "La libertad de expresión es absoluta: puedo publicar cualquier cosa en redes sin ninguna consecuencia.",
            answer: false,
            explain: "Falso. El Art. 6º establece límites: cuando se ataque a la moral, la vida privada o los derechos de terceros, se provoque algún delito o se perturbe el orden público.",
            law: "Art. 6º CPEUM"
          },
          {
            type: "mc",
            q: "Desde la reforma de 2013, ¿qué derecho relacionado con las TIC reconoce el Art. 6º constitucional?",
            options: [
              "El acceso a las TIC y a los servicios de telecomunicaciones, incluidos la banda ancha e internet",
              "El derecho a recibir una computadora gratis",
              "El derecho a no pagar por el software",
              "El derecho a hackear sistemas con fines educativos"
            ],
            explain: "El Estado debe garantizar el acceso a las tecnologías de la información y comunicación, incluido internet de banda ancha. Esto se relaciona con el acceso equitativo.",
            law: "Art. 6º CPEUM (reforma 2013)"
          }
        ]
      },
      {
        id: "u2-l2", type: "lesson", title: "Datos personales y derechos ARCO", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "¿Qué significan las siglas ARCO?",
            options: [
              "Acceso, Rectificación, Cancelación y Oposición",
              "Archivo, Registro, Control y Organización",
              "Autorización, Revisión, Copia y Origen",
              "Acceso, Respaldo, Cifrado y Operación"
            ],
            explain: "Son los derechos de toda persona sobre sus datos personales: conocerlos, corregirlos, pedir que se eliminen y oponerse a su uso para ciertos fines.",
            law: "Art. 16 CPEUM — LFPDPPP"
          },
          {
            type: "mc",
            q: "¿Qué artículo constitucional reconoce el derecho a la protección de datos personales y los derechos ARCO?",
            options: ["Artículo 16", "Artículo 3º", "Artículo 6º", "Artículo 28"],
            explain: "El segundo párrafo del Art. 16 reconoce el derecho a la protección de datos personales, al acceso, rectificación y cancelación, y a manifestar oposición.",
            law: "Art. 16 CPEUM"
          },
          {
            type: "mc",
            q: "¿Qué ley regula los datos personales que manejan las empresas privadas en México?",
            options: [
              "Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)",
              "Ley Federal del Derecho de Autor (LFDA)",
              "Ley Federal de Protección a la Propiedad Industrial (LFPPI)",
              "Ley Federal del Trabajo"
            ],
            explain: "La LFPDPPP aplica a particulares (empresas y personas). En marzo de 2025 se publicó una nueva LFPDPPP que sustituyó a la de 2010; los datos en posesión del gobierno se rigen por otra ley.",
            law: "LFPDPPP (DOF 20/03/2025)"
          },
          {
            type: "mc",
            q: "¿Cuál de estos es un dato personal SENSIBLE?",
            options: ["Estado de salud o creencias religiosas", "Número de empleado", "Puesto de trabajo", "Correo institucional"],
            explain: "Los datos sensibles son los que, si se usan mal, pueden generar discriminación o un riesgo grave: salud, origen étnico, religión, opiniones políticas, preferencia sexual, entre otros. Requieren consentimiento expreso.",
            law: "LFPDPPP — datos personales sensibles"
          },
          {
            type: "mc",
            q: "¿Qué documento debe poner a disposición quien recaba datos personales, informando qué datos recaba y para qué?",
            options: ["El aviso de privacidad", "Los términos y condiciones de pago", "El contrato de licencia de software", "El código de conducta interno"],
            explain: "El aviso de privacidad informa quién es el responsable, qué datos recaba, para qué finalidades y cómo ejercer los derechos ARCO. ¡Este juego también tiene uno!",
            law: "LFPDPPP — principio de información"
          },
          {
            type: "mc",
            q: "Una usuaria pide que elimines sus datos de tu app porque ya no la usa. ¿Qué derecho ARCO ejerce?",
            options: ["Cancelación", "Acceso", "Rectificación", "Oposición"],
            explain: "Cancelación: pedir que se supriman los datos. Acceso: saber qué datos tienen. Rectificación: corregirlos. Oposición: negarse a cierto uso, como publicidad.",
            law: "Art. 16 CPEUM — LFPDPPP (derechos ARCO)"
          }
        ]
      },
      {
        id: "u2-case", type: "case", title: "Caso: La base de datos de clientes", icon: "split",
        intro: PROJECT.company + " tiene una tienda en línea con 50,000 clientes. Tú administras la base de datos.",
        steps: [
          {
            situation: "Marketing quiere vender la base de datos de clientes (nombres, teléfonos y compras) a una aseguradora. Te piden exportarla.",
            options: [
              { text: "Exportarla: la empresa necesita el dinero.", effect: -25, grade: "bad",
                consequence: "Transferir datos personales a terceros sin el consentimiento de los titulares viola la LFPDPPP. La empresa se expone a sanciones y a perder la confianza de sus clientes." },
              { text: "Revisar si el aviso de privacidad contempla esa transferencia. Si no, negarte y explicar que se necesita el consentimiento de los titulares.", effect: 20, grade: "good",
                consequence: "Correcto. Los datos se usan solo para las finalidades informadas. Legal sugiere pedir consentimiento a quien quiera participar." },
              { text: "Quitar los nombres y vender el resto.", effect: 0, grade: "meh",
                consequence: "Con teléfono e historial de compras todavía se puede identificar a las personas. Eso no es una anonimización real." }
            ],
            law: "LFPDPPP — consentimiento y transferencias de datos"
          },
          {
            situation: "Un cliente escribe: «Quiero saber qué datos míos tienen guardados». Tu jefe dice que eso solo da trabajo.",
            options: [
              { text: "Ignorar el correo.", effect: -20, grade: "bad",
                consequence: "Negar el derecho de Acceso es un incumplimiento. El cliente puede acudir a la autoridad de protección de datos." },
              { text: "Responder dentro del plazo legal y entregarle sus datos por un medio seguro.", effect: 20, grade: "good",
                consequence: "Respetaste el derecho de Acceso. El cliente queda satisfecho y la empresa demuestra cumplimiento." },
              { text: "Cobrarle una cuota alta para desanimarlo.", effect: -15, grade: "bad",
                consequence: "Los derechos ARCO deben ser accesibles. En general solo pueden cobrarse costos justificados de envío o reproducción; inventar cobros para desanimar al titular es una mala práctica." }
            ],
            law: "Art. 16 CPEUM — LFPDPPP (derecho de Acceso)"
          },
          {
            situation: "Descubres que un servidor estuvo expuesto en internet una semana con datos de clientes. Nadie más lo sabe.",
            options: [
              { text: "Arreglarlo y no decir nada.", effect: -25, grade: "bad",
                consequence: "Ocultar una vulneración impide que los clientes se protejan (p. ej., cambiar contraseñas). La ley obliga a informar a los titulares afectados." },
              { text: "Cerrar el acceso, documentar el incidente, informar a tus superiores y notificar a los titulares afectados.", effect: 25, grade: "good",
                consequence: "Respuesta profesional: contienes el daño, dejas evidencia y los afectados pueden tomar medidas. Así lo exige la ley ante vulneraciones de seguridad." },
              { text: "Borrar los registros (logs) para que no se note.", effect: -30, grade: "bad",
                consequence: "Destruir evidencia agrava el problema: impide investigar el incidente y puede generar responsabilidad adicional." }
            ],
            law: "LFPDPPP — deber de seguridad y notificación de vulneraciones"
          }
        ]
      },
      {
        id: "u2-chest", type: "chest", title: "Cofre del conocimiento", icon: "gift",
        fact: "¡Este juego cumple lo que enseña! Tus datos (solo un alias y tu progreso) se guardan únicamente en este navegador. En «Mis datos (ARCO)» puedes ver, corregir o borrar todo.",
        xp: 20
      },
      {
        id: "u2-l3", type: "lesson", title: "Propiedad intelectual y código", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "Según la LFDA, los programas de computación se protegen como…",
            options: ["Obras literarias", "Patentes", "Marcas", "Secretos industriales"],
            explain: "El Art. 102 de la LFDA dice que los programas de computación se protegen en los mismos términos que las obras literarias. El Art. 13 los incluye como una rama de obras.",
            law: "LFDA, Arts. 13 y 102"
          },
          {
            type: "tf",
            q: "Para que mi código esté protegido por derechos de autor, primero debo registrarlo ante el INDAUTOR.",
            answer: false,
            explain: "Falso. La protección existe desde que la obra se fija en un soporte material (Art. 5 LFDA). El registro no es obligatorio, pero sirve como prueba.",
            law: "LFDA, Art. 5"
          },
          {
            type: "mc",
            q: "Programaste un sistema como empleado, dentro de tus funciones y sin un contrato que diga otra cosa. ¿De quién son los derechos patrimoniales?",
            options: ["Del empleador", "Tuyos, por ser el autor", "Del gobierno", "De nadie: es de dominio público"],
            explain: "El Art. 103 de la LFDA dice que, salvo pacto en contrario, los derechos patrimoniales del software creado por empleados en sus funciones son del empleador. Los derechos morales siguen siendo tuyos.",
            law: "LFDA, Art. 103"
          },
          {
            type: "mc",
            q: "Los derechos MORALES del autor (como que se le reconozca la autoría) son…",
            options: [
              "Perpetuos, inalienables, imprescriptibles e irrenunciables",
              "Vendibles y vigentes por 20 años",
              "Transferibles al comprar una licencia",
              "Válidos solo si se registran"
            ],
            explain: "El Art. 19 de la LFDA dice que los derechos morales no se venden, no caducan y no se renuncian. Por eso borrar los créditos de un autor es grave.",
            law: "LFDA, Arts. 18 y 19"
          },
          {
            type: "mc",
            q: "Una invención nueva, con actividad inventiva y aplicación industrial, se protege con una ___ ante el ___.",
            options: ["Patente / IMPI", "Derecho de autor / INDAUTOR", "Marca / Profeco", "Licencia / SAT"],
            explain: "Las patentes se rigen por la Ley Federal de Protección a la Propiedad Industrial y las otorga el IMPI. Los derechos de autor los registra el INDAUTOR. ¡No los confundas!",
            law: "LFPPI — patentes (IMPI)"
          },
          {
            type: "mc",
            q: "Revisión de código: quieres descompilar el programa privativo de otra empresa para ver cómo funciona. Según la LFDA…",
            options: [
              "La descompilación y la ingeniería inversa requieren autorización del titular",
              "Está permitido siempre que no lo vendas",
              "Está permitido si el programa es caro",
              "Solo está prohibido en sistemas del gobierno"
            ],
            explain: "El Art. 106 de la LFDA da al titular el derecho de autorizar o prohibir la descompilación, la ingeniería inversa y el desensamblaje de su programa.",
            law: "LFDA, Art. 106, fracción IV"
          }
        ]
      },
      {
        id: "u2-boss", type: "boss", title: "Reto de la Unidad II", icon: "trophy"
      }
    ]
  },

  /* =====================================================================
   * UNIDAD III — DELITOS INFORMÁTICOS
   * ===================================================================== */
  {
    id: "u3",
    number: "III",
    title: "Delitos informáticos",
    story: "Ahora estás en el equipo de seguridad de " + PROJECT.company + ". Aprende a distinguir una falta ética de un delito.",
    color: "#f43f5e",
    dark: "#d61f45",
    icon: "siren",
    nodes: [
      {
        id: "u3-l1", type: "lesson", title: "¿Qué es un delito informático?", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "¿Cuál es la diferencia entre una falta ética y un delito informático?",
            options: [
              "El delito está tipificado en una ley penal y tiene una pena; la falta ética va contra los valores, pero puede no tener sanción penal",
              "No hay diferencia",
              "La falta ética siempre lleva a prisión",
              "El delito solo existe si se usa internet"
            ],
            explain: "Ser grosero en un foro es una falta ética. Entrar sin permiso a un sistema protegido es un delito tipificado en el Código Penal Federal.",
            law: "Delitos informáticos: definición — Unidad III"
          },
          {
            type: "mc",
            q: "Un estafador usa WhatsApp para pedir dinero haciéndose pasar por un familiar. Aquí la tecnología es…",
            options: [
              "El medio para cometer el delito",
              "El objetivo del delito",
              "Una víctima del delito",
              "Irrelevante legalmente"
            ],
            explain: "Los delitos informáticos se clasifican en dos tipos: cuando la tecnología es el MEDIO (fraude por internet) y cuando es el FIN u objetivo (destruir información de un servidor).",
            law: "Las tecnologías como medio de realización de delitos — Unidad III"
          },
          {
            type: "mc",
            q: "Entrar sin autorización a un sistema protegido con contraseña y copiar información es…",
            options: [
              "Acceso ilícito a sistemas y equipos de informática",
              "Una falta administrativa sin pena",
              "Legal si no modificas nada",
              "Un derecho de acceso a la información"
            ],
            explain: "El Art. 211 bis 1 del Código Penal Federal sanciona a quien, sin autorización, conozca o copie información de sistemas protegidos (3 meses a 1 año de prisión) o la modifique, destruya o haga perder (6 meses a 2 años).",
            law: "Código Penal Federal, Art. 211 bis 1"
          },
          {
            type: "tf",
            q: "Atacar un sistema del gobierno tiene la misma pena que atacar el de un particular.",
            answer: false,
            explain: "Falso. El Art. 211 bis 2 del CPF establece penas mayores cuando se trata de sistemas o equipos de informática del Estado.",
            law: "Código Penal Federal, Art. 211 bis 2"
          },
          {
            type: "mc",
            q: "Recibes un correo de «tu banco» con un enlace para «verificar tu contraseña». Es una técnica de…",
            options: ["Phishing", "Copyleft", "Encriptación", "Respaldo en la nube"],
            explain: "El phishing engaña a la víctima para obtener sus datos. Si se usa para obtener un lucro indebido, puede configurar fraude, que consiste en engañar o aprovecharse del error de alguien.",
            law: "Código Penal Federal, Art. 386 (fraude)"
          }
        ]
      },
      {
        id: "u3-l2", type: "lesson", title: "Patrimonio y propiedad intelectual", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "Según el temario, los delitos contra el patrimonio incluyen…",
            options: ["Estafas, defraudaciones y daños", "Plagio, copyleft y licencias", "Phishing, spam y memes", "Patentes, marcas y avisos"],
            explain: "Los delitos contra el patrimonio afectan bienes y dinero de las personas o empresas. Ejemplos: fraude en línea, compras con tarjetas robadas o daño a sistemas.",
            law: "Delitos contra el patrimonio — Unidad III"
          },
          {
            type: "mc",
            q: "Vender copias piratas de software con fines de lucro y sin autorización es…",
            options: [
              "Un delito contra los derechos de autor, con 3 a 10 años de prisión",
              "Legal si es software extranjero",
              "Solo una falta ética",
              "Legal si se vende barato"
            ],
            explain: "El Art. 424 bis del CPF sanciona con 3 a 10 años de prisión y de 2,000 a 20,000 días multa a quien reproduzca, distribuya o venda copias de obras protegidas con fin de especulación comercial y sin autorización.",
            law: "Código Penal Federal, Art. 424 bis"
          },
          {
            type: "mc",
            q: "Fabricar y vender con fines de lucro un «crack» para desactivar la protección de un programa…",
            options: [
              "Es delito según el Código Penal Federal",
              "Es legal porque no copia el programa",
              "Solo está prohibido en Europa",
              "Es una práctica de copyleft"
            ],
            explain: "La fracción II del Art. 424 bis sanciona fabricar con fin de lucro un dispositivo o sistema cuya finalidad sea desactivar las protecciones electrónicas de un programa de computación.",
            law: "Código Penal Federal, Art. 424 bis, fracción II"
          },
          {
            type: "mc",
            q: "Un malware cifra los archivos de un hospital y exige un pago para liberarlos. Se llama…",
            options: ["Ransomware", "Adware", "Firmware", "Freeware"],
            explain: "El ransomware puede encuadrar en varios delitos: alterar o hacer perder información de sistemas (Art. 211 bis 1) y extorsión (Art. 390 CPF), que consiste en obligar a alguien a dar algo para obtener un lucro.",
            law: "CPF, Arts. 211 bis 1 y 390"
          },
          {
            type: "mc",
            q: "Compartir fotos o videos íntimos de una persona adulta sin su consentimiento es…",
            options: [
              "El delito de violación a la intimidad sexual («Ley Olimpia»)",
              "Libertad de expresión",
              "Legal si la otra persona envió las fotos",
              "Solo una falta ética"
            ],
            explain: "El Art. 199 octies del CPF sanciona este delito con 3 a 6 años de prisión. La Ley Olimpia también reconoce la violencia digital en la Ley General de Acceso de las Mujeres a una Vida Libre de Violencia.",
            law: "Código Penal Federal, Art. 199 octies — «Ley Olimpia»"
          },
          {
            type: "mc",
            q: "Un adulto contacta a un menor por internet para pedirle imágenes de contenido sexual. Esto es…",
            options: [
              "Un delito sancionado en el Código Penal Federal (grooming)",
              "Legal si el menor acepta",
              "Solo una falta a las normas de la red social",
              "Un tema exclusivo de la escuela"
            ],
            explain: "El Art. 199 septies del CPF castiga con 4 a 8 años de prisión a quien, por medios electrónicos, contacte a un menor y le requiera imágenes sexuales o un encuentro sexual. Siempre se debe denunciar.",
            law: "Código Penal Federal, Art. 199 septies"
          }
        ]
      },
      {
        id: "u3-case", type: "case", title: "Caso: Incidente en " + PROJECT.company, icon: "split",
        intro: "Es viernes en la tarde y suena la alarma del equipo de seguridad…",
        steps: [
          {
            situation: "Recibes un correo «urgente del director general»: pide transferir $480,000 hoy a una cuenta nueva de un proveedor. El correo se ve real.",
            options: [
              { text: "Transferir rápido; es el director.", effect: -25, grade: "bad",
                consequence: "Era un «fraude del CEO» (suplantación de identidad por correo). El dinero se pierde. Es un fraude, un delito contra el patrimonio." },
              { text: "Verificar por otro canal (llamada o en persona) y reportarlo al área de seguridad.", effect: 25, grade: "good",
                consequence: "El director nunca envió ese correo. Tu verificación evitó el fraude y seguridad bloquea el dominio falso." },
              { text: "Responder al mismo correo pidiendo confirmación.", effect: 0, grade: "meh",
                consequence: "El estafador te «confirma» todo. Nunca verifiques por el mismo canal sospechoso." }
            ],
            law: "Código Penal Federal, Art. 386 (fraude) — ingeniería social"
          },
          {
            situation: "Un compañero «encontró» la contraseña del sistema de nóminas y te invita a ver cuánto gana cada quien.",
            options: [
              { text: "Entrar solo a mirar; no vas a modificar nada.", effect: -25, grade: "bad",
                consequence: "Conocer o copiar información de un sistema protegido sin autorización ya es delito, aunque no modifiques nada." },
              { text: "Negarte y reportar que la contraseña está expuesta para que la cambien.", effect: 25, grade: "good",
                consequence: "Cerraste una brecha de seguridad y protegiste los datos personales de todos los empleados." },
              { text: "Negarte, pero no decir nada.", effect: 5, grade: "meh",
                consequence: "Tú no cometiste el delito, pero la contraseña sigue expuesta y cualquiera podría usarla." }
            ],
            law: "Código Penal Federal, Art. 211 bis 1"
          },
          {
            situation: "El lunes, varios equipos amanecen con ransomware: «Paga 5 bitcoins o publicamos sus datos».",
            options: [
              { text: "Pagar en secreto para que nadie se entere.", effect: -15, grade: "bad",
                consequence: "Pagar no garantiza recuperar nada, financia a delincuentes y ocultarlo deja a los clientes sin saber que sus datos están en riesgo." },
              { text: "Aislar los equipos, activar el plan de respuesta a incidentes, restaurar de respaldos, denunciar ante la autoridad y avisar a los afectados.", effect: 25, grade: "good",
                consequence: "Respuesta de libro: contención, recuperación, denuncia y transparencia. Así se cumplen las buenas prácticas de seguridad (p. ej., ISO/IEC 27001)." },
              { text: "Formatear todo sin documentar nada.", effect: -10, grade: "bad",
                consequence: "Se pierde la evidencia para investigar y denunciar, y no se sabe por dónde entraron. Puede volver a pasar." }
            ],
            law: "CPF, Arts. 211 bis 1 y 390 — ISO/IEC 27001 (gestión de incidentes)"
          }
        ]
      },
      {
        id: "u3-chest", type: "chest", title: "Cofre del conocimiento", icon: "gift",
        fact: "Si eres víctima de un delito informático, puedes acudir a la Policía Cibernética de tu estado o a la Fiscalía para denunciar. Guarda capturas, correos y enlaces como evidencia.",
        xp: 20
      },
      {
        id: "u3-l3", type: "lesson", title: "Normas internacionales, IA y responsabilidad", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "¿Cuál es el primer tratado internacional sobre delitos informáticos?",
            options: ["Convenio de Budapest (2001)", "Acuerdo de París", "Tratado de Versalles", "Convenio de Ginebra"],
            explain: "El Convenio sobre la Ciberdelincuencia del Consejo de Europa (Budapest, 2001) armoniza la tipificación de delitos informáticos y la cooperación internacional. Es la principal referencia en la materia.",
            law: "Convenio de Budapest sobre la Ciberdelincuencia (2001)"
          },
          {
            type: "mc",
            q: "La Ley de Inteligencia Artificial de la Unión Europea clasifica los sistemas de IA según su…",
            options: ["Nivel de riesgo: inaceptable, alto, limitado y mínimo", "Precio de venta", "Lenguaje de programación", "País de origen"],
            explain: "El Reglamento (UE) 2024/1689 tiene un enfoque basado en riesgos: a mayor riesgo para los derechos de las personas, más obligaciones. Los de riesgo inaceptable están prohibidos.",
            law: "Reglamento (UE) 2024/1689 — Ley de IA"
          },
          {
            type: "mc",
            q: "¿Cuál de estos usos de IA está PROHIBIDO por la Ley de IA europea por ser de riesgo inaceptable?",
            options: [
              "La «puntuación social» de personas según su comportamiento",
              "Un filtro de correo spam",
              "Un videojuego con enemigos controlados por IA",
              "Un corrector ortográfico"
            ],
            explain: "Las prácticas como la puntuación social, que puede llevar a un trato discriminatorio, se consideran un riesgo inaceptable para los derechos fundamentales.",
            law: "Reglamento (UE) 2024/1689 — prácticas prohibidas"
          },
          {
            type: "mc",
            q: "¿Qué organismo aprobó en 2021 la primera recomendación mundial sobre la ética de la inteligencia artificial?",
            options: ["La UNESCO", "La FIFA", "La OPEP", "El IMPI"],
            explain: "La Recomendación sobre la Ética de la IA de la UNESCO (2021) promueve la protección de los derechos humanos, la transparencia, la equidad y la supervisión humana.",
            law: "UNESCO — Recomendación sobre la Ética de la IA (2021)"
          },
          {
            type: "mc",
            q: "Responsabilidad ambiental: ¿qué debe hacer la empresa con 200 computadoras viejas?",
            options: [
              "Borrar la información de forma segura y entregarlas a un gestor autorizado de residuos electrónicos",
              "Tirarlas a la basura común",
              "Quemarlas en un terreno",
              "Venderlas con los discos duros intactos"
            ],
            explain: "Los residuos electrónicos contienen metales contaminantes. En México se consideran residuos de manejo especial (LGPGIR). Borrar los datos también protege la privacidad.",
            law: "Ley General para la Prevención y Gestión Integral de los Residuos (LGPGIR)"
          },
          {
            type: "mc",
            q: "¿Qué norma internacional se usa para implementar un Sistema de Gestión de Seguridad de la Información (cumplimiento normativo)?",
            options: ["ISO/IEC 27001", "ISO 9660", "IEEE 802.11", "HTML5"],
            explain: "La ISO/IEC 27001 define cómo gestionar riesgos de seguridad de la información. ISO 26000 orienta la responsabilidad social e ISO 14001 la gestión ambiental.",
            law: "ISO/IEC 27001 — cumplimiento normativo"
          }
        ]
      },
      {
        id: "u3-boss", type: "boss", title: "Reto de la Unidad III", icon: "trophy"
      }
    ]
  },

  /* =====================================================================
   * UNIDAD IV — APLICACIONES DE LA ÉTICA Y LA LEGISLACIÓN EN LAS TIC
   * ===================================================================== */
  {
    id: "u4",
    number: "IV",
    title: "Aplicaciones de la ética y la legislación en las TIC",
    story: "¡Te ascienden! Ahora lideras el lanzamiento de una tienda en línea con IA. Todo lo aprendido se pone a prueba.",
    color: "#f59e0b",
    dark: "#d97706",
    icon: "brain-circuit",
    nodes: [
      {
        id: "u4-l1", type: "lesson", title: "Redes sociales e investigación en línea", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "Harás una encuesta en línea para tu proyecto de investigación. ¿Qué es lo más ético?",
            options: [
              "Informar el objetivo, pedir consentimiento y proteger el anonimato de los participantes",
              "Recolectar todos los datos posibles por si acaso",
              "Publicar las respuestas con nombre para dar transparencia",
              "No decir para qué es la encuesta"
            ],
            explain: "La ética en la investigación en línea exige consentimiento informado, recolectar solo lo necesario y proteger la identidad de los participantes.",
            law: "Ética y responsabilidad en la investigación en línea — Unidad IV"
          },
          {
            type: "mc",
            q: "Usas párrafos de un artículo en tu trabajo. ¿Cuándo es legal según la LFDA?",
            options: [
              "Cuando citas la fuente y no tomas tanto que sea una reproducción sustancial de la obra",
              "Siempre, porque está en internet",
              "Nunca, citar está prohibido",
              "Solo si pagas al autor"
            ],
            explain: "El Art. 148 de la LFDA permite citar textos sin autorización, citando siempre la fuente y sin que la cita sea una «reproducción simulada y sustancial» de la obra. Sin cita, es plagio.",
            law: "LFDA, Art. 148, fracción I"
          },
          {
            type: "mc",
            q: "Un empleado publica en sus redes una captura con información confidencial de un cliente «para presumir el proyecto». ¿Qué problema hay?",
            options: [
              "Viola la confidencialidad y la política de redes sociales de la empresa, y puede exponer información protegida",
              "Ninguno, son sus redes personales",
              "Solo es un problema si la publicación se vuelve viral",
              "Es libertad de expresión sin límites"
            ],
            explain: "Las empresas necesitan políticas de uso de redes sociales. La información confidencial de un negocio puede protegerse como secreto industrial bajo la LFPPI.",
            law: "Ética en redes sociales — LFPPI (secretos industriales)"
          },
          {
            type: "tf",
            q: "Si una imagen aparece en internet, se puede usar libremente en cualquier proyecto.",
            answer: false,
            explain: "Falso. Que algo sea accesible no significa que sea libre. La imagen tiene autor y derechos; revisa su licencia (p. ej., Creative Commons) o pide permiso.",
            law: "LFDA — derechos patrimoniales del autor"
          },
          {
            type: "mc",
            q: "Ves una publicación viral sin fuente que acusa a una persona de un delito. ¿Qué haces?",
            options: [
              "Verificar en fuentes confiables antes de compartir",
              "Compartirla rápido para avisar a todos",
              "Comentar insultos a la persona",
              "Cambiar algunos datos y volver a publicarla"
            ],
            explain: "Difundir información falsa puede dañar la reputación de alguien (vida privada y derechos de terceros, Art. 6º) y alimenta la desinformación.",
            law: "Ética en redes sociales — Art. 6º CPEUM"
          }
        ]
      },
      {
        id: "u4-l2", type: "lesson", title: "Licencias: copyright vs. copyleft", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "¿Qué es el copyleft?",
            options: [
              "Licencias que permiten usar, modificar y distribuir, pero exigen que las obras derivadas usen la misma licencia (p. ej., GPL)",
              "Renunciar a todos los derechos",
              "Prohibir copiar el software",
              "Un tipo de patente de software"
            ],
            explain: "El copyleft usa los derechos de autor para que el software siga siendo libre: si modificas y distribuyes código GPL, tu versión también debe ser GPL.",
            law: "Licenciamiento: copyleft (GPL)"
          },
          {
            type: "mc",
            q: "La licencia MIT se considera…",
            options: [
              "Permisiva: permite casi todo, siempre que se conserve el aviso de copyright y de la licencia",
              "Copyleft estricta como la GPL",
              "Privativa: prohíbe modificar",
              "Exclusiva para uso no comercial"
            ],
            explain: "La MIT permite usar el código incluso en software cerrado, siempre que se conserve el aviso de copyright y de la licencia. El código de este juego usa licencia MIT.",
            law: "Licenciamiento: licencias permisivas (MIT)"
          },
          {
            type: "mc",
            q: "Una imagen con licencia CC BY-NC permite usarla…",
            options: [
              "Dando crédito al autor y sin fines comerciales",
              "Para cualquier fin sin dar crédito",
              "Solo si la compras",
              "Únicamente en sitios del gobierno"
            ],
            explain: "En Creative Commons, BY = atribución, NC = no comercial, SA = compartir igual (copyleft) y ND = sin obras derivadas.",
            law: "Licencias Creative Commons"
          },
          {
            type: "mc",
            q: "El logotipo y el nombre comercial de tu app se protegen como…",
            options: ["Marca, ante el IMPI", "Patente, ante el INDAUTOR", "Derecho de autor del software", "Secreto industrial ante la Profeco"],
            explain: "Las marcas distinguen productos o servicios en el mercado. Se registran ante el IMPI conforme a la LFPPI, con vigencia de 10 años renovables.",
            law: "LFPPI — marcas"
          },
          {
            type: "tf",
            q: "En México, un programa de computación por sí mismo no se considera una invención patentable.",
            answer: true,
            explain: "Verdadero. La LFPPI excluye los programas de computación de lo que se considera invención; el software se protege principalmente con derechos de autor (LFDA).",
            law: "LFPPI — materia no considerada invención; LFDA, Art. 102"
          },
          {
            type: "mc",
            q: "Compras una licencia de un programa. Según la LFDA, el usuario legítimo puede…",
            options: [
              "Hacer las copias que permita la licencia, o una copia de respaldo",
              "Revender copias ilimitadas",
              "Quitarle la protección y compartirlo",
              "Registrarlo a su nombre"
            ],
            explain: "El Art. 105 de la LFDA permite al usuario legítimo hacer las copias que autorice la licencia, o una sola copia si es indispensable para usar el programa o para respaldo.",
            law: "LFDA, Art. 105"
          }
        ]
      },
      {
        id: "u4-case", type: "case", title: "Caso: Lanzamiento de NexoShop", icon: "split",
        intro: "Lideras el lanzamiento de NexoShop, una tienda en línea con recomendaciones por IA. Faltan dos semanas.",
        steps: [
          {
            situation: "Marketing quiere una casilla premarcada de «suscripción premium» con cobro mensual y que el costo de envío aparezca hasta el último paso.",
            options: [
              { text: "Aceptar: así suben las ventas.", effect: -20, grade: "bad",
                consequence: "Son patrones oscuros. Ocultar costos y forzar suscripciones son prácticas engañosas: Profeco puede sancionar a la empresa y los clientes la abandonan." },
              { text: "Mostrar el precio total desde el inicio y dejar la casilla desmarcada.", effect: 25, grade: "good",
                consequence: "Transparencia total. La LFPC obliga al proveedor en línea a informar términos, condiciones, costos y cargos adicionales antes de la compra." },
              { text: "Dejarlo, pero explicar el cobro en letra pequeña.", effect: 0, grade: "meh",
                consequence: "Técnicamente se informa, pero de forma poco clara. La ética exige que el usuario realmente entienda lo que acepta." }
            ],
            law: "Ley Federal de Protección al Consumidor, Art. 76 bis"
          },
          {
            situation: "El modelo de IA que aprueba compras a meses sin intereses rechaza mucho más a clientes de ciertas colonias populares.",
            options: [
              { text: "Lanzarlo así: «el algoritmo es objetivo».", effect: -25, grade: "bad",
                consequence: "Los algoritmos aprenden los sesgos de sus datos. Discriminar por origen o condición social atenta contra el Art. 1º constitucional." },
              { text: "Auditar el modelo y sus datos, corregir el sesgo, documentarlo y agregar revisión humana.", effect: 25, grade: "good",
                consequence: "Mitigaste el sesgo algorítmico. Supervisión humana, transparencia y equidad son principios centrales de la ética de la IA." },
              { text: "Solo borrar la columna «colonia» y listo.", effect: 5, grade: "meh",
                consequence: "Variables como el código postal funcionan como «proxy» y el sesgo continúa. Se necesita una auditoría real." }
            ],
            law: "Art. 1º CPEUM (no discriminación) — Ética de la IA: sesgos algorítmicos"
          },
          {
            situation: "Necesitan fotos para los productos y la página. Alguien propone descargarlas de Google Imágenes.",
            options: [
              { text: "Descargarlas y usarlas; nadie se va a dar cuenta.", effect: -20, grade: "bad",
                consequence: "Usar obras sin autorización viola derechos de autor. Un fotógrafo reclama y la empresa paga una indemnización." },
              { text: "Usar bancos con licencia libre (CC0 o CC BY) dando atribución, o tomar fotos propias.", effect: 25, grade: "good",
                consequence: "Respetas la propiedad intelectual y tienes un registro de licencias. ¡Igual que este juego en su sección de créditos!" },
              { text: "Usarlas y poner «imágenes de internet» como crédito.", effect: -10, grade: "bad",
                consequence: "Eso no es una atribución válida ni una licencia. Sigues sin tener permiso del autor." }
            ],
            law: "LFDA — derechos patrimoniales; licencias Creative Commons"
          }
        ]
      },
      {
        id: "u4-chest", type: "chest", title: "Cofre del conocimiento", icon: "gift",
        fact: "Este juego combina dos licencias: el CÓDIGO es MIT (permisiva) y el CONTENIDO es CC BY-SA 4.0 (copyleft: si lo adaptas, compártelo con la misma licencia). Revísalo en «Acerca de».",
        xp: 20
      },
      {
        id: "u4-l3", type: "lesson", title: "Comercio electrónico e IA", icon: "book-open",
        questions: [
          {
            type: "mc",
            q: "¿Qué ley protege a los consumidores en las compras por internet y qué autoridad la aplica?",
            options: [
              "Ley Federal de Protección al Consumidor (Cap. VIII Bis), aplicada por la Profeco",
              "LFDA, aplicada por el INDAUTOR",
              "LFPPI, aplicada por el IMPI",
              "Código Penal Federal, aplicado por la Profeco"
            ],
            explain: "El Capítulo VIII Bis de la LFPC regula los derechos de los consumidores en transacciones por medios electrónicos. El Código de Comercio regula además el comercio electrónico y la firma electrónica.",
            law: "LFPC, Cap. VIII Bis (Art. 76 bis)"
          },
          {
            type: "mc",
            q: "Según el Art. 76 bis de la LFPC, antes de la compra el proveedor en línea debe…",
            options: [
              "Dar su domicilio físico y medios de contacto, e informar costos, cargos adicionales y formas de pago",
              "Pedir la contraseña del correo del cliente",
              "Ocultar los costos de envío hasta el final",
              "Enviar publicidad aunque el cliente no quiera"
            ],
            explain: "El proveedor también debe mantener la confidencialidad de la información del consumidor, evitar prácticas engañosas y respetar su decisión de no recibir publicidad.",
            law: "LFPC, Art. 76 bis"
          },
          {
            type: "mc",
            q: "¿Qué es un sesgo algorítmico?",
            options: [
              "Errores sistemáticos que producen resultados injustos para ciertos grupos, a menudo por datos de entrenamiento no representativos",
              "Un error de sintaxis en el código",
              "Que un algoritmo sea muy lento",
              "Una técnica para comprimir datos"
            ],
            explain: "Si los datos históricos reflejan discriminación, el modelo la aprende y la repite a gran escala.",
            law: "IA y ética: sesgos algorítmicos — Unidad IV"
          },
          {
            type: "mc",
            q: "Un sistema de IA para contratar personal penaliza los CV de mujeres porque aprendió de contrataciones pasadas. Esto es…",
            options: [
              "Discriminación algorítmica, contraria al Art. 1º constitucional",
              "Una decisión objetiva porque la tomó una máquina",
              "Legal si la empresa es privada",
              "Un problema solo de rendimiento"
            ],
            explain: "El Art. 1º de la Constitución prohíbe toda discriminación motivada, entre otras causas, por género. La responsabilidad es de quien diseña y usa el sistema, no de «la máquina».",
            law: "Art. 1º CPEUM — IA y discriminación"
          },
          {
            type: "mc",
            q: "Un compañero pega la base de clientes en un chatbot de IA público para que la «resuma». ¿Cuál es el problema?",
            options: [
              "Está entregando datos personales a un tercero sin base legal ni consentimiento",
              "Ninguno, la IA es privada por defecto",
              "Solo que el resumen puede tener errores",
              "Que el chatbot es gratuito"
            ],
            explain: "Usa solo herramientas autorizadas por la empresa y anonimiza los datos. Compartir datos personales sin control puede violar la LFPDPPP y las políticas internas.",
            law: "IA y privacidad — LFPDPPP"
          }
        ]
      },
      {
        id: "u4-boss", type: "boss", title: "Reto final", icon: "trophy"
      }
    ]
  }
];

/* ===== Códice legal: biblioteca de referencia dentro del juego ===== */
const CODEX = [
  {
    group: "Constitución Política de los Estados Unidos Mexicanos (CPEUM)",
    icon: "landmark",
    items: [
      { ref: "Art. 1º", text: "Prohíbe toda discriminación motivada por origen étnico, género, edad, discapacidad, condición social, religión, preferencias sexuales o cualquier otra que atente contra la dignidad humana." },
      { ref: "Art. 6º", text: "Libertad de expresión y derecho a la información. Sus límites son el ataque a la moral, la vida privada o los derechos de terceros, provocar un delito o perturbar el orden público. Garantiza el acceso a las TIC, incluido internet de banda ancha." },
      { ref: "Art. 7º", text: "Es inviolable la libertad de difundir opiniones, información e ideas a través de cualquier medio." },
      { ref: "Art. 8º", text: "Derecho de petición: por escrito, de manera pacífica y respetuosa. La autoridad debe responder por escrito en breve término." },
      { ref: "Art. 16", text: "Derecho a la protección de datos personales y derechos ARCO (Acceso, Rectificación, Cancelación y Oposición). Inviolabilidad de las comunicaciones privadas." },
      { ref: "Art. 28", text: "Los privilegios temporales a autores e inventores sobre sus obras e inventos no constituyen monopolios." }
    ]
  },
  {
    group: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)",
    icon: "shield-check",
    items: [
      { ref: "General", text: "Nueva ley publicada en el DOF el 20 de marzo de 2025; sustituyó a la de 2010. Regula el tratamiento de datos personales por particulares (empresas y personas)." },
      { ref: "Aviso de privacidad", text: "El responsable debe informar qué datos recaba, para qué finalidades y cómo ejercer los derechos ARCO." },
      { ref: "Datos sensibles", text: "Salud, origen étnico, creencias, opiniones políticas, preferencia sexual, entre otros. Requieren consentimiento expreso." },
      { ref: "Seguridad", text: "El responsable debe aplicar medidas de seguridad e informar a los titulares sobre las vulneraciones que afecten sus derechos." }
    ]
  },
  {
    group: "Ley Federal del Derecho de Autor (LFDA) — autoridad: INDAUTOR",
    icon: "copyright",
    items: [
      { ref: "Art. 5", text: "La protección existe desde que la obra se fija en un soporte material; el registro no es requisito." },
      { ref: "Art. 13", text: "Ramas de obras protegidas, incluidos los programas de cómputo." },
      { ref: "Arts. 18-19", text: "Derechos morales: perpetuos, inalienables, imprescriptibles e irrenunciables." },
      { ref: "Art. 29", text: "Derechos patrimoniales: duran toda la vida del autor y 100 años después de su muerte." },
      { ref: "Art. 102", text: "Los programas de computación se protegen como obras literarias." },
      { ref: "Art. 103", text: "Salvo pacto en contrario, los derechos patrimoniales del software creado por empleados corresponden al empleador." },
      { ref: "Art. 105", text: "El usuario legítimo puede hacer las copias que autorice la licencia, o una de respaldo." },
      { ref: "Art. 106", text: "El titular autoriza o prohíbe la reproducción, modificación, distribución, descompilación e ingeniería inversa." },
      { ref: "Art. 148", text: "Uso libre de citas, siempre que se cite la fuente y no sea una reproducción sustancial." }
    ]
  },
  {
    group: "Ley Federal de Protección a la Propiedad Industrial (LFPPI) — autoridad: IMPI",
    icon: "badge-check",
    items: [
      { ref: "Patentes", text: "Protegen invenciones nuevas, con actividad inventiva y aplicación industrial. Vigencia de 20 años improrrogables. Los programas de computación no se consideran invenciones." },
      { ref: "Marcas", text: "Distinguen productos o servicios (nombre, logotipo). Vigencia de 10 años renovables." },
      { ref: "Secretos industriales", text: "Información confidencial con valor competitivo que la empresa protege con medidas de confidencialidad." }
    ]
  },
  {
    group: "Código Penal Federal (CPF) — delitos informáticos",
    icon: "gavel",
    items: [
      { ref: "Arts. 211 bis 1 a 211 bis 7", text: "Acceso ilícito a sistemas y equipos de informática: conocer, copiar, modificar, destruir o provocar la pérdida de información sin autorización. Las penas aumentan en sistemas del Estado y del sistema financiero." },
      { ref: "Art. 199 septies", text: "Contactar a menores por medios electrónicos para requerirles imágenes sexuales o un encuentro sexual (grooming)." },
      { ref: "Art. 199 octies", text: "Violación a la intimidad sexual («Ley Olimpia»): difundir contenido íntimo sin consentimiento." },
      { ref: "Art. 386", text: "Fraude: engañar o aprovecharse del error de alguien para obtener una cosa o un lucro indebido." },
      { ref: "Art. 390", text: "Extorsión: obligar a alguien a dar, hacer o tolerar algo para obtener un lucro." },
      { ref: "Art. 424 bis", text: "Piratería con fines de lucro y fabricación de dispositivos para desactivar las protecciones de un programa." }
    ]
  },
  {
    group: "Comercio electrónico y consumidor",
    icon: "shopping-cart",
    items: [
      { ref: "LFPC, Cap. VIII Bis (Art. 76 bis)", text: "Derechos del consumidor en transacciones electrónicas: confidencialidad, información clara de costos, domicilio del proveedor y no recibir publicidad no deseada. Autoridad: Profeco." },
      { ref: "Código de Comercio (Título II, Libro 2º)", text: "Regula el comercio electrónico, los mensajes de datos y la firma electrónica." }
    ]
  },
  {
    group: "Marcos internacionales, IA y responsabilidad",
    icon: "globe",
    items: [
      { ref: "Convenio de Budapest (2001)", text: "Primer tratado internacional sobre ciberdelincuencia (Consejo de Europa)." },
      { ref: "Reglamento (UE) 2024/1689", text: "Ley de IA de la Unión Europea: clasifica los sistemas por riesgo y prohíbe prácticas como la puntuación social." },
      { ref: "Reglamento (UE) 2016/679 (RGPD)", text: "Reglamento europeo de protección de datos; referente mundial en privacidad." },
      { ref: "UNESCO (2021)", text: "Recomendación sobre la Ética de la Inteligencia Artificial." },
      { ref: "ACM/IEEE-CS", text: "Código de Ética y Práctica Profesional de la Ingeniería de Software (8 principios)." },
      { ref: "ISO/IEC 27001 · ISO 26000 · ISO 14001", text: "Seguridad de la información, responsabilidad social y gestión ambiental." },
      { ref: "LGPGIR", text: "Ley General para la Prevención y Gestión Integral de los Residuos: manejo de los residuos electrónicos." }
    ]
  }
];
