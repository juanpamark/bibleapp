export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter7: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 7,
    verse: 1,
    translation:
      'Entonces Yahvé le dijo a Noé: «Entra tú y toda tu casa en el arca, porque a ti te he visto justo delante de mí en esta generación.',
    translation_notes:
      'El imperativo בֹּא (bōʾ, «entra/ven») invita a Noé y a כָל־בֵּיתְךָ («toda tu casa») al refugio ya concluido. El objeto antepuesto אֹתְךָ (ʾōtəkā, «a ti solo») subraya la singularidad de Noé como צַדִּיק לְפָנַי («justo delante de mí») en medio de הַדּוֹר הַזֶּה («esta generación»).',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 2,
    translation:
      'De todo animal puro tomarás contigo de siete en siete, macho y hembra; pero de los animales que no son puros, dos, macho y hembra;',
    translation_notes:
      'La repetición distributiva שִׁבְעָה שִׁבְעָה («de siete en siete», entendida como siete parejas o siete individuos por especie) reserva excedente de animales ritualmente puros (טְהוֹרָה, ṭəhôrâ) para los sacrificios de 8:20. Destaca el modismo antropomórfico אִישׁ וְאִשְׁתּוֹ (lit. «varón y su mujer») aplicado a las parejas animales.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 3,
    translation:
      'también de las aves del cielo, de siete en siete, macho y hembra, para conservar viva su descendencia sobre la faz de toda la tierra.',
    translation_notes:
      'Mientras el v. 2 usa אִישׁ וְאִשְׁתּוֹ, aquí el texto emplea זָכָר וּנְקֵבָה («macho y hembra») para עוֹף הַשָּׁמַיִם («las aves del cielo», sin distinguir pureza ritual, aunque la LXX añade «puras»). El infinitivo Piel לְחַיּוֹת זֶרַע (ləḥayyôt zeraʿ, «mantener viva la simiente») expresa el propósito preservador del arca.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 4,
    translation:
      'Porque dentro de siete días todavía, yo haré llover sobre la tierra cuarenta días y cuarenta noches, y borraré de la superficie del suelo todo ser existente que he hecho».',
    translation_notes:
      'El participio Hiphil inminente אָנֹכִי מַמְטִיר («yo haré llover», de מטר, cf. 2:5) fija un plazo de espera de siete días antes del lapso simbólico de juicio אַרְבָּעִים יוֹם וְאַרְבָּעִים לָיְלָה («cuarenta días y cuarenta noches»). El sustantivo raro הַיְקוּם (hayqûm, de קום, «todo lo que subsiste») aparece solo en Gn 7:4, 23 y Dt 11:6.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 5,
    translation: 'E hizo Noé conforme a todo lo que le ordenó Yahvé.',
    translation_notes:
      'Reitera la fórmula de obediencia plena de 6:22 (וַיַּעַשׂ נֹחַ כְּכֹל אֲשֶׁר־צִוָּהוּ), ahora vinculada al tetragrama יְהוָה y con sufijo pronominal directo sobre el verbo Piel (צִוָּהוּ, ṣiwwāhû, «le ordenó»). La narrativa presenta a Noé obedeciendo en silencio absoluto.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 6,
    translation: 'Noé tenía seiscientos años cuando vino el diluvio de aguas sobre la tierra.',
    translation_notes:
      'Cláusula circunstancial doble (וְנֹחַ... וְהַמַּבּוּל) que ancla el cataclismo en el año 600 de Noé (בֶּן־שֵׁשׁ מֵאוֹת שָׁנָה). El término técnico מַבּוּל (mabbûl, quizá cognado del acadio bubbulu, «inundación», o de יבל, «corriente») designa el colapso del océano cósmico superior sobre la tierra (cf. Sal 29:10).',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 7,
    translation:
      'Entró Noé en el arca, y con él sus hijos, su mujer y las mujeres de sus hijos, a causa de las aguas del diluvio.',
    translation_notes:
      'וַיָּבֹא (wayyābōʾ, singular con sujeto principal נֹחַ) cumple el mandato de 7:1 y 6:18. La locución preposicional מִפְּנֵי מֵי הַמַּבּוּל (mippənê mê hammabbûl, lit. «desde ante el rostro de las aguas del diluvio») retrata la inminente crecida como una presencia arrolladora de la que hay que ponerse a salvo.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 8,
    translation:
      'De los animales puros y de los animales que no son puros, de las aves y de todo lo que se arrastra sobre el suelo,',
    translation_notes:
      'El verso sintetiza en una sola frase los dos sistemas de clasificación presentes en el capítulo: la distinción cultual entre בְּהֵמָה טְהוֹרָה y אֲשֶׁר אֵינֶנָּה טְהֹרָה (v. 2), junto a la taxonomía creacional de aves (הָעוֹף) y reptiles terrestres (רֹמֵשׂ עַל־הָאֲדָמָה, cf. 6:20).',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 9,
    translation:
      'de dos en dos entraron con Noé en el arca, macho y hembra, como Dios le había ordenado a Noé.',
    translation_notes:
      'La repetición distributiva שְׁנַיִם שְׁנַיִם (šənayim šənayim, «de dos en dos») se refiere al modo ordenado de embarque por parejas (זָכָר וּנְקֵבָה), compatible tanto con el par único de animales impuros como con las siete parejas de los puros. El sujeto son los animales mismos (בָּאוּ, «entraron»).',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 10,
    translation: 'Al cabo de los siete días, las aguas del diluvio vinieron sobre la tierra.',
    translation_notes:
      'לְשִׁבְעַת הַיָּמִים (ləšibʿat hayyāmîm, con artículo determinado que remite al plazo exacto del v. 4) marca el vencimiento de la semana de espera. El verbo estativo הָיוּ («estuvieron/vinieron») inaugura con sobriedad la irrupción de מֵי הַמַּבּוּל («las aguas del diluvio»).',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 11,
    translation:
      'En el año seiscientos de la vida de Noé, en el mes segundo, a los diecisiete días del mes, en aquel mismo día se rompieron todas las fuentes del gran abismo y se abrieron las compuertas del cielo.',
    translation_notes:
      'El fechado analístico solemne (mes segundo, día 17; la LXX lee 27) enmarca un quiasmo cósmico con dos verbos Niphal: נִבְקְעוּ («se hendieron») las מַעְיְנֹת תְּהוֹם רַבָּה («fuentes del gran abismo», evocando תְהוֹם de 1:2) y נִפְתָּחוּ («se abrieron») las אֲרֻבֹּת הַשָּׁמַיִם («compuertas del cielo», revirtiendo el firmamento de 1:6–7).',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 12,
    translation: 'Y cayó la lluvia torrencial sobre la tierra cuarenta días y cuarenta noches.',
    translation_notes:
      'הַגֶּשֶׁם (haggešem, con artículo determinado) designa específicamente el aguacero invernal recio y sostenido (distinto de מָטָר, lluvia común). Su duración de אַרְבָּעִים יוֹם וְאַרְבָּעִים לָיְלָה cumple al pie de la letra la advertencia divina de 7:4.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 13,
    translation:
      'En ese mismo día entró Noé en el arca, y con él Sem, Cam y Jafet, hijos de Noé, la mujer de Noé y las tres mujeres de sus hijos;',
    translation_notes:
      'La locución enfática sacerdotal בְּעֶצֶם הַיּוֹם הַזֶּה (bəʿeṣem hayyôm hazzeh, lit. «en el hueso/médula de este mismo día», cf. Gn 17:23; Éx 12:41) subraya la precisión del momento decisivo en que el arca acoge nominalmente a los ocho sobrevivientes, recapitulando el embarque antes del cierre definitivo.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 14,
    translation:
      'ellos, y todo animal silvestre según su especie, todo ganado según su especie, todo reptil que se arrastra sobre la tierra según su especie, y toda ave según su especie, todo pájaro, todo ser alado.',
    translation_notes:
      'El catálogo cuatripartito de fauna (חַיָּה, בְּהֵמָה, רֶמֶשׂ y עוֹף, con el estribillo לְמִינָהּ / לְמִינֵהוּ) reproduce el inventario completo de la creación de Gn 1:21–25. El cierre poético asindético כֹּל צִפּוֹר כָּל־כָּנָף («todo pájaro, toda ala») expresa totalidad absoluta.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 15,
    translation:
      'Entraron con Noé en el arca, de dos en dos, de toda carne en la que hay aliento de vida.',
    translation_notes:
      'Retoma en forma de resumen solemne la fraseología de 6:17 y 7:9: שְׁנַיִם שְׁנַיִם («de dos en dos») y כָּל־הַבָּשָׂר אֲשֶׁר־בּוֹ רוּחַ חַיִּים («toda carne en la que hay aliento de vida»), enfatizando que el arca alberga un microcosmos completo de la creación animada.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 16,
    translation:
      'Los que entraron, macho y hembra de toda carne, entraron como Dios le había ordenado; y Yahvé cerró la puerta tras él.',
    translation_notes:
      'La figura etimológica וְהַבָּאִים... בָּאוּ («los que entraban entraron») sella la obediencia del ingreso, dando paso al gesto personal más entrañable del relato: וַיִּסְגֹּר יְהוָה בַּעֲדוֹ (wayyisgōr Yhwh baʿădô, «Yahvé cerró tras él»), en contraste con Gilgamesh XI, donde Utnapištim debe sellar su propia puerta.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 17,
    translation:
      'El diluvio duró cuarenta días sobre la tierra; las aguas crecieron y alzaron el arca, que se elevó por encima de la tierra.',
    translation_notes:
      'Una cadena vibrante de cuatro wayyiqtol (וַיְהִי... וַיִּרְבּוּ... וַיִּשְׂאוּ... וַתָּרָם) narra el levantamiento progresivo del arca sobre la masa líquida. El verbo וַיִּרְבּוּ (de רבה, «multiplicarse») crea una aguda ironía frente a 1:28: ahora son las aguas del juicio las que se multiplican sobre la tierra.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 18,
    translation:
      'Las aguas prevalecieron y crecieron en gran manera sobre la tierra, mientras el arca avanzaba sobre la superficie de las aguas.',
    translation_notes:
      'El verbo וַיִּגְבְּרוּ (wayyigbərû, Qal de גבר, «prevalecer/imponerse con poder guerrero», misma raíz de גִּבֹּרִים en 6:4) describe el triunfo arrollador de la inundación. Frente a ello, וַתֵּלֶךְ הַתֵּבָה עַל־פְּנֵי הַמָּיִם («el arca andaba sobre la faz de las aguas») recuerda la presencia creadora sobre las aguas en 1:2.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 19,
    translation:
      'Tanto prevalecieron las aguas sobre la tierra que quedaron cubiertas todas las montañas altas que hay debajo de todos los cielos.',
    translation_notes:
      'La reduplicación superlativa מְאֹד מְאֹד (məʾōd məʾōd, «en grado sumo») junto a la reiteración de כָּל (כָּל־הֶהָרִים... כָּל־הַשָּׁמָיִם) enfatiza la reversión cósmica al estado acuático primordial previo a 1:9. El Pual pasivo וַיְכֻסּוּ (waykussû, de כסה) consuma la sumersión total.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 20,
    translation: 'Quince codos más arriba prevalecieron las aguas, y las montañas quedaron cubiertas.',
    translation_notes:
      'La altura de חֲמֵשׁ עֶשְׂרֵה אַמָּה («quince codos», aprox. 6,75 m) por encima de las cumbres equivale exactamente a la mitad del puntal del arca (treinta codos, 6:15), indicando el margen de flotación suficiente para navegar libre de escollos sobre las montañas sumergidas.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 21,
    translation:
      'Pereció toda carne que se mueve sobre la tierra: aves, ganado, animales silvestres, todo ser que bulle sobre la tierra y toda la humanidad.',
    translation_notes:
      'El verbo solemne וַיִּגְוַע (wayyigwaʿ, «expiró/pereció», cumpliendo 6:17) se despliega mediante la preposición partitiva בְּ (בָּעוֹף וּבַבְּהֵמָה...) que enumera la fauna en el orden de Gn 1 —incluida la figura etimológica הַשֶּׁרֶץ הַשֹּׁרֵץ («todo lo que bulle»)— hasta culminar lúgubremente en וְכֹל הָאָדָם («toda la humanidad»).',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 22,
    translation:
      'Todo lo que tenía aliento de espíritu de vida en su nariz, de todo cuanto había en tierra seca, murió.',
    translation_notes:
      'La frase única נִשְׁמַת־רוּחַ חַיִּים בְּאַפָּיו fusiona el lenguaje creador de 2:7 (נִשְׁמַת חַיִּים בְּאַפָּיו) y 6:17 (רוּחַ חַיִּים), retratando la retirada del aliento divino. El sustantivo חָרָבָה (ḥārābâ, «tierra seca», mismo término del cruce del Mar Rojo en Éx 14:21) delimita el alcance a las criaturas terrestres, sellado con el seco מֵתוּ («murieron»).',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 23,
    translation:
      'Borró todo ser existente que había sobre la faz del suelo, desde el hombre hasta el ganado, los reptiles y las aves del cielo; fueron borrados de la tierra, y quedó solamente Noé y los que estaban con él en el arca.',
    translation_notes:
      'El Qal activo וַיִּמַח (wayyimaḥ, con Yahvé como sujeto implícito; algunos vocalizan Niphal) se duplica con el Niphal plural וַיִּמָּחוּ («fueron borrados»), cumpliendo literalmente 6:7 y 7:4. El Niphal וַיִּשָּׁאֶר (de שׁאר, raíz del «remanente») con la partícula restrictiva אַךְ־נֹחַ («solamente Noé») inaugura la teología bíblica del resto preservado.',
  },
  {
    book: 'GEN',
    chapter: 7,
    verse: 24,
    translation: 'Y prevalecieron las aguas sobre la tierra ciento cincuenta días.',
    translation_notes:
      'Los ciento cincuenta días (חֲמִשִּׁים וּמְאַת יוֹם, cinco meses exactos de treinta días desde el día 17 del mes segundo hasta el día 17 del mes séptimo en 8:4) marcan el silencio abisal del caos triunfante, preparando el punto de inflexión teológico de 8:1 («Y se acordó Dios de Noé»).',
  },
];
