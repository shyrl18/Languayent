/* =========================================================================
   DATA: 12-WEEK PLAN, DAILY MICRO-SESSIONS, LESSONS, EXERCISES, TOEFL & MORE
   ========================================================================= */
const STORAGE_KEY = 'lingoflow_pro_v3_state';

const DAILY_MOMENTS = [
  { id: 'm1', label: 'Mañana', time: '5 min', title: '5 palabras + 1 tip', icon: '🌅', tab: 'inmersion', desc: 'Aprende palabras en el Diccionario o completa 1 tip.' },
  { id: 'm2', label: 'Mediodía', time: '10 min', title: '1 lección + excepciones', icon: '☀️', tab: 'ruta', desc: 'Revisa Afirmativa, Negativa, Pregunta y trampas TOEFL.' },
  { id: 'm3', label: 'Tarde', time: '10 min', title: '5 ejercicios + minijuego', icon: '🌤️', tab: 'practica', desc: 'Resuelve ejercicios con auto-check o juega 30s.' },
  { id: 'm4', label: 'Noche', time: '5 min', title: 'Reading o Speaking', icon: '🌙', tab: 'toefl', desc: 'Lee 1 pasaje académico o haz 1 tarea de Speaking.' }
];

const PLAN_WEEKS = [
  { id: 'w1', month: 'Mes 1', label: 'Sem 1', focus: 'Presente Simple & Continuo + Rutinas y hábitos' },
  { id: 'w2', month: 'Mes 1', label: 'Sem 2', focus: 'Pasado Simple & Continuo + Verbos irregulares' },
  { id: 'w3', month: 'Mes 1', label: 'Sem 3', focus: 'Presente Perfecto vs Pasado Simple (since/for/yet)' },
  { id: 'w4', month: 'Mes 1', label: 'Sem 4', focus: 'Futuro (will, going to, Present Continuous) + Repaso' },
  { id: 'w5', month: 'Mes 2', label: 'Sem 5', focus: 'Modales (can, could, must, should, might, ought to)' },
  { id: 'w6', month: 'Mes 2', label: 'Sem 6', focus: 'Condicionales 0, 1, 2 y 3 + estructuras con if' },
  { id: 'w7', month: 'Mes 2', label: 'Sem 7', focus: 'Voz Pasiva en todos los tiempos + participios' },
  { id: 'w8', month: 'Mes 2', label: 'Sem 8', focus: 'Discurso Indirecto (Reported Speech) + cambios de tiempo' },
  { id: 'w9', month: 'Mes 3', label: 'Sem 9', focus: 'Phrasal Verbs académicos y expresiones idiomáticas' },
  { id: 'w10', month: 'Mes 3', label: 'Sem 10', focus: 'Subjuntivo, Inversión enfática (Never have I...)' },
  { id: 'w11', month: 'Mes 3', label: 'Sem 11', focus: 'Reading Comprehension intensivo + Speaking cronometrado' },
  { id: 'w12', month: 'Mes 3', label: 'Sem 12', focus: 'Simulacro TOEFL ITP completo + revisión de errores' }
];

const LESSONS = [
  {
    id: 'pres_simple', week: 'w1', level: 'A1-A2', title: 'Presente Simple',
    summary: 'Hábitos, verdades generales, hechos científicos y horarios fijos.',
    aff: 'Sujeto + verbo base (+ s/es en he/she/it). Ej: She studies software every night.',
    neg: 'Sujeto + do/does not + verbo base. Ej: He does not (doesn\'t) drink coffee.',
    yesno: 'Do/Does + sujeto + verbo base? Ej: Do you practice daily?',
    wh: 'Wh- + do/does + sujeto + verbo base? Ej: Where does she live?',
    uses: ['Rutinas y frecuencia (always, usually, rarely).', 'Hechos científicos (Water boils at 100°C).', 'Horarios de transporte o clases (The exam starts at 8 AM).'],
    exceptions: ['Stative verbs (know, believe, own, seem) casi nunca se usan en -ing.', 'Con does/doesn\'t el verbo principal pierde la -s final (Does she work?, NO Does she works?).'],
    vocab: [
      { w: 'schedule', t: 'horario', ex: 'My schedule is tight this month.' },
      { w: 'always', t: 'siempre', ex: 'She always reviews her notes.' },
      { w: 'boil', t: 'hervir', ex: 'Water boils at 100 degrees Celsius.' }
    ]
  },
  {
    id: 'pres_cont', week: 'w1', level: 'A1-A2', title: 'Presente Continuo',
    summary: 'Acciones que ocurren ahora mismo, situaciones temporales o planes cercanos.',
    aff: 'Sujeto + am/is/are + verbo-ing. Ej: I am building a study app right now.',
    neg: 'Sujeto + am/is/are + not + verbo-ing. Ej: They aren\'t watching TV.',
    yesno: 'Am/Is/Are + sujeto + verbo-ing? Ej: Is she preparing for TOEFL?',
    wh: 'Wh- + am/is/are + sujeto + verbo-ing? Ej: What are you reading?',
    uses: ['Acciones en progreso en este momento (now, at the moment).', 'Tendencias temporales (These days, AI is growing fast).', 'Planes ya confirmados en el futuro cercano.'],
    exceptions: ['No dupliques consonante si la sílaba no es tónica (open -> opening, NO openning).', 'Verbos terminados en -ie cambian a -ying (lie -> lying, die -> dying).'],
    vocab: [
      { w: 'currently', t: 'actualmente', ex: 'I am currently improving my English.' },
      { w: 'trend', t: 'tendencia', ex: 'Remote work is a growing trend.' },
      { w: 'temporary', t: 'temporal', ex: 'This is a temporary solution.' }
    ]
  },
  {
    id: 'past_simple', week: 'w2', level: 'A2', title: 'Pasado Simple y Continuo',
    summary: 'Acciones terminadas en el pasado y acciones en progreso interrumpidas.',
    aff: 'Simple: S + V-ed/irregular. Ej: I wrote three essays. | Cont: S + was/were + V-ing.',
    neg: 'Simple: S + did not + V base. Ej: She didn\'t go. | Cont: S + wasn\'t/weren\'t + V-ing.',
    yesno: 'Did + S + V base? / Was/Were + S + V-ing?',
    wh: 'Wh- + did + S + V base? Ej: When did you start studying?',
    uses: ['Pasado Simple para eventos puntuales con tiempo definido (yesterday, in 2024).', 'Pasado Continuo + when + Pasado Simple para interrupciones.'],
    exceptions: ['En preguntas con Did, jamás uses el verbo en pasado (Did you see?, NO Did you saw?).', 'While suele introducir Pasado Continuo; when suele introducir Pasado Simple.'],
    vocab: [
      { w: 'interrupt', t: 'interrumpir', ex: 'The phone rang while I was reading.' },
      { w: 'yesterday', t: 'ayer', ex: 'Yesterday I completed two lessons.' },
      { w: 'eventually', t: 'finalmente', ex: 'She eventually passed the exam.' }
    ]
  },
  {
    id: 'pres_perf', week: 'w3', level: 'B1', title: 'Presente Perfecto',
    summary: 'Experiencias de vida, acciones pasadas con resultado presente o que siguen activas.',
    aff: 'Sujeto + have/has + participio (V3). Ej: We have learned 40 words.',
    neg: 'Sujeto + haven\'t/hasn\'t + V3. Ej: He hasn\'t finished the mock exam yet.',
    yesno: 'Have/Has + sujeto + V3? Ej: Have you ever visited Lima?',
    wh: 'Wh- + have/has + sujeto + V3? Ej: How long have you studied English?',
    uses: ['Experiencias sin fecha exacta (ever, never, before).', 'Acciones con for (duración) y since (punto de inicio).', 'Noticias recientes (just, already, yet).'],
    exceptions: ['Trampa TOEFL: nunca mezcles Present Perfect con fechas pasadas exactas (yesterday, last year, in 2020). Usa Past Simple.', 'Yet va al final en negativas y preguntas; already va en afirmativas.'],
    vocab: [
      { w: 'already', t: 'ya', ex: 'I have already done my homework.' },
      { w: 'since', t: 'desde', ex: 'She has lived here since 2022.' },
      { w: 'experience', t: 'experiencia', ex: 'He has extensive experience.' }
    ]
  },
  {
    id: 'future', week: 'w4', level: 'B1', title: 'Futuro (Will / Going to)',
    summary: 'Decisiones espontáneas, predicciones, promesas y planes previos.',
    aff: 'Will: S + will + V base. | Going to: S + am/is/are going to + V base.',
    neg: 'S + won\'t + V base. | S + am/is/are not going to + V base.',
    yesno: 'Will + S + V base? | Am/Is/Are + S + going to + V base?',
    wh: 'Wh- + will + S + V base? Ej: What will happen next?',
    uses: ['Will: decisiones en el momento, promesas, predicciones sin evidencia.', 'Going to: planes decididos antes de hablar o predicciones con evidencia visible.'],
    exceptions: ['En cláusulas de tiempo (when, as soon as, before, after) NO se usa will; usa Present Simple (When she arrives, we will start).'],
    vocab: [
      { w: 'predict', t: 'predecir', ex: 'Experts predict major changes.' },
      { w: 'definitely', t: 'definitivamente', ex: 'I will definitely reach C1.' },
      { w: 'arrange', t: 'organizar', ex: 'We arranged a study group.' }
    ]
  },
  {
    id: 'modals', week: 'w5', level: 'B1-B2', title: 'Verbos Modales',
    summary: 'Obligación, consejo, probabilidad, habilidad y permiso.',
    aff: 'Sujeto + modal (can/could/must/should/might) + V base.',
    neg: 'Sujeto + modal + not + V base. Ej: You must not cheat.',
    yesno: 'Modal + sujeto + V base? Ej: Could you repeat that?',
    wh: 'Wh- + modal + sujeto + V base? Ej: Should I take the exam now?',
    uses: ['Must: obligación fuerte o deducción lógica.', 'Should / Ought to: consejo.', 'Might / May: posibilidad.'],
    exceptions: ['Los modales NO llevan -s en tercera persona (He can, NO He cans) ni van seguidos de "to" (excepto ought to / have to).', 'Must not = prohibición; don\'t have to = no es necesario.'],
    vocab: [
      { w: 'mandatory', t: 'obligatorio', ex: 'Attendance is mandatory.' },
      { w: 'likely', t: 'probable', ex: 'It is likely to rain tonight.' },
      { w: 'permission', t: 'permiso', ex: 'May I enter the room?' }
    ]
  },
  {
    id: 'conditionals', week: 'w6', level: 'B2', title: 'Condicionales 0, 1, 2 y 3',
    summary: 'Causas y efectos reales, probables, hipotéticos y pasados imposibles.',
    aff: '0: If + Pres, Pres | 1: If + Pres, will | 2: If + Past, would | 3: If + had V3, would have V3.',
    neg: 'If + don\'t/didn\'t/hadn\'t..., won\'t/wouldn\'t/wouldn\'t have...',
    yesno: 'Would + S + V base + if + S + Past? Ej: Would you travel if you had time?',
    wh: 'What would you have done if you had failed?',
    uses: ['Tipo 0: hechos generales. Tipo 1: planes reales.', 'Tipo 2: imaginación presente. Tipo 3: arrepentimientos del pasado.'],
    exceptions: ['Nunca pongas "will" o "would" dentro de la cláusula con "if" en condicionales estándar.', 'En Tipo 2 formal usa "were" para todos los sujetos (If I were you...).'],
    vocab: [
      { w: 'hypothetical', t: 'hipotético', ex: 'That is a hypothetical scenario.' },
      { w: 'consequence', t: 'consecuencia', ex: 'Every action has a consequence.' },
      { w: 'unless', t: 'a menos que', ex: 'You won\'t pass unless you practice.' }
    ]
  },
  {
    id: 'passive', week: 'w7', level: 'B2', title: 'Voz Pasiva',
    summary: 'Enfatiza la acción o el objeto en lugar de quien la realiza (muy común en TOEFL).',
    aff: 'Sujeto paciente + be (en el tiempo adecuado) + participio (V3) [+ by agente].',
    neg: 'Sujeto + be + not + V3. Ej: The data was not analyzed yet.',
    yesno: 'Be + sujeto + V3? Ej: Was this theory proposed in 1990?',
    wh: 'When was the university founded?',
    uses: ['Textos académicos, científicos y noticias.', 'Cuando el agente es desconocido o irrelevante.'],
    exceptions: ['Solo los verbos transitivos (que tienen objeto) pueden ir en voz pasiva. Verbos como happen, arrive, die, occur nunca son pasivos (The accident happened, NO was happened).'],
    vocab: [
      { w: 'conduct', t: 'realizar', ex: 'The study was conducted in Peru.' },
      { w: 'discover', t: 'descubrir', ex: 'New fossils were discovered.' },
      { w: 'publish', t: 'publicar', ex: 'The article will be published soon.' }
    ]
  },
  {
    id: 'reported', week: 'w8', level: 'B2-C1', title: 'Discurso Indirecto',
    summary: 'Reporta lo que otra persona dijo haciendo "backshift" de tiempos verbales.',
    aff: 'She said (that) + tiempo atrás. Ej: "I am ready" → She said she was ready.',
    neg: 'He told me he hadn\'t seen the email.',
    yesno: 'He asked if/whether I liked reading.',
    wh: 'She asked where I lived (orden afirmativo, SIN auxiliar do/did).',
    uses: ['Resumir entrevistas, noticias o conversaciones.', 'Reportar preguntas con if/whether.'],
    exceptions: ['En preguntas indirectas el orden es sujeto + verbo (She asked where he works, NO where does he work).', 'Usa "tell" con objeto personal (told ME); usa "say" sin objeto (said that...).'],
    vocab: [
      { w: 'whether', t: 'si (alternativa)', ex: 'He asked whether I agreed.' },
      { w: 'claim', t: 'afirmar', ex: 'The author claims that data is key.' },
      { w: 'state', t: 'declarar', ex: 'She stated her main point clearly.' }
    ]
  },
  {
    id: 'phrasals', week: 'w9', level: 'C1', title: 'Phrasal Verbs Clave',
    summary: 'Verbos compuestos cuyo significado cambia según la preposición o adverbio.',
    aff: 'Carry out (realizar), put off (posponer), figure out (resolver), give up (rendirse).',
    neg: 'Don\'t put off your review until the last week.',
    yesno: 'Did you figure out the answer?',
    wh: 'Why did they call off the meeting?',
    uses: ['Naturalidad en Speaking y comprensión en Reading/Listening.', 'Sustituyen verbos formales en conversaciones.'],
    exceptions: ['Si el phrasal verb es separable y el objeto es pronombre (it/them), el pronombre DEBE ir en medio (turn it off, NO turn off it).'],
    vocab: [
      { w: 'carry out', t: 'llevar a cabo', ex: 'They carried out an experiment.' },
      { w: 'put off', t: 'posponer', ex: 'Never put off your daily practice.' },
      { w: 'come across', t: 'encontrarse con', ex: 'I came across a great idiom.' }
    ]
  },
  {
    id: 'subjunctive', week: 'w10', level: 'C1-C2', title: 'Subjuntivo e Inversión',
    summary: 'Estructuras formales de nivel C1-C2 altamente evaluadas en TOEFL ITP.',
    aff: 'Subjuntivo: It is essential that he BE on time. | Inversión: Never have I seen such precision.',
    neg: 'The professor insisted that she NOT miss the lecture.',
    yesno: 'Had I known, I would have prepared better.',
    wh: 'Rarely does a student master this in one day.',
    uses: ['Subjuntivo tras insist, demand, recommend, suggest, essential, vital.', 'Inversión tras Never, Rarely, Seldom, Not only al inicio de la oración.'],
    exceptions: ['En subjuntivo formal el verbo va en forma base para TODOS los sujetos (suggest that he GO, NO goes; demand that she BE, NO is).'],
    vocab: [
      { w: 'essential', t: 'esencial', ex: 'It is essential that you rest.' },
      { w: 'rarely', t: 'raramente', ex: 'Rarely do we see such results.' },
      { w: 'insist', t: 'insistir', ex: 'She insisted that he stay.' }
    ]
  }
];

