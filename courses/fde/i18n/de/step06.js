// Deutsch: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function Calling: ein Durchlauf",
    "summary": "Verfolge eine Umbuchungsfrage bei einer Airline, während das Modell deinen Code bittet, die Buchungs-API aufzurufen.",
    "nodes": {
      "user": {
        "label": "Reisende",
        "sub": "„Kann ich meinen Flug auf Freitag verschieben?“"
      },
      "defs": {
        "label": "Tool-Definitionen",
        "sub": "get_booking · search_flights · change_booking, jeweils mit JSON-Schema"
      },
      "app": {
        "label": "Chat-Backend",
        "sub": "angemeldet: K7Q2LM",
        "tag": "dein Code"
      },
      "llm": {
        "label": "LLM",
        "sub": "entscheidet: antworten oder Tool"
      },
      "api": {
        "label": "Buchungs-API",
        "sub": "bestehendes Airline-System"
      }
    },
    "edges": {
      "u-a": "Nachricht",
      "d-a": "jede Anfrage",
      "a-l": "Nachrichten + Tools",
      "l-a": "Tool-Call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "Antwort"
    },
    "steps": [
      {
        "title": "Das Modell bekommt die Frage und eine Tool-Karte",
        "text": [
          "Eine Airline will, dass ihr Chat-Assistent Umbuchungen erledigt. Das Modell kann keine Buchungen sehen, also schickt dein Backend ihm zwei Dinge: das Gespräch und eine Liste von <b>Tool-Definitionen</b>.",
          "Jede Definition hat einen Namen, eine Beschreibung in Alltagssprache, wann sie zu nutzen ist, und ein JSON-Schema für ihre Argumente. Die Beschreibung ist wichtig: Daran entscheidet das Modell, welches Tool passt."
        ],
        "metrics": [
          {
            "label": "Angebotene Tools",
            "value": "3"
          }
        ],
        "flows": [
          "F",
          "Msg + 3 Tools"
        ]
      },
      {
        "title": "Das Modell antwortet mit einem Tool-Call, nicht mit Text",
        "text": [
          "Statt zu antworten, liefert das Modell eine strukturierte Anfrage: Ruf <code>get_booking</code> mit <code>{\"pnr\": \"K7Q2LM\"}</code> auf. Es hat das Tool gewählt und die Argumente aus dem Gespräch befüllt.",
          "Anbieter nutzen hier <b>Constrained Decoding</b>: Während der Generierung werden Tokens blockiert, die das JSON-Schema verletzen würden, sodass die Argumente immer parsebar sind."
        ],
        "takeaway": "Das Modell führt nie etwas aus. Es fragt nur; dein Code entscheidet und führt aus.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Dein Code führt den Aufruf aus",
        "text": [
          "Das Backend empfängt die Anfrage und macht die eigentliche Arbeit. Es prüft die Argumente, bestätigt, dass die Buchung K7Q2LM der angemeldeten Reisenden gehört, und ruft die Buchungs-API der Airline mit den eigenen Zugangsdaten des Backends auf.",
          "Hier setzt der FDE Berechtigungen, Timeouts und Logging um. Das Modell hält nie einen API-Key."
        ],
        "metrics": [
          {
            "label": "API-Latenz",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "Das Ergebnis geht als Tool-Result zurück",
        "text": [
          "Die API liefert die Buchung: Flug AB123 am Mittwoch, Tarif Economy Light, Umbuchungsgebühr 75 €. Das Backend fügt sie als <em>Tool-Result</em>-Nachricht ins Gespräch ein und ruft das Modell erneut auf.",
          "Kürze sie vorher: Die rohe API-Antwort sind 3 KB an Feldern, die das Modell nicht braucht."
        ],
        "labels": {
          "a-l": "Verlauf + Ergebnis"
        },
        "flows": [
          "JSON",
          "Tool-Result"
        ],
        "callout": "AB123 · Mi 12. März · Economy Light · change_fee: 75"
      },
      {
        "title": "Jetzt antwortet das Modell in Worten",
        "text": [
          "Mit der Buchung im Kontext schreibt das Modell die Antwort: Der Flug am Freitag um 14:05 hat freie Plätze, und die Umbuchung kostet 75 €. Soll es weitermachen?",
          "In der Praxis würde es zuerst auf dieselbe Weise <code>search_flights</code> für Freitag aufrufen. Ein Modell, das immer wieder Tools aufruft, bis es fertig ist, ist genau die Agent-Schleife aus der nächsten Lektion."
        ],
        "labels": {
          "l-a": "Antwort"
        },
        "metrics": [
          {
            "label": "Modellaufrufe",
            "value": "2"
          },
          {
            "label": "Gesamtzeit",
            "value": "1,9 s"
          }
        ],
        "flows": [
          "Text",
          "Antwort"
        ],
        "callout": "Freitag 14:05 hat freie Plätze. Die Umbuchung kostet 75 €. Soll ich buchen?"
      },
      {
        "title": "Schreibende Aktionen brauchen ein Ja vom Menschen",
        "text": [
          "Eine Buchung zu lesen ist harmlos; <code>change_booking</code> belastet eine Karte. Das Backend führt schreibende Tools nur aus, nachdem die Reisende ausdrücklich bestätigt hat, und prüft die Gebühr vor der Belastung erneut.",
          "Eine kurze Liste gut beschriebener Tools, standardmäßig nur lesend, mit Bestätigung für alles, was Geld oder Daten verändert: Das ist das sichere Ausgangsdesign."
        ],
        "takeaway": "Lesende Tools laufen frei; schreibende Tools brauchen ein menschliches Ja.",
        "subs": {
          "defs": "get_booking (lesen) · search_flights (lesen) · change_booking (schreiben: braucht Bestätigung)"
        }
      }
    ],
    "quiz": [
      {
        "q": "Wer ruft beim Function Calling tatsächlich die Buchungs-API auf?",
        "options": [
          "Das LLM, mit dem API-Key aus dem Prompt",
          "Dein Anwendungscode, nachdem das Modell einen Tool-Call zurückgegeben hat",
          "Die Server des LLM-Anbieters",
          "Der Browser des Nutzers"
        ],
        "why": "Das Modell erzeugt nur eine strukturierte Anfrage. Dein Code validiert sie, wendet Berechtigungen an und macht den echten Aufruf."
      },
      {
        "q": "Das Modell wählt immer wieder search_flights, obwohl es get_booking aufrufen sollte. Was behebst du zuerst?",
        "options": [
          "Die Namen und Beschreibungen der Tools",
          "Die Temperature",
          "Die Größe des Kontextfensters",
          "Den JSON-Parser"
        ],
        "why": "Das Modell wählt Tools anhand ihrer Namen und Beschreibungen. Klare, unterscheidbare Beschreibungen sind der erste Hebel."
      }
    ]
  },
  "agent-loop-react": {
    "title": "Die Agent-Schleife: denken, handeln, beobachten, stoppen",
    "summary": "Ein IT-Helpdesk-Agent löst ein VPN-Problem mit drei Tool-Calls und weiß, wann er aufhören muss.",
    "nodes": {
      "user": {
        "label": "Mitarbeiterin",
        "sub": "„VPN geht seit heute Morgen nicht mehr“"
      },
      "llm": {
        "label": "Denken",
        "sub": "LLM wählt den nächsten Schritt"
      },
      "act": {
        "label": "Handeln",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Beobachten",
        "sub": "Tool-Ergebnis kommt in den Kontext"
      },
      "guard": {
        "label": "Stoppregeln",
        "sub": "max. 8 Schritte · 0,50 $ · 60 s · gleicher Call 2× → Mensch"
      }
    },
    "edges": {
      "u-l": "Anfrage",
      "l-a": "Aktion",
      "a-o": "Ergebnis",
      "o-l": "nächste Runde",
      "l-u": "finale Antwort"
    },
    "steps": [
      {
        "title": "Von einem Aufruf zu einer Schleife",
        "text": [
          "Ein Unternehmen mit 3.000 Leuten setzt einen Agenten im IT-Helpdesk ein. Eine Mitarbeiterin schreibt: „Mein VPN geht seit heute Morgen nicht mehr.“",
          "Ein Chatbot würde einmal antworten. Ein <b>Agent</b> läuft in einer Schleife: Das Modell wählt einen Schritt, dein Code führt ihn aus, das Ergebnis geht zurück ans Modell, und es wählt erneut, bis die Aufgabe erledigt ist."
        ],
        "takeaway": "Agent = Modell + Tools + Schleife + ein Grund aufzuhören.",
        "metrics": [
          {
            "label": "Tools",
            "value": "4"
          }
        ],
        "flows": [
          "Ticket"
        ]
      },
      {
        "title": "Schleife 1: herausfinden, wer und was",
        "text": [
          "Gedanke: „Ich muss wissen, um welchen Laptop es geht.“ Aktion: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Beobachtung: Laptop LT-2231, Windows 11, EU-VPN-Profil. Dieses Ergebnis wird für die nächste Runde an den Kontext angehängt."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "Laptop LT-2231 · EU-Profil"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "Ergebnis",
          "LT-2231"
        ],
        "callout": "Gedanke: welcher Laptop, welches VPN-Profil?"
      },
      {
        "title": "Schleife 2: diagnostizieren",
        "text": [
          "Da der Laptop bekannt ist, lautet der nächste Gedanke, das VPN-Gateway zu prüfen. Aktion: <code>check_vpn(\"LT-2231\")</code>.",
          "Beobachtung: Authentifizierung schlägt seit 06:00 fehl, das Gerätezertifikat ist abgelaufen. Das Modell hat diesen Schritt nicht im Voraus geplant; die vorherige Beobachtung hat dazu geführt."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "Zertifikat abgelaufen um 06:00"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "Ergebnis",
          "abgelaufen"
        ],
        "callout": "Gedanke: Lehnt das Gateway dieses Gerät ab?"
      },
      {
        "title": "Schleife 3: beheben",
        "text": [
          "Gedanke: Das Zertifikat muss erneuert werden. Aktion: <code>reset_cert(\"LT-2231\")</code>. Beobachtung: neues Zertifikat ausgestellt, 365 Tage gültig.",
          "Zu jeder Aktion einen geschriebenen Gedanken einzuflechten und jede Beobachtung den nächsten Gedanken prägen zu lassen, ist das <b>ReAct</b>-Muster (Reason + Act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "neues Zertifikat, 365 Tage gültig"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "Ergebnis",
          "erneuert"
        ],
        "callout": "Gedanke: Zertifikat erneuern, dann bestätigen."
      },
      {
        "title": "Jede Schleife braucht einen Ausgang",
        "text": [
          "Der normale Ausgang: Das Modell antwortet mit Text und ohne Tool-Call. Das heißt „fertig“.",
          "Aber Modelle können sich festfahren: einen fehlschlagenden Aufruf wiederholen oder abschweifen. Deshalb erzwingt dein Code auch harte Limits: eine maximale Anzahl Schritte, ein Kostenbudget, ein Zeitlimit und eine Regel, dass bei Wiederholung desselben Aufrufs das Ticket per <code>open_ticket</code> an einen Menschen geht."
        ],
        "takeaway": "Die Stoppbedingung ist Code, den du schreibst, nicht etwas, worauf du beim Modell hoffst.",
        "subs": {
          "llm": "diesmal kein Tool-Call → fertig"
        },
        "metrics": [
          {
            "label": "Genutzte Schritte",
            "value": "3 von 8"
          },
          {
            "label": "Kosten bisher",
            "value": "0,03 $"
          }
        ]
      },
      {
        "title": "Antworten und die Varianten kennen",
        "text": [
          "Die Mitarbeiterin bekommt: „Dein VPN-Zertifikat ist um 06:00 abgelaufen. Ich habe es erneuert; verbinde dich neu, dann sollte es funktionieren.“ Gelöst in 9 Sekunden, ohne dass ein Mensch beteiligt war.",
          "Varianten ändern die Form der Schleife: <b>Plan-and-Execute</b> schreibt zuerst den ganzen Plan und führt ihn dann aus; ein <b>Reflection</b>-Agent kritisiert sein eigenes Ergebnis, bevor er antwortet. Fang mit einfachem ReAct an und füg Struktur erst hinzu, wenn Traces zeigen, dass du sie brauchst."
        ],
        "metrics": [
          {
            "label": "Tool-Calls",
            "value": "3"
          },
          {
            "label": "LLM-Aufrufe",
            "value": "4"
          },
          {
            "label": "Zeit",
            "value": "9 s"
          }
        ],
        "flows": [
          "behoben"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Agent ruft check_vpn immer wieder mit denselben Argumenten auf und wird nie fertig. Was ist der richtige Schutz?",
        "options": [
          "Ein besserer System-Prompt, der ihn bittet aufzuhören",
          "Harte Limits im Schleifen-Code: max. Schritte, Budget und eine Erkennung wiederholter Aufrufe, die an einen Menschen eskaliert",
          "Ein größeres Kontextfenster",
          "Das Tool check_vpn entfernen"
        ],
        "why": "Prompts helfen, aber nur Limits im Code garantieren, dass die Schleife endet. Wiederholte identische Aufrufe sind ein klares Signal, zu stoppen und zu eskalieren."
      },
      {
        "q": "Wie entscheidet der Agent bei ReAct über seine zweite Aktion?",
        "options": [
          "Sie stand vor dem ersten Aufruf in einem Plan fest",
          "Anhand der Beobachtung aus der ersten Aktion, die in seinen Kontext aufgenommen wurde",
          "Zufällig unter den Tools",
          "Der Nutzer wählt sie"
        ],
        "why": "Bei ReAct fließt jede Beobachtung in den nächsten Denkschritt ein, sodass sich der Weg an das anpasst, was die Tools liefern."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: ein Agent, viele Kundensysteme",
    "summary": "Verpacke jedes System einmal als MCP-Server, und jeder Agent oder jede Chat-App kann seine Tools entdecken und nutzen.",
    "nodes": {
      "user": {
        "label": "Ops-Leiterin",
        "sub": "Händler"
      },
      "agent": {
        "label": "Ops-Agent",
        "sub": "MCP-Client"
      },
      "sCrm": {
        "label": "CRM-Server",
        "sub": "3 Tools",
        "tag": "MCP-Server"
      },
      "sTix": {
        "label": "Ticket-Server",
        "sub": "4 Tools",
        "tag": "MCP-Server"
      },
      "sOrd": {
        "label": "Order-Server",
        "sub": "4 Tools",
        "tag": "MCP-Server"
      },
      "sDoc": {
        "label": "Docs-Server",
        "sub": "3 Tools",
        "tag": "MCP-Server"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "Kundenkonten"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "Support-Tickets"
      },
      "ord": {
        "label": "Bestell-DB",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "SOPs, Verträge"
      },
      "desk": {
        "label": "Desktop-Chat-App",
        "sub": "genutzt von Analysten"
      }
    },
    "edges": {
      "u-a": "fragen",
      "g2": "eigener Glue-Code",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Vier Systeme, vier Sätze Glue-Code",
        "text": [
          "Das Operations-Team eines Onlinehändlers will einen Agenten, der „Was ist mit dieser Bestellung passiert?“ beantworten kann. Die Fakten sind über Salesforce, Zendesk, eine Postgres-Bestelldatenbank und SharePoint verteilt.",
          "Ohne Standard schreibt der FDE für jedes System eigenen Integrationscode, innerhalb dieses einen Agenten. Eine zweite App, die dieselben Daten braucht, heißt: alles noch einmal schreiben."
        ],
        "metrics": [
          {
            "label": "Integrationen",
            "value": "4 Systeme × 3 Apps = 12"
          }
        ]
      },
      {
        "title": "Jedes System einmal als MCP-Server verpacken",
        "text": [
          "Das <b>Model Context Protocol</b> (MCP) ist ein offener Standard, um KI-Apps mit Tools und Daten zu verbinden. Jedes System bekommt einen kleinen MCP-Server, der seine Operationen als Tools bereitstellt, in einem gemeinsamen Format.",
          "Der Agent wird zum MCP-Client. Er spricht mit jedem Server auf dieselbe Weise, lokal oder über HTTP."
        ],
        "takeaway": "MCP macht aus N Apps × M Systemen N + M.",
        "metrics": [
          {
            "label": "Integrationen",
            "value": "4 Server, einmal geschrieben"
          }
        ]
      },
      {
        "title": "Discovery: Der Client fragt, was verfügbar ist",
        "text": [
          "Wenn sich der Agent verbindet, fragt er jeden Server nach seiner Tool-Liste. Jedes Tool kommt mit Namen, Beschreibung und Input-Schema zurück, bereit zur Übergabe an das Modell, genau wie in der Lektion zu Function Calling.",
          "Server können außerdem <em>Resources</em> (lesbare Daten wie eine Vertragsdatei) und <em>Prompts</em> (wiederverwendbare Vorlagen) anbieten."
        ],
        "subs": {
          "agent": "MCP-Client · 14 Tools gefunden"
        },
        "flows": [
          "Tools",
          "Tools",
          "Tools",
          "Tools"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Tools über Systeme hinweg aufrufen",
        "text": [
          "Die Ops-Leiterin fragt: „Warum wurde Acmes Bestellung 58213 verspätet versandt, und hat ihnen jemand Bescheid gesagt?“ Das Modell ruft <code>get_order</code> auf dem Order-Server auf, dann <code>search_tickets</code> auf dem Ticket-Server.",
          "Antwort: Die Bestellung wartete 3 Tage auf ein nachbestelltes Teil, und Ticket #9921 hat den Kunden am Dienstag informiert."
        ],
        "metrics": [
          {
            "label": "Tool-Calls",
            "value": "2"
          },
          {
            "label": "Zeit",
            "value": "3,4 s"
          }
        ],
        "flows": [
          "F",
          "get_order",
          "SQL",
          "Suche",
          "API"
        ]
      },
      {
        "title": "Im Server setzt du die Guardrails",
        "text": [
          "Jeder MCP-Server ist Code, den der FDE kontrolliert, also ist er der natürliche Ort für Sicherheit. Der Order-Server nutzt eine Datenbankrolle mit reinem Lesezugriff und liefert höchstens 200 Zeilen; der Ticket-Server handelt mit den eigenen Berechtigungen des angemeldeten Nutzers; jeder Aufruf wird geloggt.",
          "Das Modell kann nur tun, was der Server bereitstellt. Gibt es kein <code>delete_order</code>-Tool, gibt es keinen Weg, eine Bestellung zu löschen."
        ],
        "takeaway": "Stell die kleinste Menge an Tools bereit, die den Job erledigt, mit den engsten Berechtigungen.",
        "subs": {
          "sOrd": "nur Lesen · max. 200 Zeilen",
          "sTix": "handelt als angemeldeter Nutzer"
        }
      },
      {
        "title": "Wiederverwendung: Eine zweite App dockt kostenlos an",
        "text": [
          "Monate später wollen die Analysten dieselben Daten in ihrer Desktop-Chat-App. Auch sie ist ein MCP-Client, also verbindet sie sich mit denselben vier Servern, ohne neuen Integrationscode.",
          "Teams kombinieren das oft mit <b>Agent Skills</b>: gebündelten Anweisungen (und Skripten), die einem Agenten beibringen, <em>wie</em> er diese Tools für eine wiederkehrende Aufgabe nutzt, etwa „eine verspätete Bestellung untersuchen“."
        ],
        "metrics": [
          {
            "label": "Neuer Integrationscode",
            "value": "0 Zeilen"
          }
        ],
        "flows": [
          "gleiche Tools"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was erfährt ein MCP-Client, wenn er sich mit einem MCP-Server verbindet?",
        "options": [
          "Das Datenbankpasswort",
          "Die Liste der Tools, die der Server anbietet, mit Beschreibungen und Input-Schemas",
          "Die Modellgewichte",
          "Den vollständigen Inhalt des dahinterliegenden Systems"
        ],
        "why": "Discovery liefert Tool-Namen, Beschreibungen und Schemas. Zugangsdaten bleiben im Server."
      },
      {
        "q": "Wo sollte eine Nur-Lesen-Beschränkung für die Bestelldatenbank liegen?",
        "options": [
          "Im System-Prompt („ändere niemals Bestellungen“)",
          "Im MCP-Server: eine DB-Rolle mit reinem Lesezugriff und nur lesende Tools bereitgestellt",
          "In der Frage des Nutzers",
          "In den Einstellungen des LLM-Anbieters"
        ],
        "why": "Prompts können ignoriert oder umgangen werden. Der Server entscheidet, was überhaupt möglich ist, also gehört die Durchsetzung dorthin."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagenten, Orchestrierung und menschliche Freigabe",
    "summary": "Verteile die Lieferantenprüfung einer Bank auf fokussierte Subagenten, führe ihre Ergebnisse zusammen und halte für einen Menschen an, bevor irgendetwas freigegeben wird.",
    "nodes": {
      "req": {
        "label": "Einkauf",
        "sub": "neuer Lieferant: CloudPay Ltd"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "ein Agent, 22 Tools"
      },
      "sanc": {
        "label": "Sanktionen",
        "sub": "2 Watchlists",
        "tag": "Subagent"
      },
      "fin": {
        "label": "Finanzen",
        "sub": "3 Geschäftsberichte",
        "tag": "Subagent"
      },
      "sec": {
        "label": "Security",
        "sub": "SOC 2 + Fragebogen",
        "tag": "Subagent"
      },
      "con": {
        "label": "Vertrag",
        "sub": "MSA, 42 Seiten",
        "tag": "Subagent"
      },
      "memo": {
        "label": "Risiko-Memo",
        "sub": "2 Seiten, mit Quellen"
      },
      "off": {
        "label": "Compliance-Officer",
        "sub": "gibt frei oder lehnt ab"
      },
      "reg": {
        "label": "Lieferantenregister",
        "sub": "führendes System"
      }
    },
    "edges": {
      "r-o": "prüfen",
      "o-m": "zusammenführen",
      "m-o": "freigeben?",
      "o-r": "freigegeben"
    },
    "steps": [
      {
        "title": "Ein Job, zu viel für einen Kontext",
        "text": [
          "Die Analysten einer Bank verbringen 6 Stunden mit jeder Prüfung eines neuen Lieferanten: Sanktions-Screening, finanzielle Lage, Sicherheitsniveau, Vertragsbedingungen. Es sind 40 Lieferanten im Monat.",
          "Der erste Prototyp ist ein Agent mit allen 22 Tools und jedem Dokument. Wenn er 300 Seiten gelesen hat, ist sein Kontext voller Tabellen aus Geschäftsberichten, und er vergisst das Sanktionsergebnis, das er vor einer Stunde gefunden hat."
        ],
        "metrics": [
          {
            "label": "Analystenzeit",
            "value": "6 h / Lieferant"
          },
          {
            "label": "Kontext belegt",
            "value": "180k Tokens"
          }
        ],
        "flows": [
          "Lieferant"
        ]
      },
      {
        "title": "Der Orchestrator plant und delegiert",
        "text": [
          "Bau es um. Ein <b>Orchestrator</b>-Agent macht die Prüfungen nicht selbst; er zerlegt die Prüfung in vier unabhängige Aufgaben und übergibt jede an einen <b>Subagenten</b>.",
          "Jeder Subagent bekommt einen kurzen, konkreten Auftrag („prüfe CloudPay Ltd und seine 3 Direktoren gegen diese beiden Listen“) und nur die 3–5 Tools, die diese Aufgabe braucht."
        ],
        "takeaway": "Gib jedem Subagenten einen Job, einen sauberen Kontext und nur die Tools, die er braucht.",
        "subs": {
          "orch": "plant, delegiert, führt zusammen"
        },
        "flows": [
          "Auftrag",
          "Auftrag",
          "Auftrag",
          "Auftrag"
        ]
      },
      {
        "title": "Subagenten arbeiten parallel und berichten kurz zurück",
        "text": [
          "Die vier laufen gleichzeitig, jeder in seinem eigenen Kontextfenster. Der Finanz-Subagent liest 180 Seiten Berichte; der Orchestrator sieht sie nie, nur seine Zusammenfassung mit 400 Wörtern und Seitenverweisen.",
          "Das ist der Hauptgrund für Subagenten: Sie halten die große, unordentliche Arbeit aus dem Kontext des Koordinators heraus."
        ],
        "subs": {
          "orch": "hält 4 Zusammenfassungen · 9k Tokens"
        },
        "metrics": [
          {
            "label": "Laufzeit",
            "value": "9 Min. (statt 30 nacheinander)"
          }
        ],
        "flows": [
          "sauber",
          "stabil",
          "Resümee",
          "Resümee"
        ]
      },
      {
        "title": "Zusammenführen und Widersprüche aufzeigen",
        "text": [
          "Der Orchestrator führt die vier Berichte zu einem zweiseitigen Risiko-Memo zusammen. Er gleicht sie auch untereinander ab: Der Security-Subagent hat festgestellt, dass der SOC-2-Bericht im August abgelaufen ist, während der Vertrag eine aktuelle Zertifizierung behauptet.",
          "Diesen Widerspruch zu markieren ist nützlicher als jede einzelne Prüfung, und genau das könnte ein müder Analyst übersehen."
        ],
        "flows": [
          "Memo"
        ],
        "callout": "Widerspruch: SOC 2 seit Aug. abgelaufen, Vertrag §9 nennt es aktuell"
      },
      {
        "title": "Human in the Loop: Der Agent hält an und wartet",
        "text": [
          "Der Agent darf recherchieren und entwerfen, aber keinen Lieferanten freigeben. Die Freigabe ist ein eigener Schritt, der den Workflow anhält, bis ein Compliance-Officer handelt.",
          "Der Officer sieht das Memo, die Belegverweise und den markierten Widerspruch und kann freigeben, ablehnen oder eine Rückfrage an die Agenten schicken."
        ],
        "takeaway": "Agenten bereiten Entscheidungen vor; Menschen treffen die mit echten Konsequenzen.",
        "subs": {
          "orch": "angehalten · wartet auf Freigabe"
        },
        "metrics": [
          {
            "label": "Status",
            "value": "wartet auf Mensch"
          }
        ],
        "flows": [
          "Prüfung"
        ]
      },
      {
        "title": "Mit Auflage freigegeben und protokolliert",
        "text": [
          "Der Officer gibt unter der Auflage frei, dass innerhalb von 60 Tagen ein erneuerter SOC-2-Bericht eingeht. Erst jetzt wird die Entscheidung ins Lieferantenregister geschrieben, mit dem Namen der freigebenden Person und dem Memo als Audit-Trail.",
          "Die Analystenzeit sinkt von 6 Stunden auf etwa 50 Minuten Prüfung. Wenn Agenten verschiedener Unternehmen zusammenarbeiten müssen, lassen Protokolle wie A2A sie Aufgaben austauschen, so wie MCP Tools verbindet."
        ],
        "subs": {
          "orch": "fertig · Entscheidung protokolliert"
        },
        "metrics": [
          {
            "label": "Analystenzeit",
            "value": "6 h → 50 Min."
          },
          {
            "label": "Lieferanten / Monat",
            "value": "40"
          }
        ],
        "flows": [
          "freigegeben"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was ist der Hauptvorteil, wenn Subagenten kurze Zusammenfassungen statt vollständiger Transkripte zurückgeben?",
        "options": [
          "Jeder Subagent wird dadurch günstiger",
          "Der Kontext des Orchestrators bleibt klein und auf die Entscheidung fokussiert",
          "Zusammenfassungen sind immer genauer",
          "Es macht Tools überflüssig"
        ],
        "why": "Das schwere Lesen passiert in den eigenen Kontexten der Subagenten. Der Orchestrator hält nur, was er zum Koordinieren und Entscheiden braucht."
      },
      {
        "q": "Wo sollte der Schritt zur menschlichen Freigabe in diesem Workflow sitzen?",
        "options": [
          "Bevor die Subagenten mit der Recherche beginnen",
          "Bevor die Entscheidung ins Lieferantenregister geschrieben wird",
          "Nur wenn der Agent unsicher ist",
          "Nachdem der Lieferant aufgenommen wurde"
        ],
        "why": "Recherche lässt sich gefahrlos automatisieren; die folgenreiche, schwer umkehrbare Aktion ist das Protokollieren der Freigabe, also kommt die Pause direkt davor."
      }
    ]
  }
});
