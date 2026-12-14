// Nederlands: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling: één rondje",
    "summary": "Volg één omboekvraag bij een luchtvaartmaatschappij terwijl het model je code vraagt de boekings-API aan te roepen.",
    "nodes": {
      "user": {
        "label": "Reiziger",
        "sub": "\"Kan ik mijn vlucht naar vrijdag verzetten?\""
      },
      "defs": {
        "label": "Tooldefinities",
        "sub": "get_booking · search_flights · change_booking, elk met een JSON-schema"
      },
      "app": {
        "label": "Chatbackend",
        "sub": "ingelogde gebruiker K7Q2LM",
        "tag": "jouw code"
      },
      "llm": {
        "label": "LLM",
        "sub": "beslist: antwoorden of tool aanroepen"
      },
      "api": {
        "label": "Boekings-API",
        "sub": "bestaand airlinesysteem"
      }
    },
    "edges": {
      "u-a": "bericht",
      "d-a": "elk request",
      "a-l": "berichten + tools",
      "l-a": "tool call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "antwoord"
    },
    "steps": [
      {
        "title": "Het model krijgt de vraag en een menu met tools",
        "text": [
          "Een luchtvaartmaatschappij wil dat haar chatassistent omboekingen afhandelt. Het model kan geen boekingen zien, dus je backend stuurt het twee dingen: het gesprek en een lijst <b>tooldefinities</b>.",
          "Elke definitie heeft een naam, een beschrijving in gewone taal van wanneer je hem gebruikt en een JSON-schema voor de argumenten. De beschrijving doet ertoe: daarmee beslist het model welke tool past."
        ],
        "metrics": [
          {
            "label": "Aangeboden tools",
            "value": "3"
          }
        ],
        "flows": [
          "V",
          "bericht + 3 tools"
        ]
      },
      {
        "title": "Het model antwoordt met een tool call, niet met tekst",
        "text": [
          "In plaats van te antwoorden geeft het model een gestructureerd verzoek terug: roep <code>get_booking</code> aan met <code>{\"pnr\": \"K7Q2LM\"}</code>. Het koos de tool en vulde de argumenten in vanuit het gesprek.",
          "Providers gebruiken hier <b>constrained decoding</b>: tijdens het genereren worden tokens die het JSON-schema zouden breken geblokkeerd, dus de argumenten zijn altijd te parsen."
        ],
        "takeaway": "Het model voert nooit iets uit. Het vraagt alleen; jouw code beslist en voert uit.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Jouw code voert de call uit",
        "text": [
          "De backend ontvangt het verzoek en doet het echte werk. Hij controleert de argumenten, bevestigt dat boeking K7Q2LM bij de ingelogde reiziger hoort en roept de boekings-API van de airline aan met de eigen credentials van de backend.",
          "Hier zet de FDE permissies, timeouts en logging neer. Het model heeft nooit een API-key in handen."
        ],
        "metrics": [
          {
            "label": "API-latency",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "Het resultaat gaat terug als tool result",
        "text": [
          "De API geeft de boeking terug: vlucht AB123 op woensdag, tarief Economy Light, omboekkosten €75. De backend voegt dit als <em>tool result</em>-bericht aan het gesprek toe en roept het model opnieuw aan.",
          "Kort het eerst in: de ruwe API-response is 3 KB aan velden die het model niet nodig heeft."
        ],
        "labels": {
          "a-l": "historie + resultaat"
        },
        "flows": [
          "JSON",
          "tool result"
        ],
        "callout": "AB123 · wo 12 mrt · Economy Light · change_fee: 75"
      },
      {
        "title": "Nu antwoordt het model in woorden",
        "text": [
          "Met de boeking in de context schrijft het model het antwoord: de vlucht van vrijdag 14:05 heeft plek en omboeken kost €75. Zal het doorgaan?",
          "In de praktijk zou het eerst op dezelfde manier <code>search_flights</code> voor vrijdag aanroepen. Een model dat steeds opnieuw tools aanroept tot het klaar is, is precies de agent-lus uit de volgende les."
        ],
        "labels": {
          "l-a": "antwoord"
        },
        "metrics": [
          {
            "label": "Modelcalls",
            "value": "2"
          },
          {
            "label": "Totale tijd",
            "value": "1,9 s"
          }
        ],
        "flows": [
          "tekst",
          "antwoord"
        ],
        "callout": "Vrijdag 14:05 heeft plek. Omboeken kost €75. Zal ik het boeken?"
      },
      {
        "title": "Schrijfacties hebben een ja van de mens nodig",
        "text": [
          "Een boeking lezen is onschuldig; <code>change_booking</code> belast een creditcard. De backend voert schrijftools alleen uit nadat de reiziger expliciet bevestigt, en controleert de kosten opnieuw vóór het afschrijven.",
          "Een korte lijst goed beschreven tools, standaard alleen-lezen, met bevestiging voor alles wat geld of data verandert: dat is het veilige startontwerp."
        ],
        "takeaway": "Leestools draaien vrij; schrijftools hebben een menselijke ja nodig.",
        "subs": {
          "defs": "get_booking (lezen) · search_flights (lezen) · change_booking (schrijven: vraagt bevestiging)"
        }
      }
    ],
    "quiz": [
      {
        "q": "Wie roept bij function calling eigenlijk de boekings-API aan?",
        "options": [
          "Het LLM, met de API-key uit de prompt",
          "Jouw applicatiecode, nadat het model een tool call teruggeeft",
          "De servers van de LLM-provider",
          "De browser van de gebruiker"
        ],
        "why": "Het model produceert alleen een gestructureerd verzoek. Jouw code valideert het, past permissies toe en doet de echte call."
      },
      {
        "q": "Het model kiest steeds search_flights terwijl het get_booking zou moeten aanroepen. Wat repareer je eerst?",
        "options": [
          "De toolnamen en -beschrijvingen",
          "De temperature",
          "De grootte van het contextvenster",
          "De JSON-parser"
        ],
        "why": "Het model kiest tools op basis van hun namen en beschrijvingen. Duidelijke, onderscheidende beschrijvingen zijn de eerste hefboom."
      }
    ]
  },
  "agent-loop-react": {
    "title": "De agent-lus: denken, doen, observeren, stoppen",
    "summary": "Een IT-helpdeskagent lost een VPN-probleem op in drie tool calls, en weet wanneer hij moet stoppen.",
    "nodes": {
      "user": {
        "label": "Medewerker",
        "sub": "\"VPN werkt sinds vanochtend niet meer\""
      },
      "llm": {
        "label": "Denken",
        "sub": "LLM kiest de volgende stap"
      },
      "act": {
        "label": "Doen",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Observeren",
        "sub": "toolresultaat naar de context"
      },
      "guard": {
        "label": "Stopregels",
        "sub": "max 8 stappen · $0,50 · 60 s · zelfde call 2× → mens"
      }
    },
    "edges": {
      "u-l": "verzoek",
      "l-a": "actie",
      "a-o": "resultaat",
      "o-l": "volgende beurt",
      "l-u": "eindantwoord"
    },
    "steps": [
      {
        "title": "Van één call naar een lus",
        "text": [
          "Een bedrijf met 3.000 medewerkers zet een agent op zijn IT-helpdesk. Een medewerker schrijft: \"Mijn VPN werkt sinds vanochtend niet meer.\"",
          "Een chatbot zou één keer antwoorden. Een <b>agent</b> draait een lus: het model kiest een stap, jouw code voert hem uit, het resultaat gaat terug naar het model en dat kiest opnieuw, tot de taak klaar is."
        ],
        "takeaway": "Agent = model + tools + een lus + een reden om te stoppen.",
        "metrics": [
          {
            "label": "Tools",
            "value": "4"
          }
        ],
        "flows": [
          "ticket"
        ]
      },
      {
        "title": "Lus 1: uitzoeken wie en wat",
        "text": [
          "Gedachte: \"Ik moet weten welke laptop dit is.\" Actie: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Observatie: laptop LT-2231, Windows 11, EU-VPN-profiel. Dat resultaat wordt voor de volgende beurt aan de context toegevoegd."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "laptop LT-2231 · EU-profiel"
        },
        "metrics": [
          {
            "label": "Iteratie",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "resultaat",
          "LT-2231"
        ],
        "callout": "Gedachte: welke laptop en welk VPN-profiel?"
      },
      {
        "title": "Lus 2: diagnose",
        "text": [
          "Nu de laptop bekend is, is de volgende gedachte de VPN-gateway te checken. Actie: <code>check_vpn(\"LT-2231\")</code>.",
          "Observatie: authenticatie faalt sinds 06:00, het apparaatcertificaat is verlopen. Het model plande deze stap niet vooraf; de vorige observatie leidde ernaartoe."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "cert verlopen om 06:00"
        },
        "metrics": [
          {
            "label": "Iteratie",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "resultaat",
          "verlopen"
        ],
        "callout": "Gedachte: weigert de gateway dit apparaat?"
      },
      {
        "title": "Lus 3: oplossen",
        "text": [
          "Gedachte: het certificaat moet vernieuwd worden. Actie: <code>reset_cert(\"LT-2231\")</code>. Observatie: nieuw certificaat uitgegeven, 365 dagen geldig.",
          "Bij elke actie een uitgeschreven gedachte geven, en elke observatie de volgende gedachte laten vormen, is het <b>ReAct</b>-patroon (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "nieuw cert, 365 dagen geldig"
        },
        "metrics": [
          {
            "label": "Iteratie",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "resultaat",
          "vernieuwd"
        ],
        "callout": "Gedachte: vernieuw het certificaat en bevestig daarna."
      },
      {
        "title": "Elke lus heeft een uitgang nodig",
        "text": [
          "De normale uitgang: het model antwoordt met tekst en zonder tool call. Dat betekent \"klaar\".",
          "Maar modellen kunnen blijven rondjes draaien: een falende call opnieuw proberen, of afdwalen. Dus dwingt je code ook harde limieten af: een maximumaantal stappen, een kostenbudget, een tijdslimiet, en een regel dat dezelfde call herhalen het ticket via <code>open_ticket</code> aan een mens overdraagt."
        ],
        "takeaway": "De stopconditie is code die jij schrijft, niet iets waarvan je hoopt dat het model het doet.",
        "subs": {
          "llm": "deze keer geen tool call → klaar"
        },
        "metrics": [
          {
            "label": "Stappen gebruikt",
            "value": "3 van 8"
          },
          {
            "label": "Kosten tot nu",
            "value": "$0,03"
          }
        ]
      },
      {
        "title": "Antwoorden, en de varianten kennen",
        "text": [
          "De medewerker krijgt: \"Je VPN-certificaat is om 06:00 verlopen. Ik heb het vernieuwd; maak opnieuw verbinding en het zou moeten werken.\" Opgelost in 9 seconden, zonder dat er een mens aan te pas kwam.",
          "Varianten veranderen de vorm van de lus: <b>plan-and-execute</b> schrijft eerst het volledige plan en voert het dan uit; een <b>reflection</b>-agent bekritiseert zijn eigen resultaat voordat hij antwoordt. Begin met gewone ReAct en voeg alleen structuur toe als traces laten zien dat het nodig is."
        ],
        "metrics": [
          {
            "label": "Tool calls",
            "value": "3"
          },
          {
            "label": "LLM-calls",
            "value": "4"
          },
          {
            "label": "Tijd",
            "value": "9 s"
          }
        ],
        "flows": [
          "opgelost"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een agent roept check_vpn steeds aan met dezelfde argumenten en wordt nooit klaar. Wat is de juiste bescherming?",
        "options": [
          "Een betere system prompt die vraagt om te stoppen",
          "Harde limieten in je luscode: max stappen, budget en detectie van herhaalde calls die naar een mens escaleert",
          "Een groter contextvenster",
          "De tool check_vpn weghalen"
        ],
        "why": "Prompts helpen, maar alleen limieten in code garanderen dat de lus eindigt. Herhaalde identieke calls zijn een duidelijk signaal om te stoppen en te escaleren."
      },
      {
        "q": "Hoe bepaalt de agent bij ReAct zijn tweede actie?",
        "options": [
          "Die lag vast in een plan vóór de eerste call",
          "Op basis van de observatie van de eerste actie, toegevoegd aan zijn context",
          "Willekeurig uit de tools",
          "De gebruiker kiest hem"
        ],
        "why": "Bij ReAct voedt elke observatie de volgende redeneerstap, dus het pad past zich aan aan wat de tools teruggeven."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: één agent, veel klantsystemen",
    "summary": "Verpak elk systeem één keer als MCP-server, en elke agent of chatapp kan de tools ervan ontdekken en gebruiken.",
    "nodes": {
      "user": {
        "label": "Ops-lead",
        "sub": "retailer"
      },
      "agent": {
        "label": "Ops-agent",
        "sub": "MCP-client"
      },
      "sCrm": {
        "label": "CRM-server",
        "sub": "3 tools",
        "tag": "MCP-server"
      },
      "sTix": {
        "label": "Ticketserver",
        "sub": "4 tools",
        "tag": "MCP-server"
      },
      "sOrd": {
        "label": "Orderserver",
        "sub": "4 tools",
        "tag": "MCP-server"
      },
      "sDoc": {
        "label": "Docsserver",
        "sub": "3 tools",
        "tag": "MCP-server"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "accounts"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "supporttickets"
      },
      "ord": {
        "label": "Order-DB",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "SOP's, contracten"
      },
      "desk": {
        "label": "Desktop-chatapp",
        "sub": "gebruikt door analisten"
      }
    },
    "edges": {
      "u-a": "vraag",
      "g2": "maatwerklijm",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Vier systemen, vier sets lijmcode",
        "text": [
          "Het operationsteam van een online retailer wil een agent die kan antwoorden op \"wat is er met deze bestelling gebeurd?\" De feiten zijn verspreid over Salesforce, Zendesk, een Postgres-orderdatabase en SharePoint.",
          "Zonder standaard schrijft de FDE voor elk systeem maatwerk-integratiecode, binnen deze ene agent. Een tweede app die dezelfde data nodig heeft, betekent alles opnieuw schrijven."
        ],
        "metrics": [
          {
            "label": "Integraties",
            "value": "4 systemen × 3 apps = 12"
          }
        ]
      },
      {
        "title": "Verpak elk systeem één keer als MCP-server",
        "text": [
          "Het <b>Model Context Protocol</b> (MCP) is een open standaard om AI-apps aan tools en data te koppelen. Elk systeem krijgt een kleine MCP-server die zijn operaties als tools beschikbaar maakt, in één gemeenschappelijk formaat.",
          "De agent wordt een MCP-client. Hij praat met elke server op dezelfde manier, lokaal of via HTTP."
        ],
        "takeaway": "MCP maakt van N apps × M systemen N + M.",
        "metrics": [
          {
            "label": "Integraties",
            "value": "4 servers, één keer geschreven"
          }
        ]
      },
      {
        "title": "Discovery: de client vraagt wat er beschikbaar is",
        "text": [
          "Als de agent verbindt, vraagt hij elke server om zijn toollijst. Elke tool komt terug met een naam, een beschrijving en een inputschema, klaar om aan het model te geven, net als in de les over function calling.",
          "Servers kunnen ook <em>resources</em> aanbieden (leesbare data zoals een contractbestand) en <em>prompts</em> (herbruikbare templates)."
        ],
        "subs": {
          "agent": "MCP-client · 14 tools gevonden"
        },
        "flows": [
          "tools",
          "tools",
          "tools",
          "tools"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Tools aanroepen over systemen heen",
        "text": [
          "De ops-lead vraagt: \"Waarom is order 58213 van Acme te laat verzonden, en heeft iemand het ze verteld?\" Het model roept <code>get_order</code> aan op de orderserver en daarna <code>search_tickets</code> op de ticketserver.",
          "Antwoord: de order wachtte 3 dagen op een onderdeel in nalevering, en ticket #9921 informeerde de klant op dinsdag."
        ],
        "metrics": [
          {
            "label": "Tool calls",
            "value": "2"
          },
          {
            "label": "Tijd",
            "value": "3,4 s"
          }
        ],
        "flows": [
          "V",
          "get_order",
          "SQL",
          "search",
          "API"
        ]
      },
      {
        "title": "De server is waar je de guardrails neerzet",
        "text": [
          "Elke MCP-server is code die de FDE beheert, dus het is de natuurlijke plek voor beveiliging. De orderserver gebruikt een alleen-lezen databaserol en geeft hoogstens 200 rijen terug; de ticketserver handelt met de eigen permissies van de ingelogde gebruiker; elke call wordt gelogd.",
          "Het model kan alleen doen wat de server aanbiedt. Als er geen tool <code>delete_order</code> is, kan een order op geen enkele manier verwijderd worden."
        ],
        "takeaway": "Bied de kleinste set tools aan die het werk doet, met de smalste permissies.",
        "subs": {
          "sOrd": "alleen-lezen rol · max 200 rijen",
          "sTix": "handelt als de ingelogde gebruiker"
        }
      },
      {
        "title": "Hergebruik: een tweede app sluit gratis aan",
        "text": [
          "Maanden later willen de analisten dezelfde data in hun desktop-chatapp. Die is ook een MCP-client, dus hij verbindt met dezelfde vier servers zonder één regel nieuwe integratiecode.",
          "Teams combineren dit vaak met <b>agent skills</b>: verpakte instructies (en scripts) die een agent leren <em>hoe</em> hij die tools gebruikt voor een terugkerende taak, zoals \"onderzoek een late order\"."
        ],
        "metrics": [
          {
            "label": "Nieuwe integratiecode",
            "value": "0 regels"
          }
        ],
        "flows": [
          "zelfde tools"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat leert een MCP-client als hij met een MCP-server verbindt?",
        "options": [
          "Het databasewachtwoord",
          "De lijst tools die de server aanbiedt, met beschrijvingen en inputschema's",
          "De modelgewichten",
          "De volledige inhoud van het onderliggende systeem"
        ],
        "why": "Discovery geeft toolnamen, beschrijvingen en schema's terug. Credentials blijven in de server."
      },
      {
        "q": "Waar hoort een alleen-lezen beperking op de orderdatabase te zitten?",
        "options": [
          "In de system prompt (\"wijzig nooit orders\")",
          "In de MCP-server: een alleen-lezen DB-rol en alleen leestools aangeboden",
          "In de vraag van de gebruiker",
          "In de instellingen van de LLM-provider"
        ],
        "why": "Prompts kunnen genegeerd of omzeild worden. De server bepaalt wat überhaupt mogelijk is, dus daar hoort de handhaving."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagents, orkestratie en menselijke goedkeuring",
    "summary": "Verdeel de leveranciersbeoordeling van een bank over gerichte subagents, voeg hun bevindingen samen en wacht op een mens voordat iets wordt goedgekeurd.",
    "nodes": {
      "req": {
        "label": "Inkoop",
        "sub": "nieuwe leverancier: CloudPay Ltd"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "één agent, 22 tools"
      },
      "sanc": {
        "label": "Sancties",
        "sub": "2 watchlists",
        "tag": "subagent"
      },
      "fin": {
        "label": "Financiën",
        "sub": "3 jaarverslagen",
        "tag": "subagent"
      },
      "sec": {
        "label": "Security",
        "sub": "SOC 2 + vragenlijst",
        "tag": "subagent"
      },
      "con": {
        "label": "Contract",
        "sub": "MSA, 42 pagina's",
        "tag": "subagent"
      },
      "memo": {
        "label": "Risicomemo",
        "sub": "2 pagina's, met bronnen"
      },
      "off": {
        "label": "Compliance officer",
        "sub": "keurt goed of af"
      },
      "reg": {
        "label": "Leveranciersregister",
        "sub": "system of record"
      }
    },
    "edges": {
      "r-o": "beoordeling",
      "o-m": "samenvoegen",
      "m-o": "goedkeuren?",
      "o-r": "goedgekeurd"
    },
    "steps": [
      {
        "title": "Eén klus, te veel voor één context",
        "text": [
          "De analisten van een bank besteden 6 uur aan elke beoordeling van een nieuwe leverancier: sanctiescreening, financiële gezondheid, securityniveau, contractvoorwaarden. Het gaat om 40 leveranciers per maand.",
          "Het eerste prototype is één agent met alle 22 tools en elk document. Tegen de tijd dat hij 300 pagina's heeft gelezen, zit zijn context vol met tabellen uit jaarverslagen en vergeet hij het sanctieresultaat dat hij een uur geleden vond."
        ],
        "metrics": [
          {
            "label": "Tijd analist",
            "value": "6 u / leverancier"
          },
          {
            "label": "Context gebruikt",
            "value": "180k tokens"
          }
        ],
        "flows": [
          "leverancier"
        ]
      },
      {
        "title": "De orchestrator plant en delegeert",
        "text": [
          "Herstructureer het. Een <b>orchestrator</b>-agent doet de checks niet zelf; hij deelt de beoordeling op in vier onafhankelijke taken en geeft elk aan een <b>subagent</b>.",
          "Elke subagent krijgt een korte, specifieke opdracht (\"screen CloudPay Ltd en zijn 3 bestuurders tegen deze twee lijsten\") en alleen de 3–5 tools die die taak nodig heeft."
        ],
        "takeaway": "Geef elke subagent één taak, een schone context en alleen de tools die hij nodig heeft.",
        "subs": {
          "orch": "plant, delegeert, voegt samen"
        },
        "flows": [
          "opdracht",
          "opdracht",
          "opdracht",
          "opdracht"
        ]
      },
      {
        "title": "Subagents werken parallel en rapporteren kort",
        "text": [
          "De vier draaien tegelijk, elk in een eigen contextvenster. De financiële subagent leest 180 pagina's verslagen; de orchestrator ziet die nooit, alleen zijn samenvatting van 400 woorden met paginaverwijzingen.",
          "Dit is de belangrijkste reden om subagents te gebruiken: ze houden het grote, rommelige werk buiten de context van de coördinator."
        ],
        "subs": {
          "orch": "bevat 4 samenvattingen · 9k tokens"
        },
        "metrics": [
          {
            "label": "Doorlooptijd",
            "value": "9 min (vs 30 na elkaar)"
          }
        ],
        "flows": [
          "schoon",
          "stabiel",
          "samenvatting",
          "samenvatting"
        ]
      },
      {
        "title": "Samenvoegen, en de conflicten zichtbaar maken",
        "text": [
          "De orchestrator voegt de vier rapporten samen tot een risicomemo van twee pagina's. Hij vergelijkt ze ook met elkaar: de security-subagent vond dat het SOC 2-rapport in augustus verlopen is, terwijl het contract een geldige certificering claimt.",
          "Die tegenstrijdigheid signaleren is nuttiger dan welke losse check ook, en het is precies wat een vermoeide analist zou kunnen missen."
        ],
        "flows": [
          "memo"
        ],
        "callout": "Conflict: SOC 2 verlopen in aug, maar contract §9 claimt dat het geldig is"
      },
      {
        "title": "Human in the loop: de agent stopt en wacht",
        "text": [
          "De agent mag onderzoeken en opstellen, maar mag geen leverancier goedkeuren. Goedkeuring is een aparte stap die de workflow pauzeert tot een compliance officer actie onderneemt.",
          "De officer ziet het memo, de links naar het bewijs en het gesignaleerde conflict, en kan goedkeuren, afkeuren of een vervolgvraag terugsturen naar de agents."
        ],
        "takeaway": "Agents bereiden beslissingen voor; mensen nemen de beslissingen met echte gevolgen.",
        "subs": {
          "orch": "gepauzeerd · wacht op goedkeuring"
        },
        "metrics": [
          {
            "label": "Status",
            "value": "wacht op mens"
          }
        ],
        "flows": [
          "beoordeling"
        ]
      },
      {
        "title": "Goedgekeurd onder voorwaarde, en vastgelegd",
        "text": [
          "De officer keurt goed op voorwaarde dat er binnen 60 dagen een vernieuwd SOC 2-rapport komt. Pas nu wordt de beslissing in het leveranciersregister geschreven, met wie hem goedkeurde en het memo als audit trail bijgevoegd.",
          "De tijd van de analist daalt van 6 uur naar zo'n 50 minuten beoordelen. Als agents van verschillende bedrijven moeten samenwerken, laten protocollen zoals A2A ze taken uitwisselen, zoals MCP tools verbindt."
        ],
        "subs": {
          "orch": "klaar · beslissing vastgelegd"
        },
        "metrics": [
          {
            "label": "Tijd analist",
            "value": "6 u → 50 min"
          },
          {
            "label": "Leveranciers / maand",
            "value": "40"
          }
        ],
        "flows": [
          "goedgekeurd"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat is het belangrijkste voordeel als subagents korte samenvattingen teruggeven in plaats van volledige transcripten?",
        "options": [
          "Elke subagent wordt goedkoper om te draaien",
          "De context van de orchestrator blijft klein en gericht op de beslissing",
          "Samenvattingen zijn altijd nauwkeuriger",
          "Je hebt dan geen tools nodig"
        ],
        "why": "Het zware leeswerk gebeurt in de eigen contexten van de subagents. De orchestrator houdt alleen vast wat hij nodig heeft om te coördineren en te beslissen."
      },
      {
        "q": "Waar hoort de stap voor menselijke goedkeuring in deze workflow?",
        "options": [
          "Voordat de subagents beginnen met onderzoek",
          "Voordat de beslissing in het leveranciersregister wordt geschreven",
          "Alleen als de agent twijfelt",
          "Nadat de leverancier is ingewerkt"
        ],
        "why": "Onderzoek kun je veilig automatiseren; de ingrijpende, moeilijk terug te draaien actie is het vastleggen van de goedkeuring, dus de pauze komt vlak daarvoor."
      }
    ]
  }
});
