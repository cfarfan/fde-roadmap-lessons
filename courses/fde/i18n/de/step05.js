// Deutsch: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Wie eine RAG-Antwort entsteht",
    "summary": "Verfolge eine Support-Frage durch Indexierung, Retrieval und eine fundierte Antwort.",
    "nodes": {
      "docs": {
        "label": "Hilfecenter + Tickets",
        "sub": "12.000 Seiten",
        "tag": "Kundendaten"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "je ~400 Tokens"
      },
      "embed1": {
        "label": "Embedding-Modell",
        "sub": "Text → 1.024 Zahlen"
      },
      "vdb": {
        "label": "Vektor-DB",
        "sub": "61.000 Vektoren",
        "tag": "Vektor-DB"
      },
      "user": {
        "label": "Support-Mitarbeiter",
        "sub": "„Kann ich nach 30 Tagen kündigen?“"
      },
      "app": {
        "label": "RAG-Service",
        "sub": "dein Code"
      },
      "embed2": {
        "label": "Embedding-Modell",
        "sub": "gleiches Modell"
      },
      "llm": {
        "label": "LLM",
        "sub": "schreibt die Antwort"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "Frage + Top-4-Chunks"
      }
    },
    "edges": {
      "d-c": "teilen",
      "c-e": "embedden",
      "e-v": "speichern",
      "u-a": "Frage",
      "a-e": "Query embedden",
      "e2-v": "nächste Nachbarn",
      "v-ctx": "Top-4-Chunks",
      "llm-a": "Antwort + Quellen",
      "a-u": "Antwort"
    },
    "groups": {
      "idx": "Indexierung · läuft vorab",
      "query": "Beantworten · läuft pro Frage"
    },
    "steps": [
      {
        "title": "Der Kunde hat das Wissen, das Modell nicht",
        "text": [
          "Ein Versicherer will einen Assistenten für sein Support-Team. Die Antworten stecken in 12.000 Hilfecenter-Seiten und alten Tickets, auf die kein öffentliches Modell trainiert wurde.",
          "<b>RAG</b> (Retrieval-Augmented Generation) löst das, ohne irgendetwas zu trainieren: zuerst die relevanten Passagen finden, dann sie dem Modell mit der Frage übergeben."
        ],
        "takeaway": "RAG = erst nachschlagen, dann aus dem Gefundenen antworten."
      },
      {
        "title": "Einmal indexieren: teilen, embedden, speichern",
        "text": [
          "Vorab zerlegt ein Chunker jede Seite in Passagen von ein paar hundert Tokens. Ein <b>Embedding-Modell</b> macht aus jeder Passage einen Vektor: eine Liste von Zahlen, in der ähnliche Bedeutungen nah beieinander landen.",
          "Die Vektoren kommen in eine Vektordatenbank. Das läuft als Batch-Job und erneut, wann immer sich Dokumente ändern."
        ],
        "metrics": [
          {
            "label": "Seiten",
            "value": "12.000"
          },
          {
            "label": "Chunks",
            "value": "61.000"
          }
        ],
        "flows": [
          "Seite",
          "Chunk",
          "Vektor"
        ]
      },
      {
        "title": "Eine Frage kommt an",
        "text": [
          "Ein Support-Mitarbeiter fragt: „Kann ein Kunde nach 30 Tagen kündigen?“ Die Anfrage geht an deinen <b>RAG-Service</b>, den Code, den ein FDE meist vor Ort schreibt."
        ],
        "flows": [
          "F"
        ]
      },
      {
        "title": "Die Frage embedden und nach Bedeutung suchen",
        "text": [
          "Der Service embeddet die Frage mit <b>demselben</b> Embedding-Modell, das für die Dokumente verwendet wurde, sodass beide im selben Vektorraum liegen.",
          "Die Vektordatenbank liefert die Chunks, deren Vektoren dem Vektor der Frage am nächsten liegen. Das klappt auch bei unterschiedlicher Formulierung („kündigen“ vs. „den Vertrag beenden“)."
        ],
        "metrics": [
          {
            "label": "Suchzeit",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "F",
          "Vektor"
        ]
      },
      {
        "title": "Den Prompt aus den Top-Ergebnissen bauen",
        "text": [
          "Die vier am besten passenden Chunks werden neben die Frage in den Prompt eingefügt, mit einer Anweisung: <b>Antworte nur aus diesen Passagen und zitiere sie</b>."
        ],
        "flows": [
          "4 Chunks"
        ],
        "callout": "Kündigungsregeln §4.2, FAQ #118, Ticket 88213, AGB S. 3"
      },
      {
        "title": "Das LLM antwortet aus den Passagen",
        "text": [
          "Das Modell liest die Frage und die abgerufenen Passagen und schreibt eine Antwort, die auf ihre Quellen verweist. Es erinnert sich nicht an Trainingsdaten; <b>es liest, was du ihm gegeben hast</b>."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Generierung",
            "value": "1,8 s"
          }
        ],
        "flows": [
          "Prompt",
          "Antwort"
        ]
      },
      {
        "title": "Antworten mit Quellen und wissen, wo es bricht",
        "text": [
          "Der Mitarbeiter bekommt eine Antwort plus Links zu §4.2 der Regeln, damit er sie prüfen kann. Wenn eine RAG-Antwort falsch ist, ist es meist ein <em>Retrieval</em>-Problem (der richtige Chunk kam nie zurück), kein Modellproblem.",
          "Deshalb behandeln die nächsten Lektionen Chunking, hybride Suche und Reranking, und deshalb evaluiert Schritt 8 das Retrieval separat."
        ],
        "takeaway": "Debugge RAG zuerst von der Retrieval-Seite: Hat die richtige Passage den Prompt erreicht?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Assistent hat eine falsche Antwort zu Kündigungen gegeben. Was prüfst du zuerst?",
        "options": [
          "Auf ein größeres LLM wechseln",
          "Ob der richtige Chunk der Regeln unter den abgerufenen Top-Ergebnissen war",
          "Die Temperature erhöhen",
          "Das Modell auf das Hilfecenter fine-tunen"
        ],
        "why": "Die meisten RAG-Fehler sind Retrieval-Fehler. Wenn die Passage nie im Prompt ankam, kann kein Modell daraus antworten."
      }
    ]
  },
  "embedding-models-ann-hnsw": {
    "title": "Embedding-Modelle und schnelle Vektorsuche (ANN, HNSW)",
    "summary": "Eine Handy-Reparaturkette durchsucht 5 Millionen Chunks per Text oder Foto: wie das Embedding-Modell seinen Raum gelernt hat und wie HNSW die nächsten Chunks in 5 ms statt 400 findet.",
    "nodes": {
      "pairs": {
        "label": "Passende Paare",
        "sub": "Frage ↔ ihre Antwort",
        "tag": "Trainingsdaten"
      },
      "q": {
        "label": "Techniker",
        "sub": "„grüne Streifen nach Sturz“"
      },
      "photo": {
        "label": "Handyfoto",
        "sub": "Display gesprungen, kein Text",
        "tag": "Foto-Query"
      },
      "enc": {
        "label": "Embedding-Modell",
        "sub": "Encoder · je 1 Vektor"
      },
      "vdb": {
        "label": "Vektordatenbank",
        "sub": "5.000.000 Vektoren",
        "tag": "Vektor-DB"
      },
      "a2": {
        "label": "Einstiegspunkt",
        "sub": "„Handyreparatur“",
        "tag": "Vektor"
      },
      "b2": {
        "label": "Display-Knoten",
        "sub": "„Displayprobleme“",
        "tag": "Vektor"
      },
      "b1": {
        "label": "Display-Knoten",
        "sub": "gleicher Vektor",
        "tag": "Vektor"
      },
      "c1": {
        "label": "OLED-Fehler",
        "sub": "„Streifen, Flackern“",
        "tag": "Vektor"
      },
      "c0": {
        "label": "OLED-Fehler",
        "sub": "kurze Links",
        "tag": "Vektor"
      },
      "d0": {
        "label": "Anleitung 4471",
        "sub": "OLED-Panel tauschen",
        "tag": "nächster"
      },
      "knobs": {
        "label": "Index-Einstellungen",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "weiter Sprung",
      "b-c": "Hop",
      "c-d": "feiner Schritt"
    },
    "groups": {
      "l2": "Ebene 2 · dünn, weite Sprünge",
      "l1": "Ebene 1 · dichter",
      "l0": "Ebene 0 · vollständig"
    },
    "steps": [
      {
        "title": "5 Millionen Chunks, eine Frage",
        "text": [
          "Eine Handy-Reparaturkette will, dass ihre 600 Filialen 5 Millionen Chunks aus Reparaturanleitungen und alten Tickets durchsuchen. Ein Techniker tippt „grüne Streifen nach Sturz“.",
          "Vektoren kennst du aus Schritt 2. Die Maschine, die sie erzeugt, ist ein <b>Encoder</b>: ein Transformer, der den ganzen Text liest und pro Chunk oder Query einen Vektor ausgibt, 1.024 Zahlen."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5.000.000"
          },
          {
            "label": "Zahlen pro Vektor",
            "value": "1.024"
          }
        ],
        "flows": [
          "Text",
          "1.024 Zahlen"
        ]
      },
      {
        "title": "Wie es gelernt hat: passende Paare",
        "text": [
          "Niemand hat diese Zahlen von Hand gesetzt. Der Encoder wurde auf Millionen passender Paare trainiert, etwa einer Frage und dem Artikel, der sie beantwortet. Dieses <b>kontrastive Training</b> zieht jedes Paar zusammen und schiebt Unpassendes auseinander.",
          "Deshalb müssen Queries und Chunks dasselbe Modell nutzen: Ein anderes Modell hat einen anderen Raum. Ein Modellwechsel heißt, alle 5 Millionen Chunks neu zu embedden."
        ],
        "takeaway": "Ein Modell für Chunks und Queries. Wechselst du es, embedde alles neu.",
        "flows": [
          "passt → näher",
          "passt nicht → weg"
        ],
        "callout": "„Streifen auf Display nach Sturz“ ↔ „OLED-Panel tauschen“"
      },
      {
        "title": "Ein Foto kann die Query sein",
        "text": [
          "Jetzt fotografiert der Techniker einfach das kaputte Handy. Ein <b>Bild-Embedding</b>-Modell, trainiert auf Fotos mit Bildunterschriften, legt Bilder und Text in einen gemeinsamen Raum.",
          "Der Vektor des Fotos landet neben dem Text von Anleitung 4471, „OLED-Panel tauschen“, also kommt die richtige Anleitung zurück, ohne dass ein Wort getippt wurde."
        ],
        "metrics": [
          {
            "label": "Query",
            "value": "Foto"
          },
          {
            "label": "Top-Treffer",
            "value": "Anleitung 4471"
          }
        ],
        "flows": [
          "Foto",
          "Vektor"
        ],
        "callout": "Top-Treffer: Anleitung 4471, OLED-Panel tauschen"
      },
      {
        "title": "Exakte Suche liest jeden Vektor",
        "text": [
          "„Am nächsten“ verbirgt Kosten. <b>Exakte Suche</b> (Brute Force) vergleicht die Query mit allen 5 Millionen Vektoren: etwa 5 Milliarden Multiplikationen, bei jeder Query.",
          "Das Ergebnis ist perfekt und dauert etwa 400 ms. Wenn 600 Filialen gleichzeitig suchen, stauen sich die Anfragen, und der Assistent wirkt langsam."
        ],
        "subs": {
          "vdb": "prüft alle 5.000.000"
        },
        "metrics": [
          {
            "label": "Geprüfte Vektoren",
            "value": "5.000.000"
          },
          {
            "label": "Latenz",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "Query"
        ],
        "callout": "5.000.000 × 1.024 ≈ 5 Milliarden Multiplikationen"
      },
      {
        "title": "Approximativ: fast alles überspringen",
        "text": [
          "<b>Approximate Nearest Neighbor</b> (ANN) baut einmal einen Index und prüft dann pro Query nur ein paar tausend vielversprechende Vektoren.",
          "Dabei kann ein echter Nachbar fehlen: Von den echten Top 100 findet sie etwa 98. Dafür dauert eine Suche etwa 5 ms statt 400. Für einen Reparatur-Assistenten ist das ein leichter Tausch."
        ],
        "takeaway": "ANN opfert ein wenig Recall für viel Geschwindigkeit.",
        "subs": {
          "vdb": "ANN-Index · prüft ≈ 2.000"
        },
        "metrics": [
          {
            "label": "Geprüfte Vektoren",
            "value": "≈ 2.000"
          },
          {
            "label": "Latenz",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "Query"
        ]
      },
      {
        "title": "HNSW: Ebene für Ebene heranzoomen",
        "text": [
          "Der verbreitetste ANN-Index ist <b>HNSW</b>, ein Graph in Ebenen. Die dünne oberste Ebene verbindet wenige Vektoren mit weiten Sprüngen; die unterste enthält alle 5 Millionen mit kurzen Links.",
          "Die Query startet am Einstiegspunkt, springt zum jeweils näheren Nachbarn und steigt eine Ebene ab, wenn keiner näher ist. Jede Ebene grenzt die Suche weiter ein."
        ],
        "takeaway": "Oben weite Sprünge, unten feine Schritte.",
        "metrics": [
          {
            "label": "Geprüfte Vektoren",
            "value": "≈ 2.000"
          },
          {
            "label": "Latenz",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "Query",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Auf den Queries des Kunden tunen",
        "text": [
          "Zwei Regler bestimmen den Tausch: <code>M</code>, Links pro Vektor (mehr Speicher, bessere Wege), und <code>ef</code>, Kandidaten während der Suche (langsamer, höherer Recall).",
          "Miss <b>Recall@k</b>: Wie viele der exakten Top 10 hat HNSW geliefert? Lass 500 echte Queries auf beide Arten laufen und nimm das kleinste <code>ef</code>, das das Ziel schafft, hier 97 %."
        ],
        "takeaway": "Nie mit Index-Defaults live gehen: Recall@k auf echten Queries testen und die Einstellung wählen.",
        "subs": {
          "knobs": "M 16 · ef 100 → Recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99,6 % · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Bank behält ihre 2 Millionen gespeicherten Vektoren, embeddet Queries aber mit einem neueren, besseren Modell. Was passiert mit der Suche?",
        "options": [
          "Die Ergebnisse werden besser, weil das Query-Modell besser ist",
          "Nur die Latenz ändert sich; die Ergebnisse bleiben gleich",
          "Die Ergebnisse werden größtenteils irrelevant: Query- und Chunk-Vektoren teilen keinen Raum mehr",
          "Recall@10 steigt, weil ANN ohnehin approximativ ist"
        ],
        "why": "Jedes Modell hat seine eigenen Koordinaten. Queries und Chunks müssen aus demselben Modell kommen, also heißt ein Modellwechsel, die ganze Sammlung neu zu embedden."
      },
      {
        "q": "Die HNSW-Suche eines Händlers antwortet in 3 ms, aber Recall@10 auf 500 Test-Queries liegt bei 88 %. Ziel sind 97 %, und die Latenz darf bis 20 ms steigen. Was probierst du zuerst?",
        "options": [
          "ef erhöhen und Recall@10 erneut messen",
          "Auf exakte Suche über alle Vektoren umstellen",
          "Jedes Dokument in kleinere Chunks neu zerlegen",
          "Top 5 statt Top 10 zurückgeben"
        ],
        "why": "ef bestimmt, wie viele Kandidaten die Suche behält. Es gibt Luft bei der Latenz, also tausch etwas davon gegen Recall und bestätige es mit denselben Test-Queries."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: Wie du teilst, entscheidet, was du findest",
    "summary": "Repariere einen Bank-Assistenten, der die Gebühren der falschen Karte nennt, indem du änderst, wie Dokumente zerschnitten werden.",
    "nodes": {
      "doc": {
        "label": "Karten-AGB (PDFs)",
        "sub": "38 Produkte · 900 Seiten",
        "tag": "Kundendaten"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "alle 400 Tokens"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "„...Platinum Card. 5. Gebühren und Entgelte. Die folgenden Gebühren gelten für...“"
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "„| Verspätete Zahlung | 39 $ | Rücklastschrift | 29 $ |...“"
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "„...Auslandseinsatzentgelt 2,5%. 6. Prämien...“"
      },
      "q": {
        "label": "Frage",
        "sub": "„Mahngebühr der Platinum-Karte?“"
      },
      "ctxw": {
        "label": "Kontext-Schreiber",
        "sub": "LLM, ein Aufruf pro Chunk"
      }
    },
    "edges": {
      "d-c": "teilen",
      "q-2": "Top-Treffer?",
      "ch-w": "Chunk + Dok.",
      "w-3": "+ 1 Zeile"
    },
    "steps": [
      {
        "title": "Vor der Suche entscheidet jemand, wo geschnitten wird",
        "text": [
          "Eine Privatkundenbank will, dass ihr Contact-Center-Assistent Gebührenfragen aus den Bedingungen ihrer 38 Karten- und Kreditprodukte beantwortet, etwa 900 Seiten PDF.",
          "Nichts wird am Stück embeddet. Ein Chunker schneidet jedes Dokument zuerst in Stücke, und jedes Stück wird für sich durchsucht. Der Schnitt entscheidet, was eine Suche finden kann."
        ],
        "takeaway": "Ein Chunk ist die Einheit des Retrievals: Er muss für sich allein Sinn ergeben.",
        "metrics": [
          {
            "label": "Seiten",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Chunks fester Größe zerschneiden die Bedeutung",
        "text": [
          "Die erste Version schneidet alle 400 Tokens, egal wo das landet. Chunk 212 enthält die Gebührentabelle, aber die Wörter „Platinum Card“ sind in Chunk 211 gelandet.",
          "Bei der Frage nach der Mahngebühr der Platinum-Karte liefert die Suche einen Chunk mit „39 $“ und ohne Produktnamen. Er rankt nicht höher als die Tabelle der Gold-Karte, und der Assistent nennt in 1 von 4 Fällen die falsche."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "61%"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Eine Gebührentabelle ohne Produktnamen"
      },
      {
        "title": "Overlap hilft Sätzen, nicht der Struktur",
        "text": [
          "Eine übliche erste Lösung ist Overlap: Jeder Chunk wiederholt die letzten 60 Tokens des vorherigen, sodass ein an einer Grenze zerschnittener Satz irgendwo vollständig auftaucht.",
          "Das rettet zerschnittene Sätze, aber die Überschrift steht 300 Tokens über der Tabelle, immer noch außer Reichweite. Overlap ist eine günstige Versicherung, keine Heilung."
        ],
        "subs": {
          "chunker": "400 Tokens · 60 Overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunks",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Strukturbewusstes Chunking",
        "text": [
          "Parse stattdessen die Struktur des Dokuments: Teile an Überschriften und Abschnitten und zerteile nie eine Tabelle. Jeder Chunk trägt seinen Überschriftenpfad mit, etwa „Platinum Card › 5. Gebühren › Verspätete Zahlung“.",
          "Gescannte PDFs brauchen zuerst OCR, damit der Parser Überschriften und Tabellenränder sieht. Das ist in einem echten Projekt oft der langsamste Teil."
        ],
        "takeaway": "Schneide dort, wo der Autor geschnitten hat: Abschnitte, Listeneinträge, ganze Tabellen.",
        "subs": {
          "chunker": "nach Abschnitt, Tabellen ganz",
          "c1": "Platinum Card › 4. Zinsen › Effektivzins Käufe 24,9%...",
          "c2": "Platinum Card › 5. Gebühren › Verspätete Zahlung 39 $, Rücklastschrift 29 $",
          "c3": "Platinum Card › 5. Gebühren › Auslandseinsatz 2,5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "Treffer"
        ]
      },
      {
        "title": "Contextual Retrieval: eine Zeile Kontext ergänzen",
        "text": [
          "Manche Chunks verlieren außerhalb ihres Umfelds trotzdem ihre Bedeutung: „Diese Gebühr entfällt im ersten Jahr“ (welche Gebühr? welche Karte?). Also liest vor dem Embedding ein LLM jeden Chunk zusammen mit seinem ganzen Dokument und schreibt einen kurzen Satz, der ihn einordnet.",
          "Dieser Satz wird mit dem Chunk gespeichert, sowohl im Vektor- als auch im Keyword-Index. Das kostet beim Indexieren einen günstigen LLM-Aufruf pro Chunk, und Prompt Caching auf dem Dokument hält diese Kosten niedrig."
        ],
        "subs": {
          "c3": "[AGB Platinum Card, 2026, Abschnitt Gebühren] Diese Gebühr entfällt im ersten Jahr."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Indexierungskosten",
            "value": "≈ 18 $ einmalig"
          }
        ],
        "flows": [
          "Chunk",
          "+ Kontext"
        ]
      },
      {
        "title": "Wähle durch Messen, nicht nach Faustregel",
        "text": [
          "Kleine Chunks treffen präzise, tragen aber wenig Kontext; große Chunks tragen Kontext, verwässern aber das Embedding und füllen den Prompt. Irgendwo zwischen 300 und 800 Tokens ist ein üblicher Start.",
          "Der FDE entscheidet das mit Daten: 100 echte Fragen aus Anrufprotokollen, jede mit der Passage, die sie beantwortet, und Recall@5 für jede Chunking-Variante."
        ],
        "takeaway": "Bau zuerst ein kleines Frage-Set; dann wird Chunking zu einer messbaren Entscheidung.",
        "metrics": [
          {
            "label": "Fest 400",
            "value": "61%"
          },
          {
            "label": "Nach Abschnitt",
            "value": "78%"
          },
          {
            "label": "+ Kontextzeile",
            "value": "89%"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Die Suche liefert immer wieder einen Chunk mit einer Gebührentabelle, der nicht sagt, zu welchem Produkt er gehört. Was behebt die Ursache?",
        "options": [
          "Den Overlap auf 200 Tokens erhöhen",
          "Ein größeres Embedding-Modell verwenden",
          "Nach Dokumentstruktur teilen und jedem Chunk den Überschriftenpfad (oder eine Kontextzeile) anhängen",
          "Die Top 20 Chunks statt der Top 5 liefern"
        ],
        "why": "Dem Chunk selbst fehlt die Information, die ihn identifiziert. Strukturbewusstes Chunking und Contextual Retrieval bringen diese Information zurück in den Chunk."
      }
    ]
  },
  "inverted-index-colbert": {
    "title": "Zwei weitere Wege zum Treffer: invertierter Index und ColBERT",
    "summary": "Ein Autoteile-Händler findet exakte Artikelnummern in Millisekunden mit einem invertierten Index und unscharfe Fragen mit Vektoren pro Token, zu einem Speicherpreis.",
    "nodes": {
      "clerk": {
        "label": "Thekenverkäufer",
        "sub": "„BP-7731 Beläge hinten“"
      },
      "store": {
        "label": "Alle Chunks",
        "sub": "5.000.000 Chunks"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 IDs: 18802, 55410, 90233",
        "tag": "Posting-Liste"
      },
      "t2": {
        "label": "hinten",
        "sub": "410.000 IDs",
        "tag": "Posting-Liste"
      },
      "t3": {
        "label": "Beläge",
        "sub": "96.000 IDs",
        "tag": "Posting-Liste"
      },
      "res": {
        "label": "Treffer",
        "sub": "Chunks 18802, 90233"
      },
      "mech": {
        "label": "Mechaniker",
        "sub": "„Beläge hinten gegen Quietschen“"
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 Tokens → 1 Vektor"
      },
      "qt1": {
        "label": "hinten",
        "sub": "128 Zahlen",
        "tag": "Query-Token"
      },
      "qt2": {
        "label": "Beläge",
        "sub": "128 Zahlen",
        "tag": "Query-Token"
      },
      "qt3": {
        "label": "Quietschen",
        "sub": "128 Zahlen",
        "tag": "Query-Token"
      },
      "dt1": {
        "label": "hinten",
        "sub": "128 Zahlen",
        "tag": "Chunk-Token"
      },
      "dt2": {
        "label": "Beläge",
        "sub": "128 Zahlen",
        "tag": "Chunk-Token"
      },
      "dt3": {
        "label": "Keramik",
        "sub": "128 Zahlen",
        "tag": "Chunk-Token"
      },
      "dt4": {
        "label": "Geräusch",
        "sub": "128 Zahlen",
        "tag": "Chunk-Token"
      },
      "score": {
        "label": "Chunk-Score",
        "sub": "0,97 + 0,95 + 0,81 = 2,73"
      },
      "disk": {
        "label": "Indexgröße",
        "sub": "≈ 380 GB roh"
      }
    },
    "edges": {
      "c-s": "jeden Chunk lesen",
      "c-2": "nachschlagen",
      "2-r": "schneiden",
      "m-v": "Kosinus 0,62",
      "x1": "0,97",
      "x2": "0,95",
      "x3": "0,81"
    },
    "groups": {
      "qg": "Query · 3 Vektoren",
      "dg": "Chunk 4021 · 380 Vektoren"
    },
    "steps": [
      {
        "title": "5 Millionen Chunks lesen, pro Frage",
        "text": [
          "Ein Autoteile-Händler indexiert 5 Millionen Chunks aus Katalogen und Passlisten. Ein Verkäufer tippt „BP-7731 Beläge hinten“.",
          "Der naive Weg zu exakten Wörtern: jeden Chunk lesen und prüfen. Das dauert etwa 4 Sekunden pro Suche, und an der Theke wartet eine Schlange. Die Stichwortsuche muss etwas Klügeres tun."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5.000.000"
          },
          {
            "label": "Voller Scan",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "Scan"
        ]
      },
      {
        "title": "Umdrehen: Wort → Liste von Chunks",
        "text": [
          "Beim Indexieren baust du einen <b>invertierten Index</b>: ein Wörterbuch von jedem Wort zu den IDs der Chunks, die es enthalten. Es ist das Stichwortverzeichnis hinten im Buch, nicht das Buch.",
          "Jetzt macht die Query drei Nachschlagungen, eine pro Wort, und öffnet nie einen Chunk."
        ],
        "metrics": [
          {
            "label": "Nachschlagungen",
            "value": "3"
          },
          {
            "label": "Geöffnete Chunks",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "hinten",
          "Beläge"
        ]
      },
      {
        "title": "Die Listen schneiden, die kürzeste zuerst",
        "text": [
          "Die ID-Liste eines Wortes ist seine <b>Posting-Liste</b>. „bp-7731“ hat nur 3 IDs, also prüfst du nur diese 3 gegen die Listen von „hinten“ und „Beläge“. Zwei bleiben übrig: Chunks 18802 und 90233.",
          "Sag dem Kunden: Deshalb trifft BM25 Artikelnummern, Codes und Namen in etwa 3 ms."
        ],
        "takeaway": "Exakte IDs, Codes, Namen: Ein invertierter Index findet sie schnell und verpasst keinen Treffer.",
        "metrics": [
          {
            "label": "Voller Scan",
            "value": "≈ 4 s"
          },
          {
            "label": "Index-Lookup",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 IDs",
          null,
          null
        ]
      },
      {
        "title": "„Gegen Quietschen“: keine gemeinsamen Wörter",
        "text": [
          "Ein Mechaniker sucht „Beläge hinten gegen Quietschen“. Der richtige Chunk sagt „Keramikmischung senkt Bremsgeräusche an der Hinterachse“: nirgends „Quietschen“, also verfehlen Stichwörter ihn.",
          "Vektorsuche versucht es, aber Chunk 4021 ist für alle 380 Tokens in einen <b>einzigen Vektor</b> gepresst. Das Geräusch-Detail verschwimmt zwischen den Themen, und er landet auf Rang 23."
        ],
        "metrics": [
          {
            "label": "Rang Chunk 4021",
            "value": "#23"
          }
        ],
        "flows": [
          "Query-Vektor"
        ],
        "callout": "„…Keramikmischung senkt Bremsgeräusche an der Hinterachse…“"
      },
      {
        "title": "Einen Vektor pro Token behalten",
        "text": [
          "ColBERT behält das Detail: Es speichert für jeden Token des Chunks einen kleinen Vektor (128 Zahlen), jeweils geprägt von den Wörtern drumherum. Auch die Query bekommt einen pro Token.",
          "Query und Chunk bleiben bis zur Suche getrennt. Das ist <b>Late Interaction</b>: Sie treffen sich erst ganz am Ende."
        ],
        "metrics": [
          {
            "label": "Vektoren für Chunk 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Jeder Query-Token findet seinen besten Partner",
        "text": [
          "Nimm für jeden Query-Token seine höchste Ähnlichkeit mit irgendeinem Chunk-Token. Das ist <b>MaxSim</b>. „Quietschen“ erreicht 0,81 gegen „Geräusch“, seinen besten Partner, und nur 0,41 gegen „Keramik“.",
          "Addiere die drei besten Werte: 2,73. Jedes Wort der Frage muss irgendwo abgedeckt sein, also steigt Chunk 4021 von #23 auf #2."
        ],
        "takeaway": "Late Interaction: Score = Summe über die Query-Tokens, jeweils mit dem besten Chunk-Token.",
        "metrics": [
          {
            "label": "Chunk-Score",
            "value": "2,73"
          },
          {
            "label": "Rang Chunk 4021",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "Die Speicherrechnung",
        "text": [
          "Präzision hat ihren Preis. Ein Vektor pro Chunk sind bei 5 Mio. Chunks etwa 20 GB. Einer pro Token, bei rund 300 Tokens pro Chunk, sind etwa 380 GB. <b>Kompression</b> der Token-Vektoren bringt das auf rund 60 GB.",
          "Dein Rat: invertierter Index für exakte IDs, Late Interaction, wo sich Nuancen lohnen, einzelne Vektoren, wenn das Budget entscheidet."
        ],
        "takeaway": "Codes → invertierter Index; Nuancen → Late Interaction; den Index immer bepreisen, bevor du ihn versprichst.",
        "subs": {
          "disk": "≈ 380 GB roh · ≈ 60 GB komprimiert"
        },
        "metrics": [
          {
            "label": "1 Vektor / Chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 Vektor / Token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Komprimiert",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Apothekenkette durchsucht 2 Millionen Chunks nach exakten Arzneimittelcodes wie „NDC 0093-7146“. Antworten kommen oft mit einem ähnlichen, aber falschen Code zurück. Was ergänzt du zuerst?",
        "options": [
          "ColBERT, weil es präziser ist als einzelne Vektoren",
          "Ein größeres Embedding-Modell",
          "Einen invertierten Index (Stichwortsuche) über die Chunks",
          "Mehr Überlappung zwischen den Chunks"
        ],
        "why": "Für exakte Kennungen ist ein invertierter Index gebaut: Die Posting-Liste dieses Codes enthält genau die Chunks, die ihn enthalten, nichts Ähnliches."
      },
      {
        "q": "Der Single-Vector-Index eines Versicherers ist 40 GB groß. Sie wollen „für besseren Recall“ auf Late Interaction umstellen. Was sagst du ihnen zuerst?",
        "options": [
          "Der Speicher wächst grob um das 10- bis 100-Fache, also erst den Recall-Gewinn messen und den Index bepreisen",
          "Er wird kleiner, weil jeder Token-Vektor kürzer ist",
          "Nichts ändert sich außer der Suchqualität",
          "Es funktioniert nur mit Stichwort-Queries"
        ],
        "why": "Vektoren pro Token vervielfachen die Zahl der Vektoren um die Tokens pro Chunk. Kompression hilft, aber es bleiben echte Kosten, die gemessene Gewinne rechtfertigen müssen."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Hybride Suche und Reranking",
    "summary": "Kombiniere Keyword- und Vektorsuche mit Reciprocal Rank Fusion und lass dann einen Reranker die finalen fünf auswählen.",
    "nodes": {
      "tech": {
        "label": "Servicetechniker",
        "sub": "„E-4417 an Pumpe HX-200“"
      },
      "dense": {
        "label": "Dense-Suche",
        "sub": "Bedeutung · Vektor-DB",
        "tag": "Vektor"
      },
      "bm25": {
        "label": "BM25-Suche",
        "sub": "exakte Wörter · invertierter Index",
        "tag": "Keyword"
      },
      "rrf": {
        "label": "Fusion (RRF)",
        "sub": "zwei Rankings zusammenführen"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "Cross-Encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 ist #1"
      }
    },
    "edges": {
      "t-d": "Query",
      "t-b": "Query",
      "b-r": "Top 50",
      "d-r": "Top 50",
      "r-rr": "50 vereint",
      "rr-t": "beste 5"
    },
    "steps": [
      {
        "title": "Eine Query voller Codes",
        "text": [
          "Ein Hersteller von Industriepumpen gibt seinen 600 Servicetechnikern einen Suchassistenten über 8.000 Handbücher und Service-Bulletins. Die Techniker tippen Dinge wie „E-4417 an Pumpe HX-200, Druck fällt nach 10 Min. ab“.",
          "Die Antwort ist Service-Bulletin SB-2291, das E-4417 genau einmal erwähnt."
        ],
        "metrics": [
          {
            "label": "Suchen / Woche",
            "value": "4.000"
          },
          {
            "label": "Dokumente",
            "value": "8.000"
          }
        ]
      },
      {
        "title": "Dense-Suche findet das Thema, verfehlt den Code",
        "text": [
          "Vektorsuche vergleicht Bedeutungen. Sie liefert bereitwillig zehn Dokumente über hydraulischen Druckverlust in Pumpen, aber für ein Embedding ist „E-4417“ nur ein paar seltsame Tokens, also landet SB-2291 auf Rang 38.",
          "Dense-Suche ist stark bei Umschreibungen („baut keinen Druck auf“ ≈ „Druck fällt ab“) und schwach bei exakten Kennungen: Fehlercodes, Teilenummern, Namen."
        ],
        "subs": {
          "dense": "SB-2291 auf Rang 38"
        },
        "flows": [
          "F"
        ],
        "callout": "#1 „Druckverlust in Kreiselpumpen“ (allgemein)"
      },
      {
        "title": "BM25 findet die exakten Wörter",
        "text": [
          "BM25 ist klassische Keyword-Suche über einen invertierten Index: eine Zuordnung von jedem Wort zu den Dokumenten, die es enthalten. Es bewertet Dokumente danach, wie oft die Wörter der Query vorkommen, und gewichtet seltene Wörter stärker.",
          "„E-4417“ kommt nur in 3 von 8.000 Dokumenten vor, zählt also viel, und SB-2291 kommt auf Rang 1 zurück. Aber BM25 verpasst Umschreibungen, die kein Wort mit der Query teilen."
        ],
        "takeaway": "Sparse-Suche (Keywords) und Dense-Suche (Bedeutung) scheitern an unterschiedlichen Queries.",
        "subs": {
          "bm25": "SB-2291 auf Rang 1"
        },
        "metrics": [
          {
            "label": "Docs mit „E-4417“",
            "value": "3 von 8.000"
          }
        ],
        "flows": [
          "F"
        ]
      },
      {
        "title": "Beide laufen lassen und mit RRF fusionieren",
        "text": [
          "Hybride Suche führt beide aus und führt die Listen zusammen. Die Scores sind nicht vergleichbar (BM25 sagt vielleicht 14,2, Kosinus sagt 0,81), daher ignoriert <b>Reciprocal Rank Fusion</b> die Scores und nutzt nur die Ränge: Jedes Dokument bekommt aus jeder Liste <code>1/(60 + rank)</code>, aufsummiert.",
          "Ein Dokument, das in beiden Listen gut rankt, steigt nach oben; eines, das in nur einer Liste #1 ist, bleibt trotzdem weit oben."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64% → 81%"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0,032 · SB-2291: 1/61+1/98 = 0,027"
      },
      {
        "title": "Ein Reranker liest Query und Dokument zusammen",
        "text": [
          "Die Suchen der ersten Stufe sind schnell, weil sie vorberechnete Vektoren oder Wortlisten vergleichen. Ein <b>Reranker</b> (ein Cross-Encoder) ist langsamer, aber schärfer: Er liest die Query und jeden Kandidaten zusammen und bewertet, wie gut diese Passage genau diese Query beantwortet.",
          "Zu langsam für 8.000 Dokumente, gut für 50: hier etwa 120 ms. SB-2291 rückt von #3 auf #1."
        ],
        "metrics": [
          {
            "label": "Rerank-Zeit",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Nur die besten fünf erreichen den Prompt",
        "text": [
          "Das LLM bekommt fünf Passagen, das Bulletin zuerst. Kürzere Prompts sind günstiger und lassen dem Modell weniger Raum, die falsche Passage zu greifen.",
          "Das Muster zum Merken: erst günstig und breit (50 per hybrider Suche abrufen), dann teuer und präzise (auf 5 reranken)."
        ],
        "takeaway": "Breit abrufen mit hybrider Suche, dann eng reranken.",
        "metrics": [
          {
            "label": "Nur Dense",
            "value": "64%"
          },
          {
            "label": "Hybrid",
            "value": "81%"
          },
          {
            "label": "Hybrid + Rerank",
            "value": "90%"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Warum nutzt Reciprocal Rank Fusion Ränge statt der rohen Scores aus BM25 und Vektorsuche?",
        "options": [
          "Ränge sind schneller zu berechnen",
          "Die beiden Scores liegen auf unterschiedlichen Skalen und lassen sich nicht direkt addieren",
          "Vektordatenbanken liefern keine rohen Scores",
          "RRF braucht ganze Zahlen"
        ],
        "why": "Ein BM25-Score von 14 und eine Kosinus-Ähnlichkeit von 0,8 bedeuten Unterschiedliches. Ränge stellen beide Listen auf dieselbe Grundlage."
      },
      {
        "q": "Warum lässt man den Reranker nicht direkt über alle 8.000 Dokumente laufen?",
        "options": [
          "Es wäre zu langsam: Er muss die Query mit jedem Dokument lesen",
          "Reranker akzeptieren nur 50 Eingaben",
          "Es würde den Recall verschlechtern",
          "Reranker können keine Fehlercodes lesen"
        ],
        "why": "Cross-Encoder bewerten jedes Query-Dokument-Paar von Grund auf, deshalb setzt man sie auf eine kurze Kandidatenliste aus der schnellen ersten Suchstufe an."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query Rewriting und Agentic RAG",
    "summary": "Wenn eine Suche nicht reicht: die Frage umschreiben, aufteilen und einen Agenten suchen lassen, bis er die Belege hat.",
    "nodes": {
      "emp": {
        "label": "Mitarbeiterin",
        "sub": "„Ziehe im März nach Berlin. Was ist mit meiner Elternzeit und dem Pendlerzuschuss?“"
      },
      "plan": {
        "label": "RAG-Service",
        "sub": "embeddet die ganze Frage"
      },
      "q1": {
        "label": "Teil-Query 1",
        "sub": "Elternzeit-Regelung Deutschland"
      },
      "q2": {
        "label": "Teil-Query 2",
        "sub": "Elternzeit bei Länderwechsel"
      },
      "q3": {
        "label": "Teil-Query 3",
        "sub": "Pendlerzuschuss Büro Berlin"
      },
      "wiki": {
        "label": "HR-Wiki",
        "sub": "2.400 Seiten"
      },
      "ben": {
        "label": "Benefits-Tabelle",
        "sub": "SQL · pro Büro"
      }
    },
    "edges": {
      "e-p": "Frage",
      "p-w": "eine Suche",
      "3-b": "SQL",
      "b-3": "nur USA",
      "3-w2": "erneut",
      "p-e": "Antwort + 4 Quellen"
    },
    "steps": [
      {
        "title": "Eine Frage, eine Suche, eine halbe Antwort",
        "text": [
          "Ein Unternehmen mit 9.000 Leuten führt einen HR-Assistenten ein. Eine Mitarbeiterin schickt eine Nachricht, die zwei Fragen enthält: was nach einem Umzug nach Berlin mit der Elternzeit passiert und ob der Pendlerzuschuss weiter gilt.",
          "Die einfache Pipeline embeddet die ganze Nachricht und führt eine einzige Suche aus. Alle vier Ergebnisse drehen sich um Umzugslogistik. Elternzeit und Pendeln tauchen nie auf."
        ],
        "metrics": [
          {
            "label": "Teilfragen beantwortet",
            "value": "0 von 2"
          }
        ],
        "flows": [
          "F",
          "1 Query"
        ],
        "callout": "Top 4: Umzugs-Checkliste, Umzugspauschale, Visa-FAQ, Spedition"
      },
      {
        "title": "In fokussierte Queries umschreiben",
        "text": [
          "Füg einen Schritt für <b>Query Rewriting</b> hinzu: Ein LLM macht aus der Nachricht eigenständige, konkrete Suchanfragen. Es löst „meine“ und „dort“ mit dem auf, was es weiß (die Mitarbeiterin sitzt im Londoner Büro), und teilt eine Nachricht in mehrere Queries auf.",
          "Das ist <b>Multi-Query Retrieval</b>: jede Query ausführen, dann die Ergebnisse zusammenführen und Duplikate entfernen."
        ],
        "subs": {
          "plan": "LLM schreibt in 3 Queries um"
        },
        "metrics": [
          {
            "label": "Teilfragen beantwortet",
            "value": "1 von 2"
          }
        ]
      },
      {
        "title": "HyDE: mit einem Antwortentwurf suchen",
        "text": [
          "Fragen und Richtlinienseiten sind unterschiedlich geschrieben. <b>HyDE</b> lässt das LLM zuerst eine plausible Antwort entwerfen und sucht dann mit dem Embedding dieses Entwurfs, der sich wie eine Richtlinienseite liest.",
          "Der Entwurf kann erfundene Details enthalten. Das ist in Ordnung: Er dient nur dazu, echte Dokumente zu finden, und wird der Mitarbeiterin nie gezeigt."
        ],
        "subs": {
          "q1": "Entwurf: „Mitarbeitende, die nach Deutschland wechseln, behalten ihren Elternzeitanspruch und...“"
        },
        "flows": [
          "Entwurf"
        ]
      },
      {
        "title": "Agentic RAG: das Modell steuert die Suche",
        "text": [
          "Manche Antworten stehen gar nicht im Wiki. Pendlerzuschüsse liegen in einer Benefits-Tabelle pro Büro, die eine SQL-Abfrage braucht, keine Vektorsuche.",
          "Bei <b>Agentic RAG</b> bekommt das LLM Such-Tools statt einer festen Pipeline: <code>search_wiki</code>, <code>query_benefits</code>. Es entscheidet für jede Teilfrage, welche Quelle es nutzt."
        ],
        "subs": {
          "plan": "Agent: planen → suchen → prüfen",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Tools",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Belege prüfen, erneut suchen",
        "text": [
          "Der Agent liest, was zurückkam. Die Zeile zum Pendlerzuschuss sagt „nur US-Büros“, also hört er dort nicht auf; er schreibt die Query zu „Mobilitätszuschuss Deutschland“ um und findet das Berliner Gegenstück: ein Nahverkehrsticket für 63 € im Monat.",
          "Er hört auf, wenn jede Teilfrage eine Quelle hat oder nach einem festen Budget von 6 Suchen, je nachdem, was zuerst eintritt."
        ],
        "takeaway": "Agentic RAG ist eine Schleife: suchen, lesen, entscheiden, ob erneut gesucht wird.",
        "subs": {
          "q3": "erneut: „Mobilitätszuschuss Deutschland“"
        },
        "metrics": [
          {
            "label": "Genutzte Suchen",
            "value": "4 von 6"
          }
        ],
        "flows": [
          "passt nicht",
          "erneut"
        ]
      },
      {
        "title": "Bessere Antworten, zu einem Preis",
        "text": [
          "Die Mitarbeiterin bekommt beide Antworten mit vier zitierten Quellen. Der Preis: 5 LLM-Aufrufe statt 1 und etwa 7 Sekunden statt 2.",
          "In der Praxis routet der FDE: Einfache Fragen zu einem Thema laufen durch die normale Pipeline, nur komplexe gehen an den Agenten."
        ],
        "takeaway": "Route nach Schwierigkeit: einfaches RAG für einfache Fragen, Agentic RAG für schwierige.",
        "metrics": [
          {
            "label": "Teilfragen beantwortet",
            "value": "2 von 2"
          },
          {
            "label": "Latenz",
            "value": "2 s → 7 s"
          },
          {
            "label": "LLM-Aufrufe",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Nutzernachricht enthält zwei unabhängige Fragen, und das Retrieval findet nur Dokumente für eine. Was hilft am meisten?",
        "options": [
          "Top-k von 4 auf 40 erhöhen",
          "Die Nachricht in getrennte, fokussierte Queries umschreiben und für jede abrufen",
          "Ein längeres Kontextfenster verwenden",
          "Die Ähnlichkeitsschwelle senken"
        ],
        "why": "Ein einziges Embedding einer Nachricht mit zwei Themen landet zwischen beiden Themen. Getrennte Queries landen jeweils bei ihrem eigenen Thema."
      },
      {
        "q": "Was sind die Hauptkosten von Agentic RAG im Vergleich zu einer festen Pipeline?",
        "options": [
          "Es kann keine Quellen zitieren",
          "Mehr LLM-Aufrufe, also höhere Latenz und Kosten pro Frage",
          "Es funktioniert nur mit SQL-Daten",
          "Es braucht Fine-Tuning"
        ],
        "why": "Jeder Plan, jede Suchentscheidung und jede Prüfung ist ein weiterer Modellaufruf, deshalb sollten einfache Fragen den günstigeren Weg nehmen."
      }
    ]
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG und vektorloses RAG",
    "summary": "Fragen eines Herstellers, die Top-5-Vektorsuche nicht beantworten kann: einem Knowledge Graph folgen oder das Inhaltsverzeichnis lesen.",
    "nodes": {
      "team": {
        "label": "Ops-Team",
        "sub": "stellt die Fragen"
      },
      "vec": {
        "label": "Vektorsuche",
        "sub": "Top-5-Chunks",
        "tag": "Vektor-DB"
      },
      "docs": {
        "label": "Ops-Dokumente",
        "sub": "4.200 Dateien",
        "tag": "Kundendaten"
      },
      "ext": {
        "label": "LLM-Extraktor",
        "sub": "ein Durchlauf pro Doku"
      },
      "kg": {
        "label": "Knowledge Graph",
        "sub": "≈ 50.000 Entitäten",
        "tag": "Graph"
      },
      "ship": {
        "label": "Späte Lieferungen",
        "sub": "12 diesen Monat"
      },
      "po": {
        "label": "Bestellungen",
        "sub": "31 verknüpft"
      },
      "sup": {
        "label": "Lieferanten",
        "sub": "4 gefunden"
      },
      "comm": {
        "label": "Communities",
        "sub": "7 Cluster, zusammengefasst",
        "tag": "Graph"
      },
      "toc": {
        "label": "Liefervertrag",
        "sub": "280 Seiten",
        "tag": "Kundendaten"
      },
      "sec": {
        "label": "Abschnitt 14",
        "sub": "Lieferung"
      },
      "page": {
        "label": "Seite 212",
        "sub": "§14.3 Verzugsstrafe",
        "tag": "Seite"
      }
    },
    "edges": {
      "t-v": "Frage",
      "d-x": "jedes Doku",
      "x-k": "Fakten",
      "k-s": "hier starten",
      "s-p": "enthält",
      "p-u": "bestellt bei",
      "u-t": "Antwort",
      "k-c": "clustern",
      "c-t": "Zusammenf.",
      "t-c": "IVZ lesen",
      "c-s": "§14 wählen",
      "s-pg": "S. 212 öffnen"
    },
    "steps": [
      {
        "title": "„Welche Lieferanten stecken hinter den Verspätungen?“",
        "text": [
          "Das Ops-Team eines Herstellers hat 4.200 Dokumente: Lieferprotokolle, Bestellungen, Lieferanten-E-Mails. Sie fragen, welche Lieferanten mit den 12 verspäteten Lieferungen dieses Monats verbunden sind.",
          "Vektorsuche liefert die 5 Chunks, die am meisten nach „verspätete Lieferung“ klingen: alles Lieferprotokolle. Lieferantennamen stehen in den Bestellungen, also taucht nur 1 von 4 Lieferanten auf."
        ],
        "metrics": [
          {
            "label": "Lieferanten gefunden",
            "value": "1 von 4"
          }
        ],
        "flows": [
          "F"
        ],
        "callout": "Top 5: fünf Lieferprotokolle, ein Lieferant genannt"
      },
      {
        "title": "Einmal indexieren: Ein LLM schreibt die Fakten auf",
        "text": [
          "Bei <b>GraphRAG</b> liest ein LLM jedes Dokument einmal und extrahiert Entitäten und ihre Verbindungen: Lieferung SH-1042 enthält Bestellung PO-77, PO-77 ist bestellt bei Nordbolt. Diese Fakten bilden einen Knowledge Graph.",
          "Das ist der Preis: etwa 4.200 LLM-Aufrufe und mehrere Stunden, ≈ 300 $, wo reines Embedding ≈ 5 $ kostet."
        ],
        "takeaway": "GraphRAG zahlt im Voraus: ein LLM-Durchlauf über jedes Dokument.",
        "metrics": [
          {
            "label": "Graph-Index",
            "value": "≈ 300 $"
          },
          {
            "label": "Nur Embedding",
            "value": "≈ 5 $"
          }
        ],
        "flows": [
          "Doku",
          "Fakten"
        ],
        "callout": "PO-77 → bestellt bei → Nordbolt"
      },
      {
        "title": "Den Kanten folgen, nicht der Ähnlichkeit",
        "text": [
          "Jetzt ist die Frage ein Weg durch den Graphen: bei den 12 verspäteten Lieferungen starten, „enthält“ zu 31 Bestellungen folgen, „bestellt bei“ zu 4 Lieferanten folgen.",
          "Das ist eine <b>Multi-Hop</b>-Frage: Die Antwort verbindet Fakten aus drei Dokumentarten. Kein Ranking-Glück nötig; jeder Lieferant auf einem Pfad wird gefunden."
        ],
        "takeaway": "Fragen, die Fakten über Dokumente hinweg verbinden, folgen Kanten, nicht Top-5-Ähnlichkeit.",
        "metrics": [
          {
            "label": "Lieferanten gefunden",
            "value": "4 von 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "„Was sind unsere größten Lieferrisiken?“",
        "text": [
          "Der COO stellt eine Gesamtbild-Frage. Keine 5 Chunks enthalten diese Antwort. Beim Indexieren gruppiert GraphRAG eng verknüpfte Entitäten in 7 Cluster und lässt ein LLM für jeden <b>Community-Zusammenfassungen</b> schreiben.",
          "Die Antwort entsteht aus diesen 7 Zusammenfassungen, deckt also die ganze Sammlung ab, nicht eine zufällige Stichprobe."
        ],
        "flows": [
          "7",
          "Zusammenf."
        ],
        "callout": "„Baltischer Stahl: 3 Lieferanten, 9 der 12 Verspätungen“"
      },
      {
        "title": "Vektorlos: das Inhaltsverzeichnis lesen wie ein Mensch",
        "text": [
          "Als Nächstes: „Wie hoch ist Nordbolts Verzugsstrafe?“ Sie steht in einem 280-seitigen Vertrag. Bei <b>vektorlosem RAG</b> gibt es keine Embeddings und keine Vektordatenbank: Das LLM liest das Inhaltsverzeichnis, wählt Abschnitt 14 und öffnet dann Seite 212.",
          "Drei kleine LLM-Aufrufe, und das Zitat ist eine echte Seitenzahl."
        ],
        "metrics": [
          {
            "label": "Embeddings",
            "value": "0"
          },
          {
            "label": "LLM-Aufrufe",
            "value": "3"
          }
        ],
        "flows": [
          "IVZ",
          "§14",
          "S. 212"
        ],
        "callout": "§14.3: 0,5 % des Bestellwerts pro Verzugstag, max. 10 %"
      },
      {
        "title": "Das Retrieval nach der Frage wählen",
        "text": [
          "Was du dem Kunden sagst: Vektoren sind ein Werkzeug, keine Pflicht. Nachschlagen in unordentlichem Text: Vektoren. Verbindungen über viele Dokumente: ein Graph. Lange, gut gegliederte Handbücher und Verträge: die Struktur entlanggehen. Exakte IDs und Zahlen: <b>Stichwortsuche oder SQL</b>."
        ],
        "takeaway": "Frag „Was für eine Frage ist das?“, bevor du zu Embeddings greifst.",
        "metrics": [
          {
            "label": "Multi-Hop",
            "value": "Graph"
          },
          {
            "label": "Gesamtbild",
            "value": "Zusammenf."
          },
          {
            "label": "Ein langes Doku",
            "value": "IVZ"
          }
        ],
        "flows": [
          "Themen",
          "Klausel"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Immobilienfirma fragt: „Was sagt Klausel 9.2 dieses 400-seitigen Mietvertrags zur Untervermietung?“ Welches Retrieval passt am besten?",
        "options": [
          "Einen GraphRAG-Index über alle ihre Mietverträge bauen",
          "Das LLM dem Inhaltsverzeichnis des Vertrags bis Klausel 9.2 folgen lassen",
          "Den Vertrag chunken und embedden, dann die Top-5-Chunks schicken",
          "Ein Modell auf den Mietvertrag fine-tunen"
        ],
        "why": "Ein langes, gut gegliedertes Dokument und eine bekannte Klauselnummer: Der Struktur zu folgen landet genau im richtigen Abschnitt und zitiert ihn, ganz ohne Index."
      },
      {
        "q": "Ein Pharmaunternehmen fragt über 9.000 Berichte hinweg: „Welche Studienzentren teilen sich einen Prüfarzt mit Zentren, die Protokollabweichungen gemeldet haben?“ Was hilft am meisten?",
        "options": [
          "Top-k von 5 auf 50 erhöhen",
          "Das Inhaltsverzeichnis jedes Berichts durchgehen",
          "Ein größeres Embedding-Modell nutzen",
          "Zentren, Prüfärzte und Abweichungen in einen Knowledge Graph extrahieren und den Verbindungen folgen"
        ],
        "why": "Die Antwort ist eine Kette von Verbindungen über viele Dokumente. Ein Graph folgt den Verbindungen; Ähnlichkeitssuche findet nur Passagen, die ähnlich klingen."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Zwei Caches, die RAG billiger und schneller machen",
    "summary": "Der Support-Bot eines Händlers hört auf, unveränderten Text neu zu embedden und dieselbe Frage neu zu beantworten, und lernt, wo ein semantischer Cache lügen kann.",
    "nodes": {
      "reindex": {
        "label": "Nächtlicher Re-Index",
        "sub": "200.000 Chunks"
      },
      "ecache": {
        "label": "Embedding-Cache",
        "sub": "hash(Text + Modell) → Vektor",
        "tag": "Cache"
      },
      "embed": {
        "label": "Embedding-Modell",
        "sub": "embed-v3 · pro Aufruf bezahlt"
      },
      "user": {
        "label": "Kundin",
        "sub": "„Wo ist meine Bestellung?“",
        "tag": "Kunde"
      },
      "app": {
        "label": "RAG-Service",
        "sub": "dein Code"
      },
      "rag": {
        "label": "Retrieval + LLM",
        "sub": "≈ 2 s · ≈ 0,01 $ pro Frage"
      },
      "scache": {
        "label": "Semantischer Cache",
        "sub": "Query-Vektor → Antwort",
        "tag": "Cache"
      },
      "rules": {
        "label": "Cache-Regeln",
        "sub": "Schwelle auf Logs getunt · Keys pro Nutzer · TTL 24 h · keine Aktionen"
      }
    },
    "edges": {
      "r-e": "Lookup",
      "e-m": "nur bei Miss",
      "u-a": "Frage",
      "a-u": "Antwort",
      "a-r": "volles RAG",
      "a-e": "embedden",
      "a-s": "ähnlich?",
      "s-a": "gespeicherte Antwort"
    },
    "steps": [
      {
        "title": "„Unser Bot ist langsam, und die Rechnung wächst“",
        "text": [
          "Der Support-Bot eines Online-Händlers beantwortet 40.000 Fragen am Tag. Jede wird embeddet, gesucht und vom LLM beantwortet: etwa 2 Sekunden und etwa 0,01 $.",
          "Jede Nacht embeddet außerdem ein Job das ganze Hilfecenter neu: 200.000 Chunks. Das meiste davon wiederholt die Arbeit von gestern."
        ],
        "metrics": [
          {
            "label": "Fragen / Tag",
            "value": "40.000"
          },
          {
            "label": "Latenz",
            "value": "≈ 2 s"
          },
          {
            "label": "LLM-Kosten / Tag",
            "value": "≈ 400 $"
          }
        ],
        "flows": [
          "F",
          "F",
          null,
          "Antwort"
        ]
      },
      {
        "title": "Neu indexieren, ohne neu zu embedden",
        "text": [
          "Füge einen <b>Embedding-Cache</b> hinzu: Schlag vor dem Modellaufruf den Hash aus Chunk-Text plus Modellname nach. Gleicher Text, gleiches Modell, gleicher Vektor.",
          "Letzte Nacht wurden nur 1.200 Chunks geändert. Die verfehlen den Cache und werden embeddet; die anderen 198.800 kommen direkt aus dem Cache."
        ],
        "takeaway": "Unveränderter Text + unverändertes Modell = kein neuer Embedding-Aufruf.",
        "subs": {
          "reindex": "200.000 Chunks · 1.200 geändert"
        },
        "metrics": [
          {
            "label": "Embed-Aufrufe / Nacht",
            "value": "200.000 → 1.200"
          }
        ],
        "flows": [
          "Chunk",
          "Miss"
        ]
      },
      {
        "title": "Wiederholte Fragen sparen sich auch das Embedding",
        "text": [
          "Derselbe Cache bedient Live-Queries. „Wo ist meine Bestellung?“ kommt etwa 3.000-mal am Tag, Wort für Wort. Nach dem ersten Mal ist ihr Vektor ein <b>Cache-Treffer</b>: ein Lookup von etwa 1 ms statt eines Netzwerkaufrufs.",
          "Der Embed-Schritt ist klein, aber er liegt auf jeder Anfrage."
        ],
        "metrics": [
          {
            "label": "Gleicher Wortlaut / Tag",
            "value": "≈ 3.000"
          },
          {
            "label": "Embed bei Treffer",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "F",
          "Hash",
          "Vektor"
        ],
        "callout": "hash(„wo ist meine bestellung?“ + embed-v3) → Treffer"
      },
      {
        "title": "Neues Embedding-Modell? Von vorn",
        "text": [
          "Das Team steigt auf embed-v4 um. Dessen Vektoren liegen in einem anderen Raum; sie mit alten v3-Vektoren zu mischen, würde die Suche stillschweigend kaputt machen.",
          "Weil der Modellname Teil des Keys ist, verfehlt jeder Lookup, und der Index wird einmal neu gebaut. Das ist <b>Invalidierung</b>: Der Cache leert sich aus dem richtigen Grund."
        ],
        "takeaway": "Nimm den Modellnamen in den Cache-Key, sonst sickern alte Vektoren in einen neuen Index.",
        "subs": {
          "embed": "embed-v4 · neuer Vektorraum"
        },
        "metrics": [
          {
            "label": "Embed-Aufrufe heute Nacht",
            "value": "200.000"
          }
        ],
        "flows": [
          "Chunk",
          "Miss"
        ]
      },
      {
        "title": "Gleiche Bedeutung, gleiche Antwort, kein LLM",
        "text": [
          "Jetzt der größere Gewinn. Ein <b>semantischer Cache</b> speichert den Vektor jeder Frage neben der fertigen Antwort. „Wo ist mein Paket?“ erreicht 0,97 gegen das gecachte „Wo ist meine Bestellung?“.",
          "Das liegt über der Schwelle von 0,95, also geht die gespeicherte Antwort in etwa 20 ms zurück, ohne Retrieval und ohne LLM-Aufruf."
        ],
        "subs": {
          "user": "„Wo ist mein Paket?“"
        },
        "metrics": [
          {
            "label": "Latenz",
            "value": "2 s → 20 ms"
          },
          {
            "label": "Kosten bei Treffer",
            "value": "0 $"
          }
        ],
        "flows": [
          "F",
          "Vektor",
          "0,97 ✓",
          "Antwort"
        ]
      },
      {
        "title": "Ähnlich ist nicht dasselbe",
        "text": [
          "Eine Kundin schreibt „Meine Bestellung nicht stornieren“. Das erreicht 0,96 gegen das gecachte „Meine Bestellung stornieren“, weil die Wörter fast gleich sind. Der Cache liefert die Storno-Antwort. Das ist ein <b>falscher Treffer</b>.",
          "Persönliche Antworten lecken genauso: Annas Sendungsnummer darf nie an Ben gehen."
        ],
        "subs": {
          "user": "„Bestellung nicht stornieren“"
        },
        "metrics": [
          {
            "label": "Ähnlichkeit",
            "value": "0,96"
          }
        ],
        "flows": [
          "F",
          "0,96 ✗",
          "falsch"
        ],
        "callout": "Gecacht: „Deine Bestellung wurde storniert.“"
      },
      {
        "title": "Die Ersparnis verkaufen, das Risiko zeigen",
        "text": [
          "Leg die Regeln fest, bevor du ihn einschaltest: Schwelle auf echten geloggten Paaren tunen, persönliche Antworten pro Nutzer schlüsseln, den Cache bei Aktionen wie Storno oder Erstattung umgehen und jedem Eintrag eine <b>TTL</b> (24 Stunden) geben, damit veraltete Antworten ablaufen.",
          "Dann zeig dem Kunden beide Zahlen: Trefferquote und gespartes Geld, neben der Quote falscher Treffer."
        ],
        "takeaway": "Vektoren großzügig cachen, Antworten vorsichtig; Trefferquote immer neben der Quote falscher Treffer berichten.",
        "subs": {
          "user": "„Wo ist meine Bestellung?“"
        },
        "metrics": [
          {
            "label": "Trefferquote",
            "value": "30 %"
          },
          {
            "label": "Gespart / Tag",
            "value": "≈ 120 $"
          },
          {
            "label": "Falsche Treffer",
            "value": "≈ 0,2 %"
          }
        ],
        "flows": [
          "Vektor",
          "Treffer"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Bank ergänzt ihren FAQ-Bot um einen semantischen Cache. Ein Kunde tippt „Bitte mein Konto NICHT schließen“ und bekommt „Die Schließung Ihres Kontos wurde eingeleitet.“ Was ist die beste Lösung?",
        "options": [
          "Die Schwelle von 0,95 auf 0,85 senken, damit mehr Fragen treffen",
          "Die TTL von 24 Stunden auf 1 Stunde kürzen",
          "Den Cache für Aktionsanfragen umgehen und die Schwelle auf echten geloggten Fragepaaren tunen",
          "Auch den Embedding-Cache entfernen"
        ],
        "why": "Verneinungen verschieben ein Embedding kaum, also können Fast-Duplikate das Gegenteil bedeuten. Aktionen sollten am Cache vorbeigehen, und die Schwelle sollte aus echten Paaren kommen, nicht geraten sein."
      },
      {
        "q": "Ein Team wechselt zu einem neuen Embedding-Modell, schlüsselt seinen Embedding-Cache aber nur nach dem Hash des Chunk-Texts. Was passiert beim nächsten Re-Index?",
        "options": [
          "Jeder Chunk wird mit dem neuen Modell neu embeddet",
          "Vektoren des alten Modells werden neben Query-Vektoren des neuen weiterverwendet, und die Suchqualität sinkt ohne jeden Fehler",
          "Die Vektordatenbank lehnt die alten Vektoren ab",
          "Nichts: Embeddings desselben Texts sind über Modelle hinweg identisch"
        ],
        "why": "Jedes Modell hat seinen eigenen Vektorraum. Ohne den Modellnamen im Key liefert der Cache weiter Vektoren aus dem alten Raum."
      }
    ]
  }
});
