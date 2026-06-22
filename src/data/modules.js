export const modules = [
  {
    id: 'celula',
    emoji: '🧫',
    title: 'La célula',
    subtitle: 'Explora la unidad básica de la vida',
    description: 'Conoce las partes de una célula eucariota y pon a prueba lo aprendido con un juego.',
    color: '#0d7377'
  },
  {
    id: 'origen',
    emoji: '🌍',
    title: 'Origen de la vida',
    subtitle: '¿Cómo aparecieron las primeras células?',
    description: 'Ordena las fases del origen de la vida en la Tierra.',
    color: '#1a4480'
  },
  {
    id: 'teoria',
    emoji: '📚',
    title: 'Teoría celular',
    subtitle: 'Las 3 ideas fundamentales',
    description: 'Empareja cada postulado de la teoría celular con su significado.',
    color: '#5b21b6'
  },
  {
    id: 'tipos',
    emoji: '🔬',
    title: 'Tipos de células',
    subtitle: 'Procariota vs Eucariota',
    description: 'Clasifica las características según el tipo de célula.',
    color: '#b45309'
  },
  {
    id: 'membrana',
    emoji: '🚪',
    title: 'Membrana celular',
    subtitle: 'Lo que entra y sale de la célula',
    description: 'Elige el mecanismo de transporte correcto para cada sustancia.',
    color: '#be185d'
  },
  {
    id: 'adn',
    emoji: '🧬',
    title: 'ADN y cromosomas',
    subtitle: 'El código de la vida',
    description: 'Completa los pares de bases nitrogenadas del ADN.',
    color: '#0e7490'
  },
  {
    id: 'laboratorio',
    emoji: '🔎',
    title: 'Observación en el laboratorio',
    subtitle: 'Experiencia con el microscopio',
    description: 'Ajusta el microscopio e identifica las estructuras celulares.',
    color: '#4338ca'
  },
  {
    id: 'arn',
    emoji: '🧬',
    title: 'ADN y ARN',
    subtitle: 'Los ácidos nucleicos',
    description: 'Clasifica las características del ADN y del ARN.',
    color: '#7c3aed'
  }
]

export const cellReading = {
  introduction: 'La célula es la unidad fundamental de la vida. Es la estructura más pequeña que puede realizar las tres funciones vitales: nutrición (obtener energía), relación (responder al entorno) y reproducción (generar copias de sí misma). Todos los seres vivos estamos formados por células, desde las bacterias más simples hasta los seres humanos, que tenemos billones de ellas.',
  sections: [
    {
      title: '🧫 ¿Qué es una célula?',
      text: 'La célula es como una pequeña fábrica: tiene un centro de control (el núcleo), centrales de energía (mitocondrias), sistemas de transporte (retículo endoplasmático), empaquetado y envío (aparato de Golgi), reciclaje (lisosomas) y una barrera protectora (membrana celular). Cada parte, llamada organelo, cumple una función específica y todas trabajan juntas para mantener la célula viva y funcionando.'
    },
    {
      title: '🔬 Tipos de células',
      text: 'Existen dos grandes tipos de células. Las procariotas (bacterias y arqueas) son más simples, no tienen núcleo definido y su ADN flota libre en el citoplasma. Las eucariotas (animales, plantas, hongos y protistas) son más complejas, tienen un núcleo verdadero que protege el ADN y poseen organelos membranosos especializados. Las células eucariotas pueden ser 10 veces más grandes que las procariotas.'
    },
    {
      title: '⚡ Las centrales de energía: mitocondrias',
      text: 'Las mitocondrias son los "motores" de la célula. Transforman los nutrientes (glucosa) en ATP (trifosfato de adenosina), la molécula que usamos como combustible para todas las actividades celulares. Tienen su propio ADN y se cree que originalmente eran bacterias que fueron "engullidas" por células más grandes hace millones de años (teoría endosimbiótica).'
    },
    {
      title: '🏭 El sistema de producción: retículo y Golgi',
      text: 'El retículo endoplasmático (RE) es una red de membranas donde se fabrican proteínas (RE rugoso, cubierto de ribosomas) y lípidos (RE liso). Luego, el aparato de Golgi recibe estas moléculas, las modifica, las clasifica y las empaqueta en vesículas para enviarlas a su destino final: dentro de la célula o fuera de ella. Es como el departamento de envíos de una empresa.'
    },
    {
      title: '🧼 Reciclaje celular: lisosomas y peroxisomas',
      text: 'Los lisosomas son los "encargados de limpieza" de la célula. Contienen enzimas digestivas que descomponen residuos, bacterias invasoras y partes dañadas. Los peroxisomas, por su parte, desintoxican sustancias peligrosas (como el alcohol) y descomponen ácidos grasos. Ambos son esenciales para mantener la célula limpia y saludable.'
    },
    {
      title: '🧬 El centro de control: el núcleo',
      text: 'El núcleo es el "cerebro" de la célula. Está rodeado por una membrana nuclear que protege el ADN, el manual de instrucciones de la célula. Dentro del núcleo se encuentra el nucléolo, donde se fabrican los ribosomas. El núcleo controla todas las actividades celulares, desde la digestión hasta la división celular, y contiene toda la información genética del organismo.'
    }
  ],
  conclusion: 'La célula eucariota es una maravilla de la ingeniería natural. Cada organelo cumple una función especializada, y todos trabajan en coordinación para mantener la vida. Comprender las partes de la célula y sus funciones es el primer paso para entender cómo funcionamos los seres vivos.'
}

