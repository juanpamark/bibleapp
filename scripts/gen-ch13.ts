export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter13: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 13,
    verse: 1,
    translation:
      'Subió Abram de Egipto hacia el Négueb, él, su esposa y todo cuanto poseía, y Lot con él.',
    translation_notes:
      'El verbo וַיַּעַל (*wayyaʿal*, de עלה, «subir») revierte exactamente el descenso (וַיֵּרֶד) de 12:10, restituyendo a Abram a la tierra prometida. La mención pospuesta וְלוֹט עִמּוֹ (*wəlôṭ ʿimmô*, «y Lot con él») reintroduce al sobrino, cuya presencia desencadenará la trama del capítulo.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 2,
    translation: 'Abram era sumamente rico en ganado, en plata y en oro.',
    translation_notes:
      'El adjetivo כָּבֵד (*kābēd*, «pesado/cargado», aquí «rico») crea un contraste irónico con 12:10, donde el hambre era כָבֵד sobre la tierra. La tríada בַּמִּקְנֶה בַּכֶּסֶף וּבַזָּהָב (*bammiqneh bakkesep ûbazzāhāb*) muestra la abundancia patriarcal en riqueza mueble y pecuaria.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 3,
    translation:
      'Avanzó por sus jornadas desde el Négueb hasta Betel, hasta el lugar donde había estado su tienda al principio, entre Betel y Hai,',
    translation_notes:
      'לְמַסָּעָיו (*ləmassāʿāyw*, de נסע) denota etapas sucesivas de campamento en su regreso al santuario previo (12:8). En «su tienda» el Texto Masorético conserva la variante Ketiv אהלה (*ʾōholōh*, sufijo arcaico en *-h*) frente al Qere אָהֳלוֹ (*ʾōholô*), forma estándar masculina de tercera persona singular.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 4,
    translation:
      'al lugar del altar que había hecho allí la primera vez; y allí invocó Abram el nombre de Yahvé.',
    translation_notes:
      'El adverbio temporal בָּרִאשֹׁנָה (*bāriʾšōnāh*, «al principio/la primera vez») enlaza explícitamente este retorno con el altar edificado en 12:8. La renovación de la fórmula cultual וַיִּקְרָא שָׁם אַבְרָם בְּשֵׁם יְהוָה (*wayyiqrāʾ šām ʾabrām bəšēm yhwh*) sella la restauración espiritual tras Egipto.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 5,
    translation: 'También Lot, que caminaba con Abram, tenía ovejas, ganado vacuno y tiendas.',
    translation_notes:
      'La partícula inclusiva וְגַם (*wəgam*) y el participio הַהֹלֵךְ אֶת־אַבְרָם (*hahōlēk ʾet-ʾabrām*) sugieren que la prosperidad de Lot deriva de acompañar al bendecido Abram. El sustantivo plural אֹהָלִים (*ʾōhālîm*, «tiendas») implica aquí todo un séquito de pastores y siervos a su cargo.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 6,
    translation:
      'La tierra no los sostenía para habitar juntos, porque sus bienes eran abundantes y no podían habitar juntos.',
    translation_notes:
      'El verbo נָשָׂא (*nāśāʾ*, «soportar/sostener») aparece en masculino singular antes de הָאָרֶץ (*hāʾāreṣ*, habitualmente femenino), concordancia ad sensum frecuente cuando el verbo precede al sujeto. La doble mención de לָשֶׁבֶת יַחְדָּו (*lāšebet yaḥdāw*, «habitar juntos») enmarca la incompatibilidad material.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 7,
    translation:
      'Surgió una disputa entre los pastores del ganado de Abram y los pastores del ganado de Lot. En aquel tiempo los cananeos y los ferezeos habitaban en la tierra.',
    translation_notes:
      'רִיב (*rîb*) designa un altercado por derechos de pastura y aguadas entre los רֹעֵי מִקְנֵה (*rōʿê miqnēh*, «pastores de ganado»). La nota sobre הַכְּנַעֲנִי וְהַפְּרִזִּי (*hakkənaʿănî wəhappərizzî*, con participio singular colectivo יֹשֵׁב) explica la escasez de tierras libres y el riesgo de la discordia interna.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 8,
    translation:
      'Dijo entonces Abram a Lot: «Que no haya contienda entre tú y yo, ni entre mis pastores y tus pastores, porque somos hermanos.',
    translation_notes:
      'La prohibición cortés אַל־נָא תְהִי מְרִיבָה (*ʾal-nāʾ təhî mərîbāh*, yusivo + partícula de ruego) busca cortar el conflicto desde su raíz. La expresión אֲנָשִׁים אַחִים (*ʾănāšîm ʾaḥîm*, lit. «hombres hermanos») emplea אָח en sentido amplio de parentesco estrecho y solidaridad de clan.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 9,
    translation:
      '¿Acaso no está toda la tierra delante de ti? Sepárate, por favor, de mí: si vas a la izquierda, yo iré a la derecha; y si vas a la derecha, yo iré a la izquierda».',
    translation_notes:
      'El imperativo Niphal הִפָּרֶד נָא (*hippāred nāʾ*, de פרד) pide una separación pacífica cediendo la iniciativa al menor. Los dos cohortativos denominativos Hiphil וְאֵימִנָה (*wəʾêmînāh*, de יָמִין, «ir a la derecha/sur») y וְאַשְׂמְאִילָה (*wəʾaśməʾîlāh*, de שְׂמֹאל, «ir a la izquierda/norte») crean una simetría de magnanimidad.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 10,
    translation:
      'Alzó Lot sus ojos y vio toda la llanura del Jordán, que toda ella era tierra de regadío —antes de que Yahvé destruyera a Sodoma y a Gomorra—, como el jardín de Yahvé, como la tierra de Egipto en dirección a Zoar.',
    translation_notes:
      'כִּכַּר הַיַּרְדֵּן (*kikkar hayyardēn*, lit. «el círculo/óvalo del Jordán») alude a la fértil cuenca meridional del río, calificada de מַשְׁקֶה (*mašqeh*, «bien regada»). La prolepsis לִפְנֵי שַׁחֵת יְהוָה (*lipnê šaḥēt yhwh*) y las comparaciones כְּגַן־יְהוָה («como el jardín de Yahvé») y כְּאֶרֶץ מִצְרַיִם cargan la elección de ironía trágica.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 11,
    translation:
      'Escogió Lot para sí toda la llanura del Jordán y partió hacia el oriente; así se separó el uno del otro.',
    translation_notes:
      'El dativo reflexivo en וַיִּבְחַר־לוֹ (*wayyibḥar-lô*, «escogió para sí») resalta el criterio egoísta de Lot al acaparar toda la vega. מִקֶּדֶם (*miqqedem*, lit. «desde el oriente», idiomáticamente «hacia el oriente», cf. 11:2) evoca el movimiento repetido en Génesis que aleja del espacio de la bendición.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 12,
    translation:
      'Abram habitó en la tierra de Canaán, mientras que Lot habitó en las ciudades de la llanura y fue trasladando sus tiendas hasta Sodoma.',
    translation_notes:
      'La sintaxis contrastiva opone sujeto antepuesto + qatal en ambos miembros: אַבְרָם יָשַׁב (*ʾabrām yāšab*) frente a וְלוֹט יָשַׁב (*wəlôṭ yāšab*), deslindando el destino de ambos. El verbo denominativo וַיֶּאֱהַל (*wayyeʾĕhal*, de אֹהֶל, «mover/plantar tiendas») anticipa el progresivo acercamiento de Lot a Sodoma.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 13,
    translation: 'Pero los hombres de Sodoma eran malvados y pecadores en extremo contra Yahvé.',
    translation_notes:
      'Cláusula nominal de severidad lapidaria que combina dos adjetivos intensivos —רָעִים וְחַטָּאִים (*rāʿîm wəḥaṭṭāʾîm*, «malvados y pecadores habituales»)— reforzados por el adverbio final מְאֹד (*məʾōd*). La preposición לַיהוָה (*layhwh*) califica su depravación como afrenta directa ante Yahvé, anticipando el juicio de 18–19.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 14,
    translation:
      'Yahvé dijo a Abram después de que Lot se separó de él: «Alza ahora tus ojos y mira desde el lugar donde estás hacia el norte y el sur, hacia el oriente y el occidente,',
    translation_notes:
      'El mandato שָׂא נָא עֵינֶיךָ וּרְאֵה (*śāʾ nāʾ ʿênêkā ûrʾēh*) invierte el gesto autónomo de Lot en v. 10: ahora es Yahvé quien invita a mirar tras la separación (אַחֲרֵי הִפָּרֶד־לוֹט). Los cuatro puntos cardinales con he-directivo —צָפֹנָה וָנֶגְבָּה וָקֵדְמָה וָיָמָּה— abarcan la totalidad del horizonte.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 15,
    translation:
      'porque toda la tierra que ves te la daré a ti y a tu descendencia para siempre.',
    translation_notes:
      'La anteposición del objeto directo אֶת־כָּל־הָאָרֶץ (*ʾet-kol-hāʾāreṣ*) y el pronombre enfático לְךָ (*ləkā*, «a ti») amplían la promesa de 12:7 para incluir explícitamente a Abram junto a su זֶרַע (*zeraʿ*, «descendencia»). La fórmula עַד־עוֹלָם (*ʿad-ʿôlām*, «para siempre») otorga carácter perpetuo a la donación.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 16,
    translation:
      'Haré tu descendencia como el polvo de la tierra, de modo que si alguien pudiera contar el polvo de la tierra, también tu descendencia podría contarse.',
    translation_notes:
      'El símil כַּעֲפַר הָאָרֶץ (*kaʿăpar hāʾāreṣ*, «como el polvo de la tierra») expresa multiplicidad incalculable y vincula a la descendencia con el suelo mismo de Canaán. El juego entre el infinitivo Qal לִמְנוֹת (*limnôt*, «contar») y el Niphal יִמָּנֶה (*yimmāneh*, «podría contarse») refuerza la hipérbole.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 17,
    translation: 'Levántate, recorre la tierra a lo largo y a lo ancho, porque a ti te la daré».',
    translation_notes:
      'El Hitpael הִתְהַלֵּךְ (*hithallēk*, de הלך, «caminar de un lado a otro/recorrer») acompañado del merismo לְאָרְכָּהּ וּלְרָחְבָּהּ (*ləʾorkāh ûləroḥbāh*, «a lo largo y a lo ancho») evoca un acto jurídico simbólico del Antiguo Oriente mediante el cual el propietario toma posesión formal del terreno concedido.',
  },
  {
    book: 'GEN',
    chapter: 13,
    verse: 18,
    translation:
      'Abram trasladó su tienda, llegó a habitar junto al encinar de Mamre, que está en Hebrón, y edificó allí un altar a Yahvé.',
    translation_notes:
      'Abram obedece con el mismo verbo denominativo וַיֶּאֱהַל (*wayyeʾĕhal*) usado para Lot en v. 12, pero se establece en el corazón de Canaán, en אֵלֹנֵי מַמְרֵא (*ʾēlōnê mamrēʾ*, «encinas/terebintos de Mamre») junto a חֶבְרוֹן (*ḥebrôn*), coronando el episodio con un nuevo מִזְבֵּחַ (*mizbēaḥ*) para Yahvé.',
  },
];