const EXERCISES = [
  { id: 'e1', topic: 'Presente', level: 'A1', q: 'She _____ to university by bus every morning.', opts: ['go', 'goes', 'is going', 'going'], ans: 1, exp: 'Con he/she/it en Presente Simple de rutina se agrega -es: goes.' },
  { id: 'e2', topic: 'Presente', level: 'A2', q: 'Does your brother _____ English at night?', opts: ['studies', 'study', 'studying', 'studied'], ans: 1, exp: 'Con el auxiliar Does, el verbo principal vuelve a su forma base: study.' },
  { id: 'e3', topic: 'Presente', level: 'A2', q: 'Look! It _____ heavily outside right now.', opts: ['rains', 'rained', 'is raining', 'rain'], ans: 2, exp: '"Right now" indica acción en progreso: Presente Continuo.' },
  { id: 'e4', topic: 'Presente', level: 'B1', q: 'I _____ the answer to this problem.', opts: ['am knowing', 'know', 'knows', 'knowing'], ans: 1, exp: '"Know" es un stative verb y no se usa en continuo.' },
  { id: 'e5', topic: 'Pasado', level: 'A2', q: 'They _____ the museum last Sunday.', opts: ['visited', 'visit', 'have visited', 'were visit'], ans: 0, exp: '"Last Sunday" es fecha exacta en el pasado → Past Simple.' },
  { id: 'e6', topic: 'Pasado', level: 'A2', q: 'Did you _____ the movie yesterday?', opts: ['saw', 'seen', 'see', 'seeing'], ans: 2, exp: 'Después de Did el verbo va en forma base: see.' },
  { id: 'e7', topic: 'Pasado', level: 'B1', q: 'While I _____ dinner, the phone rang.', opts: ['cooked', 'was cooking', 'cook', 'am cooking'], ans: 1, exp: 'While introduce la acción en progreso en pasado: was cooking.' },
  { id: 'e8', topic: 'Perfecto', level: 'B1', q: 'She has lived in Lima _____ 2019.', opts: ['for', 'since', 'ago', 'during'], ans: 1, exp: '"Since" se usa con un punto de inicio exacto (2019).' },
  { id: 'e9', topic: 'Perfecto', level: 'B1', q: 'Have you finished your TOEFL essay _____?', opts: ['already', 'yet', 'still', 'just'], ans: 1, exp: 'En preguntas al final de la oración se usa "yet".' },
  { id: 'e10', topic: 'Perfecto', level: 'B2', q: 'We _____ three mock exams so far this month.', opts: ['took', 'take', 'have taken', 'are taking'], ans: 2, exp: '"So far" (hasta ahora) conecta pasado y presente → Present Perfect.' },
  { id: 'e11', topic: 'Futuro', level: 'B1', q: 'When she _____ home, we will start the call.', opts: ['will arrive', 'arrives', 'arrived', 'is arriving'], ans: 1, exp: 'En cláusulas de tiempo con "when" no se usa will; se usa Present Simple.' },
  { id: 'e12', topic: 'Futuro', level: 'B1', q: 'Look at those dark clouds! It _____ rain.', opts: ['will', 'is going to', 'shall', 'goes to'], ans: 1, exp: 'Predicción con evidencia visible → going to.' },
  { id: 'e13', topic: 'Modales', level: 'B1', q: 'You _____ pay for the PDF; it is completely free.', opts: ['must not', 'don\'t have to', 'cannot', 'shouldn\'t'], ans: 1, exp: '"Don\'t have to" expresa ausencia de obligación.' },
  { id: 'e14', topic: 'Modales', level: 'B2', q: 'He _____ speak three languages fluently.', opts: ['cans', 'can', 'is can', 'can to'], ans: 1, exp: 'Los modales no llevan -s ni to.' },
  { id: 'e15', topic: 'Condicionales', level: 'B2', q: 'If I _____ you, I would practice Speaking daily.', opts: ['am', 'was', 'were', 'had been'], ans: 2, exp: 'En Condicional Tipo 2 formal se usa "were" para todos los sujetos.' },
  { id: 'e16', topic: 'Condicionales', level: 'B2', q: 'If she had studied earlier, she _____ the exam.', opts: ['would pass', 'would have passed', 'passed', 'will pass'], ans: 1, exp: 'Tercer condicional: If + had + V3 → would have + V3.' },
  { id: 'e17', topic: 'Pasiva', level: 'B2', q: 'The research paper _____ by three experts yesterday.', opts: ['reviewed', 'was reviewed', 'is reviewed', 'has reviewed'], ans: 1, exp: 'Voz pasiva en pasado simple: was/were + participio.' },
  { id: 'e18', topic: 'Pasiva', level: 'B2', q: 'The accident _____ near the main avenue.', opts: ['was happened', 'happened', 'is happened', 'has been happened'], ans: 1, exp: '"Happen" es intransitivo y nunca lleva voz pasiva.' },
  { id: 'e19', topic: 'TOEFL', level: 'C1', q: 'The professor asked me where _____.', opts: ['do I live', 'did I live', 'I lived', 'live I'], ans: 2, exp: 'Pregunta indirecta: orden afirmativo (sujeto + verbo).' },
  { id: 'e20', topic: 'TOEFL', level: 'C1', q: 'It is essential that every student _____ on time.', opts: ['arrives', 'arrive', 'arrived', 'arriving'], ans: 1, exp: 'Subjuntivo formal: tras "It is essential that" va el verbo en forma base.' },
  { id: 'e21', topic: 'TOEFL', level: 'C2', q: 'Never _____ such a detailed analysis before.', opts: ['I have seen', 'have I seen', 'I saw', 'did I saw'], ans: 1, exp: 'Inversión enfática: al iniciar con "Never", se invierte auxiliar + sujeto.' },
  { id: 'e22', topic: 'TOEFL', level: 'C1', q: 'Please turn _____ before leaving the room.', opts: ['off it', 'it off', 'off them', 'it'], ans: 1, exp: 'Con phrasal verbs separables, el pronombre "it" va entre el verbo y la partícula.' },
  { id: 'e23', topic: 'TOEFL', level: 'C1', q: 'Not only _____ hard, but she also helps others.', opts: ['she studies', 'does she study', 'she studied', 'studies she'], ans: 1, exp: '"Not only" al principio exige inversión con auxiliar.' },
  { id: 'e24', topic: 'TOEFL', level: 'B2', q: 'The committee _____ its final decision tomorrow.', opts: ['will announce', 'announce', 'announcing', 'have announced'], ans: 0, exp: '"Tomorrow" requiere futuro simple: will announce.' }
];

