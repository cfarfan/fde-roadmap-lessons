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
          "Ta klinika potrzebuje niezawodnych akcji w kalendarzu, dokładnych sformułowań przy zasadach i transkryptów do przeglądu compliance. FDE wybiera <b>kaskadę</b> i planuje odzyskać brakujące 200 ms trikami ze streamingiem (dalej w tym kroku).",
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
  "voice-duplex-turn-detection": {
    "title": "Słuchanie w full-duplex i czekanie na turę, które się dopasowuje",
    "summary": "Agent klinik stomatologicznych uczy się słyszeć pacjenta, gdy sam mówi, i rozpoznawać „skończone” po słowach, tonie, tempie dzwoniącego i pytaniu, które właśnie zadał.",
    "nodes": {
      "caller": {
        "label": "Pacjent",
        "sub": "„Mogę się umówić na higienizację?”"
      },
      "mic": {
        "label": "Strumień słuchania",
        "sub": "mikrofon → ASR"
      },
      "spk": {
        "label": "Strumień mówienia",
        "sub": "TTS → linia telefoniczna"
      },
      "turn": {
        "label": "Detektor tury",
        "sub": "cisza ≥ 300 ms = koniec"
      },
      "llm": {
        "label": "Agent rezerwacji",
        "sub": "LLM + kalendarz kliniki"
      }
    },
    "edges": {
      "c-m": "głos",
      "m-l": "transkrypt",
      "m-t": "audio + słowa",
      "l-t": "o co pytałem",
      "l-s": "odpowiedź",
      "s-c": "głos",
      "s-m": "bez echa"
    },
    "steps": [
      {
        "title": "Half-duplex: krótkofalówka w telefonie",
        "text": [
          "60 klinik stomatologicznych ma już działającą kaskadę. Wersja pierwsza jest <b>half-duplex</b>: agent albo słucha, albo mówi, nigdy jedno i drugie. Gdy czyta wolne terminy, jego mikrofon jest wyłączony.",
          "W połowie pacjent mówi „Nie, czwartek!”. Nikt tego nie słyszy, a agent i tak czyta wszystkie sześć terminów na wtorek."
        ],
        "subs": {
          "mic": "WYŁ. podczas mówienia"
        },
        "metrics": [
          {
            "label": "Mikrofon przy mówieniu",
            "value": "wył."
          },
          {
            "label": "Przeczytane terminy",
            "value": "6 z 6"
          }
        ],
        "flows": [
          "terminy wtorek",
          "termin 1…6",
          "„Nie, czwartek!”"
        ]
      },
      {
        "title": "Full-duplex: słuchaj, gdy mówisz",
        "text": [
          "<b>Full-duplex</b> uruchamia oba strumienie naraz. Strumień mówienia czyta terminy, a strumień słuchania wciąż słyszy pacjenta, więc „Nie, czwartek!” dociera po terminie 2 i agent może zmienić dzień.",
          "Jeden haczyk: mikrofon łapie też głos samego agenta. Usuwanie echa go odejmuje, inaczej agent przerywałby sam sobie."
        ],
        "takeaway": "Rozmowa telefoniczna jest full-duplex, więc twój agent też musi być.",
        "subs": {
          "mic": "zawsze wł."
        },
        "metrics": [
          {
            "label": "Mikrofon przy mówieniu",
            "value": "wł."
          },
          {
            "label": "Przeczytane terminy",
            "value": "2 z 6"
          }
        ],
        "flows": [
          "termin 2",
          "„Nie, czwartek!”",
          "czwartek",
          "echo"
        ]
      },
      {
        "title": "Czy pacjent skończył? Policz ciszę",
        "text": [
          "Teraz agent musi zdecydować, kiedy tura się kończy. Prosty sposób to <b>detekcja oparta na ciszy</b>: 300 ms spokoju oznacza koniec, jak w budżecie opóźnień. Pacjent, który robi sekundę przerwy, żeby znaleźć kartę, zostaje ucięty; wydłuż to do sekundy, a każda odpowiedź zacznie się za późno.",
          "Powiedz klinice wprost: jeden stały timer jest albo niegrzeczny, albo wolny."
        ],
        "subs": {
          "caller": "„Mój numer to 555…” (szuka karty)"
        },
        "metrics": [
          {
            "label": "Czekanie przed odpowiedzią",
            "value": "300 ms"
          },
          {
            "label": "Rozmowy z ucięciem",
            "value": "9%"
          }
        ],
        "flows": [
          "„mój numer to 555…”",
          "300 ms ciszy",
          "koniec?"
        ]
      },
      {
        "title": "Słuchaj słów i melodii",
        "text": [
          "Detekcja tury <b>oparta na modelu</b>: mały model czyta słowa i prozodię, czyli wysokość i tempo głosu. „Mój numer to 555…” z płaską intonacją jest niedokończone, więc słucha dalej.",
          "„Czwartek pasuje.” z opadającą intonacją jest wyraźnie skończone, więc agent odpowiada po około 200 ms zamiast 300."
        ],
        "subs": {
          "turn": "słowa + ton → P(koniec)",
          "caller": "„Czwartek pasuje.”"
        },
        "labels": {
          "m-t": "słowa + ton"
        },
        "metrics": [
          {
            "label": "Czekanie przy jasnym końcu",
            "value": "300 → 200 ms"
          },
          {
            "label": "Rozmowy z ucięciem",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "„Czwartek pasuje.” ↘",
          "koniec 94%"
        ],
        "callout": "„555…” płasko → 12% koniec: słuchaj dalej"
      },
      {
        "title": "Dynamiczny endpointing: dopasuj się do mówiącego",
        "text": [
          "Model wciąż potrzebuje awaryjnego limitu ciszy. <b>Dynamiczny endpointing</b> ustawia go dla każdego dzwoniącego na podstawie jego własnych pauz.",
          "82-letnia pacjentka, która w pół zdania robi około sekundy przerwy, dostaje limit 1,4 s; ktoś szybki, kto odpowiada seriami, dostaje 450 ms. Nikt nie jest ucinany, nikt nie czeka na darmo."
        ],
        "subs": {
          "caller": "mówi wolno · pauzy ≈ 1 s",
          "turn": "limit: 1400 ms"
        },
        "metrics": [
          {
            "label": "Limit, ta osoba",
            "value": "1,4 s"
          },
          {
            "label": "Limit, szybki rozmówca",
            "value": "450 ms"
          }
        ],
        "flows": [
          "pauza ≈ 1 s",
          "tempo"
        ]
      },
      {
        "title": "Dopasuj się do pytania, które właśnie padło",
        "text": [
          "Agent wie, o co zapytał, więc mówi o tym detektorowi. Po „Jaki jest pana adres domowy?” ludzie robią pauzy między ulicą, miastem i kodem: dodaj około 800 ms. Po „Czy pasuje 15:00?” „tak” jest od razu kompletne: zejdź do 200 ms.",
          "Ten <b>kontekst pytania</b> zmniejsza ucięcia do około 1%."
        ],
        "takeaway": "Słuchaj, gdy mówisz, oceniaj „koniec” po słowach i tonie, a czekanie dopasuj do osoby i pytania.",
        "subs": {
          "turn": "„adres?” → +800 ms",
          "caller": "„Wiązowa 14… Kraków…”"
        },
        "metrics": [
          {
            "label": "Po „adres?”",
            "value": "+800 ms"
          },
          {
            "label": "Po „15:00?”",
            "value": "200 ms"
          },
          {
            "label": "Rozmowy z ucięciem",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "pytanie: adres",
          "„Wiązowa 14… Kraków…”",
          "koniec"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent banku do aktywacji kart prosi o 16-cyfrowy numer karty. Dzwoniący czytają go grupami po cztery, z około sekundą przerwy między grupami, a agent wchodzi w słowo po pierwszej grupie. Co zmieniasz?",
        "options": [
          "Robisz agenta half-duplex, żeby nie dało się mu przerwać",
          "Obniżasz limit ciszy do 200 ms dla każdego pytania",
          "Dajesz temu pytaniu dłuższe czekanie i pozwalasz modelowi tury zobaczyć, że 4 z 16 cyfr to niedokończona odpowiedź",
          "Przechodzisz na szybszy LLM"
        ],
        "why": "Pytanie mówi ci, że nadchodzi długa odpowiedź pełna pauz. Wydłuż czekanie tylko dla tego pytania i pozwól słowom zdecydować, kiedy naprawdę jest koniec."
      },
      {
        "q": "Głosowy konsjerż hotelu wymienia osiem restauracji. Goście mówią „czekaj, ta druga!”, ale on ciągnie do końca. Czego brakuje?",
        "options": [
          "Audio full-duplex: mikrofon musi być otwarty, gdy agent mówi",
          "Dłuższego progu ciszy",
          "Większego modelu językowego",
          "Krótszych nazw restauracji"
        ],
        "why": "Agent half-duplex jest głuchy, gdy mówi. Full-duplex (z usuwaniem echa) pozwala mu słyszeć i reagować w pół zdania."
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
  "voice-pauses-unfinished-input": {
    "title": "Pauzy i niedokończone odpowiedzi: nie ucinaj dzwoniącego",
    "summary": "Dzwoniący zatrzymują się, żeby pomyśleć, albo czytają numer kawałkami; naucz się, kiedy cisza znaczy „koniec”, a kiedy „jeszcze mówię”.",
    "nodes": {
      "s1": {
        "label": "Część 1",
        "sub": "„Eee… zaraz znajdę…”",
        "tag": "dzwoniący mówi"
      },
      "s2": {
        "label": "Część 2",
        "sub": "„…dobra, to jest—” (zagłuszone)",
        "tag": "dzwoniący mówi"
      },
      "s3": {
        "label": "Część 3",
        "sub": "„0142.”",
        "tag": "dzwoniący mówi"
      },
      "d1": {
        "label": "Pauza 1: odpowiadać?",
        "sub": "> 2 s ciszy → odpowiedź",
        "tag": "decyzja"
      },
      "d2": {
        "label": "Pauza 2: odpowiadać?",
        "sub": "6 z 10 cyfr → czekaj",
        "tag": "decyzja"
      },
      "agent": {
        "label": "Głos agenta",
        "sub": "„Przepraszam, nie dosłyszałem.”"
      },
      "noise": {
        "label": "Hałas uliczny",
        "sub": "głośnik przy ruchliwej ulicy"
      },
      "rule": {
        "label": "Reguły endpointingu",
        "sub": "wypełniacz na końcu → nie odpowiadaj po 2 s"
      }
    },
    "edges": {
      "g1": "3,5 s ciszy",
      "g2": "2,2 s ciszy",
      "s1-d1": "cisza",
      "s2-d2": "cisza",
      "d1-a": "odpowiedź",
      "s3-a": "komplet"
    },
    "steps": [
      {
        "title": "Dlaczego agent wciąż wchodzi w słowo",
        "text": [
          "Wracamy na infolinię rozliczeń firmy energetycznej: detektor tury zmniejszył ucięcia do 2%, czyli około 100 rozmów dziennie. Odsłuchujesz 40 z nich. Większość to dzwoniący, którzy zmieniają numer telefonu albo e-mail.",
          "Każde czekanie wciąż kończy się na stałym <b>progu ciszy</b>: najwyżej 2 s spokoju, potem agent mówi. „Eee… zaraz znajdę…” plus 3,5 s szukania i tura przepada."
        ],
        "metrics": [
          {
            "label": "Ucięte rozmowy",
            "value": "2% ≈ 100 / dzień"
          }
        ],
        "flows": [
          "2 s ciszy",
          "odpowiedź"
        ]
      },
      {
        "title": "Hałas na linii pogarsza sprawę",
        "text": [
          "Niektórzy dzwonią na głośniku przy ruchliwej ulicy. Żeby ruch uliczny nie liczył się jako mowa, <b>czułość</b> detektora głosu została obniżona.",
          "Teraz ciche „hmm…” jest poniżej progu i liczy się jako cisza, więc 2-sekundowy zegar startuje za wcześnie. W tych rozmowach ucięcia zdarzają się mniej więcej trzy razy częściej."
        ],
        "subs": {
          "s1": "„Eee… hmm… zaraz znajdę…”",
          "d1": "ciche „hmm” = cisza"
        },
        "metrics": [
          {
            "label": "Ucięcia przy hałasie",
            "value": "≈ 3× niż w ciszy"
          }
        ],
        "flows": [
          "ruch uliczny",
          "„hmm” = cisza"
        ]
      },
      {
        "title": "„Eee” znaczy „jeszcze mówię”",
        "text": [
          "„Eee”, „zaraz sprawdzę”, „chwileczkę” to <b>wypełniacze</b>: dzwoniący trzyma turę, a nie ją oddaje. Gdy transkrypt kończy się takim słowem, reguła 2 s nie działa: agent słucha dalej.",
          "Sprawdź, czy twój speech-to-text zachowuje wypełniacze; niektóre modele domyślnie je usuwają i wtedy ta reguła nigdy się nie uruchomi."
        ],
        "takeaway": "Wypełniacz na końcu zdania to „czekaj”, a nie „twoja kolej”.",
        "subs": {
          "s1": "„Eee… zaraz znajdę…”",
          "s2": "„…dobra, mam.”",
          "d1": "wypełniacz → słuchaj",
          "agent": "(cicho, słucha)"
        },
        "metrics": [
          {
            "label": "Odpowiedź po wypełniaczu",
            "value": "2 s → jeszcze nie"
          }
        ],
        "flows": [
          "eee…",
          "wciąż mówi"
        ]
      },
      {
        "title": "Długa cisza dostaje szturchnięcie, nie przejęcie",
        "text": [
          "Czasem szukanie trwa 7 sekund. Po 6 s ciszy agent odtwarza <b>łagodny komunikat</b>: „Proszę się nie spieszyć, jestem tutaj.” Nie pyta o nic nowego i nie zmienia tematu, więc dzwoniący po prostu mówi dalej.",
          "Dopiero po drugiej, dłuższej ciszy pyta: „Czy jest pan jeszcze na linii?”"
        ],
        "subs": {
          "s2": "„Mam! To jest…”",
          "d1": "6 s ciszy → komunikat",
          "agent": "„Proszę się nie spieszyć, jestem tutaj.”",
          "rule": "wypełniacz → słuchaj · 6 s ciszy → komunikat"
        },
        "labels": {
          "g1": "7 s ciszy",
          "d1-a": "komunikat"
        },
        "metrics": [
          {
            "label": "Szturchnięcie po",
            "value": "6 s"
          }
        ],
        "flows": [
          "6 s ciszy",
          "szturch."
        ]
      },
      {
        "title": "Numery telefonów przychodzą kawałkami",
        "text": [
          "Dzwoniący czyta nowy numer z ekranu: „415…” (2,5 s) „555…” (2,2 s) „0142.” Każdy kawałek sam w sobie brzmi na skończony.",
          "Ale agent prosił o numer z USA, więc zna <b>oczekiwany format</b>: 10 cyfr. Przy 3 albo 6 słucha dalej; przy 10 odpowiada."
        ],
        "subs": {
          "s1": "„To 415…”",
          "s2": "„555…”",
          "d1": "3 z 10 cyfr → czekaj",
          "agent": "„415-555-0142, tak?”",
          "rule": "wypełniacz → słuchaj · 6 s ciszy → komunikat · niepełny format → czekaj"
        },
        "labels": {
          "g1": "2,5 s ciszy",
          "g2": "2,2 s ciszy"
        },
        "metrics": [
          {
            "label": "Usłyszane cyfry",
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
        "title": "Literowane e-maile: czekaj na cały kształt",
        "text": [
          "Z e-mailem jest tak samo. „j, o, n… małpa…” nie ma jeszcze domeny, a „gmail… kropka…” nie ma końcówki. Agent czeka przez każdą pauzę, aż ma nazwę, @ i końcówkę.",
          "Potem robi <b>odczyt zwrotny</b>: literuje adres, żeby dzwoniący mógł poprawić złą literę, zanim adres zostanie zapisany."
        ],
        "takeaway": "Cisza to wskazówka, nie wyrok: wypełniacze trzymają turę, oczekiwany format mówi, kiedy odpowiedź jest pełna, a długie pauzy dostają łagodne szturchnięcie.",
        "subs": {
          "s1": "„j, o, n… małpa…”",
          "s2": "„gmail… kropka…”",
          "s3": "„com.”",
          "d1": "brak domeny → czekaj",
          "d2": "brak końcówki → czekaj",
          "agent": "„j-o-n małpa gmail.com?”"
        },
        "labels": {
          "g1": "2,4 s ciszy",
          "g2": "3 s ciszy"
        },
        "metrics": [
          {
            "label": "Ucięte rozmowy",
            "value": "2% → ≈ 0,5%"
          }
        ],
        "flows": [
          "czekaj",
          "czekaj",
          "odczyt"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent apteki prosi o 7-cyfrowy numer recepty. Dzwoniący mówi „48… 21…” i milknie na 2,5 s, czytając etykietę. Co powinien zrobić agent?",
        "options": [
          "Odpowiedzieć „Przepraszam, ten numer jest za krótki”",
          "Obniżyć próg ciszy, żeby reagować szybciej",
          "Słuchać dalej: ma 4 z 7 cyfr, więc odpowiedź nie jest skończona",
          "Poprosić dzwoniącego, żeby zaczął od nowa, wolniej"
        ],
        "why": "Gdy znasz oczekiwany format, niepełna wartość oznacza, że dzwoniący nie skończył, niezależnie od długości pauzy."
      },
      {
        "q": "Dzwoniący mówi „Hmm, zaraz wezmę kartę…” i milczy przez 8 sekund. Co powinien zrobić agent po około 6 sekundach?",
        "options": [
          "Milczeć tak długo, jak trzeba",
          "Powiedzieć „Proszę się nie spieszyć, jestem tutaj” i słuchać dalej",
          "Rozłączyć się: połączenie pewnie zerwało",
          "Zadać następne pytanie, żeby rozmowa szła dalej"
        ],
        "why": "Łagodny komunikat uspokaja dzwoniącego, że linia działa, nie odbierając mu tury."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Obsługa przerwań: wykryj, zatrzymaj, przytnij, wróć",
    "summary": "Agentowi od rozliczeń ktoś przerywa w trakcie mówienia o zwrocie: odróżnij prawdziwą mowę od kaszlu, szybko zamilknij, zapamiętaj tylko to, co padło, i wróć po fałszywym alarmie.",
    "nodes": {
      "caller": {
        "label": "Dzwoniący",
        "sub": "infolinia, na głośniku"
      },
      "gate": {
        "label": "Bramka przerwań",
        "sub": "mowa czy hałas?"
      },
      "llm": {
        "label": "LLM",
        "sub": "napisał 3 zdania"
      },
      "tts": {
        "label": "Odtwarzacz TTS",
        "sub": "mówi zdanie 1 z 3"
      },
      "mem": {
        "label": "Pamięć",
        "sub": "historia rozmowy"
      }
    },
    "edges": {
      "l-t": "tekst odpowiedzi",
      "t-c": "audio",
      "c-g": "audio z mikrofonu",
      "g-t": "stop + flush",
      "g-l": "anuluj stream",
      "l-m": "cała odpowiedź",
      "t-m": "usłyszana część"
    },
    "steps": [
      {
        "title": "Tekst jest daleko przed głosem",
        "text": [
          "Wracamy na infolinię rozliczeń firmy energetycznej. Agent tłumaczy zwrot w 3 zdaniach: „Znaleźliśmy nadpłatę na pana koncie. Żeby to naprawić, zwrócimy 84,20 $ na pana kartę. Środki powinny dotrzeć w ciągu 5 dni roboczych.”",
          "LLM napisał to wszystko w 0,6 s, ale wypowiedzenie zajmuje około 7,5 s. <b>Wygenerowane to nie usłyszane</b>, i ta różnica ma znaczenie."
        ],
        "metrics": [
          {
            "label": "Napisane",
            "value": "0,6 s"
          },
          {
            "label": "Wypowiedziane",
            "value": "≈ 7,5 s"
          }
        ],
        "flows": [
          "zdanie",
          "audio"
        ]
      },
      {
        "title": "Wykryj: kaszel to nie tura",
        "text": [
          "Mikrofon dzwoniącego jest otwarty, gdy agent mówi. Najpierw kaszel: 120 ms, żadnych słów. <b>Bramka przerwań</b> go ignoruje, tak jak ignoruje „mhm”.",
          "Potem „Chwila, jaka karta?”: około 450 ms mowy i 3 słowa z ASR. Obie reguły są spełnione (co najmniej ≈ 300 ms mowy plus prawdziwe słowa), więc to prawdziwe przerwanie."
        ],
        "subs": {
          "caller": "„Chwila, jaka karta?”"
        },
        "metrics": [
          {
            "label": "Kaszel",
            "value": "120 ms · ignoruj"
          },
          {
            "label": "Mowa",
            "value": "450 ms · 3 słowa"
          }
        ],
        "flows": [
          "kaszel",
          "„jaka karta?”"
        ]
      },
      {
        "title": "Zatrzymaj: cisza w mniej niż 200 ms",
        "text": [
          "Wstrzymanie syntezy nie wystarczy: odtwarzacz ma już w buforze około 2 s gotowego audio. Bramka każe mu się zatrzymać i <b>opróżnić</b> ten bufor (flush) oraz anuluje stream z LLM, żeby nie wydawać więcej tokenów.",
          "Dzwoniący słyszy, że agent milknie po około 180 ms, co brzmi jak uprzejmy człowiek, który przestaje mówić."
        ],
        "subs": {
          "tts": "zatrzymany na 3,4 s"
        },
        "metrics": [
          {
            "label": "Czas do ciszy",
            "value": "≈ 180 ms"
          },
          {
            "label": "Odrzucone audio",
            "value": "≈ 2 s"
          }
        ],
        "flows": [
          "stop",
          "anuluj"
        ]
      },
      {
        "title": "Pułapka: pamięć trzyma wszystkie 3 zdania",
        "text": [
          "Domyślnie cała odpowiedź LLM trafia do <b>historii rozmowy</b>. Ale dzwoniący usłyszał tylko 1,5 zdania, a kwota była w tej połowie, której nie usłyszał.",
          "W następnej turze agent odpowiada: „karta kończąca się na 1142, na wspomniane 84,20 $”. Dzwoniący nigdy nie słyszał 84,20 $ i teraz nie ufa rozmowie."
        ],
        "subs": {
          "mem": "ma wszystkie 3 zdania"
        },
        "metrics": [
          {
            "label": "Zapisane",
            "value": "3 zdania"
          },
          {
            "label": "Usłyszane",
            "value": "1,5"
          }
        ],
        "flows": [
          "wszystkie 3 zdania"
        ],
        "callout": "„…zwrócimy 84,20 $ na kartę” (nieusłyszane)"
      },
      {
        "title": "Przytnij: zapisz tylko to, co zostało odtworzone",
        "text": [
          "Odtwarzacz zgłasza swoją <b>pozycję odtwarzania</b>: zatrzymany na 3,4 s. Znaczniki czasu słów przekładają to na „Żeby to naprawić, zwrócimy—”. Pamięć trzyma zdanie 1 plus ten fragment, oznaczony jako przerwany.",
          "Teraz LLM wie, że kwota nigdy nie padła, i podaje ją w odpowiedzi: „Pana Visa kończąca się na 1142. Zwrot to 84,20 $.”"
        ],
        "takeaway": "Pamięć trzyma to, co dzwoniący usłyszał, a nie to, co napisał model.",
        "subs": {
          "mem": "przycięta na 3,4 s"
        },
        "metrics": [
          {
            "label": "Zapisane",
            "value": "1,5 zdania"
          },
          {
            "label": "Usłyszane",
            "value": "1,5"
          }
        ],
        "flows": [
          "1,5 zdania"
        ],
        "callout": "„…zwrócimy—” [przerwane na 3,4 s]"
      },
      {
        "title": "Wróć: to był tylko kaszel",
        "text": [
          "Inna rozmowa: odchrząknięcie z „eee” przechodzi przez bramkę i agent się zatrzymuje. Potem 1 s ciszy i żadnych nowych słów. To było <b>fałszywe przerwanie</b>.",
          "Nie czekaj w ciszy i nie zaczynaj całej odpowiedzi od nowa. Wróć do przerwanego zdania: „Przepraszam, jak mówiłem, zwrócimy 84,20 $ na pana kartę.”"
        ],
        "takeaway": "Wykrywaj ostrożnie, zatrzymuj się natychmiast, pamiętaj tylko to, co padło, i wracaj po fałszywym alarmie.",
        "subs": {
          "caller": "„eee—”, potem cisza",
          "tts": "mówi dalej"
        },
        "metrics": [
          {
            "label": "Cisza po stopie",
            "value": "1 s"
          },
          {
            "label": "Wznowiono",
            "value": "zdanie 2"
          }
        ],
        "flows": [
          "„eee—”",
          "jak mówiłem…",
          "wznów"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent głosowy banku mówił: „Pana saldo to 2310 $. Następna rata w wysokości 95 $ jest płatna 3. dnia miesiąca.” Dzwoniący przerwał po saldzie. Później agent mówi „jak wspomniałem, 95 $ jest płatne 3.”. Na czym polega błąd?",
        "options": [
          "Bramka przerwań jest zbyt surowa",
          "ASR źle usłyszał dzwoniącego",
          "Pamięć zapisała całą wygenerowaną odpowiedź zamiast odtworzonej części",
          "Głos TTS jest zbyt wolny"
        ],
        "why": "Po barge-in historię trzeba przyciąć na pozycji odtwarzania. Inaczej agent wierzy, że powiedział rzeczy, których dzwoniący nigdy nie usłyszał."
      },
      {
        "q": "Agent zatrzymuje się, bo trzasnęły drzwi i padło krótkie „o”. Potem mija 1,5 s bez słów od dzwoniącego. Co powinien zrobić?",
        "options": [
          "Milczeć, aż dzwoniący się odezwie",
          "Zacząć całą odpowiedź od pierwszego zdania",
          "Rozłączyć się: linia jest pewnie zaszumiona",
          "Wrócić do przerwanego zdania, np. „Jak mówiłem…”"
        ],
        "why": "Nie nastąpiła prawdziwa tura, więc to było fałszywe przerwanie. Powrót do przerwanego zdania to najmniej uciążliwa droga z powrotem."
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
          "Infolinia recept sieci aptek. Pierwsza wersja czeka na pełną odpowiedź LLM (1,6 s), a potem zamienia całość w mowę (0,8 s). Dzwoniący nie słyszy nic przez 2,4 sekundy po tym, jak skończy mówić.",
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
            "value": "2,4 s → ≈ 0,5 s"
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
          "To oszczędza kolejne 200–300 ms, kosztem trochę zmarnowanych tokenów; w jednej z kolejnych lekcji zobaczysz, kiedy projekt zachować, a kiedy go odrzucić. Razem te triki sprowadzają kaskadę poniżej celu 800 ms."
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
  "voice-latency-speculative-tools": {
    "title": "Zmierz głos do głosu, potem nakładaj czekania",
    "summary": "Agent dostawcy internetu wydaje się wolny: mierz czas od ostatniego słowa dzwoniącego, uruchamiaj LLM wcześniej i trzymaj wolne zapytania poza zegarem.",
    "nodes": {
      "caller": {
        "label": "Dzwoniący",
        "sub": "„Nie działa mi internet…”"
      },
      "asr": {
        "label": "ASR",
        "sub": "mowa → tekst",
        "tag": "mowa na tekst"
      },
      "llm": {
        "label": "LLM",
        "sub": "pisze odpowiedź"
      },
      "draft": {
        "label": "Projekt odpowiedzi",
        "sub": "wstrzymany, jeszcze niewypowiedziany"
      },
      "tts": {
        "label": "TTS",
        "sub": "tekst → mowa",
        "tag": "tekst na mowę"
      },
      "clock": {
        "label": "Głos do głosu",
        "sub": "ostatnie słowo → pierwszy dźwięk"
      },
      "crm": {
        "label": "CRM",
        "sub": "konto + awarie, ≈ 3 s"
      }
    },
    "edges": {
      "a-l": "tekst",
      "l-t": "tekst",
      "l-d": "projekt",
      "d-t": "zatwierdź",
      "l-t2": "tekst",
      "t-c": "audio",
      "l-crm": "wywołanie narzędzia",
      "c-crm": "numer dzwoniącego"
    },
    "steps": [
      {
        "title": "„Dashboard pokazuje 350 ms”",
        "text": [
          "Infolinia wsparcia dostawcy internetu odbiera 6000 telefonów dziennie. Dashboard LLM pokazuje 350 ms, a dzwoniący i tak mówią „Halo?”.",
          "Dashboard mierzy jeden etap. Dzwoniący odczuwają <b>opóźnienie głos do głosu</b>: od ostatniego dźwięku dzwoniącego do pierwszego dźwięku agenta. Mierz je na nagraniu rozmowy, na obu kanałach, a nie wewnątrz LLM."
        ],
        "subs": {
          "clock": "zmierzone: ≈ 1050 ms",
          "llm": "dashboard: 350 ms"
        },
        "metrics": [
          {
            "label": "Dashboard LLM",
            "value": "350 ms"
          },
          {
            "label": "Dzwoniący czekają",
            "value": "≈ 1050 ms"
          }
        ],
        "flows": [
          "ostatnie słowo",
          "pierwszy dźwięk"
        ]
      },
      {
        "title": "Ułóż budżet etap po etapie",
        "text": [
          "Rozpisz <b>budżet opóźnień</b>: endpointing czeka 300 ms ciszy, ASR finalizuje w 150, pierwszy token LLM zajmuje 350, pierwsze audio TTS 150, sieć 100.",
          "To około 1050 ms przy celu 800 ms. Zwróć uwagę na największy kawałek: 450 ms mija, zanim LLM w ogóle wystartuje."
        ],
        "takeaway": "Zaplanuj budżet każdego etapu od ostatniego słowa do pierwszego dźwięku; kawałki się sumują.",
        "subs": {
          "asr": "endpoint 300 + final 150",
          "llm": "pierwszy token 350 ms",
          "tts": "pierwsze audio 150 + sieć 100"
        },
        "metrics": [
          {
            "label": "Przed LLM",
            "value": "450 ms"
          },
          {
            "label": "Łącznie",
            "value": "≈ 1050 ms"
          },
          {
            "label": "Cel",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "audio",
          "tekst",
          "tokeny",
          "audio"
        ]
      },
      {
        "title": "Uruchom LLM na częściowym transkrypcie",
        "text": [
          "Dzwoniący mówi: „Od rana nie działa mi internet.” ASR ma już te słowa, gdy endpointing wciąż odczekuje swoje 300 ms.",
          "Wyślij więc <b>częściowy transkrypt</b> do LLM od razu. Model zaczyna pisać projekt odpowiedzi, ale nic jeszcze nie jest wypowiadane: tura nie jest potwierdzona."
        ],
        "subs": {
          "caller": "„…od rana.”"
        },
        "flows": [
          "częściowy",
          "projekt"
        ],
        "callout": "projekt: „Przykro mi. Sprawdzę pana łącze.”"
      },
      {
        "title": "Finał się zgadza: zatwierdź projekt",
        "text": [
          "Tura się kończy, a finalny transkrypt jest słowo w słowo taki jak częściowy. Projekt już czeka, więc trafia prosto do TTS: <b>zatwierdzasz</b> go.",
          "Praca LLM nałożyła się na czekanie endpointingu, co w tej turze oszczędza około 300 ms."
        ],
        "takeaway": "Spekuluj w czasie czekania; mów dopiero, gdy tura jest potwierdzona.",
        "subs": {
          "draft": "final = częściowy → wysłany",
          "clock": "zmierzone: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Głos do głosu",
            "value": "1050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "final ✓",
          "projekt ✓"
        ]
      },
      {
        "title": "Finał jest inny: wyrzuć projekt",
        "text": [
          "Następna rozmowa: częściowy transkrypt to „Nie działa mi internet”, potem dzwoniący dodaje „…i dekoder też”. Finał już się nie zgadza, więc <b>odrzucasz</b> projekt i uruchamiasz LLM jeszcze raz na pełnym tekście.",
          "Ta tura kosztuje dawne 1050 ms, ale nigdy nie daje złej odpowiedzi. Tutaj zgadza się mniej więcej 4 na 5 tur, kosztem około 15% dodatkowych tokenów LLM."
        ],
        "subs": {
          "caller": "„…i dekoder też.”",
          "draft": "odrzucony, ponowiony",
          "clock": "ponowiona tura: 1050 ms"
        },
        "metrics": [
          {
            "label": "Użyte projekty",
            "value": "≈ 80%"
          },
          {
            "label": "Dodatkowe tokeny",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "final ✕",
          "ponów"
        ]
      },
      {
        "title": "3-sekundowe zapytanie, uruchomione równolegle",
        "text": [
          "„Czy pod moim adresem jest awaria?” wymaga CRM, około 3 s. Czekanie na niego, a potem mówienie, oznacza 3 s ciszy.",
          "Uruchom to <b>równolegle</b>: LLM wysyła naraz krótkie potwierdzenie i wywołanie narzędzia. TTS mówi „Sprawdzę pana okolicę”, gdy CRM pracuje; odpowiedź przychodzi, gdy wróci wynik."
        ],
        "subs": {
          "caller": "„Czy jest awaria?”",
          "clock": "pierwszy dźwięk ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Cisza",
            "value": "3 s → ≈ 0,75 s"
          },
          {
            "label": "Odpowiedź gotowa",
            "value": "≈ 3,5 s"
          }
        ],
        "flows": [
          "zapytanie",
          "potw.",
          "„Sprawdzę…”"
        ]
      },
      {
        "title": "Pobierz, zanim zapytają",
        "text": [
          "Jeszcze lepiej: rozmowa przychodzi z numerem dzwoniącego. Na starcie rozmowy wyszukaj konto i ewentualną awarię, gdy agent się wita. To <b>prefetch</b>.",
          "Gdy dzwoniący zapyta, dane są już w kontekście LLM, więc zapytanie kosztuje 0 s. Powiedz klientowi: naprawisz tylko to, co mierzysz od strony ucha dzwoniącego."
        ],
        "takeaway": "Mierz od ostatniego słowa dzwoniącego, potem nakładaj: projekt wcześnie, mów, gdy działają narzędzia, pobieraj przed pytaniem.",
        "subs": {
          "crm": "pobrane na starcie rozmowy",
          "clock": "odpowiedź: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Zapytanie przy pytaniu",
            "value": "3 s → 0 s"
          },
          {
            "label": "Głos do głosu",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "start rozmowy",
          "konto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zespół agenta głosowego banku twierdzi, że opóźnienie jest w porządku: dostawca LLM raportuje 300 ms. Dzwoniący wciąż się skarżą. Co mierzysz najpierw?",
        "options": [
          "Tokeny na sekundę LLM",
          "Łączny czas generowania całej odpowiedzi",
          "Czas od ostatniego dźwięku dzwoniącego do pierwszego dźwięku agenta, na nagranych rozmowach",
          "Word error rate ASR"
        ],
        "why": "Dzwoniący odczuwają cały łańcuch (endpointing, ASR, LLM, TTS, sieć). Tylko opóźnienie głos do głosu pokazuje, który etap zjada budżet."
      },
      {
        "q": "Przy speculative generation częściowy transkrypt to „Anuluj moje zamówienie”, a finalny to „Anuluj moje zamówienie i zwróć koszt wysyłki”. Co powinno się stać?",
        "options": [
          "Wypowiedzieć projekt: intencja jest wystarczająco podobna",
          "Odrzucić projekt i uruchomić LLM ponownie na finalnym transkrypcie",
          "Wypowiedzieć projekt, a potem dołożyć drugą odpowiedź",
          "Pominąć dodatkowe słowa i zostawić projekt"
        ],
        "why": "Projekt jest używany tylko wtedy, gdy finalny transkrypt się zgadza. Przy niezgodności raz płacisz zwykłe opóźnienie, zamiast odpowiadać na złe pytanie."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Pisanie dla ucha: prompty głosowe i wywołania narzędzi",
    "summary": "Przepisz prompt w stylu czatu pod linię telefoniczną, a potem pozwól agentowi sprawdzać i rezerwować prawdziwe terminy bez długich, nieczytelnych czy ryzykownych tur.",
    "nodes": {
      "prompt": {
        "label": "Głosowy system prompt",
        "sub": "napisany pod czat",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "pisze odpowiedź"
      },
      "cal": {
        "label": "Kalendarz kliniki",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Pacjent",
        "sub": "„Mogę przenieść higienizację na piątek?”"
      },
      "tts": {
        "label": "TTS",
        "sub": "czyta każdy znak",
        "tag": "tekst na mowę"
      }
    },
    "edges": {
      "c-l": "transkrypt",
      "l-t": "tekst odpowiedzi",
      "t-c": "audio"
    },
    "steps": [
      {
        "title": "Odpowiedź z czatu, przeczytana na głos",
        "text": [
          "Wracamy do sieci klinik stomatologicznych. Jej agent wciąż używa promptu napisanego pod czat. Zapytany „Mogę przenieść higienizację na piątek?”, pisze 120 słów: wypunktowaną listę terminów, link do rezerwacji i „patrz tabela poniżej”.",
          "Na głos to około 50 sekund „gwiazdka, h-t-t-p-s…”. Rozmowa telefoniczna wymaga <b>pisania dla ucha</b>."
        ],
        "metrics": [
          {
            "label": "Odpowiedź",
            "value": "120 słów"
          },
          {
            "label": "Na głos",
            "value": "≈ 50 s"
          }
        ],
        "flows": [
          "markdown",
          "audio"
        ],
        "callout": "„Gwiazdka. Piątek, dwukropek, dziewiąta piętnaście. Patrz tabela poniżej…”"
      },
      {
        "title": "Przepisz prompt dla ucha",
        "text": [
          "<b>Głosowy system prompt</b> ustala zasady mówienia: jedno lub dwa krótkie zdania na turę, bez list, markdownu i linków, liczby zapisane tak, jak ludzie je mówią, i tylko jedno pytanie naraz.",
          "To samo pytanie, nowa odpowiedź: „Mam piątek o dziewiątej piętnaście albo czternastej trzydzieści. Która pora panu pasuje?” Dwanaście słów, około 5 sekund."
        ],
        "takeaway": "Jeśli coś dobrze wygląda na ekranie, pewnie źle zabrzmi w rozmowie.",
        "subs": {
          "prompt": "krótko · bez list · jedno pytanie",
          "tts": "proste, mówione zdania"
        },
        "metrics": [
          {
            "label": "Odpowiedź",
            "value": "120 → 12 słów"
          },
          {
            "label": "Na głos",
            "value": "50 s → 5 s"
          }
        ],
        "flows": [
          "zasady",
          "2 zdania",
          "audio"
        ],
        "callout": "„Piątek o 9:15 albo 14:30. Która pora pasuje?”"
      },
      {
        "title": "„Czy rozmawiam z robotem?”",
        "text": [
          "Dzwoniący o to zapytają. Daj agentowi w prompcie <b>personę</b>: imię, ciepły i zwięzły ton oraz uczciwą odpowiedź na to pytanie: „Jestem Nova, wirtualna asystentka kliniki. Mogę to zarezerwować albo przełączyć pana do recepcji.”",
          "Nigdy nie pozwól mu udawać człowieka. Dzwoniący, którzy się zorientują, czują się oszukani, a w niektórych regionach ujawnienie jest wymagane prawem."
        ],
        "subs": {
          "prompt": "+ persona Nova, szczera, gdy pytają",
          "caller": "„Czy rozmawiam z robotem?”"
        },
        "flows": [
          "robot?",
          "persona"
        ],
        "callout": "„Jestem Nova, wirtualna asystentka kliniki…”"
      },
      {
        "title": "Model wywołuje narzędzie w trakcie rozmowy",
        "text": [
          "Żeby znaleźć prawdziwe terminy, LLM używa <b>function calling</b>: zamiast słów emituje find_slots(date: Friday), a twój kod uruchamia to na kalendarzu kliniki.",
          "Zapytanie trwa około 1,5 s, więc prompt dodaje: przed wolnym narzędziem powiedz jedną krótką linijkę. Dzwoniący słyszy „Sprawdzę piątek.” zamiast ciszy."
        ],
        "subs": {
          "caller": "słyszy „Sprawdzę piątek.”"
        },
        "metrics": [
          {
            "label": "Zapytanie",
            "value": "≈ 1,5 s"
          },
          {
            "label": "Martwa cisza",
            "value": "0 s"
          }
        ],
        "flows": [
          "find_slots()",
          "Sprawdzę…",
          "audio"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Wyniki narzędzi trzymaj krótkie",
        "text": [
          "API kalendarza zwraca cały tydzień: 40 terminów z gabinetami i ID personelu, około 3000 tokenów. LLM czyta to wszystko przed pierwszym słowem, więc czas do pierwszego tokenu rośnie z 350 ms do około 900 ms.",
          "Przytnij to w swoim kodzie do <b>zwięzłego wyniku narzędzia</b>: 2 wolne terminy w piątek, około 40 tokenów."
        ],
        "subs": {
          "cal": "zwraca 2 wolne terminy"
        },
        "metrics": [
          {
            "label": "Wynik narzędzia",
            "value": "3000 → 40 tokenów"
          },
          {
            "label": "Pierwszy token",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3000 tokenów",
          "40 tokenów"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Czytaj wyniki tak, jak mówią ludzie",
        "text": [
          "Narzędzie zwraca „09:15”. Czytane dosłownie, TTS może powiedzieć „zero dziewięć dwukropek piętnaście”. Prompt prosi o <b>formę mówioną</b>: „dziewiąta piętnaście rano”.",
          "Tak samo z datami („piątek, osiemnastego”), cenami („czterdzieści pięć złotych”) i numerami telefonów, odczytywanymi w małych grupach cyfr."
        ],
        "subs": {
          "tts": "mówi jak człowiek",
          "caller": "słyszy „dziewiąta piętnaście”"
        },
        "flows": [
          "09:15",
          "dziewiąta 15",
          "audio"
        ],
        "callout": "„09:15” → „dziewiąta piętnaście rano”"
      },
      {
        "title": "Potwierdź, zanim cokolwiek zmienisz",
        "text": [
          "Sprawdzanie terminów jest nieszkodliwe; rezerwacja przesuwa prawdziwą wizytę. Dla narzędzi z <b>efektami ubocznymi</b> prompt mówi: odczytaj szczegóły i poczekaj na „tak”. „Czyli piątek o dziewiątej piętnaście u dr Patel. Rezerwuję?”",
          "Dopiero po „Tak” LLM wywołuje book_slot(). Źle usłyszana „siedemnasta piętnaście” zostaje wyłapana, zanim stanie się nieobecnością."
        ],
        "takeaway": "Mów krótko, prosto i jedno pytanie naraz; odzywaj się przed wolnymi narzędziami, przycinaj ich wyniki, potwierdzaj przed działaniem.",
        "subs": {
          "caller": "„Tak, proszę rezerwować.”",
          "cal": "zarezerw.: pt 9:15"
        },
        "metrics": [
          {
            "label": "Rezerwacje bez „tak”",
            "value": "0"
          }
        ],
        "flows": [
          "odczyt",
          "audio",
          "tak",
          "book_slot()"
        ],
        "callout": "„Piątek o 9:15 u dr Patel. Rezerwuję?”"
      }
    ],
    "quiz": [
      {
        "q": "Agent głosowy hotelu wymienia w jednej turze wszystkie 6 typów pokoi z cenami, a wielu dzwoniących rozłącza się w połowie listy. Co FDE powinien zmienić najpierw?",
        "options": [
          "Użyć szybszego głosu TTS, żeby lista kończyła się wcześniej",
          "Sformatować typy pokoi jako tabelę w markdownie",
          "W prompcie kazać mu proponować dwie opcje w jednym, dwóch zdaniach, a potem zadać jedno pytanie",
          "Wysłać link SMS-em i zakończyć rozmowę"
        ],
        "why": "Słuchacz nie może przejrzeć ani przewinąć. Krótkie tury z kilkoma opcjami i jednym pytaniem trzymają dzwoniącego w rozmowie."
      },
      {
        "q": "Agent apteki ma narzędzie cancel_prescription(). Dzwoniący mówi „anuluj tę na ciśnienie”. Co powinno się stać dalej?",
        "options": [
          "Od razu wywołać narzędzie, żeby utrzymać niskie opóźnienie",
          "Odczytać, o którą receptę chodzi, poczekać na „tak”, a potem wywołać narzędzie",
          "Przekazać modelowi całą historię recept, żeby miał pewność",
          "Poprosić dzwoniącego o przeliterowanie nazwy leku"
        ],
        "why": "Akcje z efektami ubocznymi dostają odczyt na głos i wyraźne „tak”; źle usłyszane słowa zostają wyłapane, zanim cokolwiek zmienią."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Poprawne numery, daty i e-maile przez telefon",
    "summary": "Agent ubezpieczyciela umawia telefonicznie oględziny domów: znormalizuj to, co usłyszał, zwaliduj, odczytaj kawałkami i popraw tylko tę część, która była zła.",
    "nodes": {
      "caller": {
        "label": "Właściciel domu",
        "sub": "„…Klonowa pięćdziesiąt”"
      },
      "asr": {
        "label": "ASR",
        "sub": "słyszy słowa, nie wartości",
        "tag": "mowa na tekst"
      },
      "norm": {
        "label": "Normalizator",
        "sub": "słowa → jeden format"
      },
      "valid": {
        "label": "Walidator",
        "sub": "9 cyfr + cyfra kontrolna"
      },
      "form": {
        "label": "Formularz rezerwacji",
        "sub": "polisa · data · telefon · e-mail · adres"
      },
      "read": {
        "label": "Odczyt zwrotny",
        "sub": "agent powtarza wartość"
      },
      "nato": {
        "label": "Alfabet literowania",
        "sub": "B jak Bravo, D jak Delta"
      }
    },
    "edges": {
      "c-a": "mowa",
      "a-f": "surowe słowa",
      "a-n": "słowa",
      "n-f": "wartość",
      "n-v": "wartość",
      "v-f": "sprawdzone",
      "f-r": "do potwierdzenia",
      "r-c": "odczyt"
    },
    "steps": [
      {
        "title": "Słowa są łatwe, wartości trudne",
        "text": [
          "Ubezpieczyciel domów umawia telefonicznie około 1200 oględzin szkód wodnych tygodniowo. Każda rezerwacja wymaga pięciu <b>danych strukturalnych</b>: numeru polisy, daty, telefonu, e-maila i adresu.",
          "Pierwsza wersja wpisywała słowa z ASR prosto do formularza. „Pięćdziesiąt” zmieniało się w „piętnaście”, „D” w „B”, a około 9% rezerwacji miało złe pole: rzeczoznawca pod złym domem."
        ],
        "metrics": [
          {
            "label": "Oględziny / tydz.",
            "value": "1200"
          },
          {
            "label": "Rezerwacje ze złym polem",
            "value": "9%"
          }
        ],
        "flows": [
          "pięćdziesiąt",
          "piętnaście?"
        ],
        "callout": "„piętnaście” czy „pięćdziesiąt”? „B” czy „D”?"
      },
      {
        "title": "Zamień to, co padło, na jeden format",
        "text": [
          "<b>Normalizator</b> zamienia wypowiedziane słowa na standardową wartość. „Pięć zero dwa” staje się 502, „drugiego” staje się 2, a „w przyszły wtorek” staje się 2026-12-22, w strefie czasowej dzwoniącego, nie serwera.",
          "Uwaga: rozmowa jest w poniedziałek 14., więc „w przyszły wtorek” może też znaczyć jutro. To trafia na listę do potwierdzenia."
        ],
        "subs": {
          "form": "data: 2026-12-22 (do potw.)"
        },
        "flows": [
          "przyszły wtorek",
          "2026-12-22"
        ],
        "callout": "„w przyszły wtorek” → 2026-12-22, czas Chicago"
      },
      {
        "title": "Sprawdź reguły, zanim zapytasz dzwoniącego",
        "text": [
          "<b>Walidator</b> wie, jak wygląda prawdziwa wartość. Numery polis mają 9 cyfr, a ostatnia to cyfra kontrolna wyliczana z pozostałych.",
          "ASR usłyszał 502 315 008. Dziewięć cyfr, ale cyfra kontrolna się nie zgadza, więc agent pyta jeszcze raz tylko o numer polisy, zanim cokolwiek zostanie zarezerwowane."
        ],
        "takeaway": "Niech reguły wyłapią, co się da, żeby dzwoniący poprawiał tylko to, czego reguły nie wyłapią.",
        "subs": {
          "form": "polisa: pytamy ponownie"
        },
        "metrics": [
          {
            "label": "Numer polisy",
            "value": "cyfra kontr. ✕"
          }
        ],
        "flows": [
          "502315008",
          "odrzucony"
        ],
        "callout": "502 315 008: 9 cyfr ✓ · cyfra kontrolna ✕"
      },
      {
        "title": "Odczytaj kawałkami",
        "text": [
          "Niektóre błędy przechodzą każdą regułę: 415-555-0129 i 415-555-0192 to oba poprawne numery telefonów. Agent odczytuje więc wartość tak, jak ludzie mówią numery, <b>kawałkami</b>: „To 4-1-5, 5-5-5, 0-1-9-2, zgadza się?”",
          "Trzy krótkie grupy łatwo sprawdzić. Dziesięć cyfr jednym tchem już nie."
        ],
        "takeaway": "Odczytuj w grupach, których używają ludzie, potem zadaj pytanie tak/nie.",
        "subs": {
          "form": "telefon: 415-555-0192 ✓",
          "caller": "„Tak, zgadza się.”"
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "„4-1-5, 5-5-5, 0-1-9-2, zgadza się?”"
      },
      {
        "title": "Literuj tak, żeby litery się nie zlewały",
        "text": [
          "Na linii telefonicznej B, D, P i T brzmią prawie tak samo. Przy e-mailu agent używa <b>alfabetu literowania</b>: „D jak Delta, potem O-K-A-F-O-R, małpa gmail kropka com?”",
          "Teraz jedną złą literę łatwo usłyszeć i łatwo wskazać. Używaj tego do e-maili, kodów pocztowych i kodów referencyjnych, nie do każdego słowa."
        ],
        "subs": {
          "form": "e-mail: dokafor@gmail.com ✓",
          "caller": "„Tak, D jak Delta.”"
        },
        "metrics": [
          {
            "label": "Litery e-maila",
            "value": "„B” → „D” poprawione"
          }
        ],
        "flows": [
          "D jak Delta"
        ]
      },
      {
        "title": "„Nie, pięćdziesiąt”: zmień tylko tę część",
        "text": [
          "Agent odczytuje „Klonowa 15”. Dzwoniący mówi „Nie, pięćdziesiąt.” <b>Celowana poprawka</b> zmienia tylko numer domu, a resztę zostawia: „Jasne, Klonowa 50.”",
          "Zaczynanie całego adresu albo całego formularza od nowa zmusza dzwoniących do powtarzania tego, co już było dobrze, a zirytowani dzwoniący robią więcej błędów."
        ],
        "subs": {
          "form": "adres: Klonowa 15 → 50",
          "caller": "„Nie, pięćdziesiąt.”"
        },
        "flows": [
          "nie, 50",
          "pięćdziesiąt",
          "50",
          "50"
        ],
        "callout": "numer domu 15 → 50, ulica bez zmian"
      },
      {
        "title": "Potwierdzaj to, co ważne, nie każde słowo",
        "text": [
          "Każdy odczyt kosztuje około 4 sekund. Agent potwierdza tylko pola, w których błąd wysyła rzeczoznawcę w złe miejsce albo w zły dzień: polisę, datę, telefon, e-mail, adres. „Kapie z sufitu w kuchni” jest po prostu notowane.",
          "To twoja <b>polityka potwierdzeń</b>, i uzgadniasz ją z klientem na początku."
        ],
        "takeaway": "Normalizuj, waliduj, odczytuj ważne rzeczy kawałkami i poprawiaj tylko tę część, która była zła.",
        "subs": {
          "form": "5 z 5 pól potwierdzonych",
          "caller": "„Tak, wszystko się zgadza.”"
        },
        "metrics": [
          {
            "label": "Rezerwacje ze złym polem",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Odczyty na rozmowę",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "sprawdzone",
          "5 pól",
          "potwierdzone"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent dowozu pizzy odczytuje „Dębowa 22”. Dzwoniący mówi „Nie, Dębowa Wschodnia.” Co agent powinien zrobić dalej?",
        "options": [
          "Poprosić o cały adres jeszcze raz od początku",
          "Zmienić tylko ulicę na „Dębowa Wschodnia” i odczytać „Dębowa Wschodnia 22, zgadza się?”",
          "Przełączyć rozmowę do człowieka",
          "Zostawić „Dębowa 22”, bo ASR usłyszał to wyraźnie"
        ],
        "why": "Popraw tylko tę część, którą poprawił dzwoniący, i potwierdź ją. Zaczynanie od nowa zmusza go do powtarzania tego, co już było dobrze."
      },
      {
        "q": "Agent kliniki zbiera 10-cyfrowy numer do oddzwonienia. Jak najlepiej go potwierdzić?",
        "options": [
          "Pominąć to, ASR ma 95% trafności",
          "Poprosić dzwoniącego, żeby powiedział go dwa razy, i porównać",
          "Odczytać go w grupach 3-3-4 i zapytać „zgadza się?”",
          "Odczytać wszystkie dziesięć cyfr szybko, jednym tchem"
        ],
        "why": "Krótkie grupy pasują do tego, jak ludzie mówią i pamiętają numery, więc zła cyfra się wyróżnia. Zły numer przechodzi każdy test formatu."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Długie rozmowy: stan, przekazania i rozłączanie",
    "summary": "Utrzymaj 20-minutową rozmowę szybką dzięki małemu obiektowi stanu, przekazuj ten stan przy każdym przekazaniu i kończ rozmowę we właściwym momencie.",
    "nodes": {
      "caller": {
        "label": "Dzwoniący",
        "sub": "„Hotel w Lizbonie mnie odwołał”"
      },
      "triage": {
        "label": "Agent triage",
        "sub": "ustala potrzebę"
      },
      "hist": {
        "label": "Transkrypt",
        "sub": "tury 1–3 · 3500 tokenów"
      },
      "state": {
        "label": "Stan rozmowy",
        "sub": "zweryfikowany ✓ · ref TQ8K2P · hotel odwołany · zasady sprawdzone"
      },
      "billing": {
        "label": "Agent rozliczeń",
        "sub": "opłaty, faktury"
      },
      "refunds": {
        "label": "Agent zwrotów",
        "sub": "zasady zwrotów + narzędzia"
      },
      "human": {
        "label": "Konsultant",
        "sub": "sprawy poza zasadami"
      },
      "end": {
        "label": "Koniec rozmowy",
        "sub": "pożegnanie, potem rozłączenie"
      }
    },
    "edges": {
      "c-t": "mowa",
      "h-t": "cała historia",
      "t-s": "aktualizacja",
      "t-r": "przekazanie + stan",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Dwadzieścia minut, osiemdziesiąt tur",
        "text": [
          "Agent głosowy serwisu rezerwacji podróży odbiera 3000 telefonów dziennie. Większość trwa 3 minuty, ale odwołany hotel może zająć 20: około 80 <b>tur</b>, a każda to nowe wywołanie LLM.",
          "Pierwsza wersja wysyła z każdą turą cały transkrypt. W pierwszej minucie, przy 3500 tokenach instrukcji i rozmowy, to nie problem."
        ],
        "metrics": [
          {
            "label": "Długie rozmowy",
            "value": "≈ 20 min"
          },
          {
            "label": "Prompt",
            "value": "3500 tokenów"
          }
        ],
        "flows": [
          "tura 3",
          "historia"
        ]
      },
      {
        "title": "Minuta 18: wolno, drogo i z luką w pamięci",
        "text": [
          "Przy turze 70 prompt niesie każde słowo i każdy wynik narzędzia: około 12 000 tokenów. Czas do pierwszego tokenu rośnie z 350 do około 700 ms, a każda tura kosztuje ponad trzy razy więcej.",
          "Gorzej: kluczowe fakty giną gdzieś w środku. Agent drugi raz prosi o numer rezerwacji. To <b>rozdęty kontekst</b>."
        ],
        "subs": {
          "hist": "tury 1–70 · 12 000 tokenów"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12 000 tokenów"
          },
          {
            "label": "Pierwszy token",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k tokenów"
        ],
        "callout": "„Czy mogę prosić o numer rezerwacji?” (znowu)"
      },
      {
        "title": "Trzymaj fakty w obiekcie stanu",
        "text": [
          "Daj rozmowie <b>obiekt stanu</b>: mały, ustrukturyzowany rekord, który agent aktualizuje narzędziem za każdym razem, gdy jakiś fakt zostanie ustalony. Trafia w całości na początek każdego promptu, za około 150 tokenów.",
          "Zweryfikowany czy nie, numer rezerwacji, problem, wykonane kroki: żaden ważny fakt nie żyje już tylko w transkrypcie."
        ],
        "metrics": [
          {
            "label": "Rozmiar stanu",
            "value": "≈ 150 tokenów"
          }
        ],
        "flows": [
          "ref TQ8K2P"
        ]
      },
      {
        "title": "Streszczaj stare tury",
        "text": [
          "Teraz zwijaj starsze tury w <b>kroczące streszczenie</b> z kilku zdań i trzymaj dosłownie tylko 6 ostatnich tur. Stan ma już fakty, więc niewiele ginie.",
          "Prompt przestaje rosnąć przy około 4000 tokenów. W 18. minucie pierwszy token wciąż przychodzi po około 380 ms, a każda tura kosztuje tyle samo."
        ],
        "takeaway": "W długiej rozmowie prompt powinien być płaski, a nie rosnąć z każdą turą.",
        "subs": {
          "hist": "streszczenie + 6 ost. tur"
        },
        "labels": {
          "h-t": "streszczenie + 6 tur"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12 000 → 4000"
          },
          {
            "label": "Pierwszy token",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "streszczenie"
        ]
      },
      {
        "title": "Przekaż bez zaczynania od nowa",
        "text": [
          "Triage tylko kieruje: pytania o płatności do agenta rozliczeń, zwroty do agenta zwrotów, sprawy poza zasadami do człowieka. To zwrot, więc robi <b>przekazanie</b> (handoff) i przekazuje stan dalej.",
          "Agent zwrotów zaczyna od faktów samego dzwoniącego. Nikt niczego nie powtarza. Człowiek dostałby ten sam stan jako podsumowanie przy ciepłym przełączeniu."
        ],
        "takeaway": "Przekazanie niesie stan, więc dzwoniący nigdy nie mówi tego samego dwa razy.",
        "subs": {
          "refunds": "zna ref TQ8K2P"
        },
        "metrics": [
          {
            "label": "Powtórzone pytania",
            "value": "0"
          }
        ],
        "flows": [
          "stan"
        ],
        "callout": "„Widzę, że hotel w Lizbonie został odwołany. Zwróćmy 412 €.”"
      },
      {
        "title": "„Coś jeszcze?” „Nie, dziękuję.”",
        "text": [
          "Zwrot 412 € jest potwierdzony. Agent pyta „Coś jeszcze?”, dzwoniący mówi „Nie, dziękuję.” Cel osiągnięty i nic otwartego: <b>wykrywanie końca rozmowy</b> mówi do widzenia, potem wywołuje end_call.",
          "Rozłącz się też po dwóch pytaniach „Czy jest pan jeszcze na linii?” bez odpowiedzi albo po ostrzeżeniu o obraźliwym zachowaniu. Nigdy w trakcie zadania, np. gdy zwrot wciąż jest wysyłany."
        ],
        "takeaway": "Długie rozmowy są szybkie dzięki małemu stanowi i streszczeniu, każde przekazanie niesie stan, a rozmowa kończy się dopiero, gdy praca jest zrobiona.",
        "subs": {
          "state": "ref TQ8K2P · zwrot 412 € ✓ · nic otwartego",
          "caller": "„Nie, dziękuję. Do widzenia!”"
        },
        "metrics": [
          {
            "label": "Długość rozmowy",
            "value": "19 min"
          },
          {
            "label": "Zwrot",
            "value": "412 € ✓"
          }
        ],
        "flows": [
          "pożegnanie"
        ],
        "callout": "„Czy mogę jeszcze w czymś dziś pomóc?”"
      }
    ],
    "quiz": [
      {
        "q": "Agent głosowy banku prowadzi 25-minutowe rozmowy o kredytach hipotecznych. Około 20. minuty odpowiada wolno i znowu prosi o datę urodzenia, którą już sprawdził. Jaka poprawka jest najlepsza?",
        "options": [
          "Przejść na model z większym oknem kontekstu",
          "Trzymać ustalone fakty w obiekcie stanu i streszczać starsze tury",
          "Skrócić powitanie",
          "Prosić dzwoniących, żeby rozmowy trwały krócej niż 10 minut"
        ],
        "why": "Przy większym oknie prompt wciąż rośnie, a fakty giną w środku. Mały stan plus kroczące streszczenie trzymają prompt płaski, a fakty na wierzchu."
      },
      {
        "q": "Dzwoniący do apteki mówi „Nie, to wszystko”, gdy agent wciąż wysyła jego zamówienie na realizację recepty. Co powinien zrobić agent?",
        "options": [
          "Od razu się rozłączyć: dzwoniący powiedział, że skończył",
          "Przełączyć rozmowę do człowieka",
          "Dokończyć wysyłanie, potwierdzić, że się udało, potem się pożegnać i zakończyć rozmowę",
          "Pytać „coś jeszcze?”, aż timeout ciszy zakończy rozmowę"
        ],
        "why": "Kończ rozmowę dopiero, gdy cel jest osiągnięty, a dzwoniący nie ma nic więcej. Nigdy nie rozłączaj się w trakcie zadania."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Strojenie uszu i ust pod świat klienta",
    "summary": "Linia apteki do realizacji recept źle słyszy nazwy leków, źle je wymawia i ma problem z rozmowami z auta i po hiszpańsku; pięć celowanych poprawek, każda zmierzona.",
    "nodes": {
      "noise": {
        "label": "Filtr szumu",
        "sub": "wycina silnik + ulicę"
      },
      "caller": {
        "label": "Dzwoniący",
        "sub": "„Refill my Xeljanz”"
      },
      "asr": {
        "label": "ASR",
        "sub": "usłyszał: „sell jeans”",
        "tag": "mowa na tekst"
      },
      "boost": {
        "label": "Lista boostów",
        "sub": "2400 nazw leków"
      },
      "llm": {
        "label": "LLM",
        "sub": "znajduje receptę"
      },
      "lang": {
        "label": "Rozpoznanie języka",
        "sub": "który język?"
      },
      "tts": {
        "label": "TTS",
        "sub": "głos angielski",
        "tag": "tekst na mowę"
      },
      "lex": {
        "label": "Słownik wymowy",
        "sub": "180 haseł"
      },
      "tests": {
        "label": "Zestaw prawdziwych rozmów",
        "sub": "300 rozmów, sprawdzone ręcznie"
      }
    },
    "edges": {
      "c-a": "audio",
      "c-n": "surowe audio",
      "n-a": "czyste",
      "a-l": "tekst",
      "l-t": "odpowiedź",
      "t-c": "mowa",
      "s-a": "test WER"
    },
    "steps": [
      {
        "title": "„Refill my sell jeans”",
        "text": [
          "Anglojęzyczna linia sieci aptek do realizacji recept odbiera 3000 telefonów dziennie. Dzwoniący mówi „Refill my Xeljanz”; ASR zapisuje „refill my sell jeans”, a LLM nie znajduje takiego leku.",
          "<b>Word error rate</b> (WER) liczy błędne, brakujące i dodatkowe słowa. Ogólnie to 6%, co wygląda dobrze. Na samych nazwach leków: 32%."
        ],
        "takeaway": "Mierz WER na słowach, które mają znaczenie, a nie tylko ogólnie.",
        "metrics": [
          {
            "label": "WER, wszystkie słowa",
            "value": "6%"
          },
          {
            "label": "WER, nazwy leków",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Wzmocnij słowa samego klienta",
        "text": [
          "<b>Keyword boosting</b> daje ASR listę słów do preferowania, gdy dźwięk jest podobny: tutaj 2400 nazw leków z katalogu sieci. Poproś klienta o tę listę w pierwszym tygodniu.",
          "WER na nazwach leków spada z 32% do 7%. Nie wzmacniaj za mocno: „Nexium” zaczyna się pojawiać, gdy dzwoniący mówią „next one”."
        ],
        "subs": {
          "asr": "usłyszał: „Xeljanz”"
        },
        "metrics": [
          {
            "label": "WER, nazwy leków",
            "value": "32% → 7%"
          },
          {
            "label": "Fałszywe „Nexium”",
            "value": "obserwuj"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Teraz mylą się usta",
        "text": [
          "Agent odpowiada „Your Xeljanz is ready” i mówi „ex-EL-jans”. Dzwoniący, który zna ten lek, traci zaufanie.",
          "<b>Słownik wymowy</b> mówi TTS, jak wymawiać trudne słowa, przez zapis fonetyczny albo fonemy: „Xeljanz” → „ZEL-jans”, nazwisko „Nguyen” → „win”, „Rx” → „prescription”."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "mówi „ZEL-jans”"
        },
        "metrics": [
          {
            "label": "Nazwy wymówione dobrze",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "zapis",
          "ZEL-jans"
        ]
      },
      {
        "title": "Dzwoniący dzwonią z auta",
        "text": [
          "Mniej więcej 1 na 4 rozmowy przychodzi z samochodu albo z ruchliwej ulicy. W tych rozmowach WER skacze do 18%: buczenie silnika i ruch uliczny zagłuszają spółgłoski.",
          "<b>Tłumienie szumu</b> przed ASR usuwa stałe tło i zostawia głos. W autach WER spada do 10%. Zbyt agresywny filtr obcina ciche słowa, więc sprawdź go na prawdziwych rozmowach."
        ],
        "subs": {
          "caller": "„Refill my Nexium” (jedzie)"
        },
        "metrics": [
          {
            "label": "Rozmowy z auta",
            "value": "≈ 25%"
          },
          {
            "label": "WER w autach",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "głos + silnik",
          "głos"
        ]
      },
      {
        "title": "Wybierz ASR na dzwoniących klienta",
        "text": [
          "Publiczne benchmarki to głównie czysta, standardowa mowa. Zbuduj <b>zestaw testowy z prawdziwych rozmów</b>: 300 rozmów od prawdziwych dzwoniących, za ich zgodą, z akcentem hiszpańskim, wietnamskim i karaibskim, w autach i przy hałasie ulicy, przepisanych ręcznie.",
          "Model A prowadzi w publicznym rankingu, ale tu ma 14%. Model B ma 9%. Wybierasz B."
        ],
        "takeaway": "Wybieraj modele po WER na dzwoniących klienta, a nie po rankingu.",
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
        "title": "„¿Hablas español?”",
        "text": [
          "W trakcie rozmowy dzwoniący pyta „¿Hablas español?”. <b>Rozpoznawanie języka</b> wykrywa hiszpański w sekundę lub dwie, na początku rozmowy albo przy takiej zmianie jak ta.",
          "Przełącza wszystkie trzy naraz: hiszpański ASR, instrukcję dla LLM, żeby odpowiadał po hiszpańsku, i hiszpański głos TTS. Przełącz sam ASR, a agent zrozumie hiszpański, ale odpowie po angielsku."
        ],
        "subs": {
          "caller": "„¿Hablas español?”",
          "asr": "model hiszpański",
          "llm": "odpowiadaj po hiszp.",
          "tts": "głos hiszpański"
        },
        "metrics": [
          {
            "label": "Wykrycie + zmiana",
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
        "title": "Dostrojony pod tego klienta",
        "text": [
          "Ta sama rozmowa działa teraz od początku do końca: dobrze usłyszana, dobrze wymówiona, w aucie, po hiszpańsku. Każda poprawka wzięła się z danych, które ma tylko klient: jego katalogu, jego nazw, głosów jego dzwoniących.",
          "Powiedz mu to na początku i poproś o listy słów i przykładowe rozmowy w pierwszym tygodniu."
        ],
        "takeaway": "Ogólne uszy i usta zawodzą na nazwach. Dostrój je słowami, głosami i hałasem klienta, i mierz każdą poprawkę.",
        "subs": {
          "caller": "„Refill my Xeljanz”",
          "asr": "model B + lista boostów",
          "llm": "znajduje receptę",
          "tts": "dobre nazwy, dobry język",
          "lang": "angielski lub hiszpański"
        },
        "metrics": [
          {
            "label": "WER, nazwy leków",
            "value": "7%"
          },
          {
            "label": "WER, prawdziwe rozmowy",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "tekst",
          "odpowiedź",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent głosowy grupy hotelowej ma 5% ogólnego WER, ale nazwę ośrodka „Casa Lumbre” wciąż słyszy jako „cause a lumber”. Co próbujesz najpierw?",
        "options": [
          "Przejść na większy LLM",
          "Wzmocnić nazwy obiektów w ASR i zmierzyć WER na tych nazwach",
          "Dodać „Casa Lumbre” do słownika wymowy TTS",
          "Podkręcić tłumienie szumu"
        ],
        "why": "Złe słyszenie to problem ASR: wzmocnij słowa z domeny, potem mierz WER dokładnie na tych słowach. Słownik wymowy poprawia tylko to, jak agent mówi."
      },
      {
        "q": "Agent kliniki doskonale rozumie hiszpańskojęzycznych dzwoniących, ale odpowiada im po angielsku angielskim głosem. Co poszło nie tak?",
        "options": [
          "Rozpoznawanie języka nie wykryło hiszpańskiego",
          "Słownik wymowy nie ma hiszpańskich słów",
          "Przełączył się tylko ASR; instrukcja LLM i głos TTS muszą przełączyć się razem z nim",
          "Lista boostów potrzebuje hiszpańskich nazw leków"
        ],
        "why": "Zmiana języka to jedna decyzja stosowana naraz do ASR, LLM i TTS. Rozumienie działa, więc wykrywanie zadziałało; reszta łańcucha nie została przełączona."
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
  },
  "voice-telephony-features": {
    "title": "Funkcje tylko z telefonu: klawiatura, połączenia wychodzące, poczta głosowa",
    "summary": "Agent klinik stomatologicznych odbiera prawdziwe numery, przyjmuje cyfry karty z klawiatury, dzwoni do pacjentów z przypomnieniami zgodnie z zasadami i odróżnia człowieka od poczty głosowej.",
    "nodes": {
      "patient": {
        "label": "Pacjent",
        "sub": "na komórce"
      },
      "number": {
        "label": "Numer kliniki",
        "sub": "na każdej reklamie",
        "tag": "numer telefonu"
      },
      "provider": {
        "label": "Operator telefonii",
        "sub": "jest właścicielem numeru",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Agent głosowy",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Serwis płatności",
        "sub": "certyfikat PCI"
      },
      "rules": {
        "label": "Reguły dzwonienia",
        "sub": "zgoda · DNC · godziny"
      },
      "list": {
        "label": "Lista przypomnień",
        "sub": "1500 wizyt jutro"
      },
      "amd": {
        "label": "Detektor automatu",
        "sub": "słucha pierwszych ≈ 3 s",
        "tag": "AMD"
      },
      "vm": {
        "label": "Poczta głosowa",
        "sub": "powitanie + sygnał"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "media stream",
      "p-pay": "cyfry karty",
      "pay-a": "wynik",
      "l-r": "pacjenci",
      "r-a": "można dzwonić",
      "c-amd": "pierwsze słowa",
      "amd-p": "werdykt",
      "vm-amd": "powitanie"
    },
    "steps": [
      {
        "title": "Pacjent dzwoni do kliniki",
        "text": [
          "Sieć klinik stomatologicznych chce mieć agenta na prawdziwych numerach klinik. Pacjent wybiera jeden z nich. Numer jest u operatora telefonii, który odbiera i otwiera do twojego agenta <b>media stream</b> przez WebSocket.",
          "Co do ciebie dociera: telefoniczne audio 8 kHz w kawałkach po 20 ms, w obie strony. Cała hydraulika SIP i RTP zostaje po stronie operatora."
        ],
        "metrics": [
          {
            "label": "Telefony / tydz.",
            "value": "9000"
          },
          {
            "label": "Audio",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "dzwonek",
          "rozmowa",
          "audio",
          "odpowiedź"
        ]
      },
      {
        "title": "„Naciśnij 2, aby zapłacić rachunek”",
        "text": [
          "Agent proponuje skrót: „Proszę powiedzieć, czego pan potrzebuje, albo nacisnąć 2, aby zapłacić rachunek.” Pacjent naciska 2. Ten ton nie trafia do ASR: operator go wykrywa i wysyła w strumieniu <b>zdarzenie DTMF</b>.",
          "Agent dostaje cyfrę jako dane, a nie domysł. Żadnego mylenia podobnie brzmiących słów, żadnego hałasu z kuchni."
        ],
        "metrics": [
          {
            "label": "Cyfra z klawiatury",
            "value": "dokładna"
          },
          {
            "label": "Potrzebny ASR",
            "value": "nie"
          }
        ],
        "flows": [
          "klawisz 2",
          "klawisz 2",
          "zdarzenie"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Cyfry karty omijają AI",
        "text": [
          "Rachunek to 85 $. Agent mówi: „Proszę wpisać numer karty, a potem #.” Przez te kilka sekund operator wysyła tony klawiatury prosto do serwisu płatności: to <b>bezpieczne przechwytywanie</b>.",
          "LLM, transkrypt i nagranie widzą tylko „••••”. Agent dostaje z powrotem „zapłacono, karta kończąca się na 4242”. Powiedz klientowi: AI zostaje poza audytami danych kart."
        ],
        "takeaway": "Sekrety idą przez klawiaturę, a cyfry z klawiatury mogą ominąć model.",
        "subs": {
          "agent": "widzi: karta …4242"
        },
        "metrics": [
          {
            "label": "Rachunek",
            "value": "85 $"
          },
          {
            "label": "Cyfry karty w transkrypcie",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "zapłacono ✓"
        ]
      },
      {
        "title": "Dzwonienie na zewnątrz, zgodnie z zasadami",
        "text": [
          "Dalej kliniki chcą telefonów z przypomnieniem dzień przed wizytą: 1500 dziennie. Przed każdym <b>połączeniem wychodzącym</b> działa sprawdzenie reguł: pacjent zgodził się na telefony, nie jest na liście zastrzeżonych numerów (do-not-call) i u niego jest między 9:00 a 20:00.",
          "Dziś odpada 120 numerów. Przepisy różnią się w zależności od kraju, więc te reguły zatwierdza dział prawny klienta."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1500 · 120 zablok."
        },
        "metrics": [
          {
            "label": "Do wykonania",
            "value": "1500"
          },
          {
            "label": "Zablokowane",
            "value": "120"
          },
          {
            "label": "Wybrane",
            "value": "1380"
          }
        ],
        "flows": [
          "1500",
          "1380 OK"
        ]
      },
      {
        "title": "Człowiek czy automat? Decyzja w 3 sekundy",
        "text": [
          "Agent dzwoni i ktoś odbiera. <b>Wykrywanie automatycznej sekretarki</b> (AMD) słucha pierwszych ≈ 3 s. Człowiek mówi krótkie „Halo?” i czeka. Nagranie mówi 10 s lub dłużej bez pauzy, a potem pika.",
          "Tutaj: „Halo?”, potem cisza. Człowiek, więc agent mówi od razu; długa pauza sprawia, że ludzie się rozłączają."
        ],
        "subs": {
          "amd": "krótkie „Halo?” + pauza"
        },
        "metrics": [
          {
            "label": "Decyzja",
            "value": "≈ 3 s"
          },
          {
            "label": "Werdykt",
            "value": "człowiek"
          }
        ],
        "flows": [
          "dzwoń",
          null,
          null,
          "„Halo?”",
          "człowiek"
        ]
      },
      {
        "title": "Automat: czekaj na sygnał, mów krótko",
        "text": [
          "Mniej więcej 1 na 3 połączenia trafia na pocztę głosową. Mówienie w trakcie powitania ucina wiadomość, więc detektor czeka na <b>sygnał</b>, a potem agent zostawia 15-sekundową wiadomość.",
          "Może ją usłyszeć każdy domownik: godzina wizyty i numer do oddzwonienia, nigdy rodzaj leczenia."
        ],
        "subs": {
          "amd": "12 s powitania + sygnał",
          "vm": "„Wizyta jutro 10:30, prosimy o kontakt”"
        },
        "metrics": [
          {
            "label": "Poczta głosowa",
            "value": "≈ 1 na 3"
          },
          {
            "label": "Wiadomość",
            "value": "15 s"
          }
        ],
        "flows": [
          "powitanie",
          "automat",
          "wiadomość"
        ]
      },
      {
        "title": "Jeden agent, wszystkie funkcje telefonu",
        "text": [
          "Razem: połączenia przychodzące docierają jako media stream, klawiatura obsługuje menu i cyfry karty, przypomnienia respektują zgody i godziny, a poczta głosowa dostaje krótką, dyskretną wiadomość.",
          "Po miesiącu kliniki widzą spadek nieobecności z około 14% do 9%. To tę liczbę, a nie AI, raportujesz klientowi."
        ],
        "takeaway": "Telefon ma własny zestaw narzędzi: media stream na wejściu, DTMF dla sekretów, reguły przed wybieraniem, AMD przed mówieniem.",
        "metrics": [
          {
            "label": "Nieobecności",
            "value": "14% → 9%"
          },
          {
            "label": "Przypomnienia / dzień",
            "value": "1380"
          }
        ],
        "flows": [
          "audio",
          "zapłacono ✓",
          "dzwoń",
          "wiadomość"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent głosowy firmy energetycznej musi sprawdzić 6-cyfrowy PIN konta dzwoniącego. Co powinien zalecić FDE?",
        "options": [
          "Poprosić, żeby go powiedział; nowoczesny ASR jest wystarczająco dokładny",
          "Poprosić, żeby wpisał go na klawiaturze, i wysłać cyfry do serwisu weryfikacji, poza transkryptem",
          "Poprosić, żeby powiedział go dwa razy, i porównać",
          "Kazać LLM odczytać PIN na głos do potwierdzenia"
        ],
        "why": "Cyfry z klawiatury docierają dokładnie i można je poprowadzić obok modelu, więc sekrety nigdy nie trafiają do transkryptów, nagrań ani promptów."
      },
      {
        "q": "Agent siłowni dzwoni do 800 członków w sprawie przedłużenia karnetu. W wielu rozmowach jego oferta zaczyna się w trakcie powitania poczty głosowej, a zapisana wiadomość jest ucięta. Co to naprawi?",
        "options": [
          "Zawsze czekać 10 s przed mówieniem, w każdej rozmowie",
          "Skrócić ofertę do 5 sekund",
          "W pierwszych sekundach wykryć, czy to człowiek, czy automat; przy automacie poczekać na sygnał przed mówieniem",
          "Dzwonić tylko do członków bez poczty głosowej"
        ],
        "why": "Wykrywanie automatycznej sekretarki pozwala agentowi od razu mówić do ludzi, a na automacie zostawić czystą wiadomość po sygnale. Stałe długie czekanie sprawia, że prawdziwi ludzie się rozłączają."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Udowodnij, że agent głosowy działa, potem napraw złą rozmowę",
    "summary": "Agent klinik stomatologicznych jest oceniany na 500 symulowanych rozmowach i próbkach prawdziwych, a jedna ucięta rozmowa zostaje prześledzona co do milisekundy i zamieniona w test.",
    "nodes": {
      "sim": {
        "label": "Symulowani dzwoniący",
        "sub": "persony LLM · 500 skryptów"
      },
      "agent": {
        "label": "Agent rezerwacji",
        "sub": "60 klinik stomatologicznych"
      },
      "score": {
        "label": "Karta wyników",
        "sub": "sukces zadania 88%"
      },
      "review": {
        "label": "Przegląd ludzki",
        "sub": "50 prawdziwych rozmów tygodniowo"
      },
      "trace": {
        "label": "Trace rozmowy",
        "sub": "każde zdarzenie, jedna oś czasu"
      },
      "rec": {
        "label": "Nagranie",
        "sub": "stereo · ten sam zegar"
      },
      "test": {
        "label": "Test regresji",
        "sub": "odtwórz rozmowę 4127"
      }
    },
    "edges": {
      "s-a": "rozmowy testowe",
      "a-s": "wyniki",
      "a-r": "prawdziwe rozmowy",
      "r-s": "oceny",
      "r-t": "flaga",
      "a-t": "zdarzenia",
      "rec-t": "zgrane",
      "t-x": "wycinek",
      "x-s": "do zestawu"
    },
    "steps": [
      {
        "title": "„Skąd wiemy, że to działa?”",
        "text": [
          "Agent 60 klinik stomatologicznych jest gotowy, a właściciele klinik zadają to pytanie. Zanim zadzwonią prawdziwi pacjenci, puszczasz na niego 500 oskryptowanych scenariuszy.",
          "LLM gra pacjenta, za każdym razem jako inna <b>persona</b>: zły o rachunek, szybko mówiący, z mocnym akcentem, dzwoniący z hałaśliwego autobusu. 88% rozmów kończy się właściwą rezerwacją."
        ],
        "metrics": [
          {
            "label": "Scenariusze",
            "value": "500"
          },
          {
            "label": "Sukces zadania",
            "value": "88%"
          }
        ],
        "flows": [
          "szybko mówi",
          "hałas w busie",
          "zarezerw.?"
        ]
      },
      {
        "title": "Rozbij wynik na persony",
        "text": [
          "Jedna średnia ukrywa, gdzie są porażki. Karta wyników śledzi też opóźnienie na p50 i p95, obsłużone przerwania, odsetek przełączeń i <b>WER</b> (word error rate: odsetek słów, które ASR rozpoznał źle).",
          "Po rozbiciu na persony szybko mówiący odnoszą sukces tylko w 71% przypadków. Ich WER jest w porządku, więc słowa zostały usłyszane. Psuje się coś innego."
        ],
        "takeaway": "Raportuj wynik per persona, nie tylko średnią.",
        "subs": {
          "score": "szybko mówiący: 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Wszystkie persony",
            "value": "88%"
          },
          {
            "label": "Szybko mówiący",
            "value": "71%"
          },
          {
            "label": "WER szybko mówiących",
            "value": "5%"
          }
        ],
        "flows": [
          "szybko mówi ✕",
          "akcent ✓"
        ],
        "callout": "p50 640 ms · p95 1,3 s · przełączenia 9%"
      },
      {
        "title": "Prawdziwi pacjenci to nie skrypty",
        "text": [
          "Po starcie człowiek odsłuchuje 50 prawdziwych rozmów tygodniowo i ocenia je według tej samej rubryki. Ten <b>przegląd ludzki</b> wyłapuje to, czego skrypty nigdy nie próbują, i sprawdza, czy sędzia LLM zgadza się z ludźmi (zgadza się w około 92% rozmów).",
          "W tym tygodniu oceniający oznacza rozmowę 4127: pacjent został ucięty, gdy czytał numer ubezpieczenia."
        ],
        "metrics": [
          {
            "label": "Przejrzane rozmowy",
            "value": "50 / tydz."
          },
          {
            "label": "Zgodność sędziego",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "rozmowa 4127",
          "porażka"
        ],
        "callout": "„Jeszcze nie skończyłem!” · rozmowa 4127"
      },
      {
        "title": "Otwórz trace rozmowy 4127",
        "text": [
          "Każda rozmowa zapisuje <b>trace</b>: częściowe i finalne wyniki ASR, decyzje o turach, co LLM dostał i co powiedział, wywołania narzędzi, start i stop TTS, barge-iny, każde ze znacznikiem czasu.",
          "Ma wspólny zegar z nagraniem, więc możesz przewijać oś czasu i słyszeć dokładnie tę sekundę, na którą patrzysz."
        ],
        "subs": {
          "trace": "214 zdarzeń · 3 min 10 s"
        },
        "metrics": [
          {
            "label": "Zdarzenia w trace",
            "value": "214"
          },
          {
            "label": "Długość rozmowy",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "zdarzenia",
          "audio"
        ]
      },
      {
        "title": "Znajdź moment, w którym się zepsuło",
        "text": [
          "W 41,2 s częściowy wynik ASR to „numer członkowski 4471 82”. Pacjent robi pauzę, żeby odczytać kartę, a 450 ms później detektor tury mówi „koniec”: to limit dla szybko mówiących z dynamicznego endpointingu.",
          "LLM dostaje 6 cyfr i odpowiada „Ten numer wygląda na za krótki”. W nagraniu reszta numeru zaczyna się 120 ms później. To jest <b>przyczyna źródłowa</b>, a nie LLM."
        ],
        "takeaway": "Znajdź pierwsze błędne zdarzenie na osi czasu; wszystko po nim to objaw.",
        "subs": {
          "trace": "41,65 s: koniec tury ✕",
          "rec": "„…0935” w 41,77 s"
        },
        "metrics": [
          {
            "label": "Cisza przed ucięciem",
            "value": "450 ms"
          },
          {
            "label": "Usłyszane cyfry",
            "value": "6 z 10"
          }
        ],
        "callout": "41,20 s ASR: „4471 82” · 41,65 s koniec tury po 450 ms ciszy"
      },
      {
        "title": "Zamień złą rozmowę w test",
        "text": [
          "Wytnij audio tej tury i zapisz je jako <b>test regresji</b>: odtwórz je i sprawdź, że tura nie kończy się, zanim dotrą wszystkie 10 cyfr. Dziś test nie przechodzi.",
          "Poprawka: powiedz detektorowi tury, że oczekiwany jest 10-cyfrowy numer. Test przechodzi, dołącza do zestawu jako scenariusz 501 i działa przy każdej zmianie. Sukces szybko mówiących rośnie do 90%."
        ],
        "takeaway": "Każda naprawiona zła rozmowa staje się testem, więc ten sam błąd nie wróci niezauważony.",
        "subs": {
          "trace": "rozmowa 4127 → test",
          "sim": "persony LLM · 501 skryptów",
          "test": "10 cyfr przed „koniec” ✓",
          "score": "szybko mówiący: 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Zestaw",
            "value": "501 scenariuszy"
          },
          {
            "label": "Szybko mówiący",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "wycinek 41–45 s",
          "scenariusz 501",
          "odtwórz"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent głosowy hotelu przechodzi 93% symulowanych rozmów, a goście skarżą się, że ucina ich, gdy literują nazwisko. Jaki jest najlepszy następny krok?",
        "options": [
          "Dodać do symulatora więcej złych person",
          "Otworzyć trace i nagranie rozmowy, na którą była skarga, znaleźć moment końca tury i zapisać tę turę jako test regresji",
          "Przejść na większy LLM",
          "Powiedzieć hotelowi, że 93% wystarczy"
        ],
        "why": "Skargi wskazują prawdziwe porażki, których skrypty nie złapały. Trace pokazuje pierwsze błędne zdarzenie, a wycinek nie pozwala mu wrócić."
      },
      {
        "q": "Agent banku ma ogólnie 90% sukcesu w symulowanych rozmowach, ale tylko 64% dla persony „hałaśliwa ulica”. Którą metrykę sprawdzisz najpierw dla tych rozmów?",
        "options": [
          "Odsetek przełączeń",
          "Opóźnienie p50",
          "Word error rate",
          "Koszt za minutę"
        ],
        "why": "Hałas szkodzi głównie temu, co słyszy ASR. Wysoki WER przy tej personie mówi ci, że agent działa na złych słowach."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Rozmowy na żywo w skali: guardraile, pojemność, koszt za minutę",
    "summary": "Przeprowadź agenta szkód ubezpieczyciela od pilota do 2000 rozmów naraz: pilnuj każdego wypowiadanego zdania, redaguj to, co zapisujesz, wymiaruj pod szczyt i wyceń każdą minutę.",
    "nodes": {
      "caller": {
        "label": "Dzwoniący",
        "sub": "60 000 rozmów dziennie"
      },
      "asr": {
        "label": "ASR",
        "sub": "mowa → tekst",
        "tag": "mowa na tekst"
      },
      "llm": {
        "label": "LLM",
        "sub": "pisze odpowiedź"
      },
      "guard": {
        "label": "Strażnik wyjścia",
        "sub": "sprawdza każde zdanie",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "tekst → mowa",
        "tag": "tekst na mowę"
      },
      "human": {
        "label": "Likwidator szkód",
        "sub": "przejmuje sprawy poza zakresem"
      },
      "store": {
        "label": "Nagrania",
        "sub": "audio + transkrypty, trzymane latami"
      },
      "cost": {
        "label": "Koszt za minutę",
        "sub": "≈ 0,09 $ · człowiek ≈ 1 $"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "tekst",
      "l-t": "odpowiedź",
      "g-t": "sprawdzone",
      "t-c": "głos",
      "g-h": "poza zakresem"
    },
    "groups": {
      "session": "jedna sesja na rozmowę na żywo (×2000 w szczycie)"
    },
    "steps": [
      {
        "title": "Od pilota do każdej linii szkód",
        "text": [
          "Agent szkód ubezpieczyciela samochodów przeszedł pilota. Teraz wchodzi na każdą linię: około 60 000 rozmów dziennie, a po gradobiciu nawet 2000 <b>równoczesnych rozmów</b>.",
          "Przed startem prawnik i CFO ubezpieczyciela pytają o trzy rzeczy. Czy to bezpieczne? Czy wytrzyma szczyt? Ile kosztuje jedna minuta?"
        ],
        "metrics": [
          {
            "label": "Rozmowy / dzień",
            "value": "60 000"
          },
          {
            "label": "Szczyt naraz",
            "value": "2000"
          }
        ],
        "flows": [
          "rozmowa",
          "tekst",
          "odpowiedź",
          "głos"
        ]
      },
      {
        "title": "Wypowiedzianych słów nie da się cofnąć",
        "text": [
          "Aplikacja czatu może usunąć złą odpowiedź. Agent głosowy nie może: gdy TTS to powie, dzwoniący to usłyszał. Dlatego między LLM a TTS stoi <b>strażnik wyjścia</b> i sprawdza każde zdanie w trakcie streamowania.",
          "Musi być szybki: reguły plus mały klasyfikator, około 40 ms na zdanie. Drugi duży LLM rozsadziłby budżet opóźnień."
        ],
        "takeaway": "Sprawdź, zanim powiesz: w rozmowie nie ma cofnij.",
        "subs": {
          "guard": "≈ 40 ms na zdanie"
        },
        "metrics": [
          {
            "label": "Sprawdzenie strażnika",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "zdanie 1",
          "ok"
        ]
      },
      {
        "title": "„Czy muszę iść do lekarza?”",
        "text": [
          "Kierowca pyta: „Boli mnie szyja, czy muszę iść do lekarza?” LLM zaczyna: „To pewnie tylko uraz kręgosłupa szyjnego…”. Strażnik pilnuje <b>granic zakresu</b>: żadnych porad medycznych ani prawnych. Odrzuca to zdanie.",
          "Zamiast tego TTS mówi: „Nie mogę oceniać obrażeń. Jeśli to pilne, proszę dzwonić pod 911. Już łączę pana z likwidatorem szkód”, a przejmuje ciepłe przełączenie, które zbudowałeś."
        ],
        "metrics": [
          {
            "label": "Wypowiedziane ryzykowne zdania",
            "value": "0"
          }
        ],
        "flows": [
          "to pewnie…",
          "bezpieczne",
          "przełącz"
        ],
        "callout": "✕ „pewnie tylko uraz szyi” (medyczne)"
      },
      {
        "title": "Redaguj, zanim zapiszesz",
        "text": [
          "Dzwoniący podają numery kart, daty urodzenia i numery rejestracyjne. Ubezpieczyciel trzyma nagrania i transkrypty latami na wypadek sporów, więc w surowej postaci to wyciek, który tylko czeka, żeby się wydarzyć.",
          "<b>Redakcja</b> maskuje te fragmenty w transkrypcie i wypikowuje je w audio, zanim cokolwiek zostanie zapisane. Prawdziwe wartości dostaje tylko system szkód, przez własne API."
        ],
        "subs": {
          "store": "PII zamaskowane przed zapisem"
        },
        "metrics": [
          {
            "label": "Zapisane surowe PII",
            "value": "0"
          }
        ],
        "flows": [
          "karta 4111…"
        ],
        "callout": "karta [REDACTED] · data ur. [REDACTED]"
      },
      {
        "title": "2000 rozmów naraz",
        "text": [
          "Każda rozmowa na żywo trzyma <b>sesję</b> przez cały czas trwania: otwarty strumień audio plus strumienie ASR, LLM i TTS. Workery skalują się automatycznie według liczby sesji na żywo, w dwóch regionach blisko dzwoniących.",
          "Pułapka: konto TTS pozwala tylko na 1000 strumieni. W czasie burzy połowa dzwoniących słyszałaby ciszę. Przed startem podnieś limity każdego dostawcy powyżej szczytu."
        ],
        "takeaway": "Wymiaruj pod szczyt, nie pod średnią, i sprawdź limity każdego dostawcy.",
        "subs": {
          "caller": "2000 na linii teraz",
          "tts": "limit 1000 → 2500"
        },
        "metrics": [
          {
            "label": "Sesje na żywo",
            "value": "2000"
          },
          {
            "label": "Limit TTS",
            "value": "1000 → 2500"
          }
        ],
        "flows": [
          "rozmowa",
          "głos"
        ]
      },
      {
        "title": "Wyceń jedną minutę",
        "text": [
          "Rozpisz <b>koszt za minutę</b>: linia telefoniczna ≈ 0,01 $, ASR ≈ 0,01 $, LLM ≈ 0,02 $, TTS ≈ 0,03 $, serwery ≈ 0,02 $. Około 0,09 $, przy mniej więcej 1 $ za konsultanta.",
          "Rozmowy trwają około 4 minut, więc to 240 000 minut dziennie. Każdy cent na minucie to 2400 $ dziennie."
        ],
        "subs": {
          "caller": "linia tel. 0,01 $/min",
          "asr": "0,01 $/min",
          "llm": "0,02 $/min",
          "tts": "0,03 $/min (najwięcej)"
        },
        "metrics": [
          {
            "label": "Za minutę",
            "value": "≈ 0,09 $"
          },
          {
            "label": "Minuty / dzień",
            "value": "240 000"
          }
        ],
        "flows": [
          "0,01 $",
          "0,01 $",
          "0,02 $",
          "0,03 $"
        ]
      },
      {
        "title": "Pociągnij za dźwignie kosztów",
        "text": [
          "Zacznij od największej pozycji. Tańszy głos, odpowiedzi z 2 zdań zamiast 4 i nagrane z góry audio dla powitania i wypełniaczy zbijają TTS z 0,03 $ do 0,01 $. Mały model na łatwych turach („tak”, data) obcina LLM o połowę.",
          "Te <b>dźwignie kosztów</b> sprowadzają minutę do około 0,06 $: mniej więcej 7200 $ oszczędności dziennie."
        ],
        "takeaway": "Sprawdzaj, zanim powiesz, redaguj, zanim zapiszesz, wymiaruj pod szczyt i wyceniaj każdą minutę.",
        "subs": {
          "llm": "mały model na łatwe tury · 0,01 $",
          "tts": "tańszy, krótszy · 0,01 $",
          "cost": "0,09 $ → ≈ 0,06 $"
        },
        "metrics": [
          {
            "label": "Za minutę",
            "value": "≈ 0,06 $"
          },
          {
            "label": "Oszczędność / dzień",
            "value": "≈ 7200 $"
          }
        ],
        "flows": [
          "0,01 $",
          "łatwa tura"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent głosowy banku wysyła każdą pełną odpowiedź do dużego recenzenta LLM, zanim TTS ją wypowie. Dzwoniący czekają teraz 1,8 s na każdą odpowiedź. Co powinieneś zmienić?",
        "options": [
          "Usunąć sprawdzanie; główny LLM jest już dostrojony",
          "Zamiast tego przeglądać transkrypt po zakończeniu rozmowy",
          "Sprawdzać każde zdanie w trakcie streamowania, szybkimi regułami i małym klasyfikatorem, przed TTS",
          "Pozwolić TTS mówić od razu i przepraszać, jeśli recenzent później coś oznaczy"
        ],
        "why": "Wypowiedzianych słów nie da się cofnąć, więc sprawdzenie musi być przed TTS, ale musi być na tyle tanie na zdanie, żeby zmieścić się w budżecie opóźnień."
      },
      {
        "q": "Agent rezerwacji hotelu kosztuje 0,12 $ za minutę: telefon 0,01 $, ASR 0,01 $, LLM 0,02 $, TTS 0,06 $, serwery 0,02 $. Którą zmianę wypróbujesz najpierw?",
        "options": [
          "Przejść na tańszy ASR",
          "Zmienić operatora telefonii",
          "Używać mniejszego LLM w każdej turze",
          "Krótsze odpowiedzi, tańszy głos i nagrane z góry częste frazy"
        ],
        "why": "Najpierw atakuj największą pozycję w zestawieniu. Tu TTS to połowa kosztu i rośnie z liczbą słów, które mówi agent."
      }
    ]
  }
});
