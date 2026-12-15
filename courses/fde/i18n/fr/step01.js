// Français: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Le machine learning, et les trois façons d'apprendre",
    "summary": "Un assureur remplace une règle anti-fraude écrite à la main par une règle apprise sur des exemples, puis découvre l'apprentissage supervisé, non supervisé et par renforcement.",
    "nodes": {
      "claims": {
        "label": "Nouveaux sinistres",
        "sub": "dont un de 14 200 $"
      },
      "rule": {
        "label": "Règle manuelle",
        "sub": "montant > 10 000 $",
        "tag": "votre code"
      },
      "labeled": {
        "label": "Sinistres étiquetés",
        "sub": "100 000 passés",
        "tag": "exemples"
      },
      "model": {
        "label": "Modèle de fraude",
        "sub": "trouve sa règle"
      },
      "queue": {
        "label": "File d'enquête",
        "sub": "sinistres à vérifier"
      },
      "unlabeled": {
        "label": "Non étiquetés",
        "sub": "2 millions, sans réponse"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "groupe les similaires",
        "tag": "non supervisé"
      },
      "groups": {
        "label": "Groupes trouvés",
        "sub": "4 groupes"
      },
      "bot": {
        "label": "Chatbot sinistres",
        "sub": "écrit 2 réponses",
        "tag": "renforcement"
      },
      "raters": {
        "label": "Évaluateurs",
        "sub": "choisissent la meilleure"
      },
      "ask": {
        "label": "Y a-t-il des labels ?",
        "sub": "oui → supervisé · aucun → non supervisé · un score → renforcement"
      }
    },
    "edges": {
      "c-r": "test",
      "r-q": "signal",
      "l-m": "apprend",
      "m-q": "signal",
      "u-c": "sans labels",
      "c-g": "groupes",
      "b-h": "réponses",
      "h-b": "reward"
    },
    "steps": [
      {
        "title": "L'ancienne méthode : vous écrivez la règle",
        "text": [
          "L'équipe anti-fraude d'un assureur a écrit une <b>règle à la main</b> : signaler tout sinistre de plus de 10 000 $. Regardez un sinistre la traverser.",
          "Elle est facile à expliquer, mais les fraudeurs ont appris à rester à 9 800 $. La règle attrape environ 35% des fraudes, et chaque nouvelle astuce oblige quelqu'un à écrire une autre règle."
        ],
        "metrics": [
          {
            "label": "Fraude détectée",
            "value": "≈35%"
          }
        ],
        "flows": [
          "14 200 $",
          "signalé"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "La méthode ML : montrer des exemples, obtenir la règle",
        "text": [
          "Donnez maintenant à un modèle 100 000 sinistres passés, chacun marqué fraude ou légitime par les enquêteurs. Personne n'écrit la règle : le modèle la déduit des exemples. C'est le <b>machine learning</b>.",
          "Il repère des motifs que personne n'avait pensé à coder, comme un contrat récent plus un accident le week-end plus un seul garage. Il attrape maintenant environ 70%."
        ],
        "takeaway": "Les règles viennent des gens ; le ML apprend la règle à partir d'exemples.",
        "metrics": [
          {
            "label": "Règle",
            "value": "≈35%"
          },
          {
            "label": "Apprise",
            "value": "≈70%"
          }
        ],
        "flows": [
          "exemples",
          "signalé"
        ]
      },
      {
        "title": "Façon 1 : supervisé, chaque exemple a sa réponse",
        "text": [
          "Chacun de ces sinistres arrivait avec la bonne réponse : fraude ou légitime. Apprendre à partir d'exemples qui portent leur réponse, c'est l'<b>apprentissage supervisé</b>.",
          "C'est le type que vous déploierez le plus souvent : router des tickets de support vers la bonne équipe, noter des demandes de prêt, repérer le spam. Le piège : quelqu'un a dû produire ces réponses d'abord."
        ],
        "takeaway": "Supervisé = des exemples étiquetés en entrée, un prédicteur en sortie.",
        "subs": {
          "model": "supervisé · fraude ou légitime"
        },
        "flows": [
          "sinistre + réponse"
        ],
        "callout": "sinistre n° 8812 → « fraude »"
      },
      {
        "title": "Façon 2 : non supervisé, trouver des groupes sans réponses",
        "text": [
          "L'assureur a aussi 2 millions de sinistres que personne n'a jamais examinés. Pas de labels, donc rien à prédire. L'<b>apprentissage non supervisé</b> cherche plutôt une structure : il rassemble les sinistres similaires.",
          "Il trouve 4 groupes. Un petit groupe de 300 sinistres partage un numéro de téléphone et un garage. Le modèle ne peut pas dire « fraude », mais les enquêteurs savent maintenant où chercher."
        ],
        "subs": {
          "groups": "4 groupes · 1 suspect : 300"
        },
        "metrics": [
          {
            "label": "Labels",
            "value": "aucun"
          },
          {
            "label": "Groupe suspect",
            "value": "300 sinistres"
          }
        ],
        "flows": [
          "2 M sinistres",
          "4 groupes"
        ]
      },
      {
        "title": "Façon 3 : renforcement, agir, être récompensé, progresser",
        "text": [
          "Le chatbot de l'assureur écrit deux réponses à la question d'un client. Un évaluateur humain choisit la meilleure, et ce choix devient une récompense qui oriente le bot. Cette boucle, c'est l'<b>apprentissage par renforcement</b>.",
          "Les chatbots sont réglés ainsi (RLHF), tout comme les robots et les joueurs artificiels : personne ne donne le bon coup, seulement un score pour ce qu'ils ont fait."
        ],
        "takeaway": "Renforcement = essayer, recevoir un score, refaire ce qui a bien marché.",
        "subs": {
          "bot": "apprend des rewards"
        },
        "flows": [
          "A · B",
          "+1 pour B"
        ]
      },
      {
        "title": "Votre première question : « Avez-vous des labels ? »",
        "text": [
          "Ce sont les données du client qui choisissent la méthode, et le fait décisif, ce sont les <b>labels</b>. Des tickets passés déjà classés par équipe ? Supervisé. Des piles de données jamais étiquetées ? Commencez en non supervisé pour trouver les groupes qui valent la peine d'être étiquetés. Un agent qui agit et peut être noté ? Renforcement.",
          "Posez la question dès la première réunion : elle décide du plan et du coût."
        ],
        "takeaway": "Regardez les données avant l'algorithme : labels, pas de labels, ou récompenses.",
        "metrics": [
          {
            "label": "Labels",
            "value": "supervisé"
          },
          {
            "label": "Sans labels",
            "value": "non supervisé"
          },
          {
            "label": "Rewards",
            "value": "renforcement"
          }
        ],
        "flows": [
          "labels",
          "données brutes",
          "reward"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une entreprise de logistique a 50 000 tickets de support passés, chacun marqué avec l'équipe qui l'a résolu. Elle veut router automatiquement les nouveaux tickets. Quelle approche convient ?",
        "options": [
          "L'apprentissage non supervisé, pour regrouper les tickets",
          "L'apprentissage par renforcement, en récompensant les bons routages",
          "L'apprentissage supervisé sur les tickets marqués",
          "Une règle de mots-clés écrite à la main par équipe"
        ],
        "why": "Les marquages passés sont des labels : des exemples avec la bonne réponse. C'est exactement ce dont l'apprentissage supervisé a besoin."
      },
      {
        "q": "Un distributeur a 3 millions de transactions et aucune trace de celles qui étaient frauduleuses. Quelle est une première étape raisonnable ?",
        "options": [
          "Entraîner un modèle de fraude supervisé sur les 3 millions",
          "Faire un clustering des transactions et faire examiner les groupes suspects par des analystes",
          "Utiliser l'apprentissage par renforcement en récompensant chaque fraude trouvée",
          "Attendre que la fraude soit étiquetée avant de faire quoi que ce soit"
        ],
        "why": "Sans labels, il n'y a encore rien à prédire. Le regroupement non supervisé trouve des poches suspectes, et celles qui sont examinées deviennent plus tard des labels pour un modèle supervisé."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Features : transformer un sinistre en nombres",
    "summary": "Les sinistres bruts d'un assureur deviennent des nombres utilisables par un modèle de fraude, et les catégories deviennent des colonnes 0/1 sans inventer de faux ordre.",
    "nodes": {
      "claim": {
        "label": "Sinistre brut",
        "sub": "sam 02:47 · 4 800 $ · web · note",
        "tag": "données client"
      },
      "time": {
        "label": "Features horaires",
        "sub": "heure 2 · week-end 1",
        "tag": "feature"
      },
      "amt": {
        "label": "Ratio du montant",
        "sub": "montant ÷ moy. = 6,0",
        "tag": "feature"
      },
      "note": {
        "label": "Longueur note",
        "sub": "212 caractères",
        "tag": "feature"
      },
      "chan": {
        "label": "Canal",
        "sub": "web = 1 · app = 2 · tél. = 3",
        "tag": "catégorie"
      },
      "model": {
        "label": "Modèle de fraude",
        "sub": "ne lit que des nombres"
      },
      "zip": {
        "label": "Code postal",
        "sub": "10 000 valeurs → 10 000 colonnes",
        "tag": "catégorie"
      }
    },
    "edges": {
      "c-m": "colonnes brutes"
    },
    "steps": [
      {
        "title": "Le modèle ne lit que des nombres",
        "text": [
          "L'assureur veut un modèle de fraude entraîné sur 100 000 sinistres passés. Mais un sinistre, c'est un horodatage, un montant en dollars, un canal et une note en texte libre, et un modèle ne sait calculer que sur des nombres.",
          "Chaque nombre que vous lui donnez est une <b>feature</b>. Nourri des colonnes brutes, il ne peut vraiment exploiter que le montant, et attrape environ 38% des fraudes."
        ],
        "takeaway": "Un modèle ne voit jamais « un sinistre ». Il voit les nombres que vous avez choisis pour lui.",
        "metrics": [
          {
            "label": "Sinistres",
            "value": "100 000"
          },
          {
            "label": "Fraude détectée",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "4 800 $"
        ]
      },
      {
        "title": "Horodatage → heure et week-end",
        "text": [
          "« 2025-03-08 02:47 » ne veut rien dire en tant que chaîne. Découpez-le en ce qui compte pour un enquêteur : l'heure (2) et un indicateur de week-end (1). Les sinistres déclarés à 2 h du matin un samedi sont plus rares et plus risqués.",
          "Transformer des champs bruts en nombres utiles, c'est le <b>feature engineering</b>. La fraude détectée monte à environ 52%."
        ],
        "metrics": [
          {
            "label": "Features",
            "value": "3"
          },
          {
            "label": "Fraude détectée",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "sam 02:47",
          "2 · 1"
        ]
      },
      {
        "title": "Montant → ratio, note → longueur",
        "text": [
          "4 800 $, c'est normal pour un client et énorme pour un autre. Divisez par le sinistre moyen de ce client (800 $) : un <b>ratio</b> de 6,0 dit « inhabituel pour lui ».",
          "La note en texte libre devient sa longueur, 212 caractères. Les histoires longues et trop détaillées s'avèrent être un signal de fraude. Fraude détectée : environ 66%."
        ],
        "takeaway": "De bonnes features encodent ce qu'un expert sait déjà.",
        "metrics": [
          {
            "label": "Features",
            "value": "5"
          },
          {
            "label": "Fraude détectée",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "4 800 $",
          "note",
          "6,0",
          "212"
        ]
      },
      {
        "title": "« Faut-il acheter un modèle plus sophistiqué ? »",
        "text": [
          "Le client parle d'un réseau de neurones profond. Vous l'essayez sur les colonnes brutes : environ 44% détectés. Le modèle simple avec vos 5 features obtient 66%.",
          "Le modèle ne peut trouver que les motifs présents dans ses entrées. Un bon <b>signal</b> dans les données bat des couches en plus presque à chaque fois, et il coûte moins cher à expliquer."
        ],
        "takeaway": "De meilleures features battent souvent un modèle plus sophistiqué.",
        "subs": {
          "model": "modèle simple · 5 features"
        },
        "metrics": [
          {
            "label": "Profond, brut",
            "value": "≈ 44%"
          },
          {
            "label": "Simple, 5 features",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Canal : web = 1, app = 2, téléphone = 3 ?",
        "text": [
          "Le canal est une <b>catégorie</b> : web, app ou téléphone. La solution rapide consiste à les numéroter 1, 2, 3.",
          "Le modèle croit alors que le téléphone vaut « trois fois le web » et que l'app se trouve pile entre les deux. Cet ordre est faux : vous l'avez inventé, et le modèle va volontiers l'apprendre."
        ],
        "flows": [
          "tél.",
          "3"
        ],
        "callout": "Appris : tél. (3) = 3 × web (1), app au milieu"
      },
      {
        "title": "One-hot : une colonne 0/1 par valeur",
        "text": [
          "Donnez plutôt à chaque canal sa propre colonne et mettez exactement une colonne à 1. Un sinistre par téléphone devient web 0, app 0, tél. 1. C'est l'<b>encodage one-hot</b>.",
          "Aucune valeur n'est « plus grande » qu'une autre, donc le modèle apprend un effet distinct pour chaque canal. Fraude détectée : environ 69%."
        ],
        "takeaway": "Les catégories sans ordre naturel deviennent des colonnes one-hot, pas des nombres.",
        "subs": {
          "chan": "web 0 · app 0 · tél. 1",
          "model": "modèle simple · 8 features"
        },
        "metrics": [
          {
            "label": "Features",
            "value": "8"
          },
          {
            "label": "Fraude détectée",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "tél.",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "Le piège : 10 000 codes postaux",
        "text": [
          "Passez le code postal en one-hot et vous ajoutez 10 000 colonnes, presque toutes à 0. Avec 100 000 sinistres, chaque code a environ 10 exemples, trop peu pour apprendre. C'est la <b>haute cardinalité</b>.",
          "Donnez la solution au client : gardez les 100 codes les plus fréquents plus « autre », ou utilisez une région plus large."
        ],
        "takeaway": "Le one-hot marche pour une poignée de valeurs ; regroupez ou remplacez les catégories qui en ont des milliers.",
        "subs": {
          "zip": "top 100 + « autre » = 101 col."
        },
        "metrics": [
          {
            "label": "Code postal one-hot",
            "value": "10 000 col."
          },
          {
            "label": "Sinistres par code",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + autre",
            "value": "101 col."
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le modèle de churn d'une banque a une colonne « moyen de paiement » : carte, virement, PayPal ou facture. Comment l'intégrer au modèle ?",
        "options": [
          "En 1, 2, 3, 4 par ordre alphabétique",
          "En quatre colonnes 0/1, une par moyen",
          "En 1, 2, 3, 4 selon la popularité de chaque moyen",
          "La supprimer : les modèles ne savent pas lire du texte"
        ],
        "why": "Les moyens de paiement n'ont pas d'ordre naturel, donc toute numérotation en invente un. Le one-hot donne à chaque moyen sa propre colonne et son propre effet."
      },
      {
        "q": "Un distributeur a 200 000 commandes et une colonne d'ID produit avec 40 000 produits distincts. Un collègue veut la passer en one-hot. Que répondez-vous ?",
        "options": [
          "Bonne idée : plus de colonnes, plus d'information",
          "Numéroter plutôt les produits de 1 à 40 000",
          "Prendre un modèle plus gros pour gérer 40 000 colonnes",
          "Les regrouper : one-hot sur la catégorie produit, ou sur les produits principaux plus « autre »"
        ],
        "why": "Avec environ 5 commandes par produit, la plupart des colonnes sont presque vides et le modèle ne peut rien en apprendre. Réduisez d'abord la cardinalité."
      }
    ]
  },
  "train-validation-test-split": {
    "title": "Pourquoi découper les données en trois",
    "summary": "Jeux d'entraînement, de validation et de test : comment obtenir un score auquel le client peut se fier.",
    "nodes": {
      "data": {
        "label": "Sinistres étiquetés",
        "sub": "100 000 sinistres passés, 2% de fraude",
        "tag": "données client"
      },
      "train": {
        "label": "Jeu d'entraînement",
        "sub": "70 000 sinistres"
      },
      "val": {
        "label": "Jeu de validation",
        "sub": "15 000 sinistres"
      },
      "test": {
        "label": "Jeu de test",
        "sub": "15 000 sinistres · sous clé"
      },
      "model": {
        "label": "Modèle de fraude",
        "sub": "apprentissage…"
      },
      "score": {
        "label": "Score annoncé",
        "sub": "ce qu'entend le client"
      }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "apprendre",
      "va-m": "comparer",
      "m-s": "modèle final",
      "te-s": "1er regard"
    },
    "steps": [
      {
        "title": "Le client a un historique et veut un chiffre",
        "text": [
          "Un assureur vous confie 100 000 sinistres passés, chacun étiqueté « fraude » ou « légitime » par des enquêteurs. Il veut un modèle qui signale les nouvelles fraudes, et savoir <em>avant</em> le lancement quelle part de la fraude il détectera.",
          "Le piège : si vous mesurez le modèle sur les sinistres mêmes dont il a appris, vous notez un élève sur l'examen exact qu'il a révisé."
        ],
        "takeaway": "Un score n'a de sens que sur des données que le modèle n'a jamais vues.",
        "metrics": [
          {
            "label": "Sinistres",
            "value": "100 000"
          },
          {
            "label": "Taux de fraude",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Découpez avant toute autre chose",
        "text": [
          "Avant l'entraînement, divisez les données : environ 70% pour apprendre, 15% pour prendre des décisions, 15% mis de côté pour une ultime vérification.",
          "Gardez le même taux de fraude de 2% dans chaque tranche (<b>découpage stratifié</b>), sinon le jeu de test risque d'avoir trop peu de cas de fraude pour conclure quoi que ce soit."
        ],
        "takeaway": "Découpez d'abord, pour qu'aucune décision ne touche jamais le jeu de test.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Entraînement : le modèle apprend sur 70 000 sinistres",
        "text": [
          "Le modèle s'ajuste aux sinistres d'entraînement. Sur ceux-ci, il détecte 99% de la fraude, ce qui sonne bien et ne veut pas dire grand-chose.",
          "Un modèle peut mémoriser des bizarreries de ses données d'entraînement (les habitudes de frappe d'un gestionnaire, un motif dans les identifiants) au lieu d'apprendre à quoi ressemble la fraude. C'est le <b>surapprentissage</b> (overfitting), ou forte variance."
        ],
        "takeaway": "Des scores d'entraînement élevés sont attendus. Ils ne prouvent encore rien.",
        "subs": {
          "model": "détecte 99% de la fraude d'entraînement"
        },
        "metrics": [
          {
            "label": "Fraude détectée (train)",
            "value": "99%"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Validation : choisir entre plusieurs versions",
        "text": [
          "Vous essayez trois versions : une simple, une profonde et une intermédiaire. Chacune est entraînée sur le jeu d'entraînement et évaluée sur le <b>jeu de validation</b>.",
          "La profonde détecte 99% de la fraude d'entraînement, mais seulement 88% en validation (elle a surappris). La simple détecte 90% (trop simple, fort biais). L'intermédiaire détecte 94% et l'emporte."
        ],
        "takeaway": "Les données de validation choisissent le modèle et ses réglages.",
        "subs": {
          "model": "version B choisie · val 94%"
        },
        "metrics": [
          {
            "label": "A simple",
            "value": "90%"
          },
          {
            "label": "B moyen",
            "value": "94%"
          },
          {
            "label": "C profond",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Testez une fois, annoncez ce chiffre",
        "text": [
          "C'est seulement maintenant que vous déverrouillez le <b>jeu de test</b> et évaluez le modèle choisi, une seule fois. Il détecte 93% de la fraude, un peu moins qu'en validation, ce qui est normal : vous avez réglé sur la validation, donc elle est un peu optimiste.",
          "Ce 93% va sur la slide du client. Ajustez après l'avoir vu, et le jeu de test devient un second jeu de validation et perd sa valeur."
        ],
        "takeaway": "Le jeu de test ne sert qu'une fois, à la fin.",
        "subs": {
          "score": "93% détectée, sinistres inédits"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Attention aux fuites : découpez par date",
        "text": [
          "Six mois après le lancement, le modèle ne détecte plus que 81% de la fraude. Le même assuré apparaissait à la fois dans l'entraînement et le test, et certaines variables étaient remplies <em>après</em> l'enquête. C'est une <b>fuite de données</b> (leakage).",
          "Pour prédire l'avenir, découpez par date : entraînez sur les sinistres 2023–2024, testez sur ceux de 2025. Vous obtenez un chiffre plus bas mais honnête avant le lancement, pas une surprise après."
        ],
        "takeaway": "Si le jeu de test peut lorgner sur le futur, le score ment.",
        "subs": {
          "train": "sinistres 2023–2024",
          "test": "sinistres 2025 seulement",
          "score": "89% · honnête"
        },
        "metrics": [
          {
            "label": "Test qui fuit",
            "value": "93%"
          },
          {
            "label": "En prod",
            "value": "81%"
          },
          {
            "label": "Par date",
            "value": "89%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vous avez essayé 12 réglages et gardé celui qui a le meilleur score sur le jeu de test. Quel est le problème ?",
        "options": [
          "Aucun, c'est à ça que sert le jeu de test",
          "Le jeu de test est devenu un jeu de validation, son score est donc optimiste",
          "Il aurait fallu utiliser le jeu d'entraînement",
          "Douze réglages, c'est trop peu pour comparer"
        ],
        "why": "Toute décision prise avec le jeu de test le fait fuiter. Choisissez sur la validation, puis testez une fois."
      },
      {
        "q": "Un modèle de churn va prédire les résiliations du trimestre prochain. Comment découper les données ?",
        "options": [
          "Mélange aléatoire 70/15/15",
          "Par nom de client, par ordre alphabétique",
          "Par date : entraîner sur les mois anciens, tester sur les plus récents",
          "Tout utiliser pour l'entraînement et tester sur un échantillon"
        ],
        "why": "Quand le modèle prédit l'avenir, tester sur la période la plus récente imite son usage réel et évite de faire fuiter des informations du futur."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Précision, rappel et matrice de confusion",
    "summary": "Pourquoi 98% d'accuracy peut signifier un modèle de fraude inutile, et comment parler du compromis.",
    "nodes": {
      "claims": {
        "label": "Sinistres du mois",
        "sub": "10 000 · dont 200 fraudes"
      },
      "model": {
        "label": "Modèle de fraude",
        "sub": "signale les suspects"
      },
      "tp": {
        "label": "Fraude détectée",
        "sub": "vrai positif",
        "tag": "fraude · signalé"
      },
      "fn": {
        "label": "Fraude manquée",
        "sub": "faux négatif",
        "tag": "fraude · non signalé"
      },
      "fp": {
        "label": "Fausse alerte",
        "sub": "faux positif",
        "tag": "légitime · signalé"
      },
      "tn": {
        "label": "Bien validé",
        "sub": "vrai négatif",
        "tag": "légitime · non signalé"
      }
    },
    "edges": {
      "c-m": "score",
      "m-tp": "signalé",
      "m-fp": "signalé"
    },
    "groups": {
      "cm": "Matrice de confusion · 10 000 sinistres"
    },
    "steps": [
      {
        "title": "L'assureur demande : « Est-il précis ? »",
        "text": [
          "Le modèle de fraude évalue chaque sinistre. Sur 10 000 sinistres ce mois-ci, 200 sont réellement des fraudes. Les enquêteurs peuvent examiner quelques centaines de dossiers par mois.",
          "Le client veut un seul chiffre. L'accuracy est le choix évident, et c'est le mauvais ici."
        ],
        "metrics": [
          {
            "label": "Sinistres",
            "value": "10 000"
          },
          {
            "label": "Fraude",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "sinistre"
        ]
      },
      {
        "title": "Le modèle à 98% qui ne détecte rien",
        "text": [
          "Imaginez un modèle paresseux qui répond « légitime » à chaque sinistre. Il a raison sur les 9 800 sinistres légitimes et tort sur les 200 fraudes : 98% d'accuracy, zéro fraude détectée.",
          "Les quatre cases forment la <b>matrice de confusion</b> : chaque sinistre tombe dans exactement une case, selon ce qu'il était vraiment et ce que le modèle a dit. L'accuracy cache dans quelle case tombent les erreurs."
        ],
        "takeaway": "Sur des événements rares, l'accuracy récompense l'inaction.",
        "subs": {
          "model": "paresseux : ne signale rien",
          "tp": "0",
          "fp": "0",
          "fn": "200 manquées",
          "tn": "9 800"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "98%"
          },
          {
            "label": "Fraudes détectées",
            "value": "0 sur 200"
          }
        ]
      },
      {
        "title": "Le vrai modèle signale 300 sinistres",
        "text": [
          "Le modèle entraîné signale 300 sinistres. Les enquêteurs les vérifient : 150 sont de vraies fraudes (vrais positifs) et 150 sont des clients honnêtes (faux positifs). Il manque 50 fraudes (faux négatifs).",
          "Les 9 650 autres sont correctement validés. L'accuracy est toujours de 98%, mais les cases racontent désormais une tout autre histoire."
        ],
        "subs": {
          "model": "seuil 0,5",
          "tp": "150 · vrai positif",
          "fp": "150 · faux positif",
          "fn": "50 · faux négatif",
          "tn": "9 650 · vrai négatif"
        },
        "metrics": [
          {
            "label": "Signalés",
            "value": "300"
          },
          {
            "label": "Accuracy",
            "value": "98%"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Précision : parmi les signalés, combien de fraudes ?",
        "text": [
          "<b>Précision</b> = détectés ÷ signalés = 150 ÷ 300 = 50%. La moitié de la journée de chaque enquêteur part sur des clients honnêtes, et ces clients voient leur indemnisation retardée.",
          "Dites-le au client avec ses mots : « Une alerte sur deux est réelle. »"
        ],
        "takeaway": "La précision mesure le coût des fausses alertes.",
        "metrics": [
          {
            "label": "Précision",
            "value": "50%"
          }
        ]
      },
      {
        "title": "Rappel : parmi toutes les fraudes, combien détectées ?",
        "text": [
          "<b>Rappel</b> (recall) = détectés ÷ toutes les vraies fraudes = 150 ÷ 200 = 75%. Un quart des fraudes est encore indemnisé.",
          "Avec les mots du client : « Nous détectons trois sinistres frauduleux sur quatre. » Si une fraude coûte en moyenne 8 000 $, les 50 manquées coûtent 400 000 $ par mois."
        ],
        "takeaway": "Le rappel mesure le coût des oublis.",
        "metrics": [
          {
            "label": "Rappel",
            "value": "75%"
          },
          {
            "label": "Fraude manquée",
            "value": "400 k$ / mois"
          }
        ]
      },
      {
        "title": "Déplacez le seuil, échangez l'un contre l'autre",
        "text": [
          "Abaissez le seuil du modèle de 0,5 à 0,3 et il signale 600 sinistres : 185 fraudes détectées (rappel 92%), mais 415 fausses alertes (précision 31%). Remontez-le et c'est l'inverse.",
          "Rien n'est gratuit. Le bon point est une décision métier : une fraude manquée coûte 8 000 $, un examen coûte environ 40 $ de temps d'enquêteur. Mettez les deux chiffres devant le client et laissez-le choisir."
        ],
        "takeaway": "Choisissez le seuil selon le coût d'un oubli face au coût d'une fausse alerte.",
        "subs": {
          "model": "seuil 0,3",
          "tp": "185 · vrai positif",
          "fp": "415 · faux positif",
          "fn": "15 · faux négatif",
          "tn": "9 385 · vrai négatif"
        },
        "metrics": [
          {
            "label": "Rappel",
            "value": "92%"
          },
          {
            "label": "Précision",
            "value": "31%"
          },
          {
            "label": "Examens",
            "value": "600 / mois"
          }
        ],
        "flows": [
          "185",
          "415"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un outil de dépistage du cancer ne doit manquer aucun patient malade ; un examen de contrôle coûte peu. Quelle métrique privilégiez-vous ?",
        "options": [
          "Précision",
          "Rappel",
          "Accuracy",
          "Loss d'entraînement"
        ],
        "why": "Les oublis sont l'erreur coûteuse : vous voulez un rappel élevé et acceptez plus de fausses alertes, que l'examen de contrôle bon marché écartera."
      },
      {
        "q": "Un filtre anti-spam signale 1 000 e-mails ; 950 sont du spam. Quelle est sa précision ?",
        "options": [
          "95%",
          "5%",
          "Impossible à dire sans le nombre de spams manqués",
          "50%"
        ],
        "why": "La précision n'a besoin que des e-mails signalés : 950 ÷ 1 000 = 95%. C'est le rappel qui a besoin du nombre de spams manqués."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Comment un réseau de neurones apprend",
    "summary": "Forward pass, loss, gradient, mise à jour : la boucle derrière tout modèle entraîné, LLM compris.",
    "nodes": {
      "x": {
        "label": "Variables client",
        "sub": "18 mois · facture 72 $ · 4 appels support"
      },
      "net": {
        "label": "Réseau de neurones",
        "sub": "3 couches · 12 000 poids"
      },
      "out": {
        "label": "Prédiction",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Vraie étiquette",
        "sub": "le client est parti (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "à quel point avons-nous tort ?"
      },
      "gd": {
        "label": "Descente de gradient",
        "sub": "pas (learning rate) 0,01",
        "tag": "optimiseur"
      }
    },
    "edges": {
      "x-n": "entrées",
      "n-o": "sigmoïde",
      "o-l": "comparer",
      "l-g": "gradients",
      "g-n": "ajuster les poids"
    },
    "steps": [
      {
        "title": "Forward pass : des variables en entrée, une estimation en sortie",
        "text": [
          "Un opérateur télécom veut prédire quels clients vont résilier. Pour un client, le réseau prend des variables (ancienneté, facture, appels au support), les multiplie par ses poids couche après couche et aboutit à un score brut, un <b>logit</b>.",
          "Une sigmoïde écrase le logit en probabilité. Avec des poids initiaux aléatoires, l'estimation est 0,31 : « reste probablement »."
        ],
        "takeaway": "Un réseau de neurones, ce sont des poids multipliés par des entrées, sur de nombreuses couches.",
        "subs": {
          "out": "P(churn) = 0,31"
        },
        "flows": [
          "x",
          "0,31"
        ]
      },
      {
        "title": "Loss : chiffrer l'erreur",
        "text": [
          "Ce client a bien résilié, donc la bonne réponse était 1. La fonction de <b>loss</b> transforme l'écart en un seul nombre. Pour les problèmes oui/non, la log loss est courante : −log(0,31) ≈ 1,17.",
          "Une estimation parfaite et confiante obtient un score proche de 0. Une estimation confiante mais fausse est lourdement punie."
        ],
        "takeaway": "Entraîner, c'est faire baisser ce nombre.",
        "subs": {
          "loss": "−log(0,31) = 1,17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1,17"
          }
        ],
        "flows": [
          "0,31",
          "1"
        ]
      },
      {
        "title": "Gradient : où est la descente ?",
        "text": [
          "Pour chacun des 12 000 poids, le calcul différentiel (backpropagation) répond à une question : si j'augmente un peu ce poids, la loss monte-t-elle ou descend-elle, et à quelle vitesse ? Cette liste de pentes, c'est le <b>gradient</b>.",
          "Imaginez-vous sur une colline dans le brouillard : vous ne voyez pas la vallée, mais vous sentez de quel côté le sol penche sous vos pieds."
        ],
        "takeaway": "Le gradient pointe vers le haut ; on fait un pas dans l'autre sens.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Mise à jour : un petit pas",
        "text": [
          "Chaque poids se déplace un peu à l'opposé de sa pente : <code>w = w − 0.01 × gradient</code>. Le 0,01 est le <b>learning rate</b> (taux d'apprentissage).",
          "Trop grand, le modèle dépasse la cible et la loss rebondit ; trop petit, l'entraînement prend une éternité. Repassez le même client et la prédiction monte à 0,38."
        ],
        "subs": {
          "net": "poids mis à jour",
          "out": "P(churn) = 0,38",
          "loss": "−log(0,38) = 0,97"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1,17 → 0,97"
          }
        ],
        "flows": [
          "Δw",
          "0,38"
        ]
      },
      {
        "title": "Répéter : batches, itérations, epochs",
        "text": [
          "On ne met pas à jour après chaque client. On fait la moyenne du gradient sur un <b>batch</b> de 500 clients, puis on met à jour : c'est une <b>itération</b>. Avec 50 000 clients, 100 itérations font une <b>epoch</b>, un passage complet sur les données.",
          "Après 20 epochs (2 000 mises à jour), la loss moyenne passe de 0,69 à 0,31."
        ],
        "takeaway": "Apprendre = forward, loss, gradient, mise à jour, des millions de fois.",
        "subs": {
          "x": "50 000 clients · batches de 500",
          "net": "epoch 20 sur 20",
          "out": "P(churn) pour chaque client",
          "loss": "moy. 0,31"
        },
        "metrics": [
          {
            "label": "Taille de batch",
            "value": "500"
          },
          {
            "label": "Itérations / epoch",
            "value": "100"
          },
          {
            "label": "Loss moy.",
            "value": "0,69 → 0,31"
          }
        ],
        "flows": [
          "batch",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Savoir s'arrêter",
        "text": [
          "La loss d'entraînement continue de baisser, mais après l'epoch 14 la loss sur le jeu de <em>validation</em> remonte : le réseau mémorise les clients au lieu d'apprendre des motifs. Gardez les poids de l'epoch 14.",
          "Un LLM est entraîné avec cette même boucle ; simplement, sa loss est « à quel point le token suivant m'a-t-il surpris ? » et elle tourne sur des milliers de milliards de tokens."
        ],
        "takeaway": "Arrêtez quand la loss de validation remonte, pas quand la loss d'entraînement cesse de baisser.",
        "subs": {
          "net": "garder les poids epoch 14",
          "loss": "val en hausse après epoch 14"
        },
        "metrics": [
          {
            "label": "Meilleure epoch",
            "value": "14"
          },
          {
            "label": "Loss val",
            "value": "0,34 → 0,39"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "La loss d'entraînement fait des bonds dans tous les sens et ne se stabilise jamais. Quelle est la cause la plus probable ?",
        "options": [
          "Trop peu d'epochs",
          "Le learning rate est trop élevé",
          "La taille de batch est trop grande",
          "Le jeu de test est trop petit"
        ],
        "why": "Un pas trop grand dépasse la vallée à chaque mise à jour, si bien que la loss rebondit au lieu de descendre."
      },
      {
        "q": "80 000 exemples, batch de 400, 5 epochs. Combien de mises à jour des poids ?",
        "options": [
          "400",
          "200",
          "1 000",
          "80 000"
        ],
        "why": "80 000 ÷ 400 = 200 itérations par epoch, fois 5 epochs = 1 000 mises à jour."
      }
    ]
  },
  "epochs-batches-iterations": {
    "title": "Epochs, batches et itérations",
    "summary": "Une équipe support fine-tune un classifieur de tickets : regardez 10 000 tickets passer par batches, les compteurs avancer et la loss baisser, puis apprenez quand s'arrêter.",
    "nodes": {
      "cfg": {
        "label": "Config du job",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Tickets",
        "sub": "10 000 étiquetés · 5 files"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 tickets"
      },
      "model": {
        "label": "Classifieur",
        "sub": "0 mise à jour"
      },
      "log": {
        "label": "Log d'entraînement",
        "sub": "epoch 0 · step 0"
      },
      "gpu": {
        "label": "Mémoire GPU",
        "sub": "24 Go"
      },
      "val": {
        "label": "Jeu de validation",
        "sub": "1 500 tickets mis de côté"
      }
    },
    "edges": {
      "b-m": "1 mise à jour",
      "m-l": "loss",
      "g-b": "doit tenir",
      "v-l": "val loss"
    },
    "steps": [
      {
        "title": "« Que veulent dire ces deux nombres ? »",
        "text": [
          "Une équipe support vous confie 10 000 tickets, chacun étiqueté avec la bonne file (facturation, bugs, remboursements…), et veut un classifieur fine-tuné dessus. La config du job demande deux réglages avant de démarrer.",
          "Les réglages que vous choisissez, au lieu que le modèle les apprenne, sont des <b>hyperparamètres</b>. Ces deux-là décident comment les données alimentent la boucle de descente de gradient que vous venez de voir."
        ],
        "takeaway": "Deux boutons règlent la façon dont les données arrivent au modèle.",
        "metrics": [
          {
            "label": "Tickets",
            "value": "10 000"
          },
          {
            "label": "Batch size",
            "value": "100"
          },
          {
            "label": "Epochs",
            "value": "6"
          }
        ]
      },
      {
        "title": "Découper les données en batches",
        "text": [
          "Les tickets sont mélangés et coupés en paquets de 100. Le <b>batch size</b> est le nombre d'exemples que le modèle regarde avant de modifier ses poids.",
          "10 000 ÷ 100 = 100 batches. Le modèle ne voit jamais les 10 000 d'un coup."
        ],
        "subs": {
          "data": "10 000 → 100 batches",
          "batch": "tickets 1–100"
        },
        "metrics": [
          {
            "label": "Batches",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Un batch, une mise à jour",
        "text": [
          "Le premier batch passe : 100 prédictions, la loss moyenne, un gradient, un petit ajustement des poids. Cette mise à jour unique est une <b>itération</b> (les logs l'appellent souvent « step »).",
          "Le log écrit sa première ligne. Deviner parmi 5 files donne une loss de départ d'environ 1,61."
        ],
        "takeaway": "Itération = un batch en entrée, une mise à jour des poids en sortie.",
        "subs": {
          "model": "1 mise à jour",
          "log": "epoch 1 · step 1/100"
        },
        "metrics": [
          {
            "label": "Itération",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1,61"
          }
        ],
        "flows": [
          "batch 1",
          "1,61"
        ]
      },
      {
        "title": "Regardez les compteurs avancer",
        "text": [
          "Batch 2, batch 3… batch 100. Chaque ticket a maintenant servi exactement une fois : ce passage complet est une <b>epoch</b>. La loss est passée de 1,61 à 0,62.",
          "À l'epoch suivante, les tickets sont remélangés et redécoupés. La plupart des logs continuent de compter les steps (101, 102…), donc 6 epochs se terminent au step 600."
        ],
        "takeaway": "Epoch = chaque exemple vu une fois. Itérations par epoch = exemples ÷ batch size.",
        "subs": {
          "batch": "tickets 9 901–10 000",
          "model": "100 mises à jour",
          "log": "epoch 1 finie · loss 0,62"
        },
        "metrics": [
          {
            "label": "Itération",
            "value": "100 / 100"
          },
          {
            "label": "Epoch",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1,61 → 0,62"
          }
        ]
      },
      {
        "title": "Des batches plus gros ou plus petits ?",
        "text": [
          "Tout le batch doit tenir d'un coup dans la <b>mémoire GPU</b>. Batch de 1 000 : seulement 10 mises à jour régulières par epoch, mais il risque de ne pas tenir. Batch de 10 : il tient sans problème, 1 000 mises à jour par epoch, mais chacune ne repose que sur 10 tickets, donc la loss fait des zigzags.",
          "Ici, 100 est le bon compromis."
        ],
        "takeaway": "Batch plus gros : plus régulier, moins de mises à jour, plus de mémoire.",
        "subs": {
          "gpu": "24 Go · batch 100 tient"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1 000 steps bruités"
          },
          {
            "label": "Batch 100",
            "value": "100 steps"
          },
          {
            "label": "Batch 1 000",
            "value": "mémoire saturée"
          }
        ]
      },
      {
        "title": "Plus d'epochs, ce n'est pas toujours mieux",
        "text": [
          "Après chaque epoch, le modèle note aussi 1 500 tickets mis de côté, le jeu de validation de la leçon sur le découpage. La loss d'entraînement continue de baisser jusqu'à 0,09 à l'epoch 6. La loss de validation touche son minimum à 0,52 à l'epoch 3, puis remonte à 0,68.",
          "À partir de l'epoch 4, le modèle mémorise les tickets : c'est le <b>surapprentissage</b>."
        ],
        "takeaway": "Loss d'entraînement en baisse, loss de validation en hausse : vous avez entraîné trop longtemps.",
        "subs": {
          "model": "600 mises à jour · epoch 6",
          "log": "meilleure val : epoch 3"
        },
        "metrics": [
          {
            "label": "Train loss",
            "value": "0,62 → 0,09"
          },
          {
            "label": "Val loss",
            "value": "0,52 → 0,68"
          },
          {
            "label": "Meilleure epoch",
            "value": "3"
          }
        ],
        "flows": [
          "train 0,09",
          "val 0,68"
        ]
      },
      {
        "title": "Lire le log pour le client",
        "text": [
          "Le client est ravi de voir « loss 0,09 ». Vous montrez plutôt la colonne de validation et réglez <code>n_epochs: 3</code> : 300 itérations au lieu de 600, la moitié de la facture GPU, et un modèle qui généralise mieux.",
          "Ou gardez les 6 epochs, enregistrez un <b>checkpoint</b> après chacune, puis livrez celui de l'epoch 3."
        ],
        "takeaway": "Dans un log d'entraînement, lisez la loss de validation par epoch, pas la dernière loss d'entraînement.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 mises à jour · epoch 3",
          "log": "epoch 3 · train 0,30 · val 0,52"
        },
        "metrics": [
          {
            "label": "Itérations",
            "value": "600 → 300"
          },
          {
            "label": "Val loss",
            "value": "0,52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Un job de fine-tuning a 24 000 exemples, un batch size de 32 et 3 epochs. Le log affiche « step 1500 ». Où en est l'entraînement ?",
        "options": [
          "Presque à la fin de l'epoch 3",
          "L'epoch 2 vient de se terminer",
          "L'epoch 1 n'est pas encore finie",
          "Il est déjà terminé"
        ],
        "why": "24 000 ÷ 32 = 750 itérations par epoch, donc le step 1 500 marque la fin de l'epoch 2. Le total est de 2 250 steps."
      },
      {
        "q": "Un job plante avec « CUDA out of memory » dès le premier step. Quelle est la première correction la moins chère ?",
        "options": [
          "Réduire le nombre d'epochs",
          "Ajouter des données d'entraînement",
          "Augmenter le learning rate",
          "Réduire le batch size"
        ],
        "why": "La mémoire utilisée croît avec le nombre d'exemples traités en même temps. Les epochs changent la durée de l'entraînement, pas ce qui doit tenir en mémoire."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Fonctions d'activation et softmax",
    "summary": "Pourquoi chaque neurone a besoin d'une courbure (sigmoïde, tanh, ReLU), et comment le softmax transforme des scores bruts en cotes dont la somme fait 100%.",
    "nodes": {
      "msg": {
        "label": "Chat support",
        "sub": "« Ma facture a doublé ce mois-ci »"
      },
      "neuron": {
        "label": "Un neurone",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoïde",
        "sub": "écrase vers 0…1"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "écrase vers −1…1"
      },
      "relu": {
        "label": "ReLU",
        "sub": "négatifs → 0"
      },
      "logits": {
        "label": "Couche de sortie",
        "sub": "3 scores bruts (logits)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "scores → cotes"
      }
    },
    "edges": {
      "m-n": "variables",
      "r-l": "couches cachées",
      "l-s": "logits"
    },
    "steps": [
      {
        "title": "Des droites empilées restent une droite",
        "text": [
          "L'opérateur télécom veut maintenant router les chats de support vers facturation, résiliation ou technique. Chaque neurone multiplie ses entrées par des poids et les additionne : une <b>somme pondérée</b>, ici z = −1,5.",
          "Empilez trois couches qui ne font que ça et elles s'effondrent : ×2, puis ×3, puis ×0,5, c'est juste ×3. La profondeur ne vous apporterait rien."
        ],
        "takeaway": "Sans courbure, 50 couches font le travail d'une seule.",
        "subs": {
          "neuron": "z = w·x + b = −1,5"
        },
        "metrics": [
          {
            "label": "Somme pondérée z",
            "value": "−1,5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, puis ×3, puis ×0,5 = juste ×3"
      },
      {
        "title": "Sigmoïde : courber vers 0…1",
        "text": [
          "Chaque neurone fait donc passer z dans une <b>fonction d'activation</b>, une courbe au lieu d'une droite. C'est cette courbure qui permet aux couches de construire des motifs courbes, comme dans le monde réel.",
          "Vous avez vu la sigmoïde en sortie du modèle de churn : elle écrase n'importe quel nombre dans 0…1. Ici, −1,5 devient 0,18."
        ],
        "subs": {
          "sig": "−1,5 → 0,18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1,5"
          },
          {
            "label": "sigmoïde",
            "value": "0,18"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "Tanh : le même S, centré sur zéro",
        "text": [
          "<b>Tanh</b> a la même forme en S mais couvre −1…1, donc les entrées négatives restent nettement négatives : −1,5 devient −0,91.",
          "Les deux courbes s'aplatissent aux extrémités. Donnez-leur un grand nombre et un petit ajustement du poids ne change presque pas la sortie : le gradient s'estompe et l'apprentissage ralentit dans les réseaux profonds."
        ],
        "subs": {
          "tanh": "−1,5 → −0,91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1,5"
          },
          {
            "label": "sigmoïde",
            "value": "0,18"
          },
          {
            "label": "tanh",
            "value": "−0,91"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "ReLU : les négatifs deviennent 0",
        "text": [
          "<b>ReLU</b> est la courbure la plus simple : garder les positifs, mettre les négatifs à 0. Notre −1,5 devient 0 ; un +2,0 resterait 2,0.",
          "Elle est peu coûteuse à calculer et ne s'aplatit pas pour les valeurs positives : c'est le choix par défaut dans les couches cachées. La sigmoïde et tanh servent surtout en sortie et dans des cas particuliers."
        ],
        "takeaway": "Couches cachées : ReLU par défaut.",
        "subs": {
          "relu": "−1,5 → 0 · +2,0 → 2,0"
        },
        "metrics": [
          {
            "label": "sigmoïde",
            "value": "0,18"
          },
          {
            "label": "tanh",
            "value": "−0,91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "La couche de sortie donne trois scores bruts",
        "text": [
          "Après les couches cachées ReLU, la <b>couche de sortie</b> donne un score brut par destination. Vous avez vu ces logits dans le modèle de churn : n'importe quelle taille, n'importe quel signe, pas encore des probabilités.",
          "Pour ce chat : facturation 2,0, résiliation 1,0, technique 0,1. La facturation gagne, mais de combien ?"
        ],
        "subs": {
          "logits": "factu 2,0 · résil 1,0 · tech 0,1"
        },
        "metrics": [
          {
            "label": "facturation",
            "value": "2,0"
          },
          {
            "label": "résiliation",
            "value": "1,0"
          },
          {
            "label": "technique",
            "value": "0,1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax : des scores aux cotes qui totalisent 100%",
        "text": [
          "Le <b>softmax</b> élève e à la puissance de chaque score et divise par le total : 7,4, 2,7 et 1,1 sur 11,2. Résultat : facturation 66%, résiliation 24%, technique 10%, toujours 100% au total.",
          "Un LLM fait exactement cela sur ~100 000 tokens pour obtenir ses cotes du token suivant, comme vous le verrez à l'étape 2."
        ],
        "takeaway": "Softmax : n'importe quels scores en entrée, des cotes qui totalisent 100% en sortie.",
        "subs": {
          "soft": "factu 66% · résil 24% · tech 10%"
        },
        "metrics": [
          {
            "label": "facturation",
            "value": "66%"
          },
          {
            "label": "résiliation",
            "value": "24%"
          },
          {
            "label": "technique",
            "value": "10%"
          }
        ],
        "flows": [
          "2,0 · 1,0 · 0,1"
        ]
      },
      {
        "title": "« Confiance 0,97 » est un softmax, pas une promesse",
        "text": [
          "Quand le modèle d'un client affiche « confiance 0,97 », ce nombre sort d'un softmax. La somme tombe juste, mais personne ne l'a confronté à la réalité. Beaucoup de modèles sont trop sûrs d'eux.",
          "Avant que quelqu'un fixe un seuil dessus, mesurez la <b>calibration</b> : parmi les chats notés ≈ 0,97, combien étaient vraiment justes ? Si c'est 85%, dites-le."
        ],
        "takeaway": "Le softmax donne la forme d'une probabilité, pas une vérité calibrée. Mesurez-la.",
        "subs": {
          "soft": "factu 0,97 · vérifié : ≈ 85% juste"
        },
        "metrics": [
          {
            "label": "Le modèle dit",
            "value": "0,97"
          },
          {
            "label": "Vraiment juste",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0,97"
        ],
        "callout": "Sûr à 97%. Juste ≈ 85% du temps."
      }
    ],
    "quiz": [
      {
        "q": "Pour aller plus vite, un collègue retire toutes les fonctions d'activation d'un réseau de 10 couches. Que se passe-t-il ?",
        "options": [
          "Il se réduit à une seule formule linéaire et ne peut plus apprendre de motifs courbes",
          "Il s'entraîne plus vite et marche tout aussi bien",
          "Ses sorties deviennent des probabilités dont la somme fait 1",
          "Il lui faut plus d'epochs mais il atteint la même accuracy"
        ],
        "why": "Des couches linéaires empilées restent une seule couche linéaire. Ce sont les courbures entre elles qui rendent la profondeur utile."
      },
      {
        "q": "Le classifieur de documents d'un assureur étiquette une page « sinistre médical, confiance 0,99 » et se trompe. Le client demande comment 0,99 peut être faux. Que lui répondez-vous ?",
        "options": [
          "Les sorties du softmax totalisent 1, donc 0,99 veut dire que le modèle est certain",
          "Montez le seuil à 0,999 et les erreurs disparaîtront",
          "Le 0,99 est un softmax sur des scores bruts, pas une probabilité vérifiée ; mesurez d'abord la calibration sur des pages étiquetées",
          "Le modèle est cassé et doit être réentraîné de zéro"
        ],
        "why": "Le softmax produit toujours des nombres qui ressemblent à des probabilités. Savoir si 0,99 veut dire « juste 99% du temps » est une question empirique, à trancher sur des données étiquetées."
      }
    ]
  }
});
