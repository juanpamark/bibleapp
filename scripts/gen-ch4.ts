export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter4: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 4,
    verse: 1,
    translation:
      'El hombre conoció a Eva, su mujer; ella concibió y dio a luz a Caín, y dijo: «He adquirido un varón con la ayuda de Yahvé».',
    translation_notes:
      'הָאָדָם (hāʾādām, aún con artículo) יָדַע (yādaʿ, «conocer» en sentido conyugal íntimo) introduce la nueva etapa fuera de Edén. La exclamación de Eva establece una paronomasia etiológica entre קַיִן (Qayin) y קָנִיתִי (qānîtî, «adquirir/crear»), mientras la preposición אֶת־יְהוָה (ʾet-Yhwh) denota cooperación o asistencia divina.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 2,
    translation:
      'Volvió a dar a luz, esta vez a su hermano Abel. Abel llegó a ser pastor de ovejas, mientras que Caín era labrador del suelo.',
    translation_notes:
      'El Hiphil auxiliar וַתֹּסֶף לָלֶדֶת (wattōsep lāledet, «añadió dar a luz») expresa reiteración narrativa. El nombre הֶבֶל (Hebel, «aliento/vapor/efímero») presagia la brevedad de su vida, y el contraste entre רֹעֵה צֹאן (pastor de ganado menor) y עֹבֵד אֲדָמָה (labrador del suelo, cf. 3:23) refleja la dualidad socioeconómica del Antiguo Oriente.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 3,
    translation: 'Al cabo de un tiempo, Caín trajo del fruto del suelo una ofrenda para Yahvé.',
    translation_notes:
      'מִקֵּץ יָמִים (miqqēṣ yāmîm, lit. «al término de días») indica un lapso indefinido o el cierre de un ciclo agrícola. מִנְחָה (minḥâ) designa originalmente un presente o tributo de homenaje ante un soberano, mucho antes de especializarse en el culto levítico como ofrenda vegetal.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 4,
    translation:
      'También Abel trajo de las primicias de su rebaño y de su grasa. Yahvé miró con agrado a Abel y a su ofrenda,',
    translation_notes:
      'El énfasis pronominal גַם־הוּא (gam-hûʾ) destaca el esmero superlativo de Abel, quien escoge las primicias (בְּכֹרוֹת, bəkōrôt) y la porción más selecta (חֶלְבֵהֶן, ḥelbêhen, «su grasa»). El wayyiqtol וַיִּשַׁע (wayyišaʿ, Qal de שׁעה) significa «volver la mirada con favor», recayendo primero sobre la persona y luego sobre su don.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 5,
    translation: 'pero a Caín y a su ofrenda no miró con agrado. Caín se enfureció en extremo y su rostro se abatió.',
    translation_notes:
      'El orden sintáctico antepone el objeto (וְאֶל־קַיִן... לֹא שָׁעָה) para marcar un contraste abrupto con el verso 4. La reacción se expresa con dos modismos somáticos hebreos: el impersonal וַיִּחַר לְקַיִן (lit. «ardió para Caín», cólera encendida) y וַיִּפְּלוּ פָּנָיו («cayeron sus rostros», gesto de rencor y humillación).',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 6,
    translation: 'Entonces Yahvé le dijo a Caín: «¿Por qué te has enfurecido y por qué se ha abatido tu rostro?',
    translation_notes:
      'Mediante la doble interrogación retórica לָמָּה... וְלָמָּה (lāmmâ, «¿por qué?»), Yahvé interpela pastoralmente a Caín antes de la consumación del crimen, repitiendo los verbos חָרָה (ḥārâ) y נָפְלוּ פָנֶיךָ (nāpəlû pāneykā) para confrontarlo con su estado interior.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 7,
    translation:
      'Si haces el bien, ¿no serás enaltecido? Pero si no haces el bien, el pecado acecha a la puerta; hacia ti tiende su deseo, pero tú debes dominarlo».',
    translation_notes:
      'שְׂאֵת (śəʾēt, de נשׂא) alude a «levantar» el rostro abatido o recibir aceptación divina. Destaca la discordancia de género entre חַטָּאת (ḥaṭṭāʾt, fem.) y el participio masculino רֹבֵץ (rōbēṣ, «agazapado», evocando al demonio mesopotámico rābiṣu al umbral פֶּתַח); la frase final (תְּשׁוּקָתוֹ... תִּמְשָׁל־בּוֹ) hace eco directo de 3:16.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 8,
    translation:
      'Caín habló a su hermano Abel; y estando ellos en el campo, Caín se levantó contra su hermano Abel y lo mató.',
    translation_notes:
      'El Texto Masorético deja elíptico el discurso tras וַיֹּאמֶר קַיִן אֶל־הֶבֶל אָחִיו (LXX, SamP y Peshitta suplen «Vamos al campo»), fenómeno señalado por una pausa tradicional (pisqah). La reiteración de אָחִיו (ʾāḥîw, «su hermano») subraya la gravedad moral del primer fratricidio, consumado con los secos wayyiqtol וַיָּקָם... וַיַּהַרְגֵהוּ.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 9,
    translation:
      'Yahvé le preguntó a Caín: «¿Dónde está tu hermano Abel?». Él respondió: «No lo sé. ¿Acaso soy yo el guardián de mi hermano?».',
    translation_notes:
      'La pregunta אֵי הֶבֶל אָחִיךָ (ʾê Hebel ʾāḥîkā) evoca el «¿Dónde estás?» de 3:9 como indagación judicial. En su réplica cínica, Caín emplea el participio שֹׁמֵר (šōmēr, «guardián/custodio», ironizando sobre el oficio de pastor de Abel) con el pronombre enfático אָנֹכִי (ʾānōkî).',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 10,
    translation: 'Y le dijo: «¿Qué has hecho? ¡La voz de la sangre de tu hermano clama a mí desde el suelo!',
    translation_notes:
      'El sustantivo דְּמֵי (dəmê, plural constructo de דָּם, «sangres») designa idiomáticamente sangre derramada con violencia y sus descendientes truncados, rigiendo el participio plural צֹעֲקִים (ṣōʿăqîm, término jurídico para el clamor del oprimido que exige vindicación divina).',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 11,
    translation:
      'Ahora, pues, maldito eres, expulsado del suelo que abrió su boca para recibir de tu mano la sangre de tu hermano.',
    translation_notes:
      'Por primera vez en Génesis la maldición recae directamente sobre un ser humano (אָרוּר אָתָּה, ʾārûr ʾāttâ, frente al suelo en 3:17). La preposición מִן־הָאֲדָמָה (min-hāʾădāmâ) combina matiz separativo («desterrado del suelo») y agente, personificando la tierra que פָּצְתָה אֶת־פִּיהָ («abrió su boca») como testigo del crimen.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 12,
    translation:
      'Cuando labres el suelo, ya no volverá a darte su vigor; errante y fugitivo serás en la tierra».',
    translation_notes:
      'La locución verbal לֹא־תֹסֵף תֵּת (lōʾ-tōsēp tēt) indica cesación definitiva de la fertilidad (כֹּחָהּ, kōḥāh, «su fuerza/vigor»). La aliteración participial נָע וָנָד (nāʿ wānād, «errante y vagabundo», de las raíces נוע y נוד) condena al labrador a una existencia desarraigada sobre la אֶרֶץ (ʾereṣ).',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 13,
    translation: 'Caín le dijo a Yahvé: «Demasiado grande es mi castigo para soportarlo.',
    translation_notes:
      'El término עֲוֺנִי (ʿăwōnî, de עָוֺן) abarca inseparablemente tanto la culpa como la pena que acarrea; junto al infinitivo comparativo מִנְּשֹׂא (minnəśōʾ, «más que llevar/soportar», o bien «para ser perdonado»), expresa la abrumadora gravedad de la sentencia desde el temor de Caín.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 14,
    translation:
      'Mira que hoy me arrojas de la superficie del suelo, tendré que ocultarme de tu presencia y seré errante y fugitivo en la tierra; así cualquiera que me encuentre me matará».',
    translation_notes:
      'El Piel גֵּרַשְׁתָּ (gēraštā, «expulsar/arrojar», idéntico a 3:24) une el exilio territorial (מֵעַל פְּנֵי הָאֲדָמָה) con el alejamiento cultual (מִפָּנֶיךָ אֶסָּתֵר, Niphal reflexivo-pasivo). El miedo a כָל־מֹצְאִי («todo el que me halle») refleja el derecho antiguo de venganza de sangre fuera de la protección tribal.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 15,
    translation:
      'Pero Yahvé le dijo: «Por eso, cualquiera que mate a Caín sufrirá venganza siete veces». Y puso Yahvé una señal sobre Caín, para que nadie que lo encontrara lo hiriera de muerte.',
    translation_notes:
      'El Hophal pasivo יֻקָּם (yuqqām, de נקם) con el adverbio multiplicativo שִׁבְעָתַיִם (šibʿātayim, «siete veces», número de plenitud) establece un freno divino a la espiral de venganza. אוֹת (ʾôt, «señal/marca») no es estigma punitivo sino salvoconducto protector que impide «herir de muerte» (הַכּוֹת, Hiphil de נכה).',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 16,
    translation: 'Salió Caín de la presencia de Yahvé y habitó en la tierra de Nod, al oriente de Edén.',
    translation_notes:
      'וַיֵּצֵא... מִלִּפְנֵי יְהוָה (wayyēṣēʾ millipnê Yhwh) sella el alejamiento progresivo del ámbito de la comunión divina. El topónimo simbólico אֶרֶץ־נוֹד (ʾereṣ-Nôd, «tierra del vagabundeo») retoma la raíz de נָד (v. 12) creando una paradoja deliberada junto al verbo וַיֵּשֶׁב («y habitó/se asentó») al oriente (קִדְמַת) de Edén.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 17,
    translation:
      'Caín conoció a su mujer, quien concibió y dio a luz a Enoc. Además, Caín estaba edificando una ciudad y le puso a la ciudad el nombre de su hijo Enoc.',
    translation_notes:
      'La construcción perifrástica וַיְהִי בֹּנֶה עִיר (wayəhî bōneh ʿîr, qatal/wayyiqtol + participio) expresa una actividad durativa: el primer asentamiento urbano nace como búsqueda humana de seguridad frente a la errancia. חֲנוֹךְ (Ḥănôk, vinculado a חנך, «iniciar/dedicar») da nombre a la ciudad, reflejando el anhelo de permanencia.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 18,
    translation:
      'A Enoc le nació Irad; Irad engendró a Mehuyael; Mehuyael engendró a Metusael; y Metusael engendró a Lamec.',
    translation_notes:
      'La genealogía cainita emplea primero el Niphal pasivo impersonal וַיִּוָּלֵד (wayyiwwālēd, seguido del marcador אֶת con valor nominativo en pasiva) y luego el Qal יָלַד (yālad, a diferencia del Hiphil הוֹלִיד de Gn 5). Destaca el componente acadio mutū («hombre/varón») en מְתוּשָׁאֵל (Mətûšāʾēl).',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 19,
    translation: 'Lamec tomó para sí dos mujeres: el nombre de la primera era Ada, y el nombre de la segunda, Zila.',
    translation_notes:
      'La fórmula וַיִּקַּח־לוֹ... שְׁתֵּי נָשִׁים (wayyiqqaḥ-lô štê nāšîm, con dativo ético לוֹ) registra la primera ruptura explícita del ideal monogámico de 2:24 en la séptima generación desde Adán. Los nombres עָדָה (ʿĀdâ, «adorno») y צִלָּה (Ṣillâ, «sombra/protección») evocan atributos poéticos de belleza.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 20,
    translation: 'Ada dio a luz a Jabal; él fue el padre de los que habitan en tiendas y crían ganado.',
    translation_notes:
      'אֲבִי (ʾăbî, «padre de») funciona en sentido idiomático semítico como «precursor/fundador» de un gremio o modo de vida. El sintagma colectivo יֹשֵׁב אֹהֶל וּמִקְנֶה (yōšēb ʾōhel ûmiqneh, lit. «morador de tienda y ganado») designa el nomadismo pastoril de gran escala.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 21,
    translation: 'El nombre de su hermano era Jubal; él fue el padre de todos los que tocan la lira y la flauta.',
    translation_notes:
      'יוּבָל (Yûbāl, resonando con יוֹבֵל, «cuerno/trompeta») encabeza el oficio musical mediante el participio תֹּפֵשׂ (tōpēś, «quien empuña/tañe»). כִּנּוֹר (kinnôr, instrumento de cuerda/lira) y עוּגָב (ʿûgāb, instrumento de viento/flauta) representan por merismo el arte musical completo.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 22,
    translation:
      'También Zila dio a luz a Tubal-caín, forjador de toda herramienta de bronce y de hierro; y la hermana de Tubal-caín fue Naama.',
    translation_notes:
      'El segundo elemento del nombre תּוּבַל קַיִן (Tûbal Qayin) se relaciona con el semítico qayin («herrero»), confirmado por los participios לֹטֵשׁ (lōṭēš, «afilador/forjador») y חֹרֵשׁ (ḥōrēš, «artesano/labrador de metal») aplicados a נְחֹשֶׁת (nəḥōšet, cobre/bronce) y בַרְזֶל (barzel, hierro). La mención de נַעֲמָה («graciosa») completa la tríada cultural.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 23,
    translation:
      'Y dijo Lamec a sus mujeres: «Ada y Zila, escuchen mi voz; mujeres de Lamec, presten oído a mi palabra: pues a un hombre he matado por herirme, y a un muchacho por golpearme.',
    translation_notes:
      'Poema arcaico de jactancia tribal estructurado en riguroso paralelismo sinonímico con imperativos femeninos plurales: שְׁמַעַן קוֹלִי (šəmaʿan qôlî) // הַאְזֵנָּה אִמְרָתִי (haʾzēnnâ ʾimrātî). El contraste אִישׁ («hombre») // יֶלֶד («muchacho») y פִצְעִי («mi herida») // חַבֻּרָתִי («mi contusión») exhibe la desproporción de la violencia.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 24,
    translation: 'Si siete veces ha de ser vengado Caín, entonces Lamec setenta y siete veces».',
    translation_notes:
      'Lamec tergiversa la medida protectora de Yahvé en 4:15 (שִׁבְעָתַיִם יֻקַּם־קָיִן) para arrogarse una represalia ilimitada: שִׁבְעִים וְשִׁבְעָה (šibʿîm wəšibʿâ, «setenta y siete»). El «Canto de la Espada» marca el clímax de la degradación moral de la estirpe cainita (invertido luego en Mt 18:22).',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 25,
    translation:
      'Adán volvió a conocer a su mujer, y ella dio a luz un hijo y lo llamó Set, diciendo: «Dios me ha concedido otra descendencia en lugar de Abel, porque Caín lo mató».',
    translation_notes:
      'Aquí אָדָם (ʾĀdām) aparece por primera vez sin artículo como nombre propio estricto. Eva explica el nombre שֵׁת (Šēt) mediante el verbo שָׁת (šāt, Qal de שׁית, «poner/establecer»), reconociendo en el hijo un זֶרַע אַחֵר (zeraʿ ʾaḥēr, «otra simiente», resonando con 3:15) otorgado por אֱלֹהִים.',
  },
  {
    book: 'GEN',
    chapter: 4,
    verse: 26,
    translation:
      'También a Set le nació un hijo, y lo llamó Enós. Desde entonces se comenzó a invocar el nombre de Yahvé.',
    translation_notes:
      'אֱנוֹשׁ (ʾĕnôš, «ser humano» con matiz poético de fragilidad mortal) contrasta con la soberbia de Lamec. El Hophal impersonal אָז הוּחַל (ʾāz hûḥal, de חלל, «entonces se comenzó») marca el inicio del culto público y organizado: לִקְרֹא בְּשֵׁם יְהוָה (liqrōʾ bəšēm Yhwh, «invocar el nombre de Yahvé»).',
  },
];