const TOEFL_BANK = [
  { id: 't1', sec: 'Structure', q: '_____ in the Pacific Ocean, the Galapagos Islands are famous for their biodiversity.', opts: ['Locating', 'Located', 'To locate', 'Locate'], ans: 1, exp: 'Cláusula participial pasiva: Located.' },
  { id: 't2', sec: 'Structure', q: 'Rarely _____ such rapid progress in a single semester.', opts: ['students make', 'do students make', 'make students', 'are students make'], ans: 1, exp: 'Inversión obligatoria tras adverbio negativo "Rarely".' },
  { id: 't3', sec: 'Structure', q: 'Neither the teacher nor the students _____ satisfied with the schedule.', opts: ['is', 'was', 'were', 'has been'], ans: 2, exp: 'Con neither...nor, el verbo concuerda con el sujeto más cercano (students).' },
  { id: 't4', sec: 'Written Expression', q: 'Identifica el error: "The data [A] collected by the team [B] show that water [C] are essential for [D] life."', opts: ['[A] collected', '[B] show', '[C] are', '[D] life'], ans: 2, exp: '"Water" es incontable y requiere verbo singular: is.' },
  { id: 't5', sec: 'Written Expression', q: 'Identifica el error: "She [A] suggested that he [B] studies harder [C] before taking [D] the final exam."', opts: ['[A] suggested', '[B] studies', '[C] before', '[D] the final exam'], ans: 1, exp: 'Tras "suggested that" se usa subjuntivo en forma base: study.' },
  { id: 't6', sec: 'Written Expression', q: 'Identifica el error: "Despite [A] of the heavy rain, the match [B] continued [C] without any [D] delay."', opts: ['[A] of', '[B] continued', '[C] without', '[D] delay'], ans: 0, exp: '"Despite" nunca lleva "of". (In spite of sí).' },
  { id: 't7', sec: 'Structure', q: 'By the time the conference ends, we _____ over twenty experts.', opts: ['will interview', 'will have interviewed', 'interviewed', 'are interviewing'], ans: 1, exp: 'Futuro perfecto con "By the time".' },
  { id: 't8', sec: 'Structure', q: 'The more you practice speaking aloud, _____ you will sound.', opts: ['the fluent', 'the more fluent', 'more fluently', 'fluent'], ans: 1, exp: 'Comparativo doble: The more..., the more...' },
  { id: 't9', sec: 'Reading', p: 'Bioluminescence is the production and emission of light by living organisms. It occurs widely in marine vertebrates and invertebrates, as well as in some fungi and microorganisms. In the deep ocean, where sunlight cannot penetrate, bioluminescence serves as a vital tool for communication, predation, and camouflage.', q: 'According to the passage, why is bioluminescence especially important in the deep ocean?', opts: ['It increases water temperature', 'Sunlight does not reach those depths', 'Only fungi live there', 'It prevents all predation'], ans: 1, exp: 'El texto indica que en el océano profundo la luz solar no puede penetrar.' },
  { id: 't10', sec: 'Reading', p: 'Bioluminescence is the production and emission of light by living organisms. It occurs widely in marine vertebrates and invertebrates, as well as in some fungi and microorganisms. In the deep ocean, where sunlight cannot penetrate, bioluminescence serves as a vital tool for communication, predation, and camouflage.', q: 'The word "vital" in the passage is closest in meaning to:', opts: ['optional', 'essential', 'harmful', 'temporary'], ans: 1, exp: '"Vital" significa esencial o indispensable.' },
  { id: 't11', sec: 'Reading', p: 'Urban green spaces, such as parks and community gardens, significantly reduce the "heat island" effect in densely populated cities. By absorbing solar radiation and releasing moisture through transpiration, trees can lower local air temperatures by several degrees while also improving residents\' mental well-being.', q: 'What is the main benefit of urban green spaces mentioned in the text?', opts: ['They replace public transportation', 'They lower city temperatures and improve well-being', 'They eliminate all noise pollution', 'They increase solar radiation'], ans: 1, exp: 'El pasaje destaca la reducción de temperatura y la mejora del bienestar mental.' },
  { id: 't12', sec: 'Reading', p: 'Urban green spaces, such as parks and community gardens, significantly reduce the "heat island" effect in densely populated cities. By absorbing solar radiation and releasing moisture through transpiration, trees can lower local air temperatures by several degrees while also improving residents\' mental well-being.', q: 'How do trees help cool down the air according to the passage?', opts: ['By reflecting light only', 'By absorbing radiation and releasing moisture', 'By stopping wind flow', 'By blocking rainfall'], ans: 1, exp: 'Se menciona explícitamente: absorbing solar radiation and releasing moisture.' }
];

const EXAM_SPEAKING_TASKS = [
  { id: 'sp1', level: 'B2-C1', title: 'Task 1: Estudio solo vs grupo', prompt: 'Some students prefer to study alone in a quiet place, while others prefer studying in a group. Which do you prefer and why? Give details and examples.', keywords: ['prefer', 'alone', 'group', 'focus', 'because', 'example', 'however', 'learn'] },
  { id: 'sp2', level: 'C1-C2', title: 'Task 2: Cursos online', prompt: 'Do you agree or disagree that online courses will eventually replace traditional university classrooms? Support your answer with clear reasons.', keywords: ['agree', 'disagree', 'online', 'flexible', 'interaction', 'therefore', 'future', 'skills'] }
];

const GAME_ERRORS = [
  { s: 'She don\'t like studying late at night.', fix: 'doesn\'t', opts: ['doesn\'t', 'no', 'isn\'t'] },
  { s: 'I have seen him yesterday at the library.', fix: 'saw', opts: ['saw', 'see', 'seen'] },
  { s: 'He can to play the guitar very well.', fix: 'can play', opts: ['can play', 'cans play', 'can playing'] },
  { s: 'The news are very encouraging today.', fix: 'is', opts: ['is', 'were', 'be'] },
  { s: 'Despite of the traffic, I arrived on time.', fix: 'Despite', opts: ['Despite', 'In despite', 'Although'] }
];

const GAME_VERBS = [
  { base: 'write', past: 'wrote', part: 'written', opts: ['wrote', 'writed', 'written'] },
  { base: 'go', past: 'went', part: 'gone', opts: ['goed', 'went', 'gone'] },
  { base: 'take', past: 'took', part: 'taken', opts: ['taked', 'took', 'taken'] },
  { base: 'begin', past: 'began', part: 'begun', opts: ['beginned', 'began', 'begun'] },
  { base: 'choose', past: 'chose', part: 'chosen', opts: ['choosed', 'chose', 'chosen'] }
];

const DICTIONARY = [
  { w: 'resilience', sec: 'Académico', t: 'resiliencia', ex: 'Resilience is essential for long-term learning.' },
  { w: 'hypothesis', sec: 'Académico', t: 'hipótesis', ex: 'The team tested a new hypothesis.' },
  { w: 'significant', sec: 'Académico', t: 'significativo', ex: 'There was a significant improvement.' },
  { w: 'subsequent', sec: 'Académico', t: 'posterior', ex: 'Subsequent experiments confirmed the result.' },
  { w: 'nevertheless', sec: 'Conectores', t: 'sin embargo', ex: 'It was difficult; nevertheless, I succeeded.' },
  { w: 'furthermore', sec: 'Conectores', t: 'además', ex: 'Furthermore, the study saves time.' },
  { w: 'therefore', sec: 'Conectores', t: 'por lo tanto', ex: 'He practiced daily; therefore, he passed.' },
  { w: 'although', sec: 'Conectores', t: 'aunque', ex: 'Although she was tired, she kept reading.' },
  { w: 'carry out', sec: 'Phrasal Verbs', t: 'realizar', ex: 'They will carry out a survey.' },
  { w: 'figure out', sec: 'Phrasal Verbs', t: 'descifrar / resolver', ex: 'I figured out the grammar rule.' },
  { w: 'put off', sec: 'Phrasal Verbs', t: 'posponer', ex: 'Do not put off your practice.' },
  { w: 'look up', sec: 'Phrasal Verbs', t: 'buscar (info)', ex: 'Look up unfamiliar words.' },
  { w: 'algorithm', sec: 'Tech', t: 'algoritmo', ex: 'The algorithm adapts to your level.' },
  { w: 'scalable', sec: 'Tech', t: 'escalable', ex: 'We need a scalable database design.' },
  { w: 'deploy', sec: 'Tech', t: 'desplegar', ex: 'She deployed the web app today.' },
  { w: 'efficient', sec: 'Tech', t: 'eficiente', ex: 'Short sessions are surprisingly efficient.' }
];

const SHADOWING = [
  { id: 'sh1', lv: 'B1', text: 'I am steadily improving my English fluency every single day.' },
  { id: 'sh2', lv: 'B2', text: 'Although the exam seemed challenging at first, consistent practice paid off.' },
  { id: 'sh3', lv: 'C1', text: 'Never have I realized how effective short daily study sessions can be.' },
  { id: 'sh4', lv: 'C1', text: 'The research indicates that active recall outperforms passive rereading.' },
  { id: 'sh5', lv: 'C2', text: 'Had I known about spaced repetition earlier, I would have saved months.' }
];

const RECOS = [
  { id: 'r1', type: 'Libro', title: 'Atomic Habits — James Clear', desc: 'Vocabulario claro y perfecto para construir tu hábito de inglés.' },
  { id: 'r2', type: 'Libro', title: 'The Alchemist — Paulo Coelho', desc: 'Oraciones directas ideales para transición de A2 a B2.' },
  { id: 'r3', type: 'Serie', title: 'Friends / Brooklyn Nine-Nine', desc: 'Excelente para phrasal verbs y expresiones cotidianas con subtítulos en inglés.' },
  { id: 'r4', type: 'Serie', title: 'Silicon Valley / Mr. Robot', desc: 'Vocabulario tecnológico natural para oídos B2-C1.' },
  { id: 'r5', type: 'Tip', title: 'Shadowing de 5 minutos', desc: 'Escucha una frase, páusala e imita la entonación exacta en voz alta.' },
  { id: 'r6', type: 'Tip', title: 'Regla del Error Log', desc: 'Anota cada fallo de TOEFL en la pestaña Notas con la explicación en tus palabras.' }
];

