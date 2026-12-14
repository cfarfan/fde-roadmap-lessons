// Français: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "Les six mots de votre première réunion client",
    "summary": "LLM, RAG, fine-tuning, MCP, agent, quantification : les questions d'une banque, un système qui grandit.",
    "nodes": {
      "user": {
        "label": "Chargé de prêts",
        "sub": "dans une banque moyenne"
      },
      "app": {
        "label": "Assistant prêts",
        "sub": "l'app que vous construisez",
        "tag": "votre code"
      },
      "llm": {
        "label": "LLM",
        "sub": "lit et écrit du texte"
      },
      "rag": {
        "label": "Base de politiques",
        "sub": "3 000 PDF, cherchés à chaque question",
        "tag": "RAG"
      },
      "ft": {
        "label": "Entraînement",
        "sub": "800 notes validées",
        "tag": "fine-tuning"
      },
      "mcp": {
        "label": "Serveur MCP",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "Core banking",
        "sub": "système existant"
      },
      "quant": {
        "label": "Copie quantifiée",
        "sub": "poids 16 bits → 4 bits",
        "tag": "quantification"
      }
    },
    "edges": {
      "u-a": "question",
      "a-l": "prompt",
      "l-a": "réponse",
      "r-a": "meilleurs passages",
      "f-l": "nouvelles habitudes",
      "a-m": "tool call",
      "m-c": "API",
      "q-l": "même modèle, plus petit"
    },
    "steps": [
      {
        "title": "LLM : « L'IA peut-elle lire nos dossiers de prêt ? »",
        "text": [
          "Vous entrez dans une banque. Le responsable du crédit demande : « L'IA peut-elle résumer un dossier de prêt de 40 pages en une minute ? » C'est un travail pour un <b>LLM</b>, un grand modèle de langage entraîné sur d'énormes quantités de texte pour prédire le mot suivant.",
          "Votre app envoie le dossier et une instruction sous forme de prompt ; le modèle renvoie un résumé. Tout le reste de cet écran est construit autour de cet unique appel."
        ],
        "takeaway": "Un LLM transforme un prompt en texte. Il ne sait que ce qu'il a appris à l'entraînement, plus ce que vous lui envoyez.",
        "metrics": [
          {
            "label": "Dossier de prêt",
            "value": "40 pages"
          },
          {
            "label": "Résumé",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "dossier",
          "prompt",
          "résumé"
        ]
      },
      {
        "title": "RAG : « Peut-il répondre à partir de NOS politiques ? »",
        "text": [
          "Question suivante : « Va-t-il respecter notre politique de crédit ? » Le modèle n'a jamais vu les 3 000 PDF internes de la banque. <b>RAG</b> (retrieval-augmented generation, génération augmentée par la recherche) règle ça : on cherche d'abord dans la bibliothèque, on colle les quelques passages pertinents dans le prompt, puis on pose la question.",
          "Rien n'est réentraîné. Mettez à jour un PDF aujourd'hui et les réponses changent aujourd'hui."
        ],
        "takeaway": "RAG donne au modèle, au moment de la question, des connaissances sur lesquelles il n'a jamais été entraîné.",
        "flows": [
          "4 passages",
          "prompt"
        ],
        "callout": "Le prompt inclut : politique de crédit §7.3, endettement max 43%"
      },
      {
        "title": "Fine-tuning : « Ne faudrait-il pas plutôt l'entraîner sur nos données ? »",
        "text": [
          "Quelqu'un pose toujours la question. Le <b>fine-tuning</b> poursuit l'entraînement d'un modèle sur vos exemples, ici 800 notes de crédit rédigées par des chargés seniors, pour qu'il adopte leur format et leur ton.",
          "Il change <em>la façon</em> dont le modèle écrit, pas de manière fiable <em>les faits</em> qu'il connaît. Pour des faits qui changent, RAG l'emporte ; pour un style constant ou une tâche étroite, le fine-tuning peut aider."
        ],
        "takeaway": "RAG pour les connaissances, fine-tuning pour le comportement.",
        "subs": {
          "llm": "écrit dans le style maison"
        },
        "metrics": [
          {
            "label": "Exemples d'entraînement",
            "value": "800"
          },
          {
            "label": "Faits appris",
            "value": "peu fiable"
          }
        ],
        "flows": [
          "poids"
        ]
      },
      {
        "title": "MCP : « Peut-il consulter le compte du client ? »",
        "text": [
          "Le chargé veut des chiffres en direct : solde actuel, prêts en cours. Ils se trouvent dans le core banking, pas dans des documents.",
          "<b>MCP</b> (Model Context Protocol) est une manière standard d'exposer des outils à une app d'IA. Vous écrivez un serveur MCP avec des outils comme <code>get_account</code>, et toute app compatible MCP peut les appeler."
        ],
        "takeaway": "MCP est la prise entre l'app du modèle et les systèmes du client.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Solde 18 240 $ · 2 prêts en cours"
      },
      {
        "title": "Agent : « Peut-il faire tout l'examen du dossier ? »",
        "text": [
          "La banque veut maintenant plus que des réponses : « Vérifie le compte, compare-le à la politique et rédige la note de décision. » Un <b>agent</b> est un LLM dans une boucle qui choisit l'action suivante, appelle un outil, lit le résultat et recommence jusqu'à ce que la tâche soit finie.",
          "Mêmes pièces qu'avant ; la différence, c'est que le modèle décide de l'ordre des étapes. Un humain approuve toujours la note finale."
        ],
        "takeaway": "Agent = LLM + outils + une boucle. Puissant, et plus difficile à tester.",
        "subs": {
          "app": "boucle : planifier → agir → vérifier"
        },
        "flows": [
          "planifier",
          "agir",
          "vérifier",
          "suivant"
        ],
        "callout": "Plan : 1 get_account · 2 lire §7.3 · 3 calculer DTI 39% · 4 rédiger la note"
      },
      {
        "title": "Quantification : « Peut-on le faire tourner sur nos serveurs ? »",
        "text": [
          "La conformité exige que les données clients ne quittent pas la banque. Vous hébergez donc un modèle open source sur site. En précision 16 bits, un modèle de 70 milliards de paramètres demande environ 140 Go de mémoire GPU.",
          "La <b>quantification</b> stocke chaque poids sur moins de bits. En 4 bits, il faut environ 40 Go et le modèle tient sur un seul GPU, avec une légère perte de qualité que vous mesurez au lieu de la supposer."
        ],
        "takeaway": "La quantification échange un peu de précision contre beaucoup moins de mémoire et de coût.",
        "metrics": [
          {
            "label": "16 bits",
            "value": "≈ 140 Go"
          },
          {
            "label": "4 bits",
            "value": "≈ 40 Go"
          },
          {
            "label": "Qualité",
            "value": "−1 à 2 pts"
          }
        ],
        "flows": [
          "4 bits"
        ]
      },
      {
        "title": "Six mots, un système",
        "text": [
          "Chaque première réunion se ramène à ce schéma. Le LLM est le moteur ; RAG lui apporte les connaissances ; le fine-tuning façonne ses habitudes ; MCP le relie aux systèmes ; un agent lui permet d'agir ; la quantification l'adapte au matériel.",
          "Votre travail de FDE : entendre la question du client et savoir quelle boîte elle concerne vraiment. Le reste de la roadmap approfondit chacune d'elles."
        ],
        "takeaway": "Écoutez la question, montrez la boîte."
      }
    ],
    "quiz": [
      {
        "q": "La banque dit : « Le modèle ne connaît pas notre nouvelle grille tarifaire 2026, qui change chaque trimestre. » Que proposez-vous en premier ?",
        "options": [
          "Faire du fine-tuning sur la grille tarifaire",
          "RAG sur les documents tarifaires actuels",
          "Quantifier le modèle",
          "Passer à un agent"
        ],
        "why": "Les faits qui changent relèvent du retrieval. Mettre à jour un document est instantané ; réentraîner chaque trimestre est lent et ne mémorise pas les faits de façon fiable."
      },
      {
        "q": "La conformité exige que le modèle tourne sur l'unique serveur GPU de la banque. Quel mot compte le plus ?",
        "options": [
          "MCP",
          "RAG",
          "Quantification",
          "Fine-tuning"
        ],
        "why": "La quantification réduit la mémoire nécessaire à un modèle, pour qu'un grand modèle open source tienne sur le matériel que le client possède déjà."
      }
    ]
  }
});
