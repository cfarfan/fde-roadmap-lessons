// Nederlands: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Een LLM-gateway vóór elke provider",
    "summary": "Eén voordeur voor alle modelcalls: routing, fallbacks, rate limits en één log.",
    "nodes": {
      "a1": {
        "label": "Chatassistent",
        "sub": "filiaalpersoneel, live"
      },
      "a2": {
        "label": "Docsamenvatter",
        "sub": "nachtelijke batch"
      },
      "a3": {
        "label": "KYC-checker",
        "sub": "leest ID-documenten"
      },
      "gw": {
        "label": "LLM-gateway",
        "sub": "één API, keys liggen hier",
        "tag": "gateway"
      },
      "pa": {
        "label": "Provider A",
        "sub": "frontier model, $$$"
      },
      "pb": {
        "label": "Provider B",
        "sub": "snel middelgroot model, $"
      },
      "ps": {
        "label": "Zelf gehost model",
        "sub": "binnen de VPC van de bank"
      },
      "logs": {
        "label": "Logs + kostenboek",
        "sub": "elke call, elk team"
      }
    },
    "edges": {
      "d1": "eigen API-key",
      "d2": "eigen API-key",
      "d3": "eigen clientcode",
      "gw-l": "loggen"
    },
    "steps": [
      {
        "title": "Elke app praat zelf met modellen",
        "text": [
          "Een bank heeft zes AI-apps; drie staan hier. Elke app roept zijn modelprovider direct aan, met een eigen API-key in de config geplakt en eigen retrycode.",
          "Niemand kan simpele vragen beantwoorden: wat hebben we vorige maand uitgegeven, welk team gaf het uit, en wat gebeurt er als Provider A plat gaat?"
        ],
        "metrics": [
          {
            "label": "API-keys in app-configs",
            "value": "14"
          },
          {
            "label": "Zicht op uitgaven",
            "value": "geen"
          }
        ],
        "flows": [
          "call",
          "call",
          "call"
        ]
      },
      {
        "title": "Zet één voordeur in het midden",
        "text": [
          "Een <b>LLM-gateway</b> is een proxy die elke app aanroept in plaats van de providers. Alle apps gebruiken één requestformaat, en de provider-keys staan alleen in de gateway.",
          "Een app van Provider A naar Provider B overzetten wordt een configwijziging in de gateway, geen codewijziging in de app."
        ],
        "metrics": [
          {
            "label": "API-keys in app-configs",
            "value": "0"
          }
        ],
        "flows": [
          "req",
          "req",
          "req"
        ]
      },
      {
        "title": "Routeer elk request naar het juiste model",
        "text": [
          "De gateway leest wie er belt en wat er gevraagd wordt, en past dan regels toe. Moeilijk redeneerwerk gaat naar het frontier model, bulksamenvattingen naar het goedkope snelle model, en alles met ID-gegevens van klanten blijft op het zelf gehoste model.",
          "<b>Routeren op taak</b> is vaak de grootste kostenbesparing in het hele systeem."
        ],
        "labels": {
          "gw-pa": "moeilijk redeneren",
          "gw-pb": "samenvattingen",
          "gw-ps": "bevat PII"
        },
        "metrics": [
          {
            "label": "Gem. kosten per call",
            "value": "$0,011 → $0,004"
          }
        ],
        "flows": [
          "moeilijk",
          "bulk",
          "PII"
        ]
      },
      {
        "title": "Val terug als een provider faalt",
        "text": [
          "Om 10:40 begint Provider A te timen-outen. De gateway geeft elke call 3 seconden en probeert hem dan opnieuw bij Provider B. Filiaalpersoneel ziet een iets eenvoudiger antwoord in plaats van een foutmelding.",
          "Na 5 fouten binnen een minuut stopt een <b>circuit breaker</b> 60 seconden lang met verkeer naar A sturen, en test hem daarna opnieuw."
        ],
        "subs": {
          "pa": "timeouts sinds 10:40"
        },
        "metrics": [
          {
            "label": "Chatfouten voor personeel",
            "value": "0,2%"
          }
        ],
        "flows": [
          "req",
          "✕",
          "opnieuw"
        ]
      },
      {
        "title": "Rate limits en budgetten per team",
        "text": [
          "De nachtelijke samenvatter vuurde ooit 900 requests per minuut af en verbruikte het providerquotum van de bank, waardoor de live chatassistent ook faalde.",
          "Nu heeft elke app een eigen limiet (300 per minuut voor de batchjob) en een <b>maandbudget</b>. Extra batchrequests wachten in een wachtrij; chatverkeer komt nooit tekort."
        ],
        "subs": {
          "a2": "begrensd op 300 / min",
          "pa": "frontier model, $$$"
        },
        "metrics": [
          {
            "label": "Batchlimiet",
            "value": "300 / min"
          },
          {
            "label": "Beschikbaarheid chat",
            "value": "99,9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Eén log voor kosten, latency en audit",
        "text": [
          "Omdat elke call erdoorheen gaat, kan de gateway app, model, tokens, latency en kosten op één plek loggen, met klantdata gemaskeerd. Finance krijgt een rekening per team; security krijgt een <b>audit trail</b>.",
          "Hij kan ook herhaalde prompts cachen: 12% van de calls van de KYC-checker zijn exacte herhalingen en kosten nu niets."
        ],
        "takeaway": "Een gateway maakt van veel fragiele punt-tot-puntcalls één plek voor routing, failover, limieten en logs.",
        "metrics": [
          {
            "label": "Chat",
            "value": "$3,1k / mnd"
          },
          {
            "label": "Samenvatter",
            "value": "$1,4k / mnd"
          },
          {
            "label": "Cache-hits",
            "value": "12%"
          }
        ],
        "flows": [
          "record"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een batchjob put steeds het gedeelde providerquotum uit en breekt daarmee de live chatapp. Welke gatewayfunctie lost dit op?",
        "options": [
          "Response caching",
          "Rate limits en wachtrijen per app",
          "Routeren naar een groter model",
          "Tokenaantallen loggen"
        ],
        "why": "Limieten per app voorkomen dat één luidruchtige client de rest uithongert; batchrequests in de wachtrij wachten gewoon op hun beurt."
      },
      {
        "q": "Waarom routeer je requests met ID-gegevens van klanten naar het zelf gehoste model?",
        "options": [
          "Het is altijd het nauwkeurigst",
          "Het houdt gevoelige data binnen het netwerk van de bank",
          "Het is het goedkoopste model voor korte ID-checks",
          "De logs zijn makkelijker te auditen dan die van een provider"
        ],
        "why": "Routeren op gevoeligheid van data is een gangbare gatewayregel: gereguleerde data verlaat nooit de omgeving van de klant."
      }
    ]
  },
  "where-models-run": {
    "title": "Cloud, GPU's van de klant of on-device?",
    "summary": "Weeg de drie plekken af waar een model kan draaien, en zie wat een modelserver op de GPU doet.",
    "nodes": {
      "app": {
        "label": "App consultverslagen",
        "sub": "3.000 zorgverleners, 40.000 verslagen per dag"
      },
      "cloud": {
        "label": "Cloud-API",
        "sub": "gehost frontier model",
        "tag": "optie 1"
      },
      "onprem": {
        "label": "GPU's ziekenhuis",
        "sub": "4 GPU's in hun datacenter",
        "tag": "optie 2"
      },
      "device": {
        "label": "Op het apparaat",
        "sub": "klein 3B-model op laptops",
        "tag": "optie 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "accelerators van de provider",
        "tag": "hardware"
      },
      "srv": {
        "label": "Modelserver",
        "sub": "jij draait en patcht hem"
      },
      "npu": {
        "label": "NPU",
        "sub": "zuinige AI-chip in de laptop",
        "tag": "hardware"
      }
    },
    "edges": {
      "c-h": "draait op",
      "o-s": "draait",
      "d-n": "draait op"
    },
    "steps": [
      {
        "title": "Waar moet het model wonen?",
        "text": [
          "Een ziekenhuisnetwerk wil een AI die elk consulttranscript omzet in een klinisch verslag. 3.000 zorgverleners, 40.000 verslagen per dag, waarvan 25.000 tussen 9 en 11 uur 's ochtends. De data is medische patiëntinformatie.",
          "De architecten vragen de FDE: moet dit in de cloud draaien, op onze eigen hardware of op de laptops van de zorgverleners?"
        ],
        "metrics": [
          {
            "label": "Verslagen / dag",
            "value": "40.000"
          },
          {
            "label": "Piek",
            "value": "≈ 3,5 / s"
          },
          {
            "label": "Doel",
            "value": "< 5 s"
          }
        ]
      },
      {
        "title": "Optie 1: een cloud-API",
        "text": [
          "Beste modelkwaliteit, geen hardware, schaalt naar elke piek. De provider draait het op GPU's (algemeen parallel rekenwerk), TPU's (de matrixchips van Google) of LPU's (chips gebouwd voor heel snel tokens genereren).",
          "De prijs: patiëntdata verlaat het gebouw onder een getekende verwerkersovereenkomst, en je <b>betaalt per token</b>: 3.000 tokens in en 500 uit per verslag komt neer op ≈ $20k per maand."
        ],
        "metrics": [
          {
            "label": "Kwaliteit",
            "value": "best"
          },
          {
            "label": "Kosten",
            "value": "≈ $20k / mnd"
          },
          {
            "label": "Data gaat weg",
            "value": "ja"
          }
        ],
        "flows": [
          "verslag",
          "run"
        ]
      },
      {
        "title": "Optie 2: de eigen GPU's van de klant",
        "text": [
          "Een <b>open-weight</b> model van 70B, gekwantiseerd, op vier GPU's in het datacenter van het ziekenhuis. Patiëntdata gaat nooit weg, en de kosten zijn vooral vaste hardware.",
          "Maar nu is het ziekenhuis eigenaar van een servingsysteem: iemand moet het dimensioneren voor de piek van 9 uur, het patchen, modellen upgraden en piketdienst draaien."
        ],
        "metrics": [
          {
            "label": "Kwaliteit",
            "value": "goed"
          },
          {
            "label": "Hardware",
            "value": "≈ $45k eenmalig"
          },
          {
            "label": "Data gaat weg",
            "value": "nee"
          }
        ],
        "flows": [
          "verslag",
          "run"
        ]
      },
      {
        "title": "Optie 3: op het apparaat",
        "text": [
          "Nieuwe laptops hebben een <b>NPU</b>, een zuinige chip voor neurale netwerken. Daar kan een model van 3B draaien: werkt offline, volledig privé, geen kosten per verslag.",
          "Maar een klein model schrijft zwakkere verslagen, trekt de batterij leeg bij lange transcripten, en het IT-team moet modelupdates naar 3.000 machines uitrollen."
        ],
        "metrics": [
          {
            "label": "Kwaliteit",
            "value": "redelijk"
          },
          {
            "label": "Kosten per verslag",
            "value": "$0"
          },
          {
            "label": "Werkt offline",
            "value": "ja"
          }
        ],
        "flows": [
          "verslag",
          "run"
        ]
      },
      {
        "title": "In de modelserver",
        "text": [
          "De modelserver zet GPU's om in throughput. Hij laadt de gewichten één keer in het GPU-geheugen en gebruikt dan <b>continuous batching</b>: nieuwe requests sluiten bij elke stap aan bij de batch, zodat de GPU veel verslagen tegelijk doet.",
          "Hij bewaart de attention-state van elk request in een <b>KV-cache</b>, zodat eerdere tokens niet opnieuw berekend worden, en CUDA-kernels doen het matrixrekenwerk op duizenden GPU-cores."
        ],
        "subs": {
          "srv": "continuous batching + KV-cache"
        },
        "metrics": [
          {
            "label": "Verslagen onderweg",
            "value": "1 → 32"
          },
          {
            "label": "GPU bezet",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "batch van 32"
        ]
      },
      {
        "title": "Het advies: mix op basis van data en taak",
        "text": [
          "De FDE stelt voor: verslagen schrijven met patiëntdata op de GPU's van het ziekenhuis; geanonimiseerde analyses op een cloud-API waar kwaliteit het zwaarst weegt; on-device alleen voor het offline opschonen van dicteerwerk in klinieken op het platteland.",
          "Beslis op basis van gevoeligheid van data, benodigde kwaliteit, volume en wie het gaat beheren, niet op basis van welke optie het modernst klinkt."
        ],
        "takeaway": "Waar een model draait, is een afweging tussen datacontrole, kwaliteit, kosten en wie piket heeft.",
        "flows": [
          "PHI",
          "anoniem",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat verbetert continuous batching in een modelserver het meest?",
        "options": [
          "De nauwkeurigheid van elk verslag, door antwoorden in een batch te vergelijken",
          "GPU-benutting en totale throughput, door veel requests samen te verwerken",
          "Dataprivacy, omdat requests de GPU-server nooit verlaten",
          "De snelheid van één request dat alleen op de GPU draait"
        ],
        "why": "Batching houdt de GPU bezig met veel requests tegelijk in plaats van één voor één, wat de throughput op dezelfde hardware vermenigvuldigt."
      },
      {
        "q": "Wat is de sterkste reden om voor on-device te kiezen?",
        "options": [
          "Het geeft de beste verslagkwaliteit bij lange transcripten",
          "Het moet offline werken en data op het apparaat houden, en een klein model is goed genoeg",
          "IT kan modelupdates in één keer naar elke laptop pushen",
          "Je hoeft geen modelserver te draaien voor de piek van 9 uur"
        ],
        "why": "On-device wint op privacy, offline gebruik en nul kosten per call, en verliest op modelgrootte en vlootbeheer."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU: waarom hetzelfde model verschillend snel draait",
    "summary": "De voice-agent van een verzekeraar voelt traag bij de ene provider en vlot bij de andere, met hetzelfde 70B-model. De chips verklaren waarom.",
    "nodes": {
      "cust": {
        "label": "Voice-agent claims",
        "sub": "bellers wachten op elk antwoord"
      },
      "w": {
        "label": "Zelfde 70B-model",
        "sub": "70 GB aan gewichten (8-bit)"
      },
      "ask": {
        "label": "Vraag vóór je chips koopt",
        "sub": "eerste token of tokens/s? · live of batch? · hoeveel bellers?"
      },
      "gpu": {
        "label": "GPU-geheugen",
        "sub": "80 GB, ≈ 3,35 TB/s",
        "tag": "provider A"
      },
      "cores": {
        "label": "CUDA-cores",
        "sub": "≈ 17.000 kleine cores",
        "tag": "GPU"
      },
      "tpu": {
        "label": "TPU-pod",
        "sub": "matrixchips van Google",
        "tag": "provider B"
      },
      "sys": {
        "label": "Systolic array",
        "sub": "128 × 128 vermenigvuldigers",
        "tag": "TPU"
      },
      "lpu": {
        "label": "LPU-chips",
        "sub": "≈ 230 MB SRAM per stuk",
        "tag": "provider C"
      },
      "pipe": {
        "label": "Gecompileerde pipeline",
        "sub": "elke cyclus vooraf gepland",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "laden",
      "w-t": "laden",
      "w-l": "splitsen"
    },
    "steps": [
      {
        "title": "\"Het moet sneller\"",
        "text": [
          "De claimlijn van een verzekeraar gebruikt een voice-agent. Elk antwoord is zo'n 120 tokens, en vandaag streamt het met zo'n 40 tokens per seconde: elke beurt een pauze van 3 seconden. Bellers hangen op.",
          "Een concurrerende provider serveert <b>hetzelfde open 70B-model</b> met zo'n 250 tokens per seconde. Zelfde gewichten, dus waarom het verschil? Het antwoord zit in de chips eronder."
        ],
        "metrics": [
          {
            "label": "Vandaag",
            "value": "≈ 40 tok/s"
          },
          {
            "label": "Pauze per antwoord",
            "value": "≈ 3 s"
          },
          {
            "label": "Doel",
            "value": "< 1 s"
          }
        ],
        "flows": [
          "120 tokens"
        ]
      },
      {
        "title": "Een GPU: duizenden kleine werkers",
        "text": [
          "Provider A laadt de gewichten in GPU-geheugen. Een GPU heeft zo'n 17.000 kleine cores die duizenden threads tegelijk draaien.",
          "Een <b>CUDA-kernel</b> is de functie die over die cores wordt gestart: één grote matrixvermenigvuldiging wordt in tegels geknipt, en elk blok threads berekent parallel één tegel."
        ],
        "subs": {
          "cores": "1 matmul → 64 tegels tegelijk"
        },
        "metrics": [
          {
            "label": "Cores",
            "value": "≈ 17.000"
          },
          {
            "label": "Tegels parallel",
            "value": "64"
          }
        ],
        "flows": [
          "70 GB",
          "tegels"
        ]
      },
      {
        "title": "De echte bottleneck: gewichten verplaatsen",
        "text": [
          "Om één token te schrijven moet de GPU alle 70 GB aan gewichten uit het geheugen lezen. Bij zo'n 3,35 TB/s kost dat ≈ 21 ms, dus één beller krijgt nooit meer dan ≈ 48 tokens/s.",
          "De cores zijn snel klaar met rekenen en wachten dan. De grens is <b>geheugenbandbreedte</b>, niet rekenkracht."
        ],
        "takeaway": "Voor één gebruiker bepaalt hoe snel gewichten bewegen de tokensnelheid, niet hoe snel chips vermenigvuldigen.",
        "subs": {
          "cores": "meestal idle, wachten op data"
        },
        "metrics": [
          {
            "label": "Per token",
            "value": "≈ 21 ms"
          },
          {
            "label": "Plafond",
            "value": "≈ 48 tok/s"
          },
          {
            "label": "Cores bezig",
            "value": "laag"
          }
        ],
        "flows": [
          "70 GB / token"
        ]
      },
      {
        "title": "Een TPU: data pulseert door een rooster",
        "text": [
          "Provider B gebruikt TPU's van Google. Hun kern is een <b>systolic array</b>: een rooster van 128 × 128 vermenigvuldigers. De gewichten zitten in het rooster; inputs pulseren er cel voor cel doorheen, als een hartslag.",
          "Elk gewicht dat één keer geladen is, wordt door veel requests tegelijk hergebruikt. Top voor grote batches en lage kosten per token; één beller wacht nog steeds op het geheugen."
        ],
        "subs": {
          "sys": "gewichten 64× hergebruikt per load"
        },
        "metrics": [
          {
            "label": "Kosten per token",
            "value": "laag"
          },
          {
            "label": "Snelheid per beller",
            "value": "als GPU"
          }
        ],
        "flows": [
          "70 GB",
          "batch van 64"
        ]
      },
      {
        "title": "Een LPU: houd elk gewicht op de chip",
        "text": [
          "Provider C gebruikt LPU's (in de stijl van Groq). Elke chip heeft maar ≈ 230 MB on-chip <b>SRAM</b>, dus het model van 70 GB wordt over zo'n 300 chips verdeeld. Geen ritjes naar extern geheugen.",
          "Een compiler plant elke cyclus vooraf, dus tokens stromen erdoor als aan een lopende band: ≈ 250 tokens/s per beller. De prijs: honderden chips voor één model."
        ],
        "takeaway": "Een LPU koopt snelheid per gebruiker met veel chips. Daarom verschilt zijn prijs per token.",
        "subs": {
          "lpu": "≈ 300 chips voor 70 GB"
        },
        "metrics": [
          {
            "label": "Per beller",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Pauze per antwoord",
            "value": "≈ 0,5 s"
          },
          {
            "label": "Chips",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 stukken",
          "token"
        ]
      },
      {
        "title": "Wat de FDE eerst vraagt",
        "text": [
          "\"Sneller\" heeft drie betekenissen. <b>Time to first token</b> (een lange prompt lezen, compute-bound), tokens per seconde voor één beller (memory-bound), of meer bellers tegelijk (batching).",
          "Voor deze hotline wint snelheid per beller: een provider in LPU-stijl voor live gesprekken, goedkope GPU- of TPU-batches voor de claimsamenvattingen 's nachts."
        ],
        "takeaway": "Zelfde model, andere chips: vraag welk \"snel\" de klant bedoelt voordat je een provider kiest.",
        "metrics": [
          {
            "label": "Live gesprekken",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Batchwerk",
            "value": "laagste kosten"
          }
        ],
        "flows": [
          "live",
          "gesprekken",
          "nachtbatch",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een startup draait een 13B-model in 16-bit (26 GB aan gewichten) voor één gebruiker op een GPU met 2 TB/s geheugenbandbreedte. Wat is ongeveer de beste tokens/s die ze kunnen verwachten?",
        "options": [
          "Zo'n 2.000 tokens/s, één per GB/s",
          "Zo'n 7 tokens/s",
          "Zo'n 75 tokens/s",
          "Dat hangt alleen af van hoeveel cores de GPU heeft"
        ],
        "why": "Elk token leest alle gewichten één keer: 26 GB ÷ 2 TB/s ≈ 13 ms, dus hooguit zo'n 75 tokens/s. Geheugenbandbreedte bepaalt het plafond, niet het aantal cores."
      },
      {
        "q": "Een advocatenkantoor wil 2 miljoen gearchiveerde contracten in een weekend samenvatten tegen de laagste kosten. Niemand kijkt live naar de output. Wat raad je eerst aan?",
        "options": [
          "Een provider in LPU-stijl voor de hoogste tokens/s per request",
          "Grote batches op GPU's of TPU's, waarbij elke load van de gewichten veel documenten bedient",
          "Een groter model zodat elke samenvatting minder tokens nodig heeft",
          "Het op de laptops van advocaten draaien om cloudkosten te vermijden"
        ],
        "why": "Batchjobs draait het om totale throughput en prijs, niet om snelheid per gebruiker. Batching hergebruikt elke load van de gewichten over veel requests, en dat doen GPU's en TPU's goedkoop."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Een nieuw model uitrollen: shadow, canary, LLMOps",
    "summary": "Test een goedkoper model op echt verkeer zonder dat een klant het ziet, en rol het daarna veilig uit.",
    "nodes": {
      "users": {
        "label": "Klanten",
        "sub": "120k chats per week"
      },
      "router": {
        "label": "Verkeersrouter",
        "sub": "bepaalt wie antwoordt"
      },
      "v1": {
        "label": "Model v1",
        "sub": "live · 100%",
        "tag": "huidig"
      },
      "v2": {
        "label": "Model v2",
        "sub": "gefinetuned, 60% goedkoper",
        "tag": "kandidaat"
      },
      "cmp": {
        "label": "Vergelijken",
        "sub": "judge + regelchecks"
      },
      "bundle": {
        "label": "Releasebundel",
        "sub": "prompt · model · index · tools"
      }
    },
    "edges": {
      "u-r": "chat",
      "r-v1": "live",
      "r-v2s": "shadowkopie",
      "r-v2": "5% live",
      "b-v2": "deployen"
    },
    "steps": [
      {
        "title": "Een goedkoper model staat klaar. En nu?",
        "text": [
          "De supportbot van een telecombedrijf handelt 120.000 chats per week af op model v1. Het team heeft een gefinetunede v2 die 60% goedkoper is en hetzelfde scoort op de offline evalset.",
          "De offline set heeft 400 vragen. Echte klanten vragen dingen die niemand heeft opgeschreven. De schakelaar omzetten zou een gok zijn, geen release."
        ],
        "metrics": [
          {
            "label": "Kosten v1",
            "value": "$9,2k / wk"
          },
          {
            "label": "Offline eval",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "chat",
          "chat"
        ]
      },
      {
        "title": "Shadow: v2 antwoordt, niemand ziet het",
        "text": [
          "Bij een <b>shadow deployment</b> kopieert de router elk echt request ook naar v2. Het antwoord van v1 gaat zoals gewoonlijk naar de klant; het antwoord van v2 wordt alleen opgeslagen.",
          "Klanten krijgen v2 nooit te zien, en toch wordt v2 getest op 100% van het echte verkeer. De enige kosten zijn de extra inference."
        ],
        "subs": {
          "v2": "shadow · antwoorden opgeslagen"
        },
        "flows": [
          "chat",
          "kopie"
        ]
      },
      {
        "title": "Vergelijk de paren, vind het gat",
        "text": [
          "In twee weken worden 240.000 antwoordparen vergeleken door een LLM-judge plus <b>regelchecks</b> (terugbetalingsbedragen, abonnementsnamen). v2 is bij 96% ervan even goed of beter.",
          "Maar bij factuurgeschillen noemt hij 23% van de keren een verkeerd terugbetalingsbedrag. Het team voegt 800 factuurvoorbeelden toe, traint opnieuw en draait weer shadow. Er werd geen enkele klant geraakt."
        ],
        "metrics": [
          {
            "label": "Gelijk of beter",
            "value": "96%"
          },
          {
            "label": "Factuurgeschillen",
            "value": "23% fout"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: 5% van de echte klanten",
        "text": [
          "Met facturatie gerepareerd beantwoordt v2 nu echt 5% van de klanten. Het team let op de getallen die ertoe doen: klantwaardering, escalaties naar mensen, latency, kosten.",
          "<b>Terugdraaien</b> gaat automatisch: als escalaties met meer dan 2 punten stijgen, stuurt de router iedereen binnen een minuut terug naar v1."
        ],
        "subs": {
          "v2": "canary · 5% live",
          "v1": "live · 95%"
        },
        "metrics": [
          {
            "label": "Escalaties",
            "value": "11,8% vs 12,1%"
          },
          {
            "label": "Auto-rollback",
            "value": "+2 pnt"
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Opschalen, houd de oude warm",
        "text": [
          "In een week gaat het aandeel naar 25%, 50%, 100%. v1 blijft nog twee weken gedeployed als <b>standby</b>, zodat terugdraaien een routerinstelling is, geen nieuwe deploy."
        ],
        "subs": {
          "v2": "live · 100%",
          "v1": "standby · 0%"
        },
        "labels": {
          "r-v2": "100% live",
          "r-v1": "standby"
        },
        "metrics": [
          {
            "label": "Weekkosten",
            "value": "$9,2k → $3,7k"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps: alles is een release",
        "text": [
          "Klassieke MLOps versioneert het model, zijn features en zijn trainingsdata. <b>LLMOps</b> voegt meer bewegende delen toe: de prompt, de retrievalindex, tooldefinities, guardrails en evals op basis van een judge.",
          "Elk daarvan veranderen kan antwoorden veranderen, dus ze gaan samen als één geversioneerde bundel door hetzelfde pad shadow → canary → opschalen. Zelfs een promptwijziging van één regel."
        ],
        "takeaway": "Test nieuwe modellen eerst in de schaduw op echt verkeer; behandel prompts en indexen ook als releases.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat is de belangrijkste eigenschap van een shadow deployment?",
        "options": [
          "Een klein deel van de klanten ziet het nieuwe model",
          "Het nieuwe model krijgt een kopie van echt verkeer, maar zijn antwoorden worden nooit aan klanten getoond",
          "Het nieuwe model draait alleen op de offline evalset",
          "Beide modellen antwoorden en de klant kiest er een"
        ],
        "why": "Shadow betekent echte input zonder enige blootstelling aan klanten. Het aan een klein deel van de gebruikers tonen is een canary, de volgende fase."
      },
      {
        "q": "Welke hiervan is een LLMOps-zorg die klassieke MLOps meestal niet heeft?",
        "options": [
          "De modelgewichten versioneren",
          "Latency monitoren",
          "Prompts en de retrievalindex versioneren als deel van een release",
          "Een slechte deployment terugdraaien"
        ],
        "why": "Prompts, retrievalindexen en tooldefinities veranderen het modelgedrag zonder de gewichten aan te raken, dus LLMOps moet ze versioneren en testen als code."
      }
    ]
  }
});
