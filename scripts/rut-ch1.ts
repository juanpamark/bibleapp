export interface TranslatedVerse {
  book: string;
  chapter: number;
  verse: number;
  translation: string;
  translation_notes: string;
}

export const ruthChapter1: TranslatedVerse[] = [
  {
    book: 'RUT',
    chapter: 1,
    verse: 1,
    translation:
      'En los días en que gobernaban los jueces, hubo hambre en la tierra; entonces un hombre de Belén de Judá se fue a residir como forastero en los campos de Moab, él con su esposa y sus dos hijos.',
    translation_notes:
      'Apertura narrativa e ironía geográfica: La doble fórmula macrosintáctica con *wayyiqtol* וַיְהִי (*wayehî*) enmarca la época premonárquica mediante la figura etimológica שְׁפֹט הַשֹּׁפְטִים (*šefōṭ haššōfeṭîm*, infinitivo constructo Qal + participio activo Qal de שׁפט, «gobernar / ejercer liderazgo liberador y judicial», no solo judicatura). El narrador traza una aguda paradoja entre רָעָב (*rāʿāb*, «hambruna») y בֵּית לֶחֶם (*Bêt Leḥem*, «Casa del Pan»). El infinitivo Qal לָגוּר (*lāḡûr*, de גּוּר) indica el estatus jurídico precario del *gēr* (forastero residente temporal sin propiedad hereditaria) en la cadena constructa שְׂדֵי מוֹאָב (*śedê Môʾāb*, «los campos / la altiplanicie agrícola de Moab», al oriente del mar Muerto).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 2,
    translation:
      'El hombre se llamaba Elimelec, su esposa se llamaba Noemí, y sus dos hijos se llamaban Mahlón y Quelión; eran efrateos de Belén de Judá. Llegaron a los campos de Moab y se quedaron allí.',
    translation_notes:
      'Onomástica simbólica y trasfondo clánico: Serie de cláusulas nominales circunstanciales (וְשֵׁם הָאִישׁ, *wešēm hāʾîš*) que presentan nombres de densa carga literaria: אֱלִימֶלֶךְ (*ʾĔlîmelek*, «Mi Dios es Rey», programático en la era de los jueces cuando «no había rey en Israel», Jue 21:25), נָעֳמִי (*Nāʿomî*, «placentera / dulzura mía», de la raíz נעם), מַחְלוֹן (*Maḥlôn*, vinculado a חלה, «enfermedad / debilidad») y כִּלְיוֹן (*Kilyôn*, vinculado a כלה, «consunción / desfallecimiento»), presagiando su desenlace fatal. El gentilicio אֶפְרָתִים (*ʾefrātîm*, «efrateos») señala pertenencia a un clan prominente asentado en Belén-Efrata (cf. Gn 35:19; 1S 17:12; Miq 5:1). La secuencia verbal pasa del movimiento puntual וַיָּבֹאוּ (*wayyābōʾû*, «llegaron») a la permanencia durativa וַיִּהְיוּ־שָׁם (*wayyihyû-šām*, «y estuvieron allí»).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 3,
    translation:
      'Murió entonces Elimelec, esposo de Noemí, y quedó ella con sus dos hijos.',
    translation_notes:
      'Desplazamiento del foco narrativo hacia Noemí: Tras וַיָּמָת (*wayyāmot*, Qal *wayyiqtol* 3ms de מות), el patriarca pasa a definirse en relación con su viuda mediante la cadena constructa אִישׁ נָעֳמִי (*ʾîš Nāʿomî*, «esposo de Noemí»). El verbo וַתִּשָּׁאֵר (*wattiššāʾēr*, Niphal *wayyiqtol* 3fs de שׁאר, «quedar como remanente / quedar sola») concuerda en singular con el pronombre independiente הִיא (*hîʾ*) antes del sujeto compuesto, situando a Noemí en el centro dramático del desamparo.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 4,
    translation:
      'Ellos tomaron para sí esposas moabitas: una se llamaba Orfa y la segunda se llamaba Rut; y habitaron allí unos diez años.',
    translation_notes:
      'Matrimonios mixtos en Moab y asentamiento prolongado: La locución וַיִּשְׂאוּ לָהֶם נָשִׁים (*wayyiśʾû lāhem nāšîm*, Qal *wayyiqtol* de נשׂא con dativo ético, lit. «alzaron/tomaron para sí mujeres», en lugar del giro clásico לָקַח אִשָּׁה de 4:13; cf. Jue 21:23; Esd 9:2) marca el arraigo de los hijos en tierra extranjera, creando tensión con la exclusión deuteronómica de Moab (Dt 23:4, interpretada en la tradición halájica como referida a los varones moabitas, no a las mujeres). Los nombres moabitas עָרְפָּה (*ʿOrpâ*, asociado literariamente en el midrás con עֹרֶף, «nuca/espalda», anticipando su partida) y רוּת (*Rût*, vinculado probablemente a רְעוּת, «compañera/amiga», o רוה, «saciar») introducen el contraste femenino del capítulo. El paso de גּוּר (v. 1) a וַיֵּשְׁבוּ (*wayyēšebû*, Qal de ישׁב, «se establecieron») durante כְּעֶשֶׂר שָׁנִים (*keʿeśer šānîm*, «unos diez años») subraya una década entera de esterilidad.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 5,
    translation:
      'Murieron también los dos, Mahlón y Quelión, y así la mujer quedó privada de sus dos hijos y de su esposo.',
    translation_notes:
      'Despojo total de la viuda en el Antiguo Cercano Oriente: Se repite el Niphal וַתִּשָּׁאֵר (*wattiššāʾēr*, cf. v. 3), ahora regido por la preposición מִן con valor privativo (מִשְּׁנֵי יְלָדֶיהָ וּמֵאִישָׁהּ, «desprovista de sus dos hijos y de su esposo»). Con exquisita sensibilidad literaria, el texto omite el nombre «Noemí» («placentera») para llamarla simplemente הָאִשָּׁה (*hāʾiššâ*, «la mujer»), y reemplaza בָּנֶיהָ («sus hijos», v. 3) por יְלָדֶיהָ (*yelādêhā*, de יֶלֶד, «sus niños / muchachos»), evocando la ternura materna herida y la vulnerabilidad jurídica absoluta de una mujer sin marido ni descendencia masculina.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 6,
    translation:
      'Entonces se levantó ella con sus nueras para regresar de los campos de Moab, porque había oído en el campo de Moab que Yahvé había visitado con favor a su pueblo para darles pan.',
    translation_notes:
      'Intervención providencial de Yahvé y el verbo clave *šûb*: El giro incoativo וַתָּקָם ... וַתָּשָׁב (*wattāqom ... wattāšob*, Qal *wayyiqtol* de קום y שׁוב) inaugura el *Leitwort* teológico y espacial del capítulo: שׁוּב (*šûb*, «volver / regresar / convertirse», 12 veces en el cap. 1). El motor del retorno es que פָּקַד יְהוָה אֶת־עַמּוֹ (*pāqad Yahwê ʾet-ʿammô*): el verbo פָּקַד (*pāqad*, Qal perfecto 3ms) denota la visitación soberana y compasiva de Dios que interviene en la historia para socorrer a los suyos (cf. Gn 21:1; 50:24; Éx 4:31), aquí לָתֵת לָהֶם לָחֶם (*lātēt lāhem lāḥem*, «para darles pan»), restaurando la identidad de Belén como «Casa del Pan». Nótese la alternancia estilística entre el plural מִשְּׂדֵי מוֹאָב y el singular colectivo בִּשְׂדֵה מוֹאָב.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 7,
    translation:
      'Salió, pues, del lugar donde había estado, y sus dos nueras con ella; y emprendieron el camino para regresar a la tierra de Judá.',
    translation_notes:
      'En la encrucijada fronteriza: El singular inicial וַתֵּצֵא (*wattēṣēʾ*, Qal *wayyiqtol* 3fs de יצא) mantiene a Noemí como sujeto rector acompañada circunstancialmente por וּשְׁתֵּי כַלֹּתֶיהָ עִמָּהּ (*ûšetê kallōtêhā ʿimmāh*), pero al tomar la ruta cambia al plural femenino 3fp וַתֵּלַכְנָה (*wattēlaknâ*, de הלך). En אֲשֶׁר הָיְתָה־שָׁמָּה (*ʾăšer hāyetâ-šāmmâ*), el adverbio שָׁמָּה conserva el *hēʾ* locativo arcaico con sentido estático («allí»).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 8,
    translation:
      'Pero Noemí dijo a sus dos nueras: «Vayan, regresen cada una a la casa de su madre. Que Yahvé les muestre amor leal, así como ustedes lo mostraron con los que murieron y conmigo.',
    translation_notes:
      'Variante Ketiv/Qere, «la casa de la madre» y la teología del *ḥesed*: Los imperativos Qal 2fp yuxtapuestos לֵכְנָה שֹּׁבְנָה (*lēknâ šōbnâ*, con *dāḡēš* conjuntivo en שֹּׁבְנָה) instan a desandar el camino. Es notable la expresión לְבֵית אִמָּהּ (*lebêt ʾimmāh*, «a la casa de su madre» en vez del habitual בֵּית אָב patriarcal), atestiguada en el hebreo bíblico específicamente en contextos de cortejo y concertación matrimonial femenina (Gn 24:28; Cnt 3:4; 8:2). Nota textual masorética: el *Ketiv* lee יעשה (forma plena de *yiqtol*, *yaʿăśeh*), mientras que el *Qere* vocaliza יַעַשׂ (*yaʿaś*, Qal yusivo apocopado 3ms de עשׂה), explicitando la plegaria optativa. El sustantivo חֶסֶד (*ḥesed*, «amor leal, bondad solidaria y fiel de alianza») constituye el eje ético-teológico de toda la obra. En עִמָּכֶם (*ʿimmākem*) y עֲשִׂיתֶם (*ʿăśîtem*) aparecen desinencias masculinas plurales referidas a mujeres, rasgo de neutralización de género frecuente en Rut.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 9,
    translation:
      'Que Yahvé les conceda hallar descanso, cada una en la casa de su esposo». Luego las besó, pero ellas alzaron la voz y lloraron,',
    translation_notes:
      'El ideal de *menûḥâ* y el llanto de despedida: La construcción optativa יִתֵּן יְהוָה לָכֶם (*yittēn Yahwê lākem*, Qal *yiqtol* con valor yusivo) va seguida de *waw* + imperativo 2fp וּמְצֶאןָ (*ûmeṣeʾnā*, grafía defectiva sin *hēʾ* final de מצא), sintaxis clásica que expresa finalidad o consecuencia tras un yusivo («para que hallen»). El término מְנוּחָה (*menûḥâ*, de נוח, «descanso, estabilidad, refugio seguro», retomado por מָנוֹחַ *mānôaḥ* en 3:1) designa la protección jurídica y económica que el matrimonio brindaba a la mujer desamparada en la antigüedad; בֵּית אִישָׁהּ (*bêt ʾîšāh*) funciona como acusativo adverbial de lugar («en casa de su [nuevo] marido»). El relato cierra la escena con la fórmula idiomática de duelo וַתִּשֶּׂאנָה קוֹלָן וַתִּבְכֶּינָה (*wattiśśeʾnâ qôlān wattibkeynâ*, «alzaron su voz y lloraron», con sufijo 3fp arcaico -ān).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 10,
    translation:
      'y le dijeron: «¡No! Nosotras regresaremos contigo a tu pueblo».',
    translation_notes:
      'Partícula adversativa enfática y orden focalizado: En discurso directo tras una reacción implícita de negativa, כִּי (*kî*) posee fuerza adversativa-aseverativa («¡No, sino que...! / ¡De ningún modo, pues...!», cf. Gn 18:15; 1S 2:16). La anteposición preverbal de אִתָּךְ (*ʾittāk*, «contigo») delante de נָשׁוּב (*nāšûb*, Qal imperfecto 1cp de שׁוב) focaliza la adhesión personal a Noemí: aunque sean moabitas que jamás han pisado Judá, asumen el verbo de Noemí («regresaremos») para vincular su destino a לְעַמֵּךְ (*leʿammēk*, «a tu pueblo»).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 11,
    translation:
      'Pero Noemí respondió: «Regresen, hijas mías. ¿Por qué habrían de venir conmigo? ¿Acaso tengo todavía hijos en mis entrañas que puedan llegar a ser sus esposos?',
    translation_notes:
      'Argumento jurídico desde la costumbre del levirato: Noemí apela afectuosamente a sus nueras como בְּנֹתַי (*benōtay*, «hijas mías») y formula una doble pregunta retórica introducida por לָמָּה (*lāmmâ*) y la partícula interrogativa הֲ en הַעוֹד־לִי בָנִים בְּמֵעַי (*haʿôd-lî bānîm bemēʿay*, «¿acaso hay aún para mí hijos en mis entrañas?»), seguida del *weqatal* consecutivo-potencial וְהָיוּ לָכֶם לַאֲנָשִׁים (*wehāyû lākem laʾănāšîm*, «de modo que lleguen a serles por maridos»). El razonamiento presupone la institución del matrimonio de levirato (*yibbûm*, Dt 25:5–10; cf. Gn 38:8–11), según la cual un hermano superviviente debía desposar a la viuda sin hijos del difunto para perpetuar su nombre.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 12,
    translation:
      'Regresen, hijas mías, váyanse, porque ya soy demasiado anciana para casarme. Y aun si dijera: “Todavía tengo esperanza”, e incluso si esta misma noche estuviera con un hombre y aun llegara a dar a luz hijos,',
    translation_notes:
      'Quiasmo imperativo e hipótesis concesiva extrema: Los imperativos שֹׁבְנָה בְנֹתַי לֵכְןָ (*šōbnâ benōtay lēknā*, con grafía defectiva לֵכְןָ) invierten en quiasmo el orden del v. 8 (לֵכְנָה שֹּׁבְנָה). La construcción זָקַנְתִּי מִהְיוֹת לְאִישׁ (*zāqantî mihyôt leʾîš*) emplea מִן comparativo-exclusivo ante infinitivo constructo («demasiado anciana para pertenecer a varón»). Sigue una prótasis hipotética irreal escalonada mediante כִּי אָמַרְתִּי (*kî ʾāmartî*, «aun si yo dijera») y el doble גַּם ... וְגַם (*gam hāyîtî hallaylâ leʾîš wegam yāladtî bānîm*), cuya apódosis desemboca en el v. 13.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 13,
    translation:
      '¿esperarían ustedes por ellos hasta que crecieran? ¿Se quedarían por eso atadas, absteniéndose de casarse? ¡No, hijas mías! Pues mi amargura es mucho mayor que la de ustedes, porque la mano de Yahvé se ha vuelto contra mí».',
    translation_notes:
      'El *hapax* *tēʿāḡēnâ*, la partícula *hălāhēn* y la teología de la aflicción: La doble interrogación הֲלָהֵן (*hălāhēn*) ha recibido dos análisis filológicos clásicos: 1) הֲ + preposición לְ + pronombre 3fp הֵן usado por enálage de género en lugar de הֵם («¿por ellos?»), o 2) הֲ + conjunción arameizante לָהֵן («¿por tanto / por eso?», cf. Dn 2:6, 9; análisis reflejado en OSHB). Al Piel תְּשַׂבֵּרְנָה (*teśabbērnâ*, de שׂבר, «aguardar con expectación») se suma el célebre *hapax legomenon* Niphal תֵּעָגֵנָה (*tēʿāḡēnâ*, de עגן, «quedar recluida / atada sin poder contraer nupcias»), origen del término técnico rabínico *ʿăgûnâ* (עֲגוּנָה, esposa impedida legalmente de volver a casarse). En כִּי־מַר־לִי מְאֹד מִכֶּם (*kî-mar-lî meʾōd mikkem*), la preposición מִן admite valor comparativo («es mucho más amargo para mí que para ustedes») o causal («por causa de ustedes»), fundamentado en que יָצְאָה בִי יַד־יְהוָה (*yāṣeʾâ bî yad-Yahwê*, «ha salido contra mí la mano de Yahvé», antropomorfismo de juicio o calamidad soberana; cf. Jue 2:15).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 14,
    translation:
      'Ellas alzaron otra vez la voz y volvieron a llorar. Entonces Orfa besó a su suegra, pero Rut se aferró a ella.',
    translation_notes:
      'Bifurcación de caminos y el verbo de alianza *dābaq*: Frente a la secuencia narrativa en *wayyiqtol* וַתִּשַּׁק עָרְפָּה לַחֲמוֹתָהּ (*wattiššaq ʿOrpâ laḥămôtāh*, «y besó Orfa a su suegra», beso de despedida filial sensata y sin reproche por parte del narrador), la cláusula contrastiva antepone el sujeto explícito seguido de perfecto Qal: וְרוּת דָּבְקָה בָּהּ (*weRût dābeqâ bāh*, «pero Rut se adhirió/aferró a ella»). El verbo דָּבַק (*dābaq*) es el término técnico del vínculo indisoluble del matrimonio (Gn 2:24) y de la lealtad pactal exclusiva a Yahvé (Dt 4:4; 10:20; Jos 23:8).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 15,
    translation:
      'Y ella dijo: «Mira, tu cuñada ha regresado a su pueblo y a sus dioses; regresa tú detrás de tu cuñada».',
    translation_notes:
      'Vínculo étnico-religioso antiguo y el término *yebāmâ*: Noemí emplea dos veces el sustantivo técnico יְבִמְתֵּךְ (*yebimtēk*, «tu concuñada / cuñada de levirato», femenino de יָבָם, atestiguado en la Biblia Hebrea únicamente aquí y en la ley de levirato de Dt 25:7, 9). En la cosmovisión del Antiguo Cercano Oriente, territorio, pueblo y deidad tutelar formaban una unidad inseparable (cf. Jue 11:24; 1S 26:19): regresar a Moab implicaba volver אֶל־עַמָּהּ וְאֶל־אֱלֹהֶיהָ (*ʾel-ʿammāh weʾel-ʾĕlōhêhā*, «a su pueblo y a sus dioses» —o «a su dios», Quemós, deidad nacional moabita, Nm 21:29; 1R 11:7).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 16,
    translation:
      'Pero Rut respondió: «No me insistas en que te deje y me aparte de ti; porque adonde tú vayas, yo iré, y donde tú mores, moraré yo. Tu pueblo será mi pueblo, y tu Dios será mi Dios.',
    translation_notes:
      'Confesión de adhesión pactual y conversión a Israel: El yusivo negado אַל־תִּפְגְּעִי־בִי (*ʾal-tifgeʿî-bî*, Qal de פגע + בְּ, lit. «no topes/presiones contra mí», esto es, «no me ruegues con insistencia», cf. Jer 7:16) abre un poema solemne de fidelidad escalonada. Los pares verbales en *yiqtol* תֵּלְכִי אֵלֵךְ (*tēlekî ʾēlēk*, de הלך) y תָּלִינִי אָלִין (*tālînî ʾālîn*, de לון, «pernoctar / alojarse») conducen al clímax de dos cláusulas nominales puras de dos palabras cada una: עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי (*ʿammēk ʿammî wēʾlōhayik ʾĕlōhāy*). Con esta fórmula concisa —inverso exacto del retorno de Orfa en el v. 15 y eco de la fórmula de la alianza sinaítica—, la extranjera moabita abraza irrevocablemente la comunidad y el Dios de Israel.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 17,
    translation:
      'Donde tú mueras, yo moriré, y allí seré sepultada. ¡Así me haga Yahvé, y aun me añada, si otra cosa que no sea la muerte nos separa a ti y a mí!».',
    translation_notes:
      'Solidaridad más allá de la muerte y juramento en nombre de Yahvé: La promesa וְשָׁם אֶקָּבֵר (*wešām ʾeqqābēr*, Niphal imperfecto 1cs de קבר) trasciende incluso el fallecimiento, pues ser enterrada en el sepulcro familiar judaita implicaba renunciar para siempre a la patria ancestral y sellar su pertenencia definitiva al linaje de Noemí. Asombrosamente, una mujer moabita pronuncia la fórmula clásica israelita de juramento imprecatorio —frecuente en Samuel-Reyes (1S 3:17; 14:44; 2S 3:35)— invocando directamente el Tetragrámaton: כֹּה יַעֲשֶׂה יְהוָה לִי וְכֹה יֹסִיף (*kōh yaʿăśeh Yahwê lî wekōh yōsîf*, Qal de עשׂה + Hiphil apocopado/imperfecto de יסף). La partícula כִּי (*kî*) introduce el contenido jurado con focalización restrictiva sobre הַמָּוֶת (*hammāwet*, «solo la muerte») ante el Hiphil יַפְרִיד (*yafrîd*, de פרד, «separar»).',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 18,
    translation:
      'Al ver que ella estaba firmemente decidida a ir con ella, dejó de hablarle.',
    translation_notes:
      'Resolución inquebrantable de Rut y silencio de Noemí: El participio femenino singular Hitpael מִתְאַמֶּצֶת (*mitʾammeṣet*, de אמץ, «fortaleciéndose a sí misma / obstinadamente resuelta») retrata una determinación interior inamovible. La respuesta de Noemí, וַתֶּחְדַּל לְדַבֵּר אֵלֶיהָ (*watteḥdal ledabbēr ʾēlêhā*, Qal de חדל + infinitivo Piel de דבר, «cesó de hablarle»), encierra un silencio elocuente: abrumada por su propio duelo, Noemí capitula sin expresar aún gratitud explícita.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 19,
    translation:
      'Caminaron, pues, las dos hasta llegar a Belén; y cuando entraron en Belén, toda la ciudad se conmocionó a causa de ellas, y las mujeres decían: «¿Es esta Noemí?».',
    translation_notes:
      'Morfología femenina arcaica y conmoción en Belén: El texto exhibe rasgos morfológicos notables: שְׁתֵּיהֶם (*šetêhem*, numeral dual femenino con sufijo masculino -hem) seguido dos veces del rarísimo infinitivo constructo בּוֹא con sufijo pronominal 3fp pleno בֹּאָנָה (*bōʾānâ*, «su llegar de ellas»). El verbo וַתֵּהֹם (*wattēhōm*, Niphal *wayyiqtol* 3fs de הום, «agitarse ruidosamente / conmocionarse con murmullo», cf. 1S 4:5; 1R 1:45) pinta el revuelo de una pequeña villa al reconocer a quien partió diez años atrás. El sujeto implícito de וַתֹּאמַרְנָה (*wattōʾmarnâ*, Qal *wayyiqtol* 3fp) son específicamente las mujeres de Belén (coro femenino que cerrará simétricamente el libro en 4:14–17), cuya pregunta הֲזֹאת נָעֳמִי (*hăzōʾt Nāʿomî*) refleja el estrago físico del sufrimiento.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 20,
    translation:
      'Pero ella les respondió: «No me llamen Noemí; llámenme Mara, porque el Todopoderoso me ha llenado de gran amargura.',
    translation_notes:
      'Paronomasia entre *Nāʿomî* y *Mārāʾ*, y el título divino *Šadday*: Frente al yusivo negado 2fp אַל־תִּקְרֶאנָה (*ʾal-tiqreʾnâ*) y el imperativo 2fp קְרֶאןָ (*qereʾnā*, grafía defectiva de קרא), Noemí contrapone etimológicamente su nombre נָעֳמִי (*Nāʿomî*, «placentera / dulzura mía») con מָרָא (*Mārāʾ*, «amarga», escrito con *ʾālef* final de corte arameizante en lugar de *hēʾ* מָרָה), motivándolo con la figura etimológica הֵמַר ... מְאֹד (*hēmar ... meʾōd*, Hiphil perfecto 3ms de מרר, «ha amargado en extremo»). Aparece aquí (y en el v. 21) el arcaico nombre divino שַׁדַּי (*Šadday*, tradicionalmente vertido «el Todopoderoso» vía LXX Παντοκράτωρ y Vulgata *Omnipotens*; en filología semítica vinculado probablemente al acadio *šadû*, «montaña / Señor de la montaña»), predilecto en los diálogos poéticos de Job y en las narraciones patriarcales (Gn 17:1; 28:3; 43:14) para evocar la soberanía insondable de Dios.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 21,
    translation:
      'Yo me fui llena, pero con las manos vacías me ha hecho regresar Yahvé. ¿Por qué me llaman Noemí, cuando Yahvé ha testificado contra mí y el Todopoderoso me ha traído aflicción?».',
    translation_notes:
      'Antítesis entre plenitud y vacío, y lenguaje forense: Mediante un quiasmo enfático, אֲנִי מְלֵאָה הָלַכְתִּי (*ʾănî melēʾâ hālaktî*, «yo llena me fui», con esposo y dos hijos pese a la hambruna) choca con וְרֵיקָם הֱשִׁיבַנִי יְהוָה (*werêqām hĕšîbanî Yahwê*, adverbio רֵיקָם «vacía» antepuesto al Hiphil causativo perfecto 3ms + sufijo 1cs de שׁוב). Hay una sutil ironía dramática: Noemí se declara «vacía» estando a su lado Rut, quien colmará ese vacío (cf. רֵיקָם en 3:17 y «mejor que siete hijos» en 4:15). El paralelismo sinonímico final empareja יְהוָה y שַׁדַּי (*Šadday*): עָנָה בִי (*ʿānâ bî*, Qal perfecto de ענה I + בְּ, modismo jurídico «testificar en contra de / pronunciar fallo adverso», cf. Éx 20:16; Job 16:8; aunque versiones antiguas lo leyeron desde ענה II «humillar») y הֵרַע לִי (*hēraʿ lî*, Hiphil perfecto de רעע, «causar calamidad / aflicción»), confesando sin dualismo que toda su historia permanece bajo la mano soberana de Dios.',
  },
  {
    book: 'RUT',
    chapter: 1,
    verse: 22,
    translation:
      'Así regresó Noemí, y con ella su nuera Rut la moabita, quien volvió de los campos de Moab; y llegaron a Belén al comienzo de la siega de la cebada.',
    translation_notes:
      'Cierre estructural por inclusión y nota estacional de esperanza: El versículo recapitula el retorno con triple resonancia de שׁוּב y בּוֹא. En הַשָּׁבָה (*haššābâ*), la acentuación masorética paroxítona (*milʿêl* sobre la primera sílaba שָׁ) demuestra que no es participio (que sería oxítono הַשָּׁבָה), sino Qal perfecto 3fs precedido del artículo הַ con función de pronombre relativo arcaizante («la que regresó», construcción característica de Rut: cf. 2:6; 4:3; Joüon-Muraoka §145e). La yuxtaposición רוּת הַמּוֹאֲבִיָּה כַלָּתָהּ (*Rût hammôʾăbîyâ kallātāh*) subraya simultáneamente su extranjería étnica y su vínculo familiar legítimo. La indicación cronológica בִּתְחִלַּת קְצִיר שְׂעֹרִים (*bitḥillat qeṣîr śeʿōrîm*, «al comienzo de la siega de la cebada», mes de Nisán / marzo-abril, coincidente con la Pascua y la gavilla de las primicias, Lv 23:10) revierte luminosamente la hambruna inicial (1:1) y abre el escenario agrícola del capítulo 2.',
  },
];
