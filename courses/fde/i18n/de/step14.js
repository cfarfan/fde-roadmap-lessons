// Deutsch: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Auf ein vages Kundenszenario antworten",
    "summary": "Mach aus „unser Support-Team geht unter“ Fragen, eine Erfolgsmetrik, einen Ansatz und einen Plan.",
    "nodes": {
      "prompt": { "label": "Die Interviewfrage", "sub": "„Das Support-Team einer Logistikfirma ist überlastet. Was tust du?“", "tag": "Interviewer" },
      "clarify": { "label": "Klären", "sub": "fragen, bevor du baust", "tag": "Schritt 1" },
      "success": { "label": "Erfolg definieren", "sub": "Zahlen statt Bauchgefühl", "tag": "Schritt 2" },
      "approach": { "label": "Ansatz wählen", "sub": "„Ich würde einen RAG-Chatbot über alles bauen“", "tag": "Schritt 3" },
      "trade": { "label": "Trade-offs erklären", "sub": "Qualität · Latenz · Kosten · Risiko", "tag": "Schritt 4" },
      "plan": { "label": "Plan + Abschluss", "sub": "Pilot, messen, ausweiten", "tag": "Schritt 5" }
    },
    "edges": {
      "jump": "direkt zur Lösung springen"
    },
    "steps": [
      {
        "title": "Die Falle: zu schnell antworten",
        "text": [
          "Der Interviewer sagt: „Eine Logistikfirma erzählt dir, dass ihr Support-Team überlastet ist. Was würdest du tun?“ Das ist absichtlich vage.",
          "Der häufigste Fehler ist, direkt zu „Ich würde einen RAG-Chatbot bauen“ zu springen. Damit überspringst du genau das, was das Interview eigentlich testet: wie du das echte Problem findest."
        ],
        "takeaway": "Vage Fragen testen deine Rückfragen, nicht deine Lieblingsarchitektur.",
        "flows": ["RAG!"]
      },
      {
        "title": "Schritt 1: mit ein paar scharfen Fragen klären",
        "text": [
          "Stell <b>klärende Fragen</b> zu Volumen, Mix der Anfragen, Kanälen, Systemen und Einschränkungen: „Wie viele Tickets pro Woche? Was sind die drei häufigsten Gründe, warum Leute schreiben? E-Mail, Chat oder Telefon? Wo liegt die Antwort heute?“",
          "Hier antwortet der Interviewer: 12.000 Tickets pro Woche, 62% sind „Wo ist mein Paket?“, die Antworten kommen aus einem Tracking-System mit API. Sagt er „das entscheidest du“, sprich deine Annahme laut aus."
        ],
        "subs": {
          "clarify": "12k Tickets/Wo. · 62% „Wo ist mein Paket?“",
          "approach": "noch nicht"
        },
        "flows": ["?"]
      },
      {
        "title": "Schritt 2: festlegen, was Erfolg bedeutet",
        "text": [
          "Mach aus „überlastet“ <b>Zahlen, die du messen kannst</b>. Heute dauert die erste Antwort im Schnitt 9 Stunden.",
          "Vorgeschlagene Ziele: Fragen zum Paketstatus in unter 1 Minute beantworten, 40% davon ohne Menschen lösen, die Zufriedenheit bei mindestens den heutigen 4,2 von 5 halten und in weniger als 1% der Fälle ein falsches Lieferdatum nennen."
        ],
        "subs": {
          "success": "< 1 Min. Antwort · 40% gelöst · CSAT ≥ 4,2"
        },
        "metrics": [
          { "label": "1. Antwort heute", "value": "9 h" },
          { "label": "Ziel", "value": "< 1 Min." }
        ],
        "flows": ["Fakten"]
      },
      {
        "title": "Schritt 3: der einfachste Ansatz, der das Ziel erreicht",
        "text": [
          "Der Großteil des Volumens ist eine einzige Frage, deren Antwort in einem führenden System liegt. Schlag also einen Agenten mit <b>einem Tool</b> vor, der Tracking-API, für Fragen zum Paketstatus, und eine saubere Übergabe an Menschen für alles andere.",
          "Ein RAG-Assistent über die Richtlinien kann später kommen. Eng zu starten heißt: ein Pilot in Wochen, nicht in Monaten."
        ],
        "subs": {
          "approach": "Agent + Tool Tracking-API, Menschen für den Rest"
        },
        "flows": ["Ziel"]
      },
      {
        "title": "Schritt 4: die Trade-offs nennen, bevor sie fragen",
        "text": [
          "Qualität: Die Antwort kommt aus strukturierten Daten, also reicht ein kleines, billiges Modell, etwa 0,002 $ pro Ticket. Risiko: Lass das Modell nie ein Datum erfinden, nur wiederholen, was die API liefert.",
          "Sicherheit: Prüf Bestellnummer und E-Mail, bevor du eine Adresse preisgibst. Was du <em>nicht</em> tun würdest: Fine-Tuning, denn hier braucht es nichts davon."
        ],
        "metrics": [
          { "label": "Kosten / Ticket", "value": "≈ 0,002 $" },
          { "label": "Erfundene Daten", "value": "blockiert" }
        ],
        "flows": ["warum"]
      },
      {
        "title": "Schritt 5: ein Plan, dann eine Zusammenfassung in einem Atemzug",
        "text": [
          "Pilot auf 10% der E-Mail-Tickets für zwei Wochen. Vor dem Launch ein Eval-Set aus 500 früheren Paket-Tickets bauen. Fehler wöchentlich reviewen, dann auf Chat ausweiten.",
          "Schließ mit einer <b>Zusammenfassung</b>, die eine nicht-technische Führungskraft wiederholen könnte: „Wir beantworten die 62% der Tickets zum Paketstatus sofort aus eurem Tracking-System und geben alles andere an euer Team weiter.“"
        ],
        "takeaway": "Klären → Erfolg definieren → einfachster Ansatz → Trade-offs → Plan. Laut, in dieser Reihenfolge.",
        "flows": ["Plan"]
      }
    ],
    "quiz": [
      {
        "q": "Der Interviewer gibt dir ein vages Geschäftsproblem. Was sollte dein erster Schritt sein?",
        "options": [
          "Die Architektur skizzieren, die du am besten kennst",
          "Ein paar Fragen zu Volumen, Anfragearten, Systemen und Einschränkungen stellen",
          "Fine-Tuning eines Modells auf ihren Daten empfehlen",
          "Fragen, welches Budget sie für GPUs haben"
        ],
        "why": "Die Szenario-Runde testet Discovery. Eine gute Antwort beginnt damit herauszufinden, was das Problem tatsächlich ist."
      },
      {
        "q": "Welche Erfolgsdefinition ist für dieses Szenario die beste?",
        "options": [
          "Kunden bewerten den Support besser und warten kürzer als heute",
          "Jedes Ticket bekommt binnen einer Stunde eine KI-entworfene Antwort",
          "Fragen zum Paketstatus in unter 1 Minute beantwortet, 40% ohne Menschen gelöst, CSAT bei mindestens 4,2",
          "Ein Chatbot für alle Anfragearten, live bis zum nächsten Quartal"
        ],
        "why": "Gute Erfolgskriterien sind messbar, an das Geschäftsproblem gebunden und enthalten eine Guardrail-Metrik, damit die Qualität nicht sinkt."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "System-Design-Interview: ein RAG-Support-Assistent",
    "summary": "Führe eine KI-System-Design-Frage von den Anforderungen bis zu den Trade-offs bei Qualität, Latenz, Kosten und Sicherheit.",
    "nodes": {
      "user": { "label": "Support-MA", "sub": "200 Personen" },
      "api": { "label": "API + Auth", "sub": "SSO, Nutzerrollen" },
      "orch": { "label": "Orchestrator", "sub": "baut den Prompt" },
      "ret": { "label": "Retriever", "sub": "Keyword + Vektor + Rerank" },
      "idx": { "label": "Suchindex", "sub": "50k Docs, gechunkt" },
      "ingest": { "label": "Ingestion", "sub": "nächtl. Sync, Chunking, Embedding" },
      "llm": { "label": "LLM via Gateway", "sub": "mittleres Modell, Streaming" },
      "obs": { "label": "Evals + Traces", "sub": "Offline-Set + Live-Feedback" }
    },
    "edges": {
      "o-r": "Suche",
      "r-i": "Query",
      "in-i": "Update",
      "o-l": "Prompt",
      "l-ob": "Log"
    },
    "steps": [
      {
        "title": "Mit Anforderungen und Zahlen beginnen",
        "text": [
          "Aufgabe: „Entwirf einen Assistenten, der den 200 Support-Mitarbeitern einer SaaS-Firma hilft, Tickets anhand von 50.000 internen Dokumenten zu beantworten.“ Leg vor dem Zeichnen <b>die Zahlen fest</b>.",
          "200 Mitarbeiter × etwa 15 Fragen pro Stunde ≈ 1 Frage pro Sekunde, in der Spitze 3. Erste Wörter innerhalb von 1 Sekunde, vollständige Antwort unter 4. Manche Dokumente sind interne Runbooks, die nicht jeder Mitarbeiter sehen darf."
        ],
        "takeaway": "Zahlen zuerst: Sie rechtfertigen jede Box, die du danach zeichnest.",
        "metrics": [
          { "label": "Last", "value": "≈ 1 F/s, Spitze 3" },
          { "label": "Erstes Token", "value": "< 1 s" },
          { "label": "Docs", "value": "50.000" }
        ]
      },
      {
        "title": "Zuerst die einfache Version zeichnen",
        "text": [
          "Skizziere den <b>Request-Pfad</b> von Anfang bis Ende: Mitarbeiter rufen eine API auf, die prüft, wer sie sind, ein Orchestrator baut den Prompt, und das LLM wird über ein Gateway erreicht (Routing, Fallbacks, Logging).",
          "Sag laut, dass du als Nächstes tiefer auf Retrieval, Latenz, Kosten und Sicherheit eingehst. Interviewer mögen eine klare Landkarte vor den Details."
        ],
        "flows": ["F", "F", "Prompt"]
      },
      {
        "title": "Deep Dive: Retrieval entscheidet über Qualität",
        "text": [
          "Ein Ingestion-Job synchronisiert die Dokumente nächtlich, teilt sie in Chunks und embeddet sie. Zur Abfragezeit kombiniert der Retriever <b>Keyword-Suche</b> (sie findet exakte Fehlercodes wie <code>ERR_4032</code>) mit Vektorsuche und rerankt dann die Top 50 auf 5.",
          "Miss es: Ist bei 200 gelabelten Fragen der richtige Chunk in den Top 5? Ziel: 90%."
        ],
        "metrics": [
          { "label": "Richtiger Chunk in Top 5", "value": "Ziel 90%" }
        ],
        "flows": ["Chunks", "F", "Query"]
      },
      {
        "title": "Latenz: jeden Hop budgetieren",
        "text": [
          "<b>Geh das Budget durch</b>: Auth 20 ms, Retrieval 150 ms, Rerank 120 ms, erstes Token des LLM etwa 600 ms. Das sind rund 900 ms bis zum ersten Wort, und der Rest wird gestreamt.",
          "Wenn das Budget reißt, sind Reranker und Modellgröße die Hebel, und du sagst, welchen du zuerst ziehen würdest."
        ],
        "metrics": [
          { "label": "Retrieval + Rerank", "value": "270 ms" },
          { "label": "LLM 1. Token", "value": "600 ms" },
          { "label": "Erstes Wort", "value": "≈ 900 ms" }
        ],
        "flows": ["150 ms", "600 ms"]
      },
      {
        "title": "Kosten: schätzen, dann senken",
        "text": [
          "24.000 Fragen am Tag × etwa 3.000 Prompt-Tokens sind 72 Millionen Tokens am Tag. Bei einem mittelgroßen Modell sind das grob 70 $ am Tag, etwa 2.100 $ im Monat.",
          "Einsparungen, die du anbieten kannst: Antworten auf wiederholte Fragen cachen, einfache Lookups über das Gateway an ein kleineres Modell schicken und den Kontext auf 5 Chunks begrenzen."
        ],
        "metrics": [
          { "label": "Tokens / Tag", "value": "72 Mio." },
          { "label": "Kosten / Monat", "value": "≈ 2.100 $" }
        ],
        "flows": ["3k Tok"]
      },
      {
        "title": "Sicherheit: filtern, bevor das Modell es sieht",
        "text": [
          "Jeder Chunk trägt die <b>Zugriffs-Tags</b> seines Quelldokuments. Der Retriever filtert <em>vor</em> dem Ranking nach der Rolle des Mitarbeiters, also erreichen gesperrte Runbooks nie den Prompt. Verlass dich nie darauf, dass das LLM verbirgt, was es bekommen hat.",
          "Außerdem: Behandle Tickettext als nicht vertrauenswürdig (Prompt Injection) und maskiere Kundendaten in den Logs."
        ],
        "subs": {
          "idx": "50k Docs, Chunks mit Zugriffs-Tags",
          "ret": "filtert nach Rolle, dann Ranking"
        },
        "flows": ["Rolle = L1"]
      },
      {
        "title": "Mit Evals und den Trade-offs abschließen",
        "text": [
          "Schließ damit, woran du erkennst, dass es funktioniert: ein Offline-Eval-Set, das bei jeder Prompt- oder Index-Änderung läuft, Daumen hoch/runter von den Mitarbeitern und Traces für jede Antwort.",
          "Dann fass die Trade-offs in einem Atemzug zusammen: Hybride Suche und Reranking für Qualität, Streaming für Latenz, Routing und Caching für Kosten, Rollenfilter für Sicherheit."
        ],
        "takeaway": "Anforderungen → einfaches Diagramm → Deep Dives zu Qualität, Latenz, Kosten, Sicherheit → wie du es misst.",
        "flows": ["Trace"]
      }
    ],
    "quiz": [
      {
        "q": "Manche Dokumente sind nur für erfahrene Mitarbeiter freigegeben. Wo sollte das durchgesetzt werden?",
        "options": [
          "Im System-Prompt: „Gib keine gesperrten Dokumente preis“",
          "Im Retriever, der Chunks nach der Rolle des Nutzers filtert, bevor sie den Prompt erreichen",
          "In der UI, indem Antworten mit gesperrten Dokumenten ausgeblendet werden",
          "Durch Fine-Tuning, damit das Modell sie nicht erwähnt"
        ],
        "why": "Alles im Prompt kann leaken. Zugriffskontrolle gehört ins Retrieval, wo gesperrter Text das Modell nie erreicht."
      },
      {
        "q": "Warum hier Keyword-Suche mit Vektorsuche kombinieren?",
        "options": [
          "Vektorsuche schafft keine 3 Abfragen pro Sekunde",
          "Keyword-Suche findet exakte Strings wie Fehlercodes und Produktnamen, die Embeddings verwischen können",
          "Mit beiden kann man den Reranker weglassen und Latenz sparen",
          "Keyword-Suche hält Prompts kürzer und senkt die Token-Kosten"
        ],
        "why": "Embeddings erfassen Bedeutung, können aber exakte Bezeichner verfehlen. Hybride Suche bekommt beides."
      }
    ]
  }
});
