// Italiano: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Da sapere assolutamente",
      "phase": "Scoprire",
      "intro": [
        "Prima di entrare nei dettagli, dobbiamo conoscere le sei parole che saltano fuori in ogni conversazione di AI Engineering:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agente",
        "• Fine-tuning",
        "• Quantizzazione",
        "Impara tutte e sei in un solo video: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Come FDE, queste sei parole salteranno fuori già al primo incontro con il cliente. I clienti chiederanno: \"Dovremmo usare RAG o il fine-tuning?\", \"Un agente può farlo al posto nostro?\", \"Possiamo far girare il modello sui nostri server?\". Ora abbiamo il quadro generale. Nei prossimi step impareremo ognuno di questi a fondo, un concetto alla volta, così da poter rispondere a queste domande con sicurezza."
      ]
    },
    "step-1": {
      "title": "Fondamenti di AI e Machine Learning",
      "phase": "Impara gli strumenti",
      "intro": [
        "In questo step impareremo le basi di Machine Learning che ogni FDE deve conoscere per parlare con i team dati, capire i dati del cliente e misurare se un modello è buono o no. Resteremo pratici e concentrati."
      ]
    },
    "step-2": {
      "title": "Come funzionano gli LLM",
      "phase": "Impara gli strumenti",
      "intro": [
        "In questo step impareremo come funziona un LLM dall'interno, come genera testo e dove sbaglia. Un FDE deve saper spiegare a un cliente perché il modello ha avuto un'allucinazione, perché ha dimenticato qualcosa in un documento lungo e perché le risposte richiedono tempo."
      ]
    },
    "step-3": {
      "title": "Scegliere il modello giusto per il cliente",
      "phase": "Impara gli strumenti",
      "intro": [
        "In questo step impareremo che non esiste un unico modello migliore. La scelta giusta dipende dal compito del cliente, dal budget, dai requisiti di latenza e da dove i suoi dati possono andare. Impareremo i tipi di modelli e come scegliere tra loro."
      ]
    },
    "step-4": {
      "title": "Prompt Engineering e Context Engineering",
      "phase": "Prototipare",
      "intro": [
        "In questo step impareremo il modo più veloce ed economico per migliorare i risultati per un cliente: dare al modello istruzioni migliori e un contesto migliore. Nella maggior parte degli incarichi da FDE, è qui che arriva la prima grande vittoria."
      ]
    },
    "step-5": {
      "title": "RAG sui dati del cliente",
      "phase": "Prototipare",
      "intro": [
        "In questo step impareremo a far rispondere un LLM a domande partendo dai documenti, ticket, wiki e database del cliente. RAG è la cosa che un FDE costruisce più spesso, quindi andremo dalle basi della ricerca vettoriale fino al retrieval avanzato.",
        "Se vuoi una rapida introduzione a RAG prima di iniziare, guarda: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "Agenti AI e integrazione di tool",
      "phase": "Prototipare",
      "intro": [
        "In questo step impareremo come un LLM passa dal rispondere a domande al lavorare davvero dentro i sistemi del cliente: chiamare le sue API, leggere i suoi strumenti e completare task in più passaggi. Partiremo da un singolo agente per arrivare a sistemi in cui molti agenti lavorano insieme."
      ]
    },
    "step-7": {
      "title": "Agentic Engineering e sviluppo rapido con i coding agent",
      "phase": "Prototipare",
      "intro": [
        "In questo step impareremo le pratiche di ingegneria per costruire agenti affidabili, i framework che incontreremo presso i clienti e come funzionano i coding agent. Da un FDE ci si aspetta un prototipo funzionante in pochi giorni, e i coding agent sono una parte importante di come ci si riesce."
      ]
    },
    "step-8": {
      "title": "Valutazione e osservabilità: dimostrare valore al cliente",
      "phase": "Dimostrare valore",
      "intro": [
        "In questo step impareremo a misurare se il nostro sistema sta davvero facendo un buon lavoro e a vedere cosa fa in produzione. Per un FDE le eval non sono facoltative: sono il modo in cui dimostriamo valore, scoviamo le regressioni e otteniamo dal cliente il via libera per andare live."
      ]
    },
    "step-9": {
      "title": "Sicurezza, safety e fiducia nell'AI",
      "phase": "Consolidare",
      "intro": [
        "In questo step impareremo a mantenere sicuro un sistema AI dentro l'ambiente di un cliente. I clienti enterprise ci tengono moltissimo: cosa può dire il modello, cosa può fare e come gli attaccanti potrebbero provare a romperlo."
      ]
    },
    "step-10": {
      "title": "Latenza e costi in produzione",
      "phase": "Consolidare",
      "intro": [
        "In questo step impareremo a rendere gli LLM più veloci ed economici da eseguire. Una demo che impiega 10 secondi per risposta o costa troppo per utente non arriverà mai in produzione. Vedremo cosa succede durante l'inferenza, le tecniche che la accelerano e i motori di serving che un cliente potrebbe far girare sui propri server."
      ]
    },
    "step-11": {
      "title": "Fine-tuning e personalizzazione dei modelli",
      "phase": "Consolidare",
      "intro": [
        "In questo step impareremo cosa fare quando prompting e RAG non bastano: quando il cliente ha bisogno di uno stile, un formato o un comportamento di dominio specifico, o vuole un modello più piccolo ed economico che eguagli uno più grande. Un FDE deve sapere quando il fine-tuning è la scelta giusta e quando no."
      ]
    },
    "step-12": {
      "title": "System design e infrastruttura AI",
      "phase": "Deploy",
      "intro": [
        "In questo step impareremo a progettare un sistema AI completo dall'inizio alla fine e dove eseguirlo. Un FDE deve sapersi sedere con gli architetti del cliente, disegnare l'intero sistema su una lavagna e consigliare dove farlo girare: nel cloud, sulle loro GPU o sul dispositivo.",
        "Impara l'AI System Design passo dopo passo: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Caso d'uso: agente vocale AI in tempo reale",
      "phase": "Un caso d'uso reale",
      "intro": [
        "In questo step vedremo tutto unirsi in uno dei deployment più richiesti dai clienti: un agente vocale AI in tempo reale per assistenza clienti, vendite o appuntamenti. Tocca modelli, agenti, tool, latenza, streaming e system design tutti insieme, il che lo rende il progetto FDE end-to-end perfetto."
      ]
    },
    "step-14": {
      "title": "Prepararsi ai colloqui da Forward Deployed Engineer",
      "phase": "Ottenere il lavoro",
      "intro": [
        "Ora che abbiamo imparato tutto, dalle basi dell'AI fino a mettere in produzione un sistema presso un cliente, è il momento di prepararsi ai colloqui.",
        "I colloqui da FDE di solito valutano tre cose:",
        "• Programmare con gli agenti AI: sviluppo pratico e reale usando coding agent AI per costruire, fare debug e rilasciare una funzionalità end-to-end. Lo step 7 copre il flusso di lavoro; le due lezioni di questo step allenano gli altri due round, quindi esercitati su questo con un repo reale.",
        "• System design AI: progettare un sistema RAG, un agente o un agente vocale per un dato problema del cliente, con trade-off su qualità, latenza, costo e sicurezza. Gli step da 5 a 13 e la guida [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) ci preparano a questo.",
        "• Scenari con il cliente: viene dato un problema di business vago, e dobbiamo fare le domande giuste, definire il successo, scegliere un approccio e spiegarlo in modo semplice. Lo step 0 e lo step 8 ci preparano a questo.",
        "Unisciti al programma [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) di Outcome School per imparare tutto questo."
      ]
    }
  }
});
