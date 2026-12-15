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
          "Deze praktijk heeft betrouwbare agenda-acties nodig, exacte bewoording voor beleid en transcripten voor compliance-review. De FDE kiest de <b>cascade</b>, en is van plan de ontbrekende 200 ms terug te winnen met streamingtrucs (verderop in deze stap).",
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
  "voice-duplex-turn-detection": {
    "title": "Full-duplex luisteren en een beurtwachttijd die zich aanpast",
    "summary": "De agent van de tandartspraktijken leert de patiënt te horen terwijl hij praat, en \"klaar\" te bepalen uit woorden, toon, het tempo van de beller en de vraag die hij net stelde.",
    "nodes": {
      "caller": {
        "label": "Patiënt",
        "sub": "\"Kan ik een reiniging boeken?\""
      },
      "mic": {
        "label": "Luisterstroom",
        "sub": "mic → ASR"
      },
      "spk": {
        "label": "Spreekstroom",
        "sub": "TTS → telefoonlijn"
      },
      "turn": {
        "label": "Beurtdetector",
        "sub": "stilte ≥ 300 ms = klaar"
      },
      "llm": {
        "label": "Boekingsagent",
        "sub": "LLM + praktijkagenda"
      }
    },
    "edges": {
      "c-m": "stem",
      "m-l": "transcript",
      "m-t": "audio + woorden",
      "l-t": "wat ik vroeg",
      "l-s": "antwoord",
      "s-c": "stem",
      "s-m": "echo weg"
    },
    "steps": [
      {
        "title": "Half duplex: een walkietalkie aan de telefoon",
        "text": [
          "De cascade van de 60 tandartspraktijken werkt. Versie één is <b>half duplex</b>: de agent luistert óf praat, nooit allebei. Terwijl hij vrije tijden voorleest, staat zijn microfoon uit.",
          "Halverwege zegt de patiënt \"Nee, donderdag!\". Niemand hoort het, en de agent leest toch alle zes de tijden op dinsdag voor."
        ],
        "subs": {
          "mic": "UIT tijdens praten"
        },
        "metrics": [
          {
            "label": "Mic tijdens praten",
            "value": "uit"
          },
          {
            "label": "Tijden voorgelezen",
            "value": "6 van 6"
          }
        ],
        "flows": [
          "tijden dinsdag",
          "tijd 1…6",
          "\"Nee, donderdag!\""
        ]
      },
      {
        "title": "Full duplex: luister terwijl je praat",
        "text": [
          "<b>Full duplex</b> draait beide stromen tegelijk. De spreekstroom leest de tijden voor terwijl de luisterstroom de patiënt blijft horen, dus \"Nee, donderdag!\" komt na tijd 2 binnen en de agent kan van dag wisselen.",
          "Eén addertje: de mic vangt ook de eigen stem van de agent op. Echo cancellation haalt die eraf, anders onderbreekt de agent zichzelf."
        ],
        "takeaway": "Een telefoongesprek is full duplex, dus je agent moet dat ook zijn.",
        "subs": {
          "mic": "altijd aan"
        },
        "metrics": [
          {
            "label": "Mic tijdens praten",
            "value": "aan"
          },
          {
            "label": "Tijden voorgelezen",
            "value": "2 van 6"
          }
        ],
        "flows": [
          "tijd 2",
          "\"Nee, donderdag!\"",
          "donderdag",
          "echo"
        ]
      },
      {
        "title": "Is de patiënt klaar? Tel de stilte",
        "text": [
          "Nu moet de agent beslissen wanneer een beurt eindigt. De simpele manier is <b>op basis van stilte</b>: 300 ms stilte betekent klaar, zoals in het latencybudget. Een patiënt die even een pasje zoekt, wordt afgekapt; maak het een seconde en elk antwoord begint te laat.",
          "Zeg het de praktijk eerlijk: één vaste timer is óf onbeleefd óf traag."
        ],
        "subs": {
          "caller": "\"Mijn nummer is 555…\" (zoekt pasje)"
        },
        "metrics": [
          {
            "label": "Wachten voor elk antwoord",
            "value": "300 ms"
          },
          {
            "label": "Gesprekken met afkappen",
            "value": "9%"
          }
        ],
        "flows": [
          "\"mijn nummer is 555…\"",
          "300 ms stil",
          "klaar?"
        ]
      },
      {
        "title": "Luister naar de woorden en de melodie",
        "text": [
          "<b>Modelgebaseerde</b> beurtdetectie: een klein model leest de woorden en de prosodie, dus toonhoogte en tempo. \"Mijn nummer is 555…\" met vlakke toon is niet af, dus hij blijft luisteren.",
          "\"Donderdag is goed.\" met dalende toon is duidelijk klaar, dus de agent antwoordt na zo'n 200 ms in plaats van 300."
        ],
        "subs": {
          "turn": "woorden + toon → P(klaar)",
          "caller": "\"Donderdag is goed.\""
        },
        "labels": {
          "m-t": "woorden + toon"
        },
        "metrics": [
          {
            "label": "Wachten bij duidelijk einde",
            "value": "300 → 200 ms"
          },
          {
            "label": "Gesprekken met afkappen",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "\"Donderdag is goed.\" ↘",
          "klaar 94%"
        ],
        "callout": "\"555…\" vlak → 12% klaar: blijf luisteren"
      },
      {
        "title": "Dynamic endpointing: pas je aan de spreker aan",
        "text": [
          "Het model heeft nog steeds een vangnet nodig: een stiltelimiet. <b>Dynamic endpointing</b> stelt die per beller in op basis van diens eigen pauzes.",
          "Een patiënt van 82 die midden in een zin zo'n seconde pauzeert, krijgt een limiet van 1,4 s; een snelle prater die in korte stoten antwoordt, krijgt 450 ms. Niemand wordt afgekapt, niemand wacht voor niets."
        ],
        "subs": {
          "caller": "trage prater · pauzes ≈ 1 s",
          "turn": "limiet: 1.400 ms"
        },
        "metrics": [
          {
            "label": "Limiet, deze beller",
            "value": "1,4 s"
          },
          {
            "label": "Limiet, snelle beller",
            "value": "450 ms"
          }
        ],
        "flows": [
          "pauze ≈ 1 s",
          "tempo"
        ]
      },
      {
        "title": "Pas je aan de vraag die je net stelde aan",
        "text": [
          "De agent weet wat hij vroeg, dus hij vertelt het de detector. Na \"Wat is uw woonadres?\" pauzeren mensen tussen straat, plaats en postcode: tel er zo'n 800 ms bij op. Na \"Past 15.00 uur?\" is een \"ja\" meteen compleet: omlaag naar 200 ms.",
          "Die <b>vraagcontext</b> brengt het afkappen terug tot zo'n 1%."
        ],
        "takeaway": "Luister terwijl je praat, beoordeel \"klaar\" op woorden en toon, en laat de wachttijd passen bij de persoon en de vraag.",
        "subs": {
          "turn": "\"adres?\" → +800 ms",
          "caller": "\"Iepstraat 14… Utrecht…\""
        },
        "metrics": [
          {
            "label": "Na \"adres?\"",
            "value": "+800 ms"
          },
          {
            "label": "Na \"15.00 uur?\"",
            "value": "200 ms"
          },
          {
            "label": "Gesprekken met afkappen",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "gevraagd: adres",
          "\"Iepstraat 14… Utrecht…\"",
          "klaar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De agent van een bank voor het activeren van passen vraagt om het 16-cijferige kaartnummer. Bellers lezen het voor in groepjes van vier met zo'n seconde ertussen, en de agent valt in na het eerste groepje. Wat verander je?",
        "options": [
          "Maak de agent half duplex zodat hij niet onderbroken kan worden",
          "Verlaag de stiltelimiet naar 200 ms voor elke vraag",
          "Geef die vraag een langere wachttijd, en laat een beurtmodel zien dat 4 van 16 cijfers niet af is",
          "Stap over op een sneller LLM"
        ],
        "why": "De vraag vertelt je dat er een lang antwoord vol pauzes aankomt. Verleng de wachttijd alleen voor die vraag, en laat de woorden bepalen wanneer het echt af is."
      },
      {
        "q": "De voice-conciërge van een hotel noemt acht restaurants op. Gasten zeggen \"wacht, de tweede!\" maar hij gaat door tot het eind. Wat ontbreekt er?",
        "options": [
          "Full-duplex audio: de mic moet open blijven terwijl de agent praat",
          "Een langere stiltedrempel",
          "Een groter taalmodel",
          "Kortere restaurantnamen"
        ],
        "why": "Een half-duplex agent is doof terwijl hij praat. Full duplex (met echo cancellation) laat hem midden in een zin horen en reageren."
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
  "voice-pauses-unfinished-input": {
    "title": "Pauzes en onaf invoer: kap de beller niet af",
    "summary": "Bellers stoppen om na te denken of lezen een nummer in stukjes voor; leer wanneer stilte \"klaar\" betekent en wanneer \"ik ben nog bezig\".",
    "nodes": {
      "s1": {
        "label": "Deel 1",
        "sub": "\"Eh… even zoeken…\"",
        "tag": "beller zegt"
      },
      "s2": {
        "label": "Deel 2",
        "sub": "\"…OK, het is—\" (overstemd)",
        "tag": "beller zegt"
      },
      "s3": {
        "label": "Deel 3",
        "sub": "\"0142.\"",
        "tag": "beller zegt"
      },
      "d1": {
        "label": "Gat 1: antwoorden?",
        "sub": "> 2 s stil → antwoord",
        "tag": "beslissing"
      },
      "d2": {
        "label": "Gat 2: antwoorden?",
        "sub": "6 van 10 cijfers → wacht",
        "tag": "beslissing"
      },
      "agent": {
        "label": "Stem agent",
        "sub": "\"Sorry, dat verstond ik niet.\""
      },
      "noise": {
        "label": "Straatlawaai",
        "sub": "luidspreker langs de weg"
      },
      "rule": {
        "label": "Endpointingregels",
        "sub": "stopwoord aan het eind → geen antwoord na 2 s"
      }
    },
    "edges": {
      "g1": "3,5 s stil",
      "g2": "2,2 s stil",
      "s1-d1": "stilte",
      "s2-d2": "stilte",
      "d1-a": "antwoord",
      "s3-a": "compleet"
    },
    "steps": [
      {
        "title": "Waarom de agent nog steeds invalt",
        "text": [
          "Terug bij de factuurlijn van het energiebedrijf: de beurtdetector bracht het afkappen terug tot 2%, zo'n 100 gesprekken per dag. Je luistert er 40 terug. De meeste zijn bellers die hun telefoonnummer of e-mailadres wijzigen.",
          "Elke wachttijd eindigt nog op een vaste <b>stiltedrempel</b>: hooguit 2 s stilte, dan praat de agent. \"Eh… even zoeken…\" plus 3,5 s zoeken kost de beurt."
        ],
        "metrics": [
          {
            "label": "Afgekapte gesprekken",
            "value": "2% ≈ 100 / dag"
          }
        ],
        "flows": [
          "2 s stil",
          "antwoord"
        ]
      },
      {
        "title": "Een lawaaierige lijn maakt het erger",
        "text": [
          "Sommige bellers staan op de luidspreker naast een drukke weg. Om te voorkomen dat verkeer als spraak telt, is de <b>gevoeligheid</b> van de spraakdetector omlaag gezet.",
          "Nu valt een zacht \"hmm…\" eronder en telt als stilte, dus de klok van 2 s start te vroeg. Bij deze gesprekken gebeurt afkappen zo'n drie keer zo vaak."
        ],
        "subs": {
          "s1": "\"Eh… hmm… even zoeken…\"",
          "d1": "zacht \"hmm\" gehoord als stilte"
        },
        "metrics": [
          {
            "label": "Afkappen bij lawaai",
            "value": "≈ 3× stille lijn"
          }
        ],
        "flows": [
          "verkeer",
          "\"hmm\" = stil"
        ]
      },
      {
        "title": "\"Eh\" betekent \"ik ben nog aan het woord\"",
        "text": [
          "\"Eh\", \"even kijken\", \"momentje\" zijn <b>stopwoorden</b>: de beller houdt de beurt vast, hij geeft hem niet af. Eindigt het transcript op zo'n woord, dan geldt de regel van 2 s niet: de agent blijft luisteren.",
          "Controleer of je speech-to-text stopwoorden bewaart; sommige modellen laten ze standaard weg, en dan gaat deze regel nooit af."
        ],
        "takeaway": "Een stopwoord aan het eind van een zin is een \"wacht\", geen \"jouw beurt\".",
        "subs": {
          "s1": "\"Eh… even zoeken…\"",
          "s2": "\"…OK, hier is het.\"",
          "d1": "stopwoord → blijf luisteren",
          "agent": "(stil, luistert)"
        },
        "metrics": [
          {
            "label": "Antwoord na stopwoord",
            "value": "2 s → nog niet"
          }
        ],
        "flows": [
          "eh…",
          "praat nog"
        ]
      },
      {
        "title": "Een lange stilte krijgt een duwtje, geen overname",
        "text": [
          "Soms duurt het zoeken 7 seconden. Na 6 s stilte speelt de agent een <b>zachte prompt</b> af: \"Neem gerust de tijd, ik ben er nog.\" Hij vraagt niets nieuws en begint geen ander onderwerp, dus de beller gaat gewoon verder.",
          "Pas na een tweede, langere stilte vraagt hij \"Bent u er nog?\""
        ],
        "subs": {
          "s2": "\"Gevonden! Het is…\"",
          "d1": "6 s stil → zachte prompt",
          "agent": "\"Neem gerust de tijd.\"",
          "rule": "stopwoord → blijf luisteren · 6 s stil → zachte prompt"
        },
        "labels": {
          "g1": "7 s stil",
          "d1-a": "zachte prompt"
        },
        "metrics": [
          {
            "label": "Duwtje na",
            "value": "6 s"
          }
        ],
        "flows": [
          "6 s stil",
          "duwtje"
        ]
      },
      {
        "title": "Telefoonnummers komen in stukjes",
        "text": [
          "De beller leest het nieuwe nummer van een scherm: \"415…\" (2,5 s) \"555…\" (2,2 s) \"0142.\" Elk stukje klinkt op zich af.",
          "Maar de agent vroeg om een Amerikaans nummer, dus hij kent het <b>verwachte formaat</b>: 10 cijfers. Bij 3 of 6 blijft hij luisteren; bij 10 antwoordt hij."
        ],
        "subs": {
          "s1": "\"Het is 415…\"",
          "s2": "\"555…\"",
          "d1": "3 van 10 cijfers → wacht",
          "agent": "\"415-555-0142, klopt dat?\"",
          "rule": "stopwoord → blijf luisteren · 6 s stil → zachte prompt · formaat niet compleet → wacht"
        },
        "labels": {
          "g1": "2,5 s stil",
          "g2": "2,2 s stil"
        },
        "metrics": [
          {
            "label": "Cijfers gehoord",
            "value": "10 / 10"
          }
        ],
        "flows": [
          "415",
          "555",
          "10 / 10"
        ]
      },
      {
        "title": "Gespelde e-mailadressen: wacht op de hele vorm",
        "text": [
          "E-mail werkt net zo. \"j, o, n… apenstaartje…\" heeft nog geen domein, en \"gmail… punt…\" nog geen einde. De agent wacht door elke pauze heen tot hij naam, @ en einde heeft.",
          "Daarna doet hij een <b>read-back</b>: hij spelt het adres terug zodat de beller een verkeerde letter kan verbeteren voordat het wordt opgeslagen."
        ],
        "takeaway": "Stilte is een hint, geen oordeel: stopwoorden houden de beurt vast, het verwachte formaat zegt wanneer invoer af is, lange pauzes krijgen een zacht duwtje.",
        "subs": {
          "s1": "\"j, o, n… apenstaartje…\"",
          "s2": "\"gmail… punt…\"",
          "s3": "\"com.\"",
          "d1": "nog geen domein → wacht",
          "d2": "nog geen einde → wacht",
          "agent": "\"j-o-n at gmail.com?\""
        },
        "labels": {
          "g1": "2,4 s stil",
          "g2": "3 s stil"
        },
        "metrics": [
          {
            "label": "Afgekapte gesprekken",
            "value": "2% → ≈ 0,5%"
          }
        ],
        "flows": [
          "wacht",
          "wacht",
          "teruglezen"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De agent van een apotheek vraagt om een receptnummer van 7 cijfers. De beller zegt \"48… 21…\" en is 2,5 s stil terwijl hij het etiket leest. Wat moet de agent doen?",
        "options": [
          "Antwoorden \"Sorry, dat nummer is te kort\"",
          "De stiltedrempel verlagen zodat hij sneller reageert",
          "Blijven luisteren: hij heeft 4 van 7 cijfers, dus de invoer is niet af",
          "De beller vragen opnieuw te beginnen, langzamer"
        ],
        "why": "Als je het verwachte formaat kent, betekent een onvolledige waarde dat de beller niet klaar is, hoe lang de pauze ook duurt."
      },
      {
        "q": "Een beller zegt \"Hmm, ik pak even mijn pasje…\" en is 8 seconden stil. Wat moet de agent na zo'n 6 seconden doen?",
        "options": [
          "Stil blijven, hoe lang het ook duurt",
          "\"Neem gerust de tijd, ik ben er nog\" zeggen en blijven luisteren",
          "Ophangen: de lijn is waarschijnlijk weggevallen",
          "De volgende vraag stellen om het gesprek gaande te houden"
        ],
        "why": "Een zachte prompt stelt de beller gerust dat de lijn nog leeft, zonder de beurt van hem af te pakken."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Omgaan met onderbrekingen: detecteren, stoppen, inkorten, herstellen",
    "summary": "De factuuragent wordt onderbroken midden in een terugbetaling: onderscheid echte spraak van een kuchje, val snel stil, onthoud alleen wat gehoord is, en ga verder na loos alarm.",
    "nodes": {
      "caller": {
        "label": "Beller",
        "sub": "factuurlijn, op luidspreker"
      },
      "gate": {
        "label": "Onderbrekingspoort",
        "sub": "echte spraak of ruis?"
      },
      "llm": {
        "label": "LLM",
        "sub": "schreef 3 zinnen"
      },
      "tts": {
        "label": "TTS-speler",
        "sub": "spreekt zin 1 van 3"
      },
      "mem": {
        "label": "Geheugen",
        "sub": "gespreksgeschiedenis"
      }
    },
    "edges": {
      "l-t": "antwoordtekst",
      "t-c": "audio",
      "c-g": "mic-audio",
      "g-t": "stop + flush",
      "g-l": "stream stoppen",
      "l-m": "heel antwoord",
      "t-m": "gehoord deel"
    },
    "steps": [
      {
        "title": "De tekst loopt ver voor op de stem",
        "text": [
          "Terug bij de factuurlijn van het energiebedrijf. De agent legt een terugbetaling uit in 3 zinnen: \"We zagen dat u te veel heeft betaald. Daarom storten we $84,20 terug op uw kaart. Het staat er binnen 5 werkdagen op.\"",
          "Het LLM schreef alles in 0,6 s, maar het uitspreken duurt zo'n 7,5 s. <b>Gegenereerd is niet gehoord</b>, en dat verschil telt."
        ],
        "metrics": [
          {
            "label": "Geschreven",
            "value": "0,6 s"
          },
          {
            "label": "Uitgesproken",
            "value": "≈ 7,5 s"
          }
        ],
        "flows": [
          "zin",
          "audio"
        ]
      },
      {
        "title": "Detecteren: een kuchje is geen beurt",
        "text": [
          "De mic van de beller blijft open terwijl de agent praat. Eerst een kuchje: 120 ms, geen woorden. De <b>onderbrekingspoort</b> negeert het, net als een \"mm-hm\".",
          "Dan \"Wacht, welke kaart?\": zo'n 450 ms spraak en 3 woorden van de ASR. Beide regels kloppen (minstens ≈ 300 ms spraak, plus echte woorden), dus het is een echte onderbreking."
        ],
        "subs": {
          "caller": "\"Wacht, welke kaart?\""
        },
        "metrics": [
          {
            "label": "Kuchje",
            "value": "120 ms · negeren"
          },
          {
            "label": "Spraak",
            "value": "450 ms · 3 woorden"
          }
        ],
        "flows": [
          "kuchje",
          "\"welke kaart?\""
        ]
      },
      {
        "title": "Stoppen: stil in minder dan 200 ms",
        "text": [
          "De synthese pauzeren is niet genoeg: de speler heeft al zo'n 2 s gerenderde audio klaarstaan. De poort zegt hem te stoppen en die buffer te <b>flushen</b>, en stopt de LLM-stream zodat er geen tokens meer verbruikt worden.",
          "De beller hoort de agent in zo'n 180 ms stilvallen, en dat voelt als een beleefd persoon die ophoudt met praten."
        ],
        "subs": {
          "tts": "gestopt op 3,4 s"
        },
        "metrics": [
          {
            "label": "Tijd tot stilte",
            "value": "≈ 180 ms"
          },
          {
            "label": "Audio weggegooid",
            "value": "≈ 2 s"
          }
        ],
        "flows": [
          "stop",
          "stoppen"
        ]
      },
      {
        "title": "De valkuil: het geheugen houdt alle 3 zinnen",
        "text": [
          "Standaard wordt het hele LLM-antwoord in de <b>gespreksgeschiedenis</b> opgeslagen. Maar de beller hoorde maar 1,5 zin, en het bedrag zat in de helft die hij miste.",
          "Bij de volgende beurt antwoordt de agent \"de kaart eindigend op 1142, voor de $84,20 die ik noemde\". De beller hoorde nooit $84,20, en vertrouwt het gesprek niet meer."
        ],
        "subs": {
          "mem": "heeft alle 3 zinnen"
        },
        "metrics": [
          {
            "label": "Opgeslagen",
            "value": "3 zinnen"
          },
          {
            "label": "Gehoord",
            "value": "1,5"
          }
        ],
        "flows": [
          "alle 3 zinnen"
        ],
        "callout": "\"…$84,20 terug op uw kaart\" (nooit gehoord)"
      },
      {
        "title": "Inkorten: sla alleen op wat is afgespeeld",
        "text": [
          "De speler meldt zijn <b>afspeelpositie</b>: gestopt op 3,4 s. Tijdstempels per woord vertalen dat naar \"Daarom storten we—\". Het geheugen houdt zin 1 plus dat stukje, gemarkeerd als onderbroken.",
          "Nu weet het LLM dat het bedrag nooit genoemd is, en antwoordt ermee: \"Uw Visa eindigend op 1142. De terugbetaling is $84,20.\""
        ],
        "takeaway": "Het geheugen bevat wat de beller hoorde, niet wat het model schreef.",
        "subs": {
          "mem": "ingekort op 3,4 s"
        },
        "metrics": [
          {
            "label": "Opgeslagen",
            "value": "1,5 zin"
          },
          {
            "label": "Gehoord",
            "value": "1,5"
          }
        ],
        "flows": [
          "1,5 zin"
        ],
        "callout": "\"…Daarom storten we—\" [onderbroken op 3,4 s]"
      },
      {
        "title": "Herstellen: het was maar een kuchje",
        "text": [
          "Een ander gesprek: een keelschraapje met een \"eh\" komt door de poort en de agent stopt. Dan 1 s stilte en geen nieuwe woorden. Dat was een <b>valse onderbreking</b>.",
          "Wacht niet in stilte en begin niet het hele antwoord opnieuw. Pak de afgebroken zin weer op: \"Sorry, zoals ik zei: we storten $84,20 terug op uw kaart.\""
        ],
        "takeaway": "Detecteer zorgvuldig, stop meteen, onthoud alleen wat gehoord is, en ga verder na loos alarm.",
        "subs": {
          "caller": "\"eh—\", dan stilte",
          "tts": "gaat weer verder"
        },
        "metrics": [
          {
            "label": "Stilte na stop",
            "value": "1 s"
          },
          {
            "label": "Verder bij",
            "value": "zin 2"
          }
        ],
        "flows": [
          "\"eh—\"",
          "zoals ik zei…",
          "verder"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De voice agent van een bank zei \"Uw saldo is $2.310. Uw volgende betaling van $95 is op de 3e.\" De beller viel in na het saldo. Later zegt de agent \"zoals ik zei, $95 is verschuldigd op de 3e\". Wat is de bug?",
        "options": [
          "De onderbrekingspoort is te streng",
          "De ASR verstond de beller verkeerd",
          "Het geheugen sloeg het hele gegenereerde antwoord op in plaats van het afgespeelde deel",
          "De TTS-stem is te traag"
        ],
        "why": "Na een barge-in moet de geschiedenis worden afgekapt op de afspeelpositie. Anders denkt de agent dat hij dingen zei die de beller nooit hoorde."
      },
      {
        "q": "De agent stopt omdat er een deur dichtslaat met een kort \"oh\". Dan gaan er 1,5 s voorbij zonder woorden van de beller. Wat moet hij doen?",
        "options": [
          "Stil blijven tot de beller praat",
          "Het hele antwoord opnieuw beginnen vanaf de eerste zin",
          "Ophangen: de lijn is waarschijnlijk rumoerig",
          "Verdergaan bij de afgebroken zin, bijvoorbeeld \"Zoals ik zei…\""
        ],
        "why": "Er volgde geen echte beurt, dus het was een valse onderbreking. De afgebroken zin weer oppakken is de minst storende weg terug."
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
          "De receptenlijn van een apotheekketen. De eerste versie wacht op het volledige antwoord van het LLM (1,6 s) en zet het dan helemaal om in spraak (0,8 s). De beller hoort 2,4 seconden niets nadat hij is gestopt met praten.",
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
            "value": "2,4 s → ≈ 0,5 s"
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
          "Het bespaart nog zo'n 200–300 ms, ten koste van wat verspilde tokens; een latere les laat zien wanneer je het concept houdt of weggooit. Samen krijgen deze trucs de cascade onder het doel van 800 ms."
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
  "voice-latency-speculative-tools": {
    "title": "Meet voice-to-voice, en laat de wachttijden overlappen",
    "summary": "De agent van een internetprovider voelt traag: klok hem vanaf het laatste woord van de beller, start het LLM vroeg, en houd trage opzoekingen buiten de klok.",
    "nodes": {
      "caller": {
        "label": "Beller",
        "sub": "\"Mijn internet ligt eruit…\""
      },
      "asr": {
        "label": "ASR",
        "sub": "spraak → tekst",
        "tag": "spraak naar tekst"
      },
      "llm": {
        "label": "LLM",
        "sub": "schrijft het antwoord"
      },
      "draft": {
        "label": "Conceptantwoord",
        "sub": "vastgehouden, nog niet gezegd"
      },
      "tts": {
        "label": "TTS",
        "sub": "tekst → spraak",
        "tag": "tekst naar spraak"
      },
      "clock": {
        "label": "Voice-to-voice",
        "sub": "laatste woord in → eerste geluid uit"
      },
      "crm": {
        "label": "CRM",
        "sub": "account + storingen, ≈ 3 s"
      }
    },
    "edges": {
      "a-l": "tekst",
      "l-t": "tekst",
      "l-d": "concept",
      "d-t": "commit",
      "l-t2": "tekst",
      "t-c": "audio",
      "l-crm": "tool call",
      "c-crm": "nummerweergave"
    },
    "steps": [
      {
        "title": "\"Het dashboard zegt 350 ms\"",
        "text": [
          "De supportlijn van een internetprovider krijgt 6.000 telefoontjes per dag. Het LLM-dashboard toont 350 ms, toch blijven bellers \"Hallo?\" zeggen.",
          "Het dashboard meet één fase. Bellers voelen de <b>voice-to-voice-latency</b>: van de laatste audio van de beller tot de eerste audio van de agent. Meet die op het opgenomen gesprek, beide kanalen, niet binnen het LLM."
        ],
        "subs": {
          "clock": "gemeten: ≈ 1.050 ms",
          "llm": "dashboard: 350 ms"
        },
        "metrics": [
          {
            "label": "LLM-dashboard",
            "value": "350 ms"
          },
          {
            "label": "Bellers wachten",
            "value": "≈ 1.050 ms"
          }
        ],
        "flows": [
          "laatste woord",
          "eerste geluid"
        ]
      },
      {
        "title": "Stapel het budget op, fase voor fase",
        "text": [
          "Schrijf een <b>latencybudget</b>: endpointing wacht 300 ms stilte, ASR maakt in 150 definitief, het eerste token van het LLM kost 350, de eerste TTS-audio 150, het netwerk 100.",
          "Dat is zo'n 1.050 ms tegen een doel van 800 ms. Let op het grootste stuk: er gaan 450 ms voorbij voordat het LLM zelfs maar begint."
        ],
        "takeaway": "Budgetteer elke fase van laatste woord tot eerste geluid; de stukjes tellen op.",
        "subs": {
          "asr": "endpoint 300 + definitief 150",
          "llm": "eerste token 350 ms",
          "tts": "eerste audio 150 + net 100"
        },
        "metrics": [
          {
            "label": "Vóór het LLM",
            "value": "450 ms"
          },
          {
            "label": "Totaal",
            "value": "≈ 1.050 ms"
          },
          {
            "label": "Doel",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "audio",
          "tekst",
          "tokens",
          "audio"
        ]
      },
      {
        "title": "Start het LLM op het gedeeltelijke transcript",
        "text": [
          "De beller zegt \"Mijn internet ligt er sinds vanochtend uit.\" De ASR heeft die woorden al terwijl endpointing nog zijn 300 ms uitwacht.",
          "Stuur het <b>gedeeltelijke transcript</b> dus meteen naar het LLM. Dat begint een concept te schrijven, maar er wordt nog niets gezegd: de beurt is niet bevestigd."
        ],
        "subs": {
          "caller": "\"…sinds vanochtend.\""
        },
        "flows": [
          "deels",
          "concept"
        ],
        "callout": "concept: \"Vervelend. Ik check uw lijn even.\""
      },
      {
        "title": "Definitief klopt: commit het concept",
        "text": [
          "De beurt eindigt en het definitieve transcript is woord voor woord het gedeeltelijke. Het concept ligt al klaar, dus het gaat direct naar TTS: je <b>commit</b> het.",
          "Het werk van het LLM overlapte met de wachttijd van endpointing, en dat bespaart zo'n 300 ms op deze beurt."
        ],
        "takeaway": "Speculeer tijdens het wachten; spreek pas als de beurt bevestigd is.",
        "subs": {
          "draft": "definitief = deels → verstuurd",
          "clock": "gemeten: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Voice-to-voice",
            "value": "1.050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "definitief ✓",
          "concept ✓"
        ]
      },
      {
        "title": "Definitief wijkt af: gooi het weg",
        "text": [
          "Volgend gesprek: het gedeeltelijke transcript is \"Mijn internet ligt eruit\", dan voegt de beller toe \"…en de tv-box ook\". Het definitieve klopt niet meer, dus je <b>gooit het concept weg</b> en draait het LLM opnieuw op de volledige tekst.",
          "Die beurt kost de oude 1.050 ms, maar nooit een verkeerd antwoord. Hier klopt zo'n 4 op de 5 beurten, voor ruwweg 15% extra LLM-tokens."
        ],
        "subs": {
          "caller": "\"…en de tv-box ook.\"",
          "draft": "weggegooid, opnieuw",
          "clock": "opnieuw: 1.050 ms"
        },
        "metrics": [
          {
            "label": "Concepten gebruikt",
            "value": "≈ 80%"
          },
          {
            "label": "Extra tokens",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "definitief ✕",
          "opnieuw"
        ]
      },
      {
        "title": "Een opzoeking van 3 seconden, parallel",
        "text": [
          "\"Is er een storing op mijn adres?\" heeft het CRM nodig, zo'n 3 s. Daarop wachten en dan pas praten betekent 3 s stilte.",
          "Draai het <b>parallel</b>: het LLM geeft tegelijk een korte bevestiging en de tool call. TTS zegt \"Ik kijk even in uw regio\" terwijl het CRM werkt; het antwoord volgt als dat terugkomt."
        ],
        "subs": {
          "caller": "\"Is er een storing?\"",
          "clock": "eerste geluid ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Stilte",
            "value": "3 s → ≈ 0,75 s"
          },
          {
            "label": "Antwoord klaar",
            "value": "≈ 3,5 s"
          }
        ],
        "flows": [
          "opzoeken",
          "bevestiging",
          "\"Ik kijk even…\""
        ]
      },
      {
        "title": "Haal het op voordat ze het vragen",
        "text": [
          "Nog beter: het gesprek komt binnen met nummerweergave. Zoek bij het begin van het gesprek het account en eventuele storingen op, terwijl de agent hallo zegt. Dat is een <b>prefetch</b>.",
          "Als de beller het vraagt, staan de gegevens al in de context van het LLM, dus de opzoeking kost 0 s. Zeg het de klant: je verbetert alleen wat je meet vanaf het oor van de beller."
        ],
        "takeaway": "Meet vanaf het laatste woord van de beller, en laat dan overlappen: vroeg een concept, praten terwijl tools draaien, ophalen voordat het gevraagd wordt.",
        "subs": {
          "crm": "opgehaald bij gespreksstart",
          "clock": "antwoord: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Opzoeken bij vraag",
            "value": "3 s → 0 s"
          },
          {
            "label": "Voice-to-voice",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "gespreksstart",
          "account"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Het voice-agentteam van een bank zegt dat de latency prima is: hun LLM-provider meldt 300 ms. Bellers klagen nog steeds. Wat meet je eerst?",
        "options": [
          "Tokens per seconde van het LLM",
          "De totale tijd om het hele antwoord te genereren",
          "De tijd van de laatste audio van de beller tot de eerste audio van de agent, op opgenomen gesprekken",
          "De word error rate van de ASR"
        ],
        "why": "Bellers voelen de hele keten (endpointing, ASR, LLM, TTS, netwerk). Alleen voice-to-voice-latency laat zien welke fase het budget opeet."
      },
      {
        "q": "Met speculative generation is het gedeeltelijke transcript \"Annuleer mijn bestelling\" en het definitieve \"Annuleer mijn bestelling en betaal de verzendkosten terug\". Wat moet er gebeuren?",
        "options": [
          "Spreek het concept uit: de intentie ligt dicht genoeg in de buurt",
          "Gooi het concept weg en draai het LLM opnieuw op het definitieve transcript",
          "Spreek het concept uit, en voeg er een tweede antwoord aan toe",
          "Laat de extra woorden vallen en houd het concept"
        ],
        "why": "Een concept wordt alleen gebruikt als het definitieve transcript klopt. Bij een verschil betaal je één keer de normale latency, in plaats van de verkeerde vraag te beantwoorden."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Schrijven voor het oor: voice prompts en tool calls",
    "summary": "Herschrijf een prompt in chatstijl voor een telefoonlijn, en laat de agent daarna echte tijden checken en boeken zonder lange, onleesbare of riskante beurten.",
    "nodes": {
      "prompt": {
        "label": "Voice-systeemprompt",
        "sub": "geschreven voor chat",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "schrijft het antwoord"
      },
      "cal": {
        "label": "Praktijkagenda",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Bellende patiënt",
        "sub": "\"Kan mijn reiniging naar vrijdag?\""
      },
      "tts": {
        "label": "TTS",
        "sub": "leest elk teken voor",
        "tag": "tekst naar spraak"
      }
    },
    "edges": {
      "c-l": "transcript",
      "l-t": "antwoordtekst",
      "t-c": "audio"
    },
    "steps": [
      {
        "title": "Een chatantwoord, hardop voorgelezen",
        "text": [
          "Terug naar de tandartsketen. De agent gebruikt nog een prompt die voor chat geschreven is. Op \"Kan mijn reiniging naar vrijdag?\" schrijft hij 120 woorden: een opsomming van tijden, een boekingslink en \"zie de tabel hieronder\".",
          "Uitgesproken is dat zo'n 50 seconden \"sterretje, h-t-t-p-s…\". Een telefoongesprek vraagt om <b>schrijven voor het oor</b>."
        ],
        "metrics": [
          {
            "label": "Antwoord",
            "value": "120 woorden"
          },
          {
            "label": "Uitgesproken",
            "value": "≈ 50 s"
          }
        ],
        "flows": [
          "markdown",
          "audio"
        ],
        "callout": "\"Sterretje. Vrijdag, dubbele punt, negen uur vijftien. Zie de tabel hieronder…\""
      },
      {
        "title": "Herschrijf de prompt voor het oor",
        "text": [
          "Een <b>voice-systeemprompt</b> legt spreekregels vast: een of twee korte zinnen per beurt, geen lijstjes, markdown of links, getallen zoals mensen ze uitspreken, en maar één vraag tegelijk.",
          "Zelfde vraag, nieuw antwoord: \"Ik heb vrijdag om kwart over negen of half drie. Wat past u beter?\" Veertien woorden, zo'n 5 seconden."
        ],
        "takeaway": "Als het er goed uitziet op een scherm, klinkt het waarschijnlijk slecht aan de telefoon.",
        "subs": {
          "prompt": "kort · geen lijstjes · één vraag",
          "tts": "gewone gesproken zinnen"
        },
        "metrics": [
          {
            "label": "Antwoord",
            "value": "120 → 14 woorden"
          },
          {
            "label": "Uitgesproken",
            "value": "50 s → 5 s"
          }
        ],
        "flows": [
          "regels",
          "2 zinnen",
          "audio"
        ],
        "callout": "\"Vrijdag om kwart over negen of half drie. Wat past beter?\""
      },
      {
        "title": "\"Praat ik met een robot?\"",
        "text": [
          "Bellers gaan het vragen. Geef de agent een <b>persona</b> in de prompt: een naam, een warme en beknopte toon, en een eerlijk antwoord op deze vraag: \"Ik ben Nova, de virtuele assistent van de praktijk. Ik kan dit voor u boeken, of u doorverbinden met de balie.\"",
          "Laat hem nooit beweren dat hij een mens is. Bellers die erachter komen voelen zich bedrogen, en in sommige regio's is het melden verplicht."
        ],
        "subs": {
          "prompt": "+ persona Nova, eerlijk als gevraagd",
          "caller": "\"Praat ik met een robot?\""
        },
        "flows": [
          "robot?",
          "persona"
        ],
        "callout": "\"Ik ben Nova, de virtuele assistent van de praktijk…\""
      },
      {
        "title": "Het model roept midden in het gesprek een tool aan",
        "text": [
          "Om echte tijden te vinden gebruikt het LLM <b>function calling</b>: in plaats van woorden geeft het find_slots(date: Friday), en jouw code voert dat uit op de praktijkagenda.",
          "De opzoeking duurt zo'n 1,5 s, dus de prompt voegt toe: zeg vóór een trage tool één korte zin. De beller hoort \"Ik kijk even naar vrijdag.\" in plaats van stilte."
        ],
        "subs": {
          "caller": "hoort \"Ik kijk even naar vrijdag.\""
        },
        "metrics": [
          {
            "label": "Opzoeken",
            "value": "≈ 1,5 s"
          },
          {
            "label": "Dode stilte",
            "value": "0 s"
          }
        ],
        "flows": [
          "find_slots()",
          "Ik kijk even…",
          "audio"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Houd toolresultaten kort",
        "text": [
          "De agenda-API geeft de hele week terug: 40 tijden met kamers en personeels-ID's, zo'n 3.000 tokens. Het LLM leest alles voor zijn eerste woord, dus de time to first token stijgt van 350 ms naar zo'n 900 ms.",
          "Snoei het in je code tot een <b>compact toolresultaat</b>: de 2 vrije tijden op vrijdag, zo'n 40 tokens."
        ],
        "subs": {
          "cal": "geeft 2 vrije tijden"
        },
        "metrics": [
          {
            "label": "Toolresultaat",
            "value": "3.000 → 40 tokens"
          },
          {
            "label": "Eerste token",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3.000 tokens",
          "40 tokens"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Lees resultaten voor zoals mensen ze zeggen",
        "text": [
          "De tool geeft \"09:15\" terug. Letterlijk voorgelezen zegt TTS misschien \"nul negen dubbele punt vijftien\". De prompt vraagt om de <b>gesproken vorm</b>: \"kwart over negen 's ochtends\".",
          "Hetzelfde voor datums (\"vrijdag de achttiende\"), prijzen (\"vijfenveertig dollar\") en telefoonnummers, teruggelezen in kleine groepjes cijfers."
        ],
        "subs": {
          "tts": "zegt het zoals een mens",
          "caller": "hoort \"kwart over negen\""
        },
        "flows": [
          "09:15",
          "kwart over negen",
          "audio"
        ],
        "callout": "\"09:15\" → \"kwart over negen 's ochtends\""
      },
      {
        "title": "Bevestig voordat je iets verandert",
        "text": [
          "Tijden opzoeken is onschuldig; boeken verzet een echte afspraak. Voor tools met <b>bijwerkingen</b> zegt de prompt: lees de details terug en wacht op een ja. \"Dus vrijdag om kwart over negen bij dokter Patel. Zal ik het boeken?\"",
          "Pas na \"Ja\" roept het LLM book_slot() aan. Een verkeerd verstaan \"kwart over vijf\" wordt opgevangen voordat het een gemiste afspraak wordt."
        ],
        "takeaway": "Spreek kort, simpel en één vraag tegelijk; praat vóór trage tools, snoei hun resultaten, bevestig voordat je handelt.",
        "subs": {
          "caller": "\"Ja, boek maar.\"",
          "cal": "geboekt: vr 9:15"
        },
        "metrics": [
          {
            "label": "Boekingen zonder ja",
            "value": "0"
          }
        ],
        "flows": [
          "teruglezen",
          "audio",
          "ja",
          "book_slot()"
        ],
        "callout": "\"Vrijdag kwart over negen bij dokter Patel. Zal ik boeken?\""
      }
    ],
    "quiz": [
      {
        "q": "De voice agent van een hotel noemt in één beurt alle 6 kamertypes met prijzen op, en veel bellers hangen halverwege op. Wat moet de FDE als eerste veranderen?",
        "options": [
          "Een snellere TTS-stem gebruiken zodat de lijst eerder klaar is",
          "De kamertypes opmaken als markdown-tabel",
          "Hem in de prompt twee opties laten geven in een zin of twee, en dan één vraag laten stellen",
          "Een link sturen per sms en het gesprek beëindigen"
        ],
        "why": "Luisteraars kunnen niet scannen of scrollen. Korte beurten met een paar opties en één vraag houden de beller in het gesprek."
      },
      {
        "q": "Een apotheekagent heeft een tool cancel_prescription(). De beller zegt \"annuleer die voor de bloeddruk\". Wat moet er daarna gebeuren?",
        "options": [
          "De tool meteen aanroepen om de latency laag te houden",
          "Teruglezen welk recept hij bedoelt en op een ja wachten, dan de tool aanroepen",
          "De hele receptgeschiedenis aan het model geven zodat het zeker is",
          "De beller vragen de naam van het medicijn letter voor letter te spellen"
        ],
        "why": "Acties met bijwerkingen krijgen een gesproken read-back en een expliciet ja; verkeerd verstane woorden worden opgevangen voordat ze iets veranderen."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Nummers, datums en e-mailadressen goed krijgen via spraak",
    "summary": "De agent van een verzekeraar boekt woninginspecties per telefoon: normaliseer wat hij hoorde, valideer het, lees het in stukjes terug, en verbeter alleen het deel dat fout was.",
    "nodes": {
      "caller": {
        "label": "Huiseigenaar",
        "sub": "\"…vijftig Maple Street\""
      },
      "asr": {
        "label": "ASR",
        "sub": "hoort woorden, geen waarden",
        "tag": "spraak naar tekst"
      },
      "norm": {
        "label": "Normalizer",
        "sub": "woorden → één standaardformaat"
      },
      "valid": {
        "label": "Validator",
        "sub": "9 cijfers + controlecijfer"
      },
      "form": {
        "label": "Boekingsformulier",
        "sub": "polis · datum · telefoon · e-mail · adres"
      },
      "read": {
        "label": "Read-back",
        "sub": "agent herhaalt de waarde"
      },
      "nato": {
        "label": "Spellingsalfabet",
        "sub": "B van Bravo, D van Delta"
      }
    },
    "edges": {
      "c-a": "spraak",
      "a-f": "ruwe woorden",
      "a-n": "woorden",
      "n-f": "waarde",
      "n-v": "waarde",
      "v-f": "gecontroleerd",
      "f-r": "te bevestigen",
      "r-c": "teruglezen"
    },
    "steps": [
      {
        "title": "Woorden zijn makkelijk, waarden zijn lastig",
        "text": [
          "Een woonverzekeraar boekt per telefoon zo'n 1.200 inspecties van waterschade per week. Elke boeking heeft vijf <b>gestructureerde invoerwaarden</b> nodig: polisnummer, datum, telefoon, e-mail, adres.",
          "De eerste versie schreef de ASR-woorden direct in het formulier. \"Vijftig\" werd \"vijftien\", \"D\" werd \"B\", en zo'n 9% van de boekingen had een fout veld: een expert bij het verkeerde huis."
        ],
        "metrics": [
          {
            "label": "Inspecties / week",
            "value": "1.200"
          },
          {
            "label": "Boekingen met fout veld",
            "value": "9%"
          }
        ],
        "flows": [
          "vijftig",
          "vijftien?"
        ],
        "callout": "\"vijftien\" of \"vijftig\"? \"B\" of \"D\"?"
      },
      {
        "title": "Maak van wat gezegd is één formaat",
        "text": [
          "Een <b>normalizer</b> maakt van gesproken woorden een standaardwaarde. \"Vijf nul twee\" wordt 502, \"de tweede\" wordt 2, en \"volgende dinsdag\" wordt 2026-12-22, in de tijdzone van de beller, niet van de server.",
          "Let op: het gesprek is op maandag de 14e, dus \"volgende dinsdag\" kan ook morgen betekenen. Die komt op de lijst om te bevestigen."
        ],
        "subs": {
          "form": "datum: 2026-12-22 (bevestigen)"
        },
        "flows": [
          "volgende dinsdag",
          "2026-12-22"
        ],
        "callout": "\"volgende dinsdag\" → 2026-12-22, tijd Chicago"
      },
      {
        "title": "Controleer de regels voordat je de beller vraagt",
        "text": [
          "Een <b>validator</b> weet hoe een echte waarde eruitziet. Polisnummers hebben 9 cijfers en het laatste is een controlecijfer dat uit de andere wordt berekend.",
          "De ASR hoorde 502 315 008. Negen cijfers, maar het controlecijfer klopt niet, dus de agent vraagt alleen het polisnummer opnieuw, voordat er iets geboekt wordt."
        ],
        "takeaway": "Laat de regels vangen wat ze kunnen, zodat de beller alleen verbetert wat regels niet kunnen.",
        "subs": {
          "form": "polis: opnieuw vragen"
        },
        "metrics": [
          {
            "label": "Polisnummer",
            "value": "controlecijfer ✕"
          }
        ],
        "flows": [
          "502315008",
          "afgewezen"
        ],
        "callout": "502 315 008: 9 cijfers ✓ · controlecijfer ✕"
      },
      {
        "title": "Lees het in stukjes terug",
        "text": [
          "Sommige fouten komen door elke regel: 415-555-0129 en 415-555-0192 zijn allebei geldige telefoonnummers. Dus de agent leest de waarde terug zoals mensen nummers zeggen, in <b>stukjes</b>: \"Dat is 4-1-5, 5-5-5, 0-1-9-2, klopt dat?\"",
          "Drie korte groepjes zijn makkelijk te controleren. Tien cijfers in één adem niet."
        ],
        "takeaway": "Lees terug in de groepjes die mensen gebruiken, en stel dan een ja/nee-vraag.",
        "subs": {
          "form": "telefoon: 415-555-0192 ✓",
          "caller": "\"Ja, dat klopt.\""
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "\"4-1-5, 5-5-5, 0-1-9-2, klopt dat?\""
      },
      {
        "title": "Spel letters zodat ze niet vervagen",
        "text": [
          "Aan de telefoon klinken B, D, P en T bijna hetzelfde. Voor het e-mailadres gebruikt de agent een <b>spellingsalfabet</b>: \"D van Delta, dan O-K-A-F-O-R, at gmail punt com?\"",
          "Nu is één verkeerde letter makkelijk te horen en aan te wijzen. Gebruik het voor e-mailadressen, postcodes en referentiecodes, niet voor elk woord."
        ],
        "subs": {
          "form": "e-mail: dokafor@gmail.com ✓",
          "caller": "\"Ja, D van Delta.\""
        },
        "metrics": [
          {
            "label": "Letters e-mail",
            "value": "\"B\" → \"D\" verbeterd"
          }
        ],
        "flows": [
          "D van Delta"
        ]
      },
      {
        "title": "\"Nee, vijftig\": verander alleen dat deel",
        "text": [
          "De agent leest \"15 Maple Street\" terug. De beller zegt \"Nee, vijftig.\" Een <b>gerichte correctie</b> vervangt alleen het huisnummer en houdt de rest: \"Begrepen, 50 Maple Street.\"",
          "Het hele adres of het hele formulier opnieuw beginnen laat bellers dingen herhalen die al klopten, en geïrriteerde bellers maken meer fouten."
        ],
        "subs": {
          "form": "adres: 15 → 50 Maple St",
          "caller": "\"Nee, vijftig.\""
        },
        "flows": [
          "nee, vijftig",
          "vijftig",
          "50",
          "50"
        ],
        "callout": "huisnummer 15 → 50, straat blijft"
      },
      {
        "title": "Bevestig wat ertoe doet, niet elk woord",
        "text": [
          "Elke read-back kost zo'n 4 seconden. De agent bevestigt alleen de velden waar een fout een expert naar de verkeerde plek of dag stuurt: polis, datum, telefoon, e-mail, adres. \"Het keukenplafond lekt\" wordt alleen genoteerd.",
          "Dat is je <b>bevestigingsbeleid</b>, en dat spreek je vooraf af met de klant."
        ],
        "takeaway": "Normaliseer, valideer, lees wat ertoe doet in stukjes terug, en verbeter alleen het deel dat fout was.",
        "subs": {
          "form": "5 van 5 velden bevestigd",
          "caller": "\"Ja, alles klopt.\""
        },
        "metrics": [
          {
            "label": "Boekingen met fout veld",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Read-backs per gesprek",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "gecontroleerd",
          "5 velden",
          "bevestigd"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De agent van een pizzabezorger leest \"Eikenlaan 22\" terug. De beller zegt \"Nee, Eikenlaan-Oost.\" Wat moet de agent nu doen?",
        "options": [
          "Het hele adres opnieuw vragen vanaf het begin",
          "Alleen de straat veranderen in \"Eikenlaan-Oost\" en teruglezen \"Eikenlaan-Oost 22, klopt dat?\"",
          "Het gesprek doorverbinden met een mens",
          "\"Eikenlaan 22\" houden, want de ASR hoorde het duidelijk"
        ],
        "why": "Verbeter alleen het deel dat de beller corrigeerde en bevestig het. Opnieuw beginnen laat hem herhalen wat al klopte."
      },
      {
        "q": "Een praktijkagent noteert een terugbelnummer van 10 cijfers. Wat is de beste manier om het te bevestigen?",
        "options": [
          "Overslaan, de ASR is 95% nauwkeurig",
          "De beller het twee keer laten zeggen en vergelijken",
          "Het teruglezen in groepjes van 3-3-4 en vragen \"klopt dat?\"",
          "Alle tien de cijfers snel in één adem teruglezen"
        ],
        "why": "Korte groepjes passen bij hoe mensen nummers zeggen en onthouden, dus een fout cijfer valt op. Een verkeerd nummer komt door elke formaatcontrole."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Lange gesprekken: state, overdrachten en ophangen",
    "summary": "Houd een gesprek van 20 minuten snel met een klein state-object, geef die state door bij elke overdracht, en beëindig het gesprek op het juiste moment.",
    "nodes": {
      "caller": {
        "label": "Beller",
        "sub": "\"Mijn hotel in Lissabon annuleerde\""
      },
      "triage": {
        "label": "Triage-agent",
        "sub": "zoekt uit wat er nodig is"
      },
      "hist": {
        "label": "Transcript",
        "sub": "beurten 1–3 · 3.500 tokens"
      },
      "state": {
        "label": "Gespreksstate",
        "sub": "geverifieerd ✓ · ref TQ8K2P · hotel geannuleerd · beleid gecheckt"
      },
      "billing": {
        "label": "Facturatie-agent",
        "sub": "kosten, facturen"
      },
      "refunds": {
        "label": "Terugbetaalagent",
        "sub": "terugbetaalbeleid + tools"
      },
      "human": {
        "label": "Menselijke agent",
        "sub": "gevallen buiten beleid"
      },
      "end": {
        "label": "Gesprek beëindigen",
        "sub": "gedag zeggen, dan ophangen"
      }
    },
    "edges": {
      "c-t": "spraak",
      "h-t": "hele geschiedenis",
      "t-s": "bijwerken",
      "t-r": "overdracht + state",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Twintig minuten, tachtig beurten",
        "text": [
          "De voice agent van een reisboekingssite krijgt 3.000 gesprekken per dag. De meeste duren 3 minuten, maar een geannuleerd hotel kan er 20 kosten: zo'n 80 <b>beurten</b>, en elke beurt is een nieuwe LLM-call.",
          "De eerste versie stuurt bij elke beurt het hele transcript mee. In minuut 1, met 3.500 tokens aan instructies en gesprek, is dat prima."
        ],
        "metrics": [
          {
            "label": "Lange gesprekken",
            "value": "≈ 20 min"
          },
          {
            "label": "Prompt",
            "value": "3.500 tokens"
          }
        ],
        "flows": [
          "beurt 3",
          "geschiedenis"
        ]
      },
      {
        "title": "Minuut 18: traag, duur, vergeetachtig",
        "text": [
          "Bij beurt 70 bevat de prompt elk woord en elk toolresultaat: zo'n 12.000 tokens. De time to first token loopt op van 350 naar zo'n 700 ms, en elke beurt kost meer dan drie keer zoveel.",
          "Erger nog: belangrijke feiten liggen begraven in het midden. De agent vraagt een tweede keer om het boekingsnummer. Dat is <b>context bloat</b>."
        ],
        "subs": {
          "hist": "beurten 1–70 · 12.000 tokens"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12.000 tokens"
          },
          {
            "label": "Eerste token",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k tokens"
        ],
        "callout": "\"Mag ik uw boekingsnummer?\" (alweer)"
      },
      {
        "title": "Bewaar de feiten in een state-object",
        "text": [
          "Geef het gesprek een <b>state-object</b>: een klein gestructureerd record dat de agent via een tool bijwerkt telkens als een feit vaststaat. Het staat bovenaan elke prompt, volledig, voor zo'n 150 tokens.",
          "Geverifieerd of niet, boekingsnummer, probleem, gezette stappen: geen belangrijk feit staat nog alleen in het transcript."
        ],
        "metrics": [
          {
            "label": "Grootte state",
            "value": "≈ 150 tokens"
          }
        ],
        "flows": [
          "ref TQ8K2P"
        ]
      },
      {
        "title": "Vat de oude beurten samen",
        "text": [
          "Vouw oudere beurten nu op tot een <b>doorlopende samenvatting</b> van een paar zinnen en houd alleen de laatste 6 beurten woord voor woord. De state bevat de feiten al, dus er gaat weinig verloren.",
          "De prompt stopt met groeien bij zo'n 4.000 tokens. In minuut 18 komt het eerste token nog steeds in zo'n 380 ms, en elke beurt kost hetzelfde."
        ],
        "takeaway": "In een lang gesprek moet de prompt vlak blijven, niet groeien met elke beurt.",
        "subs": {
          "hist": "samenvatting + laatste 6 beurten"
        },
        "labels": {
          "h-t": "samenvatting + 6 beurten"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12.000 → 4.000"
          },
          {
            "label": "Eerste token",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "samenvatting"
        ]
      },
      {
        "title": "Overdragen zonder opnieuw te beginnen",
        "text": [
          "Triage stuurt alleen door: factuurvragen naar de facturatie-agent, terugbetalingen naar de terugbetaalagent, gevallen buiten beleid naar een mens. Dit is een terugbetaling, dus hij doet een <b>overdracht</b> en geeft de state mee.",
          "De terugbetaalagent begint met de eigen feiten van de beller. Niemand herhaalt iets. Een mens zou dezelfde state krijgen als samenvatting bij een warme doorverbinding."
        ],
        "takeaway": "Een overdracht geeft de state door, zodat de beller nooit twee keer hetzelfde zegt.",
        "subs": {
          "refunds": "kent ref TQ8K2P"
        },
        "metrics": [
          {
            "label": "Vragen herhaald",
            "value": "0"
          }
        ],
        "flows": [
          "state"
        ],
        "callout": "\"Uw hotel in Lissabon is geannuleerd. We storten de €412 terug.\""
      },
      {
        "title": "\"Nog iets?\" \"Nee, dank je.\"",
        "text": [
          "De terugbetaling van €412 is bevestigd. De agent vraagt \"Kan ik nog iets voor u doen?\", de beller zegt \"Nee, dank je.\" Doel bereikt en niets meer open: <b>einde-gespreksdetectie</b> zegt gedag en roept dan end_call aan.",
          "Hang ook op na twee onbeantwoorde \"Bent u er nog?\"-prompts, of na een waarschuwing over misbruik. Nooit midden in een taak, zoals een terugbetaling die nog wordt ingediend."
        ],
        "takeaway": "Lange gesprekken blijven snel met een kleine state en een samenvatting, elke overdracht neemt de state mee, en het gesprek eindigt pas als het werk af is.",
        "subs": {
          "state": "ref TQ8K2P · terugbetaling €412 ✓ · niets open",
          "caller": "\"Nee, dank je. Doei!\""
        },
        "metrics": [
          {
            "label": "Gespreksduur",
            "value": "19 min"
          },
          {
            "label": "Terugbetaling",
            "value": "€412 ✓"
          }
        ],
        "flows": [
          "gedag"
        ],
        "callout": "\"Kan ik u vandaag nog ergens mee helpen?\""
      }
    ],
    "quiz": [
      {
        "q": "De voice agent van een bank voert hypotheekgesprekken van 25 minuten. Rond minuut 20 antwoordt hij traag en vraagt hij opnieuw om de geboortedatum die hij al controleerde. Wat is de beste oplossing?",
        "options": [
          "Overstappen op een model met een groter contextvenster",
          "Vastgestelde feiten in een state-object bewaren en oudere beurten samenvatten",
          "De begroeting inkorten",
          "Bellers vragen gesprekken onder de 10 minuten te houden"
        ],
        "why": "Met een groter venster blijft de prompt groeien en raken de feiten nog steeds kwijt in het midden. Een kleine state plus een doorlopende samenvatting houdt de prompt vlak en de feiten bovenaan."
      },
      {
        "q": "Een apotheekbeller zegt \"Nee, dat was het\" terwijl de agent zijn herhaalbestelling nog aan het indienen is. Wat moet de agent doen?",
        "options": [
          "Meteen ophangen: de beller zei dat hij klaar is",
          "Het gesprek doorverbinden met een mens",
          "Het indienen afmaken, bevestigen dat het gelukt is, dan gedag zeggen en het gesprek beëindigen",
          "Blijven vragen \"nog iets?\" tot de stiltetimeout het gesprek beëindigt"
        ],
        "why": "Beëindig het gesprek pas als het doel bereikt is en de beller niets meer heeft. Hang nooit op midden in een taak."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "De oren en de mond afstemmen op de wereld van de klant",
    "summary": "Een herhaalreceptenlijn van een apotheek verstaat medicijnnamen verkeerd, spreekt ze verkeerd uit en heeft moeite met auto's en Spaanstalige bellers; vijf gerichte oplossingen, elk gemeten.",
    "nodes": {
      "noise": {
        "label": "Ruisfilter",
        "sub": "haalt motor + straat weg"
      },
      "caller": {
        "label": "Beller",
        "sub": "\"Refill my Xeljanz\""
      },
      "asr": {
        "label": "ASR",
        "sub": "hoorde: \"sell jeans\"",
        "tag": "spraak naar tekst"
      },
      "boost": {
        "label": "Boostlijst",
        "sub": "2.400 medicijnnamen"
      },
      "llm": {
        "label": "LLM",
        "sub": "vindt het recept"
      },
      "lang": {
        "label": "Taalherkenning",
        "sub": "welke taal?"
      },
      "tts": {
        "label": "TTS",
        "sub": "Engelse stem",
        "tag": "tekst naar spraak"
      },
      "lex": {
        "label": "Uitspraakwoordenboek",
        "sub": "180 items"
      },
      "tests": {
        "label": "Testset echte gesprekken",
        "sub": "300 gesprekken, met de hand gecheckt"
      }
    },
    "edges": {
      "c-a": "audio",
      "c-n": "ruwe audio",
      "n-a": "schoon",
      "a-l": "tekst",
      "l-t": "antwoord",
      "t-c": "spraak",
      "s-a": "WER-test"
    },
    "steps": [
      {
        "title": "\"Refill my sell jeans\"",
        "text": [
          "De receptenlijn van een apotheekketen krijgt 3.000 gesprekken per dag. Een beller zegt \"Refill my Xeljanz\"; de ASR schrijft \"refill my sell jeans\", en het LLM vindt zo'n medicijn niet.",
          "<b>Word error rate</b> (WER) telt foute, ontbrekende en extra woorden. Over alles is die 6%, en dat lijkt prima. Op alleen medicijnnamen is hij 32%."
        ],
        "takeaway": "Meet WER op de woorden die ertoe doen, niet alleen over alles.",
        "metrics": [
          {
            "label": "WER, alle woorden",
            "value": "6%"
          },
          {
            "label": "WER, medicijnnamen",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Boost de eigen woorden van de klant",
        "text": [
          "<b>Keyword boosting</b> geeft de ASR een lijst woorden die de voorkeur krijgen als de klank dichtbij ligt: hier de 2.400 medicijnnamen uit de catalogus van de keten. Vraag de klant in week één om die lijst.",
          "De WER op medicijnnamen daalt van 32% naar 7%. Boost niet te hard: \"Nexium\" begint op te duiken als bellers \"next one\" zeggen."
        ],
        "subs": {
          "asr": "hoorde: \"Xeljanz\""
        },
        "metrics": [
          {
            "label": "WER, medicijnnamen",
            "value": "32% → 7%"
          },
          {
            "label": "Valse \"Nexium\"-hits",
            "value": "in de gaten houden"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Nu doet de mond het fout",
        "text": [
          "De agent antwoordt \"Uw Xeljanz ligt klaar\" en zegt \"ex-EL-jans\". Een beller die het medicijn kent, verliest zijn vertrouwen.",
          "Een <b>uitspraakwoordenboek</b> vertelt de TTS hoe lastige woorden klinken, via een andere spelling of via fonemen: \"Xeljanz\" → \"ZEL-jans\", de achternaam \"Nguyen\" → \"win\", \"Rx\" → \"prescription\"."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "zegt \"ZEL-jans\""
        },
        "metrics": [
          {
            "label": "Namen goed gezegd",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "herspellen",
          "ZEL-jans"
        ]
      },
      {
        "title": "Bellers bellen vanuit de auto",
        "text": [
          "Zo'n 1 op de 4 gesprekken komt uit een auto of een drukke straat. Bij die gesprekken springt de WER naar 18%: motorgebrom en verkeer begraven de medeklinkers.",
          "<b>Ruisonderdrukking</b> vóór de ASR haalt de constante achtergrond weg en houdt de stem. In auto's daalt de WER naar 10%. Een te agressief filter knipt zachte woorden weg, dus check het op echte gesprekken."
        ],
        "subs": {
          "caller": "\"Refill my Nexium\" (rijdend)"
        },
        "metrics": [
          {
            "label": "Gesprekken uit auto",
            "value": "≈ 25%"
          },
          {
            "label": "WER in auto",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "stem + motor",
          "stem"
        ]
      },
      {
        "title": "Kies de ASR op de bellers van de klant",
        "text": [
          "Publieke benchmarks zijn vooral schone, standaard spraak. Bouw een <b>testset van echte gesprekken</b>: 300 gesprekken met toestemming van de echte bellers, met Spaanse, Vietnamese en Caribische accenten, auto's en straatlawaai, met de hand uitgeschreven.",
          "Model A staat bovenaan het publieke leaderboard maar scoort hier 14%. Model B scoort 9%. Je kiest B."
        ],
        "takeaway": "Kies modellen op WER bij de bellers van de klant, niet op een leaderboard.",
        "subs": {
          "asr": "model B · 9% WER"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "14% WER"
          },
          {
            "label": "Model B",
            "value": "9% WER"
          }
        ],
        "flows": [
          "A: 14%",
          "B: 9%"
        ]
      },
      {
        "title": "\"¿Hablas español?\"",
        "text": [
          "Midden in het gesprek vraagt een beller \"¿Hablas español?\". <b>Taalherkenning</b> herkent Spaans binnen een seconde of twee, aan het begin van een gesprek of bij een wissel zoals deze.",
          "Ze wisselt alle drie tegelijk: Spaanse ASR, een LLM-instructie om in het Spaans te antwoorden, een Spaanse TTS-stem. Wissel je alleen de ASR, dan verstaat de agent Spaans maar antwoordt hij in het Engels."
        ],
        "subs": {
          "caller": "\"¿Hablas español?\"",
          "asr": "Spaans model",
          "llm": "antwoord in het Spaans",
          "tts": "Spaanse stem"
        },
        "metrics": [
          {
            "label": "Herkennen + wisselen",
            "value": "≈ 1,5 s"
          }
        ],
        "flows": [
          "¿español?",
          "es",
          "es",
          "es"
        ]
      },
      {
        "title": "Afgestemd op deze klant",
        "text": [
          "Hetzelfde gesprek werkt nu van begin tot eind: goed verstaan, goed uitgesproken, in de auto, in het Spaans. Elke oplossing kwam uit data die alleen de klant heeft: hun catalogus, hun namen, de stemmen van hun bellers.",
          "Zeg dat vooraf, en vraag in de eerste week om de woordenlijsten en voorbeeldgesprekken."
        ],
        "takeaway": "Generieke oren en monden falen op namen. Stem ze af met de woorden, stemmen en ruis van de klant, en meet elke oplossing.",
        "subs": {
          "caller": "\"Refill my Xeljanz\"",
          "asr": "model B + boostlijst",
          "llm": "vindt het recept",
          "tts": "juiste namen, juiste taal",
          "lang": "Engels of Spaans"
        },
        "metrics": [
          {
            "label": "WER, medicijnnamen",
            "value": "7%"
          },
          {
            "label": "WER, echte gesprekken",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "tekst",
          "antwoord",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De voice agent van een hotelgroep heeft 5% WER over alles, maar hoort hun resort \"Casa Lumbre\" steeds als \"cause a lumber\". Wat probeer je eerst?",
        "options": [
          "Overstappen op een groter LLM",
          "De namen van de accommodaties boosten in de ASR en de WER op die namen meten",
          "\"Casa Lumbre\" toevoegen aan het uitspraakwoordenboek van de TTS",
          "De ruisonderdrukking hoger zetten"
        ],
        "why": "Verkeerd verstaan is een ASR-probleem: boost de domeinwoorden en meet dan de WER op precies die woorden. Het uitspraakwoordenboek verbetert alleen hoe de agent spreekt."
      },
      {
        "q": "De agent van een kliniek verstaat Spaanstalige bellers perfect, maar antwoordt ze in het Engels met een Engelse stem. Wat ging er mis?",
        "options": [
          "Taalherkenning herkende het Spaans niet",
          "Het uitspraakwoordenboek heeft geen Spaanse woorden",
          "Alleen de ASR wisselde; de LLM-instructie en de TTS-stem moeten mee wisselen",
          "De boostlijst heeft Spaanse medicijnnamen nodig"
        ],
        "why": "Een taalwissel is één beslissing die tegelijk op ASR, LLM en TTS wordt toegepast. Het verstaan werkt, dus de herkenning werkte; de rest van de keten werd niet gewisseld."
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
  },
  "voice-telephony-features": {
    "title": "Functies die alleen telefoons hebben: toetsen, uitgaande gesprekken, voicemail",
    "summary": "De agent van de tandartspraktijken neemt echte nummers op, krijgt kaartcijfers via de toetsen, belt patiënten met herinneringen binnen de regels, en onderscheidt een mens van een voicemail.",
    "nodes": {
      "patient": {
        "label": "Patiënt",
        "sub": "op een mobiel"
      },
      "number": {
        "label": "Praktijknummer",
        "sub": "op elke advertentie",
        "tag": "telefoonnummer"
      },
      "provider": {
        "label": "Telefonieprovider",
        "sub": "bezit het nummer",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Voice agent",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Betaaldienst",
        "sub": "PCI-gecertificeerd"
      },
      "rules": {
        "label": "Belregels",
        "sub": "toestemming · DNC · uren"
      },
      "list": {
        "label": "Herinneringslijst",
        "sub": "1.500 bezoeken morgen"
      },
      "amd": {
        "label": "Machinedetector",
        "sub": "luistert naar de eerste ≈ 3 s",
        "tag": "AMD"
      },
      "vm": {
        "label": "Voicemail",
        "sub": "begroeting + piep"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "media stream",
      "p-pay": "kaartcijfers",
      "pay-a": "resultaat",
      "l-r": "patiënten",
      "r-a": "mag bellen",
      "c-amd": "eerste woorden",
      "amd-p": "oordeel",
      "vm-amd": "begroeting"
    },
    "steps": [
      {
        "title": "Een patiënt belt de praktijk",
        "text": [
          "De tandartsketen wil zijn agent op de echte praktijknummers. Een patiënt belt er een. Het nummer staat bij een telefonieprovider, die opneemt en een WebSocket-<b>media stream</b> naar je agent opent.",
          "Wat bij jou aankomt: telefoonaudio van 8 kHz in stukjes van 20 ms, in beide richtingen. Het SIP- en RTP-loodgieterswerk blijft aan de kant van de provider."
        ],
        "metrics": [
          {
            "label": "Gesprekken / week",
            "value": "9.000"
          },
          {
            "label": "Audio",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "belt",
          "gesprek",
          "audio",
          "antwoord"
        ]
      },
      {
        "title": "\"Druk op 2 om een rekening te betalen\"",
        "text": [
          "De agent biedt een snelkoppeling: \"Vertel wat u nodig heeft, of druk op 2 om een rekening te betalen.\" De patiënt drukt op 2. Die toon gaat niet naar de ASR: de provider herkent hem en stuurt een <b>DTMF-event</b> over de stream.",
          "De agent krijgt een cijfer als data, geen gok. Geen \"twee\" tegen \"thee\", geen keukenlawaai."
        ],
        "metrics": [
          {
            "label": "Toetscijfer",
            "value": "exact"
          },
          {
            "label": "ASR nodig",
            "value": "nee"
          }
        ],
        "flows": [
          "toets 2",
          "toets 2",
          "event"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Kaartcijfers gaan buiten de AI om",
        "text": [
          "De rekening is $85. De agent zegt \"Toets uw kaartnummer in, en dan #.\" Gedurende die seconden stuurt de provider de toetstonen direct naar een betaaldienst: <b>secure capture</b>.",
          "Het LLM, het transcript en de opname zien alleen \"••••\". De agent krijgt terug \"betaald, kaart eindigend op 4242\". Zeg het de klant: de AI blijft buiten de audits voor kaartgegevens."
        ],
        "takeaway": "Geheimen gaan via de toetsen, en toetscijfers kunnen om het model heen.",
        "subs": {
          "agent": "ziet: kaart eindigend op 4242"
        },
        "metrics": [
          {
            "label": "Rekening",
            "value": "$85"
          },
          {
            "label": "Kaartcijfers in transcript",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "betaald ✓"
        ]
      },
      {
        "title": "Uitbellen, binnen de regels",
        "text": [
          "Daarna willen de praktijken herinneringsgesprekken op de dag ervoor: 1.500 per dag. Vóór elk <b>uitgaand gesprek</b> draait een regelcheck: de patiënt gaf toestemming voor telefoontjes, staat niet op een bel-me-niet-lijst, en het is tussen 9.00 en 20.00 uur in zijn tijdzone.",
          "Vandaag vallen er 120 nummers af. Wetten verschillen per land, dus het juridische team van de klant keurt deze regels goed."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1.500 · 120 geblokkeerd"
        },
        "metrics": [
          {
            "label": "Te bellen",
            "value": "1.500"
          },
          {
            "label": "Geblokkeerd",
            "value": "120"
          },
          {
            "label": "Gebeld",
            "value": "1.380"
          }
        ],
        "flows": [
          "1.500",
          "1.380 OK"
        ]
      },
      {
        "title": "Mens of machine? Beslis in 3 seconden",
        "text": [
          "De agent belt en iemand neemt op. <b>Answering machine detection</b> luistert naar de eerste ≈ 3 s. Een mens zegt een kort \"Hallo?\" en wacht. Een opname praat 10 s of langer zonder pauze, en piept dan.",
          "Hier: \"Hallo?\", dan stilte. Een mens, dus de agent praat meteen; bij een lange pauze hangen mensen op."
        ],
        "subs": {
          "amd": "kort \"Hallo?\" + pauze"
        },
        "metrics": [
          {
            "label": "Beslissing",
            "value": "≈ 3 s"
          },
          {
            "label": "Oordeel",
            "value": "mens"
          }
        ],
        "flows": [
          "bellen",
          null,
          null,
          "\"Hallo?\"",
          "mens"
        ]
      },
      {
        "title": "Machine: wacht op de piep, houd het kort",
        "text": [
          "Zo'n 1 op de 3 gesprekken komt bij een voicemail uit. Door de begroeting heen praten kapt het bericht af, dus de detector wacht op de <b>piep</b>, en dan laat de agent een bericht van 15 seconden achter.",
          "Iedereen in huis kan het horen: de tijd van het bezoek en een terugbelnummer, nooit de behandeling."
        ],
        "subs": {
          "amd": "begroeting 12 s + piep",
          "vm": "\"Morgen 10.30 uur, bel ons\""
        },
        "metrics": [
          {
            "label": "Voicemail",
            "value": "≈ 1 op 3"
          },
          {
            "label": "Bericht",
            "value": "15 s"
          }
        ],
        "flows": [
          "begroeting",
          "machine",
          "bericht"
        ]
      },
      {
        "title": "Eén agent, elke telefoonfunctie",
        "text": [
          "Samen: inkomende gesprekken komen binnen als media stream, de toetsen dragen menu's en kaartcijfers, herinneringen respecteren toestemming en uren, en voicemail krijgt een kort, privé bericht.",
          "Na een maand zien de praktijken het aantal no-shows dalen van zo'n 14% naar 9%. Dat getal, niet de AI, is wat je aan de klant rapporteert."
        ],
        "takeaway": "Telefoons hebben hun eigen gereedschap: een media stream erin, DTMF voor geheimen, regels vóór het bellen, AMD vóór het praten.",
        "metrics": [
          {
            "label": "No-shows",
            "value": "14% → 9%"
          },
          {
            "label": "Herinneringen / dag",
            "value": "1.380"
          }
        ],
        "flows": [
          "audio",
          "betaald ✓",
          "bellen",
          "bericht"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De voice agent van een energiebedrijf moet de 6-cijferige pincode van een beller controleren. Wat moet de FDE aanraden?",
        "options": [
          "De beller hem laten zeggen; moderne ASR is nauwkeurig genoeg",
          "De beller hem laten intoetsen en de cijfers naar de verificatiedienst sturen, buiten het transcript om",
          "De beller hem twee keer laten zeggen en vergelijken",
          "Het LLM de pincode laten teruglezen ter bevestiging"
        ],
        "why": "Toetscijfers komen exact binnen, en ze kunnen om het model heen worden geleid zodat geheimen nooit in transcripten, opnames of prompts belanden."
      },
      {
        "q": "De agent van een sportschool belt 800 leden over verlengingen. Bij veel gesprekken begint zijn verhaal over een voicemailbegroeting heen en wordt het opgeslagen bericht afgekapt. Wat lost het op?",
        "options": [
          "Altijd 10 s wachten voordat hij praat, bij elk gesprek",
          "Het verhaal inkorten tot 5 seconden",
          "In de eerste seconden mens of machine herkennen; bij een machine op de piep wachten voordat hij praat",
          "Alleen leden bellen die geen voicemail hebben"
        ],
        "why": "Answering machine detection laat de agent meteen tegen mensen praten en bij machines een schoon bericht achterlaten na de piep. Een vaste lange wachttijd laat echte mensen ophangen."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Bewijs dat de voice agent werkt, en repareer dan het slechte gesprek",
    "summary": "De agent van de tandartspraktijken wordt beoordeeld op 500 gesimuleerde gesprekken en echte steekproeven, en één afgekapt gesprek wordt tot op de milliseconde nagetrokken en een test.",
    "nodes": {
      "sim": {
        "label": "Gesimuleerde bellers",
        "sub": "LLM-persona's · 500 scripts"
      },
      "agent": {
        "label": "Boekingsagent",
        "sub": "60 tandartspraktijken"
      },
      "score": {
        "label": "Scorekaart",
        "sub": "taaksucces 88%"
      },
      "review": {
        "label": "Menselijke review",
        "sub": "50 echte gesprekken per week"
      },
      "trace": {
        "label": "Gesprekstrace",
        "sub": "elk event, één tijdlijn"
      },
      "rec": {
        "label": "Opname",
        "sub": "stereo · zelfde klok"
      },
      "test": {
        "label": "Regressietest",
        "sub": "gesprek 4127 afspelen"
      }
    },
    "edges": {
      "s-a": "testgesprekken",
      "a-s": "resultaten",
      "a-r": "echte gesprekken",
      "r-s": "cijfers",
      "r-t": "markeren",
      "a-t": "events",
      "rec-t": "uitgelijnd",
      "t-x": "fragment",
      "x-s": "naar de suite"
    },
    "steps": [
      {
        "title": "\"Hoe weten we dat het werkt?\"",
        "text": [
          "De agent van de 60 tandartspraktijken is klaar, en de eigenaren stellen die vraag. Voordat echte patiënten bellen, laat je er 500 gescripte scenario's op los.",
          "Een LLM speelt de patiënt, telkens als een <b>persona</b>: boos over een rekening, een snelle prater, een sterk accent, een gesprek vanuit een lawaaierige bus. 88% van de gesprekken eindigt met de juiste boeking."
        ],
        "metrics": [
          {
            "label": "Scenario's",
            "value": "500"
          },
          {
            "label": "Taaksucces",
            "value": "88%"
          }
        ],
        "flows": [
          "snelle prater",
          "lawaaierige bus",
          "geboekt?"
        ]
      },
      {
        "title": "Splits de score per persona",
        "text": [
          "Eén gemiddelde verbergt waar het misgaat. De scorekaart volgt ook latency op p50 en p95, afgehandelde onderbrekingen, het doorverbindpercentage en <b>WER</b> (word error rate: het deel van de woorden dat de ASR fout had).",
          "Per persona gesplitst slagen snelle praters maar in 71% van de gevallen. Hun WER is prima, dus de woorden werden gehoord. Er gaat iets anders mis."
        ],
        "takeaway": "Rapporteer de score per persona, niet alleen het gemiddelde.",
        "subs": {
          "score": "snelle prater: 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Alle persona's",
            "value": "88%"
          },
          {
            "label": "Snelle praters",
            "value": "71%"
          },
          {
            "label": "WER snelle praters",
            "value": "5%"
          }
        ],
        "flows": [
          "snelle prater ✕",
          "accent ✓"
        ],
        "callout": "p50 640 ms · p95 1,3 s · doorverbonden 9%"
      },
      {
        "title": "Echte patiënten zijn geen scripts",
        "text": [
          "Na de lancering luistert een mens elke week naar 50 echte gesprekken en beoordeelt ze met dezelfde rubric. Deze <b>menselijke review</b> vangt wat scripts nooit proberen, en checkt of de LLM-judge het met mensen eens is (bij zo'n 92% van de gesprekken).",
          "Deze week markeert de reviewer gesprek 4127: een patiënt werd afgekapt terwijl hij een verzekeringsnummer voorlas."
        ],
        "metrics": [
          {
            "label": "Echte gesprekken gecheckt",
            "value": "50 / week"
          },
          {
            "label": "Judge eens",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "gesprek 4127",
          "fout"
        ],
        "callout": "\"Ik was nog niet klaar!\" · gesprek 4127"
      },
      {
        "title": "Open de trace van gesprek 4127",
        "text": [
          "Elk gesprek schrijft een <b>trace</b>: gedeeltelijke en definitieve ASR-resultaten, beurtbeslissingen, wat het LLM kreeg en zei, tool calls, start en stop van TTS, barge-ins, elk met een tijdstempel.",
          "Die deelt één klok met de opname, dus je kunt door de tijdlijn scrollen en precies de seconde horen waar je naar kijkt."
        ],
        "subs": {
          "trace": "214 events · 3 min 10 s"
        },
        "metrics": [
          {
            "label": "Events in trace",
            "value": "214"
          },
          {
            "label": "Gespreksduur",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "events",
          "audio"
        ]
      },
      {
        "title": "Vind het moment waarop het misging",
        "text": [
          "Op 41,2 s luidt het gedeeltelijke ASR-resultaat \"lidnummer 4471 82\". De patiënt pauzeert om de pas te lezen, en 450 ms later zegt de beurtdetector \"klaar\": de limiet voor snelle praters uit dynamic endpointing.",
          "Het LLM krijgt 6 cijfers en antwoordt \"Dat nummer lijkt te kort\". In de audio begint de rest van het nummer 120 ms later. Dat is de <b>root cause</b>, niet het LLM."
        ],
        "takeaway": "Zoek het eerste foute event op de tijdlijn; alles daarna is een symptoom.",
        "subs": {
          "trace": "41,65 s: beurt einde ✕",
          "rec": "\"…0935\" op 41,77 s"
        },
        "metrics": [
          {
            "label": "Stilte voor afkappen",
            "value": "450 ms"
          },
          {
            "label": "Cijfers gehoord",
            "value": "6 van 10"
          }
        ],
        "callout": "41,20 s ASR: \"4471 82\" · 41,65 s beurt eindigt na 450 ms stilte"
      },
      {
        "title": "Maak van het slechte gesprek een test",
        "text": [
          "Knip de audio van die beurt eruit en bewaar hem als <b>regressietest</b>: speel hem af, en check dat de beurt niet eindigt voordat alle 10 cijfers binnen zijn. Vandaag faalt hij.",
          "De oplossing: vertel de beurtdetector dat er een ID van 10 cijfers wordt verwacht. De test slaagt, komt als scenario 501 in de suite, en draait bij elke wijziging. Het succes bij snelle praters stijgt naar 90%."
        ],
        "takeaway": "Elk slecht gesprek dat je repareert wordt een test, zodat dezelfde bug niet ongemerkt terugkomt.",
        "subs": {
          "trace": "gesprek 4127 → test",
          "sim": "LLM-persona's · 501 scripts",
          "test": "10 cijfers vóór \"klaar\" ✓",
          "score": "snelle prater: 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Suite",
            "value": "501 scenario's"
          },
          {
            "label": "Snelle praters",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "fragment 41–45 s",
          "scenario 501",
          "afspelen"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De voice agent van een hotel slaagt voor 93% van de gesimuleerde gesprekken, toch klagen gasten dat hij ze afkapt terwijl ze hun achternaam spellen. Wat is de beste volgende stap?",
        "options": [
          "Meer boze persona's aan de simulator toevoegen",
          "De trace en opname van een gesprek met een klacht openen, vinden wanneer de beurt eindigde, en die beurt als regressietest bewaren",
          "Overstappen op een groter LLM",
          "Het hotel vertellen dat 93% goed genoeg is"
        ],
        "why": "Klachten wijzen op echte fouten die de scripts misten. De trace toont het eerste foute event, en het fragment voorkomt dat het terugkomt."
      },
      {
        "q": "De agent van een bank slaagt over alles voor 90% van de gesimuleerde gesprekken, maar maar voor 64% bij de persona \"lawaaierige straat\". Welke metric check je eerst voor die gesprekken?",
        "options": [
          "Doorverbindpercentage",
          "p50-latency",
          "Word error rate",
          "Kosten per minuut"
        ],
        "why": "Lawaai schaadt vooral wat de ASR hoort. Een hoge WER bij die persona vertelt je dat de agent handelt op verkeerde woorden."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Live gesprekken op schaal: guardrails, capaciteit, kosten per minuut",
    "summary": "Breng de schadeagent van de verzekeraar van pilot naar 2.000 gesprekken tegelijk: bewaak elke gesproken zin, redigeer wat je opslaat, dimensioneer voor de piek en prijs elke minuut.",
    "nodes": {
      "caller": {
        "label": "Bellers",
        "sub": "60.000 gesprekken per dag"
      },
      "asr": {
        "label": "ASR",
        "sub": "spraak → tekst",
        "tag": "spraak naar tekst"
      },
      "llm": {
        "label": "LLM",
        "sub": "schrijft het antwoord"
      },
      "guard": {
        "label": "Outputbewaker",
        "sub": "checkt elke zin",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "tekst → spraak",
        "tag": "tekst naar spraak"
      },
      "human": {
        "label": "Schade-expert",
        "sub": "neemt gesprekken buiten scope"
      },
      "store": {
        "label": "Opnames",
        "sub": "audio + transcripten, jaren bewaard"
      },
      "cost": {
        "label": "Kosten per minuut",
        "sub": "≈ $0,09 · een mens ≈ $1"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "tekst",
      "l-t": "antwoord",
      "g-t": "gecheckt",
      "t-c": "stem",
      "g-h": "buiten scope"
    },
    "groups": {
      "session": "één sessie per live gesprek (×2.000 op de piek)"
    },
    "steps": [
      {
        "title": "Van pilot naar elke schadelijn",
        "text": [
          "De schadeagent van de autoverzekeraar kwam door zijn pilot. Nu gaat hij live op elke lijn: zo'n 60.000 gesprekken per dag, en na een hagelbui tot 2.000 <b>gelijktijdige gesprekken</b>.",
          "Vóór de lancering stellen de jurist en de CFO van de verzekeraar drie vragen. Is het veilig? Houdt het stand op de piek? Wat kost één minuut?"
        ],
        "metrics": [
          {
            "label": "Gesprekken / dag",
            "value": "60.000"
          },
          {
            "label": "Piek tegelijk",
            "value": "2.000"
          }
        ],
        "flows": [
          "gesprek",
          "tekst",
          "antwoord",
          "stem"
        ]
      },
      {
        "title": "Gesproken woorden kun je niet terugtrekken",
        "text": [
          "Een chatapp kan een slecht antwoord verwijderen. Een voice agent niet: zodra TTS het zegt, heeft de beller het gehoord. Dus zit er een <b>outputbewaker</b> tussen het LLM en TTS die elke zin checkt terwijl hij binnenstroomt.",
          "Die moet snel zijn: regels plus een kleine classifier, zo'n 40 ms per zin. Een tweede groot LLM zou het latencybudget opblazen."
        ],
        "takeaway": "Check voordat je spreekt: in een gesprek is er geen undo.",
        "subs": {
          "guard": "≈ 40 ms per zin"
        },
        "metrics": [
          {
            "label": "Check bewaker",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "zin 1",
          "ok"
        ]
      },
      {
        "title": "\"Moet ik naar een dokter?\"",
        "text": [
          "Een bestuurder vraagt: \"Mijn nek doet pijn, moet ik naar een dokter?\" Het LLM begint: \"Het is waarschijnlijk gewoon een whiplash…\". De bewaker handhaaft de <b>scopegrenzen</b>: geen medisch of juridisch advies. Hij laat die zin vallen.",
          "TTS zegt in plaats daarvan: \"Ik kan verwondingen niet beoordelen. Is het dringend, bel dan 911. Ik verbind u nu door met een expert,\" en de warme doorverbinding die je bouwde neemt het over."
        ],
        "metrics": [
          {
            "label": "Onveilige zinnen gezegd",
            "value": "0"
          }
        ],
        "flows": [
          "whiplash…",
          "veilige zin",
          "doorverbinden"
        ],
        "callout": "✕ \"waarschijnlijk een whiplash\" (medisch)"
      },
      {
        "title": "Redigeer voordat je opslaat",
        "text": [
          "Bellers lezen kaartnummers, geboortedatums en kentekens voor. De verzekeraar bewaart opnames en transcripten jarenlang voor geschillen, dus onbewerkt zijn ze een lek dat ligt te wachten.",
          "<b>Redactie</b> maskeert die stukken in het transcript en piept ze weg in de audio voordat er iets wordt opgeslagen. Alleen het schadesysteem krijgt de echte waarden, via zijn eigen API."
        ],
        "subs": {
          "store": "PII gemaskeerd vóór opslaan"
        },
        "metrics": [
          {
            "label": "Ruwe PII opgeslagen",
            "value": "0"
          }
        ],
        "flows": [
          "kaart 4111…"
        ],
        "callout": "kaart [REDACTED] · geb.datum [REDACTED]"
      },
      {
        "title": "2.000 gesprekken tegelijk",
        "text": [
          "Elk live gesprek houdt zijn hele duur een <b>sessie</b> vast: een open audiostream plus ASR-, LLM- en TTS-streams. Workers schalen automatisch op live sessies, in twee regio's dicht bij de bellers.",
          "De valkuil: het TTS-account staat maar 1.000 streams toe. Tijdens de storm zou de helft van de bellers stilte horen. Verhoog vóór de lancering het quotum van elke provider tot boven de piek."
        ],
        "takeaway": "Dimensioneer voor de piek, niet het gemiddelde, en check de limieten van elke provider.",
        "subs": {
          "caller": "nu 2.000 aan de lijn",
          "tts": "quotum 1.000 → 2.500"
        },
        "metrics": [
          {
            "label": "Live sessies",
            "value": "2.000"
          },
          {
            "label": "TTS-quotum",
            "value": "1.000 → 2.500"
          }
        ],
        "flows": [
          "gesprek",
          "stem"
        ]
      },
      {
        "title": "Prijs één minuut",
        "text": [
          "Stapel de <b>kosten per minuut</b> op: telefoonlijn ≈ $0,01, ASR ≈ $0,01, LLM ≈ $0,02, TTS ≈ $0,03, servers ≈ $0,02. Zo'n $0,09, tegen ruwweg $1 voor een menselijke agent.",
          "Gesprekken duren zo'n 4 minuten, dus dat is 240.000 minuten per dag. Elke cent per minuut is $2.400 per dag."
        ],
        "subs": {
          "caller": "telefoonlijn $0,01/min",
          "asr": "$0,01/min",
          "llm": "$0,02/min",
          "tts": "$0,03/min (grootste)"
        },
        "metrics": [
          {
            "label": "Per minuut",
            "value": "≈ $0,09"
          },
          {
            "label": "Minuten / dag",
            "value": "240.000"
          }
        ],
        "flows": [
          "$0,01",
          "$0,01",
          "$0,02",
          "$0,03"
        ]
      },
      {
        "title": "Trek aan de kostenhendels",
        "text": [
          "Begin met de grootste post. Een goedkopere stem, antwoorden van 2 zinnen in plaats van 4, en gecachete audio voor de begroeting en opvullers brengen TTS van $0,03 naar $0,01. Een klein model voor makkelijke beurten (\"ja\", een datum) halveert het LLM.",
          "Deze <b>kostenhendels</b> brengen een minuut naar zo'n $0,06: ruwweg $7.200 per dag bespaard."
        ],
        "takeaway": "Bewaak voordat je spreekt, redigeer voordat je opslaat, dimensioneer voor de piek, en prijs elke minuut.",
        "subs": {
          "llm": "klein model, makkelijke beurten · $0,01",
          "tts": "goedkoper, korter · $0,01",
          "cost": "$0,09 → ≈ $0,06"
        },
        "metrics": [
          {
            "label": "Per minuut",
            "value": "≈ $0,06"
          },
          {
            "label": "Bespaard / dag",
            "value": "≈ $7.200"
          }
        ],
        "flows": [
          "$0,01",
          "makkelijke beurt"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De voice agent van een bank stuurt elk volledig antwoord naar een groot LLM als reviewer voordat TTS het uitspreekt. Bellers wachten nu 1,8 s op elk antwoord. Wat moet je veranderen?",
        "options": [
          "De check weghalen; het hoofd-LLM is al aligned",
          "In plaats daarvan het transcript na afloop van het gesprek reviewen",
          "Elke zin checken terwijl hij binnenstroomt, met snelle regels en een kleine classifier, vóór TTS",
          "TTS meteen laten spreken en excuses maken als de reviewer het later markeert"
        ],
        "why": "Gesproken woorden kun je niet terugnemen, dus de check moet vóór TTS gebeuren, maar per zin goedkoop genoeg zijn om binnen het latencybudget te blijven."
      },
      {
        "q": "Een boekingsagent van een hotel kost $0,12 per minuut: telefoon $0,01, ASR $0,01, LLM $0,02, TTS $0,06, servers $0,02. Welke verandering probeer je eerst?",
        "options": [
          "Overstappen op een goedkopere ASR",
          "Naar een andere telefoonprovider gaan",
          "Bij elke beurt een kleiner LLM gebruiken",
          "Kortere antwoorden, een goedkopere stem en gecachete veelgebruikte zinnen"
        ],
        "why": "Pak eerst de grootste post van de stapel aan. Hier is TTS de helft van de kosten, en die groeit met hoeveel woorden de agent zegt."
      }
    ]
  }
});
