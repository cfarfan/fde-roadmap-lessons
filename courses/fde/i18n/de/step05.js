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
          "RAG (Retrieval-Augmented Generation) löst das, ohne irgendetwas zu trainieren: zuerst die relevanten Passagen finden, dann sie dem Modell mit der Frage übergeben."
        ],
        "takeaway": "RAG = erst nachschlagen, dann aus dem Gefundenen antworten."
      },
      {
        "title": "Einmal indexieren: teilen, embedden, speichern",
        "text": [
          "Vorab zerlegt ein Chunker jede Seite in Passagen von ein paar hundert Tokens. Ein Embedding-Modell macht aus jeder Passage einen Vektor: eine Liste von Zahlen, in der ähnliche Bedeutungen nah beieinander landen.",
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
          "Ein Support-Mitarbeiter fragt: „Kann ein Kunde nach 30 Tagen kündigen?“ Die Anfrage geht an deinen RAG-Service, den Code, den ein FDE meist vor Ort schreibt."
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
          "Die vier am besten passenden Chunks werden neben die Frage in den Prompt eingefügt, mit einer Anweisung: Antworte nur aus diesen Passagen und zitiere sie."
        ],
        "flows": [
          "4 Chunks"
        ],
        "callout": "Kündigungsregeln §4.2, FAQ #118, Ticket 88213, AGB S. 3"
      },
      {
        "title": "Das LLM antwortet aus den Passagen",
        "text": [
          "Das Modell liest die Frage und die abgerufenen Passagen und schreibt eine Antwort, die auf ihre Quellen verweist. Es erinnert sich nicht an Trainingsdaten; es liest, was du ihm gegeben hast."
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
        "callout": "§7.3: 1/64+1/62 = 0,032 · SB-2291: 1/61+1/98 = 0,026"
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
          "Der Agent liest, was zurückkam. Die Zeile zum Pendlerzuschuss sagt „nur US-Büros“, also hört er dort nicht auf; er schreibt die Query zu „Mobilitätszuschuss Deutschland“ um und findet das Berliner Gegenstück: ein Nahverkehrsticket für 49 € im Monat.",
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
  }
});