export const cellParts = [
  {
    id: 'nucleolo',
    name: 'Nucleolo',
    emoji: '🔵',
    description: 'Pequeña estructura dentro del núcleo donde se produce el ARN ribosomal (ARNr) y se ensamblan las subunidades de los ribosomas.'
  },
  {
    id: 'nucleo',
    name: 'Núcleo',
    emoji: '🟣',
    description: 'Compartimento rodeado por membrana que contiene el material genético (ADN) en forma de cromatina y controla las actividades de la célula.'
  },
  {
    id: 'mitocondria',
    name: 'Mitocondria',
    emoji: '🟠',
    description: 'Organelo encargado de la respiración celular; transforma nutrientes en ATP, la molécula que proporciona energía a la célula.'
  },
  {
    id: 'peroxisoma',
    name: 'Peroxisoma',
    emoji: '🟢',
    description: 'Organelo que descompone sustancias tóxicas y realiza reacciones de detoxificación mediante enzimas como la catalasa.'
  },
  {
    id: 'reticulo_liso',
    name: 'Retículo endoplasmático liso',
    emoji: '〰️',
    description: 'Red de membranas sin ribosomas adheridos; participa en la síntesis de lípidos, el metabolismo de carbohidratos y la detoxificación.'
  },
  {
    id: 'citoplasma',
    name: 'Citoplasma',
    emoji: '💧',
    description: 'Sustancia gelatinosa que llena la célula entre el núcleo y la membrana; contiene organelos y es el lugar donde ocurren muchas reacciones químicas.'
  },
  {
    id: 'lisosoma',
    name: 'Lisosoma',
    emoji: '🔴',
    description: 'Vesícula con enzimas digestivas que descompone residuos, bacterias invasoras y partes dañadas de la célula.'
  },
  {
    id: 'ribosoma',
    name: 'Ribosoma',
    emoji: '🩷',
    description: 'Pequeña estructura no membranosa donde se sintetizan las proteínas a partir de la información del ARN mensajero.'
  },
  {
    id: 'reticulo_rugoso',
    name: 'Retículo endoplasmático rugoso',
    emoji: '📎',
    description: 'Porción del retículo endoplasmático cubierta de ribosomas; sintetiza proteínas destinadas a ser secretadas o insertadas en membranas.'
  },
  {
    id: 'centrosoma',
    name: 'Centrosoma',
    emoji: '⭐',
    description: 'Región del citoplasma donde se organizan los centriolos; participa en la división celular formando el huso mitótico.'
  },
  {
    id: 'membrana',
    name: 'Membrana celular',
    emoji: '🛡️',
    description: 'Capa externa semipermeable que delimita la célula, la protege y regula el paso de sustancias hacia adentro y hacia afuera.'
  },
  {
    id: 'golgi',
    name: 'Aparato de Golgi',
    emoji: '📦',
    description: 'Conjunto de sacos aplanados que modifica, empaqueta y distribuye proteínas y lípidos hacia su destino dentro o fuera de la célula.'
  }
]

