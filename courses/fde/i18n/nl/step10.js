// Nederlands: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode en time to first token",
    "summary": "Splits één trage response in zijn twee fasen en zie welke hefboom elke fase versnelt.",
    "nodes": {
      "rep": {
        "label": "Callcentermedewerker",
        "sub": "wacht op een suggestie"
      },
      "app": {
        "label": "Assist-service",
        "sub": "bouwt de prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6.000 tokens: regels + transcript + docs"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "leest alle 6.000 tokens tegelijk",
        "tag": "fase 1"
      },
      "kv": {
        "label": "KV-cache",
        "sub": "keys + values per token"
      },
      "decode": {
        "label": "Decode",
        "sub": "één token per stap",
        "tag": "fase 2"
      },
      "draft": {
        "label": "Draftmodel",
        "sub": "klein, raadt 4 tokens vooruit"
      }
    },
    "edges": {
      "r-a": "gesprek eindigt",
      "p-a": "6k tokens",
      "a-p": "prompt",
      "p-kv": "opslaan",
      "p-d": "eerste token",
      "kv-d": "lezen",
      "d-a": "tokens",
      "a-r": "stream",
      "dr-d": "gokken"
    },
    "steps": [
      {
        "title": "\"De suggestie verschijnt pas als de beller heeft opgehangen\"",
        "text": [
          "Het callcenter van een bank gebruikt een assistent die de medewerker het volgende antwoord voorstelt. Elk request heeft een prompt van 6.000 tokens en krijgt zo'n 250 tokens terug. Het duurt 8,4 seconden, dus medewerkers negeren het.",
          "Om het te repareren moet je weten waar die 8,4 seconden heen gaan. Elke LLM-response heeft twee fasen met heel verschillende kosten."
        ],
        "takeaway": "Traag is niet één probleem. Zoek uit welke fase traag is.",
        "metrics": [
          {
            "label": "Totale tijd",
            "value": "8,4 s"
          }
        ],
        "flows": [
          "start",
          "6k"
        ]
      },
      {
        "title": "Fase 1, prefill: lees de hele prompt in één keer",
        "text": [
          "Bij <b>prefill</b> verwerkt het model alle 6.000 inputtokens parallel in één grote doorgang. De GPU is druk met rekenen, dus prefill is <em>compute-bound</em>.",
          "Het eindigt met het eerste outputtoken. De tijd tot dan is de <b>time to first token (TTFT)</b>, en die groeit met de promptlengte."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          }
        ],
        "flows": [
          "6k"
        ]
      },
      {
        "title": "Prefill vult ook de KV-cache",
        "text": [
          "Tijdens het lezen van de prompt berekent elke laag een key en een value voor elk token. Die worden opgeslagen in de <b>KV-cache</b>, zodat ze nooit opnieuw berekend hoeven te worden.",
          "Zonder de cache zou elk nieuw outputtoken betekenen dat alle 6.000 inputtokens opnieuw gelezen worden."
        ],
        "metrics": [
          {
            "label": "Cachegrootte",
            "value": "≈ 0,8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Fase 2, decode: één token tegelijk",
        "text": [
          "Bij <b>decode</b> produceert het model één token per stap. Elke stap leest alle modelgewichten en de KV-cache uit het GPU-geheugen om een klein beetje te rekenen, dus decode is <em>memory-bandwidth-bound</em>.",
          "Met 30 ms per token duren 250 tokens zo'n 7,5 seconden. Decode, niet prefill, is hier het grootste deel van het wachten."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7,5 s"
          }
        ],
        "flows": [
          "1e",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Repareer elke fase met de juiste hefboom",
        "text": [
          "Decode: vraag om 3 korte suggesties in bullets in plaats van een alinea (250 → 80 tokens), en <b>stream</b> tokens zodat de medewerker begint te lezen zodra het eerste binnenkomt.",
          "Prefill: de eerste 4.000 tokens (regels en voorbeelden) zijn elke keer gelijk, dus <b>prompt caching</b> hergebruikt hun KV-cache en de TTFT daalt."
        ],
        "subs": {
          "prompt": "4.000 gecachete + 2.000 nieuwe tokens"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,35 s"
          },
          {
            "label": "Totaal",
            "value": "≈ 3 s"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Verder gaan: speculative decoding en fasen scheiden",
        "text": [
          "<b>Speculative decoding</b>: een klein draftmodel raadt de volgende 4 tokens en het grote model controleert alle 4 in één doorgang. Als de gokken kloppen, krijg je meerdere tokens voor de prijs van één stap, met dezelfde output.",
          "Op grotere schaal draaien teams prefill en decode op aparte GPU-pools (<b>disaggregation</b>), zodat lange prompts het decoden van andere gebruikers niet ophouden."
        ],
        "takeaway": "Promptlengte bepaalt de TTFT; outputlengte bepaalt de totale tijd.",
        "metrics": [
          {
            "label": "Versnelling decode",
            "value": "≈ 2×"
          }
        ],
        "flows": [
          "4 tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De TTFT is prima (0,4 s), maar volledige antwoorden duren 9 seconden. Welke wijziging helpt het meest?",
        "options": [
          "Meer van de prompt cachen",
          "Om kortere outputs vragen en die streamen",
          "Meer documenten aan de prompt toevoegen",
          "Een grotere GPU alleen voor prefill gebruiken"
        ],
        "why": "De tijd zit in decode, en die schaalt met het aantal outputtokens. Minder tokens, gestreamd, lost zowel de echte als de ervaren latency op."
      },
      {
        "q": "Waarom wordt decode meestal begrensd door geheugenbandbreedte en niet door rekenkracht?",
        "options": [
          "Elke stap rekent weinig, maar moet alle gewichten en de KV-cache uit het geheugen lezen",
          "Decode gebruikt rekenwerk met lage precisie, dat de GPU trager draait dan prefill",
          "De prompt wordt bij elke stap opnieuw gelezen",
          "De KV-cache staat in CPU-geheugen en wordt elke stap naar de GPU gekopieerd"
        ],
        "why": "Eén token per stap betekent heel weinig rekenwerk per gelezen byte, dus de geheugensnelheid bepaalt het tempo."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Veel gebruikers bedienen: KV-cachegeheugen, paged attention en continuous batching",
    "summary": "Zie waarom GPU-geheugen, niet rekenkracht, begrenst hoeveel gebruikers één GPU kan bedienen, en hoe servers in vLLM-stijl die grens verhogen.",
    "nodes": {
      "queue": {
        "label": "Request-wachtrij",
        "sub": "400 medewerkers, chat + zoeken"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "bepaalt wie draait"
      },
      "weights": {
        "label": "Modelgewichten",
        "sub": "8B params × 2 bytes = 16 GB"
      },
      "kv": {
        "label": "KV-cache",
        "sub": "~60 GB vrij"
      },
      "batch": {
        "label": "Lopende batch",
        "sub": "requests decoden samen"
      },
      "out": {
        "label": "Gebruikers",
        "sub": "gestreamde tokens"
      }
    },
    "edges": {
      "q-s": "wachtend",
      "s-b": "toelaten",
      "b-kv": "lezen / schrijven"
    },
    "groups": {
      "gpu": "Eén GPU van 80 GB"
    },
    "steps": [
      {
        "title": "Eén GPU, 400 gebruikers: wat is de grens?",
        "text": [
          "Een fabrikant host zelf een open model van 8B op één GPU van 80 GB voor 400 interne gebruikers. De gewichten nemen 16 GB in. De resterende ~60 GB bepaalt hoeveel gesprekken tegelijk kunnen draaien.",
          "Dat vrije geheugen bevat de KV-cache, en die loopt veel sneller vol dan de meeste mensen verwachten."
        ],
        "takeaway": "Na de gewichten bepaalt de KV-cache hoeveel gebruikers erin passen.",
        "metrics": [
          {
            "label": "Gewichten",
            "value": "16 GB"
          },
          {
            "label": "Vrij voor KV",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "Elk token dat onderweg is, kost geheugen",
        "text": [
          "Voor dit model houdt elk token zo'n 128 KB aan keys en values vast (32 lagen × 8 KV heads × 128 dims × 2 × 2 bytes). Een gesprek van 4.000 tokens houdt 0,5 GB vast zolang het loopt.",
          "Het aantal gelijktijdige gebruikers is dus ruwweg vrij geheugen gedeeld door <b>tokens onderweg</b>. Lange prompts verminderen direct hoeveel gebruikers erin passen."
        ],
        "subs": {
          "kv": "128 KB per token"
        },
        "metrics": [
          {
            "label": "Chat van 4k tokens",
            "value": "0,5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Naïeve allocatie verspilt het grootste deel",
        "text": [
          "Een simpele server reserveert vooraf voor elk request een blok voor de <b>maximale lengte</b> (8.192 tokens = 1 GB). Dat geeft 60 slots.",
          "Maar het gemiddelde request gebruikt maar 1.500 tokens, dus zo'n 80% van het gereserveerde geheugen staat leeg terwijl nieuwe gebruikers in de wachtrij staan."
        ],
        "subs": {
          "kv": "60 slots, ~80% gereserveerd maar leeg",
          "queue": "140 wachtend"
        },
        "metrics": [
          {
            "label": "Gelijktijdig",
            "value": "60"
          },
          {
            "label": "Geheugen verspild",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged attention: alloceer in kleine pagina's",
        "text": [
          "<b>Paged attention</b> splitst de KV-cache in kleine blokken (elk 16 tokens) die worden uitgedeeld naarmate een request groeit, zoals pagina's virtueel geheugen in een besturingssysteem. Blokken hoeven niet naast elkaar te liggen.",
          "De verspilling daalt naar een paar procent, en dezelfde 60 GB bevat nu zo'n 300 gemiddelde gesprekken."
        ],
        "subs": {
          "kv": "pagina's van 16 tokens, ~300 chats",
          "queue": "0 wachtend"
        },
        "metrics": [
          {
            "label": "Gelijktijdig",
            "value": "~300"
          },
          {
            "label": "Geheugen verspild",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static batching: iedereen wacht op de traagste",
        "text": [
          "GPU's zijn efficiënt als ze veel requests in één batch decoden. Een <b>statische batch</b> van 32 begint samen en eindigt samen.",
          "Als één request 900 tokens schrijft en de meeste 40, staan de klaar zijnde slots leeg tot het lange request klaar is, en kunnen nieuwe requests niet aansluiten."
        ],
        "subs": {
          "batch": "29 van 32 slots leeg, wachten op 1"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "1.100 tok/s"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching: elke stap in- en uitstappen",
        "text": [
          "Bij <b>continuous batching</b> kijkt de scheduler na elke decodestap: klaar zijnde requests stappen uit, wachtende stappen meteen in. De batch blijft vol.",
          "Servers zoals vLLM combineren dit standaard met paged attention. Op dezelfde GPU ging de throughput van 1.100 naar zo'n 3.900 tokens per seconde."
        ],
        "takeaway": "Paged attention past meer gebruikers in; continuous batching houdt de GPU met hen bezig.",
        "subs": {
          "batch": "slots elke stap bijgevuld"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "3.900 tok/s"
          },
          {
            "label": "Mediane wachttijd",
            "value": "< 0,3 s"
          }
        ],
        "flows": [
          "req",
          "erbij",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Gebruikers melden lange wachtrijen bij een zelf gehost model, maar de GPU-rekenkracht wordt maar voor 30% gebruikt. Wat is de waarschijnlijkste grens?",
        "options": [
          "De modelgewichten, die het grootste deel van de 80 GB innemen",
          "KV-cachegeheugen, verspild door per request de maximale lengte te reserveren",
          "De netwerkbandbreedte tussen de gebruikers en de GPU-server",
          "De tokenizer, die vóór elk request op de CPU draait"
        ],
        "why": "Als geheugen per request op maximale lengte wordt gereserveerd, heeft de GPU al lang geen ruimte meer voor gebruikers voordat de rekenkracht op is."
      },
      {
        "q": "Wat verandert continuous batching?",
        "options": [
          "Het maakt elk token sneller te berekenen",
          "Requests kunnen na elke decodestap in de batch stappen of eruit gaan",
          "Het comprimeert de modelgewichten",
          "Het cachet antwoorden op herhaalde vragen"
        ],
        "why": "Slots die vrijkomen door klaar zijnde requests worden direct opnieuw gevuld, dus de GPU wacht nooit op het traagste request in een vaste batch."
      }
    ]
  },
  "inference-optimization-tricks": {
    "title": "Vier hendels voor snellere, goedkopere inference",
    "summary": "Het zelf gehoste model van een reisbureau is traag en duur; trek één voor één aan vier hendels en zie welke meter elk ervan beweegt.",
    "nodes": {
      "app": {
        "label": "Support-app",
        "sub": "8k in, 300 uit"
      },
      "model": {
        "label": "70B-model",
        "sub": "16-bit op 2 GPU's"
      },
      "lat": {
        "label": "Latency",
        "sub": "TTFT 1,5 s, totaal 10,5 s"
      },
      "cost": {
        "label": "Kosten",
        "sub": "2 GPU's ≈ $3.600/mnd"
      },
      "quant": {
        "label": "Quantization",
        "sub": "16 → 4 bits",
        "tag": "hendel 1"
      },
      "spec": {
        "label": "Draftmodel",
        "sub": "speculative decoding",
        "tag": "hendel 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "tegels in on-chip geheugen",
        "tag": "hendel 3"
      },
      "prefix": {
        "label": "Prefix cache",
        "sub": "prompt van 3.000 tokens hergebruikt",
        "tag": "hendel 4"
      }
    },
    "edges": {
      "a-m": "request",
      "m-l": "snelheid",
      "m-c": "rekening",
      "q-m": "4-bit gewichten",
      "s-m": "gokken",
      "f-m": "attention in tegels",
      "p-m": "KV hergebruikt"
    },
    "steps": [
      {
        "title": "\"Te traag, en te duur\"",
        "text": [
          "Een reisbureau draait een open 70B-model op twee eigen GPU's. Elk request stuurt een prompt van 8.000 tokens en krijgt een antwoord van 300 tokens. Medewerkers wachten 10,5 seconden; finance ziet $3.600 per maand.",
          "Je hebt vier <b>hendels</b>, en elk beweegt een andere meter. Vraag eerst welk getal pijn doet."
        ],
        "takeaway": "Benoem het getal dat pijn doet: eerste token, totale tijd of kosten.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 s"
          },
          {
            "label": "Totaal",
            "value": "10,5 s"
          },
          {
            "label": "Kosten",
            "value": "$3.600/mnd"
          }
        ],
        "flows": [
          "req",
          "10,5 s",
          "$"
        ]
      },
      {
        "title": "Hendel 1: quantization verkleint de rekening",
        "text": [
          "<b>Quantization</b> zag je in stap 0: gewichten van 16 bit worden 4 bit, dus 140 GB krimpt tot zo'n 40 GB en het model past op één GPU. De rekening halveert.",
          "Decode wordt ook sneller (30 → 20 ms per token), omdat elk token minder bytes leest. Draai de evals opnieuw: de kwaliteit zakt een beetje."
        ],
        "subs": {
          "model": "4-bit op 1 GPU",
          "cost": "1 GPU ≈ $1.800/mnd",
          "lat": "TTFT 1,5 s, totaal 7,5 s"
        },
        "metrics": [
          {
            "label": "Gewichten",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Totaal",
            "value": "7,5 s"
          },
          {
            "label": "Kosten",
            "value": "$1.800/mnd"
          }
        ],
        "flows": [
          "4-bit",
          "$"
        ]
      },
      {
        "title": "Hendel 2: een klein model gokt, het grote checkt",
        "text": [
          "Bij <b>speculative decoding</b> gokt een klein draftmodel de volgende 4 tokens. Het 70B-model checkt alle 4 in één pass, houdt het juiste begin en verbetert zelf de eerste misser.",
          "Hier raken zo'n 3 van de 4 gokken, dus decode loopt ≈ 2× sneller. De tekst is identiek aan wat het grote model alleen zou schrijven."
        ],
        "subs": {
          "lat": "TTFT 1,5 s, totaal 4,5 s"
        },
        "metrics": [
          {
            "label": "Per token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Totaal",
            "value": "4,5 s"
          }
        ],
        "flows": [
          "4 gokken",
          "houd 3 + 1"
        ],
        "callout": "\"je vlucht naar Lissabon\" ✓✓✓ ✗ → houd 3, verbeter 1"
      },
      {
        "title": "Hendel 3: FlashAttention houdt attention op de chip",
        "text": [
          "Attention vergelijkt elk prompttoken met elk ander: 8.000 tokens betekent 64 miljoen scores per head. Gewone code schrijft ze allemaal naar GPU-geheugen en leest ze weer terug.",
          "<b>FlashAttention</b> berekent ze in kleine tegels in snel on-chip geheugen en slaat nooit de volledige tabel op. Zelfde wiskunde, veel minder geheugenverkeer, dus prefill wordt sneller."
        ],
        "subs": {
          "lat": "TTFT 1,0 s, totaal 4,0 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 → 1,0 s"
          },
          {
            "label": "Totaal",
            "value": "4,0 s"
          }
        ],
        "flows": [
          "tegel",
          "1,0 s"
        ]
      },
      {
        "title": "Hendel 4: lees de gedeelde prompt nooit opnieuw",
        "text": [
          "De eerste 3.000 tokens van elke prompt zijn dezelfde boekingsregels. Met <b>prefix caching</b> bewaart de server hun KV-cache na het eerste request, en latere requests verwerken alleen de 5.000 nieuwe tokens.",
          "Op je eigen server bedient één gecachte kopie de hele dag elke medewerker."
        ],
        "takeaway": "Zelfde prefix bij elk request? Cache hem één keer.",
        "subs": {
          "lat": "TTFT 0,6 s, totaal 3,6 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,6 s"
          },
          {
            "label": "Totaal",
            "value": "3,6 s"
          }
        ],
        "flows": [
          "req",
          "KV 3k"
        ]
      },
      {
        "title": "Welke hendel bij welke klacht",
        "text": [
          "\"De rekening is te hoog\" of \"het past niet\": quantization. \"Antwoorden verschijnen traag\": speculative decoding. \"Lange documenten zijn traag\": FlashAttention. \"Het eerste woord duurt eeuwen\" met een gedeelde prompt: prefix caching.",
          "Engines zoals vLLM bieden alle vier. Jouw taak: <b>eerst meten</b>, dan aan de juiste trekken."
        ],
        "takeaway": "Meet TTFT, totale tijd en kosten, en trek dan aan de hendel die het getal beweegt dat pijn doet.",
        "metrics": [
          {
            "label": "Totaal",
            "value": "10,5 → 3,6 s"
          },
          {
            "label": "TTFT",
            "value": "1,5 → 0,6 s"
          },
          {
            "label": "Kosten",
            "value": "$3.600 → $1.800/mnd"
          }
        ],
        "flows": [
          "4-bit",
          "4 gokken",
          "tegel",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Het zelf gehoste model van een advocatenkantoor toont het eerste woord na 0,3 s, maar samenvattingen van contracten van 600 tokens zijn pas na 15 s klaar. Het GPU-budget is prima. Welke hendel eerst?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "Grotere batches op de GPU"
        ],
        "why": "De tijd zit in decode, één token per pass. Speculative decoding haalt meerdere tokens per pass van het grote model, met dezelfde output."
      },
      {
        "q": "De 50 interne bots van een bank beginnen allemaal met dezelfde compliance-prompt van 5.000 tokens, en het eerste token duurt 2 s. Wat helpt het meest?",
        "options": [
          "Prefix caching",
          "Quantization naar 4-bit",
          "Speculative decoding",
          "Om kortere antwoorden vragen"
        ],
        "why": "Een traag eerste token plus een identieke lange prefix betekent herhaald prefill-werk. De KV van de prefix cachen slaat dat bij elk request over."
      }
    ]
  },
  "inference-engines": {
    "title": "Kies de inference engine op basis van waar hij draait",
    "summary": "Een energiebedrijf serveert één 8B-model op drie manieren: llama.cpp op een offline laptop, SGLang voor agents die een prompt delen, TensorRT-LLM voor het verkeer tijdens een stormnacht.",
    "nodes": {
      "rule": {
        "label": "Vraag eerst",
        "sub": "Hardware? Verkeer? Kennis team?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "gefinetuned · 16 GB op 16-bit"
      },
      "build": {
        "label": "Engine-build",
        "sub": "voegt kernels samen, FP8",
        "tag": "compileerstap"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "4-bit GGUF · 4,9 GB",
        "tag": "engine"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "RadixAttention-prefixcache",
        "tag": "engine"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "gebouwd voor H100 · FP8",
        "tag": "engine"
      },
      "tech": {
        "label": "Storingsmonteur",
        "sub": "laptop, geen internet",
        "tag": "offline"
      },
      "agents": {
        "label": "Agentplatform",
        "sub": "40 agents, zelfde 3k-prompt",
        "tag": "intern"
      },
      "pub": {
        "label": "Storingschat",
        "sub": "stormpieken: 2.000 gebruikers",
        "tag": "publiek"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "veel agents",
      "d-pub": "pieken",
      "m-l": "GGUF, 4,9 GB",
      "m-s": "gewichten",
      "b-t": "engine"
    },
    "steps": [
      {
        "title": "Eén model, drie plekken om het te draaien",
        "text": [
          "Een energiebedrijf heeft een 8B-model gefinetuned op zijn reparatiehandleidingen. Het wil het op drie plekken: laptops van monteurs bij onderstations zonder bereik, 40 interne agents, en een publieke storingschat die piekt tijdens stormen.",
          "De <b>inference engine</b> is de software die de gewichten laadt en tokens serveert. Geen enkele engine past bij alle drie."
        ],
        "takeaway": "Zelfde gewichten, verschillende engines: kies op basis van waar hij draait.",
        "metrics": [
          {
            "label": "Model",
            "value": "8B · 16 GB"
          },
          {
            "label": "Deployments",
            "value": "3"
          }
        ],
        "flows": [
          "?",
          "?",
          "?"
        ]
      },
      {
        "title": "Laptop, geen internet: llama.cpp",
        "text": [
          "Bij het onderstation is er geen cloud. llama.cpp draait op de CPU of Apple silicon van de laptop vanuit één <b>GGUF</b>-bestand: de gewichten gequantized naar 4 bits, van 16 GB naar zo'n 4,9 GB.",
          "Eén monteur krijgt zo'n 25 tokens per seconde, volledig offline. Perfect voor één gebruiker, niet gebouwd voor honderden."
        ],
        "subs": {
          "tech": "≈ 25 tok/s · 1 gebruiker"
        },
        "metrics": [
          {
            "label": "Snelheid",
            "value": "≈ 25 tok/s"
          },
          {
            "label": "Gebruikers",
            "value": "1"
          },
          {
            "label": "Netwerk",
            "value": "niet nodig"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "\"Hier is geen bereik, en hij antwoordt toch.\""
      },
      {
        "title": "40 agents, één gedeelde prompt: SGLang",
        "text": [
          "Elke agent-call begint met dezelfde 3.000 tokens aan regels en toolschema's, plus zo'n 200 nieuwe. <b>RadixAttention</b> van SGLang bewaart prefixen in een boom van KV-cache, dus elke call hergebruikt de gedeelde 3.000 en doet prefill op alleen zijn eigen 200.",
          "Zijn snelle constrained decoding houdt ook de JSON van de agents geldig."
        ],
        "takeaway": "Veel calls met een gedeelde prefix? Gebruik een engine die hem hergebruikt.",
        "subs": {
          "agents": "≈ 4.000 tok/s · 40 agents"
        },
        "metrics": [
          {
            "label": "Prefill per call",
            "value": "3.200 → 200 tok"
          },
          {
            "label": "Throughput",
            "value": "≈ 4.000 tok/s"
          }
        ],
        "flows": [
          "req",
          "JSON"
        ],
        "callout": "3.000 van de 3.200 tokens al gecachet"
      },
      {
        "title": "Stormnacht: compileer met TensorRT-LLM",
        "text": [
          "Als er een storm toeslaat, springt de publieke chat naar 2.000 gebruikers op een vaste vloot van 4 H100-GPU's. TensorRT-LLM, de compiler van NVIDIA, doet een <b>engine-build</b> voor precies die GPU.",
          "Hij voegt veel kleine GPU-operaties samen tot minder kernels en slaat de gewichten op in FP8, wat ze halveert tot zo'n 8 GB."
        ],
        "metrics": [
          {
            "label": "GPU's",
            "value": "4 × H100"
          },
          {
            "label": "Gewichten",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "gewichten",
          "H100-engine"
        ]
      },
      {
        "title": "Hoogste throughput, meer werk voor ops",
        "text": [
          "De gecompileerde engine streamt zo'n 24.000 tokens per seconde naar 2.000 gebruikers, ongeveer 30% meer dan een standaardopzet op dezelfde kaarten.",
          "De prijs: een nieuwe fine-tune, een nieuw GPU-type of een engine-upgrade betekent telkens een <b>rebuild</b> en een nieuwe test. Vertel de klant dat ze een team nodig hebben dat zich thuisvoelt in NVIDIA-tooling."
        ],
        "subs": {
          "pub": "≈ 24.000 tok/s · 2.000 gebruikers"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "≈ 24.000 tok/s"
          },
          {
            "label": "Werk voor ops",
            "value": "hoog"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Nieuwe gewichten of nieuwe GPU = rebuild"
      },
      {
        "title": "Kies op hardware, verkeer en team",
        "text": [
          "Zelfde 8B-model, drie engines. Voordat je er een noemt, vraag je de klant naar <b>hardware, verkeer en team</b>: waarop het draait, hoeveel gebruikers en hoeveel gedeelde prompt, en wie het gaat beheren.",
          "Als niets ergens bijzonders op wijst, is vLLM de gangbare standaard. Benchmark daarna op hun eigen prompts."
        ],
        "takeaway": "Kies de engine op basis van de hardware, het verkeer en het team dat hem gaat draaien.",
        "metrics": [
          {
            "label": "Laptop",
            "value": "25 tok/s · 1"
          },
          {
            "label": "Agents",
            "value": "4k tok/s · 40"
          },
          {
            "label": "Publiek",
            "value": "24k tok/s · 2.000"
          }
        ],
        "flows": [
          "25",
          "4k",
          "24k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een mijnbouwbedrijf wil zijn 8B-model op robuuste laptops diep in een mijn zonder netwerk, één inspecteur per laptop. Welke engine past?",
        "options": [
          "TensorRT-LLM op een H100-vloot",
          "SGLang, voor hergebruik van prefixen",
          "llama.cpp met een 4-bit GGUF-bestand",
          "Elke engine, zolang hij streamt"
        ],
        "why": "Offline, één gebruiker, bescheiden hardware: llama.cpp draait een gequantized GGUF-model lokaal op een CPU of Apple silicon. Server-engines gaan uit van een GPU-machine en veel gebruikers."
      },
      {
        "q": "Een advocatenkantoor draait 200 review-agents die allemaal met dezelfde instructies van 5.000 tokens beginnen, op gehuurde GPU's waarvan het type om de paar maanden verandert. Beste eerste keuze?",
        "options": [
          "SGLang, zodat de gedeelde prefix van 5.000 tokens wordt hergebruikt",
          "TensorRT-LLM, voor de hoogste throughput",
          "llama.cpp op de laptop van elke advocaat"
        ],
        "why": "De gedeelde prefix is de grote winst, en SGLang hergebruikt hem zonder build per GPU. Vaak van GPU-type wisselen zou frequente rebuilds van TensorRT-LLM betekenen."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API of zelf hosten? Kwantisatie en kosten per request",
    "summary": "Reken de kosten van één request uit en beslis dan wanneer kwantiseren en zelf een open model draaien de moeite waard is.",
    "nodes": {
      "app": {
        "label": "Claims-app",
        "sub": "2M requests / maand"
      },
      "api": {
        "label": "Gehoste API",
        "sub": "$3 in / $15 uit per 1M tokens"
      },
      "vllm": {
        "label": "vLLM-server",
        "sub": "open 70B-model, jouw GPU's"
      },
      "weights": {
        "label": "Modelgewichten",
        "sub": "70B × 16-bit = 140 GB"
      },
      "evals": {
        "label": "Evalset",
        "sub": "baseline 86,0%"
      },
      "laptop": {
        "label": "Ollama op een laptop",
        "sub": "GGUF via llama.cpp"
      }
    },
    "edges": {
      "a-api": "3.000 in + 300 uit",
      "a-v": "zelfde request",
      "v-w": "laadt",
      "w-e": "kwaliteit checken",
      "a-l": "demo's, dev"
    },
    "steps": [
      {
        "title": "Prijs eerst één request",
        "text": [
          "De claims-app van een verzekeraar stuurt 2 miljoen requests per maand, elk ongeveer 3.000 input- en 300 outputtokens. Tegen $3 per miljoen inputtokens en $15 per miljoen outputtokens:",
          "3.000 × $3/1M + 300 × $15/1M = $0,009 + $0,0045 = <b>$0,0135 per request</b>, of zo'n $27.000 per maand. Dat ene getal stuurt elke latere beslissing."
        ],
        "takeaway": "Kosten per request × volume is het getal waar het financeteam van de klant naar vraagt.",
        "metrics": [
          {
            "label": "Per request",
            "value": "$0,0135"
          },
          {
            "label": "Per maand",
            "value": "$27.000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Goedkoopste hefboom: stuur minder tokens",
        "text": [
          "Twee derde van de kosten is input. <b>Dubbele polistekst wegsnoeien</b> brengt de prompt van 3.000 naar 1.800 tokens, en prompt caching rekent de vaste prefix van 1.200 tokens met korting.",
          "Nog voordat je over GPU's praat, daalt de rekening met zo'n 40%, zonder kwaliteitsverlies op de evalset."
        ],
        "labels": {
          "a-api": "1.800 in (1.200 gecachet) + 300 uit"
        },
        "metrics": [
          {
            "label": "Per request",
            "value": "≈ $0,008"
          },
          {
            "label": "Per maand",
            "value": "≈ $16.000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Zelf hosten: het model moet passen",
        "text": [
          "Sommige claims bevatten medische dossiers die in het datacenter van de verzekeraar moeten blijven, dus je overweegt een open model van 70B op vLLM te draaien.",
          "Met 16 bits per gewicht hebben 70B parameters 140 GB nodig alleen al om te laden, nog vóór enige KV-cache. Dat zijn twee GPU's van 80 GB per kopie van het model."
        ],
        "flows": [
          "req",
          "laden"
        ],
        "callout": "140 GB > één GPU van 80 GB"
      },
      {
        "title": "Kwantisatie: minder bits per gewicht",
        "text": [
          "<b>Kwantisatie</b> slaat elk gewicht op in 4 bits in plaats van 16, met een schaalfactor per kleine groep gewichten. Het model krimpt naar zo'n 40 GB, past op één GPU met ruimte voor KV-cache, en decode wordt sneller.",
          "Draai de evalset opnieuw: de score daalt van 86,0% naar 84,9%, en de klant accepteert dat."
        ],
        "subs": {
          "weights": "4-bit: ≈ 40 GB",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          {
            "label": "Grootte",
            "value": "140 → 40 GB"
          },
          {
            "label": "Kwaliteit",
            "value": "−1,1 pnt"
          }
        ],
        "flows": [
          "run"
        ]
      },
      {
        "title": "Vergelijk de volledige maandkosten",
        "text": [
          "Twee GPU's (elk één model, voor redundantie en pieken) tegen zo'n $2,50 per uur is ruwweg $3.600 per maand, plus een deel van een engineer om ze te beheren.",
          "Bij dit stabiele volume wint zelf hosten, en blijft de data ter plekke. Bij 50.000 requests per maand zou de API zo'n $400 kosten en zouden de GPU's grotendeels stilstaan. <b>Volume en dataregels beslissen</b>, niet smaak."
        ],
        "subs": {
          "vllm": "2 GPU's, ≈ $3.600 / maand"
        },
        "metrics": [
          {
            "label": "API (ingekort)",
            "value": "≈ $16.000/mnd"
          },
          {
            "label": "Zelf hosten",
            "value": "≈ $3.600/mnd + beheer"
          }
        ]
      },
      {
        "title": "Kies de engine voor de klus",
        "text": [
          "Voor veel gelijktijdige gebruikers gebruik je een van de throughput-engines uit de vorige les, zoals vLLM.",
          "Voor een laptopdemo in een klantmeeting zonder internet draait <b>Ollama</b> een gekwantiseerd GGUF-bestand via llama.cpp op een CPU of kleine GPU. Geweldig voor één persoon, niet voor 2 miljoen requests."
        ],
        "takeaway": "Snoei eerst tokens; host zelf als volume of dataregels het rechtvaardigen; controleer altijd opnieuw de kwaliteit.",
        "flows": [
          "prod",
          "demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een request heeft 1.000 input- en 600 outputtokens, geprijsd op $3 en $15 per miljoen. Wat kost het?",
        "options": [
          "$0,0030",
          "$0,0120",
          "$0,0168",
          "$0,0090"
        ],
        "why": "1.000 × $3/1M = $0,003 en 600 × $15/1M = $0,009, dus $0,012. Outputtokens zijn vaak het duurste deel."
      },
      {
        "q": "Je kwantiseert een model van 16-bit naar 4-bit. Wat moet je doen voordat je het uitrolt?",
        "options": [
          "Niets, want 4-bit houdt de kwaliteit binnen de ruis",
          "De evalset opnieuw draaien en bevestigen dat het kwaliteitsverlies acceptabel is",
          "Het in 4-bit finetunen om de verloren kwaliteit terug te winnen",
          "Checken of het op één GPU past, want grootte is het enige risico"
        ],
        "why": "Kwantisatie kost meestal een beetje kwaliteit, soms meer bij specifieke taken. Alleen je evalset vertelt je of dat acceptabel is."
      }
    ]
  }
});
