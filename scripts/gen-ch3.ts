export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter3: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 3,
    verse: 1,
    translation:
      'La serpiente era más astuta que todos los animales del campo que Yahvé Dios había hecho, y dijo a la mujer: «¿Conque de veras les dijo Dios: “No coman de ningún árbol del huerto”?»',
    translation_notes:
      'Brillante paronomasia entre עָרוּם (ʿārûm, «astuto/sagaz») y עֲרוּמִּים («desnudos», 2:25). La cláusula אֲשֶׁר עָשָׂה יְהוָה אֱלֹהִים subraya que הַנָּחָשׁ es mera criatura y no principio dualista; ella omite el nombre pactal Yahvé y abre con אַף כִּי (ʾap kî, insinuación tergiversadora) invirtiendo el permiso generoso de 2:16.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 2,
    translation: 'La mujer respondió a la serpiente: «Del fruto de los árboles del huerto podemos comer;',
    translation_notes:
      'En su réplica (מִפְּרִי עֵץ־הַגָּן נֹאכֵל), la mujer corrige la exageración de la serpiente, pero atenúa sutilmente la magnanimidad original de 2:16 al omitir tanto כֹּל («todo») como el enfático infinitivo absoluto אָכֹל.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 3,
    translation:
      'pero del fruto del árbol que está en medio del huerto dijo Dios: “No comerán de él ni lo tocarán, no sea que mueran”».',
    translation_notes:
      'Tres desplazamientos significativos respecto de 2:17: identifica el árbol por su ubicación central, añade la prohibición hiperbólica וְלֹא תִגְּעוּ בוֹ («ni lo tocarán», Qal de נגע) y rebaja la certeza categórica de מוֹת תָּמוּת a eventualidad contingente con פֶּן־תְּמֻתוּן (pen-təmûtûn, con nûn paragógica: «no sea que mueran»).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 4,
    translation: 'Entonces la serpiente dijo a la mujer: «De ninguna manera morirán;',
    translation_notes:
      'Sintaxis inusual y enfática en לֹא־מוֹת תְּמֻתוּן (lōʾ-môt təmûtûn): en lugar de colocar לֹא entre el infinitivo absoluto y el verbo finito, la serpiente antepone לֹא a toda la locución de 2:17 para contradecir frontalmente la palabra de Dios.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 5,
    translation:
      'sino que Dios sabe que el día en que coman de él se les abrirán los ojos y serán como Dios, conocedores del bien y del mal».',
    translation_notes:
      'El participio יֹדֵעַ אֱלֹהִים atribuye a Dios celo mezquino de su prerrogativa. כֵּאלֹהִים יֹדְעֵי טוֹב וָרָע (kēʾlōhîm yōdəʿê ṭôb wārāʿ) puede entenderse como «como Dios» o «como seres divinos», prometiendo autonomía moral soberana mediante la apertura de los ojos (וְנִפְקְחוּ, Niphal weqatal de פקח).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 6,
    translation:
      'Vio la mujer que el árbol era bueno para comer, apetecible a los ojos y deseable para alcanzar sabiduría; tomó de su fruto y comió, y dio también a su marido, que estaba con ella, y él comió.',
    translation_notes:
      'וַתֵּרֶא הָאִשָּׁה כִּי טוֹב reproduce irónicamente la fórmula evaluativa divina del cap. 1; לְהַשְׂכִּיל (ləhaśkîl, Hiphil de שׂכל) alude a adquirir perspicacia autónoma. Cuatro wayyiqtol veloces narran la transgresión, y el conciso עִמָּהּ (ʿimmāh, «con ella») revela la presencia silenciosa y cómplice del marido.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 7,
    translation:
      'Entonces se abrieron los ojos de ambos y supieron que estaban desnudos; cosieron, pues, hojas de higuera y se hicieron ceñidores.',
    translation_notes:
      'Amarga ironía narrativa: se cumple literalmente וַתִּפָּקַחְנָה עֵינֵי שְׁנֵיהֶם וַיֵּדְעוּ («se abrieron los ojos... y supieron», cf. v. 5), pero el nuevo saber se reduce a descubrir que eran עֵירֻמִּם (ʿêrummim, desnudez expuesta y vulnerable, distinta en vocalización de עֲרוּמִּים en 2:25), cubriéndose con precarios חֲגֹרֹת («ceñidores»).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 8,
    translation:
      'Cuando oyeron el rumor de Yahvé Dios, que se paseaba por el huerto a la brisa del día, el hombre y su mujer se escondieron de la presencia de Yahvé Dios entre los árboles del huerto.',
    translation_notes:
      'קוֹל יְהוָה אֱלֹהִים מִתְהַלֵּךְ (qôl YHWH ʾĕlōhîm mithallēk, participio Hithpael) designa el sonido de la presencia divina recorriendo su jardín-santuario לְרוּחַ הַיּוֹם («a la brisa vespertina del día»). El verbo singular וַיִּתְחַבֵּא con sujeto compuesto refleja la fractura de la comunión con Dios.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 9,
    translation: 'Pero Yahvé Dios llamó al hombre y le preguntó: «¿Dónde estás?»',
    translation_notes:
      'אַיֶּכָּה (ʾayyekkâ, partícula interrogativa אַיֵּה con sufijo de 2.ª masc. sg.) no denota ignorancia espacial en Dios, sino interpelación pastoral y forense que invita al transgresor a salir de su ocultamiento y asumir su responsabilidad relacional (cf. la pregunta gemela a Caín en 4:9).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 10,
    translation:
      'Él respondió: «Oí tu voz en el huerto y tuve miedo, porque estaba desnudo; por eso me escondí».',
    translation_notes:
      'אֶת־קֹלְךָ שָׁמַעְתִּי antepone el objeto directo con énfasis evasivo: el hombre presenta su temor (וָאִירָא, wāʾîrāʾ, primera mención del miedo en la Biblia) y su desnudez (עֵירֹם, ʿêrōm) como causa de esconderse (וָאֵחָבֵא, Niphal), silenciando la desobediencia que los provocó.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 11,
    translation:
      'Le preguntó entonces: «¿Quién te hizo saber que estabas desnudo? ¿Acaso has comido del árbol del que te mandé que no comieras?»',
    translation_notes:
      'Doble interrogación judicial que desmonta la excusa del v. 10. En הֲמִן־הָעֵץ... אָכָלְתָּ, la partícula interrogativa הֲ recae sobre el sintagma preposicional inicial y posterga el verbo principal אָכָלְתָּ (ʾākāltā, en forma pausal solemne) hasta la última palabra del versículo.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 12,
    translation:
      'El hombre respondió: «La mujer que pusiste a mi lado, ella me dio del árbol, y comí».',
    translation_notes:
      'Fractura de la solidaridad celebrada en 2:23: con הָאִשָּׁה אֲשֶׁר נָתַתָּה עִמָּדִי («la mujer que pusiste conmigo», grafía plena נָתַתָּה) el hombre inculpa indirectamente al propio Dador divino, y con el pronombre enfático הִוא («ella») descarga la culpa sobre su compañera antes de admitir el escueto וָאֹכֵל.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 13,
    translation:
      'Dijo entonces Yahvé Dios a la mujer: «¿Qué es esto que has hecho?». Y la mujer respondió: «La serpiente me engañó, y comí».',
    translation_notes:
      'מַה־זֹּאת עָשִׂית (mah-zzōʾt ʿāśît) es fórmula jurídica de reconvención ante una falta grave consumada (cf. Gn 12:18; 29:25). La mujer emplea el Hiphil הִשִּׁיאַנִי (hiššîʾanî, de נשׁא, «seducir con engaño/embaucar»), reconociendo el espejismo de la promesa de 3:5 y concluyendo igualmente con וָאֹכֵל.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 14,
    translation:
      'Entonces Yahvé Dios dijo a la serpiente: «Por haber hecho esto, maldita seas entre todo el ganado y entre todos los animales del campo; sobre tu vientre te arrastrarás y polvo comerás todos los días de tu vida.',
    translation_notes:
      'A la serpiente no se le concede interrogatorio, sino sentencia directa (כִּי עָשִׂיתָ זֹּאת). La paronomasia transforma a quien era עָרוּם מִכֹּל («más astuta que todos», v. 1) en אָרוּר אַתָּה מִכָּל («maldita entre/separada de todos»); עָפָר תֹּאכַל es modismo semítico de humillación y derrota total (cf. Mi 7:17; Is 49:23).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 15,
    translation:
      'Pondré enemistad entre ti y la mujer, y entre tu descendencia y su descendencia: él te aplastará la cabeza, y tú le herirás el talón».',
    translation_notes:
      'Célebre protoevangelio: וְאֵיבָה אָשִׁית antepone «enemistad» rompiendo la alianza con el tentador. זַרְעָהּ (zarʿāh, «su descendencia/simiente», colectivo abierto a un representante singular retomado por הוּא, hûʾ) protagoniza con el raro verbo repetido שׁוּף (יְשׁוּפְךָ / תְּשׁוּפֶנּוּ) un duelo asimétrico entre golpe letal en רֹאשׁ («cabeza») y mordedura en עָקֵב («talón»).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 16,
    translation:
      'A la mujer le dijo: «Multiplicaré en gran manera tus penurias en tus embarazos; con dolor darás a luz a los hijos. Hacia tu marido será tu deseo, y él tendrá dominio sobre ti».',
    translation_notes:
      'Ni la mujer ni el varón reciben maldición directa (אָרוּר). הַרְבָּה אַרְבֶּה (infinitivo absoluto Hiphil de grafía anómala + yiqtol) rige la hendíadis עִצְּבוֹנֵךְ וְהֵרֹנֵךְ («la penuria de tus preñeces»). La reciprocidad igualitaria de 2:23–25 se distorsiona en tensión entre תְּשׁוּקָתֵךְ (təšûqātēk, «tu deseo/apego», cf. 4:7) y יִמְשָׁל־בָּךְ («dominará sobre ti»).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 17,
    translation:
      'Y a Adán le dijo: «Por cuanto hiciste caso a la voz de tu mujer y comiste del árbol del que te mandé diciendo: “No comerás de él”, maldito sea el suelo por tu causa; con penosa fatiga comerás de él todos los días de tu vida.',
    translation_notes:
      'וּלְאָדָם aparece vocalizado sin artículo (*ûləʾādām*, transitando a nombre propio Adán). שָׁמַע לְקוֹל significa «obedecer» por encima del mandato expreso צִוִּיתִיךָ; la maldición recae sobre הָאֲדָמָה («el suelo») בַּעֲבוּרֶךָ («por tu causa»), y el sustantivo בְּעִצָּבוֹן (bəʿiṣṣābôn, «con penosa fatiga») iguala el dolor laboral del varón al dolor maternal del v. 16.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 18,
    translation: 'Espinos y cardos te producirá, y comerás las plantas del campo.',
    translation_notes:
      'El par aliterativo קוֹץ וְדַרְדַּר (qôṣ wədardar, «espinos y cardos») invierte irónicamente el benigno וַיַּצְמַח de 2:9 con תַּצְמִיחַ לָךְ. Frente a los frutales espontáneos del jardín, el hombre pasa a depender del trabajoso cultivo de עֵשֶׂב הַשָּׂדֶה («las plantas/cereales del campo»).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 19,
    translation:
      'Con el sudor de tu frente comerás el pan hasta que vuelvas al suelo, pues de él fuiste tomado; porque polvo eres y al polvo volverás».',
    translation_notes:
      'בְּזֵעַת אַפֶּיךָ (bəzēʿat ʾappeykā, lit. «con el sudor de tu nariz/rostro») recuerda las narices que recibieron el soplo vital en 2:7. La sentencia se cierra con el solemne quiasmo כִּי־עָפָר אַתָּה וְאֶל־עָפָר תָּשׁוּב (kî-ʿāpār ʾattâ wəʾel-ʿāpār tāšûb), sellando la mortalidad anunciada en 2:17.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 20,
    translation:
      'El hombre llamó a su mujer Eva, por cuanto ella llegó a ser madre de todo viviente.',
    translation_notes:
      'Justo tras el veredicto de retorno al polvo, el hombre realiza un acto de fe en la continuidad de la vida prometida (v. 15) nombrando a su esposa חַוָּה (Ḥawwâ), nombre vinculado fonética y semánticamente con la raíz חיה/חוה («vivir»): אֵם כָּל־חָי (ʾēm kol-ḥāy, «madre de todo viviente»).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 21,
    translation:
      'Y Yahvé Dios hizo para el hombre y su mujer túnicas de piel, y los vistió.',
    translation_notes:
      'Gesto de misericordia protectora en medio del juicio: Dios sustituye los frágiles ceñidores vegetales (3:7) por durables כָּתְנוֹת עוֹר (kotnôt ʿôr, «túnicas de piel»). El Hiphil וַיַּלְבִּשֵׁם (wayyalbišēm, «los vistió») expresa cuidado paternal que resguarda su dignidad al salir al mundo exterior.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 22,
    translation:
      'Dijo luego Yahvé Dios: «He aquí que el ser humano ha llegado a ser como uno de nosotros, conociendo el bien y el mal; ahora, pues, no sea que alargue su mano, tome también del árbol de la vida, coma y viva para siempre…».',
    translation_notes:
      'כְּאַחַד מִמֶּנּוּ («como uno de nosotros») retoma el plural deliberativo de 1:26 con matiz grave tras la usurpación moral. La oración concluye con una célebre aposiopesis hebrea (וְעַתָּה פֶּן־יִשְׁלַח יָדוֹ..., cláusula preventiva truncada sin apódosis verbalizada), interrumpida por la acción inmediata del v. 23 para impedir perpetuar la condición caída.',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 23,
    translation:
      'Y lo sacó Yahvé Dios del huerto de Edén para que cultivara el suelo de donde había sido tomado.',
    translation_notes:
      'El Piel וַיְשַׁלְּחֵהוּ (wayšalləḥēhû, «lo envió fuera/despidió», vocablo usado también en derecho matrimonial y manumisión) responde por juego verbal a יִשְׁלַח («alargue») del v. 22, devolviendo al hombre a su vocación agraria fuera del santuario edénico (לַעֲבֹד אֶת־הָאֲדָמָה).',
  },
  {
    book: 'GEN',
    chapter: 3,
    verse: 24,
    translation:
      'Expulsó, pues, al ser humano, e instaló al oriente del huerto de Edén a los querubines y la llama de la espada que giraba en todo sentido, para custodiar el camino al árbol de la vida.',
    translation_notes:
      'וַיְגָרֶשׁ (waygāreš, Piel intensivo, «expulsó») y וַיַּשְׁכֵּן (wayyaškēn, Hiphil de שׁכן, raíz del tabernáculo) configuran a Edén como protosantuario custodiado al oriente por הַכְּרֻבִים (hakkərubîm, guardianes alados del trono sacro, cf. Éx 25:18–22) y הַחֶרֶב הַמִּתְהַפֶּכֶת (participio Hithpael, «espada que se revuelve incesantemente»).',
  },
];