const STORIES = [
  {
    id: 'st1', level: 'B1', title: 'The Quiet Library',
    text: 'Every evening, Maya visited the quiet library near her campus. She had a clear goal: to <span class="dict-word" data-w="achieve" data-t="lograr">achieve</span> a C1 level before summer. Instead of reading for hours without focus, she used <span class="dict-word" data-w="consistent" data-t="constante">consistent</span> twenty-minute blocks and noted every new <span class="dict-word" data-w="pattern" data-t="patrón">pattern</span> she noticed.',
    q: 'What helped Maya progress faster?',
    opts: ['Reading randomly', 'Consistent 20-minute blocks', 'Skipping grammar'],
    ans: 1
  },
  {
    id: 'st2', level: 'B2-C1', title: 'A Signal from the Deep',
    text: 'Marine researchers <span class="dict-word" data-w="conducted" data-t="realizaron">conducted</span> a night expedition to observe <span class="dict-word" data-w="bioluminescent" data-t="bioluminiscentes">bioluminescent</span> creatures. Never had they witnessed such <span class="dict-word" data-w="intricate" data-t="intrincados">intricate</span> flashes of blue light beneath the surface.',
    q: 'When did the expedition take place?',
    opts: ['At night', 'At noon', 'During a storm'],
    ans: 0
  }
];

/* =========================================================================
   STATE & PERSISTENCE
   ========================================================================= */
const todayKey = () => new Date().toISOString().slice(0, 10);

const DEFAULT_STATE = {
  theme: 'dark',
  activeTab: 'ruta',
  xp: 0,
  streak: 1,
  lastActiveDate: todayKey(),
  dailyMomentsDate: todayKey(),
  dailyMomentsDone: [],
  dailyGoalMinutes: 45,
  studySecondsByDay: {},
  checkedWeeks: [],
  doneExercises: [],
  learnedWords: [],
  completedRecos: [],
  lastMock: null,
  inmSub: 'dict',
  toeflSub: 'mock',
  notes: [
    { id: 'n1', title: 'Trampa TOEFL: Despite vs Although', body: 'Despite + sustantivo (SIN "of"). Although + sujeto + verbo.', tag: 'TOEFL', fav: true }
  ]
};

let state = loadState();
let exFilterTopic = 'ALL';
let dictQuery = '';
let noteSearch = '';
let studyTick = null;
let mockTimer = null;
let mockState = { phase: 'setup', count: 10, secFilter: 'ALL', timeLeft: 450, qs: [], ans: {}, idx: 0 };
let gameTimer = null;
let gameState = { active: false, type: null, timeLeft: 30, score: 0, idx: 0 };
let examSpeakTimer = null;
let examSpeakState = { taskIdx: 0, phase: 'idle', timeLeft: 15, transcript: '', matched: [], score: null };
let activeRec = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  updateHeader();
}

function updateStreak() {
  const today = todayKey();
  if (state.lastActiveDate !== today) {
    const diff = Math.round((new Date(today + 'T00:00:00') - new Date(state.lastActiveDate + 'T00:00:00')) / 86400000);
    state.streak = diff === 1 ? state.streak + 1 : 1;
    state.lastActiveDate = today;
  }
  if (state.dailyMomentsDate !== today) {
    state.dailyMomentsDate = today;
    state.dailyMomentsDone = [];
  }
  saveState();
}

function addXP(amount, msg) {
  state.xp += amount;
  saveState();
  if (msg) showToast(msg);
}

function applyTheme() {
  const root = document.documentElement;
  if (state.theme === 'dark') root.classList.add('dark');
  else root.classList.remove('dark');
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveState();
}

function updateHeader() {
  const sc = document.getElementById('streak-count');
  const xc = document.getElementById('xp-count');
  if (sc) sc.textContent = state.streak + 'd';
  if (xc) xc.textContent = state.xp + ' XP';
  const tm = document.getElementById('today-study-time');
  if (tm) tm.textContent = fmtStudyMin(getTodaySeconds());
}

function getTodaySeconds() {
  if (!state.studySecondsByDay) state.studySecondsByDay = {};
  return state.studySecondsByDay[todayKey()] || 0;
}

function fmtStudyMin(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + 'm ' + String(s).padStart(2, '0') + 's';
}

function startStudyTimer() {
  if (studyTick) clearInterval(studyTick);
  studyTick = setInterval(() => {
    if (document.hidden) return;
    const k = todayKey();
    if (!state.studySecondsByDay) state.studySecondsByDay = {};
    state.studySecondsByDay[k] = (state.studySecondsByDay[k] || 0) + 1;
    if (state.studySecondsByDay[k] % 5 === 0) saveState();
    const tm = document.getElementById('today-study-time');
    if (tm) tm.textContent = fmtStudyMin(state.studySecondsByDay[k]);
    const goalPct = Math.min(100, Math.round((state.studySecondsByDay[k] / (state.dailyGoalMinutes * 60)) * 100));
    const bar = document.getElementById('today-study-bar');
    const lbl = document.getElementById('today-study-pct');
    if (bar) bar.style.width = goalPct + '%';
    if (lbl) lbl.textContent = goalPct + '%';
  }, 1000);
}

function setDailyGoal(mins) {
  state.dailyGoalMinutes = mins;
  saveState();
  renderRuta(document.getElementById('main-content'));
  showToast('Meta diaria: ' + mins + ' min/día 🎯');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window._toastT);
  window._toastT = setTimeout(() => t.classList.add('hidden'), 2400);
}

