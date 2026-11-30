export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter9: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 9,
    verse: 1,
    translation:
      'Bendijo Dios a Noé y a sus hijos, y les dijo: «Sean fecundos, multiplíquense y llenen la tierra.',
    translation_notes:
      'וַיְבָרֶךְ אֱלֹהִים (waybārek ʾĕlōhîm) renueva literalmente la tríada imperativa de la creación originaria (1:28): פְּרוּ וּרְבוּ וּמִלְאוּ (pərû ûrəbû ûmilʾû). Noé emerge así como un nuevo Adán sobre una tierra purificada, aunque el mandato de dominio queda ahora reconfigurado por la realidad posdiluviana.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 2,
    translation:
      'El temor y el pavor hacia ustedes recaerán sobre todo animal de la tierra y sobre toda ave de los cielos; sobre todo lo que se desplaza por el suelo y sobre todos los peces del mar: en sus manos han sido entregados.',
    translation_notes:
      'Los sustantivos con sufijo de genitivo objetivo מוֹרַאֲכֶם וְחִתְּכֶם (môraʾăkem wəḥittəkem, «el temor y el espanto hacia ustedes») sustituyen la armonía de Gn 1:28 por una relación marcada por la tensión. El Niphal qatal נִתָּנוּ (nittānû) con בְּיֶדְכֶם («en sus manos») expresa cesión de potestad sobre la fauna.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 3,
    translation:
      'Todo ser que se mueve y tiene vida les servirá de alimento; así como la hierba verde, todo se los he dado.',
    translation_notes:
      'La frase כָּל־רֶמֶשׂ אֲשֶׁר הוּא־חַי (kol-remeś ʾăšer hûʾ-ḥay) amplía aquí el sentido de רֶמֶשׂ para abarcar a toda criatura móvil viva. El qatal performativo נָתַתִּי (nātattî) compara explícitamente esta concesión carnívora con la dieta vegetal original de 1:29–30 (כְּיֶרֶק עֵשֶׂב, kəyereq ʿēśeb).',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 4,
    translation:
      'Sin embargo, no comerán carne con su vida, es decir, su sangre.',
    translation_notes:
      'La partícula restrictiva אַךְ (ʾak, «solo/sin embargo») introduce el límite ético-sacral de la dieta humana mediante la aposición densa בְּנַפְשׁוֹ דָמוֹ (bənapšô dāmô, «en su vida, su sangre»). Al identificar la sangre (דָּם) con el principio vital (נֶפֶשׁ), se reserva la vida exclusivamente a Dios (cf. Lv 17:11).',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 5,
    translation:
      'Y ciertamente, por la sangre de sus vidas pediré cuentas: se las pediré a todo animal, y al ser humano —a cada uno por su hermano— le pediré cuentas de la vida del ser humano.',
    translation_notes:
      'La triple repetición del Qal yiqtol אֶדְרֹשׁ (ʾedrōš, de דרשׁ, «reclamar/exigir retribución jurídica») junto con la metáfora מִיַּד (miyyad, «de mano de») proclama la inviolabilidad de la vida humana. La expresión אִישׁ אָחִיו (ʾîš ʾāḥîw, «cada uno [respecto de] su hermano») consagra la fraternidad universal de la humanidad.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 6,
    translation:
      'Quien derrame sangre del ser humano, por el ser humano su sangre será derramada; porque a imagen de Dios hizo al ser humano.',
    translation_notes:
      'Dístico jurídico de quiasmo perfecto A–B–C / C′–B′–A′: שֹׁפֵךְ דַּם הָאָדָם / בָּאָדָם דָּמוֹ יִשָּׁפֵךְ (šōpēk dam hāʾādām / bāʾādām dāmô yiššāpēk), con Niphal pasivo יִשָּׁפֵךְ. La cláusula causal כִּי בְּצֶלֶם אֱלֹהִים (bəṣelem ʾĕlōhîm, cf. 1:27) funda la dignidad humana en la persistencia de la imagen divina tras el Diluvio.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 7,
    translation:
      'En cuanto a ustedes, sean fecundos y multiplíquense; extiéndanse en abundancia por la tierra y multiplíquense en ella».',
    translation_notes:
      'El pronombre enfático וְאַתֶּם (wəʾattem, «y en cuanto a ustedes») cierra la perícopa en inclusio con el v. 1 mediante cuatro imperativos Qal: פְּרוּ, וּרְבוּ, שִׁרְצ֥וּ (de שׁרץ, «proliferar en abundancia») y de nuevo וּרְבוּ־בָהּ, oponiendo la fecundidad vital a la violencia del homicidio.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 8,
    translation: 'Habló Dios a Noé y a sus hijos con él, diciendo:',
    translation_notes:
      'Fórmula introductoria וַיֹּאמֶר אֱלֹהִים... לֵאמֹר que abre una segunda alocución solemne (vv. 8–17), dedicada específicamente al establecimiento y a la señal visible del pacto universal (בְּרִית) con Noé y sus hijos.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 9,
    translation:
      '«He aquí que yo mismo establezco mi pacto con ustedes y con su descendencia después de ustedes,',
    translation_notes:
      'El pronombre independiente redundante וַאֲנִי הִנְנִי מֵקִים (waʾănî hinənî mēqîm, participio Hiphil de קום) enfatiza la iniciativa soberana y unilateral de Dios. La locución הֵקִים בְּרִית (hēqîm bərît) significa «instaurar/ratificar en vigor un pacto» ya anunciado en 6:18, abarcando a זַרְעֲכֶם («su descendencia»).',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 10,
    translation:
      'y con todo ser viviente que está con ustedes: aves, ganado y todo animal salvaje de la tierra que está con ustedes, desde todos los que salieron del arca hasta todo animal de la tierra.',
    translation_notes:
      'El pacto noájico adquiere alcance genuinamente cósmico al incluir explícitamente a כָּל־נֶפֶשׁ הַחַיָּה (kol-nepeš haḥayyâ, «todo ser viviente»). El merismo מִכֹּל יֹצְאֵי הַתֵּבָה לְכֹל חַיַּת הָאָרֶץ abarca tanto a los sobrevivientes del arca como a toda fauna futura.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 11,
    translation:
      'Establezco, pues, mi pacto con ustedes: nunca más será exterminada toda carne por las aguas del diluvio, ni habrá jamás otro diluvio para destruir la tierra».',
    translation_notes:
      'El weqatal performativo וַהֲקִמֹתִי (wahăqimōtî) sella el juramento incondicional: el Niphal יִכָּרֵת (yikkārēt, de כרת, «ser cercenado/exterminado») y el Piel לְשַׁחֵת (ləšaḥēt, «destruir») niegan definitivamente la repetición de הַמַּבּוּל (hammabbûl, «el diluvio cósmico»).',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 12,
    translation:
      'Y dijo Dios: «Esta es la señal del pacto que yo pongo entre mí y ustedes, y todo ser viviente que está con ustedes, por generaciones perpetuas:',
    translation_notes:
      'זֹאת אוֹת־הַבְּרִית (zōʾt ʾôt-habbərît, «esta es la señal del pacto») introduce el concepto de אוֹת («signo conmemorativo y garante», cf. Gn 17:11; Éx 31:13). La fórmula temporal לְדֹרֹת עוֹלָם (lədōrōt ʿôlām, «para generaciones perpetuas») subraya la vigencia permanente del pacto.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 13,
    translation:
      'mi arco he puesto en las nubes, y servirá como señal del pacto entre mí y la tierra.',
    translation_notes:
      'En el pacto noájico, אֶת־קַשְׁתִּי (ʾet-qaštî, de קֶשֶׁת, qešet) es el término habitual para el arco de guerra: al colgarlo en las nubes (בֶּעָנָן) mediante el qatal performativo נָתַתִּי (nātattî), Dios depone simbólicamente su arma de juicio y transforma el arco en אוֹת בְּרִית (ʾôt bərît) de paz con la tierra.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 14,
    translation:
      'Sucederá que cuando yo cubra de nubes la tierra, aparecerá el arco en las nubes;',
    translation_notes:
      'Construcción temporal iniciada por וְהָיָה seguida de la figura etimológica בְּעַנְנִי עָנָן (bəʿannənî ʿānān, infinitivo constructo Piel denominativo de ענן + sustantivo cognado, «al anublar yo nube»). El Niphal weqatal וְנִרְאֲתָה (wənirʾătâ) asegura la manifestación visible de הַקֶּשֶׁת cada vez que amenace la tormenta.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 15,
    translation:
      'entonces me acordaré de mi pacto que hay entre mí y ustedes y todo ser viviente de toda carne, y nunca más se convertirán las aguas en diluvio para destruir a toda carne.',
    translation_notes:
      'El weqatal וְזָכַרְתִּי (wəzākartî, «me acordaré») retoma el tema teológico clave de 8:1: el recuerdo divino garantiza fidelidad activa al pacto. La frase לֹא־יִהְיֶה עוֹד הַמַּיִם לְמַבּוּל (con verbo singular precediendo al sustantivo plural הַמַּיִם) reitera la protección perpetua sobre כָּל־בָּשָׂר.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 16,
    translation:
      'Estará el arco en las nubes, y al verlo recordaré el pacto eterno entre Dios y todo ser viviente de toda carne que hay sobre la tierra».',
    translation_notes:
      'El foco del signo recae primariamente en la mirada divina: וּרְאִיתִיהָ לִזְכֹּר (ûrəʾîtîhā lizkōr, «y la veré para recordar»). Aquí aparece por primera vez en la Escritura la expresión בְּרִית עוֹלָם (bərît ʿôlām, «pacto eterno/perpetuo»), con cambio solemne a la tercera persona אֱלֹהִים.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 17,
    translation:
      'Y dijo Dios a Noé: «Esta es la señal del pacto que he establecido entre mí y toda carne que hay sobre la tierra».',
    translation_notes:
      'Clausura en inclusio con el v. 12 mediante la fórmula demostrativa זֹאת אוֹת־הַבְּרִית y el Hiphil qatal הֲקִמֹתִי (hăqimōtî, «he establecido»), que declara jurídicamente consumada y sellada la alianza universal con כָּל־בָּשָׂר.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 18,
    translation:
      'Los hijos de Noé que salieron del arca fueron Sem, Cam y Jafet; y Cam fue el padre de Canaán.',
    translation_notes:
      'El narrador introduce la nueva sección genealógica (9:18–29) reidentificando a los tres patriarcas posdiluvianos —שֵׁם וְחָם וָיָפֶת— con el participio הַיֹּצְאִים («los que salieron»). La acotación anticipatoria וְחָם הוּא אֲבִי כְנָעַן («y Cam es el padre de Canaán») prepara el desenlace del v. 25.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 19,
    translation:
      'Estos tres fueron los hijos de Noé, y a partir de ellos se dispersó toda la tierra.',
    translation_notes:
      'El qatal נָפְצָה (nāpəṣâ, de נפץ II / פוץ, «dispersarse/extenderse») utiliza כָל־הָאָרֶץ («toda la tierra») por metonimia para designar a toda la humanidad futura, enlazando directamente con la Tabla de las Naciones (cap. 10) y con el relato de Babel (11:8–9).',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 20,
    translation:
      'Noé, hombre del suelo, fue el primero en plantar una viña.',
    translation_notes:
      'Sintaxis concisa y discutida: וַיָּחֶל (wayyāḥel, Hiphil de חלל III, «comenzar/iniciar») puede regir a אִישׁ הָאֲדָמָה («comenzó a ser labrador») o actuar como auxiliar de וַיִּטַּע כָּרֶם («fue el primero en plantar una viña») con אִישׁ הָאֲדָמָה en aposición («hombre del suelo», resonando con 5:29).',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 21,
    translation:
      'Bebió del vino, se embriagó y quedó descubierto en medio de su tienda.',
    translation_notes:
      'Secuencia rápida de tres wayyiqtol (וַיֵּשְׁתְּ... וַיִּשְׁכָּר וַיִּתְגַּל) culminando en el Hitpael reflexivo וַיִּתְגַּל (wayyitgal, de גלה, «se destapó/descubrió»). Destaca la ortografía arcaica del sufijo posesivo 3ms en אָהֳלֹה (ʾohŏlōh, con he en lugar de waw; cf. 12:8; 13:3).',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 22,
    translation:
      'Cam, padre de Canaán, vio la desnudez de su padre y se lo contó a sus dos hermanos que estaban afuera.',
    translation_notes:
      'El verbo וַיַּרְא (wayyarʾ) con el objeto עֶרְוַת אָבִיו (ʿerwat ʾābîw, «la desnudez de su padre») denuncia una transgresión grave contra el honor filial (cf. Lv 18:7–8), agravada por divulgarlo sin pudor mediante el Hiphil וַיַּגֵּד (wayyaggēd, de נגד) a sus hermanos בַּחוּץ («afuera»).',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 23,
    translation:
      'Entonces Sem y Jafet tomaron el manto, se lo pusieron sobre los hombros de ambos, caminaron de espaldas y cubrieron la desnudez de su padre; sus rostros miraban hacia atrás, de modo que no vieron la desnudez de su padre.',
    translation_notes:
      'וַיִּקַּח (wayyiqqaḥ, singular concordando con el primer sujeto שֵׁם) abre una cadena meticulosa de acciones reverentes con el adverbio repetido אֲחֹרַנִּית (ʾăḥōrannît, «de espaldas/hacia atrás»). El Piel וַיְכַסּוּ (waykassû, «cubrieron») y el contraste final לֹא רָאוּ exaltan la piedad filial frente a v. 22.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 24,
    translation:
      'Cuando Noé despertó de su embriaguez y supo lo que le había hecho su hijo menor,',
    translation_notes:
      'מִיֵּינוֹ (miyyênô, lit. «de su vino») emplea metonimia por el estupor etílico tras el wayyiqtol וַיִּיקֶץ (wayyîqeṣ, de יקץ, «despertar»). La calificación בְּנוֹ הַקָּטָן (bənô haqqāṭān, «su hijo menor/el más joven») alude a Cam o, según algunos exegetas, a su condición de menor en rango u honor.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 25,
    translation:
      'dijo: «¡Maldito sea Canaán! Siervo de siervos será para sus hermanos».',
    translation_notes:
      'El oráculo poético se abre con el participio pasivo אָרוּר (ʾārûr, primera maldición pronunciada por un ser humano en Génesis) y el superlativo hebreo de estado constructo עֶבֶד עֲבָדִים (ʿebed ʿăbādîm, «el más ínfimo de los siervos»). Significativamente, la maldición recae sobre כְּנָעַן (Canaán), no sobre Cam.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 26,
    translation:
      'Y añadió: «¡Bendito sea Yahvé, el Dios de Sem, y sea Canaán siervo suyo!',
    translation_notes:
      'En lugar de bendecir directamente a Sem, Noé entona una doxología a יְהֹוָה אֱלֹהֵי שֵׁם (Yahvé, el Dios de Sem), vinculando el nombre personal de Dios con el linaje semita. El sufijo poético arcaico לָמוֹ (lāmô, aquí con valor singular «para él» o colectivo «para ellos») reaparece como estribillo en el v. 27.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 27,
    translation:
      'Engrandezca Dios a Jafet, y habite en las tiendas de Sem; y sea Canaán siervo suyo».',
    translation_notes:
      'Brillante paronomasia etimológica entre el Hiphil yusivo יַפְתְּ (yapt, de פתה I, «ensanchar/dar amplitud») y el nombre יֶפֶת (yepet, Jafet). El sujeto del yusivo וְיִשְׁכֹּן (wəyiškōn, «habite») admite doble lectura clásica: Jafet como huésped bendecido en בְּאָהֳלֵי־שֵׁם, o Dios mismo morando entre el linaje de Sem.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 28,
    translation:
      'Vivió Noé después del diluvio trescientos cincuenta años.',
    translation_notes:
      'Retomando la fórmula cronológica sacerdotal del cap. 5 (וַיְחִי־נֹחַ, wayəḥî-nōaḥ), el texto resume el tramo posdiluviano de Noé (שְׁלֹשׁ מֵאוֹת שָׁנָה וַחֲמִשִּׁים שָׁנָה, 350 años), situándolo como puente viviente entre el mundo antediluviano y las naciones posteriores.',
  },
  {
    book: 'GEN',
    chapter: 9,
    verse: 29,
    translation:
      'Todos los días de Noé fueron novecientos cincuenta años, y murió.',
    translation_notes:
      'La fórmula conclusiva וַיִּהְיוּ כָּל־יְמֵי־נֹחַ... וַיָּמֹת (wayyihyû kol-yəmê-nōaḥ... wayyāmōt) cierra definitivamente la sección de las תּוֹלְדֹת de Noé (inaugurada en 6:9). Con 950 años (600 + 350), Noé clausura la era de los patriarcas de longevidad casi milenaria.',
  },
];
