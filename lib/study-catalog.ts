import { NT_BOOKS } from './constants';

export interface PlanDayReading {
  day: number;
  title: string;
  passages: Array<{
    book: string;
    chapter: number;
    label: string;
  }>;
  focus: string;
}

export interface StudyPlanItem {
  id: string;
  title: string;
  subtitle: string;
  days: number;
  route: string;
  theme: string;
  readings: PlanDayReading[];
}

export interface BookStudyHighlight {
  name: string;
  code: string;
  desc: string;
  chapter: number;
}

export const DEVOTIONAL_THEMES = [
  { name: 'AMOR', dot: '#B4536A' },
  { name: 'PAZ', dot: '#4D7C6F' },
  { name: 'ESPERANZA', dot: '#6D5A9E' },
  { name: 'FAMILIA', dot: '#B47B38' },
  { name: 'CARÁCTER', dot: '#3E6B89' },
  { name: 'VALENTÍA', dot: '#9A4322' },
  { name: 'ANSIEDAD', dot: '#64748B' },
  { name: 'CONSUELO', dot: '#7C6588' },
  { name: 'FE', dot: '#876222' },
];

function buildNinetyDayNTReadings(): PlanDayReading[] {
  const allChapters: Array<{ book: string; bookName: string; chapter: number; theme: string }> = [];
  for (const b of NT_BOOKS) {
    if (!b.isAvailable) continue;
    for (let ch = 1; ch <= b.chapters; ch++) {
      allChapters.push({
        book: b.code,
        bookName: b.name,
        chapter: ch,
        theme: b.theme,
      });
    }
  }

  const totalDays = 90;
  const days: PlanDayReading[] = [];
  for (let d = 0; d < totalDays; d++) {
    const startIdx = Math.floor((d * allChapters.length) / totalDays);
    const endIdx = Math.floor(((d + 1) * allChapters.length) / totalDays);
    const slice = allChapters.slice(startIdx, Math.max(startIdx + 1, endIdx));
    const first = slice[0];
    const last = slice[slice.length - 1];

    const rangeTitle =
      first.book === last.book
        ? slice.length === 1
          ? `${first.bookName} ${first.chapter}`
          : `${first.bookName} ${first.chapter}–${last.chapter}`
        : `${first.bookName} ${first.chapter} – ${last.bookName} ${last.chapter}`;

    days.push({
      day: d + 1,
      title: rangeTitle,
      passages: slice.map((item) => ({
        book: item.book,
        chapter: item.chapter,
        label: `${item.bookName} ${item.chapter}`,
      })),
      focus: first.theme || 'Lectura continua del Nuevo Testamento',
    });
  }
  return days;
}