function openModal(html) {
  document.getElementById('modal-body').innerHTML = html;
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

function speakText(text, rate) {
  if (!('speechSynthesis' in window)) { showToast('Audio no disponible en este navegador'); return; }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate || 0.95;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function clearTimers() {
  if (mockTimer) { clearInterval(mockTimer); mockTimer = null; }
  if (gameTimer) { clearInterval(gameTimer); gameTimer = null; gameState.active = false; }
  if (examSpeakTimer) { clearInterval(examSpeakTimer); examSpeakTimer = null; }
  if (activeRec) { try { activeRec.stop(); } catch (e) {} activeRec = null; }
}

function fmtTime(s) {
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* =========================================================================
   BACKUP MODAL (EXPORT / IMPORT JSON)
   ========================================================================= */
function openBackupModal() {
  openModal(
    '<div class="space-y-3.5">' +
      '<div class="flex items-start justify-between">' +
        '<div><span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-skyaccent/15 text-skyaccent">LocalStorage 100%</span>' +
        '<h3 class="text-lg font-black mt-1">Respaldo de Progreso</h3>' +
        '<p class="text-xs text-slate-500 dark:text-slate-400">Exporta o importa tu avance en formato JSON.</p></div>' +
        '<button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-elevated font-bold">✕</button>' +
      '</div>' +
      '<div class="grid grid-cols-2 gap-2">' +
        '<button onclick="exportJSON()" class="bg-skyaccent text-obsidian font-extrabold text-xs py-2.5 rounded-xl">⬇️ Descargar JSON</button>' +
        '<button onclick="copyJSON()" class="bg-slate-100 dark:bg-elevated border border-slate-200 dark:border-borderdark font-bold text-xs py-2.5 rounded-xl">📋 Copiar código</button>' +
      '</div>' +
      '<textarea id="import-box" rows="4" placeholder="Pega aquí tu respaldo JSON..." class="w-full bg-slate-50 dark:bg-obsidian border border-slate-200 dark:border-borderdark rounded-xl p-2.5 text-[11px] font-mono"></textarea>' +
      '<button onclick="importJSON()" class="w-full bg-emeraldaccent text-obsidian font-extrabold text-xs py-2.5 rounded-xl">⬆️ Importar y restaurar</button>' +
      '<button onclick="resetProgress()" class="w-full bg-red-500/15 text-red-400 border border-red-500/30 font-bold text-xs py-2 rounded-xl">Reiniciar progreso</button>' +
    '</div>'
  );
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'langueyent-backup-' + todayKey() + '.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Respaldo descargado 💾');
}

function copyJSON() {
  const ta = document.createElement('textarea');
  ta.value = JSON.stringify(state);
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  showToast('JSON copiado 📋');
}

function importJSON() {
  try {
    const parsed = JSON.parse(document.getElementById('import-box').value.trim());
    state = { ...DEFAULT_STATE, ...parsed };
    saveState();
    applyTheme();
    closeModal();
    switchTab(state.activeTab || 'ruta');
    showToast('Progreso restaurado ✅');
  } catch (e) {
    showToast('JSON inválido');
  }
}

function resetProgress() {
  state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  saveState();
  applyTheme();
  closeModal();
  switchTab('ruta');
  showToast('Progreso reiniciado');
}

/* =========================================================================
   NAVIGATION
   ========================================================================= */
function switchTab(tab) {
  clearTimers();
  state.activeTab = tab;
  saveState();
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.className = 'nav-btn flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition-colors ' +
      (active ? 'bg-skyaccent/15 text-sky-600 dark:text-skyaccent' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-elevated');
  });
  const el = document.getElementById('main-content');
  if (tab === 'ruta') renderRuta(el);
  else if (tab === 'practica') renderPractica(el);
  else if (tab === 'toefl') renderToefl(el);
  else if (tab === 'inmersion') renderInmersion(el);
  else if (tab === 'notas') renderNotas(el);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* =========================================================================
   TAB 1: RUTA (MICRO-MOMENTOS + 12 SEMANAS + LECCIONES PROFUNDAS)
   ========================================================================= */
function renderRuta(el) {
  const dDone = state.dailyMomentsDone.length;
  const dPct = Math.round((dDone / DAILY_MOMENTS.length) * 100);
  const wPct = Math.round((state.checkedWeeks.length / PLAN_WEEKS.length) * 100);
  const todaySec = getTodaySeconds();
  const goalSec = (state.dailyGoalMinutes || 45) * 60;
  const studyPct = Math.min(100, Math.round((todaySec / goalSec) * 100));

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const k = d.toISOString().slice(0, 10);
    const mins = Math.round(((state.studySecondsByDay || {})[k] || 0) / 60);
    const dayLbl = ['D', 'L', 'M', 'X', 'J', 'V', 'S'][d.getDay()];
    const h = Math.min(100, Math.max(8, Math.round((mins / (state.dailyGoalMinutes || 45)) * 100)));
    return '<div class="flex flex-col items-center gap-1 flex-1">' +
      '<div class="w-full h-14 bg-slate-100 dark:bg-elevated rounded-lg flex items-end overflow-hidden">' +
      '<div class="w-full ' + (mins >= (state.dailyGoalMinutes || 45) ? 'bg-emeraldaccent' : 'bg-skyaccent') + ' rounded-t-md transition-all" style="height:' + (mins > 0 ? h : 0) + '%"></div></div>' +
      '<span class="text-[9px] font-bold text-slate-400">' + dayLbl + '</span>' +
      '<span class="text-[9px] font-extrabold">' + mins + 'm</span></div>';
  }).join('');

  let weeksHtml = PLAN_WEEKS.map(w => {
    const done = state.checkedWeeks.includes(w.id);
    return '<label class="flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer ' +
      (done ? 'bg-emeraldaccent/10 border-emeraldaccent/30' : 'bg-slate-50 dark:bg-elevated/50 border-slate-200 dark:border-borderdark') + '">' +
      '<input type="checkbox" ' + (done ? 'checked' : '') + ' onchange="toggleWeek(\'' + w.id + '\')" class="mt-1 accent-emerald-500" />' +
      '<div class="text-[11px]"><span class="font-extrabold text-indigo-500 dark:text-indigoaccent">' + w.month + ' • ' + w.label + '</span>' +
      '<p class="text-slate-600 dark:text-slate-300 ' + (done ? 'line-through opacity-70' : '') + '">' + w.focus + '</p></div></label>';
  }).join('');

  let lessonsHtml = LESSONS.map(l => {
    return '<div onclick="openLesson(\'' + l.id + '\')" class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark hover:border-skyaccent rounded-2xl p-3.5 cursor-pointer transition-colors flex items-center justify-between gap-2">' +
      '<div class="min-w-0">' +
      '<div class="flex items-center gap-1.5 mb-0.5"><span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigoaccent/15 text-indigo-600 dark:text-indigoaccent">' + l.level + '</span>' +
      '<span class="text-[10px] font-bold text-slate-400">' + l.week.toUpperCase() + '</span></div>' +
      '<h3 class="text-sm font-black truncate">' + l.title + '</h3>' +
      '<p class="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">' + l.summary + '</p></div>' +
      '<span class="text-skyaccent font-bold text-sm shrink-0">Ver →</span></div>';
  }).join('');

  el.innerHTML =
    '<div class="animate-view space-y-4">' +
      '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-3xl p-4 space-y-3">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<div><p class="text-[10px] font-extrabold uppercase tracking-wider text-amberaccent">Objetivos de hoy</p>' +
          '<h2 class="text-base font-black">Completa tu día (' + dDone + '/' + DAILY_MOMENTS.length + ')</h2></div>' +
          '<span class="text-xs font-extrabold px-2.5 py-1 rounded-full ' + (dPct === 100 ? 'bg-emeraldaccent/20 text-emeraldaccent' : 'bg-amberaccent/15 text-amberaccent') + '">' + dPct + '%</span>' +
        '</div>' +
        '<div class="w-full h-2 bg-slate-100 dark:bg-elevated rounded-full overflow-hidden"><div class="h-full ' + (dPct === 100 ? 'bg-emeraldaccent' : 'bg-amberaccent') + ' rounded-full transition-all" style="width:' + dPct + '%"></div></div>' +
        '<div class="space-y-2">' +
          DAILY_MOMENTS.map(m => {
            const done = state.dailyMomentsDone.includes(m.id);
            return '<div class="flex items-center gap-2.5 p-2.5 rounded-2xl border ' + (done ? 'bg-emeraldaccent/10 border-emeraldaccent/30' : 'bg-slate-50 dark:bg-elevated/50 border-slate-200 dark:border-borderdark') + '">' +
              '<input type="checkbox" ' + (done ? 'checked' : '') + ' onchange="toggleMoment(\'' + m.id + '\')" class="accent-emerald-500 shrink-0" />' +
              '<div class="min-w-0 flex-1">' +
                '<div class="flex items-center gap-1.5"><span class="text-xs">' + m.icon + '</span><span class="text-[10px] font-extrabold text-indigoaccent">' + m.label + ' • ' + m.time + '</span></div>' +
                '<p class="text-xs font-black ' + (done ? 'line-through opacity-70' : '') + '">' + m.title + '</p>' +
                '<p class="text-[10.5px] text-slate-500 dark:text-slate-400">' + m.desc + '</p>' +
              '</div>' +
              '<button onclick="switchTab(\'' + m.tab + '\')" class="px-2.5 py-1.5 rounded-xl bg-skyaccent/15 text-skyaccent text-[10px] font-extrabold shrink-0">Ir →</button>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-3xl p-4 space-y-3">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<div><p class="text-[10px] font-extrabold uppercase tracking-wider text-skyaccent">Tiempo de estudio hoy</p>' +
          '<h2 class="text-lg font-black"><span id="today-study-time">' + fmtStudyMin(todaySec) + '</span> <span class="text-xs font-semibold text-slate-400">/ ' + state.dailyGoalMinutes + 'm</span></h2></div>' +
          '<span id="today-study-pct" class="text-xs font-extrabold px-2.5 py-1 rounded-full bg-skyaccent/15 text-skyaccent">' + studyPct + '%</span>' +
        '</div>' +
        '<div class="w-full h-2.5 bg-slate-100 dark:bg-elevated rounded-full overflow-hidden"><div id="today-study-bar" class="h-full bg-skyaccent rounded-full transition-all" style="width:' + studyPct + '%"></div></div>' +
        '<div class="flex items-center justify-between gap-1.5">' +
          '<span class="text-[10px] font-bold text-slate-400">Meta diaria:</span>' +
          '<div class="flex gap-1">' + [30, 45, 60, 90].map(m => '<button onclick="setDailyGoal(' + m + ')" class="px-2 py-1 rounded-lg text-[10px] font-extrabold border ' + (state.dailyGoalMinutes === m ? 'bg-skyaccent text-obsidian border-skyaccent' : 'bg-slate-50 dark:bg-elevated border-slate-200 dark:border-borderdark') + '">' + m + 'm</button>').join('') + '</div>' +
        '</div>' +
        '<div class="pt-2 border-t border-slate-200 dark:border-borderdark">' +
          '<p class="text-[10px] font-bold text-slate-400 mb-2">Últimos 7 días</p>' +
          '<div class="flex items-end gap-1.5">' + last7 + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-3xl p-4 space-y-3">' +
        '<div class="flex items-center justify-between">' +
          '<div><p class="text-[10px] font-extrabold uppercase text-indigoaccent">Plan 90 días</p><h2 class="text-base font-black">12 Semanas (A1 → C2)</h2></div>' +
          '<span class="text-xs font-extrabold text-emeraldaccent">' + wPct + '%</span>' +
        '</div>' +
        '<div class="w-full h-2 bg-slate-100 dark:bg-elevated rounded-full overflow-hidden"><div class="h-full bg-emeraldaccent rounded-full" style="width:' + wPct + '%"></div></div>' +
        '<div class="grid grid-cols-1 gap-1.5 max-h-56 overflow-y-auto pr-1">' + weeksHtml + '</div>' +
      '</div>' +

      '<div class="space-y-2">' +
        '<h2 class="text-sm font-black px-1">Guía Gramatical Completa (toca para abrir)</h2>' +
        lessonsHtml +
      '</div>' +
    '</div>';
}

function toggleMoment(id) {
  if (state.dailyMomentsDone.includes(id)) {
    state.dailyMomentsDone = state.dailyMomentsDone.filter(x => x !== id);
    saveState();
  } else {
    state.dailyMomentsDone.push(id);
    if (state.dailyMomentsDone.length === DAILY_MOMENTS.length) addXP(50, '¡Día completado! +50 XP 🔥');
    else addXP(15, 'Momento completado +15 XP ⚡');
  }
  renderRuta(document.getElementById('main-content'));
}

function toggleWeek(id) {
  if (state.checkedWeeks.includes(id)) state.checkedWeeks = state.checkedWeeks.filter(x => x !== id);
  else { state.checkedWeeks.push(id); addXP(20, 'Semana completada +20 XP 🔥'); }
  saveState();
  renderRuta(document.getElementById('main-content'));
}

function openLesson(id) {
  const l = LESSONS.find(x => x.id === id);
  if (!l) return;
  const vocabHtml = l.vocab.map(v =>
    '<div class="flex items-center justify-between gap-2 bg-slate-50 dark:bg-obsidian border border-slate-200 dark:border-borderdark rounded-xl p-2.5">' +
    '<div><p class="text-xs font-extrabold">' + esc(v.w) + ' <span class="font-normal text-slate-400">— ' + esc(v.t) + '</span></p>' +
    '<p class="text-[11px] italic text-slate-500 dark:text-slate-400">' + esc(v.ex) + '</p></div>' +
    '<button onclick="speakText(\'' + esc(v.w + '. ' + v.ex) + '\',0.9)" class="w-8 h-8 rounded-lg bg-skyaccent/15 text-skyaccent font-bold shrink-0">🔊</button></div>'
  ).join('');

  openModal(
    '<div class="space-y-3.5">' +
      '<div class="flex items-start justify-between gap-2">' +
        '<div><span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigoaccent/15 text-indigoaccent">' + l.level + '</span>' +
        '<h3 class="text-lg font-black mt-1">' + esc(l.title) + '</h3>' +
        '<p class="text-xs text-slate-500 dark:text-slate-400">' + esc(l.summary) + '</p></div>' +
        '<button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-elevated font-bold">✕</button>' +
      '</div>' +
      '<div class="space-y-2 text-xs">' +
        '<div class="p-3 rounded-2xl bg-emeraldaccent/10 border border-emeraldaccent/30"><p class="font-extrabold text-emerald-600 dark:text-emeraldaccent">✓ Afirmativa</p><p>' + esc(l.aff) + '</p></div>' +
        '<div class="p-3 rounded-2xl bg-red-500/10 border border-red-500/30"><p class="font-extrabold text-red-500">✗ Negativa</p><p>' + esc(l.neg) + '</p></div>' +
        '<div class="p-3 rounded-2xl bg-skyaccent/10 border border-skyaccent/30"><p class="font-extrabold text-sky-600 dark:text-skyaccent">? Preguntas</p><p><strong>Yes/No:</strong> ' + esc(l.yesno) + '</p><p><strong>Wh-:</strong> ' + esc(l.wh) + '</p></div>' +
        '<div class="p-3 rounded-2xl bg-slate-50 dark:bg-obsidian border border-slate-200 dark:border-borderdark"><p class="font-extrabold mb-1">Usos clave</p><ul class="list-disc pl-4 space-y-0.5">' + l.uses.map(u => '<li>' + esc(u) + '</li>').join('') + '</ul></div>' +
        '<div class="p-3 rounded-2xl bg-amberaccent/10 border border-amberaccent/30"><p class="font-extrabold text-amber-600 dark:text-amberaccent mb-1">⚠️ Tips y Excepciones TOEFL</p><ul class="list-disc pl-4 space-y-0.5">' + l.exceptions.map(u => '<li>' + esc(u) + '</li>').join('') + '</ul></div>' +
      '</div>' +
      '<div class="space-y-1.5"><p class="text-xs font-black">Vocabulario de la sección</p>' + vocabHtml + '</div>' +
      '<button onclick="addXP(15,\'Lección repasada +15 XP ✅\');closeModal()" class="w-full bg-emeraldaccent text-obsidian font-extrabold text-xs py-3 rounded-xl">Marcar como repasada (+15 XP)</button>' +
    '</div>'
  );
}

/* =========================================================================
   TAB 2: PRÁCTICA (BANCO FILTRABLE + AUTO-CHECK + 2 MINIJUEGOS 30s)
   ========================================================================= */
function renderPractica(el) {
  const topics = ['ALL', 'Presente', 'Pasado', 'Perfecto', 'Futuro', 'Modales', 'Condicionales', 'Pasiva', 'TOEFL'];
  const list = exFilterTopic === 'ALL' ? EXERCISES : EXERCISES.filter(e => e.topic === exFilterTopic);

  const gameHtml = gameState.active ? renderActiveGame() :
    '<div class="grid grid-cols-2 gap-2">' +
      '<button onclick="startGame(\'errors\')" class="bg-white dark:bg-surface border border-amberaccent/40 rounded-2xl p-3 text-left">' +
        '<p class="text-[10px] font-extrabold text-amberaccent">30 SEGUNDOS</p>' +
        '<p class="text-xs font-black mt-0.5">🕵️ Detective de Errores</p>' +
      '</button>' +
      '<button onclick="startGame(\'verbs\')" class="bg-white dark:bg-surface border border-indigoaccent/40 rounded-2xl p-3 text-left">' +
        '<p class="text-[10px] font-extrabold text-indigoaccent">30 SEGUNDOS</p>' +
        '<p class="text-xs font-black mt-0.5">⚡ Sprint Verbos</p>' +
      '</button>' +
    '</div>';

  const exHtml = list.map(ex => {
    const done = state.doneExercises.includes(ex.id);
    return '<div class="bg-white dark:bg-surface border rounded-2xl p-3.5 space-y-2.5 ' + (done ? 'border-emeraldaccent/50' : 'border-slate-200 dark:border-borderdark') + '">' +
      '<div class="flex items-center justify-between gap-2">' +
        '<div class="flex items-center gap-1.5"><span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-skyaccent/15 text-skyaccent">' + ex.topic + '</span>' +
        '<span class="text-[10px] font-bold text-slate-400">' + ex.level + '</span></div>' +
        '<label class="flex items-center gap-1 text-[10px] font-bold cursor-pointer"><input type="checkbox" ' + (done ? 'checked' : '') + ' onchange="toggleExDone(\'' + ex.id + '\')" class="accent-emerald-500" /> Listo</label>' +
      '</div>' +
      '<p class="text-xs font-bold leading-relaxed">' + esc(ex.q) + '</p>' +
      '<div class="grid grid-cols-1 gap-1.5">' +
        ex.opts.map((o, i) => '<button id="opt-' + ex.id + '-' + i + '" onclick="answerEx(\'' + ex.id + '\',' + i + ')" class="text-left text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-borderdark bg-slate-50 dark:bg-elevated/60 hover:border-skyaccent">' + esc(o) + '</button>').join('') +
      '</div>' +
      '<p id="exp-' + ex.id + '" class="hidden text-[11px] p-2 rounded-xl bg-slate-100 dark:bg-obsidian text-slate-600 dark:text-slate-300"></p>' +
    '</div>';
  }).join('');

  el.innerHTML =
    '<div class="animate-view space-y-4">' +
      gameHtml +
      '<div class="flex items-center justify-between gap-2">' +
        '<p class="text-xs font-black">Ejercicios (' + state.doneExercises.length + '/' + EXERCISES.length + ')</p>' +
        '<button onclick="markAllVisible()" class="text-[10px] font-extrabold bg-emeraldaccent/15 text-emerald-600 dark:text-emeraldaccent px-2.5 py-1 rounded-full">✓ Marcar todos visibles</button>' +
      '</div>' +
      '<div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">' +
        topics.map(t => '<button onclick="exFilterTopic=\'' + t + '\';renderPractica(document.getElementById(\'main-content\'))" class="px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 border ' + (exFilterTopic === t ? 'bg-skyaccent text-obsidian border-skyaccent' : 'bg-white dark:bg-surface border-slate-200 dark:border-borderdark') + '">' + (t === 'ALL' ? 'Todos' : t) + '</button>').join('') +
      '</div>' +
      '<div class="space-y-3">' + exHtml + '</div>' +
    '</div>';
}

function answerEx(id, chosen) {
  const ex = EXERCISES.find(x => x.id === id);
  if (!ex) return;
  const expEl = document.getElementById('exp-' + id);
  ex.opts.forEach((_, i) => {
    const b = document.getElementById('opt-' + id + '-' + i);
    if (!b) return;
    if (i === ex.ans) b.className = 'text-left text-xs px-3 py-2 rounded-xl border border-emeraldaccent bg-emeraldaccent/20 text-emerald-700 dark:text-emeraldaccent font-bold';
    else if (i === chosen && chosen !== ex.ans) b.className = 'text-left text-xs px-3 py-2 rounded-xl border border-red-500 bg-red-500/20 text-red-500 font-bold';
  });
  if (expEl) { expEl.textContent = (chosen === ex.ans ? '✅ ¡Correcto! ' : '❌ Revisa: ') + ex.exp; expEl.classList.remove('hidden'); }
  if (chosen === ex.ans && !state.doneExercises.includes(id)) {
    state.doneExercises.push(id);
    addXP(10, '¡Correcto! +10 XP ⚡');
  }
}

function toggleExDone(id) {
  if (state.doneExercises.includes(id)) state.doneExercises = state.doneExercises.filter(x => x !== id);
  else state.doneExercises.push(id);
  saveState();
  renderPractica(document.getElementById('main-content'));
}

function markAllVisible() {
  const list = exFilterTopic === 'ALL' ? EXERCISES : EXERCISES.filter(e => e.topic === exFilterTopic);
  list.forEach(e => { if (!state.doneExercises.includes(e.id)) state.doneExercises.push(e.id); });
  saveState();
  showToast('Ejercicios visibles marcados ✅');
  renderPractica(document.getElementById('main-content'));
}

function startGame(type) {
  clearTimers();
  gameState = { active: true, type, timeLeft: 30, score: 0, idx: 0 };
  gameTimer = setInterval(() => {
    gameState.timeLeft--;
    const tm = document.getElementById('game-tm');
    if (tm) tm.textContent = '⏱️ ' + gameState.timeLeft + 's';
    if (gameState.timeLeft <= 0) {
      clearTimers();
      addXP(gameState.score * 5, 'Fin del sprint: ' + gameState.score + ' aciertos (+' + (gameState.score * 5) + ' XP)');
      renderPractica(document.getElementById('main-content'));
    }
  }, 1000);
  renderPractica(document.getElementById('main-content'));
}

function renderActiveGame() {
  if (gameState.type === 'errors') {
    const g = GAME_ERRORS[gameState.idx % GAME_ERRORS.length];
    return '<div class="bg-white dark:bg-surface border border-amberaccent rounded-3xl p-4 space-y-3">' +
      '<div class="flex justify-between text-xs font-black"><span class="text-amberaccent">🕵️ Detective</span><span id="game-tm">⏱️ ' + gameState.timeLeft + 's</span><span>Pts: ' + gameState.score + '</span></div>' +
      '<p class="text-sm font-bold">"' + esc(g.s) + '"</p>' +
      '<div class="grid grid-cols-3 gap-2">' + g.opts.map(o => '<button onclick="answerGame(\'' + esc(o) + '\',\'' + esc(g.fix) + '\')" class="bg-slate-100 dark:bg-elevated py-2 rounded-xl text-xs font-extrabold">' + esc(o) + '</button>').join('') + '</div>' +
    '</div>';
  } else {
    const v = GAME_VERBS[gameState.idx % GAME_VERBS.length];
    return '<div class="bg-white dark:bg-surface border border-indigoaccent rounded-3xl p-4 space-y-3">' +
      '<div class="flex justify-between text-xs font-black"><span class="text-indigoaccent">⚡ Past Simple</span><span id="game-tm">⏱️ ' + gameState.timeLeft + 's</span><span>Pts: ' + gameState.score + '</span></div>' +
      '<p class="text-sm font-bold text-center">¿Pasado de <span class="text-skyaccent">' + v.base.toUpperCase() + '</span>?</p>' +
      '<div class="grid grid-cols-3 gap-2">' + v.opts.map(o => '<button onclick="answerGame(\'' + esc(o) + '\',\'' + esc(v.past) + '\')" class="bg-slate-100 dark:bg-elevated py-2 rounded-xl text-xs font-extrabold">' + esc(o) + '</button>').join('') + '</div>' +
    '</div>';
  }
}

function answerGame(chosen, ans) {
  if (chosen === ans) gameState.score++;
  gameState.idx++;
  renderPractica(document.getElementById('main-content'));
}

/* =========================================================================
   TAB 3: TOEFL (SIMULACRO COMPLETO + READING + SPEAKING LAB DE EXAMEN)
   ========================================================================= */
function renderToefl(el) {
  const tabsHtml = '<div class="grid grid-cols-3 gap-1.5">' +
    [['mock', '📝 Simulacro'], ['reading', '📖 Reading'], ['speaking', '🎤 Speaking']].map(([k, l]) =>
      '<button onclick="clearTimers();state.toeflSub=\'' + k + '\';renderToefl(document.getElementById(\'main-content\'))" class="py-2 rounded-2xl text-[11px] font-extrabold border ' +
      (state.toeflSub === k ? 'bg-amberaccent text-obsidian border-amberaccent' : 'bg-white dark:bg-surface border-slate-200 dark:border-borderdark') + '">' + l + '</button>'
    ).join('') + '</div>';

  if (state.toeflSub === 'speaking') {
    const task = EXAM_SPEAKING_TASKS[examSpeakState.taskIdx];
    el.innerHTML = '<div class="animate-view space-y-4">' + tabsHtml +
      '<div class="flex gap-2">' + EXAM_SPEAKING_TASKS.map((t, i) => '<button onclick="selectExamTask(' + i + ')" class="flex-1 py-2 rounded-xl text-[11px] font-bold border ' + (examSpeakState.taskIdx === i ? 'bg-skyaccent text-obsidian border-skyaccent' : 'bg-white dark:bg-surface border-slate-200 dark:border-borderdark') + '">' + esc(t.title) + '</button>').join('') + '</div>' +
      '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-3xl p-4 space-y-3">' +
        '<div class="flex justify-between items-center"><span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-skyaccent/15 text-skyaccent">' + task.level + '</span>' +
        '<span id="exsp-tm" class="text-xs font-black text-amberaccent">' + (examSpeakState.phase === 'prep' ? 'Prep: ' + examSpeakState.timeLeft + 's' : examSpeakState.phase === 'speak' ? '🎤 ' + examSpeakState.timeLeft + 's' : '15s prep / 45s resp') + '</span></div>' +
        '<p class="text-sm font-bold leading-relaxed">' + esc(task.prompt) + '</p>' +
        '<div class="grid grid-cols-2 gap-2"><button onclick="speakText(\'' + esc(task.prompt) + '\',0.95)" class="bg-slate-100 dark:bg-elevated text-xs font-bold py-2.5 rounded-xl">🔊 1.0x</button>' +
        '<button onclick="speakText(\'' + esc(task.prompt) + '\',0.72)" class="bg-slate-100 dark:bg-elevated text-xs font-bold py-2.5 rounded-xl">🐢 0.7x</button></div>' +
        '<button onclick="startExamSpeak()" class="w-full bg-amberaccent text-obsidian font-extrabold text-xs py-3 rounded-xl">Iniciar Prep (15s) → Respuesta (45s)</button>' +
      '</div>' +
      (examSpeakState.transcript ?
        '<div class="bg-white dark:bg-surface border border-emeraldaccent/40 rounded-2xl p-4 space-y-2">' +
          '<p class="text-[11px] font-extrabold text-emeraldaccent">Transcripción (' + examSpeakState.score + '% keywords)</p>' +
          '<p class="text-xs italic">"' + esc(examSpeakState.transcript) + '"</p>' +
          '<div class="flex flex-wrap gap-1">' + task.keywords.map(k => '<span class="text-[10px] font-bold px-2 py-0.5 rounded ' + (examSpeakState.matched.includes(k) ? 'bg-emeraldaccent/20 text-emeraldaccent' : 'bg-slate-100 dark:bg-elevated text-slate-400') + '">' + k + '</span>').join('') + '</div>' +
        '</div>' : '') +
    '</div>';
    return;
  }

  if (state.toeflSub === 'reading') {
    const readings = TOEFL_BANK.filter(q => q.sec === 'Reading');
    el.innerHTML = '<div class="animate-view space-y-4">' + tabsHtml +
      readings.map(r =>
        '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-3xl p-4 space-y-3">' +
          '<div class="flex justify-between items-center"><span class="text-[10px] font-extrabold text-skyaccent">READING PASSAGE</span>' +
          '<button onclick="speakText(\'' + esc(r.p) + '\',0.9)" class="text-[10px] font-bold bg-skyaccent/15 text-skyaccent px-2.5 py-1 rounded-lg">🔊 Audio</button></div>' +
          '<p class="text-xs italic leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-obsidian p-3 rounded-2xl">' + esc(r.p) + '</p>' +
          '<p class="text-xs font-bold">' + esc(r.q) + '</p>' +
          '<div class="grid grid-cols-1 gap-1.5">' + r.opts.map((o, i) => '<button onclick="showToast(\'' + (i === r.ans ? '✅ Correcto: ' : '❌ Revisa: ') + esc(r.exp) + '\')" class="text-left text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-borderdark bg-slate-50 dark:bg-elevated/60">' + esc(o) + '</button>').join('') + '</div>' +
        '</div>'
      ).join('') + '</div>';
    return;
  }

  // Mock Exam
  if (mockState.phase === 'setup') {
    el.innerHTML = '<div class="animate-view space-y-4">' + tabsHtml +
      (state.lastMock ? '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-2xl p-3.5 flex justify-between items-center"><div><p class="text-[10px] font-bold text-slate-400">ÚLTIMO SIMULACRO</p><p class="text-base font-black">' + state.lastMock.score + ' pts • ' + state.lastMock.cefr + '</p></div><span class="bg-emeraldaccent/15 text-emeraldaccent px-2.5 py-1 rounded-full text-xs font-extrabold">' + state.lastMock.pct + '%</span></div>' : '') +
      '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-3xl p-4 space-y-3">' +
        '<h3 class="text-sm font-black">Configura tu Simulacro TOEFL ITP</h3>' +
        '<div class="grid grid-cols-3 gap-2">' + [6, 10, 12].map(n => '<button onclick="mockState.count=' + n + ';renderToefl(document.getElementById(\'main-content\'))" class="py-3 rounded-2xl border ' + (mockState.count === n ? 'bg-amberaccent/20 border-amberaccent text-amberaccent' : 'bg-slate-50 dark:bg-elevated border-slate-200 dark:border-borderdark') + '"><p class="text-lg font-black">' + n + '</p><p class="text-[10px]">pregs</p></button>').join('') + '</div>' +
        '<button onclick="startMock()" class="w-full bg-amberaccent text-obsidian font-extrabold text-sm py-3 rounded-2xl">Comenzar Simulacro →</button>' +
      '</div></div>';
  } else if (mockState.phase === 'running') {
    const q = mockState.qs[mockState.idx];
    const chosen = mockState.ans[q.id];
    el.innerHTML = '<div class="animate-view space-y-3">' + tabsHtml +
      '<div class="flex justify-between items-center bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-2xl px-3.5 py-2 text-xs font-extrabold">' +
        '<span class="text-skyaccent">' + q.sec + '</span><span id="mock-tm" class="text-amberaccent">⏱️ ' + fmtTime(mockState.timeLeft) + '</span><span>' + (mockState.idx + 1) + '/' + mockState.qs.length + '</span>' +
      '</div>' +
      '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-3xl p-4 space-y-3">' +
        (q.p ? '<p class="text-xs italic bg-slate-50 dark:bg-obsidian p-3 rounded-2xl">' + esc(q.p) + '</p>' : '') +
        '<p class="text-xs font-bold leading-relaxed">' + esc(q.q) + '</p>' +
        '<div class="space-y-1.5">' + q.opts.map((o, i) => '<button onclick="mockState.ans[\'' + q.id + '\']=' + i + ';renderToefl(document.getElementById(\'main-content\'))" class="w-full text-left text-xs px-3 py-2.5 rounded-xl border ' + (chosen === i ? 'bg-skyaccent/20 border-skyaccent font-bold' : 'bg-slate-50 dark:bg-elevated border-slate-200 dark:border-borderdark') + '">' + esc(o) + '</button>').join('') + '</div>' +
        '<div class="flex gap-2 pt-2">' +
          (mockState.idx > 0 ? '<button onclick="mockState.idx--;renderToefl(document.getElementById(\'main-content\'))" class="flex-1 bg-slate-100 dark:bg-elevated py-2.5 rounded-xl text-xs font-bold">← Anterior</button>' : '') +
          (mockState.idx < mockState.qs.length - 1 ? '<button onclick="mockState.idx++;renderToefl(document.getElementById(\'main-content\'))" class="flex-1 bg-skyaccent text-obsidian py-2.5 rounded-xl text-xs font-extrabold">Siguiente →</button>' : '<button onclick="finishMock()" class="flex-1 bg-emeraldaccent text-obsidian py-2.5 rounded-xl text-xs font-extrabold">Finalizar</button>') +
        '</div>' +
      '</div></div>';
  } else {
    const res = state.lastMock;
    el.innerHTML = '<div class="animate-view space-y-4">' + tabsHtml +
      '<div class="bg-white dark:bg-surface border border-emeraldaccent/40 rounded-3xl p-5 text-center space-y-2">' +
        '<p class="text-xs font-extrabold text-emeraldaccent">RESULTADO ESTIMADO TOEFL ITP</p>' +
        '<p class="text-4xl font-black">' + res.score + ' <span class="text-base text-slate-400">/ 677</span></p>' +
        '<p class="text-sm font-bold text-skyaccent">Nivel CEFR: ' + res.cefr + ' (' + res.pct + '% aciertos)</p>' +
        '<button onclick="mockState.phase=\'setup\';renderToefl(document.getElementById(\'main-content\'))" class="w-full mt-3 bg-amberaccent text-obsidian font-extrabold text-xs py-3 rounded-xl">Nuevo Simulacro</button>' +
      '</div></div>';
  }
}

function startMock() {
  const qs = [...TOEFL_BANK].sort(() => Math.random() - 0.5).slice(0, mockState.count);
  mockState = { phase: 'running', count: qs.length, timeLeft: qs.length * 45, qs, ans: {}, idx: 0 };
  clearTimers();
  mockTimer = setInterval(() => {
    mockState.timeLeft--;
    const t = document.getElementById('mock-tm');
    if (t) t.textContent = '⏱️ ' + fmtTime(Math.max(0, mockState.timeLeft));
    if (mockState.timeLeft <= 0) finishMock();
  }, 1000);
  renderToefl(document.getElementById('main-content'));
}

function finishMock() {
  clearTimers();
  const correct = mockState.qs.filter(q => mockState.ans[q.id] === q.ans).length;
  const pct = Math.round((correct / mockState.qs.length) * 100);
  const score = Math.round(310 + (pct / 100) * 367);
  const cefr = score >= 627 ? 'C1+' : score >= 543 ? 'B2' : score >= 460 ? 'B1' : 'A2';
  state.lastMock = { score, pct, cefr };
  mockState.phase = 'result';
  addXP(40, 'Simulacro finalizado +40 XP 🎓');
  renderToefl(document.getElementById('main-content'));
}

function selectExamTask(i) {
  clearTimers();
  examSpeakState = { taskIdx: i, phase: 'idle', timeLeft: 15, transcript: '', matched: [], score: null };
  renderToefl(document.getElementById('main-content'));
}

function startExamSpeak() {
  clearTimers();
  examSpeakState.phase = 'prep';
  examSpeakState.timeLeft = 15;
  examSpeakState.transcript = '';
  renderToefl(document.getElementById('main-content'));
  examSpeakTimer = setInterval(() => {
    examSpeakState.timeLeft--;
    const tm = document.getElementById('exsp-tm');
    if (examSpeakState.phase === 'prep') {
      if (tm) tm.textContent = 'Prep: ' + Math.max(0, examSpeakState.timeLeft) + 's';
      if (examSpeakState.timeLeft <= 0) {
        examSpeakState.phase = 'speak';
        examSpeakState.timeLeft = 45;
        startMic();
      }
    } else if (examSpeakState.phase === 'speak') {
      if (tm) tm.textContent = '🎤 ' + Math.max(0, examSpeakState.timeLeft) + 's';
      if (examSpeakState.timeLeft <= 0) {
        clearTimers();
        examSpeakState.phase = 'done';
        renderToefl(document.getElementById('main-content'));
      }
    }
  }, 1000);
}

function startMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast('Micrófono no soportado en este navegador. Practica en voz alta.'); return; }
  try {
    const task = EXAM_SPEAKING_TASKS[examSpeakState.taskIdx];
    const rec = new SR();
    activeRec = rec;
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.onresult = e => {
      const txt = Array.from(e.results).map(r => r[0].transcript).join(' ');
      const low = txt.toLowerCase();
      const matched = task.keywords.filter(k => low.includes(k));
      examSpeakState.transcript = txt;
      examSpeakState.matched = matched;
      examSpeakState.score = Math.round((matched.length / task.keywords.length) * 100);
    };
    rec.onend = () => {
      if (examSpeakState.transcript) addXP(25, 'Speaking completado +25 XP 🎤');
      renderToefl(document.getElementById('main-content'));
    };
    rec.start();
  } catch (e) { showToast('No se pudo abrir el micrófono.'); }
}

