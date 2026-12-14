// Français: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
          "Un assureur vous confie 100 000 sinistres passés, chacun étiqueté « fraude » ou « légitime » par des enquêteurs. Il veut un modèle qui signale les nouvelles fraudes, et il veut savoir quelle sera sa qualité <em>avant</em> la mise en production.",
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
          "Gardez le même taux de fraude de 2% dans chaque tranche (découpage stratifié), sinon le jeu de test risque d'avoir trop peu de cas de fraude pour conclure quoi que ce soit."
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
          "Le modèle s'ajuste aux sinistres d'entraînement. Sur ceux-ci, il atteint 99% d'accuracy, ce qui sonne bien et ne veut pas dire grand-chose.",
          "Un modèle peut mémoriser des bizarreries de ses données d'entraînement (les habitudes de frappe d'un gestionnaire, un motif dans les identifiants) au lieu d'apprendre à quoi ressemble la fraude. C'est le <b>surapprentissage</b> (overfitting), ou forte variance."
        ],
        "takeaway": "Des scores d'entraînement élevés sont attendus. Ils ne prouvent encore rien.",
        "subs": {
          "model": "accuracy entraînement 99%"
        },
        "metrics": [
          {
            "label": "Accuracy train",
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
          "Vous essayez trois versions : une simple, une profonde et une intermédiaire. Chacune est entraînée sur le jeu d'entraînement et évaluée sur le jeu de validation.",
          "La profonde chute de 99% à 88% en validation (elle a surappris). La simple obtient 90% (trop simple, fort biais). L'intermédiaire obtient 94% et l'emporte. C'est en validation que l'on fait des choix."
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
          "C'est seulement maintenant que vous déverrouillez le jeu de test et évaluez le modèle choisi, une seule fois. Il obtient 93%, un peu moins qu'en validation, ce qui est normal : vous avez réglé sur la validation, donc elle est un peu optimiste.",
          "Ce 93% est le chiffre qui va sur la slide du client. Si vous revenez ajuster après l'avoir vu, le jeu de test devient un second jeu de validation et perd sa valeur."
        ],
        "takeaway": "Le jeu de test ne sert qu'une fois, à la fin.",
        "subs": {
          "score": "93% sur sinistres inédits"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Attention aux fuites : découpez par date",
        "text": [
          "Six mois après le lancement, l'accuracy réelle est de 81%. La cause : le même assuré apparaissait à la fois dans l'entraînement et le test, et certaines variables étaient remplies <em>après</em> l'enquête. Le jeu de test a fuité.",
          "Pour tout ce qui prédit l'avenir, découpez par date : entraînez sur les sinistres 2023–2024, testez sur ceux de 2025. Vous obtenez un chiffre plus bas mais honnête avant le lancement, plutôt qu'une mauvaise surprise après."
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
  }
});
