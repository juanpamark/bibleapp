export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter20: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 20,
    verse: 1,
    translation:
      'Abraham partió de allí hacia la región del Négueb, se estableció entre Cades y Sur, y residió como forastero en Guerar.',
    translation_notes:
      'וַיִּסַּע (*wayyissaʿ*, Qal de נסע, «arrancar estacas/levantar campamento») describe el traslado seminómada hacia אַרְצָה הַנֶּגֶב (*ʾarṣâ hanneḡeḇ*, «la tierra del sur/Négueb»). וַיָּגָר (*wayyāḡār*, de גור) precisa la condición jurídica de extranjero residente (*gēr*) en גְּרָר (*gərār*).',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 2,
    translation:
      'Abraham dijo acerca de Sara, su esposa: «Es mi hermana». Entonces Abimelec, rey de Guerar, mandó llamar y tomó a Sara.',
    translation_notes:
      'La preposición אֶל (*ʾel*) funciona aquí con el valor de עַל («acerca de/respecto a»), uso documentado en hebreo clásico (cf. 1 S 4:19). אֲבִימֶלֶךְ (*ʾăḇîmeleḵ*, «mi padre es rey» o «padre del rey») actúa como nombre dinástico en Guerar, y וַיִּקַּח (*wayyiqqaḥ*, «tomó») denota incorporación al harén real.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 3,
    translation:
      'Pero Dios vino a Abimelec en un sueño nocturno y le dijo: «Mira, eres hombre muerto por causa de la mujer que has tomado, pues ella está casada con marido».',
    translation_notes:
      'Primera revelación en sueño (בַּחֲלוֹם הַלָּיְלָה, *baḥălôm hallāylâ*) del Génesis, rasgo habitual en narraciones con אֱלֹהִים (*ʾĕlōhîm*). הִנְּךָ מֵת (*hinnəḵā mēṯ*, presentativo + participio Qal) dicta sentencia inminente, y la figura etimológica בְּעֻלַת בָּעַל (*bəʿulaṯ bāʿal*) recalca su vínculo matrimonial legítimo.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 4,
    translation:
      'Pero Abimelec no se había acercado a ella, y respondió: «Señor, ¿acaso darás muerte a una nación aunque sea justa?',
    translation_notes:
      'La cláusula circunstancial anterior וַאֲבִימֶלֶךְ לֹא קָרַב (*lōʾ qāraḇ*, eufemismo de relación sexual) declara su inocencia de hecho. Invocando a Dios como אֲדֹנָי (*ʾăḏōnāy*, «Señor»), Abimelec formula un alegato en eco a 18:23-25: הֲגוֹי גַּם־צַדִּיק תַּהֲרֹג (*hăḡôy gam-ṣaddîq tahărōḡ*).',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 5,
    translation:
      '¿Acaso no me dijo él mismo: “Es mi hermana”, y ella misma también dijo: “Es mi hermano”? Con integridad de corazón y con limpieza de mis manos he hecho esto».',
    translation_notes:
      'El énfasis pronominal וְהִיא־גַם־הִוא (*wəhîʾ-ḡam-hîʾ*, «y ella, también ella») subraya la confirmación de Sara. El binomio jurídico-sapiencial בְּתָם־לְבָבִי (*bəṯām-ləḇāḇî*, «integridad de mi corazón») y בְּנִקְיֹן כַּפַּי (*bəniqyōn kappay*, «limpieza de mis palmas», cf. Sal 26:6) proclama inocencia interior y externa.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 6,
    translation:
      'Dios le respondió en el sueño: «También yo sé que con integridad de tu corazón has hecho esto; por eso también yo te impedí pecar contra mí, y no te permití tocarla.',
    translation_notes:
      'הָאֱלֹהִים (*hāʾĕlōhîm*, con artículo determinado) repite dos veces גַּם־אָנֹכִי (*gam-ʾānōḵî*, «también yo»), reconociendo la buena fe del rey pero atribuyendo su preservación al freno divino (וָאֶחְשֹׂךְ, *wāʾeḥśōḵ*). El infinitivo defectivo מֵחֲטוֹ־לִי (*mēḥăṭô-lî*, de חטא) define el adulterio como ofensa directa contra Dios.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 7,
    translation:
      'Ahora, pues, devuelve la esposa a ese hombre, porque él es profeta y orará por ti, y vivirás. Pero si no la devuelves, sabe bien que ciertamente morirás, tú y todos los tuyos».',
    translation_notes:
      'Primera aparición del sustantivo נָבִיא (*nāḇîʾ*, «profeta») en la Biblia hebrea, vinculado explícitamente al ministerio de intercesión (וְיִתְפַּלֵּל בַּעַדְךָ, *wəyiṯpallēl baʿaḏəḵā*, Hithpael de פלל). La advertencia final emplea el infinitivo absoluto intensivo מוֹת תָּמוּת (*môṯ tāmûṯ*, «morirás irremisiblemente», cf. 2:17).',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 8,
    translation:
      'Abimelec madrugó por la mañana, llamó a todos sus servidores y les refirió todas estas palabras a oídos de ellos; y aquellos hombres tuvieron mucho temor.',
    translation_notes:
      'וַיַּשְׁכֵּם... בַּבֹּקֶר (*wayyaškēm babbōqer*, «madrugó al alba») refleja diligencia inmediata (cf. 19:27; 21:14). El modismo בְּאָזְנֵיהֶם (*bəʾoznêhem*, «en sus oídos») indica comunicación pública y solemne, y el temor de la corte (וַיִּירְאוּ... מְאֹד, *wayyîrʾû məʾōḏ*) desmiente de antemano el prejuicio de Abraham (v. 11).',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 9,
    translation:
      'Luego Abimelec llamó a Abraham y le dijo: «¿Qué nos has hecho? ¿Y en qué pequé contra ti, para que hayas traído sobre mí y sobre mi reino un pecado tan grande? ¡Has cometido conmigo cosas que no deben hacerse!».',
    translation_notes:
      'חֲטָאָה גְדֹלָה (*ḥăṭāʾâ ḡəḏōlâ*, «un gran pecado») es una locución jurídica del Antiguo Oriente (paralela al acadio y ugarítico) para calificar el adulterio como falta capital. La triple repetición de la raíz עשׂה en מַעֲשִׂים אֲשֶׁר לֹא־יֵעָשׂוּ עָשִׂיתָ (con Niphal modal «que no deben hacerse») censura la transgresión ética.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 10,
    translation:
      'Y añadió Abimelec a Abraham: «¿Qué viste o qué pretendías para hacer semejante cosa?».',
    translation_notes:
      'La reiteración de וַיֹּאמֶר (*wayyōʾmer*) sin respuesta intermedia marca una pausa incómoda ante el silencio de Abraham. La interrogación מָה רָאִיתָ (*mâ rāʾîṯā*, lit. «¿qué viste?») significa idiomáticamente «¿qué motivo hallaste o qué te propusiste?» para obrar así.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 11,
    translation:
      'Respondió Abraham: «Porque pensé: “Seguramente no hay temor de Dios en este lugar, y me matarán por causa de mi esposa”.',
    translation_notes:
      'אָמַרְתִּי (*ʾāmartî*, «dije [en mi interior]/pensé») introduce su razonamiento, reforzado por la partícula רַק (*raq*, «ciertamente/sin duda»). יִרְאַת אֱלֹהִים (*yirʾaṯ ʾĕlōhîm*, «temor de Dios») designa la conciencia ética universal que protege al extranjero, irónicamente vigente en Guerar (v. 8).',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 12,
    translation:
      'Además, en verdad ella es mi hermana: es hija de mi padre, aunque no hija de mi madre, y llegó a ser mi esposa.',
    translation_notes:
      'וְגַם־אָמְנָה (*wəḡam-ʾāmnâ*, adverbio enfático derivado de אמן, «y además en verdad») aduce un parentesco real: el matrimonio entre medio hermanos paternos (בַת־אָבִי... לֹא בַת־אִמִּי, *ḇaṯ-ʾāḇî... lōʾ ḇaṯ-ʾimmî*), práctica tolerada en la era patriarcal antes de ser vedada en Lv 18:9, 11.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 13,
    translation:
      'Cuando Dios me hizo peregrinar lejos de la casa de mi padre, le dije a ella: “Este será el favor que me harás: en todo lugar adonde lleguemos, di acerca de mí: ‘Es mi hermano’”».',
    translation_notes:
      'Rasgo sintáctico singular: הִתְעוּ... אֱלֹהִים (*hiṯʿû ʾĕlōhîm*, Hiphil plural 3cp de תעה, «hacer errar/peregrinar») concuerda en plural con אֱלֹהִים, acomodando quizá el discurso ante un rey pagano (cf. 35:7). חַסְדֵּךְ (*ḥasdēḵ*, «tu lealtad/favor») apela a la fidelidad conyugal, y אִמְרִי־לִי equivale a «di respecto a mí».',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 14,
    translation:
      'Entonces Abimelec tomó ovejas y ganado vacuno, siervos y siervas, y se los dio a Abraham, y le devolvió a Sara, su esposa.',
    translation_notes:
      'A diferencia de 12:16, Abimelec entrega צֹאן וּבָקָר וַעֲבָדִים וּשְׁפָחֹת (*ṣōʾn ûḇāqār waʿăḇāḏîm ûšəp̄āḥōṯ*) como obsequio reparador al restituir a Sara. El Hiphil וַיָּשֶׁב (*wayyāšeḇ*, de שׁוב) ejecuta puntualmente el mandato הָשֵׁב («devuelve») de v. 7.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 15,
    translation:
      'Y le dijo Abimelec: «Mira, mi tierra está ante ti; habita donde te parezca mejor».',
    translation_notes:
      'אַרְצִי לְפָנֶיךָ (*ʾarṣî ləp̄āneḵā*, «mi tierra está delante de ti») constituye una fórmula diplomática de libre establecimiento (cf. 13:9; 47:6), en claro contraste con la expulsión de Egipto en 12:19-20. El imperativo Qal שֵׁב (*šēḇ*, de ישׁב) otorga pleno derecho de residencia.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 16,
    translation:
      'Y a Sara le dijo: «Mira, he dado mil piezas de plata a tu hermano; esto te servirá como velo para los ojos ante todos los que están contigo, y ante todos quedarás vindicada».',
    translation_notes:
      'Llamar a Abraham לְאָחִיךְ (*ləʾāḥîḵ*, «a tu hermano») conlleva una fina ironía regia. כְּסוּת עֵינַיִם (*kəsûṯ ʿênayim*, lit. «cobertura de ojos») es una expresión legal que denota compensación pública exoneradora; וְנֹכָחַת (*wənōḵāḥaṯ*, Niphal femenino de יכח) proclama que Sara queda plenamente vindicada.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 17,
    translation:
      'Entonces Abraham oró a Dios, y Dios sanó a Abimelec, a su esposa y a sus siervas, y pudieron dar a luz.',
    translation_notes:
      'Se cumple el rol anunciado en v. 7 mediante el Hithpael וַיִּתְפַּלֵּל (*wayyiṯpallēl*, «intercedió/oró»). El verbo וַיִּרְפָּא (*wayyirpāʾ*, Qal de רפא, «sanó») restaura la fecundidad de la casa real, preparando irónicamente el nacimiento prometido de Isaac al inicio del capítulo siguiente.',
  },
  {
    book: 'GEN',
    chapter: 20,
    verse: 18,
    translation:
      'Pues Yahvé había cerrado por completo toda matriz en la casa de Abimelec por causa de Sara, la esposa de Abraham.',
    translation_notes:
      'Único versículo del capítulo con el tetragrama יְהוָה (*YHWH*), sirviendo de puente directo hacia 21:1. La figura enfática infinitivo absoluto + *qatal* עָצֹר עָצַר (*ʿāṣōr ʿāṣar*, «había cerrado completamente») sobre כָּל־רֶחֶם (*kol-reḥem*, «toda matriz») explica retroactivamente la plaga sanada en v. 17.',
  },
];
