// Polski: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Jak powstaje odpowiedź RAG",
    "summary": "Prześledź jedno pytanie z supportu przez indeksowanie, retrieval i odpowiedź opartą na źródłach.",
    "nodes": {
      "docs": {
        "label": "Centrum pomocy + zgłoszenia",
        "sub": "12 000 stron",
        "tag": "dane klienta"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "~400 tokenów każdy"
      },
      "embed1": {
        "label": "Model embeddingów",
        "sub": "tekst → 1024 liczby"
      },
      "vdb": {
        "label": "Baza wektorowa",
        "sub": "61 000 wektorów",
        "tag": "vector db"
      },
      "user": {
        "label": "Konsultant",
        "sub": "„Czy mogę anulować po 30 dniach?”"
      },
      "app": {
        "label": "Serwis RAG",
        "sub": "twój kod"
      },
      "embed2": {
        "label": "Model embeddingów",
        "sub": "ten sam model"
      },
      "llm": {
        "label": "LLM",
        "sub": "pisze odpowiedź"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "pytanie + 4 najlepsze chunki"
      }
    },
    "edges": {
      "d-c": "podział",
      "c-e": "embedding",
      "e-v": "zapis",
      "u-a": "pytanie",
      "a-e": "embedding pytania",
      "e2-v": "najbliżsi sąsiedzi",
      "v-ctx": "top 4 chunki",
      "llm-a": "odpowiedź + źródła",
      "a-u": "odpowiedź"
    },
    "groups": {
      "idx": "Indeksowanie · z wyprzedzeniem",
      "query": "Odpowiadanie · per pytanie"
    },
    "steps": [
      {
        "title": "Wiedzę ma klient, nie model",
        "text": [
          "Ubezpieczyciel chce asystenta dla swojego zespołu supportu. Odpowiedzi są w 12 000 stron centrum pomocy i starych zgłoszeniach, na których nie trenowano żadnego publicznego modelu.",
          "RAG (retrieval-augmented generation) rozwiązuje to bez trenowania czegokolwiek: najpierw znajdź trafne fragmenty, potem przekaż je modelowi razem z pytaniem."
        ],
        "takeaway": "RAG = najpierw wyszukaj, potem odpowiedz na podstawie tego, co znalazłeś."
      },
      {
        "title": "Indeksuj raz: podziel, osadź, zapisz",
        "text": [
          "Z wyprzedzeniem chunker dzieli każdą stronę na fragmenty po kilkaset tokenów. Model embeddingów zamienia każdy fragment w wektor: listę liczb, w której podobne znaczenia lądują blisko siebie.",
          "Wektory trafiają do bazy wektorowej. To działa jako zadanie wsadowe i ponownie przy każdej zmianie dokumentów."
        ],
        "metrics": [
          {
            "label": "Strony",
            "value": "12 000"
          },
          {
            "label": "Chunki",
            "value": "61 000"
          }
        ],
        "flows": [
          "strona",
          "chunk",
          "wektor"
        ]
      },
      {
        "title": "Przychodzi pytanie",
        "text": [
          "Konsultant pyta: „Czy klient może anulować po 30 dniach?”. Zapytanie trafia do twojego serwisu RAG, kodu, który FDE zwykle pisze na miejscu u klienta."
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Osadź pytanie i szukaj po znaczeniu",
        "text": [
          "Serwis tworzy embedding pytania <b>tym samym</b> modelem embeddingów, którego użyto dla dokumentów, więc oba żyją w tej samej przestrzeni wektorowej.",
          "Baza wektorowa zwraca chunki, których wektory leżą najbliżej wektora pytania. To działa nawet przy innych sformułowaniach („anulować” vs „rozwiązać polisę”)."
        ],
        "metrics": [
          {
            "label": "Czas wyszukiwania",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "P",
          "wektor"
        ]
      },
      {
        "title": "Zbuduj prompt z najlepszych wyników",
        "text": [
          "Cztery najlepiej dopasowane chunki są wklejane do promptu obok pytania, z instrukcją: odpowiadaj tylko na podstawie tych fragmentów i cytuj je."
        ],
        "flows": [
          "4 chunki"
        ],
        "callout": "Zasady anulowania §4.2, FAQ #118, zgłoszenie 88213, warunki s. 3"
      },
      {
        "title": "LLM odpowiada na podstawie fragmentów",
        "text": [
          "Model czyta pytanie i pobrane fragmenty i pisze odpowiedź, która wskazuje swoje źródła. Nie przypomina sobie danych treningowych; czyta to, co mu dałeś."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Generowanie",
            "value": "1,8 s"
          }
        ],
        "flows": [
          "prompt",
          "odpowiedź"
        ]
      },
      {
        "title": "Odpowiedź ze źródłami i wiedza, gdzie to pęka",
        "text": [
          "Konsultant dostaje odpowiedź plus linki do §4.2 zasad, więc może ją sprawdzić. Gdy odpowiedź RAG jest błędna, zwykle to problem <em>retrievalu</em> (właściwy chunk nigdy nie wrócił), a nie modelu.",
          "Dlatego kolejne lekcje omawiają chunking, hybrid search i reranking, a krok 8 ocenia retrieval osobno."
        ],
        "takeaway": "Debuguj RAG najpierw od strony retrievalu: czy właściwy fragment dotarł do promptu?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Asystent udzielił błędnej odpowiedzi o anulowaniu. Co sprawdzasz najpierw?",
        "options": [
          "Przejście na większy LLM",
          "Czy właściwy chunk z zasadami był wśród najlepszych pobranych wyników",
          "Podniesienie temperature",
          "Fine-tuning modelu na centrum pomocy"
        ],
        "why": "Większość awarii RAG to awarie retrievalu. Jeśli fragment nigdy nie dotarł do promptu, żaden model nie odpowie na jego podstawie."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: sposób cięcia decyduje o tym, co znajdziesz",
    "summary": "Napraw asystenta bankowego, który podaje opłaty niewłaściwej karty, zmieniając sposób cięcia dokumentów.",
    "nodes": {
      "doc": {
        "label": "Regulaminy kart (PDF)",
        "sub": "38 produktów · 900 stron",
        "tag": "dane klienta"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "co 400 tokenów"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "„...Karta Platinum. 5. Opłaty i prowizje. Poniższe opłaty dotyczą...”"
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "„| Opóźniona spłata | 39 $ | Zwrot płatności | 29 $ |...”"
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "„...opłata za transakcje zagraniczne 2,5%. 6. Nagrody...”"
      },
      "q": {
        "label": "Pytanie",
        "sub": "„Opłata za zwłokę, karta Platinum?”"
      },
      "ctxw": {
        "label": "Autor kontekstu",
        "sub": "LLM, jedno wywołanie na chunk"
      }
    },
    "edges": {
      "d-c": "podział",
      "q-2": "top wynik?",
      "ch-w": "chunk + dok.",
      "w-3": "+ 1 linia"
    },
    "steps": [
      {
        "title": "Zanim zaczniesz szukać, ktoś decyduje, gdzie ciąć",
        "text": [
          "Bank detaliczny chce, by asystent w jego contact center odpowiadał na pytania o opłaty na podstawie regulaminów 38 kart i kredytów, około 900 stron PDF-ów.",
          "Nic nie jest osadzane w całości. Chunker najpierw tnie każdy dokument na kawałki, a każdy kawałek jest przeszukiwany osobno. Cięcie decyduje o tym, co wyszukiwanie może znaleźć."
        ],
        "takeaway": "Chunk to jednostka retrievalu: musi mieć sens sam w sobie.",
        "metrics": [
          {
            "label": "Strony",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Chunki o stałym rozmiarze tną przez znaczenie",
        "text": [
          "Pierwsza wersja tnie co 400 tokenów, gdziekolwiek to wypadnie. Chunk 212 zawiera tabelę opłat, ale słowa „Karta Platinum” trafiły do chunka 211.",
          "Przy pytaniu o opłatę za zwłokę na karcie Platinum wyszukiwanie zwraca chunk z „39 $” i bez nazwy produktu. Nie jest wyżej w rankingu niż tabela karty Gold, więc asystent w 1 na 4 przypadki cytuje złą."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "61%"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Tabela opłat bez nazwy produktu"
      },
      {
        "title": "Overlap pomaga zdaniom, nie strukturze",
        "text": [
          "Częsta pierwsza poprawka to overlap (zakładka): każdy chunk powtarza ostatnie 60 tokenów poprzedniego, więc zdanie przecięte na granicy gdzieś pojawia się w całości.",
          "To ratuje przecięte zdania, ale nagłówek jest 300 tokenów nad tabelą, wciąż poza zasięgiem. Overlap to tanie ubezpieczenie, nie lekarstwo."
        ],
        "subs": {
          "chunker": "400 tokenów · overlap 60"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunki",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Chunking świadomy struktury",
        "text": [
          "Zamiast tego parsuj strukturę dokumentu: dziel po nagłówkach i sekcjach i nigdy nie dziel tabeli. Każdy chunk niesie ścieżkę nagłówków, np. „Karta Platinum › 5. Opłaty › Opóźniona spłata”.",
          "Zeskanowane PDF-y wymagają najpierw OCR, żeby parser widział nagłówki i krawędzie tabel. Często to najwolniejsza część prawdziwego wdrożenia."
        ],
        "takeaway": "Tnij tam, gdzie ciął autor: sekcje, punkty list, całe tabele.",
        "subs": {
          "chunker": "po sekcjach, tabele w całości",
          "c1": "Karta Platinum › 4. Odsetki › RRSO zakupów 24,9%...",
          "c2": "Karta Platinum › 5. Opłaty › Opóźniona spłata 39 $, zwrot płatności 29 $",
          "c3": "Karta Platinum › 5. Opłaty › Transakcje zagraniczne 2,5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "trafienie"
        ]
      },
      {
        "title": "Contextual retrieval: dodaj linię kontekstu",
        "text": [
          "Niektóre chunki nadal tracą sens poza swoim miejscem: „Ta opłata nie jest pobierana w pierwszym roku” (która opłata? która karta?). Dlatego przed embeddingiem LLM czyta każdy chunk razem z całym dokumentem i pisze jedno krótkie zdanie, które go osadza w kontekście.",
          "To zdanie jest zapisywane razem z chunkiem, i w indeksie wektorowym, i w słownikowym. Kosztuje jedno tanie wywołanie LLM na chunk przy indeksowaniu, a prompt caching dokumentu utrzymuje ten koszt nisko."
        ],
        "subs": {
          "c3": "[Regulamin karty Platinum, 2026, sekcja opłat] Ta opłata nie jest pobierana w pierwszym roku."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Koszt indeksowania",
            "value": "≈ 18 $ jednorazowo"
          }
        ],
        "flows": [
          "chunk",
          "+ kontekst"
        ]
      },
      {
        "title": "Wybieraj, mierząc, a nie na oko",
        "text": [
          "Małe chunki pasują precyzyjnie, ale niosą mało kontekstu; duże niosą kontekst, ale rozmywają embedding i zapychają prompt. Częsty punkt startowy to coś między 300 a 800 tokenów.",
          "FDE rozstrzyga to danymi: 100 prawdziwych pytań z logów rozmów, każde z fragmentem, który na nie odpowiada, i recall@5 dla każdej opcji chunkingu."
        ],
        "takeaway": "Najpierw zbuduj mały zestaw pytań; wtedy chunking staje się mierzalnym wyborem.",
        "metrics": [
          {
            "label": "Stałe 400",
            "value": "61%"
          },
          {
            "label": "Po sekcjach",
            "value": "78%"
          },
          {
            "label": "+ linia kontekstu",
            "value": "89%"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wyszukiwanie ciągle zwraca chunk z tabelą opłat, który nie mówi, do jakiego produktu należy. Co usuwa pierwotną przyczynę?",
        "options": [
          "Zwiększenie overlapu do 200 tokenów",
          "Użycie większego modelu embeddingów",
          "Dzielenie według struktury dokumentu i dołączanie ścieżki nagłówków (lub linii kontekstu) do każdego chunka",
          "Zwracanie 20 najlepszych chunków zamiast 5"
        ],
        "why": "W samym chunku brakuje informacji, która go identyfikuje. Chunking świadomy struktury i contextual retrieval przywracają tę informację do chunka."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Hybrid search i reranking",
    "summary": "Połącz wyszukiwanie słowne i wektorowe przez reciprocal rank fusion, a potem pozwól rerankerowi wybrać ostatnią piątkę.",
    "nodes": {
      "tech": {
        "label": "Serwisant",
        "sub": "„E-4417 na pompie HX-200”"
      },
      "dense": {
        "label": "Dense search",
        "sub": "znaczenie · vector db",
        "tag": "wektor"
      },
      "bm25": {
        "label": "Wyszukiwanie BM25",
        "sub": "dokładne słowa · indeks odwrócony",
        "tag": "słowa"
      },
      "rrf": {
        "label": "Fuzja (RRF)",
        "sub": "łączy dwie listy rankingowe"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 jest #1"
      }
    },
    "edges": {
      "t-d": "zapytanie",
      "t-b": "zapytanie",
      "b-r": "top 50",
      "d-r": "top 50",
      "r-rr": "50 połączonych",
      "rr-t": "najlepsze 5"
    },
    "steps": [
      {
        "title": "Zapytanie pełne kodów",
        "text": [
          "Producent pomp przemysłowych daje swoim 600 serwisantom asystenta wyszukiwania po 8000 instrukcji i biuletynów serwisowych. Serwisanci wpisują rzeczy w stylu „E-4417 na pompie HX-200, ciśnienie spada po 10 min”.",
          "Odpowiedź to biuletyn serwisowy SB-2291, który wspomina E-4417 dokładnie raz."
        ],
        "metrics": [
          {
            "label": "Wyszukiwania / tydz.",
            "value": "4000"
          },
          {
            "label": "Dokumenty",
            "value": "8000"
          }
        ]
      },
      {
        "title": "Dense search znajduje temat, gubi kod",
        "text": [
          "Wyszukiwanie wektorowe porównuje znaczenia. Chętnie zwraca dziesięć dokumentów o spadku ciśnienia hydraulicznego w pompach, ale dla embeddingu „E-4417” to tylko kilka dziwnych tokenów, więc SB-2291 ląduje na pozycji 38.",
          "Dense search świetnie radzi sobie z parafrazami („nie buduje ciśnienia” ≈ „ciśnienie spada”), a słabo z dokładnymi identyfikatorami: kodami błędów, numerami części, nazwami."
        ],
        "subs": {
          "dense": "SB-2291 na pozycji 38"
        },
        "flows": [
          "P"
        ],
        "callout": "#1 „Spadek ciśnienia w pompach odśrodkowych” (ogólny)"
      },
      {
        "title": "BM25 znajduje dokładne słowa",
        "text": [
          "BM25 to klasyczne wyszukiwanie słów kluczowych po indeksie odwróconym: mapie z każdego słowa do dokumentów, które je zawierają. Ocenia dokumenty według tego, jak często występują w nich słowa z zapytania, dając większą wagę rzadkim słowom.",
          "„E-4417” występuje tylko w 3 z 8000 dokumentów, więc liczy się bardzo mocno, a SB-2291 wraca na pozycji 1. Ale BM25 gubi parafrazy, które nie mają wspólnych słów z zapytaniem."
        ],
        "takeaway": "Wyszukiwanie sparse (słowa) i dense (znaczenie) zawodzą na różnych zapytaniach.",
        "subs": {
          "bm25": "SB-2291 na pozycji 1"
        },
        "metrics": [
          {
            "label": "Dok. z „E-4417”",
            "value": "3 z 8000"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Uruchom oba i połącz przez RRF",
        "text": [
          "Hybrid search uruchamia oba wyszukiwania i scala listy. Wyniki nie są porównywalne (BM25 może dać 14.2, cosinus 0.81), więc <b>reciprocal rank fusion</b> ignoruje wyniki i używa tylko pozycji: każdy dokument dostaje <code>1/(60 + rank)</code> z każdej listy, zsumowane.",
          "Dokument, który jest wysoko na obu listach, wędruje na szczyt; ten, który jest #1 na jednej liście, wciąż zostaje blisko szczytu."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64% → 81%"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.026"
      },
      {
        "title": "Reranker czyta zapytanie i dokument razem",
        "text": [
          "Wyszukiwania pierwszego etapu są szybkie, bo porównują wcześniej policzone wektory lub listy słów. <b>Reranker</b> (cross-encoder) jest wolniejszy, ale dokładniejszy: czyta zapytanie razem z każdym kandydatem i ocenia, jak dobrze ten fragment odpowiada na to zapytanie.",
          "Za wolny dla 8000 dokumentów, w sam raz dla 50: tutaj około 120 ms. SB-2291 przesuwa się z #3 na #1."
        ],
        "metrics": [
          {
            "label": "Czas rerankingu",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Do promptu trafia tylko najlepsza piątka",
        "text": [
          "LLM dostaje pięć fragmentów, z biuletynem na pierwszym miejscu. Krótsze prompty są tańsze i zostawiają modelowi mniej okazji, by chwycił zły fragment.",
          "Wzorzec do zapamiętania: najpierw tanio i szeroko (pobierz 50 hybrid searchem), potem drogo i precyzyjnie (reranking do 5)."
        ],
        "takeaway": "Pobieraj szeroko hybrid searchem, potem zawężaj rerankingiem.",
        "metrics": [
          {
            "label": "Tylko dense",
            "value": "64%"
          },
          {
            "label": "Hybrid",
            "value": "81%"
          },
          {
            "label": "Hybrid + rerank",
            "value": "90%"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dlaczego reciprocal rank fusion używa pozycji zamiast surowych wyników z BM25 i wyszukiwania wektorowego?",
        "options": [
          "Pozycje szybciej się liczy",
          "Oba wyniki są w różnych skalach i nie da się ich bezpośrednio dodać",
          "Bazy wektorowe nie zwracają surowych wyników",
          "RRF do działania potrzebuje liczb całkowitych"
        ],
        "why": "Wynik BM25 równy 14 i podobieństwo cosinusowe 0.8 znaczą co innego. Pozycje stawiają obie listy na równi."
      },
      {
        "q": "Dlaczego nie puścić rerankera bezpośrednio po wszystkich 8000 dokumentach?",
        "options": [
          "Byłoby za wolno: musi czytać zapytanie z każdym dokumentem",
          "Rerankery przyjmują tylko 50 wejść",
          "Pogorszyłoby to recall",
          "Rerankery nie umieją czytać kodów błędów"
        ],
        "why": "Cross-encodery oceniają każdą parę zapytanie–dokument od zera, więc używa się ich na krótkiej liście kandydatów z szybkiego wyszukiwania pierwszego etapu."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting i agentic RAG",
    "summary": "Gdy jedno wyszukiwanie nie wystarcza: przepisz pytanie, podziel je i pozwól agentowi szukać, aż zdobędzie dowody.",
    "nodes": {
      "emp": {
        "label": "Pracownik",
        "sub": "„W marcu przeprowadzam się do Berlina. Co z moim urlopem rodzicielskim i dopłatą do dojazdów?”"
      },
      "plan": {
        "label": "Serwis RAG",
        "sub": "osadza całe pytanie"
      },
      "q1": {
        "label": "Podzapytanie 1",
        "sub": "urlop rodzicielski Niemcy"
      },
      "q2": {
        "label": "Podzapytanie 2",
        "sub": "urlop rodzicielski przy przeniesieniu do innego kraju"
      },
      "q3": {
        "label": "Podzapytanie 3",
        "sub": "dopłata do dojazdów biuro Berlin"
      },
      "wiki": {
        "label": "Wiki zasad HR",
        "sub": "2400 stron"
      },
      "ben": {
        "label": "Tabela benefitów",
        "sub": "SQL · per biuro"
      }
    },
    "edges": {
      "e-p": "pytanie",
      "p-w": "jedno wyszukiwanie",
      "3-b": "SQL",
      "b-3": "tylko USA",
      "3-w2": "ponów",
      "p-e": "odpowiedź + 4 źródła"
    },
    "steps": [
      {
        "title": "Jedno pytanie, jedno wyszukiwanie, pół odpowiedzi",
        "text": [
          "Firma zatrudniająca 9000 osób wdraża asystenta HR. Pracownik zadaje jedną wiadomość, w której kryją się dwa pytania: co dzieje się z urlopem rodzicielskim po przeprowadzce do Berlina i czy dopłata do dojazdów nadal obowiązuje.",
          "Podstawowy pipeline osadza całą wiadomość i uruchamia jedno wyszukiwanie. Wszystkie cztery wyniki dotyczą logistyki przeprowadzki. Urlop rodzicielski i dojazdy w ogóle się nie pojawiają."
        ],
        "metrics": [
          {
            "label": "Odpowiedziane podpytania",
            "value": "0 z 2"
          }
        ],
        "flows": [
          "P",
          "1 zapytanie"
        ],
        "callout": "Top 4: checklista relokacji, dodatek na przeprowadzkę, FAQ wizowe, transport"
      },
      {
        "title": "Przepisz na skupione zapytania",
        "text": [
          "Dodaj krok <b>query rewriting</b>: LLM zamienia wiadomość na samodzielne, konkretne zapytania wyszukiwania. Rozwiązuje „mój” i „tam” na podstawie tego, co wie (pracownik jest w biurze w Londynie), i dzieli jedną wiadomość na kilka zapytań.",
          "To <b>multi-query retrieval</b>: uruchom każde zapytanie, a potem scal wyniki i usuń duplikaty."
        ],
        "subs": {
          "plan": "LLM przepisuje na 3 zapytania"
        },
        "metrics": [
          {
            "label": "Odpowiedziane podpytania",
            "value": "1 z 2"
          }
        ]
      },
      {
        "title": "HyDE: szukaj szkicem odpowiedzi",
        "text": [
          "Pytania i strony z zasadami są pisane inaczej. <b>HyDE</b> prosi LLM, by najpierw naszkicował wiarygodną odpowiedź, a potem szuka embeddingiem tego szkicu, który brzmi jak strona z zasadami.",
          "Szkic może zawierać zmyślone szczegóły. To nie szkodzi: służy tylko do znalezienia prawdziwych dokumentów i nigdy nie jest pokazywany pracownikowi."
        ],
        "subs": {
          "q1": "szkic: „Pracownicy przenoszeni do Niemiec zachowują prawo do urlopu i...”"
        },
        "flows": [
          "szkic"
        ]
      },
      {
        "title": "Agentic RAG: niech model prowadzi wyszukiwanie",
        "text": [
          "Niektórych odpowiedzi w ogóle nie ma w wiki. Dopłaty do dojazdów są w tabeli benefitów per biuro, która wymaga zapytania SQL, a nie wyszukiwania wektorowego.",
          "W <b>agentic RAG</b> LLM dostaje narzędzia wyszukiwania zamiast stałego pipeline'u: <code>search_wiki</code>, <code>query_benefits</code>. Sam decyduje, którego źródła użyć dla każdego podpytania."
        ],
        "subs": {
          "plan": "agent: plan → szukaj → sprawdź",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Narzędzia",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Sprawdź dowody, szukaj ponownie",
        "text": [
          "Agent czyta, co wróciło. Wiersz z dopłatą do dojazdów mówi „tylko biura w USA”, więc się nie zatrzymuje; przepisuje zapytanie na „dodatek mobilnościowy Niemcy” i znajduje berliński odpowiednik: miesięczny bilet komunikacyjny za 49 €.",
          "Zatrzymuje się, gdy każde podpytanie ma źródło, albo po wyczerpaniu stałego budżetu 6 wyszukiwań, zależnie od tego, co nastąpi pierwsze."
        ],
        "takeaway": "Agentic RAG to pętla: szukaj, czytaj, zdecyduj, czy szukać dalej.",
        "subs": {
          "q3": "ponów: „dodatek mobilnościowy Niemcy”"
        },
        "metrics": [
          {
            "label": "Użyte wyszukiwania",
            "value": "4 z 6"
          }
        ],
        "flows": [
          "nie to",
          "ponów"
        ]
      },
      {
        "title": "Lepsze odpowiedzi, za określoną cenę",
        "text": [
          "Pracownik dostaje obie odpowiedzi z czterema cytowanymi źródłami. Koszt: 5 wywołań LLM zamiast 1 i około 7 sekund zamiast 2.",
          "W praktyce FDE stosuje routing: proste, jednotematyczne pytania idą zwykłym pipeline'em, a tylko złożone trafiają do agenta."
        ],
        "takeaway": "Kieruj według trudności pytania: zwykły RAG dla prostych, agentic RAG dla trudnych.",
        "metrics": [
          {
            "label": "Odpowiedziane podpytania",
            "value": "2 z 2"
          },
          {
            "label": "Opóźnienie",
            "value": "2 s → 7 s"
          },
          {
            "label": "Wywołania LLM",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wiadomość użytkownika zawiera dwa niezwiązane pytania, a retrieval znajduje dokumenty tylko dla jednego. Co pomoże najbardziej?",
        "options": [
          "Zwiększenie top-k z 4 do 40",
          "Przepisanie wiadomości na osobne, skupione zapytania i retrieval dla każdego",
          "Użycie dłuższego okna kontekstu",
          "Obniżenie progu podobieństwa"
        ],
        "why": "Jeden embedding wiadomości o dwóch tematach ląduje gdzieś pomiędzy nimi. Osobne zapytania lądują każde przy swoim temacie."
      },
      {
        "q": "Jaki jest główny koszt agentic RAG w porównaniu ze stałym pipeline'em?",
        "options": [
          "Nie potrafi cytować źródeł",
          "Więcej wywołań LLM, więc wyższe opóźnienie i koszt na pytanie",
          "Działa tylko z danymi SQL",
          "Wymaga fine-tuningu"
        ],
        "why": "Każdy plan, decyzja o wyszukiwaniu i kontrola to kolejne wywołanie modelu, dlatego proste pytania powinny iść tańszą ścieżką."
      }
    ]
  }
});