/* =========================================================================
   TAB 4: INMERSIÓN (DICCIONARIO + SHADOWING + TIPS/MEDIA + CUENTOS)
   ========================================================================= */
function renderInmersion(el) {
  const subNav = '<div class="grid grid-cols-4 gap-1.5">' +
    [['dict', '📚 Dicc'], ['speak', '🗣️ Audio'], ['recos', '🎬 Tips'], ['stories', '📖 Cuentos']].map(([k, l]) =>
      '<button onclick="state.inmSub=\'' + k + '\';renderInmersion(document.getElementById(\'main-content\'))" class="py-2 rounded-2xl text-[10px] font-extrabold border ' +
      (state.inmSub === k ? 'bg-indigoaccent text-obsidian border-indigoaccent' : 'bg-white dark:bg-surface border-slate-200 dark:border-borderdark') + '">' + l + '</button>'
    ).join('') + '</div>';

  let body = '';
  if (state.inmSub === 'dict') {
    const filtered = DICTIONARY.filter(d => d.w.toLowerCase().includes(dictQuery) || d.t.toLowerCase().includes(dictQuery) || d.sec.toLowerCase().includes(dictQuery));
    body = '<input type="text" value="' + esc(dictQuery) + '" oninput="dictQuery=this.value.toLowerCase();renderInmersion(document.getElementById(\'main-content\'))" placeholder="Buscar palabra o categoría..." class="w-full bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-2xl px-3.5 py-2.5 text-xs" />' +
      '<div class="space-y-2">' + filtered.map(d => {
        const learned = state.learnedWords.includes(d.w);
        return '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-2xl p-3 flex items-center justify-between gap-2">' +
          '<div><div class="flex items-center gap-1.5"><span class="text-xs font-black">' + esc(d.w) + '</span><span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-skyaccent/15 text-skyaccent">' + d.sec + '</span></div>' +
          '<p class="text-[11px] font-semibold text-emerald-600 dark:text-emeraldaccent">' + esc(d.t) + '</p>' +
          '<p class="text-[10.5px] italic text-slate-500 dark:text-slate-400">' + esc(d.ex) + '</p></div>' +
          '<div class="flex flex-col gap-1 shrink-0">' +
            '<button onclick="speakText(\'' + esc(d.w + '. ' + d.ex) + '\',0.9)" class="w-8 h-7 rounded-lg bg-skyaccent/15 text-skyaccent text-xs font-bold">🔊</button>' +
            '<button onclick="learnWord(\'' + esc(d.w) + '\')" class="w-8 h-7 rounded-lg text-[10px] font-bold ' + (learned ? 'bg-emeraldaccent text-obsidian' : 'bg-slate-100 dark:bg-elevated') + '">' + (learned ? '✓' : '+5') + '</button>' +
          '</div></div>';
      }).join('') + '</div>';
  } else if (state.inmSub === 'speak') {
    body = SHADOWING.map(s =>
      '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-2xl p-3.5 space-y-2">' +
        '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigoaccent/15 text-indigoaccent">' + s.lv + '</span>' +
        '<p class="text-xs font-bold leading-relaxed">"' + esc(s.text) + '"</p>' +
        '<div class="grid grid-cols-2 gap-2">' +
          '<button onclick="speakText(\'' + esc(s.text) + '\',1.0)" class="bg-skyaccent/15 text-skyaccent text-xs font-bold py-2 rounded-xl">🔊 1.0x Normal</button>' +
          '<button onclick="speakText(\'' + esc(s.text) + '\',0.7)" class="bg-slate-100 dark:bg-elevated text-xs font-bold py-2 rounded-xl">🐢 0.7x Lento</button>' +
        '</div></div>'
    ).join('');
  } else if (state.inmSub === 'recos') {
    body = RECOS.map(r => {
      const done = state.completedRecos.includes(r.id);
      return '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-2xl p-3.5 flex items-start justify-between gap-2">' +
        '<div><span class="text-[10px] font-extrabold text-amberaccent">' + r.type.toUpperCase() + '</span>' +
        '<p class="text-xs font-black mt-0.5">' + esc(r.title) + '</p>' +
        '<p class="text-[11px] text-slate-500 dark:text-slate-400">' + esc(r.desc) + '</p></div>' +
        '<button onclick="completeReco(\'' + r.id + '\')" class="px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold shrink-0 ' + (done ? 'bg-emeraldaccent text-obsidian' : 'bg-amberaccent/20 text-amber-600 dark:text-amberaccent') + '">' + (done ? '✓' : '+15 XP') + '</button></div>';
    }).join('');
  } else {
    body = STORIES.map(st =>
      '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-3xl p-4 space-y-2.5">' +
        '<div class="flex justify-between items-center"><span class="text-[10px] font-extrabold text-skyaccent">' + st.level + '</span>' +
        '<button onclick="speakText(this.closest(\'.rounded-3xl\').querySelector(\'.story-txt\').innerText,0.9)" class="text-[10px] font-bold bg-skyaccent/15 text-skyaccent px-2 py-1 rounded-lg">🔊 Escuchar</button></div>' +
        '<h3 class="text-sm font-black">' + esc(st.title) + '</h3>' +
        '<p class="story-txt text-xs leading-relaxed text-slate-600 dark:text-slate-300">' + st.text + '</p>' +
        '<div class="pt-2 border-t border-slate-200 dark:border-borderdark space-y-1.5">' +
          '<p class="text-[11px] font-bold">' + esc(st.q) + '</p>' +
          st.opts.map((o, i) => '<button onclick="showToast(\'' + (i === st.ans ? '✅ ¡Correcto!' : '❌ Intenta de nuevo') + '\')" class="w-full text-left text-[11px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-elevated border border-slate-200 dark:border-borderdark">' + esc(o) + '</button>').join('') +
        '</div></div>'
    ).join('');
  }

  el.innerHTML = '<div class="animate-view space-y-3">' + subNav + body + '</div>';
  el.querySelectorAll('.dict-word').forEach(span => {
    span.onclick = () => { speakText(span.dataset.w, 0.9); showToast('📖 ' + span.dataset.w + ': ' + span.dataset.t); };
  });
}

