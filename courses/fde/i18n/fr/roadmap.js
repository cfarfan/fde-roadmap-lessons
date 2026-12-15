// Français: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "L'essentiel à connaître",
      "phase": "Découvrir",
      "intro": [
        "Avant d'entrer dans les détails, nous devons connaître les six mots qui reviennent dans toute conversation sur l'AI Engineering :",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agent",
        "• Fine-tuning",
        "• Quantification",
        "Les six expliqués dans une seule vidéo : [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "En tant que FDE, ces six mots reviendront dès notre toute première réunion client. Les clients demanderont : « Faut-il utiliser RAG ou le fine-tuning ? », « Un agent peut-il faire ça pour nous ? », « Pouvons-nous faire tourner le modèle sur nos propres serveurs ? ». Nous avons maintenant la vue d'ensemble. Dans les étapes suivantes, nous approfondirons chacun de ces concepts, un par un, pour pouvoir répondre à ces questions avec assurance."
      ]
    },
    "step-1": {
      "title": "Les bases de l'IA et du Machine Learning",
      "phase": "Maîtriser les outils",
      "intro": [
        "Dans cette étape, nous verrons les bases du Machine Learning que tout FDE doit connaître pour dialoguer avec les équipes data, comprendre les données du client et mesurer si un modèle est bon ou mauvais. Nous resterons pratiques et ciblés."
      ]
    },
    "step-2": {
      "title": "Comment fonctionnent les LLM",
      "phase": "Maîtriser les outils",
      "intro": [
        "Dans cette étape, nous verrons comment un LLM fonctionne de l'intérieur, comment il génère du texte et où il échoue. Un FDE doit pouvoir expliquer à un client pourquoi le modèle a halluciné, pourquoi il a oublié quelque chose dans un long document et pourquoi les réponses prennent du temps."
      ]
    },
    "step-3": {
      "title": "Choisir le bon modèle pour le client",
      "phase": "Maîtriser les outils",
      "intro": [
        "Dans cette étape, nous verrons qu'il n'existe pas de meilleur modèle unique. Le bon choix dépend de la tâche du client, de son budget, de ses besoins en latence et de l'endroit où ses données ont le droit d'aller. Nous verrons les types de modèles et comment choisir entre eux."
      ]
    },
    "step-4": {
      "title": "Prompt engineering et context engineering",
      "phase": "Prototyper",
      "intro": [
        "Dans cette étape, nous verrons le moyen le plus rapide et le moins cher d'améliorer les résultats pour un client : donner au modèle de meilleures instructions et un meilleur contexte. Dans la plupart des missions FDE, c'est là que vient la première grande victoire."
      ]
    },
    "step-5": {
      "title": "RAG sur les données du client",
      "phase": "Prototyper",
      "intro": [
        "Dans cette étape, nous verrons comment faire répondre un LLM à partir des documents, tickets, wikis et bases de données du client. RAG est ce qu'un FDE construit le plus souvent : nous irons donc des bases de la recherche vectorielle jusqu'au retrieval avancé.",
        "Pour une introduction rapide à RAG avant de commencer, regardez : [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "Agents IA et intégration d'outils",
      "phase": "Prototyper",
      "intro": [
        "Dans cette étape, nous verrons comment un LLM passe de répondre à des questions à accomplir un vrai travail dans les systèmes du client : appeler ses API, lire ses outils et mener à bien des tâches en plusieurs étapes. Nous commencerons par un agent unique, puis passerons à des systèmes où plusieurs agents collaborent."
      ]
    },
    "step-7": {
      "title": "Agentic engineering et développement rapide avec des agents de code",
      "phase": "Prototyper",
      "intro": [
        "Dans cette étape, nous verrons les pratiques d'ingénierie pour construire des agents fiables, les frameworks que nous croiserons chez les clients et le fonctionnement des agents de code. On attend d'un FDE qu'il livre un prototype fonctionnel en quelques jours, et les agents de code y contribuent largement."
      ]
    },
    "step-8": {
      "title": "Évaluation et observabilité : prouver la valeur au client",
      "phase": "Prouver la valeur",
      "intro": [
        "Dans cette étape, nous verrons comment mesurer si notre système fait vraiment du bon travail, et comment voir ce qu'il fait en production. Pour un FDE, les evals ne sont pas optionnelles. C'est ainsi que nous prouvons la valeur, détectons les régressions et obtenons l'accord du client pour la mise en production."
      ]
    },
    "step-9": {
      "title": "Sûreté, sécurité et confiance de l'IA",
      "phase": "Durcir",
      "intro": [
        "Dans cette étape, nous verrons comment garder un système d'IA sûr dans l'environnement d'un client. Les clients entreprise y tiennent énormément : ce que le modèle a le droit de dire, ce qu'il a le droit de faire et comment des attaquants pourraient tenter de le casser."
      ]
    },
    "step-10": {
      "title": "Latence et coût en production",
      "phase": "Durcir",
      "intro": [
        "Dans cette étape, nous verrons comment rendre les LLM plus rapides et moins chers à exécuter. Une démo qui met 10 secondes par réponse ou coûte trop cher par utilisateur n'atteindra jamais la production. Nous verrons ce qui se passe pendant l'inférence, les techniques qui l'accélèrent et les moteurs de serving qu'un client peut faire tourner sur ses propres serveurs."
      ]
    },
    "step-11": {
      "title": "Fine-tuning et personnalisation des modèles",
      "phase": "Durcir",
      "intro": [
        "Dans cette étape, nous verrons quoi faire quand le prompting et RAG ne suffisent pas : quand le client a besoin d'un style, d'un format ou d'un comportement métier précis, ou veut un modèle plus petit et moins cher qui égale un plus gros. Un FDE doit savoir quand le fine-tuning est le bon choix, et quand il ne l'est pas."
      ]
    },
    "step-12": {
      "title": "Conception de systèmes d'IA et infrastructure",
      "phase": "Déployer",
      "intro": [
        "Dans cette étape, nous verrons comment concevoir un système d'IA complet de bout en bout et où l'exécuter. Un FDE doit pouvoir s'asseoir avec les architectes du client, dessiner tout le système au tableau blanc et conseiller sur l'endroit où il doit tourner : dans le cloud, sur leurs propres GPU ou sur l'appareil.",
        "Apprenez l'AI System Design pas à pas : [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Cas client : agent vocal IA en temps réel",
      "phase": "Livrer un vrai cas d'usage",
      "intro": [
        "Dans cette étape, nous verrons tout s'assembler dans l'un des déploiements client les plus demandés : un agent vocal IA en temps réel pour le support client, la vente ou la prise de rendez-vous. Il touche à la fois aux modèles, aux agents, aux outils, à la latence, au streaming et à la conception de systèmes, ce qui en fait le projet FDE de bout en bout idéal."
      ]
    },
    "step-14": {
      "title": "Préparer les entretiens de Forward Deployed Engineer",
      "phase": "Décrocher le poste",
      "intro": [
        "Maintenant que nous avons tout appris, des fondations de l'IA jusqu'à la livraison d'un système en production chez un client, il est temps de préparer les entretiens.",
        "Les entretiens FDE évaluent généralement trois choses :",
        "• Coder avec des agents IA : du développement concret et réaliste, en utilisant des agents de code IA pour construire, déboguer et livrer une fonctionnalité de bout en bout. L'étape 7 couvre la méthode de travail ; les deux leçons de cette étape entraînent les deux autres épreuves, alors entraînez-vous à celle-ci sur un vrai dépôt.",
        "• Conception de systèmes d'IA : concevoir un système RAG, un agent ou un agent vocal pour un problème client donné, avec des compromis entre qualité, latence, coût et sécurité. Les étapes 5 à 13 et le guide [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) nous y préparent.",
        "• Scénarios client : on nous donne un problème métier flou, et nous devons poser les bonnes questions, définir le succès, choisir une approche et l'expliquer simplement. Les étapes 0 et 8 nous y préparent.",
        "Rejoignez le programme [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) d'Outcome School pour apprendre tout cela."
      ]
    }
  }
}
);