export const originReading = {
  introduction: 'Hace aproximadamente 4.000 millones de años, la Tierra era un lugar muy diferente al que conocemos hoy. No había oxígeno libre, la superficie estaba cubierta de océanos primitivos y la actividad volcánica era constante. Fue en este contexto donde ocurrió uno de los eventos más extraordinarios de la historia: el origen de la vida.',
  sections: [
    {
      title: '🌋 La Tierra primitiva',
      text: 'La Tierra primitiva tenía una atmósfera compuesta por gases como metano (CH₄), amoníaco (NH₃), vapor de agua (H₂O) e hidrógeno (H₂). No había oxígeno libre. Las constantes tormentas eléctricas, la radiación ultravioleta y la actividad volcánica proporcionaban energía para que estos gases reaccionaran y formaran moléculas orgánicas simples, como aminoácidos y nucleótidos, en los océanos primitivos. Este proceso se conoce como síntesis prebiótica.'
    },
    {
      title: '🧪 Los primeros ladrillos de la vida',
      text: 'Las moléculas orgánicas simples comenzaron a agruparse en el agua formando estructuras llamadas coacervados y microesferas. Estas eran como pequeñas gotitas que flotaban en el océano primitivo, con una especie de membrana rudimentaria alrededor. Dentro de estos coacervados, las moléculas podían interactuar entre sí protegidas del medio externo, creando un ambiente propicio para reacciones químicas más complejas.'
    },
    {
      title: '🧬 El ARN: la primera molécula con memoria',
      text: 'Uno de los avances más importantes fue la aparición de moléculas de ARN con capacidad de autorreplicarse. Por primera vez existía una molécula que podía almacenar información genética y crear copias de sí misma. Aunque estas copias no eran perfectas (a veces tenían errores), eso mismo permitió la evolución: las copias con cambios favorables sobrevivían mejor y se multiplicaban más.'
    },
    {
      title: '🛡️ El nacimiento de la membrana celular',
      text: 'Con el tiempo, se desarrollaron membranas primitivas hechas de lípidos (grasas) que encapsularon moléculas de ARN y otras sustancias. Estas membranas permitían controlar qué entraba y qué salía del compartimento, creando un ambiente interno estable. Así surgieron los primeros protobiontes, estructuras con muchas características de vida pero que aún no eran verdaderas células.'
    },
    {
      title: '🦠 La primera célula: la procariota',
      text: 'Hace unos 3.500 millones de años apareció la primera célula procariota. Era un organismo unicelular simple, sin núcleo definido (su ADN flotaba libre en el citoplasma), y podía nutrirse, crecer y reproducirse por sí misma. Estas primeras bacterias fueron las únicas habitantes de la Tierra durante más de mil millones de años y son las responsables de haber producido el oxígeno que hoy respiramos.'
    },
    {
      title: '🔬 El salto a las células eucariotas',
      text: 'Hace aproximadamente 2.000 millones de años, ocurrió otro evento extraordinario: una célula procariota grande engulló a una bacteria más pequeña sin digerirla. En lugar de eso, la bacteria más pequeña se convirtió en un organelo dentro de la célula grande: una mitocondria. Así nacieron las primeras células eucariotas, con núcleo verdadero y organelos especializados. Este proceso se llama endosimbiosis.'
    }
  ],
  conclusion: 'La célula es la unidad fundamental de la vida. Es la estructura más pequeña que puede realizar todas las funciones vitales: nutrición, relación y reproducción. Todos los seres vivos estamos formados por células. Las células procariotas (las primeras en aparecer) son más simples y no tienen núcleo. Las células eucariotas son más complejas y tienen su material genético encerrado dentro de un núcleo, además de organelos especializados que permiten funciones más avanzadas.'
}

export const originPhases = [
  { id: 1, text: 'Formación de moléculas orgánicas simples (aminoácidos, nucleótidos)', order: 1 },
  { id: 2, text: 'Agrupación en coacervados y microesferas', order: 2 },
  { id: 3, text: 'Aparición de moléculas autorreplicantes (ARN)', order: 3 },
  { id: 4, text: 'Desarrollo de membranas primitivas', order: 4 },
  { id: 5, text: 'Primera célula procariota', order: 5 },
  { id: 6, text: 'Evolución hacia células eucariotas', order: 6 }
]

export const cellTheoryReading = {
  introduction: 'La teoría celular es uno de los pilares fundamentales de la biología moderna. Al igual que la teoría atómica en química o la teoría de la evolución, la teoría celular unifica nuestra comprensión de todos los seres vivos. Fue desarrollada entre los siglos XVII y XIX gracias al trabajo de varios científicos que, con sus microscopios, comenzaron a descubrir un mundo invisible pero fascinante.',
  sections: [
    {
      title: '🔍 El descubrimiento de la célula',
      text: 'En 1665, el científico inglés Robert Hooke utilizó un microscopio rudimentario para observar una lámina delgada de corcho. Lo que vio lo sorprendió: pequeñas cavidades parecidas a las celdas de un panal. Hooke las llamó "cellulae" (del latín, "cuartos pequeños"), y así nació el término "célula". Aunque lo que Hooke observó en realidad eran paredes celulares de células vegetales muertas, su descubrimiento abrió la puerta a un nuevo mundo.'
    },
    {
      title: '👁️ Los primeros observadores',
      text: 'Pocos años después, el holandés Anton van Leeuwenhoek, usando microscopios de su propia fabricación que alcanzaban aumentos de hasta 300×, descubrió un universo microscópico lleno de vida. Fue el primero en observar bacterias, protozoos, espermatozoides y glóbulos rojos. Llamó a estos pequeños organismos "animálculos". Sus observaciones demostraron que existía vida invisible al ojo humano.'
    },
    {
      title: '🌱 Schleiden y las plantas',
      text: 'En 1838, el botánico alemán Matthias Schleiden estudió tejidos vegetales y llegó a una conclusión revolucionaria: todas las plantas estaban formadas por células. Schleiden observó que cada célula vegetal parecía llevar una vida independiente, aunque formara parte de un organismo mayor. Propuso que la célula era la unidad básica de estructura en las plantas.'
    },
    {
      title: '🐑 Schwann y los animales',
      text: 'Un año después, en 1839, el zoólogo alemán Theodor Schwann extendió las observaciones de Schleiden al reino animal. Schwann estudió tejidos de renacuajos, cerdos y otros animales, y confirmó que también estaban compuestos por células. Juntos, Schleiden y Schwann formularon los dos primeros postulados de la teoría celular: que todos los seres vivos están formados por células y que la célula es la unidad básica de la vida.'
    },
    {
      title: '🔄 Virchow y el origen de las células',
      text: 'En 1855, el médico alemán Rudolf Virchow completó la teoría celular con una idea fundamental: "Omnis cellula e cellula" — toda célula proviene de otra célula preexistente. Esto significaba que la vida no surgía espontáneamente de materia inerte (como se creía antiguamente), sino que se transmitía de generación en generación a través de la división celular. Este fue el tercer y último postulado.'
    },
    {
      title: '🧬 La teoría celular en la actualidad',
      text: 'Hoy, la teoría celular se ha ampliado con los avances de la biología molecular. Sabemos que el ADN es el material hereditario, que todas las células comparten un código genético universal, que la energía fluye a través de las células en forma de ATP, y que las células de organismos multicelulares se especializan y organizan en tejidos, órganos y sistemas. La teoría celular sigue siendo la base sobre la que se construye toda la biología moderna.'
    }
  ],
  conclusion: 'La teoría celular se resume en tres postulados fundamentales: 1) Todos los seres vivos están formados por células. 2) La célula es la unidad estructural y funcional de todos los organismos. 3) Toda célula proviene de otra célula preexistente. Estos principios, que hoy nos parecen evidentes, fueron descubrimientos revolucionarios que transformaron para siempre nuestra comprensión de la vida.'
}

