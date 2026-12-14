// Polski: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "Sześć słów z pierwszego spotkania z klientem",
    "summary": "LLM, RAG, fine-tuning, MCP, agent, kwantyzacja: pytania jednego banku, jeden rosnący system.",
    "nodes": {
      "user": {
        "label": "Doradca kredytowy",
        "sub": "w średnim banku"
      },
      "app": {
        "label": "Asystent kredytowy",
        "sub": "aplikacja, którą budujesz",
        "tag": "twój kod"
      },
      "llm": {
        "label": "LLM",
        "sub": "czyta i pisze tekst"
      },
      "rag": {
        "label": "Baza procedur",
        "sub": "3000 PDF-ów, szukane per pytanie",
        "tag": "RAG"
      },
      "ft": {
        "label": "Trening",
        "sub": "800 zatwierdzonych notatek",
        "tag": "fine-tuning"
      },
      "mcp": {
        "label": "Serwer MCP",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "System bankowy",
        "sub": "istniejący system"
      },
      "quant": {
        "label": "Kopia skwantyzowana",
        "sub": "wagi 16-bit → 4-bit",
        "tag": "kwantyzacja"
      }
    },
    "edges": {
      "u-a": "pytanie",
      "a-l": "prompt",
      "l-a": "odpowiedź",
      "r-a": "top fragmenty",
      "f-l": "nowe nawyki",
      "a-m": "tool call",
      "m-c": "API",
      "q-l": "ten sam model, mniejszy"
    },
    "steps": [
      {
        "title": "LLM: „Czy AI przeczyta nasze akta kredytowe?”",
        "text": [
          "Wchodzisz do banku. Szef działu kredytów pyta: „Czy AI streści 40-stronicowe akta kredytowe w minutę?”. To zadanie dla <b>LLM</b>, dużego modelu językowego wytrenowanego na ogromnych ilościach tekstu, by przewidywać kolejne słowo.",
          "Twoja aplikacja wysyła plik i instrukcję jako prompt; model odsyła streszczenie. Wszystko inne na tym ekranie jest zbudowane wokół tego jednego wywołania."
        ],
        "takeaway": "LLM zamienia prompt w tekst. Wie tylko to, na czym go wytrenowano, plus to, co mu wyślesz.",
        "metrics": [
          {
            "label": "Akta kredytowe",
            "value": "40 stron"
          },
          {
            "label": "Streszczenie",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "plik",
          "prompt",
          "streszczenie"
        ]
      },
      {
        "title": "RAG: „Czy odpowie na podstawie NASZYCH procedur?”",
        "text": [
          "Kolejne pytanie: „Czy będzie przestrzegać naszej polityki kredytowej?”. Model nigdy nie widział 3000 wewnętrznych PDF-ów banku. <b>RAG</b> (retrieval-augmented generation) to naprawia: najpierw przeszukaj bazę, wklej kilka trafnych fragmentów do promptu, potem zadaj pytanie.",
          "Nic nie jest trenowane od nowa. Zaktualizujesz PDF dziś, odpowiedzi zmienią się dziś."
        ],
        "takeaway": "RAG daje modelowi wiedzę, na której nigdy nie był trenowany, w chwili pytania.",
        "flows": [
          "4 fragmenty",
          "prompt"
        ],
        "callout": "Prompt zawiera teraz: polityka kredytowa §7.3, maks. DTI 43%"
      },
      {
        "title": "Fine-tuning: „Może lepiej wytrenować go na naszych danych?”",
        "text": [
          "Ktoś zawsze o to pyta. <b>Fine-tuning</b> kontynuuje trening modelu na twoich przykładach, tu 800 notatkach kredytowych napisanych przez starszych doradców, więc model przejmuje ich format i ton.",
          "Zmienia to, <em>jak</em> model pisze, a nie w niezawodny sposób <em>jakie fakty</em> zna. Dla zmieniających się faktów wygrywa RAG; dla spójnego stylu lub wąskiego zadania fine-tuning może pomóc."
        ],
        "takeaway": "RAG do wiedzy, fine-tuning do zachowania.",
        "subs": {
          "llm": "pisze teraz w stylu notatek banku"
        },
        "metrics": [
          {
            "label": "Przykłady treningowe",
            "value": "800"
          },
          {
            "label": "Wyuczone fakty",
            "value": "niepewne"
          }
        ],
        "flows": [
          "wagi"
        ]
      },
      {
        "title": "MCP: „Czy sprawdzi konto klienta?”",
        "text": [
          "Doradca chce bieżących liczb: aktualne saldo, otwarte kredyty. Te są w systemie core banking, nie w dokumentach.",
          "<b>MCP</b> (Model Context Protocol) to standardowy sposób udostępniania narzędzi aplikacji AI. Piszesz jeden serwer MCP z narzędziami takimi jak <code>get_account</code> i każda aplikacja obsługująca MCP może je wywołać."
        ],
        "takeaway": "MCP to wtyczka między aplikacją modelu a systemami klienta.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Saldo 18 240 $ · 2 otwarte kredyty"
      },
      {
        "title": "Agent: „Czy zrobi całą analizę sam?”",
        "text": [
          "Teraz bank chce czegoś więcej niż odpowiedzi: „Sprawdź konto, porównaj z polityką i przygotuj projekt notatki decyzyjnej”. <b>Agent</b> to LLM w pętli, który wybiera następną akcję, wywołuje narzędzie, czyta wynik i powtarza, aż zadanie będzie gotowe.",
          "Te same elementy co wcześniej; różnica polega na tym, że to model decyduje o kolejności kroków. Człowiek wciąż zatwierdza końcową notatkę."
        ],
        "takeaway": "Agent = LLM + narzędzia + pętla. Potężny i trudniejszy do testowania.",
        "subs": {
          "app": "pętla agenta: plan → akcja → sprawdź"
        },
        "flows": [
          "plan",
          "akcja",
          "sprawdź",
          "dalej"
        ],
        "callout": "Plan: 1 get_account · 2 czytaj §7.3 · 3 policz DTI 39% · 4 projekt notatki"
      },
      {
        "title": "Kwantyzacja: „Czy uruchomimy go na własnych serwerach?”",
        "text": [
          "Dział compliance mówi, że dane klientów nie mogą opuścić banku. Hostujesz więc otwarty model on-premises. Przy precyzji 16-bit model o 70B parametrów potrzebuje około 140 GB pamięci GPU.",
          "<b>Kwantyzacja</b> zapisuje każdą wagę na mniejszej liczbie bitów. Przy 4 bitach potrzeba około 40 GB i model mieści się na jednym GPU, z niewielkim spadkiem jakości, który mierzysz, a nie zakładasz."
        ],
        "takeaway": "Kwantyzacja wymienia odrobinę dokładności na dużo mniej pamięci i kosztów.",
        "metrics": [
          {
            "label": "16-bit",
            "value": "≈ 140 GB"
          },
          {
            "label": "4-bit",
            "value": "≈ 40 GB"
          },
          {
            "label": "Jakość",
            "value": "−1 do 2 pkt"
          }
        ],
        "flows": [
          "4-bit"
        ]
      },
      {
        "title": "Sześć słów, jeden system",
        "text": [
          "Każde pierwsze spotkanie da się nałożyć na ten obraz. LLM to silnik; RAG dostarcza mu wiedzę; fine-tuning kształtuje jego nawyki; MCP łączy go z systemami; agent pozwala mu działać; kwantyzacja pozwala zmieścić go na sprzęcie.",
          "Twoja praca jako FDE to usłyszeć pytanie klienta i wiedzieć, którego pudełka naprawdę dotyczy. Reszta roadmapy omawia dogłębnie każde z nich."
        ],
        "takeaway": "Usłysz pytanie, wskaż pudełko."
      }
    ],
    "quiz": [
      {
        "q": "Bank mówi: „Model nie zna naszej nowej tabeli opłat na 2026, która zmienia się co kwartał”. Co proponujesz najpierw?",
        "options": [
          "Fine-tuning modelu na tabeli opłat",
          "RAG na aktualnych dokumentach z opłatami",
          "Kwantyzację modelu",
          "Przejście na agenta"
        ],
        "why": "Zmieniające się fakty należą do retrievalu. Aktualizacja dokumentu działa od razu; trening co kwartał jest powolny i nie zapamiętuje faktów w niezawodny sposób."
      },
      {
        "q": "Compliance nalega, żeby model działał na jedynym własnym serwerze GPU banku. Które słowo jest tu najważniejsze?",
        "options": [
          "MCP",
          "RAG",
          "Kwantyzacja",
          "Fine-tuning"
        ],
        "why": "Kwantyzacja zmniejsza pamięć potrzebną modelowi, więc duży otwarty model zmieści się na sprzęcie, który klient już ma."
      }
    ]
  }
});
