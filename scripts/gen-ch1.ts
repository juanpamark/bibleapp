export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter1: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 1,
    verse: 1,
    translation: 'En el principio creó Dios los cielos y la tierra.',
    translation_notes:
      'בְּרֵאשִׁית (bərēʾšît, sin vocal de artículo determinado) inaugura el relato como prólogo cósmico absoluto. El verbo בָּרָא (bārāʾ, Qal qatal) tiene siempre en la Biblia hebrea a אֱלֹהִים (ʾĕlōhîm, plural de majestad con verbo singular) como sujeto exclusivo, y el merismo הַשָּׁמַיִם וְאֵת הָאָרֶץ abarca la totalidad del universo.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 2,
    translation:
      'La tierra estaba desolada y vacía, había oscuridad sobre la faz del abismo, y el Espíritu de Dios se cernía sobre la faz de las aguas.',
    translation_notes:
      'La cláusula circunstancial וְהָאָרֶץ הָיְתָה describe el estado primordial mediante la paronomasia תֹהוּ וָבֹהוּ (tōhû wābōhû, «desolación yerma y vacuidad»). תְהוֹם (təhôm, «abismo», sin artículo) desmitologiza el océano primordial, mientras וְרוּחַ אֱלֹהִים מְרַחֶפֶת (rûaḥ ʾĕlōhîm məraḥepet, participio Piel, «aletear/cernirse», cf. Dt 32:11) expresa la presencia vivificadora divina.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 3,
    translation: 'Dijo Dios: «Sea la luz»; y fue la luz.',
    translation_notes:
      'El primer decreto creador emplea la concisión rítmica perfecta entre el yusivo Qal יְהִי אוֹר (yəhî ʾôr, «Sea la luz») y el wayyiqtol narrativo וַיְהִי־אוֹר (wayəhî-ʾôr, «y fue la luz»). La palabra divina produce instantáneamente la realidad sin lucha teogónica ni mediación material.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 4,
    translation: 'Vio Dios que la luz era buena, y separó Dios la luz de la oscuridad.',
    translation_notes:
      'Construcción proléptica clásica en hebreo: וַיַּרְא אֱלֹהִים אֶת־הָאוֹר כִּי־טוֹב (lit. «vio Dios la luz, que era buena»), donde טוֹב (ṭôb) denota plenitud funcional y estética. El Hiphil וַיַּבְדֵּל (wayyabdēl, de בדל) introduce el acto ordenador fundamental de crear mediante distinción de esferas.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 5,
    translation: 'Llamó Dios a la luz «día», y a la oscuridad la llamó «noche». Y hubo tarde y hubo mañana: día uno.',
    translation_notes:
      'Sintaxis quiástica que alterna wayyiqtol (וַיִּקְרָא... לָאוֹר) con objeto antepuesto más qatal (וְלַחֹשֶׁךְ קָרָא); en el Antiguo Oriente, imponer nombre (קָרָא לְ־) manifiesta soberanía sobre lo nombrado. La fórmula conclusiva usa el cardinal יוֹם אֶחָד (yôm ʾeḥād, «día uno»), estableciendo el prototipo del ciclo temporal.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 6,
    translation: 'Dijo Dios: «Haya una expansión en medio de las aguas, y separe las aguas de las aguas».',
    translation_notes:
      'רָקִיעַ (rāqîaʿ, «expansión/bóveda», de la raíz רקע, «extender batiendo») designa el domo celeste que delimita el espacio habitable. La construcción perifrástica וִיהִי מַבְדִּיל (wîhî mabdîl, yusivo + participio Hiphil) expresa una función separadora permanente y continua.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 7,
    translation:
      'Hizo Dios la expansión y separó las aguas que estaban debajo de la expansión de las aguas que estaban encima de la expansión; y así fue.',
    translation_notes:
      'El verbo וַיַּעַשׂ (wayyaʿaś, Qal wayyiqtol de עשׂה, «hacer/elaborar») complementa el decreto verbal con la acción configuradora divina sobre las aguas superiores (atmosféricas) e inferiores. Aparece por primera vez la fórmula de cumplimiento exacto וַיְהִי־כֵן (wayəhî-kēn, «y así fue»).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 8,
    translation: 'Llamó Dios a la expansión «cielos». Y hubo tarde y hubo mañana: día segundo.',
    translation_notes:
      'שָׁמָיִם (šāmāyim, forma pausal de morfología dual/plural) recibe su nombre oficial de parte de Dios. El segundo día omite deliberadamente la fórmula de aprobación כִּי־טוֹב porque el ordenamiento de las aguas inferiores queda inconcluso hasta el tercer día, donde se duplicará (vv. 10, 12).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 9,
    translation:
      'Dijo Dios: «Reúnanse las aguas que están debajo de los cielos en un solo lugar, y aparezca el suelo seco»; y así fue.',
    translation_notes:
      'Dos formas Niphal volitivas encadenadas: יִקָּווּ (yiqqāwû, yusivo de קוה II, «congregarse/reunirse») y וְתֵרָאֶה (wətērāʾeh, de ראה, «dejarse ver/aparecer»). הַיַּבָּשָׁה (hayyabbāšâ, «lo árido/suelo seco») emerge por retracción obediente de las aguas ante el mandato divino.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 10,
    translation:
      'Llamó Dios al suelo seco «tierra», y a la reunión de las aguas la llamó «mares». Y vio Dios que era bueno.',
    translation_notes:
      'De nuevo estructura quiástica de nominación soberana: אֶרֶץ (ʾereṣ, aquí la tierra firme habitable) y מִקְוֵה הַמַּיִם (miqwēh hammayim, «acopio de las aguas», cognado de יִקָּווּ en v. 9), denominado con el plural יַמִּים (yammîm, «mares»). Concluida la separación tripartita del hábitat, retorna la aprobación כִּי־טוֹב.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 11,
    translation:
      'Dijo Dios: «Haga brotar la tierra vegetación: hierba que dé semilla y árbol frutal que dé fruto según su especie, con su semilla en él, sobre la tierra»; y así fue.',
    translation_notes:
      'Doble figura etimológica (acusativo interno): תַּדְשֵׁא הָאָרֶץ דֶּשֶׁא (tadšēʾ hāʾāreṣ dešeʾ, Hiphil yusivo + sustantivo) y מַזְרִיעַ זֶרַע (mazrîaʿ zeraʿ, participio Hiphil + sustantivo). Dios dota a la tierra de capacidad mediadora fecunda, ordenada perpetuamente según su מִין (mîn, «especie/clase»).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 12,
    translation:
      'Produjo, pues, la tierra vegetación: hierba que da semilla según su especie, y árbol que da fruto, con su semilla en él, según su especie. Y vio Dios que era bueno.',
    translation_notes:
      'וַתּוֹצֵא הָאָרֶץ (wattôṣēʾ hāʾāreṣ, Hiphil wayyiqtol de יצא, «hizo salir/produjo») registra la respuesta inmediata del suelo al mandato del v. 11. Destaca la morfología arcaica del sufijo pronominal en לְמִינֵהוּ (ləmînēhû, frente a לְמִינוֹ en v. 11), típica de la prosa solemne del Pentateuco.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 13,
    translation: 'Y hubo tarde y hubo mañana: día tercero.',
    translation_notes:
      'Cierra la primera tríada de días (vv. 3–13), dedicada a configurar y deslindar los tres ámbitos cósmicos (luz/tiempo, cielo/aguas, tierra fecunda) que serán poblados simétricamente en la segunda tríada (vv. 14–31). El ordinal שְׁלִישִׁי (šəlîšî) carece aún de artículo determinado.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 14,
    translation:
      'Dijo Dios: «Haya lumbreras en la expansión de los cielos para separar el día de la noche, y sirvan de señales para los tiempos señalados, para los días y los años,',
    translation_notes:
      'El yusivo singular יְהִי precede al sujeto plural מְאֹרֹת (məʾōrōt, sustantivo instrumental con prefijo מ־: «portadores de luz/lumbreras», distinto de אוֹר en v. 3). El weqatal וְהָיוּ asigna a los astros funciones litúrgicas y calendáricas: אֹתֹת (ʾōtōt, «señales») y מוֹעֲדִים (môʿădîm, «tiempos sagrados/estaciones»).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 15,
    translation: 'y sean por lumbreras en la expansión de los cielos para alumbrar sobre la tierra»; y así fue.',
    translation_notes:
      'El infinitivo constructo Hiphil לְהָאִיר (ləhāʾîr, «para alumbrar») subraya el carácter puramente servicial de los cuerpos celestes respecto de la tierra. Lejos de regir el destino humano como en la astrología mesopotámica, cumplen pasivamente su oficio luminoso: וַיְהִי־כֵן.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 16,
    translation:
      'Hizo Dios las dos grandes lumbreras —la lumbrera mayor para regir el día y la lumbrera menor para regir la noche— y también las estrellas.',
    translation_notes:
      'Intencionada polémica antimitológica: el texto evita los vocablos hebreos שֶׁמֶשׁ (Šemeš) y יָרֵחַ (Yārēaḥ), nombres de divinidades astrales semíticas, llamándolos solo הַמָּאוֹר הַגָּדֹל y הַמָּאוֹר הַקָּטֹן («la lumbrera mayor/menor»). Y despacha וְאֵת הַכּוֹכָבִים («y las estrellas») en sobrio apéndice final.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 17,
    translation: 'Dios las puso en la expansión de los cielos para alumbrar sobre la tierra,',
    translation_notes:
      'וַיִּתֵּן אֹתָם אֱלֹהִים (wayyittēn ʾōtām ʾĕlōhîm, Qal wayyiqtol de נתן) presenta a Dios colocando soberanamente los astros como lámparas fijadas en el רָקִיעַ (rāqîaʿ), reiterando su finalidad de servicio terrenal (לְהָאִיר עַל־הָאָרֶץ).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 18,
    translation: 'para regir en el día y en la noche, y para separar la luz de la oscuridad. Y vio Dios que era bueno.',
    translation_notes:
      'Los infinitivos לִמְשֹׁל (limšōl, Qal de משׁל, «regir/gobernar») y וּלֲהַבְדִּיל (ûlăhabdîl, Hiphil con ḥăṭēp pataḥ masorético bajo lamed) vinculan el cuarto día con el primero (v. 4): los astros administran en el orden creado la separación primordial entre luz y tinieblas.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 19,
    translation: 'Y hubo tarde y hubo mañana: día cuarto.',
    translation_notes:
      'יוֹם רְבִיעִי (yôm rəbîʿî, «día cuarto», sin artículo) cierra la jornada correspondiente al primer día de creación de la luz. La simetría estructural confirma que los días 1–3 establecen los reinos y los días 4–6 entronizan a sus respectivos moradores y regentes.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 20,
    translation:
      'Dijo Dios: «Bullan las aguas de seres vivientes, y vuelen aves sobre la tierra, frente a la expansión de los cielos».',
    translation_notes:
      'Doble paronomasia hebrea llena de dinamismo vital: יִשְׁרְצוּ הַמַּיִם שֶׁרֶץ (yišrəṣû hammayim šereṣ, «bullan las aguas con un bullir») y וְעוֹף יְעוֹפֵף (wəʿôp yəʿôpēp, sustantivo colectivo + Polel imperfecto/yusivo). Aparece por primera vez נֶפֶשׁ חַיָּה (nepeš ḥayyâ, «ser viviente» animado).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 21,
    translation:
      'Y creó Dios los grandes monstruos marinos y todo ser viviente que se desplaza, de los cuales bulleron las aguas según sus especies, y toda ave alada según su especie. Y vio Dios que era bueno.',
    translation_notes:
      'Reaparece por segunda vez el verbo exclusivo בָּרָא (וַיִּבְרָא, wayyibrāʾ) para subrayar que incluso הַתַּנִּינִם הַגְּדֹלִים (hattannînîm haggədōlîm, «los grandes monstruos marinos», temidos en Ugarit como fuerzas caóticas rivales de Baal) son simples criaturas modeladas por Dios.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 22,
    translation:
      'Y Dios los bendijo diciendo: «Sean fecundos y multiplíquense, y llenen las aguas en los mares, y multiplíquense las aves en la tierra».',
    translation_notes:
      'Primera ocurrencia de בֵּרַךְ (וַיְבָרֶךְ, waybārek, Piel): la bendición divina comunica potencia generativa autónoma a los seres animados mediante la tríada imperativa פְּרוּ וּרְבוּ וּמִלְאוּ (pərû ûrəbû ûmilʾû) y el yusivo apocopado יִרֶב (yireb) para las aves.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 23,
    translation: 'Y hubo tarde y hubo mañana: día quinto.',
    translation_notes:
      'יוֹם חֲמִישִׁי (yôm ḥămîšî, «día quinto») clausura la población de las esferas marina y aérea creadas en el segundo día (vv. 6–8), preparando la culminación terrestre y antropológica del sexto día.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 24,
    translation:
      'Dijo Dios: «Produzca la tierra seres vivientes según su especie: ganado, reptiles y animales salvajes según su especie»; y así fue.',
    translation_notes:
      'תּוֹצֵא הָאָרֶץ (tôṣēʾ hāʾāreṣ, Hiphil yusivo apocopado de יצא) clasifica la fauna terrestre en tres grupos: בְּהֵמָה (bəhēmâ, cuadrúpedos domesticables), רֶמֶשׂ (remeś, fauna menor reptante) y וְחַיְתוֹ־אֶרֶץ (wəḥaytô-ʾereṣ, con terminación poética arcaica -ô de estado constructo: «fieras de la tierra»).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 25,
    translation:
      'Hizo Dios los animales salvajes según su especie, el ganado según su especie y todo reptil del suelo según su especie. Y vio Dios que era bueno.',
    translation_notes:
      'En la ejecución narrativa (וַיַּעַשׂ), la forma poética חַיְתוֹ־אֶרֶץ del v. 24 pasa al constructo estándar חַיַּת הָאָרֶץ, e introduce por primera vez הָאֲדָמָה (hāʾădāmâ, «el suelo»), preparando léxicamente la inminente creación de אָדָם en el v. 26.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 26,
    translation:
      'Dijo entonces Dios: «Hagamos al ser humano a nuestra imagen, conforme a nuestra semejanza; y ejerzan dominio sobre los peces del mar, sobre las aves de los cielos, sobre el ganado, sobre toda la tierra y sobre todo reptil que se desplaza por la tierra».',
    translation_notes:
      'Rompiendo el patrón impersonal previo, Dios delibera en cohortativo plural נַעֲשֶׂה אָדָם (naʿăśeh ʾādām, plural deliberativo o de corte celeste). אָדָם sin artículo es colectivo, como confirma el plural וְיִרְדּוּ (wəyirdû, de רדה, virreinato regio); צֶלֶם (ṣelem, «imagen/efigie representativa») se matiza con דְּמוּת (dəmût, «semejanza»).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 27,
    translation:
      'Y creó Dios al ser humano a su imagen; a imagen de Dios lo creó; varón y mujer los creó.',
    translation_notes:
      'Solemne tricolon poético con triple repetición de בָּרָא (bārāʾ) y quiasmo central (בְּצַלְמוֹ / בְּצֶלֶם אֱלֹהִים). La transición del singular אֹתוֹ («lo creó», הָאָדָם colectivo) al plural אֹתָם («los creó», זָכָר וּנְקֵבָה, zākār ûnəqēbâ) afirma que varón y mujer portan por igual la imagen divina.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 28,
    translation:
      'Los bendijo Dios y les dijo Dios: «Sean fecundos y multiplíquense; llenen la tierra y sométanla; ejerzan dominio sobre los peces del mar, sobre las aves de los cielos y sobre todo ser viviente que se desplaza por la tierra».',
    translation_notes:
      'A diferencia del v. 22, aquí Dios se dirige personalmente a la humanidad (וַיֹּאמֶר לָהֶם). Los imperativos וְכִבְשֻׁהָ (wəkibšuhā, Qal de כבשׁ, «someter/encauzar la tierra») y וּרְדוּ (ûrədû, de רדה, «gobernar») confieren una mayordomía regia responsable, no explotación destructiva, como demuestra la dieta incruenta del v. 29.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 29,
    translation:
      'Dijo además Dios: «Miren, les doy toda planta que da semilla sobre la faz de toda la tierra, y todo árbol que tiene fruto con semilla; les servirá de alimento.',
    translation_notes:
      'הִנֵּה נָתַתִּי לָכֶם (hinnēh nātattî lākem) emplea el qatal performativo de concesión solemne («les doy/otorgo en este acto»). En la paz originaria de la creación, tanto la humanidad como la fauna reciben provisión vegetal sin derramamiento de sangre (לְאָכְלָה, ləʾoklâ, «para alimento»).',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 30,
    translation:
      'Y a todo animal de la tierra, a toda ave de los cielos y a todo lo que se desplaza por la tierra y tiene aliento de vida, les doy toda hierba verde por alimento»; y así fue.',
    translation_notes:
      'Sintácticamente depende aún del verbo נָתַתִּי del v. 29, rigiendo el objeto directo אֶת־כָּל־יֶרֶק עֵשֶׂב (ʾet-kol-yereq ʿēśeb, «todo verdor de hierba»). La cláusula אֲשֶׁר־בּוֹ נֶפֶשׁ חַיָּה destaca el principio vital compartido por toda la fauna terrestre y alada.',
  },
  {
    book: 'GEN',
    chapter: 1,
    verse: 31,
    translation:
      'Vio Dios todo lo que había hecho, y he aquí que era muy bueno. Y hubo tarde y hubo mañana: el día sexto.',
    translation_notes:
      'La séptima fórmula de evaluación culmina con la partícula deíctica וְהִנֵּה y el superlativo טוֹב מְאֹד (ṭôb məʾōd, «muy bueno»), celebrando la armonía integral del cosmos. Por primera vez el numeral lleva artículo determinado: יוֹם הַשִּׁשִּׁי (yôm haššiššî, «el día sexto»), marcando el clímax de la obra.',
  },
];
