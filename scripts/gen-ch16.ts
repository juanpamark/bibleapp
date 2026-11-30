export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter16: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 16,
    verse: 1,
    translation:
      'Sarai, esposa de Abram, no le había dado hijos; pero tenía una sierva egipcia cuyo nombre era Agar.',
    translation_notes:
      'La cláusula circunstancial con sujeto antepuesto וְשָׂרַי... לֹא יָלְדָה לוֹ (*wəśāray... lōʾ yālədāh lô*) reabre la tensión de la esterilidad (11:30). שִׁפְחָה מִצְרִית (*šipḥāh miṣrît*, «sierva egipcia») sugiere que הָגָר (*hāgār*, nombre asociado a la raíz semítica «huir/emigrar») provino de la estancia en Egipto (12:16).',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 2,
    translation:
      'Dijo Sarai a Abram: «Mira, Yahvé me ha impedido dar a luz; llégate, por favor, a mi sierva, quizá por medio de ella obtenga hijos». Y escuchó Abram la voz de Sarai.',
    translation_notes:
      'Sarai atribuye su esterilidad a Yahvé (עֲצָרַנִי, de עצר, «retener/cerrar») y usa el eufemismo conyugal בֹּא־נָא אֶל־ (*bōʾ-nāʾ ʾel-*). El Niphal אִבָּנֶה (*ʾibbāneh*, lit. «sea yo edificada», de בנה) juega paronomásticamente con בֵּן (*bēn*, «hijo»), mientras וַיִּשְׁמַע... לְקוֹל שָׂרָי recuerda la fórmula de 3:17.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 3,
    translation:
      'Tomó entonces Sarai, esposa de Abram, a Agar la egipcia, su sierva —al cabo de diez años de habitar Abram en la tierra de Canaán—, y se la dio a su esposo Abram como esposa.',
    translation_notes:
      'La secuencia וַתִּקַּח... וַתִּתֵּן (*wattiqqaḥ... wattittēn*, «tomó y dio», eco sutil de 3:6) sigue una costumbre jurídica atestiguada en el Código de Hammurabi (§146) y en tablillas de Nuzi: la esposa estéril entrega su sierva como esposa secundaria (לְאִשָּׁה, *ləʾiššāh*) para engendrar descendencia legal.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 4,
    translation:
      'Él se llegó a Agar y ella concibió; pero al ver que había concebido, miró con menosprecio a su señora.',
    translation_notes:
      'El verbo וַתֵּקַל (*wattēqal*, Qal de קלל, lit. «se volvió liviana/insignificante») con גְּבִרְתָּהּ (*gəbirtāh*, «su señora/ama») como sujeto y בְּעֵינֶיהָ («a sus ojos») expresa la súbita inversión de prestigio dentro del hogar patriarcal al concebir la sierva.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 5,
    translation:
      'Dijo Sarai a Abram: «¡Recaiga sobre ti mi agravio! Yo misma puse a mi sierva en tu regazo, y al ver que ha concebido, he perdido estima a sus ojos. ¡Juzgue Yahvé entre tú y yo!».',
    translation_notes:
      'חֲמָסִי עָלֶיךָ (*ḥămāsî ʿālêkā*, «la injusticia sufrida por mí recaiga sobre ti») invoca el arbitraje divino con el yusivo יִשְׁפֹּט יְהוָה (*yišpōṭ yhwh*). El Texto Masorético coloca un punto extraordinario (*punctum extraordinarium*) sobre la segunda *yod* de וּבֵינֶיׄךָ (*ûbênêkā*), anomalía gráfica transmitida por los escribas antiguos.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 6,
    translation:
      'Respondió Abram a Sarai: «Ahí tienes a tu sierva en tu mano; haz con ella lo que te parezca bien». Entonces Sarai la maltrató, y ella huyó de su presencia.',
    translation_notes:
      'Al devolverla בְּיָדֵךְ (*bəyādēk*, «en tu mano/potestad») como שִׁפְחָתֵךְ («tu sierva», ya no esposa), Abram abdica de su protección. El Piel וַתְּעַנֶּהָ (*wattəʿannehā*, de ענה, «humillar/oprimir») es el mismo verbo que 15:13 usó para la opresión de Israel en Egipto, ahora invertido sobre una egipcia.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 7,
    translation:
      'La halló el ángel de Yahvé junto a un manantial de agua en el desierto, junto al manantial que está en el camino de Sur,',
    translation_notes:
      'Primera aparición en la Biblia de מַלְאַךְ יְהוָה (*malʾak yhwh*, «el ángel/mensajero de Yahvé»), figura teofánica que habla en primera persona como Dios mismo (v. 10) y es identificada con Yahvé (v. 13). El camino de שׁוּר (*šûr*) cruza el Sinaí noroccidental en ruta directa hacia Egipto.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 8,
    translation:
      'y le dijo: «Agar, sierva de Sarai, ¿de dónde vienes y adónde vas?». Ella respondió: «Huyo de la presencia de Sarai, mi señora».',
    translation_notes:
      'El mensajero interpela a Agar por su nombre —cosa que ni Abram ni Sarai hicieron en todo el relato— junto a su condición (שִׁפְחַת שָׂרַי) y la doble pregunta אֵי־מִזֶּה בָאת וְאָנָה תֵלֵכִי (*ʾê-mizzeh bāʾt wəʾānāh tēlēkî*). El participio בֹּרַחַת (*bōraḥat*, «estoy huyendo») confiesa su fuga sin responder adónde va.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 9,
    translation:
      'Le dijo el ángel de Yahvé: «Vuelve a tu señora y sométete bajo su mano».',
    translation_notes:
      'El imperativo Hitpael וְהִתְעַנִּי (*wəhitʿannî*, de la misma raíz ענה que el Piel de v. 6) significa «humíllate/sométete voluntariamente» bajo las manos (תַּחַת יָדֶיהָ) de Sarai. El regreso asegura la supervivencia del niño y su reconocimiento dentro de la casa de Abram.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 10,
    translation:
      'Le dijo además el ángel de Yahvé: «Multiplicaré en gran manera tu descendencia, que por su multitud no podrá contarse».',
    translation_notes:
      'La figura etimológica Hiphil הַרְבָּה אַרְבֶּה (*harbāh ʾarbeh*, infinitivo absoluto + imperfecto de רבה, «multiplicando multiplicaré») otorga a Agar, única mujer en el Génesis en recibir tal promesa directa, una bendición de זֶרַע (*zeraʿ*) innumerable (לֹא יִסָּפֵר מֵרֹב) paralela a las hechas a Abram.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 11,
    translation:
      'Y le dijo el ángel de Yahvé: «He aquí que estás encinta y darás a luz un hijo, y llamarás su nombre Ismael, porque Yahvé ha escuchado tu aflicción.',
    translation_notes:
      'Fórmula clásica de anunciación de nacimiento: הִנָּךְ הָרָה וְיֹלַדְתְּ בֵּן (*hinnāk hārāh wəyōladt bēn*, participio femenino arcaico en *-t*). La etimología del nombre יִשְׁמָעֵאל (*yišmāʿēʾl*, «Dios escucha») se explica mediante כִּי־שָׁמַע יְהוָה אֶל־עָנְיֵךְ (*kî-šāmaʿ yhwh ʾel-ʿonyēk*, resonando con ענה de vv. 6 y 9).',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 12,
    translation:
      'Él será como un asno montés entre los hombres: su mano estará contra todos, y la mano de todos contra él; y habitará frente a todos sus hermanos».',
    translation_notes:
      'El constructo metafórico פֶּרֶא אָדָם (*pereʾ ʾādām*, «onagro/asno salvaje de hombre», cf. Job 39:5–8) simboliza la libertad indómita del beduino del desierto. La locución עַל־פְּנֵי כָל־אֶחָיו (*ʿal-pənê kol-ʾeḥāyw*) combina el sentido geográfico («al oriente de/frente a») con el de desafío independiente.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 13,
    translation:
      'Entonces ella llamó el nombre de Yahvé, que hablaba con ella: «Tú eres el Dios que me ve», pues dijo: «¿Acaso también aquí he visto a quien me ve?».',
    translation_notes:
      'Agar es la única persona en la Biblia que otorga un nombre teofánico a Yahvé: אֵל רֳאִי (*ʾēl rŏʾî*, *El-roí*, «Dios de visión» o «Dios que me ve», jugando con el sustantivo רֳאִי y el participio רֹאִי). Su pregunta elíptica הֲגַם הֲלֹם רָאִיתִי אַחֲרֵי רֹאִי (*hăgam hălōm rāʾîtî ʾaḥărê rōʾî*) celebra haber visto a Dios y seguir viva.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 14,
    translation:
      'Por eso se llamó aquel pozo Beer Lahay Roí; he aquí que está entre Cades y Béred.',
    translation_notes:
      'La etiología עַל־כֵּן קָרָא (*ʿal-kēn qārāʾ*, sujeto impersonal, «se llamó») explica el nombre בְּאֵר לַחַי רֹאִי (*bəʾēr laḥay rōʾî*, «pozo del Viviente que me ve»), sintetizando la supervivencia de Agar ante la teofanía. El emplazamiento entre קָדֵשׁ (*qādēš*) y בָּרֶד (*bāred*) sitúa el santuario en el Négueb occidental.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 15,
    translation:
      'Dio a luz Agar un hijo a Abram, y Abram puso por nombre Ismael al hijo que Agar le había dado.',
    translation_notes:
      'Al omitir el relato del retorno de Agar y pasar directamente a וַתֵּלֶד הָגָר לְאַבְרָם בֵּן (*wattēled hāgār ləʾabrām bēn*), la narración confirma su obediencia y la paternidad legal reconocida por Abram. Que Abram imponga el nombre יִשְׁמָעֵאל (*yišmāʿēʾl*) presupone que Agar le comunicó el oráculo del desierto.',
  },
  {
    book: 'GEN',
    chapter: 16,
    verse: 16,
    translation:
      'Tenía Abram ochenta y seis años cuando Agar dio a luz a Ismael para Abram.',
    translation_notes:
      'La nota cronológica בֶּן־שְׁמֹנִים שָׁנָה וְשֵׁשׁ שָׁנִים (*ben-šəmōnîm šānāh wəšēš šānîm*, «ochenta y seis años») concuerda exactamente con los setenta y cinco años de 12:4 más los diez de residencia en Canaán de 16:3 y la gestación. Cierra la sección dejando trece años de silencio antes del pacto de la circuncisión (17:1).',
  },
];
