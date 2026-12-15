// Português (Brasil): roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "O essencial",
      "phase": "Descobrir",
      "intro": [
        "Antes de entrar nos detalhes, precisamos conhecer as seis palavras que aparecem em toda conversa sobre AI Engineering:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agente",
        "• Fine-tuning",
        "• Quantização",
        "Aprenda as seis em um único vídeo: [AI Engineering explicado: LLM, RAG, MCP, Agente, Fine-Tuning, Quantização](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Como FDE, essas seis palavras vão aparecer já na nossa primeira reunião com o cliente. Os clientes vão perguntar: \"Devemos usar RAG ou fine-tuning?\", \"Um agente consegue fazer isso por nós?\", \"Podemos rodar o modelo nos nossos próprios servidores?\". Agora já temos a visão geral. Nos próximos passos, vamos aprender cada um deles a fundo, um conceito por vez, para responder a essas perguntas com confiança."
      ]
    },
    "step-1": {
      "title": "Fundamentos de IA e Machine Learning",
      "phase": "Aprender as ferramentas",
      "intro": [
        "Neste passo, vamos aprender os fundamentos de Machine Learning que todo FDE precisa saber para conversar com times de dados, entender os dados do cliente e medir se um modelo é bom ou ruim. Vamos manter tudo prático e focado."
      ]
    },
    "step-2": {
      "title": "Como os LLMs funcionam",
      "phase": "Aprender as ferramentas",
      "intro": [
        "Neste passo, vamos aprender como um LLM funciona por dentro, como ele gera texto e onde ele falha. Um FDE precisa saber explicar a um cliente por que o modelo alucinou, por que esqueceu algo em um documento longo e por que as respostas demoram."
      ]
    },
    "step-3": {
      "title": "Escolhendo o modelo certo para o cliente",
      "phase": "Aprender as ferramentas",
      "intro": [
        "Neste passo, vamos aprender que não existe um único melhor modelo. A escolha certa depende da tarefa do cliente, do orçamento, das exigências de latência e de para onde os dados dele podem ir. Vamos aprender os tipos de modelo e como escolher entre eles."
      ]
    },
    "step-4": {
      "title": "Prompt Engineering e Context Engineering",
      "phase": "Prototipar",
      "intro": [
        "Neste passo, vamos aprender a forma mais rápida e barata de melhorar os resultados para um cliente: dar ao modelo instruções melhores e um contexto melhor. Na maioria dos projetos de FDE, é daqui que vem a primeira grande vitória."
      ]
    },
    "step-5": {
      "title": "RAG sobre dados do cliente",
      "phase": "Prototipar",
      "intro": [
        "Neste passo, vamos aprender a fazer um LLM responder perguntas a partir dos próprios documentos, tickets, wikis e bancos de dados do cliente. RAG é o que um FDE mais constrói, então vamos do básico de busca vetorial até técnicas avançadas de recuperação.",
        "Se quiser uma introdução rápida a RAG antes de começar, assista: [AI Engineering explicado: LLM, RAG, MCP, Agente, Fine-Tuning, Quantização](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "Agentes de IA e integração de ferramentas",
      "phase": "Prototipar",
      "intro": [
        "Neste passo, vamos aprender como um LLM deixa de só responder perguntas e passa a realmente trabalhar dentro dos sistemas do cliente: chamando as APIs dele, lendo as ferramentas dele e concluindo tarefas de várias etapas. Vamos começar com um único agente e chegar a sistemas em que vários agentes trabalham juntos."
      ]
    },
    "step-7": {
      "title": "Engenharia agêntica e construção rápida com agentes de código",
      "phase": "Prototipar",
      "intro": [
        "Neste passo, vamos aprender as práticas de engenharia para construir agentes confiáveis, os frameworks que vamos encontrar nos clientes e como funcionam os agentes de código. Espera-se que um FDE entregue um protótipo funcionando em poucos dias, e os agentes de código são uma parte importante de como isso acontece."
      ]
    },
    "step-8": {
      "title": "Avaliação e observabilidade: provando valor ao cliente",
      "phase": "Provar valor",
      "intro": [
        "Neste passo, vamos aprender a medir se o nosso sistema está realmente fazendo um bom trabalho e a enxergar o que ele faz em produção. Para um FDE, evals não são opcionais. É com elas que provamos valor, pegamos regressões e conseguimos o aval do cliente para entrar em produção."
      ]
    },
    "step-9": {
      "title": "Segurança e confiança em IA",
      "phase": "Robustecer",
      "intro": [
        "Neste passo, vamos aprender a manter um sistema de IA seguro dentro do ambiente do cliente. Clientes corporativos se importam muito com isso: o que o modelo pode dizer, o que ele pode fazer e como atacantes podem tentar quebrá-lo."
      ]
    },
    "step-10": {
      "title": "Latência e custo em produção",
      "phase": "Robustecer",
      "intro": [
        "Neste passo, vamos aprender a deixar LLMs mais rápidos e mais baratos de rodar. Uma demo que leva 10 segundos por resposta ou custa caro demais por usuário nunca vai chegar à produção. Vamos aprender o que acontece durante a inferência, as técnicas que a aceleram e os motores de serving que um cliente pode rodar nos próprios servidores."
      ]
    },
    "step-11": {
      "title": "Fine-tuning e customização de modelos",
      "phase": "Robustecer",
      "intro": [
        "Neste passo, vamos aprender o que fazer quando prompting e RAG não bastam: quando o cliente precisa de um estilo, formato ou comportamento de domínio específico, ou quer um modelo menor e mais barato que se iguale a um maior. Um FDE precisa saber quando o fine-tuning é a decisão certa e quando não é."
      ]
    },
    "step-12": {
      "title": "Design de sistemas de IA e infraestrutura",
      "phase": "Implantar",
      "intro": [
        "Neste passo, vamos aprender a projetar um sistema de IA completo de ponta a ponta e onde rodá-lo. Um FDE precisa conseguir sentar com os arquitetos do cliente, desenhar o sistema inteiro no quadro e orientar onde ele deve rodar: na nuvem, nas GPUs do próprio cliente ou no dispositivo.",
        "Aprenda AI System Design passo a passo: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Caso de uso: agente de voz com IA em tempo real",
      "phase": "Entregar um caso real",
      "intro": [
        "Neste passo, vamos ver tudo se juntar em uma das implantações mais pedidas pelos clientes: um agente de voz com IA em tempo real para atendimento, vendas ou agendamento. Ele envolve modelos, agentes, ferramentas, latência, streaming e design de sistemas ao mesmo tempo, o que o torna o projeto de FDE de ponta a ponta perfeito."
      ]
    },
    "step-14": {
      "title": "Prepare-se para entrevistas de Forward Deployed Engineer",
      "phase": "Conseguir a vaga",
      "intro": [
        "Agora que aprendemos de tudo, dos fundamentos de IA até entregar um sistema em produção no cliente, é hora de se preparar para as entrevistas.",
        "Entrevistas de FDE costumam avaliar três coisas:",
        "• Programar com agentes de IA: desenvolvimento prático e do mundo real usando agentes de código de IA para construir, depurar e entregar uma funcionalidade de ponta a ponta. A etapa 7 cobre o fluxo de trabalho; as duas lições desta etapa praticam as outras duas rodadas, então pratique esta em um repo real.",
        "• Design de sistemas de IA: projetar um sistema RAG, um agente ou um agente de voz para um problema de cliente, com trade-offs de qualidade, latência, custo e segurança. Os passos 5 a 13 e o guia [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) nos preparam para isso.",
        "• Cenários de cliente: recebemos um problema de negócio vago e precisamos fazer as perguntas certas, definir o que é sucesso, escolher uma abordagem e explicá-la de forma simples. Os passos 0 e 8 nos preparam para isso.",
        "Participe do programa [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) da Outcome School para aprender tudo isso."
      ]
    }
  }
});
