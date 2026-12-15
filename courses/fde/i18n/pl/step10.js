// Polski: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode i czas do pierwszego tokenu",
    "summary": "Rozbij jedną wolną odpowiedź na jej dwie fazy i zobacz, która dźwignia przyspiesza każdą z nich.",
    "nodes": {
      "rep": {
        "label": "Konsultant",
        "sub": "czeka na podpowiedź"
      },
      "app": {
        "label": "Serwis asysty",
        "sub": "buduje prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6000 tokenów: zasady + transkrypt + dok."
      },
      "prefill": {
        "label": "Prefill",
        "sub": "czyta 6000 tokenów naraz",
        "tag": "faza 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "klucze + wartości na token"
      },
      "decode": {
        "label": "Decode",
        "sub": "jeden token na krok",
        "tag": "faza 2"
      },
      "draft": {
        "label": "Model szkicowy",
        "sub": "mały, zgaduje 4 tokeny"
      }
    },
    "edges": {
      "r-a": "koniec rozmowy",
      "p-a": "6k tokenów",
      "a-p": "prompt",
      "p-kv": "zapis",
      "p-d": "1. token",
      "kv-d": "odczyt",
      "d-a": "tokeny",
      "a-r": "stream",
      "dr-d": "zgadywania"
    },
    "steps": [
      {
        "title": "„Podpowiedź pojawia się, gdy klient już się rozłączył”",
        "text": [
          "Contact center banku używa asystenta, który podpowiada konsultantowi następną odpowiedź. Każde zapytanie niesie prompt na 6000 tokenów i dostaje z powrotem około 250 tokenów. Trwa to 8,4 sekundy, więc konsultanci go ignorują.",
          "Żeby to naprawić, musisz wiedzieć, gdzie idą te 8,4 sekundy. Każda odpowiedź LLM ma dwie fazy o bardzo różnych kosztach."
        ],
        "takeaway": "„Wolno” to nie jeden problem. Znajdź, która faza jest wolna.",
        "metrics": [
          {
            "label": "Łączny czas",
            "value": "8,4 s"
          }
        ],
        "flows": [
          "start",
          "6k"
        ]
      },
      {
        "title": "Faza 1, prefill: przeczytaj cały prompt naraz",
        "text": [
          "W <b>prefillu</b> model przetwarza wszystkie 6000 tokenów wejściowych równolegle w jednym dużym przejściu. GPU jest zajęte liczeniem, więc prefill jest <em>ograniczony obliczeniami</em> (compute-bound).",
          "Kończy się pierwszym tokenem wyjściowym. Czas do tego momentu to <b>time to first token (TTFT)</b> i rośnie z długością promptu."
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
        "title": "Prefill wypełnia też KV cache",
        "text": [
          "Czytając prompt, każda warstwa liczy klucz i wartość dla każdego tokenu. Są one zapisywane w <b>KV cache</b>, żeby nigdy nie trzeba było liczyć ich ponownie.",
          "Bez cache każdy nowy token wyjściowy oznaczałby ponowne czytanie wszystkich 6000 tokenów wejściowych."
        ],
        "metrics": [
          {
            "label": "Rozmiar cache",
            "value": "≈ 0,8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Faza 2, decode: jeden token naraz",
        "text": [
          "W <b>decode</b> model produkuje jeden token na krok. Każdy krok czyta wszystkie wagi modelu i KV cache z pamięci GPU, żeby wykonać niewielką ilość obliczeń, więc decode jest <em>ograniczony przepustowością pamięci</em> (memory-bandwidth-bound).",
          "Przy 30 ms na token 250 tokenów zajmuje około 7,5 sekundy. To decode, a nie prefill, stanowi tu większość czekania."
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
          "1.",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Napraw każdą fazę właściwą dźwignią",
        "text": [
          "Decode: poproś o 3 krótkie punkty zamiast akapitu (250 → 80 tokenów) i <b>streamuj</b> tokeny, żeby konsultant zaczął czytać, gdy tylko pojawi się pierwszy.",
          "Prefill: pierwsze 4000 tokenów (zasady i przykłady) jest za każdym razem identyczne, więc <b>prompt caching</b> używa ponownie ich KV cache, a TTFT spada."
        ],
        "subs": {
          "prompt": "4000 z cache + 2000 nowych tokenów"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,35 s"
          },
          {
            "label": "Łącznie",
            "value": "≈ 3 s"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Dalej: speculative decoding i rozdzielanie faz",
        "text": [
          "<b>Speculative decoding</b>: mały model szkicowy zgaduje następne 4 tokeny, a duży model sprawdza wszystkie 4 w jednym przejściu. Gdy zgadywania są trafne, dostajesz kilka tokenów w cenie jednego kroku, z tym samym wynikiem.",
          "Na większą skalę zespoły uruchamiają prefill i decode na osobnych pulach GPU (<b>disaggregation</b>), żeby długie prompty nie blokowały dekodowania innym użytkownikom."
        ],
        "takeaway": "Długość promptu napędza TTFT; długość odpowiedzi napędza łączny czas.",
        "metrics": [
          {
            "label": "Przyspieszenie decode",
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
        "q": "TTFT jest w porządku (0,4 s), ale pełne odpowiedzi trwają 9 sekund. Która zmiana pomoże najbardziej?",
        "options": [
          "Cache'owanie większej części promptu",
          "Prośba o krótsze odpowiedzi i ich streamowanie",
          "Dodanie więcej dokumentów do promptu",
          "Większe GPU tylko do prefillu"
        ],
        "why": "Czas idzie na decode, który skaluje się z liczbą tokenów wyjściowych. Mniej tokenów, streamowanych, poprawia zarówno faktyczne, jak i odczuwalne opóźnienie."
      },
      {
        "q": "Dlaczego decode zwykle ogranicza przepustowość pamięci, a nie moc obliczeniowa?",
        "options": [
          "Każdy krok wykonuje mało obliczeń, ale musi przeczytać z pamięci wszystkie wagi i KV cache",
          "Decode używa obliczeń niskiej precyzji, które GPU wykonuje wolniej niż prefill",
          "Prompt jest czytany ponownie w każdym kroku",
          "KV cache siedzi w pamięci CPU i jest kopiowany na GPU w każdym kroku"
        ],
        "why": "Jeden token na krok oznacza znikomą ilość obliczeń na każdy przeczytany bajt, więc tempo wyznacza szybkość pamięci."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Obsługa wielu użytkowników: pamięć KV cache, paged attention i continuous batching",
    "summary": "Zobacz, dlaczego to pamięć GPU, a nie moc obliczeniowa, ogranicza liczbę użytkowników na jednym GPU i jak serwery w stylu vLLM podnoszą ten limit.",
    "nodes": {
      "queue": {
        "label": "Kolejka zapytań",
        "sub": "400 osób, czat + wyszukiwanie"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "decyduje, kto działa"
      },
      "weights": {
        "label": "Wagi modelu",
        "sub": "8B parametrów × 2 bajty = 16 GB"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 GB wolne"
      },
      "batch": {
        "label": "Aktywny batch",
        "sub": "zapytania dekodowane razem"
      },
      "out": {
        "label": "Użytkownicy",
        "sub": "streamowane tokeny"
      }
    },
    "edges": {
      "q-s": "czekają",
      "s-b": "wpuść",
      "b-kv": "odczyt / zapis"
    },
    "groups": {
      "gpu": "Jedno GPU 80 GB"
    },
    "steps": [
      {
        "title": "Jedno GPU, 400 użytkowników: gdzie jest limit?",
        "text": [
          "Producent samodzielnie hostuje otwarty model 8B na jednym GPU 80 GB dla 400 użytkowników wewnętrznych. Wagi zajmują 16 GB. Pozostałe ~60 GB decyduje o tym, ile rozmów może działać jednocześnie.",
          "Ta wolna pamięć mieści KV cache, a ten zapełnia się znacznie szybciej, niż większość ludzi się spodziewa."
        ],
        "takeaway": "Po wagach to KV cache decyduje, ilu użytkowników się zmieści.",
        "metrics": [
          {
            "label": "Wagi",
            "value": "16 GB"
          },
          {
            "label": "Wolne na KV",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "Każdy token w obiegu kosztuje pamięć",
        "text": [
          "W tym modelu każdy token trzyma około 128 KB kluczy i wartości (32 warstwy × 8 głów KV × 128 wymiarów × 2 × 2 bajty). Rozmowa na 4000 tokenów zajmuje 0,5 GB, dopóki trwa.",
          "Liczba jednoczesnych użytkowników to więc mniej więcej wolna pamięć podzielona przez <b>tokeny w obiegu</b>. Długie prompty bezpośrednio zmniejszają liczbę użytkowników, którzy się zmieszczą."
        ],
        "subs": {
          "kv": "128 KB na token"
        },
        "metrics": [
          {
            "label": "Czat 4k tokenów",
            "value": "0,5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Naiwna alokacja marnuje większość",
        "text": [
          "Prosty serwer z góry rezerwuje dla każdego zapytania blok na <b>maksymalną długość</b> (8192 tokeny = 1 GB). To daje 60 slotów.",
          "Ale przeciętne zapytanie używa tylko 1500 tokenów, więc około 80% zarezerwowanej pamięci stoi puste, podczas gdy nowi użytkownicy czekają w kolejce."
        ],
        "subs": {
          "kv": "60 slotów, ~80% zarezerw. i pustych",
          "queue": "140 czeka"
        },
        "metrics": [
          {
            "label": "Jednocześnie",
            "value": "60"
          },
          {
            "label": "Zmarnowana pamięć",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged attention: alokuj małymi stronami",
        "text": [
          "<b>Paged attention</b> dzieli KV cache na małe bloki (po 16 tokenów) wydawane w miarę, jak zapytanie rośnie, jak strony pamięci wirtualnej w systemie operacyjnym. Bloki nie muszą leżeć obok siebie.",
          "Marnotrawstwo spada do kilku procent, a te same 60 GB mieści teraz około 300 przeciętnych rozmów."
        ],
        "subs": {
          "kv": "strony po 16 tokenów, ~300 czatów",
          "queue": "0 czeka"
        },
        "metrics": [
          {
            "label": "Jednocześnie",
            "value": "~300"
          },
          {
            "label": "Zmarnowana pamięć",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static batching: wszyscy czekają na najwolniejszego",
        "text": [
          "GPU są wydajne, gdy dekodują wiele zapytań w jednym batchu. <b>Statyczny batch</b> 32 zapytań startuje razem i kończy razem.",
          "Jeśli jedno zapytanie pisze 900 tokenów, a większość 40, zakończone sloty stoją bezczynnie, aż skończy się to długie, a nowe zapytania nie mogą dołączyć."
        ],
        "subs": {
          "batch": "29 z 32 slotów czeka na 1"
        },
        "metrics": [
          {
            "label": "Przepustowość",
            "value": "1100 tok/s"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching: dołączaj i wychodź w każdym kroku",
        "text": [
          "Przy <b>continuous batching</b> scheduler sprawdza po każdym kroku dekodowania: zakończone zapytania wychodzą, czekające od razu dołączają. Batch pozostaje pełny.",
          "Serwery takie jak vLLM domyślnie łączą to z paged attention. Na tym samym GPU przepustowość wzrosła z 1100 do około 3900 tokenów na sekundę."
        ],
        "takeaway": "Paged attention mieści więcej użytkowników; continuous batching zajmuje nimi GPU.",
        "subs": {
          "batch": "sloty uzupełniane co krok"
        },
        "metrics": [
          {
            "label": "Przepustowość",
            "value": "3900 tok/s"
          },
          {
            "label": "Mediana czekania",
            "value": "< 0,3 s"
          }
        ],
        "flows": [
          "req",
          "dołącz",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Użytkownicy zgłaszają długie kolejki do samodzielnie hostowanego modelu, ale moc obliczeniowa GPU jest wykorzystana tylko w 30%. Jaki jest najbardziej prawdopodobny limit?",
        "options": [
          "Wagi modelu, które zajmują większość z 80 GB",
          "Pamięć KV cache, marnowana przez rezerwowanie maksymalnej długości na zapytanie",
          "Przepustowość sieci między użytkownikami a serwerem GPU",
          "Tokenizer, który działa na CPU przed każdym zapytaniem"
        ],
        "why": "Gdy pamięć jest rezerwowana na zapytanie na maksymalną długość, GPU kończy się miejsce na użytkowników na długo przed tym, jak skończy się moc obliczeniowa."
      },
      {
        "q": "Co zmienia continuous batching?",
        "options": [
          "Każdy token liczy się szybciej",
          "Zapytania mogą dołączać do batcha lub z niego wychodzić po każdym kroku dekodowania",
          "Kompresuje wagi modelu",
          "Cache'uje odpowiedzi na powtarzające się pytania"
        ],
        "why": "Sloty zwolnione przez zakończone zapytania są natychmiast uzupełniane, więc GPU nigdy nie czeka na najwolniejsze zapytanie w stałym batchu."
      }
    ]
  },
  "inference-optimization-tricks": {
    "title": "Cztery dźwignie szybszej i tańszej inferencji",
    "summary": "Model biura podróży na własnych GPU jest wolny i drogi; pociągnij cztery dźwignie po kolei i zobacz, którą wskazówkę przesuwa każda z nich.",
    "nodes": {
      "app": {
        "label": "Aplikacja supportu",
        "sub": "8k wejścia, 300 wyjścia"
      },
      "model": {
        "label": "Model 70B",
        "sub": "16-bit na 2 GPU"
      },
      "lat": {
        "label": "Opóźnienie",
        "sub": "TTFT 1,5 s, razem 10,5 s"
      },
      "cost": {
        "label": "Koszt",
        "sub": "2 GPU ≈ 3600 $/mies."
      },
      "quant": {
        "label": "Kwantyzacja",
        "sub": "16 → 4 bity",
        "tag": "dźwignia 1"
      },
      "spec": {
        "label": "Model szkicowy",
        "sub": "speculative decoding",
        "tag": "dźwignia 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "kafelki w pamięci na chipie",
        "tag": "dźwignia 3"
      },
      "prefix": {
        "label": "Cache prefiksu",
        "sub": "prompt 3000 tokenów ponownie",
        "tag": "dźwignia 4"
      }
    },
    "edges": {
      "a-m": "żądanie",
      "m-l": "szybkość",
      "m-c": "rachunek",
      "q-m": "wagi 4-bit",
      "s-m": "zgadywania",
      "f-m": "attention w kafelkach",
      "p-m": "ponowny KV"
    },
    "steps": [
      {
        "title": "„Za wolno i za drogo”",
        "text": [
          "Biuro podróży uruchamia otwarty model 70B na dwóch własnych GPU. Każde żądanie wysyła prompt na 8000 tokenów i dostaje odpowiedź na 300 tokenów. Konsultanci czekają 10,5 sekundy; finanse widzą 3600 $ miesięcznie.",
          "Masz cztery <b>dźwignie</b> i każda przesuwa inną wskazówkę. Najpierw zapytaj, która liczba boli."
        ],
        "takeaway": "Nazwij liczbę, która boli: pierwszy token, całkowity czas czy koszt.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 s"
          },
          {
            "label": "Razem",
            "value": "10,5 s"
          },
          {
            "label": "Koszt",
            "value": "3600 $/mies."
          }
        ],
        "flows": [
          "żądanie",
          "10,5 s",
          "$"
        ]
      },
      {
        "title": "Dźwignia 1: kwantyzacja zmniejsza rachunek",
        "text": [
          "<b>Kwantyzację</b> poznałeś w kroku 0: wagi 16-bitowe stają się 4-bitowe, więc 140 GB kurczy się do około 40 GB i model mieści się na jednym GPU. Rachunek spada o połowę.",
          "Decode też przyspiesza (30 → 20 ms na token), bo każdy token czyta mniej bajtów. Puść ewaluacje ponownie: jakość nieco spada."
        ],
        "subs": {
          "model": "4-bit na 1 GPU",
          "cost": "1 GPU ≈ 1800 $/mies.",
          "lat": "TTFT 1,5 s, razem 7,5 s"
        },
        "metrics": [
          {
            "label": "Wagi",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Razem",
            "value": "7,5 s"
          },
          {
            "label": "Koszt",
            "value": "1800 $/mies."
          }
        ],
        "flows": [
          "4-bit",
          "$"
        ]
      },
      {
        "title": "Dźwignia 2: mały model zgaduje, duży sprawdza",
        "text": [
          "W <b>speculative decoding</b> mały model szkicowy zgaduje kolejne 4 tokeny. Model 70B sprawdza wszystkie 4 w jednym przejściu i zostawia poprawny początek, sam poprawiając pierwszy błąd.",
          "Tu trafiają mniej więcej 3 z 4 zgadnięć, więc decode działa ≈ 2× szybciej. Tekst jest identyczny z tym, co duży model napisałby sam."
        ],
        "subs": {
          "lat": "TTFT 1,5 s, razem 4,5 s"
        },
        "metrics": [
          {
            "label": "Na token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Razem",
            "value": "4,5 s"
          }
        ],
        "flows": [
          "4 zgadnięcia",
          "zostaw 3 + 1"
        ],
        "callout": "„twój lot do Lizbony” ✓✓✓ ✗ → zostaw 3, popraw 1"
      },
      {
        "title": "Dźwignia 3: FlashAttention trzyma attention na chipie",
        "text": [
          "Attention porównuje każdy token promptu z każdym innym: 8000 tokenów to 64 miliony wyników na głowicę. Zwykły kod zapisuje je wszystkie do pamięci GPU i czyta z powrotem.",
          "<b>FlashAttention</b> liczy je w małych kafelkach w szybkiej pamięci na chipie i nigdy nie zapisuje całej tabeli. Ta sama matematyka, dużo mniej ruchu w pamięci, więc prefill przyspiesza."
        ],
        "subs": {
          "lat": "TTFT 1,0 s, razem 4,0 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 → 1,0 s"
          },
          {
            "label": "Razem",
            "value": "4,0 s"
          }
        ],
        "flows": [
          "kafelek",
          "1,0 s"
        ]
      },
      {
        "title": "Dźwignia 4: nie czytaj wspólnego promptu od nowa",
        "text": [
          "Pierwsze 3000 tokenów każdego promptu to te same zasady rezerwacji. Z <b>prefix caching</b> serwer trzyma ich KV cache po pierwszym żądaniu, a kolejne żądania przetwarzają tylko 5000 nowych tokenów.",
          "Na twoim własnym serwerze jedna kopia w cache obsługuje każdego konsultanta przez cały dzień."
        ],
        "takeaway": "Ten sam prefiks w każdym żądaniu? Zcache'uj go raz.",
        "subs": {
          "lat": "TTFT 0,6 s, razem 3,6 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,6 s"
          },
          {
            "label": "Razem",
            "value": "3,6 s"
          }
        ],
        "flows": [
          "żądanie",
          "KV 3k"
        ]
      },
      {
        "title": "Która dźwignia na którą skargę",
        "text": [
          "„Rachunek jest za wysoki” albo „nie mieści się”: kwantyzacja. „Odpowiedzi piszą się powoli”: speculative decoding. „Długie dokumenty są wolne”: FlashAttention. „Pierwsze słowo trwa wieki” przy wspólnym prompcie: prefix caching.",
          "Silniki takie jak vLLM oferują wszystkie cztery. Twoje zadanie: <b>najpierw zmierz</b>, potem pociągnij właściwą."
        ],
        "takeaway": "Zmierz TTFT, całkowity czas i koszt, potem pociągnij dźwignię, która przesuwa bolącą liczbę.",
        "metrics": [
          {
            "label": "Razem",
            "value": "10,5 → 3,6 s"
          },
          {
            "label": "TTFT",
            "value": "1,5 → 0,6 s"
          },
          {
            "label": "Koszt",
            "value": "3600 → 1800 $/mies."
          }
        ],
        "flows": [
          "4-bit",
          "4 zgadnięcia",
          "kafelek",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model kancelarii na własnych GPU pokazuje pierwsze słowo w 0,3 s, ale streszczenia umów na 600 tokenów kończą się po 15 s. Budżet na GPU jest w porządku. Która dźwignia najpierw?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "Większe batche na GPU"
        ],
        "why": "Czas idzie na decode, jeden token na przejście. Speculative decoding daje kilka tokenów na przejście dużego modelu, z tym samym wynikiem."
      },
      {
        "q": "50 wewnętrznych botów banku zaczyna od tego samego promptu compliance na 5000 tokenów, a pierwszy token trwa 2 s. Co pomoże najbardziej?",
        "options": [
          "Prefix caching",
          "Kwantyzacja do 4 bitów",
          "Speculative decoding",
          "Prośba o krótsze odpowiedzi"
        ],
        "why": "Wolny pierwszy token plus identyczny długi prefiks to powtarzana praca prefillu. Cache KV prefiksu pomija ją przy każdym żądaniu."
      }
    ]
  },
  "inference-engines": {
    "title": "Wybierz silnik inferencji według miejsca, gdzie działa",
    "summary": "Firma energetyczna serwuje jeden model 8B na trzy sposoby: llama.cpp na laptopie offline, SGLang dla agentów ze wspólnym promptem, TensorRT-LLM na ruch w noc burzy.",
    "nodes": {
      "rule": {
        "label": "Najpierw zapytaj",
        "sub": "Sprzęt? Ruch? Umiejętności zespołu?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "po fine-tuningu · 16 GB w 16-bit"
      },
      "build": {
        "label": "Budowa silnika",
        "sub": "łączy kernele, FP8",
        "tag": "kompilacja"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "4-bit GGUF · 4,9 GB",
        "tag": "silnik"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "cache prefiksu RadixAttention",
        "tag": "silnik"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "zbudowany pod H100 · FP8",
        "tag": "silnik"
      },
      "tech": {
        "label": "Technik w terenie",
        "sub": "laptop, bez internetu",
        "tag": "offline"
      },
      "agents": {
        "label": "Platforma agentów",
        "sub": "40 agentów, ten sam prompt 3k",
        "tag": "wewnętrzne"
      },
      "pub": {
        "label": "Czat o awariach",
        "sub": "szczyty w burzę: 2000 osób",
        "tag": "publiczne"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "wielu agentów",
      "d-pub": "szczyty",
      "m-l": "GGUF, 4,9 GB",
      "m-s": "wagi",
      "b-t": "silnik"
    },
    "steps": [
      {
        "title": "Jeden model, trzy miejsca uruchomienia",
        "text": [
          "Firma energetyczna zrobiła fine-tuning modelu 8B na swoich instrukcjach napraw. Chce go w trzech miejscach: na laptopach techników w podstacjach bez zasięgu, dla 40 wewnętrznych agentów i w publicznym czacie o awariach, który eksploduje podczas burz.",
          "<b>Silnik inferencji</b> to oprogramowanie, które ładuje wagi i serwuje tokeny. Żaden pojedynczy silnik nie pasuje do wszystkich trzech."
        ],
        "takeaway": "Te same wagi, różne silniki: wybieraj według miejsca, gdzie działa.",
        "metrics": [
          {
            "label": "Model",
            "value": "8B · 16 GB"
          },
          {
            "label": "Wdrożenia",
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
        "title": "Laptop bez internetu: llama.cpp",
        "text": [
          "W podstacji nie ma chmury. llama.cpp działa na CPU laptopa albo Apple silicon z jednego pliku <b>GGUF</b>: wag skwantyzowanych do 4 bitów, z 16 GB do około 4,9 GB.",
          "Jeden technik dostaje około 25 tokenów na sekundę, całkowicie offline. Idealne dla jednego użytkownika, nie zbudowane dla setek."
        ],
        "subs": {
          "tech": "≈ 25 tok/s · 1 osoba"
        },
        "metrics": [
          {
            "label": "Szybkość",
            "value": "≈ 25 tok/s"
          },
          {
            "label": "Użytkownicy",
            "value": "1"
          },
          {
            "label": "Sieć",
            "value": "niepotrzebna"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "„Tu nie ma zasięgu, a on dalej odpowiada.”"
      },
      {
        "title": "40 agentów, jeden wspólny prompt: SGLang",
        "text": [
          "Każde wywołanie agenta zaczyna się od tych samych 3000 tokenów zasad i schematów narzędzi plus około 200 nowych. <b>RadixAttention</b> w SGLang trzyma prefiksy w drzewie KV cache, więc każde wywołanie używa wspólnych 3000 ponownie i robi prefill tylko swoich 200.",
          "Jego szybki constrained decoding pilnuje też, by JSON agentów był poprawny."
        ],
        "takeaway": "Wiele wywołań ze wspólnym prefiksem? Użyj silnika, który go ponownie wykorzystuje.",
        "subs": {
          "agents": "≈ 4000 tok/s · 40 agentów"
        },
        "metrics": [
          {
            "label": "Prefill na wywołanie",
            "value": "3200 → 200 tok"
          },
          {
            "label": "Przepustowość",
            "value": "≈ 4000 tok/s"
          }
        ],
        "flows": [
          "żądanie",
          "JSON"
        ],
        "callout": "3000 z 3200 tokenów już w cache"
      },
      {
        "title": "Noc burzy: skompiluj z TensorRT-LLM",
        "text": [
          "Gdy uderza burza, publiczny czat skacze do 2000 użytkowników na stałej flocie 4 GPU H100. TensorRT-LLM, kompilator NVIDII, robi <b>budowę silnika</b> pod dokładnie ten GPU.",
          "Łączy wiele małych operacji GPU w mniej kerneli i zapisuje wagi w FP8, zmniejszając je o połowę, do około 8 GB."
        ],
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × H100"
          },
          {
            "label": "Wagi",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "wagi",
          "silnik H100"
        ]
      },
      {
        "title": "Najwyższa przepustowość, więcej pracy dla ops",
        "text": [
          "Skompilowany silnik strumieniuje około 24 000 tokenów na sekundę do 2000 użytkowników, mniej więcej 30% więcej niż domyślna konfiguracja na tych samych kartach.",
          "Cena: nowy fine-tuning, nowy typ GPU czy aktualizacja silnika oznaczają <b>przebudowę</b> i ponowne testy. Powiedz klientowi, że potrzebuje zespołu, który swobodnie czuje się z narzędziami NVIDII."
        ],
        "subs": {
          "pub": "≈ 24 000 tok/s · 2000 osób"
        },
        "metrics": [
          {
            "label": "Przepustowość",
            "value": "≈ 24 000 tok/s"
          },
          {
            "label": "Wysiłek ops",
            "value": "wysoki"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Nowe wagi lub nowy GPU = przebudowa"
      },
      {
        "title": "Wybieraj według sprzętu, ruchu i zespołu",
        "text": [
          "Ten sam model 8B, trzy silniki. Zanim jakiś wskażesz, zapytaj klienta o <b>sprzęt, ruch i zespół</b>: na czym to działa, ilu użytkowników i ile wspólnego promptu, i kto będzie to obsługiwał.",
          "Jeśli nic nie wskazuje na coś szczególnego, vLLM to częsty domyślny wybór. Potem zrób benchmark na ich własnych promptach."
        ],
        "takeaway": "Wybierz silnik według sprzętu, ruchu i zespołu, który będzie go prowadził.",
        "metrics": [
          {
            "label": "Laptop",
            "value": "25 tok/s · 1"
          },
          {
            "label": "Agenci",
            "value": "4k tok/s · 40"
          },
          {
            "label": "Publiczny",
            "value": "24k tok/s · 2000"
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
        "q": "Firma górnicza chce swój model 8B na wytrzymałych laptopach głęboko w kopalni bez sieci, jeden inspektor na laptop. Który silnik pasuje?",
        "options": [
          "TensorRT-LLM na flocie H100",
          "SGLang, dla ponownego użycia prefiksu",
          "llama.cpp z plikiem GGUF 4-bit",
          "Dowolny silnik, byle strumieniował"
        ],
        "why": "Offline, jeden użytkownik, skromny sprzęt: llama.cpp uruchamia skwantyzowany model GGUF lokalnie na CPU lub Apple silicon. Silniki serwerowe zakładają serwer z GPU i wielu użytkowników."
      },
      {
        "q": "Kancelaria uruchamia 200 agentów przeglądu, którzy zaczynają od tych samych instrukcji na 5000 tokenów, na wynajmowanych GPU, których typ zmienia się co kilka miesięcy. Najlepszy pierwszy wybór?",
        "options": [
          "SGLang, żeby wspólny prefiks 5000 tokenów był używany ponownie",
          "TensorRT-LLM, dla najwyższej przepustowości",
          "llama.cpp na laptopie każdego prawnika"
        ],
        "why": "Wspólny prefiks to duża wygrana, a SGLang wykorzystuje go ponownie bez budowy pod każdy GPU. Częste zmiany typu GPU oznaczałyby częste przebudowy TensorRT-LLM."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API czy własny hosting? Kwantyzacja i koszt na zapytanie",
    "summary": "Policz koszt jednego zapytania, a potem zdecyduj, kiedy kwantyzacja i samodzielne uruchamianie otwartego modelu się opłaca.",
    "nodes": {
      "app": {
        "label": "Aplikacja szkód",
        "sub": "2 mln zapytań / mies."
      },
      "api": {
        "label": "Hostowane API",
        "sub": "3 $ wej. / 15 $ wyj. za 1M tokenów"
      },
      "vllm": {
        "label": "Serwer vLLM",
        "sub": "otwarty model 70B, twoje GPU"
      },
      "weights": {
        "label": "Wagi modelu",
        "sub": "70B × 16 bitów = 140 GB"
      },
      "evals": {
        "label": "Zbiór eval",
        "sub": "punkt odniesienia 86,0%"
      },
      "laptop": {
        "label": "Ollama na laptopie",
        "sub": "GGUF przez llama.cpp"
      }
    },
    "edges": {
      "a-api": "3000 wej. + 300 wyj.",
      "a-v": "to samo zapytanie",
      "v-w": "ładuje",
      "w-e": "sprawdź jakość",
      "a-l": "dema, dev"
    },
    "steps": [
      {
        "title": "Najpierw wyceń jedno zapytanie",
        "text": [
          "Aplikacja do obsługi szkód ubezpieczyciela wysyła 2 miliony zapytań miesięcznie, każde po około 3000 tokenów wejściowych i 300 wyjściowych. Przy 3 $ za milion tokenów wejściowych i 15 $ za milion wyjściowych:",
          "3000 × 3 $/1M + 300 × 15 $/1M = 0,009 $ + 0,0045 $ = <b>0,0135 $ na zapytanie</b>, czyli około 27 000 $ miesięcznie. Ta jedna liczba napędza każdą późniejszą decyzję."
        ],
        "takeaway": "Koszt na zapytanie × wolumen to liczba, o którą zapyta dział finansów klienta.",
        "metrics": [
          {
            "label": "Na zapytanie",
            "value": "0,0135 $"
          },
          {
            "label": "Na miesiąc",
            "value": "27 000 $"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Najtańsza dźwignia: wysyłaj mniej tokenów",
        "text": [
          "Dwie trzecie kosztu to wejście. <b>Usunięcie zduplikowanego tekstu polis</b> skraca prompt z 3000 do 1800 tokenów, a prompt caching rozlicza stały prefiks 1200 tokenów ze zniżką.",
          "Zanim w ogóle zaczniesz mówić o GPU, rachunek spada o około 40% bez zmiany jakości na zbiorze eval."
        ],
        "labels": {
          "a-api": "1800 wej. (1200 z cache) + 300 wyj."
        },
        "metrics": [
          {
            "label": "Na zapytanie",
            "value": "≈ 0,008 $"
          },
          {
            "label": "Na miesiąc",
            "value": "≈ 16 000 $"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Własny hosting: model musi się zmieścić",
        "text": [
          "Niektóre szkody zawierają dokumentację medyczną, która musi zostać w centrum danych ubezpieczyciela, więc rozważasz uruchomienie otwartego modelu 70B na vLLM.",
          "Przy 16 bitach na wagę 70B parametrów potrzebuje 140 GB samego ładowania, jeszcze przed jakimkolwiek KV cache. To dwa GPU po 80 GB na jedną kopię modelu."
        ],
        "flows": [
          "req",
          "ładuj"
        ],
        "callout": "140 GB > jedno GPU 80 GB"
      },
      {
        "title": "Kwantyzacja: mniej bitów na wagę",
        "text": [
          "<b>Kwantyzacja</b> zapisuje każdą wagę na 4 bitach zamiast 16, ze współczynnikiem skali na małą grupę wag. Model kurczy się do około 40 GB, mieści na jednym GPU z miejscem na KV cache, a decode przyspiesza.",
          "Uruchom ponownie zbiór eval: wynik spada z 86,0% do 84,9%, a klient to akceptuje."
        ],
        "subs": {
          "weights": "4-bit: ≈ 40 GB",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          {
            "label": "Rozmiar",
            "value": "140 → 40 GB"
          },
          {
            "label": "Jakość",
            "value": "−1,1 pkt"
          }
        ],
        "flows": [
          "uruchom"
        ]
      },
      {
        "title": "Porównaj pełny koszt miesięczny",
        "text": [
          "Dwa GPU (po jednym modelu, dla redundancji i szczytów) za około 2,50 $ za godzinę to mniej więcej 3600 $ miesięcznie, plus część etatu inżyniera do ich utrzymania.",
          "Przy tym stałym wolumenie własny hosting wygrywa i trzyma dane na miejscu. Przy 50 000 zapytań miesięcznie API kosztowałoby około 400 $, a GPU głównie stałyby bezczynnie. <b>Decydują wolumen i zasady dotyczące danych</b>, nie gust."
        ],
        "subs": {
          "vllm": "2 GPU, ≈ 3600 $ / mies."
        },
        "metrics": [
          {
            "label": "API (przycięte)",
            "value": "≈ 16 000 $/mies."
          },
          {
            "label": "Własny hosting",
            "value": "≈ 3600 $/mies. + ops"
          }
        ]
      },
      {
        "title": "Dobierz silnik do zadania",
        "text": [
          "Dla wielu jednoczesnych użytkowników użyj jednego z silników nastawionych na przepustowość z poprzedniej lekcji, np. vLLM.",
          "Na demo z laptopa na spotkaniu u klienta bez internetu <b>Ollama</b> uruchamia skwantyzowany plik GGUF przez llama.cpp na CPU lub małym GPU. Świetne dla jednej osoby, nie dla 2 milionów zapytań."
        ],
        "takeaway": "Najpierw przytnij tokeny; hostuj sam, gdy uzasadnia to wolumen lub zasady dotyczące danych; zawsze sprawdzaj ponownie jakość.",
        "flows": [
          "prod",
          "demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zapytanie ma 1000 tokenów wejściowych i 600 wyjściowych, wycenionych na 3 $ i 15 $ za milion. Ile kosztuje?",
        "options": [
          "0,0030 $",
          "0,0120 $",
          "0,0168 $",
          "0,0090 $"
        ],
        "why": "1000 × 3 $/1M = 0,003 $ i 600 × 15 $/1M = 0,009 $, więc 0,012 $. Tokeny wyjściowe są często droższą częścią."
      },
      {
        "q": "Kwantyzujesz model z 16 bitów do 4 bitów. Co musisz zrobić przed wdrożeniem?",
        "options": [
          "Nic, bo 4 bity utrzymują jakość w granicach szumu",
          "Uruchomić ponownie zbiór eval i potwierdzić, że spadek jakości jest akceptowalny",
          "Dostroić go w 4 bitach, żeby odzyskać utraconą jakość",
          "Sprawdzić, czy mieści się na jednym GPU, bo rozmiar to jedyne ryzyko"
        ],
        "why": "Kwantyzacja zwykle kosztuje trochę jakości, czasem więcej przy konkretnych zadaniach. Tylko twój zbiór eval powie, czy to akceptowalne."
      }
    ]
  }
});
