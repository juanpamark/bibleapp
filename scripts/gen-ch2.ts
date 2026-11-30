export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter2: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 2,
    verse: 1,
    translation: 'Así quedaron concluidos los cielos y la tierra, y todas sus huestes.',
    translation_notes:
      'וַיְכֻלּוּ (waykullû, Pual wayyiqtol pasivo de כלה) forma una inclusio estructural exacta con 1:1 mediante el binomio הַשָּׁמַיִם וְהָאָרֶץ. El sustantivo צְבָאָם (ṣəbāʾām, «sus huestes/ejércitos») designa el conjunto ordenado de todos los seres celestes y terrestres en perfecta disposición.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 2,
    translation:
      'Concluyó Dios en el día séptimo la obra que había hecho, y cesó en el día séptimo de toda la obra que había hecho.',
    translation_notes:
      'El Texto Masorético lee בַּיּוֹם הַשְּׁבִיעִי («en el día séptimo», mientras SamP y LXX armonizan con «sexto»): el Piel declarativo/culminativo וַיְכַל (waykal) indica que el reposo mismo corona la obra. וַיִּשְׁבֹּת (wayyišbōt, Qal de שׁבת, raíz de šabbāt) significa «cesar» gozosamente de proyectar nueva obra (מְלָאכָה).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 3,
    translation:
      'Bendijo Dios el día séptimo y lo santificó, porque en él cesó de toda la obra que Dios había creado y llevado a cabo.',
    translation_notes:
      'Primera aparición de la raíz קדשׁ en la Escritura: וַיְקַדֵּשׁ (wayqaddēš, Piel, «santificó/consagró») erige un santuario en el tiempo antes que en el espacio. El giro final אֲשֶׁר־בָּרָא אֱלֹהִים לַעֲשׂוֹת (lit. «que creó Dios para hacer») entrelaza los dos verbos rectores del prólogo (בָּרָא y עָשָׂה).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 4,
    translation:
      'Estos son los orígenes de los cielos y de la tierra cuando fueron creados, el día en que Yahvé Dios hizo tierra y cielos.',
    translation_notes:
      'Primera de las diez fórmulas estructurales אֵלֶּה תוֹלְדוֹת (ʾēlleh tôlədôt, «estos son los orígenes/generaciones») que vertebran Génesis. El quiasmo invierte הַשָּׁמַיִם וְהָאָרֶץ en אֶרֶץ וְשָׁמָיִם (sin artículo, centrando el foco en la tierra), muestra la célebre hē minúscula masorética en בְּהִבָּרְאָם e introduce el nombre compuesto יְהוָה אֱלֹהִים (YHWH ʾĕlōhîm).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 5,
    translation:
      'Aún no había en la tierra ningún arbusto del campo, ni había brotado todavía ninguna planta del campo, porque Yahvé Dios no había hecho llover sobre la tierra ni había ser humano para cultivar el suelo;',
    translation_notes:
      'טֶרֶם (ṭerem, «aún no») seguido de yiqtol (יִהְיֶה, יִצְמָח) expresa anterioridad en contexto pasado. Se introduce desde el inicio la paronomasia programática entre אָדָם (ʾādām, «ser humano») y הָאֲדָמָה (hāʾădāmâ, «el suelo cultivable»), cuya fertilidad aguarda lluvia divina y labranza humana (לַעֲבֹד).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 6,
    translation: 'sino que un manantial subía de la tierra y regaba toda la superficie del suelo.',
    translation_notes:
      'אֵד (ʾēd, cognado del acadio edû, «flujo subterráneo/manantial» o bruma acuífera) va acompañado de la secuencia yiqtol + weqatal (יַעֲלֶה... וְהִשְׁקָה), que en hebreo clásico describe una acción iterativa o habitual en el pasado: el riego constante que humedecía la arcilla antes de modelar al hombre.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 7,
    translation:
      'Entonces Yahvé Dios formó al ser humano del polvo del suelo, sopló en su nariz aliento de vida, y el ser humano llegó a ser un ser viviente.',
    translation_notes:
      'וַיִּיצֶר (wayyîṣer, con doble yôd, verbo propio del alfarero: יצר) rige doble acusativo de materia: הָאָדָם עָפָר מִן־הָאֲדָמָה (ʾādām del polvo de la ʾădāmâ). Al infundir נִשְׁמַת חַיִּים (nišmat ḥayyîm, «aliento de vida»), el hombre no «recibe» un alma separable, sino que deviene holísticamente נֶפֶשׁ חַיָּה (nepeš ḥayyâ, «ser viviente»).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 8,
    translation: 'Luego Yahvé Dios plantó un huerto en Edén, al oriente, y puso allí al ser humano que había formado.',
    translation_notes:
      'וַיִּטַּע (wayyiṭṭaʿ, Qal de נטע, «plantó») presenta a Yahvé Dios como divino horticultor que prepara un recinto cercado (גַּן, gan) en עֵדֶן (ʿĒden, evocando tanto el sumerio-acadio edinu, «llanura fértil», como la raíz hebrea עדן, «delicia/abundancia»).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 9,
    translation:
      'Yahvé Dios hizo brotar del suelo toda clase de árboles hermosos a la vista y buenos para comer; y en medio del huerto, el árbol de la vida y el árbol del conocimiento del bien y del mal.',
    translation_notes:
      'La generosidad divina conjuga belleza estética (נֶחְמָד לְמַרְאֶה) y sustento (טוֹב לְמַאֲכָל). Destaca la construcción הַדַּעַת טוֹב וָרָע (haddaʿat ṭôb wārāʿ), donde el sustantivo verbal articular הַדַּעַת conserva régimen verbal directo sobre el merismo טוֹב וָרָע («bien y mal», discernimiento moral y autonomía total).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 10,
    translation: 'De Edén salía un río para regar el huerto, y de allí se dividía en cuatro brazos.',
    translation_notes:
      'La cláusula participial וְנָהָר יֹצֵא (wənāhār yōṣēʾ) seguida de יִפָּרֵד וְהָיָה expresa flujo continuo desde el santuario-jardín hacia las cuatro regiones del mundo conocido (אַרְבָּעָה רָאשִׁים, lit. «cuatro cabezas/cabeceras»), motivo retomado en la escatología del templo (Ez 47:1–12; Ap 22:1–2).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 11,
    translation: 'El nombre del primero es Pisón; este es el que rodea toda la tierra de Havilá, donde hay oro.',
    translation_notes:
      'פִּישׁוֹן (Pîšôn, vinculado a la raíz פושׁ, «saltar/desbordarse») circunda (הַסֹּבֵב, participio Qal de סבב) la región de הַחֲוִילָה (haḤăwîlâ, con artículo en hebreo, asociada tradicionalmente con Arabia o el sur mesopotámico), célebre por sus yacimientos auríferos (אֲשֶׁר־שָׁם הַזָּהָב).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 12,
    translation: 'El oro de aquella tierra es fino; allí hay bedelio y piedra de ónice.',
    translation_notes:
      'Morfología pentateucal arcaica en הַהִוא (ketiv perpetuo consonántico הוּא vocalizado masoréticamente hahîʾ) y ḥăṭēp pataḥ en וּזֲהַב. הַבְּדֹלַח (habbədōlaḥ, resina aromática preciosa) y אֶבֶן הַשֹּׁהַם (ʾeben haššōham, ónice o cornalina, piedra sacerdotal en Éx 28:9, 20) evocan riqueza sacral en Edén.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 13,
    translation: 'El nombre del segundo río es Guijón; este es el que rodea toda la tierra de Cus.',
    translation_notes:
      'גִּיחוֹן (Gîḥôn, de גיח, «brotar con ímpetu», nombre que llevará también el manantial sagrado de Jerusalén en 1 R 1:33) rodea la tierra de כּוּשׁ (Kûš, designación habitual de Nubia/Etiopía, o bien eco antiguo de Kas/Kassitas en oriente), trazando una geografía teológica universal.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 14,
    translation:
      'El nombre del tercer río es Tigris; este es el que corre al oriente de Asiria. Y el cuarto río es el Éufrates.',
    translation_notes:
      'חִדֶּקֶל (Ḥiddeqel, cognado del sumerio Idigna y acadio Idiqlat, el Tigris) fluye קִדְמַת אַשּׁוּר («al oriente de/frente a Asur»). El cuarto río, פְרָת (Pərāt, acadio Purattu, el Éufrates), tan célebre en el Antiguo Oriente que no requiere cláusula descriptiva adicional.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 15,
    translation:
      'Tomó, pues, Yahvé Dios al ser humano y lo instaló en el huerto de Edén para que lo cultivara y lo custodiara.',
    translation_notes:
      'וַיַּנִּחֵהוּ (wayyanniḥēhû, Hiphil B de נוח, «instalar en reposo seguro») retoma el relato de v. 8. El par de infinitivos לְעָבְדָהּ וּלְשָׁמְרָהּ (ləʿobdāh ûləšomrāh, «servir/cultivar y guardar/custodiar», con sufijos femeninos referidos a אֲדָמָה o a גַּן como femenino) emplea vocabulario técnico sacerdotal (cf. Nm 3:7–8).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 16,
    translation:
      'Y Yahvé Dios dio este mandato al ser humano: «De todo árbol del huerto podrás comer con toda libertad;',
    translation_notes:
      'Primera aparición de צִוָּה (וַיְצַו, wayṣaw, Piel de צוה), fundamento de la ética aliancista. El mandato divino comienza con una generosidad amplísima expresada por el infinitivo absoluto más yiqtol אָכֹל תֹּאכֵל (ʾākōl tōʾkēl, «comerás libremente»), en simétrico contraste con מוֹת תָּמוּת del v. 17.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 17,
    translation:
      'pero del árbol del conocimiento del bien y del mal no comerás, porque el día en que comas de él, sin duda morirás».',
    translation_notes:
      'La prohibición apodíctica לֹא תֹאכַל (lōʾ tōʾkal, לֹא + yiqtol, forma de los mandamientos permanentes) señala el límite constitutivo de la criatura ante su Creador. בְּיוֹם אֲכָלְךָ es giro idiomático de certeza inmediata («en cuanto comas»), sellado por la fórmula jurídica מוֹת תָּמוּת (môt tāmût, infinitivo absoluto + yiqtol: «sin duda morirás»).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 18,
    translation:
      'Dijo luego Yahvé Dios: «No es bueno que el ser humano esté solo; le haré una ayuda que le corresponda».',
    translation_notes:
      'El abrupto לֹא־טוֹב (lōʾ-ṭôb, «no es bueno») contrasta dramáticamente con el séptuple טוֹב del cap. 1: la creación permanece incompleta en la soledad humana. עֵזֶר כְּנֶגְדּוֹ (ʿēzer kənegdô) une עֵזֶר («auxilio/socorro», dicho mayormente de Dios mismo, sin connotar inferioridad) con כְּנֶגְדּוֹ («como frente a él», paridad recíproca cara a cara).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 19,
    translation:
      'Formó Yahvé Dios del suelo todo animal del campo y toda ave de los cielos, y los llevó ante el ser humano para ver cómo los llamaría; y todo nombre que el ser humano dio a cada ser viviente, ese fue su nombre.',
    translation_notes:
      'וַיִּצֶר aparece aquí con grafía defectiva (una sola yôd, frente a וַיִּיצֶר en v. 7). Dios asocia libremente al ser humano a su obra ordenadora (לִרְאוֹת מַה־יִּקְרָא־לוֹ), delegándole la potestad de discernir e imponer nombre a cada נֶפֶשׁ חַיָּה terrestre y alada.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 20,
    translation:
      'Puso el ser humano nombre a todo el ganado, a las aves de los cielos y a todo animal del campo; pero para el ser humano no se halló una ayuda que le correspondiera.',
    translation_notes:
      'El ejercicio de nombrar (שֵׁמוֹת) permite al hombre constatar experiencialmente su diferencia cualitativa frente al reino animal. En וּלְאָדָם לֹא־מָצָא עֵזֶר כְּנֶגְדּוֹ (ûləʾādām lōʾ-māṣāʾ, vocalizado sin artículo), el Qal qatal activo funciona con valor impersonal («no se halló») o tiene por sujeto a Dios/al hombre.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 21,
    translation:
      'Entonces Yahvé Dios hizo caer un sopor profundo sobre el ser humano y, mientras dormía, tomó una de sus costillas y cerró con carne el lugar.',
    translation_notes:
      'תַּרְדֵּמָה (tardēmâ) designa un letargo sobrenatural inducido por Dios durante revelaciones o actos soberanos (cf. Gn 15:12; 1 S 26:12). צֵלָע (ṣēlāʿ, «costado/flanco» arquitectónico en el resto del AT; aquí con partitivo אַחַת מִצַּלְעֹתָיו, «una de sus costillas/costados») simboliza consustancialidad e igualdad de rango.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 22,
    translation:
      'Con la costilla que había tomado del ser humano, Yahvé Dios formó una mujer y la trajo ante el ser humano.',
    translation_notes:
      'Cambia significativamente el verbo creador: tras יָצַר («modelar» arcilla) para el varón y los animales, para la mujer emplea וַיִּבֶן (wayyiben, Qal de בנה, «edificar/construir» con arte arquitectónico). וַיְבִאֶהָ אֶל־הָאָדָם evoca el gesto nupcial del padrino o padre que conduce a la novia al esposo.',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 23,
    translation:
      'Exclamó entonces el ser humano: «¡Esta sí es ahora hueso de mis huesos y carne de mi carne! Esta será llamada mujer, porque del varón fue tomada».',
    translation_notes:
      'Primer discurso humano de la Biblia, articulado en júbilo poético con triple deíctico זֹאת (zōʾt הַפַּעַם, «¡esta vez sí!»). La fórmula de alianza y parentesco עֶצֶם מֵעֲצָמַי וּבָשָׂר מִבְּשָׂרִי culmina en la asonancia poética אִשָּׁה / אִישׁ (ʾiššâ / ʾîš) y el raro pasivo Qal qatal לֻקֳחָה (luqŏḥâ, «fue tomada»).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 24,
    translation:
      'Por eso dejará el hombre a su padre y a su madre, se unirá a su mujer, y llegarán a ser una sola carne.',
    translation_notes:
      'Reflexión etiológica del narrador introducida por עַל־כֵּן con yiqtol gnómico/normativo יַעֲזָב (yaʿăzob). El verbo וְדָבַק (wədābaq בְּ־, «adherirse firmemente», término de fidelidad pactal en Dt 10:20) expresa un vínculo conyugal más primario que la casa paterna, restaurando la unidad en בָּשָׂר אֶחָד (bāśār ʾeḥād).',
  },
  {
    book: 'GEN',
    chapter: 2,
    verse: 25,
    translation:
      'Estaban ambos desnudos, el hombre y su mujer, y no sentían vergüenza el uno ante el otro.',
    translation_notes:
      'עֲרוּמִּים (ʿărûmmîm, plural de עָרוֹם con dāgēš fuerte en la mem) prepara fonéticamente el juego de palabras inmediato con עָרוּם (ʿārûm, «astuto») de la serpiente en 3:1. El Hithpolel recíproco יִתְבֹּשָׁשׁוּ (yitbōšāšû, de בושׁ) denota transparencia mutua e integridad relacional intacta.',
  },
];
