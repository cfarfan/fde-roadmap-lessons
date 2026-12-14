// Deutsch: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
  }
});
