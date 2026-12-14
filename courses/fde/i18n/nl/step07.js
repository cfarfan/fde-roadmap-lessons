// Nederlands: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
