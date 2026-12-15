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
          "<b>RAG</b> (retrieval-augmented generation) rozwiązuje to bez trenowania czegokolwiek: najpierw znajdź trafne fragmenty, potem przekaż je modelowi razem z pytaniem."
        ],
        "takeaway": "RAG = najpierw wyszukaj, potem odpowiedz na podstawie tego, co znalazłeś."
      },
      {
        "title": "Indeksuj raz: podziel, osadź, zapisz",
        "text": [
          "Z wyprzedzeniem chunker dzieli każdą stronę na fragmenty po kilkaset tokenów. <b>Model embeddingów</b> zamienia każdy fragment w wektor: listę liczb, w której podobne znaczenia lądują blisko siebie.",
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
          "Konsultant pyta: „Czy klient może anulować po 30 dniach?”. Zapytanie trafia do twojego <b>serwisu RAG</b>, kodu, który FDE zwykle pisze na miejscu u klienta."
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
          "Cztery najlepiej dopasowane chunki są wklejane do promptu obok pytania, z instrukcją: <b>odpowiadaj tylko na podstawie tych fragmentów i cytuj je</b>."
        ],
        "flows": [
          "4 chunki"
        ],
        "callout": "Zasady anulowania §4.2, FAQ #118, zgłoszenie 88213, warunki s. 3"
      },
      {
        "title": "LLM odpowiada na podstawie fragmentów",
        "text": [
          "Model czyta pytanie i pobrane fragmenty i pisze odpowiedź, która wskazuje swoje źródła. Nie przypomina sobie danych treningowych; <b>czyta to, co mu dałeś</b>."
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
  "embedding-models-ann-hnsw": {
    "title": "Modele embeddingów i szybkie wyszukiwanie wektorowe (ANN, HNSW)",
    "summary": "Sieć serwisów telefonów przeszukuje 5 milionów chunków tekstem lub zdjęciem: jak model embeddingów nauczył się swojej przestrzeni i jak HNSW znajduje najbliższe chunki w 5 ms zamiast 400.",
    "nodes": {
      "pairs": {
        "label": "Pasujące pary",
        "sub": "pytanie ↔ odpowiedź",
        "tag": "dane treningowe"
      },
      "q": {
        "label": "Technik",
        "sub": "„zielone linie po upadku”"
      },
      "photo": {
        "label": "Zdjęcie telefonu",
        "sub": "pęknięty ekran, bez tekstu",
        "tag": "zapytanie zdjęciem"
      },
      "enc": {
        "label": "Model embeddingów",
        "sub": "encoder · 1 wektor na tekst"
      },
      "vdb": {
        "label": "Baza wektorowa",
        "sub": "5 000 000 wektorów",
        "tag": "vector db"
      },
      "a2": {
        "label": "Punkt wejścia",
        "sub": "„naprawy telefonów”",
        "tag": "wektor"
      },
      "b2": {
        "label": "Węzeł: ekrany",
        "sub": "„problemy z ekranem”",
        "tag": "wektor"
      },
      "b1": {
        "label": "Węzeł: ekrany",
        "sub": "ten sam wektor",
        "tag": "wektor"
      },
      "c1": {
        "label": "Usterki OLED",
        "sub": "„linie, migotanie”",
        "tag": "wektor"
      },
      "c0": {
        "label": "Usterki OLED",
        "sub": "krótkie połączenia",
        "tag": "wektor"
      },
      "d0": {
        "label": "Instrukcja 4471",
        "sub": "wymiana panelu OLED",
        "tag": "najbliższy"
      },
      "knobs": {
        "label": "Ustawienia indeksu",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "długi skok",
      "b-c": "przeskok",
      "c-d": "mały krok"
    },
    "groups": {
      "l2": "Warstwa 2 · rzadka, długie skoki",
      "l1": "Warstwa 1 · gęstsza",
      "l0": "Warstwa 0 · pełna"
    },
    "steps": [
      {
        "title": "5 milionów chunków, jedno pytanie",
        "text": [
          "Sieć serwisów telefonów chce, by jej 600 punktów przeszukiwało 5 milionów chunków instrukcji napraw i starych zgłoszeń. Technik wpisuje „zielone linie po upadku”.",
          "Wektory poznałeś w kroku 2. Maszyna, która je tworzy, to <b>encoder</b>: transformer, który czyta cały tekst i zwraca jeden wektor, 1024 liczby, na chunk lub zapytanie."
        ],
        "metrics": [
          {
            "label": "Chunki",
            "value": "5 000 000"
          },
          {
            "label": "Liczb na wektor",
            "value": "1024"
          }
        ],
        "flows": [
          "tekst",
          "1024 liczby"
        ]
      },
      {
        "title": "Jak się nauczył: pasujące pary",
        "text": [
          "Nikt nie ustawił tych liczb ręcznie. Encoder trenowano na milionach pasujących par, np. pytania i artykułu, który na nie odpowiada. Ten <b>contrastive training</b> przyciąga pary do siebie i odpycha niepasujące.",
          "Dlatego zapytania i chunki muszą używać tego samego modelu: inny model ma inną przestrzeń. Zmiana modelu oznacza ponowny embedding wszystkich 5 milionów chunków."
        ],
        "takeaway": "Jeden model dla chunków i zapytań. Zmieniasz go, robisz embedding wszystkiego od nowa.",
        "flows": [
          "pasuje → bliżej",
          "nie pasuje → dalej"
        ],
        "callout": "„linie na ekranie po upadku” ↔ „wymiana panelu OLED”"
      },
      {
        "title": "Zapytaniem może być zdjęcie",
        "text": [
          "Teraz technik po prostu fotografuje pęknięty telefon. Model <b>embeddingów obrazów</b>, trenowany na zdjęciach z podpisami, umieszcza obrazy i tekst w jednej wspólnej przestrzeni.",
          "Wektor zdjęcia ląduje obok tekstu instrukcji 4471, „wymiana panelu OLED”, więc właściwa instrukcja wraca bez wpisania ani słowa."
        ],
        "metrics": [
          {
            "label": "Zapytanie",
            "value": "zdjęcie"
          },
          {
            "label": "Najlepszy wynik",
            "value": "Instrukcja 4471"
          }
        ],
        "flows": [
          "zdjęcie",
          "wektor"
        ],
        "callout": "Najlepszy wynik: instrukcja 4471, wymiana panelu OLED"
      },
      {
        "title": "Dokładne wyszukiwanie czyta każdy wektor",
        "text": [
          "„Najbliższy” ukrywa koszt. <b>Dokładne wyszukiwanie</b> (brute force) porównuje zapytanie ze wszystkimi 5 milionami wektorów: około 5 miliardów mnożeń przy każdym zapytaniu.",
          "Wynik jest idealny i trwa około 400 ms. Gdy 600 punktów szuka naraz, żądania czekają w kolejce, a asystent wydaje się wolny."
        ],
        "subs": {
          "vdb": "sprawdza wszystkie 5 000 000"
        },
        "metrics": [
          {
            "label": "Sprawdzone wektory",
            "value": "5 000 000"
          },
          {
            "label": "Opóźnienie",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100%"
          }
        ],
        "flows": [
          "zapytanie"
        ],
        "callout": "5 000 000 × 1024 ≈ 5 miliardów mnożeń"
      },
      {
        "title": "Przybliżone: pomiń prawie wszystko",
        "text": [
          "Wyszukiwanie <b>approximate nearest neighbor</b> (ANN) raz buduje indeks, a potem przy każdym zapytaniu sprawdza tylko kilka tysięcy obiecujących wektorów.",
          "Może pominąć prawdziwego sąsiada: z faktycznej setki najlepszych znajduje około 98. W zamian wyszukiwanie trwa około 5 ms zamiast 400. Dla asystenta napraw to łatwy wybór."
        ],
        "takeaway": "ANN oddaje trochę recall za dużo szybkości.",
        "subs": {
          "vdb": "indeks ANN · sprawdza ≈ 2000"
        },
        "metrics": [
          {
            "label": "Sprawdzone wektory",
            "value": "≈ 2000"
          },
          {
            "label": "Opóźnienie",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98%"
          }
        ],
        "flows": [
          "zapytanie"
        ]
      },
      {
        "title": "HNSW: przybliżaj warstwa po warstwie",
        "text": [
          "Najpopularniejszy indeks ANN to <b>HNSW</b>, graf w warstwach. Rzadka górna warstwa łączy niewiele wektorów długimi skokami; dolna warstwa trzyma wszystkie 5 milionów z krótkimi połączeniami.",
          "Zapytanie startuje w punkcie wejścia, przeskakuje do bliższego sąsiada, a gdy takiego nie ma, schodzi warstwę niżej. Każda warstwa zawęża wyszukiwanie."
        ],
        "takeaway": "Długie skoki na górze, małe kroki na dole.",
        "metrics": [
          {
            "label": "Sprawdzone wektory",
            "value": "≈ 2000"
          },
          {
            "label": "Opóźnienie",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "zapytanie",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Dostrój na zapytaniach klienta",
        "text": [
          "Kompromis ustawiają dwa pokrętła: <code>M</code>, połączenia na wektor (więcej pamięci, lepsze ścieżki), oraz <code>ef</code>, kandydaci trzymani podczas wyszukiwania (wolniej, wyższy recall).",
          "Mierz <b>recall@k</b>: ile z dokładnego top 10 zwrócił HNSW? Puść 500 prawdziwych zapytań na oba sposoby i wybierz najmniejsze <code>ef</code>, które osiąga cel, tu 97%."
        ],
        "takeaway": "Nigdy nie wdrażaj domyślnych ustawień indeksu: zmierz recall@k na prawdziwych zapytaniach i wybierz ustawienie.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98%"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91% · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98% · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99,6% · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bank zostawia 2 miliony zapisanych wektorów, ale zaczyna robić embedding zapytań nowszym, lepszym modelem. Co dzieje się z wyszukiwaniem?",
        "options": [
          "Wyniki się poprawiają, bo model zapytań jest lepszy",
          "Zmienia się tylko opóźnienie; wyniki zostają te same",
          "Wyniki stają się w większości nietrafne: wektory zapytań i chunków nie dzielą już przestrzeni",
          "Recall@10 rośnie, bo ANN i tak jest przybliżone"
        ],
        "why": "Każdy model ma własne współrzędne. Zapytania i chunki muszą pochodzić z tego samego modelu, więc zmiana modelu oznacza ponowny embedding całej kolekcji."
      },
      {
        "q": "Wyszukiwanie HNSW sieci handlowej odpowiada w 3 ms, ale recall@10 na 500 zapytaniach testowych wynosi 88%. Cel to 97%, a opóźnienie może wzrosnąć do 20 ms. Co próbujesz najpierw?",
        "options": [
          "Podnieść ef i ponownie zmierzyć recall@10",
          "Przejść na dokładne wyszukiwanie po wszystkich wektorach",
          "Podzielić każdy dokument na mniejsze chunki",
          "Zwracać top 5 zamiast top 10"
        ],
        "why": "ef ustala, ilu kandydatów trzyma wyszukiwanie. Jest zapas na opóźnienie, więc wymień jego część na recall i potwierdź to tymi samymi zapytaniami testowymi."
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
          "Nic nie jest osadzane w całości. <b>Chunker</b> najpierw tnie każdy dokument na kawałki, a każdy kawałek jest przeszukiwany osobno. Cięcie decyduje o tym, co wyszukiwanie może znaleźć."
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
          "Pierwsza wersja <b>tnie co 400 tokenów</b>, gdziekolwiek to wypadnie. Chunk 212 zawiera tabelę opłat, ale słowa „Karta Platinum” trafiły do chunka 211.",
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
          "Częsta pierwsza poprawka to <b>overlap</b> (zakładka): każdy chunk powtarza ostatnie 60 tokenów poprzedniego, więc zdanie przecięte na granicy gdzieś pojawia się w całości.",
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
          "Zamiast tego <b>parsuj strukturę dokumentu</b>: dziel po nagłówkach i sekcjach i nigdy nie dziel tabeli. Każdy chunk niesie ścieżkę nagłówków, np. „Karta Platinum › 5. Opłaty › Opóźniona spłata”.",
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
          "Niektóre chunki nadal tracą sens poza swoim miejscem: „Ta opłata nie jest pobierana w pierwszym roku” (która opłata?). Dlatego przed embeddingiem LLM czyta każdy chunk z jego dokumentem i dopisuje zdanie, które go osadza: <b>contextual retrieval</b>.",
          "Oba indeksy zapisują to zdanie razem z chunkiem. Koszt: jedno tanie wywołanie LLM na chunk przy indeksowaniu, utrzymywane nisko dzięki prompt caching."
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
          "FDE rozstrzyga to danymi: 100 prawdziwych pytań z logów rozmów, każde z fragmentem, który na nie odpowiada, i <b>recall@5</b> dla każdej opcji chunkingu."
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
  "inverted-index-colbert": {
    "title": "Dwa kolejne sposoby dopasowania: indeks odwrócony i ColBERT",
    "summary": "Sklep z częściami samochodowymi znajduje dokładne SKU w milisekundy dzięki indeksowi odwróconemu, a nieprecyzyjne pytania dzięki wektorom per token, za cenę miejsca na dysku.",
    "nodes": {
      "clerk": {
        "label": "Sprzedawca",
        "sub": "„BP-7731 klocki tył”"
      },
      "store": {
        "label": "Wszystkie chunki",
        "sub": "5 000 000 chunków"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 id: 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "tył",
        "sub": "410 000 id",
        "tag": "posting list"
      },
      "t3": {
        "label": "klocki",
        "sub": "96 000 id",
        "tag": "posting list"
      },
      "res": {
        "label": "Dopasowania",
        "sub": "chunki 18802, 90233"
      },
      "mech": {
        "label": "Mechanik",
        "sub": "„tylne klocki, które nie piszczą”"
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 tokenów → 1 wektor"
      },
      "qt1": {
        "label": "tylne",
        "sub": "128 liczb",
        "tag": "token zapytania"
      },
      "qt2": {
        "label": "klocki",
        "sub": "128 liczb",
        "tag": "token zapytania"
      },
      "qt3": {
        "label": "piszczą",
        "sub": "128 liczb",
        "tag": "token zapytania"
      },
      "dt1": {
        "label": "tylne",
        "sub": "128 liczb",
        "tag": "token chunka"
      },
      "dt2": {
        "label": "klocki",
        "sub": "128 liczb",
        "tag": "token chunka"
      },
      "dt3": {
        "label": "ceramiczne",
        "sub": "128 liczb",
        "tag": "token chunka"
      },
      "dt4": {
        "label": "hałas",
        "sub": "128 liczb",
        "tag": "token chunka"
      },
      "score": {
        "label": "Wynik chunka",
        "sub": "0,97 + 0,95 + 0,81 = 2,73"
      },
      "disk": {
        "label": "Rozmiar indeksu",
        "sub": "≈ 380 GB surowo"
      }
    },
    "edges": {
      "c-s": "czytaj każdy chunk",
      "c-2": "wyszukaj",
      "2-r": "część wspólna",
      "m-v": "cosinus 0,62",
      "x1": "0,97",
      "x2": "0,95",
      "x3": "0,81"
    },
    "groups": {
      "qg": "Zapytanie · 3 wektory",
      "dg": "Chunk 4021 · 380 wektorów"
    },
    "steps": [
      {
        "title": "Czytanie 5 milionów chunków na pytanie",
        "text": [
          "Sklep z częściami samochodowymi indeksuje 5 milionów chunków katalogów i tabel dopasowania części. Sprzedawca wpisuje „BP-7731 klocki tył”.",
          "Naiwny sposób szukania dokładnych słów to przeczytać każdy chunk i sprawdzić. Trwa to około 4 sekund na wyszukiwanie, a przy ladzie stoi kolejka. Wyszukiwanie po słowach musi robić coś sprytniejszego."
        ],
        "metrics": [
          {
            "label": "Chunki",
            "value": "5 000 000"
          },
          {
            "label": "Pełny skan",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "skan"
        ]
      },
      {
        "title": "Odwróć to: słowo → lista chunków",
        "text": [
          "Podczas indeksowania zbuduj <b>indeks odwrócony</b>: słownik od każdego słowa do id chunków, które je zawierają. To indeks na końcu książki, a nie sama książka.",
          "Teraz zapytanie robi trzy wyszukiwania w słowniku, po jednym na słowo, i nie otwiera żadnego chunka."
        ],
        "metrics": [
          {
            "label": "Wyszukiwania",
            "value": "3"
          },
          {
            "label": "Otwarte chunki",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "tył",
          "klocki"
        ]
      },
      {
        "title": "Przetnij listy, zaczynając od najkrótszej",
        "text": [
          "Lista id każdego słowa to jego <b>posting list</b>. „bp-7731” ma tylko 3 id, więc sprawdź tylko te 3 na listach „tył” i „klocki”. Zostają dwa: chunki 18802 i 90233.",
          "Powiedz klientowi: dlatego BM25 (standardowy ranking słów kluczowych) trafia w SKU, kody i nazwy w około 3 ms."
        ],
        "takeaway": "Dokładne ID, kody, nazwy: indeks odwrócony znajduje je szybko i nie pomija żadnego dopasowania.",
        "metrics": [
          {
            "label": "Pełny skan",
            "value": "≈ 4 s"
          },
          {
            "label": "Wyszukanie w indeksie",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 id",
          null,
          null
        ]
      },
      {
        "title": "„Żeby nie piszczały”: brak wspólnych słów",
        "text": [
          "Mechanik pyta o „tylne klocki, które nie piszczą”. Właściwy chunk mówi „mieszanka ceramiczna ogranicza hałas hamulców na tylnej osi”: nigdzie „piszczą”, więc słowa kluczowe go nie znajdą.",
          "Wyszukiwanie wektorowe próbuje, ale chunk 4021 jest ściśnięty w <b>jeden wektor</b> dla wszystkich 380 tokenów. Szczegół o hałasie rozmywa się wśród tematów i chunk ląduje na 23. miejscu."
        ],
        "metrics": [
          {
            "label": "Pozycja chunka 4021",
            "value": "#23"
          }
        ],
        "flows": [
          "wektor zapytania"
        ],
        "callout": "„...mieszanka ceramiczna ogranicza hałas hamulców na tylnej osi...”"
      },
      {
        "title": "Trzymaj jeden wektor na token",
        "text": [
          "ColBERT zachowuje szczegóły: zapisuje jeden mały wektor (128 liczb) dla każdego tokenu chunka, ukształtowany przez otaczające słowa. Zapytanie też dostaje jeden na token.",
          "Zapytanie i chunk pozostają osobno aż do wyszukiwania. To <b>late interaction</b>: spotykają się dopiero na samym końcu."
        ],
        "metrics": [
          {
            "label": "Wektory chunka 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Każdy token zapytania szuka najlepszej pary",
        "text": [
          "Dla każdego tokenu zapytania weź jego najwyższe podobieństwo z dowolnym tokenem chunka. To <b>MaxSim</b>. „piszczą” ma 0,81 z „hałas”, swoim najlepszym partnerem, i tylko 0,41 z „ceramiczne”.",
          "Zsumuj trzy najlepsze wyniki: 2,73. Każde słowo pytania musi mieć gdzieś pokrycie, więc chunk 4021 wspina się z #23 na #2."
        ],
        "takeaway": "Late interaction: wynik = suma, po tokenach zapytania, najlepiej pasującego tokenu chunka.",
        "metrics": [
          {
            "label": "Wynik chunka",
            "value": "2,73"
          },
          {
            "label": "Pozycja chunka 4021",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "Rachunek za miejsce",
        "text": [
          "Precyzja ma cenę. Jeden wektor na chunk to około 20 GB dla 5 mln chunków. Jeden na token, przy około 300 tokenach na chunk, to około 380 GB. <b>Kompresja</b> wektorów tokenów sprowadza to do około 60 GB.",
          "Twoja rada: indeks odwrócony dla dokładnych ID, late interaction tam, gdzie niuanse się opłacają, pojedyncze wektory, gdy rządzi budżet."
        ],
        "takeaway": "Kody → indeks odwrócony; niuanse → late interaction; zawsze wyceń indeks, zanim go obiecasz.",
        "subs": {
          "disk": "≈ 380 GB surowo · ≈ 60 GB po kompresji"
        },
        "metrics": [
          {
            "label": "1 wektor / chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 wektor / token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Po kompresji",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sieć aptek przeszukuje 2 miliony chunków w poszukiwaniu dokładnych kodów leków, np. „NDC 0093-7146”. Odpowiedzi często wracają z podobnym, ale złym kodem. Co dodajesz najpierw?",
        "options": [
          "ColBERT, bo jest precyzyjniejszy niż pojedyncze wektory",
          "Większy model embeddingów",
          "Indeks odwrócony (wyszukiwanie po słowach) na chunkach",
          "Większy overlap między chunkami"
        ],
        "why": "Dokładne identyfikatory to dokładnie to, do czego zbudowano indeks odwrócony: posting list tego kodu zawiera dokładnie chunki, które go mają, nic podobnego."
      },
      {
        "q": "Indeks z pojedynczymi wektorami ubezpieczyciela ma 40 GB. Proszą o przejście na late interaction „dla lepszego recall”. Co mówisz najpierw?",
        "options": [
          "Miejsce rośnie mniej więcej 10–100×, więc najpierw zmierz zysk w recall i wyceń indeks",
          "Będzie mniejszy, bo każdy wektor tokenu jest krótszy",
          "Nic się nie zmienia poza jakością wyszukiwania",
          "Działa tylko z zapytaniami po słowach kluczowych"
        ],
        "why": "Wektory per token mnożą liczbę wektorów przez liczbę tokenów w chunku. Kompresja pomaga, ale to wciąż realny koszt, który trzeba uzasadnić zmierzonym zyskiem."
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
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.027"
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
          "Agent czyta, co wróciło. Wiersz z dopłatą do dojazdów mówi „tylko biura w USA”, więc się nie zatrzymuje; przepisuje zapytanie na „dodatek mobilnościowy Niemcy” i znajduje berliński odpowiednik: miesięczny bilet komunikacyjny za 63 €.",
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
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG i RAG bez wektorów",
    "summary": "Pytania producenta, na które wyszukiwanie wektorowe top 5 nie odpowie: idź po grafie wiedzy albo przeczytaj spis treści.",
    "nodes": {
      "team": {
        "label": "Zespół operacji",
        "sub": "zadaje pytania"
      },
      "vec": {
        "label": "Wyszukiwanie wektorowe",
        "sub": "top 5 chunków",
        "tag": "vector db"
      },
      "docs": {
        "label": "Dokumenty operacyjne",
        "sub": "4200 plików",
        "tag": "dane klienta"
      },
      "ext": {
        "label": "Ekstraktor LLM",
        "sub": "raz na dokument"
      },
      "kg": {
        "label": "Graf wiedzy",
        "sub": "≈ 50 000 encji",
        "tag": "graf"
      },
      "ship": {
        "label": "Opóźnione dostawy",
        "sub": "12 w tym miesiącu"
      },
      "po": {
        "label": "Zamówienia",
        "sub": "31 powiązanych"
      },
      "sup": {
        "label": "Dostawcy",
        "sub": "4 znalezionych"
      },
      "comm": {
        "label": "Społeczności",
        "sub": "7 klastrów, podsumowane",
        "tag": "graf"
      },
      "toc": {
        "label": "Umowa dostaw",
        "sub": "280 stron",
        "tag": "dane klienta"
      },
      "sec": {
        "label": "Sekcja 14",
        "sub": "Dostawa"
      },
      "page": {
        "label": "Strona 212",
        "sub": "§14.3 kara za opóźnienie",
        "tag": "strona"
      }
    },
    "edges": {
      "t-v": "pytanie",
      "d-x": "każdy dokument",
      "x-k": "fakty",
      "k-s": "start tutaj",
      "s-p": "zawiera",
      "p-u": "zamówione u",
      "u-t": "odpowiedź",
      "k-c": "klastruj",
      "c-t": "podsumowania",
      "t-c": "czytaj spis",
      "c-s": "wybierz §14",
      "s-pg": "otwórz s. 212"
    },
    "steps": [
      {
        "title": "„Którzy dostawcy stoją za opóźnionymi dostawami?”",
        "text": [
          "Zespół operacji producenta ma 4200 dokumentów: logi wysyłek, zamówienia zakupu, maile od dostawców. Pyta, którzy dostawcy są powiązani z 12 opóźnionymi dostawami w tym miesiącu.",
          "Wyszukiwanie wektorowe zwraca 5 chunków, które najbardziej brzmią jak „opóźniona dostawa”: same logi wysyłek. Nazwy dostawców są w zamówieniach, więc pojawia się tylko 1 z 4 dostawców."
        ],
        "metrics": [
          {
            "label": "Znalezieni dostawcy",
            "value": "1 z 4"
          }
        ],
        "flows": [
          "P"
        ],
        "callout": "Top 5: pięć logów wysyłek, jeden dostawca z nazwy"
      },
      {
        "title": "Indeksuj raz: LLM spisuje fakty",
        "text": [
          "W <b>GraphRAG</b> LLM czyta każdy dokument raz i wyciąga encje oraz to, jak się łączą: wysyłka SH-1042 zawiera zamówienie PO-77, PO-77 zamówiono u Nordbolt. Te fakty tworzą graf wiedzy.",
          "Oto cena: około 4200 wywołań LLM i kilka godzin, ≈ 300 $, podczas gdy zwykły embedding kosztuje ≈ 5 $."
        ],
        "takeaway": "GraphRAG płaci z góry: jedno przejście LLM po każdym dokumencie.",
        "metrics": [
          {
            "label": "Indeks grafu",
            "value": "≈ 300 $"
          },
          {
            "label": "Sam embedding",
            "value": "≈ 5 $"
          }
        ],
        "flows": [
          "dokument",
          "fakty"
        ],
        "callout": "PO-77 → zamówione u → Nordbolt"
      },
      {
        "title": "Idź po krawędziach, nie po podobieństwie",
        "text": [
          "Teraz pytanie to spacer po grafie: zacznij od 12 opóźnionych dostaw, idź po „zawiera” do 31 zamówień, po „zamówione u” do 4 dostawców.",
          "To pytanie <b>multi-hop</b>: odpowiedź łączy fakty z trzech rodzajów dokumentów. Nie trzeba szczęścia w rankingu; każdy dostawca na ścieżce zostaje znaleziony."
        ],
        "takeaway": "Pytania łączące fakty z wielu dokumentów idą po krawędziach, a nie po podobieństwie top 5.",
        "metrics": [
          {
            "label": "Znalezieni dostawcy",
            "value": "4 z 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "„Jakie są nasze główne ryzyka w dostawach?”",
        "text": [
          "COO zadaje pytanie o szerszy obraz. Żadne 5 chunków nie zawiera tej odpowiedzi. Przy indeksowaniu GraphRAG grupuje ściśle powiązane encje w 7 klastrów, a LLM pisze dla każdego <b>podsumowanie społeczności</b>.",
          "Odpowiedź powstaje z tych 7 podsumowań, więc obejmuje całą kolekcję, a nie szczęśliwą próbkę."
        ],
        "flows": [
          "7",
          "podsumowania"
        ],
        "callout": "„Stal bałtycka: 3 dostawców, 9 z 12 opóźnionych dostaw”"
      },
      {
        "title": "Bez wektorów: czytaj spis treści jak człowiek",
        "text": [
          "Dalej: „Jaka jest kara Nordbolt za opóźnioną dostawę?” Jest w jednej 280-stronicowej umowie. W <b>RAG bez wektorów</b> nie ma embeddingów ani bazy wektorowej: LLM czyta spis treści, wybiera sekcję 14, potem otwiera stronę 212.",
          "Trzy małe wywołania LLM, a cytat to prawdziwy numer strony."
        ],
        "metrics": [
          {
            "label": "Embeddingi",
            "value": "0"
          },
          {
            "label": "Wywołania LLM",
            "value": "3"
          }
        ],
        "flows": [
          "spis",
          "§14",
          "s. 212"
        ],
        "callout": "§14.3: 0,5% wartości zamówienia za dzień opóźnienia, maks. 10%"
      },
      {
        "title": "Dobierz retrieval do pytania",
        "text": [
          "Co mówisz klientowi: wektory to jedno narzędzie, a nie wymóg. Wyszukiwanie w chaotycznym tekście: wektory. Powiązania między wieloma dokumentami: graf. Długie, dobrze ustrukturyzowane instrukcje i umowy: nawigacja po strukturze. Dokładne ID i liczby: <b>wyszukiwanie po słowach lub SQL</b>."
        ],
        "takeaway": "Zapytaj „jakiego rodzaju to pytanie?”, zanim sięgniesz po embeddingi.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "graf"
          },
          {
            "label": "Szeroki obraz",
            "value": "podsumowania"
          },
          {
            "label": "Jeden długi dok.",
            "value": "spis treści"
          }
        ],
        "flows": [
          "tematy",
          "klauzula"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Firma nieruchomościowa pyta: „Co klauzula 9.2 tej 400-stronicowej umowy najmu mówi o podnajmie?” Który retrieval pasuje najlepiej?",
        "options": [
          "Zbudować indeks GraphRAG na wszystkich ich umowach najmu",
          "Pozwolić LLM przejść po spisie treści umowy do klauzuli 9.2",
          "Podzielić umowę na chunki, zrobić embedding i wysłać top 5 chunków",
          "Zrobić fine-tuning modelu na umowie"
        ],
        "why": "Jeden długi, dobrze ustrukturyzowany dokument i znany numer klauzuli: przejście po strukturze trafia w dokładną sekcję i ją cytuje, bez budowania indeksu."
      },
      {
        "q": "Firma farmaceutyczna pyta: „Które ośrodki badań mają wspólnego badacza z ośrodkami, które zgłosiły odstępstwa od protokołu?” w 9000 raportów. Co pomoże najbardziej?",
        "options": [
          "Podnieść top-k z 5 do 50",
          "Nawigować po spisie treści każdego raportu",
          "Użyć większego modelu embeddingów",
          "Wyciągnąć ośrodki, badaczy i odstępstwa do grafu wiedzy i iść po powiązaniach"
        ],
        "why": "Odpowiedź to łańcuch powiązań rozsianych po wielu dokumentach. Graf podąża za powiązaniami; wyszukiwanie po podobieństwie znajduje tylko fragmenty, które podobnie brzmią."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Dwa cache, które sprawiają, że RAG jest tańszy i szybszy",
    "summary": "Bot supportu sklepu przestaje ponownie robić embedding niezmienionego tekstu i ponownie odpowiadać na to samo pytanie, i uczy się, gdzie cache semantyczny może kłamać.",
    "nodes": {
      "reindex": {
        "label": "Nocna reindeksacja",
        "sub": "200 000 chunków"
      },
      "ecache": {
        "label": "Cache embeddingów",
        "sub": "hash(tekst + model) → wektor",
        "tag": "cache"
      },
      "embed": {
        "label": "Model embeddingów",
        "sub": "embed-v3 · płatny za wywołanie"
      },
      "user": {
        "label": "Klient",
        "sub": "„Gdzie jest moje zamówienie?”",
        "tag": "klient"
      },
      "app": {
        "label": "Serwis RAG",
        "sub": "twój kod"
      },
      "rag": {
        "label": "Retrieval + LLM",
        "sub": "≈ 2 s · ≈ 0,01 $ za pytanie"
      },
      "scache": {
        "label": "Cache semantyczny",
        "sub": "wektor zapytania → odpowiedź",
        "tag": "cache"
      },
      "rules": {
        "label": "Zasady cache",
        "sub": "próg z logów · klucze per user · TTL 24 h · bez akcji"
      }
    },
    "edges": {
      "r-e": "sprawdź",
      "e-m": "tylko miss",
      "u-a": "pytanie",
      "a-u": "odpowiedź",
      "a-r": "pełny RAG",
      "a-e": "embedding",
      "a-s": "podobne?",
      "s-a": "zapisana odpowiedź"
    },
    "steps": [
      {
        "title": "„Nasz bot jest wolny, a rachunek rośnie”",
        "text": [
          "Bot supportu sklepu internetowego odpowiada na 40 000 pytań dziennie. Każde przechodzi embedding, wyszukiwanie i odpowiedź LLM: około 2 sekund i około 0,01 $.",
          "Co noc zadanie robi też ponowny embedding całego centrum pomocy: 200 000 chunków. Większość tej pracy powtarza to, co zrobiono wczoraj."
        ],
        "metrics": [
          {
            "label": "Pytania / dzień",
            "value": "40 000"
          },
          {
            "label": "Opóźnienie",
            "value": "≈ 2 s"
          },
          {
            "label": "Koszt LLM / dzień",
            "value": "≈ 400 $"
          }
        ],
        "flows": [
          "P",
          "P",
          null,
          "odpowiedź"
        ]
      },
      {
        "title": "Reindeksacja bez ponownego embeddingu",
        "text": [
          "Dodaj <b>cache embeddingów</b>: przed wywołaniem modelu sprawdź hash tekstu chunka plus nazwę modelu. Ten sam tekst, ten sam model, ten sam wektor.",
          "Zeszłej nocy edytowano tylko 1200 chunków. Te dają miss i przechodzą embedding; pozostałe 198 800 przychodzi prosto z cache."
        ],
        "takeaway": "Niezmieniony tekst + niezmieniony model = brak nowego wywołania embeddingu.",
        "subs": {
          "reindex": "200 000 chunków · 1200 edytowanych"
        },
        "metrics": [
          {
            "label": "Embeddingi / noc",
            "value": "200 000 → 1200"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Powtarzane pytania też pomijają embedding",
        "text": [
          "Ten sam cache obsługuje zapytania na żywo. „Gdzie jest moje zamówienie?” przychodzi około 3000 razy dziennie, słowo w słowo. Po pierwszym razie jego wektor to <b>cache hit</b>: wyszukanie trwające około 1 ms zamiast wywołania przez sieć.",
          "Krok embeddingu jest mały, ale jest w każdym żądaniu."
        ],
        "metrics": [
          {
            "label": "To samo brzmienie / dzień",
            "value": "≈ 3000"
          },
          {
            "label": "Embedding przy hit",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "P",
          "hash",
          "wektor"
        ],
        "callout": "hash(„gdzie jest moje zamówienie?” + embed-v3) → hit"
      },
      {
        "title": "Nowy model embeddingów? Od zera",
        "text": [
          "Zespół przechodzi na embed-v4. Jego wektory żyją w innej przestrzeni, więc mieszanie ich ze starymi wektorami v3 po cichu zepsułoby wyszukiwanie.",
          "Ponieważ nazwa modelu jest częścią klucza, każde wyszukanie daje miss i indeks jest przebudowywany raz. To <b>invalidation</b>: cache opróżnia się z właściwego powodu."
        ],
        "takeaway": "Umieść nazwę modelu w kluczu cache, inaczej stare wektory przeciekną do nowego indeksu.",
        "subs": {
          "embed": "embed-v4 · nowa przestrzeń"
        },
        "metrics": [
          {
            "label": "Embeddingi dziś w nocy",
            "value": "200 000"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "To samo znaczenie, ta sama odpowiedź, bez LLM",
        "text": [
          "Teraz większa wygrana. <b>Cache semantyczny</b> zapisuje wektor każdego pytania obok końcowej odpowiedzi. „Gdzie jest moja paczka?” ma 0,97 z zapisanym „Gdzie jest moje zamówienie?”.",
          "To powyżej progu 0,95, więc zapisana odpowiedź wraca w około 20 ms, bez retrievalu i bez wywołania LLM."
        ],
        "subs": {
          "user": "„Gdzie jest moja paczka?”"
        },
        "metrics": [
          {
            "label": "Opóźnienie",
            "value": "2 s → 20 ms"
          },
          {
            "label": "Koszt przy hit",
            "value": "0 $"
          }
        ],
        "flows": [
          "P",
          "wektor",
          "0,97 ✓",
          "odpowiedź"
        ]
      },
      {
        "title": "Podobne to nie to samo",
        "text": [
          "Klient pisze „Nie anuluj mojego zamówienia”. Ma 0,96 z zapisanym „Anuluj moje zamówienie”, bo słowa są niemal identyczne. Cache zwraca odpowiedź o anulowaniu. To <b>fałszywy hit</b>.",
          "Odpowiedzi osobiste wyciekają tak samo: numer przesyłki Anny nigdy nie może trafić do Bena."
        ],
        "subs": {
          "user": "„Nie anuluj mojego zamówienia”"
        },
        "metrics": [
          {
            "label": "Podobieństwo",
            "value": "0,96"
          }
        ],
        "flows": [
          "P",
          "0,96 ✗",
          "błąd"
        ],
        "callout": "Z cache: „Twoje zamówienie zostało anulowane.”"
      },
      {
        "title": "Sprzedaj oszczędności, pokaż ryzyko",
        "text": [
          "Ustal zasady przed włączeniem: dostrój próg na prawdziwych parach z logów, kluczuj odpowiedzi osobiste per użytkownik, pomijaj cache dla akcji typu anulowanie czy zwrot i daj każdemu wpisowi <b>TTL</b> (24 godziny), by nieaktualne odpowiedzi wygasały.",
          "Potem pokaż klientowi obie liczby: hit rate i zaoszczędzone pieniądze, obok odsetka błędnych hitów."
        ],
        "takeaway": "Cache'uj wektory śmiało; odpowiedzi ostrożnie, i raportuj hit rate obok odsetka błędnych hitów.",
        "subs": {
          "user": "„Gdzie jest moje zamówienie?”"
        },
        "metrics": [
          {
            "label": "Hit rate",
            "value": "30%"
          },
          {
            "label": "Oszczędność / dzień",
            "value": "≈ 120 $"
          },
          {
            "label": "Błędne hity",
            "value": "≈ 0,2%"
          }
        ],
        "flows": [
          "wektor",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bank dodaje cache semantyczny do bota FAQ. Klient wpisuje „Proszę NIE zamykać mojego konta” i dostaje „Rozpoczęto zamykanie Twojego konta.” Jaka poprawka jest najlepsza?",
        "options": [
          "Obniżyć próg z 0,95 do 0,85, żeby więcej pytań trafiało",
          "Skrócić TTL z 24 godzin do 1 godziny",
          "Pomijać cache dla żądań akcji i dostroić próg na prawdziwych parach pytań z logów",
          "Usunąć też cache embeddingów"
        ],
        "why": "Zaprzeczenia ledwo przesuwają embedding, więc prawie duplikaty mogą znaczyć coś przeciwnego. Akcje powinny omijać cache, a próg trzeba ustalić na prawdziwych parach, nie na oko."
      },
      {
        "q": "Zespół przechodzi na nowy model embeddingów, ale klucz cache embeddingów to tylko hash tekstu chunka. Co się stanie przy następnej reindeksacji?",
        "options": [
          "Każdy chunk przejdzie embedding nowym modelem",
          "Wektory starego modelu są używane obok wektorów zapytań nowego modelu, a jakość wyszukiwania spada bez żadnego błędu",
          "Baza wektorowa odrzuca stare wektory",
          "Nic: embeddingi tego samego tekstu są identyczne we wszystkich modelach"
        ],
        "why": "Każdy model ma własną przestrzeń wektorową. Bez nazwy modelu w kluczu cache dalej serwuje wektory ze starej przestrzeni."
      }
    ]
  }
});
