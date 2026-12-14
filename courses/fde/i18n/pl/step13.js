// Polski: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Kaskada vs speech-to-speech wobec budżetu opóźnień",
    "summary": "Zbuduj agenta głosowego z ASR, LLM i TTS, zsumuj milisekundy i porównaj go z jednym modelem speech-to-speech.",
    "nodes": {
      "caller": {
        "label": "Pacjent dzwoni",
        "sub": "„Mogę przenieść higienizację na piątek?”"
      },
      "asr": {
        "label": "ASR",
        "sub": "mowa → tekst, streaming",
        "tag": "mowa na tekst"
      },
      "llm": {
        "label": "LLM",
        "sub": "decyduje, sprawdza kalendarz"
      },
      "tts": {
        "label": "TTS",
        "sub": "tekst → mowa, streaming",
        "tag": "tekst na mowę"
      },
      "s2s": {
        "label": "Model speech-to-speech",
        "sub": "audio na wejściu i wyjściu"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "tekst",
      "l-t": "tekst",
      "t-c": "audio z powrotem",
      "c-s": "audio",
      "s-c": "audio"
    },
    "steps": [
      {
        "title": "Rozmowa telefoniczna ma zegar",
        "text": [
          "Sieć 60 klinik stomatologicznych dostaje 9000 telefonów tygodniowo w sprawie umawiania i przekładania wizyt. Chce, żeby odbierał je agent AI.",
          "W rozmowie ludzie odpowiadają w ciągu mniej więcej pół sekundy. Po około 1,2 sekundy ciszy dzwoniący zaczynają mówić „Halo?”. FDE ustala więc cel: pierwszy dźwięk w ciągu <b>800 ms</b> od momentu, gdy dzwoniący skończy."
        ],
        "metrics": [
          {
            "label": "Telefony / tydz.",
            "value": "9000"
          },
          {
            "label": "Cel",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Kaskada, część 1: mowa na tekst",
        "text": [
          "Klasyczny projekt to <b>kaskada</b> trzech modeli. Najpierw streamingowy ASR zamienia audio w tekst, gdy pacjent jeszcze mówi, aktualizując swoje przypuszczenie mniej więcej co 100 ms.",
          "Gdy pacjent przestaje mówić, system czeka około 300 ms ciszy, żeby mieć pewność, że tura się skończyła (endpointing), a potem ASR finalizuje tekst."
        ],
        "metrics": [
          {
            "label": "Czekanie endpointingu",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          }
        ],
        "flows": [
          "audio"
        ]
      },
      {
        "title": "Kaskada, część 2: LLM decyduje",
        "text": [
          "Transkrypt trafia do LLM razem z dotychczasową rozmową. Model decyduje, co zrobić, w razie potrzeby sprawdza kalendarz kliniki i zaczyna pisać odpowiedź.",
          "Dla budżetu liczą się tylko <em>pierwsze</em> tokeny, bo wszystko po nich jest streamowane. Czas do pierwszego tokenu to tu około 350 ms."
        ],
        "metrics": [
          {
            "label": "Czekanie endpointingu",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          },
          {
            "label": "Pierwszy token LLM",
            "value": "350 ms"
          }
        ],
        "flows": [
          "tekst"
        ]
      },
      {
        "title": "Kaskada, część 3: mów, a potem zsumuj",
        "text": [
          "Streamingowy TTS zamienia pierwsze słowa w audio w około 150 ms, a sieć dokłada około 100 ms. WebRTC (zbudowany do audio w czasie rzeczywistym) utrzymuje to niżej niż zwykły WebSocket przy słabym połączeniu.",
          "Łącznie: około 1000 ms. Ponad budżet, ale każdy etap jest widoczny i można go stroić osobno."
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
            "label": "TTS + sieć",
            "value": "250 ms"
          },
          {
            "label": "Łącznie",
            "value": "≈ 1000 ms"
          }
        ],
        "flows": [
          "tekst",
          "audio"
        ],
        "callout": "Pierwszy dźwięk po ≈ 1,0 s"
      },
      {
        "title": "Alternatywa: jeden model speech-to-speech",
        "text": [
          "Model speech-to-speech słyszy audio i odpowiada bezpośrednio audio. Brak przekazań między modelami, więc odpowiedzi mogą zaczynać się po 400–600 ms, a model słyszy ton: zmartwiony pacjent brzmi na zmartwionego.",
          "Haczyk: w środku nie ma tekstu do sprawdzenia ani zalogowania, dokładne sformułowania i wywołania narzędzi są trudniejsze do kontrolowania, a modeli do wyboru jest mniej i są droższe za minutę."
        ],
        "metrics": [
          {
            "label": "Pierwszy dźwięk",
            "value": "≈ 500 ms"
          },
          {
            "label": "Kontrola + audyt",
            "value": "trudniejsze"
          }
        ],
        "flows": [
          "audio",
          "audio"
        ]
      },
      {
        "title": "Wybieraj pod przypadek użycia",
        "text": [
          "Ta klinika potrzebuje niezawodnych akcji w kalendarzu, dokładnych sformułowań przy zasadach i transkryptów do przeglądu compliance. FDE wybiera <b>kaskadę</b> i planuje odzyskać brakujące 200 ms trikami ze streamingiem (za dwie lekcje).",
          "Przy otwartej, emocjonalnej rozmowie z niewieloma narzędziami speech-to-speech może być lepszym wyborem."
        ],
        "takeaway": "Kaskada = kontrola i widoczność; speech-to-speech = szybkość i naturalny ton. W obu przypadkach planuj budżet co do milisekundy.",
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
        "q": "Która liczba dotycząca LLM w streamingowej kaskadzie trafia do budżetu opóźnień głosu?",
        "options": [
          "Łączny czas generowania całej odpowiedzi",
          "Czas do pierwszego tokenu",
          "Tokeny na sekundę uśrednione z całego dnia",
          "Rozmiar modelu w parametrach"
        ],
        "why": "Odpowiedź jest streamowana do TTS, więc dzwoniący słyszy audio, gdy tylko dotrą pierwsze tokeny. Reszta nakłada się na mówienie."
      },
      {
        "q": "Dlaczego regulowany klient może woleć kaskadę od speech-to-speech?",
        "options": [
          "Jest zawsze szybsza",
          "Na każdym etapie produkuje tekst, który można sprawdzić, zalogować i kontrolować",
          "Nie potrzebuje ASR",
          "Lepiej radzi sobie z emocjami"
        ],
        "why": "Tekst w środku daje ślad audytowy i miejsce na stosowanie reguł i dokładnych sformułowań. Szybkość i ton przemawiają za speech-to-speech."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Turn-taking: endpointing, barge-in, backchannele",
    "summary": "Zdecyduj, kiedy dzwoniący skończył, przestań mówić w chwili, gdy przerywa, i ignoruj „mhm”.",
    "nodes": {
      "caller": {
        "label": "Dzwoniący",
        "sub": "„Mój numer konta to 4471…”"
      },
      "vad": {
        "label": "Detektor głosu (VAD)",
        "sub": "mowa czy cisza?"
      },
      "turn": {
        "label": "Detektor tury",
        "sub": "czy myśl jest skończona?"
      },
      "llm": {
        "label": "LLM",
        "sub": "pisze odpowiedź"
      },
      "tts": {
        "label": "Odtwarzanie TTS",
        "sub": "mówi do dzwoniącego"
      },
      "mem": {
        "label": "Pamięć rozmowy",
        "sub": "co faktycznie padło"
      }
    },
    "edges": {
      "c-v": "audio",
      "v-l": "500 ms ciszy = koniec",
      "t-l": "koniec tury",
      "l-tts": "odpowiedź",
      "tts-c": "audio",
      "v-tts": "stop!",
      "tts-m": "usłyszana część"
    },
    "steps": [
      {
        "title": "Dwie osoby, jedna linia telefoniczna",
        "text": [
          "Infolinia rozliczeń firmy energetycznej odbiera 5000 telefonów dziennie. Rozmowa telefoniczna jest <b>full duplex</b>: obie strony mogą mówić jednocześnie. Agent w stylu krótkofalówki (half-duplex), który głuchnie, gdy mówi, brzmi jak robot.",
          "Agent musi więc stale odpowiadać na dwa pytania: czy dzwoniący skończył? I czy mi przerywa?"
        ],
        "metrics": [
          {
            "label": "Telefony / dzień",
            "value": "5000"
          }
        ],
        "flows": [
          "głos",
          "głos"
        ]
      },
      {
        "title": "Sama cisza przerywa ludziom",
        "text": [
          "Prosta reguła: detektor aktywności głosowej czeka na 500 ms ciszy, a potem ogłasza koniec tury. To szybkie, ale ludzie robią pauzy w pół myśli.",
          "Dzwoniący mówi „Mój numer konta to 4471…” i zerka na rachunek. Agent wcina się: „Przepraszam, ten numer jest za krótki”. 14% rozmów ma takie przerwanie."
        ],
        "metrics": [
          {
            "label": "Rozmowy z przerwaniem",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "koniec?"
        ],
        "callout": "…9026 (za późno, agent już mówi)"
      },
      {
        "title": "Słuchaj słów, nie tylko ciszy",
        "text": [
          "Model <b>detektora tury</b> patrzy na dotychczasowe słowa. „Mój numer konta to 4471” jest wyraźnie niedokończone, więc czeka do 2 sekund. „Tak, zgadza się.” jest kompletne, więc agent odpowiada już po 200 ms.",
          "Czekanie może też dopasowywać się do mówiącego: szybcy mówcy dostają krótsze timeouty, powolni i rozważni dłuższe."
        ],
        "subs": {
          "caller": "„…4471… 9026.”"
        },
        "metrics": [
          {
            "label": "Rozmowy z przerwaniem",
            "value": "14% → 2%"
          },
          {
            "label": "Przerwa przy wyraźnym końcu",
            "value": "200 ms"
          }
        ],
        "flows": [
          "pauza",
          "koniec"
        ]
      },
      {
        "title": "Barge-in: przestań mówić natychmiast",
        "text": [
          "Agent odczytuje trzy opcje płatności. W połowie pierwszej dzwoniący mówi „to z polecenia zapłaty”. To <b>barge-in</b>.",
          "Detektor słyszy mowę, gdy agent mówi, i wysyła stop: odtwarzanie zatrzymuje się w ciągu około 150 ms, niedokończona odpowiedź LLM jest anulowana, a audio w kolejce wyrzucane."
        ],
        "subs": {
          "caller": "„To z polecenia zapłaty.”",
          "tts": "zatrzymane w pół zdania"
        },
        "metrics": [
          {
            "label": "Czas zatrzymania",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "mowa",
          "stop"
        ]
      },
      {
        "title": "Nie każdy dźwięk to przerwanie",
        "text": [
          "Kaszel, telewizor czy uprzejme „mhm” nie powinny zatrzymywać agenta. Te małe dźwięki „słucham cię” to <b>backchannele</b>.",
          "Wymagaj prawdziwych słów i co najmniej około 300 ms mowy, zanim się zatrzymasz. Jeśli agent jednak przestał, a dzwoniący potem nic nie mówi, potraktuj to jako fałszywe przerwanie i dokończ zdanie."
        ],
        "subs": {
          "caller": "„mhm”",
          "tts": "mówi dalej"
        },
        "flows": [
          "mhm"
        ],
        "callout": "krótko + bez słów → ignoruj"
      },
      {
        "title": "Pamiętaj tylko to, co dzwoniący usłyszał",
        "text": [
          "Po barge-in LLM miał napisane wszystkie trzy opcje, ale dzwoniący usłyszał tylko połowę pierwszej. Jeśli pamięć trzyma cały tekst, agent powie później „jak wspomniałem, opcja trzecia…”, której dzwoniący nigdy nie usłyszał.",
          "Komponent odtwarzania raportuje dokładnie, gdzie się zatrzymał, i pamięć jest tam przycinana."
        ],
        "takeaway": "Dobry turn-taking = czekaj na skończone myśli, zatrzymuj się natychmiast przy prawdziwych przerwaniach, ignoruj resztę.",
        "subs": {
          "mem": "przycięta do usłyszanej części"
        },
        "flows": [
          "cięcie"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dzwoniącym ciągle się przerywa, gdy dyktują długie numery. Jaka jest najlepsza poprawka?",
        "options": [
          "Skrócić timeout ciszy do 200 ms",
          "Użyć detektora tury, który widzi, że zdanie jest niedokończone, i czeka dłużej",
          "Wyłączyć barge-in",
          "Użyć szybszego LLM"
        ],
        "why": "Sama cisza nie odróżni pauzy od końca. Patrzenie na słowa pozwala agentowi czekać dłużej tylko wtedy, gdy myśl jest niepełna."
      },
      {
        "q": "Gdy agent mówi, dzwoniący mówi „mhm”. Co powinno się stać?",
        "options": [
          "Natychmiast przestać i zapytać, o co chodziło",
          "Mówić dalej: to backchannel, nie przerwanie",
          "Zakończyć rozmowę",
          "Zacząć zdanie od początku"
        ],
        "why": "Backchannele sygnalizują „słucham”. Zatrzymywanie się przy nich sprawia, że agent wydaje się nerwowy."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Ukrywanie opóźnień: chunking, streaming TTS, wypełniacze",
    "summary": "Spraw, by agent brzmiał szybko: zaczynaj mówić wcześnie i nigdy nie zostawiaj martwej ciszy.",
    "nodes": {
      "caller": {
        "label": "Dzwoniący",
        "sub": "„Czy moja recepta jest gotowa?”"
      },
      "llm": {
        "label": "LLM",
        "sub": "pisze odpowiedź"
      },
      "chunk": {
        "label": "Dzielnik zdań",
        "sub": "przekazuje każde zdanie"
      },
      "tts": {
        "label": "TTS",
        "sub": "cała odpowiedź naraz"
      },
      "api": {
        "label": "System apteki",
        "sub": "sprawdzenie recepty ≈ 2,5 s"
      },
      "filler": {
        "label": "Audio wypełniacz",
        "sub": "„Już sprawdzam…”"
      }
    },
    "edges": {
      "c-l": "transkrypt",
      "l-t": "cała odpowiedź",
      "l-ch": "tokeny",
      "ch-t": "zdanie",
      "t-c": "audio",
      "l-api": "check_refill()",
      "f-c": "gra teraz"
    },
    "steps": [
      {
        "title": "Czekanie na całą odpowiedź jest wolne",
        "text": [
          "Infolinia recept sieci aptek. Pierwsza wersja czeka na pełną odpowiedź LLM (1,6 s), a potem zamienia całość w mowę (0,6 s). Dzwoniący nie słyszy nic przez 2,4 sekundy po tym, jak skończy mówić.",
          "Dzwoniący oceniają szybkość po <b>czasie do pierwszego audio</b>, a nie po tym, kiedy kończy się ostatnie słowo."
        ],
        "metrics": [
          {
            "label": "Czas do 1. audio",
            "value": "2,4 s"
          }
        ],
        "flows": [
          "cały tekst",
          "audio"
        ]
      },
      {
        "title": "Wyślij pierwsze zdanie, gdy tylko powstanie",
        "text": [
          "<b>Dzielnik zdań</b> siedzi między LLM a TTS. Zbiera tokeny i przekazuje każde zdanie, gdy tylko się skończy, na kropce lub znaku zapytania albo na przecinku po kilkunastu słowach.",
          "Nie może rozciąć w środku „dr. Patel” ani „12,50 $”. Pierwsze zdanie jest gotowe po około 350 ms."
        ],
        "subs": {
          "tts": "jedno zdanie naraz"
        },
        "metrics": [
          {
            "label": "1. zdanie gotowe",
            "value": "350 ms"
          }
        ],
        "flows": [
          "tokeny",
          "zdanie 1"
        ]
      },
      {
        "title": "Streamingowy TTS mówi w trakcie syntezy",
        "text": [
          "Streamingowy model TTS zaczyna wysyłać audio od pierwszych słów zdania, w małych ramkach, zamiast najpierw renderować całe zdanie. Audio zaczyna się około 120 ms po dotarciu tekstu.",
          "Teraz odpowiedź startuje po mniej więcej pół sekundy, podczas gdy reszta wciąż jest pisana."
        ],
        "subs": {
          "tts": "streamowane ramki audio",
          "caller": "słyszy początek odpowiedzi"
        },
        "metrics": [
          {
            "label": "Czas do 1. audio",
            "value": "2,4 s → 0,55 s"
          }
        ],
        "flows": [
          "tekst",
          "audio"
        ]
      },
      {
        "title": "Wolne wywołanie narzędzia to martwa cisza",
        "text": [
          "„Czy moja recepta jest gotowa?” wymaga sprawdzenia w systemie apteki, co trwa około 2,5 sekundy. LLM nie może odpowiedzieć, dopóki wynik nie wróci.",
          "Przez telefon 2,5 sekundy ciszy brzmi jak zerwane połączenie. Dzwoniący mówią „Halo?”, co z kolei myli detektor tury."
        ],
        "subs": {
          "caller": "„…Halo?”"
        },
        "metrics": [
          {
            "label": "Cisza",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "sprawdź",
          "wynik"
        ]
      },
      {
        "title": "Wypełnij lukę naturalną frazą",
        "text": [
          "Gdy startuje wywołanie narzędzia, które ma potrwać dłużej niż około sekundę, odtwórz krótką nagraną wcześniej frazę: „Już to dla pana sprawdzam”. Nie kosztuje czasu LLM i uczciwie wypełnia czekanie.",
          "Rotuj kilka fraz, żeby nie brzmiało to sztucznie, a jeśli sprawdzanie się przeciąga, dodaj linijkę o postępie, np. „Jeszcze chwilka, wyszukuję”."
        ],
        "subs": {
          "caller": "słyszy „Już sprawdzam…”"
        },
        "metrics": [
          {
            "label": "Martwa cisza",
            "value": "2,5 s → 0,3 s"
          }
        ],
        "flows": [
          "wypełn.",
          "sprawdź"
        ]
      },
      {
        "title": "Zacznij myśleć, zanim dzwoniący skończy",
        "text": [
          "<b>Speculative generation</b> uruchamia LLM na częściowym transkrypcie, gdy endpointing wciąż decyduje, czy dzwoniący skończył. Jeśli mówi dalej, projekt jest wyrzucany.",
          "To oszczędza kolejne mniej więcej 200 ms, kosztem trochę zmarnowanych tokenów. Razem te triki sprowadzają kaskadę poniżej celu 800 ms."
        ],
        "takeaway": "Nie zawsze możesz przyspieszyć system, ale zawsze możesz sprawić, że zacznie mówić wcześniej.",
        "metrics": [
          {
            "label": "Głos do głosu",
            "value": "≈ 750 ms"
          },
          {
            "label": "Dodatkowe tokeny",
            "value": "+8%"
          }
        ],
        "flows": [
          "częściowy",
          "projekt",
          "start"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent głosowy daje poprawne odpowiedzi, ale dzwoniący skarżą się, że jest wolny. Generowanie pełnej odpowiedzi trwa 3 sekundy. Co pomoże najbardziej?",
        "options": [
          "Większy model",
          "Dzielenie odpowiedzi na zdania i streamowanie ich do streamingowego TTS",
          "Obniżenie jakości audio",
          "Czekanie na pełną odpowiedź i szybsze mówienie"
        ],
        "why": "Odczuwana szybkość to czas do pierwszego audio. Streamowanie pierwszego zdania pozwala agentowi zacząć mówić po około pół sekundy."
      },
      {
        "q": "Kiedy fraza-wypełniacz to dobry ruch?",
        "options": [
          "Przed każdą odpowiedzią",
          "Gdy wywołanie narzędzia ma potrwać dłużej niż około sekundę",
          "Tylko gdy dzwoniący jest zły",
          "Zamiast odpowiadania na pytanie"
        ],
        "why": "Wypełniacze ukrywają prawdziwe czekanie. Używane w każdej turze brzmią jak robot i dodają opóźnienie."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Od linii telefonicznej do produkcji: SIP, przekazanie, evale",
    "summary": "Podłącz agenta do prawdziwych rozmów telefonicznych, przekazuj je człowiekowi z kontekstem i mierz go na produkcji.",
    "nodes": {
      "caller": {
        "label": "Kierowca po wypadku",
        "sub": "dzwoni na linię szkód"
      },
      "carrier": {
        "label": "Operator telefonii",
        "sub": "SIP trunk"
      },
      "media": {
        "label": "Media gateway",
        "sub": "audio telefonu ↔ strumień agenta"
      },
      "agent": {
        "label": "Agent głosowy",
        "sub": "ASR · LLM · TTS + narzędzia"
      },
      "human": {
        "label": "Likwidator",
        "sub": "dostaje rozmowę + podsumowanie"
      },
      "sim": {
        "label": "Symulowani dzwoniący",
        "sub": "500 testowych person"
      },
      "evals": {
        "label": "Evale + metryki",
        "sub": "każda rozmowa oceniona"
      },
      "trace": {
        "label": "Trace rozmowy",
        "sub": "audio + tekst + czasy"
      }
    },
    "edges": {
      "c-ca": "rozmowa",
      "ca-m": "SIP + RTP",
      "m-a": "audio",
      "a-h": "warm transfer",
      "s-ca": "testowe rozmowy",
      "a-e": "transkrypty",
      "e-t": "szczegóły"
    },
    "steps": [
      {
        "title": "Jak rozmowa telefoniczna dociera do twojego agenta",
        "text": [
          "Ubezpieczyciel samochodowy chce agenta na infolinii szkód: 4000 telefonów dziennie, wiele z pobocza drogi. Rozmowa wędruje z sieci telefonicznej do operatora, który przekazuje ją do twojego systemu przez <b>SIP</b>.",
          "SIP to sygnalizacja: kto dzwoni, jakiego formatu audio użyć, rozłączenie. Samo audio płynie osobno jako pakiety <b>RTP</b>, każdy niesie 20 ms dźwięku."
        ],
        "metrics": [
          {
            "label": "Telefony / dzień",
            "value": "4000"
          },
          {
            "label": "Audio telefonu",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "dzwoni",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Połącz audio telefonu z agentem",
        "text": [
          "Media gateway zamienia wąskopasmowe audio telefonu w strumień, którego oczekuje twój ASR, a audio z TTS z powrotem w RTP. Przekazuje też naciśnięcia klawiatury (DTMF) jako czyste zdarzenia.",
          "Przy 12-cyfrowym numerze polisy „proszę wpisać go na klawiaturze” wygrywa z rozpoznawaniem mowy na wietrznym poboczu."
        ],
        "flows": [
          "audio",
          "audio"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Przekaż człowiekowi, z kontekstem",
        "text": [
          "Kierowca wspomina, że pasażer jest ranny. Zasady mówią, że obrażenia idą do człowieka. Agent wywołuje narzędzie transferu i robi <b>warm transfer</b>: włącza likwidatora do rozmowy i najpierw wysyła mu na ekran podsumowanie.",
          "Imię, polisa, lokalizacja, pojazdy, zgłoszone obrażenia, co już zebrano. Kierowca nigdy nie musi powtarzać historii."
        ],
        "metrics": [
          {
            "label": "Transfery z podsumowaniem",
            "value": "100%"
          }
        ],
        "flows": [
          "rozmowa + podsum."
        ],
        "callout": "Polisa 40-17… · I-95 zjazd 12 · 1 ranny pasażer"
      },
      {
        "title": "Testuj symulowanymi dzwoniącymi przed startem",
        "text": [
          "Przed startem 500 symulowanych dzwoniących wybiera numer przez prawdziwą ścieżkę telefoniczną: zdenerwowany kierowca, silny akcent, hałas autostrady, ktoś, kto podaje zły numer polisy.",
          "LLM-sędzia ocenia każdy transkrypt względem oczekiwanego wyniku. Pierwszy przebieg zalicza 87%, a porażki stają się listą poprawek."
        ],
        "metrics": [
          {
            "label": "Zaliczone w symulacji",
            "value": "87%"
          }
        ],
        "flows": [
          "rozmowa",
          "ocena"
        ]
      },
      {
        "title": "Mierz na produkcji to, co ważne",
        "text": [
          "Na żywo zespół śledzi kilka liczb dziennie: ukończenie zadania (szkoda poprawnie zarejestrowana), odsetek transferów, opóźnienie głos-do-głosu na p50 i p95, przerwania na rozmowę i koszt za minutę.",
          "p95 liczy się bardziej niż średnia: najwolniejsza 1 rozmowa na 20 to ta, przy której dzwoniący się rozłączają."
        ],
        "metrics": [
          {
            "label": "Ukończenie zadania",
            "value": "91%"
          },
          {
            "label": "Odsetek transferów",
            "value": "18%"
          },
          {
            "label": "Opóźnienie p95",
            "value": "1,1 s"
          },
          {
            "label": "Koszt / min",
            "value": "0,09 $"
          }
        ],
        "flows": [
          "rozmowa"
        ]
      },
      {
        "title": "Debuguj złą rozmowę z jej trace'a",
        "text": [
          "Zarejestrowano szkodę dla „Kia Nero”. Trace tej rozmowy pokazuje tura po turze audio, co usłyszał ASR, co widział i zrobił LLM i ile trwał każdy krok.",
          "Przyczyna: ASR nie znał nazwy modelu. Poprawka: wzmocnij nazwy pojazdów w słowniku ASR i potwierdzaj kluczowe fakty („Kia Niro z 2021 roku, zgadza się?”)."
        ],
        "takeaway": "Agent głosowy to system telefoniczny plus AI: planuj telefonię, przekazanie do człowieka i evale od pierwszego dnia.",
        "flows": [
          "rozmowa 7731"
        ],
        "callout": "tura 6 · ASR: „Kia Nero” ✕"
      }
    ],
    "quiz": [
      {
        "q": "Co przenoszą SIP i RTP w rozmowie telefonicznej z agentem głosowym?",
        "options": [
          "SIP przenosi audio, RTP transkrypt",
          "SIP zestawia i kończy połączenie; RTP przenosi pakiety audio",
          "Oba przenoszą audio w różnych kodekach",
          "SIP jest dla komórek, RTP dla telefonów stacjonarnych"
        ],
        "why": "SIP to sygnalizacja (kto, jak, rozłączenie). RTP przenosi właściwy dźwięk w małych pakietach z czasem."
      },
      {
        "q": "Co sprawia, że przekazanie do człowieka jest „ciepłe”, a nie „zimne”?",
        "options": [
          "Dzieje się szybciej",
          "Człowiek dostaje kontekst (podsumowanie) przed dołączeniem dzwoniącego lub w tej chwili, więc dzwoniący nie musi się powtarzać",
          "Agent zostaje na linii na zawsze",
          "Dzwoniący jest najpierw zawieszany"
        ],
        "why": "Wartość ciepłego transferu to przekazanie kontekstu. Zimny transfer tylko przenosi rozmowę."
      }
    ]
  }
});
