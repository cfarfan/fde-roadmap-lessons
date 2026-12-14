// Deutsch: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "agent-harness": {
    "title": "Der Harness: alles rund um das Modell",
    "summary": "Bau Schleife, Kontext, Tools, Berechtigungen und Prüfungen auf, die aus einem LLM einen zuverlässigen Agenten machen.",
    "nodes": {
      "user": {
        "label": "Ops-Analystin",
        "sub": "„Warum hängen 40 Bestellungen in Memphis fest?“"
      },
      "loop": {
        "label": "Agent-Schleife",
        "sub": "dein Code: Modell aufrufen, handeln, wiederholen",
        "tag": "Harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "wählt die nächste Aktion"
      },
      "ctx": {
        "label": "Kontext-Builder",
        "sub": "Anweisungen, Tool-Specs, Verlauf"
      },
      "perm": {
        "label": "Berechtigungs-Gate",
        "sub": "standardmäßig nur Lesen"
      },
      "tools": {
        "label": "Tools",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Verifier",
        "sub": "passt die Antwort zu den Query-Zeilen?"
      }
    },
    "edges": {
      "u-l": "Frage",
      "l-m": "Kontext",
      "m-l": "Aktion",
      "c-m": "zusammengestellt",
      "l-t": "Tool-Call",
      "l-p": "Tool-Call",
      "p-t": "ok",
      "t-l": "Ergebnis",
      "l-v": "Entwurf",
      "v-l": "korrigieren",
      "l-u": "Antwort"
    },
    "steps": [
      {
        "title": "Das Modell ist eine Box, nicht das Produkt",
        "text": [
          "Ein Logistikkunde will einen Agenten, der festhängende Bestellungen erklärt. Ein LLM allein macht nur aus Text Text: Es kann weder die Lagerdatenbank abfragen noch seine eigene Arbeit prüfen.",
          "Der Code rund um das Modell heißt <b>Harness</b>. In seinem Kern steckt eine Schleife: Kontext an das Modell senden, eine Aktion zurückbekommen, sie ausführen, wiederholen. Die meisten Qualitätsprobleme bei Agenten sind Harness-Probleme."
        ],
        "takeaway": "Agent = Modell + Harness. Du entwickelst vor allem den Harness.",
        "flows": [
          "F",
          "Kontext",
          "Aktion"
        ]
      },
      {
        "title": "Kontext: entscheiden, was das Modell in jeder Runde sieht",
        "text": [
          "In jeder Runde baut der Harness den Prompt neu: System-Anweisungen, Tool-Beschreibungen, das bisherige Gespräch und frühere Tool-Ergebnisse.",
          "Lange Untersuchungen sprengen das Fenster, also kürzt der Kontext-Builder alte Tool-Ausgaben und führt eine kurze laufende Zusammenfassung. Was du weglässt, zählt genauso viel wie das, was du hineingibst."
        ],
        "metrics": [
          {
            "label": "Kontextbudget",
            "value": "30k Tokens"
          },
          {
            "label": "Rohe Tool-Ausgabe",
            "value": "85k Tokens"
          }
        ],
        "flows": [
          "Prompt"
        ]
      },
      {
        "title": "Tools: das Modell handeln lassen, dann Ergebnisse zurückgeben",
        "text": [
          "Das Modell führt kein SQL aus. Es antwortet mit einem strukturierten Tool-Call wie <code>sql_query(...)</code>; der Harness führt ihn aus und hängt das Ergebnis an den nächsten Prompt an.",
          "Diese Schleife macht es zum Agenten. Die Frage der Analystin brauchte 6 Runden: die Bestellungen finden, ihre Sendungen nachschlagen, eine Sperre beim Spediteur entdecken, das Datum bestätigen."
        ],
        "metrics": [
          {
            "label": "Runden",
            "value": "6"
          }
        ],
        "flows": [
          "Call",
          "SQL",
          "Zeilen"
        ]
      },
      {
        "title": "Berechtigungen: Der Harness entscheidet, was erlaubt ist",
        "text": [
          "Jeder Tool-Call läuft jetzt durch ein Berechtigungs-Gate. Lesezugriffe laufen frei; <code>send_email</code> braucht einen menschlichen Klick; alles, was ins Bestellsystem schreibt, wird gar nicht erst angeboten.",
          "Als das Modell einmal ein <code>UPDATE</code> vorschlug, um die Bestellungen „freizubekommen“, hat das Gate es abgelehnt. Sicherheit lebt in Code, den du kontrollierst, nicht in einer höflichen Zeile im Prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Blockiert: Dieser Agent hat keinen Schreibzugriff"
      },
      {
        "title": "Verifikation: prüfen, bevor du antwortest",
        "text": [
          "Vor der Antwort geht der Entwurf an einen Verifier: Passen die Zahlen in der Antwort zu den Zeilen, die die Queries geliefert haben? Sind alle 40 Bestellungen erfasst?",
          "Der erste Entwurf sprach von 38 Bestellungen. Der Verifier schickte ihn zurück, der Agent führte eine Query erneut aus, und der zweite Entwurf bestand. Eine günstige Prüfung fängt Fehler ab, die das Modell von selbst nicht bemerkt."
        ],
        "flows": [
          "Entwurf",
          "38≠40"
        ]
      },
      {
        "title": "Stoppbedingungen, dann antworten",
        "text": [
          "Eine Schleife braucht auch einen Ausgang: eine finale Antwort, die den Verifier besteht, oder ein hartes Limit (hier 12 Runden oder 0,50 $ pro Frage), nach dem sie an einen Menschen übergibt.",
          "Wenn die Schritte vorab feststehen (klassifizieren, dann nachschlagen, dann entwerfen), lassen dich Frameworks wie LangGraph die Schleife als expliziten Graphen schreiben, statt das Modell jeden Zug wählen zu lassen."
        ],
        "takeaway": "Ein guter Harness steuert Kontext, Tools, Berechtigungen, Prüfungen und wann Schluss ist.",
        "metrics": [
          {
            "label": "Genutzte Runden",
            "value": "8 von 12"
          },
          {
            "label": "Kosten",
            "value": "0,11 $"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Agent versucht manchmal, Bestellungen zu ändern, obwohl im Prompt „schreib niemals in die Datenbank“ steht. Was ist die zuverlässigste Lösung?",
        "options": [
          "Die Anweisung in Großbuchstaben wiederholen",
          "Schreibende Tools entfernen oder im Berechtigungs-Gate des Harness blockieren",
          "Auf ein größeres Modell wechseln",
          "Die Temperature auf 0 senken"
        ],
        "why": "Prompts sind Vorschläge. Ein Tool, das der Agent nicht aufrufen kann, oder ein Gate im Code, das es ablehnt, ist eine Garantie."
      },
      {
        "q": "Warum baut der Harness den Kontext in jeder Runde neu auf und kürzt ihn?",
        "options": [
          "Weil das Modell Tool-Definitionen nach jedem Aufruf vergisst",
          "Um innerhalb des Kontextfensters zu bleiben und die nützlichsten Informationen im Blick zu behalten",
          "Weil APIs nur die erste Runde berechnen",
          "Um die Antwort kreativer zu machen"
        ],
        "why": "Tool-Ergebnisse häufen sich schnell an. Der Harness entscheidet, was im Blick bleibt, damit das Modell hat, was es braucht, ohne das Fenster zu sprengen."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Ein Coding-Agent im Repo eines Kunden",
    "summary": "Sieh zu, wie ein Coding-Agent in einer unbekannten Codebasis erkundet, plant, editiert und testet, bis eine geprüfte Änderung steht.",
    "nodes": {
      "fde": {
        "label": "Du (FDE)",
        "sub": "„Füg einen Endpoint für Rückgabeberechtigung hinzu“"
      },
      "agent": {
        "label": "Coding-Agent",
        "sub": "Schleife im Stil von Claude Code"
      },
      "repo": {
        "label": "Kunden-Repo",
        "sub": "180k Zeilen Django"
      },
      "plan": {
        "label": "Plan",
        "sub": "3 Dateien, 1 Migration, 6 Tests"
      },
      "edit": {
        "label": "Dateien editieren",
        "sub": "gezielte Ersetzungen"
      },
      "tests": {
        "label": "Test-Runner",
        "sub": "pytest, 412 Tests"
      },
      "diff": {
        "label": "Diff zum Review",
        "sub": "+184 / -12 Zeilen"
      }
    },
    "edges": {
      "f-a": "Aufgabe",
      "a-r": "suchen, lesen",
      "a-p": "schlägt vor",
      "p-e": "anwenden",
      "e-t": "ausführen",
      "t-e": "Fehlschläge",
      "t-d": "alles grün",
      "d-f": "Review"
    },
    "steps": [
      {
        "title": "Tag 2 bei einem neuen Kunden, unbekannter Code",
        "text": [
          "Ein Händler möchte eine API, die dem Supportbot sagt, ob eine Bestellung noch zurückgegeben werden kann. Seine Codebasis umfasst 180.000 Zeilen, die du nie gesehen hast.",
          "Du übergibst die Aufgabe an einen Coding-Agenten in deinem Terminal. Er hat dieselbe Art Harness wie jeder Agent: ein Modell in einer Schleife mit Tools zum Suchen, Lesen, Editieren und Ausführen von Befehlen."
        ],
        "takeaway": "Ein Coding-Agent ist ein Agent, dessen Tools deine Shell und deine Dateien sind.",
        "flows": [
          "Aufgabe"
        ]
      },
      {
        "title": "Erst erkunden, dann etwas anfassen",
        "text": [
          "Der Agent durchsucht zuerst das Repo (<code>grep</code> nach \"return\", listet die App <code>orders/</code> auf) und liest nur die Dateien, auf die es ankommt, statt alles in den Kontext zu laden.",
          "Er liest auch die Notizdatei, die das Team für Agenten pflegt und die sagt, wie man Tests ausführt und welchen Mustern man folgt."
        ],
        "metrics": [
          {
            "label": "Gelesene Dateien",
            "value": "14 von 2.300"
          }
        ],
        "flows": [
          "grep",
          "Datei"
        ],
        "callout": "Notizdatei: „Tests mit make test ausführen; Logik in services/“"
      },
      {
        "title": "Planen und den Menschen freigeben lassen",
        "text": [
          "Der Agent schreibt einen kurzen Plan: eine neue Service-Funktion, eine View, eine URL-Route, eine Migration für ein Feld <code>return_window_days</code> und sechs Tests.",
          "Du liest ihn in 30 Sekunden und korrigierst eine Sache: Final-Sale-Artikel sind nie rückgabefähig. Einen Plan zu korrigieren ist viel günstiger, als 200 Zeilen Code zu korrigieren."
        ],
        "subs": {
          "plan": "3 Dateien, 1 Migration, 7 Tests (+ Final-Sale-Regel)"
        },
        "flows": [
          "Plan"
        ]
      },
      {
        "title": "Mit kleinen, gezielten Änderungen editieren",
        "text": [
          "Der Agent editiert, indem er exakte Snippets in bestimmten Dateien ersetzt, statt ganze Dateien neu zu schreiben. Kleine Änderungen sind leicht zu reviewen und machen selten unbeteiligten Code kaputt."
        ],
        "metrics": [
          {
            "label": "Geänderte Dateien",
            "value": "5"
          }
        ],
        "flows": [
          "Edit"
        ]
      },
      {
        "title": "Tests ausführen und die Fehlschläge lesen",
        "text": [
          "Der Agent führt die Test-Suite selbst aus. Zwei Tests schlagen fehl: Er hat ein zeitzonenbewusstes Datum mit einem naiven verglichen.",
          "Er liest den Traceback, korrigiert den Vergleich und führt erneut aus. In diesem Zyklus aus Editieren, Testen und Korrigieren verdienen Coding-Agenten ihr Geld: Die Test-Suite ist der Verifier."
        ],
        "subs": {
          "tests": "410 bestanden, 2 fehlgeschlagen"
        },
        "flows": [
          "ausführen",
          "2 ✗"
        ]
      },
      {
        "title": "Grün beim zweiten Lauf",
        "text": [
          "Nach der Korrektur bestehen alle 419 Tests, einschließlich der 7 neuen. Hätte das Repo keine Tests, wäre deine erste Aufgabe, den Agenten welche schreiben zu lassen, denn ohne Verifier hat die Schleife nichts, woran sie sich orientieren kann."
        ],
        "subs": {
          "tests": "419 bestanden"
        },
        "metrics": [
          {
            "label": "Testläufe",
            "value": "2"
          },
          {
            "label": "Dauer",
            "value": "11 Min."
          }
        ],
        "flows": [
          "ausführen"
        ]
      },
      {
        "title": "Du reviewst den Diff; die Änderung gehört dir",
        "text": [
          "Der Agent gibt einen Diff zurück. Du liest ihn wie den Pull Request eines Teamkollegen, prüfst die Final-Sale-Regel und schickst ihn in den Review-Prozess des Kunden.",
          "So liefert ein FDE in wenigen Tagen einen funktionierenden Prototyp: Der Agent übernimmt das Tippen und die Testschleife, du lieferst das Urteilsvermögen und den Kundenkontext."
        ],
        "takeaway": "Erkunden, planen, editieren, testen, reviewen: Der Mensch gibt Plan und Diff frei.",
        "flows": [
          "Diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Das Repo des Kunden hat fast keine automatisierten Tests. Was solltest du tun, bevor du den Agenten um eine große Änderung bittest?",
        "options": [
          "Nichts, das Modell kann seinen Code durch Lesen selbst prüfen",
          "Den Agenten zuerst Tests für das aktuelle Verhalten schreiben lassen, damit die Schleife einen Verifier hat",
          "Ein größeres Kontextfenster nutzen, damit er das ganze Repo lesen kann",
          "Den Planungsschritt abschalten, um Zeit zu sparen"
        ],
        "why": "Die Schleife aus Editieren, Testen und Korrigieren funktioniert nur, wenn etwas dem Agenten sagen kann, dass er falschliegt. Tests sind dieses Signal."
      }
    ]
  }
});
