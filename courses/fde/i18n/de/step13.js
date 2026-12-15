// Deutsch: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Kaskade vs. Speech-to-Speech, gemessen an einem Latenzbudget",
    "summary": "Bau einen Voice-Agenten aus ASR, LLM und TTS, addiere die Millisekunden und vergleiche ihn mit einem einzigen Speech-to-Speech-Modell.",
    "nodes": {
      "caller": {
        "label": "Patient am Telefon",
        "sub": "„Kann ich meine Reinigung auf Freitag legen?“"
      },
      "asr": {
        "label": "ASR",
        "sub": "Sprache → Text, Streaming",
        "tag": "Sprache zu Text"
      },
      "llm": {
        "label": "LLM",
        "sub": "entscheidet, nutzt den Kalender"
      },
      "tts": {
        "label": "TTS",
        "sub": "Text → Sprache, Streaming",
        "tag": "Text zu Sprache"
      },
      "s2s": {
        "label": "Modell Speech-to-Speech",
        "sub": "Audio rein, Audio raus"
      }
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
          {
            "label": "Anrufe / Woche",
            "value": "9.000"
          },
          {
            "label": "Ziel",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Kaskade, Teil 1: Sprache zu Text",
        "text": [
          "Das klassische Design ist eine <b>Kaskade</b> aus drei Modellen. Zuerst wandelt Streaming-ASR das Audio in Text um, während der Patient noch spricht, und aktualisiert seine Vermutung etwa alle 100 ms.",
          "Wenn der Patient aufhört, wartet das System etwa 300 ms Stille ab, um sicher zu sein, dass der Turn vorbei ist (Endpointing), dann finalisiert die ASR den Text."
        ],
        "metrics": [
          {
            "label": "Endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          }
        ],
        "flows": [
          "Audio"
        ]
      },
      {
        "title": "Kaskade, Teil 2: Das LLM entscheidet",
        "text": [
          "Das Transkript geht mit dem bisherigen Gespräch an das LLM. Es entscheidet, was zu tun ist, fragt bei Bedarf den Kalender der Praxis ab und beginnt, eine Antwort zu schreiben.",
          "Für das Budget zählen nur die <em>ersten</em> Tokens, denn alles danach wird gestreamt. Die Time to First Token liegt hier bei etwa 350 ms."
        ],
        "metrics": [
          {
            "label": "Endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          },
          {
            "label": "LLM 1. Token",
            "value": "350 ms"
          }
        ],
        "flows": [
          "Text"
        ]
      },
      {
        "title": "Kaskade, Teil 3: sprechen, dann zusammenrechnen",
        "text": [
          "Streaming-TTS macht aus den ersten Wörtern in etwa 150 ms Audio, und das Netzwerk fügt etwa 100 ms hinzu. WebRTC (gebaut für Echtzeit-Audio) hält das bei schlechter Verbindung niedriger, als es ein einfacher WebSocket schaffen würde.",
          "Summe: etwa 1.000 ms. Über dem Budget, aber jede Stufe ist sichtbar und lässt sich einzeln tunen."
        ],
        "metrics": [
          {
            "label": "Endpoint + ASR",
            "value": "400 ms"
          },
          {
            "label": "LLM",
            "value": "350 ms"
          },
          {
            "label": "TTS + Netz",
            "value": "250 ms"
          },
          {
            "label": "Gesamt",
            "value": "≈ 1.000 ms"
          }
        ],
        "flows": [
          "Text",
          "Audio"
        ],
        "callout": "Erster Ton nach ≈ 1,0 s"
      },
      {
        "title": "Die Alternative: ein Speech-to-Speech-Modell",
        "text": [
          "Ein Speech-to-Speech-Modell hört Audio und antwortet direkt in Audio. Keine Übergaben zwischen Modellen, also können Antworten nach 400–600 ms beginnen, und es hört den Tonfall: Ein besorgter Patient klingt besorgt.",
          "Der Haken: Es gibt keinen Text in der Mitte, den man prüfen oder loggen kann, exakte Formulierungen und Tool-Aufrufe sind schwerer zu kontrollieren, und es gibt weniger Modelle zur Auswahl, zu einem höheren Preis pro Minute."
        ],
        "metrics": [
          {
            "label": "Erster Ton",
            "value": "≈ 500 ms"
          },
          {
            "label": "Kontrolle + Audit",
            "value": "schwerer"
          }
        ],
        "flows": [
          "Audio",
          "Audio"
        ]
      },
      {
        "title": "Nach dem Use Case wählen",
        "text": [
          "Diese Praxiskette braucht zuverlässige Kalenderaktionen, exakte Formulierungen bei Regeln und Transkripte für die Compliance-Prüfung. Der FDE wählt die <b>Kaskade</b> und plant, die fehlenden 200 ms mit Streaming-Tricks zurückzuholen (später in diesem Schritt).",
          "Für offene, emotionale Gespräche mit wenigen Tools kann Speech-to-Speech die bessere Wahl sein."
        ],
        "takeaway": "Kaskade = Kontrolle und Sichtbarkeit; Speech-to-Speech = Tempo und natürlicher Ton. Budgetiere in beiden Fällen jede Millisekunde.",
        "flows": [
          "Audio",
          "Text",
          "Text",
          "Audio"
        ]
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
  "voice-duplex-turn-detection": {
    "title": "Vollduplex-Zuhören und eine Wartezeit, die sich anpasst",
    "summary": "Der Agent der Zahnarztpraxen lernt, den Patienten zu hören, während er selbst spricht, und „fertig“ aus Wörtern, Tonfall, Sprechtempo und seiner letzten Frage abzuleiten.",
    "nodes": {
      "caller": {
        "label": "Patient",
        "sub": "„Kann ich eine Reinigung buchen?“"
      },
      "mic": {
        "label": "Hör-Stream",
        "sub": "Mikro → ASR"
      },
      "spk": {
        "label": "Sprech-Stream",
        "sub": "TTS → Telefonleitung"
      },
      "turn": {
        "label": "Turn-Detektor",
        "sub": "Stille ≥ 300 ms = fertig"
      },
      "llm": {
        "label": "Buchungsagent",
        "sub": "LLM + Praxiskalender"
      }
    },
    "edges": {
      "c-m": "Stimme",
      "m-l": "Transkript",
      "m-t": "Audio + Wörter",
      "l-t": "meine Frage",
      "l-s": "Antwort",
      "s-c": "Stimme",
      "s-m": "Echo entfernt"
    },
    "steps": [
      {
        "title": "Halbduplex: ein Walkie-Talkie am Telefon",
        "text": [
          "Bei den 60 Zahnarztpraxen läuft die Kaskade. Version eins ist <b>Halbduplex</b>: Der Agent hört entweder zu oder spricht, nie beides. Während er freie Termine vorliest, ist sein Mikrofon aus.",
          "Mittendrin sagt der Patient „Nein, Donnerstag!“. Niemand hört es, und der Agent liest trotzdem alle sechs Dienstagstermine vor."
        ],
        "subs": {
          "mic": "AUS beim Sprechen"
        },
        "metrics": [
          {
            "label": "Mikro beim Sprechen",
            "value": "aus"
          },
          {
            "label": "Vorgelesene Termine",
            "value": "6 von 6"
          }
        ],
        "flows": [
          "Dienstagstermine",
          "Termin 1…6",
          "„Nein, Donnerstag!“"
        ]
      },
      {
        "title": "Vollduplex: zuhören, während man spricht",
        "text": [
          "<b>Vollduplex</b> lässt beide Streams gleichzeitig laufen. Der Sprech-Stream liest die Termine vor, der Hör-Stream hört weiter zu. So kommt „Nein, Donnerstag!“ nach Termin 2 an, und der Agent kann den Tag wechseln.",
          "Ein Haken: Das Mikro nimmt auch die eigene Stimme des Agenten auf. Echounterdrückung zieht sie ab, sonst würde sich der Agent selbst unterbrechen."
        ],
        "takeaway": "Ein Telefonat ist Vollduplex, also muss dein Agent es auch sein.",
        "subs": {
          "mic": "immer an"
        },
        "metrics": [
          {
            "label": "Mikro beim Sprechen",
            "value": "an"
          },
          {
            "label": "Vorgelesene Termine",
            "value": "2 von 6"
          }
        ],
        "flows": [
          "Termin 2",
          "„Nein, Donnerstag!“",
          "Donnerstag",
          "Echo"
        ]
      },
      {
        "title": "Ist der Patient fertig? Zähl die Stille",
        "text": [
          "Jetzt muss der Agent entscheiden, wann ein Turn endet. Der einfache Weg ist <b>stillebasiert</b>: 300 ms Ruhe bedeuten fertig, wie im Latenzbudget. Ein Patient, der eine Sekunde lang seine Karte sucht, wird unterbrochen; dehnst du es auf eine Sekunde, startet jede Antwort zu spät.",
          "Sag es der Praxis offen: Ein fester Timer ist entweder unhöflich oder langsam."
        ],
        "subs": {
          "caller": "„Meine Nummer ist 555…“ (sucht Karte)"
        },
        "metrics": [
          {
            "label": "Warten vor jeder Antwort",
            "value": "300 ms"
          },
          {
            "label": "Anrufe mit Abbruch",
            "value": "9%"
          }
        ],
        "flows": [
          "„meine Nummer ist 555…“",
          "300 ms Ruhe",
          "fertig?"
        ]
      },
      {
        "title": "Auf Wörter und Melodie hören",
        "text": [
          "<b>Modellbasierte</b> Turn-Erkennung: Ein kleines Modell liest die Wörter und die Prosodie, also Tonhöhe und Tempo. „Meine Nummer ist 555…“ mit flacher Tonhöhe ist unfertig, also hört es weiter zu.",
          "„Donnerstag passt.“ mit fallender Tonhöhe ist klar fertig, also antwortet der Agent nach etwa 200 ms statt 300."
        ],
        "subs": {
          "turn": "Wörter + Ton → P(fertig)",
          "caller": "„Donnerstag passt.“"
        },
        "labels": {
          "m-t": "Wörter + Ton"
        },
        "metrics": [
          {
            "label": "Warten bei klarem Ende",
            "value": "300 → 200 ms"
          },
          {
            "label": "Anrufe mit Abbruch",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "„Donnerstag passt.“ ↘",
          "fertig 94%"
        ],
        "callout": "„555…“ flach → 12% fertig: weiter zuhören"
      },
      {
        "title": "Dynamisches Endpointing: passend zum Sprecher",
        "text": [
          "Das Modell braucht trotzdem ein Stille-Limit als Rückfallebene. <b>Dynamisches Endpointing</b> setzt es pro Anrufer anhand seiner eigenen Pausen.",
          "Eine 82-jährige Patientin, die mitten im Satz etwa eine Sekunde pausiert, bekommt 1,4 s Limit; ein schneller Sprecher, der in kurzen Stößen antwortet, 450 ms. Niemand wird unterbrochen, niemand wartet umsonst."
        ],
        "subs": {
          "caller": "langsam · Pausen ≈ 1 s",
          "turn": "Limit: 1.400 ms"
        },
        "metrics": [
          {
            "label": "Limit, dieser Anrufer",
            "value": "1,4 s"
          },
          {
            "label": "Limit, schneller Anrufer",
            "value": "450 ms"
          }
        ],
        "flows": [
          "Pause ≈ 1 s",
          "Tempo"
        ]
      },
      {
        "title": "Passend zur gerade gestellten Frage",
        "text": [
          "Der Agent weiß, was er gefragt hat, also sagt er es dem Detektor. Nach „Wie ist Ihre Adresse?“ machen Leute Pausen zwischen Straße, Ort und PLZ: etwa 800 ms dazu. Nach „Passt 15 Uhr?“ ist ein „Ja“ sofort vollständig: runter auf 200 ms.",
          "Dieser <b>Fragekontext</b> senkt die Abbrüche auf etwa 1%."
        ],
        "takeaway": "Hör zu, während du sprichst, beurteile „fertig“ an Wörtern und Ton, und pass die Wartezeit an Person und Frage an.",
        "subs": {
          "turn": "„Adresse?“ → +800 ms",
          "caller": "„14 Elm St… Springfield…“"
        },
        "metrics": [
          {
            "label": "Nach „Adresse?“",
            "value": "+800 ms"
          },
          {
            "label": "Nach „15 Uhr?“",
            "value": "200 ms"
          },
          {
            "label": "Anrufe mit Abbruch",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "gefragt: Adresse",
          "„14 Elm St… Springfield…“",
          "fertig"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Kartenaktivierungs-Agent einer Bank fragt nach der 16-stelligen Kartennummer. Anrufer lesen sie in Vierergruppen vor, mit etwa einer Sekunde Pause dazwischen, und der Agent springt nach der ersten Gruppe rein. Was änderst du?",
        "options": [
          "Den Agenten auf Halbduplex stellen, damit man ihn nicht unterbrechen kann",
          "Das Stille-Limit für jede Frage auf 200 ms senken",
          "Dieser Frage eine längere Wartezeit geben und ein Turn-Modell erkennen lassen, dass 4 von 16 Ziffern unfertig sind",
          "Auf ein schnelleres LLM wechseln"
        ],
        "why": "Die Frage verrät, dass eine lange Antwort mit Pausen kommt. Verlängere die Wartezeit nur für diese Frage und lass die Wörter entscheiden, wann sie wirklich fertig ist."
      },
      {
        "q": "Der Sprach-Concierge eines Hotels zählt acht Restaurants auf. Gäste sagen „Moment, das zweite!“, aber er macht bis zum Ende weiter. Was fehlt?",
        "options": [
          "Vollduplex-Audio: Das Mikro muss offen bleiben, während der Agent spricht",
          "Eine längere Stille-Schwelle",
          "Ein größeres Sprachmodell",
          "Kürzere Restaurantnamen"
        ],
        "why": "Ein Halbduplex-Agent ist taub, während er spricht. Vollduplex (mit Echounterdrückung) lässt ihn mitten im Satz hören und reagieren."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Turn-Taking: Endpointing, Barge-in, Backchannels",
    "summary": "Entscheide, wann der Anrufer fertig ist, stopp in dem Moment, in dem er unterbricht, und ignorier das „mhm“.",
    "nodes": {
      "caller": {
        "label": "Anrufer",
        "sub": "„Meine Kundennummer ist 4471…“"
      },
      "vad": {
        "label": "Sprachdetektor (VAD)",
        "sub": "Sprache oder Stille?"
      },
      "turn": {
        "label": "Turn-Detektor",
        "sub": "ist der Gedanke fertig?"
      },
      "llm": {
        "label": "LLM",
        "sub": "schreibt die Antwort"
      },
      "tts": {
        "label": "TTS-Wiedergabe",
        "sub": "spricht mit dem Anrufer"
      },
      "mem": {
        "label": "Gedächtnis",
        "sub": "was wirklich gesagt wurde"
      }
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
          {
            "label": "Anrufe / Tag",
            "value": "5.000"
          }
        ],
        "flows": [
          "Stimme",
          "Stimme"
        ]
      },
      {
        "title": "Stille allein schneidet Leuten das Wort ab",
        "text": [
          "Die einfache Regel: Ein Voice Activity Detector wartet 500 ms Stille ab und erklärt dann den Turn für beendet. Das ist schnell, aber Menschen machen mitten im Gedanken Pausen.",
          "Der Anrufer sagt „Meine Kundennummer ist 4471…“ und schaut auf die Rechnung. Der Agent fällt ihm ins Wort: „Entschuldigung, die Nummer ist zu kurz.“ 14% der Anrufe haben so einen Abbruch."
        ],
        "metrics": [
          {
            "label": "Anrufe mit Abbruch",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "fertig?"
        ],
        "callout": "…9026 (zu spät, der Agent spricht schon)"
      },
      {
        "title": "Auf die Wörter hören, nicht nur auf die Stille",
        "text": [
          "Ein <b>Turn-Detektor</b>-Modell schaut sich die bisherigen Wörter an. „Meine Kundennummer ist 4471“ ist klar unvollständig, also wartet er bis zu 2 Sekunden. „Ja, das stimmt.“ ist vollständig, also antwortet der Agent schon nach 200 ms.",
          "Die Wartezeit kann sich auch an den Sprecher anpassen: Schnellsprecher bekommen kürzere Timeouts, langsame und nachdenkliche längere."
        ],
        "subs": {
          "caller": "„…4471… 9026.“"
        },
        "metrics": [
          {
            "label": "Anrufe mit Abbruch",
            "value": "14% → 2%"
          },
          {
            "label": "Pause bei klarem Ende",
            "value": "200 ms"
          }
        ],
        "flows": [
          "Pause",
          "fertig"
        ]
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
          {
            "label": "Stoppzeit",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "Sprache",
          "Stopp"
        ]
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
        "flows": [
          "mhm"
        ],
        "callout": "kurz + keine echten Wörter → ignorieren"
      },
      {
        "title": "Nur behalten, was der Anrufer gehört hat",
        "text": [
          "Nach dem Barge-in hatte das LLM alle drei Optionen geschrieben, aber der Anrufer hat nur die Hälfte der ersten gehört. Wenn das Gedächtnis den vollen Text behält, sagt der Agent später „wie erwähnt, Option drei…“, die der Anrufer nie gehört hat.",
          "Die Wiedergabe-Komponente meldet genau, wo sie gestoppt hat, und das Gedächtnis wird dort abgeschnitten."
        ],
        "takeaway": "Gutes Turn-Taking = auf fertige Gedanken warten, bei echten Unterbrechungen sofort stoppen, den Rest ignorieren.",
        "subs": {
          "mem": "auf den gehörten Teil gekürzt"
        },
        "flows": [
          "kürzen"
        ]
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
  "voice-pauses-unfinished-input": {
    "title": "Pausen und unfertige Eingaben: Fall dem Anrufer nicht ins Wort",
    "summary": "Anrufer halten inne, um nachzudenken, oder lesen eine Nummer in Stücken vor; lerne, wann Stille „fertig“ heißt und wann „ich bin noch dran“.",
    "nodes": {
      "s1": {
        "label": "Teil 1",
        "sub": "„Äh… Moment, ich such’s…“",
        "tag": "Anrufer sagt"
      },
      "s2": {
        "label": "Teil 2",
        "sub": "„…OK, es ist—“ (übertönt)",
        "tag": "Anrufer sagt"
      },
      "s3": {
        "label": "Teil 3",
        "sub": "„0142.“",
        "tag": "Anrufer sagt"
      },
      "d1": {
        "label": "Lücke 1: antworten?",
        "sub": "> 2 s Ruhe → antworten",
        "tag": "Entscheidung"
      },
      "d2": {
        "label": "Lücke 2: antworten?",
        "sub": "6 von 10 Ziffern → warten",
        "tag": "Entscheidung"
      },
      "agent": {
        "label": "Agentenstimme",
        "sub": "„Das habe ich nicht verstanden.“"
      },
      "noise": {
        "label": "Straßenlärm",
        "sub": "Lautsprecher an der Straße"
      },
      "rule": {
        "label": "Endpointing-Regeln",
        "sub": "Füllwort am Ende → keine Antwort nach 2 s"
      }
    },
    "edges": {
      "g1": "3,5 s Ruhe",
      "g2": "2,2 s Ruhe",
      "s1-d1": "Stille",
      "s2-d2": "Stille",
      "d1-a": "antworten",
      "s3-a": "vollständig"
    },
    "steps": [
      {
        "title": "Warum der Agent immer noch reinplatzt",
        "text": [
          "Zurück an der Abrechnungs-Hotline des Energieversorgers: Der Turn-Detektor hat die Abbrüche auf 2% gesenkt, etwa 100 Anrufe am Tag. Du hörst dir 40 davon an. Meist ändern Anrufer ihre Telefonnummer oder E-Mail.",
          "Jedes Warten endet noch an einer festen <b>Stille-Schwelle</b>: höchstens 2 s Ruhe, dann spricht der Agent. „Äh… Moment, ich such’s…“ plus 3,5 s Suchen kostet den Turn."
        ],
        "metrics": [
          {
            "label": "Abgebrochene Anrufe",
            "value": "2% ≈ 100 / Tag"
          }
        ],
        "flows": [
          "2 s Ruhe",
          "antworten"
        ]
      },
      {
        "title": "Eine laute Leitung macht es schlimmer",
        "text": [
          "Manche Anrufer telefonieren per Lautsprecher neben einer belebten Straße. Damit Verkehr nicht als Sprache zählt, wurde die <b>Empfindlichkeit</b> des Sprachdetektors gesenkt.",
          "Jetzt fällt ein leises „hmm…“ darunter und zählt als Stille, also startet die 2-s-Uhr zu früh. Bei diesen Anrufen gibt es etwa dreimal so viele Abbrüche."
        ],
        "subs": {
          "s1": "„Äh… hmm… Moment, ich such’s…“",
          "d1": "leises „hmm“ gilt als Stille"
        },
        "metrics": [
          {
            "label": "Abbrüche, laute Anrufe",
            "value": "≈ 3× ruhige"
          }
        ],
        "flows": [
          "Verkehr",
          "„hmm“ = Ruhe"
        ]
      },
      {
        "title": "„Äh“ heißt „ich rede noch“",
        "text": [
          "„Äh“, „Moment mal“, „Augenblick“ sind <b>Füllwörter</b>: Der Anrufer hält den Turn, statt ihn abzugeben. Endet das Transkript auf eins davon, gilt die 2-s-Regel nicht: Der Agent hört weiter zu.",
          "Prüf, dass deine Spracherkennung Füllwörter behält; manche Modelle lassen sie standardmäßig weg, und dann greift diese Regel nie."
        ],
        "takeaway": "Ein Füllwort am Satzende heißt „warte“, nicht „du bist dran“.",
        "subs": {
          "s1": "„Äh… Moment, ich such’s…“",
          "s2": "„…OK, hier ist sie.“",
          "d1": "Füllwort → weiter zuhören",
          "agent": "(still, hört zu)"
        },
        "metrics": [
          {
            "label": "Antwort nach Füllwort",
            "value": "2 s → noch nicht"
          }
        ],
        "flows": [
          "äh…",
          "redet noch"
        ]
      },
      {
        "title": "Lange Stille bekommt einen Schubs, keine Übernahme",
        "text": [
          "Manchmal dauert die Suche 7 Sekunden. Nach 6 s Ruhe spielt der Agent einen <b>sanften Hinweis</b>: „Lassen Sie sich Zeit, ich bin da.“ Er fragt nichts Neues und wechselt kein Thema, also macht der Anrufer einfach weiter.",
          "Erst nach einer zweiten, längeren Stille fragt er „Sind Sie noch dran?“"
        ],
        "subs": {
          "s2": "„Hab sie! Sie ist…“",
          "d1": "6 s Ruhe → sanfter Hinweis",
          "agent": "„Lassen Sie sich Zeit.“",
          "rule": "Füllwort → weiter zuhören · 6 s Ruhe → Hinweis"
        },
        "labels": {
          "g1": "7 s Ruhe",
          "d1-a": "Hinweis"
        },
        "metrics": [
          {
            "label": "Schubs nach",
            "value": "6 s"
          }
        ],
        "flows": [
          "6 s Ruhe",
          "Schubs"
        ]
      },
      {
        "title": "Telefonnummern kommen in Stücken",
        "text": [
          "Der Anrufer liest die neue Nummer von einem Bildschirm ab: „415…“ (2,5 s) „555…“ (2,2 s) „0142.“ Jedes Stück klingt für sich fertig.",
          "Aber der Agent hat nach einer US-Nummer gefragt, also kennt er das <b>erwartete Format</b>: 10 Ziffern. Bei 3 oder 6 hört er weiter zu; bei 10 antwortet er."
        ],
        "subs": {
          "s1": "„Sie ist 415…“",
          "s2": "„555…“",
          "d1": "3 von 10 Ziffern → warten",
          "agent": "„415-555-0142, richtig?“",
          "rule": "Füllwort → zuhören · 6 s Ruhe → Hinweis · Format unvollständig → warten"
        },
        "labels": {
          "g1": "2,5 s Ruhe",
          "g2": "2,2 s Ruhe"
        },
        "metrics": [
          {
            "label": "Gehörte Ziffern",
            "value": "10 / 10"
          }
        ],
        "flows": [
          "415",
          "555",
          "10 / 10"
        ]
      },
      {
        "title": "Buchstabierte E-Mails: auf die ganze Form warten",
        "text": [
          "E-Mail funktioniert genauso. „j, o, n… at…“ hat noch keine Domain, und „gmail… Punkt…“ hat kein Ende. Der Agent wartet jede Pause ab, bis er Name, @ und Endung hat.",
          "Dann macht er ein <b>Read-back</b>: Er buchstabiert die Adresse zurück, damit der Anrufer einen falschen Buchstaben korrigieren kann, bevor sie gespeichert wird."
        ],
        "takeaway": "Stille ist ein Hinweis, kein Urteil: Füllwörter halten den Turn, das erwartete Format sagt, wann die Eingabe fertig ist, lange Pausen bekommen einen sanften Schubs.",
        "subs": {
          "s1": "„j, o, n… at…“",
          "s2": "„gmail… Punkt…“",
          "s3": "„com.“",
          "d1": "noch keine Domain → warten",
          "d2": "noch keine Endung → warten",
          "agent": "„j-o-n at gmail.com?“"
        },
        "labels": {
          "g1": "2,4 s Ruhe",
          "g2": "3 s Ruhe"
        },
        "metrics": [
          {
            "label": "Abgebrochene Anrufe",
            "value": "2% → ≈ 0,5%"
          }
        ],
        "flows": [
          "warten",
          "warten",
          "zurücklesen"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Apotheken-Agent fragt nach einer 7-stelligen Rezeptnummer. Der Anrufer sagt „48… 21…“ und ist 2,5 s still, während er das Etikett liest. Was sollte der Agent tun?",
        "options": [
          "Antworten: „Diese Nummer ist leider zu kurz“",
          "Die Stille-Schwelle senken, damit er schneller reagiert",
          "Weiter zuhören: Er hat 4 von 7 Ziffern, die Eingabe ist also nicht fertig",
          "Den Anrufer bitten, langsamer von vorn anzufangen"
        ],
        "why": "Wenn du das erwartete Format kennst, heißt ein unvollständiger Wert, dass der Anrufer nicht fertig ist, egal wie lang die Pause ist."
      },
      {
        "q": "Ein Anrufer sagt „Hmm, ich hol mal kurz meine Karte…“ und ist 8 Sekunden still. Was sollte der Agent nach etwa 6 Sekunden tun?",
        "options": [
          "So lange schweigen, wie es eben dauert",
          "„Lassen Sie sich Zeit, ich bin da“ sagen und weiter zuhören",
          "Auflegen: Die Leitung ist wahrscheinlich weg",
          "Die nächste Frage stellen, damit das Gespräch weitergeht"
        ],
        "why": "Ein sanfter Hinweis zeigt dem Anrufer, dass die Leitung steht, ohne ihm den Turn wegzunehmen."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Unterbrechungen: erkennen, stoppen, kürzen, weitermachen",
    "summary": "Der Abrechnungsagent wird mitten in einer Erstattung unterbrochen: echte Sprache von einem Husten trennen, schnell verstummen, nur das Gehörte merken und nach einem Fehlalarm weitermachen.",
    "nodes": {
      "caller": {
        "label": "Anrufer",
        "sub": "Abrechnung, per Lautsprecher"
      },
      "gate": {
        "label": "Unterbrechungs-Filter",
        "sub": "echte Sprache oder Lärm?"
      },
      "llm": {
        "label": "LLM",
        "sub": "schrieb 3 Sätze"
      },
      "tts": {
        "label": "TTS-Wiedergabe",
        "sub": "spricht Satz 1 von 3"
      },
      "mem": {
        "label": "Gedächtnis",
        "sub": "Gesprächsverlauf"
      }
    },
    "edges": {
      "l-t": "Antworttext",
      "t-c": "Audio",
      "c-g": "Mikro-Audio",
      "g-t": "Stopp + leeren",
      "g-l": "Stream abbrechen",
      "l-m": "ganze Antwort",
      "t-m": "gehörter Teil"
    },
    "steps": [
      {
        "title": "Der Text ist der Stimme weit voraus",
        "text": [
          "Zurück an der Abrechnungs-Hotline des Energieversorgers. Der Agent erklärt eine Erstattung in 3 Sätzen: „Wir haben eine Überzahlung auf Ihrem Konto gefunden. Dafür erstatten wir 84,20 $ auf Ihre Karte. Das Geld sollte innerhalb von 5 Werktagen ankommen.“",
          "Das LLM hat alles in 0,6 s geschrieben, aber es auszusprechen dauert etwa 7,5 s. <b>Erzeugt ist nicht gehört</b>, und diese Lücke zählt."
        ],
        "metrics": [
          {
            "label": "Geschrieben",
            "value": "0,6 s"
          },
          {
            "label": "Gesprochen",
            "value": "≈ 7,5 s"
          }
        ],
        "flows": [
          "Satz",
          "Audio"
        ]
      },
      {
        "title": "Erkennen: Ein Husten ist kein Turn",
        "text": [
          "Das Mikro des Anrufers bleibt offen, während der Agent spricht. Zuerst ein Husten: 120 ms, keine Wörter. Der <b>Unterbrechungs-Filter</b> ignoriert ihn, genau wie ein „mhm“.",
          "Dann „Moment, welche Karte?“: etwa 450 ms Sprache und 3 Wörter von der ASR. Beide Regeln greifen (mindestens ≈ 300 ms Sprache, dazu echte Wörter), also ist es eine echte Unterbrechung."
        ],
        "subs": {
          "caller": "„Moment, welche Karte?“"
        },
        "metrics": [
          {
            "label": "Husten",
            "value": "120 ms · ignorieren"
          },
          {
            "label": "Sprache",
            "value": "450 ms · 3 Wörter"
          }
        ],
        "flows": [
          "Husten",
          "„welche Karte?“"
        ]
      },
      {
        "title": "Stoppen: Stille in unter 200 ms",
        "text": [
          "Die Synthese zu pausieren reicht nicht: Die Wiedergabe hält schon etwa 2 s fertiges Audio. Der Filter sagt ihr, zu stoppen und diesen Puffer zu <b>leeren</b>, und bricht den LLM-Stream ab, damit keine Tokens mehr verbraucht werden.",
          "Der Anrufer hört den Agenten nach etwa 180 ms verstummen. Das wirkt wie ein höflicher Mensch, der innehält."
        ],
        "subs": {
          "tts": "gestoppt bei 3,4 s"
        },
        "metrics": [
          {
            "label": "Zeit bis Stille",
            "value": "≈ 180 ms"
          },
          {
            "label": "Verworfenes Audio",
            "value": "≈ 2 s"
          }
        ],
        "flows": [
          "Stopp",
          "abbrechen"
        ]
      },
      {
        "title": "Die Falle: Das Gedächtnis behält alle 3 Sätze",
        "text": [
          "Standardmäßig landet die ganze LLM-Antwort im <b>Gesprächsverlauf</b>. Aber der Anrufer hat nur 1,5 Sätze gehört, und der Betrag stand in der Hälfte, die er verpasst hat.",
          "Im nächsten Turn antwortet der Agent „die Karte mit Endziffern 1142, für die erwähnten 84,20 $“. Der Anrufer hat nie 84,20 $ gehört und misstraut jetzt dem Gespräch."
        ],
        "subs": {
          "mem": "hat alle 3 Sätze"
        },
        "metrics": [
          {
            "label": "Gespeichert",
            "value": "3 Sätze"
          },
          {
            "label": "Gehört",
            "value": "1,5"
          }
        ],
        "flows": [
          "alle 3 Sätze"
        ],
        "callout": "„…erstatten wir 84,20 $ auf Ihre Karte“ (nie gehört)"
      },
      {
        "title": "Kürzen: nur speichern, was abgespielt wurde",
        "text": [
          "Die Wiedergabe meldet ihre <b>Abspielposition</b>: gestoppt bei 3,4 s. Wort-Zeitstempel ordnen das „Dafür erstatten wir—“ zu. Das Gedächtnis behält Satz 1 plus dieses Fragment, markiert als unterbrochen.",
          "Jetzt weiß das LLM, dass der Betrag nie gesagt wurde, und nennt ihn: „Ihre Visa mit Endziffern 1142. Die Erstattung beträgt 84,20 $.“"
        ],
        "takeaway": "Das Gedächtnis enthält, was der Anrufer gehört hat, nicht was das Modell geschrieben hat.",
        "subs": {
          "mem": "gekürzt bei 3,4 s"
        },
        "metrics": [
          {
            "label": "Gespeichert",
            "value": "1,5 Sätze"
          },
          {
            "label": "Gehört",
            "value": "1,5"
          }
        ],
        "flows": [
          "1,5 Sätze"
        ],
        "callout": "„…erstatten wir—“ [unterbrochen bei 3,4 s]"
      },
      {
        "title": "Weitermachen: Es war nur ein Husten",
        "text": [
          "Ein anderer Anruf: Ein Räuspern mit „äh“ kommt durch den Filter, und der Agent stoppt. Dann 1 s Stille und keine neuen Wörter. Das war eine <b>falsche Unterbrechung</b>.",
          "Warte nicht schweigend und fang nicht die ganze Antwort neu an. Mach beim abgeschnittenen Satz weiter: „Entschuldigung, wie gesagt: Wir erstatten 84,20 $ auf Ihre Karte.“"
        ],
        "takeaway": "Sorgfältig erkennen, sofort stoppen, nur das Gehörte merken und nach einem Fehlalarm weitermachen.",
        "subs": {
          "caller": "„äh—“, dann Stille",
          "tts": "macht weiter"
        },
        "metrics": [
          {
            "label": "Stille nach Stopp",
            "value": "1 s"
          },
          {
            "label": "Weiter bei",
            "value": "Satz 2"
          }
        ],
        "flows": [
          "„äh—“",
          "wie gesagt…",
          "weiter"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Voice-Agent einer Bank sagte gerade „Ihr Kontostand beträgt 2.310 $. Ihre nächste Zahlung über 95 $ ist am 3. fällig.“ Der Anrufer unterbrach nach dem Kontostand. Später sagt der Agent „wie gesagt, 95 $ sind am 3. fällig“. Wo ist der Bug?",
        "options": [
          "Der Unterbrechungs-Filter ist zu streng",
          "Die ASR hat den Anrufer falsch verstanden",
          "Das Gedächtnis hat die ganze erzeugte Antwort gespeichert statt des abgespielten Teils",
          "Die TTS-Stimme ist zu langsam"
        ],
        "why": "Nach einem Barge-in muss der Verlauf an der Abspielposition abgeschnitten werden. Sonst glaubt der Agent, Dinge gesagt zu haben, die der Anrufer nie gehört hat."
      },
      {
        "q": "Der Agent stoppt, weil eine Tür mit einem kurzen „oh“ zuknallt. Dann vergehen 1,5 s ohne Wörter vom Anrufer. Was sollte er tun?",
        "options": [
          "Schweigen, bis der Anrufer spricht",
          "Die ganze Antwort ab dem ersten Satz neu beginnen",
          "Auflegen: Die Leitung ist wohl gestört",
          "Beim abgeschnittenen Satz weitermachen, z. B. „Wie gesagt…“"
        ],
        "why": "Es folgte kein echter Turn, also war es eine falsche Unterbrechung. Beim abgeschnittenen Satz weiterzumachen ist der schonendste Weg zurück."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Latenz verstecken: Chunking, Streaming-TTS, Füllphrasen",
    "summary": "Lass den Agenten schnell klingen, indem er früh zu sprechen beginnt und nie tote Luft entsteht.",
    "nodes": {
      "caller": {
        "label": "Anrufer",
        "sub": "„Ist mein Rezept fertig?“"
      },
      "llm": {
        "label": "LLM",
        "sub": "schreibt die Antwort"
      },
      "chunk": {
        "label": "Satz-Chunker",
        "sub": "gibt jeden Satz weiter"
      },
      "tts": {
        "label": "TTS",
        "sub": "ganze Antwort auf einmal"
      },
      "api": {
        "label": "Apotheken-IT",
        "sub": "Rezept-Abfrage ≈ 2,5 s"
      },
      "filler": {
        "label": "Füll-Audio",
        "sub": "„Ich schau kurz nach…“"
      }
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
          "Die Rezept-Hotline einer Apothekenkette. Die erste Version wartet auf die vollständige Antwort des LLM (1,6 s) und wandelt sie dann komplett in Sprache um (0,8 s). Der Anrufer hört 2,4 Sekunden lang nichts, nachdem er aufgehört hat zu sprechen.",
          "Anrufer beurteilen Tempo nach der <b>Zeit bis zum ersten Audio</b>, nicht danach, wann das letzte Wort endet."
        ],
        "metrics": [
          {
            "label": "Zeit bis 1. Audio",
            "value": "2,4 s"
          }
        ],
        "flows": [
          "ganzer Text",
          "Audio"
        ]
      },
      {
        "title": "Den ersten Satz senden, sobald er existiert",
        "text": [
          "Ein <b>Satz-Chunker</b> sitzt zwischen LLM und TTS. Er sammelt Tokens und gibt jeden Satz weiter, sobald er endet, an einem Punkt oder Fragezeichen oder an einem Komma nach etwa einem Dutzend Wörtern.",
          "Er darf „Dr. Patel“ oder „$12.50“ nicht in der Mitte zerteilen. Der erste Satz ist nach etwa 350 ms fertig."
        ],
        "subs": {
          "tts": "ein Satz nach dem anderen"
        },
        "metrics": [
          {
            "label": "1. Satz fertig",
            "value": "350 ms"
          }
        ],
        "flows": [
          "Tokens",
          "Satz 1"
        ]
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
          {
            "label": "Zeit bis 1. Audio",
            "value": "2,4 s → ≈ 0,5 s"
          }
        ],
        "flows": [
          "Text",
          "Audio"
        ]
      },
      {
        "title": "Ein langsamer Tool-Aufruf bedeutet tote Luft",
        "text": [
          "„Ist mein Rezept fertig?“ braucht eine Abfrage im Apothekensystem, die etwa 2,5 Sekunden dauert. Das LLM kann erst antworten, wenn sie zurückkommt.",
          "Am Telefon klingen 2,5 Sekunden Stille wie ein abgebrochener Anruf. Anrufer sagen „Hallo?“, was dann den Turn-Detektor verwirrt."
        ],
        "subs": {
          "caller": "„…Hallo?“"
        },
        "metrics": [
          {
            "label": "Stille",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "Abfrage",
          "Ergebnis"
        ]
      },
      {
        "title": "Die Lücke mit einer natürlichen Phrase füllen",
        "text": [
          "Wenn ein Tool-Aufruf startet und voraussichtlich länger als etwa eine Sekunde dauert, spiel eine kurze, vorab aufgenommene Phrase ab: „Ich schau kurz für Sie nach.“ Das kostet keine LLM-Zeit und füllt die Wartezeit ehrlich.",
          "Wechsle zwischen ein paar Phrasen, damit es nicht nach Konserve klingt, und wenn die Abfrage länger dauert, ergänze eine Fortschrittszeile wie „Ich rufe das noch ab.“"
        ],
        "subs": {
          "caller": "hört „Ich schau kurz…“"
        },
        "metrics": [
          {
            "label": "Tote Luft",
            "value": "2,5 s → 0,3 s"
          }
        ],
        "flows": [
          "Füller",
          "Abfrage"
        ]
      },
      {
        "title": "Anfangen zu denken, bevor der Anrufer fertig ist",
        "text": [
          "<b>Spekulative Generierung</b> startet das LLM auf dem Teiltranskript, während das Endpointing noch entscheidet, ob der Anrufer fertig ist. Spricht er weiter, wird der Entwurf verworfen.",
          "Das spart weitere 200–300 ms, zum Preis einiger verschwendeter Tokens; eine spätere Lektion zeigt, wann man den Entwurf behält oder verwirft. Zusammen bringen diese Tricks die Kaskade unter das Ziel von 800 ms."
        ],
        "takeaway": "Du kannst das System nicht immer schneller machen, aber du kannst es immer früher sprechen lassen.",
        "metrics": [
          {
            "label": "Voice-to-Voice",
            "value": "≈ 750 ms"
          },
          {
            "label": "Extra-Tokens",
            "value": "+8%"
          }
        ],
        "flows": [
          "partiell",
          "Entwurf",
          "los"
        ]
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
  "voice-latency-speculative-tools": {
    "title": "Voice-to-Voice messen, dann die Wartezeiten überlappen",
    "summary": "Der Agent eines Internetanbieters wirkt langsam: miss ab dem letzten Wort des Anrufers, starte das LLM früher und halte langsame Abfragen aus der Wartezeit heraus.",
    "nodes": {
      "caller": {
        "label": "Anrufer",
        "sub": "„Mein Internet geht nicht…“"
      },
      "asr": {
        "label": "ASR",
        "sub": "Sprache → Text",
        "tag": "Sprache zu Text"
      },
      "llm": {
        "label": "LLM",
        "sub": "schreibt die Antwort"
      },
      "draft": {
        "label": "Antwortentwurf",
        "sub": "gehalten, noch nicht gesagt"
      },
      "tts": {
        "label": "TTS",
        "sub": "Text → Sprache",
        "tag": "Text zu Sprache"
      },
      "clock": {
        "label": "Voice-to-Voice",
        "sub": "letztes Wort rein → erster Ton raus"
      },
      "crm": {
        "label": "CRM",
        "sub": "Konto + Störungen, ≈ 3 s"
      }
    },
    "edges": {
      "a-l": "Text",
      "l-t": "Text",
      "l-d": "Entwurf",
      "d-t": "freigeben",
      "l-t2": "Text",
      "t-c": "Audio",
      "l-crm": "Tool-Aufruf",
      "c-crm": "Rufnummer"
    },
    "steps": [
      {
        "title": "„Das Dashboard sagt 350 ms“",
        "text": [
          "Die Support-Hotline eines Internetanbieters nimmt 6.000 Anrufe am Tag an. Das LLM-Dashboard zeigt 350 ms, trotzdem sagen Anrufer immer wieder „Hallo?“.",
          "Das Dashboard misst eine Stufe. Anrufer spüren die <b>Voice-to-Voice-Latenz</b>: vom letzten Audio des Anrufers bis zum ersten Audio des Agenten. Miss sie am aufgezeichneten Anruf, auf beiden Kanälen, nicht im LLM."
        ],
        "subs": {
          "clock": "gemessen: ≈ 1.050 ms",
          "llm": "Dashboard: 350 ms"
        },
        "metrics": [
          {
            "label": "LLM-Dashboard",
            "value": "350 ms"
          },
          {
            "label": "Anrufer warten",
            "value": "≈ 1.050 ms"
          }
        ],
        "flows": [
          "letztes Wort",
          "erster Ton"
        ]
      },
      {
        "title": "Das Budget Stufe für Stufe stapeln",
        "text": [
          "Schreib ein <b>Latenzbudget</b>: Endpointing wartet 300 ms Stille ab, die ASR finalisiert in 150, das erste LLM-Token braucht 350, das erste TTS-Audio 150, das Netzwerk 100.",
          "Das sind etwa 1.050 ms bei einem Ziel von 800 ms. Achte auf das größte Stück: 450 ms vergehen, bevor das LLM überhaupt startet."
        ],
        "takeaway": "Budgetiere jede Stufe vom letzten Wort bis zum ersten Ton; die Stücke summieren sich.",
        "subs": {
          "asr": "Endpoint 300 + final 150",
          "llm": "erstes Token 350 ms",
          "tts": "1. Audio 150 + Netz 100"
        },
        "metrics": [
          {
            "label": "Vor dem LLM",
            "value": "450 ms"
          },
          {
            "label": "Gesamt",
            "value": "≈ 1.050 ms"
          },
          {
            "label": "Ziel",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "Audio",
          "Text",
          "Tokens",
          "Audio"
        ]
      },
      {
        "title": "Das LLM mit dem Teil-Transkript starten",
        "text": [
          "Der Anrufer sagt „Mein Internet geht seit heute Morgen nicht.“ Die ASR hat diese Wörter schon, während das Endpointing noch seine 300 ms abwartet.",
          "Schick das <b>Teil-Transkript</b> also sofort an das LLM. Es beginnt einen Entwurf, aber noch wird nichts gesagt: Der Turn ist nicht bestätigt."
        ],
        "subs": {
          "caller": "„…seit heute Morgen nicht.“"
        },
        "flows": [
          "teilweise",
          "Entwurf"
        ],
        "callout": "Entwurf: „Das tut mir leid. Ich prüfe Ihre Leitung.“"
      },
      {
        "title": "Final passt: Entwurf freigeben",
        "text": [
          "Der Turn endet, und das finale Transkript ist Wort für Wort das Teil-Transkript. Der Entwurf wartet schon, also geht er direkt an die TTS: Du gibst ihn <b>frei</b>.",
          "Die Arbeit des LLM hat sich mit dem Endpointing überlappt, das spart in diesem Turn etwa 300 ms."
        ],
        "takeaway": "Spekuliere während des Wartens; sprich erst, wenn der Turn bestätigt ist.",
        "subs": {
          "draft": "final = teilweise → gesendet",
          "clock": "gemessen: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Voice-to-Voice",
            "value": "1.050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "final ✓",
          "Entwurf ✓"
        ]
      },
      {
        "title": "Final weicht ab: wegwerfen",
        "text": [
          "Nächster Anruf: Das Teil-Transkript ist „Mein Internet geht nicht“, dann ergänzt der Anrufer „…und die TV-Box auch nicht“. Das finale passt nicht mehr, also <b>verwirfst</b> du den Entwurf und lässt das LLM mit dem ganzen Text neu laufen.",
          "Dieser Turn kostet die alten 1.050 ms, aber nie eine falsche Antwort. Hier passen etwa 4 von 5 Turns, für rund 15% mehr LLM-Tokens."
        ],
        "subs": {
          "caller": "„…und die TV-Box auch nicht.“",
          "draft": "verworfen, neu",
          "clock": "neuer Lauf: 1.050 ms"
        },
        "metrics": [
          {
            "label": "Genutzte Entwürfe",
            "value": "≈ 80%"
          },
          {
            "label": "Extra-Tokens",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "final ✕",
          "neu"
        ]
      },
      {
        "title": "Eine 3-Sekunden-Abfrage, parallel",
        "text": [
          "„Gibt es an meiner Adresse eine Störung?“ braucht das CRM, etwa 3 s. Darauf warten und dann sprechen heißt 3 s Stille.",
          "Lass es <b>parallel</b> laufen: Das LLM gibt eine kurze Bestätigung und den Tool-Aufruf zusammen aus. Die TTS sagt „Ich schaue in Ihrer Gegend nach“, während das CRM arbeitet; die Antwort folgt, sobald es zurückkommt."
        ],
        "subs": {
          "caller": "„Gibt es eine Störung?“",
          "clock": "erster Ton ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Stille",
            "value": "3 s → ≈ 0,75 s"
          },
          {
            "label": "Antwort bereit",
            "value": "≈ 3,5 s"
          }
        ],
        "flows": [
          "Abfrage",
          "Bestätigung",
          "„Ich schaue nach…“"
        ]
      },
      {
        "title": "Hol es, bevor sie fragen",
        "text": [
          "Noch besser: Der Anruf kommt mit einer Rufnummer. Schlag zu Beginn des Anrufs das Konto und mögliche Störungen nach, während der Agent grüßt. Das ist ein <b>Prefetch</b>.",
          "Wenn der Anrufer fragt, sind die Daten schon im Kontext des LLM, die Abfrage kostet also 0 s. Sag dem Kunden: Du verbesserst nur, was du am Ohr des Anrufers misst."
        ],
        "takeaway": "Miss ab dem letzten Wort des Anrufers, dann überlappe: früh entwerfen, reden während Tools laufen, holen bevor gefragt wird.",
        "subs": {
          "crm": "beim Anrufstart geholt",
          "clock": "Antwort: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Abfrage bei Frage",
            "value": "3 s → 0 s"
          },
          {
            "label": "Voice-to-Voice",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "Anrufstart",
          "Konto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Das Team eines Bank-Voice-Agenten sagt, die Latenz sei in Ordnung: Ihr LLM-Anbieter meldet 300 ms. Anrufer beschweren sich trotzdem. Was misst du zuerst?",
        "options": [
          "Tokens pro Sekunde des LLM",
          "Die Gesamtzeit, um die ganze Antwort zu erzeugen",
          "Die Zeit vom letzten Audio des Anrufers bis zum ersten Audio des Agenten, an aufgezeichneten Anrufen",
          "Die Wortfehlerrate der ASR"
        ],
        "why": "Anrufer spüren die ganze Kette (Endpointing, ASR, LLM, TTS, Netzwerk). Nur die Voice-to-Voice-Latenz zeigt, welche Stufe das Budget frisst."
      },
      {
        "q": "Bei spekulativer Generierung ist das Teil-Transkript „Storniere meine Bestellung“ und das finale „Storniere meine Bestellung und erstatte den Versand“. Was sollte passieren?",
        "options": [
          "Den Entwurf sprechen: Die Absicht ist nah genug dran",
          "Den Entwurf verwerfen und das LLM mit dem finalen Transkript neu laufen lassen",
          "Den Entwurf sprechen und danach eine zweite Antwort anhängen",
          "Die zusätzlichen Wörter ignorieren und den Entwurf behalten"
        ],
        "why": "Ein Entwurf wird nur genutzt, wenn das finale Transkript passt. Bei einer Abweichung zahlst du einmal die normale Latenz, statt die falsche Frage zu beantworten."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Fürs Ohr schreiben: Voice-Prompts und Tool-Aufrufe",
    "summary": "Schreib einen Chat-Prompt für eine Telefonleitung um und lass den Agenten echte Termine prüfen und buchen, ohne lange, unlesbare oder riskante Turns.",
    "nodes": {
      "prompt": {
        "label": "Voice-System-Prompt",
        "sub": "für Chat geschrieben",
        "tag": "System-Prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "schreibt die Antwort"
      },
      "cal": {
        "label": "Praxiskalender",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Patient am Telefon",
        "sub": "„Kann ich meine Reinigung auf Freitag legen?“"
      },
      "tts": {
        "label": "TTS",
        "sub": "liest jedes Zeichen vor",
        "tag": "Text zu Sprache"
      }
    },
    "edges": {
      "c-l": "Transkript",
      "l-t": "Antworttext",
      "t-c": "Audio"
    },
    "steps": [
      {
        "title": "Eine Chat-Antwort, laut vorgelesen",
        "text": [
          "Zurück zur Zahnarztkette. Ihr Agent nutzt noch einen Prompt, der für Chat geschrieben ist. Auf „Kann ich meine Reinigung auf Freitag legen?“ schreibt er 120 Wörter: eine Aufzählung freier Termine, einen Buchungslink und „siehe Tabelle unten“.",
          "Gesprochen sind das etwa 50 Sekunden „Sternchen, h-t-t-p-s…“. Ein Telefonat braucht Text, der <b>fürs Ohr geschrieben</b> ist."
        ],
        "metrics": [
          {
            "label": "Antwort",
            "value": "120 Wörter"
          },
          {
            "label": "Gesprochen",
            "value": "≈ 50 s"
          }
        ],
        "flows": [
          "Markdown",
          "Audio"
        ],
        "callout": "„Sternchen. Freitag, Doppelpunkt, neun Uhr fünfzehn. Siehe Tabelle unten…“"
      },
      {
        "title": "Den Prompt fürs Ohr umschreiben",
        "text": [
          "Ein <b>Voice-System-Prompt</b> legt Regeln fürs Sprechen fest: ein oder zwei kurze Sätze pro Turn, keine Listen, kein Markdown, keine Links, Zahlen so geschrieben, wie man sie sagt, und immer nur eine Frage.",
          "Gleiche Frage, neue Antwort: „Ich habe Freitag um Viertel nach neun oder um halb drei. Was passt Ihnen besser?“ Fünfzehn Wörter, etwa 5 Sekunden."
        ],
        "takeaway": "Was auf einem Bildschirm gut aussieht, klingt am Telefon meist schlecht.",
        "subs": {
          "prompt": "kurz · keine Listen · eine Frage",
          "tts": "schlichte gesprochene Sätze"
        },
        "metrics": [
          {
            "label": "Antwort",
            "value": "120 → 15 Wörter"
          },
          {
            "label": "Gesprochen",
            "value": "50 s → 5 s"
          }
        ],
        "flows": [
          "Regeln",
          "2 Sätze",
          "Audio"
        ],
        "callout": "„Freitag um Viertel nach neun oder halb drei. Was passt besser?“"
      },
      {
        "title": "„Rede ich mit einem Roboter?“",
        "text": [
          "Anrufer werden das fragen. Gib dem Agenten im Prompt eine <b>Persona</b>: einen Namen, einen warmen, knappen Ton und eine ehrliche Antwort auf diese Frage: „Ich bin Nova, die virtuelle Assistentin der Praxis. Ich kann das buchen oder Sie mit der Rezeption verbinden.“",
          "Lass ihn nie behaupten, ein Mensch zu sein. Anrufer, die es herausfinden, fühlen sich getäuscht, und manche Regionen schreiben die Offenlegung vor."
        ],
        "subs": {
          "prompt": "+ Persona Nova, ehrlich auf Nachfrage",
          "caller": "„Rede ich mit einem Roboter?“"
        },
        "flows": [
          "Roboter?",
          "Persona"
        ],
        "callout": "„Ich bin Nova, die virtuelle Assistentin der Praxis…“"
      },
      {
        "title": "Das Modell ruft mitten im Gespräch ein Tool auf",
        "text": [
          "Um echte Termine zu finden, nutzt das LLM <b>Function Calling</b>: Statt Wörtern gibt es find_slots(date: Freitag) aus, und dein Code führt das gegen den Praxiskalender aus.",
          "Die Abfrage dauert etwa 1,5 s, also ergänzt der Prompt: Vor einem langsamen Tool sag eine kurze Zeile. Der Anrufer hört „Ich schaue mal für Freitag.“ statt Stille."
        ],
        "subs": {
          "caller": "hört „Ich schaue mal für Freitag.“"
        },
        "metrics": [
          {
            "label": "Abfrage",
            "value": "≈ 1,5 s"
          },
          {
            "label": "Funkstille",
            "value": "0 s"
          }
        ],
        "flows": [
          "find_slots()",
          "Ich schaue mal…",
          "Audio"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Tool-Ergebnisse kurz halten",
        "text": [
          "Die Kalender-API liefert die ganze Woche: 40 Termine mit Räumen und Personal-IDs, etwa 3.000 Tokens. Das LLM liest alles vor seinem ersten Wort, also steigt die Time to First Token von 350 ms auf etwa 900 ms.",
          "Kürze es in deinem Code zu einem <b>kompakten Tool-Ergebnis</b>: die 2 freien Termine am Freitag, etwa 40 Tokens."
        ],
        "subs": {
          "cal": "liefert 2 freie Termine"
        },
        "metrics": [
          {
            "label": "Tool-Ergebnis",
            "value": "3.000 → 40 Tokens"
          },
          {
            "label": "Erstes Token",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3.000 Tokens",
          "40 Tokens"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Ergebnisse so vorlesen, wie Menschen sie sagen",
        "text": [
          "Das Tool liefert „09:15“. Wörtlich gelesen sagt die TTS vielleicht „null neun Doppelpunkt fünfzehn“. Der Prompt verlangt die <b>gesprochene Form</b>: „Viertel nach neun am Vormittag“.",
          "Genauso bei Daten („Freitag, den achtzehnten“), Preisen („fünfundvierzig Dollar“) und Telefonnummern, in kleinen Zifferngruppen vorgelesen."
        ],
        "subs": {
          "tts": "sagt es wie ein Mensch",
          "caller": "hört „Viertel nach neun“"
        },
        "flows": [
          "09:15",
          "Viertel nach neun",
          "Audio"
        ],
        "callout": "„09:15“ → „Viertel nach neun am Vormittag“"
      },
      {
        "title": "Bestätigen, bevor du etwas änderst",
        "text": [
          "Termine nachschlagen ist harmlos; buchen verschiebt einen echten Termin. Für Tools mit <b>Seiteneffekten</b> sagt der Prompt: Details vorlesen und auf ein Ja warten. „Also Freitag um Viertel nach neun bei Dr. Patel. Soll ich das buchen?“",
          "Erst nach „Ja“ ruft das LLM book_slot() auf. Ein falsch verstandenes „Viertel nach fünf“ wird abgefangen, bevor es zum No-Show wird."
        ],
        "takeaway": "Sprich kurz, schlicht und mit einer Frage pro Turn; rede vor langsamen Tools, kürze ihre Ergebnisse, bestätige vor dem Handeln.",
        "subs": {
          "caller": "„Ja, buchen Sie.“",
          "cal": "gebucht: Fr 9:15"
        },
        "metrics": [
          {
            "label": "Buchungen ohne Ja",
            "value": "0"
          }
        ],
        "flows": [
          "Read-back",
          "Audio",
          "Ja",
          "book_slot()"
        ],
        "callout": "„Freitag, Viertel nach neun, bei Dr. Patel. Soll ich buchen?“"
      }
    ],
    "quiz": [
      {
        "q": "Der Voice-Agent eines Hotels zählt in einem Turn alle 6 Zimmertypen mit Preisen auf, und viele Anrufer legen mitten in der Liste auf. Was sollte der FDE zuerst ändern?",
        "options": [
          "Eine schnellere TTS-Stimme nehmen, damit die Liste früher endet",
          "Die Zimmertypen als Markdown-Tabelle formatieren",
          "Ihn per Prompt zwei Optionen in ein, zwei Sätzen anbieten und dann eine Frage stellen lassen",
          "Einen Link per SMS schicken und den Anruf beenden"
        ],
        "why": "Zuhörer können nicht überfliegen oder scrollen. Kurze Turns mit ein paar Optionen und einer Frage halten den Anrufer im Gespräch."
      },
      {
        "q": "Ein Apotheken-Agent hat ein Tool cancel_prescription(). Der Anrufer sagt „storniere das für den Blutdruck“. Was sollte als Nächstes passieren?",
        "options": [
          "Das Tool sofort aufrufen, um die Latenz niedrig zu halten",
          "Vorlesen, welches Rezept gemeint ist, auf ein Ja warten und dann das Tool aufrufen",
          "Dem Modell die ganze Rezepthistorie geben, damit es sicher ist",
          "Den Anrufer bitten, den Medikamentennamen zu buchstabieren"
        ],
        "why": "Aktionen mit Seiteneffekten bekommen ein gesprochenes Read-back und ein ausdrückliches Ja; falsch verstandene Wörter werden abgefangen, bevor sie etwas ändern."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Zahlen, Daten und E-Mails per Stimme richtig erfassen",
    "summary": "Der Agent eines Versicherers bucht Hausbesichtigungen per Telefon: Gehörtes normalisieren, prüfen, in Stücken zurücklesen und nur den falschen Teil korrigieren.",
    "nodes": {
      "caller": {
        "label": "Hausbesitzer",
        "sub": "„…fünfzig Maple Street“"
      },
      "asr": {
        "label": "ASR",
        "sub": "hört Wörter, keine Werte",
        "tag": "Sprache zu Text"
      },
      "norm": {
        "label": "Normalisierer",
        "sub": "Wörter → ein Standardformat"
      },
      "valid": {
        "label": "Validator",
        "sub": "9 Ziffern + Prüfziffer"
      },
      "form": {
        "label": "Buchungsformular",
        "sub": "Police · Datum · Telefon · E-Mail · Adresse"
      },
      "read": {
        "label": "Read-back",
        "sub": "Agent wiederholt den Wert"
      },
      "nato": {
        "label": "Buchstabieralphabet",
        "sub": "B wie Bravo, D wie Delta"
      }
    },
    "edges": {
      "c-a": "Sprache",
      "a-f": "rohe Wörter",
      "a-n": "Wörter",
      "n-f": "Wert",
      "n-v": "Wert",
      "v-f": "geprüft",
      "f-r": "zum Bestätigen",
      "r-c": "Read-back"
    },
    "steps": [
      {
        "title": "Wörter sind leicht, Werte sind schwer",
        "text": [
          "Ein Gebäudeversicherer bucht pro Woche etwa 1.200 Besichtigungen von Wasserschäden per Telefon. Jede Buchung braucht fünf <b>strukturierte Eingaben</b>: Policennummer, Datum, Telefon, E-Mail, Adresse.",
          "Die erste Version schrieb die ASR-Wörter direkt ins Formular. Aus „fünfzig“ wurde „fünfzehn“, aus „D“ wurde „B“, und etwa 9% der Buchungen hatten ein falsches Feld: ein Gutachter am falschen Haus."
        ],
        "metrics": [
          {
            "label": "Besichtigungen / Woche",
            "value": "1.200"
          },
          {
            "label": "Buchungen mit falschem Feld",
            "value": "9%"
          }
        ],
        "flows": [
          "fünfzig",
          "fünfzehn?"
        ],
        "callout": "„fünfzehn“ oder „fünfzig“? „B“ oder „D“?"
      },
      {
        "title": "Gesagtes in ein Format bringen",
        "text": [
          "Ein <b>Normalisierer</b> macht aus gesprochenen Wörtern einen Standardwert. „Fünf null zwei“ wird 502, „der zweite“ wird 2, und „nächsten Dienstag“ wird 2026-12-22, in der Zeitzone des Anrufers, nicht der des Servers.",
          "Vorsicht: Der Anruf ist am Montag, dem 14., also könnte „nächsten Dienstag“ auch morgen heißen. Das kommt auf die Liste zum Bestätigen."
        ],
        "subs": {
          "form": "Datum: 2026-12-22 (bestätigen)"
        },
        "flows": [
          "nächsten Dienstag",
          "2026-12-22"
        ],
        "callout": "„nächsten Dienstag“ → 2026-12-22, Zeit Chicago"
      },
      {
        "title": "Regeln prüfen, bevor du den Anrufer fragst",
        "text": [
          "Ein <b>Validator</b> weiß, wie ein echter Wert aussieht. Policennummern haben 9 Ziffern, und die letzte ist eine Prüfziffer, die aus den anderen berechnet wird.",
          "Die ASR hat 502 315 008 gehört. Neun Ziffern, aber die Prüfziffer stimmt nicht, also fragt der Agent nur die Policennummer noch einmal ab, bevor etwas gebucht wird."
        ],
        "takeaway": "Lass die Regeln fangen, was sie können, damit der Anrufer nur korrigiert, was Regeln nicht können.",
        "subs": {
          "form": "Police: neu abfragen"
        },
        "metrics": [
          {
            "label": "Policennummer",
            "value": "Prüfziffer ✕"
          }
        ],
        "flows": [
          "502315008",
          "abgelehnt"
        ],
        "callout": "502 315 008: 9 Ziffern ✓ · Prüfziffer ✕"
      },
      {
        "title": "In Stücken zurücklesen",
        "text": [
          "Manche Fehler bestehen jede Regel: 415-555-0129 und 415-555-0192 sind beide gültige Telefonnummern. Also liest der Agent den Wert so zurück, wie Menschen Zahlen sagen, in <b>Stücken</b>: „Das ist 4-1-5, 5-5-5, 0-1-9-2, richtig?“",
          "Drei kurze Gruppen sind leicht zu prüfen. Zehn Ziffern in einem Atemzug nicht."
        ],
        "takeaway": "Lies in den Gruppen zurück, die Menschen nutzen, und stell dann eine Ja/Nein-Frage.",
        "subs": {
          "form": "Telefon: 415-555-0192 ✓",
          "caller": "„Ja, das stimmt.“"
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "„4-1-5, 5-5-5, 0-1-9-2, richtig?“"
      },
      {
        "title": "Buchstaben so buchstabieren, dass nichts verschwimmt",
        "text": [
          "Am Telefon klingen B, D, P und T fast gleich. Für die E-Mail nutzt der Agent ein <b>Buchstabieralphabet</b>: „D wie Delta, dann O-K-A-F-O-R, at gmail Punkt com?“",
          "Jetzt ist ein falscher Buchstabe leicht zu hören und leicht zu benennen. Nutz es für E-Mails, Postleitzahlen und Referenzcodes, nicht für jedes Wort."
        ],
        "subs": {
          "form": "E-Mail: dokafor@gmail.com ✓",
          "caller": "„Ja, D wie Delta.“"
        },
        "metrics": [
          {
            "label": "E-Mail-Buchstaben",
            "value": "„B“ → „D“ korrigiert"
          }
        ],
        "flows": [
          "D wie Delta"
        ]
      },
      {
        "title": "„Nein, fünfzig“: nur diesen Teil ändern",
        "text": [
          "Der Agent liest „15 Maple Street“ zurück. Der Anrufer sagt „Nein, fünfzig.“ Eine <b>gezielte Korrektur</b> ersetzt nur die Hausnummer und behält den Rest: „Verstanden, 50 Maple Street.“",
          "Die ganze Adresse oder das ganze Formular neu anzufangen lässt Anrufer wiederholen, was schon stimmte, und genervte Anrufer machen mehr Fehler."
        ],
        "subs": {
          "form": "Adresse: 15 → 50 Maple St",
          "caller": "„Nein, fünfzig.“"
        },
        "flows": [
          "nein, fünfzig",
          "fünfzig",
          "50",
          "50"
        ],
        "callout": "Hausnummer 15 → 50, Straße bleibt"
      },
      {
        "title": "Bestätige, was zählt, nicht jedes Wort",
        "text": [
          "Jedes Read-back kostet etwa 4 Sekunden. Der Agent bestätigt nur die Felder, bei denen ein Fehler einen Gutachter an den falschen Ort oder Tag schickt: Police, Datum, Telefon, E-Mail, Adresse. „Die Küchendecke tropft“ wird einfach notiert.",
          "Das ist deine <b>Bestätigungsregel</b>, und die stimmst du vorab mit dem Kunden ab."
        ],
        "takeaway": "Normalisieren, validieren, das Wichtige in Stücken zurücklesen und nur den falschen Teil korrigieren.",
        "subs": {
          "form": "5 von 5 Feldern bestätigt",
          "caller": "„Ja, alles richtig.“"
        },
        "metrics": [
          {
            "label": "Buchungen mit falschem Feld",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Read-backs pro Anruf",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "geprüft",
          "5 Felder",
          "bestätigt"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Pizza-Lieferagent liest „22 Oak Lane“ zurück. Der Anrufer sagt „Nein, Oak Lane East.“ Was sollte der Agent als Nächstes tun?",
        "options": [
          "Die ganze Adresse noch einmal von vorn abfragen",
          "Nur die Straße auf „Oak Lane East“ ändern und „22 Oak Lane East, richtig?“ zurücklesen",
          "Den Anruf an einen Menschen weiterleiten",
          "„22 Oak Lane“ behalten, weil die ASR es klar gehört hat"
        ],
        "why": "Korrigiere nur den Teil, den der Anrufer berichtigt hat, und bestätige ihn. Neu anfangen lässt ihn wiederholen, was schon stimmte."
      },
      {
        "q": "Ein Praxis-Agent erfasst eine 10-stellige Rückrufnummer. Wie bestätigt man sie am besten?",
        "options": [
          "Gar nicht, die ASR ist zu 95% genau",
          "Den Anrufer sie zweimal sagen lassen und vergleichen",
          "Sie in 3-3-4-Gruppen zurücklesen und „richtig?“ fragen",
          "Alle zehn Ziffern schnell in einem Atemzug zurücklesen"
        ],
        "why": "Kurze Gruppen passen dazu, wie Menschen Zahlen sagen und sich merken, also fällt eine falsche Ziffer auf. Eine falsche Nummer besteht jede Formatprüfung."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Lange Anrufe: Zustand, Übergaben und Auflegen",
    "summary": "Halte einen 20-Minuten-Anruf schnell mit einem kleinen Zustandsobjekt, gib diesen Zustand bei jeder Übergabe weiter und beende den Anruf im richtigen Moment.",
    "nodes": {
      "caller": {
        "label": "Anrufer",
        "sub": "„Mein Hotel in Lissabon hat storniert“"
      },
      "triage": {
        "label": "Triage-Agent",
        "sub": "ermittelt das Anliegen"
      },
      "hist": {
        "label": "Transkript",
        "sub": "Turns 1–3 · 3.500 Tokens"
      },
      "state": {
        "label": "Anrufzustand",
        "sub": "verifiziert ✓ · Ref TQ8K2P · Hotel storniert · Regeln geprüft"
      },
      "billing": {
        "label": "Abrechnungsagent",
        "sub": "Belastungen, Rechnungen"
      },
      "refunds": {
        "label": "Erstattungsagent",
        "sub": "Erstattungsregeln + Tools"
      },
      "human": {
        "label": "Mensch",
        "sub": "Fälle außerhalb der Regeln"
      },
      "end": {
        "label": "Anruf beenden",
        "sub": "verabschieden, auflegen"
      }
    },
    "edges": {
      "c-t": "Sprache",
      "h-t": "ganzer Verlauf",
      "t-s": "aktualisieren",
      "t-r": "Übergabe + Zustand",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Zwanzig Minuten, achtzig Turns",
        "text": [
          "Der Voice-Agent einer Reisebuchungsseite nimmt 3.000 Anrufe am Tag an. Die meisten dauern 3 Minuten, aber ein storniertes Hotel kann 20 dauern: etwa 80 <b>Turns</b>, und jeder ist ein neuer LLM-Aufruf.",
          "Die erste Version schickt bei jedem Turn das ganze Transkript mit. In Minute 1, mit 3.500 Tokens an Anweisungen und Gespräch, ist das kein Problem."
        ],
        "metrics": [
          {
            "label": "Lange Anrufe",
            "value": "≈ 20 min"
          },
          {
            "label": "Prompt",
            "value": "3.500 Tokens"
          }
        ],
        "flows": [
          "Turn 3",
          "Verlauf"
        ]
      },
      {
        "title": "Minute 18: langsam, teuer, vergesslich",
        "text": [
          "Bei Turn 70 trägt der Prompt jedes Wort und jedes Tool-Ergebnis: etwa 12.000 Tokens. Die Time to First Token rutscht von 350 auf etwa 700 ms, und jeder Turn kostet mehr als dreimal so viel.",
          "Schlimmer: Wichtige Fakten liegen vergraben in der Mitte. Der Agent fragt ein zweites Mal nach der Buchungsnummer. Das ist <b>Context Bloat</b>."
        ],
        "subs": {
          "hist": "Turns 1–70 · 12.000 Tokens"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12.000 Tokens"
          },
          {
            "label": "Erstes Token",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k Tokens"
        ],
        "callout": "„Wie war Ihre Buchungsnummer?“ (schon wieder)"
      },
      {
        "title": "Die Fakten in einem Zustandsobjekt halten",
        "text": [
          "Gib dem Anruf ein <b>Zustandsobjekt</b>: einen kleinen strukturierten Datensatz, den der Agent per Tool aktualisiert, sobald ein Fakt feststeht. Er steht vollständig oben in jedem Prompt, für etwa 150 Tokens.",
          "Verifiziert oder nicht, Buchungsnummer, Problem, erledigte Schritte: Kein wichtiger Fakt steht mehr nur im Transkript."
        ],
        "metrics": [
          {
            "label": "Zustandsgröße",
            "value": "≈ 150 Tokens"
          }
        ],
        "flows": [
          "Ref TQ8K2P"
        ]
      },
      {
        "title": "Die alten Turns zusammenfassen",
        "text": [
          "Jetzt fasst du ältere Turns in eine <b>laufende Zusammenfassung</b> aus wenigen Sätzen und behältst nur die letzten 6 Turns wörtlich. Der Zustand hält die Fakten schon, also geht wenig verloren.",
          "Der Prompt hört bei etwa 4.000 Tokens auf zu wachsen. In Minute 18 kommt das erste Token immer noch nach etwa 380 ms, und jeder Turn kostet gleich viel."
        ],
        "takeaway": "Über einen langen Anruf sollte der Prompt flach bleiben, nicht mit jedem Turn wachsen.",
        "subs": {
          "hist": "Zusammenfassung + letzte 6"
        },
        "labels": {
          "h-t": "Zusammenf. + 6 Turns"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12.000 → 4.000"
          },
          {
            "label": "Erstes Token",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "Zusammenfassung"
        ]
      },
      {
        "title": "Übergeben, ohne neu anzufangen",
        "text": [
          "Triage leitet nur weiter: Abrechnungsfragen an den Abrechnungsagenten, Erstattungen an den Erstattungsagenten, Fälle außerhalb der Regeln an einen Menschen. Das hier ist eine Erstattung, also macht Triage eine <b>Übergabe</b> und gibt den Zustand mit.",
          "Der Erstattungsagent beginnt mit den Fakten des Anrufers. Niemand wiederholt etwas. Ein Mensch bekäme denselben Zustand als Zusammenfassung beim Warm Transfer."
        ],
        "takeaway": "Eine Übergabe gibt den Zustand weiter, damit der Anrufer nie dasselbe zweimal sagt.",
        "subs": {
          "refunds": "kennt Ref TQ8K2P"
        },
        "metrics": [
          {
            "label": "Wiederholte Fragen",
            "value": "0"
          }
        ],
        "flows": [
          "Zustand"
        ],
        "callout": "„Ihr Hotel in Lissabon wurde storniert. Erstatten wir die 412 €.“"
      },
      {
        "title": "„Sonst noch etwas?“ „Nein, danke.“",
        "text": [
          "Die Erstattung von 412 € ist bestätigt. Der Agent fragt „Sonst noch etwas?“, der Anrufer sagt „Nein, danke.“ Ziel erreicht, nichts offen: Die <b>Gesprächsende-Erkennung</b> verabschiedet sich und ruft dann end_call auf.",
          "Leg auch nach zwei unbeantworteten „Sind Sie noch dran?“ auf oder nach einer Warnung wegen Beleidigungen. Nie mitten in einer Aufgabe, etwa während eine Erstattung noch übermittelt wird."
        ],
        "takeaway": "Lange Anrufe bleiben mit kleinem Zustand und Zusammenfassung schnell, jede Übergabe trägt den Zustand, und der Anruf endet erst, wenn die Arbeit getan ist.",
        "subs": {
          "state": "Ref TQ8K2P · Erstattung 412 € ✓ · nichts offen",
          "caller": "„Nein, danke. Tschüss!“"
        },
        "metrics": [
          {
            "label": "Anrufdauer",
            "value": "19 min"
          },
          {
            "label": "Erstattung",
            "value": "412 € ✓"
          }
        ],
        "flows": [
          "Abschied"
        ],
        "callout": "„Kann ich heute sonst noch etwas für Sie tun?“"
      }
    ],
    "quiz": [
      {
        "q": "Der Voice-Agent einer Bank führt 25-minütige Hypothekengespräche. Ab Minute 20 antwortet er langsam und fragt erneut nach dem Geburtsdatum, das er schon geprüft hat. Was ist die beste Lösung?",
        "options": [
          "Auf ein Modell mit größerem Kontextfenster wechseln",
          "Festgestellte Fakten in einem Zustandsobjekt halten und ältere Turns zusammenfassen",
          "Die Begrüßung kürzen",
          "Anrufer bitten, unter 10 Minuten zu bleiben"
        ],
        "why": "Mit einem größeren Fenster wächst der Prompt trotzdem, und die Fakten gehen in der Mitte verloren. Ein kleiner Zustand plus laufende Zusammenfassung hält den Prompt flach und die Fakten oben."
      },
      {
        "q": "Ein Apothekenkunde sagt „Nein, das war’s“, während der Agent noch seine Nachbestellung übermittelt. Was sollte der Agent tun?",
        "options": [
          "Sofort auflegen: Der Anrufer hat gesagt, er ist fertig",
          "Den Anruf an einen Menschen weiterleiten",
          "Die Übermittlung abschließen, bestätigen, dass sie durch ist, sich dann verabschieden und auflegen",
          "So lange „sonst noch etwas?“ fragen, bis der Stille-Timeout den Anruf beendet"
        ],
        "why": "Beende den Anruf erst, wenn das Ziel erreicht ist und der Anrufer nichts mehr hat. Leg nie mitten in einer Aufgabe auf."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Ohren und Mund auf die Welt des Kunden abstimmen",
    "summary": "Die Nachbestell-Hotline einer Apotheke versteht Medikamentennamen falsch, spricht sie falsch aus und hat Probleme im Auto und mit spanischsprachigen Anrufern; fünf gezielte Fixes, jeder gemessen.",
    "nodes": {
      "noise": {
        "label": "Rauschfilter",
        "sub": "filtert Motor + Straße"
      },
      "caller": {
        "label": "Anrufer",
        "sub": "„Refill my Xeljanz“"
      },
      "asr": {
        "label": "ASR",
        "sub": "gehört: „sell jeans“",
        "tag": "Sprache zu Text"
      },
      "boost": {
        "label": "Boost-Liste",
        "sub": "2.400 Medikamente"
      },
      "llm": {
        "label": "LLM",
        "sub": "findet das Rezept"
      },
      "lang": {
        "label": "Spracherkennung",
        "sub": "welche Sprache?"
      },
      "tts": {
        "label": "TTS",
        "sub": "englische Stimme",
        "tag": "Text zu Sprache"
      },
      "lex": {
        "label": "Aussprache-Wörterbuch",
        "sub": "180 Einträge"
      },
      "tests": {
        "label": "Testset echter Anrufe",
        "sub": "300 Anrufe, von Hand geprüft"
      }
    },
    "edges": {
      "c-a": "Audio",
      "c-n": "Roh-Audio",
      "n-a": "sauber",
      "a-l": "Text",
      "l-t": "Antwort",
      "t-c": "Sprache",
      "s-a": "WER-Test"
    },
    "steps": [
      {
        "title": "„Refill my sell jeans“",
        "text": [
          "Die Nachbestell-Hotline einer Apothekenkette in den USA nimmt 3.000 Anrufe am Tag an. Ein Anrufer sagt „Refill my Xeljanz“; die ASR schreibt „refill my sell jeans“, und das LLM findet kein solches Medikament.",
          "Die <b>Wortfehlerrate</b> (WER) zählt falsche, fehlende und zusätzliche Wörter. Insgesamt liegt sie bei 6%, das sieht gut aus. Nur bei Medikamentennamen sind es 32%."
        ],
        "takeaway": "Miss die WER bei den Wörtern, die zählen, nicht nur insgesamt.",
        "metrics": [
          {
            "label": "WER, alle Wörter",
            "value": "6%"
          },
          {
            "label": "WER, Medikamente",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Die Wörter des Kunden boosten",
        "text": [
          "<b>Keyword Boosting</b> gibt der ASR eine Liste von Wörtern, die sie bei ähnlichem Klang bevorzugen soll: hier die 2.400 Medikamentennamen im Katalog der Kette. Frag den Kunden in Woche eins nach dieser Liste.",
          "Die WER bei Medikamentennamen fällt von 32% auf 7%. Boost nicht zu stark: Sonst taucht „Nexium“ auf, wenn Anrufer „next one“ sagen."
        ],
        "subs": {
          "asr": "gehört: „Xeljanz“"
        },
        "metrics": [
          {
            "label": "WER, Medikamente",
            "value": "32% → 7%"
          },
          {
            "label": "Falsche „Nexium“",
            "value": "beobachten"
          }
        ],
        "flows": [
          "Boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Jetzt macht der Mund Fehler",
        "text": [
          "Der Agent antwortet „Your Xeljanz is ready“ und sagt „ex-EL-jans“. Ein Anrufer, der das Medikament kennt, verliert das Vertrauen.",
          "Ein <b>Aussprache-Wörterbuch</b> sagt der TTS, wie schwierige Wörter klingen, per Umschreibung oder Phonemen: „Xeljanz“ → „ZEL-jans“, der Nachname „Nguyen“ → „win“, „Rx“ → „prescription“."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "sagt „ZEL-jans“"
        },
        "metrics": [
          {
            "label": "Namen richtig gesagt",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "umschreiben",
          "ZEL-jans"
        ]
      },
      {
        "title": "Anrufer melden sich aus dem Auto",
        "text": [
          "Etwa 1 von 4 Anrufen kommt aus einem Auto oder von einer belebten Straße. Dort springt die WER auf 18%: Motorbrummen und Verkehr verschlucken die Konsonanten.",
          "<b>Rauschunterdrückung</b> vor der ASR entfernt den gleichmäßigen Hintergrund und behält die Stimme. Im Auto fällt die WER auf 10%. Ein zu aggressiver Filter schneidet leise Wörter ab, also prüf ihn an echten Anrufen."
        ],
        "subs": {
          "caller": "„Refill my Nexium“ (fährt)"
        },
        "metrics": [
          {
            "label": "Anrufe aus dem Auto",
            "value": "≈ 25%"
          },
          {
            "label": "WER im Auto",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "Stimme + Motor",
          "Stimme"
        ]
      },
      {
        "title": "Die ASR an den Anrufern des Kunden auswählen",
        "text": [
          "Öffentliche Benchmarks sind meist saubere Standardsprache. Bau ein <b>Testset echter Anrufe</b>: 300 Anrufe mit Einwilligung von den tatsächlichen Anrufern, mit spanischem, vietnamesischem und karibischem Akzent, Auto- und Straßenlärm, von Hand transkribiert.",
          "Modell A führt das öffentliche Leaderboard an, erreicht hier aber 14%. Modell B erreicht 9%. Du nimmst B."
        ],
        "takeaway": "Wähle Modelle nach der WER bei den Anrufern des Kunden, nicht nach einem Leaderboard.",
        "subs": {
          "asr": "Modell B · 9% WER"
        },
        "metrics": [
          {
            "label": "Modell A",
            "value": "14% WER"
          },
          {
            "label": "Modell B",
            "value": "9% WER"
          }
        ],
        "flows": [
          "A: 14%",
          "B: 9%"
        ]
      },
      {
        "title": "„¿Hablas español?“",
        "text": [
          "Mitten im Anruf fragt jemand „¿Hablas español?“. Die <b>Spracherkennung</b> (Language ID) erkennt Spanisch in ein, zwei Sekunden, am Anfang eines Anrufs oder bei einem Wechsel wie diesem.",
          "Sie schaltet alle drei zusammen um: spanische ASR, eine LLM-Anweisung, auf Spanisch zu antworten, eine spanische TTS-Stimme. Schaltest du nur die ASR um, versteht der Agent Spanisch, antwortet aber auf Englisch."
        ],
        "subs": {
          "caller": "„¿Hablas español?“",
          "asr": "spanisches Modell",
          "llm": "auf Spanisch antworten",
          "tts": "spanische Stimme"
        },
        "metrics": [
          {
            "label": "Erkennen + umschalten",
            "value": "≈ 1,5 s"
          }
        ],
        "flows": [
          "¿español?",
          "es",
          "es",
          "es"
        ]
      },
      {
        "title": "Abgestimmt auf diesen Kunden",
        "text": [
          "Derselbe Anruf funktioniert jetzt von Anfang bis Ende: richtig gehört, richtig gesagt, im Auto, auf Spanisch. Jeder Fix kam aus Daten, die nur der Kunde hat: sein Katalog, seine Namen, die Stimmen seiner Anrufer.",
          "Sag ihm das gleich zu Beginn und bitte in der ersten Woche um die Wortlisten und Beispielanrufe."
        ],
        "takeaway": "Generische Ohren und Münder scheitern an Namen. Stimm sie mit den Wörtern, Stimmen und Geräuschen des Kunden ab und miss jeden Fix.",
        "subs": {
          "caller": "„Refill my Xeljanz“",
          "asr": "Modell B + Boost-Liste",
          "llm": "findet das Rezept",
          "tts": "richtige Namen, richtige Sprache",
          "lang": "Englisch oder Spanisch"
        },
        "metrics": [
          {
            "label": "WER, Medikamente",
            "value": "7%"
          },
          {
            "label": "WER, echte Anrufe",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "Text",
          "Antwort",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Voice-Agent einer Hotelgruppe hat insgesamt 5% WER, hört ihr Resort „Casa Lumbre“ aber immer wieder als „cause a lumber“. Was probierst du zuerst?",
        "options": [
          "Auf ein größeres LLM wechseln",
          "Die Namen der Häuser in der ASR boosten und die WER genau bei diesen Namen messen",
          "„Casa Lumbre“ ins Aussprache-Wörterbuch der TTS aufnehmen",
          "Die Rauschunterdrückung hochdrehen"
        ],
        "why": "Falsch hören ist ein ASR-Problem: Boost die Fachwörter und miss dann die WER genau bei diesen Wörtern. Das Aussprache-Wörterbuch korrigiert nur, wie der Agent spricht."
      },
      {
        "q": "Der Agent einer Praxis versteht spanischsprachige Anrufer perfekt, antwortet ihnen aber auf Englisch mit einer englischen Stimme. Was ist schiefgelaufen?",
        "options": [
          "Die Spracherkennung hat Spanisch nicht erkannt",
          "Das Aussprache-Wörterbuch hat keine spanischen Wörter",
          "Nur die ASR wurde umgeschaltet; LLM-Anweisung und TTS-Stimme müssen mitwechseln",
          "Die Boost-Liste braucht spanische Medikamentennamen"
        ],
        "why": "Ein Sprachwechsel ist eine Entscheidung, die für ASR, LLM und TTS zusammen gilt. Das Verstehen klappt, also hat die Erkennung funktioniert; der Rest der Kette wurde nicht umgeschaltet."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Von der Telefonleitung in Produktion: SIP, Übergabe, Evals",
    "summary": "Verbinde den Agenten mit echten Telefonaten, übergib mit Kontext an einen Menschen und miss ihn in Produktion.",
    "nodes": {
      "caller": {
        "label": "Fahrer nach Unfall",
        "sub": "ruft die Schadenhotline an"
      },
      "carrier": {
        "label": "Netzbetreiber",
        "sub": "SIP-Trunk"
      },
      "media": {
        "label": "Media-Gateway",
        "sub": "Telefon-Audio ↔ Agent-Stream"
      },
      "agent": {
        "label": "Voice-Agent",
        "sub": "ASR · LLM · TTS + Tools"
      },
      "human": {
        "label": "Regulierer",
        "sub": "bekommt Anruf + Zusammenf."
      },
      "sim": {
        "label": "Simulierte Anrufer",
        "sub": "500 Test-Personas"
      },
      "evals": {
        "label": "Evals + Metriken",
        "sub": "jeder Anruf bewertet"
      },
      "trace": {
        "label": "Anruf-Trace",
        "sub": "Audio + Text + Timings"
      }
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
          {
            "label": "Anrufe / Tag",
            "value": "4.000"
          },
          {
            "label": "Telefon-Audio",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "Klingeln",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Telefon-Audio zum Agenten überbrücken",
        "text": [
          "Das Media-Gateway wandelt das schmalbandige Telefon-Audio in den Stream um, den deine ASR erwartet, und TTS-Audio zurück in RTP. Es reicht auch Tastendrücke (DTMF) als saubere Events durch.",
          "Bei einer 12-stelligen Policennummer schlägt „bitte tippen Sie sie auf Ihrer Tastatur ein“ die Spracherkennung an einem windigen Straßenrand."
        ],
        "flows": [
          "Audio",
          "Audio"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "An einen Menschen übergeben, mit Kontext",
        "text": [
          "Der Fahrer erwähnt, dass ein Beifahrer verletzt ist. Laut Regelwerk gehen Verletzungen an einen Menschen. Der Agent ruft sein Transfer-Tool auf und macht einen <b>Warm Transfer</b>: Er holt den Schadenregulierer in die Leitung und schickt vorher eine Zusammenfassung auf dessen Bildschirm.",
          "Name, Police, Ort, Fahrzeuge, gemeldete Verletzung, was schon erfasst wurde. Der Fahrer muss die Geschichte nie wiederholen."
        ],
        "metrics": [
          {
            "label": "Transfers mit Zusammenf.",
            "value": "100%"
          }
        ],
        "flows": [
          "Anruf + Zus."
        ],
        "callout": "Police 40-17… · I-95 Ausfahrt 12 · 1 Beifahrer verletzt"
      },
      {
        "title": "Vor dem Launch mit simulierten Anrufern testen",
        "text": [
          "Vor dem Go-live rufen 500 simulierte Anrufer über den echten Telefonweg an: ein wütender Fahrer, ein starker Akzent, Autobahnlärm, jemand, der die falsche Policennummer nennt.",
          "Ein LLM-Judge bewertet jedes Transkript gegen das erwartete Ergebnis. Der erste Lauf besteht zu 87%, und die Fehlschläge werden zur Fix-Liste."
        ],
        "metrics": [
          {
            "label": "Simul. Erfolgsquote",
            "value": "87%"
          }
        ],
        "flows": [
          "Anruf",
          "Note"
        ]
      },
      {
        "title": "In Produktion messen, was zählt",
        "text": [
          "Live verfolgt das Team pro Tag ein paar Zahlen: Aufgabenabschluss (Schadenfall korrekt angelegt), Transferquote, Voice-to-Voice-Latenz bei p50 und p95, Unterbrechungen pro Anruf und Kosten pro Minute.",
          "p95 zählt mehr als der Durchschnitt: Beim langsamsten 1 von 20 Anrufen legen Anrufer auf."
        ],
        "metrics": [
          {
            "label": "Abschlussquote",
            "value": "91%"
          },
          {
            "label": "Transferquote",
            "value": "18%"
          },
          {
            "label": "Latenz p95",
            "value": "1,1 s"
          },
          {
            "label": "Kosten / Min.",
            "value": "0,09 $"
          }
        ],
        "flows": [
          "Anruf"
        ]
      },
      {
        "title": "Einen schlechten Anruf anhand seines Traces debuggen",
        "text": [
          "Ein Schadenfall wurde für einen „Kia Nero“ angelegt. Der Trace dieses Anrufs zeigt Turn für Turn das Audio, was die ASR gehört hat, was das LLM gesehen und getan hat und wie lange jeder Schritt gedauert hat.",
          "Ursache: Die ASR kannte den Modellnamen nicht. Fix: Fahrzeugnamen im ASR-Vokabular boosten und Schlüsselfakten zurückbestätigen („ein Kia Niro von 2021, ist das richtig?“)."
        ],
        "takeaway": "Ein Voice-Agent ist eine Telefonanlage plus KI: Plane Telefonie, menschliche Übergabe und Evals vom ersten Tag an.",
        "flows": [
          "Anruf 7731"
        ],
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
  },
  "voice-telephony-features": {
    "title": "Nur am Telefon: Tastatur, ausgehende Anrufe, Mailbox",
    "summary": "Der Agent der Zahnarztpraxen nimmt echte Nummern an, erfasst Kartenziffern per Tastatur, ruft Patienten regelkonform zur Erinnerung an und unterscheidet einen Menschen von einer Mailbox.",
    "nodes": {
      "patient": {
        "label": "Patient",
        "sub": "am Handy"
      },
      "number": {
        "label": "Praxisnummer",
        "sub": "in jeder Anzeige",
        "tag": "Telefonnummer"
      },
      "provider": {
        "label": "Telefonie-Anbieter",
        "sub": "besitzt die Nummer",
        "tag": "SIP-Trunk"
      },
      "agent": {
        "label": "Voice-Agent",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Zahlungsdienst",
        "sub": "PCI-zertifiziert"
      },
      "rules": {
        "label": "Wählregeln",
        "sub": "Einwilligung · DNC · Uhrzeit"
      },
      "list": {
        "label": "Erinnerungsliste",
        "sub": "1.500 Termine morgen"
      },
      "amd": {
        "label": "Mailbox-Erkennung",
        "sub": "hört die ersten ≈ 3 s",
        "tag": "AMD"
      },
      "vm": {
        "label": "Mailbox",
        "sub": "Ansage + Piepton"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "Media-Stream",
      "p-pay": "Kartenziffern",
      "pay-a": "Ergebnis",
      "l-r": "Patienten",
      "r-a": "darf wählen",
      "c-amd": "erste Wörter",
      "amd-p": "Urteil",
      "vm-amd": "Ansage"
    },
    "steps": [
      {
        "title": "Ein Patient ruft die Praxis an",
        "text": [
          "Die Zahnarztkette will ihren Agenten auf den echten Praxisnummern. Ein Patient wählt eine davon. Die Nummer liegt bei einem Telefonie-Anbieter, der abnimmt und einen WebSocket-<b>Media-Stream</b> zu deinem Agenten öffnet.",
          "Was bei dir ankommt: Telefon-Audio mit 8 kHz in 20-ms-Stücken, in beide Richtungen. Die SIP- und RTP-Technik bleibt beim Anbieter."
        ],
        "metrics": [
          {
            "label": "Anrufe / Woche",
            "value": "9.000"
          },
          {
            "label": "Audio",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "klingeln",
          "Anruf",
          "Audio",
          "Antwort"
        ]
      },
      {
        "title": "„Drücken Sie die 2, um eine Rechnung zu zahlen“",
        "text": [
          "Der Agent bietet eine Abkürzung an: „Sagen Sie mir, was Sie brauchen, oder drücken Sie die 2, um eine Rechnung zu zahlen.“ Der Patient drückt 2. Dieser Ton geht nicht an die ASR: Der Anbieter erkennt ihn und schickt ein <b>DTMF-Event</b> über den Stream.",
          "Der Agent bekommt eine Ziffer als Daten, keine Vermutung. Kein „zwei“ vs. „drei“, kein Küchenlärm."
        ],
        "metrics": [
          {
            "label": "Tastenziffer",
            "value": "exakt"
          },
          {
            "label": "ASR nötig",
            "value": "nein"
          }
        ],
        "flows": [
          "Taste 2",
          "Taste 2",
          "Event"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Kartenziffern umgehen die KI",
        "text": [
          "Die Rechnung beträgt 85 $. Der Agent sagt „Tippen Sie Ihre Kartennummer ein, dann #.“ Für diese Sekunden schickt der Anbieter die Tastentöne direkt an einen Zahlungsdienst: <b>sichere Erfassung</b>.",
          "Das LLM, das Transkript und die Aufnahme sehen nur „••••“. Der Agent bekommt „bezahlt, Karte endet auf 4242“ zurück. Sag dem Kunden: Die KI bleibt aus Audits von Kartendaten heraus."
        ],
        "takeaway": "Geheimnisse gehen per Tastatur, und Tastenziffern können am Modell vorbeilaufen.",
        "subs": {
          "agent": "sieht: Karte endet auf 4242"
        },
        "metrics": [
          {
            "label": "Rechnung",
            "value": "85 $"
          },
          {
            "label": "Kartenziffern im Transkript",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "bezahlt ✓"
        ]
      },
      {
        "title": "Ausgehend anrufen, innerhalb der Regeln",
        "text": [
          "Als Nächstes wollen die Praxen Erinnerungsanrufe am Vortag: 1.500 am Tag. Vor jedem <b>ausgehenden Anruf</b> läuft eine Regelprüfung: Der Patient hat Anrufen zugestimmt, steht auf keiner Sperrliste, und es ist bei ihm zwischen 9 und 20 Uhr.",
          "Heute fallen 120 Nummern raus. Gesetze unterscheiden sich je nach Land, also gibt die Rechtsabteilung des Kunden diese Regeln frei."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1.500 · 120 gesperrt"
        },
        "metrics": [
          {
            "label": "Anzurufen",
            "value": "1.500"
          },
          {
            "label": "Gesperrt",
            "value": "120"
          },
          {
            "label": "Gewählt",
            "value": "1.380"
          }
        ],
        "flows": [
          "1.500",
          "1.380 OK"
        ]
      },
      {
        "title": "Mensch oder Maschine? Entscheidung in 3 Sekunden",
        "text": [
          "Der Agent wählt, und jemand nimmt ab. Die <b>Anrufbeantworter-Erkennung</b> hört die ersten ≈ 3 s. Ein Mensch sagt ein kurzes „Hallo?“ und wartet. Eine Ansage redet 10 s oder länger ohne Pause und piept dann.",
          "Hier: „Hallo?“, dann Stille. Ein Mensch, also spricht der Agent sofort; bei einer langen Pause legen Leute auf."
        ],
        "subs": {
          "amd": "kurzes „Hallo?“ + Pause"
        },
        "metrics": [
          {
            "label": "Entscheidung",
            "value": "≈ 3 s"
          },
          {
            "label": "Urteil",
            "value": "Mensch"
          }
        ],
        "flows": [
          "wählen",
          null,
          null,
          "„Hallo?“",
          "Mensch"
        ]
      },
      {
        "title": "Maschine: auf den Piepton warten, kurz halten",
        "text": [
          "Etwa 1 von 3 Anrufen landet auf der Mailbox. Wer über die Ansage redet, schneidet die Nachricht ab, also wartet der Detektor auf den <b>Piepton</b>, dann hinterlässt der Agent eine 15-Sekunden-Nachricht.",
          "Jeder im Haushalt könnte sie hören: Uhrzeit des Termins und eine Rückrufnummer, nie die Behandlung."
        ],
        "subs": {
          "amd": "12 s Ansage + Piepton",
          "vm": "„Termin morgen 10:30, rufen Sie uns an“"
        },
        "metrics": [
          {
            "label": "Mailbox",
            "value": "≈ 1 von 3"
          },
          {
            "label": "Nachricht",
            "value": "15 s"
          }
        ],
        "flows": [
          "Ansage",
          "Maschine",
          "Nachricht"
        ]
      },
      {
        "title": "Ein Agent, alle Telefonfunktionen",
        "text": [
          "Zusammen: Eingehende Anrufe kommen als Media-Stream an, die Tastatur trägt Menüs und Kartenziffern, Erinnerungen respektieren Einwilligung und Uhrzeit, und die Mailbox bekommt eine kurze, diskrete Nachricht.",
          "Nach einem Monat sehen die Praxen die No-Shows von etwa 14% auf 9% fallen. Diese Zahl, nicht die KI, berichtest du dem Kunden."
        ],
        "takeaway": "Telefone bringen ihr eigenes Werkzeug mit: Media-Stream rein, DTMF für Geheimnisse, Regeln vor dem Wählen, AMD vor dem Sprechen.",
        "metrics": [
          {
            "label": "No-Shows",
            "value": "14% → 9%"
          },
          {
            "label": "Erinnerungen / Tag",
            "value": "1.380"
          }
        ],
        "flows": [
          "Audio",
          "bezahlt ✓",
          "wählen",
          "Nachricht"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Voice-Agent eines Energieversorgers muss die 6-stellige Konto-PIN eines Anrufers prüfen. Was sollte der FDE empfehlen?",
        "options": [
          "Den Anrufer sie sagen lassen; moderne ASR ist genau genug",
          "Den Anrufer sie auf der Tastatur eingeben lassen und die Ziffern außerhalb des Transkripts an den Prüfdienst schicken",
          "Den Anrufer sie zweimal sagen lassen und vergleichen",
          "Das LLM die PIN zur Bestätigung vorlesen lassen"
        ],
        "why": "Tastenziffern kommen exakt an und lassen sich am Modell vorbeileiten, sodass Geheimnisse nie in Transkripten, Aufnahmen oder Prompts landen."
      },
      {
        "q": "Der Agent eines Fitnessstudios ruft 800 Mitglieder wegen Verlängerungen an. Bei vielen Anrufen beginnt sein Angebot über einer Mailbox-Ansage, und die gespeicherte Nachricht ist abgeschnitten. Was hilft?",
        "options": [
          "Bei jedem Anruf immer 10 s warten, bevor er spricht",
          "Das Angebot auf 5 Sekunden kürzen",
          "In den ersten Sekunden Mensch vs. Maschine erkennen; bei einer Maschine vor dem Sprechen auf den Piepton warten",
          "Nur Mitglieder ohne Mailbox anrufen"
        ],
        "why": "Mit Anrufbeantworter-Erkennung spricht der Agent Menschen sofort an und hinterlässt bei Maschinen eine saubere Nachricht nach dem Piepton. Eine feste lange Wartezeit lässt echte Menschen auflegen."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Beweisen, dass der Voice-Agent funktioniert, dann den schlechten Anruf fixen",
    "summary": "Der Agent der Zahnarztpraxen wird an 500 simulierten Anrufen und echten Stichproben bewertet, und ein abgebrochener Anruf wird auf die Millisekunde zurückverfolgt und zu einem Test.",
    "nodes": {
      "sim": {
        "label": "Simulierte Anrufer",
        "sub": "LLM-Personas · 500 Skripte"
      },
      "agent": {
        "label": "Buchungsagent",
        "sub": "60 Zahnarztpraxen"
      },
      "score": {
        "label": "Scorecard",
        "sub": "Aufgabenerfolg 88%"
      },
      "review": {
        "label": "Menschliche Prüfung",
        "sub": "50 echte Anrufe pro Woche"
      },
      "trace": {
        "label": "Anruf-Trace",
        "sub": "jedes Event, eine Zeitachse"
      },
      "rec": {
        "label": "Aufnahme",
        "sub": "Stereo · gleiche Uhr"
      },
      "test": {
        "label": "Regressionstest",
        "sub": "Anruf 4127 abspielen"
      }
    },
    "edges": {
      "s-a": "Testanrufe",
      "a-s": "Ergebnisse",
      "a-r": "echte Anrufe",
      "r-s": "Noten",
      "r-t": "markieren",
      "a-t": "Events",
      "rec-t": "synchron",
      "t-x": "Ausschnitt",
      "x-s": "kommt in die Suite"
    },
    "steps": [
      {
        "title": "„Woher wissen wir, dass es funktioniert?“",
        "text": [
          "Der Agent der 60 Zahnarztpraxen ist fertig, und die Praxisinhaber stellen genau diese Frage. Bevor echte Patienten anrufen, lässt du 500 geskriptete Szenarien gegen ihn laufen.",
          "Ein LLM spielt den Patienten, jedes Mal als andere <b>Persona</b>: wütend wegen einer Rechnung, ein Schnellsprecher, ein starker Akzent, ein Anruf aus einem lauten Bus. 88% der Anrufe enden mit der richtigen Buchung."
        ],
        "metrics": [
          {
            "label": "Szenarien",
            "value": "500"
          },
          {
            "label": "Aufgabenerfolg",
            "value": "88%"
          }
        ],
        "flows": [
          "Schnellsprecher",
          "lauter Bus",
          "gebucht?"
        ]
      },
      {
        "title": "Den Score nach Persona aufteilen",
        "text": [
          "Ein Durchschnitt versteckt, wo es scheitert. Die Scorecard erfasst auch die Latenz bei p50 und p95, behandelte Unterbrechungen, die Weiterleitungsquote und die <b>WER</b> (Wortfehlerrate: der Anteil der Wörter, die die ASR falsch erkannt hat).",
          "Nach Persona aufgeteilt kommen Schnellsprecher nur auf 71% Erfolg. Ihre WER ist in Ordnung, die Wörter wurden also gehört. Etwas anderes geht kaputt."
        ],
        "takeaway": "Berichte den Score pro Persona, nicht nur den Durchschnitt.",
        "subs": {
          "score": "Schnellsprecher: 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Alle Personas",
            "value": "88%"
          },
          {
            "label": "Schnellsprecher",
            "value": "71%"
          },
          {
            "label": "WER Schnellsprecher",
            "value": "5%"
          }
        ],
        "flows": [
          "Schnellsprecher ✕",
          "Akzent ✓"
        ],
        "callout": "p50 640 ms · p95 1,3 s · Weiterleitungen 9%"
      },
      {
        "title": "Echte Patienten sind keine Skripte",
        "text": [
          "Nach dem Launch hört sich ein Mensch 50 echte Anrufe pro Woche an und bewertet sie nach derselben Rubrik. Diese <b>menschliche Prüfung</b> findet, was Skripte nie ausprobieren, und prüft, ob der LLM-Judge mit Menschen übereinstimmt (bei etwa 92% der Anrufe).",
          "Diese Woche markiert der Prüfer Anruf 4127: Eine Patientin wurde unterbrochen, während sie eine Versichertennummer vorlas."
        ],
        "metrics": [
          {
            "label": "Geprüfte echte Anrufe",
            "value": "50 / Woche"
          },
          {
            "label": "Judge stimmt zu",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "Anruf 4127",
          "Fehler"
        ],
        "callout": "„Ich war noch nicht fertig!“ · Anruf 4127"
      },
      {
        "title": "Den Trace von Anruf 4127 öffnen",
        "text": [
          "Jeder Anruf schreibt einen <b>Trace</b>: ASR-Teil- und Endergebnisse, Turn-Entscheidungen, was das LLM bekam und sagte, Tool-Aufrufe, TTS-Start und -Stopp, Barge-ins, jeweils mit Zeitstempel.",
          "Er teilt sich eine Uhr mit der Aufnahme, also kannst du durch die Zeitachse scrollen und genau die Sekunde hören, die du gerade ansiehst."
        ],
        "subs": {
          "trace": "214 Events · 3 min 10 s"
        },
        "metrics": [
          {
            "label": "Events im Trace",
            "value": "214"
          },
          {
            "label": "Anrufdauer",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "Events",
          "Audio"
        ]
      },
      {
        "title": "Den Moment finden, in dem es brach",
        "text": [
          "Bei 41,2 s lautet das ASR-Teilergebnis „Versichertennummer 4471 82“. Die Patientin hält inne, um die Karte zu lesen, und 450 ms später sagt der Turn-Detektor „fertig“: das Schnellsprecher-Limit aus dem dynamischen Endpointing.",
          "Das LLM bekommt 6 Ziffern und antwortet „Diese Nummer scheint zu kurz“. Im Audio beginnt der Rest der Nummer 120 ms später. Das ist die <b>Grundursache</b>, nicht das LLM."
        ],
        "takeaway": "Finde das erste falsche Event auf der Zeitachse; alles danach ist ein Symptom.",
        "subs": {
          "trace": "41,65 s: Turn-Ende ✕",
          "rec": "„…0935“ bei 41,77 s"
        },
        "metrics": [
          {
            "label": "Stille vor Abbruch",
            "value": "450 ms"
          },
          {
            "label": "Gehörte Ziffern",
            "value": "6 von 10"
          }
        ],
        "callout": "41,20 s ASR: „4471 82“ · 41,65 s Turn endet nach 450 ms Ruhe"
      },
      {
        "title": "Den schlechten Anruf in einen Test verwandeln",
        "text": [
          "Schneide das Audio dieses Turns aus und speichere es als <b>Regressionstest</b>: Spiel es ab und prüfe, dass der Turn nicht endet, bevor alle 10 Ziffern da sind. Heute schlägt er fehl.",
          "Der Fix: Sag dem Turn-Detektor, dass eine 10-stellige Nummer erwartet wird. Der Test besteht, kommt als Szenario 501 in die Suite und läuft bei jeder Änderung. Der Erfolg bei Schnellsprechern steigt auf 90%."
        ],
        "takeaway": "Jeder schlechte Anruf, den du fixt, wird zu einem Test, damit derselbe Bug nicht unbemerkt zurückkommt.",
        "subs": {
          "trace": "Anruf 4127 → Test",
          "sim": "LLM-Personas · 501 Skripte",
          "test": "10 Ziffern vor „fertig“ ✓",
          "score": "Schnellsprecher: 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Suite",
            "value": "501 Szenarien"
          },
          {
            "label": "Schnellsprecher",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "Ausschnitt 41–45 s",
          "Szenario 501",
          "abspielen"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Voice-Agent eines Hotels besteht 93% der simulierten Anrufe, trotzdem beschweren sich Gäste, dass er sie beim Buchstabieren ihres Nachnamens unterbricht. Was ist der beste nächste Schritt?",
        "options": [
          "Mehr wütende Personas in den Simulator aufnehmen",
          "Trace und Aufnahme eines beanstandeten Anrufs öffnen, finden, wann der Turn endete, und diesen Turn als Regressionstest speichern",
          "Auf ein größeres LLM wechseln",
          "Dem Hotel sagen, dass 93% gut genug sind"
        ],
        "why": "Beschwerden zeigen auf echte Fehler, die die Skripte übersehen haben. Der Trace zeigt das erste falsche Event, und der Ausschnitt verhindert, dass es zurückkommt."
      },
      {
        "q": "Der Agent einer Bank hat insgesamt 90% Erfolg bei simulierten Anrufen, aber nur 64% bei der Persona „laute Straße“. Welche Kennzahl prüfst du für diese Anrufe zuerst?",
        "options": [
          "Weiterleitungsquote",
          "p50-Latenz",
          "Wortfehlerrate",
          "Kosten pro Minute"
        ],
        "why": "Lärm schadet vor allem dem, was die ASR hört. Eine hohe WER bei dieser Persona zeigt dir, dass der Agent auf falsche Wörter reagiert."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Live-Anrufe im großen Maßstab: Guardrails, Kapazität, Kosten pro Minute",
    "summary": "Bring den Schadenagenten des Versicherers vom Pilot auf 2.000 gleichzeitige Anrufe: jeden gesprochenen Satz absichern, Gespeichertes schwärzen, auf die Spitze auslegen und jede Minute bepreisen.",
    "nodes": {
      "caller": {
        "label": "Anrufer",
        "sub": "60.000 Anrufe am Tag"
      },
      "asr": {
        "label": "ASR",
        "sub": "Sprache → Text",
        "tag": "Sprache zu Text"
      },
      "llm": {
        "label": "LLM",
        "sub": "schreibt die Antwort"
      },
      "guard": {
        "label": "Output-Guard",
        "sub": "prüft jeden Satz",
        "tag": "Guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "Text → Sprache",
        "tag": "Text zu Sprache"
      },
      "human": {
        "label": "Schadenregulierer",
        "sub": "übernimmt Fälle außerhalb"
      },
      "store": {
        "label": "Aufnahmen",
        "sub": "Audio + Transkripte, jahrelang"
      },
      "cost": {
        "label": "Kosten pro Minute",
        "sub": "≈ 0,09 $ · Mensch ≈ 1 $"
      }
    },
    "edges": {
      "c-a": "Audio",
      "a-l": "Text",
      "l-t": "Antwort",
      "g-t": "geprüft",
      "t-c": "Stimme",
      "g-h": "außerhalb"
    },
    "groups": {
      "session": "eine Session pro Live-Anruf (×2.000 zur Spitze)"
    },
    "steps": [
      {
        "title": "Vom Pilot auf jede Schadenhotline",
        "text": [
          "Der Schadenagent des Kfz-Versicherers hat den Pilot bestanden. Jetzt geht er auf jeder Leitung live: etwa 60.000 Anrufe am Tag und nach einem Hagelsturm bis zu 2.000 <b>gleichzeitige Anrufe</b>.",
          "Vor dem Launch fragen Anwalt und CFO des Versicherers drei Dinge: Ist es sicher? Hält es die Spitze aus? Was kostet eine Minute?"
        ],
        "metrics": [
          {
            "label": "Anrufe / Tag",
            "value": "60.000"
          },
          {
            "label": "Spitze gleichzeitig",
            "value": "2.000"
          }
        ],
        "flows": [
          "Anruf",
          "Text",
          "Antwort",
          "Stimme"
        ]
      },
      {
        "title": "Gesprochenes lässt sich nicht zurückholen",
        "text": [
          "Eine Chat-App kann eine schlechte Antwort löschen. Ein Voice-Agent nicht: Sobald die TTS es sagt, hat der Anrufer es gehört. Also sitzt ein <b>Output-Guard</b> zwischen LLM und TTS und prüft jeden Satz, während er gestreamt wird.",
          "Er muss schnell sein: Regeln plus ein kleiner Klassifikator, etwa 40 ms pro Satz. Ein zweites großes LLM würde das Latenzbudget sprengen."
        ],
        "takeaway": "Prüfe, bevor du sprichst: Am Telefon gibt es kein Rückgängig.",
        "subs": {
          "guard": "≈ 40 ms pro Satz"
        },
        "metrics": [
          {
            "label": "Guard-Prüfung",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "Satz 1",
          "ok"
        ]
      },
      {
        "title": "„Muss ich zum Arzt?“",
        "text": [
          "Ein Fahrer fragt: „Mein Nacken tut weh, muss ich zum Arzt?“ Das LLM beginnt: „Das ist wahrscheinlich nur ein Schleudertrauma…“. Der Guard setzt <b>Themengrenzen</b> durch: keine medizinische oder rechtliche Beratung. Er verwirft diesen Satz.",
          "Die TTS sagt stattdessen: „Verletzungen kann ich nicht beurteilen. Wenn es dringend ist, rufen Sie 911 an. Ich verbinde Sie jetzt mit einem Sachbearbeiter.“ Und der Warm Transfer, den du gebaut hast, übernimmt."
        ],
        "metrics": [
          {
            "label": "Unsichere Sätze gesagt",
            "value": "0"
          }
        ],
        "flows": [
          "Schleudertrauma…",
          "sicherer Satz",
          "weiterleiten"
        ],
        "callout": "✕ „wahrscheinlich nur ein Schleudertrauma“ (medizinisch)"
      },
      {
        "title": "Schwärzen, bevor du speicherst",
        "text": [
          "Anrufer lesen Kartennummern, Geburtsdaten und Kennzeichen vor. Der Versicherer bewahrt Aufnahmen und Transkripte jahrelang für Streitfälle auf, im Rohzustand also ein Datenleck mit Ansage.",
          "<b>Schwärzung</b> maskiert diese Stellen im Transkript und überpiept sie im Audio, bevor etwas gespeichert wird. Nur das Schadensystem bekommt die echten Werte, über seine eigene API."
        ],
        "subs": {
          "store": "PII vor dem Speichern maskiert"
        },
        "metrics": [
          {
            "label": "Gespeicherte Roh-PII",
            "value": "0"
          }
        ],
        "flows": [
          "Karte 4111…"
        ],
        "callout": "Karte [GESCHWÄRZT] · Geb. [GESCHWÄRZT]"
      },
      {
        "title": "2.000 Anrufe gleichzeitig",
        "text": [
          "Jeder Live-Anruf hält für seine ganze Dauer eine <b>Session</b>: einen offenen Audio-Stream plus ASR-, LLM- und TTS-Streams. Worker skalieren automatisch nach Live-Sessions, in zwei Regionen nah an den Anrufern.",
          "Die Falle: Das TTS-Konto erlaubt nur 1.000 Streams. Im Sturm würde die Hälfte der Anrufer Stille hören. Heb vor dem Launch das Kontingent jedes Anbieters über die Spitze."
        ],
        "takeaway": "Leg auf die Spitze aus, nicht auf den Durchschnitt, und prüf die Limits jedes Anbieters.",
        "subs": {
          "caller": "2.000 gerade in der Leitung",
          "tts": "Kontingent 1.000 → 2.500"
        },
        "metrics": [
          {
            "label": "Live-Sessions",
            "value": "2.000"
          },
          {
            "label": "TTS-Kontingent",
            "value": "1.000 → 2.500"
          }
        ],
        "flows": [
          "Anruf",
          "Stimme"
        ]
      },
      {
        "title": "Eine Minute bepreisen",
        "text": [
          "Stapel die <b>Kosten pro Minute</b>: Telefonleitung ≈ 0,01 $, ASR ≈ 0,01 $, LLM ≈ 0,02 $, TTS ≈ 0,03 $, Server ≈ 0,02 $. Etwa 0,09 $, gegenüber rund 1 $ für einen menschlichen Mitarbeiter.",
          "Anrufe dauern etwa 4 Minuten, das sind 240.000 Minuten am Tag. Jeder Cent pro Minute sind 2.400 $ am Tag."
        ],
        "subs": {
          "caller": "Telefonleitung 0,01 $/min",
          "asr": "0,01 $/min",
          "llm": "0,02 $/min",
          "tts": "0,03 $/min (größter Posten)"
        },
        "metrics": [
          {
            "label": "Pro Minute",
            "value": "≈ 0,09 $"
          },
          {
            "label": "Minuten / Tag",
            "value": "240.000"
          }
        ],
        "flows": [
          "0,01 $",
          "0,01 $",
          "0,02 $",
          "0,03 $"
        ]
      },
      {
        "title": "An den Kostenhebeln ziehen",
        "text": [
          "Fang mit dem größten Posten an. Eine günstigere Stimme, Antworten mit 2 statt 4 Sätzen und zwischengespeichertes Audio für Begrüßung und Füllsätze senken die TTS von 0,03 $ auf 0,01 $. Ein kleines Modell für einfache Turns („ja“, ein Datum) halbiert das LLM.",
          "Diese <b>Kostenhebel</b> bringen eine Minute auf etwa 0,06 $: rund 7.200 $ am Tag gespart."
        ],
        "takeaway": "Absichern vor dem Sprechen, schwärzen vor dem Speichern, auf die Spitze auslegen und jede Minute bepreisen.",
        "subs": {
          "llm": "kleines Modell für einfache Turns · 0,01 $",
          "tts": "günstiger, kürzer · 0,01 $",
          "cost": "0,09 $ → ≈ 0,06 $"
        },
        "metrics": [
          {
            "label": "Pro Minute",
            "value": "≈ 0,06 $"
          },
          {
            "label": "Gespart / Tag",
            "value": "≈ 7.200 $"
          }
        ],
        "flows": [
          "0,01 $",
          "einfacher Turn"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Voice-Agent einer Bank schickt jede ganze Antwort an ein großes Prüf-LLM, bevor die TTS sie spricht. Anrufer warten jetzt 1,8 s auf jede Antwort. Was solltest du ändern?",
        "options": [
          "Die Prüfung entfernen; das Haupt-LLM ist schon aligned",
          "Stattdessen das Transkript nach dem Anruf prüfen",
          "Jeden Satz beim Streamen mit schnellen Regeln und einem kleinen Klassifikator prüfen, vor der TTS",
          "Die TTS sofort sprechen lassen und sich entschuldigen, falls der Prüfer später etwas markiert"
        ],
        "why": "Gesprochene Worte lassen sich nicht zurücknehmen, also muss die Prüfung vor der TTS passieren, aber pro Satz billig genug sein, um das Latenzbudget zu halten."
      },
      {
        "q": "Ein Hotelbuchungsagent kostet 0,12 $ pro Minute: Telefon 0,01 $, ASR 0,01 $, LLM 0,02 $, TTS 0,06 $, Server 0,02 $. Welche Änderung probierst du zuerst?",
        "options": [
          "Auf eine günstigere ASR wechseln",
          "Zu einem anderen Telefonanbieter wechseln",
          "Bei jedem Turn ein kleineres LLM nutzen",
          "Kürzere Antworten, eine günstigere Stimme und zwischengespeicherte häufige Sätze"
        ],
        "why": "Geh zuerst den größten Posten an. Hier ist die TTS die Hälfte der Kosten, und sie wächst mit der Zahl der Wörter, die der Agent sagt."
      }
    ]
  }
});
