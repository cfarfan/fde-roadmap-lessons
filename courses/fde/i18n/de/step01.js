// Deutsch: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Machine Learning und die drei Arten, wie Maschinen lernen",
    "summary": "Ein Versicherer ersetzt eine handgeschriebene Betrugsregel durch eine aus Beispielen gelernte und lernt dann Supervised, Unsupervised und Reinforcement Learning kennen.",
    "nodes": {
      "claims": {
        "label": "Neue Schäden",
        "sub": "einer über 14.200 $"
      },
      "rule": {
        "label": "Handgeschriebene Regel",
        "sub": "Betrag > 10.000 $",
        "tag": "dein Code"
      },
      "labeled": {
        "label": "Gelabelte Schäden",
        "sub": "100.000 alte Schäden",
        "tag": "Beispiele"
      },
      "model": {
        "label": "Betrugsmodell",
        "sub": "findet eigene Regel"
      },
      "queue": {
        "label": "Prüfliste",
        "sub": "zu prüfende Schäden"
      },
      "unlabeled": {
        "label": "Ungelabelte Schäden",
        "sub": "2 Mio., ohne Antworten"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "gruppiert ähnliche Schäden",
        "tag": "unsupervised"
      },
      "groups": {
        "label": "Gefundene Gruppen",
        "sub": "4 Gruppen"
      },
      "bot": {
        "label": "Schaden-Chatbot",
        "sub": "schreibt 2 Antworten",
        "tag": "Reinforcement"
      },
      "raters": {
        "label": "Menschliche Bewerter",
        "sub": "wählen die bessere"
      },
      "ask": {
        "label": "Gibt es Labels?",
        "sub": "ja → supervised · keine → unsupervised · ein Score → Reinforcement"
      }
    },
    "edges": {
      "c-r": "prüfen",
      "r-q": "markieren",
      "l-m": "lernen",
      "m-q": "markieren",
      "u-c": "keine Labels",
      "c-g": "Gruppen",
      "b-h": "Antworten",
      "h-b": "Belohnung"
    },
    "steps": [
      {
        "title": "Der alte Weg: Du schreibst die Regel",
        "text": [
          "Das Betrugsteam eines Versicherers hat eine <b>handgeschriebene Regel</b> verfasst: Markiere jeden Schaden über 10.000 $. Sieh zu, wie ein Schaden sie durchläuft.",
          "Sie ist leicht zu erklären, aber Betrüger haben gelernt, bei 9.800 $ zu bleiben. Die Regel erkennt etwa 35% des Betrugs, und jeder neue Trick braucht jemanden, der eine weitere Regel schreibt."
        ],
        "metrics": [
          {
            "label": "Betrug erkannt",
            "value": "≈35%"
          }
        ],
        "flows": [
          "14.200 $",
          "markieren"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "Der ML-Weg: Beispiele zeigen, Regel bekommen",
        "text": [
          "Jetzt gibst du einem Modell 100.000 alte Schäden, jeder von Ermittlern als Betrug oder legitim markiert. Niemand schreibt die Regel: Das Modell leitet sie aus den Beispielen ab. Das ist <b>Machine Learning</b>.",
          "Es erkennt Muster, an die niemand beim Programmieren gedacht hat, etwa neue Police plus Unfall am Wochenende plus immer dieselbe Werkstatt. Jetzt erkennt es etwa 70%."
        ],
        "takeaway": "Regeln kommen von Menschen; ML lernt die Regel aus Beispielen.",
        "metrics": [
          {
            "label": "Regel",
            "value": "≈35%"
          },
          {
            "label": "Gelernt",
            "value": "≈70%"
          }
        ],
        "flows": [
          "Beispiele",
          "markieren"
        ]
      },
      {
        "title": "Art 1: Supervised, jedes Beispiel hat die Antwort",
        "text": [
          "Jeder dieser Schäden kam mit der richtigen Antwort: Betrug oder legitim. Aus Beispielen mit Antworten zu lernen heißt <b>Supervised Learning</b>.",
          "Das ist die häufigste Art, die du einsetzen wirst: Support-Tickets an das richtige Team leiten, Kredite bewerten, Spam erkennen. Der Haken: Jemand musste diese Antworten erst einmal liefern."
        ],
        "takeaway": "Supervised = Beispiele mit Labels rein, ein Vorhersagemodell raus.",
        "subs": {
          "model": "supervised · Betrug oder legitim"
        },
        "flows": [
          "Schaden + Antwort"
        ],
        "callout": "Schaden #8812 → „Betrug“"
      },
      {
        "title": "Art 2: Unsupervised, Gruppen ohne Antworten finden",
        "text": [
          "Der Versicherer hat außerdem 2 Millionen Schäden, die nie jemand geprüft hat. Keine Labels, also gibt es nichts vorherzusagen. <b>Unsupervised Learning</b> sucht stattdessen nach Struktur: Es fasst ähnliche Schäden zusammen.",
          "Es findet 4 Gruppen. Eine kleine Gruppe von 300 Schäden teilt sich eine Telefonnummer und eine Werkstatt. Das Modell kann nicht „Betrug“ sagen, aber die Ermittler wissen jetzt, wo sie suchen müssen."
        ],
        "subs": {
          "groups": "4 Gruppen · 1 auffällig: 300"
        },
        "metrics": [
          {
            "label": "Labels",
            "value": "keine"
          },
          {
            "label": "Auffällige Gruppe",
            "value": "300 Schäden"
          }
        ],
        "flows": [
          "2 Mio. Schäden",
          "4 Gruppen"
        ]
      },
      {
        "title": "Art 3: Reinforcement, handeln, belohnt werden, besser werden",
        "text": [
          "Der Chatbot des Versicherers schreibt zwei Antworten auf eine Kundenfrage. Ein menschlicher Bewerter wählt die bessere, und diese Wahl wird zur Belohnung, die den Bot ein Stück weiterbringt. Diese Schleife ist <b>Reinforcement Learning</b>.",
          "So werden Chatbots feinabgestimmt (RLHF), und genauso Roboter und Spiel-KIs: Niemand nennt den richtigen Zug, es gibt nur eine Bewertung für das, was sie getan haben."
        ],
        "takeaway": "Reinforcement = ausprobieren, bewertet werden, mehr von dem tun, was gut ankam.",
        "subs": {
          "bot": "lernt aus Belohnungen"
        },
        "flows": [
          "A · B",
          "+1 für B"
        ]
      },
      {
        "title": "Deine erste Frage: „Habt ihr Labels?“",
        "text": [
          "Die Daten des Kunden bestimmen die Methode, und das entscheidende Kriterium sind <b>Labels</b>. Alte Tickets, schon nach Team getaggt? Supervised. Berge von Datensätzen, die niemand gelabelt hat? Fang unsupervised an, um Gruppen zu finden, die sich zu labeln lohnen. Ein Agent, der handelt und bewertet werden kann? Reinforcement.",
          "Frag das im ersten Meeting: Es entscheidet über Plan und Kosten."
        ],
        "takeaway": "Prüf die Daten vor dem Algorithmus: Labels, keine Labels oder Belohnungen.",
        "metrics": [
          {
            "label": "Labels",
            "value": "supervised"
          },
          {
            "label": "Keine Labels",
            "value": "unsupervised"
          },
          {
            "label": "Belohnungen",
            "value": "Reinforcement"
          }
        ],
        "flows": [
          "Labels",
          "Rohdaten",
          "Belohnung"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Logistikunternehmen hat 50.000 alte Support-Tickets, jedes mit dem Team getaggt, das es gelöst hat. Neue Tickets sollen automatisch zugeteilt werden. Was passt?",
        "options": [
          "Unsupervised Learning, um die Tickets zu gruppieren",
          "Reinforcement Learning, das richtige Zuteilungen belohnt",
          "Supervised Learning auf den getaggten Tickets",
          "Eine handgeschriebene Keyword-Regel pro Team"
        ],
        "why": "Die alten Tags sind Labels: Beispiele mit der richtigen Antwort. Genau das braucht Supervised Learning."
      },
      {
        "q": "Ein Händler hat 3 Millionen Transaktionen und keine Aufzeichnung, welche davon Betrug waren. Was ist ein sinnvoller erster Schritt?",
        "options": [
          "Ein Supervised-Betrugsmodell auf allen 3 Millionen trainieren",
          "Die Transaktionen clustern und Analysten die auffälligen Gruppen prüfen lassen",
          "Reinforcement Learning nutzen und das Modell für jeden gefundenen Betrug belohnen",
          "Warten, bis Betrug gelabelt ist, bevor man irgendetwas tut"
        ],
        "why": "Ohne Labels gibt es noch nichts vorherzusagen. Unsupervised-Gruppierung findet verdächtige Ecken, und die geprüften werden später zu Labels für ein Supervised-Modell."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Features: aus einem Schaden werden Zahlen",
    "summary": "Die rohen Schadensdaten eines Versicherers werden zu Zahlen für ein Betrugsmodell, und Kategorien werden zu 0/1-Spalten, ohne eine falsche Reihenfolge zu erfinden.",
    "nodes": {
      "claim": {
        "label": "Roher Schaden",
        "sub": "Sa 02:47 · 4.800 $ · Web · Notiz",
        "tag": "Kundendaten"
      },
      "time": {
        "label": "Zeit-Features",
        "sub": "Stunde 2 · Wochenende 1",
        "tag": "Feature"
      },
      "amt": {
        "label": "Betragsverhältnis",
        "sub": "Schaden ÷ Schnitt = 6,0",
        "tag": "Feature"
      },
      "note": {
        "label": "Notizlänge",
        "sub": "212 Zeichen",
        "tag": "Feature"
      },
      "chan": {
        "label": "Kanal",
        "sub": "Web = 1 · App = 2 · Telefon = 3",
        "tag": "Kategorie"
      },
      "model": {
        "label": "Betrugsmodell",
        "sub": "liest nur Zahlen"
      },
      "zip": {
        "label": "Postleitzahl",
        "sub": "10.000 Werte → 10.000 Spalten",
        "tag": "Kategorie"
      }
    },
    "edges": {
      "c-m": "Rohspalten"
    },
    "steps": [
      {
        "title": "Das Modell liest nur Zahlen",
        "text": [
          "Der Versicherer will ein Betrugsmodell auf 100.000 alten Schäden. Aber ein Schaden besteht aus Zeitstempel, Dollarbetrag, Kanal und einer Freitextnotiz, und ein Modell kann nur mit Zahlen rechnen.",
          "Jede Zahl, die du ihm gibst, ist ein <b>Feature</b>. Mit den Rohspalten kann es eigentlich nur den Betrag nutzen und erkennt etwa 38% des Betrugs."
        ],
        "takeaway": "Ein Modell sieht nie „einen Schaden“. Es sieht die Zahlen, die du für es ausgewählt hast.",
        "metrics": [
          {
            "label": "Schäden",
            "value": "100.000"
          },
          {
            "label": "Betrug erkannt",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "4.800 $"
        ]
      },
      {
        "title": "Zeitstempel → Stunde und Wochenende",
        "text": [
          "„2025-03-08 02:47“ sagt als String nichts. Zerleg ihn in das, was einen Ermittler interessiert: Tageszeit (2) und ein Wochenend-Flag (1). Schäden, die samstags um 2 Uhr nachts gemeldet werden, sind seltener und riskanter.",
          "Rohfelder in nützliche Zahlen zu verwandeln heißt <b>Feature Engineering</b>. Der erkannte Betrug steigt auf etwa 52%."
        ],
        "metrics": [
          {
            "label": "Features",
            "value": "3"
          },
          {
            "label": "Betrug erkannt",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "Sa 02:47",
          "2 · 1"
        ]
      },
      {
        "title": "Betrag → Verhältnis, Notiz → Länge",
        "text": [
          "4.800 $ sind für den einen Kunden normal und für den anderen absurd. Teil durch den Durchschnittsschaden dieses Kunden (800 $): Ein <b>Verhältnis</b> von 6,0 sagt „ungewöhnlich für ihn“.",
          "Die Freitextnotiz wird zu ihrer Länge, 212 Zeichen. Lange, übererklärte Geschichten erweisen sich als Betrugssignal. Betrug erkannt: etwa 66%."
        ],
        "takeaway": "Gute Features kodieren, was ein Experte schon weiß.",
        "metrics": [
          {
            "label": "Features",
            "value": "5"
          },
          {
            "label": "Betrug erkannt",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "4.800 $",
          "Notiz",
          "6,0",
          "212"
        ]
      },
      {
        "title": "„Sollen wir ein besseres Modell kaufen?“",
        "text": [
          "Der Kunde fragt nach einem tiefen neuronalen Netz. Du testest es auf den Rohspalten: etwa 44% erkannt. Das einfache Modell mit deinen 5 Features schafft 66%.",
          "Das Modell kann nur Muster finden, die in seinen Eingaben stecken. Ein gutes <b>Signal</b> in den Daten schlägt zusätzliche Schichten fast immer, und es ist billiger zu erklären."
        ],
        "takeaway": "Bessere Features schlagen meist ein aufwendigeres Modell.",
        "subs": {
          "model": "einfaches Modell · 5 Features"
        },
        "metrics": [
          {
            "label": "Tiefes Modell, roh",
            "value": "≈ 44%"
          },
          {
            "label": "Einfach, 5 Features",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Kanal: Web = 1, App = 2, Telefon = 3?",
        "text": [
          "Der Kanal ist eine <b>Kategorie</b>: Web, App oder Telefon. Die schnelle Lösung: Man nummeriert sie mit 1, 2, 3.",
          "Jetzt glaubt das Modell, Telefon sei „dreimal Web“ und App liege genau in der Mitte. Diese Reihenfolge ist falsch: Du hast sie erfunden, und das Modell lernt munter daraus."
        ],
        "flows": [
          "Telefon",
          "3"
        ],
        "callout": "Gelernt: Telefon (3) = 3 × Web (1), App liegt mittig"
      },
      {
        "title": "One-Hot: eine 0/1-Spalte pro Wert",
        "text": [
          "Gib stattdessen jedem Kanal eine eigene Spalte und setz genau eine davon auf 1. Ein Telefon-Schaden wird zu Web 0, App 0, Telefon 1. Das ist <b>One-Hot-Encoding</b>.",
          "Kein Wert ist „größer“ als ein anderer, also lernt das Modell für jeden Kanal einen eigenen Effekt. Betrug erkannt: etwa 69%."
        ],
        "takeaway": "Kategorien ohne natürliche Reihenfolge bekommen One-Hot-Spalten, keine Zahlen.",
        "subs": {
          "chan": "Web 0 · App 0 · Telefon 1",
          "model": "einfaches Modell · 8 Features"
        },
        "metrics": [
          {
            "label": "Features",
            "value": "8"
          },
          {
            "label": "Betrug erkannt",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "Telefon",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "Die Falle: 10.000 Postleitzahlen",
        "text": [
          "Codierst du die Postleitzahl One-Hot, kommen 10.000 Spalten dazu, fast alle 0. Bei 100.000 Schäden hat jede PLZ etwa 10 Beispiele, zu wenige zum Lernen. Das ist <b>hohe Kardinalität</b>.",
          "Nenn dem Kunden die Lösung: die 100 häufigsten PLZ plus „Sonstige“ behalten oder eine gröbere Region verwenden."
        ],
        "takeaway": "One-Hot passt für eine Handvoll Werte; Kategorien mit Tausenden gruppierst oder ersetzt du.",
        "subs": {
          "zip": "Top 100 + „Sonstige“ = 101 Sp."
        },
        "metrics": [
          {
            "label": "One-Hot-PLZ",
            "value": "10.000 Sp."
          },
          {
            "label": "Schäden pro PLZ",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + Sonst.",
            "value": "101 Sp."
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Das Churn-Modell einer Bank hat eine Spalte „Zahlungsart“: Karte, Überweisung, PayPal oder Rechnung. Wie sollte sie ins Modell?",
        "options": [
          "Als 1, 2, 3, 4 in alphabetischer Reihenfolge",
          "Als vier 0/1-Spalten, eine pro Zahlungsart",
          "Als 1, 2, 3, 4, sortiert nach Beliebtheit",
          "Weglassen: Modelle können keinen Text nutzen"
        ],
        "why": "Zahlungsarten haben keine natürliche Reihenfolge, also erfindet jede Nummerierung eine. One-Hot gibt jeder Zahlungsart eine eigene Spalte und einen eigenen Effekt."
      },
      {
        "q": "Ein Händler hat 200.000 Bestellungen und eine Produkt-ID-Spalte mit 40.000 verschiedenen Produkten. Ein Kollege will sie One-Hot codieren. Was sagst du?",
        "options": [
          "Gute Idee: mehr Spalten heißt mehr Information",
          "Nummerier die Produkte stattdessen von 1 bis 40.000",
          "Nimm ein größeres Modell, damit es 40.000 Spalten verkraftet",
          "Gruppieren: die Produktkategorie One-Hot codieren oder die Top-Produkte plus „Sonstige“"
        ],
        "why": "Bei etwa 5 Bestellungen pro Produkt sind die meisten Spalten fast leer, und das Modell kann nichts aus ihnen lernen. Reduzier zuerst die Kardinalität."
      }
    ]
  },
  "train-validation-test-split": {
    "title": "Warum wir Daten dreifach aufteilen",
    "summary": "Trainings-, Validierungs- und Testset: wie du zu einem Wert kommst, dem der Kunde vertrauen kann.",
    "nodes": {
      "data": {
        "label": "Gelabelte Schäden",
        "sub": "100.000 alte Schadensfälle, 2% Betrug",
        "tag": "Kundendaten"
      },
      "train": {
        "label": "Trainingsset",
        "sub": "70.000 Fälle"
      },
      "val": {
        "label": "Validierungsset",
        "sub": "15.000 Fälle"
      },
      "test": {
        "label": "Testset",
        "sub": "15.000 Fälle · weggesperrt"
      },
      "model": {
        "label": "Betrugsmodell",
        "sub": "lernt…"
      },
      "score": {
        "label": "Gemeldeter Wert",
        "sub": "was der Kunde hört"
      }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "lernen",
      "va-m": "vergleichen",
      "m-s": "finales Modell",
      "te-s": "erster Blick"
    },
    "steps": [
      {
        "title": "Der Kunde hat Historie und will eine Zahl",
        "text": [
          "Ein Versicherer gibt dir 100.000 alte Schadensfälle, jeder von Ermittlern als „Betrug“ oder „legitim“ gelabelt. Er will ein Modell, das neuen Betrug markiert, und er will wissen, wie gut es sein wird, <em>bevor</em> es live geht.",
          "Die Falle: Wenn du das Modell an denselben Fällen misst, aus denen es gelernt hat, bewertest du einen Schüler mit genau der Prüfung, die er auswendig gelernt hat."
        ],
        "takeaway": "Ein Wert ist nur auf Daten aussagekräftig, die das Modell nie gesehen hat.",
        "metrics": [
          {
            "label": "Fälle",
            "value": "100.000"
          },
          {
            "label": "Betrugsrate",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Teile auf, bevor du irgendetwas anderes tust",
        "text": [
          "Vor dem Training teilst du die Daten auf: etwa 70% zum Lernen, 15% für Entscheidungen, 15% zurückgehalten für eine letzte Prüfung.",
          "Halte die Betrugsrate von 2% in jedem Teil gleich (ein stratifizierter Split), sonst bekommt das Testset vielleicht zu wenige Betrugsfälle, um etwas auszusagen."
        ],
        "takeaway": "Zuerst aufteilen, damit keine Entscheidung je das Testset berührt.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Training: Das Modell lernt aus 70.000 Fällen",
        "text": [
          "Das Modell passt sich an die Trainingsfälle an. Auf ihnen erreicht es 99% Accuracy, was großartig klingt und sehr wenig bedeutet.",
          "Ein Modell kann Eigenheiten seiner Trainingsdaten auswendig lernen (die Tippgewohnheiten eines Sachbearbeiters, ein Muster in den Fall-IDs), statt zu lernen, wie Betrug aussieht. Das ist <b>Overfitting</b>, also hohe Varianz."
        ],
        "takeaway": "Hohe Trainingswerte sind zu erwarten. Sie beweisen noch nichts.",
        "subs": {
          "model": "Trainings-Accuracy 99%"
        },
        "metrics": [
          {
            "label": "Train-Accuracy",
            "value": "99%"
          }
        ],
        "flows": [
          "Batch"
        ]
      },
      {
        "title": "Validierung: zwischen Versionen wählen",
        "text": [
          "Du probierst drei Versionen: eine einfache, eine tiefe und eine dazwischen. Jede wird auf dem Trainingsset trainiert und auf dem Validierungsset bewertet.",
          "Die tiefe fällt bei der Validierung von 99% auf 88% (sie hat overfittet). Die einfache kommt auf 90% (zu einfach, hoher Bias). Die mittlere erreicht 94% und gewinnt. In der Validierung triffst du deine Entscheidungen."
        ],
        "takeaway": "Validierungsdaten wählen das Modell und seine Einstellungen aus.",
        "subs": {
          "model": "Version B gewählt · Val 94%"
        },
        "metrics": [
          {
            "label": "A einfach",
            "value": "90%"
          },
          {
            "label": "B mittel",
            "value": "94%"
          },
          {
            "label": "C tief",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Einmal testen, diese Zahl melden",
        "text": [
          "Erst jetzt entsperrst du das Testset und bewertest das gewählte Modell, ein einziges Mal. Es erreicht 93%, etwas unter der Validierung, und das ist normal: Du hast auf der Validierung getunt, also ist sie etwas optimistisch.",
          "Diese 93% kommen auf die Folie für den Kunden. Wenn du nach dem Blick darauf noch nachbesserst, wird das Testset zu einem zweiten Validierungsset und verliert seinen Wert."
        ],
        "takeaway": "Das Testset wird einmal benutzt, ganz am Ende.",
        "subs": {
          "score": "93% auf ungesehenen Fällen"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Auf Leakage achten, nach Zeit aufteilen",
        "text": [
          "Sechs Monate nach dem Launch liegt die echte Accuracy bei 81%. Die Ursache: Derselbe Anspruchsteller tauchte im Training und im Test auf, und einige Features wurden erst <em>nach</em> der Ermittlung ausgefüllt. Das Testset war undicht.",
          "Für alles, was die Zukunft vorhersagt, teilst du nach Datum auf: Training auf Fällen von 2023–2024, Test auf Fällen von 2025. Das liefert vor dem Launch eine niedrigere, ehrliche Zahl statt einer Überraschung danach."
        ],
        "takeaway": "Wenn das Testset in die Zukunft schauen kann, lügt der Wert.",
        "subs": {
          "train": "Fälle 2023–2024",
          "test": "nur Fälle 2025",
          "score": "89% · ehrlich"
        },
        "metrics": [
          {
            "label": "Undichter Test",
            "value": "93%"
          },
          {
            "label": "Live",
            "value": "81%"
          },
          {
            "label": "Zeit-Split",
            "value": "89%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Du hast 12 Einstellungen ausprobiert und die mit dem besten Wert auf dem Testset gewählt. Was ist falsch?",
        "options": [
          "Nichts, genau dafür ist das Testset da",
          "Das Testset ist zum Validierungsset geworden, sein Wert ist jetzt optimistisch",
          "Du hättest stattdessen das Trainingsset verwenden sollen",
          "Zwölf Einstellungen sind zu wenige für einen Vergleich"
        ],
        "why": "Jede Entscheidung, die mit dem Testset getroffen wird, verbraucht es. Wähle auf der Validierung, dann teste einmal."
      },
      {
        "q": "Ein Churn-Modell soll die Kündigungen im nächsten Quartal vorhersagen. Wie solltest du die Daten aufteilen?",
        "options": [
          "Zufällig 70/15/15 mischen",
          "Nach Kundenname, alphabetisch",
          "Nach Zeit: Training auf älteren Monaten, Test auf den jüngsten",
          "Alle Daten fürs Training nutzen und auf einer Stichprobe davon testen"
        ],
        "why": "Wenn das Modell die Zukunft vorhersagt, bildet ein Test auf dem jüngsten Zeitraum ab, wie es eingesetzt wird, und verhindert, dass Informationen aus der Zukunft durchsickern."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precision, Recall und die Konfusionsmatrix",
    "summary": "Warum 98% Accuracy ein nutzloses Betrugsmodell bedeuten kann und wie du über den Trade-off sprichst.",
    "nodes": {
      "claims": {
        "label": "Fälle diesen Monat",
        "sub": "10.000 · 200 sind Betrug"
      },
      "model": {
        "label": "Betrugsmodell",
        "sub": "markiert verdächtige Fälle"
      },
      "tp": {
        "label": "Betrug erkannt",
        "sub": "richtig positiv",
        "tag": "Betrug · markiert"
      },
      "fn": {
        "label": "Betrug verpasst",
        "sub": "falsch negativ",
        "tag": "Betrug · nicht markiert"
      },
      "fp": {
        "label": "Fehlalarm",
        "sub": "falsch positiv",
        "tag": "legitim · markiert"
      },
      "tn": {
        "label": "Korrekt freigegeben",
        "sub": "richtig negativ",
        "tag": "legitim · nicht markiert"
      }
    },
    "edges": {
      "c-m": "bewerten",
      "m-tp": "markiert",
      "m-fp": "markiert"
    },
    "groups": {
      "cm": "Konfusionsmatrix · 10.000 Fälle"
    },
    "steps": [
      {
        "title": "Der Versicherer fragt: „Ist es genau?“",
        "text": [
          "Das Betrugsmodell bewertet jeden Fall. Von 10.000 Fällen in diesem Monat sind 200 tatsächlich Betrug. Die Ermittler können ein paar hundert Fälle im Monat prüfen.",
          "Der Kunde will eine Zahl. Accuracy ist die naheliegende, und hier ist sie die falsche."
        ],
        "metrics": [
          {
            "label": "Fälle",
            "value": "10.000"
          },
          {
            "label": "Betrug",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "Fall"
        ]
      },
      {
        "title": "Das 98%-Modell, das nichts erkennt",
        "text": [
          "Stell dir ein faules Modell vor, das zu jedem Fall „legitim“ sagt. Es liegt bei allen 9.800 legitimen Fällen richtig und bei den 200 Betrugsfällen falsch: 98% Accuracy, null Betrug erkannt.",
          "Die vier Boxen sind die <b>Konfusionsmatrix</b>: Jeder Fall landet in genau einer, je nachdem, was er wirklich war und was das Modell gesagt hat. Accuracy verbirgt, in welcher Box die Fehler landen."
        ],
        "takeaway": "Bei seltenen Ereignissen belohnt Accuracy das Nichtstun.",
        "subs": {
          "model": "faul: markiert nichts",
          "tp": "0",
          "fp": "0",
          "fn": "200 verpasst",
          "tn": "9.800"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "98%"
          },
          {
            "label": "Betrug erkannt",
            "value": "0 von 200"
          }
        ]
      },
      {
        "title": "Das echte Modell markiert 300 Fälle",
        "text": [
          "Das trainierte Modell markiert 300 Fälle. Die Ermittler prüfen sie: 150 sind echter Betrug (richtig positiv) und 150 sind ehrliche Kunden (falsch positiv). Es verpasst 50 Betrugsfälle (falsch negativ).",
          "Die übrigen 9.650 werden korrekt freigegeben. Die Accuracy liegt immer noch bei 98%, aber jetzt erzählen die Boxen eine ganz andere Geschichte."
        ],
        "subs": {
          "model": "Schwelle 0,5",
          "tp": "150 · richtig positiv",
          "fp": "150 · falsch positiv",
          "fn": "50 · falsch negativ",
          "tn": "9.650 · richtig negativ"
        },
        "metrics": [
          {
            "label": "Markiert",
            "value": "300"
          },
          {
            "label": "Accuracy",
            "value": "98%"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Precision: Wie viel von dem Markierten war Betrug?",
        "text": [
          "<b>Precision</b> = erkannt ÷ markiert = 150 ÷ 300 = 50%. Die Hälfte jedes Ermittlertags geht für ehrliche Kunden drauf, und diese Kunden bekommen ihre Auszahlung verspätet.",
          "Sag es dem Kunden in seinen Worten: „Jeder zweite Alarm ist echt.“"
        ],
        "takeaway": "Precision misst die Kosten von Fehlalarmen.",
        "metrics": [
          {
            "label": "Precision",
            "value": "50%"
          }
        ]
      },
      {
        "title": "Recall: Wie viel des gesamten Betrugs haben wir erkannt?",
        "text": [
          "<b>Recall</b> = erkannt ÷ gesamter echter Betrug = 150 ÷ 200 = 75%. Ein Viertel des Betrugs wird weiterhin ausgezahlt.",
          "In den Worten des Kunden: „Wir erkennen drei von vier Betrugsfällen.“ Wenn ein Betrugsfall im Schnitt 8.000 $ kostet, kosten die 50 verpassten Fälle 400.000 $ im Monat."
        ],
        "takeaway": "Recall misst die Kosten von verpassten Fällen.",
        "metrics": [
          {
            "label": "Recall",
            "value": "75%"
          },
          {
            "label": "Verpasster Betrug",
            "value": "400k $ / Mon."
          }
        ]
      },
      {
        "title": "Schwelle verschieben, das eine gegen das andere tauschen",
        "text": [
          "Senke die Schwelle des Modells von 0,5 auf 0,3, und es markiert 600 Fälle: 185 Betrugsfälle erkannt (Recall 92%), aber 415 Fehlalarme (Precision 31%). Hebst du sie an, passiert das Gegenteil.",
          "Es gibt nichts umsonst. Der richtige Punkt ist eine Geschäftsentscheidung: Ein verpasster Betrug kostet 8.000 $, eine Prüfung etwa 40 $ Ermittlerzeit. Leg dem Kunden beide Zahlen vor und lass ihn wählen."
        ],
        "takeaway": "Wähle die Schwelle anhand der Kosten eines verpassten Falls im Vergleich zu den Kosten eines Fehlalarms.",
        "subs": {
          "model": "Schwelle 0,3",
          "tp": "185 · richtig positiv",
          "fp": "415 · falsch positiv",
          "fn": "15 · falsch negativ",
          "tn": "9.385 · richtig negativ"
        },
        "metrics": [
          {
            "label": "Recall",
            "value": "92%"
          },
          {
            "label": "Precision",
            "value": "31%"
          },
          {
            "label": "Prüfungen",
            "value": "600 / Mon."
          }
        ],
        "flows": [
          "185",
          "415"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Krebs-Screening darf keine kranken Patienten übersehen; ein Folgetest ist günstig. Welche Metrik priorisierst du?",
        "options": [
          "Precision",
          "Recall",
          "Accuracy",
          "Trainings-Loss"
        ],
        "why": "Verpasste Fälle sind der teure Fehler, also willst du hohen Recall und nimmst mehr Fehlalarme in Kauf, die der günstige Folgetest aufklärt."
      },
      {
        "q": "Ein Spamfilter markiert 1.000 E-Mails; 950 davon sind Spam. Wie hoch ist seine Precision?",
        "options": [
          "95%",
          "5%",
          "Ohne die Zahl der verpassten Spam-Mails nicht bestimmbar",
          "50%"
        ],
        "why": "Precision braucht nur die markierten E-Mails: 950 ÷ 1.000 = 95%. Erst der Recall braucht die Zahl der verpassten Spam-Mails."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Wie ein neuronales Netz lernt",
    "summary": "Forward Pass, Loss, Gradient, Update: die Schleife hinter jedem trainierten Modell, LLMs eingeschlossen.",
    "nodes": {
      "x": {
        "label": "Kundenmerkmale",
        "sub": "18 Monate · 72 $ Rechnung · 4 Support-Anrufe"
      },
      "net": {
        "label": "Neuronales Netz",
        "sub": "3 Schichten · 12.000 Gewichte"
      },
      "out": {
        "label": "Vorhersage",
        "sub": "P(Churn)"
      },
      "truth": {
        "label": "Wahres Label",
        "sub": "Kunde hat gekündigt (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "wie falsch lagen wir?"
      },
      "gd": {
        "label": "Gradientenabstieg",
        "sub": "Schrittweite (Lernrate) 0,01",
        "tag": "Optimierer"
      }
    },
    "edges": {
      "x-n": "Eingaben",
      "n-o": "Sigmoid",
      "o-l": "vergleichen",
      "l-g": "Gradienten",
      "g-n": "Gewichte anpassen"
    },
    "steps": [
      {
        "title": "Forward Pass: Merkmale rein, Schätzung raus",
        "text": [
          "Ein Telekomanbieter will vorhersagen, welche Kunden kündigen. Für einen Kunden nimmt das Netz Merkmale auf (Vertragsdauer, Rechnung, Support-Anrufe), multipliziert sie Schicht für Schicht mit seinen Gewichten und endet mit einem rohen Wert, einem <b>Logit</b>.",
          "Eine Sigmoid-Funktion presst das Logit in eine Wahrscheinlichkeit. Mit zufälligen Startgewichten liegt die Schätzung bei 0,31: „bleibt wahrscheinlich“."
        ],
        "takeaway": "Ein neuronales Netz ist Gewichte mal Eingaben, viele Schichten tief.",
        "subs": {
          "out": "P(Churn) = 0,31"
        },
        "flows": [
          "x",
          "0,31"
        ]
      },
      {
        "title": "Loss: dem Fehler eine Zahl geben",
        "text": [
          "Dieser Kunde hat gekündigt, die richtige Antwort war also 1. Die <b>Loss</b>-Funktion macht aus der Lücke eine einzige Zahl. Für Ja/Nein-Probleme ist Log Loss üblich: −log(0,31) ≈ 1,17.",
          "Eine perfekte, sichere Schätzung liegt nahe 0. Eine sichere falsche Schätzung wird hart bestraft."
        ],
        "takeaway": "Trainieren heißt, diese Zahl kleiner zu machen.",
        "subs": {
          "loss": "−log(0,31) = 1,17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1,17"
          }
        ],
        "flows": [
          "0,31",
          "1"
        ]
      },
      {
        "title": "Gradient: Wo geht es bergab?",
        "text": [
          "Für jedes der 12.000 Gewichte beantwortet die Analysis (Backpropagation) eine Frage: Wenn ich dieses Gewicht ein wenig erhöhe, steigt oder sinkt der Loss, und wie schnell? Diese Liste von Steigungen ist der <b>Gradient</b>.",
          "Stell dir vor, du stehst an einem nebligen Hang: Du siehst das Tal nicht, aber du spürst, in welche Richtung der Boden unter deinen Füßen abfällt."
        ],
        "takeaway": "Der Gradient zeigt bergauf; wir gehen in die andere Richtung.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Update: einen kleinen Schritt machen",
        "text": [
          "Jedes Gewicht bewegt sich ein wenig gegen seine Steigung: <code>w = w − 0.01 × gradient</code>. Die 0,01 ist die <b>Lernrate</b>.",
          "Ist sie zu groß, schießt das Modell übers Ziel hinaus und der Loss springt hin und her; ist sie zu klein, dauert das Training ewig. Rechne denselben Kunden noch einmal, und die Vorhersage steigt auf 0,38."
        ],
        "subs": {
          "net": "Gewichte aktualisiert",
          "out": "P(Churn) = 0,38",
          "loss": "−log(0,38) = 0,97"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1,17 → 0,97"
          }
        ],
        "flows": [
          "Δw",
          "0,38"
        ]
      },
      {
        "title": "Wiederholen: Batches, Iterationen, Epochen",
        "text": [
          "Du aktualisierst nicht nach jedem einzelnen Kunden. Du mittelst den Gradienten über einen <b>Batch</b> von 500 Kunden und aktualisierst dann: Das ist eine <b>Iteration</b>. Bei 50.000 Kunden ergeben 100 Iterationen eine <b>Epoche</b>, einen kompletten Durchlauf durch die Daten.",
          "Nach 20 Epochen (2.000 Updates) sinkt der durchschnittliche Loss von 0,69 auf 0,31."
        ],
        "takeaway": "Lernen = Forward Pass, Loss, Gradient, Update, millionenfach.",
        "subs": {
          "x": "50.000 Kunden · Batches à 500",
          "net": "Epoche 20 von 20",
          "out": "P(Churn) für jeden Kunden",
          "loss": "Ø 0,31"
        },
        "metrics": [
          {
            "label": "Batch-Größe",
            "value": "500"
          },
          {
            "label": "Iterationen / Epoche",
            "value": "100"
          },
          {
            "label": "Ø Loss",
            "value": "0,69 → 0,31"
          }
        ],
        "flows": [
          "Batch",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Wissen, wann Schluss ist",
        "text": [
          "Der Trainings-Loss sinkt weiter, aber nach Epoche 14 beginnt der Loss auf dem <em>Validierungs</em>set zu steigen: Das Netz lernt Kunden auswendig, statt Muster zu lernen. Behalte die Gewichte aus Epoche 14.",
          "Ein LLM wird mit genau dieser Schleife trainiert, nur ist sein Loss „wie überrascht war ich vom nächsten Token?“, und sie läuft über Billionen von Tokens."
        ],
        "takeaway": "Hör auf, wenn der Validierungs-Loss steigt, nicht wenn der Trainings-Loss nicht mehr fällt.",
        "subs": {
          "net": "Gewichte aus Epoche 14 behalten",
          "loss": "Val-Loss steigt nach Epoche 14"
        },
        "metrics": [
          {
            "label": "Beste Epoche",
            "value": "14"
          },
          {
            "label": "Val-Loss",
            "value": "0,34 → 0,39"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Trainings-Loss springt wild auf und ab und pendelt sich nie ein. Was ist die wahrscheinlichste Ursache?",
        "options": [
          "Zu wenige Epochen",
          "Die Lernrate ist zu hoch",
          "Die Batch-Größe ist zu groß",
          "Das Testset ist zu klein"
        ],
        "why": "Eine zu große Schrittweite schießt bei jedem Update über das Tal hinaus, also springt der Loss, statt zu sinken."
      },
      {
        "q": "80.000 Beispiele, Batch-Größe 400, 5 Epochen. Wie viele Gewichts-Updates finden statt?",
        "options": [
          "400",
          "200",
          "1.000",
          "80.000"
        ],
        "why": "80.000 ÷ 400 = 200 Iterationen pro Epoche, mal 5 Epochen = 1.000 Updates."
      }
    ]
  },
  "epochs-batches-iterations": {
    "title": "Epochen, Batches und Iterationen",
    "summary": "Ein Supportteam lässt einen Ticket-Klassifikator feinabstimmen: Sieh zu, wie 10.000 Tickets in Batches durchlaufen, die Zähler ticken und der Loss fällt, und lerne, wann du aufhören solltest.",
    "nodes": {
      "cfg": {
        "label": "Job-Konfig",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Tickets",
        "sub": "10.000 gelabelt · 5 Queues"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 Tickets"
      },
      "model": {
        "label": "Klassifikator",
        "sub": "bisher 0 Updates"
      },
      "log": {
        "label": "Trainingslog",
        "sub": "Epoche 0 · Step 0"
      },
      "gpu": {
        "label": "GPU-Speicher",
        "sub": "24 GB"
      },
      "val": {
        "label": "Validierungsset",
        "sub": "1.500 zurückgehaltene"
      }
    },
    "edges": {
      "b-m": "1 Update",
      "m-l": "Loss",
      "g-b": "muss passen",
      "v-l": "Val-Loss"
    },
    "steps": [
      {
        "title": "„Was bedeuten diese zwei Zahlen?“",
        "text": [
          "Ein Supportteam gibt dir 10.000 Tickets, jedes mit der richtigen Queue gelabelt (Abrechnung, Bugs, Erstattungen…), und will darauf einen Klassifikator feinabstimmen. Die Job-Konfig verlangt zwei Einstellungen, bevor irgendetwas läuft.",
          "Einstellungen, die du wählst, statt dass das Modell sie lernt, heißen <b>Hyperparameter</b>. Diese zwei bestimmen, wie die Daten in die Gradient-Descent-Schleife eingespeist werden, die du gerade gesehen hast."
        ],
        "takeaway": "Zwei Regler steuern, wie die Daten zum Modell gelangen.",
        "metrics": [
          {
            "label": "Tickets",
            "value": "10.000"
          },
          {
            "label": "Batch-Größe",
            "value": "100"
          },
          {
            "label": "Epochen",
            "value": "6"
          }
        ]
      },
      {
        "title": "Die Daten in Batches schneiden",
        "text": [
          "Die Tickets werden gemischt und in Stücke zu je 100 geschnitten. Die <b>Batch-Größe</b> ist die Zahl der Beispiele, die das Modell ansieht, bevor es seine Gewichte ändert.",
          "10.000 ÷ 100 = 100 Batches. Das Modell sieht nie alle 10.000 auf einmal."
        ],
        "subs": {
          "data": "10.000 → 100 Batches",
          "batch": "Tickets 1–100"
        },
        "metrics": [
          {
            "label": "Batches",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Ein Batch, ein Update",
        "text": [
          "Der erste Batch läuft durch: 100 Vorhersagen, der durchschnittliche Loss, ein Gradient, ein kleiner Schubs für die Gewichte. Dieses eine Update ist eine <b>Iteration</b> (in Logs oft „Step“ genannt).",
          "Das Log schreibt seine erste Zeile. Ein Raten zwischen 5 Queues beginnt bei einem Loss von etwa 1,61."
        ],
        "takeaway": "Iteration = ein Batch rein, ein Gewichts-Update raus.",
        "subs": {
          "model": "bisher 1 Update",
          "log": "Epoche 1 · Step 1/100"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1,61"
          }
        ],
        "flows": [
          "Batch 1",
          "1,61"
        ]
      },
      {
        "title": "Sieh die Zähler ticken",
        "text": [
          "Batch 2, Batch 3… Batch 100. Jedes Ticket wurde jetzt genau einmal benutzt: Dieser vollständige Durchlauf ist eine <b>Epoche</b>. Der Loss ist von 1,61 auf 0,62 gefallen.",
          "In der nächsten Epoche werden die Tickets neu gemischt und neu geschnitten. Die meisten Logs zählen die Steps weiter (101, 102…), also enden 6 Epochen bei Step 600."
        ],
        "takeaway": "Epoche = jedes Beispiel einmal gesehen. Iterationen pro Epoche = Beispiele ÷ Batch-Größe.",
        "subs": {
          "batch": "Tickets 9.901–10.000",
          "model": "bisher 100 Updates",
          "log": "Epoche 1 fertig · Loss 0,62"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "100 / 100"
          },
          {
            "label": "Epoche",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1,61 → 0,62"
          }
        ]
      },
      {
        "title": "Größere oder kleinere Batches?",
        "text": [
          "Der ganze Batch muss auf einmal in den <b>GPU-Speicher</b> passen. Batch 1.000: nur 10 glatte Updates pro Epoche, aber er passt vielleicht nicht. Batch 10: passt locker, 1.000 Updates pro Epoche, aber jedes beruht auf nur 10 Tickets, also springt der Loss hin und her.",
          "100 ist hier der Mittelweg."
        ],
        "takeaway": "Größerer Batch: glatter, weniger Updates, mehr Speicher.",
        "subs": {
          "gpu": "24 GB · Batch 100 passt"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1.000 unruhige Steps"
          },
          {
            "label": "Batch 100",
            "value": "100 Steps"
          },
          {
            "label": "Batch 1.000",
            "value": "Speicher voll"
          }
        ]
      },
      {
        "title": "Mehr Epochen sind nicht immer besser",
        "text": [
          "Nach jeder Epoche bewertet das Modell außerdem 1.500 zurückgehaltene Tickets, das Validierungsset aus der Lektion zum Aufteilen. Der Trainings-Loss fällt weiter bis 0,09 in Epoche 6. Der Validierungs-Loss erreicht in Epoche 3 sein Minimum von 0,52 und steigt dann auf 0,68.",
          "Ab Epoche 4 lernt das Modell Tickets auswendig: <b>Overfitting</b>."
        ],
        "takeaway": "Trainings-Loss runter, Validierungs-Loss rauf: Du hast zu lange trainiert.",
        "subs": {
          "model": "600 Updates · Epoche 6",
          "log": "bester Val: Epoche 3"
        },
        "metrics": [
          {
            "label": "Train-Loss",
            "value": "0,62 → 0,09"
          },
          {
            "label": "Val-Loss",
            "value": "0,52 → 0,68"
          },
          {
            "label": "Beste Epoche",
            "value": "3"
          }
        ],
        "flows": [
          "Train 0,09",
          "Val 0,68"
        ]
      },
      {
        "title": "Das Log für den Kunden lesen",
        "text": [
          "Der Kunde ist begeistert von „Loss 0,09“. Du zeigst stattdessen auf die Validierungsspalte und setzt <code>n_epochs: 3</code>: 300 Iterationen statt 600, die halbe GPU-Rechnung und ein Modell, das besser generalisiert.",
          "Oder du behältst die 6 Epochen, speicherst nach jeder einen <b>Checkpoint</b> und lieferst Epoche 3 aus."
        ],
        "takeaway": "Lies im Trainingslog den Validierungs-Loss pro Epoche, nicht den letzten Trainings-Loss.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 Updates · Epoche 3",
          "log": "Epoche 3 · Train 0,30 · Val 0,52"
        },
        "metrics": [
          {
            "label": "Iterationen",
            "value": "600 → 300"
          },
          {
            "label": "Val-Loss",
            "value": "0,52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Ein Fine-Tuning-Job hat 24.000 Beispiele, Batch-Größe 32 und 3 Epochen. Das Log zeigt „step 1500“. Wo steht das Training?",
        "options": [
          "Kurz vor dem Ende von Epoche 3",
          "Epoche 2 ist gerade fertig",
          "Epoche 1 ist noch nicht fertig",
          "Es ist schon fertig"
        ],
        "why": "24.000 ÷ 32 = 750 Iterationen pro Epoche, also ist Step 1.500 das Ende von Epoche 2. Insgesamt sind es 2.250 Steps."
      },
      {
        "q": "Ein Job bricht beim ersten Step mit „CUDA out of memory“ ab. Was ist die billigste erste Lösung?",
        "options": [
          "Die Zahl der Epochen senken",
          "Mehr Trainingsdaten hinzufügen",
          "Die Learning Rate erhöhen",
          "Die Batch-Größe senken"
        ],
        "why": "Der Speicherbedarf wächst damit, wie viele Beispiele gleichzeitig verarbeitet werden. Epochen ändern, wie lange das Training läuft, nicht wie viel in den Speicher passen muss."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Aktivierungsfunktionen und Softmax",
    "summary": "Warum jedes Neuron einen Knick braucht (Sigmoid, Tanh, ReLU) und wie Softmax rohe Scores in Chancen verwandelt, die zusammen 100% ergeben.",
    "nodes": {
      "msg": {
        "label": "Support-Chat",
        "sub": "„Meine Rechnung hat sich verdoppelt“"
      },
      "neuron": {
        "label": "Ein Neuron",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoid",
        "sub": "auf 0…1 stauchen"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "auf −1…1 stauchen"
      },
      "relu": {
        "label": "ReLU",
        "sub": "Negative → 0"
      },
      "logits": {
        "label": "Ausgabeschicht",
        "sub": "3 rohe Scores (Logits)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "Scores → Chancen"
      }
    },
    "edges": {
      "m-n": "Features",
      "r-l": "verdeckte Schichten",
      "l-s": "Logits"
    },
    "steps": [
      {
        "title": "Gestapelte Geraden bleiben eine Gerade",
        "text": [
          "Der Telekomanbieter will jetzt Support-Chats an Abrechnung, Kündigung oder Technik leiten. Jedes Neuron multipliziert Eingaben mit Gewichten und addiert sie: eine <b>gewichtete Summe</b>, hier z = −1,5.",
          "Stapelst du drei Schichten, die nur das tun, fallen sie zusammen: ×2, dann ×3, dann ×0,5 ist einfach ×3. Tiefe würde dir nichts bringen."
        ],
        "takeaway": "Ohne Knick leisten 50 Schichten dasselbe wie eine.",
        "subs": {
          "neuron": "z = w·x + b = −1,5"
        },
        "metrics": [
          {
            "label": "Gewichtete Summe z",
            "value": "−1,5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, dann ×3, dann ×0,5 = einfach ×3"
      },
      {
        "title": "Sigmoid: auf 0…1 biegen",
        "text": [
          "Also schickt jedes Neuron z durch eine <b>Aktivierungsfunktion</b>, eine Kurve statt einer Geraden. Dieser Knick erlaubt es den Schichten, gekrümmte, realistische Muster aufzubauen.",
          "Sigmoid kennst du von der Ausgabe des Churn-Modells: Es staucht jede Zahl auf 0…1. Hier wird −1,5 zu 0,18."
        ],
        "subs": {
          "sig": "−1,5 → 0,18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1,5"
          },
          {
            "label": "Sigmoid",
            "value": "0,18"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "Tanh: dasselbe S, um null zentriert",
        "text": [
          "<b>Tanh</b> hat dieselbe S-Form, reicht aber von −1 bis 1, sodass negative Eingaben klar negativ bleiben: −1,5 wird zu −0,91.",
          "Beide Kurven werden an den Enden flach. Gib ihnen eine große Zahl, und ein Schubs am Gewicht ändert die Ausgabe kaum, also verblasst der Gradient und das Lernen in tiefen Stapeln wird langsam."
        ],
        "subs": {
          "tanh": "−1,5 → −0,91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1,5"
          },
          {
            "label": "Sigmoid",
            "value": "0,18"
          },
          {
            "label": "Tanh",
            "value": "−0,91"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "ReLU: Negative werden 0",
        "text": [
          "<b>ReLU</b> ist der einfachste Knick: Positive behalten, Negative auf 0 setzen. Unsere −1,5 wird 0; ein +2,0 bliebe 2,0.",
          "Es ist billig zu berechnen und wird bei positiven Werten nicht flach, deshalb ist es der Standard in verdeckten Schichten. Sigmoid und Tanh tauchen heute vor allem an Ausgaben und an speziellen Stellen auf."
        ],
        "takeaway": "Verdeckte Schichten: standardmäßig ReLU.",
        "subs": {
          "relu": "−1,5 → 0 · +2,0 → 2,0"
        },
        "metrics": [
          {
            "label": "Sigmoid",
            "value": "0,18"
          },
          {
            "label": "Tanh",
            "value": "−0,91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "Die Ausgabeschicht liefert drei rohe Scores",
        "text": [
          "Nach den verdeckten ReLU-Schichten liefert die <b>Ausgabeschicht</b> einen rohen Score pro Ziel. Diese Logits kennst du vom Churn-Modell: beliebig groß, beliebiges Vorzeichen, noch keine Wahrscheinlichkeiten.",
          "Für diesen Chat: Abrechnung 2,0, Kündigung 1,0, Technik 0,1. Abrechnung gewinnt, aber wie deutlich?"
        ],
        "subs": {
          "logits": "Abrechnung 2,0 · Kündigung 1,0 · Technik 0,1"
        },
        "metrics": [
          {
            "label": "Abrechnung",
            "value": "2,0"
          },
          {
            "label": "Kündigung",
            "value": "1,0"
          },
          {
            "label": "Technik",
            "value": "0,1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: Aus Scores werden Chancen, die 100% ergeben",
        "text": [
          "<b>Softmax</b> nimmt e hoch jeden Score und teilt durch die Summe: 7,4, 2,7 und 1,1 von 11,2. Ergebnis: Abrechnung 66%, Kündigung 24%, Technik 10%, zusammen immer 100%.",
          "Ein LLM macht genau das über ~100.000 Tokens, um seine Next-Token-Chancen zu bekommen, wie du in Schritt 2 sehen wirst."
        ],
        "takeaway": "Softmax: beliebige Scores rein, Chancen mit Summe 100% raus.",
        "subs": {
          "soft": "Abrechnung 66% · Kündigung 24% · Technik 10%"
        },
        "metrics": [
          {
            "label": "Abrechnung",
            "value": "66%"
          },
          {
            "label": "Kündigung",
            "value": "24%"
          },
          {
            "label": "Technik",
            "value": "10%"
          }
        ],
        "flows": [
          "2,0 · 1,0 · 0,1"
        ]
      },
      {
        "title": "„Confidence 0,97“ ist ein Softmax, kein Versprechen",
        "text": [
          "Wenn das Modell eines Kunden „Confidence 0,97“ sagt, ist diese Zahl eine Softmax-Ausgabe. Sie summiert sich schön, aber niemand hat sie an der Realität geprüft. Viele Modelle sind übermäßig selbstsicher.",
          "Bevor jemand eine Schwelle darauf setzt, miss die <b>Kalibrierung</b>: Von den Chats mit ≈ 0,97, wie viele waren wirklich richtig? Wenn es 85% sind, sag das."
        ],
        "takeaway": "Softmax liefert die Form einer Wahrscheinlichkeit, keine kalibrierte Wahrheit. Miss sie.",
        "subs": {
          "soft": "Abrechnung 0,97 · geprüft: ≈ 85% richtig"
        },
        "metrics": [
          {
            "label": "Modell sagt",
            "value": "0,97"
          },
          {
            "label": "Tatsächlich richtig",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0,97"
        ],
        "callout": "Sagt 97% sicher. Richtig in ≈ 85% der Fälle."
      }
    ],
    "quiz": [
      {
        "q": "Um Zeit zu sparen, entfernt ein Kollege jede Aktivierungsfunktion aus einem Netz mit 10 Schichten. Was passiert?",
        "options": [
          "Es fällt zu einer linearen Formel zusammen und kann keine gekrümmten Muster mehr lernen",
          "Es trainiert schneller und funktioniert genauso gut",
          "Seine Ausgaben werden Wahrscheinlichkeiten mit Summe 1",
          "Es braucht mehr Epochen, erreicht aber dieselbe Accuracy"
        ],
        "why": "Gestapelte lineare Schichten sind immer noch eine lineare Schicht. Erst die Knicke dazwischen machen Tiefe nützlich."
      },
      {
        "q": "Der Dokumentenklassifikator eines Versicherers labelt eine Seite als „Arztrechnung, Confidence 0,99“ und liegt falsch. Der Kunde fragt, wie 0,99 falsch sein kann. Was sagst du?",
        "options": [
          "Softmax-Ausgaben summieren sich zu 1, also heißt 0,99, dass das Modell sicher ist",
          "Hebt die Schwelle auf 0,999 an, dann verschwinden die Fehler",
          "Die 0,99 ist ein Softmax über rohe Scores, keine geprüfte Wahrscheinlichkeit; messt zuerst die Kalibrierung auf gelabelten Seiten",
          "Das Modell ist kaputt und muss von Grund auf neu trainiert werden"
        ],
        "why": "Softmax erzeugt immer Zahlen, die wie Wahrscheinlichkeiten aussehen. Ob 0,99 „in 99% der Fälle richtig“ bedeutet, ist eine empirische Frage, die du auf gelabelten Daten beantwortest."
      }
    ]
  }
});
