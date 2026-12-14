// Français: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "agent-harness": {
    "title": "Le harness : tout ce qui entoure le modèle",
    "summary": "Construire la boucle, le contexte, les outils, les permissions et les contrôles qui font d'un LLM un agent fiable.",
    "nodes": {
      "user": {
        "label": "Analyste ops",
        "sub": "« Pourquoi 40 commandes bloquées à Memphis ? »"
      },
      "loop": {
        "label": "Boucle d'agent",
        "sub": "votre code : appeler, agir, répéter",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "choisit l'action suivante"
      },
      "ctx": {
        "label": "Context builder",
        "sub": "instructions, specs d'outils, historique"
      },
      "perm": {
        "label": "Contrôle d'accès",
        "sub": "lecture seule par défaut"
      },
      "tools": {
        "label": "Outils",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Vérificateur",
        "sub": "la réponse colle-t-elle aux lignes ?"
      }
    },
    "edges": {
      "u-l": "question",
      "l-m": "contexte",
      "m-l": "action",
      "c-m": "assemblé",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "ok",
      "t-l": "résultat",
      "l-v": "brouillon",
      "v-l": "à corriger",
      "l-u": "réponse"
    },
    "steps": [
      {
        "title": "Le modèle est une boîte, pas le produit",
        "text": [
          "Un client logistique veut un agent qui explique les commandes bloquées. Un LLM seul ne fait que transformer du texte en texte : il ne peut ni interroger la base de l'entrepôt ni vérifier son propre travail.",
          "Le code autour du modèle s'appelle le <b>harness</b>. En son cœur se trouve une boucle : envoyer le contexte au modèle, récupérer une action, l'exécuter, recommencer. La plupart des problèmes de qualité d'un agent sont des problèmes de harness."
        ],
        "takeaway": "Agent = modèle + harness. C'est surtout le harness que vous concevez.",
        "flows": [
          "Q",
          "ctx",
          "act"
        ]
      },
      {
        "title": "Contexte : décider de ce que voit le modèle à chaque tour",
        "text": [
          "À chaque tour, le harness reconstruit le prompt : instructions système, descriptions d'outils, conversation jusqu'ici et résultats d'outils précédents.",
          "Les longues enquêtes débordent de la fenêtre, alors le context builder élague les anciennes sorties d'outils et tient un court résumé à jour. Ce que vous laissez de côté compte autant que ce que vous mettez."
        ],
        "metrics": [
          {
            "label": "Budget de contexte",
            "value": "30k tokens"
          },
          {
            "label": "Sortie d'outils brute",
            "value": "85k tokens"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Outils : laisser le modèle agir, puis lui renvoyer les résultats",
        "text": [
          "Le modèle n'exécute pas de SQL. Il répond par un tool call structuré comme <code>sql_query(...)</code> ; le harness l'exécute et ajoute le résultat au prompt suivant.",
          "C'est cette boucle qui en fait un agent. La question de l'analyste a pris 6 tours : trouver les commandes, consulter leurs expéditions, repérer un blocage transporteur, confirmer la date."
        ],
        "metrics": [
          {
            "label": "Tours",
            "value": "6"
          }
        ],
        "flows": [
          "appel",
          "SQL",
          "lignes"
        ]
      },
      {
        "title": "Permissions : le harness décide de ce qui est autorisé",
        "text": [
          "Chaque tool call passe désormais par un contrôle d'accès. Les lectures passent librement ; <code>send_email</code> exige un clic humain ; tout ce qui écrit dans le système de commandes n'est tout simplement pas proposé.",
          "Le jour où le modèle a proposé un <code>UPDATE</code> pour « débloquer » les commandes, le contrôle l'a refusé. La sécurité vit dans du code que vous contrôlez, pas dans une ligne polie du prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Bloqué : cet agent n'a pas d'accès en écriture"
      },
      {
        "title": "Vérification : contrôler avant de répondre",
        "text": [
          "Avant de répondre, le brouillon passe par un vérificateur : les chiffres de la réponse correspondent-ils aux lignes renvoyées par les requêtes ? Les 40 commandes sont-elles toutes prises en compte ?",
          "Le premier brouillon parlait de 38 commandes. Le vérificateur l'a renvoyé, l'agent a relancé une requête, et le second brouillon est passé. Un contrôle bon marché attrape des erreurs que le modèle ne remarquera pas seul."
        ],
        "flows": [
          "brouillon",
          "38≠40"
        ]
      },
      {
        "title": "Conditions d'arrêt, puis réponse",
        "text": [
          "Une boucle a aussi besoin d'une sortie : une réponse finale qui passe le vérificateur, ou une limite stricte (ici 12 tours ou 0,50 $ par question), après laquelle elle rend la main à une personne.",
          "Quand les étapes sont connues à l'avance (classer, puis consulter, puis rédiger), des frameworks comme LangGraph permettent d'écrire la boucle comme un graphe explicite au lieu de laisser le modèle choisir chaque coup."
        ],
        "takeaway": "Un bon harness contrôle le contexte, les outils, les permissions, les vérifications et le moment de s'arrêter.",
        "metrics": [
          {
            "label": "Tours utilisés",
            "value": "8 sur 12"
          },
          {
            "label": "Coût",
            "value": "0,11 $"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agent essaie parfois de modifier des commandes alors que le prompt dit « n'écris jamais dans la base ». Quelle est la correction la plus fiable ?",
        "options": [
          "Répéter l'instruction en majuscules",
          "Retirer les outils d'écriture ou les bloquer dans le contrôle d'accès du harness",
          "Passer à un modèle plus grand",
          "Baisser la température à 0"
        ],
        "why": "Les prompts sont des suggestions. Un outil que l'agent ne peut pas appeler, ou un contrôle en code qui le refuse, est une garantie."
      },
      {
        "q": "Pourquoi le harness reconstruit-il et élague-t-il le contexte à chaque tour ?",
        "options": [
          "Parce que le modèle oublie les définitions d'outils après chaque appel",
          "Pour rester dans la fenêtre de contexte et garder en vue les informations les plus utiles",
          "Parce que les API ne facturent que le premier tour",
          "Pour rendre la réponse plus créative"
        ],
        "why": "Les résultats d'outils s'accumulent vite. Le harness décide de ce qui reste en vue, pour que le modèle ait ce qu'il lui faut sans déborder de la fenêtre."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Un agent de code dans le dépôt d'un client",
    "summary": "Regardez un agent de code explorer, planifier, modifier et tester jusqu'à un changement relu, dans une base de code inconnue.",
    "nodes": {
      "fde": {
        "label": "Vous (FDE)",
        "sub": "« Ajoute un endpoint d'éligibilité au retour »"
      },
      "agent": {
        "label": "Agent de code",
        "sub": "boucle à la Claude Code"
      },
      "repo": {
        "label": "Dépôt client",
        "sub": "180k lignes de Django"
      },
      "plan": {
        "label": "Plan",
        "sub": "3 fichiers, 1 migration, 6 tests"
      },
      "edit": {
        "label": "Modifier",
        "sub": "remplacements ciblés"
      },
      "tests": {
        "label": "Lanceur de tests",
        "sub": "pytest, 412 tests"
      },
      "diff": {
        "label": "Diff à relire",
        "sub": "+184 / -12 lignes"
      }
    },
    "edges": {
      "f-a": "tâche",
      "a-r": "chercher, lire",
      "a-p": "propose",
      "p-e": "appliquer",
      "e-t": "lancer",
      "t-e": "échecs",
      "t-d": "tout vert",
      "d-f": "relecture"
    },
    "steps": [
      {
        "title": "Jour 2 chez un nouveau client, code inconnu",
        "text": [
          "Un distributeur demande une API qui indique au bot de support si une commande peut encore être retournée. Sa base de code fait 180 000 lignes que vous n'avez jamais vues.",
          "Vous confiez la tâche à un agent de code qui tourne dans votre terminal. Il a le même genre de harness que n'importe quel agent : un modèle dans une boucle, avec des outils pour chercher, lire, modifier et lancer des commandes."
        ],
        "takeaway": "Un agent de code est un agent dont les outils sont votre shell et vos fichiers.",
        "flows": [
          "tâche"
        ]
      },
      {
        "title": "Explorer avant de toucher à quoi que ce soit",
        "text": [
          "L'agent commence par chercher dans le dépôt (<code>grep</code> sur « return », liste de l'app <code>orders/</code>) et ne lit que les fichiers qui comptent, au lieu de tout charger dans le contexte.",
          "Il lit aussi le fichier de notes que l'équipe tient pour les agents, qui indique comment lancer les tests et quels patterns suivre."
        ],
        "metrics": [
          {
            "label": "Fichiers lus",
            "value": "14 sur 2 300"
          }
        ],
        "flows": [
          "grep",
          "fichier"
        ],
        "callout": "Notes : « tests avec make test ; la logique va dans services/ »"
      },
      {
        "title": "Planifier, et laisser l'humain valider",
        "text": [
          "L'agent rédige un plan court : une nouvelle fonction de service, une vue, une route URL, une migration pour un champ <code>return_window_days</code>, et six tests.",
          "Vous le lisez en 30 secondes et corrigez un point : les articles soldés ne sont jamais retournables. Corriger un plan coûte bien moins cher que corriger 200 lignes de code."
        ],
        "subs": {
          "plan": "3 fichiers, 1 migration, 7 tests (+ règle soldes)"
        },
        "flows": [
          "plan"
        ]
      },
      {
        "title": "Modifier par petits changements ciblés",
        "text": [
          "L'agent modifie en remplaçant des extraits exacts dans des fichiers précis plutôt qu'en réécrivant des fichiers entiers. Les petites modifications sont faciles à relire et cassent rarement du code sans rapport."
        ],
        "metrics": [
          {
            "label": "Fichiers modifiés",
            "value": "5"
          }
        ],
        "flows": [
          "modif"
        ]
      },
      {
        "title": "Lancer les tests et lire les échecs",
        "text": [
          "L'agent lance lui-même la suite de tests. Deux tests échouent : il a comparé une date avec fuseau horaire à une date naïve.",
          "Il lit la traceback, corrige la comparaison et relance. Ce cycle modifier, tester, corriger, c'est là que les agents de code méritent leur place : la suite de tests est le vérificateur."
        ],
        "subs": {
          "tests": "410 réussis, 2 en échec"
        },
        "flows": [
          "lancer",
          "2 ✗"
        ]
      },
      {
        "title": "Tout vert au deuxième essai",
        "text": [
          "Après la correction, les 419 tests passent, y compris les 7 nouveaux. Si le dépôt n'avait pas de tests, votre premier travail serait de faire écrire des tests à l'agent, car sans vérificateur la boucle n'a rien pour se guider."
        ],
        "subs": {
          "tests": "419 réussis"
        },
        "metrics": [
          {
            "label": "Lancements",
            "value": "2"
          },
          {
            "label": "Durée",
            "value": "11 min"
          }
        ],
        "flows": [
          "lancer"
        ]
      },
      {
        "title": "Vous relisez le diff ; le changement vous appartient",
        "text": [
          "L'agent rend un diff. Vous le lisez comme la pull request d'un collègue, vérifiez la règle des soldes, et le soumettez au processus de revue du client.",
          "C'est ainsi qu'un FDE livre un prototype fonctionnel en quelques jours : l'agent tape et fait tourner la boucle de tests, vous apportez le jugement et le contexte client."
        ],
        "takeaway": "Explorer, planifier, modifier, tester, relire : l'humain valide le plan et le diff.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le dépôt du client n'a presque aucun test automatisé. Que faire avant de demander un gros changement à l'agent ?",
        "options": [
          "Rien, le modèle peut vérifier son propre code en le lisant",
          "Faire d'abord écrire à l'agent des tests du comportement actuel, pour que la boucle ait un vérificateur",
          "Utiliser une fenêtre de contexte plus grande pour qu'il lise tout le dépôt",
          "Désactiver l'étape de plan pour gagner du temps"
        ],
        "why": "La boucle modifier-tester-corriger ne fonctionne que si quelque chose peut dire à l'agent qu'il se trompe. Les tests sont ce signal."
      }
    ]
  }
});