export const cellTheoryItems = [
  {
    id: 'post1',
    postulate: 'Todos los seres vivos están formados por células',
    match: 'Un hongo, una planta y un animal están compuestos por millones de células.'
  },
  {
    id: 'post2',
    postulate: 'La célula es la unidad estructural y funcional de la vida',
    match: 'Cada célula realiza procesos vitales como nutrición, respiración y reproducción.'
  },
  {
    id: 'post3',
    postulate: 'Toda célula proviene de otra célula preexistente',
    match: 'Las células se dividen (mitosis) para dar origen a células hijas idénticas.'
  }
]

export const cellTypesReading = {
  introduction: 'Existen dos grandes tipos de células que conforman todos los seres vivos: las procariotas y las eucariotas. La principal diferencia entre ellas es la presencia de un núcleo definido. Mientras que las procariotas son más simples y antiguas, las eucariotas son más complejas y aparecieron después mediante un proceso llamado endosimbiosis.',
  procariota: {
    title: '🦠 Célula Procariota',
    text: 'Las células procariotas son las formas de vida más antiguas del planeta, aparecieron hace unos 3.500 millones de años. Son organismos unicelulares que no poseen un núcleo definido; su ADN se encuentra libre en el citoplasma en una región llamada nucleoide. Carecen de organelos membranosos (como mitocondrias, retículo endoplasmático o aparato de Golgi). Su tamaño es pequeño, entre 1 y 10 micrómetros. Incluyen a las bacterias y las arqueas.',
    features: ['Sin núcleo definido (ADN en nucleoide)', 'Sin organelos membranosos', 'Tamaño pequeño (1–10 μm)', 'Pared celular de peptidoglicano', 'Reproducción por fisión binaria', 'Bacterias y arqueas'],
    image: 'procariota.jpg'
  },
  eucariota: {
    title: '🧫 Célula Eucariota',
    text: 'Las células eucariotas aparecieron hace aproximadamente 2.000 millones de años a partir de la endosimbiosis de células procariotas. Son más grandes y complejas, con un núcleo verdadero rodeado por una membrana nuclear que protege el ADN organizado en cromosomas. Poseen organelos membranosos especializados como mitocondrias (producción de energía), retículo endoplasmático (síntesis de proteínas y lípidos), aparato de Golgi (empaquetamiento) y lisosomas (digestión). Pueden ser unicelulares o formar organismos pluricelulares.',
    features: ['Núcleo con membrana nuclear', 'ADN organizado en cromosomas', 'Organelos membranosos', 'Tamaño grande (10–100 μm)', 'División por mitosis o meiosis', 'Animales, plantas, hongos y protistas'],
    image: 'celula.jpg'
  },
  comparison: [
    { feature: 'Núcleo', procariota: 'No tiene (nucleoide)', eucariota: 'Sí, con membrana nuclear' },
    { feature: 'ADN', procariota: 'Circular, libre', eucariota: 'Lineal, en cromosomas' },
    { feature: 'Tamaño', procariota: '1–10 μm', eucariota: '10–100 μm' },
    { feature: 'Organelos', procariota: 'No tiene', eucariota: 'Sí (mitocondrias, Golgi, etc.)' },
    { feature: 'Ribosomas', procariota: '70S', eucariota: '80S' },
    { feature: 'Pared celular', procariota: 'Peptidoglicano', eucariota: 'Celulosa (plantas) o quitina (hongos)' },
    { feature: 'Reproducción', procariota: 'Fisión binaria', eucariota: 'Mitosis / Meiosis' },
    { feature: 'Ejemplos', procariota: 'Bacterias, arqueas', eucariota: 'Animales, plantas, hongos, protistas' }
  ]
}

