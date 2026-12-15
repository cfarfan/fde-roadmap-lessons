// Français: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Répondre à un scénario client flou",
    "summary": "Transformer « notre équipe support est submergée » en questions, une métrique de succès, une approche et un plan.",
    "nodes": {
      "prompt": {
        "label": "La question d'entretien",
        "sub": "« Le support d'un logisticien est débordé. Que faites-vous ? »",
        "tag": "recruteur"
      },
      "clarify": {
        "label": "Clarifier",
        "sub": "demander avant de construire",
        "tag": "étape 1"
      },
      "success": {
        "label": "Définir le succès",
        "sub": "des chiffres, pas des impressions",
        "tag": "étape 2"
      },
      "approach": {
        "label": "Choisir une approche",
        "sub": "« Je ferais un chatbot RAG sur tout »",
        "tag": "étape 3"
      },
      "trade": {
        "label": "Expliquer les compromis",
        "sub": "qualité · latence · coût · risque",
        "tag": "étape 4"
      },
      "plan": {
        "label": "Plan + conclusion",
        "sub": "pilote, mesure, extension",
        "tag": "étape 5"
      }
    },
    "edges": {
      "jump": "sauter direct à une solution"
    },
    "steps": [
      {
        "title": "Le piège : répondre trop vite",
        "text": [
          "Le recruteur dit : « Une entreprise de logistique vous explique que son équipe support est débordée. Que feriez-vous ? » C'est volontairement flou.",
          "L'échec le plus courant est de sauter directement à « Je construirais un chatbot RAG ». Cela saute la partie que l'entretien teste réellement : comment vous trouvez le vrai problème."
        ],
        "takeaway": "Une question floue teste vos questions, pas votre architecture préférée.",
        "flows": [
          "RAG !"
        ]
      },
      {
        "title": "Étape 1 : clarifier avec quelques questions précises",
        "text": [
          "Posez des <b>questions de clarification</b> sur le volume, la répartition des demandes, les canaux, les systèmes et les contraintes : « Combien de tickets par semaine ? Quelles sont les trois principales raisons de contact ? E-mail, chat ou téléphone ? Où se trouve la réponse aujourd'hui ? »",
          "Ici, le recruteur répond : 12 000 tickets par semaine, 62% sont des « où est mon colis ? », les réponses viennent d'un système de suivi doté d'une API. S'il dit « à vous de voir », énoncez votre hypothèse à voix haute."
        ],
        "subs": {
          "clarify": "12k tickets/sem. · 62% « où est mon colis ? »",
          "approach": "pas encore"
        },
        "flows": [
          "?"
        ]
      },
      {
        "title": "Étape 2 : définir ce que signifie le succès",
        "text": [
          "Transformez « débordé » en <b>chiffres mesurables</b>. Aujourd'hui, la première réponse prend 9 heures en moyenne.",
          "Objectifs proposés : répondre aux questions de suivi de colis en moins d'une minute, en résoudre 40% sans humain, maintenir la satisfaction au niveau actuel de 4,2 sur 5 ou au-dessus, et annoncer une mauvaise date de livraison moins de 1% du temps."
        ],
        "subs": {
          "success": "< 1 min · 40% résolus · CSAT ≥ 4,2"
        },
        "metrics": [
          {
            "label": "1re réponse actuelle",
            "value": "9 h"
          },
          {
            "label": "Objectif",
            "value": "< 1 min"
          }
        ],
        "flows": [
          "faits"
        ]
      },
      {
        "title": "Étape 3 : l'approche la plus simple qui atteint l'objectif",
        "text": [
          "L'essentiel du volume est une seule question dont la réponse se trouve dans un système de référence. Proposez donc un agent avec <b>un seul outil</b>, l'API de suivi, pour les questions de statut de colis, et un transfert propre vers les humains pour tout le reste.",
          "Un assistant RAG sur les politiques peut venir plus tard. Commencer étroit, c'est un pilote en quelques semaines, pas en quelques mois."
        ],
        "subs": {
          "approach": "agent + outil API de suivi, humains pour le reste"
        },
        "flows": [
          "objectif"
        ]
      },
      {
        "title": "Étape 4 : énoncer les compromis avant qu'on vous les demande",
        "text": [
          "Qualité : la réponse vient de données structurées, donc un petit modèle bon marché suffit, environ 0,002 $ par ticket. Risque : ne jamais laisser le modèle inventer une date, seulement répéter ce que renvoie l'API.",
          "Sécurité : vérifier le numéro de commande et l'e-mail avant de révéler une adresse. Ce que vous ne feriez <em>pas</em> : du fine-tuning, car rien ici ne l'exige."
        ],
        "metrics": [
          {
            "label": "Coût / ticket",
            "value": "≈ 0,002 $"
          },
          {
            "label": "Dates inventées",
            "value": "bloquées"
          }
        ],
        "flows": [
          "pourquoi"
        ]
      },
      {
        "title": "Étape 5 : un plan, puis un résumé d'une traite",
        "text": [
          "Pilote sur 10% des tickets e-mail pendant deux semaines. Construire un jeu d'eval à partir de 500 anciens tickets colis avant le lancement. Revoir les échecs chaque semaine, puis étendre au chat.",
          "Concluez par un <b>résumé</b> qu'un dirigeant non technique pourrait répéter : « Nous répondons instantanément, depuis votre système de suivi, aux 62% de tickets sur le statut des colis, et nous transmettons tout le reste à votre équipe. »"
        ],
        "takeaway": "Clarifier → définir le succès → approche la plus simple → compromis → plan. À voix haute, dans cet ordre.",
        "flows": [
          "plan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le recruteur donne un problème métier flou. Quel doit être votre premier réflexe ?",
        "options": [
          "Esquisser l'architecture que vous connaissez le mieux",
          "Poser quelques questions sur le volume, les types de demandes, les systèmes et les contraintes",
          "Recommander un fine-tuning sur leurs données",
          "Demander quel budget ils ont pour des GPU"
        ],
        "why": "L'épreuve de scénario teste la découverte. Une bonne réponse commence par établir quel est réellement le problème."
      },
      {
        "q": "Quelle est la meilleure définition du succès pour ce scénario ?",
        "options": [
          "Les clients notent mieux le support et attendent moins qu'aujourd'hui",
          "Chaque ticket reçoit en moins d'une heure une réponse rédigée par l'IA",
          "Questions de suivi de colis traitées en moins d'une minute, 40% résolues sans humain, CSAT à 4,2 ou plus",
          "Un chatbot couvrant tous les types de demandes, en ligne au prochain trimestre"
        ],
        "why": "De bons critères de succès sont mesurables, liés au problème métier, et incluent une métrique garde-fou pour que la qualité ne baisse pas."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "Entretien de system design : un assistant support RAG",
    "summary": "Dérouler une question de conception de système d'IA, des exigences aux compromis entre qualité, latence, coût et sécurité.",
    "nodes": {
      "user": {
        "label": "Agents support",
        "sub": "200 personnes"
      },
      "api": {
        "label": "API + auth",
        "sub": "SSO, rôles"
      },
      "orch": {
        "label": "Orchestrateur",
        "sub": "construit le prompt"
      },
      "ret": {
        "label": "Retriever",
        "sub": "mots-clés + vecteurs + rerank"
      },
      "idx": {
        "label": "Index de recherche",
        "sub": "50k docs, découpés"
      },
      "ingest": {
        "label": "Ingestion",
        "sub": "sync nocturne, chunk, embed"
      },
      "llm": {
        "label": "LLM via gateway",
        "sub": "modèle moyen, streaming"
      },
      "obs": {
        "label": "Evals + traces",
        "sub": "jeu hors ligne + retours live"
      }
    },
    "edges": {
      "o-r": "chercher",
      "r-i": "requête",
      "in-i": "mise à jour",
      "o-l": "prompt",
      "l-ob": "log"
    },
    "steps": [
      {
        "title": "Commencer par les exigences et les chiffres",
        "text": [
          "Énoncé : « Concevez un assistant qui aide les 200 agents support d'un éditeur SaaS à répondre aux tickets à partir de 50 000 docs internes. » Avant de dessiner, <b>fixez les chiffres</b>.",
          "200 agents × environ 15 questions par heure ≈ 1 question par seconde, avec des pics à 3. Premiers mots en moins d'1 seconde, réponse complète en moins de 4. Certains docs sont des runbooks internes que tous les agents ne peuvent pas voir."
        ],
        "takeaway": "Les chiffres d'abord : ils justifient chaque boîte que vous dessinerez ensuite.",
        "metrics": [
          {
            "label": "Charge",
            "value": "≈ 1 q/s, pic 3"
          },
          {
            "label": "1er token",
            "value": "< 1 s"
          },
          {
            "label": "Docs",
            "value": "50 000"
          }
        ]
      },
      {
        "title": "Dessiner d'abord la version simple",
        "text": [
          "Esquissez le <b>chemin de la requête</b> de bout en bout : les agents appellent une API qui vérifie leur identité, un orchestrateur construit le prompt, et le LLM est joint via une gateway (routage, fallbacks, logs).",
          "Annoncez à voix haute que vous approfondirez ensuite le retrieval, la latence, le coût et la sécurité. Les recruteurs aiment une carte claire avant les détails."
        ],
        "flows": [
          "Q",
          "Q",
          "prompt"
        ]
      },
      {
        "title": "Approfondir : le retrieval décide de la qualité",
        "text": [
          "Un job d'ingestion synchronise les docs chaque nuit, les découpe en chunks et les embedde. Au moment de la requête, le retriever combine <b>recherche par mots-clés</b> (elle attrape les codes d'erreur exacts comme <code>ERR_4032</code>) et recherche vectorielle, puis rerank les 50 premiers jusqu'à 5.",
          "Mesurez-le : sur 200 questions étiquetées, le bon chunk est-il dans le top 5 ? Objectif 90%."
        ],
        "metrics": [
          {
            "label": "Bon chunk dans le top 5",
            "value": "objectif 90%"
          }
        ],
        "flows": [
          "chunks",
          "Q",
          "requête"
        ]
      },
      {
        "title": "Latence : budgéter chaque étape",
        "text": [
          "<b>Déroulez le budget</b> : auth 20 ms, retrieval 150 ms, rerank 120 ms, premier token du LLM environ 600 ms. Cela fait environ 900 ms jusqu'au premier mot, et le reste est streamé.",
          "Si le budget explose, le reranker et la taille du modèle sont les leviers, et vous dites lequel vous actionneriez en premier."
        ],
        "metrics": [
          {
            "label": "Retrieval + rerank",
            "value": "270 ms"
          },
          {
            "label": "1er token LLM",
            "value": "600 ms"
          },
          {
            "label": "Premier mot",
            "value": "≈ 900 ms"
          }
        ],
        "flows": [
          "150 ms",
          "600 ms"
        ]
      },
      {
        "title": "Coût : l'estimer, puis le réduire",
        "text": [
          "24 000 questions par jour × environ 3 000 tokens de prompt, cela fait 72 millions de tokens par jour. Sur un modèle moyen, c'est environ 70 $ par jour, soit environ 2 100 $ par mois.",
          "Réductions à proposer : mettre en cache les réponses aux questions répétées, envoyer les recherches simples à un modèle plus petit via la gateway, et plafonner le contexte à 5 chunks."
        ],
        "metrics": [
          {
            "label": "Tokens / jour",
            "value": "72 M"
          },
          {
            "label": "Coût / mois",
            "value": "≈ 2 100 $"
          }
        ],
        "flows": [
          "3k tok"
        ]
      },
      {
        "title": "Sécurité : filtrer avant que le modèle ne voie",
        "text": [
          "Chaque chunk porte les <b>tags d'accès</b> de son doc source. Le retriever filtre selon le rôle de l'agent <em>avant</em> le classement, si bien que les runbooks restreints n'atteignent jamais le prompt. Ne comptez jamais sur le LLM pour cacher ce qu'on lui a donné.",
          "Aussi : traitez le texte des tickets comme non fiable (prompt injection), et masquez les données clients dans les logs."
        ],
        "subs": {
          "idx": "50k docs, chunks tagués par accès",
          "ret": "filtre par rôle, puis classe"
        },
        "flows": [
          "rôle = N1"
        ]
      },
      {
        "title": "Conclure avec les evals et les compromis",
        "text": [
          "Terminez par la façon dont vous saurez que ça marche : un jeu d'eval hors ligne lancé à chaque changement de prompt ou d'index, des pouces haut/bas des agents, et des traces pour chaque réponse.",
          "Puis résumez les compromis d'une traite : recherche hybride et reranking pour la qualité, streaming pour la latence, routage et cache pour le coût, filtrage par rôle pour la sécurité."
        ],
        "takeaway": "Exigences → schéma simple → approfondissements qualité, latence, coût, sécurité → comment vous le mesurerez.",
        "flows": [
          "trace"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Certains docs sont réservés aux agents seniors. Où cette restriction doit-elle être appliquée ?",
        "options": [
          "Dans le system prompt : « ne révèle pas les docs restreints »",
          "Dans le retriever, en filtrant les chunks selon le rôle de l'utilisateur avant qu'ils n'atteignent le prompt",
          "Dans l'interface, en masquant les réponses qui citent des docs restreints",
          "En fine-tunant le modèle pour qu'il ne les mentionne pas"
        ],
        "why": "Tout ce qui est dans le prompt peut fuiter. Le contrôle d'accès a sa place dans le retrieval, où le texte restreint n'atteint jamais le modèle."
      },
      {
        "q": "Pourquoi combiner ici recherche par mots-clés et recherche vectorielle ?",
        "options": [
          "La recherche vectorielle ne tient pas 3 requêtes par seconde",
          "La recherche par mots-clés attrape les chaînes exactes comme les codes d'erreur et les noms de produits, que les embeddings peuvent brouiller",
          "Combiner les deux permet de retirer le reranker et de gagner en latence",
          "La recherche par mots-clés raccourcit les prompts et réduit le coût en tokens"
        ],
        "why": "Les embeddings capturent le sens mais peuvent rater les identifiants exacts. La recherche hybride obtient les deux."
      }
    ]
  }
});
