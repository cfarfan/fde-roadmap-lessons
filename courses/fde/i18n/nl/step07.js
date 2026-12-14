// Nederlands: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "chains-and-graphs": {
    "title": "Chains vs graphs: een LLM-app bedraden",
    "summary": "De pipeline van een verzekeraar voor claimmails begint als een vaste chain en wordt dan een graph met een retry-loop, een vertakking en een pauze voor menselijke goedkeuring.",
    "nodes": {
      "email": {
        "label": "Claimmail",
        "sub": "1.200 per dag"
      },
      "tpl": {
        "label": "Prompttemplate",
        "sub": "vult {email} in"
      },
      "llm": {
        "label": "LLM",
        "sub": "leest, extraheert"
      },
      "parser": {
        "label": "Output parser",
        "sub": "tekst → JSON-velden"
      },
      "claims": {
        "label": "Claimsysteem",
        "sub": "nieuwe claim ingediend"
      },
      "retr": {
        "label": "Retriever",
        "sub": "polisclausules"
      },
      "check": {
        "label": "Check",
        "sub": "alle velden aanwezig?"
      },
      "state": {
        "label": "Gedeelde state",
        "sub": "claim_id · bedrag · velden · pogingen"
      },
      "adj": {
        "label": "Schadebehandelaar",
        "sub": "keurt grote claims goed"
      }
    },
    "edges": {
      "e-t": "mail",
      "t-m": "prompt",
      "m-p": "tekst",
      "p-cl": "velden",
      "r-t": "clausules",
      "p-c": "velden",
      "c-m": "opnieuw",
      "c-cl": "≤ €10k",
      "c-a": "> €10k",
      "a-cl": "goedgekeurd"
    },
    "steps": [
      {
        "title": "Een verzekeraar wil claimmails laten sorteren",
        "text": [
          "Een woonverzekeraar krijgt zo'n 1.200 claimmails per dag en wil van elke mail een ingediende claim maken. Het eerste stuk is een <b>prompttemplate</b>: vaste instructies met een plek waar elke mail in komt.",
          "De ingevulde prompt gaat naar het model. Frameworks zoals LangChain geven je dit als kant-en-klaar bouwblok."
        ],
        "metrics": [
          {
            "label": "Mails / dag",
            "value": "≈ 1.200"
          }
        ],
        "flows": [
          "mail",
          "prompt"
        ]
      },
      {
        "title": "Parse het antwoord, geef het door",
        "text": [
          "Het model antwoordt in tekst. Een <b>output parser</b> maakt van die tekst velden waar de volgende stap iets mee kan: type, datum, bedrag. Met die velden wordt de claim ingediend.",
          "Template, model, parser, volgende stap, altijd in die volgorde. Die vaste lijn is een chain: de output van elk stuk is de input van het volgende."
        ],
        "takeaway": "Een chain is een vaste lijn van stappen: output van de een, input van de volgende.",
        "flows": [
          "tekst",
          "JSON"
        ],
        "callout": "{\"type\": \"waterschade\", \"amount\": 4200}"
      },
      {
        "title": "Klik herbruikbare stukken erin",
        "text": [
          "Het model heeft de polis van de klant nodig om de dekking te beoordelen, dus zet je een <b>retriever</b> vóór de template: die vindt de 3 meest relevante polisclausules en voegt ze aan de prompt toe.",
          "Tools en gespreksgeheugen zijn andere kant-en-klare stukken. Je wisselt ze in zonder de lijn te herschrijven."
        ],
        "metrics": [
          {
            "label": "Stappen in chain",
            "value": "5, vast"
          }
        ],
        "flows": [
          "3 clausules",
          "prompt"
        ]
      },
      {
        "title": "\"5% komt kapot terug. Kan hij het opnieuw proberen?\"",
        "text": [
          "Zo'n 5% van de antwoorden mist het bedrag, en een chain kan alleen vooruit. Dus bedraad je hem opnieuw als <b>graph</b>: elke stap is een node, elke overgang een edge, en een edge mag terugwijzen.",
          "Een check-node stuurt een kapot antwoord nu terug naar het model, tot 2 keer opnieuw, tot alle velden er zijn."
        ],
        "takeaway": "Een loop nodig? Een chain kan het niet; een graph wel.",
        "metrics": [
          {
            "label": "Kapotte antwoorden",
            "value": "≈ 5% → 0,3%"
          },
          {
            "label": "Max. pogingen",
            "value": "2"
          }
        ],
        "flows": [
          "geen bedrag",
          "opnieuw",
          "tekst"
        ]
      },
      {
        "title": "Vertakking: grote claims gaan naar een mens",
        "text": [
          "Elke node leest en schrijft één <b>gedeelde state</b>: het claim-ID, het bedrag, de velden, het aantal pogingen. De check leest het bedrag en kiest een edge.",
          "Tot €10.000 wordt de claim meteen ingediend. Daarboven, zo'n 8% van de claims, gaat hij naar een schadebehandelaar."
        ],
        "subs": {
          "state": "claim #4471 · €18.500 · pogingen 1"
        },
        "metrics": [
          {
            "label": "Automatisch",
            "value": "≈ 92%"
          },
          {
            "label": "Naar behandelaar",
            "value": "≈ 8%"
          }
        ],
        "flows": [
          "€4.200",
          "€18.500"
        ]
      },
      {
        "title": "'s Nachts pauzeren, 's ochtends verder",
        "text": [
          "De schadebehandelaar is naar huis. De graph slaat een <b>checkpoint</b> op, een momentopname van de state, en de run stopt gewoon. Geen proces dat de hele nacht wacht.",
          "Om 09:10 keurt ze claim #4471 goed. De run laadt het checkpoint en gaat verder bij de volgende edge: de claim wordt ingediend zonder iets opnieuw te berekenen."
        ],
        "subs": {
          "state": "opgeslagen 17:40 · hervat 09:10"
        },
        "flows": [
          "goedgekeurd"
        ],
        "callout": "Checkpoint: claim #4471, €18.500, wacht sinds 17:40"
      },
      {
        "title": "Chain, graph of 100 regels code?",
        "text": [
          "Rechte lijn, geen retries, geen pauzes: een chain is genoeg. Loops, vertakkingen of menselijke goedkeuring: gebruik een graph.",
          "Een <b>framework</b> geeft je checkpoints, tracing en kant-en-klare stukken, maar voegt een dependency en lagen om te debuggen toe. Voor een flow van deze omvang zijn zo'n 100 regels gewone code met een databaserij als state misschien makkelijker te onderhouden voor het team van de klant."
        ],
        "takeaway": "Kies de vorm die de flow nodig heeft, en kies dan framework of gewone code op basis van wie het onderhoudt.",
        "metrics": [
          {
            "label": "Chain",
            "value": "vaste lijn"
          },
          {
            "label": "Graph",
            "value": "loop · vertakking · pauze"
          }
        ],
        "flows": [
          "loop",
          "hervatten"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De pipeline van een bank vat elk supportticket samen en vertaalt de samenvatting dan naar het Spaans. Geen retries, geen goedkeuringen. Hoe bedraad je het?",
        "options": [
          "Een graph met checkpoints, voor het geval hij moet pauzeren",
          "Een simpele chain, of een paar gewone functieaanroepen",
          "Een autonome agent die zelf de stappen bepaalt",
          "Twee aparte graphs, één per stap"
        ],
        "why": "Een vaste reeks die alleen vooruit gaat, is precies waar een chain voor is. Graph-machinerie loont pas als je loops, vertakkingen of pauzes nodig hebt."
      },
      {
        "q": "De contractreview-flow van een juridisch team moet wachten op de goedkeuring van een advocaat, soms twee dagen, voordat er een redline uitgaat. Wat maakt dat mogelijk zonder een proces te laten draaien?",
        "options": [
          "Een langere timeout op de modelcall",
          "Een groter context window",
          "Een retry-loop op de check-node",
          "Een checkpoint dat de state opslaat zodat de run na goedkeuring kan hervatten"
        ],
        "why": "Een checkpoint slaat de state van de run op bij de pauze. Als de goedkeuring binnenkomt, laadt de run hem opnieuw en gaat verder vanaf de volgende edge."
      }
    ]
  },
  "agent-harness": {
    "title": "De harness: alles rond het model",
    "summary": "Bouw de lus, context, tools, permissies en checks op die van een LLM een betrouwbare agent maken.",
    "nodes": {
      "user": {
        "label": "Ops-analist",
        "sub": "\"Waarom staan 40 orders vast in Memphis?\""
      },
      "loop": {
        "label": "Agent-lus",
        "sub": "jouw code: model aanroepen, handelen, herhalen",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "kiest de volgende actie"
      },
      "ctx": {
        "label": "Contextbouwer",
        "sub": "instructies, toolspecs, historie"
      },
      "perm": {
        "label": "Permissiepoort",
        "sub": "standaard alleen-lezen"
      },
      "tools": {
        "label": "Tools",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Verifier",
        "sub": "klopt het antwoord met de queryrijen?"
      }
    },
    "edges": {
      "u-l": "vraag",
      "l-m": "context",
      "m-l": "actie",
      "c-m": "samengesteld",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "ok",
      "t-l": "resultaat",
      "l-v": "concept",
      "v-l": "fix dit",
      "l-u": "antwoord"
    },
    "steps": [
      {
        "title": "Het model is één blok, niet het product",
        "text": [
          "Een logistieke klant wil een agent die vastgelopen orders verklaart. Een LLM alleen maakt alleen tekst van tekst: het kan de magazijndatabase niet bevragen en zijn eigen werk niet controleren.",
          "De code rond het model heet de <b>harness</b>. In de kern is dat een lus: stuur context naar het model, krijg een actie terug, voer die uit, herhaal. De meeste kwaliteitsproblemen bij agents zijn harnessproblemen."
        ],
        "takeaway": "Agent = model + harness. Je engineert vooral de harness.",
        "flows": [
          "V",
          "ctx",
          "actie"
        ]
      },
      {
        "title": "Context: bepaal wat het model elke beurt ziet",
        "text": [
          "Elke beurt bouwt de harness de prompt opnieuw op: systeeminstructies, toolbeschrijvingen, het gesprek tot nu toe en eerdere toolresultaten.",
          "Lange onderzoeken laten het venster overlopen, dus de contextbouwer kort oude tooloutput in en houdt een korte lopende samenvatting bij. Wat je weglaat, telt even zwaar als wat je erin stopt."
        ],
        "metrics": [
          {
            "label": "Contextbudget",
            "value": "30k tokens"
          },
          {
            "label": "Ruwe tooloutput",
            "value": "85k tokens"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Tools: laat het model handelen en geef resultaten terug",
        "text": [
          "Het model draait geen SQL. Het antwoordt met een gestructureerde tool call zoals <code>sql_query(...)</code>; de harness voert die uit en voegt het resultaat toe aan de volgende prompt.",
          "Dit is de lus die er een agent van maakt. De vraag van de analist kostte 6 beurten: de orders vinden, hun zendingen opzoeken, een blokkade bij de vervoerder zien, de datum bevestigen."
        ],
        "metrics": [
          {
            "label": "Beurten",
            "value": "6"
          }
        ],
        "flows": [
          "call",
          "SQL",
          "rijen"
        ]
      },
      {
        "title": "Permissies: de harness bepaalt wat mag",
        "text": [
          "Elke tool call gaat nu door een permissiepoort. Lezen mag vrij; <code>send_email</code> heeft een klik van een mens nodig; alles wat naar het ordersysteem schrijft, wordt simpelweg niet aangeboden.",
          "Toen het model ooit een <code>UPDATE</code> voorstelde om de orders \"los te trekken\", weigerde de poort. Veiligheid zit in code die jij beheert, niet in een beleefde regel in de prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Geblokkeerd: deze agent heeft geen schrijfrechten"
      },
      {
        "title": "Verificatie: controleer voordat je antwoordt",
        "text": [
          "Voor het antwoorden gaat het concept naar een verifier: kloppen de getallen in het antwoord met de rijen die de queries teruggaven? Zijn alle 40 orders verantwoord?",
          "Het eerste concept zei 38 orders. De verifier stuurde het terug, de agent draaide één query opnieuw en het tweede concept slaagde. Een goedkope check vangt fouten die het model zelf niet opmerkt."
        ],
        "flows": [
          "concept",
          "38≠40"
        ]
      },
      {
        "title": "Stopcondities, dan antwoorden",
        "text": [
          "Een lus heeft ook een uitgang nodig: een eindantwoord dat langs de verifier komt, of een harde limiet (hier 12 beurten of $0,50 per vraag), waarna hij teruggeeft aan een mens.",
          "Als de stappen vooraf bekend zijn (classificeren, dan opzoeken, dan opstellen), laten frameworks zoals LangGraph je de lus als expliciete graaf schrijven, in plaats van het model elke zet te laten kiezen."
        ],
        "takeaway": "Een goede harness regelt context, tools, permissies, checks en wanneer te stoppen.",
        "metrics": [
          {
            "label": "Beurten gebruikt",
            "value": "8 van 12"
          },
          {
            "label": "Kosten",
            "value": "$0,11"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De agent probeert soms orders aan te passen, ook al staat in de prompt \"schrijf nooit naar de database\". Wat is de betrouwbaarste oplossing?",
        "options": [
          "De instructie in hoofdletters herhalen",
          "Schrijftools weghalen of ze blokkeren in de permissiepoort van de harness",
          "Overstappen op een groter model",
          "De temperature naar 0 verlagen"
        ],
        "why": "Prompts zijn suggesties. Een tool die de agent niet kan aanroepen, of een poort in code die hem weigert, is een garantie."
      },
      {
        "q": "Waarom bouwt de harness de context elke beurt opnieuw op en kort hij die in?",
        "options": [
          "Omdat het model tooldefinities na elke call vergeet",
          "Om binnen het contextvenster te blijven en de nuttigste informatie in beeld te houden",
          "Omdat API's alleen de eerste beurt rekenen",
          "Om het antwoord creatiever te maken"
        ],
        "why": "Toolresultaten stapelen snel op. De harness bepaalt wat in beeld blijft, zodat het model heeft wat het nodig heeft zonder dat het venster overloopt."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Een coding agent in een klantrepo",
    "summary": "Kijk hoe een coding agent in een onbekende codebase verkent, plant, bewerkt en test tot een beoordeelde wijziging.",
    "nodes": {
      "fde": {
        "label": "Jij (FDE)",
        "sub": "\"Voeg een endpoint voor retourrecht toe\""
      },
      "agent": {
        "label": "Coding agent",
        "sub": "lus in Claude Code-stijl"
      },
      "repo": {
        "label": "Klantrepo",
        "sub": "180k regels Django"
      },
      "plan": {
        "label": "Plan",
        "sub": "3 bestanden, 1 migratie, 6 tests"
      },
      "edit": {
        "label": "Bestanden bewerken",
        "sub": "gerichte vervangingen"
      },
      "tests": {
        "label": "Testrunner",
        "sub": "pytest, 412 tests"
      },
      "diff": {
        "label": "Diff voor review",
        "sub": "+184 / -12 regels"
      }
    },
    "edges": {
      "f-a": "taak",
      "a-r": "zoeken, lezen",
      "a-p": "stelt voor",
      "p-e": "toepassen",
      "e-t": "draaien",
      "t-e": "fouten",
      "t-d": "alles groen",
      "d-f": "review"
    },
    "steps": [
      {
        "title": "Dag 2 bij een nieuwe klant, onbekende code",
        "text": [
          "Een retailer vraagt om een API die de supportbot vertelt of een order nog geretourneerd kan worden. Hun codebase is 180.000 regels die je nog nooit hebt gezien.",
          "Je geeft de taak aan een coding agent in je terminal. Die heeft dezelfde soort harness als elke agent: een model in een lus met tools om te zoeken, lezen, bewerken en commando's te draaien."
        ],
        "takeaway": "Een coding agent is een agent waarvan de tools je shell en je bestanden zijn.",
        "flows": [
          "taak"
        ]
      },
      {
        "title": "Verken voordat je iets aanraakt",
        "text": [
          "De agent doorzoekt eerst de repo (<code>grep</code> op \"return\", toont de app <code>orders/</code>) en leest alleen de bestanden die ertoe doen, in plaats van alles in de context te laden.",
          "Hij leest ook het notitiebestand dat het team voor agents bijhoudt, waarin staat hoe je tests draait en welke patronen je volgt."
        ],
        "metrics": [
          {
            "label": "Bestanden gelezen",
            "value": "14 van 2.300"
          }
        ],
        "flows": [
          "grep",
          "bestand"
        ],
        "callout": "Notitiebestand: \"draai tests met make test; logica in services/\""
      },
      {
        "title": "Plan, en laat de mens het goedkeuren",
        "text": [
          "De agent schrijft een kort plan: een nieuwe servicefunctie, een view, een URL-route, een migratie voor een veld <code>return_window_days</code> en zes tests.",
          "Je leest het in 30 seconden en corrigeert één ding: final-sale-artikelen zijn nooit retourneerbaar. Een plan corrigeren is veel goedkoper dan 200 regels code."
        ],
        "subs": {
          "plan": "3 bestanden, 1 migratie, 7 tests (+ final-sale-regel)"
        },
        "flows": [
          "plan"
        ]
      },
      {
        "title": "Bewerk met kleine, gerichte wijzigingen",
        "text": [
          "De agent bewerkt door exacte fragmenten in specifieke bestanden te vervangen, in plaats van hele bestanden te herschrijven. Kleine wijzigingen zijn makkelijk te reviewen en breken zelden ongerelateerde code."
        ],
        "metrics": [
          {
            "label": "Bestanden gewijzigd",
            "value": "5"
          }
        ],
        "flows": [
          "edit"
        ]
      },
      {
        "title": "Draai de tests en lees de fouten",
        "text": [
          "De agent draait de testsuite zelf. Twee tests falen: hij vergeleek een tijdzonebewuste datum met een naïeve.",
          "Hij leest de traceback, repareert de vergelijking en draait opnieuw. Deze cyclus van bewerken, testen, repareren is waar coding agents hun geld waard zijn: de testsuite is de verifier."
        ],
        "subs": {
          "tests": "410 geslaagd, 2 gefaald"
        },
        "flows": [
          "draaien",
          "2 ✗"
        ]
      },
      {
        "title": "Groen bij de tweede run",
        "text": [
          "Na de fix slagen alle 419 tests, inclusief de 7 nieuwe. Als de repo geen tests had, zou je eerste taak zijn de agent er een paar te laten schrijven, want zonder verifier heeft de lus niets om op te sturen."
        ],
        "subs": {
          "tests": "419 geslaagd"
        },
        "metrics": [
          {
            "label": "Testruns",
            "value": "2"
          },
          {
            "label": "Verstreken",
            "value": "11 min"
          }
        ],
        "flows": [
          "draaien"
        ]
      },
      {
        "title": "Jij reviewt de diff; jij bent eigenaar van de wijziging",
        "text": [
          "De agent levert een diff op. Je leest hem als de pull request van een teamgenoot, checkt de final-sale-regel en zet hem in het reviewproces van de klant.",
          "Zo levert een FDE binnen dagen een werkend prototype op: de agent doet het typwerk en de testlus, jij levert het oordeel en de klantcontext."
        ],
        "takeaway": "Verkennen, plannen, bewerken, testen, reviewen: de mens keurt het plan en de diff goed.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De klantrepo heeft bijna geen geautomatiseerde tests. Wat doe je voordat je de agent om een grote wijziging vraagt?",
        "options": [
          "Niets, het model kan zijn eigen code controleren door hem te lezen",
          "De agent eerst tests laten schrijven voor het huidige gedrag, zodat de lus een verifier heeft",
          "Een groter contextvenster gebruiken zodat hij de hele repo kan lezen",
          "De planstap uitzetten om tijd te besparen"
        ],
        "why": "De lus van bewerken, testen en repareren werkt alleen als iets de agent kan vertellen dat hij fout zit. Tests zijn dat signaal."
      }
    ]
  }
});