export const cellFeatures = [
  { id: 1, text: 'No tiene núcleo definido', type: 'procariota' },
  { id: 2, text: 'ADN libre en el citoplasma (nucleoide)', type: 'procariota' },
  { id: 3, text: 'Organismos más antiguos (bacterias, arqueas)', type: 'procariota' },
  { id: 4, text: 'Tamaño pequeño (1–10 μm)', type: 'procariota' },
  { id: 5, text: 'Núcleo rodeado por membrana nuclear', type: 'eucariota' },
  { id: 6, text: 'ADN organizado en cromosomas', type: 'eucariota' },
  { id: 7, text: 'Presencia de organelos membranosos', type: 'eucariota' },
  { id: 8, text: 'Animales, plantas, hongos y protistas', type: 'eucariota' }
]

export const membraneReading = {
  introduction: 'La membrana celular es una estructura fascinante que rodea todas las células, actuando como una barrera inteligente que decide qué entra y qué sale. Está compuesta principalmente por una doble capa de fosfolípidos con proteínas incrustadas que funcionan como puertas, canales y receptores. Esta estructura se conoce como el modelo de mosaico fluido.',
  sections: [
    {
      title: '🛡️ Estructura de la membrana',
      text: 'La membrana celular está formada por una bicapa de fosfolípidos. Cada fosfolípido tiene una cabeza hidrofílica (que ama el agua) y dos colas hidrofóbicas (que repelen el agua). Las cabezas miran hacia el exterior e interior de la célula (donde hay agua), mientras que las colas se orientan hacia el interior de la membrana, creando una barrera impermeable a sustancias solubles en agua. En esta bicapa flotan proteínas, colesterol y carbohidratos que le dan funcionalidad.'
    },
    {
      title: '🚪 El modelo de mosaico fluido',
      text: 'Propuesto por Singer y Nicolson en 1972, este modelo describe la membrana como un mosaico dinámico donde las proteínas se mueven libremente dentro de la bicapa lipídica, como balsas en un lago. Las proteínas de membrana pueden ser integrales (atraviesan toda la membrana) o periféricas (se adhieren a un lado). Este movimiento constante permite que la membrana sea flexible y pueda repararse, fusionarse y cambiar de forma.'
    },
    {
      title: '🌊 Transporte pasivo: sin gastar energía',
      text: 'El transporte pasivo no requiere energía porque las moléculas se mueven a favor de su gradiente de concentración (de donde hay más a donde hay menos). Incluye: Difusión simple (moléculas pequeñas como O₂ y CO₂ atraviesan directamente la membrana), Difusión facilitada (moléculas más grandes como glucosa usan proteínas transportadoras) y Ósmosis (paso de agua a través de la membrana hacia donde hay mayor concentración de sales).'
    },
    {
      title: '⚡ Transporte activo: con gasto de energía',
      text: 'El transporte activo requiere energía en forma de ATP para mover sustancias en contra de su gradiente de concentración (de donde hay menos a donde hay más). Un ejemplo clásico es la bomba de sodio-potasio, que expulsa iones de sodio (Na⁺) de la célula e introduce iones de potasio (K⁺) contra sus gradientes, manteniendo el equilibrio eléctrico de la célula.'
    },
    {
      title: '🧳 Endocitosis y Exocitosis',
      text: 'Para transportar partículas grandes, la célula utiliza mecanismos especiales: En la endocitosis, la membrana se invagina (se pliega hacia adentro) para englobar sustancias del exterior, formando una vesícula. Si engloba líquido se llama pinocitosis, y si engloba partículas sólidas se llama fagocitosis. En la exocitosis, las vesículas se fusionan con la membrana para liberar su contenido al exterior, como cuando una célula libera hormonas o neurotransmisores.'
    }
  ],
  conclusion: 'La membrana celular no es solo una barrera, sino un filtro selectivo inteligente que regula el intercambio de sustancias, se comunica con otras células y mantiene el equilibrio interno (homeostasis). Comprender cómo funciona es fundamental para entender cómo las células se nutren, se comunican y se protegen.'
}

