// Polski: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Musisz to znać",
      "phase": "Poznaj",
      "intro": [
        "Zanim wejdziemy w szczegóły, musisz znać sześć słów, które padają w każdej rozmowie o AI Engineering:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agent",
        "• Fine-tuning",
        "• Kwantyzacja",
        "Wszystkie sześć w jednym filmie: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Jako FDE usłyszysz te sześć słów już na pierwszym spotkaniu z klientem. Klienci zapytają: „Użyć RAG czy fine-tuningu?”, „Czy agent może to za nas zrobić?”, „Czy możemy uruchomić model na własnych serwerach?”. Teraz znasz ogólny obraz. W kolejnych krokach poznasz każde z tych pojęć dogłębnie, jedno po drugim, żeby odpowiadać na takie pytania z pewnością."
      ]
    },
    "step-1": {
      "title": "Podstawy AI i Machine Learningu",
      "phase": "Poznaj narzędzia",
      "intro": [
        "W tym kroku poznasz podstawy Machine Learningu, które musi znać każdy FDE, żeby rozmawiać z zespołami danych, rozumieć dane klienta i mierzyć, czy model jest dobry, czy zły. Praktycznie i konkretnie."
      ]
    },
    "step-2": {
      "title": "Jak działają LLM-y",
      "phase": "Poznaj narzędzia",
      "intro": [
        "W tym kroku zobaczysz, jak LLM działa od środka, jak generuje tekst i gdzie zawodzi. FDE musi umieć wytłumaczyć klientowi, dlaczego model halucynował, dlaczego zapomniał coś z długiego dokumentu i dlaczego odpowiedzi chwilę trwają."
      ]
    },
    "step-3": {
      "title": "Wybór właściwego modelu dla klienta",
      "phase": "Poznaj narzędzia",
      "intro": [
        "W tym kroku przekonasz się, że nie ma jednego najlepszego modelu. Właściwy wybór zależy od zadania klienta, budżetu, wymagań co do opóźnień i tego, dokąd wolno wysyłać jego dane. Poznasz rodzaje modeli i nauczysz się wybierać między nimi."
      ]
    },
    "step-4": {
      "title": "Prompt Engineering i Context Engineering",
      "phase": "Prototypuj",
      "intro": [
        "W tym kroku poznasz najszybszy i najtańszy sposób na lepsze wyniki dla klienta: lepsze instrukcje i lepszy kontekst dla modelu. W większości wdrożeń FDE to właśnie stąd przychodzi pierwszy duży sukces."
      ]
    },
    "step-5": {
      "title": "RAG na danych klienta",
      "phase": "Prototypuj",
      "intro": [
        "W tym kroku nauczysz się, jak sprawić, by LLM odpowiadał na pytania na podstawie dokumentów, zgłoszeń, wiki i baz danych klienta. RAG to rzecz, którą FDE buduje najczęściej, więc przejdziesz od podstaw wyszukiwania wektorowego aż po zaawansowany retrieval.",
        "Jeśli chcesz szybkiego wprowadzenia do RAG przed startem, obejrzyj: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "Agenci AI i integracja narzędzi",
      "phase": "Prototypuj",
      "intro": [
        "W tym kroku zobaczysz, jak LLM przechodzi od odpowiadania na pytania do wykonywania realnej pracy w systemach klienta: wywołuje jego API, czyta jego narzędzia i kończy zadania wieloetapowe. Zaczniesz od jednego agenta, a skończysz na systemach, w których współpracuje wielu agentów."
      ]
    },
    "step-7": {
      "title": "Agentic Engineering i szybkie budowanie z coding agentami",
      "phase": "Prototypuj",
      "intro": [
        "W tym kroku poznasz praktyki inżynierskie budowania niezawodnych agentów, frameworki, które spotkasz u klientów, oraz to, jak działają coding agenci. Od FDE oczekuje się działającego prototypu w kilka dni, a coding agenci to duża część tego, jak to się udaje."
      ]
    },
    "step-8": {
      "title": "Ewaluacja i obserwowalność: udowodnij wartość klientowi",
      "phase": "Udowodnij wartość",
      "intro": [
        "W tym kroku nauczysz się mierzyć, czy system naprawdę dobrze działa, i widzieć, co robi na produkcji. Dla FDE evale nie są opcjonalne. To dzięki nim udowadniasz wartość, wyłapujesz regresje i dostajesz od klienta zgodę na start produkcyjny."
      ]
    },
    "step-9": {
      "title": "Bezpieczeństwo AI, ochrona i zaufanie",
      "phase": "Wzmocnij",
      "intro": [
        "W tym kroku nauczysz się, jak utrzymać system AI w bezpiecznym stanie w środowisku klienta. Klientom enterprise bardzo na tym zależy: co model może powiedzieć, co może zrobić i jak atakujący mogą próbować go złamać."
      ]
    },
    "step-10": {
      "title": "Opóźnienia i koszty na produkcji",
      "phase": "Wzmocnij",
      "intro": [
        "W tym kroku nauczysz się, jak sprawić, by LLM-y działały szybciej i taniej. Demo, które odpowiada 10 sekund albo kosztuje za dużo na użytkownika, nigdy nie trafi na produkcję. Zobaczysz, co dzieje się podczas inferencji, jakie techniki ją przyspieszają i jakie silniki serwujące klient może uruchomić na własnych serwerach."
      ]
    },
    "step-11": {
      "title": "Fine-tuning i dostosowywanie modeli",
      "phase": "Wzmocnij",
      "intro": [
        "W tym kroku dowiesz się, co robić, gdy prompting i RAG nie wystarczają: gdy klient potrzebuje konkretnego stylu, formatu lub zachowania dziedzinowego albo chce mniejszego i tańszego modelu dorównującego większemu. FDE musi wiedzieć, kiedy fine-tuning to dobry wybór, a kiedy nie."
      ]
    },
    "step-12": {
      "title": "Projektowanie systemów AI i infrastruktura",
      "phase": "Wdrażaj",
      "intro": [
        "W tym kroku nauczysz się projektować kompletny system AI od początku do końca i decydować, gdzie go uruchomić. FDE musi umieć usiąść z architektami klienta, narysować cały system na tablicy i doradzić, gdzie powinien działać: w chmurze, na ich własnych GPU czy na urządzeniu.",
        "Projektowanie systemów AI krok po kroku: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Przypadek klienta: głosowy agent AI w czasie rzeczywistym",
      "phase": "Dostarcz realny przypadek",
      "intro": [
        "W tym kroku zobaczysz, jak wszystko łączy się w jednym z najczęściej zamawianych wdrożeń: głosowym agencie AI działającym w czasie rzeczywistym, do obsługi klienta, sprzedaży lub umawiania terminów. Dotyka modeli, agentów, narzędzi, opóźnień, streamingu i projektowania systemu naraz, co czyni go idealnym projektem FDE end-to-end."
      ]
    },
    "step-14": {
      "title": "Przygotuj się do rozmów rekrutacyjnych na Forward Deployed Engineera",
      "phase": "Zdobądź pracę",
      "intro": [
        "Skoro przeszedłeś już wszystko, od podstaw AI po dostarczenie systemu produkcyjnego u klienta, czas przygotować się do rozmów rekrutacyjnych.",
        "Rozmowy na FDE zwykle sprawdzają trzy rzeczy:",
        "• Kodowanie z agentami AI: praktyczne, realne programowanie z coding agentami AI, by zbudować, zdebugować i dostarczyć funkcję end-to-end. Krok 7 omawia sposób pracy; dwie lekcje w tym kroku ćwiczą pozostałe dwie rundy, więc tę ćwicz na prawdziwym repo.",
        "• Projektowanie systemów AI: zaprojektowanie systemu RAG, agenta lub agenta głosowego dla konkretnego problemu klienta, z kompromisami między jakością, opóźnieniem, kosztem i bezpieczeństwem. Przygotowują do tego kroki 5–13 oraz przewodnik [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design).",
        "• Scenariusze klienckie: dostajesz mglisty problem biznesowy i musisz zadać właściwe pytania, zdefiniować sukces, wybrać podejście i prosto je wyjaśnić. Przygotowują do tego krok 0 i krok 8.",
        "Dołącz do programu [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) w Outcome School, żeby nauczyć się tego wszystkiego."
      ]
    }
  }
});
