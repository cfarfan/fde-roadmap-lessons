// Deutsch: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  steps: {
    "step-0": {
      "title": "Grundwissen",
      "phase": "Entdecken",
      "intro": [
        "Bevor wir in die Details gehen, müssen wir die sechs Begriffe kennen, die in jedem Gespräch über AI Engineering fallen:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agent",
        "• Fine-Tuning",
        "• Quantisierung",
        "Alle sechs in einem Video: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Als FDE begegnen uns diese sechs Begriffe schon im allerersten Kundentermin. Kunden fragen: „Sollen wir RAG oder Fine-Tuning nutzen?“, „Kann ein Agent das für uns erledigen?“, „Können wir das Modell auf unseren eigenen Servern betreiben?“. Jetzt kennen wir das Gesamtbild. In den nächsten Schritten lernen wir jeden Begriff im Detail, ein Konzept nach dem anderen, damit wir diese Fragen sicher beantworten können."
      ]
    },
    "step-1": {
      "title": "Grundlagen von KI und Machine Learning",
      "phase": "Werkzeuge lernen",
      "intro": [
        "In diesem Schritt lernen wir die Machine-Learning-Grundlagen, die jeder FDE kennen muss, um mit Data-Teams zu sprechen, Kundendaten zu verstehen und zu messen, ob ein Modell gut oder schlecht ist. Wir bleiben dabei praktisch und fokussiert."
      ]
    },
    "step-2": {
      "title": "Wie LLMs funktionieren",
      "phase": "Werkzeuge lernen",
      "intro": [
        "In diesem Schritt lernen wir, wie ein LLM von innen funktioniert, wie es Text erzeugt und wo es scheitert. Ein FDE muss einem Kunden erklären können, warum das Modell halluziniert hat, warum es in einem langen Dokument etwas vergessen hat und warum Antworten Zeit brauchen."
      ]
    },
    "step-3": {
      "title": "Das richtige Modell für den Kunden wählen",
      "phase": "Werkzeuge lernen",
      "intro": [
        "In diesem Schritt lernen wir, dass es kein einzelnes bestes Modell gibt. Die richtige Wahl hängt von der Aufgabe des Kunden ab, vom Budget, von den Latenzanforderungen und davon, wohin seine Daten gehen dürfen. Wir lernen die Arten von Modellen kennen und wie man zwischen ihnen wählt."
      ]
    },
    "step-4": {
      "title": "Prompt Engineering und Context Engineering",
      "phase": "Prototyp",
      "intro": [
        "In diesem Schritt lernen wir den schnellsten und günstigsten Weg, die Ergebnisse für einen Kunden zu verbessern: dem Modell bessere Anweisungen und besseren Kontext geben. In den meisten FDE-Projekten kommt genau hier der erste große Erfolg her."
      ]
    },
    "step-5": {
      "title": "RAG auf Kundendaten",
      "phase": "Prototyp",
      "intro": [
        "In diesem Schritt lernen wir, wie ein LLM Fragen aus den eigenen Dokumenten, Tickets, Wikis und Datenbanken des Kunden beantwortet. RAG ist das, was ein FDE am häufigsten baut, deshalb gehen wir von den Grundlagen der Vektorsuche bis zum fortgeschrittenen Retrieval.",
        "Wenn du vorab eine kurze Einführung in RAG möchtest, schau dir an: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "KI-Agenten und Tool-Integration",
      "phase": "Prototyp",
      "intro": [
        "In diesem Schritt lernen wir, wie ein LLM vom Beantworten von Fragen dazu übergeht, tatsächlich Arbeit in den Systemen des Kunden zu erledigen: seine APIs aufrufen, seine Tools auslesen und mehrstufige Aufgaben abschließen. Wir beginnen mit einem einzelnen Agenten und gehen dann zu Systemen über, in denen viele Agenten zusammenarbeiten."
      ]
    },
    "step-7": {
      "title": "Agentic Engineering und schnelles Bauen mit Coding-Agenten",
      "phase": "Prototyp",
      "intro": [
        "In diesem Schritt lernen wir die Engineering-Praktiken für zuverlässige Agenten, die Frameworks, denen wir bei Kunden begegnen, und wie Coding-Agenten funktionieren. Von FDEs wird erwartet, dass sie in wenigen Tagen einen funktionierenden Prototyp liefern, und Coding-Agenten sind ein großer Teil davon, wie das gelingt."
      ]
    },
    "step-8": {
      "title": "Evaluation und Observability: dem Kunden den Nutzen beweisen",
      "phase": "Nutzen beweisen",
      "intro": [
        "In diesem Schritt lernen wir, wie wir messen, ob unser System wirklich gute Arbeit leistet, und wie wir sehen, was es in Produktion tut. Für einen FDE sind Evals nicht optional. Mit ihnen beweisen wir den Nutzen, erkennen Regressionen und bringen den Kunden dazu, dem Go-live zuzustimmen."
      ]
    },
    "step-9": {
      "title": "KI-Sicherheit, Security und Vertrauen",
      "phase": "Absichern",
      "intro": [
        "In diesem Schritt lernen wir, wie wir ein KI-System in der Umgebung eines Kunden sicher halten. Enterprise-Kunden ist das sehr wichtig: was das Modell sagen darf, was es tun darf und wie Angreifer versuchen könnten, es auszuhebeln."
      ]
    },
    "step-10": {
      "title": "Latenz und Kosten in Produktion",
      "phase": "Absichern",
      "intro": [
        "In diesem Schritt lernen wir, wie LLMs schneller und günstiger laufen. Eine Demo, die 10 Sekunden pro Antwort braucht oder pro Nutzer zu viel kostet, kommt nie in Produktion. Wir lernen, was bei der Inferenz passiert, welche Techniken sie beschleunigen und welche Serving-Engines ein Kunde auf eigenen Servern betreiben kann."
      ]
    },
    "step-11": {
      "title": "Fine-Tuning und Anpassen von Modellen",
      "phase": "Absichern",
      "intro": [
        "In diesem Schritt lernen wir, was zu tun ist, wenn Prompting und RAG nicht reichen: wenn der Kunde einen bestimmten Stil, ein Format oder Domänenverhalten braucht oder ein kleineres, günstigeres Modell will, das mit einem größeren mithält. Ein FDE muss wissen, wann Fine-Tuning die richtige Wahl ist und wann nicht."
      ]
    },
    "step-12": {
      "title": "KI-Systemdesign und Infrastruktur",
      "phase": "Deployen",
      "intro": [
        "In diesem Schritt lernen wir, wie man ein komplettes KI-System Ende zu Ende entwirft und wo man es betreibt. Ein FDE muss mit den Architekten des Kunden zusammensitzen, das ganze System am Whiteboard aufzeichnen und beraten können, wo es laufen soll: in der Cloud, auf eigenen GPUs oder auf dem Gerät.",
        "KI-Systemdesign Schritt für Schritt lernen: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Kunden-Use-Case: Echtzeit-Voice-AI-Agent",
      "phase": "Echten Use Case liefern",
      "intro": [
        "In diesem Schritt sehen wir, wie alles in einem der meistgefragten Kunden-Deployments zusammenkommt: ein Echtzeit-Voice-AI-Agent für Kundensupport, Vertrieb oder Terminplanung. Er berührt Modelle, Agenten, Tools, Latenz, Streaming und Systemdesign auf einmal und ist damit das perfekte End-to-End-Projekt für FDEs."
      ]
    },
    "step-14": {
      "title": "Vorbereitung auf Interviews als Forward Deployed Engineer",
      "phase": "Den Job bekommen",
      "intro": [
        "Jetzt, wo wir alles gelernt haben, von den KI-Grundlagen bis zum Ausliefern eines Produktivsystems beim Kunden, ist es Zeit, uns auf die Interviews vorzubereiten.",
        "FDE-Interviews prüfen meist drei Dinge:",
        "• Coding mit KI-Agenten: praktische, realitätsnahe Entwicklung mit KI-Coding-Agenten, um ein Feature Ende zu Ende zu bauen, zu debuggen und auszuliefern. Schritt 7 behandelt den Workflow; die zwei Lektionen dieses Schritts üben die anderen beiden Runden, also übe diese an einem echten Repo.",
        "• KI-Systemdesign: ein RAG-System, einen Agenten oder einen Voice-Agenten für ein gegebenes Kundenproblem entwerfen, mit Abwägungen zu Qualität, Latenz, Kosten und Sicherheit. Die Schritte 5 bis 13 und der Leitfaden [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) bereiten uns darauf vor.",
        "• Kundenszenarien: Ein vages Geschäftsproblem wird vorgegeben, und wir müssen die richtigen Fragen stellen, Erfolg definieren, einen Ansatz wählen und ihn einfach erklären. Schritt 0 und Schritt 8 bereiten uns darauf vor.",
        "Tritt dem Programm [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) der Outcome School bei, um all das zu lernen."
      ]
    }
  }
});
