// Nederlands: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascade vs speech-to-speech, tegen een latencybudget",
    "summary": "Bouw een voice agent uit ASR, LLM en TTS, tel de milliseconden op en vergelijk hem met één speech-to-speech-model.",
    "nodes": {
      "caller": {
        "label": "Bellende patiënt",
        "sub": "\"Kan mijn gebitsreiniging naar vrijdag?\""
      },
      "asr": {
        "label": "ASR",
        "sub": "spraak → tekst, streaming",
        "tag": "spraak naar tekst"
      },
      "llm": {
        "label": "LLM",
        "sub": "beslist, roept de agenda aan"
      },
      "tts": {
        "label": "TTS",
        "sub": "tekst → spraak, streaming",
        "tag": "tekst naar spraak"
      },
      "s2s": {
        "label": "Speech-to-speech-model",
        "sub": "audio erin, audio eruit"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "tekst",
      "l-t": "tekst",
      "t-c": "audio terug",
      "c-s": "audio",
      "s-c": "audio"
    },
    "steps": [
      {
        "title": "Een telefoongesprek heeft een klok",
        "text": [
          "Een keten van 60 tandartspraktijken krijgt 9.000 telefoontjes per week om afspraken te maken en te verzetten. Ze willen dat een AI-agent die beantwoordt.",
          "In een gesprek reageren mensen binnen ongeveer een halve seconde. Na ruwweg 1,2 seconden stilte beginnen bellers \"Hallo?\" te zeggen. Dus de FDE stelt een doel: eerste geluid terug binnen <b>800 ms</b> nadat de beller klaar is."
        ],
        "metrics": [
          {
            "label": "Gesprekken / week",
            "value": "9.000"
          },
          {
            "label": "Doel",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Cascade, deel 1: spraak naar tekst",
        "text": [
          "Het klassieke ontwerp is een <b>cascade</b> van drie modellen. Eerst zet streaming ASR audio om in tekst terwijl de patiënt nog praat, en werkt zijn gok ongeveer elke 100 ms bij.",
          "Als de patiënt stopt, wacht het systeem zo'n 300 ms stilte om zeker te weten dat de beurt voorbij is (endpointing), en dan maakt de ASR de tekst definitief."
        ],
        "metrics": [
          {
            "label": "Wachttijd endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR definitief",
            "value": "100 ms"
          }
        ],
        "flows": [
          "audio"
        ]
      },
      {
        "title": "Cascade, deel 2: het LLM beslist",
        "text": [
          "Het transcript gaat met het gesprek tot nu toe naar het LLM. Dat beslist wat het moet doen, roept zo nodig de praktijkagenda aan en begint een antwoord te schrijven.",
          "Alleen de <em>eerste</em> tokens tellen mee voor het budget, want alles daarna wordt gestreamd. De time to first token is hier zo'n 350 ms."
        ],
        "metrics": [
          {
            "label": "Wachttijd endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR definitief",
            "value": "100 ms"
          },
          {
            "label": "Eerste token LLM",
            "value": "350 ms"
          }
        ],
        "flows": [
          "tekst"
        ]
      },
      {
        "title": "Cascade, deel 3: spreken, en dan optellen",
        "text": [
          "Streaming TTS zet de eerste woorden in zo'n 150 ms om in audio, en het netwerk voegt zo'n 100 ms toe. WebRTC (gebouwd voor realtime audio) houdt dat bij een slechte verbinding lager dan een gewone WebSocket.",
          "Totaal: zo'n 1.000 ms. Over budget, maar elke fase is zichtbaar en apart te tunen."
        ],
        "metrics": [
          {
            "label": "Endpoint + ASR",
            "value": "400 ms"
          },
          {
            "label": "LLM",
            "value": "350 ms"
          },
          {
            "label": "TTS + netwerk",
            "value": "250 ms"
          },
          {
            "label": "Totaal",
            "value": "≈ 1.000 ms"
          }
        ],
        "flows": [
          "tekst",
          "audio"
        ],
        "callout": "Eerste geluid na ≈ 1,0 s"
      },
      {
        "title": "Het alternatief: één speech-to-speech-model",
        "text": [
          "Een speech-to-speech-model hoort audio en antwoordt direct in audio. Geen overdrachten tussen modellen, dus antwoorden kunnen in 400–600 ms beginnen, en het hoort toon: een bezorgde patiënt klinkt bezorgd.",
          "Het addertje: er is geen tekst in het midden om te controleren of te loggen, exacte bewoording en tool calls zijn lastiger te sturen, en er zijn minder modellen om uit te kiezen, tegen een hogere prijs per minuut."
        ],
        "metrics": [
          {
            "label": "Eerste geluid",
            "value": "≈ 500 ms"
          },
          {
            "label": "Controle + audit",
            "value": "lastiger"
          }
        ],
        "flows": [
          "audio",
          "audio"
        ]
      },
      {
        "title": "Kies voor de use case",
        "text": [
          "Deze praktijk heeft betrouwbare agenda-acties nodig, exacte bewoording voor beleid en transcripten voor compliance-review. De FDE kiest de <b>cascade</b>, en is van plan de ontbrekende 200 ms terug te winnen met streamingtrucs (twee lessen verderop).",
          "Voor open, emotionele gesprekken met weinig tools kan speech-to-speech de betere keuze zijn."
        ],
        "takeaway": "Cascade = controle en zichtbaarheid; speech-to-speech = snelheid en natuurlijke toon. Budgetteer hoe dan ook elke milliseconde.",
        "flows": [
          "audio",
          "tekst",
          "tekst",
          "audio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Welk LLM-getal gaat in een streaming cascade het latencybudget voor spraak in?",
        "options": [
          "De totale tijd om het hele antwoord te genereren",
          "De tijd tot het eerste token",
          "Tokens per seconde, gemiddeld over een dag",
          "Modelgrootte in parameters"
        ],
        "why": "Het antwoord wordt naar TTS gestreamd, dus de beller hoort audio zodra de eerste tokens binnenkomen. De rest overlapt met het spreken."
      },
      {
        "q": "Waarom zou een gereguleerde klant een cascade verkiezen boven speech-to-speech?",
        "options": [
          "Het is altijd sneller",
          "Het produceert in elke fase tekst die gecontroleerd, gelogd en gestuurd kan worden",
          "Het heeft geen ASR nodig",
          "Het gaat beter om met emotie"
        ],
        "why": "De tekst in het midden geeft een audit trail en een plek om regels en exacte bewoording toe te passen. Snelheid en toon pleiten voor speech-to-speech."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Beurtwisseling: endpointing, barge-in, backchannels",
    "summary": "Beslis wanneer de beller klaar is, stop zodra hij onderbreekt, en negeer het \"mm-hm\".",
    "nodes": {
      "caller": {
        "label": "Beller",
        "sub": "\"Mijn klantnummer is 4471…\""
      },
      "vad": {
        "label": "Voice activity detector",
        "sub": "spraak of stilte?"
      },
      "turn": {
        "label": "Beurtdetector",
        "sub": "is de gedachte af?"
      },
      "llm": {
        "label": "LLM",
        "sub": "schrijft het antwoord"
      },
      "tts": {
        "label": "TTS-weergave",
        "sub": "spreekt tegen de beller"
      },
      "mem": {
        "label": "Gespreksgeheugen",
        "sub": "wat er echt gezegd is"
      }
    },
    "edges": {
      "c-v": "audio",
      "v-l": "500 ms stilte = klaar",
      "t-l": "beurt voorbij",
      "l-tts": "antwoord",
      "tts-c": "audio",
      "v-tts": "stop!",
      "tts-m": "gehoord deel"
    },
    "steps": [
      {
        "title": "Twee mensen, één telefoonlijn",
        "text": [
          "De factuurlijn van een energiebedrijf krijgt 5.000 telefoontjes per dag. Een telefoongesprek is <b>full duplex</b>: beide kanten kunnen tegelijk praten. Een agent in walkietalkiestijl (half duplex) die doof wordt terwijl hij praat, voelt robotachtig.",
          "Dus de agent moet steeds twee vragen beantwoorden: is de beller klaar? En onderbreekt hij me?"
        ],
        "metrics": [
          {
            "label": "Gesprekken / dag",
            "value": "5.000"
          }
        ],
        "flows": [
          "stem",
          "stem"
        ]
      },
      {
        "title": "Alleen stilte kapt mensen af",
        "text": [
          "De simpele regel: een voice activity detector wacht op 500 ms stilte en verklaart de beurt dan voorbij. Dat is snel, maar mensen pauzeren midden in een gedachte.",
          "De beller zegt \"Mijn klantnummer is 4471…\" en kijkt op de rekening. De agent valt in met \"Sorry, dat nummer is te kort.\" 14% van de gesprekken heeft zo'n onderbreking."
        ],
        "metrics": [
          {
            "label": "Gesprekken afgekapt",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "klaar?"
        ],
        "callout": "…9026 (te laat, de agent praat al)"
      },
      {
        "title": "Luister naar de woorden, niet alleen naar de stilte",
        "text": [
          "Een <b>beurtdetector</b>-model kijkt naar de woorden tot nu toe. \"Mijn klantnummer is 4471\" is duidelijk niet af, dus hij wacht tot 2 seconden. \"Ja, dat klopt.\" is compleet, dus de agent antwoordt al na 200 ms.",
          "De wachttijd kan zich ook aanpassen aan de spreker: snelle praters krijgen kortere timeouts, langzame en bedachtzame sprekers langere."
        ],
        "subs": {
          "caller": "\"…4471… 9026.\""
        },
        "metrics": [
          {
            "label": "Gesprekken afgekapt",
            "value": "14% → 2%"
          },
          {
            "label": "Pauze bij duidelijk einde",
            "value": "200 ms"
          }
        ],
        "flows": [
          "pauze",
          "klaar"
        ]
      },
      {
        "title": "Barge-in: meteen stoppen met praten",
        "text": [
          "De agent leest drie betaalopties voor. Halverwege de eerste zegt de beller \"die met automatische incasso\". Dat is een <b>barge-in</b>.",
          "De detector hoort spraak terwijl de agent praat en stuurt stop: de weergave stopt binnen zo'n 150 ms, het onafgemaakte antwoord van het LLM wordt geannuleerd en audio in de wachtrij wordt weggegooid."
        ],
        "subs": {
          "caller": "\"Die met incasso.\"",
          "tts": "midden in de zin gestopt"
        },
        "metrics": [
          {
            "label": "Stoptijd",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "spraak",
          "stop"
        ]
      },
      {
        "title": "Niet elk geluid is een onderbreking",
        "text": [
          "Een kuch, een tv of een beleefd \"mm-hm\" mag de agent niet stoppen. Die kleine \"ik luister\"-geluidjes zijn <b>backchannels</b>.",
          "Eis echte woorden en minstens zo'n 300 ms spraak voordat je stopt. Als de agent toch stopte en de beller zegt daarna niets, behandel het dan als een valse onderbreking en ga verder met de zin."
        ],
        "subs": {
          "caller": "\"mm-hm\"",
          "tts": "blijft praten"
        },
        "flows": [
          "mm-hm"
        ],
        "callout": "kort + geen echte woorden → negeren"
      },
      {
        "title": "Onthoud alleen wat de beller hoorde",
        "text": [
          "Na de barge-in had het LLM alle drie de opties geschreven, maar de beller hoorde maar de helft van de eerste. Als het geheugen de volledige tekst bewaart, zegt de agent later \"zoals ik al zei, optie drie…\", die de beller nooit heeft gehoord.",
          "Het weergaveonderdeel meldt precies waar het stopte, en het geheugen wordt daar afgekapt."
        ],
        "takeaway": "Goede beurtwisseling = wacht op afgeronde gedachten, stop direct bij echte onderbrekingen, negeer de rest.",
        "subs": {
          "mem": "ingekort tot het gehoorde deel"
        },
        "flows": [
          "knip"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bellers worden steeds afgekapt als ze lange nummers voorlezen. Wat is de beste oplossing?",
        "options": [
          "De stiltetimeout inkorten tot 200 ms",
          "Een beurtdetector gebruiken die ziet dat de zin niet af is en langer wacht",
          "Barge-in uitzetten",
          "Een sneller LLM gebruiken"
        ],
        "why": "Alleen stilte kan een pauze niet van een einde onderscheiden. Door naar de woorden te kijken wacht de agent alleen langer als de gedachte onvolledig is."
      },
      {
        "q": "Terwijl de agent praat, zegt de beller \"mm-hm\". Wat moet er gebeuren?",
        "options": [
          "Direct stoppen en vragen wat hij bedoelde",
          "Doorpraten: het is een backchannel, geen onderbreking",
          "Het gesprek beëindigen",
          "De zin opnieuw beginnen"
        ],
        "why": "Backchannels geven aan \"ik luister\". Ervoor stoppen maakt de agent schrikachtig."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Latency verbergen: chunking, streaming TTS, fillers",
    "summary": "Laat de agent snel klinken door vroeg te beginnen met praten en nooit dode stilte te laten vallen.",
    "nodes": {
      "caller": {
        "label": "Beller",
        "sub": "\"Ligt mijn herhaalrecept klaar?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "schrijft het antwoord"
      },
      "chunk": {
        "label": "Zinnenknipper",
        "sub": "stuurt elke zin door"
      },
      "tts": {
        "label": "TTS",
        "sub": "hele antwoord in één keer"
      },
      "api": {
        "label": "Apotheeksysteem",
        "sub": "recept opzoeken ≈ 2,5 s"
      },
      "filler": {
        "label": "Filler-audio",
        "sub": "\"Even voor je kijken…\""
      }
    },
    "edges": {
      "c-l": "transcript",
      "l-t": "heel antwoord",
      "l-ch": "tokens",
      "ch-t": "zin",
      "t-c": "audio",
      "l-api": "check_refill()",
      "f-c": "speelt nu"
    },
    "steps": [
      {
        "title": "Wachten op het hele antwoord is traag",
        "text": [
          "De receptenlijn van een apotheekketen. De eerste versie wacht op het volledige antwoord van het LLM (1,6 s) en zet het dan helemaal om in spraak (0,6 s). De beller hoort 2,4 seconden niets nadat hij is gestopt met praten.",
          "Bellers beoordelen snelheid op de <b>tijd tot de eerste audio</b>, niet op wanneer het laatste woord eindigt."
        ],
        "metrics": [
          {
            "label": "Tijd tot eerste audio",
            "value": "2,4 s"
          }
        ],
        "flows": [
          "alle tekst",
          "audio"
        ]
      },
      {
        "title": "Stuur de eerste zin zodra hij bestaat",
        "text": [
          "Een <b>zinnenknipper</b> zit tussen het LLM en TTS. Hij verzamelt tokens en geeft elke zin door zodra die eindigt, bij een punt of vraagteken, of bij een komma na zo'n twaalf woorden.",
          "Hij mag \"Dr. Patel\" of \"$12,50\" niet middendoor knippen. De eerste zin is na zo'n 350 ms klaar."
        ],
        "subs": {
          "tts": "één zin tegelijk"
        },
        "metrics": [
          {
            "label": "Eerste zin klaar",
            "value": "350 ms"
          }
        ],
        "flows": [
          "tokens",
          "zin 1"
        ]
      },
      {
        "title": "Streaming TTS spreekt terwijl hij synthetiseert",
        "text": [
          "Een streaming TTS-model begint audio te sturen vanaf de eerste woorden van de zin, in kleine frames, in plaats van eerst de hele zin te renderen. De audio begint zo'n 120 ms nadat de tekst binnenkomt.",
          "Nu begint het antwoord na ongeveer een halve seconde, terwijl de rest van het antwoord nog wordt geschreven."
        ],
        "subs": {
          "tts": "streaming audioframes",
          "caller": "hoort het antwoord beginnen"
        },
        "metrics": [
          {
            "label": "Tijd tot eerste audio",
            "value": "2,4 s → 0,55 s"
          }
        ],
        "flows": [
          "tekst",
          "audio"
        ]
      },
      {
        "title": "Een trage tool call betekent dode stilte",
        "text": [
          "\"Ligt mijn herhaalrecept klaar?\" vraagt om een opzoeking in het apotheeksysteem, en die duurt zo'n 2,5 seconden. Het LLM kan pas antwoorden als die terugkomt.",
          "Aan de telefoon klinkt 2,5 seconden stilte als een weggevallen verbinding. Bellers zeggen \"Hallo?\", wat de beurtdetector vervolgens in de war brengt."
        ],
        "subs": {
          "caller": "\"…Hallo?\""
        },
        "metrics": [
          {
            "label": "Stilte",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "opzoeken",
          "resultaat"
        ]
      },
      {
        "title": "Vul het gat met een natuurlijke zin",
        "text": [
          "Als een tool call begint en naar verwachting langer dan zo'n seconde duurt, speel dan een kort vooraf opgenomen zinnetje af: \"Even voor je kijken.\" Het kost geen LLM-tijd en vult het wachten eerlijk op.",
          "Wissel een paar zinnetjes af zodat het niet ingeblikt klinkt, en voeg bij een lange opzoeking een voortgangsregel toe zoals \"Ik ben het nog aan het ophalen.\""
        ],
        "subs": {
          "caller": "hoort \"Even voor je kijken…\""
        },
        "metrics": [
          {
            "label": "Dode stilte",
            "value": "2,5 s → 0,3 s"
          }
        ],
        "flows": [
          "filler",
          "opzoeken"
        ]
      },
      {
        "title": "Begin met denken voordat de beller klaar is",
        "text": [
          "<b>Speculative generation</b> start het LLM op het gedeeltelijke transcript terwijl endpointing nog beslist of de beller klaar is. Praat hij door, dan wordt het concept weggegooid.",
          "Het bespaart nog zo'n 200 ms, ten koste van wat verspilde tokens. Samen krijgen deze trucs de cascade onder het doel van 800 ms."
        ],
        "takeaway": "Je kunt het systeem niet altijd sneller maken, maar je kunt het altijd eerder laten beginnen met praten.",
        "metrics": [
          {
            "label": "Voice-to-voice",
            "value": "≈ 750 ms"
          },
          {
            "label": "Extra tokens",
            "value": "+8%"
          }
        ],
        "flows": [
          "deels",
          "concept",
          "go"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een voice agent geeft correcte antwoorden, maar bellers klagen dat hij traag aanvoelt. Het volledige antwoord genereren duurt 3 seconden. Wat helpt het meest?",
        "options": [
          "Een groter model",
          "Het antwoord per zin knippen en naar een streaming TTS streamen",
          "De audiokwaliteit verlagen",
          "Wachten op het volledige antwoord en dan sneller praten"
        ],
        "why": "Ervaren snelheid is de tijd tot de eerste audio. Door de eerste zin te streamen begint de agent na zo'n halve seconde te praten."
      },
      {
        "q": "Wanneer is een fillerzin de juiste zet?",
        "options": [
          "Vóór elk antwoord",
          "Als een tool call naar verwachting langer dan zo'n seconde duurt",
          "Alleen als de beller boos is",
          "In plaats van de vraag te beantwoorden"
        ],
        "why": "Fillers verbergen echt wachten. Bij elke beurt gebruikt klinken ze robotachtig en voegen ze vertraging toe."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Van telefoonlijn naar productie: SIP, overdracht, evals",
    "summary": "Koppel de agent aan echte telefoongesprekken, draag met context over aan een mens en meet hem in productie.",
    "nodes": {
      "caller": {
        "label": "Bestuurder na ongeluk",
        "sub": "belt de schadelijn"
      },
      "carrier": {
        "label": "Telecomprovider",
        "sub": "SIP-trunk"
      },
      "media": {
        "label": "Media-gateway",
        "sub": "telefoonaudio ↔ agentstream"
      },
      "agent": {
        "label": "Voice agent",
        "sub": "ASR · LLM · TTS + tools"
      },
      "human": {
        "label": "Schadebehandelaar",
        "sub": "krijgt gesprek + samenvatting"
      },
      "sim": {
        "label": "Gesimuleerde bellers",
        "sub": "500 testpersona's"
      },
      "evals": {
        "label": "Evals + metrics",
        "sub": "elk gesprek gescoord"
      },
      "trace": {
        "label": "Gesprekstrace",
        "sub": "audio + tekst + timings"
      }
    },
    "edges": {
      "c-ca": "gesprek",
      "ca-m": "SIP + RTP",
      "m-a": "audio",
      "a-h": "warme overdracht",
      "s-ca": "testgesprekken",
      "a-e": "transcripten",
      "e-t": "inzoomen"
    },
    "steps": [
      {
        "title": "Hoe een telefoongesprek je agent bereikt",
        "text": [
          "Een autoverzekeraar wil een agent op zijn schadelijn: 4.000 gesprekken per dag, veel vanaf de vluchtstrook. Het gesprek gaat van het telefoonnetwerk naar een provider, die het via <b>SIP</b> doorstuurt naar je systeem.",
          "SIP is de signalering: wie er belt, welk audioformaat gebruikt wordt, ophangen. De audio zelf stroomt apart als <b>RTP</b>-pakketten, elk met 20 ms geluid."
        ],
        "metrics": [
          {
            "label": "Gesprekken / dag",
            "value": "4.000"
          },
          {
            "label": "Telefoonaudio",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "ring",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Verbind telefoonaudio met de agent",
        "text": [
          "De media-gateway zet de smalbandige telefoonaudio om in de stream die je ASR verwacht, en zet TTS-audio weer om in RTP. Hij geeft ook toetsaanslagen (DTMF) door als schone events.",
          "Voor een polisnummer van 12 cijfers wint \"toets het in op je toetsenblok\" het van spraakherkenning langs een winderige snelweg."
        ],
        "flows": [
          "audio",
          "audio"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Draag over aan een mens, met context",
        "text": [
          "De bestuurder vertelt dat een passagier gewond is. Het beleid zegt dat letsel naar een mens gaat. De agent roept zijn overdrachtstool aan en doet een <b>warme overdracht</b>: hij haalt de schadebehandelaar aan de lijn en stuurt eerst een samenvatting naar diens scherm.",
          "Naam, polis, locatie, voertuigen, gemeld letsel, wat er al verzameld is. De bestuurder hoeft het verhaal nooit te herhalen."
        ],
        "metrics": [
          {
            "label": "Overdrachten met samenvatting",
            "value": "100%"
          }
        ],
        "flows": [
          "gesprek + samenvatting"
        ],
        "callout": "Polis 40-17… · A2 afrit 12 · 1 passagier gewond"
      },
      {
        "title": "Test met gesimuleerde bellers vóór de lancering",
        "text": [
          "Vóór go-live bellen 500 gesimuleerde bellers in via het echte telefoonpad: een boze bestuurder, een zwaar accent, snelweglawaai, iemand die het verkeerde polisnummer geeft.",
          "Een LLM-judge beoordeelt elk transcript tegen de verwachte uitkomst. De eerste run slaagt voor 87%, en de fouten worden een lijst met fixes."
        ],
        "metrics": [
          {
            "label": "Geslaagd (gesimuleerd)",
            "value": "87%"
          }
        ],
        "flows": [
          "gesprek",
          "score"
        ]
      },
      {
        "title": "Meet wat ertoe doet in productie",
        "text": [
          "Live volgt het team een paar getallen per dag: taak voltooid (claim correct aangemaakt), overdrachtspercentage, voice-to-voice-latency op p50 en p95, onderbrekingen per gesprek en kosten per minuut.",
          "p95 telt zwaarder dan het gemiddelde: bij het traagste gesprek op de 20 hangen bellers op."
        ],
        "metrics": [
          {
            "label": "Taak voltooid",
            "value": "91%"
          },
          {
            "label": "Overdrachten",
            "value": "18%"
          },
          {
            "label": "Latency p95",
            "value": "1,1 s"
          },
          {
            "label": "Kosten / min",
            "value": "$0,09"
          }
        ],
        "flows": [
          "gesprek"
        ]
      },
      {
        "title": "Debug een slecht gesprek via zijn trace",
        "text": [
          "Er werd een claim aangemaakt voor een \"Kia Nero\". De trace van dat gesprek toont per beurt de audio, wat de ASR hoorde, wat het LLM zag en deed, en hoe lang elke stap duurde.",
          "Oorzaak: de ASR kende de modelnaam niet. Oplossing: geef voertuignamen extra gewicht in de ASR-woordenlijst en bevestig kernfeiten terug (\"een Kia Niro uit 2021, klopt dat?\")."
        ],
        "takeaway": "Een voice agent is een telefoonsysteem plus een AI: plan de telefonie, de overdracht aan mensen en de evals vanaf dag één.",
        "flows": [
          "gesprek 7731"
        ],
        "callout": "beurt 6 · ASR: \"Kia Nero\" ✕"
      }
    ],
    "quiz": [
      {
        "q": "Wat vervoeren SIP en RTP elk bij een telefoongesprek met een voice agent?",
        "options": [
          "SIP vervoert audio, RTP het transcript",
          "SIP zet het gesprek op en beëindigt het; RTP vervoert de audiopakketten",
          "Beide vervoeren audio in verschillende codecs",
          "SIP is voor mobiel, RTP voor vaste lijnen"
        ],
        "why": "SIP is signalering (wie, hoe, ophangen). RTP vervoert het eigenlijke geluid in kleine getimede pakketten."
      },
      {
        "q": "Wat maakt een overdracht aan een mens \"warm\" in plaats van koud?",
        "options": [
          "Hij gaat sneller",
          "De mens krijgt de context (een samenvatting) vóór of terwijl de beller erbij komt, zodat de beller zichzelf niet hoeft te herhalen",
          "De agent blijft voor altijd aan de lijn",
          "De beller wordt eerst in de wacht gezet"
        ],
        "why": "De waarde van een warme overdracht is het overdragen van context. Een koude overdracht verplaatst alleen het gesprek."
      }
    ]
  }
});
