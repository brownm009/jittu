// Themen mit je 6 Stufen à 4 Challenge-Varianten und 3 Werkzeugen.
// Inhalte bearbeiten: siehe README, Abschnitt „Inhalte ändern“.

/**
 * @typedef {{ text: string, tip: string }} Challenge
 * @typedef {{ title: string, when: string, steps: string[], example: string }} Tool
 * @typedef {{ name: string, description: string, levels: Challenge[][], tools: Tool[] }} Topic
 *
 * Wichtig: Reihenfolge der Themen, Stufen und Varianten nicht umstellen.
 * Gespeicherte Daten verweisen per Index darauf (Thema, Stufe, Variante).
 */

/** @type {Topic[]} */
export const TOPICS = [
  {
    name: "Leute ansprechen",
    description: "Smalltalk & neue Kontakte",
    levels: [
      [
        {
          text: "Grüß heute jemanden, an dem du sonst wortlos vorbeigehst.",
          tip: "Nachbar, Busfahrer, Hausmeister – ein „Servus“ reicht.",
        },
        {
          text: "Sag beim Bäcker oder in der Kantine einen Satz mehr als nötig.",
          tip: "„Das schaut heut gut aus“ zählt schon.",
        },
        {
          text: "Halt jemandem die Tür auf und sag was Freundliches dazu.",
          tip: "Ein kurzer Satz, kein Vortrag.",
        },
        {
          text: "Sag „Servus“ zu jemandem im Lift oder Stiegenhaus.",
          tip: "Kurz Blickkontakt, mehr braucht's nicht.",
        },
      ],
      [
        {
          text: "Frag an der Kassa „Wie läuft der Tag?“ und hör auf die Antwort.",
          tip: "Kurz Blickkontakt, dann wirklich zuhören.",
        },
        {
          text: "Frag im Bus oder Zug, ob der Platz frei ist, und sag danach noch einen Satz.",
          tip: "Zur Situation: Verspätung, Wetter, wohin es geht.",
        },
        {
          text: "Sag in der Pause etwas zu jemandem aus einer anderen Klasse oder Abteilung.",
          tip: "Ein Kommentar zur Situation reicht: „Habt ihr auch grad Mathe gehabt?“",
        },
        {
          text: "Frag jemanden in der Schlange, wie lange er schon wartet.",
          tip: "Ein Kommentar zur Situation ist der leichteste Einstieg.",
        },
      ],
      [
        {
          text: "Frag eine fremde Person nach einer Empfehlung.",
          tip: "Essen, Weg, Produkt – und frag dann, warum.",
        },
        {
          text: "Frag jemanden im Geschäft, ob sich ein Teil lohnt, das er sich gerade anschaut.",
          tip: "„Taugt das was? Überleg auch grad.“ Dann kurz plaudern.",
        },
        {
          text: "Mach einer fremden Person ein Kompliment zu etwas, das sie ausgesucht hat.",
          tip: "Schuhe, Jacke, Buch – und häng eine Frage dran: „Wo hast du die her?“",
        },
        {
          text: "Frag jemanden mit Hund, wie der Hund heißt, und plaudere kurz.",
          tip: "Hundebesitzer reden fast immer gern über ihren Hund.",
        },
      ],
      [
        {
          text: "Frag jemanden, den du kaum kennst, ob er sich in der Pause zu dir setzt.",
          tip: "„Magst dich dazusetzen?“ – mehr als Nein kann nicht passieren.",
        },
        {
          text: "Bring ein Gespräch mit einer Warum-Frage über Smalltalk hinaus.",
          tip: "„Warum eigentlich gerade das?“",
        },
        {
          text: "Erzähl in einem Gespräch etwas Persönliches von dir.",
          tip: "Kleine Sachen reichen. Offenheit schafft Nähe.",
        },
        {
          text: "Red mit jemandem, den du nur vom Sehen kennst, länger als zwei Minuten.",
          tip: "Einstieg über das, was ihr gemeinsam habt: Schule, Bus, Training.",
        },
      ],
      [
        {
          text: "Sprich jemanden an, der allein steht, und red 2 Minuten.",
          tip: "Einstieg über die Situation: „Wartest du auch auf …?“",
        },
        {
          text: "Stell dich in einer neuen Gruppe selbst vor.",
          tip: "Name und ein Satz, woher du wen kennst.",
        },
        {
          text: "Sprich in der Schule jemanden an, mit dem du noch nie geredet hast.",
          tip: "Über Unterricht oder Pause einsteigen.",
        },
        {
          text: "Sprich im Bus oder Zug jemanden an und red bis zu deiner Station.",
          tip: "Einstieg über die Situation. Bei deiner Station darfst du einfach aussteigen.",
        },
      ],
      [
        {
          text: "Geh allein zu einem Event oder Training und red mit 2 neuen Leuten.",
          tip: "Danach darfst du gehen. Ehrenwort.",
        },
        {
          text: "Führ mit einer fremden Person ein Gespräch über 5 Minuten.",
          tip: "Nachfragen, selbst was erzählen, freundlich beenden.",
        },
        {
          text: "Schließ dich einer Gruppe an, die schon miteinander redet.",
          tip: "Erst kurz zuhören, beim nächsten passenden Moment einsteigen.",
        },
        {
          text: "Sprich jemanden an, den du interessant findest, und frag nach seiner Geschichte.",
          tip: "Echtes Interesse zuerst, nicht gleich ein Gefallen.",
        },
      ],
    ],
    tools: [
      {
        title: "Situations-Einstieg",
        when: "Wenn du jemanden ansprechen willst",
        steps: [
          "Bemerk etwas, das ihr gerade gemeinsam habt",
          "Kommentier es kurz",
          "Häng eine offene Frage an",
        ],
        example: "„Ganz schön voll heute. Kommst du öfter her?“",
      },
      {
        title: "Nachfrage-Kette",
        when: "Wenn ein Gespräch versandet",
        steps: [
          "Nimm den letzten Fakt auf",
          "Frag nach dem Wie oder Warum",
          "Frag nach dem, was die Person daran mag",
        ],
        example: "„HTL? Wie bist du da gelandet? Was taugt dir am meisten?“",
      },
      {
        title: "Freundlicher Ausstieg",
        when: "Wenn du ein Gespräch beenden willst",
        steps: ["Kündige es an", "Sag, was dir gefallen hat", "Verabschiede dich mit Namen"],
        example: "„Ich muss weiter – war echt cool, mit dir zu reden, Lena.“",
      },
    ],
  },
  {
    name: "Nein sagen",
    description: "Grenzen & eigene Meinung",
    levels: [
      [
        {
          text: "Sag in der Gruppe, was du willst, statt „egal“.",
          tip: "Essen, Ort, Plan – einfach eine Meinung haben.",
        },
        {
          text: "Entscheide heute einmal als Erster, was gemacht oder gegessen wird.",
          tip: "Einen Vorschlag machen, nicht fragen.",
        },
        {
          text: "Sag ehrlich, wenn dir etwas nicht schmeckt oder gefällt und du gefragt wirst.",
          tip: "Freundlich bleiben: „Ehrlich gesagt, ist nicht so meins.“",
        },
        {
          text: "Beende ein Gespräch freundlich, wenn du weiterwillst, statt höflich stehen zu bleiben.",
          tip: "„Ich muss leider weiter, bis bald!“ – und dann wirklich gehen.",
        },
      ],
      [
        {
          text: "Gib etwas zurück oder reklamier, statt es zu schlucken.",
          tip: "Falsche Bestellung, falsches Wechselgeld – freundlich ansprechen.",
        },
        {
          text: "Bitte jemanden um etwas Kleines.",
          tip: "Stift, Ladekabel, Platz – um etwas bitten ist auch Selbstbehauptung.",
        },
        {
          text: "Sag „Moment, ich überleg kurz“, statt sofort Ja zu sagen.",
          tip: "Zeit gewinnen ist erlaubt.",
        },
        {
          text: "Sag beim Friseur oder im Geschäft, wenn dir etwas nicht passt.",
          tip: "Freundlich und konkret: „Bitte etwas kürzer.“",
        },
      ],
      [
        {
          text: "Sag zu einer kleinen Bitte Nein, ohne Ausrede.",
          tip: "„Nein, heute nicht.“ Mehr braucht's nicht.",
        },
        {
          text: "Lehn ein Angebot ab, ohne dich zu rechtfertigen.",
          tip: "„Nein danke.“ Punkt.",
        },
        {
          text: "Sag, wenn dich ein Witz über dich nervt.",
          tip: "Ruhig: „Der war jetzt nicht so lustig für mich.“",
        },
        {
          text: "Lehn eine Einladung ab, ohne eine Ausrede zu erfinden.",
          tip: "„Diesmal nicht, aber danke fürs Fragen.“",
        },
      ],
      [
        {
          text: "Hol dir das Wort zurück, wenn dich jemand unterbricht.",
          tip: "„Moment, lass mich kurz fertig reden.“",
        },
        {
          text: "Bleib bei deiner Meinung, wenn jemand drängt.",
          tip: "Freundlich wiederholen statt neu begründen.",
        },
        {
          text: "Sag deine ehrliche Meinung, wenn dich jemand fragt.",
          tip: "Auch wenn sie nicht die erwartete ist.",
        },
        {
          text: "Sag Nein, wenn dich jemand abschreiben lassen will und du das nicht willst.",
          tip: "„Nein, mach ich nicht – aber ich erklär's dir gern.“",
        },
      ],
      [
        {
          text: "Sag Nein zu einem Plan, auf den du keine Lust hast.",
          tip: "Kurz, freundlich, und dann bei deinem Nein bleiben.",
        },
        {
          text: "Sag Nein, wenn dich jemand drängt, etwas Teures zu kaufen oder mitzuzahlen.",
          tip: "„Das ist mir zu viel, ich bin da raus.“ Keine Rechnung vorlegen nötig.",
        },
        {
          text: "Lehn einen Gefallen ab, der dir zu viel ist.",
          tip: "„Diesmal nicht, ich hab selbst genug.“",
        },
        {
          text: "Sag einem Lehrer oder Chef, dass sich eine Aufgabe zeitlich nicht ausgeht.",
          tip: "Sag, was geht: „Bis Freitag schaff ich die Hälfte.“",
        },
      ],
      [
        {
          text: "Sprich jemanden an, der dir etwas schuldet.",
          tip: "Geld, Gefallen, Rückgabe – sachlich und konkret.",
        },
        {
          text: "Zieh eine Grenze bei jemandem, der sie öfter überschreitet.",
          tip: "Klar sagen, was ab jetzt nicht mehr okay ist.",
        },
        {
          text: "Sag Nein zu Gruppendruck, wenn alle anderen Ja sagen.",
          tip: "„Ich mach da nicht mit.“ Keine Diskussion nötig.",
        },
        {
          text: "Beende etwas, das dir nicht guttut: eine Gruppe, ein Abo, eine Verpflichtung.",
          tip: "Kurz und klar. Du schuldest keine lange Erklärung.",
        },
      ],
    ],
    tools: [
      {
        title: "Kurzes Nein",
        when: "Wenn du etwas nicht willst",
        steps: [
          "Sag Nein im ersten Satz",
          "Optional ein kurzer Grund, keine Ausrede",
          "Freundlich bleiben, nicht entschuldigen",
        ],
        example: "„Nein, heute nicht. Danke fürs Fragen.“",
      },
      {
        title: "Kaputte Schallplatte",
        when: "Wenn jemand weiter drängt",
        steps: ["Bleib ruhig", "Wiederhol denselben Satz", "Lass dich nicht in eine neue Begründung ziehen"],
        example: "„Ich hab's verstanden. Trotzdem: nein.“",
      },
      {
        title: "Zeit gewinnen",
        when: "Wenn du überrumpelt wirst",
        steps: ["Sag nicht sofort Ja", "Nenn einen Zeitpunkt für die Antwort", "Entscheide in Ruhe"],
        example: "„Ich sag dir morgen Bescheid.“",
      },
    ],
  },
  {
    name: "Telefonieren & fragen",
    description: "Anrufen, nachfragen, verhandeln",
    levels: [
      [
        {
          text: "Frag eine fremde Person nach der Uhrzeit oder dem Weg.",
          tip: "Ja, auch wenn du's googeln könntest.",
        },
        {
          text: "Frag beim Bestellen nach, was etwas genau ist.",
          tip: "„Was ist da drin?“",
        },
        {
          text: "Stell im Unterricht oder in der Arbeit eine Verständnisfrage.",
          tip: "Kurz und konkret.",
        },
        {
          text: "Frag im Bus oder Zug, ob das die richtige Linie ist.",
          tip: "Auch wenn du's eigentlich weißt.",
        },
      ],
      [
        {
          text: "Frag im Geschäft jemanden um Rat.",
          tip: "„Was würden Sie selbst nehmen?“",
        },
        {
          text: "Schick eine Sprachnachricht statt zu tippen.",
          tip: "An jemanden, der nicht dein bester Freund ist.",
        },
        {
          text: "Ruf einen Freund an, statt zu schreiben.",
          tip: "Einfach so, ohne besonderen Grund.",
        },
        {
          text: "Frag in einem Geschäft, ob sie etwas für dich bestellen können.",
          tip: "Die Leute dort helfen gern, wenn man fragt.",
        },
      ],
      [
        {
          text: "Ruf irgendwo an, statt zu schreiben.",
          tip: "Öffnungszeiten, Reservierung. Vorher 2 Sätze notieren.",
        },
        {
          text: "Ruf an und frag etwas, dessen Antwort du nicht kennst.",
          tip: "Lagerbestand, Preis, ob noch was frei ist.",
        },
        {
          text: "Reservier telefonisch einen Tisch oder Termin.",
          tip: "Name, Tag, Uhrzeit – fertig.",
        },
        {
          text: "Ruf beim Arzt oder Friseur an und mach einen Termin.",
          tip: "Vorher Tag und Uhrzeit überlegen, die dir passen.",
        },
      ],
      [
        {
          text: "Frag freundlich nach Rabatt oder Sonderwunsch.",
          tip: "Schlimmstenfalls hörst du ein Nein.",
        },
        {
          text: "Frag nach, wenn du mit einer Note oder Entscheidung nicht einverstanden bist.",
          tip: "Sachlich: „Können wir uns das kurz anschauen?“",
        },
        {
          text: "Ruf bei einer Firma oder einem Amt an und kläre etwas.",
          tip: "Vorher Stichworte notieren.",
        },
        {
          text: "Frag in einem Lokal, ob du etwas anders haben kannst.",
          tip: "„Geht das auch ohne …?“ ist völlig normal.",
        },
      ],
      [
        {
          text: "Frag einen Lehrer oder Chef nach ehrlichem Feedback.",
          tip: "„Was könnte ich nächstes Mal besser machen?“",
        },
        {
          text: "Frag jemanden mit Erfahrung um Rat für deine Zukunft.",
          tip: "Ausbildung, Job, Projekt – Leute helfen gern.",
        },
        {
          text: "Frag vor der Klasse oder Gruppe eine Frage, die dir peinlich vorkommt.",
          tip: "Lass das „Vielleicht ist das blöd, aber …“ weg. Meistens fragen sich's andere auch.",
        },
        {
          text: "Ruf bei einem Verein oder Kurs an und frag nach einem Probetraining.",
          tip: "„Hallo, ich würd gern mal reinschnuppern – wann geht das?“",
        },
      ],
      [
        {
          text: "Ruf bei einer Firma oder einem Amt an und beschwer dich sachlich über etwas.",
          tip: "Was ist passiert, was willst du, bis wann. Vorher drei Stichworte notieren.",
        },
        {
          text: "Bitte jemanden, den du kaum kennst, um einen echten Gefallen.",
          tip: "Klar sagen, was und warum.",
        },
        {
          text: "Ruf jemanden an, den du nur flüchtig kennst, und lad ihn zu etwas ein.",
          tip: "Konkret mit Tag und Uhrzeit.",
        },
        {
          text: "Ruf jemanden an, statt einen Konflikt per Nachricht zu klären.",
          tip: "Stimme verhindert Missverständnisse, die Text erzeugt.",
        },
      ],
    ],
    tools: [
      {
        title: "Anruf-Spickzettel",
        when: "Vor jedem Telefonat",
        steps: ["Wer du bist", "Was du willst, in einem Satz", "Eine Frage, die du stellen willst"],
        example: "„Hallo, Marcel hier. Ich hätte gern einen Termin nächste Woche.“",
      },
      {
        title: "Konkret bitten",
        when: "Wenn du etwas von jemandem brauchst",
        steps: ["Sag genau, was du brauchst", "Sag bis wann", "Mach es leicht, Ja zu sagen"],
        example: "„Kannst du mir bis Freitag zeigen, wie das Tool funktioniert? 15 Minuten reichen.“",
      },
      {
        title: "Erstes Angebot",
        when: "Wenn du verhandelst",
        steps: [
          "Überleg vorher deine Grenze",
          "Nenn zuerst einen ehrgeizigen, aber begründeten Wert",
          "Frag, was die andere Seite braucht",
        ],
        example: "„Ich hab an 120 € gedacht, weil es fast neu ist.“",
      },
    ],
  },
  {
    name: "Erzählen",
    description: "Geschichten & vor Leuten reden",
    levels: [
      [
        {
          text: "Antworte heute auf „Wie war dein Tag?“ mit einem konkreten Detail statt „passt“.",
          tip: "Ein Detail reicht: „Der Bus war so voll, ich hatte einen fremden Rucksack im Gesicht.“ Daraus wird ein Gespräch.",
        },
        {
          text: "Erzähl heute jemandem eine Kleinigkeit, die dir aufgefallen ist.",
          tip: "Klein ist gut: was Lustiges, Seltsames oder Nerviges. Das Werkzeug „Homework for Life“ hilft dir beim Sammeln.",
        },
        {
          text: "Erzähl jemandem eine Sache von heute in drei Sätzen.",
          tip: "Wie es anfing, was passiert ist, wie es ausging.",
        },
        {
          text: "Erzähl beim Abendessen eine Sache, die dich heute überrascht hat.",
          tip: "Klein ist gut. Überraschung macht Geschichten.",
        },
      ],
      [
        {
          text: "Erzähl beim Essen von deinem Tag, ohne gefragt zu werden.",
          tip: "Eine Sache reicht, gern was Kleines.",
        },
        {
          text: "Erzähl jemandem von einem Film, Spiel oder Buch so, dass er Lust drauf kriegt.",
          tip: "Nicht nacherzählen – sag, was dich gepackt hat.",
        },
        {
          text: "Erzähl jemandem, worauf du dich gerade freust.",
          tip: "Begeisterung steckt an.",
        },
        {
          text: "Schick einem Freund eine Sprachnachricht mit einer kleinen Story.",
          tip: "Anfang, was passiert ist, wie's ausging.",
        },
      ],
      [
        {
          text: "Melde dich im Unterricht einmal freiwillig.",
          tip: "Eine Frage zählt auch.",
        },
        {
          text: "Erzähl in einer Runde von drei Leuten eine Kleinigkeit von deinem Tag.",
          tip: "Zwei Sätze reichen. Danach darf wer anderer weiterreden.",
        },
        {
          text: "Erzähl einen Fehler von dir mit Humor.",
          tip: "Wer über sich lachen kann, wirkt sicher.",
        },
        {
          text: "Erzähl jemandem eine Geschichte, die mit dem Ende beginnt.",
          tip: "„Am Ende stand ich im falschen Bus …“ – dann zurückspulen.",
        },
      ],
      [
        {
          text: "Erzähl eine kurze Story mit Pointe, unter einer Minute.",
          tip: "Mitten in der Handlung starten, mit dem Moment enden, der sich verändert hat.",
        },
        {
          text: "Erzähl jemandem eine Story und frag danach, was hängen geblieben ist.",
          tip: "„Was war für dich der beste Teil?“ zeigt dir, was funktioniert.",
        },
        {
          text: "Mach in einer Gruppe eine lockere Bemerkung oder einen Witz.",
          tip: "Zündet er nicht: egal, der Versuch wirkt schon selbstsicher.",
        },
        {
          text: "Erzähl jemandem, den du nicht gut kennst, eine kurze Geschichte von dir.",
          tip: "Ein Moment reicht: „Gestern ist mir was Komisches passiert …“",
        },
      ],
      [
        {
          text: "Sag in einer Diskussion deine Meinung, auch gegen die Mehrheit.",
          tip: "„Seh ich anders, weil …“ – ruhig bleiben.",
        },
        {
          text: "Erklär einer Gruppe etwas, worin du dich gut auskennst.",
          tip: "Eine Minute, ein Beispiel.",
        },
        {
          text: "Frag, ob du am Anfang einer Stunde oder Besprechung kurz etwas erzählen darfst.",
          tip: "Eine Minute, ein Thema, das dich gerade beschäftigt.",
        },
        {
          text: "Erzähl einer Gruppe von einem Moment, in dem du Angst hattest.",
          tip: "Ehrliche Unsicherheit macht Geschichten stark.",
        },
      ],
      [
        {
          text: "Präsentier freiwillig oder halt einen spontanen Toast.",
          tip: "Vorher „Ich bin aufgeregt“ sagen statt „Ich bin ruhig“ – das hilft.",
        },
        {
          text: "Erzähl vor mehreren Leuten eine Geschichte, in der du dich blamiert hast.",
          tip: "Wer über sich selbst lacht, nimmt allen anderen den Spott weg.",
        },
        {
          text: "Erzähl in einer Runde von mindestens vier Leuten eine längere Geschichte von dir.",
          tip: "Mit Spannung, Wendung und Ende. Pausen sind erlaubt.",
        },
        {
          text: "Erzähl einer Gruppe etwas, das dir wirklich wichtig ist, und warum.",
          tip: "Ein Moment, eine Veränderung, ein Satz am Schluss.",
        },
      ],
    ],
    tools: [
      {
        title: "Geschichtenbogen",
        when: "Wenn du etwas erzählst",
        steps: ["Wo und wer, in einem Satz", "Was passiert ist", "Die Wendung", "Was sich verändert hat"],
        example: "„Ich steh an der Kassa, Karte vergessen – und der Typ hinter mir zahlt einfach.“",
      },
      {
        title: "Homework for Life",
        when: "Jeden Abend, eine Minute",
        steps: [
          "Frag dich: Was war heute erzählenswert?",
          "Schreib einen Satz auf",
          "Nach ein paar Wochen hast du Stoff für Dutzende Storys",
        ],
        example: "„Bus verpasst, dafür alte Volksschullehrerin getroffen.“",
      },
      {
        title: "Mittendrin starten",
        when: "Wenn deine Geschichten zu lang werden",
        steps: [
          "Lass die Vorgeschichte weg",
          "Fang im spannendsten Moment an",
          "Erklär nur, was man zum Verstehen braucht",
        ],
        example: "„Ich steh also im falschen Zug …“",
      },
    ],
  },
  {
    name: "Konflikte",
    description: "Ansprechen, Kritik, entschuldigen",
    levels: [
      [
        {
          text: "Sag freundlich, wenn dich eine Kleinigkeit stört.",
          tip: "Ich-Satz: „Mich stört grad …“",
        },
        {
          text: "Sag in einem lockeren Gespräch „Seh ich ein bisschen anders“.",
          tip: "Über Film, Essen, Musik – ungefährlich üben.",
        },
        {
          text: "Sag freundlich, wenn dir jemand zu laut ist oder im Weg steht.",
          tip: "Kurz, ohne Vorwurf.",
        },
        {
          text: "Sag jemandem leise, dass er etwas zwischen den Zähnen oder am Gewand hat.",
          tip: "Du ersparst ihm einen peinlichen Tag. Er wird dankbar sein.",
        },
      ],
      [
        {
          text: "Sag „Seh ich anders“, wenn du anderer Meinung bist.",
          tip: "Mit Begründung, ohne den anderen abzuwerten.",
        },
        {
          text: "Frag nach, wenn dich eine Aussage ärgert, statt sofort zu reagieren.",
          tip: "„Wie meinst du das?“",
        },
        {
          text: "Gib zu, wenn du dich geirrt hast.",
          tip: "„Stimmt, da lag ich falsch.“",
        },
        {
          text: "Sag „Das hat mich gerade geärgert“, ruhig und ohne Vorwurf.",
          tip: "Ich-Satz statt „Du bist …“.",
        },
      ],
      [
        {
          text: "Entschuldige dich für etwas, das du vor dir herschiebst.",
          tip: "Verantwortung übernehmen und anbieten, es gutzumachen. Ohne „aber“.",
        },
        {
          text: "Nimm Kritik an, ohne dich sofort zu verteidigen.",
          tip: "Erst „Danke, versteh ich“, dann nachdenken.",
        },
        {
          text: "Sprich ein Missverständnis an, statt es stehen zu lassen.",
          tip: "„Ich glaub, da haben wir uns falsch verstanden.“",
        },
        {
          text: "Sprich jemanden freundlich darauf an, dass er sich vorgedrängt hat.",
          tip: "„Sorry, ich glaub, ich war vor dir dran.“ Ruhig, kein Vorwurf.",
        },
      ],
      [
        {
          text: "Gib jemandem ehrliches, freundliches Feedback.",
          tip: "Situation, Verhalten, Wirkung – konkret statt pauschal.",
        },
        {
          text: "Sag in einer Gruppenarbeit, wenn jemand seinen Teil nicht macht.",
          tip: "Beobachtung, Wirkung, Bitte – ohne „nie“.",
        },
        {
          text: "Bitte jemanden, ein Verhalten zu ändern.",
          tip: "Konkret sagen, was du dir wünschst.",
        },
        {
          text: "Sprich etwas an, das dich in deinem Freundeskreis stört.",
          tip: "Ein konkretes Beispiel, kein „immer“ und „nie“.",
        },
      ],
      [
        {
          text: "Verhandle über etwas: Preis, Deadline oder Aufgabe.",
          tip: "Erst fragen, was die andere Seite braucht.",
        },
        {
          text: "Widersprich einer Autoritätsperson sachlich.",
          tip: "Lehrer, Chef, Trainer – am besten unter vier Augen.",
        },
        {
          text: "Kläre einen Streit, statt ihn auszusitzen.",
          tip: "Mach du den ersten Schritt.",
        },
        {
          text: "Sprich in der Familie ein Thema an, das alle gern vermeiden.",
          tip: "Ruhiger Moment, Ich-Satz, eine konkrete Bitte.",
        },
      ],
      [
        {
          text: "Sprich einen Konflikt an, den du schon länger vor dir herschiebst.",
          tip: "Beobachtung, wie es dir geht, konkrete Bitte.",
        },
        {
          text: "Sag jemandem ehrlich, dass er dich verletzt hat.",
          tip: "Ich-Sätze, ruhig, ohne Abrechnung.",
        },
        {
          text: "Vermittle zwischen zwei Leuten, die sich streiten.",
          tip: "Beide ausreden lassen, Gemeinsamkeiten suchen.",
        },
        {
          text: "Kläre ein Missverständnis mit jemandem, mit dem es angespannt ist.",
          tip: "„Ich glaub, wir haben uns falsch verstanden. Können wir reden?“",
        },
      ],
    ],
    tools: [
      {
        title: "Ich-Botschaft",
        when: "Wenn dich etwas stört",
        steps: ["Was du beobachtet hast", "Wie es dir damit geht", "Was du dir wünschst"],
        example:
          "„Du warst die letzten drei Male zu spät. Das nervt mich. Kannst du schreiben, wenn's später wird?“",
      },
      {
        title: "Kritik annehmen",
        when: "Wenn dich jemand kritisiert",
        steps: [
          "Danke sagen",
          "Nachfragen, was genau gemeint ist",
          "Später entscheiden, was du damit machst",
        ],
        example: "„Danke. Was genau war für dich unklar?“",
      },
      {
        title: "Entschuldigung, die wirkt",
        when: "Wenn du etwas falsch gemacht hast",
        steps: [
          "Übernimm Verantwortung, ohne „aber“",
          "Sag, was du künftig anders machst",
          "Biete an, es gutzumachen",
        ],
        example:
          "„Das war nicht okay von mir. Ich schreib dir nächstes Mal vorher. Kann ich's irgendwie ausgleichen?“",
      },
    ],
  },
  {
    name: "Freundschaften",
    description: "Nähe & echte Verbindungen",
    levels: [
      [
        {
          text: "Bedank dich konkret bei jemandem.",
          tip: "„Danke, dass du gestern …“ schlägt jedes „Danke“.",
        },
        {
          text: "Frag jemanden, wie es ihm wirklich geht.",
          tip: "Und warte die echte Antwort ab.",
        },
        {
          text: "Frag bei jemandem nach etwas, das er dir erzählt hat.",
          tip: "„Wie war eigentlich deine Prüfung?“",
        },
        {
          text: "Gratulier jemandem zu etwas, das ihm gelungen ist.",
          tip: "Konkret benennen, was du gut fandest.",
        },
      ],
      [
        {
          text: "Schreib jemandem, mit dem du länger nicht geredet hast.",
          tip: "„Hab grad an dich gedacht, wie geht's?“",
        },
        {
          text: "Reagier auf eine Story mit einer echten Frage statt nur einem Herz.",
          tip: "Interesse zeigt sich in Fragen.",
        },
        {
          text: "Schick jemandem etwas, das dich an ihn erinnert hat.",
          tip: "Song, Meme, Artikel.",
        },
        {
          text: "Frag jemanden, ob er mit dir lernen oder trainieren will.",
          tip: "Gemeinsame Zeit ist der Stoff, aus dem Freundschaft wird.",
        },
      ],
      [
        {
          text: "Mach jemandem ein Kompliment für etwas, das er gemacht hat.",
          tip: "Nicht fürs Aussehen – für eine Leistung oder Entscheidung.",
        },
        {
          text: "Biete jemandem deine Hilfe an.",
          tip: "Konkret: „Soll ich dir bei … helfen?“",
        },
        {
          text: "Erzähl einem Freund, was dich gerade beschäftigt.",
          tip: "Ein bisschen Offenheit vertieft Freundschaften.",
        },
        {
          text: "Hilf jemandem, ohne dass er fragen muss.",
          tip: "Kleine Gesten bleiben hängen.",
        },
      ],
      [
        {
          text: "Lad jemanden spontan ein: Kaffee, Gym, Mittag.",
          tip: "Konkret mit Tag und Uhrzeit. „Lass mal“ zählt nicht.",
        },
        {
          text: "Frag jemanden, ob er dir etwas beibringt, das er gut kann.",
          tip: "Trick, Rezept, Spiel – Leute zeigen gern, was sie können.",
        },
        {
          text: "Ruf einen Freund an und frag, ob er heute spontan Zeit hat.",
          tip: "„Hast heut noch Zeit? Ich wär für eine Runde draußen.“",
        },
        {
          text: "Schlag einem Bekannten vor, etwas zu zweit zu machen.",
          tip: "Konkret mit Tag und Ort.",
        },
      ],
      [
        {
          text: "Frag jemanden, den du interessant findest, nach Nummer oder Insta.",
          tip: "„Würd gern in Kontakt bleiben.“ Fertig.",
        },
        {
          text: "Lad jemanden ein, den du noch nicht gut kennst.",
          tip: "Zu etwas, wo eh schon andere dabei sind.",
        },
        {
          text: "Sag jemandem, dass du gern mehr mit ihm zu tun hättest.",
          tip: "„Ich find dich echt cool, wir sollten öfter was machen.“",
        },
        {
          text: "Lad jemanden zu etwas ein, das dir wichtig ist.",
          tip: "Wer teilt, was ihm wichtig ist, schafft Nähe.",
        },
      ],
      [
        {
          text: "Sag jemandem, was er dir bedeutet.",
          tip: "5 Sekunden unangenehm, bleibt jahrelang hängen.",
        },
        {
          text: "Führ mit einem Freund ein tiefes Gespräch.",
          tip: "„Was beschäftigt dich gerade wirklich?“",
        },
        {
          text: "Melde dich bei jemandem nach Streit oder Funkstille.",
          tip: "Ein erster Schritt reicht.",
        },
        {
          text: "Erzähl einem Freund etwas Persönliches, das du sonst für dich behältst.",
          tip: "Offenheit wird meist mit Offenheit beantwortet.",
        },
      ],
    ],
    tools: [
      {
        title: "Abwechselnd öffnen",
        when: "Wenn du jemanden besser kennenlernen willst",
        steps: [
          "Erzähl etwas Kleines, Echtes",
          "Stell dieselbe Frage zurück",
          "Geh Schritt für Schritt etwas tiefer",
        ],
        example: "„Ich bin grad voll im Prüfungsstress. Wie läuft's bei dir?“",
      },
      {
        title: "Konkreter Plan",
        when: "Wenn ihr euch „mal treffen“ wollt",
        steps: ["Schlag eine Sache vor", "Nenn Tag und Uhrzeit", "Mach es leicht abzusagen"],
        example: "„Samstag 15 Uhr Bouldern? Wenn's nicht passt, kein Stress.“",
      },
      {
        title: "Dranbleiben",
        when: "Damit aus Bekannten Freunde werden",
        steps: ["Merk dir, was jemand erzählt", "Frag später danach", "Meld dich auch ohne Anlass"],
        example: "„Und, wie war das Vorstellungsgespräch?“",
      },
    ],
  },
  {
    name: "Zuhören",
    description: "Verstehen, nachfragen, da sein",
    levels: [
      [
        {
          text: "Ein ganzes Gespräch lang: Handy weg, nur zuhören.",
          tip: "Nicht in die Tasche schauen, auch nicht kurz.",
        },
        {
          text: "Frag jemanden, wie sein Tag war, und stell eine Nachfrage.",
          tip: "Die zweite Frage zeigt, dass du wirklich zuhörst.",
        },
        {
          text: "Lass jemanden ausreden, ohne zu unterbrechen.",
          tip: "Auch wenn's dich juckt: erst fertig hören.",
        },
        {
          text: "Merk dir ein Detail aus einem Gespräch und sprich es später an.",
          tip: "„Wie war eigentlich …?“ zeigt, dass es dir wichtig war.",
        },
      ],
      [
        {
          text: "Fass zusammen, was jemand gesagt hat: „Also …?“",
          tip: "Spiegeln lässt Menschen sich verstanden fühlen.",
        },
        {
          text: "Stell drei Nachfragen hintereinander zu einem Thema.",
          tip: "Wie, was, warum – nie Ja/Nein.",
        },
        {
          text: "Frag nach dem Warum hinter einer Entscheidung von jemandem.",
          tip: "Gründe sind spannender als Fakten.",
        },
        {
          text: "Zeig ein ganzes Gespräch lang mit Blick und Nicken, dass du dabei bist.",
          tip: "Präsenz ist hörbar und sichtbar.",
        },
      ],
      [
        {
          text: "Benenne ein Gefühl, das du raushörst: „Klingt stressig.“",
          tip: "Gefühle benennen statt kleinreden.",
        },
        {
          text: "Frag, bevor du einen Rat gibst: „Willst du Ideen oder einfach reden?“",
          tip: "Oft ist Zuhören die Hilfe.",
        },
        {
          text: "Hör jemandem mit anderer Meinung zu und fass sie fair zusammen.",
          tip: "Verstehen heißt nicht zustimmen.",
        },
        {
          text: "Frag jemanden, den du kaum kennst, nach seinem Hobby und hör 3 Minuten zu.",
          tip: "Nachfragen statt selbst erzählen.",
        },
      ],
      [
        {
          text: "Gib bei einem Problem eines Freundes 5 Minuten lang keinen Ratschlag.",
          tip: "Nur fragen und spiegeln.",
        },
        {
          text: "Frag eine ältere Person nach einer Geschichte aus ihrem Leben.",
          tip: "Ältere erzählen gern – wenn jemand fragt.",
        },
        {
          text: "Halte eine Gesprächspause aus, statt sie sofort zu füllen.",
          tip: "Stille gibt dem anderen Raum, weiterzureden.",
        },
        {
          text: "Frag nach, wenn jemand nur „passt eh“ sagt.",
          tip: "„Wirklich? Du wirkst ein bisschen anders heute.“",
        },
      ],
      [
        {
          text: "Führ ein Gespräch, in dem du mehr fragst als erzählst.",
          tip: "Ziel: Der andere redet zwei Drittel der Zeit.",
        },
        {
          text: "Frag jemanden, was ihn gerade wirklich beschäftigt.",
          tip: "Und dann einfach zuhören.",
        },
        {
          text: "Hör dir beide Seiten eines Streits an und fass beide fair zusammen.",
          tip: "Ohne Partei zu ergreifen.",
        },
        {
          text: "Frag eine Person, die oft übersehen wird, nach ihrer Meinung.",
          tip: "Ein Satz kann viel verändern.",
        },
      ],
      [
        {
          text: "Sei für jemanden da, dem es nicht gut geht: zuhören statt lösen.",
          tip: "Da sein ist mehr als die richtige Antwort.",
        },
        {
          text: "Führ ein Gespräch über ein Thema, bei dem ihr uneins seid – nur mit Fragen.",
          tip: "Neugier statt Gegenargument.",
        },
        {
          text: "Frag jemanden, mit dem du oft streitest, wie er die Sache sieht, und hör nur zu.",
          tip: "Nicht widersprechen, nur nachfragen. Antworten darfst du morgen.",
        },
        {
          text: "Lass dir etwas erklären, das dich nicht interessiert, und find etwas Spannendes daran.",
          tip: "Fast jedes Thema hat einen interessanten Kern.",
        },
      ],
    ],
    tools: [
      {
        title: "Spiegeln",
        when: "Wenn dir jemand etwas erzählt",
        steps: [
          "Hör bis zum Ende zu",
          "Fass in eigenen Worten zusammen",
          "Frag, ob du's richtig verstanden hast",
        ],
        example: "„Also, du hast voll gelernt und trotzdem die Note nicht bekommen?“",
      },
      {
        title: "Gefühl benennen",
        when: "Wenn jemand aufgewühlt ist",
        steps: ["Hör raus, was die Person fühlt", "Benenn es vorsichtig", "Lass ihr Raum, zu korrigieren"],
        example: "„Klingt, als wärst du ziemlich enttäuscht.“",
      },
      {
        title: "Erst fragen, dann raten",
        when: "Bevor du einen Ratschlag gibst",
        steps: [
          "Frag, was die Person braucht",
          "Hör zu, wenn sie nur reden will",
          "Gib Ideen nur, wenn sie danach fragt",
        ],
        example: "„Willst du Ideen oder einfach reden?“",
      },
    ],
  },
  {
    name: "Auftreten",
    description: "Körpersprache & Stimme",
    levels: [
      [
        {
          text: "Halte beim Bestellen Blickkontakt bis zum Ende deines Satzes.",
          tip: "Nicht starren, nur nicht wegschauen.",
        },
        {
          text: "Sag beim Reinkommen laut „Hallo“ in die Runde.",
          tip: "Klasse, Training, Küche – einmal hörbar grüßen.",
        },
        {
          text: "Sag „Danke“ laut und deutlich statt zu murmeln.",
          tip: "Hörbar sein ist der erste Schritt.",
        },
        {
          text: "Lass beim Reden die Hände sichtbar statt in den Taschen.",
          tip: "Offene Hände wirken zugänglich.",
        },
      ],
      [
        {
          text: "Sprich beim Bestellen so laut, dass niemand nachfragen muss.",
          tip: "Lautstärke wird als Sicherheit gelesen.",
        },
        {
          text: "Begrüß jemanden mit Namen und Blickkontakt.",
          tip: "Namen zeigen, dass du jemanden wahrnimmst.",
        },
        {
          text: "Sag eine Aussage mit fallender Stimme am Ende – keine Frage-Melodie.",
          tip: "„Ich nehm den Döner.“ Punkt, nicht „Ich nehm den Döner?“",
        },
        {
          text: "Lächle jemanden an, bevor du etwas fragst.",
          tip: "Ein Lächeln öffnet fast jede Tür.",
        },
      ],
      [
        {
          text: "Bitte eine fremde Person laut und deutlich um etwas, ohne „Entschuldigung“ davor.",
          tip: "„Darf ich kurz vorbei?“ – klar und freundlich.",
        },
        {
          text: "Ruf in einem vollen Lokal oder Geschäft selbst jemanden vom Personal her.",
          tip: "Hand heben, Blickkontakt, „Hallo, kurze Frage!“",
        },
        {
          text: "Bestell für deine Gruppe oder sag laut an, was alle nehmen.",
          tip: "Laut, deutlich, fallende Stimme am Satzende.",
        },
        {
          text: "Sag in einer Runde deine Meinung, ohne sie abzuschwächen.",
          tip: "Weg mit „nur“, „irgendwie“ und „vielleicht eh“.",
        },
      ],
      [
        {
          text: "Stell dich jemandem mit Handschlag und Namen vor.",
          tip: "Fester Griff, Blickkontakt, Name.",
        },
        {
          text: "Halte beim Zuhören den Blick, auch wenn's ungewohnt ist.",
          tip: "Beim Zuhören ist Blickkontakt am leichtesten.",
        },
        {
          text: "Sag deine Meinung zugewandt statt halb weggedreht.",
          tip: "Körper und Füße Richtung Gegenüber.",
        },
        {
          text: "Schick jemandem eine Sprachnachricht, ruhig und langsam, ohne sie neu aufzunehmen.",
          tip: "Lauter als sonst, langsam am Satzende, keine Entschuldigung.",
        },
      ],
      [
        {
          text: "Geh als Erster auf jemanden zu und begrüß ihn.",
          tip: "Wer zuerst grüßt, setzt den Ton.",
        },
        {
          text: "Halte vor Freunden eine Mini-Präsentation von 30 Sekunden.",
          tip: "Über irgendwas, das dich begeistert.",
        },
        {
          text: "Frag drei Leute, wie du auf sie wirkst, wenn sie dich nicht kennen würden.",
          tip: "Nur „Danke“ sagen, nicht erklären. Meistens kommt Netteres als gedacht.",
        },
        {
          text: "Lass dich beim Erzählen vor Freunden filmen und schaut es euch gemeinsam an.",
          tip: "Meist wirkst du sicherer, als du dich fühlst – die anderen sehen das sofort.",
        },
      ],
      [
        {
          text: "Sprich vor einer Gruppe, ohne dich am Handy oder Zettel festzuhalten.",
          tip: "Stichworte im Kopf reichen.",
        },
        {
          text: "Betritt einen Raum voller Fremder und stell dich jemandem vor.",
          tip: "Der erste Satz ist der schwerste.",
        },
        {
          text: "Halte bei einer Präsentation Blickkontakt mit mehreren Leuten.",
          tip: "Jeder Gedanke an eine andere Person.",
        },
        {
          text: "Sag bei einem Treffen etwas laut in die ganze Runde.",
          tip: "Kurz warten, bis es ruhig ist, dann los.",
        },
      ],
    ],
    tools: [
      {
        title: "Sichere Stimme",
        when: "Wenn du etwas sagst, das zählt",
        steps: [
          "Sprich lauter, als es sich anfühlt",
          "Lass die Stimme am Satzende fallen",
          "Keine Frage-Melodie bei Aussagen",
        ],
        example: "„Ich übernehme den zweiten Teil.“ – Punkt, nicht Fragezeichen.",
      },
      {
        title: "Aufregung umdeuten",
        when: "Kurz vor etwas, das dich nervös macht",
        steps: [
          "Merk, dass dein Körper hochfährt",
          "Sag dir: „Ich bin aufgeregt“",
          "Nutz die Energie, statt sie wegzudrücken",
        ],
        example: "Herzklopfen ist dasselbe Gefühl wie Vorfreude.",
      },
      {
        title: "Präsent sein",
        when: "In Gesprächen und Gruppen",
        steps: ["Aufrecht und zugewandt", "Hände sichtbar, Handy weg", "Beim Zuhören Blick halten"],
        example: "Die Haltung hilft deiner Stimmung ein bisschen – echte Sicherheit kommt vom Machen.",
      },
    ],
  },
  {
    name: "Gruppen",
    description: "Mitreden, einsteigen, einbeziehen",
    levels: [
      [
        {
          text: "Sag in einer Gruppe einen Satz, ohne gefragt zu werden.",
          tip: "Zustimmen oder ergänzen zählt.",
        },
        {
          text: "Kommentier, was jemand in der Gruppe gesagt hat, statt nur mitzulachen.",
          tip: "„Das erinnert mich an …“",
        },
        {
          text: "Setz dich in der Pause zu einer Gruppe dazu.",
          tip: "„Darf ich mich dazusetzen?“ reicht.",
        },
        {
          text: "Frag in der Gruppe nach, wenn du etwas nicht mitbekommen hast.",
          tip: "„Worüber redet ihr grad?“ ist völlig okay.",
        },
      ],
      [
        {
          text: "Stell der Gruppe eine Frage an alle.",
          tip: "„Was macht ihr am Wochenende?“",
        },
        {
          text: "Hol eine stille Person ins Gespräch: „Was meinst du?“",
          tip: "Ausgeschlossen sein tut richtig weh – einbeziehen hilft.",
        },
        {
          text: "Erzähl in der Gruppe eine kurze Sache von dir.",
          tip: "Eine Sache, zwei Sätze.",
        },
        {
          text: "Knüpf an das an, was jemand gesagt hat: „Genau, und …“",
          tip: "So steigst du ein, ohne das Thema zu wechseln.",
        },
      ],
      [
        {
          text: "Stell dich zu einer Gruppe, die schon redet, und steig beim Thema ein.",
          tip: "Erst kurz zuhören, dann anknüpfen.",
        },
        {
          text: "Mach einen Vorschlag, was die Gruppe machen könnte.",
          tip: "Wer vorschlägt, führt.",
        },
        {
          text: "Widersprich in der Gruppe freundlich, wenn du's anders siehst.",
          tip: "„Seh ich ein bisschen anders, weil …“",
        },
        {
          text: "Stell zwei Leute aus verschiedenen Gruppen einander vor.",
          tip: "„Ihr beide macht doch beide …“",
        },
      ],
      [
        {
          text: "Organisier ein kleines Treffen mit drei oder mehr Leuten.",
          tip: "Tag, Ort, Uhrzeit – fertig.",
        },
        {
          text: "Erzähl in der Gruppe eine Story mit Pointe.",
          tip: "Mitten in der Handlung anfangen.",
        },
        {
          text: "Sag Nein, wenn die Gruppe etwas will, worauf du keine Lust hast.",
          tip: "„Ich bin diesmal nicht dabei.“",
        },
        {
          text: "Sprich in einer Diskussion als Erster.",
          tip: "Der erste Beitrag setzt den Rahmen.",
        },
      ],
      [
        {
          text: "Geh zu einem Treffen, bei dem du nur eine Person kennst.",
          tip: "Lass dich von ihr vorstellen.",
        },
        {
          text: "Leite eine Gruppenarbeit oder Besprechung an.",
          tip: "Ziel sagen, Aufgaben verteilen, zusammenfassen.",
        },
        {
          text: "Lad jemanden Neuen in deine Gruppe ein.",
          tip: "Du weißt, wie es ist, neu zu sein.",
        },
        {
          text: "Bring eine festgefahrene Diskussion mit einer Zusammenfassung weiter.",
          tip: "„Also, wir sind uns einig, dass …“",
        },
      ],
      [
        {
          text: "Frag eine Gruppe, die du nicht kennst, ob du mitmachen darfst.",
          tip: "Fußball im Park, Spieleabend, Tischtennis: „Seid ihr noch einer zu wenig?“",
        },
        {
          text: "Bring eine Runde von fünf oder mehr Leuten dazu, gemeinsam etwas zu entscheiden.",
          tip: "Zwei Optionen vorschlagen, abstimmen lassen, Ergebnis laut sagen.",
        },
        {
          text: "Sprich an, wenn jemand in der Gruppe ausgeschlossen wird.",
          tip: "Ruhig, ohne Bloßstellen: „Komm, setz dich dazu.“",
        },
        {
          text: "Organisier etwas für eine größere Gruppe: Ausflug, Turnier, Spieleabend.",
          tip: "Wer organisiert, lernt alle kennen.",
        },
      ],
    ],
    tools: [
      {
        title: "In eine Gruppe einsteigen",
        when: "Wenn eine Gruppe schon redet",
        steps: [
          "Stell dich dazu und hör kurz zu",
          "Knüpf an das laufende Thema an",
          "Erst dann eigene Themen",
        ],
        example: "„Genau, das ist mir auch schon passiert …“",
      },
      {
        title: "Andere reinholen",
        when: "Wenn jemand still daneben steht",
        steps: ["Merk, wer nichts sagt", "Stell der Person eine leichte Frage", "Hör ihr dann wirklich zu"],
        example: "„Du warst doch auch dort, oder? Wie fandest du's?“",
      },
      {
        title: "Zu Wort kommen",
        when: "Wenn alle durcheinanderreden",
        steps: ["Warte auf eine kurze Pause", "Setz sofort ein, mit Bezug", "Sprich laut genug für alle"],
        example: "„Kurz dazu: …“",
      },
    ],
  },
  {
    name: "Tiefgang",
    description: "Echte Gespräche statt Smalltalk",
    levels: [
      [
        {
          text: "Frag jemanden, was das Beste an seinem Tag war.",
          tip: "Eine kleine Frage mit großer Wirkung.",
        },
        {
          text: "Erzähl jemandem, was dich diese Woche gefreut hat.",
          tip: "Positives teilen öffnet Gespräche.",
        },
        {
          text: "Frag nach dem Warum hinter einem Hobby.",
          tip: "„Was taugt dir daran?“",
        },
        {
          text: "Antworte auf „Wie geht's?“ mit einem ehrlichen Satz.",
          tip: "Eine echte Antwort lädt zu einer echten Frage ein.",
        },
      ],
      [
        {
          text: "Frag jemanden, worauf er sich gerade freut.",
          tip: "Vorfreude ist ein gutes Gesprächsthema.",
        },
        {
          text: "Erzähl von etwas, das dich gerade beschäftigt.",
          tip: "Ein bisschen Offenheit genügt.",
        },
        {
          text: "Frag, wie jemand zu seiner Ausbildung oder seinem Job gekommen ist.",
          tip: "Lebenswege sind fast immer spannend.",
        },
        {
          text: "Frag nach der besten Entscheidung, die jemand dieses Jahr getroffen hat.",
          tip: "Und erzähl dann deine.",
        },
      ],
      [
        {
          text: "Frag jemanden, worauf er stolz ist.",
          tip: "Und hör die ganze Antwort an.",
        },
        {
          text: "Erzähl von einem Fehler, aus dem du gelernt hast.",
          tip: "Verletzlichkeit wirkt mutiger, als sie sich anfühlt.",
        },
        {
          text: "Frag, was jemand machen würde, wenn Geld egal wäre.",
          tip: "Träume verraten viel über Menschen.",
        },
        {
          text: "Frag jemanden, wer ihn am meisten geprägt hat.",
          tip: "Personen-Fragen führen zu Geschichten.",
        },
      ],
      [
        {
          text: "Führ ein Gespräch ohne Smalltalk: gleich ein echtes Thema.",
          tip: "Tiefe Gespräche sind weniger peinlich, als man denkt.",
        },
        {
          text: "Frag nach einem Ziel, das jemand noch kaum jemandem erzählt hat.",
          tip: "Vertrauen entsteht durch gute Fragen.",
        },
        {
          text: "Erzähl jemandem, wovor du gerade Respekt hast.",
          tip: "Wer sich öffnet, bekommt Offenheit zurück.",
        },
        {
          text: "Frag deine Eltern, wie sie sich kennengelernt haben.",
          tip: "Oft eine Geschichte, die du nie gehört hast.",
        },
      ],
      [
        {
          text: "Stell einer Person, die du kaum kennst, eine tiefere Frage.",
          tip: "Menschen unterschätzen, wie gern andere tief reden.",
        },
        {
          text: "Sprich mit einem Freund über etwas, das euch beide verunsichert.",
          tip: "Geteilte Unsicherheit verbindet.",
        },
        {
          text: "Frag jemanden, was er gern besser könnte, und erzähl ehrlich zurück.",
          tip: "Fähigkeiten, nicht Aussehen. Das öffnet, ohne zu verletzen.",
        },
        {
          text: "Teil eine Meinung, die du sonst für dich behältst.",
          tip: "Ruhig und ohne Rechtfertigung.",
        },
      ],
      [
        {
          text: "Stell jemandem, den du besser kennenlernen willst, abwechselnd tiefe Fragen.",
          tip: "Abwechselnd öffnen schafft Nähe.",
        },
        {
          text: "Frag jemanden, wovor er gerade am meisten Respekt hat, und erzähl deins.",
          tip: "Erst du ein Stück, dann er – so fühlt sich keiner ausgefragt.",
        },
        {
          text: "Sprich mit jemandem über etwas, das dir wirklich wichtig ist.",
          tip: "Werte zu teilen ist echte Nähe.",
        },
        {
          text: "Frag einen Freund, wie er dich sieht – und hör nur zu.",
          tip: "Nicht verteidigen, nur danke sagen.",
        },
      ],
    ],
    tools: [
      {
        title: "Vom Fakt zum Warum",
        when: "Wenn Smalltalk an der Oberfläche bleibt",
        steps: ["Nimm einen Fakt auf", "Frag nach dem Grund", "Frag nach dem Gefühl dazu"],
        example: "„Warum eigentlich Informatik? Und taugt's dir noch?“",
      },
      {
        title: "Gute Tiefgang-Fragen",
        when: "Wenn du ein echtes Gespräch willst",
        steps: ["„Was beschäftigt dich gerade?“", "„Worauf bist du stolz?“", "„Was würdest du gern können?“"],
        example: "Menschen unterschätzen, wie gern andere tief reden.",
      },
      {
        title: "Selbst vorlegen",
        when: "Wenn du willst, dass sich jemand öffnet",
        steps: ["Erzähl zuerst etwas Echtes von dir", "Halte es kurz", "Lass Raum für die Antwort"],
        example: "„Ehrlich gesagt hab ich vor der Matura mehr Respekt, als ich zugebe.“",
      },
    ],
  },
  {
    name: "Bewerbung & Job",
    description: "Vorstellen, nachfragen, Gespräche",
    levels: [
      [
        {
          text: "Erzähl jemandem, welchen Job oder welches Praktikum du dir vorstellen könntest.",
          tip: "Laut aussprechen macht's greifbarer. Ein Satz reicht.",
        },
        {
          text: "Frag jemanden aus deiner Familie, wie sein erstes Vorstellungsgespräch war.",
          tip: "Du hörst: Alle waren nervös – und es ging trotzdem.",
        },
        {
          text: "Frag eine Lehrerin oder einen Lehrer, was ihr an Bewerbungen auffällt.",
          tip: "Die lesen viele – ehrliche Tipps gibt's gratis.",
        },
        {
          text: "Stell dich jemandem Neuen mit Namen und dem vor, was du gerade machst.",
          tip: "„Ich bin …, geh in die …, und mach grad …“ – fertig.",
        },
      ],
      [
        {
          text: "Lass dir von jemandem drei typische Bewerbungsfragen stellen und antworte laut.",
          tip: "Zum Beispiel: Erzähl was über dich. Warum wir? Was kannst du gut?",
        },
        {
          text: "Bitte jemanden, deinen Lebenslauf durchzulesen und ehrlich zu sagen, was fehlt.",
          tip: "Kritik vorher ist billiger als eine Absage nachher.",
        },
        {
          text: "Frag jemanden, der dort arbeitet, wo du gern hinwillst, wie sein Alltag ist.",
          tip: "Leute reden gern über ihren Job – wirklich.",
        },
        {
          text: "Sag deine 30-Sekunden-Vorstellung einmal vor jemandem auf.",
          tip: "Das Werkzeug „30-Sekunden-Vorstellung“ hilft beim Aufbau.",
        },
      ],
      [
        {
          text: "Frag in einem Geschäft oder Lokal persönlich, ob sie Aushilfen suchen.",
          tip: "„Hallo, sucht ihr gerade wen für Wochenenden oder Ferien?“",
        },
        {
          text: "Ruf bei einer Firma an und frag, ob es Praktikums- oder Ferialplätze gibt.",
          tip: "Vorher drei Stichworte aufschreiben – dann kann nichts passieren.",
        },
        {
          text: "Schreib einer Person auf LinkedIn eine kurze Nachricht mit einer konkreten Frage zu ihrem Job.",
          tip: "Konkret schlägt allgemein: „Wie bist du zu … gekommen?“",
        },
        {
          text: "Frag zwei Leute, was sie als deine größte Stärke sehen.",
          tip: "Das brauchst du im Gespräch – und von außen klingt's glaubwürdiger.",
        },
      ],
      [
        {
          text: "Mach ein Probe-Bewerbungsgespräch mit jemandem, der streng sein darf – 15 Minuten.",
          tip: "Je unangenehmer die Probe, desto leichter das echte.",
        },
        {
          text: "Ruf bei einem Betrieb an und frag, ob du einen Tag schnuppern darfst.",
          tip: "„Ich interessier mich für … und würd mir das gern einen Tag anschauen.“",
        },
        {
          text: "Ruf bei einer Firma an und frag nach einer konkreten Ansprechperson für Praktika.",
          tip: "Mit Namen bewirbt sich's viel leichter.",
        },
        {
          text: "Sag in einem Probe-Gespräch eine echte Schwäche – und was du dagegen tust.",
          tip: "Ehrlich plus Lösung wirkt stärker als „Ich bin zu perfektionistisch“.",
        },
      ],
      [
        {
          text: "Bring deine Unterlagen persönlich vorbei und sag zwei Sätze dazu.",
          tip: "Gesicht zur Mappe – das bleibt hängen.",
        },
        {
          text: "Geh zu einem Betrieb und frag nach der Person, die für Lehrlinge oder Praktika zuständig ist.",
          tip: "Name aufschreiben und gleich fragen, wie man sich am besten bewirbt.",
        },
        {
          text: "Frag jemanden aus deinem erweiterten Umfeld, ob er dich bei seiner Firma empfehlen kann.",
          tip: "Sag konkret, was du suchst. Empfehlungen öffnen viele Türen.",
        },
        {
          text: "Frag einen Lehrer, Trainer oder Chef, ob er dir eine Empfehlung schreiben würde.",
          tip: "„Würden Sie mir eine kurze Empfehlung schreiben, falls ich eine brauche?“",
        },
      ],
      [
        {
          text: "Ruf einen Betrieb an, der nichts ausgeschrieben hat, und stell dich trotzdem vor.",
          tip: "30-Sekunden-Vorstellung, dann: „Gibt's bei euch eine Chance für mich?“",
        },
        {
          text: "Erzähl in einer Runde von mindestens vier Leuten in einer Minute, was du beruflich vorhast.",
          tip: "Langsam reden, Pause nach dem ersten Satz.",
        },
        {
          text: "Frag eine Person, die du bewunderst, um 15 Minuten Gespräch über ihren Weg.",
          tip: "Kurz, konkret, mit Termin-Vorschlag – dann sagen viele Ja.",
        },
        {
          text: "Geh ohne Termin in einen Betrieb und bitte um ein kurzes Gespräch mit der Chefin oder dem Chef.",
          tip: "„Ich hätt gern zwei Minuten, um mich vorzustellen.“ Unterlagen mitnehmen.",
        },
      ],
    ],
    tools: [
      {
        title: "30-Sekunden-Vorstellung",
        when: "Wenn jemand sagt: Erzähl mal was über dich",
        steps: [
          "Wer du bist: Name, Schule, Klasse",
          "Was dich interessiert – mit einem konkreten Beispiel",
          "Warum genau hier: ein Satz zur Firma",
        ],
        example:
          "„Ich bin Lena, geh in die HTL und bau in meiner Freizeit kleine Apps. Bei euch interessiert mich, dass ihr Software für Spitäler macht.“",
      },
      {
        title: "STAR-Antwort",
        when: "Wenn sie fragen: Erzähl von einer Situation, in der …",
        steps: [
          "Situation: wo und wann",
          "Aufgabe: was war dein Job",
          "Aktion: was hast du konkret gemacht",
          "Ergebnis: was kam raus – und was hast du gelernt",
        ],
        example:
          "„Beim Schulprojekt ist einer ausgefallen. Ich hab seine Teile übernommen und den Plan neu gemacht – wir waren pünktlich fertig.“",
      },
      {
        title: "Eigene Fragen stellen",
        when: "Wenn am Ende kommt: Haben Sie noch Fragen?",
        steps: ["Frag nach dem Alltag", "Frag nach dem Team", "Frag, wie es weitergeht"],
        example: "„Wie schaut ein typischer Tag bei euch aus – und wie geht's nach dem Gespräch weiter?“",
      },
    ],
  },
];
