export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const genesisChapter5: TranslatedVerse[] = [
  {
    book: 'GEN',
    chapter: 5,
    verse: 1,
    translation:
      'Este es el registro de las generaciones de Adán. El día en que Dios creó al ser humano, a semejanza de Dios lo hizo.',
    translation_notes:
      'זֶה סֵפֶר תּוֹלְדֹת אָדָם (zeh sēper tôlədōt ʾĀdām) es la única fórmula tôledôt del Génesis que añade סֵפֶר («documento/registro escrito»), abriendo la segunda gran sección del libro. El verso enlaza deliberadamente con 1:26–27 al reunir בְּרֹא (infinitivo Qal de ברא) y בִּדְמוּת אֱלֹהִים («a semejanza de Dios»).',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 2,
    translation:
      'Varón y mujer los creó; los bendijo y llamó su nombre «ser humano» el día en que fueron creados.',
    translation_notes:
      'Reafirma la igualdad creatural de זָכָר וּנְקֵבָה (zākār ûnəqēbâ) y aclara que אָדָם (ʾādām) es el nombre genérico conferido por Dios a ambos sexos (שְׁמָם, «su nombre», sufijo plural). El infinitivo Niphal הִבָּרְאָם (hibbārəʾām, «ser creados ellos») cierra una inclusio con בְּיוֹם בְּרֹא del v. 1.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 3,
    translation:
      'Vivió Adán ciento treinta años, y engendró un hijo a su semejanza, conforme a su imagen, y lo llamó Set.',
    translation_notes:
      'El Hiphil וַיּוֹלֶד (wayyôled, de ילד, «hacer nacer/engendrar») inaugura la cadencia genealógica sacerdotal del capítulo. La inversión exacta de preposiciones y términos respecto a 1:26 —בִּדְמוּתוֹ כְּצַלְמוֹ (bidmûtô kəṣalmô)— confirma que la imagen divina se transmite intacta, aunque en condición mortal, a la descendencia de Adán.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 4,
    translation:
      'Los días de Adán después de engendrar a Set fueron ochocientos años, y engendró hijos e hijas.',
    translation_notes:
      'El infinitivo Hiphil con sufijo אַחֲרֵי הוֹלִידוֹ (ʾaḥărê hôlîdô, «después de su engendrar») fija el patrón temporal de toda la lista de diez patriarcas. La cláusula וַיּוֹלֶד בָּנִים וּבָנֽוֹת («engendró hijos e hijas») testimonia el cumplimiento progresivo de la bendición de fecundidad de 1:28.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 5,
    translation: 'Todos los días que vivió Adán fueron novecientos treinta años; y murió.',
    translation_notes:
      'La cifra 930 años (תְּשַׁע מֵאוֹת שָׁנָה וּשְׁלֹשִׁים שָׁנָה) refleja la longevidad primordial que, a diferencia de las decenas de miles de años de la Lista Real Sumeria, permanece contenida bajo el milenio. El lacónico estribillo וַיָּמֹת (wayyāmōt, «y murió») marca el dominio ineludible de la muerte tras Gn 3.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 6,
    translation: 'Vivió Set ciento cinco años, y engendró a Enós.',
    translation_notes:
      'El Texto Masorético sitúa la paternidad de שֵׁת (Šēt) a los 105 años (חָמֵשׁ שָׁנִים וּמְאַת שָׁנָה, con el orden ascendente unidad-centena característico de la prosa clásica; la LXX suma un siglo, leyendo 205). La línea setita continúa así la esperanza depositada en 4:25–26.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 7,
    translation:
      'Vivió Set después de engendrar a Enós ochocientos siete años, y engendró hijos e hijas.',
    translation_notes:
      'A diferencia de 5:4 (וַיִּהְיוּ יְמֵי), desde Set en adelante el relato utiliza sistemáticamente el wayyiqtol וַיְחִי (wayḥî, Qal apocopado de חיה, «y vivió») para los años posteriores al primogénito dinástico, subrayando la continuidad vital de cada generación.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 8,
    translation: 'Todos los días de Set fueron novecientos doce años; y murió.',
    translation_notes:
      'La suma exacta de 105 + 807 arroja 912 años (שְׁתֵּים עֶשְׂרֵה שָׁנָה וּתְשַׁע מֵאוֹת שָׁנָה). La fórmula tripartita de vida, descendencia y muerte (וַיָּמֹת) imprime al capítulo el ritmo solemne de un monumento cronológico que tiende hacia Noé.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 9,
    translation: 'Vivió Enós noventa años, y engendró a Cainán.',
    translation_notes:
      'אֱנוֹשׁ (ʾĕnôš, «hombre mortal») engendra a קֵינָן (Qênān, formado con sufijo -ān sobre la raíz qyn, «herrero/posesión», paralelo sonoro del Caín de Gn 4). El numeral תִּשְׁעִים שָׁנָה (90 años) sigue la cronología del Texto Masorético.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 10,
    translation:
      'Vivió Enós después de engendrar a Cainán ochocientos quince años, y engendró hijos e hijas.',
    translation_notes:
      'חֲמֵשׁ עֶשְׂרֵה שָׁנָה וּשְׁמֹנֶה מֵאוֹת שָׁנָה (815 años) mantiene la sintaxis hebrea donde שָׁנָה («año») en singular sigue a decenas y centenas compuestas. La mención recurrente de בָּנִים וּבָנֽוֹת indica que el linaje central es solo una rama selecta de la población humana.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 11,
    translation: 'Todos los días de Enós fueron novecientos cinco años; y murió.',
    translation_notes:
      'El cierre כָּל־יְמֵי אֱנוֹשׁ (kol-yəmê ʾĕnôš, «todos los días de Enós») totaliza 905 años (חָמֵשׁ שָׁנִים en plural tras el numeral 5, seguido de וּתְשַׁע מֵאוֹת שָׁנָה en singular). El estribillo וַיָּמֹת reafirma la caducidad incluso en la generación que comenzó a invocar a Yahvé.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 12,
    translation: 'Vivió Cainán setenta años, y engendró a Mahalaleel.',
    translation_notes:
      'El nombre מַהֲלַלְאֵל (Mahălalʾēl, «alabanza de Dios», de הלל + אֵל) introduce un elemento teóforo explícito en la línea de Set, paralelo y contraste teológico frente al מְחוּיָאֵל (Məḥûyāʾēl) de la genealogía cainita en 4:18.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 13,
    translation:
      'Vivió Cainán después de engendrar a Mahalaleel ochocientos cuarenta años, y engendró hijos e hijas.',
    translation_notes:
      'אַרְבָּעִים שָׁנָה וּשְׁמֹנֶה מֵאוֹת שָׁנָה (840 años) conserva rigurosamente el esquema de cuatro tiempos de la narrativa sacerdotal (edad al engendrar, años restantes, descendencia adicional y suma final), garantizando la trazabilidad sin vacíos desde la creación.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 14,
    translation: 'Todos los días de Cainán fueron novecientos diez años; y murió.',
    translation_notes:
      'עֶשֶׂר שָׁנִים וּתְשַׁע מֵאוֹת שָׁנָה suma 910 años exactos (70 + 840). El paralelismo entre los nombres de Gn 4 y Gn 5 sugiere que el autor bíblico reutilizó una memoria onomástica antediluviana común para oponer la estirpe violenta a la estirpe fiel.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 15,
    translation: 'Vivió Mahalaleel sesenta y cinco años, y engendró a Jared.',
    translation_notes:
      'Con 65 años (חָמֵשׁ שָׁנִים וְשִׁשִּׁים שָׁנָה), Mahalaleel comparte con Enoc la edad más temprana de paternidad en la lista. El nombre יָרֶד (Yāred en pausa; Yered en contexto) se asocia etimológicamente con ירד («descender»), quizá aludiendo en tradiciones posteriores al descenso hacia la tierra.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 16,
    translation:
      'Vivió Mahalaleel después de engendrar a Jared ochocientos treinta años, y engendró hijos e hijas.',
    translation_notes:
      'La alternancia gráfica entre יָרֶד (forma pausal al fin del v. 15) y יֶרֶד (forma contextual en v. 16 tras אֶת־) ilustra la precisión fonética del sistema de acentuación masorética. Sus años restantes alcanzan los 830 (שְׁלֹשִׁים שָׁנָה וּשְׁמֹנֶה מֵאוֹת שָׁנָה).',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 17,
    translation: 'Todos los días de Mahalaleel fueron ochocientos noventa y cinco años; y murió.',
    translation_notes:
      'Mahalaleel es el primer patriarca cuya vida desciende por debajo de los novecientos años (895, חָמֵשׁ וְתִשְׁעִים שָׁנָה וּשְׁמֹנֶה מֵאוֹת שָׁנָה). El verbo וַיִּהְיוּ en plural concuerda con el sujeto compuesto כָּל־יְמֵי («todos los días»).',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 18,
    translation: 'Vivió Jared ciento sesenta y dos años, y engendró a Enoc.',
    translation_notes:
      'שְׁתַּיִם וְשִׁשִּׁים שָׁנָה וּמְאַת שָׁנָה (162 años) en el Texto Masorético difiere notablemente del Pentateuco Samaritano (62 años), pues cada tradición textual armonizó de modo distinto las fechas con el diluvio. Enoc (חֲנוֹךְ, Ḥănôk) ocupa la séptima posición desde Adán, lugar de honor en las genealogías semíticas.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 19,
    translation:
      'Vivió Jared después de engendrar a Enoc ochocientos años, y engendró hijos e hijas.',
    translation_notes:
      'La cifra redonda de ochocientos años (שְׁמֹנֶה מֵאוֹת שָׁנָה) coincide con los años que Adán vivió tras engendrar a Set (v. 4), vinculando estructuralmente al primer padre con el progenitor del séptimo patriarca justo.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 20,
    translation: 'Todos los días de Jared fueron novecientos sesenta y dos años; y murió.',
    translation_notes:
      'Con 962 años (שְׁתַּיִם וְשִׁשִּׁים שָׁנָה וּתְשַׁע מֵאוֹת שָׁנָה), Jared es el segundo patriarca más longevo de la Escritura, solo superado por Matusalén. Su cierre con וַיָּמֹת prepara por contraste la ruptura sin precedentes del relato de Enoc.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 21,
    translation: 'Vivió Enoc sesenta y cinco años, y engendró a Matusalén.',
    translation_notes:
      'חֲנוֹךְ (Ḥănôk), séptimo en la línea de Set (en simetría antitética con el violento Lamec, séptimo en Gn 4), engendra a מְתוּשָׁלַח (Mətûšālaḥ, posiblemente «hombre del dardo/jabalina» o «hombre de la deidad Šalaḥ», compuesto con el arcaico mətû, «varón»).',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 22,
    translation:
      'Y caminó Enoc con Dios después de engendrar a Matusalén trescientos años, y engendró hijos e hijas.',
    translation_notes:
      'El esquema rígido se rompe súbitamente al sustituir וַיְחִי («vivió») por el Hithpael iterativo וַיִּתְהַלֵּךְ... אֶת־הָאֱלֹהִים (wayyithallēk ʾet-hāʾĕlōhîm, «caminó asiduamente en compañía de Dios»), expresión de comunión íntima reservada solo a Enoc y a Noé (6:9), que evoca el paseo divino en Edén (3:8).',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 23,
    translation: 'Todos los días de Enoc fueron trescientos sesenta y cinco años.',
    translation_notes:
      'La duración exacta de 365 años (חָמֵשׁ וְשִׁשִּׁים שָׁנָה וּשְׁלֹשׁ מֵאוֹת שָׁנָה) corresponde al ciclo completo del año solar, simbolizando una vida plena en armonía cósmica; además, recuerda al séptimo rey antediluviano mesopotámico Enmeduranki, asociado al dios solar Šamaš. Nótese la deliberada ausencia de וַיָּמֹת.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 24,
    translation: 'Enoc caminó con Dios, y desapareció, porque Dios se lo llevó.',
    translation_notes:
      'La repetición de וַיִּתְהַלֵּךְ חֲנוֹךְ אֶת־הָאֱלֹהִים desemboca en el enigmático וְאֵינֶנּוּ (wəʾênennû, «y ya no estaba», partícula negativa de existencia) seguido de כִּי־לָקַח אֹתוֹ אֱלֹהִים («porque Dios lo tomó», mismo verbo לָקַח usado en la traslación de Elías en 2 Re 2:3–10 y en Sal 49:16; 73:24).',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 25,
    translation: 'Vivió Matusalén ciento ochenta y siete años, y engendró a Lamec.',
    translation_notes:
      'מְתוּשֶׁלַח (Mətûšelaḥ) alcanza los 187 años (שֶׁבַע וּשְׁמֹנִים שָׁנָה וּמְאַת שָׁנָה) antes de engendrar a לָמֶךְ (Lāmek). Según la aritmética interna del Texto Masorético, Matusalén muere precisamente el año en que estalla el diluvio (187 + 182 + 600 = 969).',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 26,
    translation:
      'Vivió Matusalén después de engendrar a Lamec setecientos ochenta y dos años, y engendró hijos e hijas.',
    translation_notes:
      'שְׁתַּיִם וּשְׁמוֹנִים שָׁנָה וּשְׁבַע מֵאוֹת שָׁנָה (782 años, con escritura plena וּשְׁמוֹנִים frente a la defectiva וּשְׁמֹנִים del v. 25) demuestra la variabilidad ortográfica natural conservada fielmente por los masoretas.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 27,
    translation: 'Todos los días de Matusalén fueron novecientos sesenta y nueve años; y murió.',
    translation_notes:
      'Los 969 años de Matusalén (תֵּשַׁע וְשִׁשִּׁים שָׁנָה וּתְשַׁע מֵאוֹת שָׁנָה) representan el límite máximo de vida humana registrado en la Biblia. Aun así, el inexorable וַיָּמֹת cierra su vida, contrastando con la traslación de su padre Enoc.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 28,
    translation: 'Vivió Lamec ciento ochenta y dos años, y engendró un hijo.',
    translation_notes:
      'A diferencia de todos los demás patriarcas de la lista, el texto no nombra de inmediato al primogénito sino que dice genéricamente וַיּוֹלֶד בֵּן («engendró un hijo»), generando suspenso narrativo para introducir el oráculo etiológico del v. 29.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 29,
    translation:
      'Lo llamó Noé, diciendo: «Este nos consolará de nuestro trabajo y de la fatiga de nuestras manos, a causa del suelo que Yahvé maldijo».',
    translation_notes:
      'El nombre נֹחַ (Nōaḥ, de נוח, «descanso/reposo») se vincula por asonancia poética con el Piel יְנַחֲמֵנוּ (yənaḥămēnû, de נחם, «consolar/aliviar»). Las palabras עִצְּבוֹן (ʿiṣṣəbôn, «fatiga penosa») y הָאֲדָמָה אֲשֶׁר אֵרְרָהּ יְהוָה citan casi literalmente la maldición de 3:17, integrando el tetragrama יְהוָה en medio del bloque elohísta.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 30,
    translation:
      'Vivió Lamec después de engendrar a Noé quinientos noventa y cinco años, y engendró hijos e hijas.',
    translation_notes:
      'Tras el interludio profético del v. 29, el relato retoma la cadencia formularia con חָמֵשׁ וְתִשְׁעִים שָׁנָה וַחֲמֵשׁ מֵאֹת שָׁנָה (595 años). En la cronología masorética, Lamec muere cinco años antes del diluvio, sin presenciar la catástrofe.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 31,
    translation: 'Todos los días de Lamec fueron setecientos setenta y siete años; y murió.',
    translation_notes:
      'La cifra simbólica de 777 años (שֶׁבַע וְשִׁבְעִים שָׁנָה וּשְׁבַע מֵאוֹת שָׁנָה) responde deliberadamente al clamor vengativo «setenta y siete veces» del Lamec cainita (4:24), sustituyendo la cifra de la venganza por una plenitud de esperanza en el Lamec setita.',
  },
  {
    book: 'GEN',
    chapter: 5,
    verse: 32,
    translation: 'Noé tenía quinientos años, y engendró Noé a Sem, a Cam y a Jafet.',
    translation_notes:
      'El cierre de la lista de diez patriarcas reemplaza el esquema habitual por la expresión idiomática de edad בֶּן־חֲמֵשׁ מֵאוֹת שָׁנָה («hijo de quinientos años») y, como al final de Gn 11:26 con Taré, se ramifica en tres hijos —שֵׁם (Šēm), חָם (Ḥām) y יָפֶת (Yāpet)—, anticipando la repoblación postdiluviana.',
  },
];
