// Deutsch: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System-Prompts und Few-Shot-Beispiele",
    "summary": "Bring einen E-Mail-Klassifikator von 71% auf 93% Accuracy, ohne irgendetwas zu trainieren.",
    "nodes": {
      "email": {
        "label": "Kunden-E-Mail",
        "sub": "„Container MSKU 448 hängt beim Zoll in Rotterdam fest“"
      },
      "sys": {
        "label": "System-Prompt",
        "sub": "Rolle · 6 Queues mit Definitionen · Regeln · nur JSON"
      },
      "shots": {
        "label": "Few-Shot-Beispiele",
        "sub": "5 Paare E-Mail → Label"
      },
      "msg": {
        "label": "User-Nachricht",
        "sub": "die neue E-Mail"
      },
      "llm": {
        "label": "LLM",
        "sub": "jedes Mal dasselbe Modell"
      },
      "out": {
        "label": "Ausgabe",
        "sub": "ein Label fürs Routing"
      },
      "eval": {
        "label": "Eval-Set",
        "sub": "200 von Hand gelabelte E-Mails"
      }
    },
    "edges": {
      "e-m": "einfügen",
      "l-o": "Antwort",
      "o-e": "bewerten"
    },
    "groups": {
      "prompt": "Was das Modell sieht"
    },
    "steps": [
      {
        "title": "Die Aufgabe: 1.800 E-Mails am Tag routen",
        "text": [
          "Ein Spediteur bekommt 1.800 Kunden-E-Mails am Tag. Heute lesen zwei Leute jede davon und legen sie in eine von sechs Queues: Verspätung, Schaden, Abrechnung, Zoll, Buchung oder Sonstiges.",
          "Sie bitten dich um ein LLM, das die Sortierung übernimmt. Bevor jemand über Fine-Tuning spricht, probiert der FDE zuerst den günstigsten Hebel: den Prompt."
        ],
        "takeaway": "Prompting ist in den meisten Projekten der schnellste, günstigste erste Erfolg.",
        "metrics": [
          {
            "label": "E-Mails / Tag",
            "value": "1.800"
          },
          {
            "label": "Queues",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-Shot: einfach fragen",
        "text": [
          "Der erste Versuch, <b>Zero-Shot</b>, schickt nur die E-Mail plus „Welche Queue ist das?“. Das Modell versteht die E-Mail, aber die Antworten schwanken: mal ein Label, mal ein Absatz, mal ein Queue-Name, den es nicht gibt.",
          "Bei 200 E-Mails, die das Team von Hand gelabelt hat, liegt es zu 71% richtig, und dein Parser scheitert an 9% der Antworten."
        ],
        "subs": {
          "out": "„Das scheint um eine Verspätung zu gehen, aber...“"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "71%"
          },
          {
            "label": "Nicht parsebar",
            "value": "9%"
          }
        ],
        "flows": [
          "E-Mail",
          "Nachricht",
          "?"
        ]
      },
      {
        "title": "Einen System-Prompt hinzufügen",
        "text": [
          "Der <b>System-Prompt</b> ist die feste Anweisung, die vor jeder Nachricht gesendet wird. Hier sagt er: Du bist ein Triage-Assistent für einen Spediteur; das sind die sechs Queues und was jede bedeutet; wenn zwei passen, wähle die, die zuerst eine Aktion braucht; antworte mit <code>{\"queue\": ..., \"shipment_id\": ...}</code> und sonst nichts.",
          "Gleiches Modell, gleiche E-Mails: Die Accuracy springt auf 84% und jede Antwort ist parsebar."
        ],
        "subs": {
          "out": "{\"queue\": \"delay\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "84%"
          },
          {
            "label": "Nicht parsebar",
            "value": "0%"
          }
        ],
        "flows": [
          "Regeln",
          "Nachricht",
          "JSON"
        ]
      },
      {
        "title": "Zeigen statt erklären: Few-Shot-Beispiele",
        "text": [
          "Die restlichen Fehler sind Grenzfälle: Ein Zollstopp, der eine Verspätung verursacht, gehört in <em>Zoll</em>, weil der Zoll das ist, was ihn auflöst. Regeln in Prosa übersehen das; Beispiele bringen es bei.",
          "Du fügst fünf echte E-Mails mit ihren korrekten Labels in den Prompt ein. Das Modell übernimmt das Muster sofort daraus. Das ist <b>In-Context Learning</b>: Keine Gewichte ändern sich."
        ],
        "subs": {
          "out": "{\"queue\": \"customs\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "93%"
          },
          {
            "label": "Prompt-Größe",
            "value": "1.900 Tokens"
          }
        ],
        "flows": [
          "5 Bsp.",
          "Regeln",
          "Nachricht",
          "JSON"
        ]
      },
      {
        "title": "Wähle Beispiele wie Testfälle",
        "text": [
          "Welche Beispiele du wählst, zählt mehr als wie viele. Nimm sie aus den <b>Fällen, die das Modell falsch hatte</b>, deck jede Queue ab und formatiere sie genau wie echte Eingaben.",
          "Wenn vier von fünf Beispielen „Verspätung“ lauten, neigt das Modell zu „Verspätung“. Jenseits von 5 bis 10 guten Beispielen bringt jedes weitere vor allem Tokens und Kosten."
        ],
        "takeaway": "Gute Beispiele sind die schweren Fälle, eines pro verwirrender Grenze.",
        "subs": {
          "shots": "Zollbedingte Verspätung → Zoll · beschädigt und verspätet → Schaden · Rechnungsstreit → Abrechnung · ..."
        },
        "callout": "Ausgewogen, schwierig und formatiert wie das Original"
      },
      {
        "title": "Jede Prompt-Änderung wird bewertet",
        "text": [
          "Die 200 gelabelten E-Mails sind jetzt dein <b>Eval-Set</b>. Jede Prompt-Änderung ist eine versionierte Änderung, die du dagegen erneut laufen lässt, und so wird aus „fühlt sich besser an“ ein „84% → 93%“.",
          "Diese Zahl zeigst du dem Kunden, und sie sagt dir, ob du noch Fine-Tuning brauchst. Hier nicht."
        ],
        "takeaway": "Behandle Prompts wie Code: versioniert, auf einem festen Set getestet, per Zahl verglichen.",
        "metrics": [
          {
            "label": "Zero-Shot",
            "value": "71%"
          },
          {
            "label": "+ System-Prompt",
            "value": "84%"
          },
          {
            "label": "+ 5 Beispiele",
            "value": "93%"
          }
        ],
        "flows": [
          "200"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Klassifikator schickt E-Mails vom Typ „Zollstopp hat Verspätung verursacht“ immer wieder in die Verspätungs-Queue. Was ist die günstigste Lösung, die du zuerst probierst?",
        "options": [
          "Das Modell auf 5.000 gelabelten E-Mails fine-tunen",
          "Ein paar gelabelte Beispiele genau dieses Falls in den Prompt aufnehmen",
          "Auf ein größeres Modell wechseln",
          "Die Temperature auf 0 senken"
        ],
        "why": "Few-Shot-Beispiele des verwirrenden Falls bringen die Grenze im Kontext bei, in Minuten, ganz ohne Trainingslauf."
      },
      {
        "q": "Was ändert sich im Modell, wenn du Few-Shot-Beispiele hinzufügst?",
        "options": [
          "Seine Gewichte werden für diesen Kunden aktualisiert",
          "Nichts: Die Beispiele leben nur im Kontext jeder Anfrage",
          "Es speichert die Beispiele im Langzeitgedächtnis",
          "Es trainiert über Nacht darauf neu"
        ],
        "why": "In-Context Learning nutzt die Beispiele als Teil der Eingabe. Nimm sie aus dem Prompt, und das Verhalten verschwindet."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-Thought und Prompt Chaining",
    "summary": "Mach eine Deckungsentscheidung bei einer Versicherung zuverlässig, indem das Modell nachdenkt, abstimmt und in kleinen geprüften Schritten arbeitet.",
    "nodes": {
      "claim": {
        "label": "Schadensakte",
        "sub": "Wasserschaden, 14 Seiten"
      },
      "llm1": {
        "label": "LLM",
        "sub": "„Ist das gedeckt? ja / nein“"
      },
      "vote": {
        "label": "Mehrheitsvotum",
        "sub": "über 5 Samples"
      },
      "out": {
        "label": "Entscheidung",
        "sub": "gedeckt / nicht gedeckt"
      },
      "ex": {
        "label": "1 · Fakten extrahieren",
        "sub": "Datum, Ursache, Policen-Nr."
      },
      "gate": {
        "label": "Prüfung im Code",
        "sub": "Felder da? Police aktiv?"
      },
      "cov": {
        "label": "2 · Deckungsprüfung",
        "sub": "Fakten + 3 Policenklauseln"
      },
      "letter": {
        "label": "3 · Brief entwerfen",
        "sub": "Entscheidung + zitierte Klausel"
      },
      "adj": {
        "label": "Sachbearbeiter",
        "sub": "kümmert sich um Sonderfälle"
      }
    },
    "edges": {
      "c-l": "ganze Akte",
      "l-o": "Antwort",
      "l-v": "5 Läufe",
      "v-o": "4 von 5",
      "c-ex": "Akte",
      "le-o": "Entscheidung + Brief",
      "g-a": "fehlende Daten"
    },
    "steps": [
      {
        "title": "Ein Prompt, eine wackelige Antwort",
        "text": [
          "Die Sachbearbeiter eines Versicherers prüfen 340 Wasserschäden pro Woche. Der erste Prototyp schickt die ganze Schadensakte an das Modell und fragt: „Ist das gedeckt? Antworte mit ja oder nein.“",
          "Bei 150 alten Fällen mit bekanntem Ausgang stimmt es in 78% der Fälle mit den Sachbearbeitern überein, und niemand kann sehen, <em>warum</em> es sagt, was es sagt."
        ],
        "metrics": [
          {
            "label": "Übereinstimmung",
            "value": "78%"
          },
          {
            "label": "Aufrufe pro Fall",
            "value": "1"
          }
        ],
        "flows": [
          "Akte",
          "ja"
        ]
      },
      {
        "title": "Chain-of-Thought: erst nachdenken, dann antworten",
        "text": [
          "Ändere die Anweisung: Liste zuerst die Fakten auf (Datum, Ursache, wie lange das Leck lief), zitiere dann die zutreffende Policenklausel und gib dann die Entscheidung.",
          "Wenn das Modell die Schritte ausschreibt (<b>Chain-of-Thought</b>), kann es auf seinen eigenen Zwischenergebnissen aufbauen, statt direkt zu einem Urteil zu springen. Die Übereinstimmung steigt auf 86%, und der Sachbearbeiter kann jetzt die Begründung lesen und erkennen, wo sie falschlag."
        ],
        "subs": {
          "llm1": "Fakten → Klausel → Entscheidung"
        },
        "metrics": [
          {
            "label": "Übereinstimmung",
            "value": "86%"
          }
        ],
        "flows": [
          "Akte",
          "Gründe + nein"
        ],
        "callout": "Leck lief ~3 Wochen. Klausel 7.3 schließt allmähliches Sickern aus. → Nicht gedeckt."
      },
      {
        "title": "Self-Consistency: fünfmal fragen, Mehrheit nehmen",
        "text": [
          "Bei Grenzfällen nutzt du <b>Self-Consistency</b>: Du lässt denselben Reasoning-Prompt fünfmal mit etwas Zufall laufen (Temperature 0,7) und behältst die häufigste Entscheidung. Ein einzelner unglücklicher Denkweg wird überstimmt.",
          "Das kostet pro Fall fünfmal so viel, also nutze es dort, wo eine falsche Antwort teuer ist, nicht überall."
        ],
        "takeaway": "Self-Consistency kauft Genauigkeit mit Geld: Setz sie bei den Entscheidungen ein, die zählen.",
        "metrics": [
          {
            "label": "Übereinstimmung",
            "value": "89%"
          },
          {
            "label": "Kosten pro Fall",
            "value": "5×"
          }
        ],
        "flows": [
          "nein",
          "nein",
          "ja",
          "nein",
          "nein",
          "nein"
        ]
      },
      {
        "title": "Prompt Chaining: den Job aufteilen",
        "text": [
          "Der große Prompt erledigt immer noch drei Jobs auf einmal: 14 Seiten lesen, die Deckung beurteilen, einen Brief an den Kunden schreiben. Wenn er scheitert, erkennst du nicht, welcher Teil kaputt ist.",
          "Also teilst du ihn in eine <b>Kette</b> aus drei kleinen Aufrufen auf. Jeder hat einen engen Prompt und eine strukturierte Ausgabe, die zur Eingabe des nächsten wird."
        ],
        "metrics": [
          {
            "label": "Aufrufe pro Fall",
            "value": "3"
          }
        ],
        "flows": [
          "Akte",
          "Fakten",
          "ok",
          "n. gedeckt",
          "Brief"
        ]
      },
      {
        "title": "Normaler Code zwischen den Gliedern",
        "text": [
          "Zwischen den Schritten kannst du <b>gewöhnlichen Code</b> ausführen. Prüf nach der Extraktion, ob Schadensdatum und Policennummer vorhanden sind und ob die Police an dem Tag aktiv war.",
          "Schlägt eine Prüfung fehl, geht der Fall an einen Sachbearbeiter, statt mit schlechten Eingaben beim Deckungsschritt zu landen. Das ist der größte praktische Gewinn von Chaining: Fehler stoppen dort, wo sie entstehen."
        ],
        "metrics": [
          {
            "label": "An Menschen",
            "value": "6%"
          }
        ],
        "flows": [
          "Fakten",
          "kein Datum"
        ]
      },
      {
        "title": "Jedes Glied lässt sich einzeln testen",
        "text": [
          "Jetzt kannst du jeden Schritt separat messen: Die Extraktion ist zu 98% korrekt, die Deckungsprüfung zu 95%, und der Brief zitiert immer die Klausel, auf der die Entscheidung beruht. Die Gesamtübereinstimmung erreicht 94%.",
          "Es gibt aufwendigere Methoden wie <b>Tree of Thoughts</b>, das mehrere Denkzweige erkundet und die schwachen abschneidet. Sie helfen bei Planungsrätseln, aber eine klare Kette mit Prüfungen deckt die meisten Kunden-Workflows ab."
        ],
        "takeaway": "Kleine Prompts mit Prüfungen dazwischen schlagen einen cleveren Prompt, der alles macht.",
        "metrics": [
          {
            "label": "Übereinstimmung",
            "value": "94%"
          },
          {
            "label": "Latenz",
            "value": "6,5 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Deine verkettete Pipeline liefert eine falsche Entscheidung. Warum ist das leichter zu debuggen als mit einem großen Prompt?",
        "options": [
          "Ketten nutzen immer ein stärkeres Modell",
          "Du kannst die Ausgabe jedes Glieds ansehen und erkennen, welcher Schritt falschlief",
          "Ketten machen bei der Extraktion nie Fehler",
          "Ketten laufen schneller, also kannst du öfter wiederholen"
        ],
        "why": "Jedes Glied hat seine eigene Ein- und Ausgabe, also findest du den kaputten Schritt und kannst ihn einzeln beheben oder testen."
      },
      {
        "q": "Wann lohnt sich Self-Consistency (mehrfach sampeln, Mehrheitsvotum)?",
        "options": [
          "Bei jeder Anfrage, immer",
          "Bei folgenreichen Entscheidungen, bei denen 5× Kosten akzeptabel sind",
          "Nur wenn die Temperature 0 ist",
          "Nur bei kreativen Schreibaufgaben"
        ],
        "why": "Abstimmen über mehrere Denkwege erhöht die Genauigkeit, vervielfacht aber Kosten und Latenz; es lohnt sich, wenn Fehler teuer sind. Bei Temperature 0 wären alle Samples gleich."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context Engineering: Compaction und Prompt Caching",
    "summary": "Halte eine lange Support-Sitzung präzise und günstig, indem du auswählst, was das Kontextfenster füllt.",
    "nodes": {
      "user": {
        "label": "Support-Agent",
        "sub": "Telekom, 2-h-Schicht"
      },
      "sys": {
        "label": "System-Prompt + Tools",
        "sub": "6k Tokens · jede Runde gleich"
      },
      "docs": {
        "label": "Abgerufene Docs + Tool-Ergebnisse",
        "sub": "12k Tokens"
      },
      "hist": {
        "label": "Gesprächsverlauf",
        "sub": "Runde 3 · 8k Tokens"
      },
      "q": {
        "label": "Neue Frage",
        "sub": "„Warum ist diese Rechnung 40 € höher?“"
      },
      "llm": {
        "label": "LLM",
        "sub": "liest das ganze Fenster"
      },
      "cache": {
        "label": "Prompt-Cache",
        "sub": "Schlüssel: der Präfix"
      },
      "summ": {
        "label": "Zusammenfasser",
        "sub": "kleines, günstiges Modell"
      }
    },
    "edges": {
      "u-q": "fragt",
      "h-s": "alte Runden",
      "s-h": "3k-Resümee",
      "s-c": "gleicher Präfix?"
    },
    "groups": {
      "win": "Kontextfenster · 200k Tokens"
    },
    "steps": [
      {
        "title": "Das Fenster ist alles, was das Modell weiß",
        "text": [
          "Ein Telekomanbieter gibt seinen Support-Mitarbeitern einen Copiloten, der eine ganze Schicht lang offen bleibt. In jeder Runde sieht das Modell nur, was in seinem Kontextfenster steht: Anweisungen, Tool-Definitionen, abgerufene Docs, das bisherige Gespräch und die neue Frage.",
          "<b>Context Engineering</b> heißt, in jeder Runde zu entscheiden, was in dieses Fenster kommt und was draußen bleibt."
        ],
        "takeaway": "Die Qualität des Modells ist durch die Qualität des Kontexts begrenzt, den du ihm gibst.",
        "metrics": [
          {
            "label": "Fenster belegt",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "F",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Zwei Stunden später ist das Fenster voll",
        "text": [
          "Bei Runde 60 umfasst allein der Verlauf 150k Tokens: alte Kundenkonten, eingefügte Logs, abgebrochene Stränge. Jede Runde kostet jetzt mehr und ist langsamer, und die Antworten verwechseln den aktuellen Kunden mit einem von vor einer Stunde.",
          "Modelle achten außerdem weniger auf Details, die in der Mitte eines sehr langen Kontexts vergraben sind. <b>Mehr Kontext ist nicht besserer Kontext.</b>"
        ],
        "subs": {
          "hist": "Runde 60 · 150k Tokens · 7 Kunden vermischt"
        },
        "metrics": [
          {
            "label": "Fenster belegt",
            "value": "170k / 200k"
          },
          {
            "label": "Kosten pro Runde",
            "value": "0,52 $"
          },
          {
            "label": "Latenz",
            "value": "9 s"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Compaction: alte Runden zusammenfassen",
        "text": [
          "Wenn der Verlauf eine Schwelle überschreitet (sagen wir 60k Tokens) greift die <b>Compaction</b>: Ein günstigeres Modell schreibt die Runden 1–50 in eine kurze Zusammenfassung um: welcher Kunde, was gefunden wurde, was versprochen wurde. Die letzten 10 Runden bleiben wortwörtlich erhalten.",
          "Das Fenster fällt zurück auf etwa 30k Tokens, und der aktuelle Kunde steht wieder im Mittelpunkt."
        ],
        "takeaway": "Compaction behält Entscheidungen und Fakten und wirft das Rauschen drumherum weg.",
        "subs": {
          "hist": "Zusammenfassung 3k + letzte 10 Runden 9k"
        },
        "metrics": [
          {
            "label": "Fenster belegt",
            "value": "30k / 200k"
          },
          {
            "label": "Kosten pro Runde",
            "value": "0,09 $"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Auswählen statt abkippen",
        "text": [
          "Dieselbe Disziplin gilt für alles andere im Fenster. Die Billing-API liefert 40k Tokens JSON pro Konto; der Copilot braucht davon sechs Felder. <b>Kürze Tool-Ergebnisse</b>, bevor sie in den Kontext gelangen.",
          "Hol die 3 relevantesten Docs, nicht 20. Jedes Token, das du hinzufügst, konkurriert um die Aufmerksamkeit des Modells."
        ],
        "subs": {
          "docs": "3 Docs + 6 Billing-Felder · 4k Tokens"
        },
        "metrics": [
          {
            "label": "Fenster belegt",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt Caching: den stabilen Präfix wiederverwenden",
        "text": [
          "Die ersten 6k Tokens sind in jeder Runde identisch. Mit <b>Prompt Caching</b> hält der Anbieter den verarbeiteten Präfix ein paar Minuten vor, und spätere Anfragen, die mit exakt denselben Tokens beginnen, verwenden ihn wieder.",
          "Gecachte Input-Tokens werden zu einem Bruchteil des normalen Preises abgerechnet, und die Zeit bis zum ersten Token sinkt, weil dieser Teil nicht erneut verarbeitet wird."
        ],
        "subs": {
          "sys": "6k Tokens · nach Runde 1 gecacht"
        },
        "metrics": [
          {
            "label": "Cache-Trefferquote",
            "value": "92%"
          },
          {
            "label": "Zeit bis 1. Token",
            "value": "1,9 s → 0,7 s"
          }
        ],
        "flows": [
          "Treffer"
        ]
      },
      {
        "title": "Ordne das Fenster von stabil nach veränderlich",
        "text": [
          "Der Cache trifft nur bei einem <b>exakten Präfix</b>. Wenn du den heutigen Zeitstempel oder den Namen des Kunden ganz oben in den System-Prompt setzt, sieht jede Anfrage neu aus und die Trefferquote fällt auf null.",
          "Also ordnet der FDE den Kontext bewusst: feste Anweisungen und Tools zuerst, dann die Teile, die sich von Runde zu Runde ändern, und die neue Frage zuletzt."
        ],
        "takeaway": "Stabiles zuerst, Veränderliches zuletzt: Das hilft dem Caching und hält Prompts lesbar.",
        "metrics": [
          {
            "label": "Kosten pro Runde",
            "value": "0,03 $"
          }
        ],
        "callout": "„Heute ist der 13. Dez., 14:02“ ganz oben → 0% Cache-Treffer"
      }
    ],
    "quiz": [
      {
        "q": "Ein Team setzt die aktuelle Uhrzeit als erste Zeile in den System-Prompt, und die Trefferquote des Prompt-Caches fällt fast auf null. Warum?",
        "options": [
          "Zeitstempel sind in Prompts nicht erlaubt",
          "Der Cache trifft nur bei identischem Präfix, und die erste Zeile ändert sich jetzt bei jeder Anfrage",
          "Das Modell wird durch Daten verwirrt",
          "Caching funktioniert nur mit kurzen Prompts"
        ],
        "why": "Prompt Caching verwendet Arbeit für einen exakt passenden Präfix wieder. Alles, was sich pro Anfrage ändert, gehört hinter den stabilen Teil."
      },
      {
        "q": "Was gibt Context Compaction dafür auf?",
        "options": [
          "Nichts; sie ist verlustfrei",
          "Wortgenaue Details älterer Runden, im Tausch gegen ein kleineres, fokussierteres Fenster",
          "Den System-Prompt",
          "Die Fähigkeit, Tools aufzurufen"
        ],
        "why": "Eine Zusammenfassung behält die wichtigen Fakten und Entscheidungen, verliert aber den genauen Wortlaut. Deshalb bleiben die letzten Runden wörtlich erhalten."
      }
    ]
  }
});