export const STUDY_PLANS: StudyPlanItem[] = [
  {
    id: 'd-0',
    title: 'El Sermón del Monte: Vida en el Reino',
    subtitle:
      'Un recorrido pausado por las enseñanzas de Jesús en Mateo 5–7 y sus ecos prácticos en Lucas y Santiago.',
    days: 7,
    route: '/lector/MAT/5',
    theme: 'FE',
    readings: [
      {
        day: 1,
        title: 'Contexto de Mateo y las Bienaventuranzas',
        passages: [
          { book: 'MAT', chapter: 0, label: 'Mateo · Contexto' },
          { book: 'MAT', chapter: 5, label: 'Mateo 5' },
        ],
        focus: 'El carácter de quienes pertenecen al Reino de los cielos y la justicia del corazón.',
      },
      {
        day: 2,
        title: 'Oración secreta y confianza sin afán',
        passages: [{ book: 'MAT', chapter: 6, label: 'Mateo 6' }],
        focus: 'Vivir delante del Padre en lo secreto, el Padre nuestro y la libertad frente a la ansiedad.',
      },
      {
        day: 3,
        title: 'Discernimiento y la roca firme',
        passages: [{ book: 'MAT', chapter: 7, label: 'Mateo 7' }],
        focus: 'Oír y poner en práctica las palabras de Jesús como fundamento inconmovible.',
      },
      {
        day: 4,
        title: 'Misericordia y amor a los enemigos',
        passages: [{ book: 'LUK', chapter: 6, label: 'Lucas 6' }],
        focus: 'El discurso del llano: compasión radical, perdón y árbol conocido por su fruto.',
      },
      {
        day: 5,
        title: 'Sabiduría práctica en medio de la prueba',
        passages: [{ book: 'JAS', chapter: 1, label: 'Santiago 1' }],
        focus: 'Ser hacedores de la palabra y no tan solo oidores que se olvidan.',
      },
      {
        day: 6,
        title: 'La fe que actúa sin favoritismos',
        passages: [{ book: 'JAS', chapter: 2, label: 'Santiago 2' }],
        focus: 'La ley real del amor al prójimo demostrada en obras concretas.',
      },
      {
        day: 7,
        title: 'El amor como cumplimiento pleno',
        passages: [{ book: 'ROM', chapter: 12, label: 'Romanos 12' }],
        focus: 'Mente renovada, servicio humilde y vencer el mal con el bien.',
      },
    ],
  },
  {
    id: 'd-2',
    title: 'Paz y oración diaria en Filipenses y Colosenses',
    subtitle: 'Cómo reemplazar la ansiedad por oración, gratitud y plenitud en Cristo.',
    days: 10,
    route: '/lector/PHP/1',
    theme: 'PAZ',
    readings: [
      {
        day: 1,
        title: 'Contexto de Filipenses y evangelio en cadenas',
        passages: [
          { book: 'PHP', chapter: 0, label: 'Filipenses · Contexto' },
          { book: 'PHP', chapter: 1, label: 'Filipenses 1' },
        ],
        focus: 'El gozo que no depende de las circunstancias externas.',
      },
      {
        day: 2,
        title: 'La humildad de Cristo como modelo',
        passages: [{ book: 'PHP', chapter: 2, label: 'Filipenses 2' }],
        focus: 'Tener el mismo sentir de aquel que se despojó a sí mismo por amor.',
      },
      {
        day: 3,
        title: 'Conocer a Cristo por encima de todo',
        passages: [{ book: 'PHP', chapter: 3, label: 'Filipenses 3' }],
        focus: 'Proseguir hacia la meta del supremo llamamiento de Dios.',
      },
      {
        day: 4,
        title: 'La paz de Dios que guarda el corazón',
        passages: [{ book: 'PHP', chapter: 4, label: 'Filipenses 4' }],
        focus: 'Oración con acción de gracias, pensamientos nobles y contentamiento.',
      },
      {
        day: 5,
        title: 'Contexto de Colosenses y supremacía del Hijo',
        passages: [
          { book: 'COL', chapter: 0, label: 'Colosenses · Contexto' },
          { book: 'COL', chapter: 1, label: 'Colosenses 1' },
        ],
        focus: 'Cristo como imagen del Dios invisible y sustentador de toda la creación.',
      },
      {
        day: 6,
        title: 'Arraigados y completos en él',
        passages: [{ book: 'COL', chapter: 2, label: 'Colosenses 2' }],
        focus: 'Firmeza en la gracia frente a exigencias humanas vacías.',
      },
      {
        day: 7,
        title: 'Que la paz de Cristo gobierne en ustedes',
        passages: [{ book: 'COL', chapter: 3, label: 'Colosenses 3' }],
        focus: 'Vestirse de compasión, bondad, humildad, mansedumbre y perdón.',
      },
      {
        day: 8,
        title: 'Perseverancia en la oración y gracia al hablar',
        passages: [{ book: 'COL', chapter: 4, label: 'Colosenses 4' }],
        focus: 'Velar en oración con gratitud y sabiduría hacia los demás.',
      },
      {
        day: 9,
        title: 'Echar toda ansiedad sobre Dios',
        passages: [{ book: '1PE', chapter: 5, label: '1 Pedro 5' }],
        focus: 'Humildad confiada porque él tiene cuidado personal de ustedes.',
      },
      {
        day: 10,
        title: 'La paz que Jesús deja a los suyos',
        passages: [{ book: 'JHN', chapter: 14, label: 'Juan 14' }],
        focus: 'Promesa del Consolador y paz verdadera en medio de la turbación.',
      },
    ],
  },
  {
    id: 'd-3',
    title: 'Libertad y fruto en el Espíritu',
    subtitle: 'Gálatas y Efesios: identidad en la gracia, carácter transformado y relaciones sanas.',
    days: 12,
    route: '/lector/GAL/1',
    theme: 'CARÁCTER',
    readings: [
      { day: 1, title: 'Un solo evangelio de la gracia', passages: [{ book: 'GAL', chapter: 1, label: 'Gálatas 1' }], focus: 'El llamado soberano de Dios que transforma la historia personal.' },
      { day: 2, title: 'Crucificados juntamente con Cristo', passages: [{ book: 'GAL', chapter: 2, label: 'Gálatas 2' }], focus: 'Justificados por la fe y no por méritos propios.' },
      { day: 3, title: 'Hijos y herederos según la promesa', passages: [{ book: 'GAL', chapter: 3, label: 'Gálatas 3' }], focus: 'De la tutela de la ley a la plenitud de la fe.' },
      { day: 4, title: 'Adopción y libertad de hijos', passages: [{ book: 'GAL', chapter: 4, label: 'Gálatas 4' }], focus: 'El Espíritu del Hijo clamando «¡Abba, Padre!» en nuestro corazón.' },
      { day: 5, title: 'Caminar por el Espíritu y dar fruto', passages: [{ book: 'GAL', chapter: 5, label: 'Gálatas 5' }], focus: 'Amor, gozo, paz, paciencia, benignidad, bondad, fidelidad, mansedumbre y dominio propio.' },
      { day: 6, title: 'Llevar las cargas los unos de los otros', passages: [{ book: 'GAL', chapter: 6, label: 'Gálatas 6' }], focus: 'Restaurar con mansedumbre y no cansarse de hacer el bien.' },
      { day: 7, title: 'Bendecidos con toda bendición espiritual', passages: [{ book: 'EPH', chapter: 1, label: 'Efesios 1' }], focus: 'Redención, adopción e iluminación de los ojos del corazón.' },
      { day: 8, title: 'Salvos por gracia para buenas obras', passages: [{ book: 'EPH', chapter: 2, label: 'Efesios 2' }], focus: 'Reconciliación y nueva humanidad edificada en Cristo.' },
      { day: 9, title: 'La anchura y profundidad del amor de Cristo', passages: [{ book: 'EPH', chapter: 3, label: 'Efesios 3' }], focus: 'Fortalecidos con poder en el hombre interior por su Espíritu.' },
      { day: 10, title: 'Unidad, madurez y palabras que edifican', passages: [{ book: 'EPH', chapter: 4, label: 'Efesios 4' }], focus: 'Crecer en la verdad con amor, desechando toda amargura.' },
      { day: 11, title: 'Andar como hijos de luz en la familia', passages: [{ book: 'EPH', chapter: 5, label: 'Efesios 5' }], focus: 'Amor sacrificial, gratitud y sabiduría cotidiana.' },
      { day: 12, title: 'Firmes con toda la armadura de Dios', passages: [{ book: 'EPH', chapter: 6, label: 'Efesios 6' }], focus: 'Verdad, justicia, fe, palabra de Dios y oración constante.' },
    ],
  },
  {
    id: 'd-5',
    title: 'Esperanza y consuelo en la dificultad',
    subtitle: 'Promesas firmes de 2 Corintios, 1 Pedro, Romanos y Apocalipsis para días de carga o duelo.',
    days: 8,
    route: '/lector/2CO/1',
    theme: 'CONSUELO',
    readings: [
      { day: 1, title: 'El Dios de toda consolación', passages: [{ book: '2CO', chapter: 1, label: '2 Corintios 1' }], focus: 'Consolados por Dios para poder consolar a otros.' },
      { day: 2, title: 'Tesoros en vasijas de barro', passages: [{ book: '2CO', chapter: 4, label: '2 Corintios 4' }], focus: 'No desmayar: el hombre interior se renueva de día en día.' },
      { day: 3, title: 'Bástate mi gracia en la debilidad', passages: [{ book: '2CO', chapter: 12, label: '2 Corintios 12' }], focus: 'El poder de Cristo perfeccionándose en nuestra fragilidad.' },
      { day: 4, title: 'Nada nos separará del amor de Dios', passages: [{ book: 'ROM', chapter: 8, label: 'Romanos 8' }], focus: 'Intercesión del Espíritu y seguridad eterna en Cristo Jesús.' },
      { day: 5, title: 'Una esperanza viva e incorruptible', passages: [{ book: '1PE', chapter: 1, label: '1 Pedro 1' }], focus: 'Fe probada como el oro en medio de diversas pruebas.' },
      { day: 6, title: 'Acercarse confiadamente al trono de la gracia', passages: [{ book: 'HEB', chapter: 4, label: 'Hebreos 4' }], focus: 'Un Sumo Sacerdote que se compadece de nuestras debilidades.' },
      { day: 7, title: 'Puestos los ojos en Jesús', passages: [{ book: 'HEB', chapter: 12, label: 'Hebreos 12' }], focus: 'Correr con perseverancia la carrera que tenemos por delante.' },
      { day: 8, title: 'Dios enjugará toda lágrima', passages: [{ book: 'REV', chapter: 21, label: 'Apocalipsis 21' }], focus: 'Cielo nuevo, tierra nueva y la promesa fiel: «Yo hago nuevas todas las cosas».' },
    ],
  },
  {
    id: 'd-1',
    title: 'Evangelio de Juan: Las señales y la vida',
    subtitle: 'Lee los 21 capítulos de Juan día por día con su contexto histórico y notas del original.',
    days: 21,
    route: '/lector/JHN/1',
    theme: 'AMOR',
    readings: Array.from({ length: 21 }, (_, idx) => ({
      day: idx + 1,
      title: `Juan ${idx + 1}`,
      passages:
        idx === 0
          ? [
              { book: 'JHN', chapter: 0, label: 'Juan · Contexto' },
              { book: 'JHN', chapter: 1, label: 'Juan 1' },
            ]
          : [{ book: 'JHN', chapter: idx + 1, label: `Juan ${idx + 1}` }],
      focus:
        idx === 0
          ? 'El Verbo eterno hecho carne y el llamado de los primeros discípulos.'
          : idx === 12
          ? 'Jesús lava los pies a sus discípulos y entrega el mandamiento nuevo.'
          : idx === 19
          ? 'La mañana de la resurrección y el encuentro que vence toda duda.'
          : `Lectura meditada de Juan ${idx + 1} en la Traducción Directa.`,
    })),
  },
  {
    id: 'd-4',
    title: 'Firmeza y valentía en Hechos',
    subtitle: 'El nacimiento de la iglesia y su denuedo guiado por el Espíritu Santo (Hechos 1–14).',
    days: 14,
    route: '/lector/ACT/1',
    theme: 'VALENTÍA',
    readings: Array.from({ length: 14 }, (_, idx) => ({
      day: idx + 1,
      title: `Hechos ${idx + 1}`,
      passages:
        idx === 0
          ? [
              { book: 'ACT', chapter: 0, label: 'Hechos · Contexto' },
              { book: 'ACT', chapter: 1, label: 'Hechos 1' },
            ]
          : [{ book: 'ACT', chapter: idx + 1, label: `Hechos ${idx + 1}` }],
      focus: `Día ${idx + 1}: testimonio, oración unánime y avance de la Palabra.`,
    })),
  },
  {
    id: 'ot-gen-25',
    title: 'Génesis completo en 25 días',
    subtitle:
      'Recorre los 50 capítulos de Génesis (2 capítulos diarios) desde la Creación hasta José en Egipto, traducido directamente del hebreo.',
    days: 25,
    route: '/lector/GEN/0',
    theme: 'FE',
    readings: Array.from({ length: 25 }, (_, idx) => {
      const ch1 = idx * 2 + 1;
      const ch2 = idx * 2 + 2;
      const focusMap: Record<number, string> = {
        0: 'Creación del cosmos, el jardín de Edén y el diseño original de la humanidad.',
        1: 'La caída, la promesa de redención y el inicio de la historia humana.',
        2: 'Las generaciones desde Adán hasta Noé y el anuncio del diluvio.',
        3: 'El diluvio, la preservación en el arca y el reinicio sobre la tierra.',
        4: 'El pacto con Noé y la tabla de las naciones.',
        5: 'La torre de Babel y el llamado soberano de Abram.',
        6: 'Fe, generosidad y el encuentro con Melquisedec.',
        7: 'El pacto de Yahvé con Abram («le fue contado por justicia») y Agar.',
        8: 'Pacto de la circuncisión, Dios Todopoderoso y la visita en Mamre.',
        9: 'Sodoma y Gomorra, y la preservación de la promesa.',
        10: 'Nacimiento de Isaac y la prueba de fe en el monte Moriah.',
        11: 'La sepultura de Sara y la providencia en el encuentro con Rebeca.',
        12: 'Nacimiento de Jacob y Esaú, la primogenitura y los pozos de Isaac.',
        13: 'La bendición disputada y la visión de Jacob en Betel.',
        14: 'Jacob en Harán y el nacimiento de los hijos de Israel.',
        15: 'El regreso a Canaán, la lucha en Peniel y el nombre Israel.',
        16: 'Reconciliación con Esaú y crisis en Siquem.',
        17: 'Renovación del pacto en Betel y las generaciones de Esaú.',
        18: 'Los sueños de José, su venta a Egipto y la historia de Judá y Tamar.',
        19: 'Fidelidad de José en casa de Potifar y en la cárcel.',
        20: 'Los sueños del faraón, ascenso de José y llegada de sus hermanos.',
        21: 'Regreso con Benjamín y la súplica sustitutiva de Judá.',
        22: 'José se da a conocer y Jacob desciende a Egipto.',
        23: 'Asentamiento en Gosén y la bendición sobre Efraín y Manasés.',
        24: 'Las bendiciones poéticas sobre las doce tribus y «Dios lo encaminó para bien».',
      };
      return {
        day: idx + 1,
        title: `Génesis ${ch1}–${ch2}`,
        passages:
          idx === 0
            ? [
                { book: 'GEN', chapter: 0, label: 'Génesis · Contexto' },
                { book: 'GEN', chapter: 1, label: 'Génesis 1' },
                { book: 'GEN', chapter: 2, label: 'Génesis 2' },
              ]
            : [
                { book: 'GEN', chapter: ch1, label: `Génesis ${ch1}` },
                { book: 'GEN', chapter: ch2, label: `Génesis ${ch2}` },
              ],
        focus: focusMap[idx] || `Lectura directa del original de Génesis ${ch1}–${ch2}.`,
      };
    }),
  },
  {
    id: 'ot-0',
    title: 'Rut y Jonás: Lealtad y misericordia sin fronteras',
    subtitle:
      'Dos joyas narrativas del Antiguo Testamento traducidas directamente del hebreo masorético.',
    days: 8,
    route: '/lector/RUT/1',
    theme: 'AMOR',
    readings: [
      {
        day: 1,
        title: 'El regreso a Belén y el voto de Rut',
        passages: [
          { book: 'RUT', chapter: 0, label: 'Rut · Contexto' },
          { book: 'RUT', chapter: 1, label: 'Rut 1' },
        ],
        focus: '«Tu pueblo será mi pueblo y tu Dios mi Dios»: fidelidad en medio del duelo.',
      },
      {
        day: 2,
        title: 'Bajo las alas de Yahvé en los campos de Booz',
        passages: [{ book: 'RUT', chapter: 2, label: 'Rut 2' }],
        focus: 'Providencia silenciosa, trabajo digno y generosidad hacia el extranjero.',
      },
      {
        day: 3,
        title: 'El pariente redentor en la era',
        passages: [{ book: 'RUT', chapter: 3, label: 'Rut 3' }],
        focus: 'Integridad, protección y petición de rescate conforme a la ley.',
      },
      {
        day: 4,
        title: 'Redención en la puerta de Belén y linaje de David',
        passages: [{ book: 'RUT', chapter: 4, label: 'Rut 4' }],
        focus: 'Yahvé restaura la vida de Noemí y prepara la genealogía mesiánica.',
      },
      {
        day: 5,
        title: 'La huida a Tarsis y la tormenta en el mar',
        passages: [
          { book: 'JON', chapter: 0, label: 'Jonás · Contexto' },
          { book: 'JON', chapter: 1, label: 'Jonás 1' },
        ],
        focus: 'El contraste entre el profeta que huye y los marineros paganos que claman a Yahvé.',
      },
      {
        day: 6,
        title: 'Oración desde el vientre del gran pez',
        passages: [{ book: 'JON', chapter: 2, label: 'Jonás 2' }],
        focus: 'Clamor desde el Seol y confesión central: «¡La salvación pertenece a Yahvé!».',
      },
      {
        day: 7,
        title: 'Segunda oportunidad y arrepentimiento de Nínive',
        passages: [{ book: 'JON', chapter: 3, label: 'Jonás 3' }],
        focus: 'La ciudad violenta que se humilla y halla clemencia delante de Dios.',
      },
      {
        day: 8,
        title: 'El enojo del profeta y la compasión de Yahvé',
        passages: [{ book: 'JON', chapter: 4, label: 'Jonás 4' }],
        focus: 'La lección del ricino y la pregunta abierta de Dios sobre su misericordia.',
      },
    ],
  },
  {
    id: 'd-7',
    title: 'Nuevo Testamento completo en 90 días',
    subtitle:
      'Recorre los 27 libros y 260 capítulos del Nuevo Testamento con ~3 capítulos diarios bien distribuidos.',
    days: 90,
    route: '/lector/MAT/1',
    theme: 'FE',
    readings: buildNinetyDayNTReadings(),
  },
];

