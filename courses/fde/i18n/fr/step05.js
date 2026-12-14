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
          "RAG (retrieval-augmented generation) règle cela sans rien entraîner : trouver d'abord les passages pertinents, puis les donner au modèle avec la question."
        ],
        "takeaway": "RAG = chercher d'abord, puis répondre à partir de ce qu'on a trouvé."
      },
      {
        "title": "Indexer une fois : découper, embedder, stocker",
        "text": [
          "À l'avance, un chunker découpe chaque page en passages de quelques centaines de tokens. Un modèle d'embedding transforme chaque passage en vecteur : une liste de nombres où les sens proches se retrouvent proches.",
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
          "Un agent support demande : « Un client peut-il résilier après 30 jours ? » La requête part vers votre service RAG, le code qu'un FDE écrit généralement sur place."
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
          "Les quatre chunks les plus proches sont collés dans le prompt à côté de la question, avec une instruction : réponds uniquement à partir de ces passages et cite-les."
        ],
        "flows": [
          "4 chunks"
        ],
        "callout": "Politique de résiliation §4.2, FAQ n°118, ticket 88213, CG p.3"
      },
      {
        "title": "Le LLM répond à partir des passages",
        "text": [
          "Le modèle lit la question et les passages récupérés, et rédige une réponse qui renvoie à ses sources. Il ne se souvient pas de ses données d'entraînement ; il lit ce que vous lui avez donné."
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
        "callout": "§7.3 : 1/64+1/62 = 0,032 · SB-2291 : 1/61+1/98 = 0,026"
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
          "L'agent lit ce qui est revenu. La ligne de la prime transport dit « bureaux US uniquement », donc il ne s'arrête pas là ; il réécrit la requête en « indemnité mobilité Allemagne » et trouve l'équivalent berlinois : un abonnement de transport à 49 € par mois.",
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
  }
});