export const transportQuestions = [
  {
    id: 1,
    scenario: 'El oxígeno entra a la célula porque hay más fuera que dentro.',
    options: ['Difusión simple', 'Transporte activo', 'Endocitosis'],
    correct: 0,
    explanation: 'La difusión simple mueve moléculas de mayor a menor concentración sin gastar energía.'
  },
  {
    id: 2,
    scenario: 'La célula absorbe una gota de agua con nutrientes rodeándola con membrana.',
    options: ['Exocitosis', 'Pinocitosis', 'Difusión facilitada'],
    correct: 1,
    explanation: 'La pinocitosis es un tipo de endocitosis donde la célula "bebe" líquido del exterior.'
  },
  {
    id: 3,
    scenario: 'El ion sodio entra contra su gradiente usando ATP.',
    options: ['Transporte activo', 'Ósmosis', 'Difusión simple'],
    correct: 0,
    explanation: 'El transporte activo requiere energía (ATP) para mover sustancias contra el gradiente.'
  },
  {
    id: 4,
    scenario: 'El agua atraviesa la membrana hacia donde hay más sales.',
    options: ['Ósmosis', 'Endocitosis', 'Difusión simple de proteínas'],
    correct: 0,
    explanation: 'La ósmosis es el paso de agua a través de una membrana semipermeable.'
  },
  {
    id: 5,
    scenario: 'La célula libera hormonas empaquetadas en vesículas.',
    options: ['Exocitosis', 'Pinocitosis', 'Transporte activo'],
    correct: 0,
    explanation: 'La exocitosis expulsa sustancias grandes fusionando vesículas con la membrana.'
  }
]

export const dnaReading = {
  introduction: 'El ADN (ácido desoxirribonucleico) es la molécula más importante de la vida. Contiene toda la información genética necesaria para que un organismo se desarrolle, viva y se reproduzca. Es como un manual de instrucciones escrito en un código de solo cuatro letras: A, T, G y C.',
  sections: [
    {
      title: '🧬 La estructura de la doble hélice',
      text: 'El ADN tiene una estructura de doble hélice, como una escalera retorcida. Los "pasamanos" están formados por moléculas de azúcar (desoxirribosa) y fosfato. Los "peldaños" son pares de bases nitrogenadas unidas por puentes de hidrógeno. Las bases siempre se emparejan de forma específica: Adenina (A) con Timina (T) y Guanina (G) con Citosina (C). Este emparejamiento complementario es la clave de la replicación del ADN.'
    },
    {
      title: '🔑 El código genético',
      text: 'La información en el ADN está codificada en secuencias de tres bases llamadas codones. Cada codón instruye a la célula para agregar un aminoácido específico a una proteína. Con solo 4 bases (A, T, G, C) organizadas en grupos de 3, se pueden generar 64 codones diferentes, más que suficientes para codificar los 20 aminoácidos que forman todas las proteínas de los seres vivos.'
    },
    {
      title: '📦 Los cromosomas: ADN empaquetado',
      text: 'El ADN humano mide aproximadamente 2 metros de largo si se estira, pero está empaquetado dentro del núcleo de la célula, que es 100.000 veces más pequeño. Para lograrlo, el ADN se enrolla alrededor de proteínas llamadas histonas, formando nucleosomas que se pliegan una y otra vez hasta formar cromosomas. Los humanos tenemos 46 cromosomas (23 pares) en cada célula.'
    },
    {
      title: '🔄 La replicación del ADN',
      text: 'Cuando una célula se divide, el ADN debe copiarse para que cada célula hija reciba una copia completa. La enzima ADN polimerasa "abre" la doble hélice y utiliza cada hebra como molde para construir una nueva hebra complementaria. Como las bases se emparejan de forma específica (A↔T, G↔C), cada nueva molécula de ADN es idéntica a la original. Este proceso es asombrosamente preciso: solo ocurre 1 error por cada 10.000 millones de bases.'
    },
    {
      title: '🧪 El descubrimiento del ADN',
      text: 'En 1953, James Watson y Francis Crick, basándose en los datos de difracción de rayos X de Rosalind Franklin, propusieron el modelo de la doble hélice del ADN. Este descubrimiento, que les valió el Premio Nobel en 1962 (aunque Franklin no fue reconocida), revolucionó la biología y abrió las puertas a la ingeniería genética, la medicina molecular y la comprensión de las enfermedades hereditarias.'
    },
    {
      title: '🧬 Del ADN a las proteínas',
      text: 'El flujo de la información genética sigue un camino llamado el dogma central de la biología molecular: el ADN se transcribe a ARN mensajero (ARNm) en el núcleo, y luego el ARNm se traduce a proteínas en los ribosomas del citoplasma. Las proteínas son las que realmente ejecutan las funciones celulares: son enzimas, anticuerpos, receptores y componentes estructurales. En resumen, el ADN almacena la información, pero las proteínas hacen el trabajo.'
    }
  ],
  conclusion: 'El ADN es el lenguaje de la vida. Con solo cuatro letras (A, T, G, C) escritas en secuencias de miles de millones de bases, el ADN contiene las instrucciones para construir y mantener cada ser vivo. Comprender cómo funciona el ADN y cómo se organiza en cromosomas es esencial para entender la herencia, la evolución y el funcionamiento de todos los organismos.'
}

export const dnaPairs = [
  { left: 'A', right: null, answer: 'T' },
  { left: 'G', right: null, answer: 'C' },
  { left: 'T', right: null, answer: 'A' },
  { left: 'C', right: null, answer: 'G' },
  { left: 'A', right: null, answer: 'T' },
  { left: 'G', right: null, answer: 'C' }
]

