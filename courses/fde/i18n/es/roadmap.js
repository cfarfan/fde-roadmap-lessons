// Español: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Lo imprescindible",
      "phase": "Descubrir",
      "intro": [
        "Antes de entrar en detalles, debemos conocer las seis palabras que aparecen en toda conversación de AI Engineering:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agente",
        "• Fine-tuning",
        "• Cuantización",
        "Aprende las seis en un solo video: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Como FDE, estas seis palabras saldrán en nuestra primera reunión con el cliente. Los clientes preguntarán: \"¿Usamos RAG o fine-tuning?\", \"¿Un agente puede hacer esto por nosotros?\", \"¿Podemos ejecutar el modelo en nuestros propios servidores?\". Ya tenemos el panorama general. En los próximos pasos aprenderemos cada una a fondo, un concepto a la vez, para responder estas preguntas con confianza."
      ]
    },
    "step-1": {
      "title": "Fundamentos de IA y Machine Learning",
      "phase": "Aprender las herramientas",
      "intro": [
        "En este paso aprenderemos los fundamentos de Machine Learning que todo FDE debe conocer para hablar con equipos de datos, entender los datos del cliente y medir si un modelo es bueno o malo. Lo mantendremos práctico y enfocado."
      ]
    },
    "step-2": {
      "title": "Cómo funcionan los LLM",
      "phase": "Aprender las herramientas",
      "intro": [
        "En este paso aprenderemos cómo funciona un LLM por dentro, cómo genera texto y dónde falla. Un FDE debe poder explicarle a un cliente por qué el modelo alucinó, por qué olvidó algo en un documento largo y por qué las respuestas tardan."
      ]
    },
    "step-3": {
      "title": "Elegir el modelo correcto para el cliente",
      "phase": "Aprender las herramientas",
      "intro": [
        "En este paso aprenderemos que no existe un único mejor modelo. La elección correcta depende de la tarea del cliente, su presupuesto, sus necesidades de latencia y a dónde pueden ir sus datos. Aprenderemos los tipos de modelos y cómo elegir entre ellos."
      ]
    },
    "step-4": {
      "title": "Prompt Engineering y Context Engineering",
      "phase": "Prototipar",
      "intro": [
        "En este paso aprenderemos la forma más rápida y barata de mejorar los resultados para un cliente: darle al modelo mejores instrucciones y mejor contexto. En la mayoría de los proyectos de FDE, de aquí sale la primera gran victoria."
      ]
    },
    "step-5": {
      "title": "RAG sobre los datos del cliente",
      "phase": "Prototipar",
      "intro": [
        "En este paso aprenderemos a hacer que un LLM responda preguntas a partir de los propios documentos, tickets, wikis y bases de datos del cliente. RAG es lo que más construye un FDE, así que iremos desde lo básico de la búsqueda vectorial hasta el retrieval avanzado.",
        "Si quieres una introducción rápida a RAG antes de empezar, mira: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "Agentes de IA e integración de herramientas",
      "phase": "Prototipar",
      "intro": [
        "En este paso aprenderemos cómo un LLM pasa de responder preguntas a hacer trabajo real dentro de los sistemas del cliente: llamar a sus APIs, leer sus herramientas y completar tareas de varios pasos. Empezaremos con un solo agente y llegaremos a sistemas donde muchos agentes trabajan juntos."
      ]
    },
    "step-7": {
      "title": "Agentic Engineering y construir rápido con agentes de código",
      "phase": "Prototipar",
      "intro": [
        "En este paso aprenderemos las prácticas de ingeniería para construir agentes confiables, los frameworks que encontraremos en los clientes y cómo funcionan los agentes de código. De un FDE se espera que entregue un prototipo funcional en días, y los agentes de código son una gran parte de cómo se logra."
      ]
    },
    "step-8": {
      "title": "Evaluación y observabilidad: demostrar valor al cliente",
      "phase": "Demostrar valor",
      "intro": [
        "En este paso aprenderemos a medir si nuestro sistema realmente hace un buen trabajo y a ver qué está haciendo en producción. Para un FDE, los evals no son opcionales. Son la forma de demostrar valor, detectar regresiones y lograr que el cliente apruebe la salida a producción."
      ]
    },
    "step-9": {
      "title": "Seguridad y confianza en IA",
      "phase": "Robustecer",
      "intro": [
        "En este paso aprenderemos a mantener seguro un sistema de IA dentro del entorno de un cliente. A los clientes empresariales esto les importa mucho: qué puede decir el modelo, qué puede hacer y cómo los atacantes podrían intentar romperlo."
      ]
    },
    "step-10": {
      "title": "Latencia y costo en producción",
      "phase": "Robustecer",
      "intro": [
        "En este paso aprenderemos a hacer que los LLM sean más rápidos y baratos de ejecutar. Una demo que tarda 10 segundos por respuesta o cuesta demasiado por usuario nunca llegará a producción. Aprenderemos qué pasa durante la inferencia, las técnicas que la aceleran y los motores de serving que un cliente puede ejecutar en sus propios servidores."
      ]
    },
    "step-11": {
      "title": "Fine-tuning y personalización de modelos",
      "phase": "Robustecer",
      "intro": [
        "En este paso aprenderemos qué hacer cuando el prompting y RAG no alcanzan: cuando el cliente necesita un estilo, formato o comportamiento de dominio específico, o quiere un modelo más pequeño y barato que iguale a uno más grande. Un FDE debe saber cuándo el fine-tuning es la decisión correcta y cuándo no."
      ]
    },
    "step-12": {
      "title": "Diseño de sistemas de IA e infraestructura",
      "phase": "Desplegar",
      "intro": [
        "En este paso aprenderemos a diseñar un sistema de IA completo de punta a punta y dónde ejecutarlo. Un FDE debe poder sentarse con los arquitectos del cliente, dibujar el sistema completo en una pizarra y aconsejar dónde debe correr: en la nube, en sus propias GPUs o en el dispositivo.",
        "Aprende AI System Design paso a paso: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Caso de cliente: agente de voz con IA en tiempo real",
      "phase": "Entregar un caso real",
      "intro": [
        "En este paso veremos cómo todo se une en uno de los despliegues más pedidos por clientes: un agente de voz con IA en tiempo real para atención al cliente, ventas o agendamiento. Toca modelos, agentes, herramientas, latencia, streaming y diseño de sistemas a la vez, lo que lo convierte en el proyecto FDE de punta a punta perfecto."
      ]
    },
    "step-14": {
      "title": "Prepárate para entrevistas de Forward Deployed Engineer",
      "phase": "Conseguir el trabajo",
      "intro": [
        "Ahora que aprendimos todo, desde los fundamentos de IA hasta poner un sistema en producción en un cliente, es hora de prepararse para las entrevistas.",
        "Las entrevistas de FDE suelen evaluar tres cosas:",
        "• Programar con agentes de IA: desarrollo práctico y real usando agentes de código con IA para construir, depurar y entregar una funcionalidad de punta a punta. El paso 7 cubre el flujo de trabajo; las dos lecciones de este paso practican las otras dos rondas, así que practica esta en un repo real.",
        "• Diseño de sistemas de IA: diseñar un sistema RAG, un agente o un agente de voz para un problema de cliente dado, con trade-offs de calidad, latencia, costo y seguridad. Los pasos 5 a 13 y la guía [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) nos preparan para esto.",
        "• Escenarios de cliente: se da un problema de negocio vago, y debemos hacer las preguntas correctas, definir el éxito, elegir un enfoque y explicarlo de forma simple. El paso 0 y el paso 8 nos preparan para esto.",
        "Únete al programa [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) de Outcome School para aprender todo esto."
      ]
    }
  }
});
