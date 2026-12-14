// Deutsch: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Kaskade vs. Speech-to-Speech, gemessen an einem Latenzbudget",
    "summary": "Bau einen Voice-Agenten aus ASR, LLM und TTS, addiere die Millisekunden und vergleiche ihn mit einem einzigen Speech-to-Speech-Modell.",
    "nodes": {
      "caller": { "label": "Patient am Telefon", "sub": "„Kann ich meine Reinigung auf Freitag legen?“" },
      "asr": { "label": "ASR", "sub": "Sprache → Text, Streaming", "tag": "Sprache zu Text" },
      "llm": { "label": "LLM", "sub": "entscheidet, nutzt den Kalender" },
      "tts": { "label": "TTS", "sub": "Text → Sprache, Streaming", "tag": "Text zu Sprache" },
      "s2s": { "label": "Modell Speech-to-Speech", "sub": "Audio rein, Audio raus" }
    },
    "edges": {
      "c-a": "Audio",
      "a-l": "Text",
      "l-t": "Text",
      "t-c": "Audio zurück",
      "c-s": "Audio",
      "s-c": "Audio"
    },
    "steps": [
      {
        "title": "Ein Telefonat hat eine Uhr",
        "text": [
          "Eine Kette von 60 Zahnarztpraxen bekommt 9.000 Anrufe pro Woche, um Termine zu buchen und zu verschieben. Sie will, dass ein KI-Agent sie annimmt.",
          "Im Gespräch antworten Menschen innerhalb von etwa einer halben Sekunde. Nach rund 1,2 Sekunden Stille fangen Anrufer an, „Hallo?“ zu sagen. Also setzt der FDE ein Ziel: erster Ton zurück innerhalb von <b>800 ms</b>, nachdem der Anrufer fertig ist."
        ],
        "metrics": [
          { "label": "Anrufe / Woche", "value": "9.000" },
          { "label": "Ziel", "value": "≤ 800 ms" }
        ]
      },
      {
        "title": "Kaskade, Teil 1: Sprache zu Text",
        "text": [
          "Das klassische Design ist eine <b>Kaskade</b> aus drei Modellen. Zuerst wandelt Streaming-ASR das Audio in Text um, während der Patient noch spricht, und aktualisiert seine Vermutung etwa alle 100 ms.",
          "Wenn der Patient aufhört, wartet das System etwa 300 ms Stille ab, um sicher zu sein, dass der Turn vorbei ist (Endpointing), dann finalisiert die ASR den Text."
        ],
        "metrics": [
          { "label": "Endpointing", "value": "300 ms" },
          { "label": "ASR final", "value": "100 ms" }
        ],
        "flows": ["Audio"]
      },
      {
        "title": "Kaskade, Teil 2: Das LLM entscheidet",
        "text": [
          "Das Transkript geht mit dem bisherigen Gespräch an das LLM. Es entscheidet, was zu tun ist, fragt bei Bedarf den Kalender der Praxis ab und beginnt, eine Antwort zu schreiben.",
          "Für das Budget zählen nur die <em>ersten</em> Tokens, denn alles danach wird gestreamt. Die Time to First Token liegt hier bei etwa 350 ms."
        ],
        "metrics": [
          { "label": "Endpointing", "value": "300 ms" },
          { "label": "ASR final", "value": "100 ms" },
          { "label": "LLM 1. Token", "value": "350 ms" }
        ],
        "flows": ["Text"]
      },
      {
        "title": "Kaskade, Teil 3: sprechen, dann zusammenrechnen",
        "text": [
          "Streaming-TTS macht aus den ersten Wörtern in etwa 150 ms Audio, und das Netzwerk fügt etwa 100 ms hinzu. WebRTC (gebaut für Echtzeit-Audio) hält das bei schlechter Verbindung niedriger, als es ein einfacher WebSocket schaffen würde.",
          "Summe: etwa 1.000 ms. Über dem Budget, aber jede Stufe ist sichtbar und lässt sich einzeln tunen."
        ],
        "metrics": [
          { "label": "Endpoint + ASR", "value": "400 ms" },
          { "label": "LLM", "value": "350 ms" },
          { "label": "TTS + Netz", "value": "250 ms" },
          { "label": "Gesamt", "value": "≈ 1.000 ms" }
        ],
        "flows": ["Text", "Audio"],
        "callout": "Erster Ton nach ≈ 1,0 s"
      },
      {
        "title": "Die Alternative: ein Speech-to-Speech-Modell",
        "text": [
          "Ein Speech-to-Speech-Modell hört Audio und antwortet direkt in Audio. Keine Übergaben zwischen Modellen, also können Antworten nach 400–600 ms beginnen, und es hört den Tonfall: Ein besorgter Patient klingt besorgt.",
          "Der Haken: Es gibt keinen Text in der Mitte, den man prüfen oder loggen kann, exakte Formulierungen und Tool-Aufrufe sind schwerer zu kontrollieren, und es gibt weniger Modelle zur Auswahl, zu einem höheren Preis pro Minute."
        ],
        "metrics": [
          { "label": "Erster Ton", "value": "≈ 500 ms" },
          { "label": "Kontrolle + Audit", "value": "schwerer" }
        ],
        "flows": ["Audio", "Audio"]
      },
      {
        "title": "Nach dem Use Case wählen",
        "text": [
          "Diese Praxiskette braucht zuverlässige Kalenderaktionen, exakte Formulierungen bei Regeln und Transkripte für die Compliance-Prüfung. Der FDE wählt die <b>Kaskade</b> und plant, die fehlenden 200 ms mit Streaming-Tricks zurückzuholen (zwei Lektionen weiter).",
          "Für offene, emotionale Gespräche mit wenigen Tools kann Speech-to-Speech die bessere Wahl sein."
        ],
        "takeaway": "Kaskade = Kontrolle und Sichtbarkeit; Speech-to-Speech = Tempo und natürlicher Ton. Budgetiere in beiden Fällen jede Millisekunde.",
        "flows": ["Audio", "Text", "Text", "Audio"]
      }
    ],
    "quiz": [
      {
        "q": "Welche LLM-Kennzahl geht in einer Streaming-Kaskade ins Latenzbudget der Stimme ein?",
        "options": [
          "Die Gesamtzeit, um die ganze Antwort zu erzeugen",
          "Die Zeit bis zum ersten Token",
          "Tokens pro Sekunde, gemittelt über einen Tag",
          "Die Modellgröße in Parametern"
        ],
        "why": "Die Antwort wird in die TTS gestreamt, also hört der Anrufer Audio, sobald die ersten Tokens ankommen. Der Rest überlappt mit dem Sprechen."
      },
      {
        "q": "Warum könnte ein regulierter Kunde eine Kaskade gegenüber Speech-to-Speech bevorzugen?",
        "options": [
          "Sie ist immer schneller",
          "Sie erzeugt auf jeder Stufe Text, der geprüft, geloggt und kontrolliert werden kann",
          "Sie braucht keine ASR",
          "Sie geht besser mit Emotionen um"
        ],
        "why": "Der Text in der Mitte liefert einen Audit-Trail und einen Ort, an dem Regeln und exakte Formulierungen greifen. Tempo und Tonfall sprechen für Speech-to-Speech."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Turn-Taking: Endpointing, Barge-in, Backchannels",
    "summary": "Entscheide, wann der Anrufer fertig ist, stopp in dem Moment, in dem er unterbricht, und ignorier das „mhm“.",
    "nodes": {
      "caller": { "label": "Anrufer", "sub": "„Meine Kundennummer ist 4471…“" },
      "vad": { "label": "Sprachdetektor (VAD)", "sub": "Sprache oder Stille?" },
      "turn": { "label": "Turn-Detektor", "sub": "ist der Gedanke fertig?" },
      "llm": { "label": "LLM", "sub": "schreibt die Antwort" },
      "tts": { "label": "TTS-Wiedergabe", "sub": "spricht mit dem Anrufer" },
      "mem": { "label": "Gedächtnis", "sub": "was wirklich gesagt wurde" }
    },
    "edges": {
      "c-v": "Audio",
      "v-l": "500 ms Stille = fertig",
      "t-l": "Turn vorbei",
      "l-tts": "Antwort",
      "tts-c": "Audio",
      "v-tts": "Stopp!",
      "tts-m": "gehörter Teil"
    },
    "steps": [
      {
        "title": "Zwei Menschen, eine Telefonleitung",
        "text": [
          "Die Abrechnungs-Hotline eines Energieversorgers nimmt 5.000 Anrufe am Tag an. Ein Telefonat ist <b>Vollduplex</b>: Beide Seiten können gleichzeitig sprechen. Ein Agent im Walkie-Talkie-Stil (Halbduplex), der beim Sprechen taub wird, wirkt roboterhaft.",
          "Der Agent muss also ständig zwei Fragen beantworten: Ist der Anrufer fertig? Und unterbricht er mich gerade?"
        ],
        "metrics": [
          { "label": "Anrufe / Tag", "value": "5.000" }
        ],
        "flows": ["Stimme", "Stimme"]
      },
      {
        "title": "Stille allein schneidet Leuten das Wort ab",
        "text": [
          "Die einfache Regel: Ein Voice Activity Detector wartet 500 ms Stille ab und erklärt dann den Turn für beendet. Das ist schnell, aber Menschen machen mitten im Gedanken Pausen.",
          "Der Anrufer sagt „Meine Kundennummer ist 4471…“ und schaut auf die Rechnung. Der Agent fällt ihm ins Wort: „Entschuldigung, die Nummer ist zu kurz.“ 14% der Anrufe haben so einen Abbruch."
        ],
        "metrics": [
          { "label": "Anrufe mit Abbruch", "value": "14%" }
        ],
        "flows": ["4471…", "fertig?"],
        "callout": "…9026 (zu spät, der Agent spricht schon)"
      },
      {
        "title": "Auf die Wörter hören, nicht nur auf die Stille",
        "text": [
          "Ein <b>Turn-Detektor</b>-Modell schaut sich die bisherigen Wörter an. „Meine Kundennummer ist 4471“ ist klar unvollständig, also wartet er bis zu 2 Sekunden. „Ja, das stimmt.“ ist vollständig, also antwortet der Agent schon nach 200 ms.",
          "Die Wartezeit kann sich auch an den Sprecher anpassen: Schnellsprecher bekommen kürzere Timeouts, langsame und nachdenkliche längere."
        ],
        "subs": { "caller": "„…4471… 9026.“" },
        "metrics": [
          { "label": "Anrufe mit Abbruch", "value": "14% → 2%" },
          { "label": "Pause bei klarem Ende", "value": "200 ms" }
        ],
        "flows": ["Pause", "fertig"]
      },
      {
        "title": "Barge-in: sofort aufhören zu sprechen",
        "text": [
          "Der Agent liest drei Zahlungsoptionen vor. Mitten in der ersten sagt der Anrufer „die mit Lastschrift“. Das ist ein <b>Barge-in</b>.",
          "Der Detektor hört Sprache, während der Agent spricht, und sendet Stopp: Die Wiedergabe hält in etwa 150 ms an, die unfertige Antwort des LLM wird abgebrochen, und Audio in der Warteschlange wird verworfen."
        ],
        "subs": {
          "caller": "„Die mit Lastschrift.“",
          "tts": "mitten im Satz gestoppt"
        },
        "metrics": [
          { "label": "Stoppzeit", "value": "≈ 150 ms" }
        ],
        "flows": ["Sprache", "Stopp"]
      },
      {
        "title": "Nicht jedes Geräusch ist eine Unterbrechung",
        "text": [
          "Ein Husten, ein Fernseher oder ein höfliches „mhm“ sollten den Agenten nicht stoppen. Diese kleinen „Ich höre zu“-Laute sind <b>Backchannels</b>.",
          "Verlange echte Wörter und mindestens etwa 300 ms Sprache, bevor du stoppst. Wenn der Agent doch gestoppt hat und der Anrufer dann nichts sagt, behandle es als falsche Unterbrechung und setz den Satz fort."
        ],
        "subs": {
          "caller": "„mhm“",
          "tts": "spricht weiter"
        },
        "flows": ["mhm"],
        "callout": "kurz + keine echten Wörter → ignorieren"
      },
      {
        "title": "Nur behalten, was der Anrufer gehört hat",
        "text": [
          "Nach dem Barge-in hatte das LLM alle drei Optionen geschrieben, aber der Anrufer hat nur die Hälfte der ersten gehört. Wenn das Gedächtnis den vollen Text behält, sagt der Agent später „wie erwähnt, Option drei…“, die der Anrufer nie gehört hat.",
          "Die Wiedergabe-Komponente meldet genau, wo sie gestoppt hat, und das Gedächtnis wird dort abgeschnitten."
        ],
        "takeaway": "Gutes Turn-Taking = auf fertige Gedanken warten, bei echten Unterbrechungen sofort stoppen, den Rest ignorieren.",
        "subs": { "mem": "auf den gehörten Teil gekürzt" },
        "flows": ["kürzen"]
      }
    ],
    "quiz": [
      {
        "q": "Anrufern wird beim Vorlesen langer Nummern immer wieder das Wort abgeschnitten. Was ist der beste Fix?",
        "options": [
          "Den Stille-Timeout auf 200 ms verkürzen",
          "Einen Turn-Detektor nutzen, der erkennt, dass der Satz unfertig ist, und länger wartet",
          "Barge-in deaktivieren",
          "Ein schnelleres LLM verwenden"
        ],
        "why": "Stille allein kann eine Pause nicht von einem Ende unterscheiden. Der Blick auf die Wörter lässt den Agenten nur dann länger warten, wenn der Gedanke unvollständig ist."
      },
      {
        "q": "Während der Agent spricht, sagt der Anrufer „mhm“. Was sollte passieren?",
        "options": [
          "Sofort stoppen und fragen, was er meinte",
          "Weitersprechen: Das ist ein Backchannel, keine Unterbrechung",
          "Den Anruf beenden",
          "Den Satz von vorn beginnen"
        ],
        "why": "Backchannels signalisieren „Ich höre zu“. Dafür anzuhalten, lässt den Agenten nervös wirken."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Latenz verstecken: Chunking, Streaming-TTS, Füllphrasen",
    "summary": "Lass den Agenten schnell klingen, indem er früh zu sprechen beginnt und nie tote Luft entsteht.",
    "nodes": {
      "caller": { "label": "Anrufer", "sub": "„Ist mein Rezept fertig?“" },
      "llm": { "label": "LLM", "sub": "schreibt die Antwort" },
      "chunk": { "label": "Satz-Chunker", "sub": "gibt jeden Satz weiter" },
      "tts": { "label": "TTS", "sub": "ganze Antwort auf einmal" },
      "api": { "label": "Apotheken-IT", "sub": "Rezept-Abfrage ≈ 2,5 s" },
      "filler": { "label": "Füll-Audio", "sub": "„Ich schau kurz nach…“" }
    },
    "edges": {
      "c-l": "Transkript",
      "l-t": "ganze Antwort",
      "l-ch": "Tokens",
      "ch-t": "Satz",
      "t-c": "Audio",
      "l-api": "check_refill()",
      "f-c": "spielt sofort"
    },
    "steps": [
      {
        "title": "Auf die ganze Antwort zu warten ist langsam",
        "text": [
          "Die Rezept-Hotline einer Apothekenkette. Die erste Version wartet auf die vollständige Antwort des LLM (1,6 s) und wandelt sie dann komplett in Sprache um (0,6 s). Der Anrufer hört 2,4 Sekunden lang nichts, nachdem er aufgehört hat zu sprechen.",
          "Anrufer beurteilen Tempo nach der <b>Zeit bis zum ersten Audio</b>, nicht danach, wann das letzte Wort endet."
        ],
        "metrics": [
          { "label": "Zeit bis 1. Audio", "value": "2,4 s" }
        ],
        "flows": ["ganzer Text", "Audio"]
      },
      {
        "title": "Den ersten Satz senden, sobald er existiert",
        "text": [
          "Ein <b>Satz-Chunker</b> sitzt zwischen LLM und TTS. Er sammelt Tokens und gibt jeden Satz weiter, sobald er endet, an einem Punkt oder Fragezeichen oder an einem Komma nach etwa einem Dutzend Wörtern.",
          "Er darf „Dr. Patel“ oder „$12.50“ nicht in der Mitte zerteilen. Der erste Satz ist nach etwa 350 ms fertig."
        ],
        "subs": { "tts": "ein Satz nach dem anderen" },
        "metrics": [
          { "label": "1. Satz fertig", "value": "350 ms" }
        ],
        "flows": ["Tokens", "Satz 1"]
      },
      {
        "title": "Streaming-TTS spricht, während sie synthetisiert",
        "text": [
          "Ein Streaming-TTS-Modell beginnt schon ab den ersten Wörtern des Satzes, Audio in kleinen Frames zu senden, statt erst den ganzen Satz zu rendern. Das Audio beginnt etwa 120 ms nach Ankunft des Texts.",
          "Jetzt beginnt die Antwort nach etwa einer halben Sekunde, während der Rest der Antwort noch geschrieben wird."
        ],
        "subs": {
          "tts": "streamt Audio-Frames",
          "caller": "hört die Antwort beginnen"
        },
        "metrics": [
          { "label": "Zeit bis 1. Audio", "value": "2,4 s → 0,55 s" }
        ],
        "flows": ["Text", "Audio"]
      },
      {
        "title": "Ein langsamer Tool-Aufruf bedeutet tote Luft",
        "text": [
          "„Ist mein Rezept fertig?“ braucht eine Abfrage im Apothekensystem, die etwa 2,5 Sekunden dauert. Das LLM kann erst antworten, wenn sie zurückkommt.",
          "Am Telefon klingen 2,5 Sekunden Stille wie ein abgebrochener Anruf. Anrufer sagen „Hallo?“, was dann den Turn-Detektor verwirrt."
        ],
        "subs": { "caller": "„…Hallo?“" },
        "metrics": [
          { "label": "Stille", "value": "2,5 s" }
        ],
        "flows": ["Abfrage", "Ergebnis"]
      },
      {
        "title": "Die Lücke mit einer natürlichen Phrase füllen",
        "text": [
          "Wenn ein Tool-Aufruf startet und voraussichtlich länger als etwa eine Sekunde dauert, spiel eine kurze, vorab aufgenommene Phrase ab: „Ich schau kurz für Sie nach.“ Das kostet keine LLM-Zeit und füllt die Wartezeit ehrlich.",
          "Wechsle zwischen ein paar Phrasen, damit es nicht nach Konserve klingt, und wenn die Abfrage länger dauert, ergänze eine Fortschrittszeile wie „Ich rufe das noch ab.“"
        ],
        "subs": { "caller": "hört „Ich schau kurz…“" },
        "metrics": [
          { "label": "Tote Luft", "value": "2,5 s → 0,3 s" }
        ],
        "flows": ["Füller", "Abfrage"]
      },
      {
        "title": "Anfangen zu denken, bevor der Anrufer fertig ist",
        "text": [
          "<b>Spekulative Generierung</b> startet das LLM auf dem Teiltranskript, während das Endpointing noch entscheidet, ob der Anrufer fertig ist. Spricht er weiter, wird der Entwurf verworfen.",
          "Das spart weitere 200 ms oder so, zum Preis einiger verschwendeter Tokens. Zusammen bringen diese Tricks die Kaskade unter das Ziel von 800 ms."
        ],
        "takeaway": "Du kannst das System nicht immer schneller machen, aber du kannst es immer früher sprechen lassen.",
        "metrics": [
          { "label": "Voice-to-Voice", "value": "≈ 750 ms" },
          { "label": "Extra-Tokens", "value": "+8%" }
        ],
        "flows": ["partiell", "Entwurf", "los"]
      }
    ],
    "quiz": [
      {
        "q": "Ein Voice-Agent liefert korrekte Antworten, aber Anrufer beschweren sich, dass er sich langsam anfühlt. Die vollständige Antwort braucht 3 Sekunden zum Erzeugen. Was hilft am meisten?",
        "options": [
          "Ein größeres Modell",
          "Die Antwort satzweise chunken und in eine Streaming-TTS streamen",
          "Die Audioqualität senken",
          "Auf die ganze Antwort warten, dann schneller sprechen"
        ],
        "why": "Gefühltes Tempo ist die Zeit bis zum ersten Audio. Den ersten Satz zu streamen lässt den Agenten nach etwa einer halben Sekunde zu sprechen beginnen."
      },
      {
        "q": "Wann ist eine Füllphrase der richtige Schritt?",
        "options": [
          "Vor jeder Antwort",
          "Wenn ein Tool-Aufruf voraussichtlich länger als etwa eine Sekunde dauert",
          "Nur wenn der Anrufer wütend ist",
          "Statt die Frage zu beantworten"
        ],
        "why": "Füllphrasen verstecken echte Wartezeiten. Bei jedem Turn eingesetzt, klingen sie roboterhaft und fügen Verzögerung hinzu."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Von der Telefonleitung in Produktion: SIP, Übergabe, Evals",
    "summary": "Verbinde den Agenten mit echten Telefonaten, übergib mit Kontext an einen Menschen und miss ihn in Produktion.",
    "nodes": {
      "caller": { "label": "Fahrer nach Unfall", "sub": "ruft die Schadenhotline an" },
      "carrier": { "label": "Netzbetreiber", "sub": "SIP-Trunk" },
      "media": { "label": "Media-Gateway", "sub": "Telefon-Audio ↔ Agent-Stream" },
      "agent": { "label": "Voice-Agent", "sub": "ASR · LLM · TTS + Tools" },
      "human": { "label": "Regulierer", "sub": "bekommt Anruf + Zusammenf." },
      "sim": { "label": "Simulierte Anrufer", "sub": "500 Test-Personas" },
      "evals": { "label": "Evals + Metriken", "sub": "jeder Anruf bewertet" },
      "trace": { "label": "Anruf-Trace", "sub": "Audio + Text + Timings" }
    },
    "edges": {
      "c-ca": "Anruf",
      "ca-m": "SIP + RTP",
      "m-a": "Audio",
      "a-h": "Warm Transfer",
      "s-ca": "Testanrufe",
      "a-e": "Transkripte",
      "e-t": "Drill-down"
    },
    "steps": [
      {
        "title": "Wie ein Anruf deinen Agenten erreicht",
        "text": [
          "Ein Kfz-Versicherer will einen Agenten an seiner Schadenhotline: 4.000 Anrufe am Tag, viele vom Straßenrand. Der Anruf läuft vom Telefonnetz zu einem Carrier, der ihn über <b>SIP</b> an dein System weiterleitet.",
          "SIP ist die Signalisierung: wer anruft, welches Audioformat genutzt wird, Auflegen. Das Audio selbst fließt separat als <b>RTP</b>-Pakete, die jeweils 20 ms Ton tragen."
        ],
        "metrics": [
          { "label": "Anrufe / Tag", "value": "4.000" },
          { "label": "Telefon-Audio", "value": "8 kHz" }
        ],
        "flows": ["Klingeln", "INVITE", "RTP"]
      },
      {
        "title": "Telefon-Audio zum Agenten überbrücken",
        "text": [
          "Das Media-Gateway wandelt das schmalbandige Telefon-Audio in den Stream um, den deine ASR erwartet, und TTS-Audio zurück in RTP. Es reicht auch Tastendrücke (DTMF) als saubere Events durch.",
          "Bei einer 12-stelligen Policennummer schlägt „bitte tippen Sie sie auf Ihrer Tastatur ein“ die Spracherkennung an einem windigen Straßenrand."
        ],
        "flows": ["Audio", "Audio"],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "An einen Menschen übergeben, mit Kontext",
        "text": [
          "Der Fahrer erwähnt, dass ein Beifahrer verletzt ist. Laut Regelwerk gehen Verletzungen an einen Menschen. Der Agent ruft sein Transfer-Tool auf und macht einen <b>Warm Transfer</b>: Er holt den Schadenregulierer in die Leitung und schickt vorher eine Zusammenfassung auf dessen Bildschirm.",
          "Name, Police, Ort, Fahrzeuge, gemeldete Verletzung, was schon erfasst wurde. Der Fahrer muss die Geschichte nie wiederholen."
        ],
        "metrics": [
          { "label": "Transfers mit Zusammenf.", "value": "100%" }
        ],
        "flows": ["Anruf + Zus."],
        "callout": "Police 40-17… · I-95 Ausfahrt 12 · 1 Beifahrer verletzt"
      },
      {
        "title": "Vor dem Launch mit simulierten Anrufern testen",
        "text": [
          "Vor dem Go-live rufen 500 simulierte Anrufer über den echten Telefonweg an: ein wütender Fahrer, ein starker Akzent, Autobahnlärm, jemand, der die falsche Policennummer nennt.",
          "Ein LLM-Judge bewertet jedes Transkript gegen das erwartete Ergebnis. Der erste Lauf besteht zu 87%, und die Fehlschläge werden zur Fix-Liste."
        ],
        "metrics": [
          { "label": "Simul. Erfolgsquote", "value": "87%" }
        ],
        "flows": ["Anruf", "Note"]
      },
      {
        "title": "In Produktion messen, was zählt",
        "text": [
          "Live verfolgt das Team pro Tag ein paar Zahlen: Aufgabenabschluss (Schadenfall korrekt angelegt), Transferquote, Voice-to-Voice-Latenz bei p50 und p95, Unterbrechungen pro Anruf und Kosten pro Minute.",
          "p95 zählt mehr als der Durchschnitt: Beim langsamsten 1 von 20 Anrufen legen Anrufer auf."
        ],
        "metrics": [
          { "label": "Abschlussquote", "value": "91%" },
          { "label": "Transferquote", "value": "18%" },
          { "label": "Latenz p95", "value": "1,1 s" },
          { "label": "Kosten / Min.", "value": "0,09 $" }
        ],
        "flows": ["Anruf"]
      },
      {
        "title": "Einen schlechten Anruf anhand seines Traces debuggen",
        "text": [
          "Ein Schadenfall wurde für einen „Kia Nero“ angelegt. Der Trace dieses Anrufs zeigt Turn für Turn das Audio, was die ASR gehört hat, was das LLM gesehen und getan hat und wie lange jeder Schritt gedauert hat.",
          "Ursache: Die ASR kannte den Modellnamen nicht. Fix: Fahrzeugnamen im ASR-Vokabular boosten und Schlüsselfakten zurückbestätigen („ein Kia Niro von 2021, ist das richtig?“)."
        ],
        "takeaway": "Ein Voice-Agent ist eine Telefonanlage plus KI: Plane Telefonie, menschliche Übergabe und Evals vom ersten Tag an.",
        "flows": ["Anruf 7731"],
        "callout": "Turn 6 · ASR: „Kia Nero“ ✕"
      }
    ],
    "quiz": [
      {
        "q": "Was transportieren SIP und RTP jeweils bei einem Anruf an einen Voice-Agenten?",
        "options": [
          "SIP transportiert Audio, RTP das Transkript",
          "SIP baut den Anruf auf und beendet ihn; RTP transportiert die Audiopakete",
          "Beide transportieren Audio in verschiedenen Codecs",
          "SIP ist für Mobilfunk, RTP für Festnetz"
        ],
        "why": "SIP ist Signalisierung (wer, wie, auflegen). RTP trägt den eigentlichen Ton in kleinen, getakteten Paketen."
      },
      {
        "q": "Was macht einen Transfer an einen Menschen „warm“ statt „kalt“?",
        "options": [
          "Er geht schneller",
          "Der Mensch bekommt den Kontext (eine Zusammenfassung), bevor oder während der Anrufer dazukommt, sodass der Anrufer sich nicht wiederholen muss",
          "Der Agent bleibt für immer in der Leitung",
          "Der Anrufer wird zuerst in die Warteschleife gelegt"
        ],
        "why": "Der Wert eines Warm Transfers ist die Übergabe des Kontexts. Ein Cold Transfer verschiebt nur den Anruf."
      }
    ]
  }
});