export const BIBLICAL_THEMES: BookStudyHighlight[] = [
  {
    name: 'Libro de Génesis (AT)',
    code: 'GEN',
    desc: 'Creación, caída, pacto con los patriarcas y providencia en los 50 capítulos originales.',
    chapter: 0,
  },
  {
    name: 'Libro de Rut (AT)',
    code: 'RUT',
    desc: 'Amor leal (ḥesed), el pariente redentor y la bisabuela moabita de David.',
    chapter: 0,
  },
  {
    name: 'Libro de Jonás (AT)',
    code: 'JON',
    desc: 'La compasión soberana de Yahvé más allá de las fronteras de Israel.',
    chapter: 0,
  },
  {
    name: 'Evangelio de Juan',
    code: 'JHN',
    desc: 'Las siete señales y el diálogo de Jesús con cada persona.',
    chapter: 0,
  },
  {
    name: 'Carta a los Romanos',
    code: 'ROM',
    desc: 'La justicia de Dios, el perdón y la vida en el Espíritu.',
    chapter: 0,
  },
  {
    name: 'Sermón del Monte (Mateo 5–7)',
    code: 'MAT',
    desc: 'El corazón de las enseñanzas de Jesús sobre el Reino.',
    chapter: 5,
  },
  {
    name: 'Hechos de los Apóstoles',
    code: 'ACT',
    desc: 'El nacimiento de la iglesia y la obra del Espíritu Santo.',
    chapter: 0,
  },
  {
    name: 'Carta a los Gálatas',
    code: 'GAL',
    desc: 'La libertad en Cristo y el fruto del Espíritu frente al legalismo.',
    chapter: 0,
  },
  {
    name: 'Carta a los Filipenses',
    code: 'PHP',
    desc: 'Gozo, humildad y paz en medio de la adversidad.',
    chapter: 0,
  },
];
