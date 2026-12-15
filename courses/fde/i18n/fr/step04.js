// Français: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompts et exemples few-shot",
    "summary": "Faire passer un classifieur d'e-mails de 71% à 93% d'accuracy sans rien entraîner.",
    "nodes": {
      "email": {
        "label": "E-mail client",
        "sub": "« Conteneur MSKU 448 bloqué en douane à Rotterdam »"
      },
      "sys": {
        "label": "System prompt",
        "sub": "rôle · 6 files définies · règles · JSON seul"
      },
      "shots": {
        "label": "Exemples few-shot",
        "sub": "5 paires e-mail → étiquette"
      },
      "msg": {
        "label": "Message utilisateur",
        "sub": "le nouvel e-mail"
      },
      "llm": {
        "label": "LLM",
        "sub": "toujours le même modèle"
      },
      "out": {
        "label": "Sortie",
        "sub": "une étiquette de routage"
      },
      "eval": {
        "label": "Jeu d'eval",
        "sub": "200 e-mails étiquetés à la main"
      }
    },
    "edges": {
      "e-m": "collé",
      "l-o": "réponse",
      "o-e": "score"
    },
    "groups": {
      "prompt": "Ce que voit le modèle"
    },
    "steps": [
      {
        "title": "La tâche : router 1 800 e-mails par jour",
        "text": [
          "Un transitaire reçoit 1 800 e-mails clients par jour. Aujourd'hui, deux personnes lisent chacun d'eux et le rangent dans l'une de six files : retard, dommage, facturation, douane, réservation ou autre.",
          "Il vous demande un LLM pour faire ce tri. Avant que quiconque parle de fine-tuning, le FDE essaie d'abord le levier le moins cher : le prompt."
        ],
        "takeaway": "Le prompting est la première victoire la plus rapide et la moins chère dans la plupart des missions.",
        "metrics": [
          {
            "label": "E-mails / jour",
            "value": "1 800"
          },
          {
            "label": "Files",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-shot : simplement demander",
        "text": [
          "Le premier essai, en <b>zero-shot</b>, envoie seulement l'e-mail plus « Quelle file ? ». Le modèle comprend l'e-mail, mais les réponses dérivent : parfois une étiquette, parfois un paragraphe, parfois un nom de file qui n'existe pas.",
          "Sur 200 e-mails étiquetés à la main par l'équipe, il en classe 71% correctement, et votre parser échoue sur 9% des réponses."
        ],
        "subs": {
          "out": "« Il semble s'agir d'un retard, mais... »"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "71%"
          },
          {
            "label": "Non parsables",
            "value": "9%"
          }
        ],
        "flows": [
          "e-mail",
          "msg",
          "?"
        ]
      },
      {
        "title": "Ajouter un system prompt",
        "text": [
          "Le <b>system prompt</b> est l'instruction permanente envoyée avant chaque message. Ici, il dit : tu es un assistant de tri pour un transitaire ; voici les six files et ce que chacune signifie ; si deux s'appliquent, choisis celle qui demande une action en premier ; réponds par <code>{\"queue\": ..., \"shipment_id\": ...}</code> et rien d'autre.",
          "Même modèle, mêmes e-mails : l'accuracy grimpe à 84% et chaque réponse se parse."
        ],
        "subs": {
          "out": "{\"queue\": \"delay\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "84%"
          },
          {
            "label": "Non parsables",
            "value": "0%"
          }
        ],
        "flows": [
          "règles",
          "msg",
          "JSON"
        ]
      },
      {
        "title": "Montrer plutôt qu'expliquer : les exemples few-shot",
        "text": [
          "Les erreurs restantes sont des cas limites : un blocage en douane qui cause un retard doit aller en <em>douane</em>, car c'est la douane qui le débloque. Des règles en prose ratent cela ; des exemples l'enseignent.",
          "Vous ajoutez au prompt cinq vrais e-mails avec leur bonne étiquette. Le modèle en saisit le motif sur-le-champ. C'est l'<b>in-context learning</b> : aucun poids ne change."
        ],
        "subs": {
          "out": "{\"queue\": \"customs\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "93%"
          },
          {
            "label": "Taille du prompt",
            "value": "1 900 tokens"
          }
        ],
        "flows": [
          "5 ex.",
          "règles",
          "msg",
          "JSON"
        ]
      },
      {
        "title": "Choisissez les exemples comme des cas de test",
        "text": [
          "Le choix des exemples compte plus que leur nombre. Prenez-les parmi les <b>cas où le modèle s'est trompé</b>, couvrez chaque file et formatez-les exactement comme les vraies entrées.",
          "Si quatre exemples sur cinq disent « retard », le modèle se met à pencher vers « retard ». Au-delà de 5 à 10 bons exemples, chaque exemple de plus ajoute surtout des tokens et du coût."
        ],
        "takeaway": "Les bons exemples sont les cas difficiles, un par frontière ambiguë.",
        "subs": {
          "shots": "retard dû à la douane → douane · abîmé et en retard → dommage · facture contestée → facturation · ..."
        },
        "callout": "Équilibrés, difficiles et formatés comme le réel"
      },
      {
        "title": "Chaque changement de prompt est noté",
        "text": [
          "Les 200 e-mails étiquetés sont désormais votre <b>jeu d'eval</b>. Chaque modification du prompt est un changement versionné que vous relancez dessus : « ça semble mieux » devient « 84% → 93% ».",
          "C'est ce chiffre que vous montrez au client, et il vous dit si vous avez encore besoin de fine-tuning. Ici, non."
        ],
        "takeaway": "Traitez les prompts comme du code : versionnés, testés sur un jeu fixe, comparés par un chiffre.",
        "metrics": [
          {
            "label": "Zero-shot",
            "value": "71%"
          },
          {
            "label": "+ system prompt",
            "value": "84%"
          },
          {
            "label": "+ 5 exemples",
            "value": "93%"
          }
        ],
        "flows": [
          "200"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le classifieur continue d'envoyer les e-mails « blocage en douane ayant causé un retard » dans la file retard. Quelle est la correction la moins chère à essayer d'abord ?",
        "options": [
          "Fine-tuner le modèle sur 5 000 e-mails étiquetés",
          "Ajouter au prompt quelques exemples étiquetés de ce cas précis",
          "Passer à un modèle plus grand",
          "Baisser la température à 0"
        ],
        "why": "Des exemples few-shot du cas ambigu enseignent la frontière dans le contexte, en quelques minutes, sans entraînement."
      },
      {
        "q": "Que change-t-on à l'intérieur du modèle en ajoutant des exemples few-shot ?",
        "options": [
          "Ses poids sont mis à jour pour ce client",
          "Rien : les exemples n'existent que dans le contexte de chaque requête",
          "Il stocke les exemples dans une mémoire à long terme",
          "Il se réentraîne dessus pendant la nuit"
        ],
        "why": "L'in-context learning utilise les exemples comme partie de l'entrée. Retirez-les du prompt et le comportement disparaît."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought et prompt chaining",
    "summary": "Fiabiliser une décision de couverture d'assurance en laissant le modèle raisonner, voter et travailler par petites étapes vérifiées.",
    "nodes": {
      "claim": {
        "label": "Dossier sinistre",
        "sub": "dégât des eaux, 14 pages"
      },
      "llm1": {
        "label": "LLM",
        "sub": "« Couvert ? oui / non »"
      },
      "vote": {
        "label": "Vote majoritaire",
        "sub": "sur 5 échantillons"
      },
      "out": {
        "label": "Décision",
        "sub": "couvert / non couvert"
      },
      "ex": {
        "label": "1 · Extraire les faits",
        "sub": "date, cause, n° de police"
      },
      "gate": {
        "label": "Contrôle en code",
        "sub": "champs présents ? police active ?"
      },
      "cov": {
        "label": "2 · Vérif. couverture",
        "sub": "faits + 3 clauses de police"
      },
      "letter": {
        "label": "3 · Rédiger le courrier",
        "sub": "décision + clause citée"
      },
      "adj": {
        "label": "Gestionnaire",
        "sub": "traite les cas atypiques"
      }
    },
    "edges": {
      "c-l": "dossier entier",
      "l-o": "réponse",
      "l-v": "5 runs",
      "v-o": "4 sur 5",
      "c-ex": "dossier",
      "le-o": "décision + courrier",
      "g-a": "données manquantes"
    },
    "steps": [
      {
        "title": "Un prompt, une réponse fragile",
        "text": [
          "Les gestionnaires d'un assureur examinent 340 sinistres dégât des eaux par semaine. Le premier prototype envoie tout le dossier au modèle et demande : « Est-ce couvert ? Répondez oui ou non. »",
          "Sur 150 sinistres passés dont l'issue est connue, il est d'accord avec les gestionnaires 78% du temps, et personne ne peut voir <em>pourquoi</em> il a répondu ainsi."
        ],
        "metrics": [
          {
            "label": "Accord",
            "value": "78%"
          },
          {
            "label": "Appels / sinistre",
            "value": "1"
          }
        ],
        "flows": [
          "dossier",
          "oui"
        ]
      },
      {
        "title": "Chain-of-thought : raisonner avant de répondre",
        "text": [
          "Changez l'instruction : d'abord lister les faits (date, cause, durée de la fuite), puis citer la clause de la police qui s'applique, puis donner la décision.",
          "Écrire les étapes, ce qu'on appelle la <b>chain-of-thought</b>, permet au modèle de s'appuyer sur ses propres résultats intermédiaires au lieu de sauter au verdict. L'accord monte à 86%, et le gestionnaire peut désormais lire le raisonnement et repérer où il a déraillé."
        ],
        "subs": {
          "llm1": "faits → clause → décision"
        },
        "metrics": [
          {
            "label": "Accord",
            "value": "86%"
          }
        ],
        "flows": [
          "dossier",
          "raisons + non"
        ],
        "callout": "Fuite d'env. 3 semaines. La clause 7.3 exclut les infiltrations lentes. → Non couvert."
      },
      {
        "title": "Self-consistency : demander cinq fois, garder la majorité",
        "text": [
          "Pour les sinistres limites, utilisez la <b>self-consistency</b> : lancez le même prompt de raisonnement cinq fois avec un peu d'aléatoire (température 0,7) et gardez la décision la plus fréquente. Un chemin de raisonnement malchanceux se retrouve mis en minorité.",
          "Cela coûte cinq fois plus par sinistre : utilisez-le là où une mauvaise réponse coûte cher, pas partout."
        ],
        "takeaway": "La self-consistency achète de la précision avec de l'argent : réservez-la aux décisions qui comptent.",
        "metrics": [
          {
            "label": "Accord",
            "value": "89%"
          },
          {
            "label": "Coût / sinistre",
            "value": "5×"
          }
        ],
        "flows": [
          "non",
          "non",
          "oui",
          "non",
          "non",
          "non"
        ]
      },
      {
        "title": "Prompt chaining : découper le travail",
        "text": [
          "Le gros prompt fait encore trois choses à la fois : lire 14 pages, juger la couverture, écrire un courrier au client. Quand il échoue, impossible de savoir quelle partie a cassé.",
          "Vous le découpez donc en une <b>chaîne</b> de trois petits appels. Chacun a un prompt étroit et une sortie structurée qui devient l'entrée du suivant."
        ],
        "metrics": [
          {
            "label": "Appels / sinistre",
            "value": "3"
          }
        ],
        "flows": [
          "dossier",
          "faits",
          "ok",
          "non couv.",
          "courrier"
        ]
      },
      {
        "title": "Du code simple entre les maillons",
        "text": [
          "Entre les étapes, vous pouvez exécuter du <b>code ordinaire</b>. Après l'extraction, vérifiez que la date du sinistre et le numéro de police existent, et que la police était active ce jour-là.",
          "Si un contrôle échoue, le sinistre part chez un gestionnaire au lieu d'atteindre l'étape de couverture avec une entrée erronée. C'est le plus gros gain pratique du chaining : les erreurs s'arrêtent là où elles se produisent."
        ],
        "metrics": [
          {
            "label": "Envoyés aux humains",
            "value": "6%"
          }
        ],
        "flows": [
          "faits",
          "sans date"
        ]
      },
      {
        "title": "Chaque maillon se teste séparément",
        "text": [
          "Vous pouvez maintenant mesurer chaque étape séparément : l'extraction est correcte à 98%, la couverture à 95%, et le courrier cite toujours la clause utilisée par la décision. L'accord global atteint 94%.",
          "Il existe des méthodes plus sophistiquées, comme le <b>Tree of Thoughts</b>, qui explore plusieurs branches de raisonnement et élague les plus faibles. Elles aident sur des casse-têtes de planification, mais une chaîne claire avec des contrôles couvre la plupart des workflows clients."
        ],
        "takeaway": "De petits prompts avec des contrôles entre eux battent un prompt astucieux qui fait tout.",
        "metrics": [
          {
            "label": "Accord",
            "value": "94%"
          },
          {
            "label": "Latence",
            "value": "6,5 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Votre pipeline chaîné donne une mauvaise décision. Pourquoi est-ce plus facile à déboguer qu'avec un seul gros prompt ?",
        "options": [
          "Les chaînes utilisent toujours un modèle plus fort",
          "Vous pouvez inspecter la sortie de chaque maillon et voir quelle étape a échoué",
          "Les chaînes ne font jamais d'erreurs d'extraction",
          "Les chaînes sont plus rapides, donc on peut réessayer davantage"
        ],
        "why": "Chaque maillon a sa propre entrée et sa propre sortie : vous trouvez l'étape qui a cassé et la corrigez ou la testez isolément."
      },
      {
        "q": "Quand la self-consistency (échantillonner plusieurs fois, vote majoritaire) en vaut-elle la peine ?",
        "options": [
          "Pour chaque requête, toujours",
          "Pour les décisions à fort enjeu où un coût 5× est acceptable",
          "Seulement quand la température est à 0",
          "Seulement pour les tâches d'écriture créative"
        ],
        "why": "Voter sur plusieurs chemins de raisonnement augmente la précision mais multiplie coût et latence ; c'est rentable quand les erreurs coûtent cher. À température 0, tous les échantillons seraient identiques."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering : compaction et prompt caching",
    "summary": "Garder une longue session de support pertinente et peu coûteuse en choisissant ce qui remplit la fenêtre de contexte.",
    "nodes": {
      "user": {
        "label": "Agent support",
        "sub": "télécom, service de 2 h"
      },
      "sys": {
        "label": "System prompt + outils",
        "sub": "6k tokens · identique à chaque tour"
      },
      "docs": {
        "label": "Docs + résultats d'outils",
        "sub": "12k tokens"
      },
      "hist": {
        "label": "Historique",
        "sub": "tour 3 · 8k tokens"
      },
      "q": {
        "label": "Nouvelle question",
        "sub": "« Pourquoi cette facture a 40 € de plus ? »"
      },
      "llm": {
        "label": "LLM",
        "sub": "lit toute la fenêtre"
      },
      "cache": {
        "label": "Prompt cache",
        "sub": "indexé sur le préfixe"
      },
      "summ": {
        "label": "Résumeur",
        "sub": "petit modèle bon marché"
      }
    },
    "edges": {
      "u-q": "demande",
      "h-s": "anciens tours",
      "s-h": "résumé 3k",
      "s-c": "même préfixe ?"
    },
    "groups": {
      "win": "Fenêtre de contexte · 200k tokens"
    },
    "steps": [
      {
        "title": "La fenêtre, c'est tout ce que sait le modèle",
        "text": [
          "Un opérateur télécom donne à ses agents de support un copilote qui reste ouvert pendant tout leur service. À chaque tour, le modèle ne voit que ce qui est dans sa fenêtre de contexte : instructions, définitions d'outils, docs récupérés, conversation jusqu'ici et nouvelle question.",
          "Le <b>context engineering</b>, c'est décider ce qui entre dans cette fenêtre à chaque tour, et ce qui reste dehors."
        ],
        "takeaway": "La qualité du modèle est plafonnée par la qualité du contexte que vous lui donnez.",
        "metrics": [
          {
            "label": "Fenêtre utilisée",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "Q",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Deux heures plus tard, la fenêtre est pleine",
        "text": [
          "Au tour 60, l'historique seul fait 150k tokens : anciens comptes, logs collés, fils abandonnés. Chaque tour coûte désormais plus cher et est plus lent, et les réponses commencent à confondre le client actuel avec celui d'il y a une heure.",
          "Les modèles prêtent aussi moins attention aux détails enfouis au milieu d'un très long contexte. <b>Plus de contexte n'est pas un meilleur contexte.</b>"
        ],
        "subs": {
          "hist": "tour 60 · 150k tokens · 7 clients mélangés"
        },
        "metrics": [
          {
            "label": "Fenêtre utilisée",
            "value": "170k / 200k"
          },
          {
            "label": "Coût / tour",
            "value": "0,52 $"
          },
          {
            "label": "Latence",
            "value": "9 s"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Compaction : résumer les anciens tours",
        "text": [
          "Quand l'historique dépasse un seuil (disons 60k tokens) la <b>compaction</b> s'enclenche : un modèle moins cher réécrit les tours 1 à 50 en un court résumé : quel client, ce qui a été trouvé, ce qui a été promis. Les 10 derniers tours restent mot pour mot.",
          "La fenêtre redescend vers 30k tokens, et le client actuel est de nouveau au premier plan."
        ],
        "takeaway": "La compaction garde décisions et faits, et élimine le bruit autour.",
        "subs": {
          "hist": "résumé 3k + 10 derniers tours 9k"
        },
        "metrics": [
          {
            "label": "Fenêtre utilisée",
            "value": "30k / 200k"
          },
          {
            "label": "Coût / tour",
            "value": "0,09 $"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Sélectionner, pas déverser",
        "text": [
          "La même discipline s'applique à tout le reste de la fenêtre. L'API de facturation renvoie 40k tokens de JSON par compte ; le copilote en a besoin de six champs. <b>Élaguez les résultats d'outils</b> avant qu'ils n'entrent dans le contexte.",
          "Récupérez les 3 docs les plus pertinents, pas 20. Chaque token ajouté se dispute l'attention du modèle."
        ],
        "subs": {
          "docs": "3 docs + 6 champs factu. · 4k tokens"
        },
        "metrics": [
          {
            "label": "Fenêtre utilisée",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt caching : réutiliser le préfixe stable",
        "text": [
          "Les 6k premiers tokens sont identiques à chaque tour. Avec le <b>prompt caching</b>, le fournisseur conserve le préfixe déjà traité pendant quelques minutes, et les requêtes suivantes qui commencent par exactement les mêmes tokens le réutilisent.",
          "Les tokens d'entrée en cache sont facturés à une fraction du prix normal, et le délai avant le premier token baisse, car cette partie n'est pas retraitée."
        ],
        "subs": {
          "sys": "6k tokens · en cache après le tour 1"
        },
        "metrics": [
          {
            "label": "Taux de hit cache",
            "value": "92%"
          },
          {
            "label": "Délai 1er token",
            "value": "1,9 s → 0,7 s"
          }
        ],
        "flows": [
          "hit"
        ]
      },
      {
        "title": "Ordonner la fenêtre du stable au changeant",
        "text": [
          "Le cache ne correspond qu'à un <b>préfixe exact</b>. Si vous mettez l'horodatage du jour ou le nom du client en tête du system prompt, chaque requête paraît nouvelle et le taux de hit tombe à zéro.",
          "Le FDE ordonne donc le contexte délibérément : instructions fixes et outils d'abord, puis les parties qui changent d'un tour à l'autre, et la nouvelle question en dernier."
        ],
        "takeaway": "Le stable d'abord, le volatil en dernier : cela aide le cache et garde les prompts lisibles.",
        "metrics": [
          {
            "label": "Coût / tour",
            "value": "0,03 $"
          }
        ],
        "callout": "« Nous sommes le 13 déc., 14:02 » en tête → 0% de hits cache"
      }
    ],
    "quiz": [
      {
        "q": "Une équipe ajoute l'heure actuelle en première ligne du system prompt, et le taux de hit du prompt cache tombe presque à zéro. Pourquoi ?",
        "options": [
          "Les horodatages sont interdits dans les prompts",
          "Le cache ne correspond qu'à un préfixe identique, et la première ligne change désormais à chaque requête",
          "Le modèle est perturbé par les dates",
          "Le caching ne fonctionne qu'avec des prompts courts"
        ],
        "why": "Le prompt caching réutilise le travail pour un préfixe exactement identique. Tout ce qui change d'une requête à l'autre doit venir après la partie stable."
      },
      {
        "q": "Que sacrifie la compaction du contexte ?",
        "options": [
          "Rien ; elle est sans perte",
          "Le détail mot pour mot des anciens tours, en échange d'une fenêtre plus petite et plus ciblée",
          "Le system prompt",
          "La capacité à appeler des outils"
        ],
        "why": "Un résumé garde les faits et décisions importants mais perd la formulation exacte. C'est pour cela que les tours récents restent verbatim."
      }
    ]
  }
});