function learnWord(w) {
  if (!state.learnedWords.includes(w)) {
    state.learnedWords.push(w);
    addXP(5, 'Palabra aprendida +5 XP 📚');
  }
  renderInmersion(document.getElementById('main-content'));
}

function completeReco(id) {
  if (!state.completedRecos.includes(id)) {
    state.completedRecos.push(id);
    addXP(15, 'Tip completado +15 XP 🌟');
  }
  renderInmersion(document.getElementById('main-content'));
}

/* =========================================================================
   TAB 5: NOTAS (CUADERNO PERSONALIZABLE)
   ========================================================================= */
function renderNotas(el) {
  const list = state.notes.filter(n => n.title.toLowerCase().includes(noteSearch) || n.body.toLowerCase().includes(noteSearch) || n.tag.toLowerCase().includes(noteSearch));
  el.innerHTML =
    '<div class="animate-view space-y-3">' +
      '<div class="flex gap-2">' +
        '<input type="text" value="' + esc(noteSearch) + '" oninput="noteSearch=this.value.toLowerCase();renderNotas(document.getElementById(\'main-content\'))" placeholder="Buscar en mis notas..." class="flex-1 bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-2xl px-3.5 py-2.5 text-xs" />' +
        '<button onclick="openNoteModal()" class="bg-skyaccent text-obsidian font-extrabold text-xs px-4 rounded-2xl">+ Nota</button>' +
      '</div>' +
      '<div class="space-y-2.5">' +
        (list.length ? list.map(n =>
          '<div class="bg-white dark:bg-surface border border-slate-200 dark:border-borderdark rounded-2xl p-3.5 space-y-1.5">' +
            '<div class="flex items-center justify-between">' +
              '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigoaccent/15 text-indigoaccent">#' + esc(n.tag) + '</span>' +
              '<div class="flex gap-2">' +
                '<button onclick="toggleFavNote(\'' + n.id + '\')" class="text-sm">' + (n.fav ? '⭐' : '☆') + '</button>' +
                '<button onclick="deleteNote(\'' + n.id + '\')" class="text-xs text-red-400 font-bold">Eliminar</button>' +
              '</div>' +
            '</div>' +
            '<p class="text-xs font-black">' + esc(n.title) + '</p>' +
            '<p class="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line">' + esc(n.body) + '</p>' +
          '</div>'
        ).join('') : '<p class="text-center text-xs text-slate-400 py-8">No hay notas aún. ¡Crea la primera!</p>') +
      '</div>' +
    '</div>';
}

