// Nederlands: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Bouw de evalset voordat je iets verandert",
    "summary": "Maak van \"maak de bot beter\" een vaste testset, een baselinescore en een gemeten verbetering waarvoor de klant tekent.",
    "nodes": {
      "tickets": {
        "label": "Echte tickets",
        "sub": "3 maanden, 48.000",
        "tag": "klantdata"
      },
      "golden": {
        "label": "Evalset",
        "sub": "150 vragen + verwachte antwoorden"
      },
      "lead": {
        "label": "Supportlead",
        "sub": "schrijft verwachte antwoorden"
      },
      "v1": {
        "label": "Bot v1",
        "sub": "wat er nu draait"
      },
      "scorer": {
        "label": "Scorer",
        "sub": "kernfeiten, geen fout beleid, noemt bron"
      },
      "v2": {
        "label": "Bot v2",
        "sub": "+ reranker, nieuwe prompt"
      },
      "board": {
        "label": "Scorebord",
        "sub": "v1: 62%"
      }
    },
    "edges": {
      "t-g": "150 trekken",
      "l-g": "verwachte antwoorden",
      "g-v1": "vragen",
      "v1-s": "antwoorden",
      "g-v2": "zelfde 150",
      "v2-s": "antwoorden",
      "s-b": "scores"
    },
    "steps": [
      {
        "title": "\"Maak het beter\" is geen doel",
        "text": [
          "De supportbot van een telecombedrijf is live, en de klant zegt dat hij \"vaak verkeerd aanvoelt\". Je zou prompts kunnen gaan tweaken, maar dan kan niemand zeggen of een wijziging hielp of schaadde.",
          "Het eerste wat een FDE bouwt, is geen feature. Het is een manier om te meten."
        ],
        "takeaway": "Geen baseline, geen bewijs. Meet voordat je iets verandert."
      },
      {
        "title": "Trek echte vragen, label de juiste antwoorden",
        "text": [
          "Haal 150 vragen uit echte tickets, in dezelfde mix als in productie: 40% facturatie, 35% abonnementen, 25% storingen, waaronder 20 bekende lastige gevallen.",
          "De supportlead van de klant schrijft op wat een correct antwoord moet bevatten. Hun namen op de <b>antwoordsleutel</b> maken het eindgetal geloofwaardig voor de klant."
        ],
        "metrics": [
          {
            "label": "Facturatie",
            "value": "60"
          },
          {
            "label": "Abonnementen",
            "value": "52"
          },
          {
            "label": "Storingen",
            "value": "38"
          }
        ],
        "flows": [
          "V",
          "A"
        ]
      },
      {
        "title": "Leg zwart op wit vast wat \"correct\" betekent",
        "text": [
          "De scorer controleert elk antwoord tegen de sleutel: staan de vereiste feiten erin, noemt het een fout beleid, verwijst het naar een bron?",
          "Simpele checks (noemt het antwoord de juiste abonnementsprijs?) draaien als code. Vagere checks gebruiken een <b>rubric</b>, die de volgende les met een LLM-judge beoordeelt."
        ]
      },
      {
        "title": "Draai de bot van nu: de baseline",
        "text": [
          "Draai de huidige bot op alle 150 vragen en scoor hem. Hij heeft er 93 goed: <b>62%</b>. Storingsvragen scoren het slechtst met 39%, omdat de storingsstatus elk uur verandert en de bot alleen een wekelijkse export ziet.",
          "Nu heb je een getal waarvan de klant erkent dat het klopt, en weet je waar je op moet mikken."
        ],
        "metrics": [
          {
            "label": "Totaal",
            "value": "62%"
          },
          {
            "label": "Storingen",
            "value": "39%"
          }
        ],
        "flows": [
          "150",
          "antw",
          "62%"
        ]
      },
      {
        "title": "Verander dingen, draai dezelfde set opnieuw",
        "text": [
          "v2 voegt een live tool voor storingsstatus en een reranker toe. Draai hem op <b>dezelfde</b> 150 vragen met dezelfde scorer: 81% totaal, storingen omhoog naar 79%.",
          "Kijk per categorie, niet alleen naar het totaal. Abonnementen zakten van 73% naar 71%: de nieuwe prompt maakte antwoorden korter en liet contractvoorwaarden weg. Dat vang je nu, niet na de lancering."
        ],
        "subs": {
          "board": "v1: 62% → v2: 81%"
        },
        "metrics": [
          {
            "label": "Totaal",
            "value": "81%"
          },
          {
            "label": "Storingen",
            "value": "79%"
          },
          {
            "label": "Abonnementen",
            "value": "73→71%"
          }
        ],
        "flows": [
          "150",
          "antw",
          "81%"
        ]
      },
      {
        "title": "Spreek de lat vooraf af, en blijf hem draaien",
        "text": [
          "Vóór dit alles spraken jij en de klant een <b>go-live-lat</b> af: minstens 80% totaal en geen categorie onder 75%. v3 repareert de abonnementsprompt en haalt de lat met 84%.",
          "Daarna draait de evalset bij elke wijziging, net als unit tests. Elke nieuwe fout in productie wordt een nieuwe testcase, dus de set groeit mee met het product."
        ],
        "takeaway": "Een vaste evalset maakt van meningen getallen waarvoor de klant kan tekenen.",
        "subs": {
          "board": "v3: 84%, alle ≥ 75%",
          "golden": "150 → 190 cases, draait in CI"
        },
        "metrics": [
          {
            "label": "Go-live-lat",
            "value": "80% / 75%"
          },
          {
            "label": "v3",
            "value": "84%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "v2 scoort 81% vs. v1 met 62%, maar op een andere set van 150 vragen. Wat kun je concluderen?",
        "options": [
          "v2 is duidelijk beter",
          "Heel weinig, want de scores zijn niet vergelijkbaar",
          "v1 is beter, want zijn set was moeilijker",
          "v2 is alleen beter als beide sets 150 vragen hebben"
        ],
        "why": "Een voor/na-vergelijking betekent alleen iets als beide versies op dezelfde vragen met dezelfde scorer draaien."
      },
      {
        "q": "Wie moet de verwachte antwoorden in de evalset schrijven?",
        "options": [
          "Het LLM, op basis van de supportdocumenten",
          "De FDE alleen, want die bouwde het systeem",
          "Een domeinexpert aan de kant van de klant",
          "Een extern labelbureau, betaald per antwoord"
        ],
        "why": "De eigen experts van de klant weten wat \"correct\" betekent voor hun bedrijf, en hun akkoord maakt de scores geloofwaardig."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge en RAG in twee helften beoordelen",
    "summary": "Scoor retrieval en generatie apart, en gebruik een gekalibreerde LLM-judge zodat je honderden antwoorden per run kunt beoordelen.",
    "nodes": {
      "q": {
        "label": "Testvraag",
        "sub": "1 van 300"
      },
      "retr": {
        "label": "Retriever",
        "sub": "top 5 chunks"
      },
      "gen": {
        "label": "Generator-LLM",
        "sub": "schrijft het antwoord"
      },
      "ans": {
        "label": "Antwoord",
        "sub": "\"Opzegtermijn is 30 dagen\""
      },
      "rcheck": {
        "label": "Retrievalcheck",
        "sub": "zit de juiste clausule in de top 5?"
      },
      "judge": {
        "label": "Judge-LLM",
        "sub": "getrouw? relevant?",
        "tag": "judge"
      },
      "human": {
        "label": "Labels juristen",
        "sub": "50 antwoorden met de hand beoordeeld"
      },
      "card": {
        "label": "Scorekaart",
        "sub": "retrieval vs. generatie"
      }
    },
    "edges": {
      "q-r": "query",
      "r-g": "5 chunks",
      "g-a": "tekst",
      "r-rc": "chunk-id's",
      "a-j": "antwoord",
      "r-j": "chunks",
      "h-j": "kalibreren",
      "rc-c": "recall@5",
      "j-c": "faithfulness"
    },
    "steps": [
      {
        "title": "300 vragen, niemand heeft tijd om ze te beoordelen",
        "text": [
          "De contractassistent van een advocatenkantoor beantwoordt vragen uit 40.000 contracten. De evalset heeft 300 vragen, en één run met de hand beoordelen kost twee juristendagen.",
          "Je wilt hem na elke wijziging opnieuw draaien. Daarvoor is automatische beoordeling nodig die je kunt vertrouwen."
        ],
        "metrics": [
          {
            "label": "Handmatig beoordelen",
            "value": "2 dagen / run"
          }
        ],
        "flows": [
          "V",
          "ctx",
          "A"
        ]
      },
      {
        "title": "Een fout antwoord heeft twee mogelijke oorzaken",
        "text": [
          "Het antwoord zegt dat de opzegtermijn 30 dagen is; het contract zegt 60. Ofwel vond de retriever de opzegclausule nooit, ofwel wel en las de generator hem verkeerd.",
          "Die vragen om verschillende oplossingen, dus één \"accuracy\"-getal is niet genoeg. Beoordeel de twee helften apart."
        ],
        "callout": "Contract §12.3 zegt 60 dagen"
      },
      {
        "title": "Retrieval: vergelijk id's, geen LLM nodig",
        "text": [
          "Bij elke testvraag hebben de juristen gemarkeerd welke clausule het antwoord bevat. De check is simpel: stond het id van die clausule in de top 5 resultaten? Dat percentage is <b>recall@5</b>.",
          "Het is goedkoop, exact en snel. Hier is het maar 71%: bij 87 van de 300 vragen zag de generator de juiste tekst nooit."
        ],
        "subs": {
          "rcheck": "recall@5 = 71%"
        },
        "flows": [
          "id's"
        ]
      },
      {
        "title": "Generatie: laat een tweede LLM het beoordelen",
        "text": [
          "Een judge-LLM krijgt de vraag, de opgehaalde chunks en het antwoord, plus een strikte rubric: wordt elke bewering ondersteund door de chunks (<b>faithfulness</b>)? Beantwoordt het wat er gevraagd werd (<b>relevance</b>)?",
          "Vraag om een korte onderbouwing vóór het oordeel geslaagd/gezakt, en gebruik een ander model dan de generator, zodat het zijn eigen stijl niet voortrekt."
        ],
        "metrics": [
          {
            "label": "Kosten judge",
            "value": "$1,80 / run"
          },
          {
            "label": "Tijd",
            "value": "4 min"
          }
        ],
        "flows": [
          "A",
          "ctx"
        ]
      },
      {
        "title": "Vertrouw de judge pas nadat je hem hebt gecontroleerd",
        "text": [
          "Juristen beoordelen 50 antwoorden met de hand, en jij vergelijkt. De eerste rubric was het in 78% van de gevallen eens: de judge hield van lange, zelfverzekerde antwoorden. Een strakkere rubric met voorbeelden haalde 92%.",
          "Herhaal de <b>steekproef</b> om de paar weken. Een judge is ook een model en kan verschuiven als je zijn prompt of versie verandert."
        ],
        "subs": {
          "judge": "eens met juristen: 92%"
        },
        "metrics": [
          {
            "label": "Overeenstemming v1",
            "value": "78%"
          },
          {
            "label": "Overeenstemming v2",
            "value": "92%"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "De scorekaart vertelt je waar je moet werken",
        "text": [
          "Zet beide helften naast elkaar. Als de juiste clausule was opgehaald, waren antwoorden in 94% van de gevallen getrouw. De meeste fouten komen uit retrieval.",
          "Dus de volgende sprint gaat naar chunking en reranking, niet naar een grotere generator. Dat is het gesprek dat je met de klant voert, onderbouwd met getallen."
        ],
        "takeaway": "Beoordeel retrieval en generatie apart, en kalibreer de judge tegen mensen.",
        "subs": {
          "card": "eerst retrieval fixen"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "71%"
          },
          {
            "label": "Faithfulness",
            "value": "94%"
          }
        ],
        "flows": [
          "71%",
          "94%"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Recall@5 is 71% en faithfulness is 94%. Welke wijziging verhoogt de end-to-end accuracy het waarschijnlijkst?",
        "options": [
          "Een groter generatormodel inzetten",
          "Chunking verbeteren en een reranker toevoegen",
          "De rubric van de judge strenger maken",
          "De temperature van de generator verhogen"
        ],
        "why": "De generator is al getrouw als hij de juiste tekst krijgt. Het knelpunt is dat de juiste tekst hem vaak nooit bereikt."
      },
      {
        "q": "Waarom vergelijk je de judge-LLM met menselijke labels voordat je erop vertrouwt?",
        "options": [
          "Om te bewijzen dat de judge nooit fout zit, zodat advocaten kunnen stoppen met beoordelen",
          "Om te meten of zijn oordelen overeenkomen met experts, en de rubric te repareren als dat niet zo is",
          "Omdat een judge eerst gefinetuned moet worden op labels van advocaten voordat hij beoordeelt",
          "Om de generator te trainen op de labels van advocaten, zodat er geen judge meer nodig is"
        ],
        "why": "Een niet-gekalibreerde judge kan zelfverzekerd bevooroordeeld zijn (bijvoorbeeld richting lange antwoorden). Overeenstemming met experts is wat hem vertrouwen oplevert."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "In een live agent kijken: traces, spans en drift",
    "summary": "Gebruik een trace om te vinden waar één traag, fout antwoord misging, en let daarna op input en regels die in de loop van de tijd verschuiven.",
    "nodes": {
      "user": {
        "label": "Kaarthouder",
        "sub": "\"Betwist een afschrijving van $640\""
      },
      "root": {
        "label": "agent.run",
        "sub": "6,9 s · 9,4k tokens · $0,04",
        "tag": "root span"
      },
      "plan": {
        "label": "llm.plan",
        "sub": "0,9 s",
        "tag": "span"
      },
      "tool": {
        "label": "tool.get_transactions",
        "sub": "4,2 s",
        "tag": "span"
      },
      "answer": {
        "label": "llm.answer",
        "sub": "1,6 s",
        "tag": "span"
      },
      "inputs": {
        "label": "Live vragen",
        "sub": "onderwerpmix per week"
      },
      "monitor": {
        "label": "Driftmonitor",
        "sub": "vergelijkt met launchweek"
      },
      "oncall": {
        "label": "FDE van dienst",
        "sub": "krijgt de alert"
      },
      "evals": {
        "label": "Evalset",
        "sub": "220 cases"
      }
    },
    "edges": {
      "i-m": "onderwerpen",
      "m-o": "alert",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · één request",
      "weeks": "Productie · over weken"
    },
    "steps": [
      {
        "title": "\"Hij was gisteren traag en fout\"",
        "text": [
          "De betwistingsagent van een bank draait een maand live. Een filiaalmanager meldt dat een klant zeven seconden wachtte en toen een fout antwoord kreeg.",
          "Als je alleen het eindantwoord logde, kun je alleen gissen. <b>Observability</b> betekent vastleggen wat er binnen elk request gebeurde."
        ],
        "takeaway": "Je kunt niet repareren waar je niet in kunt kijken."
      },
      {
        "title": "Een trace is één request; spans zijn de stappen",
        "text": [
          "Elk request levert een <b>trace</b> op. Elke stap daarin (een modelcall, een tool call, een retrieval) is een <b>span</b> met een starttijd, een duur en attributen zoals modelnaam, tokens en kosten.",
          "Spans zijn genest: de root span dekt de hele run, en child spans tonen de volgorde en lengte van elke stap, als een tijdlijn."
        ],
        "metrics": [
          {
            "label": "Totaal",
            "value": "6,9 s"
          },
          {
            "label": "Kosten",
            "value": "$0,04"
          }
        ],
        "flows": [
          "req",
          null,
          null
        ]
      },
      {
        "title": "Waar ging de tijd heen?",
        "text": [
          "Eén span neemt 4,2 van de 6,9 seconden: de call naar de transactie-API van het kernbanksysteem. De modelcalls zijn prima.",
          "Dus de oplossing is geen sneller model. Je vraagt het API-team van de bank om een geïndexeerde query en cachet de laatste 90 dagen per kaart voor de sessie."
        ],
        "metrics": [
          {
            "label": "Aandeel tool",
            "value": "61%"
          },
          {
            "label": "Aandeel LLM",
            "value": "36%"
          }
        ]
      },
      {
        "title": "Waarom was het fout?",
        "text": [
          "Open de span <code>llm.answer</code> en lees de input. De tool gaf alleen de transacties van de laatste 30 dagen terug, en de betwiste afschrijving was 45 dagen oud. Het model zei \"zo'n afschrijving niet gevonden\".",
          "Het model gedroeg zich verstandig op slechte input. De trace wijst direct naar het standaard datumbereik van de tool."
        ],
        "flows": [
          "30 dagen"
        ],
        "callout": "input: 112 transacties, geen ouder dan 30 dagen"
      },
      {
        "title": "Data drift: de vragen veranderen",
        "text": [
          "Traces tellen ook op tot trends. Een driftmonitor volgt de onderwerpmix van live vragen ten opzichte van de launchweek.",
          "Nadat de bank een \"Flex Pay\"-kaart lanceerde, gingen Flex Pay-vragen van 3% naar 22% van het verkeer. De agent is er nooit op getest. Dat is <b>data drift</b>: de input is weggeschoven van wat je evalueerde."
        ],
        "subs": {
          "monitor": "Flex Pay: 3% → 22%"
        },
        "flows": [
          "mix"
        ]
      },
      {
        "title": "Concept drift: het juiste antwoord verandert",
        "text": [
          "Dan verlengt de bank de betwistingstermijn van 60 naar 120 dagen. De vragen zien er hetzelfde uit, maar het correcte antwoord is nu anders. Dat is <b>concept drift</b>, en oude evalcases worden fout.",
          "Beide soorten drift sturen een alert naar de FDE van dienst, die de documenten bijwerkt en 40 nieuwe cases aan de evalset toevoegt."
        ],
        "takeaway": "Traces verklaren losse fouten; driftmonitoring vangt langzame verandering over alle requests heen.",
        "subs": {
          "evals": "260 cases, nieuwe 120-dagenregel"
        },
        "flows": [
          "!",
          "+40"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een trace toont 4,2 s in een toolspan en 1,6 s in de laatste LLM-span. Wat optimaliseer je eerst?",
        "options": [
          "Overstappen op een kleiner LLM",
          "De trage tool call",
          "De system prompt inkorten",
          "De LLM-antwoorden cachen"
        ],
        "why": "De toolspan is het grootste deel van de latency. Het model versnellen zou hoogstens een fractie van de 1,6 s besparen."
      },
      {
        "q": "De betwistingstermijn is van 60 naar 120 dagen gegaan, en de oude antwoorden zijn nu fout. Wat voor drift is dit?",
        "options": [
          "Data drift",
          "Concept drift",
          "Latency drift",
          "Geen drift, een bug in het model"
        ],
        "why": "De input ziet er hetzelfde uit, maar de correcte output is veranderd. Dat is concept drift."
      }
    ]
  }
});
