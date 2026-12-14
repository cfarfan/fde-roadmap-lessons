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
          "Przy 33 ms na token 250 tokenów zajmuje około 7,5 sekundy. To decode, a nie prefill, stanowi tu większość czekania."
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
          "Decode działa na CPU",
          "Prompt jest czytany ponownie w każdym kroku",
          "Tokeny są przechowywane na dysku"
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
          "W tym modelu każdy token trzyma około 128 KB kluczy i wartości (32 warstwy × 8 głów × 128 wymiarów × 2 × 2 bajty). Rozmowa na 4000 tokenów zajmuje 0,5 GB, dopóki trwa.",
          "Liczba jednoczesnych użytkowników to więc mniej więcej wolna pamięć podzielona przez tokeny w obiegu. Długie prompty bezpośrednio zmniejszają liczbę użytkowników, którzy się zmieszczą."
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
          "Prosty serwer z góry rezerwuje dla każdego zapytania blok na maksymalną długość (8192 tokeny = 1 GB). To daje 60 slotów.",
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
          "GPU są wydajne, gdy dekodują wiele zapytań w jednym batchu. Statyczny batch 32 zapytań startuje razem i kończy razem.",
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
          "Model jest za mały",
          "Pamięć KV cache, marnowana przez rezerwowanie maksymalnej długości na zapytanie",
          "Karta sieciowa",
          "Tokenizer"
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
          "Dwie trzecie kosztu to wejście. Usunięcie zduplikowanego tekstu polis skraca prompt z 3000 do 1800 tokenów, a prompt caching rozlicza stały prefiks 1200 tokenów ze zniżką.",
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
          "<b>Kwantyzacja</b> zapisuje każdą wagę na 4 bitach zamiast 16, ze współczynnikiem skali na małą grupę wag. Model kurczy się do około 38 GB i mieści na jednym GPU z miejscem na KV cache. Decode też przyspiesza, bo na token czyta się mniej bajtów.",
          "Nie jest za darmo: uruchom ponownie zbiór eval. Tutaj wynik spada z 86,0% do 84,9%, co klient akceptuje dla tego obciążenia."
        ],
        "subs": {
          "weights": "4-bit: ≈ 38 GB",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          {
            "label": "Rozmiar",
            "value": "140 → 38 GB"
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
          "Przy tym stałym wolumenie własny hosting wygrywa i trzyma dane na miejscu. Przy 50 000 zapytań miesięcznie API kosztowałoby około 400 $, a GPU głównie stałyby bezczynnie. Decydują wolumen i zasady dotyczące danych, nie gust."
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
          "Dla wielu jednoczesnych użytkowników użyj silnika serwującego zbudowanego pod przepustowość: vLLM, SGLang lub TensorRT-LLM, z paged attention i continuous batching.",
          "Na demo z laptopa na spotkaniu u klienta bez internetu Ollama uruchamia skwantyzowany plik GGUF przez llama.cpp na CPU lub małym GPU. Świetne dla jednej osoby, nie dla 2 milionów zapytań."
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
        "q": "Zapytanie ma 2000 tokenów wejściowych i 500 wyjściowych, wycenionych na 3 $ i 15 $ za milion. Ile kosztuje?",
        "options": [
          "0,0060 $",
          "0,0135 $",
          "0,0315 $",
          "0,0075 $"
        ],
        "why": "2000 × 3 $/1M = 0,006 $ i 500 × 15 $/1M = 0,0075 $, więc 0,0135 $. Tokeny wyjściowe są często droższą częścią."
      },
      {
        "q": "Kwantyzujesz model z 16 bitów do 4 bitów. Co musisz zrobić przed wdrożeniem?",
        "options": [
          "Nic, jakość jest identyczna",
          "Uruchomić ponownie zbiór eval i potwierdzić, że spadek jakości jest akceptowalny",
          "Wytrenować go od zera",
          "Podwoić okno kontekstu"
        ],
        "why": "Kwantyzacja zwykle kosztuje trochę jakości, czasem więcej przy konkretnych zadaniach. Tylko twój zbiór eval powie, czy to akceptowalne."
      }
    ]
  }
});
