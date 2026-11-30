export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const jonahChapter1: TranslatedVerse[] = [
  {
    book: 'JON',
    chapter: 1,
    verse: 1,
    translation: 'Vino la palabra de Yahvé a Jonás, hijo de Amitay, diciendo:',
    translation_notes:
      'Fórmula clásica de investidura profética וַיְהִי דְּבַר־יְהוָה (wayhî dĕbar-Yhwh, Qal wayyiqtol de הָיָה). Entre los Doce Profetas Menores, solo Jonás comienza con una secuencia narrativa en lugar de un encabezamiento nominal, enmarcando el libro como relato profético didáctico (cf. 1 Reyes 17:2, 8). Hay fina ironía en su genealogía: יוֹנָה (Yônâ) significa «paloma» (ave asociada en Os 7:11 con la insensatez huidiza de Efraín), e «hijo de אֲמִתַּי» (ʾĂmittay, de אֱמֶת ʾĕmet, «fidelidad/verdad»). Históricamente, Jonás hijo de Amitay, oriundo de Gat-jéfer en Galilea, profetizó bajo Jeroboam II de Israel (ca. 786–746 a. C.; cf. 2 Reyes 14:25).',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 2,
    translation:
      '«Levántate, ve a Nínive, la gran ciudad, y proclama contra ella, porque su maldad ha subido hasta mi presencia».',
    translation_notes:
      'La cadena asindética de imperativos Qal קוּם לֵךְ (qûm lēk, «levántate, ve») expresa movilización inmediata. נִינְוֵה (Nînĕwēh, acadio Ninua, junto al río Tigris frente a la actual Mosul) era una metrópoli ancestral de Asiria (Gn 10:11–12) y posterior capital imperial célebre por su crueldad bélica (Nah 3:1). El epíteto הָעִיר הַגְּדוֹלָה (hāʿîr haggĕdôlâ, «la gran ciudad») introduce el adjetivo clave גָּדוֹל (gādôl, «grande»), que aparece catorce veces en la obra. Nótese וּקְרָא עָלֶיהָ (ûqĕrāʾ ʿālêhā, «proclama contra ella», con matiz judicial adversativo frente a אֵלֶיהָ en Jon 3:2) y el verbo עָלְתָה (ʿālĕtâ, Qal perfecto de עָלָה, «ha subido» el clamor de רָעָתָם rāʿātām, «su maldad», cf. Gn 18:20–21), que prepara el contraste espacial con el descenso de Jonás en el v. 3.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 3,
    translation:
      'Pero Jonás se levantó para huir hacia Tarsis, lejos de la presencia de Yahvé; bajó a Jope, halló una embarcación que se dirigía a Tarsis, pagó su pasaje y bajó a ella para ir con ellos hacia Tarsis, lejos de la presencia de Yahvé.',
    translation_notes:
      'Ruptura irónica de expectativa: וַיָּקָם יוֹנָה (wayyāqām Yônâ, «se levantó Jonás») parece iniciar la obediencia al mandato קוּם (v. 2), pero gira bruscamente con לִבְרֹחַ תַּרְשִׁישָׁה (librōaḥ Taršîšâ, Qal infinitivo de בָּרַח más ה direccional, «para huir hacia Tarsis»). Mientras Nínive estaba al noreste en Mesopotamia, תַּרְשִׁישׁ (asociada con Tartessos en el suroeste ibérico o el extremo occidental del Mediterráneo, cf. Is 66:19; Sal 139:7–9) representaba el confín opuesto del mundo conocido; יָפוֹ (Yāpô, Jope, actual Jaffa) servía de puerto costero. Aquí se inaugura el leitmotiv descendente del verbo יָרַד (yārad, Qal wayyiqtol וַיֵּרֶד wayyēred): «bajó a Jope» y «bajó a ella» (cf. v. 5; Jon 2:6). La doble cláusula מִלִּפְנֵי יְהוָה (millipnê Yhwh, «lejos de la presencia de Yahvé», modismo de dimisión del servicio profético, cf. 1 Reyes 17:1) forma una inclusio que subraya la futilidad de su huida.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 4,
    translation:
      'Pero Yahvé arrojó un gran viento hacia el mar, y hubo una gran tempestad en el mar, de modo que la embarcación estaba a punto de hacerse pedazos.',
    translation_notes:
      'Cláusula disyuntiva con sujeto antepuesto וַיהוָה הֵטִיל (waYhwh hēṭîl) que contrapone la intervención soberana de Dios a la fuga del profeta. El Hiphil perfecto הֵטִיל (de טוֹל ṭûl, «arrojar/lanzar» con violencia balística como una jabalina, cf. 1 Sam 18:11) abre un cuádruple leitmotiv en el capítulo (vv. 4, 5, 12, 15), acompañado de dos usos de גָּדוֹל («gran viento», «gran tempestad»). Destaca la audaz personificación y paronomasia hebrea וְהָאֳנִיָּה חִשְּׁבָה לְהִשָּׁבֵר (wĕhāʾŏniyyâ ḥiššĕbâ lĕhiššābēr): literalmente «la embarcación pensaba quebrarse» (Piel perfecto de חָשַׁב, «pensar/calcular», seguido del infinitivo Niphal de שָׁבַר, «romperse»); hasta el navío de madera acusa el peligro divino al que Jonás permanece ajeno.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 5,
    translation:
      'Los marineros tuvieron miedo y clamaron cada uno a su dios, y arrojaron al mar los enseres que había en la embarcación para aligerar el peso sobre ellos. Pero Jonás había bajado al fondo de la nave, se había acostado y dormía profundamente.',
    translation_notes:
      'Contraste intencional entre la tripulación pagana (הַמַּלָּחִים hammallāḥîm, préstamo náutico sumerio-acadio malāḥu), que teme, ora y actúa arrojando הַכֵּלִים («los enseres/el cargamento», וַיָּטִלוּ wayyāṭîlû, Hiphil de טוֹל; cf. Hch 27:18–19), y la apatía del profeta. La oración disyuntiva con Qal perfecto וְיוֹנָה יָרַד (wĕYônâ yārad, con valor pluscuamperfecto: «había bajado») marca el tercer descenso de Jonás hacia יַרְכְּתֵי הַסְּפִינָה (yarkĕtê hassĕpînâ, constructo dual «lo más recóndito de la nave techada»; סְפִינָה es hápax legómenon en el AT, de סָפַן, «cubrir con tablas»). Resalta la paronomasia acústica entre יָרַד (yārad, «bajó») y וַיֵּרָדַם (wayyērādam, Niphal de רָדַם, «sumirse en letargo profundo», raíz de תַּרְדֵּמָה; la LXX vierte vívidamente que «roncaba», cf. el contraste cristológico en Mr 4:38).',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 6,
    translation:
      'Entonces se le acercó el capitán del barco y le dijo: «¿Qué haces tú durmiendo profundamente? ¡Levántate, clama a tu Dios! Quizás Dios piense en nosotros y no perezcamos».',
    translation_notes:
      'El título náutico רַב הַחֹבֵל (rab haḥōbēl, lit. «jefe de los que manejan las cuerdas/aparejos», de חֶבֶל, cf. Ez 27:8, 27–29) designa al capitán. Con punzante ironía dramática, el pagano despierta al profeta —participio Niphal נִרְדָּם (nirdām, «sumido en sopor»)— repitiéndole exactamente los dos imperativos de Yahvé en Jon 1:2: קוּם קְרָא (qûm qĕrāʾ, «¡levántate, clama!»). El verbo יִתְעַשֵּׁת (yitʿaššēt, Hithpael imperfecto de עָשַׁת, hápax legómenon en el hebreo bíblico, afín al arameo imperial de Dn 6:4) significa «pensar con benevolencia en / fijar su atención en nosotros». Su cauteloso אוּלַי («quizás... y no perezcamos») anticipa la confesión del rey de Nínive en Jon 3:9.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 7,
    translation:
      'Y se dijeron cada uno a su compañero: «Vengan, echemos suertes para saber por culpa de quién nos ha sobrevenido esta calamidad». Echaron, pues, suertes, y la suerte cayó sobre Jonás.',
    translation_notes:
      'Tras el imperativo exhortativo plural לְכוּ (lĕkû, «vengan»), dos cohortativos de primera persona plural expresan resolución colectiva: וְנַפִּילָה (wĕnappîlâ, Hiphil de נָפַל, lit. «hagamos caer suertes») y וְנֵדְעָה (wĕnēdĕʿâ, Qal de יָדַע, «para saber»). En Israel y el antiguo Cercano Oriente el sorteo (גּוֹרָלוֹת gôrālôt) servía para señalar judicialmente al responsable de una ofensa oculta contra la divinidad (cf. Jos 7:14; 1 Sam 14:41–42; Pr 16:33). El compuesto coloquial בְּשֶׁלְּמִי (bĕšellĕmî: בְּ + relativo שֶׁ־ + לְ + מִי, «por causa de quién») refleja un rasgo dialectal septentrional o fenicio-cananeo propio de marineros mediterráneos (retomado por el norteño Jonás en בְּשֶׁלִּי, v. 12), frente a la sintaxis clásica בַּאֲשֶׁר לְמִי del v. 8.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 8,
    translation:
      'Entonces le dijeron: «Decláranos, por favor, por culpa de quién nos ha sobrevenido esta calamidad: ¿cuál es tu oficio y de dónde vienes?, ¿cuál es tu tierra y de qué pueblo eres tú?».',
    translation_notes:
      'Ráfaga apremiante de preguntas encabezada por el imperativo Hiphil con ה paragógica y partícula rogativa הַגִּידָה־נָּא (haggîdâ-nnāʾ, de נָגַד, «declara ahora, por favor»). La cláusula בַּאֲשֶׁר לְמִי (baʾăšer lĕmî, equivalente clásico de בְּשֶׁלְּמִי en el v. 7, conservada en el Códice de Leningrado aunque ausente en algunos manuscritos) insta al culpable señalado por la suerte a confesar de viva voz su falta (cf. Jos 7:19). Destaca la ironía de מַה־מְּלַאכְתְּךָ (mah-mmĕlaʾktĕkā, «¿cuál es tu oficio/misión?»): מְלָאכָה comparte raíz semítica con מַלְאָךְ («mensajero/enviado»), tocando la llaga del encargo profético abandonado que Jonás evita mencionar directamente en el v. 9.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 9,
    translation:
      'Él les respondió: «Soy hebreo, y temo a Yahvé, el Dios de los cielos, quien hizo el mar y la tierra firme».',
    translation_notes:
      'Jonás contesta primero a la última pregunta anteponiendo el predicado gentilicio עִבְרִי אָנֹכִי (ʿibrî ʾānōkî, «hebreo soy yo», etnónimo habitual de los israelitas ante extranjeros, cf. Gn 40:15; Éx 3:18) y antepone enfáticamente el objeto directo וְאֶת־יְהוָה אֱלֹהֵי הַשָּׁמַיִם («y a Yahvé, el Dios de los cielos», título solemne frente al politeísmo gentil, cf. Esd 1:2; Neh 1:4). La contradicción entre credo y conducta es devastadora: Jonás afirma «yo temo» (אֲנִי יָרֵא ʾănî yārēʾ) a quien hizo «el mar y la tierra firme» (אֶת־הַיָּם וְאֶת־הַיַּבָּשָׁה, ʾet-hayyām wĕʾet-hayyabbāšâ; cf. Sal 95:5; Sal 146:6) en el preciso instante en que intenta escapar por mar del Creador de ambos.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 10,
    translation:
      'Entonces aquellos hombres sintieron un gran temor y le dijeron: «¿Qué es esto que has hecho?»; pues aquellos hombres sabían que él huía de la presencia de Yahvé, porque él mismo se lo había declarado.',
    translation_notes:
      'Construcción de acusativo interno (cognado) וַיִּירְאוּ הָאֲנָשִׁים יִרְאָה גְדוֹלָה (wayyîrĕʾû hāʾănāšîm yirʾâ gĕdôlâ, lit. «temieron los hombres un gran temor»), eslabón intermedio en la progresión del temor dentro del cap. 1: del miedo instintivo ante la tempestad (v. 5), al pavor ante el Dios creador agraviado (v. 10), hasta la adoración reverente a Yahvé (v. 16). El grito retórico מַה־זֹּאת עָשִׂיתָ (mah-zzōʾt ʿāśîtā, «¿qué es esto que has hecho?», cf. Gn 3:13; Gn 12:18) expresa horror moral, seguido de una triple cadena con כִּי (kî): causal explicativa (כִּי־יָדְעוּ), completiva con participio durativo (הוּא בֹרֵחַ, «estaba huyendo») y causal retrospectiva con Hiphil perfecto de valor pluscuamperfecto (כִּי הִגִּיד, «porque se lo había declarado»).',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 11,
    translation:
      'Le dijeron entonces: «¿Qué haremos contigo para que el mar se aquiete y se aparte de nosotros?». Porque el mar iba embraveciéndose cada vez más.',
    translation_notes:
      'Expresión pregnante וְיִשְׁתֹּק הַיָּם מֵעָלֵינוּ (wĕyištōq hayyām mēʿālênû): el imperfecto Qal con waw final וְיִשְׁתֹּק (de שָׁתַק, «aquietarse/calmarse», cf. Sal 107:30) se construye con la preposición compuesta מֵעַל («de sobre»), pintando las masas de agua que se ciernen amenazantes encima de los navegantes (nótese la vocalización pausal clásica לָּךְ lāk con qāmeṣ para el sufijo masculino singular tras zāqēp qāṭōn, GKC §103g). El giro participial הוֹלֵךְ וְסֹעֵר (hôlēk wĕsōʿēr, participio de הָלַךְ coordinado con סָעַר, «agitarse tempestuosamente», cf. Gn 8:3; Éx 19:19) denota progresión incesante y creciente.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 12,
    translation:
      'Él les dijo: «Levántenme y arrójenme al mar, y el mar se aquietará y se apartará de ustedes; porque yo sé que por mi culpa ha venido sobre ustedes esta gran tempestad».',
    translation_notes:
      'Jonás responde con dos imperativos de segunda persona masculino plural más sufijo de primera persona: שָׂאוּנִי (śāʾûnî, Qal de נָשָׂא, «levántenme») y וַהֲטִילֻנִי (wahăṭîlunî, Hiphil de טוֹל, «arrójenme», tercera ocurrencia del leitmotiv en el capítulo). Con יוֹדֵעַ אָנִי כִּי בְשֶׁלִּי (yôdēaʿ ʾānî kî bĕšellî, retomando el coloquialismo norteño בְּשֶׁלִּי en eco directo del v. 7) admite sin rodeos su culpa por הַסַּעַר הַגָּדוֹל הַזֶּה («esta gran tempestad»); sin embargo, en su obstinación prefiere morir tragado por el mar antes que clamar a Yahvé o encaminarse a Nínive (cf. Jon 4:3, 8).',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 13,
    translation:
      'Con todo, aquellos hombres remaron con todas sus fuerzas para hacer volver la nave a tierra firme, pero no pudieron, porque el mar iba embraveciéndose cada vez más contra ellos.',
    translation_notes:
      'Vigorosa metáfora náutica en וַיַּחְתְּרוּ (wayyaḥtĕrû, Qal wayyiqtol de חָתַר ḥātar): fuera de este pasaje, el verbo significa «cavar/horadar un muro» (cf. Ez 8:8; Ez 12:5; Am 9:2), de modo que aquí describe plásticamente a los marineros «cavando» las paredes de agua con los remos. El infinitivo Hiphil elíptico לְהָשִׁיב (lĕhāšîb, de שׁוּב, «hacer volver [la embarcación]» hacia הַיַּבָּשָׁה, «la tierra firme») realza la admirable humanidad de estos gentiles, que luchan hasta el agotamiento por salvar la vida de un profeta culpable, anticipando por contraste la falta de misericordia de Jonás hacia Nínive en el cap. 4.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 14,
    translation:
      'Entonces clamaron a Yahvé y dijeron: «¡Te rogamos, oh Yahvé, que no perezcamos por la vida de este hombre, ni pongas sobre nosotros sangre inocente; porque tú, Yahvé, has hecho como has querido!».',
    translation_notes:
      'Transformación espiritual notable: los marineros que en el v. 5 invocaban cada cual a su dios claman ahora tres veces directamente a יְהוָה («Yahvé»), abriendo su oración con la intensa partícula litúrgica de ruego אָנָּה (ʾānnâ, cf. Sal 116:4; Sal 118:25; empleada luego por Jonás en sentido opuesto en Jon 4:2). Con el cohortativo negado אַל־נָא נֹאבְדָה בְּנֶפֶשׁ («no perezcamos, por favor, por la vida de...», beth de precio o causa, cf. 2 Sam 14:7) y la fórmula legal deuteronómica אַל־תִּתֵּן עָלֵינוּ דָּם נָקִיא («no pongas/imputes sobre nosotros sangre inocente», cf. Dt 21:8; Jer 26:15; con la rara grafía plena נָקִיא nāqîʾ con א final quiescente, única junto con Jl 3:19 [TM 4:19]), reconocen humildemente el designio soberano de Dios (כַּאֲשֶׁר חָפַצְתָּ עָשִׂיתָ, cf. Sal 115:3; Sal 135:6).',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 15,
    translation:
      'Levantaron, pues, a Jonás y lo arrojaron al mar; y el mar se detuvo de su furia.',
    translation_notes:
      'Ejecución literal de la instrucción del v. 12 mediante וַיִּשְׂאוּ ... וַיְטִלֻהוּ (wayyiśʾû ... wayṭiluhû, grafía defectiva del Hiphil de טוֹל), cuarta y última aparición de «arrojar» en el cap. 1. La cláusula וַיַּעֲמֹד הַיָּם מִזַּעְפּוֹ (wayyaʿămōd hayyām mizzaʿpô, Qal wayyiqtol de עָמַד, «detenerse en seco») personifica nuevamente al océano mediante זַעַף (zaʿap, infinitivo o sustantivo que denota «furor/rabia ardiente», dicho de la cólera regia o divina en Pr 19:12 y Mi 7:9): apenas ejecutada la sentencia soberana, la furia marina cesa al instante (cf. Mr 4:39).',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 16,
    translation:
      'Entonces aquellos hombres temieron a Yahvé con gran temor, ofrecieron un sacrificio a Yahvé e hicieron votos.',
    translation_notes:
      'Desenlace cultual del cap. 1 articulado con una solemne tríada de acusativos internos (cognados): (1) וַיִּירְאוּ הָאֲנָשִׁים יִרְאָה גְדוֹלָה אֶת־יְהוָה («temieron los hombres un gran temor a Yahvé»), donde el objeto explícito אֶת־יְהוָה corona el tránsito del miedo natural (v. 5) y el espanto (v. 10) a la adoración reverente (eco verbal directo en Mr 4:41); (2) וַיִּזְבְּחוּ־זֶבַח לַיהוָה (wayyizbĕḥû-zebaḥ laYhwh, «sacrificaron sacrificio a Yahvé»); y (3) וַיִּדְּרוּ נְדָרִים (wayyiddĕrû nĕdārîm, «votaron votos», cf. Sal 107:22, 29–31; Jon 2:9). Los marineros paganos rinden a Yahvé la devoción obediente que el profeta israelita le había negado.',
  },
  {
    book: 'JON',
    chapter: 1,
    verse: 17,
    translation:
      'Entonces Yahvé dispuso un gran pez para que se tragara a Jonás; y estuvo Jonás en las entrañas del pez tres días y tres noches.',
    translation_notes:
      'Divergencia de versificación: en el Texto Masorético (WLC 2:1; BHS), este versículo abre el capítulo 2, mientras que la Septuaginta, la Vulgata y las biblias modernas lo sitúan como cierre del capítulo 1 (1:17). El verbo וַיְמַן (wayman, Piel wayyiqtol apocopado de מָנָה mānâ, «asignar/disponer soberanamente») inaugura una serie cuádruple de designios providenciales de Dios sobre la naturaleza (cf. Jon 4:6, 7, 8): el animal marino no es un monstruo autónomo del caos, sino siervo de Yahvé para preservar con vida al profeta. El hebreo usa aquí el masculino genérico דָּג גָּדוֹל (dāg gādôl, «un gran pez», vertido en la LXX como κῆτος μέγα, «gran cetáceo/monstruo marino», sin precisar especie; véase el cambio al femenino דָּגָה en Jon 2:1). El lapso שְׁלֹשָׁה יָמִים וּשְׁלֹשָׁה לֵילוֹת («tres días y tres noches») es citado por Jesús en Mt 12:39–40 (cf. Lc 11:29–30) como «la señal del profeta Jonás», tipo profético de su sepultura y resurrección.',
  },
];