function openNoteModal() {
  openModal(
    '<div class="space-y-3">' +
      '<div class="flex justify-between items-center"><h3 class="text-base font-black">Nueva Nota</h3><button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-elevated font-bold">✕</button></div>' +
      '<input id="n-title" placeholder="Título (ej. Regla de since vs for)" class="w-full bg-slate-50 dark:bg-obsidian border border-slate-200 dark:border-borderdark rounded-xl p-2.5 text-xs" />' +
      '<input id="n-tag" placeholder="Etiqueta (ej. TOEFL, Gramática)" class="w-full bg-slate-50 dark:bg-obsidian border border-slate-200 dark:border-borderdark rounded-xl p-2.5 text-xs" />' +
      '<textarea id="n-body" rows="4" placeholder="Escribe tu regla, ejemplo o error común..." class="w-full bg-slate-50 dark:bg-obsidian border border-slate-200 dark:border-borderdark rounded-xl p-2.5 text-xs"></textarea>' +
      '<button onclick="saveNewNote()" class="w-full bg-emeraldaccent text-obsidian font-extrabold text-xs py-3 rounded-xl">Guardar Nota (+10 XP)</button>' +
    '</div>'
  );
}

function saveNewNote() {
  const title = document.getElementById('n-title').value.trim();
  const tag = document.getElementById('n-tag').value.trim() || 'General';
  const body = document.getElementById('n-body').value.trim();
  if (!title || !body) { showToast('Completa título y contenido'); return; }
  state.notes.unshift({ id: 'n' + Date.now(), title, tag, body, fav: false });
  addXP(10, 'Nota guardada +10 XP 📓');
  closeModal();
  renderNotas(document.getElementById('main-content'));
}

function toggleFavNote(id) {
  const n = state.notes.find(x => x.id === id);
  if (n) n.fav = !n.fav;
  saveState();
  renderNotas(document.getElementById('main-content'));
}

function deleteNote(id) {
  state.notes = state.notes.filter(x => x.id !== id);
  saveState();
  renderNotas(document.getElementById('main-content'));
}

/* =========================================================================
   INIT
   ========================================================================= */
window.addEventListener('DOMContentLoaded', () => {
  updateStreak();
  applyTheme();
  updateHeader();
  startStudyTimer();
  switchTab(state.activeTab || 'ruta');
});