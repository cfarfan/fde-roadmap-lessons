// Deutsch: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt, RAG oder Fine-Tuning?",
    "summary": "Steig die Anpassungsleiter Sprosse für Sprosse hoch und lerne, wann Fine-Tuning die richtige Wahl ist.",
    "nodes": {
      "cust": { "label": "Leiter Schadenbearb.", "sub": "„Tune ein Modell auf unsere 40k Briefe“" },
      "r1": { "label": "Stufe 1: Prompting", "sub": "Anweisungen + 5 Beispielbriefe", "tag": "Stunden" },
      "r2": { "label": "Stufe 2: RAG", "sub": "aktuelle Policy-Klauseln holen", "tag": "Tage" },
      "r3": { "label": "Stufe 3: Fine-Tuning", "sub": "den Hausstil beibringen", "tag": "Wochen" },
      "out": { "label": "Ablehnungsbrief", "sub": "Format richtig: 78%", "tag": "Output" },
      "data": { "label": "Trainingspaare", "sub": "3.000 kuratiert, 300 zurückgehalten" },
      "evals": { "label": "Evals gegen Regressionen", "sub": "Briefe + allg. Aufgaben" }
    },
    "edges": {
      "c-r1": "hier starten",
      "r1-r2": "falsche Fakten?",
      "r2-r3": "falsches Verhalten?",
      "d-r3": "trainieren",
      "r3-ev": "testen"
    },
    "steps": [
      {
        "title": "Der Kunde will Fine-Tuning",
        "text": [
          "Eine Krankenversicherung schreibt Ablehnungsbescheide für Leistungsanträge von Hand. Der Leiter der Schadenbearbeitung sagt: „Wir haben 40.000 alte Briefe. Tune ein Modell darauf.“",
          "Fine-Tuning ist oft das Erste, wonach Kunden fragen, und das Letzte, wozu du greifen solltest. Deine Aufgabe ist herauszufinden, welches Problem sie tatsächlich haben."
        ],
        "takeaway": "Behandle „tune das“ als Symptom, das du diagnostizierst, nicht als Spezifikation.",
        "metrics": [
          { "label": "Briefe im Archiv", "value": "40.000" },
          { "label": "Policy-Updates", "value": "monatlich" }
        ]
      },
      {
        "title": "Stufe 1: ein guter Prompt mit Beispielen",
        "text": [
          "Fang mit der billigsten Stufe an: klare Anweisungen plus fünf Beispielbriefe im Prompt (<b>Few-Shot</b>). Das dauert einen Nachmittag, und nichts muss trainiert werden.",
          "Bei 200 Testfällen haben 78% der Entwürfe die richtigen Abschnitte und Codes. Nicht schlecht, aber der Prompt ist 1.800 Tokens lang, und die Fehlschläge von Hand zu korrigieren ist teuer."
        ],
        "metrics": [
          { "label": "Format richtig", "value": "78%" },
          { "label": "Prompt-Größe", "value": "1.800 Tok" }
        ],
        "flows": ["Fall", "Entwurf"]
      },
      {
        "title": "Stufe 2: Falsche Fakten sind ein RAG-Problem",
        "text": [
          "Sortiere die Fehler. Manche Briefe zitieren eine Policy-Klausel, die sich letzten Monat geändert hat. Das ist fehlendes <em>Wissen</em>, und Fine-Tuning ist dafür ein schlechter Fix: In Gewichte eingebackene Fakten <b>veralten</b> beim nächsten Policy-Update.",
          "Hol stattdessen die aktuellen Klauseln zur Anfragezeit. Jetzt stimmen die Fakten, aber der Hausstil sitzt immer noch mal so, mal so."
        ],
        "subs": { "out": "Fakten richtig, Format 81%" },
        "metrics": [
          { "label": "Falsche Klausel", "value": "9% → 1%" },
          { "label": "Format richtig", "value": "81%" }
        ],
        "flows": ["?", "Klauseln"]
      },
      {
        "title": "Stufe 3: Fine-Tuning für Verhalten",
        "text": [
          "Die verbleibenden Fehler betreffen das <em>Verhalten</em>: Ton, Reihenfolge der Abschnitte, die exakten Ablehnungscodes. Genau darin ist Fine-Tuning gut, denn es <b>ändert, wie das Modell schreibt</b>, nicht, was es weiß.",
          "Nach dem Fine-Tuning hält das Modell das Format ohne den langen Prompt ein, was bei jeder Anfrage auch Kosten und Latenz senkt."
        ],
        "subs": { "out": "Fakten + Format richtig 97%" },
        "metrics": [
          { "label": "Format richtig", "value": "97%" },
          { "label": "Prompt-Größe", "value": "250 Tok" }
        ],
        "flows": ["?", "Entwurf"]
      },
      {
        "title": "Die Daten entscheiden über das Ergebnis",
        "text": [
          "Fine-Tuning ist hier <b>Instruction Tuning</b>: Paare aus <em>Input</em> (Fakten zum Fall + abgerufene Klauseln) und dem <em>idealen Brief</em>. Von den 40.000 alten Briefen sind viele veraltet oder uneinheitlich, also kuratiert das Team 3.000 gute.",
          "300 Paare werden zurückgehalten und nie zum Training benutzt. Mit ihnen beweist du, dass das Modell besser geworden ist."
        ],
        "flows": ["Paare"],
        "callout": "3.000 saubere Beispiele schlagen 40.000 chaotische"
      },
      {
        "title": "Prüfen, was das Modell vergessen hat",
        "text": [
          "Training auf eine enge Aufgabe kann andere Fähigkeiten aushöhlen. Das ist <b>Catastrophic Forgetting</b>: Das getunte Modell schreibt spanische Briefe jetzt schlecht und ignoriert ungewöhnliche Anweisungen.",
          "Lass allgemeine Evals neben den Aufgaben-Evals laufen, misch etwa 10% allgemeine Beispiele ins Training und prüf bei jedem Neutraining erneut. Kontinuierliches Lernen ist ein Prozess, kein einmaliger Job."
        ],
        "metrics": [
          { "label": "Aufgaben-Evals", "value": "97%" },
          { "label": "Span. Briefe", "value": "88% → 71%" }
        ],
        "flows": ["Lauf"]
      },
      {
        "title": "Die finale Form: RAG + ein getuntes Modell",
        "text": [
          "Das ausgelieferte System nutzt beides: RAG liefert aktuelle Fakten, das feingetunte Modell liefert das Verhalten. Jede Stufe hat ein anderes Problem gelöst.",
          "Nutze Fine-Tuning, wenn du konsistenten Stil oder konsistentes Format brauchst, einen kürzeren Prompt bei hohem Volumen oder ein kleines Modell, das mit einem großen mithalten soll. Nutze es nicht, um Fakten hinzuzufügen, die sich ändern."
        ],
        "takeaway": "Fakten → RAG. Verhalten → Fine-Tuning. Probier immer zuerst den Prompt.",
        "flows": ["Fakten", "Stil"]
      }
    ],
    "quiz": [
      {
        "q": "Ein Händler sagt: „Die Preise ändern sich wöchentlich. Tune das Modell, damit es unsere Preise kennt.“ Was empfiehlst du?",
        "options": [
          "Wöchentlich auf die neue Preisliste fine-tunen",
          "Preise zur Anfragezeit aus dem Katalog holen (RAG oder ein Tool-Aufruf)",
          "Einmal mit höherer Learning Rate fine-tunen",
          "Ein größeres Modell nehmen, das kennt die Preise"
        ],
        "why": "Preise sind sich ändernde Fakten. Hol sie bei Bedarf; Gewichte, die letzte Woche trainiert wurden, sind schon veraltet."
      },
      {
        "q": "In welcher Situation lohnt sich Fine-Tuning am meisten?",
        "options": [
          "Dem Modell fehlen die Policy-Änderungen des letzten Monats, die ein Drittel der Antworten betreffen",
          "Nutzer wollen, dass jede Antwort das Quelldokument nennt, aus dem sie stammt",
          "Ein striktes Output-Format wird mit einem 2.000-Token-Prompt in 80% der Fälle getroffen, bei 50.000 Anfragen am Tag, und es gibt Tausende gute Beispiele",
          "Der Kunde hat 40.000 Dokumente und will, dass das Modell alle kennt"
        ],
        "why": "Konsistentes Verhalten bei hohem Volumen, mit guten verfügbaren Beispielen, ist der klassische Fall. Die anderen Optionen sind Wissens- oder Quellenprobleme."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA und QLoRA: Fine-Tuning auf einer GPU",
    "summary": "Friere das große Modell ein, trainiere zwei schmale Matrizen und quetsche ein Fine-Tuning eines 8B-Modells in 24 GB.",
    "nodes": {
      "x": { "label": "Layer-Input x", "sub": "4.096 Zahlen pro Token" },
      "W": { "label": "Basisgewichte W", "sub": "4.096 × 4.096, trainierbar" },
      "A": { "label": "A: verdichten", "sub": "4.096 → 16", "tag": "Adapter" },
      "B": { "label": "B: aufweiten", "sub": "16 → 4.096", "tag": "Adapter" },
      "sum": { "label": "Layer-Output", "sub": "W·x" },
      "gpu": { "label": "Eine GPU", "sub": "24 GB Speicher" },
      "files": { "label": "Adapter-Dateien", "sub": "NDA · Miete · M&A, je ~80 MB" }
    },
    "edges": {
      "x-W": "x",
      "A-B": "Rang 16",
      "B-s": "+ B·A·x",
      "f-B": "einwechseln"
    },
    "steps": [
      {
        "title": "Die Daten dürfen nicht raus, und es gibt eine GPU",
        "text": [
          "Eine Kanzlei will ein offenes Modell mit 8 Milliarden Parametern so tunen, dass es Klauseln aus Verträgen extrahiert. Die Verträge dürfen ihr Netzwerk nicht verlassen, und ihr ML-Rechner hat eine GPU mit 24 GB.",
          "Ein <b>vollständiges Fine-Tuning</b> aktualisiert jedes Gewicht und hält für jedes einen Optimizer-State: grob 16 Bytes pro Parameter, also etwa 128 GB. Das passt nicht."
        ],
        "subs": { "gpu": "braucht ~128 GB, hat 24" },
        "metrics": [
          { "label": "Trainierbare Param.", "value": "8 Mrd." },
          { "label": "Speicherbedarf", "value": "≈ 128 GB" }
        ]
      },
      {
        "title": "Das Basismodell einfrieren",
        "text": [
          "Die Erkenntnis hinter <b>LoRA (Low-Rank Adaptation)</b>: Die Änderung, die eine Aufgabe braucht, ist klein im Vergleich zu allem, was das Modell schon weiß. Also lass die Originalgewichte genau so, wie sie sind.",
          "Eingefrorene Gewichte brauchen keine Gradienten und keinen Optimizer-State, und genau dahin ging der meiste Speicher."
        ],
        "subs": { "W": "4.096 × 4.096, eingefroren" },
        "flows": ["x", "W·x"]
      },
      {
        "title": "Die Änderung mit zwei schmalen Matrizen lernen",
        "text": [
          "Füge neben jeder eingefrorenen Schicht zwei kleine Matrizen hinzu: <b>A</b> verdichtet den Input auf 16 Zahlen, <b>B</b> weitet ihn wieder auf. Ihr Produkt B·A ist die gelernte Korrektur, die zum normalen Output addiert wird.",
          "Für diese Schicht sind das 131.000 trainierbare Zahlen statt 16,7 Millionen, unter 1%. Über das ganze Modell etwa 40 Millionen statt 8 Milliarden."
        ],
        "subs": { "sum": "W·x + B·A·x" },
        "metrics": [
          { "label": "Trainierbare Param.", "value": "≈ 40 Mio. (0,5%)" }
        ],
        "flows": ["x", "16", "Δ"]
      },
      {
        "title": "LoRA allein ist immer noch knapp",
        "text": [
          "Die eingefrorene Basis muss trotzdem im GPU-Speicher liegen. In 16-Bit-Präzision belegen 8 Milliarden Gewichte 16 GB, und die <b>Aktivierungen</b> für lange Verträge kommen noch obendrauf.",
          "Es läuft bei etwa 22 GB, mit kurzen Batches und ohne Platz für längere Dokumente. Machbar, aber nur einen langen Vertrag von einem Out-of-Memory-Absturz entfernt."
        ],
        "subs": { "gpu": "≈ 22 von 24 GB belegt" },
        "metrics": [
          { "label": "Basisgewichte", "value": "16 GB" },
          { "label": "Gesamt", "value": "≈ 22 GB" }
        ]
      },
      {
        "title": "QLoRA: die Basis in 4 Bit speichern",
        "text": [
          "<b>QLoRA</b> hält die eingefrorene Basis in 4-Bit-Form, etwa 5 GB, und entpackt jede Schicht nur während der Berechnung auf 16 Bit. Die Adapter trainieren weiter in 16 Bit, also bleibt die Qualität nah an normalem LoRA.",
          "Jetzt braucht das Training etwa 10 GB und lässt Platz für Verträge mit 8k Tokens. Das ganze Fine-Tuning läuft über Nacht auf der eigenen GPU der Kanzlei."
        ],
        "subs": {
          "W": "4 Bit, eingefroren (≈ 5 GB)",
          "gpu": "≈ 10 von 24 GB belegt"
        },
        "metrics": [
          { "label": "Basisgewichte", "value": "≈ 5 GB" },
          { "label": "Gesamt", "value": "≈ 10 GB" }
        ],
        "flows": ["Train"]
      },
      {
        "title": "Adapter sind kleine, austauschbare Dateien",
        "text": [
          "Das Ergebnis des Trainings sind nur A und B für jede Schicht: eine 80-MB-Datei. Die Kanzlei trainiert eine für NDAs, eine für Mietverträge, eine für M&A und bedient alle mit einer einzigen Kopie des Basismodells.",
          "<b>Prefix Tuning</b> ist ein leichterer Verwandter: Es trainiert ein paar virtuelle Tokens vor dem Input. Noch billiger, bei schweren Aufgaben aber meist ungenauer als LoRA."
        ],
        "takeaway": "LoRA trainiert ein winziges Add-on; QLoRA schrumpft die eingefrorene Basis, damit alles auf eine GPU passt.",
        "flows": ["Miete", "Δ"]
      }
    ],
    "quiz": [
      {
        "q": "Warum braucht LoRA so viel weniger GPU-Speicher als ein vollständiges Fine-Tuning?",
        "options": [
          "Es speichert alle Gewichte in 4 Bit, was den Speicher viertelt",
          "Die Basisgewichte sind eingefroren, also brauchen nur die kleinen Adapter Gradienten und Optimizer-State",
          "Es trainiert mit weniger, kürzeren Beispielen, also bleiben die Aktivierungen klein",
          "Es verschiebt den Optimizer-State während des Trainings in den CPU-Speicher"
        ],
        "why": "Der meiste Speicher bei vollständigem Fine-Tuning geht für Gradienten und Optimizer-State jedes Gewichts drauf. LoRA hält diese nur für die winzigen Matrizen A und B."
      },
      {
        "q": "Was ändert das Q in QLoRA?",
        "options": [
          "Die Adapter werden in 4 Bit trainiert",
          "Das eingefrorene Basismodell wird in 4 Bit gespeichert, während die Adapter in höherer Präzision trainieren",
          "Gradienten werden in 4 Bit gespeichert, um Optimizer-Speicher zu sparen",
          "Der Rang der Adapter wird geviertelt"
        ],
        "why": "Die eingefrorene Basis zu quantisieren spart den meisten Speicher; die trainierbaren Adapter bleiben in höherer Präzision, um die Qualität zu halten."
      }
    ]
  },
  "distill-and-align": {
    "title": "Distillation, RLHF und DPO in einem Bild",
    "summary": "Lass ein kleines Modell ein großes kopieren und tune es dann auf das, was Menschen tatsächlich bevorzugen.",
    "nodes": {
      "prompts": { "label": "Echte Kundenmails", "sub": "50.000 aus dem letzten Quartal" },
      "teacher": { "label": "Teacher-Modell", "sub": "groß, ~0,02 $ pro Antwort" },
      "set": { "label": "Antworten des Teachers", "sub": "50.000 Beispielantworten" },
      "student": { "label": "Student", "sub": "8B, ~0,001 $ pro Antwort" },
      "agents": { "label": "Support-MA", "sub": "wählen die bessere Antwort" },
      "pairs": { "label": "Präferenzpaare", "sub": "5.000 gewählt vs. abgelehnt" },
      "rm": { "label": "Reward-Modell", "sub": "bewertet jede Antwort" }
    },
    "edges": {
      "p-t": "fragen",
      "t-s": "aufzeichnen",
      "s-st": "imitieren",
      "a-p": "labeln",
      "p-rm": "trainieren",
      "rm-st": "Reward (RL)",
      "p-st": "DPO: direkt"
    },
    "groups": {
      "g-dist": "Distillation · den Teacher kopieren",
      "g-pref": "Präferenz-Tuning · lernen, was Menschen bevorzugen"
    },
    "steps": [
      {
        "title": "Das große Modell funktioniert, kostet aber zu viel",
        "text": [
          "Ein Onlinehändler entwirft Antworten auf Kundenmails mit einem großen Frontier-Modell. Die Qualität ist super. Aber bei 2 Millionen Mails im Monat liegt die Rechnung bei etwa 40.000 $, und jede Antwort dauert 2,5 Sekunden.",
          "Die Aufgabe ist eng: Bestellungen, Retouren, Lieferung. Ein kleines Modell könnte das schaffen, wenn es vom großen lernt."
        ],
        "metrics": [
          { "label": "Monatskosten", "value": "40.000 $" },
          { "label": "Latenz", "value": "2,5 s" }
        ],
        "flows": ["Mail"]
      },
      {
        "title": "Der Teacher schreibt das Lehrbuch",
        "text": [
          "Schick 50.000 echte Mails durch den großen <b>Teacher</b> und speichere jede Antwort. Wenn die API Token-Wahrscheinlichkeiten liefert, behalte sie auch: Sie zeigen, wie sicher sich der Teacher bei jeder Alternative war, und das lehrt mehr als der finale Text allein."
        ],
        "metrics": [
          { "label": "Einmalige Labelkosten", "value": "≈ 1.000 $" }
        ],
        "flows": ["Mail", "Antw."]
      },
      {
        "title": "Der Student lernt zu imitieren",
        "text": [
          "Fine-tune ein offenes 8B-Modell (den <b>Student</b>) auf diese Antworten, mit LoRA aus der vorigen Lektion. Das ist Knowledge Distillation: Der Student kopiert das Verhalten des Teachers bei <em>dieser</em> Aufgabe, nicht sein Allgemeinwissen.",
          "Bei 500 zurückgehaltenen Mails erreicht der Student 94% der Qualität des Teachers zu einem Zwanzigstel der Kosten."
        ],
        "metrics": [
          { "label": "Qualität vs. Teacher", "value": "94%" },
          { "label": "Monatskosten", "value": "≈ 2.000 $" }
        ],
        "flows": ["lernen"]
      },
      {
        "title": "Imitiert ist nicht dasselbe wie bevorzugt",
        "text": [
          "Die Mitarbeiter, die die Entwürfe versenden, bearbeiten sie immer noch: zu viele Entschuldigungen, zu lang, bietet zu früh Erstattungen an. Der Teacher hatte diese Angewohnheiten auch, also hat der Student sie kopiert.",
          "<b>Sammle Präferenzen</b>: Zeig den Mitarbeitern zwei Entwürfe zur selben Mail und frag, welcher besser ist. 5.000 solcher Paare aus <em>gewählt vs. abgelehnt</em> erfassen ihren Geschmack."
        ],
        "metrics": [
          { "label": "Entwürfe bearbeitet", "value": "41%" }
        ],
        "flows": ["A > B"]
      },
      {
        "title": "RLHF: ein Reward-Modell als Richter",
        "text": [
          "Klassisches <b>RLHF</b> trainiert auf den Paaren ein separates Reward-Modell, das jede Antwort bewerten kann. Dann schiebt Reinforcement Learning den Student dazu, Antworten zu erzeugen, die das Reward-Modell hoch bewertet.",
          "Das funktioniert und hat die heutigen Chat-Modelle geprägt, ist aber schwergewichtig: mehrere Modelle gleichzeitig im Speicher, und das Training kann dahin abdriften, den Reward auszutricksen."
        ],
        "flows": ["Paare", "Score"]
      },
      {
        "title": "DPO: direkt aus den Paaren lernen",
        "text": [
          "<b>DPO</b> (Direct Preference Optimization) lässt das Reward-Modell weg. Es trainiert den Student direkt darauf, gewählte Antworten wahrscheinlicher und abgelehnte unwahrscheinlicher zu machen, im Vergleich mit einer eingefrorenen Kopie seiner selbst, damit er nicht zu weit abdriftet.",
          "Eine normale Trainingsschleife, eine GPU, kein RL. Für ein Kundenprojekt ist das meist die praktische Wahl."
        ],
        "flows": ["gewählt ↑ abgel. ↓"]
      },
      {
        "title": "Kopieren für die Kosten, alignen für den Geschmack",
        "text": [
          "Nach DPO bearbeiten die Mitarbeiter 12% der Entwürfe statt 41%, und das System kostet ein Zwanzigstel von vorher. Behalte den Teacher: Er ist nützlich, um neue Daten zu labeln und als Eval-Judge."
        ],
        "takeaway": "Distillation kopiert, was ein großes Modell kann; RLHF und DPO lenken es zu dem, was Menschen bevorzugen.",
        "metrics": [
          { "label": "Entwürfe bearbeitet", "value": "41% → 12%" },
          { "label": "Monatskosten", "value": "40k $ → 2k $" },
          { "label": "Latenz", "value": "0,6 s" }
        ],
        "flows": ["Können", "Stil"]
      }
    ],
    "quiz": [
      {
        "q": "Was ist der wichtigste praktische Vorteil von DPO gegenüber klassischem RLHF?",
        "options": [
          "Es braucht keine menschlichen Präferenzdaten",
          "Es lässt das separate Reward-Modell und die RL-Schleife weg und trainiert direkt auf Paaren aus gewählt vs. abgelehnt",
          "Es trainiert mit weniger Präferenzpaaren ein besseres Reward-Modell",
          "Es lässt das Modell während des Trainings online neue Antworten erkunden"
        ],
        "why": "DPO nutzt weiterhin Präferenzpaare, macht daraus aber ein einfaches Trainingsziel, also gibt es kein Reward-Modell und kein Reinforcement Learning zu verwalten."
      },
      {
        "q": "Der destillierte Student hat die Angewohnheit des Teachers kopiert, sich zu oft zu entschuldigen. Warum?",
        "options": [
          "Der Student ist zu klein, um zu lernen",
          "Distillation imitiert die Outputs des Teachers, inklusive seiner Schwächen",
          "LoRA-Adapter sind zu klein, um den Stil des Basismodells zu verlernen",
          "Die 50.000 Mails waren meist Beschwerden, die Entschuldigungen brauchten"
        ],
        "why": "Ein Student lernt aus den Antworten des Teachers. Um über die Angewohnheiten des Teachers hinauszukommen, brauchst du ein anderes Signal, zum Beispiel menschliche Präferenzen."
      }
    ]
  }
});
