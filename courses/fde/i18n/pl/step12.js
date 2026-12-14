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
          "Routing według zadania to często największa oszczędność kosztów w całym systemie."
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
          "Po 5 błędach w ciągu minuty circuit breaker przestaje wysyłać ruch do A na 60 sekund, a potem testuje go ponownie."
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
          "Teraz każda aplikacja ma własny limit (300 na minutę dla zadania wsadowego) i budżet miesięczny. Nadmiarowe zapytania wsadowe czekają w kolejce; ruch czatu nigdy nie jest głodzony."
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
          "Skoro każde wywołanie przez niego przechodzi, gateway może logować aplikację, model, tokeny, opóźnienie i koszt w jednym miejscu, z zamaskowanymi danymi klientów. Finanse dostają rachunek per zespół; bezpieczeństwo dostaje ślad audytowy.",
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
          "Nie ma rate limitów",
          "Umożliwia cache'owanie"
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
          "Sieć szpitali chce AI, które zamienia transkrypt każdej wizyty w notatkę kliniczną. 3000 lekarzy, 40 000 notatek dziennie, większość między 9 a 11 rano. Dane to informacje o zdrowiu pacjentów.",
          "Architekci pytają FDE: czy to ma działać w chmurze, na naszym sprzęcie czy na laptopach lekarzy?"
        ],
        "metrics": [
          {
            "label": "Notatki / dzień",
            "value": "40 000"
          },
          {
            "label": "Szczyt",
            "value": "≈ 8 / s"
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
          "Najlepsza jakość modelu, zero sprzętu, skaluje się do każdego szczytu, działa w tydzień. Dostawca uruchamia go na GPU (ogólna matematyka równoległa), TPU (macierzowe chipy Google) lub LPU (chipy zbudowane do bardzo szybkiego generowania tokenów).",
          "Koszt: dane pacjentów opuszczają budynek, co wymaga podpisanej umowy o danych i zatwierdzonego regionu, a płacisz za tokeny bez końca."
        ],
        "metrics": [
          {
            "label": "Jakość",
            "value": "najlepsza"
          },
          {
            "label": "Koszt",
            "value": "≈ 6k $ / mies."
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
          "Otwarty model 70B, skwantyzowany, na czterech GPU w data center szpitala. Dane pacjentów nigdy nie wychodzą, a koszt to głównie stały sprzęt.",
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
          "Nowe laptopy mają NPU, energooszczędny chip do sieci neuronowych. Model 3B może tam działać: działa offline, w pełni prywatnie, bez kosztu za notatkę.",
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
          "Jeśli hostują sami, to serwer modelu zamienia GPU w przepustowość. Ładuje wagi do pamięci GPU raz, a potem używa <b>continuous batching</b>: nowe zapytania dołączają do batcha w każdym kroku, więc GPU robi wiele notatek naraz.",
          "Trzyma stan attention każdego zapytania w <b>KV cache</b>, żeby wcześniejsze tokeny nie były liczone ponownie, i streamuje tokeny z powrotem. Pod spodem kernele CUDA wykonują faktyczne obliczenia macierzowe na tysiącach rdzeni GPU."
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
          "Trafność każdej odpowiedzi",
          "Wykorzystanie GPU i łączną przepustowość, przez przetwarzanie wielu zapytań naraz",
          "Prywatność danych",
          "Rozmiar okna kontekstu"
        ],
        "why": "Batching zajmuje GPU wieloma zapytaniami naraz zamiast jednym po drugim, co mnoży przepustowość na tym samym sprzęcie."
      },
      {
        "q": "Który powód najmocniej przemawia za wdrożeniem na urządzeniu?",
        "options": [
          "Daje najlepszą jakość odpowiedzi",
          "Musi działać offline i trzymać dane na urządzeniu, a mały model jest wystarczająco dobry",
          "Najłatwiej go aktualizować",
          "Klient ma duży klaster GPU"
        ],
        "why": "Urządzenie wygrywa prywatnością, pracą offline i zerowym kosztem za wywołanie, a przegrywa rozmiarem modelu i zarządzaniem flotą."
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
          "Przez dwa tygodnie 180 000 par odpowiedzi porównuje LLM-sędzia plus kontrole regułowe (kwoty zwrotów, nazwy planów). v2 jest tak samo dobry lub lepszy w 96% z nich.",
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
          "Rollback jest automatyczny: jeśli eskalacje wzrosną o więcej niż 2 punkty, router w ciągu minuty odsyła wszystkich z powrotem do v1."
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
          "W ciągu tygodnia udział rośnie do 25%, 50%, 100%. v1 pozostaje wdrożony jeszcze przez dwa tygodnie jako rezerwa, więc rollback to ustawienie routera, a nie ponowne wdrożenie."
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
          "Klasyczne MLOps wersjonuje model, jego cechy i dane treningowe. LLMOps dokłada więcej ruchomych części: prompt, indeks retrievalu, definicje narzędzi, guardraile i evale oparte na sędziach.",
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
