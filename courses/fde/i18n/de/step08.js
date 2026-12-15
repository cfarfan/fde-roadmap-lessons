// Deutsch: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Erst das Eval-Set bauen, dann etwas ändern",
    "summary": "Mach aus „mach den Bot besser“ ein festes Test-Set, einen Baseline-Score und eine gemessene Verbesserung, die der Kunde abnimmt.",
    "nodes": {
      "tickets": { "label": "Echte Tickets", "sub": "3 Monate, 48.000", "tag": "Kundendaten" },
      "golden": { "label": "Eval-Set", "sub": "150 Fragen + Soll-Antworten" },
      "lead": { "label": "Support Lead", "sub": "schreibt Soll-Antworten" },
      "v1": { "label": "Bot v1", "sub": "was heute läuft" },
      "scorer": { "label": "Scorer", "sub": "Kernfakten, keine falsche Policy, Quelle" },
      "v2": { "label": "Bot v2", "sub": "+ Reranker, neuer Prompt" },
      "board": { "label": "Scoreboard", "sub": "v1: 62%" }
    },
    "edges": {
      "t-g": "150 ziehen",
      "l-g": "Soll-Antworten",
      "g-v1": "Fragen",
      "v1-s": "Antworten",
      "g-v2": "dieselben 150",
      "v2-s": "Antworten",
      "s-b": "Scores"
    },
    "steps": [
      {
        "title": "„Mach es besser“ ist kein Ziel",
        "text": [
          "Der Support-Bot eines Telekom-Anbieters ist live, und der Kunde sagt, er „liegt oft daneben“. Du könntest an Prompts herumschrauben, aber dann kann niemand sagen, ob eine Änderung geholfen oder geschadet hat.",
          "Das Erste, was ein FDE baut, ist kein Feature. Es ist eine Möglichkeit zu messen."
        ],
        "takeaway": "Keine Baseline, kein Beweis. Miss, bevor du etwas änderst."
      },
      {
        "title": "Echte Fragen ziehen, richtige Antworten labeln",
        "text": [
          "Zieh 150 Fragen aus echten Tickets, im selben Mix wie in Produktion: 40% Rechnung, 35% Tarife, 25% Störungen, darunter 20 bekannte schwierige Fälle.",
          "Der Support-Lead des Kunden schreibt auf, was eine korrekte Antwort enthalten muss. Ihre Namen auf dem <b>Antwortschlüssel</b> machen die finale Zahl für den Kunden glaubwürdig."
        ],
        "metrics": [
          { "label": "Rechnung", "value": "60" },
          { "label": "Tarife", "value": "52" },
          { "label": "Störungen", "value": "38" }
        ],
        "flows": ["F", "A"]
      },
      {
        "title": "Schriftlich festlegen, was „korrekt“ heißt",
        "text": [
          "Der Scorer prüft jede Antwort gegen den Schlüssel: Sind die nötigen Fakten drin, nennt sie eine falsche Policy, zitiert sie eine Quelle?",
          "Einfache Checks (nennt die Antwort den richtigen Tarifpreis?) laufen als Code. Unschärfere nutzen eine <b>Rubrik</b>, die in der nächsten Lektion ein LLM-Judge bewertet."
        ]
      },
      {
        "title": "Den heutigen Bot laufen lassen: die Baseline",
        "text": [
          "Lass den aktuellen Bot alle 150 Fragen beantworten und score ihn. Er hat 93 richtig: <b>62%</b>. Störungsfragen sind mit 39% am schlechtesten, weil sich der Störungsstatus stündlich ändert und der Bot nur einen wöchentlichen Export sieht.",
          "Jetzt hast du eine Zahl, die der Kunde als wahr akzeptiert, und du weißt, wo du ansetzen musst."
        ],
        "metrics": [
          { "label": "Gesamt", "value": "62%" },
          { "label": "Störungen", "value": "39%" }
        ],
        "flows": ["150", "Antw.", "62%"]
      },
      {
        "title": "Etwas ändern, dasselbe Set erneut laufen lassen",
        "text": [
          "v2 bekommt ein Live-Tool für den Störungsstatus und einen Reranker. Lass ihn auf <b>denselben</b> 150 Fragen mit demselben Scorer laufen: 81% gesamt, Störungen steigen auf 79%.",
          "Schau pro Kategorie, nicht nur auf die Summe. Tarife sind von 73% auf 71% gefallen: Der neue Prompt machte die Antworten kürzer und ließ Vertragsbedingungen weg. Das fällt dir jetzt auf, nicht erst nach dem Launch."
        ],
        "subs": { "board": "v1: 62% → v2: 81%" },
        "metrics": [
          { "label": "Gesamt", "value": "81%" },
          { "label": "Störungen", "value": "79%" },
          { "label": "Tarife", "value": "73→71%" }
        ],
        "flows": ["150", "Antw.", "81%"]
      },
      {
        "title": "Die Latte vorher vereinbaren, dann laufend messen",
        "text": [
          "Vor alldem habt ihr, du und der Kunde, eine <b>Go-live-Latte</b> vereinbart: mindestens 80% gesamt und keine Kategorie unter 75%. v3 repariert den Tarif-Prompt und schafft sie mit 84%.",
          "Das Eval-Set läuft dann bei jeder Änderung, wie Unit-Tests. Jeder neue Fehler in Produktion wird ein neuer Testfall, so wächst das Set mit dem Produkt."
        ],
        "takeaway": "Ein festes Eval-Set macht aus Meinungen Zahlen, die der Kunde abnehmen kann.",
        "subs": {
          "board": "v3: 84%, alle ≥ 75%",
          "golden": "150 → 190 Fälle, läuft in CI"
        },
        "metrics": [
          { "label": "Go-live-Latte", "value": "80% / 75%" },
          { "label": "v3", "value": "84%" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "v2 erreicht 81% gegenüber 62% bei v1, aber auf einem anderen Set von 150 Fragen. Was kannst du daraus schließen?",
        "options": [
          "v2 ist klar besser",
          "Sehr wenig, weil die Scores nicht vergleichbar sind",
          "v1 ist besser, weil sein Set schwerer war",
          "v2 ist nur besser, wenn beide Sets 150 Fragen haben"
        ],
        "why": "Ein Vorher-nachher-Vergleich sagt nur etwas aus, wenn beide Versionen auf denselben Fragen mit demselben Scorer laufen."
      },
      {
        "q": "Wer sollte die Soll-Antworten im Eval-Set schreiben?",
        "options": [
          "Das LLM, aus den Support-Dokumenten",
          "Der FDE allein, weil er das System gebaut hat",
          "Ein Fachexperte auf Kundenseite",
          "Eine externe Labeling-Firma, bezahlt pro Antwort"
        ],
        "why": "Die eigenen Experten des Kunden wissen, was „korrekt“ für ihr Geschäft bedeutet, und ihre Abnahme macht die Scores glaubwürdig."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-Judge und RAG in zwei Hälften bewerten",
    "summary": "Bewerte Retrieval und Generierung getrennt und nutze einen kalibrierten LLM-Judge, damit du Hunderte Antworten pro Lauf bewerten kannst.",
    "nodes": {
      "q": { "label": "Testfrage", "sub": "1 von 300" },
      "retr": { "label": "Retriever", "sub": "Top-5-Chunks" },
      "gen": { "label": "Generator-LLM", "sub": "schreibt die Antwort" },
      "ans": { "label": "Antwort", "sub": "„Kündigungsfrist ist 30 Tage“" },
      "rcheck": { "label": "Retrieval prüfen", "sub": "richtige Klausel in den Top 5?" },
      "judge": { "label": "Judge-LLM", "sub": "treu? relevant?", "tag": "Judge" },
      "human": { "label": "Anwalts-Labels", "sub": "50 Antworten von Hand bewertet" },
      "card": { "label": "Scorecard", "sub": "Retrieval vs. Generierung" }
    },
    "edges": {
      "q-r": "Query",
      "r-g": "5 Chunks",
      "g-a": "Text",
      "r-rc": "Chunk-IDs",
      "a-j": "Antwort",
      "r-j": "Chunks",
      "h-j": "kalibrieren",
      "rc-c": "Recall@5",
      "j-c": "Faithfulness"
    },
    "steps": [
      {
        "title": "300 Fragen, niemand hat Zeit, sie zu bewerten",
        "text": [
          "Der Vertragsassistent einer Kanzlei beantwortet Fragen zu 40.000 Verträgen. Das Eval-Set hat 300 Fragen, und einen Lauf von Hand zu bewerten kostet zwei Anwaltstage.",
          "Du willst es nach jeder Änderung neu laufen lassen. Dafür brauchst du automatische Bewertung, der du vertrauen kannst."
        ],
        "metrics": [
          { "label": "Handbewertung", "value": "2 Tage / Lauf" }
        ],
        "flows": ["F", "Kontext", "A"]
      },
      {
        "title": "Eine falsche Antwort hat zwei mögliche Ursachen",
        "text": [
          "Die Antwort sagt, die Kündigungsfrist sei 30 Tage; im Vertrag stehen 60. Entweder hat der Retriever die Kündigungsklausel nie gefunden, oder er hat sie gefunden und der Generator hat sie falsch gelesen.",
          "Das braucht unterschiedliche Fixes, also reicht eine einzige „Accuracy“-Zahl nicht. Bewerte die beiden Hälften getrennt."
        ],
        "callout": "Vertrag §12.3 sagt 60 Tage"
      },
      {
        "title": "Retrieval: IDs vergleichen, kein LLM nötig",
        "text": [
          "Für jede Testfrage haben die Anwälte markiert, welche Klausel die Antwort enthält. Der Check ist einfach: Taucht die ID dieser Klausel in den Top-5-Ergebnissen auf? Diese Quote ist <b>Recall@5</b>.",
          "Das ist billig, exakt und schnell. Hier liegt sie bei nur 71%: Bei 87 von 300 Fragen hat der Generator den richtigen Text nie gesehen."
        ],
        "subs": { "rcheck": "Recall@5 = 71%" },
        "flows": ["IDs"]
      },
      {
        "title": "Generierung: ein zweites LLM bewerten lassen",
        "text": [
          "Ein Judge-LLM bekommt die Frage, die abgerufenen Chunks und die Antwort, dazu eine strenge Rubrik: Ist jede Aussage durch die Chunks gedeckt (<b>Faithfulness</b>)? Beantwortet sie, was gefragt wurde (<b>Relevanz</b>)?",
          "Lass dir vor dem Pass/Fail-Urteil eine kurze Begründung geben, und nimm ein anderes Modell als den Generator, damit der Judge nicht seinen eigenen Stil bevorzugt."
        ],
        "metrics": [
          { "label": "Judge-Kosten", "value": "1,80 $ / Lauf" },
          { "label": "Zeit", "value": "4 Min." }
        ],
        "flows": ["A", "Kontext"]
      },
      {
        "title": "Dem Judge erst trauen, wenn du ihn geprüft hast",
        "text": [
          "Anwälte bewerten 50 Antworten von Hand, und du vergleichst. Die erste Rubrik stimmte in 78% der Fälle überein: Der Judge mochte lange, selbstsichere Antworten. Eine strengere Rubrik mit Beispielen kam auf 92%.",
          "Wiederhole die <b>Stichprobe</b> alle paar Wochen. Ein Judge ist auch ein Modell und kann driften, wenn du seinen Prompt oder seine Version änderst."
        ],
        "subs": { "judge": "92% einig mit Anwälten" },
        "metrics": [
          { "label": "Übereinst. v1", "value": "78%" },
          { "label": "Übereinst. v2", "value": "92%" }
        ],
        "flows": ["50"]
      },
      {
        "title": "Die Scorecard zeigt dir, wo du ansetzen musst",
        "text": [
          "Stell beide Hälften nebeneinander. Wenn die richtige Klausel abgerufen wurde, waren die Antworten in 94% der Fälle treu. Die meisten Fehler kommen aus dem Retrieval.",
          "Also geht der nächste Sprint in Chunking und Reranking, nicht in einen größeren Generator. Das ist das Gespräch, das du mit dem Kunden führst, gestützt auf Zahlen."
        ],
        "takeaway": "Bewerte Retrieval und Generierung getrennt und kalibriere den Judge gegen Menschen.",
        "subs": { "card": "zuerst Retrieval fixen" },
        "metrics": [
          { "label": "Recall@5", "value": "71%" },
          { "label": "Faithfulness", "value": "94%" }
        ],
        "flows": ["71%", "94%"]
      }
    ],
    "quiz": [
      {
        "q": "Recall@5 liegt bei 71% und Faithfulness bei 94%. Welche Änderung hebt die End-to-End-Genauigkeit am ehesten?",
        "options": [
          "Ein größeres Generator-Modell einsetzen",
          "Chunking verbessern und einen Reranker ergänzen",
          "Die Judge-Rubrik strenger machen",
          "Die Temperature des Generators erhöhen"
        ],
        "why": "Der Generator ist bereits treu, wenn er den richtigen Text bekommt. Der Engpass ist, dass der richtige Text ihn oft gar nicht erreicht."
      },
      {
        "q": "Warum solltest du das Judge-LLM mit menschlichen Labels vergleichen, bevor du dich darauf verlässt?",
        "options": [
          "Um zu beweisen, dass der Judge nie irrt, damit Anwälte nie mehr bewerten müssen",
          "Um zu messen, ob seine Urteile mit Experten übereinstimmen, und sonst die Rubrik zu korrigieren",
          "Weil ein Judge erst auf Anwalts-Labels feinabgestimmt werden muss, bevor er bewertet",
          "Um den Generator mit den Anwalts-Labels zu trainieren, damit er keinen Judge braucht"
        ],
        "why": "Ein unkalibrierter Judge kann selbstsicher voreingenommen sein (zum Beispiel zugunsten langer Antworten). Erst die Übereinstimmung mit Experten macht ihn vertrauenswürdig."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Blick in einen Live-Agenten: Traces, Spans und Drift",
    "summary": "Finde mit einem Trace heraus, wo eine langsame, falsche Antwort schiefging, und beobachte dann Eingaben und Regeln, die sich mit der Zeit verschieben.",
    "nodes": {
      "user": { "label": "Bankkunde", "sub": "„Abbuchung über 640 $ reklamieren“" },
      "root": { "label": "agent.run", "sub": "6,9 s · 9,4k Tokens · 0,04 $", "tag": "Root-Span" },
      "plan": { "label": "llm.plan", "sub": "0,9 s", "tag": "Span" },
      "tool": { "label": "tool.get_transactions", "sub": "4,2 s", "tag": "Span" },
      "answer": { "label": "llm.answer", "sub": "1,6 s", "tag": "Span" },
      "inputs": { "label": "Live-Fragen", "sub": "Themenmix pro Woche" },
      "monitor": { "label": "Drift-Monitor", "sub": "vergleicht mit Launch-Woche" },
      "oncall": { "label": "FDE im Dienst", "sub": "bekommt den Alarm" },
      "evals": { "label": "Eval-Set", "sub": "220 Fälle" }
    },
    "edges": {
      "i-m": "Themen",
      "m-o": "Alarm",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · eine Anfrage",
      "weeks": "Produktion · über Wochen"
    },
    "steps": [
      {
        "title": "„Gestern war es langsam und falsch“",
        "text": [
          "Der Reklamations-Agent einer Bank ist seit einem Monat live. Ein Filialleiter meldet, dass ein Kunde sieben Sekunden gewartet und dann eine falsche Antwort bekommen hat.",
          "Wenn du nur die finale Antwort geloggt hast, kannst du nur raten. <b>Observability</b> heißt, aufzuzeichnen, was in jeder Anfrage passiert ist."
        ],
        "takeaway": "Was du nicht von innen sehen kannst, kannst du nicht fixen."
      },
      {
        "title": "Ein Trace ist eine Anfrage; Spans sind ihre Schritte",
        "text": [
          "Jede Anfrage erzeugt einen <b>Trace</b>. Jeder Schritt darin (ein Modellaufruf, ein Tool-Aufruf, ein Retrieval) ist ein <b>Span</b> mit Startzeit, Dauer und Attributen wie Modellname, Tokens und Kosten.",
          "Spans sind verschachtelt: Der Root-Span umfasst den ganzen Lauf, und Child-Spans zeigen Reihenfolge und Dauer jedes Schritts, wie eine Zeitleiste."
        ],
        "metrics": [
          { "label": "Gesamt", "value": "6,9 s" },
          { "label": "Kosten", "value": "0,04 $" }
        ],
        "flows": ["Anfr.", null, null]
      },
      {
        "title": "Wo ist die Zeit geblieben?",
        "text": [
          "Ein Span macht 4,2 der 6,9 Sekunden aus: der Aufruf der Transaktions-API des Kernbankensystems. Die Modellaufrufe sind in Ordnung.",
          "Der Fix ist also kein schnelleres Modell. Du bittest das API-Team der Bank um eine indizierte Abfrage und cachst die letzten 90 Tage pro Karte für die Session."
        ],
        "metrics": [
          { "label": "Tool-Anteil", "value": "61%" },
          { "label": "LLM-Anteil", "value": "36%" }
        ]
      },
      {
        "title": "Warum war es falsch?",
        "text": [
          "Öffne den Span <code>llm.answer</code> und lies seinen Input. Das Tool lieferte nur die Transaktionen der letzten 30 Tage, und die reklamierte Abbuchung war 45 Tage alt. Das Modell sagte „keine solche Abbuchung gefunden“.",
          "Das Modell hat sich bei schlechtem Input vernünftig verhalten. Der Trace zeigt direkt auf den Standard-Datumsbereich des Tools."
        ],
        "flows": ["30 Tage"],
        "callout": "Input: 112 Txns, keine älter als 30 Tage"
      },
      {
        "title": "Data Drift: Die Fragen ändern sich",
        "text": [
          "Traces ergeben zusammen auch Trends. Ein Drift-Monitor vergleicht den Themenmix der Live-Fragen mit der Launch-Woche.",
          "Nachdem die Bank eine „Flex Pay“-Karte eingeführt hatte, stiegen Flex-Pay-Fragen von 3% auf 22% des Traffics. Der Agent wurde nie darauf getestet. Das ist <b>Data Drift</b>: Die Eingaben haben sich von dem entfernt, was du evaluiert hast."
        ],
        "subs": { "monitor": "Flex Pay: 3% → 22%" },
        "flows": ["Mix"]
      },
      {
        "title": "Concept Drift: Die richtige Antwort ändert sich",
        "text": [
          "Dann verlängert die Bank die Reklamationsfrist von 60 auf 120 Tage. Die Fragen sehen gleich aus, aber die korrekte Antwort ist jetzt eine andere. Das ist <b>Concept Drift</b>, und alte Eval-Fälle werden falsch.",
          "Beide Arten von Drift alarmieren den FDE im Dienst, der die Dokumente aktualisiert und 40 neue Fälle zum Eval-Set hinzufügt."
        ],
        "takeaway": "Traces erklären einzelne Fehler; Drift-Monitoring erkennt langsamen Wandel über alle hinweg.",
        "subs": { "evals": "260 Fälle, neue Frist 120 Tage" },
        "flows": ["!", "+40"]
      }
    ],
    "quiz": [
      {
        "q": "Ein Trace zeigt 4,2 s in einem Tool-Span und 1,6 s im finalen LLM-Span. Was solltest du zuerst optimieren?",
        "options": [
          "Auf ein kleineres LLM wechseln",
          "Den langsamen Tool-Aufruf",
          "Den System-Prompt kürzen",
          "Die LLM-Antworten cachen"
        ],
        "why": "Der Tool-Span macht den Großteil der Latenz aus. Ein schnelleres Modell würde höchstens einen Bruchteil der 1,6 s sparen."
      },
      {
        "q": "Die Reklamationsfrist wurde von 60 auf 120 Tage geändert, und die alten Antworten sind jetzt falsch. Welche Art von Drift ist das?",
        "options": [
          "Data Drift",
          "Concept Drift",
          "Latenz-Drift",
          "Kein Drift, ein Bug im Modell"
        ],
        "why": "Die Eingaben sehen gleich aus, aber die korrekte Ausgabe hat sich geändert. Das ist Concept Drift."
      }
    ]
  }
});