export const microscopeReading = {
  introduction: 'El microscopio es una de las herramientas más importantes en biología. Nos permite observar estructuras que son invisibles al ojo humano, abriendo una ventana al fascinante mundo microscópico de las células y los microorganismos. Aprender a usarlo correctamente es esencial para cualquier científico.',
  sections: [
    {
      title: '🔬 Historia del microscopio',
      text: 'El primer microscopio fue construido por el holandés Zacharias Janssen en 1590. Sin embargo, fue Anton van Leeuwenhoek quien, a finales del siglo XVII, fabricó microscopios de una sola lente capaces de aumentar hasta 300 veces, permitiéndole descubrir bacterias, protozoos y glóbulos rojos. Robert Hooke también fue pionero al publicar "Micrographia" en 1665, el primer libro dedicado a observaciones microscópicas.'
    },
    {
      title: '⚙️ Partes del microscopio óptico',
      text: 'El microscopio óptico compuesto tiene varias partes clave: el ocular (lente por donde se mira, generalmente 10×), los objetivos (lentes de diferentes aumentos: 4×, 10×, 40×, 100×) montados en el revólver, la platina (donde se coloca la muestra), los tornillos de enfoque (macrométrico para enfoque grueso y micrométrico para enfoque fino), el condensador (concentra la luz sobre la muestra), el diafragma (regula la cantidad de luz) y la fuente de iluminación (lámpara LED o espejo).'
    },
    {
      title: '📋 Paso 1: Preparación de la muestra',
      text: 'Para observar al microscopio, primero debes preparar la muestra. Coloca el objeto a observar (por ejemplo, una capa fina de epidermis de cebolla o una gota de sangre) sobre un portaobjetos de vidrio. Agrega una gota de agua o colorante (como azul de metileno) para teñir las estructuras y facilitar su observación. Cubre suavemente con un cubreobjetos para evitar que se seque y para proteger la lente del objetivo.'
    },
    {
      title: '🎯 Paso 2: Enfoque con objetivo de menor aumento',
      text: 'Coloca la muestra en la platina y asegúrala con las pinzas metálicas. Gira el revólver para seleccionar el objetivo de menor aumento (4×). Usa el tornillo macrométrico para bajar el objetivo hasta casi tocar el cubreobjetos (mirando desde el lado, no por el ocular). Luego mira por el ocular y gira el macrométrico lentamente hacia atrás hasta que la muestra comience a verse. Finalmente, usa el tornillo micrométrico para afinar el enfoque hasta obtener una imagen nítida.'
    },
    {
      title: '🔄 Paso 3: Aumento progresivo y enfoque fino',
      text: 'Una vez enfocada la muestra con el objetivo de 4×, gira el revólver para pasar al objetivo de 10×. Solo debes usar el tornillo micrométrico para reajustar el enfoque (nunca el macrométrico con objetivos grandes, podrías romper el cubreobjetos). Repite el proceso para el objetivo de 40× si deseas mayor detalle. Recuerda que a mayor aumento, menor es el campo de visión y se necesita más luz, así que ajusta el diafragma para dejar pasar más luz.'
    },
    {
      title: '🧪 Observación de células animales',
      text: 'Las células animales son ideales para observar al microscopio. No tienen pared celular como las vegetales, por lo que su forma puede ser más irregular. Estructuras como la membrana celular (el límite de la célula), el núcleo (la estructura más grande y visible, especialmente si se tiñe), el citoplasma (el espacio interno), las mitocondrias (pequeños gránulos) y los lisosomas son identificables con un buen enfoque. Una muestra de epitelio bucal teñido con azul de metileno es perfecta para empezar.'
    }
  ],
  conclusion: 'Usar el microscopio requiere paciencia y práctica. La clave está en comenzar con aumentos bajos, enfocar correctamente con el macrométrico, luego refinar con el micrométrico, y solo entonces aumentar el aumento. Cada estructura celular tiene un rango de enfoque óptimo donde se ve con mayor claridad. ¡Sigue practicando y descubrirás un mundo fascinante!'
}

export const microscopeStructures = [
  { id: 'membrana', name: 'Membrana celular', minFocus: 20, maxFocus: 100 },
  { id: 'nucleo', name: 'Núcleo', minFocus: 40, maxFocus: 100 },
  { id: 'nucleolo', name: 'Nucléolo', minFocus: 55, maxFocus: 90 },
  { id: 'citoplasma', name: 'Citoplasma', minFocus: 10, maxFocus: 80 },
  { id: 'mitocondria', name: 'Mitocondria', minFocus: 60, maxFocus: 95 },
  { id: 'ribosoma', name: 'Ribosomas', minFocus: 70, maxFocus: 100 },
  { id: 'golgi', name: 'Aparato de Golgi', minFocus: 50, maxFocus: 85 }
]

