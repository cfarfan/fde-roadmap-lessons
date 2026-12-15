// Français: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Comment se construit une réponse RAG",
    "summary": "Suivez une question de support à travers l'indexation, le retrieval et une réponse ancrée dans les sources.",
    "nodes": {
      "docs": {
        "label": "Centre d'aide + tickets",
        "sub": "12 000 pages",
        "tag": "données client"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "~400 tokens chacun"
      },
      "embed1": {
        "label": "Modèle d'embedding",
        "sub": "texte → 1 024 nombres"
      },
      "vdb": {
        "label": "Base vectorielle",
        "sub": "61 000 vecteurs",
        "tag": "vector db"
      },
      "user": {
        "label": "Agent support",
        "sub": "« Résiliation après 30 jours ? »"
      },
      "app": {
        "label": "Service RAG",
        "sub": "votre code"
      },
      "embed2": {
        "label": "Modèle d'embedding",
        "sub": "même modèle"
      },
      "llm": {
        "label": "LLM",
        "sub": "rédige la réponse"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "question + 4 meilleurs chunks"
      }
    },
    "edges": {
      "d-c": "découper",
      "c-e": "embedder",
      "e-v": "stocker",
      "u-a": "question",
      "a-e": "embedder la requête",
      "e2-v": "plus proches voisins",
      "v-ctx": "4 meilleurs chunks",
      "llm-a": "réponse + sources",
      "a-u": "réponse"
    },
    "groups": {
      "idx": "Indexation · tourne à l'avance",
      "query": "Réponse · tourne à chaque question"
    },
    "steps": [
      {
        "title": "Le client a le savoir, le modèle non",
        "text": [
          "Un assureur veut un assistant pour son équipe support. Les réponses se trouvent dans 12 000 pages du centre d'aide et d'anciens tickets, sur lesquels aucun modèle public n'a été entraîné.",
          "<b>RAG</b> (retrieval-augmented generation) règle cela sans rien entraîner : trouver d'abord les passages pertinents, puis les donner au modèle avec la question."
        ],
        "takeaway": "RAG = chercher d'abord, puis répondre à partir de ce qu'on a trouvé."
      },
      {
        "title": "Indexer une fois : découper, embedder, stocker",
        "text": [
          "À l'avance, un chunker découpe chaque page en passages de quelques centaines de tokens. Un <b>modèle d'embedding</b> transforme chaque passage en vecteur : une liste de nombres où les sens proches se retrouvent proches.",
          "Les vecteurs vont dans une base vectorielle. Cela tourne en batch, puis à nouveau chaque fois que les documents changent."
        ],
        "metrics": [
          {
            "label": "Pages",
            "value": "12 000"
          },
          {
            "label": "Chunks",
            "value": "61 000"
          }
        ],
        "flows": [
          "page",
          "chunk",
          "vec"
        ]
      },
      {
        "title": "Une question arrive",
        "text": [
          "Un agent support demande : « Un client peut-il résilier après 30 jours ? » La requête part vers votre <b>service RAG</b>, le code qu'un FDE écrit généralement sur place."
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Embedder la question et chercher par le sens",
        "text": [
          "Le service embedde la question avec le <b>même</b> modèle d'embedding que celui utilisé pour les documents, si bien que les deux vivent dans le même espace vectoriel.",
          "La base vectorielle renvoie les chunks dont les vecteurs sont les plus proches de celui de la question. Cela marche même quand la formulation diffère (« résilier » vs « mettre fin au contrat »)."
        ],
        "metrics": [
          {
            "label": "Temps de recherche",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "Q",
          "vec"
        ]
      },
      {
        "title": "Construire le prompt avec les meilleurs résultats",
        "text": [
          "Les quatre chunks les plus proches sont collés dans le prompt à côté de la question, avec une instruction : <b>réponds uniquement à partir de ces passages et cite-les</b>."
        ],
        "flows": [
          "4 chunks"
        ],
        "callout": "Politique de résiliation §4.2, FAQ n°118, ticket 88213, CG p.3"
      },
      {
        "title": "Le LLM répond à partir des passages",
        "text": [
          "Le modèle lit la question et les passages récupérés, et rédige une réponse qui renvoie à ses sources. Il ne se souvient pas de ses données d'entraînement ; <b>il lit ce que vous lui avez donné</b>."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Génération",
            "value": "1,8 s"
          }
        ],
        "flows": [
          "prompt",
          "réponse"
        ]
      },
      {
        "title": "Répondre avec des sources, et savoir où ça casse",
        "text": [
          "L'agent obtient une réponse plus des liens vers la politique §4.2, pour pouvoir vérifier. Quand une réponse RAG est fausse, c'est généralement un problème de <em>retrieval</em> (le bon chunk n'est jamais revenu), pas un problème de modèle.",
          "C'est pourquoi les leçons suivantes traitent du chunking, de la recherche hybride et du reranking, et pourquoi l'étape 8 évalue le retrieval séparément."
        ],
        "takeaway": "Déboguez RAG d'abord côté retrieval : le bon passage est-il arrivé dans le prompt ?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'assistant a donné une mauvaise réponse sur les résiliations. Que vérifiez-vous en premier ?",
        "options": [
          "Passer à un LLM plus gros",
          "Si le bon chunk de politique figurait parmi les meilleurs résultats récupérés",
          "Monter la température",
          "Fine-tuner le modèle sur le centre d'aide"
        ],
        "why": "La plupart des échecs RAG sont des échecs de retrieval. Si le passage n'a jamais atteint le prompt, aucun modèle ne peut y répondre."
      }
    ]
  },
  "embedding-models-ann-hnsw": {
    "title": "Modèles d'embedding et recherche vectorielle rapide (ANN, HNSW)",
    "summary": "Une chaîne de réparation de téléphones cherche dans 5 millions de chunks par texte ou par photo : comment le modèle d'embedding a appris son espace, et comment HNSW trouve les chunks les plus proches en 5 ms au lieu de 400.",
    "nodes": {
      "pairs": {
        "label": "Paires assorties",
        "sub": "question ↔ sa réponse",
        "tag": "données d'entraînement"
      },
      "q": {
        "label": "Technicien",
        "sub": "« lignes vertes après chute »"
      },
      "photo": {
        "label": "Photo du téléphone",
        "sub": "écran fissuré, sans texte",
        "tag": "requête photo"
      },
      "enc": {
        "label": "Modèle d'embedding",
        "sub": "encodeur · 1 vecteur chacun"
      },
      "vdb": {
        "label": "Base vectorielle",
        "sub": "5 000 000 vecteurs",
        "tag": "vector db"
      },
      "a2": {
        "label": "Point d'entrée",
        "sub": "« réparation téléphone »",
        "tag": "vecteur"
      },
      "b2": {
        "label": "Hub écrans",
        "sub": "« problèmes d'affichage »",
        "tag": "vecteur"
      },
      "b1": {
        "label": "Hub écrans",
        "sub": "même vecteur",
        "tag": "vecteur"
      },
      "c1": {
        "label": "Pannes OLED",
        "sub": "« lignes, scintillement »",
        "tag": "vecteur"
      },
      "c0": {
        "label": "Pannes OLED",
        "sub": "liens courts",
        "tag": "vecteur"
      },
      "d0": {
        "label": "Guide 4471",
        "sub": "remplacer l'écran OLED",
        "tag": "plus proche"
      },
      "knobs": {
        "label": "Réglages de l'index",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "long saut",
      "b-c": "saut",
      "c-d": "pas fin"
    },
    "groups": {
      "l2": "Couche 2 · clairsemée, longs sauts",
      "l1": "Couche 1 · plus dense",
      "l0": "Couche 0 · complète"
    },
    "steps": [
      {
        "title": "5 millions de chunks, une question",
        "text": [
          "Une chaîne de réparation de téléphones veut que ses 600 boutiques puissent chercher dans 5 millions de chunks de guides de réparation et d'anciens tickets. Un technicien tape « lignes vertes après une chute ».",
          "Vous avez vu les vecteurs à l'étape 2. La machine qui les produit est un <b>encodeur</b> : un transformer qui lit tout le texte et sort un vecteur, 1 024 nombres, par chunk ou par requête."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5 000 000"
          },
          {
            "label": "Nombres par vecteur",
            "value": "1 024"
          }
        ],
        "flows": [
          "texte",
          "1 024 nombres"
        ]
      },
      {
        "title": "Comment il a appris : des paires assorties",
        "text": [
          "Personne n'a fixé ces nombres à la main. L'encodeur a été entraîné sur des millions de paires assorties, par exemple une question et l'article qui y répond. Cet <b>entraînement contrastif</b> rapproche chaque paire et éloigne les paires qui ne vont pas ensemble.",
          "Requêtes et chunks doivent donc utiliser le même modèle : un autre modèle a un autre espace. Changer de modèle oblige à ré-embedder les 5 millions de chunks."
        ],
        "takeaway": "Un seul modèle pour les chunks et les requêtes. Si vous le changez, ré-embeddez tout.",
        "flows": [
          "paire → rapprochée",
          "intrus → éloigné"
        ],
        "callout": "« lignes à l'écran après chute » ↔ « remplacement de l'écran OLED »"
      },
      {
        "title": "Une photo peut servir de requête",
        "text": [
          "Désormais, le technicien photographie simplement le téléphone fissuré. Un modèle d'<b>embedding d'images</b>, entraîné sur des photos associées à des légendes, place images et textes dans un même espace.",
          "Le vecteur de la photo atterrit à côté du texte du Guide 4471, « remplacer l'écran OLED » : le bon guide remonte sans qu'un seul mot soit tapé."
        ],
        "metrics": [
          {
            "label": "Requête",
            "value": "photo"
          },
          {
            "label": "1er résultat",
            "value": "Guide 4471"
          }
        ],
        "flows": [
          "photo",
          "vecteur"
        ],
        "callout": "1er résultat : Guide 4471, remplacer l'écran OLED"
      },
      {
        "title": "La recherche exacte lit tous les vecteurs",
        "text": [
          "« Le plus proche » cache un coût. La <b>recherche exacte</b> (force brute) compare la requête aux 5 millions de vecteurs : environ 5 milliards de multiplications, à chaque requête.",
          "Le résultat est parfait, et il prend environ 400 ms. Avec 600 boutiques qui cherchent en même temps, les requêtes s'accumulent et l'assistant paraît lent."
        ],
        "subs": {
          "vdb": "vérifie les 5 000 000"
        },
        "metrics": [
          {
            "label": "Vecteurs vérifiés",
            "value": "5 000 000"
          },
          {
            "label": "Latence",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "requête"
        ],
        "callout": "5 000 000 × 1 024 ≈ 5 milliards de multiplications"
      },
      {
        "title": "Approximatif : sauter presque tout",
        "text": [
          "La recherche des <b>plus proches voisins approximatifs</b> (ANN) construit un index une fois, puis ne vérifie que quelques milliers de vecteurs prometteurs par requête.",
          "Elle peut rater un vrai voisin : sur le vrai top 100, elle en trouve environ 98. En échange, une recherche prend environ 5 ms au lieu de 400. Pour un assistant de réparation, le choix est vite fait."
        ],
        "takeaway": "L'ANN sacrifie un peu de recall pour beaucoup de vitesse.",
        "subs": {
          "vdb": "index ANN · vérifie ≈ 2 000"
        },
        "metrics": [
          {
            "label": "Vecteurs vérifiés",
            "value": "≈ 2 000"
          },
          {
            "label": "Latence",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "requête"
        ]
      },
      {
        "title": "HNSW : zoomer couche par couche",
        "text": [
          "L'index ANN le plus courant est <b>HNSW</b>, un graphe en couches. La couche du haut, clairsemée, relie peu de vecteurs par de longs sauts ; la couche du bas contient les 5 millions avec des liens courts.",
          "La requête part du point d'entrée, saute vers le voisin le plus proche, et descend d'une couche quand aucun ne l'est plus. Chaque couche resserre la recherche."
        ],
        "takeaway": "Longs sauts en haut, pas fins en bas.",
        "metrics": [
          {
            "label": "Vecteurs vérifiés",
            "value": "≈ 2 000"
          },
          {
            "label": "Latence",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "requête",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Le régler sur les requêtes du client",
        "text": [
          "Deux réglages fixent le compromis : <code>M</code>, le nombre de liens par vecteur (plus de mémoire, meilleurs chemins), et <code>ef</code>, les candidats gardés pendant la recherche (plus lent, meilleur recall).",
          "Mesurez le <b>recall@k</b> : sur le top 10 exact, combien HNSW en a-t-il renvoyé ? Lancez 500 vraies requêtes des deux façons, puis prenez le plus petit <code>ef</code> qui atteint la cible, ici 97 %."
        ],
        "takeaway": "Ne livrez jamais les réglages par défaut de l'index : testez le recall@k sur de vraies requêtes et choisissez.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99,6 % · 14 ms"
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
        "q": "Une banque garde ses 2 millions de vecteurs stockés mais commence à embedder les requêtes avec un modèle plus récent et meilleur. Qu'arrive-t-il à la recherche ?",
        "options": [
          "Les résultats s'améliorent, car le modèle des requêtes est meilleur",
          "Seule la latence change ; les résultats restent les mêmes",
          "Les résultats deviennent surtout hors sujet : vecteurs des requêtes et des chunks ne partagent plus un espace",
          "Le recall@10 monte, puisque l'ANN est de toute façon approximatif"
        ],
        "why": "Chaque modèle a ses propres coordonnées. Requêtes et chunks doivent venir du même modèle : changer de modèle oblige à ré-embedder toute la collection."
      },
      {
        "q": "La recherche HNSW d'un retailer répond en 3 ms, mais le recall@10 sur 500 requêtes de test est de 88 %. La cible est 97 % et la latence peut monter jusqu'à 20 ms. Qu'essayez-vous d'abord ?",
        "options": [
          "Augmenter ef et mesurer à nouveau le recall@10",
          "Passer à une recherche exacte sur tous les vecteurs",
          "Re-découper chaque document en morceaux plus petits",
          "Renvoyer le top 5 au lieu du top 10"
        ],
        "why": "ef fixe le nombre de candidats que garde la recherche. Il reste de la marge en latence : échangez-en une partie contre du recall, et vérifiez avec les mêmes requêtes de test."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking : la découpe décide de ce que vous trouvez",
    "summary": "Corriger un assistant bancaire qui cite les frais de la mauvaise carte en changeant la façon de découper les documents.",
    "nodes": {
      "doc": {
        "label": "PDF conditions cartes",
        "sub": "38 produits · 900 pages",
        "tag": "données client"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "tous les 400 tokens"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "« ...Carte Platinum. 5. Frais. Les frais ci-dessous s'appliquent à... »"
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "« | Retard de paiement | 39 $ | Paiement rejeté | 29 $ |... »"
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "« ...frais à l'étranger 2,5%. 6. Récompenses... »"
      },
      "q": {
        "label": "Question",
        "sub": "« Frais de retard, carte Platinum ? »"
      },
      "ctxw": {
        "label": "Rédacteur de contexte",
        "sub": "LLM, un appel par chunk"
      }
    },
    "edges": {
      "d-c": "découper",
      "q-2": "1er résultat ?",
      "ch-w": "chunk + doc",
      "w-3": "+ 1 ligne"
    },
    "steps": [
      {
        "title": "Avant la recherche, quelqu'un décide où couper",
        "text": [
          "Une banque de détail veut que l'assistant de son centre de contact réponde aux questions de frais à partir des conditions de ses 38 cartes et prêts, environ 900 pages de PDF.",
          "Rien n'est embeddé en entier. Un chunker découpe d'abord chaque document en morceaux, et chaque morceau est cherché séparément. La découpe décide de ce qu'une recherche peut trouver."
        ],
        "takeaway": "Un chunk est l'unité de retrieval : il doit avoir du sens à lui seul.",
        "metrics": [
          {
            "label": "Pages",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Les chunks de taille fixe coupent à travers le sens",
        "text": [
          "La première version coupe tous les 400 tokens, où que ça tombe. Le chunk 212 contient le tableau des frais, mais les mots « Carte Platinum » ont atterri dans le chunk 211.",
          "Interrogée sur les frais de retard Platinum, la recherche renvoie un chunk avec « 39 $ » et aucun nom de produit. Il n'est pas mieux classé que le tableau de la carte Gold, et l'assistant cite le mauvais une fois sur quatre."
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
        "callout": "Un tableau de frais sans nom de produit"
      },
      {
        "title": "Le chevauchement aide les phrases, pas la structure",
        "text": [
          "Une première correction courante est le chevauchement (overlap) : chaque chunk répète les 60 derniers tokens du précédent, si bien qu'une phrase coupée à une frontière apparaît entière quelque part.",
          "Cela sauve les phrases coupées, mais le titre est 300 tokens au-dessus du tableau, toujours hors de portée. Le chevauchement est une assurance bon marché, pas un remède."
        ],
        "subs": {
          "chunker": "400 tokens · 60 de chevauchement"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunks",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Un chunking qui suit la structure",
        "text": [
          "À la place, analysez la structure du document : découpez selon les titres et les sections, et ne coupez jamais un tableau. Chaque chunk porte son chemin de titres, par exemple « Carte Platinum › 5. Frais › Retard de paiement ».",
          "Les PDF scannés ont d'abord besoin d'OCR pour que le parser voie les titres et les bordures de tableaux. C'est souvent la partie la plus lente d'une vraie mission."
        ],
        "takeaway": "Coupez là où l'auteur a coupé : sections, éléments de liste, tableaux entiers.",
        "subs": {
          "chunker": "par section, tableaux entiers",
          "c1": "Carte Platinum › 4. Intérêts › TAEG achats 24,9%...",
          "c2": "Carte Platinum › 5. Frais › Retard de paiement 39 $, paiement rejeté 29 $",
          "c3": "Carte Platinum › 5. Frais › Transactions à l'étranger 2,5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "match"
        ]
      },
      {
        "title": "Contextual retrieval : ajouter une ligne de contexte",
        "text": [
          "Certains chunks perdent encore leur sens hors contexte : « Ces frais sont offerts la première année » (quels frais ? quelle carte ?). Alors, avant l'embedding, un LLM lit chaque chunk avec son document entier et écrit une courte phrase qui le situe.",
          "Cette phrase est stockée avec le chunk, à la fois dans l'index vectoriel et dans l'index par mots-clés. Cela coûte un appel LLM bon marché par chunk à l'indexation, et le prompt caching sur le document maintient ce coût bas."
        ],
        "subs": {
          "c3": "[Conditions carte Platinum, 2026, section frais] Ces frais sont offerts la première année."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Coût d'indexation",
            "value": "≈ 18 $ une fois"
          }
        ],
        "flows": [
          "chunk",
          "+ contexte"
        ]
      },
      {
        "title": "Choisir en mesurant, pas à l'intuition",
        "text": [
          "Les petits chunks correspondent précisément mais portent peu de contexte ; les gros portent du contexte mais brouillent l'embedding et remplissent le prompt. Entre 300 et 800 tokens est un point de départ courant.",
          "Le FDE tranche avec des données : 100 vraies questions tirées des journaux d'appels, chacune avec le passage qui y répond, et le recall@5 de chaque option de chunking."
        ],
        "takeaway": "Constituez d'abord un petit jeu de questions ; le chunking devient alors un choix mesurable.",
        "metrics": [
          {
            "label": "Fixe 400",
            "value": "61%"
          },
          {
            "label": "Par section",
            "value": "78%"
          },
          {
            "label": "+ ligne contexte",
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
        "q": "La recherche renvoie sans cesse un chunk de tableau de frais qui ne dit pas à quel produit il appartient. Qu'est-ce qui corrige la cause racine ?",
        "options": [
          "Porter le chevauchement à 200 tokens",
          "Utiliser un modèle d'embedding plus gros",
          "Découper selon la structure du document et joindre le chemin de titres (ou une ligne de contexte) à chaque chunk",
          "Renvoyer les 20 meilleurs chunks au lieu des 5 meilleurs"
        ],
        "why": "Il manque au chunk lui-même l'information qui l'identifie. Le chunking structurel et le contextual retrieval remettent cette information dans le chunk."
      }
    ]
  },
  "inverted-index-colbert": {
    "title": "Deux autres façons de matcher : index inversé et ColBERT",
    "summary": "Un vendeur de pièces auto retrouve des références exactes en quelques millisecondes grâce à un index inversé, et les questions floues grâce à un vecteur par token, au prix du stockage.",
    "nodes": {
      "clerk": {
        "label": "Vendeur comptoir",
        "sub": "« BP-7731 plaquettes arr. »"
      },
      "store": {
        "label": "Tous les chunks",
        "sub": "5 000 000 chunks"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 ids : 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "arrière",
        "sub": "410 000 ids",
        "tag": "posting list"
      },
      "t3": {
        "label": "plaquettes",
        "sub": "96 000 ids",
        "tag": "posting list"
      },
      "res": {
        "label": "Résultats",
        "sub": "chunks 18802, 90233"
      },
      "mech": {
        "label": "Mécanicien",
        "sub": "« plaquettes anti-grincement »"
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 tokens → 1 vecteur"
      },
      "qt1": {
        "label": "arrière",
        "sub": "128 nombres",
        "tag": "token requête"
      },
      "qt2": {
        "label": "plaquettes",
        "sub": "128 nombres",
        "tag": "token requête"
      },
      "qt3": {
        "label": "grincement",
        "sub": "128 nombres",
        "tag": "token requête"
      },
      "dt1": {
        "label": "arrière",
        "sub": "128 nombres",
        "tag": "token chunk"
      },
      "dt2": {
        "label": "plaquettes",
        "sub": "128 nombres",
        "tag": "token chunk"
      },
      "dt3": {
        "label": "céramique",
        "sub": "128 nombres",
        "tag": "token chunk"
      },
      "dt4": {
        "label": "bruit",
        "sub": "128 nombres",
        "tag": "token chunk"
      },
      "score": {
        "label": "Score du chunk",
        "sub": "0,97 + 0,95 + 0,81 = 2,73"
      },
      "disk": {
        "label": "Taille de l'index",
        "sub": "≈ 380 Go brut"
      }
    },
    "edges": {
      "c-s": "lire chaque chunk",
      "c-2": "chercher",
      "2-r": "intersecter",
      "m-v": "cosinus 0,62",
      "x1": "0,97",
      "x2": "0,95",
      "x3": "0,81"
    },
    "groups": {
      "qg": "Requête · 3 vecteurs",
      "dg": "Chunk 4021 · 380 vecteurs"
    },
    "steps": [
      {
        "title": "Lire 5 millions de chunks par question",
        "text": [
          "Un vendeur de pièces auto indexe 5 millions de chunks de catalogues et de guides de compatibilité. Un vendeur au comptoir tape « BP-7731 plaquettes arrière ».",
          "La méthode naïve pour trouver des mots exacts consiste à lire chaque chunk et à vérifier. Cela prend environ 4 secondes par recherche, et il y a la queue au comptoir. La recherche par mots-clés doit faire quelque chose de plus malin."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5 000 000"
          },
          {
            "label": "Scan complet",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "scan"
        ]
      },
      {
        "title": "Inverser : mot → liste de chunks",
        "text": [
          "Au moment de l'indexation, construisez un <b>index inversé</b> : un dictionnaire qui associe chaque mot aux ids des chunks qui le contiennent. C'est l'index à la fin du livre, pas le livre.",
          "La requête fait alors trois recherches dans le dictionnaire, une par mot, et n'ouvre jamais un chunk."
        ],
        "metrics": [
          {
            "label": "Recherches",
            "value": "3"
          },
          {
            "label": "Chunks ouverts",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "arrière",
          "plaquettes"
        ]
      },
      {
        "title": "Intersecter les listes, en partant de la plus courte",
        "text": [
          "La liste d'ids de chaque mot est sa <b>posting list</b>. « bp-7731 » n'a que 3 ids : il suffit de vérifier ces 3 dans les listes « arrière » et « plaquettes ». Deux restent : les chunks 18802 et 90233.",
          "À dire au client : c'est pour cela que BM25 trouve références, codes et noms en environ 3 ms."
        ],
        "takeaway": "IDs exacts, codes, noms : un index inversé les trouve vite et ne rate jamais une correspondance.",
        "metrics": [
          {
            "label": "Scan complet",
            "value": "≈ 4 s"
          },
          {
            "label": "Recherche index",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 ids",
          null,
          null
        ]
      },
      {
        "title": "« Arrêter le grincement » : aucun mot en commun",
        "text": [
          "Un mécanicien demande des « plaquettes arrière qui arrêtent le grincement ». Le bon chunk dit « le composé céramique réduit le bruit de freinage sur les essieux arrière » : aucun « grincement », donc les mots-clés le ratent.",
          "La recherche vectorielle essaie, mais le chunk 4021 est compressé en un <b>seul vecteur</b> pour ses 380 tokens. Le détail sur le bruit se perd parmi les sujets, et il arrive au rang 23."
        ],
        "metrics": [
          {
            "label": "Rang du chunk 4021",
            "value": "n°23"
          }
        ],
        "flows": [
          "vecteur requête"
        ],
        "callout": "« ...le composé céramique réduit le bruit de freinage sur les essieux arrière... »"
      },
      {
        "title": "Garder un vecteur par token",
        "text": [
          "ColBERT garde le détail : il stocke un petit vecteur (128 nombres) pour chaque token du chunk, chacun façonné par les mots qui l'entourent. La requête a aussi un vecteur par token.",
          "Requête et chunk restent séparés jusqu'au moment de la recherche. C'est l'<b>interaction tardive</b> (late interaction) : ils ne se rencontrent qu'à la toute fin."
        ],
        "metrics": [
          {
            "label": "Vecteurs du chunk 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Chaque token de la requête trouve son meilleur match",
        "text": [
          "Pour chaque token de la requête, prenez sa plus forte similarité avec un token du chunk. C'est le <b>MaxSim</b>. « grincement » obtient 0,81 face à « bruit », son meilleur partenaire, et seulement 0,41 face à « céramique ».",
          "Additionnez les trois meilleurs scores : 2,73. Chaque mot de la question doit être couvert quelque part, et le chunk 4021 remonte du n°23 au n°2."
        ],
        "takeaway": "Interaction tardive : score = somme, sur les tokens de la requête, du token du chunk qui matche le mieux.",
        "metrics": [
          {
            "label": "Score du chunk",
            "value": "2,73"
          },
          {
            "label": "Rang du chunk 4021",
            "value": "n°23 → n°2"
          }
        ]
      },
      {
        "title": "La facture de stockage",
        "text": [
          "La précision a un prix. Un vecteur par chunk, c'est environ 20 Go pour 5 M de chunks. Un par token, à environ 300 tokens par chunk, c'est environ 380 Go. La <b>compression</b> des vecteurs de tokens ramène cela à environ 60 Go.",
          "Votre conseil : index inversé pour les IDs exacts, interaction tardive là où la nuance rapporte, vecteurs uniques quand le budget commande."
        ],
        "takeaway": "Codes → index inversé ; nuance → interaction tardive ; chiffrez toujours l'index avant de le promettre.",
        "subs": {
          "disk": "≈ 380 Go brut · ≈ 60 Go compressé"
        },
        "metrics": [
          {
            "label": "1 vecteur / chunk",
            "value": "≈ 20 Go"
          },
          {
            "label": "1 vecteur / token",
            "value": "≈ 380 Go"
          },
          {
            "label": "Compressé",
            "value": "≈ 60 Go"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une chaîne de pharmacies cherche dans 2 millions de chunks des codes de médicaments exacts comme « NDC 0093-7146 ». Les réponses reviennent souvent avec un code proche mais faux. Qu'ajoutez-vous d'abord ?",
        "options": [
          "ColBERT, parce qu'il est plus précis que les vecteurs uniques",
          "Un modèle d'embedding plus gros",
          "Un index inversé (recherche par mots-clés) sur les chunks",
          "Plus de chevauchement entre les chunks"
        ],
        "why": "Les identifiants exacts sont exactement ce pour quoi un index inversé est fait : la posting list de ce code contient exactement les chunks qui le contiennent, rien d'approchant."
      },
      {
        "q": "L'index à vecteur unique d'un assureur fait 40 Go. Il demande à passer à l'interaction tardive « pour un meilleur recall ». Que lui dites-vous d'abord ?",
        "options": [
          "Le stockage grossit d'environ 10 à 100×, donc mesurez d'abord le gain de recall et chiffrez l'index",
          "Il sera plus petit, car chaque vecteur de token est plus court",
          "Rien ne change à part la qualité de recherche",
          "Cela ne marche qu'avec des requêtes par mots-clés"
        ],
        "why": "Un vecteur par token multiplie le nombre de vecteurs par le nombre de tokens par chunk. La compression aide, mais cela reste un vrai coût à justifier par des gains mesurés."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Recherche hybride et reranking",
    "summary": "Combiner recherche par mots-clés et vectorielle avec la reciprocal rank fusion, puis laisser un reranker choisir les cinq finalistes.",
    "nodes": {
      "tech": {
        "label": "Technicien terrain",
        "sub": "« E-4417 sur pompe HX-200 »"
      },
      "dense": {
        "label": "Recherche dense",
        "sub": "sens · vector db",
        "tag": "vecteur"
      },
      "bm25": {
        "label": "Recherche BM25",
        "sub": "mots exacts · index inversé",
        "tag": "mot-clé"
      },
      "rrf": {
        "label": "Fusion (RRF)",
        "sub": "fusionne deux classements"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 en n°1"
      }
    },
    "edges": {
      "t-d": "requête",
      "t-b": "requête",
      "b-r": "top 50",
      "d-r": "top 50",
      "r-rr": "50 fusionnés",
      "rr-t": "5 meilleurs"
    },
    "steps": [
      {
        "title": "Une requête pleine de codes",
        "text": [
          "Un fabricant de pompes industrielles donne à ses 600 techniciens terrain un assistant de recherche sur 8 000 manuels et bulletins de service. Les techniciens tapent des choses comme « E-4417 sur pompe HX-200, la pression chute après 10 min ».",
          "La réponse est le bulletin de service SB-2291, qui mentionne E-4417 une seule fois."
        ],
        "metrics": [
          {
            "label": "Recherches / sem.",
            "value": "4 000"
          },
          {
            "label": "Documents",
            "value": "8 000"
          }
        ]
      },
      {
        "title": "La recherche dense trouve le sujet, rate le code",
        "text": [
          "La recherche vectorielle compare des sens. Elle renvoie volontiers dix documents sur la perte de pression hydraulique dans les pompes, mais pour un embedding « E-4417 » n'est que quelques tokens bizarres : SB-2291 se retrouve au rang 38.",
          "La recherche dense excelle sur les paraphrases (« ne monte pas en pression » ≈ « la pression chute ») et peine sur les identifiants exacts : codes d'erreur, références de pièces, noms."
        ],
        "subs": {
          "dense": "SB-2291 au rang 38"
        },
        "flows": [
          "Q"
        ],
        "callout": "N°1 « Perte de pression des pompes centrifuges » (générique)"
      },
      {
        "title": "BM25 trouve les mots exacts",
        "text": [
          "BM25 est la recherche par mots-clés classique sur un index inversé : une table qui associe chaque mot aux documents qui le contiennent. Il note les documents selon la fréquence des mots de la requête, en donnant plus de poids aux mots rares.",
          "« E-4417 » n'apparaît que dans 3 documents sur 8 000, donc il pèse lourd, et SB-2291 revient au rang 1. Mais BM25 rate les paraphrases qui ne partagent aucun mot avec la requête."
        ],
        "takeaway": "La recherche sparse (mots-clés) et la recherche dense (sens) échouent sur des requêtes différentes.",
        "subs": {
          "bm25": "SB-2291 au rang 1"
        },
        "metrics": [
          {
            "label": "Docs avec « E-4417 »",
            "value": "3 sur 8 000"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Lancer les deux et fusionner avec RRF",
        "text": [
          "La recherche hybride lance les deux et fusionne les listes. Les scores ne sont pas comparables (BM25 peut dire 14,2, le cosinus 0,81), donc la <b>reciprocal rank fusion</b> ignore les scores et n'utilise que les rangs : chaque document reçoit <code>1/(60 + rank)</code> de chaque liste, et on additionne.",
          "Un document bien classé dans les deux listes monte en tête ; un document n°1 dans une seule liste reste quand même près du haut."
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
        "callout": "§7.3 : 1/64+1/62 = 0,032 · SB-2291 : 1/61+1/98 = 0,027"
      },
      {
        "title": "Un reranker lit requête et document ensemble",
        "text": [
          "Les recherches de premier niveau sont rapides car elles comparent des vecteurs ou des listes de mots précalculés. Un <b>reranker</b> (un cross-encoder) est plus lent mais plus fin : il lit la requête et chaque candidat ensemble et note à quel point ce passage répond à cette requête.",
          "Trop lent pour 8 000 documents, parfait pour 50 : ici environ 120 ms. SB-2291 passe du n°3 au n°1."
        ],
        "metrics": [
          {
            "label": "Temps de rerank",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Seuls les cinq meilleurs atteignent le prompt",
        "text": [
          "Le LLM reçoit cinq passages, le bulletin en premier. Des prompts plus courts coûtent moins cher et laissent moins de chances au modèle de saisir le mauvais passage.",
          "Le schéma à retenir : d'abord large et bon marché (récupérer 50 avec la recherche hybride), ensuite précis et coûteux (reranker jusqu'à 5)."
        ],
        "takeaway": "Récupérez large avec la recherche hybride, puis rerankez serré.",
        "metrics": [
          {
            "label": "Dense seule",
            "value": "64%"
          },
          {
            "label": "Hybride",
            "value": "81%"
          },
          {
            "label": "Hybride + rerank",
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
        "q": "Pourquoi la reciprocal rank fusion utilise-t-elle les rangs plutôt que les scores bruts de BM25 et de la recherche vectorielle ?",
        "options": [
          "Les rangs sont plus rapides à calculer",
          "Les deux scores sont sur des échelles différentes et ne peuvent pas être additionnés directement",
          "Les bases vectorielles ne renvoient pas de scores bruts",
          "RRF a besoin d'entiers pour fonctionner"
        ],
        "why": "Un score BM25 de 14 et une similarité cosinus de 0,8 ne veulent pas dire la même chose. Les rangs mettent les deux listes sur un pied d'égalité."
      },
      {
        "q": "Pourquoi ne pas faire tourner directement le reranker sur les 8 000 documents ?",
        "options": [
          "Ce serait trop lent : il doit lire la requête avec chaque document",
          "Les rerankers n'acceptent que 50 entrées",
          "Cela dégraderait le recall",
          "Les rerankers ne savent pas lire les codes d'erreur"
        ],
        "why": "Les cross-encoders notent chaque paire requête–document depuis zéro : on les utilise donc sur une courte liste de candidats issue d'une recherche de premier niveau rapide."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Réécriture de requêtes et agentic RAG",
    "summary": "Quand une recherche ne suffit pas : réécrire la question, la découper et laisser un agent chercher jusqu'à avoir les preuves.",
    "nodes": {
      "emp": {
        "label": "Employé",
        "sub": "« Je pars à Berlin en mars. Et mon congé parental, et ma prime transport ? »"
      },
      "plan": {
        "label": "Service RAG",
        "sub": "embedde toute la question"
      },
      "q1": {
        "label": "Sous-requête 1",
        "sub": "politique congé parental Allemagne"
      },
      "q2": {
        "label": "Sous-requête 2",
        "sub": "congé parental lors d'un changement de pays"
      },
      "q3": {
        "label": "Sous-requête 3",
        "sub": "prime transport bureau de Berlin"
      },
      "wiki": {
        "label": "Wiki politiques RH",
        "sub": "2 400 pages"
      },
      "ben": {
        "label": "Table des avantages",
        "sub": "SQL · par bureau"
      }
    },
    "edges": {
      "e-p": "question",
      "p-w": "une recherche",
      "3-b": "SQL",
      "b-3": "US seulement",
      "3-w2": "retry",
      "p-e": "réponse + 4 sources"
    },
    "steps": [
      {
        "title": "Une question, une recherche, une demi-réponse",
        "text": [
          "Une entreprise de 9 000 personnes déploie un assistant RH. Un employé envoie un message qui contient deux questions : qu'advient-il du congé parental après un déménagement à Berlin, et la prime transport s'applique-t-elle toujours ?",
          "Le pipeline de base embedde tout le message et lance une seule recherche. Les quatre résultats portent sur la logistique du déménagement. Le congé parental et les transports n'apparaissent jamais."
        ],
        "metrics": [
          {
            "label": "Sous-questions traitées",
            "value": "0 sur 2"
          }
        ],
        "flows": [
          "Q",
          "1 requête"
        ],
        "callout": "Top 4 : checklist mobilité, indemnité de déménagement, FAQ visa, transport des affaires"
      },
      {
        "title": "Réécrire en requêtes ciblées",
        "text": [
          "Ajoutez une étape de <b>réécriture de requête</b> : un LLM transforme le message en requêtes de recherche autonomes et précises. Il résout « mon » et « là-bas » avec ce qu'il sait (l'employé est au bureau de Londres), et découpe un message en plusieurs requêtes.",
          "C'est le <b>multi-query retrieval</b> : lancer chaque requête, puis fusionner et dédoublonner les résultats."
        ],
        "subs": {
          "plan": "le LLM réécrit en 3 requêtes"
        },
        "metrics": [
          {
            "label": "Sous-questions traitées",
            "value": "1 sur 2"
          }
        ]
      },
      {
        "title": "HyDE : chercher avec un brouillon de réponse",
        "text": [
          "Les questions et les pages de politique ne sont pas écrites de la même façon. <b>HyDE</b> demande au LLM de rédiger d'abord une réponse plausible, puis cherche avec l'embedding de ce brouillon, qui ressemble à une page de politique.",
          "Le brouillon peut contenir des détails inventés. Ce n'est pas grave : il ne sert qu'à trouver de vrais documents et n'est jamais montré à l'employé."
        ],
        "subs": {
          "q1": "brouillon : « Les employés mutés en Allemagne conservent leurs droits à congé et... »"
        },
        "flows": [
          "brouillon"
        ]
      },
      {
        "title": "Agentic RAG : laisser le modèle piloter la recherche",
        "text": [
          "Certaines réponses ne sont pas du tout dans le wiki. Les primes transport se trouvent dans une table des avantages par bureau qui demande une requête SQL, pas une recherche vectorielle.",
          "Dans l'<b>agentic RAG</b>, le LLM reçoit des outils de recherche au lieu d'un pipeline fixe : <code>search_wiki</code>, <code>query_benefits</code>. Il décide quelle source utiliser pour chaque sous-question."
        ],
        "subs": {
          "plan": "agent : planifier → chercher → vérifier",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Outils",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Vérifier les preuves, chercher à nouveau",
        "text": [
          "L'agent lit ce qui est revenu. La ligne de la prime transport dit « bureaux US uniquement », donc il ne s'arrête pas là ; il réécrit la requête en « indemnité mobilité Allemagne » et trouve l'équivalent berlinois : un abonnement de transport à 63 € par mois.",
          "Il s'arrête quand chaque sous-question a une source, ou après un budget fixe de 6 recherches, selon ce qui arrive en premier."
        ],
        "takeaway": "L'agentic RAG est une boucle : chercher, lire, décider s'il faut chercher encore.",
        "subs": {
          "q3": "retry : « indemnité mobilité Allemagne »"
        },
        "metrics": [
          {
            "label": "Recherches utilisées",
            "value": "4 sur 6"
          }
        ],
        "flows": [
          "pas ça",
          "retry"
        ]
      },
      {
        "title": "De meilleures réponses, à un prix",
        "text": [
          "L'employé obtient les deux réponses avec quatre sources citées. Le coût : 5 appels LLM au lieu d'un, et environ 7 secondes au lieu de 2.",
          "En pratique, le FDE route : les questions simples à un seul sujet passent par le pipeline classique, et seules les complexes vont à l'agent."
        ],
        "takeaway": "Routez selon la difficulté : RAG simple pour les questions simples, agentic RAG pour les difficiles.",
        "metrics": [
          {
            "label": "Sous-questions traitées",
            "value": "2 sur 2"
          },
          {
            "label": "Latence",
            "value": "2 s → 7 s"
          },
          {
            "label": "Appels LLM",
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
        "q": "Un message utilisateur contient deux questions sans rapport, et le retrieval ne trouve des documents que pour l'une. Qu'est-ce qui aide le plus ?",
        "options": [
          "Passer le top-k de 4 à 40",
          "Réécrire le message en requêtes ciblées distinctes et chercher pour chacune",
          "Utiliser une fenêtre de contexte plus longue",
          "Baisser le seuil de similarité"
        ],
        "why": "Un seul embedding d'un message à deux sujets tombe entre les deux. Des requêtes séparées tombent chacune sur leur propre sujet."
      },
      {
        "q": "Quel est le principal coût de l'agentic RAG par rapport à un pipeline fixe ?",
        "options": [
          "Il ne peut pas citer de sources",
          "Plus d'appels LLM, donc plus de latence et de coût par question",
          "Il ne fonctionne qu'avec des données SQL",
          "Il nécessite un fine-tuning"
        ],
        "why": "Chaque plan, décision de recherche et vérification est un appel de modèle de plus ; c'est pourquoi les questions simples doivent prendre le chemin le moins cher."
      }
    ]
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG et RAG sans vecteurs",
    "summary": "Les questions d'un industriel auxquelles la recherche vectorielle top 5 ne sait pas répondre : suivre un graphe de connaissances, ou lire la table des matières.",
    "nodes": {
      "team": {
        "label": "Équipe ops",
        "sub": "pose les questions"
      },
      "vec": {
        "label": "Recherche vectorielle",
        "sub": "top 5 chunks",
        "tag": "vector db"
      },
      "docs": {
        "label": "Documents ops",
        "sub": "4 200 fichiers",
        "tag": "données client"
      },
      "ext": {
        "label": "Extracteur LLM",
        "sub": "une passe par doc"
      },
      "kg": {
        "label": "Graphe de connaissances",
        "sub": "≈ 50 000 entités",
        "tag": "graphe"
      },
      "ship": {
        "label": "Livraisons en retard",
        "sub": "12 ce mois-ci"
      },
      "po": {
        "label": "Commandes",
        "sub": "31 liées"
      },
      "sup": {
        "label": "Fournisseurs",
        "sub": "4 trouvés"
      },
      "comm": {
        "label": "Communautés",
        "sub": "7 clusters, résumés",
        "tag": "graphe"
      },
      "toc": {
        "label": "Contrat fournisseur",
        "sub": "280 pages",
        "tag": "données client"
      },
      "sec": {
        "label": "Section 14",
        "sub": "Livraison"
      },
      "page": {
        "label": "Page 212",
        "sub": "§14.3 pénalité de retard",
        "tag": "page"
      }
    },
    "edges": {
      "t-v": "question",
      "d-x": "chaque doc",
      "x-k": "faits",
      "k-s": "partir d'ici",
      "s-p": "transporte",
      "p-u": "commandé à",
      "u-t": "réponse",
      "k-c": "regrouper",
      "c-t": "résumés",
      "t-c": "lire la TdM",
      "c-s": "choisir §14",
      "s-pg": "ouvrir p. 212"
    },
    "steps": [
      {
        "title": "« Quels fournisseurs sont derrière les retards de livraison ? »",
        "text": [
          "L'équipe ops d'un industriel a 4 200 documents : journaux d'expédition, bons de commande, e-mails de fournisseurs. Elle demande quels fournisseurs sont liés aux 12 livraisons en retard du mois.",
          "La recherche vectorielle renvoie les 5 chunks qui ressemblent le plus à « livraison en retard » : tous des journaux d'expédition. Les noms des fournisseurs sont dans les bons de commande, donc seul 1 fournisseur sur 4 apparaît."
        ],
        "metrics": [
          {
            "label": "Fournisseurs trouvés",
            "value": "1 sur 4"
          }
        ],
        "flows": [
          "Q"
        ],
        "callout": "Top 5 : cinq journaux d'expédition, un seul fournisseur cité"
      },
      {
        "title": "Indexer une fois : un LLM note les faits",
        "text": [
          "Avec <b>GraphRAG</b>, un LLM lit chaque document une fois et en extrait les entités et leurs liens : l'expédition SH-1042 transporte la commande PO-77, PO-77 est commandée à Nordbolt. Ces faits forment un graphe de connaissances.",
          "Voici le prix : environ 4 200 appels LLM et plusieurs heures, ≈ 300 $, là où de simples embeddings coûtent ≈ 5 $."
        ],
        "takeaway": "GraphRAG paie d'avance : une passe LLM sur chaque document.",
        "metrics": [
          {
            "label": "Index graphe",
            "value": "≈ 300 $"
          },
          {
            "label": "Embeddings seuls",
            "value": "≈ 5 $"
          }
        ],
        "flows": [
          "doc",
          "faits"
        ],
        "callout": "PO-77 → commandé à → Nordbolt"
      },
      {
        "title": "Suivre les liens, pas la similarité",
        "text": [
          "La question devient une promenade dans le graphe : partir des 12 livraisons en retard, suivre « transporte » vers 31 commandes, puis « commandé à » vers 4 fournisseurs.",
          "C'est une question <b>multi-hop</b> : la réponse relie des faits issus de trois types de documents. Pas besoin de chance dans le classement ; chaque fournisseur sur un chemin est trouvé."
        ],
        "takeaway": "Les questions qui relient des faits entre documents suivent les liens, pas la similarité top 5.",
        "metrics": [
          {
            "label": "Fournisseurs trouvés",
            "value": "4 sur 4"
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
        "title": "« Quels sont nos principaux risques d'approvisionnement ? »",
        "text": [
          "Le directeur des opérations pose une question d'ensemble. Aucun lot de 5 chunks ne contient cette réponse. À l'indexation, GraphRAG regroupe les entités très liées en 7 clusters et fait écrire par un LLM des <b>résumés de communauté</b> pour chacun.",
          "La réponse est construite à partir de ces 7 résumés : elle couvre toute la collection, pas un échantillon chanceux."
        ],
        "flows": [
          "7",
          "résumés"
        ],
        "callout": "« Acier balte : 3 fournisseurs, 9 des 12 retards »"
      },
      {
        "title": "Sans vecteurs : lire la table des matières comme une personne",
        "text": [
          "Ensuite : « Quelle est la pénalité de retard de Nordbolt ? » Elle se trouve dans un contrat de 280 pages. Avec le <b>RAG sans vecteurs</b>, pas d'embeddings ni de base vectorielle : le LLM lit la table des matières, choisit la section 14, puis ouvre la page 212.",
          "Trois petits appels LLM, et la citation est un vrai numéro de page."
        ],
        "metrics": [
          {
            "label": "Embeddings",
            "value": "0"
          },
          {
            "label": "Appels LLM",
            "value": "3"
          }
        ],
        "flows": [
          "TdM",
          "§14",
          "p. 212"
        ],
        "callout": "§14.3 : 0,5 % de la commande par jour de retard, max 10 %"
      },
      {
        "title": "Choisir le retrieval selon la question",
        "text": [
          "Ce que vous dites au client : les vecteurs sont un outil, pas une obligation. Recherches dans du texte désordonné : vecteurs. Liens entre de nombreux documents : un graphe. Longs manuels et contrats bien structurés : naviguer dans la structure. IDs et nombres exacts : <b>recherche par mots-clés ou SQL</b>."
        ],
        "takeaway": "Demandez-vous « quel type de question est-ce ? » avant de sortir les embeddings.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "graphe"
          },
          {
            "label": "Vue d'ensemble",
            "value": "résumés"
          },
          {
            "label": "Un long doc",
            "value": "TdM"
          }
        ],
        "flows": [
          "thèmes",
          "clause"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une société immobilière demande : « Que dit la clause 9.2 de ce bail de 400 pages sur la sous-location ? » Quel retrieval convient le mieux ?",
        "options": [
          "Construire un index GraphRAG sur tous ses baux",
          "Laisser le LLM suivre la table des matières du bail jusqu'à la clause 9.2",
          "Découper et embedder le bail, puis envoyer les 5 meilleurs chunks",
          "Fine-tuner un modèle sur le bail"
        ],
        "why": "Un seul long document bien structuré et un numéro de clause connu : suivre sa structure mène à la section exacte et permet de la citer, sans aucun index à construire."
      },
      {
        "q": "Un laboratoire pharmaceutique demande : « Quels centres d'essai partagent un investigateur avec des centres ayant signalé des déviations au protocole ? » sur 9 000 rapports. Qu'est-ce qui aide le plus ?",
        "options": [
          "Passer le top-k de 5 à 50",
          "Naviguer dans la table des matières de chaque rapport",
          "Utiliser un modèle d'embedding plus gros",
          "Extraire centres, investigateurs et déviations dans un graphe de connaissances et suivre les liens"
        ],
        "why": "La réponse est une chaîne de liens répartie sur de nombreux documents. Un graphe suit les liens ; la recherche par similarité ne trouve que des passages qui se ressemblent."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Deux caches qui rendent le RAG moins cher et plus rapide",
    "summary": "Le bot de support d'un e-commerçant arrête de ré-embedder du texte inchangé et de répondre deux fois à la même question, et découvre où un cache sémantique peut mentir.",
    "nodes": {
      "reindex": {
        "label": "Ré-indexation nocturne",
        "sub": "200 000 chunks"
      },
      "ecache": {
        "label": "Cache d'embeddings",
        "sub": "hash(texte + modèle) → vecteur",
        "tag": "cache"
      },
      "embed": {
        "label": "Modèle d'embedding",
        "sub": "embed-v3 · payé à l'appel"
      },
      "user": {
        "label": "Client",
        "sub": "« Où est ma commande ? »",
        "tag": "client"
      },
      "app": {
        "label": "Service RAG",
        "sub": "votre code"
      },
      "rag": {
        "label": "Retrieval + LLM",
        "sub": "≈ 2 s · ≈ 0,01 $ la question"
      },
      "scache": {
        "label": "Cache sémantique",
        "sub": "vecteur requête → réponse",
        "tag": "cache"
      },
      "rules": {
        "label": "Règles du cache",
        "sub": "seuil réglé sur les logs · clés par user · TTL 24 h · hors actions"
      }
    },
    "edges": {
      "r-e": "chercher",
      "e-m": "miss seulement",
      "u-a": "question",
      "a-u": "réponse",
      "a-r": "RAG complet",
      "a-e": "embedder",
      "a-s": "similaire ?",
      "s-a": "réponse stockée"
    },
    "steps": [
      {
        "title": "« Notre bot est lent et la facture grimpe »",
        "text": [
          "Le bot de support d'un e-commerçant répond à 40 000 questions par jour. Chacune est embeddée, cherchée et répondue par le LLM : environ 2 secondes et environ 0,01 $.",
          "Chaque nuit, un job ré-embedde aussi tout le centre d'aide : 200 000 chunks. L'essentiel de ce travail refait celui de la veille."
        ],
        "metrics": [
          {
            "label": "Questions / jour",
            "value": "40 000"
          },
          {
            "label": "Latence",
            "value": "≈ 2 s"
          },
          {
            "label": "Coût LLM / jour",
            "value": "≈ 400 $"
          }
        ],
        "flows": [
          "Q",
          "Q",
          null,
          "réponse"
        ]
      },
      {
        "title": "Ré-indexer sans ré-embedder",
        "text": [
          "Ajoutez un <b>cache d'embeddings</b> : avant d'appeler le modèle, cherchez le hash du texte du chunk plus le nom du modèle. Même texte, même modèle, même vecteur.",
          "La nuit dernière, seuls 1 200 chunks ont été modifiés. Ceux-là font un miss et sont embeddés ; les 198 800 autres sortent directement du cache."
        ],
        "takeaway": "Texte inchangé + modèle inchangé = aucun nouvel appel d'embedding.",
        "subs": {
          "reindex": "200 000 chunks · 1 200 modifiés"
        },
        "metrics": [
          {
            "label": "Appels embed / nuit",
            "value": "200 000 → 1 200"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Les questions répétées sautent aussi l'embedding",
        "text": [
          "Le même cache sert les requêtes en direct. « Où est ma commande ? » arrive environ 3 000 fois par jour, mot pour mot. Après la première fois, son vecteur est un <b>cache hit</b> : une recherche d'environ 1 ms au lieu d'un appel réseau.",
          "L'étape d'embedding est petite, mais elle est sur chaque requête."
        ],
        "metrics": [
          {
            "label": "Même formulation / jour",
            "value": "≈ 3 000"
          },
          {
            "label": "Embed sur hit",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "Q",
          "hash",
          "vecteur"
        ],
        "callout": "hash(« où est ma commande ? » + embed-v3) → hit"
      },
      {
        "title": "Nouveau modèle d'embedding ? On repart de zéro",
        "text": [
          "L'équipe passe à embed-v4. Ses vecteurs vivent dans un autre espace : les mélanger avec les anciens vecteurs v3 casserait la recherche sans bruit.",
          "Comme le nom du modèle fait partie de la clé, chaque recherche fait un miss et l'index est reconstruit une fois. C'est l'<b>invalidation</b> : le cache se vide pour la bonne raison."
        ],
        "takeaway": "Mettez le nom du modèle dans la clé du cache, sinon d'anciens vecteurs fuient dans un nouvel index.",
        "subs": {
          "embed": "embed-v4 · nouvel espace vectoriel"
        },
        "metrics": [
          {
            "label": "Appels embed ce soir",
            "value": "200 000"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Même sens, même réponse, sans LLM",
        "text": [
          "Passons au gros gain. Un <b>cache sémantique</b> stocke le vecteur de chaque question à côté de la réponse finale. « Où est mon colis ? » obtient 0,97 face au « Où est ma commande ? » en cache.",
          "C'est au-dessus du seuil de 0,95 : la réponse stockée repart en environ 20 ms, sans retrieval ni appel LLM."
        ],
        "subs": {
          "user": "« Où est mon colis ? »"
        },
        "metrics": [
          {
            "label": "Latence",
            "value": "2 s → 20 ms"
          },
          {
            "label": "Coût sur hit",
            "value": "0 $"
          }
        ],
        "flows": [
          "Q",
          "vecteur",
          "0,97 ✓",
          "réponse"
        ]
      },
      {
        "title": "Similaire n'est pas identique",
        "text": [
          "Un client écrit « N'annulez pas ma commande ». Cela obtient 0,96 face au « Annulez ma commande » en cache, car les mots sont presque identiques. Le cache renvoie la réponse d'annulation. C'est un <b>faux hit</b>.",
          "Les réponses personnelles fuient de la même façon : le numéro de suivi d'Anna ne doit jamais être servi à Ben."
        ],
        "subs": {
          "user": "« N'annulez pas ma commande »"
        },
        "metrics": [
          {
            "label": "Similarité",
            "value": "0,96"
          }
        ],
        "flows": [
          "Q",
          "0,96 ✗",
          "faux"
        ],
        "callout": "En cache : « Votre commande a été annulée. »"
      },
      {
        "title": "Vendre les économies, montrer le risque",
        "text": [
          "Fixez les règles avant de l'activer : réglez le seuil sur de vraies paires issues des logs, indexez les réponses personnelles par utilisateur, contournez le cache pour les actions comme annuler ou rembourser, et donnez à chaque entrée un <b>TTL</b> (24 heures) pour que les réponses périmées expirent.",
          "Puis montrez les deux chiffres au client : taux de hit et argent économisé, à côté du taux de faux hits."
        ],
        "takeaway": "Cachez les vecteurs librement ; cachez les réponses prudemment, et affichez le taux de hit à côté du taux de faux hits.",
        "subs": {
          "user": "« Où est ma commande ? »"
        },
        "metrics": [
          {
            "label": "Taux de hit",
            "value": "30 %"
          },
          {
            "label": "Économisé / jour",
            "value": "≈ 120 $"
          },
          {
            "label": "Faux hits",
            "value": "≈ 0,2 %"
          }
        ],
        "flows": [
          "vecteur",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une banque ajoute un cache sémantique à son bot FAQ. Un client tape « Surtout NE fermez PAS mon compte » et reçoit « La clôture de votre compte a commencé. » Quelle est la meilleure correction ?",
        "options": [
          "Baisser le seuil de 0,95 à 0,85 pour que plus de questions fassent un hit",
          "Raccourcir le TTL de 24 heures à 1 heure",
          "Contourner le cache pour les demandes d'action et régler le seuil sur de vraies paires de questions issues des logs",
          "Supprimer aussi le cache d'embeddings"
        ],
        "why": "Une négation fait à peine bouger un embedding : des quasi-doublons peuvent dire l'inverse. Les actions doivent contourner le cache, et le seuil doit venir de vraies paires, pas d'une intuition."
      },
      {
        "q": "Une équipe passe à un nouveau modèle d'embedding, mais la clé de son cache d'embeddings n'est que le hash du texte du chunk. Que se passe-t-il à la prochaine ré-indexation ?",
        "options": [
          "Chaque chunk est ré-embeddé avec le nouveau modèle",
          "Les vecteurs de l'ancien modèle sont réutilisés à côté des vecteurs de requête du nouveau, et la qualité de recherche baisse sans aucune erreur",
          "La base vectorielle rejette les anciens vecteurs",
          "Rien : les embeddings d'un même texte sont identiques d'un modèle à l'autre"
        ],
        "why": "Chaque modèle a son propre espace vectoriel. Sans le nom du modèle dans la clé, le cache continue de servir des vecteurs de l'ancien espace."
      }
    ]
  }
});
