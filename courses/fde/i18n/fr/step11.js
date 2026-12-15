// Français: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt, RAG ou fine-tuning ?",
    "summary": "Gravir l'échelle de personnalisation un barreau à la fois et apprendre quand le fine-tuning est le bon choix.",
    "nodes": {
      "cust": {
        "label": "Resp. sinistres",
        "sub": "« Fine-tunez un modèle sur nos 40k courriers »"
      },
      "r1": {
        "label": "Barreau 1 : prompting",
        "sub": "instructions + 5 courriers exemples",
        "tag": "heures"
      },
      "r2": {
        "label": "Barreau 2 : RAG",
        "sub": "clauses de police à jour",
        "tag": "jours"
      },
      "r3": {
        "label": "Barreau 3 : fine-tuning",
        "sub": "enseigner le style maison",
        "tag": "semaines"
      },
      "out": {
        "label": "Brouillon de refus",
        "sub": "bon format 78%",
        "tag": "sortie"
      },
      "data": {
        "label": "Paires d'entraînement",
        "sub": "3 000 triées, 300 mises de côté"
      },
      "evals": {
        "label": "Evals de régression",
        "sub": "courriers + tâches générales"
      }
    },
    "edges": {
      "c-r1": "commencer ici",
      "r1-r2": "faits faux ?",
      "r2-r3": "comportement faux ?",
      "d-r3": "entraîner",
      "r3-ev": "tester"
    },
    "steps": [
      {
        "title": "Le client demande du fine-tuning",
        "text": [
          "Une mutuelle santé rédige à la main ses courriers de refus de prise en charge. Le responsable sinistres dit : « Nous avons 40 000 anciens courriers. Fine-tunez un modèle dessus. »",
          "Le fine-tuning est souvent la première chose que demandent les clients et la dernière que vous devriez dégainer. Votre travail est de découvrir quel problème ils ont réellement."
        ],
        "takeaway": "Traitez « fine-tunez-le » comme un symptôme à diagnostiquer, pas comme une spécification.",
        "metrics": [
          {
            "label": "Courriers archivés",
            "value": "40 000"
          },
          {
            "label": "Mises à jour police",
            "value": "mensuelles"
          }
        ]
      },
      {
        "title": "Barreau 1 : un bon prompt avec des exemples",
        "text": [
          "Commencez par le barreau le moins cher : des instructions claires plus cinq courriers exemples dans le prompt (<b>few-shot</b>). Cela prend un après-midi et rien n'est à entraîner.",
          "Sur 200 sinistres de test, 78% des brouillons ont les bonnes sections et les bons codes. Pas mal, mais le prompt fait 1 800 tokens et les ratés coûtent cher à corriger à la main."
        ],
        "metrics": [
          {
            "label": "Bon format",
            "value": "78%"
          },
          {
            "label": "Taille du prompt",
            "value": "1 800 tok"
          }
        ],
        "flows": [
          "sinistre",
          "brouillon"
        ]
      },
      {
        "title": "Barreau 2 : des faits faux, c'est un problème de RAG",
        "text": [
          "Triez les échecs. Certains courriers citent une clause de police qui a changé le mois dernier. C'est une <em>connaissance</em> manquante, et le fine-tuning la corrige mal : des faits gravés dans les poids <b>sont périmés</b> à la prochaine mise à jour de la police.",
          "Récupérez plutôt les clauses à jour au moment de la requête. Les faits sont maintenant justes, mais le style maison reste aléatoire."
        ],
        "subs": {
          "out": "faits justes, format 81%"
        },
        "metrics": [
          {
            "label": "Mauvaise clause citée",
            "value": "9% → 1%"
          },
          {
            "label": "Bon format",
            "value": "81%"
          }
        ],
        "flows": [
          "?",
          "clauses"
        ]
      },
      {
        "title": "Barreau 3 : fine-tuner pour le comportement",
        "text": [
          "Les erreurs restantes portent sur le <em>comportement</em> : ton, ordre des sections, codes de refus exacts. C'est là que le fine-tuning excelle, car il <b>change la façon dont le modèle écrit</b>, pas ce qu'il sait.",
          "Après fine-tuning, le modèle suit le format sans le long prompt, ce qui réduit aussi le coût et la latence de chaque requête."
        ],
        "subs": {
          "out": "faits + format justes 97%"
        },
        "metrics": [
          {
            "label": "Bon format",
            "value": "97%"
          },
          {
            "label": "Taille du prompt",
            "value": "250 tok"
          }
        ],
        "flows": [
          "?",
          "brouillon"
        ]
      },
      {
        "title": "Les données décident du résultat",
        "text": [
          "Le fine-tuning est ici de l'<b>instruction tuning</b> : des paires <em>entrée</em> (faits du sinistre + clauses récupérées) et <em>courrier idéal</em>. Parmi les 40 000 anciens courriers, beaucoup sont périmés ou incohérents, alors l'équipe en sélectionne 3 000 bons.",
          "300 paires sont mises de côté et jamais utilisées pour l'entraînement. C'est grâce à elles que vous prouverez que le modèle s'est amélioré."
        ],
        "flows": [
          "paires"
        ],
        "callout": "3 000 exemples propres valent mieux que 40 000 en désordre"
      },
      {
        "title": "Vérifier ce que le modèle a oublié",
        "text": [
          "S'entraîner sur une tâche étroite peut en dégrader d'autres. C'est l'<b>oubli catastrophique</b> (catastrophic forgetting) : le modèle fine-tuné écrit désormais mal les courriers en espagnol et ignore les instructions inhabituelles.",
          "Lancez des evals générales à côté des evals de la tâche, mélangez environ 10% d'exemples généraux à l'entraînement, et revérifiez à chaque réentraînement. L'apprentissage continu est un processus, pas une opération ponctuelle."
        ],
        "metrics": [
          {
            "label": "Evals tâche",
            "value": "97%"
          },
          {
            "label": "Courriers en espagnol",
            "value": "88% → 71%"
          }
        ],
        "flows": [
          "run"
        ]
      },
      {
        "title": "La forme finale : RAG + un modèle fine-tuné",
        "text": [
          "Le système livré utilise les deux : RAG fournit les faits à jour, le modèle fine-tuné fournit le comportement. Chaque barreau a résolu un problème différent.",
          "Fine-tunez quand vous avez besoin d'un style ou d'un format constant, d'un prompt plus court à gros volume, ou d'un petit modèle qui égale un gros. Ne fine-tunez pas pour ajouter des faits qui changent."
        ],
        "takeaway": "Faits → RAG. Comportement → fine-tuning. Essayez toujours le prompt d'abord.",
        "flows": [
          "faits",
          "style"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un distributeur dit : « Les prix changent chaque semaine. Fine-tunez le modèle pour qu'il connaisse nos prix. » Que recommandez-vous ?",
        "options": [
          "Fine-tuner chaque semaine sur la nouvelle liste de prix",
          "Récupérer les prix dans le catalogue au moment de la requête (RAG ou un tool call)",
          "Fine-tuner une fois avec un learning rate plus élevé",
          "Utiliser un modèle plus gros, il connaîtra les prix"
        ],
        "why": "Les prix sont des faits qui changent. Allez les chercher quand il le faut ; des poids entraînés la semaine dernière sont déjà périmés."
      },
      {
        "q": "Quelle situation rend le fine-tuning le plus rentable ?",
        "options": [
          "Le modèle ignore les changements de police du mois dernier, qui touchent un tiers des réponses",
          "Les utilisateurs veulent que chaque réponse cite le document source dont elle vient",
          "Un format de sortie strict n'est respecté que 80% du temps avec un prompt de 2 000 tokens, à 50 000 requêtes par jour, et des milliers de bons exemples existent",
          "Le client a 40 000 documents et veut que le modèle les connaisse tous"
        ],
        "why": "Un comportement constant à gros volume, avec de bons exemples disponibles, c'est le cas classique. Les autres options sont des problèmes de connaissance ou de citation."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA et QLoRA : fine-tuner sur un seul GPU",
    "summary": "Geler le gros modèle, entraîner deux matrices fines, et faire tenir le fine-tuning d'un 8B dans 24 Go.",
    "nodes": {
      "x": {
        "label": "Entrée de couche x",
        "sub": "4 096 nombres par token"
      },
      "W": {
        "label": "Poids de base W",
        "sub": "4 096 × 4 096, entraînables"
      },
      "A": {
        "label": "A : compresser",
        "sub": "4 096 → 16",
        "tag": "adaptateur"
      },
      "B": {
        "label": "B : déployer",
        "sub": "16 → 4 096",
        "tag": "adaptateur"
      },
      "sum": {
        "label": "Sortie de couche",
        "sub": "W·x"
      },
      "gpu": {
        "label": "Un GPU",
        "sub": "24 Go de mémoire"
      },
      "files": {
        "label": "Fichiers d'adaptateur",
        "sub": "NDA · bail · fusions, ~80 Mo chacun"
      }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rang 16",
      "B-s": "+ B·A·x",
      "f-B": "brancher"
    },
    "steps": [
      {
        "title": "Les données ne peuvent pas sortir, et il y a un seul GPU",
        "text": [
          "Un cabinet d'avocats veut un modèle open source de 8 milliards de paramètres ajusté pour extraire les clauses des contrats. Les contrats ne peuvent pas quitter son réseau, et sa machine ML a un seul GPU de 24 Go.",
          "Un <b>fine-tuning complet</b> met à jour chaque poids et garde un état d'optimiseur pour chacun : environ 16 octets par paramètre, soit environ 128 Go. Ça ne tient pas."
        ],
        "subs": {
          "gpu": "il faut ~128 Go, il y en a 24"
        },
        "metrics": [
          {
            "label": "Params entraînables",
            "value": "8 B"
          },
          {
            "label": "Mémoire requise",
            "value": "≈ 128 Go"
          }
        ]
      },
      {
        "title": "Geler le modèle de base",
        "text": [
          "L'idée derrière <b>LoRA (Low-Rank Adaptation)</b> : le changement qu'exige une tâche est petit comparé à tout ce que le modèle sait déjà. On laisse donc les poids d'origine exactement tels quels.",
          "Des poids gelés n'ont besoin ni de gradients ni d'état d'optimiseur, et c'est là que partait l'essentiel de la mémoire."
        ],
        "subs": {
          "W": "4 096 × 4 096, gelés"
        },
        "flows": [
          "x",
          "W·x"
        ]
      },
      {
        "title": "Apprendre le changement avec deux matrices fines",
        "text": [
          "À côté de chaque couche gelée, ajoutez deux petites matrices : <b>A</b> compresse l'entrée à 16 nombres, <b>B</b> la redéploie. Leur produit B·A est la correction apprise, ajoutée à la sortie normale.",
          "Pour cette couche, cela fait 131 000 nombres entraînables au lieu de 16,7 millions, moins de 1%. Sur tout le modèle, environ 40 millions au lieu de 8 milliards."
        ],
        "subs": {
          "sum": "W·x + B·A·x"
        },
        "metrics": [
          {
            "label": "Params entraînables",
            "value": "≈ 40 M (0,5%)"
          }
        ],
        "flows": [
          "x",
          "16",
          "Δ"
        ]
      },
      {
        "title": "LoRA seul reste juste",
        "text": [
          "La base gelée doit quand même résider en mémoire GPU. En précision 16 bits, 8 milliards de poids prennent 16 Go, et les <b>activations</b> pour de longs contrats en ajoutent plusieurs.",
          "Ça tourne à environ 22 Go, avec de petits batches et sans place pour des documents plus longs. Faisable, mais à un long contrat près d'un crash out-of-memory."
        ],
        "subs": {
          "gpu": "≈ 22 Go utilisés sur 24"
        },
        "metrics": [
          {
            "label": "Poids de base",
            "value": "16 Go"
          },
          {
            "label": "Total",
            "value": "≈ 22 Go"
          }
        ]
      },
      {
        "title": "QLoRA : stocker la base en 4 bits",
        "text": [
          "<b>QLoRA</b> garde la base gelée en 4 bits, environ 5 Go, et ne déploie chaque couche en 16 bits que le temps du calcul. Les adaptateurs s'entraînent toujours en 16 bits, donc la qualité reste proche de LoRA classique.",
          "L'entraînement utilise maintenant environ 10 Go, ce qui laisse de la place pour des contrats de 8k tokens. Tout le fine-tuning tourne la nuit sur le GPU du cabinet."
        ],
        "subs": {
          "W": "4 bits, gelés (≈ 5 Go)",
          "gpu": "≈ 10 Go utilisés sur 24"
        },
        "metrics": [
          {
            "label": "Poids de base",
            "value": "≈ 5 Go"
          },
          {
            "label": "Total",
            "value": "≈ 10 Go"
          }
        ],
        "flows": [
          "entraîner"
        ]
      },
      {
        "title": "Les adaptateurs sont de petits fichiers interchangeables",
        "text": [
          "Le résultat de l'entraînement, c'est juste A et B pour chaque couche : un fichier de 80 Mo. Le cabinet en entraîne un pour les NDA, un pour les baux, un pour les fusions-acquisitions, et les sert tous sur une seule copie du modèle de base.",
          "Le <b>prefix tuning</b> est un cousin plus léger : il entraîne quelques tokens virtuels placés devant l'entrée. Encore moins cher, mais généralement moins précis que LoRA sur les tâches difficiles."
        ],
        "takeaway": "LoRA entraîne un petit module complémentaire ; QLoRA réduit la base gelée pour que tout tienne sur un GPU.",
        "flows": [
          "bail",
          "Δ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pourquoi LoRA demande-t-il beaucoup moins de mémoire GPU qu'un fine-tuning complet ?",
        "options": [
          "Il stocke tous les poids en 4 bits, ce qui divise la mémoire par quatre",
          "Les poids de base sont gelés, donc seuls les petits adaptateurs ont besoin de gradients et d'état d'optimiseur",
          "Il s'entraîne sur des exemples moins nombreux et plus courts, donc les activations restent petites",
          "Il déplace l'état d'optimiseur en mémoire CPU pendant l'entraînement"
        ],
        "why": "L'essentiel de la mémoire d'un fine-tuning complet, ce sont les gradients et l'état d'optimiseur de chaque poids. LoRA ne les garde que pour les minuscules matrices A et B."
      },
      {
        "q": "Que change le Q de QLoRA ?",
        "options": [
          "Les adaptateurs sont entraînés en 4 bits",
          "Le modèle de base gelé est stocké en 4 bits, tandis que les adaptateurs s'entraînent en précision plus élevée",
          "Les gradients sont stockés en 4 bits pour économiser la mémoire d'optimiseur",
          "Le rang des adaptateurs est divisé par quatre"
        ],
        "why": "Quantifier la base gelée économise l'essentiel de la mémoire ; les adaptateurs entraînables restent en précision plus élevée pour préserver la qualité."
      }
    ]
  },
  "distill-and-align": {
    "title": "Distillation, RLHF et DPO en une image",
    "summary": "Faire copier un gros modèle par un petit, puis l'ajuster vers ce que les humains préfèrent réellement.",
    "nodes": {
      "prompts": {
        "label": "Vrais e-mails clients",
        "sub": "50 000 du dernier trimestre"
      },
      "teacher": {
        "label": "Modèle enseignant",
        "sub": "gros, ~0,02 $ par réponse"
      },
      "set": {
        "label": "Réponses enseignant",
        "sub": "50 000 réponses exemples"
      },
      "student": {
        "label": "Modèle élève",
        "sub": "8B, ~0,001 $ par réponse"
      },
      "agents": {
        "label": "Agents support",
        "sub": "choisissent la meilleure"
      },
      "pairs": {
        "label": "Paires de préférence",
        "sub": "5 000 choisie vs rejetée"
      },
      "rm": {
        "label": "Reward model",
        "sub": "note toute réponse"
      }
    },
    "edges": {
      "p-t": "demander",
      "t-s": "enregistrer",
      "s-st": "imiter",
      "a-p": "étiqueter",
      "p-rm": "entraîner",
      "rm-st": "récompense (RL)",
      "p-st": "DPO : direct"
    },
    "groups": {
      "g-dist": "Distillation · copier l'enseignant",
      "g-pref": "Preference tuning · apprendre les préférences"
    },
    "steps": [
      {
        "title": "Le gros modèle marche mais coûte trop cher",
        "text": [
          "Un e-commerçant rédige les réponses aux e-mails clients avec un gros modèle frontier. La qualité est excellente. Mais à 2 millions d'e-mails par mois, la facture tourne autour de 40 000 $ et chaque réponse prend 2,5 secondes.",
          "La tâche est étroite : commandes, retours, livraison. Un petit modèle pourrait la faire, s'il apprenait du gros."
        ],
        "metrics": [
          {
            "label": "Coût mensuel",
            "value": "40 000 $"
          },
          {
            "label": "Latence",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "e-mail"
        ]
      },
      {
        "title": "L'enseignant écrit le manuel",
        "text": [
          "Faites passer 50 000 vrais e-mails par le gros <b>enseignant</b> (teacher) et enregistrez chaque réponse. Si l'API expose les probabilités des tokens, gardez-les aussi : elles montrent à quel point l'enseignant était sûr de chaque alternative, ce qui enseigne plus que le texte final seul."
        ],
        "metrics": [
          {
            "label": "Coût d'étiquetage unique",
            "value": "≈ 1 000 $"
          }
        ],
        "flows": [
          "e-mail",
          "réponse"
        ]
      },
      {
        "title": "L'élève apprend à imiter",
        "text": [
          "Fine-tunez un modèle open source de 8B (l'<b>élève</b>, student) sur ces réponses, avec LoRA de la leçon précédente. C'est la distillation de connaissances : l'élève copie le comportement de l'enseignant sur <em>cette</em> tâche, pas ses connaissances générales.",
          "Sur 500 e-mails mis de côté, l'élève atteint 94% de la qualité de l'enseignant pour un vingtième du coût."
        ],
        "metrics": [
          {
            "label": "Qualité vs enseignant",
            "value": "94%"
          },
          {
            "label": "Coût mensuel",
            "value": "≈ 2 000 $"
          }
        ],
        "flows": [
          "apprendre"
        ]
      },
      {
        "title": "Imiter n'est pas être préféré",
        "text": [
          "Les agents qui envoient les brouillons les retouchent encore : trop d'excuses, trop long, remboursement proposé trop tôt. L'enseignant avait aussi ces habitudes, donc l'élève les a copiées.",
          "<b>Collectez des préférences</b> : montrez aux agents deux brouillons pour le même e-mail et demandez lequel est meilleur. 5 000 paires <em>choisie vs rejetée</em> de ce genre capturent leur goût."
        ],
        "metrics": [
          {
            "label": "Brouillons retouchés",
            "value": "41%"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RLHF : un reward model comme juge",
        "text": [
          "Le <b>RLHF</b> classique entraîne un reward model séparé sur les paires, pour qu'il puisse noter n'importe quelle réponse. Ensuite, l'apprentissage par renforcement pousse l'élève à produire des réponses que le reward model note bien.",
          "Ça marche, et cela a façonné les modèles de chat actuels, mais c'est lourd : plusieurs modèles en mémoire à la fois, et l'entraînement peut dériver vers l'exploitation de la récompense."
        ],
        "flows": [
          "paires",
          "score"
        ]
      },
      {
        "title": "DPO : apprendre directement des paires",
        "text": [
          "Le <b>DPO</b> (Direct Preference Optimization) se passe du reward model. Il entraîne directement l'élève à rendre les réponses choisies plus probables et les rejetées moins probables, par rapport à une copie gelée de lui-même pour qu'il ne dérive pas trop.",
          "Une boucle d'entraînement ordinaire, un GPU, pas de RL. Pour un projet client, c'est généralement le choix pragmatique."
        ],
        "flows": [
          "choisie ↑ rejetée ↓"
        ]
      },
      {
        "title": "Copier pour le coût, aligner pour le goût",
        "text": [
          "Après DPO, les agents retouchent 12% des brouillons au lieu de 41%, et le système coûte un vingtième de ce qu'il coûtait. Gardez l'enseignant sous la main : il sert à étiqueter de nouvelles données et de juge pour les evals."
        ],
        "takeaway": "La distillation copie ce que sait faire un gros modèle ; RLHF et DPO l'orientent vers ce que les gens préfèrent.",
        "metrics": [
          {
            "label": "Brouillons retouchés",
            "value": "41% → 12%"
          },
          {
            "label": "Coût mensuel",
            "value": "40 k$ → 2 k$"
          },
          {
            "label": "Latence",
            "value": "0,6 s"
          }
        ],
        "flows": [
          "savoir-faire",
          "goût"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quel est le principal avantage pratique du DPO par rapport au RLHF classique ?",
        "options": [
          "Il n'a besoin d'aucune donnée de préférence humaine",
          "Il se passe du reward model séparé et de la boucle de RL, et s'entraîne directement sur des paires choisie vs rejetée",
          "Il entraîne un meilleur reward model avec moins de paires de préférence",
          "Il laisse le modèle explorer de nouvelles réponses en ligne pendant l'entraînement"
        ],
        "why": "Le DPO utilise toujours des paires de préférence, mais les transforme en un objectif d'entraînement simple : il n'y a ni reward model ni apprentissage par renforcement à gérer."
      },
      {
        "q": "L'élève distillé a copié l'habitude de l'enseignant de s'excuser à l'excès. Pourquoi ?",
        "options": [
          "L'élève est trop petit pour apprendre",
          "La distillation imite les sorties de l'enseignant, défauts compris",
          "Les adaptateurs LoRA sont trop petits pour désapprendre le style du modèle de base",
          "Les 50 000 e-mails étaient surtout des plaintes qui appelaient des excuses"
        ],
        "why": "Un élève apprend des réponses de l'enseignant. Pour dépasser les habitudes de l'enseignant, il faut un autre signal, comme les préférences humaines."
      }
    ]
  }
});
