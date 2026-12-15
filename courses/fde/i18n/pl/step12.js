// Polski: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "LLM gateway przed każdym dostawcą",
    "summary": "Jedne drzwi wejściowe dla wszystkich wywołań modeli: routing, fallbacki, rate limity i jeden log.",
    "nodes": {
      "a1": {
        "label": "Asystent czatowy",
        "sub": "pracownicy oddziałów, na żywo"
      },
      "a2": {
        "label": "Streszczacz dok.",
        "sub": "nocny batch"
      },
      "a3": {
        "label": "Weryfikator KYC",
        "sub": "czyta dokumenty tożsamości"
      },
      "gw": {
        "label": "LLM gateway",
        "sub": "jedno API, tu są klucze",
        "tag": "gateway"
      },
      "pa": {
        "label": "Dostawca A",
        "sub": "model frontier, $$$"
      },
      "pb": {
        "label": "Dostawca B",
        "sub": "szybki średni model, $"
      },
      "ps": {
        "label": "Własny model",
        "sub": "w VPC banku"
      },
      "logs": {
        "label": "Logi + rejestr kosztów",
        "sub": "każde wywołanie, każdy zespół"
      }
    },
    "edges": {
      "d1": "własny klucz API",
      "d2": "własny klucz API",
      "d3": "własny kod klienta",
      "gw-l": "log"
    },
    "steps": [
      {
        "title": "Każda aplikacja rozmawia z modelami na własną rękę",
        "text": [
          "Bank ma sześć aplikacji AI; trzy są pokazane tutaj. Każda wywołuje swojego dostawcę modelu bezpośrednio, z własnym kluczem API wklejonym do konfiguracji i własnym kodem ponowień.",
          "Nikt nie umie odpowiedzieć na proste pytania: ile wydaliśmy w zeszłym miesiącu, który zespół to wydał i co się stanie, gdy Dostawca A padnie?"
        ],
        "metrics": [
          {
            "label": "Klucze API w configach",
            "value": "14"
          },
          {
            "label": "Widoczność wydatków",
            "value": "żadna"
          }
        ],
        "flows": [
          "wywołanie",
          "wywołanie",
          "wywołanie"
        ]
      },
      {
        "title": "Postaw jedne drzwi wejściowe pośrodku",
        "text": [
          "<b>LLM gateway</b> to proxy, które każda aplikacja wywołuje zamiast dostawców. Wszystkie aplikacje używają jednego formatu zapytań, a klucze dostawców żyją tylko w gatewayu.",
          "Przełączenie aplikacji z Dostawcy A na Dostawcę B staje się zmianą konfiguracji w gatewayu, a nie zmianą kodu w aplikacji."
        ],
        "metrics": [
          {
            "label": "Klucze API w configach",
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
        "title": "Kieruj każde zapytanie do właściwego modelu",
        "text": [
          "Gateway czyta, kto wywołuje i o co prosi, a potem stosuje reguły. Trudne rozumowanie idzie do modelu frontier, masowe streszczenia do taniego i szybkiego, a wszystko z danymi identyfikacyjnymi klientów zostaje na własnym modelu.",
          "<b>Routing według zadania</b> to często największa oszczędność kosztów w całym systemie."
        ],
        "labels": {
          "gw-pa": "trudne rozumowanie",
          "gw-pb": "streszczenia",
          "gw-ps": "zawiera PII"
        },
        "metrics": [
          {
            "label": "Śr. koszt wywołania",
            "value": "0,011 $ → 0,004 $"
          }
        ],
        "flows": [
          "trudne",
          "masowe",
          "PII"
        ]
      },
      {
        "title": "Przełącz się, gdy dostawca zawodzi",
        "text": [
          "O 10:40 Dostawca A zaczyna zwracać timeouty. Gateway daje każdemu wywołaniu 3 sekundy, a potem ponawia je u Dostawcy B. Pracownicy oddziałów widzą nieco prostszą odpowiedź zamiast błędu.",
          "Po 5 błędach w ciągu minuty <b>circuit breaker</b> przestaje wysyłać ruch do A na 60 sekund, a potem testuje go ponownie."
        ],
        "subs": {
          "pa": "timeouty od 10:40"
        },
        "metrics": [
          {
            "label": "Błędy czatu u pracowników",
            "value": "0,2%"
          }
        ],
        "flows": [
          "req",
          "✕",
          "ponów"
        ]
      },
      {
        "title": "Rate limity i budżety per zespół",
        "text": [
          "Nocny streszczacz raz wystrzelił 900 zapytań na minutę i wyczerpał limit banku u dostawcy, więc asystent czatowy na żywo też przestał działać.",
          "Teraz każda aplikacja ma własny limit (300 na minutę dla zadania wsadowego) i <b>budżet miesięczny</b>. Nadmiarowe zapytania wsadowe czekają w kolejce; ruch czatu nigdy nie jest głodzony."
        ],
        "subs": {
          "a2": "limit 300 / min",
          "pa": "model frontier, $$$"
        },
        "metrics": [
          {
            "label": "Limit batcha",
            "value": "300 / min"
          },
          {
            "label": "Dostępność czatu",
            "value": "99,9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Jeden log dla kosztów, opóźnień i audytu",
        "text": [
          "Skoro każde wywołanie przez niego przechodzi, gateway może logować aplikację, model, tokeny, opóźnienie i koszt w jednym miejscu, z zamaskowanymi danymi klientów. Finanse dostają rachunek per zespół; bezpieczeństwo dostaje <b>ślad audytowy</b>.",
          "Może też cache'ować powtarzające się prompty: 12% wywołań weryfikatora KYC to dokładne powtórzenia i teraz nic nie kosztują."
        ],
        "takeaway": "Gateway zamienia wiele kruchych połączeń punkt-punkt w jedno miejsce na routing, failover, limity i logi.",
        "metrics": [
          {
            "label": "Czat",
            "value": "3,1k $ / mies."
          },
          {
            "label": "Streszczacz",
            "value": "1,4k $ / mies."
          },
          {
            "label": "Trafienia w cache",
            "value": "12%"
          }
        ],
        "flows": [
          "zapis"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zadanie wsadowe ciągle wyczerpuje wspólny limit u dostawcy i psuje aplikację czatu na żywo. Która funkcja gatewaya to naprawia?",
        "options": [
          "Cache'owanie odpowiedzi",
          "Rate limity i kolejki per aplikacja",
          "Routing do większego modelu",
          "Logowanie liczby tokenów"
        ],
        "why": "Limity per aplikacja nie pozwalają jednemu hałaśliwemu klientowi zagłodzić pozostałych; zapytania wsadowe w kolejce po prostu czekają na swoją kolej."
      },
      {
        "q": "Dlaczego kierować zapytania z danymi identyfikacyjnymi klientów do własnego modelu?",
        "options": [
          "Zawsze jest najdokładniejszy",
          "Utrzymuje wrażliwe dane wewnątrz sieci banku",
          "To najtańszy model do krótkich kontroli tożsamości",
          "Jego logi łatwiej audytować niż logi dostawcy"
        ],
        "why": "Routing według wrażliwości danych to częsta reguła gatewaya: regulowane dane nigdy nie opuszczają środowiska klienta."
      }
    ]
  },
  "where-models-run": {
    "title": "Chmura, GPU klienta czy urządzenie?",
    "summary": "Zważ trzy miejsca, w których może działać model, i zobacz, co serwer modelu robi na GPU.",
    "nodes": {
      "app": {
        "label": "Aplikacja notatek",
        "sub": "3000 lekarzy, 40 000 notatek dziennie"
      },
      "cloud": {
        "label": "API w chmurze",
        "sub": "hostowany model frontier",
        "tag": "opcja 1"
      },
      "onprem": {
        "label": "GPU szpitala",
        "sub": "4 GPU w ich data center",
        "tag": "opcja 2"
      },
      "device": {
        "label": "Na urządzeniu",
        "sub": "mały model 3B na laptopach",
        "tag": "opcja 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "akceleratory dostawcy",
        "tag": "sprzęt"
      },
      "srv": {
        "label": "Serwer modelu",
        "sub": "uruchamiasz i łatasz go ty"
      },
      "npu": {
        "label": "NPU",
        "sub": "energooszczędny chip AI w laptopie",
        "tag": "sprzęt"
      }
    },
    "edges": {
      "c-h": "działa na",
      "o-s": "uruchamia",
      "d-n": "działa na"
    },
    "steps": [
      {
        "title": "Gdzie powinien żyć model?",
        "text": [
          "Sieć szpitali chce AI, które zamienia transkrypt każdej wizyty w notatkę kliniczną. 3000 lekarzy, 40 000 notatek dziennie, z czego 25 000 między 9 a 11 rano. Dane to informacje o zdrowiu pacjentów.",
          "Architekci pytają FDE: czy to ma działać w chmurze, na naszym sprzęcie czy na laptopach lekarzy?"
        ],
        "metrics": [
          {
            "label": "Notatki / dzień",
            "value": "40 000"
          },
          {
            "label": "Szczyt",
            "value": "≈ 3,5 / s"
          },
          {
            "label": "Cel",
            "value": "< 5 s"
          }
        ]
      },
      {
        "title": "Opcja 1: API w chmurze",
        "text": [
          "Najlepsza jakość modelu, zero sprzętu, skaluje się do każdego szczytu. Dostawca uruchamia go na GPU (ogólna matematyka równoległa), TPU (macierzowe chipy Google) lub LPU (chipy zbudowane do bardzo szybkiego generowania tokenów).",
          "Koszt: dane pacjentów opuszczają budynek na podstawie podpisanej umowy o danych, a ty <b>płacisz za tokeny</b>: 3000 tokenów wejścia i 500 wyjścia na notatkę to ≈ 20k $ miesięcznie."
        ],
        "metrics": [
          {
            "label": "Jakość",
            "value": "najlepsza"
          },
          {
            "label": "Koszt",
            "value": "≈ 20k $ / mies."
          },
          {
            "label": "Dane wychodzą",
            "value": "tak"
          }
        ],
        "flows": [
          "notatka",
          "uruchom"
        ]
      },
      {
        "title": "Opcja 2: własne GPU klienta",
        "text": [
          "<b>Otwarty</b> model 70B, skwantyzowany, na czterech GPU w data center szpitala. Dane pacjentów nigdy nie wychodzą, a koszt to głównie stały sprzęt.",
          "Ale teraz szpital jest właścicielem systemu serwującego: ktoś musi go zwymiarować pod szczyt o 9 rano, łatać, aktualizować modele i nosić pager."
        ],
        "metrics": [
          {
            "label": "Jakość",
            "value": "dobra"
          },
          {
            "label": "Sprzęt",
            "value": "≈ 45k $ jednorazowo"
          },
          {
            "label": "Dane wychodzą",
            "value": "nie"
          }
        ],
        "flows": [
          "notatka",
          "uruchom"
        ]
      },
      {
        "title": "Opcja 3: na urządzeniu",
        "text": [
          "Nowe laptopy mają <b>NPU</b>, energooszczędny chip do sieci neuronowych. Model 3B może tam działać: działa offline, w pełni prywatnie, bez kosztu za notatkę.",
          "Ale mały model pisze słabsze notatki, drenuje baterię przy długich transkryptach, a dział IT musi wysyłać aktualizacje modelu na 3000 maszyn."
        ],
        "metrics": [
          {
            "label": "Jakość",
            "value": "przeciętna"
          },
          {
            "label": "Koszt za notatkę",
            "value": "0 $"
          },
          {
            "label": "Działa offline",
            "value": "tak"
          }
        ],
        "flows": [
          "notatka",
          "uruchom"
        ]
      },
      {
        "title": "Wewnątrz serwera modelu",
        "text": [
          "Serwer modelu zamienia GPU w przepustowość. Ładuje wagi do pamięci GPU raz, a potem używa <b>continuous batching</b>: nowe zapytania dołączają do batcha w każdym kroku, więc GPU robi wiele notatek naraz.",
          "Trzyma stan attention każdego zapytania w <b>KV cache</b>, żeby wcześniejsze tokeny nie były liczone ponownie, a kernele CUDA wykonują obliczenia macierzowe na tysiącach rdzeni GPU."
        ],
        "subs": {
          "srv": "continuous batching + KV cache"
        },
        "metrics": [
          {
            "label": "Notatki w toku",
            "value": "1 → 32"
          },
          {
            "label": "Zajętość GPU",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "batch 32"
        ]
      },
      {
        "title": "Rekomendacja: mieszaj według danych i zadania",
        "text": [
          "FDE proponuje: pisanie notatek z danymi pacjentów na GPU szpitala; zanonimizowana analityka przez API w chmurze, tam gdzie najbardziej liczy się jakość; na urządzeniu tylko porządkowanie dyktowania offline w wiejskich przychodniach.",
          "Decyduj według wrażliwości danych, potrzebnej jakości, wolumenu i tego, kto będzie to utrzymywał, a nie według tego, która opcja brzmi najnowocześniej."
        ],
        "takeaway": "Miejsce działania modelu to kompromis między kontrolą nad danymi, jakością, kosztem i tym, kto nosi pager.",
        "flows": [
          "PHI",
          "anonim.",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Co continuous batching w serwerze modelu poprawia najbardziej?",
        "options": [
          "Dokładność każdej notatki, dzięki porównaniu odpowiedzi w batchu",
          "Wykorzystanie GPU i łączną przepustowość, przez przetwarzanie wielu zapytań naraz",
          "Prywatność danych, bo zapytania nigdy nie opuszczają serwera GPU",
          "Szybkość pojedynczego zapytania działającego samotnie na GPU"
        ],
        "why": "Batching zajmuje GPU wieloma zapytaniami naraz zamiast jednym po drugim, co mnoży przepustowość na tym samym sprzęcie."
      },
      {
        "q": "Który powód najmocniej przemawia za wdrożeniem na urządzeniu?",
        "options": [
          "Daje najlepszą jakość notatek przy długich transkryptach",
          "Musi działać offline i trzymać dane na urządzeniu, a mały model jest wystarczająco dobry",
          "IT może wypchnąć aktualizacje modelu na wszystkie laptopy naraz",
          "Nie trzeba utrzymywać serwera modelu na szczyt o 9 rano"
        ],
        "why": "Urządzenie wygrywa prywatnością, pracą offline i zerowym kosztem za wywołanie, a przegrywa rozmiarem modelu i zarządzaniem flotą."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU: dlaczego ten sam model działa z różną szybkością",
    "summary": "Agent głosowy ubezpieczyciela działa wolno u jednego dostawcy, a żwawo u innego, z tym samym modelem 70B. Wyjaśniają to chipy.",
    "nodes": {
      "cust": {
        "label": "Głosowy agent szkód",
        "sub": "dzwoniący czekają na każdą odpowiedź"
      },
      "w": {
        "label": "Ten sam model 70B",
        "sub": "70 GB wag (8-bit)"
      },
      "ask": {
        "label": "Zapytaj przed zakupem chipów",
        "sub": "pierwszy token czy tokeny/s? · na żywo czy wsadowo? · ilu dzwoniących?"
      },
      "gpu": {
        "label": "Pamięć GPU",
        "sub": "80 GB, ≈ 3,35 TB/s",
        "tag": "dostawca A"
      },
      "cores": {
        "label": "Rdzenie CUDA",
        "sub": "≈ 17 000 małych rdzeni",
        "tag": "GPU"
      },
      "tpu": {
        "label": "Pod TPU",
        "sub": "chipy macierzowe Google",
        "tag": "dostawca B"
      },
      "sys": {
        "label": "Systolic array",
        "sub": "128 × 128 mnożników",
        "tag": "TPU"
      },
      "lpu": {
        "label": "Chipy LPU",
        "sub": "≈ 230 MB SRAM każdy",
        "tag": "dostawca C"
      },
      "pipe": {
        "label": "Skompilowany potok",
        "sub": "każdy cykl zaplanowany",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "załaduj",
      "w-t": "załaduj",
      "w-l": "podziel"
    },
    "steps": [
      {
        "title": "„Potrzebujemy szybciej”",
        "text": [
          "Infolinia szkód ubezpieczyciela korzysta z agenta głosowego. Każda odpowiedź to około 120 tokenów, a dziś strumieniuje się z prędkością około 40 tokenów na sekundę: 3 sekundy ciszy przy każdej turze. Dzwoniący się rozłączają.",
          "Konkurencyjny dostawca serwuje <b>ten sam otwarty model 70B</b> z prędkością około 250 tokenów na sekundę. Te same wagi, więc skąd różnica? Odpowiedź to chipy pod spodem."
        ],
        "metrics": [
          {
            "label": "Dziś",
            "value": "≈ 40 tok/s"
          },
          {
            "label": "Cisza na odpowiedź",
            "value": "≈ 3 s"
          },
          {
            "label": "Cel",
            "value": "< 1 s"
          }
        ],
        "flows": [
          "120 tokenów"
        ]
      },
      {
        "title": "GPU: tysiące małych robotników",
        "text": [
          "Dostawca A ładuje wagi do pamięci GPU. GPU ma około 17 000 małych rdzeni, które naraz wykonują tysiące wątków.",
          "<b>Kernel CUDA</b> to funkcja uruchamiana na nich wszystkich: jedno duże mnożenie macierzy jest cięte na kafelki, a każdy blok wątków liczy jeden kafelek równolegle."
        ],
        "subs": {
          "cores": "1 matmul → 64 kafelki naraz"
        },
        "metrics": [
          {
            "label": "Rdzenie",
            "value": "≈ 17 000"
          },
          {
            "label": "Kafelki równolegle",
            "value": "64"
          }
        ],
        "flows": [
          "70 GB",
          "kafelki"
        ]
      },
      {
        "title": "Prawdziwe wąskie gardło: przenoszenie wag",
        "text": [
          "Żeby napisać jeden token, GPU musi przeczytać z pamięci wszystkie 70 GB wag. Przy około 3,35 TB/s zajmuje to ≈ 21 ms, więc jeden dzwoniący nigdy nie dostanie więcej niż ≈ 48 tokenów/s.",
          "Rdzenie szybko kończą obliczenia i czekają. Limitem jest <b>przepustowość pamięci</b>, nie moc obliczeniowa."
        ],
        "takeaway": "Dla jednego użytkownika szybkość tokenów zależy od tego, jak szybko przenoszone są wagi, a nie od tego, jak szybko chipy mnożą.",
        "subs": {
          "cores": "głównie bezczynne, czekają na dane"
        },
        "metrics": [
          {
            "label": "Na token",
            "value": "≈ 21 ms"
          },
          {
            "label": "Sufit",
            "value": "≈ 48 tok/s"
          },
          {
            "label": "Zajęcie rdzeni",
            "value": "niskie"
          }
        ],
        "flows": [
          "70 GB / token"
        ]
      },
      {
        "title": "TPU: dane pulsują przez siatkę",
        "text": [
          "Dostawca B używa TPU Google. Ich rdzeń to <b>systolic array</b>: siatka 128 × 128 mnożników. Wagi siedzą w siatce; wejścia pulsują przez nią od komórki do komórki, jak bicie serca.",
          "Każda raz załadowana waga jest wykorzystywana przez wiele żądań naraz. Świetne dla dużych batchy i niskiego kosztu na token; jeden dzwoniący i tak czeka na pamięć."
        ],
        "subs": {
          "sys": "wagi użyte 64× na załadowanie"
        },
        "metrics": [
          {
            "label": "Koszt na token",
            "value": "niski"
          },
          {
            "label": "Szybkość na rozmówcę",
            "value": "jak GPU"
          }
        ],
        "flows": [
          "70 GB",
          "batch 64"
        ]
      },
      {
        "title": "LPU: trzymaj każdą wagę na chipie",
        "text": [
          "Dostawca C używa LPU (w stylu Groq). Każdy chip ma tylko ≈ 230 MB <b>SRAM</b> na chipie, więc model 70 GB jest podzielony na około 300 chipów. Żadnych wycieczek do zewnętrznej pamięci.",
          "Kompilator planuje każdy cykl z góry, więc tokeny płyną jak na taśmie montażowej: ≈ 250 tokenów/s na dzwoniącego. Cena: setki chipów na jeden model."
        ],
        "takeaway": "LPU kupuje szybkość na użytkownika wieloma chipami. Dlatego jego cena za token jest inna.",
        "subs": {
          "lpu": "≈ 300 chipów na 70 GB"
        },
        "metrics": [
          {
            "label": "Na rozmówcę",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Cisza na odpowiedź",
            "value": "≈ 0,5 s"
          },
          {
            "label": "Chipy",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 części",
          "token"
        ]
      },
      {
        "title": "O co FDE pyta najpierw",
        "text": [
          "„Szybciej” ma trzy znaczenia. <b>Czas do pierwszego tokenu</b> (czytanie długiego promptu, ograniczone obliczeniami), tokeny na sekundę dla jednego dzwoniącego (ograniczone pamięcią) albo więcej dzwoniących naraz (batching).",
          "Dla tej infolinii wygrywa szybkość na dzwoniącego: dostawca w stylu LPU dla rozmów na żywo, tanie batche na GPU lub TPU dla nocnych streszczeń szkód."
        ],
        "takeaway": "Ten sam model, różne chipy: zapytaj, o jakie „szybko” chodzi klientowi, zanim wybierzesz dostawcę.",
        "metrics": [
          {
            "label": "Rozmowy na żywo",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Praca wsadowa",
            "value": "najniższy koszt"
          }
        ],
        "flows": [
          "na żywo",
          "rozmowy",
          "nocny batch",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Startup uruchamia model 13B w 16-bit (26 GB wag) dla jednego użytkownika na GPU z przepustowością pamięci 2 TB/s. Jakiej najlepszej liczby tokenów/s mogą się mniej więcej spodziewać?",
        "options": [
          "Około 2000 tokenów/s, jeden na GB/s",
          "Około 7 tokenów/s",
          "Około 75 tokenów/s",
          "Zależy to tylko od liczby rdzeni GPU"
        ],
        "why": "Każdy token czyta wszystkie wagi raz: 26 GB ÷ 2 TB/s ≈ 13 ms, więc najwyżej około 75 tokenów/s. Sufit wyznacza przepustowość pamięci, a nie liczba rdzeni."
      },
      {
        "q": "Kancelaria chce w weekend streścić 2 miliony zarchiwizowanych umów jak najtaniej. Nikt nie śledzi wyników na żywo. Co polecasz najpierw?",
        "options": [
          "Dostawcę w stylu LPU dla najwyższej liczby tokenów/s na żądanie",
          "Duże batche na GPU lub TPU, gdzie każde załadowanie wag obsługuje wiele dokumentów",
          "Większy model, żeby każde streszczenie potrzebowało mniej tokenów",
          "Uruchomienie tego na laptopach prawników, by uniknąć kosztów chmury"
        ],
        "why": "Zadania wsadowe dbają o całkowitą przepustowość i cenę, a nie o szybkość na użytkownika. Batching wykorzystuje każde załadowanie wag w wielu żądaniach, a to GPU i TPU robią tanio."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Wdrażanie nowego modelu: shadow, canary, LLMOps",
    "summary": "Przetestuj tańszy model na prawdziwym ruchu, tak by żaden klient go nie zobaczył, a potem bezpiecznie go wdroż.",
    "nodes": {
      "users": {
        "label": "Klienci",
        "sub": "120k czatów tygodniowo"
      },
      "router": {
        "label": "Router ruchu",
        "sub": "decyduje, kto odpowiada"
      },
      "v1": {
        "label": "Model v1",
        "sub": "na żywo · 100%",
        "tag": "obecny"
      },
      "v2": {
        "label": "Model v2",
        "sub": "po fine-tuningu, 60% taniej",
        "tag": "kandydat"
      },
      "cmp": {
        "label": "Porównanie",
        "sub": "sędzia + reguły"
      },
      "bundle": {
        "label": "Paczka wydania",
        "sub": "prompt · model · indeks · narzędzia"
      }
    },
    "edges": {
      "u-r": "czat",
      "r-v1": "na żywo",
      "r-v2s": "kopia shadow",
      "r-v2": "5% na żywo",
      "b-v2": "wdrożenie"
    },
    "steps": [
      {
        "title": "Tańszy model jest gotowy. Co teraz?",
        "text": [
          "Bot supportu operatora telekomunikacyjnego obsługuje 120 000 czatów tygodniowo na modelu v1. Zespół ma v2 po fine-tuningu, który jest o 60% tańszy i ma ten sam wynik na offline'owym zbiorze eval.",
          "Zbiór offline ma 400 pytań. Prawdziwi klienci pytają o rzeczy, których nikt nie zapisał. Przestawienie przełącznika byłoby zakładem, a nie wydaniem."
        ],
        "metrics": [
          {
            "label": "Koszt v1",
            "value": "9,2k $ / tydz."
          },
          {
            "label": "Eval offline",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "czat",
          "czat"
        ]
      },
      {
        "title": "Shadow: v2 odpowiada, nikt tego nie widzi",
        "text": [
          "W <b>shadow deployment</b> router kopiuje każde prawdziwe zapytanie także do v2. Odpowiedź v1 trafia do klienta jak zwykle; odpowiedź v2 jest tylko zapisywana.",
          "Klienci nigdy nie mają styczności z v2, a mimo to v2 jest testowany na 100% prawdziwego ruchu. Jedyny koszt to dodatkowa inferencja."
        ],
        "subs": {
          "v2": "shadow · odpowiedzi zapisane"
        },
        "flows": [
          "czat",
          "kopia"
        ]
      },
      {
        "title": "Porównaj pary, znajdź lukę",
        "text": [
          "Przez dwa tygodnie 240 000 par odpowiedzi porównuje LLM-sędzia plus <b>kontrole regułowe</b> (kwoty zwrotów, nazwy planów). v2 jest tak samo dobry lub lepszy w 96% z nich.",
          "Ale przy sporach o rozliczenia w 23% przypadków podaje złe kwoty zwrotu. Zespół dodaje 800 przykładów rozliczeniowych, trenuje ponownie i znowu puszcza shadow. Ucierpiało zero klientów."
        ],
        "metrics": [
          {
            "label": "Równy lub lepszy",
            "value": "96%"
          },
          {
            "label": "Spory o rozliczenia",
            "value": "23% błędnych"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: 5% prawdziwych klientów",
        "text": [
          "Po naprawie rozliczeń v2 odpowiada już naprawdę 5% klientów. Zespół obserwuje liczby, które mają znaczenie: ocenę klientów, eskalacje do ludzi, opóźnienie, koszt.",
          "<b>Rollback</b> jest automatyczny: jeśli eskalacje wzrosną o więcej niż 2 punkty, router w ciągu minuty odsyła wszystkich z powrotem do v1."
        ],
        "subs": {
          "v2": "canary · 5% na żywo",
          "v1": "na żywo · 95%"
        },
        "metrics": [
          {
            "label": "Eskalacje",
            "value": "11,8% vs 12,1%"
          },
          {
            "label": "Auto rollback",
            "value": "+2 pkt"
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Zwiększaj udział, trzymaj stary model w gotowości",
        "text": [
          "W ciągu tygodnia udział rośnie do 25%, 50%, 100%. v1 pozostaje wdrożony jeszcze przez dwa tygodnie jako <b>rezerwa</b>, więc rollback to ustawienie routera, a nie ponowne wdrożenie."
        ],
        "subs": {
          "v2": "na żywo · 100%",
          "v1": "rezerwa · 0%"
        },
        "labels": {
          "r-v2": "100% na żywo",
          "r-v1": "rezerwa"
        },
        "metrics": [
          {
            "label": "Koszt tygodniowy",
            "value": "9,2k $ → 3,7k $"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps: wszystko jest wydaniem",
        "text": [
          "Klasyczne MLOps wersjonuje model, jego cechy i dane treningowe. <b>LLMOps</b> dokłada więcej ruchomych części: prompt, indeks retrievalu, definicje narzędzi, guardraile i evale oparte na sędziach.",
          "Zmiana którejkolwiek z nich może zmienić odpowiedzi, więc wychodzą razem jako jedna wersjonowana paczka tą samą ścieżką shadow → canary → ramp. Nawet jednolinijkowa poprawka promptu."
        ],
        "takeaway": "Testuj nowe modele najpierw w cieniu na prawdziwym ruchu; prompty i indeksy też traktuj jak wydania.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Jaka jest kluczowa cecha shadow deployment?",
        "options": [
          "Niewielka część klientów widzi nowy model",
          "Nowy model dostaje kopię prawdziwego ruchu, ale jego odpowiedzi nigdy nie są pokazywane klientom",
          "Nowy model działa tylko na offline'owym zbiorze eval",
          "Oba modele odpowiadają, a klient wybiera jedną odpowiedź"
        ],
        "why": "Shadow oznacza prawdziwe wejścia przy zerowej ekspozycji klientów. Pokazanie go niewielkiej części użytkowników to canary, kolejny etap."
      },
      {
        "q": "Która z tych kwestii należy do LLMOps, a klasyczne MLOps zwykle jej nie ma?",
        "options": [
          "Wersjonowanie wag modelu",
          "Monitorowanie opóźnień",
          "Wersjonowanie promptów i indeksu retrievalu jako części wydania",
          "Wycofanie złego wdrożenia"
        ],
        "why": "Prompty, indeksy retrievalu i definicje narzędzi zmieniają zachowanie modelu bez dotykania wag, więc LLMOps musi je wersjonować i testować jak kod."
      }
    ]
  }
});
