// Nederlands: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Basiskennis",
      "phase": "Verkennen",
      "intro": [
        "Voordat we de details ingaan, moeten we de zes woorden kennen die in elk gesprek over AI Engineering opduiken:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agent",
        "• Fine-tuning",
        "• Kwantisatie",
        "Leer alle zes in één video: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Als FDE komen deze zes woorden al in onze allereerste klantmeeting voorbij. Klanten vragen: \"Moeten we RAG of fine-tuning gebruiken?\", \"Kan een agent dit voor ons doen?\", \"Kunnen we het model op onze eigen servers draaien?\". Nu kennen we het grote plaatje. In de volgende stappen leren we elk ervan grondig, één concept tegelijk, zodat we deze vragen met vertrouwen kunnen beantwoorden."
      ]
    },
    "step-1": {
      "title": "Basis van AI en Machine Learning",
      "phase": "De gereedschapskist leren",
      "intro": [
        "In deze stap leren we de basis van Machine Learning die elke FDE moet kennen om met datateams te praten, klantdata te begrijpen en te meten of een model goed of slecht is. We houden het praktisch en gericht."
      ]
    },
    "step-2": {
      "title": "Hoe LLM's werken",
      "phase": "De gereedschapskist leren",
      "intro": [
        "In deze stap leren we hoe een LLM van binnen werkt, hoe het tekst genereert en waar het faalt. Een FDE moet een klant kunnen uitleggen waarom het model hallucineerde, waarom het iets vergat in een lang document en waarom antwoorden tijd kosten."
      ]
    },
    "step-3": {
      "title": "Het juiste model kiezen voor de klant",
      "phase": "De gereedschapskist leren",
      "intro": [
        "In deze stap leren we dat er niet één beste model bestaat. De juiste keuze hangt af van de taak van de klant, het budget, de latency-eisen en waar hun data naartoe mag. We leren de soorten modellen kennen en hoe we ertussen kiezen."
      ]
    },
    "step-4": {
      "title": "Prompt engineering en context engineering",
      "phase": "Prototypen",
      "intro": [
        "In deze stap leren we de snelste en goedkoopste manier om de resultaten voor een klant te verbeteren: het model betere instructies en betere context geven. In de meeste FDE-trajecten komt hier de eerste grote winst vandaan."
      ]
    },
    "step-5": {
      "title": "RAG op klantdata",
      "phase": "Prototypen",
      "intro": [
        "In deze stap leren we hoe we een LLM vragen laten beantwoorden op basis van de eigen documenten, tickets, wiki's en databases van de klant. RAG is wat een FDE het vaakst bouwt, dus we gaan van de basis van vector search helemaal tot geavanceerde retrieval.",
        "Wil je een snelle introductie tot RAG voordat je begint, bekijk dan: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "AI-agents en tool-integratie",
      "phase": "Prototypen",
      "intro": [
        "In deze stap leren we hoe een LLM van vragen beantwoorden overgaat naar echt werk doen in de systemen van de klant: hun API's aanroepen, hun tools uitlezen en taken van meerdere stappen afronden. We beginnen met één agent en gaan naar systemen waarin veel agents samenwerken."
      ]
    },
    "step-7": {
      "title": "Agentic engineering en snel bouwen met coding agents",
      "phase": "Prototypen",
      "intro": [
        "In deze stap leren we de engineeringpraktijken voor het bouwen van betrouwbare agents, de frameworks die we bij klanten tegenkomen en hoe coding agents werken. Van FDE's wordt verwacht dat ze binnen dagen een werkend prototype opleveren, en coding agents zijn daar een groot deel van."
      ]
    },
    "step-8": {
      "title": "Evaluatie en observability: waarde bewijzen aan de klant",
      "phase": "Waarde bewijzen",
      "intro": [
        "In deze stap leren we hoe we meten of ons systeem echt goed werk levert, en hoe we zien wat het in productie doet. Voor een FDE zijn evals niet optioneel. Ermee bewijzen we waarde, vangen we regressies af en krijgen we de klant zover dat die akkoord geeft om live te gaan."
      ]
    },
    "step-9": {
      "title": "AI-veiligheid, beveiliging en vertrouwen",
      "phase": "Robuust maken",
      "intro": [
        "In deze stap leren we hoe we een AI-systeem veilig houden binnen de omgeving van een klant. Enterprise-klanten vinden dit heel belangrijk: wat het model mag zeggen, wat het mag doen en hoe aanvallers het proberen te breken."
      ]
    },
    "step-10": {
      "title": "Latency en kosten in productie",
      "phase": "Robuust maken",
      "intro": [
        "In deze stap leren we hoe we LLM's sneller en goedkoper laten draaien. Een demo die 10 seconden per antwoord nodig heeft of te veel per gebruiker kost, haalt productie nooit. We leren wat er tijdens inference gebeurt, welke technieken het versnellen en welke serving engines een klant op eigen servers kan draaien."
      ]
    },
    "step-11": {
      "title": "Fine-tuning en modellen aanpassen",
      "phase": "Robuust maken",
      "intro": [
        "In deze stap leren we wat we doen als prompting en RAG niet genoeg zijn: als de klant een specifieke stijl, opmaak of domeingedrag nodig heeft, of een kleiner en goedkoper model wil dat net zo goed is als een groter model. Een FDE moet weten wanneer fine-tuning de juiste keuze is en wanneer niet."
      ]
    },
    "step-12": {
      "title": "AI-systeemontwerp en infrastructuur",
      "phase": "Uitrollen",
      "intro": [
        "In deze stap leren we hoe we een compleet AI-systeem van begin tot eind ontwerpen en waar we het draaien. Een FDE moet met de architecten van de klant aan tafel kunnen zitten, het volledige systeem op een whiteboard tekenen en adviseren waar het moet draaien: in de cloud, op hun eigen GPU's of op het apparaat.",
        "Leer AI-systeemontwerp stap voor stap: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Klantcase: realtime voice-AI-agent",
      "phase": "Een echte case opleveren",
      "intro": [
        "In deze stap zien we alles samenkomen in een van de meest gevraagde klantimplementaties: een realtime voice-AI-agent voor klantenservice, sales of afspraakplanning. Het raakt modellen, agents, tools, latency, streaming en systeemontwerp tegelijk, en is daarmee het perfecte end-to-end FDE-project."
      ]
    },
    "step-14": {
      "title": "Voorbereiden op sollicitaties als Forward Deployed Engineer",
      "phase": "De baan krijgen",
      "intro": [
        "Nu we alles hebben geleerd, van de basis van AI tot het opleveren van een productiesysteem bij een klant, is het tijd om ons voor te bereiden op de sollicitatiegesprekken.",
        "FDE-sollicitaties testen meestal drie dingen:",
        "• Programmeren met AI-agents: praktische, realistische ontwikkeling waarbij je AI coding agents gebruikt om een feature van begin tot eind te bouwen, te debuggen en op te leveren. Stap 7 behandelt de werkwijze; de twee lessen in deze stap oefenen de andere twee rondes, dus oefen deze op een echte repo.",
        "• AI-systeemontwerp: een RAG-systeem, een agent of een voice agent ontwerpen voor een gegeven klantprobleem, met afwegingen tussen kwaliteit, latency, kosten en beveiliging. Stap 5 tot en met 13 en de gids [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) bereiden ons hierop voor.",
        "• Klantscenario's: je krijgt een vaag bedrijfsprobleem en moet de juiste vragen stellen, succes definiëren, een aanpak kiezen en die eenvoudig uitleggen. Stap 0 en stap 8 bereiden ons hierop voor.",
        "Doe mee aan het programma [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) van Outcome School om dit allemaal te leren."
      ]
    }
  }
});