export const dnaRnaReading = {
  introduction: 'El ADN y el ARN son los ácidos nucleicos, las moléculas que almacenan y transmiten la información genética. El ADN (ácido desoxirribonucleico) es el depósito permanente de información, mientras que el ARN (ácido ribonucleico) es el mensajero que transporta las instrucciones para fabricar proteínas.',
  sections: [
    {
      title: '🧬 ADN vs ARN: diferencias clave',
      text: 'El ADN tiene una doble hélice, mientras que el ARN es una cadena simple. El ADN contiene desoxirribosa como azúcar y ARN contiene ribosa. El ADN usa las bases A, T, G, C; el ARN usa A, U, G, C (uracilo en lugar de timina). El ADN es más largo y estable; el ARN es más corto y se degrada fácilmente. El ADN está en el núcleo; el ARN viaja entre el núcleo y el citoplasma.'
    },
    {
      title: '📝 Los tres tipos de ARN',
      text: 'Existen tres tipos principales de ARN. El ARN mensajero (ARNm) lleva la copia de un gen desde el núcleo hasta los ribosomas. El ARN de transferencia (ARNt) transporta aminoácidos específicos hasta el ribosoma durante la síntesis de proteínas. El ARN ribosomal (ARNr) forma parte de la estructura de los ribosomas y cataliza la formación de enlaces peptídicos entre aminoácidos.'
    },
    {
      title: '✍️ La transcripción: de ADN a ARN',
      text: 'La transcripción es el proceso mediante el cual la información de un gen en el ADN se copia a una molécula de ARNm. Ocurre en el núcleo de las células eucariotas. La enzima ARN polimerasa se une al ADN, lo abre y construye una cadena de ARN complementaria a la hebra molde de ADN. La Timina (T) del ADN se reemplaza por Uracilo (U) en el ARN. Al finalizar, el ARNm sale del núcleo hacia el citoplasma.'
    },
    {
      title: '🔧 La traducción: de ARN a proteínas',
      text: 'La traducción convierte el lenguaje de los ácidos nucleicos (bases) al lenguaje de las proteínas (aminoácidos). Ocurre en los ribosomas del citoplasma. El ARNm se lee en grupos de tres bases llamados codones. Cada codón le indica al ribosoma qué aminoácido añadir. El ARNt trae el aminoácido correcto según el codón. Así se construye una cadena de aminoácidos que se pliega para formar una proteína funcional.'
    },
    {
      title: '🔑 El código genético universal',
      text: 'El código genético es el diccionario que relaciona los codones del ARNm con los aminoácidos. Es universal: la misma combinación de tres bases codifica el mismo aminoácido en todos los seres vivos, desde una bacteria hasta un humano. Por ejemplo, AUG siempre codifica Metionina (inicio) y UAA, UAG, UGA son codones de parada. De 64 codones posibles, 61 codifican aminoácidos y 3 son de parada.'
    },
    {
      title: '⚠️ Mutaciones: cambios en el ADN',
      text: 'Las mutaciones son cambios en la secuencia del ADN. Pueden ser silenciosas (no cambian la proteína), de sentido (cambian un aminoácido) o sin sentido (crean un codón de parada prematuro). Las mutaciones pueden ser causadas por errores en la replicación, radiación, sustancias químicas o virus. Algunas son beneficiosas (permiten la evolución), otras neutras, y otras perjudiciales (causan enfermedades como el cáncer).'
    }
  ],
  conclusion: 'El flujo de la información genética sigue el dogma central de la biología molecular: el ADN se transcribe a ARN, y el ARN se traduce a proteínas. El ADN es la biblioteca maestra, el ARN es el mensajero que copia y entrega las instrucciones, y las proteínas son las obreras que ejecutan el trabajo celular.'
}

export const dnaRnaFeatures = [
  { id: 1, text: 'Tiene doble hélice', type: 'adn' },
  { id: 2, text: 'Contiene desoxirribosa', type: 'adn' },
  { id: 3, text: 'Contiene ribosa', type: 'arn' },
  { id: 4, text: 'Usa uracilo en lugar de timina', type: 'arn' },
  { id: 5, text: 'Es una cadena simple', type: 'arn' },
  { id: 6, text: 'Almacena información genética permanente', type: 'adn' },
  { id: 7, text: 'Transporta información para fabricar proteínas', type: 'arn' },
  { id: 8, text: 'Tiene las bases A, T, G, C', type: 'adn' },
  { id: 9, text: 'Tiene las bases A, U, G, C', type: 'arn' },
  { id: 10, text: 'Forma parte de los ribosomas (ARNr)', type: 'arn' },
  { id: 11, text: 'Se encuentra principalmente en el núcleo', type: 'adn' },
  { id: 12, text: 'Viaja entre el núcleo y el citoplasma', type: 'arn' },
  { id: 13, text: 'Lleva aminoácidos al ribosoma (ARNt)', type: 'arn' },
  { id: 14, text: 'Es más largo y estable', type: 'adn' },
  { id: 15, text: 'Contiene timina', type: 'adn' },
  { id: 16, text: 'Se sintetiza a partir del ADN (transcripción)', type: 'arn' }
]
