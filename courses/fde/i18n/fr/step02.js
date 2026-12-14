// Français: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "next-token-sampling": {
    "title": "Comment un LLM écrit, un token à la fois",
    "summary": "Tokens, probabilités du token suivant, température et top-p, et pourquoi les longues réponses prennent du temps.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "« Votre vol pour Denver a été »",
        "tag": "bot support aérien"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "texte → IDs de tokens"
      },
      "llm": {
        "label": "LLM",
        "sub": "un forward pass"
      },
      "probs": {
        "label": "Cotes du token suivant",
        "sub": "une probabilité par token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "choisit un token"
      },
      "out": {
        "label": "Réponse en cours",
        "sub": "…a été",
        "tag": "sortie"
      }
    },
    "edges": {
      "p-t": "texte",
      "t-l": "IDs",
      "l-p": "softmax",
      "p-s": "choix",
      "s-o": "ajout",
      "o-l": "réinjecté"
    },
    "steps": [
      {
        "title": "Le texte devient des tokens",
        "text": [
          "Le bot de support d'une compagnie aérienne est à mi-chemin d'une réponse : « Votre vol pour Denver a été ». Le modèle ne voit jamais de lettres. Un tokenizer découpe le texte en <b>tokens</b>, des morceaux de caractères fréquents, et associe à chacun un numéro d'ID.",
          "Ici, cela fait 6 tokens. En anglais, un token fait environ 4 caractères, soit ¾ de mot, et la tarification comme les limites se comptent en tokens."
        ],
        "takeaway": "Les LLM lisent et facturent en tokens, pas en mots.",
        "subs": {
          "tok": "Votre · vol · pour · Denver · a · été"
        },
        "metrics": [
          {
            "label": "Tokens",
            "value": "6"
          },
          {
            "label": "Règle empirique",
            "value": "≈ 4 car. / token"
          }
        ],
        "flows": [
          "texte",
          "6 IDs"
        ]
      },
      {
        "title": "Le modèle note chaque token suivant possible",
        "text": [
          "Un passage dans le réseau produit un score brut (un logit) pour chaque token de son vocabulaire, environ 100 000. Le softmax transforme ces scores en probabilités dont la somme fait 100%.",
          "Le modèle ne produit pas une phrase. Il produit cette seule distribution : ce qui a des chances de venir ensuite."
        ],
        "takeaway": "Un LLM est une machine à probabilités du token suivant.",
        "subs": {
          "probs": "retardé 62% · annulé 21% · déplacé 9% · … · violet 0,001%"
        },
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Température : le degré d'audace",
        "text": [
          "Le sampler choisit un token. À <b>température 0</b>, il prend toujours le premier choix, « retardé » (greedy decoding). À <b>température 1</b>, il tire au hasard selon les cotes, donc environ une réponse sur cinq dirait « annulé ».",
          "Pour un bot de support qui informe les gens sur leur vol, c'est une catastrophe. Température basse pour les faits et l'extraction ; plus haute pour le brainstorming et les textes marketing."
        ],
        "takeaway": "La température redessine les cotes ; plus basse, plus prévisible.",
        "subs": {
          "samp": "température 0,2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "toujours « retardé »"
          },
          {
            "label": "temp 1,0",
            "value": "21% « annulé »"
          }
        ],
        "flows": [
          "retardé"
        ]
      },
      {
        "title": "Top-p : couper la longue traîne",
        "text": [
          "Même à température modérée, des milliers de tokens à probabilité minuscule finissent par représenter un vrai risque. Le <b>top-p</b> (nucleus sampling) ne garde que le plus petit ensemble de tokens dont les cotes totalisent p, puis tire parmi eux.",
          "Avec top-p 0,9, les candidats sont « retardé », « annulé » et « déplacé » (92% à eux trois) ; « violet » ne peut jamais apparaître. Le top-k fait la même chose avec un nombre fixe, par exemple les 40 premiers."
        ],
        "takeaway": "Le top-p élimine les candidats absurdes avant le lancer de dés.",
        "subs": {
          "probs": "gardés : retardé · annulé · déplacé — exclus : traîne de 8%",
          "samp": "température 0,2 · top-p 0,9"
        },
        "flows": [
          "retardé"
        ]
      },
      {
        "title": "Ajouter et recommencer",
        "text": [
          "Le token choisi est ajouté au texte, et <em>toute</em> la séquence repasse dans le modèle pour prédire le suivant. C'est ce que signifie « autorégressif ».",
          "Un forward pass par token de sortie : voilà pourquoi les longues réponses prennent plus de temps. À 50 tokens par seconde, une réponse de 150 tokens demande 3 secondes ; le <b>streaming</b> affiche chaque token dès qu'il est produit, et l'utilisateur voit du texte après 0,4 s."
        ],
        "takeaway": "Le temps de sortie croît avec la longueur de sortie, token par token.",
        "subs": {
          "out": "Votre vol pour Denver a été retardé"
        },
        "metrics": [
          {
            "label": "Vitesse",
            "value": "50 tokens/s"
          },
          {
            "label": "Réponse de 150 tokens",
            "value": "3 s"
          },
          {
            "label": "Premier token",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "retardé",
          "7 tokens",
          null,
          "de"
        ]
      },
      {
        "title": "S'arrêter quand le modèle le décide, ou quand vous le décidez",
        "text": [
          "La boucle se termine quand le modèle choisit un token spécial de fin de texte, atteint votre limite <code>max_tokens</code> ou produit une séquence d'arrêt que vous avez définie.",
          "Si les réponses sont coupées en pleine phrase, vérifiez <code>max_tokens</code> avant d'accuser le modèle."
        ],
        "takeaway": "Génération = prédire, choisir, ajouter, répéter, jusqu'à un arrêt.",
        "subs": {
          "out": "Votre vol pour Denver a été retardé de 45 minutes. [fin]"
        },
        "metrics": [
          {
            "label": "Tokens de sortie",
            "value": "11"
          },
          {
            "label": "Arrêt par",
            "value": "token de fin"
          }
        ],
        "flows": [
          "FIN"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un bot d'extraction de sinistres renvoie parfois un numéro de police différent pour le même document. Que changez-vous en premier ?",
        "options": [
          "Monter la température à 1,2",
          "Régler la température près de 0",
          "Augmenter max_tokens",
          "Utiliser un prompt plus long"
        ],
        "why": "L'extraction a besoin du token le plus probable à chaque fois. Une température proche de zéro rend la sortie reproductible."
      },
      {
        "q": "Le client demande pourquoi un rapport de 1 000 mots prend bien plus de temps qu'une réponse d'une ligne, avec le même prompt. Pourquoi ?",
        "options": [
          "Le prompt est retraité depuis zéro pour chaque mot",
          "Le modèle génère un token par forward pass, donc plus de sortie signifie plus de passes",
          "Les longues réponses utilisent un modèle plus gros",
          "La température est plus élevée pour les longues réponses"
        ],
        "why": "La génération est séquentielle : chaque nouveau token demande son propre passage. C'est la longueur de sortie qui pilote la latence."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "La fenêtre de contexte et le milieu oublié",
    "summary": "Embeddings, attention, et pourquoi un contrat de 300 pages dans un seul prompt peut quand même donner une mauvaise réponse.",
    "nodes": {
      "start": {
        "label": "Début du prompt",
        "sub": "p. 1–20 · parties, §3 préavis : 30 jours",
        "tag": "texte du prompt"
      },
      "mid": {
        "label": "Milieu du prompt",
        "sub": "p. 141 · §14.2 résiliation : 90 jours",
        "tag": "texte du prompt"
      },
      "end": {
        "label": "Fin du prompt",
        "sub": "p. 280–300 + « Quel préavis met fin au contrat ? »",
        "tag": "texte du prompt"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "chaque token → 4 096 nombres"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "chaque token regarde tous les autres"
      },
      "ans": {
        "label": "Réponse",
        "sub": "en attente"
      }
    },
    "edges": {
      "e-a": "vecteurs"
    },
    "groups": {
      "win": "Fenêtre de contexte · 200k tokens"
    },
    "steps": [
      {
        "title": "Tout ce que voit le modèle tient dans une fenêtre",
        "text": [
          "Un cabinet d'avocats colle un contrat fournisseur de 300 pages dans le prompt et demande : « Quel préavis met fin à ce contrat ? » Cela représente environ 150 000 tokens.",
          "La <b>fenêtre de contexte</b> du modèle est de 200 000 tokens : le maximum de texte qu'il peut considérer à la fois, en comptant le prompt, l'historique de conversation et sa propre réponse. Ça tient, donc le cabinet suppose que le modèle a tout « lu »."
        ],
        "takeaway": "La fenêtre de contexte est toute la mémoire de travail du modèle pour une requête.",
        "metrics": [
          {
            "label": "Contrat",
            "value": "150k tokens"
          },
          {
            "label": "Fenêtre",
            "value": "200k tokens"
          }
        ]
      },
      {
        "title": "Les tokens deviennent des embeddings",
        "text": [
          "Chaque token est transformé en <b>embedding</b> : une longue liste de nombres qui le place dans un espace de sens. « Résilier », « annuler » et « mettre fin » sont proches ; « facture » est loin.",
          "La proximité se mesure en général par similarité cosinus, la même astuce que la recherche vectorielle utilise dans RAG."
        ],
        "takeaway": "Les embeddings transforment les mots en positions ; sens proche, position proche.",
        "flows": [
          "tokens",
          "tokens",
          "tokens"
        ]
      },
      {
        "title": "L'attention relie les tokens à travers le document",
        "text": [
          "Dans chaque couche, la <b>self-attention</b> permet à chaque token de pondérer tous les autres. Dans « le Fournisseur peut résilier s'il donne un préavis », l'attention relie « il » au « Fournisseur ».",
          "Le hic : comparer chaque token à tous les autres croît avec le carré de la longueur. 150 000 tokens, c'est environ 22 milliards de paires par couche. Voilà pourquoi les fenêtres ont des limites et pourquoi les longs prompts sont lents et coûteux."
        ],
        "takeaway": "Doublez le prompt, et le travail d'attention est à peu près quadruplé.",
        "metrics": [
          {
            "label": "Paires / couche",
            "value": "≈ 22 milliards"
          },
          {
            "label": "Délai 1er token",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vecteurs"
        ]
      },
      {
        "title": "Perdu au milieu",
        "text": [
          "Le modèle répond « 30 jours », d'après la clause générique de préavis de la page 6. La vraie réponse, 90 jours au §14.2 page 141, était dans le prompt depuis le début.",
          "Les modèles exploitent le plus fiablement le début et la fin d'un long prompt ; les faits enfouis au milieu sont moins utilisés. Être dans la fenêtre ne veut pas dire être <em>utilisé</em>."
        ],
        "takeaway": "Un long contexte n'est pas une mémoire parfaite. Le milieu est le point faible.",
        "subs": {
          "ans": "« 30 jours » ✗"
        },
        "flows": [
          "fort",
          "fort",
          "faible",
          "30"
        ]
      },
      {
        "title": "La fenêtre est un budget, pas une garantie",
        "text": [
          "La semaine suivante, le cabinet ajoute l'avenant de 80 pages et pose des questions de suivi. Contrat, avenant, historique et place pour la réponse demandent maintenant 230k tokens, plus que la fenêtre.",
          "Il faut retirer quelque chose, et si votre app tronque en silence, elle risque de retirer précisément la page qui compte. Comptez les tokens avant d'envoyer."
        ],
        "subs": {
          "end": "p. 280–300 + avenant de 80 p. + historique"
        },
        "metrics": [
          {
            "label": "Requis",
            "value": "230k tokens"
          },
          {
            "label": "Fenêtre",
            "value": "200k tokens"
          }
        ],
        "callout": "Dépassement de 30k : quelque chose sera coupé"
      },
      {
        "title": "Envoyez moins, et placez-le là où le modèle regarde",
        "text": [
          "La solution, c'est le retrieval, pas une fenêtre plus grande : trouvez les 8 pages les plus pertinentes (environ 6 000 tokens), placez-les en haut, et la question à la fin.",
          "Le modèle répond maintenant « 90 jours, §14.2 » en moins de 2 secondes, pour une fraction du coût. Dites-le au client : une grande fenêtre est un plafond, pas une stratégie."
        ],
        "takeaway": "Un contexte court et pertinent bat une fenêtre bourrée.",
        "subs": {
          "start": "récupéré : §14.2 + 7 pages liées",
          "mid": "non envoyé",
          "ans": "« 90 jours, §14.2 » ✓",
          "end": "la question, placée en dernier"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "6k tokens"
          },
          {
            "label": "Latence",
            "value": "1,8 s"
          },
          {
            "label": "Coût / question",
            "value": "≈ 25× moins"
          }
        ],
        "flows": [
          "8 pages",
          "Q",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un document de 120k tokens tient dans la fenêtre de 200k, mais le modèle rate un fait clé page 60. Quelle est la cause probable ?",
        "options": [
          "Le document était trop court",
          "Perdu au milieu : les faits au milieu du contexte reçoivent moins d'attention",
          "La température était à 0",
          "Le modèle d'embedding est différent du LLM"
        ],
        "why": "Les modèles à long contexte exploitent le début et la fin du prompt plus fiablement que le milieu. Récupérez et réordonnez plutôt la partie pertinente."
      },
      {
        "q": "Pourquoi des prompts plus longs coûtent-ils plus de temps, et pas seulement plus d'argent ?",
        "options": [
          "La self-attention compare les tokens deux à deux, donc le travail croît vite avec la longueur",
          "Le modèle lit le prompt à un mot par seconde",
          "Des prompts plus longs produisent toujours des réponses plus longues",
          "Le tokenizer est lent"
        ],
        "why": "Chaque token prête attention à tous les autres, donc le travail de traitement du prompt croît à peu près avec le carré de sa longueur."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Pourquoi les LLM hallucinent",
    "summary": "Une réponse fausse et sûre d'elle expliquée token par token, et les trois remèdes qu'un FDE dégaine.",
    "nodes": {
      "q": {
        "label": "Employé",
        "sub": "« Combien de jours de congés au bureau de Lisbonne ? »",
        "tag": "chatbot RH"
      },
      "llm": {
        "label": "LLM",
        "sub": "entraîné sur le web public"
      },
      "probs": {
        "label": "Cotes du token suivant",
        "sub": "après « À Lisbonne, on a »"
      },
      "ans": {
        "label": "Réponse",
        "sub": "en attente"
      },
      "src": {
        "label": "Politique RH",
        "sub": "Lisbonne : 23 jours + anniversaire",
        "tag": "récupéré"
      },
      "guard": {
        "label": "Contrôle",
        "sub": "doit citer une source",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "question",
      "l-p": "softmax",
      "p-a": "choix",
      "s-l": "dans le prompt",
      "a-g": "vérifier"
    },
    "steps": [
      {
        "title": "Une réponse fluide, assurée et fausse",
        "text": [
          "Une entreprise teste un chatbot RH. Un employé demande combien de jours de congés a le bureau de Lisbonne. Le bot répond aussitôt : « À Lisbonne, on a 25 jours, conformément au droit portugais. »",
          "La vraie politique, c'est 23 jours plus le jour de son anniversaire. Rien dans la réponse ne trahit le doute. Le client vous demande : « Pourquoi a-t-il menti ? »"
        ],
        "takeaway": "Hallucination : un texte fluide qui n'est pas vrai et ne s'appuie sur aucune source.",
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Il prédit, il ne consulte pas",
        "text": [
          "Le modèle n'a aucune base de faits ni aucune connaissance de cette entreprise. Après « À Lisbonne, on a », il doit produire <em>un</em> token, et le token suivant le plus plausible est un nombre.",
          "Il a appris sur des millions de pages web parlant de jours de congés : le minimum légal portugais, les avantages d'autres entreprises, des articles de blog. C'est ce qui façonne ses cotes."
        ],
        "takeaway": "Un LLM produit la suite probable, pas la suite vérifiée.",
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Des cotes plates, et un choix malgré tout",
        "text": [
          "La distribution est plate : aucun nombre ne se détache. Le sampler doit quand même choisir, et cette fois c'est « 25 » qui l'emporte.",
          "Il n'existe pas de token « je ne sais pas » intégré qui se déclenche quand les cotes sont plates. La log-probabilité du token choisi (environ 24%) révélerait le doute, mais l'utilisateur ne voit que le texte."
        ],
        "takeaway": "Dans la sortie, un token peu sûr ressemble exactement à un token très sûr.",
        "subs": {
          "probs": "25 : 24% · 22 : 22% · 30 : 15% · 23 : 9% · …",
          "ans": "« 25… »"
        },
        "metrics": [
          {
            "label": "Cote du 1er token",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Puis l'effet boule de neige",
        "text": [
          "Chaque nouveau token est prédit à partir du texte qui précède, y compris sa propre supposition. Après avoir dit « 25 jours », la suite la plus fluide est une justification : « conformément au droit portugais ».",
          "Le modèle ne peut pas revenir en arrière pour corriger. Un token fragile se transforme en paragraphe assuré avec une raison inventée."
        ],
        "takeaway": "Les premières suppositions deviennent des « faits » sur lesquels le reste de la réponse s'appuie.",
        "subs": {
          "ans": "« 25 jours, droit portugais » ✗"
        },
        "flows": [
          "« conformément »",
          "« droit »"
        ]
      },
      {
        "title": "Remède 1 : lui donner la source",
        "text": [
          "Avec RAG, le texte de la politique RH est placé dans le prompt avant la question. La suite « 23 » n'est plus une supposition ; elle est copiée du contexte.",
          "Les cotes s'effondrent sur une seule réponse : « 23 » à 96%. L'ancrage dans les sources (grounding) est le levier le plus puissant contre l'hallucination."
        ],
        "subs": {
          "probs": "23 : 96% · 25 : 2% · 22 : 1%",
          "ans": "« 23 jours + anniversaire » ✓"
        },
        "metrics": [
          {
            "label": "Cote du 1er token",
            "value": "96%"
          }
        ],
        "flows": [
          "politique",
          null,
          "23"
        ]
      },
      {
        "title": "Remèdes 2 et 3 : le droit de s'abstenir, et un contrôle",
        "text": [
          "Demandez au modèle de ne répondre qu'à partir des sources fournies et de dire sinon « Je ne suis pas sûr, merci de demander aux RH ». Gardez une température basse. Puis vérifiez : exigez une citation et signalez les réponses dont les tokens clés avaient une faible log-probabilité.",
          "Mesurez-le. Sur 200 vraies questions RH, le taux d'hallucination est passé de 14% à 2%. C'est ce chiffre, et non une promesse, que vous montrez au client."
        ],
        "takeaway": "Ancrez, autorisez « je ne sais pas », vérifiez et mesurez le taux.",
        "metrics": [
          {
            "label": "Avant",
            "value": "14% faux"
          },
          {
            "label": "Après",
            "value": "2% faux"
          },
          {
            "label": "Jeu de test",
            "value": "200 questions"
          }
        ],
        "flows": [
          "cité ?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le client dit : « Il suffit d'écrire dans le prompt de ne pas halluciner. » Quelle est la meilleure réponse ?",
        "options": [
          "Ça règle complètement le problème",
          "Ça aide un peu ; la vraie solution, c'est l'ancrage dans les sources, plus des contrôles et une eval",
          "Monter la température pour qu'il explore davantage",
          "Faire un fine-tuning sur le mot « vérité »"
        ],
        "why": "L'hallucination vient de la prédiction du token suivant sans les faits. Les instructions aident à la marge ; fournir la source et vérifier la sortie font l'essentiel du travail."
      },
      {
        "q": "Quel signal peut aider à repérer un nombre probablement halluciné ?",
        "options": [
          "La réponse est longue",
          "Une faible log-probabilité sur le token du nombre",
          "La réponse emploie un langage soutenu",
          "Un réglage de température élevé dans les logs de la semaine dernière"
        ],
        "why": "Des logprobs faibles signifient que le modèle hésitait entre de nombreuses options similaires, signe classique d'une supposition."
      }
    ]
  }
});
