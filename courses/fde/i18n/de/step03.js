// Deutsch: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Kleines, Frontier- oder Reasoning-Modell?",
    "summary": "Ein Händler, drei Workloads, drei verschiedene richtige Antworten zu Kosten, Tempo und Qualität.",
    "nodes": {
      "tag": {
        "label": "Review-Tagging",
        "sub": "2 Mio. Reviews/Tag · Stimmung + Thema",
        "tag": "Workload"
      },
      "chat": {
        "label": "Shopping-Assistent",
        "sub": "40k offene Chats/Tag",
        "tag": "Workload"
      },
      "con": {
        "label": "Vertrags-Risikoprüfung",
        "sub": "300 Lieferantenverträge/Monat",
        "tag": "Workload"
      },
      "slm": {
        "label": "Kleines Modell (SLM)",
        "sub": "8B Parameter · läuft auf 2 GPUs"
      },
      "fr": {
        "label": "Frontier-Modell",
        "sub": "größtes Allzweckmodell · per API"
      },
      "rs": {
        "label": "Reasoning-Modell",
        "sub": "denkt Schritt für Schritt, bevor es antwortet"
      }
    },
    "edges": {
      "tag-slm": "feingetuntes SLM",
      "con-rs": "Tiefenanalyse"
    },
    "steps": [
      {
        "title": "Drei Jobs, sehr unterschiedliche Profile",
        "text": [
          "Ein Onlinehändler will KI an drei Stellen: jede Produktbewertung taggen, einen Shopping-Assistenten betreiben und riskante Klauseln in Lieferantenverträgen markieren.",
          "Schau dir das Profil jedes Jobs an, bevor du auf Modelle schaust: wie viele Aufrufe, wie offen, wie teuer ein Fehler ist und wie schnell die Antwort kommen muss."
        ],
        "takeaway": "Wähle ein Modell pro Workload, nicht pro Unternehmen.",
        "metrics": [
          {
            "label": "Reviews",
            "value": "2 Mio. / Tag"
          },
          {
            "label": "Chats",
            "value": "40k / Tag"
          },
          {
            "label": "Verträge",
            "value": "300 / Monat"
          }
        ]
      },
      {
        "title": "Der Standard: ein Frontier-Modell für alles",
        "text": [
          "Der einfache Start ist ein <b>Frontier-Modell</b>, das größte Allzweckmodell, für alle drei. In der Demo funktioniert es gut.",
          "Dann rechnest du nach. 2 Millionen Reviews × 300 Tokens sind 600 Millionen Tokens am Tag. Bei 3 $ pro Million Tokens kosten allein die Reviews etwa 54.000 $ im Monat, für eine Aufgabe mit festen Labels."
        ],
        "metrics": [
          {
            "label": "Monatsrechnung",
            "value": "≈ 65k $"
          },
          {
            "label": "Davon Reviews",
            "value": "54k $"
          }
        ],
        "flows": [
          "2 Mio.",
          "40k",
          "300"
        ]
      },
      {
        "title": "Hohes Volumen, enge Aufgabe: ein kleines Modell",
        "text": [
          "Review-Tagging ist eng und repetitiv: ein paar Sätze lesen, aus festen Labels wählen. Ein <b>Small Language Model</b> (ein paar Milliarden Parameter), feingetunt auf 5.000 gelabelten Reviews, erreicht auf dem Eval-Set 94% gegenüber 95% beim Frontier-Modell.",
          "Es läuft auf zwei eigenen GPUs des Händlers mit 30 ms pro Review, und die Daten verlassen nie dessen Cloud."
        ],
        "takeaway": "Bei engen Aufgaben mit hohem Volumen glänzen kleine Modelle.",
        "subs": {
          "slm": "8B Parameter · 94% im Eval · 30 ms"
        },
        "metrics": [
          {
            "label": "Review-Kosten",
            "value": "54k → 3k $ / Mon."
          },
          {
            "label": "Accuracy",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "Review"
        ]
      },
      {
        "title": "Offene Unterhaltung: Frontier",
        "text": [
          "Der Shopping-Assistent bekommt jede Frage, die einem Kunden einfallen kann, nutzt Tools, um den Bestand zu prüfen, und muss nach der Marke klingen. Das braucht breites Wissen und starkes Befolgen von Anweisungen: Frontier-Terrain.",
          "Bei 40k Chats am Tag kostet das etwa 11.000 $ im Monat, und eine Antwort in 1,5 s ist für Chat in Ordnung."
        ],
        "takeaway": "Unvorhersehbare Eingaben rechtfertigen ein größeres, allgemeineres Modell.",
        "subs": {
          "fr": "breite Fähigkeiten · Tools · 1,5 s"
        },
        "metrics": [
          {
            "label": "Chat-Kosten",
            "value": "≈ 11k $ / Mon."
          },
          {
            "label": "Latenz",
            "value": "1,5 s"
          }
        ],
        "flows": [
          "Chat"
        ]
      },
      {
        "title": "Seltene, schwierige, teure Fehler: ein Reasoning-Modell",
        "text": [
          "Eine Vertragsklausel kann allein harmlos sein und zusammen mit einer Haftungsfreistellung 40 Seiten später riskant. Ein <b>Reasoning-Modell</b> verbraucht Tausende versteckte „Denk“-Tokens, um zu planen und zu prüfen, bevor es antwortet.",
          "Jede Prüfung dauert etwa eine Minute und kostet 5× mehr, aber es sind nur 300 im Monat. Bei 12 bekannten riskanten Verträgen erkennt es 11; das Frontier-Modell erkannte 7."
        ],
        "takeaway": "Bezahl fürs Denken nur dort, wo Denkfehler teuer sind.",
        "subs": {
          "rs": "denkt zuerst · ~60 s · erkennt 11 von 12"
        },
        "metrics": [
          {
            "label": "Vertragskosten",
            "value": "≈ 250 $ / Mon."
          },
          {
            "label": "Latenz",
            "value": "≈ 60 s"
          },
          {
            "label": "Risiken erkannt",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "Vertrag"
        ]
      },
      {
        "title": "Das Muster für jeden Kunden",
        "text": [
          "Gleicher Händler, drei Modelle, und die Rechnung sinkt von etwa 65k $ auf 14k $ im Monat, während die Qualität bei Verträgen steigt.",
          "Die Regel: Beginne mit <b>dem kleinsten Modell, das deine Evaluation für diese Aufgabe besteht</b>, und geh nur nach oben, wenn das Eval es verlangt. Modelle ändern sich alle paar Monate; das Eval-Set ist das, womit du sicher wechseln kannst."
        ],
        "takeaway": "Das kleinste Modell, das das Eval besteht, pro Workload.",
        "metrics": [
          {
            "label": "Monatsrechnung",
            "value": "65k $ → 14k $"
          },
          {
            "label": "Erkannte Vertragsrisiken",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Bank muss täglich 5 Millionen Transaktionen in 20 Kategorien einordnen, auf eigenen Servern. Bester erster Kandidat?",
        "options": [
          "Ein Reasoning-Modell",
          "Das größte Frontier-Modell per API",
          "Ein feingetuntes Small Language Model",
          "Ein Vision-Language-Modell"
        ],
        "why": "Eng, hohes Volumen, on-premises: Ein SLM ist günstig, schnell und lässt sich lokal hosten. Prüf es zuerst gegen ein Eval-Set."
      },
      {
        "q": "Wann zahlen sich die zusätzliche Latenz und die Kosten eines Reasoning-Modells aus?",
        "options": [
          "Begrüßungen im Live-Chat",
          "Mehrstufige Analyse, bei der ein Fehler teuer und das Volumen gering ist",
          "Millionen kurzer Texte taggen",
          "Autovervollständigung beim Tippen"
        ],
        "why": "Reasoning-Modelle tauschen Tempo und Tokens gegen bessere mehrstufige Antworten. Das passt zu seltenen Aufgaben mit hohem Einsatz, nicht zu hohem Volumen oder Echtzeit."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: großes Modell, kleine Rechnung",
    "summary": "Warum ein MoE-Modell mit 400B Parametern pro Token wie eines mit 17B laufen kann und was das Hosting trotzdem kostet.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"invoice\"",
        "tag": "Eingabe"
      },
      "router": {
        "label": "Router",
        "sub": "bewertet alle 64 Experten",
        "tag": "Gate"
      },
      "dense": {
        "label": "Dichte Schicht",
        "sub": "jedes Gewicht, jedes Token"
      },
      "e1": {
        "label": "Experte 1",
        "sub": "untätig"
      },
      "e2": {
        "label": "Experte 2",
        "sub": "untätig"
      },
      "e3": {
        "label": "Experte 3",
        "sub": "untätig"
      },
      "e4": {
        "label": "Experte 64",
        "sub": "untätig"
      },
      "mix": {
        "label": "Gewichtete Summe",
        "sub": "an die nächste Schicht"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Das Rätsel des Kunden",
        "text": [
          "Ein Logistikunternehmen vergleicht offene Modelle fürs Self-Hosting. Eines ist als „400B gesamt, 17B aktiv“ gelistet und kostet pro Token so viel wie ein mittelgroßes Modell. Der CTO fragt: „Wie kann ein 400B-Modell so günstig sein?“",
          "Fang mit einem normalen <b>dichten</b> (dense) Modell an: Jedes Token durchläuft jedes Gewicht in jeder Schicht. Ein dichtes 70B-Modell macht etwa 70B Multiplikationen und Additionen pro Token."
        ],
        "takeaway": "In einem dichten Modell gilt: Rechenaufwand pro Token = alle Parameter.",
        "metrics": [
          {
            "label": "Dicht 70B",
            "value": "70B genutzt / Token"
          }
        ],
        "flows": [
          "Token",
          null
        ]
      },
      {
        "title": "Die Schicht in Experten aufteilen",
        "text": [
          "Ein <b>Mixture-of-Experts</b>-Modell (MoE) ersetzt den großen Feed-Forward-Block jeder Schicht durch viele kleinere Blöcke, die Experten heißen, plus einen kleinen <b>Router</b>. Diese Lektion nutzt ein vereinfachtes Beispiel mit 64 Experten pro Schicht; echte Modelle variieren.",
          "Die Experten halten die meisten Gewichte, also wächst die Gesamtzahl auf 400B. Die Frage ist, wie viele davon jedes Token tatsächlich nutzt."
        ],
        "metrics": [
          {
            "label": "Experten / Schicht",
            "value": "64"
          },
          {
            "label": "Parameter gesamt",
            "value": "400B"
          }
        ]
      },
      {
        "title": "Der Router wählt zwei",
        "text": [
          "Für das Token „invoice“ bewertet der Router alle 64 Experten und behält nur die Top 2: Experte 2 (Gewicht 0,7) und Experte 3 (Gewicht 0,3). Die anderen 62 leisten für dieses Token keine Arbeit.",
          "Das nennt man <b>Sparse Activation</b>. Pro Token ergeben die gemeinsamen Schichten (≈ 5B) plus 2 von 64 Experten (≈ 12B) etwa 17B der 400B."
        ],
        "takeaway": "Top-k-Routing: Jedes Token besucht nur wenige Experten.",
        "subs": {
          "e2": "aktiv · 0,7",
          "e3": "aktiv · 0,3"
        },
        "metrics": [
          {
            "label": "Aktive Parameter",
            "value": "≈ 17B / Token"
          }
        ],
        "flows": [
          "invoice",
          "0,7",
          "0,3"
        ]
      },
      {
        "title": "Ausgaben mischen, weitermachen",
        "text": [
          "Die Ausgaben der beiden Experten werden mit ihren Router-Gewichten 0,7 und 0,3 gemischt und an die nächste Schicht übergeben. Jede Schicht hat ihren eigenen Router und eigene Experten, also nimmt ein Token in jeder Tiefe einen anderen Weg."
        ],
        "flows": [
          "×0,7",
          "×0,3"
        ]
      },
      {
        "title": "Anderes Token, andere Experten",
        "text": [
          "Das nächste Token in einem deutschen Lieferschein, „Rechnung“, wird an Experte 1 und Experte 64 geleitet. Experten spezialisieren sich eher auf Muster, die das Modell beim Training entdeckt hat (eine Sprache, Code-Syntax, Zahlen), nicht auf Themen, die du zuweist.",
          "Während des Trainings verhindert eine <b>Balancing-Regel</b>, dass der Router alles an ein paar Lieblingsexperten schickt."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "aktiv · 0,6",
          "e2": "untätig",
          "e3": "untätig",
          "e4": "aktiv · 0,4"
        },
        "flows": [
          "Rechnung",
          "0,6",
          "0,4"
        ]
      },
      {
        "title": "Was das für den Kunden bedeutet",
        "text": [
          "Tempo und Preis pro Token richten sich nach den <em>aktiven</em> Parametern, also generiert das Modell etwa so schnell wie ein dichtes 17B-Modell und weiß dabei viel mehr.",
          "Aber der Speicher richtet sich nach der <em>Gesamtzahl</em>: Alle 400B Gewichte müssen geladen sein, grob 400 GB bei 8 Bit, was einen Server mit mehreren GPUs bedeutet. Per API ist das Problem des Anbieters; on-premises ist es das des Kunden."
        ],
        "takeaway": "MoE: Rechenleistung zahlst du für die aktiven Experten, Speicher für alle.",
        "subs": {
          "e1": "im GPU-Speicher",
          "e2": "im GPU-Speicher",
          "e3": "im GPU-Speicher",
          "e4": "im GPU-Speicher"
        },
        "metrics": [
          {
            "label": "Rechenaufwand",
            "value": "≈ 17B-Modell"
          },
          {
            "label": "Speicher",
            "value": "≈ 400 GB"
          },
          {
            "label": "Hardware",
            "value": "8 × 80-GB-GPUs"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Kunde will ein MoE-Modell mit „400B gesamt / 17B aktiv“ auf einer einzigen 48-GB-GPU selbst hosten, weil „es nur 17B nutzt“. Was sagst du?",
        "options": [
          "Das klappt, 17B passen in 48 GB",
          "Alle 400B Gewichte müssen im Speicher sein, also braucht es viel mehr GPU-Speicher",
          "MoE-Modelle lassen sich nicht selbst hosten",
          "Nur der Router braucht eine GPU"
        ],
        "why": "Jeder Experte könnte für das nächste Token gewählt werden, also müssen alle geladen bleiben. Aktive Parameter bestimmen den Rechenaufwand, die Gesamtparameter den Speicher."
      }
    ]
  },
  "llm-routing": {
    "title": "LLM-Routing: jede Frage zum richtigen Modell schicken",
    "summary": "Ein Telekomanbieter senkt seine täglichen Modellkosten um etwa ein Drittel, indem er einfache Fragen an ein kleines Modell leitet.",
    "nodes": {
      "users": {
        "label": "Kunden",
        "sub": "100k Fragen/Tag"
      },
      "router": {
        "label": "Router",
        "sub": "Klassifikator · 20 ms"
      },
      "small": {
        "label": "Kleines Modell",
        "sub": "0,20 $ / M Tokens · 0,4 s"
      },
      "front": {
        "label": "Frontier-Modell",
        "sub": "3 $ / M Tokens · 2,5 s"
      },
      "reason": {
        "label": "Reasoning-Modell",
        "sub": "8 $ / M Tokens · 20 s"
      },
      "check": {
        "label": "Konfidenz-Check",
        "sub": "Format gültig? sicher genug?",
        "tag": "Fallback"
      }
    },
    "edges": {
      "u-f": "alles",
      "u-r": "Frage",
      "r-s": "einfach",
      "r-f": "mittel",
      "r-x": "komplex",
      "c-f": "eskalieren"
    },
    "steps": [
      {
        "title": "Jede Frage geht an das große Modell",
        "text": [
          "Der Support-Assistent eines Telekomanbieters schickt alle 100.000 täglichen Fragen an ein Frontier-Modell. Die Antworten sind gut, aber die Rechnung liegt bei 450 $ am Tag und eine typische Antwort dauert 2,5 Sekunden.",
          "„Was kostet der Unlimited-Tarif?“ wird genauso teuer behandelt wie ein Rechnungsstreit über drei Monate."
        ],
        "metrics": [
          {
            "label": "Kosten",
            "value": "450 $ / Tag"
          },
          {
            "label": "Typische Latenz",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "F"
        ]
      },
      {
        "title": "Schau dir zuerst den Traffic an",
        "text": [
          "Du labelst <b>eine Stichprobe von 1.000 echten Fragen</b>. 70% sind einfach (Tarifpreise, PIN zurücksetzen), 25% mittel (Tarife vergleichen, Router-Probleme beheben), 5% komplex (Streitfälle über mehrere Rechnungen).",
          "Ein Modell kann nicht gleichzeitig das günstigste und das klügste sein. Unterschiedliche Fragen verdienen unterschiedliche Modelle."
        ],
        "takeaway": "Routing beginnt mit einer gelabelten Stichprobe echten Traffics.",
        "subs": {
          "small": "passt für 70% · 0,20 $ / M · 0,4 s",
          "front": "passt für 25% · 3 $ / M · 2,5 s",
          "reason": "passt für 5% · 8 $ / M · 20 s"
        },
        "metrics": [
          {
            "label": "Einfach",
            "value": "70%"
          },
          {
            "label": "Mittel",
            "value": "25%"
          },
          {
            "label": "Komplex",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Einen Router davorsetzen",
        "text": [
          "Ein <b>Router</b> entscheidet pro Frage, welches Modell antworten soll. Das kann ein kleiner Klassifikator sein, trainiert auf deinen 1.000 Labels, ein Embedding-Ähnlichkeitsabgleich mit Beispielfragen oder ein günstiger LLM-Aufruf.",
          "Er muss schnell und günstig sein, sonst frisst er die Ersparnis auf: hier 20 ms und ein Bruchteil eines Cents."
        ],
        "metrics": [
          {
            "label": "Router-Zeit",
            "value": "20 ms"
          }
        ],
        "flows": [
          "F"
        ]
      },
      {
        "title": "Einfache Fragen gehen ans kleine Modell",
        "text": [
          "„Was kostet Unlimited?“ geht an das kleine Modell, das in 0,4 s antwortet, zu einem winzigen Bruchteil des Preises.",
          "Auf deinem Eval-Set mit einfachen Fragen erreicht es 96% gegenüber 97% beim Frontier-Modell. Dieser eine Punkt Unterschied ist hier 15× geringere Kosten wert; bei Rechnungsstreitigkeiten würdest du ihn nicht akzeptieren."
        ],
        "metrics": [
          {
            "label": "Anteil",
            "value": "70k / Tag"
          },
          {
            "label": "Eval (einfach)",
            "value": "96% vs. 97%"
          }
        ],
        "flows": [
          "einfach"
        ]
      },
      {
        "title": "Mittel zu Frontier, komplex zu Reasoning",
        "text": [
          "Fehlerbehebung geht wie bisher an das Frontier-Modell. Rechnungsstreitigkeiten gehen an ein Reasoning-Modell, das mehrere Rechnungen Schritt für Schritt durcharbeitet; es ist langsam und teuer, aber nur 5.000 Fragen am Tag brauchen es.",
          "Die Qualität bei schwierigen Fragen <em>steigt</em> sogar, weil sie jetzt ein stärkeres Modell bekommen als vorher."
        ],
        "flows": [
          "mittel",
          "komplex"
        ]
      },
      {
        "title": "Ein Sicherheitsnetz: bei Zweifel eskalieren",
        "text": [
          "Router machen Fehler. Nachdem das kleine Modell geantwortet hat, sucht <b>ein schneller Check</b> nach Warnzeichen: niedrige Konfidenz, ein ungültiges Format oder ein Thema, das das kleine Modell nicht behandeln sollte. Schlägt er fehl, geht die Frage an das Frontier-Modell.",
          "Etwa 4% der einfachen Fragen werden eskaliert. Der Nutzer wartet etwas länger, bekommt aber nie die schwache Antwort."
        ],
        "takeaway": "Erst günstig routen, bei Zweifel eskalieren.",
        "metrics": [
          {
            "label": "Eskaliert",
            "value": "4% der einfachen"
          }
        ],
        "flows": [
          "Antwort",
          "erneut"
        ]
      },
      {
        "title": "Das Ergebnis, gemessen",
        "text": [
          "Gleicher Assistent, gleiches Eval-Set. Die Tagesrechnung sinkt von 450 $ auf etwa 310 $, die typische Latenz von 2,5 s auf 0,6 s, und die Gesamtqualität steigt von 92% auf 93%.",
          "Traffic ändert sich mit der Zeit (ein neues Smartphone, eine Preisänderung), also prüf die Entscheidungen des Routers jeden Monat erneut gegen das Eval."
        ],
        "takeaway": "Routing bringt Kosten- und Tempovorteile; das Eval beweist, dass du nicht mit Qualität bezahlt hast.",
        "metrics": [
          {
            "label": "Kosten",
            "value": "450 $ → 310 $ / Tag"
          },
          {
            "label": "Typische Latenz",
            "value": "2,5 → 0,6 s"
          },
          {
            "label": "Qualität",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "F",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Router selbst ist ein Frontier-Modell-Aufruf, der 2 Sekunden dauert. Was ist das Problem?",
        "options": [
          "Keins, Genauigkeit ist am wichtigsten",
          "Er fügt jeder Anfrage Latenz und Kosten hinzu und frisst die Ersparnis auf",
          "Router müssen regelbasiert sein",
          "Er schickt alles an das Reasoning-Modell"
        ],
        "why": "Der Router läuft bei jeder Anfrage, also muss er viel günstiger und schneller sein als die Modelle, zwischen denen er wählt."
      },
      {
        "q": "Nach der Einführung des Routings sinkt die Qualität bei einfachen Fragen von 97% auf 89%. Was ist die beste Lösung?",
        "options": [
          "Das kleine Modell komplett entfernen",
          "Einen Konfidenz-Check einbauen, der zweifelhafte Antworten eskaliert, und den Router mit falsch gerouteten Beispielen neu trainieren",
          "Die Temperature beim kleinen Modell erhöhen",
          "Stattdessen nach Nachrichtenlänge routen"
        ],
        "why": "Behalte die Ersparnis dort, wo das kleine Modell gut ist, fang seine zweifelhaften Fälle mit einem Fallback ab und verbessere den Router mit den Fragen, die er falsch zugeordnet hat."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Wie ein Modell ein Foto liest: Vision-Language-Modelle",
    "summary": "Ein Versicherer will, dass KI Fotos von Autoschäden und gescannte Rechnungen ansieht: Folge einem Foto von Pixeln zu Tokens, rechne nach, was es kostet, und lerne, wann einfaches OCR die bessere Wahl ist.",
    "nodes": {
      "photo": {
        "label": "Schadenfoto",
        "sub": "verbeultes Auto · 448×448 px",
        "tag": "Bild"
      },
      "prompt": {
        "label": "Frage des Gutachters",
        "sub": "„Was ist beschädigt?“ · 15 Tokens",
        "tag": "Text"
      },
      "patches": {
        "label": "Patches",
        "sub": "28 × 28 Raster aus 16×16-px-Quadraten"
      },
      "enc": {
        "label": "Vision Encoder",
        "sub": "jedes Patch → 1.024 Zahlen"
      },
      "proj": {
        "label": "Projektor",
        "sub": "1.024 → 4.096 Zahlen"
      },
      "llm": {
        "label": "Sprachmodell",
        "sub": "liest nur Text-Tokens"
      },
      "ans": {
        "label": "Antwort",
        "sub": "wartet",
        "tag": "Text raus"
      },
      "inv": {
        "label": "Gescannte Rechnung",
        "sub": "Werkstattrechnung · 1 Seite",
        "tag": "Dokument"
      },
      "ocr": {
        "label": "OCR",
        "sub": "Bild → reiner Text · ≈ 400 Tokens"
      },
      "rule": {
        "label": "Pro Dokument wählen",
        "sub": "getippter Text: OCR · Fotos, Tabellen, Handschrift: VLM"
      }
    },
    "edges": {
      "p-l": "Pixel?",
      "q-l": "Text-Tokens",
      "j-l": "Bild-Tokens",
      "o-l": "Text"
    },
    "steps": [
      {
        "title": "„Kann die KI sich die Fotos ansehen?“",
        "text": [
          "Ein Kfz-Versicherer bekommt 8.000 Schadensmeldungen am Tag, jede mit etwa 6 Fotos vom Schaden. Die Gutachter wollen eine erste Einschätzung: Was ist kaputt, und passt es zur Schilderung?",
          "Ein reines Textmodell kann das Foto gar nicht annehmen. Es liest nur <b>Text-Tokens</b>, also wissen die Pixel nicht, wohin."
        ],
        "metrics": [
          {
            "label": "Meldungen",
            "value": "8.000 / Tag"
          },
          {
            "label": "Fotos",
            "value": "≈ 6 pro Meldung"
          }
        ],
        "flows": [
          "Frage",
          "Foto"
        ],
        "callout": "Input not supported: image"
      },
      {
        "title": "Schritt 1: das Foto in Patches schneiden",
        "text": [
          "Ein Vision-Language-Modell (VLM) ergänzt ein Frontend für Bilder. Zuerst skaliert es das Foto, hier auf 448×448 Pixel, und schneidet es in ein Raster kleiner Quadrate, sogenannte <b>Patches</b>, je 16×16 Pixel.",
          "448 ÷ 16 = 28, also wird das Foto zu 28 × 28 = 784 Patches."
        ],
        "metrics": [
          {
            "label": "Raster",
            "value": "28 × 28"
          },
          {
            "label": "Patches",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Schritt 2: jedes Patch in Zahlen verwandeln",
        "text": [
          "Der <b>Vision Encoder</b> ist ein Transformer, trainiert auf Millionen Bildern mit Bildunterschriften. Er macht aus jedem Patch einen Vektor aus etwa 1.024 Zahlen.",
          "Weil die Patches einander ansehen, „weiß“ der Vektor eines Patches mit zerknautschtem Blech, dass er neben einem Scheinwerfer liegt. Aus Kanten, Farben und Formen wird Bedeutung."
        ],
        "subs": {
          "enc": "784 Vektoren × 1.024 Zahlen"
        },
        "metrics": [
          {
            "label": "Vektoren",
            "value": "784"
          },
          {
            "label": "Größe je",
            "value": "≈ 1.024"
          }
        ],
        "flows": [
          "Patch"
        ]
      },
      {
        "title": "Schritt 3: in die Sprache des Modells übersetzen",
        "text": [
          "Diese Vektoren sind in der „Sprache“ des Encoders, nicht in der des LLM. Ein kleiner <b>Projektor</b> bildet jeden in denselben Raum ab wie die Wort-Embeddings des LLM, hier 4.096 Zahlen.",
          "Jetzt sieht jedes Patch für das LLM aus wie ein weiteres Token: ein Bild-Token."
        ],
        "takeaway": "Für das LLM ist ein Bild nur eine lange Reihe zusätzlicher Tokens.",
        "subs": {
          "llm": "liest Bild- + Text-Tokens"
        },
        "flows": [
          "Vektoren",
          "784 Tokens"
        ]
      },
      {
        "title": "Schritt 4: beides lesen, in Text antworten",
        "text": [
          "Das LLM liest die 784 Bild-Tokens und die 15 Frage-Tokens als eine Sequenz, mit derselben Attention, die es für Wörter nutzt. Dann schreibt es die Antwort als ganz normalen Text.",
          "Dieser ganze Stapel ist ein <b>Vision-Language-Modell</b>. Am Ende steht keine neue Art von Modell: Der „Vision“-Teil ist nur das Frontend, das du gerade gebaut hast."
        ],
        "takeaway": "Bild → Patches → Encoder → Projektor → LLM → Text.",
        "subs": {
          "ans": "Stoßstange vorne gerissen, linker Scheinwerfer kaputt"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "Frage",
          null
        ],
        "callout": "Schaden passt zu einem Auffahrunfall bei geringem Tempo."
      },
      {
        "title": "Fotos sind der teure Teil des Prompts",
        "text": [
          "<b>Bild-Tokens</b> werden wie Text-Tokens abgerechnet. Ein Foto ≈ 784 Tokens; 6 Fotos ≈ 4.700 pro Meldung, gegenüber 15 für die Frage. Größere Bilder oder ein High-Detail-Modus können ein Foto über 1.500 treiben.",
          "8.000 Meldungen × 4.700 ≈ 38 Mio. Tokens am Tag. Sag dem Kunden: Fotos auf das skalieren oder zuschneiden, was die Aufgabe braucht."
        ],
        "takeaway": "Bild-Tokens dominieren die Rechnung: Wähl die Bildgröße bewusst.",
        "subs": {
          "photo": "6 Fotos pro Meldung"
        },
        "labels": {
          "j-l": "≈ 4.700 Tokens"
        },
        "metrics": [
          {
            "label": "Pro Foto",
            "value": "≈ 784 Tokens"
          },
          {
            "label": "Pro Meldung",
            "value": "≈ 4.700"
          },
          {
            "label": "Pro Tag",
            "value": "≈ 38 Mio. Tokens"
          }
        ],
        "flows": [
          null,
          "Frage"
        ]
      },
      {
        "title": "Rechnungen: VLM oder OCR + Text-LLM?",
        "text": [
          "Bei getippten Werkstattrechnungen extrahiert einfaches <b>OCR</b> den Text, ≈ 400 Tokens statt ≈ 1.500 für die Seite als Bild, und ein Text-LLM liest ihn günstig und gut.",
          "Aber OCR bringt Tabellenspalten durcheinander und liest handschriftliche Notizen falsch; ein VLM sieht das Layout. Teste beides an 100 echten Dokumenten und wähle pro Dokumenttyp."
        ],
        "takeaway": "OCR für sauberen getippten Text; VLM für Fotos, komplexe Tabellen und Handschrift. Lass ein Testset entscheiden.",
        "subs": {
          "llm": "Text-LLM reicht hier",
          "ans": "Teile 1.240 € · Arbeit 380 €"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 Tokens"
          },
          {
            "label": "VLM",
            "value": "≈ 1.500 Tokens"
          }
        ],
        "flows": [
          "Seite",
          "400 Tokens",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Logistikfirma will täglich 50.000 saubere, getippte Versandetiketten lesen und die Sendungsnummer herausziehen. Bester erster Ansatz?",
        "options": [
          "Jedes Etikettbild an das größte VLM schicken",
          "Das Etikett per OCR lesen, dann ein kleines Textmodell oder eine Regex",
          "Einen neuen Vision Encoder trainieren",
          "Ein Reasoning-Modell mit dem Bild"
        ],
        "why": "Sauberer getippter Text ist genau das, was OCR gut und billig kann. Zahl nur dann für Bild-Tokens, wenn Layout, Fotos oder Handschrift echtes visuelles Verständnis brauchen."
      },
      {
        "q": "Ein VLM-Aufruf mit 10 hochaufgelösten Fotos ist langsam und teuer. Was ist die direkteste Lösung?",
        "options": [
          "Den Text-Prompt kürzen",
          "Die Temperature senken",
          "Auf ein reines Textmodell wechseln",
          "Die Fotos skalieren oder zuschneiden, damit jedes weniger Patches und Tokens ergibt"
        ],
        "why": "Bild-Tokens wachsen mit der Zahl der Patches, also senken kleinere oder zugeschnittene Bilder Tokens, Kosten und Latenz. Der Text-Prompt ist nur ein winziger Anteil."
      }
    ]
  }
});
