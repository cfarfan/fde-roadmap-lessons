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
          "Met 33 ms per token duren 250 tokens zo'n 7,5 seconden. Decode, niet prefill, is hier het grootste deel van het wachten."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 33 ms ≈ 7,5 s"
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
          "Decode draait op de CPU",
          "De prompt wordt bij elke stap opnieuw gelezen",
          "Tokens worden op schijf opgeslagen"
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
          "Voor dit model houdt elk token zo'n 128 KB aan keys en values vast (32 lagen × 8 heads × 128 dims × 2 × 2 bytes). Een gesprek van 4.000 tokens houdt 0,5 GB vast zolang het loopt.",
          "Het aantal gelijktijdige gebruikers is dus ruwweg vrij geheugen gedeeld door tokens onderweg. Lange prompts verminderen direct hoeveel gebruikers erin passen."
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
          "Een simpele server reserveert vooraf voor elk request een blok voor de maximale lengte (8.192 tokens = 1 GB). Dat geeft 60 slots.",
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
          "GPU's zijn efficiënt als ze veel requests in één batch decoden. Een statische batch van 32 begint samen en eindigt samen.",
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
          "Het model is te klein",
          "KV-cachegeheugen, verspild door per request de maximale lengte te reserveren",
          "De netwerkkaart",
          "De tokenizer"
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
          "Twee derde van de kosten is input. Dubbele polistekst wegsnoeien brengt de prompt van 3.000 naar 1.800 tokens, en prompt caching rekent de vaste prefix van 1.200 tokens met korting.",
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
          "<b>Kwantisatie</b> slaat elk gewicht op in 4 bits in plaats van 16, met een schaalfactor per kleine groep gewichten. Het model krimpt naar zo'n 38 GB en past op één GPU, met ruimte voor KV-cache. Decode wordt ook sneller, omdat er per token minder bytes gelezen worden.",
          "Het is niet gratis: draai de evalset opnieuw. Hier daalt de score van 86,0% naar 84,9%, wat de klant voor deze workload accepteert."
        ],
        "subs": {
          "weights": "4-bit: ≈ 38 GB",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          {
            "label": "Grootte",
            "value": "140 → 38 GB"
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
          "Bij dit stabiele volume wint zelf hosten, en blijft de data ter plekke. Bij 50.000 requests per maand zou de API zo'n $400 kosten en zouden de GPU's grotendeels stilstaan. Volume en dataregels beslissen, niet smaak."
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
          "Voor veel gelijktijdige gebruikers gebruik je een serving engine gebouwd voor throughput: vLLM, SGLang of TensorRT-LLM, met paged attention en continuous batching.",
          "Voor een laptopdemo in een klantmeeting zonder internet draait Ollama een gekwantiseerd GGUF-bestand via llama.cpp op een CPU of kleine GPU. Geweldig voor één persoon, niet voor 2 miljoen requests."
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
        "q": "Een request heeft 2.000 input- en 500 outputtokens, geprijsd op $3 en $15 per miljoen. Wat kost het?",
        "options": [
          "$0,0060",
          "$0,0135",
          "$0,0315",
          "$0,0075"
        ],
        "why": "2.000 × $3/1M = $0,006 en 500 × $15/1M = $0,0075, dus $0,0135. Outputtokens zijn vaak het duurste deel."
      },
      {
        "q": "Je kwantiseert een model van 16-bit naar 4-bit. Wat moet je doen voordat je het uitrolt?",
        "options": [
          "Niets, de kwaliteit is identiek",
          "De evalset opnieuw draaien en bevestigen dat het kwaliteitsverlies acceptabel is",
          "Het vanaf nul opnieuw trainen",
          "Het contextvenster verdubbelen"
        ],
        "why": "Kwantisatie kost meestal een beetje kwaliteit, soms meer bij specifieke taken. Alleen je evalset vertelt je of dat acceptabel is."
      }
    ]
  }
});
