// Español: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Responder a un escenario de cliente ambiguo",
    "summary": "Convierte “nuestro equipo de soporte está desbordado” en preguntas, una métrica de éxito, un enfoque y un plan.",
    "nodes": {
      "prompt": {
        "label": "La pregunta de la entrevista",
        "sub": "“El soporte de una empresa de logística está desbordado. ¿Qué haces?”",
        "tag": "entrevistador"
      },
      "clarify": {
        "label": "Aclarar",
        "sub": "pregunta antes de construir",
        "tag": "paso 1"
      },
      "success": {
        "label": "Definir el éxito",
        "sub": "números, no sensaciones",
        "tag": "paso 2"
      },
      "approach": {
        "label": "Elegir un enfoque",
        "sub": "“Haría un chatbot RAG sobre todo”",
        "tag": "paso 3"
      },
      "trade": {
        "label": "Explicar trade-offs",
        "sub": "calidad · latencia · costo · riesgo",
        "tag": "paso 4"
      },
      "plan": {
        "label": "Plan + cierre",
        "sub": "piloto, medir, expandir",
        "tag": "paso 5"
      }
    },
    "edges": {
      "jump": "saltar directo a una solución"
    },
    "steps": [
      {
        "title": "La trampa: responder demasiado rápido",
        "text": [
          "El entrevistador dice: “Una empresa de logística te cuenta que su equipo de soporte está desbordado. ¿Qué harías?”. Es ambiguo a propósito.",
          "El error más común es saltar directo a “Haría un chatbot RAG”. Eso se salta justo lo que la entrevista está evaluando: cómo encuentras el problema real."
        ],
        "takeaway": "Las preguntas ambiguas evalúan tus preguntas, no tu arquitectura favorita.",
        "flows": [
          "¡RAG!"
        ]
      },
      {
        "title": "Paso 1: aclara con unas pocas preguntas precisas",
        "text": [
          "Haz <b>preguntas aclaratorias</b> sobre volumen, mezcla de solicitudes, canales, sistemas y restricciones: “¿Cuántos tickets por semana? ¿Cuáles son los tres motivos principales por los que escribe la gente? ¿Email, chat o teléfono? ¿Dónde vive hoy la respuesta?”",
          "Aquí el entrevistador responde: 12,000 tickets por semana, el 62% son “¿dónde está mi paquete?”, y las respuestas salen de un sistema de rastreo con API. Si dice “tú decides”, enuncia tu supuesto en voz alta."
        ],
        "subs": {
          "clarify": "12k tickets/sem · 62% “¿dónde está mi paquete?”",
          "approach": "todavía no"
        },
        "flows": [
          "?"
        ]
      },
      {
        "title": "Paso 2: define qué significa el éxito",
        "text": [
          "Convierte “desbordado” en <b>números que puedas medir</b>. Hoy la primera respuesta tarda 9 horas en promedio.",
          "Objetivos propuestos: responder las preguntas de estado de paquetes en menos de 1 minuto, resolver el 40% sin un humano, mantener la satisfacción igual o por encima del 4.2 de 5 actual, y dar una fecha de entrega equivocada menos del 1% de las veces."
        ],
        "subs": {
          "success": "< 1 min · 40% resuelto · CSAT ≥ 4.2"
        },
        "metrics": [
          {
            "label": "Primera respuesta hoy",
            "value": "9 h"
          },
          {
            "label": "Objetivo",
            "value": "< 1 min"
          }
        ],
        "flows": [
          "datos"
        ]
      },
      {
        "title": "Paso 3: el enfoque más simple que logra el objetivo",
        "text": [
          "La mayor parte del volumen es una sola pregunta cuya respuesta está en un sistema de registro. Así que propón un agente con <b>una herramienta</b>, la API de rastreo, para las preguntas de estado de paquetes, y un traspaso limpio a humanos para todo lo demás.",
          "Un asistente RAG sobre las políticas puede venir después. Empezar acotado significa un piloto en semanas, no en meses."
        ],
        "subs": {
          "approach": "agente + tool de rastreo, humanos para el resto"
        },
        "flows": [
          "meta"
        ]
      },
      {
        "title": "Paso 4: di los trade-offs antes de que te pregunten",
        "text": [
          "Calidad: la respuesta sale de datos estructurados, así que basta un modelo pequeño y barato, unos $0.002 por ticket. Riesgo: nunca dejes que el modelo invente una fecha, solo que repita lo que devuelve la API.",
          "Seguridad: verifica el número de pedido y el email antes de revelar una dirección. Lo que <em>no</em> harías: fine-tuning, porque aquí nada lo necesita."
        ],
        "metrics": [
          {
            "label": "Costo / ticket",
            "value": "≈ $0.002"
          },
          {
            "label": "Fechas inventadas",
            "value": "bloqueadas"
          }
        ],
        "flows": [
          "por qué"
        ]
      },
      {
        "title": "Paso 5: un plan y luego un resumen de un solo aliento",
        "text": [
          "Piloto con el 10% de los tickets por email durante dos semanas. Arma un set de evaluación con 500 tickets de paquetes pasados antes del lanzamiento. Revisa las fallas cada semana y luego expande a chat.",
          "Cierra con un <b>resumen</b> que un ejecutivo no técnico pueda repetir: “Respondemos al instante el 62% de los tickets sobre estado de paquetes desde su sistema de rastreo, y pasamos todo lo demás a su equipo”."
        ],
        "takeaway": "Aclarar → definir el éxito → enfoque más simple → trade-offs → plan. En voz alta, en ese orden.",
        "flows": [
          "plan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El entrevistador plantea un problema de negocio ambiguo. ¿Cuál debería ser tu primer movimiento?",
        "options": [
          "Dibujar la arquitectura que mejor conoces",
          "Hacer unas pocas preguntas sobre volumen, tipos de solicitud, sistemas y restricciones",
          "Recomendar hacer fine-tuning de un modelo con sus datos",
          "Preguntar qué presupuesto tienen para GPUs"
        ],
        "why": "La ronda de escenarios evalúa el descubrimiento. Una buena respuesta empieza por averiguar cuál es realmente el problema."
      },
      {
        "q": "¿Cuál es la mejor definición de éxito para este escenario?",
        "options": [
          "Los clientes califican mejor el soporte y esperan menos que hoy",
          "Cada ticket recibe en una hora una respuesta redactada por IA",
          "Preguntas de estado de paquetes respondidas en menos de 1 minuto, 40% resueltas sin un humano, CSAT igual o mayor a 4.2",
          "Un chatbot que cubra todos los tipos de solicitud, en producción el próximo trimestre"
        ],
        "why": "Los buenos criterios de éxito son medibles, están ligados al problema de negocio e incluyen una métrica de resguardo para que la calidad no baje."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "Entrevista de diseño de sistemas: un asistente de soporte con RAG",
    "summary": "Recorre una pregunta de diseño de sistemas de IA desde los requisitos hasta los trade-offs de calidad, latencia, costo y seguridad.",
    "nodes": {
      "user": {
        "label": "Agentes de soporte",
        "sub": "200 personas"
      },
      "api": {
        "label": "API + auth",
        "sub": "SSO, roles de usuario"
      },
      "orch": {
        "label": "Orquestador",
        "sub": "arma el prompt"
      },
      "ret": {
        "label": "Retriever",
        "sub": "keyword + vector + rerank"
      },
      "idx": {
        "label": "Índice de búsqueda",
        "sub": "50k docs, en chunks"
      },
      "ingest": {
        "label": "Ingesta",
        "sub": "sync nocturno, chunk, embed"
      },
      "llm": {
        "label": "LLM vía gateway",
        "sub": "modelo mediano, streaming"
      },
      "obs": {
        "label": "Evals + trazas",
        "sub": "set offline + feedback en vivo"
      }
    },
    "edges": {
      "o-r": "buscar",
      "r-i": "consulta",
      "in-i": "actualizar",
      "o-l": "prompt",
      "l-ob": "log"
    },
    "steps": [
      {
        "title": "Empieza por los requisitos y los números",
        "text": [
          "Pregunta: “Diseña un asistente que ayude a los 200 agentes de soporte de una empresa SaaS a responder tickets a partir de 50,000 documentos internos”. Antes de dibujar, <b>fija los números</b>.",
          "200 agentes × unas 15 preguntas por hora ≈ 1 pregunta por segundo, con picos de 3. Primeras palabras en menos de 1 segundo, respuesta completa en menos de 4. Algunos docs son runbooks internos que no todos los agentes pueden ver."
        ],
        "takeaway": "Primero los números: justifican cada caja que dibujes después.",
        "metrics": [
          {
            "label": "Carga",
            "value": "≈ 1 q/s, pico 3"
          },
          {
            "label": "Primer token",
            "value": "< 1 s"
          },
          {
            "label": "Docs",
            "value": "50,000"
          }
        ]
      },
      {
        "title": "Dibuja primero la versión simple",
        "text": [
          "Traza el <b>camino de la solicitud</b> de punta a punta: los agentes llaman a una API que verifica quiénes son, un orquestador arma el prompt y al LLM se llega a través de un gateway (enrutamiento, fallbacks, logging).",
          "Di en voz alta que después vas a profundizar en recuperación, latencia, costo y seguridad. A los entrevistadores les gusta un mapa claro antes de los detalles."
        ],
        "flows": [
          "P",
          "P",
          "prompt"
        ]
      },
      {
        "title": "A fondo: la recuperación decide la calidad",
        "text": [
          "Un job de ingesta sincroniza los docs cada noche, los divide en chunks y genera sus embeddings. Al consultar, el retriever combina <b>búsqueda por keywords</b> (atrapa códigos de error exactos como <code>ERR_4032</code>) con búsqueda vectorial, y luego hace reranking de los 50 primeros hasta quedarse con 5.",
          "Mídelo: en 200 preguntas etiquetadas, ¿está el chunk correcto en el top 5? Objetivo: 90%."
        ],
        "metrics": [
          {
            "label": "Chunk correcto en top 5",
            "value": "objetivo 90%"
          }
        ],
        "flows": [
          "chunks",
          "P",
          "consulta"
        ]
      },
      {
        "title": "Latencia: presupuesta cada salto",
        "text": [
          "<b>Recorre el presupuesto</b>: auth 20 ms, recuperación 150 ms, rerank 120 ms, primer token del LLM unos 600 ms. Eso da aproximadamente 900 ms hasta la primera palabra, y el resto va en streaming.",
          "Si el presupuesto no alcanza, el reranker y el tamaño del modelo son las palancas, y dices cuál moverías primero."
        ],
        "metrics": [
          {
            "label": "Recuperación + rerank",
            "value": "270 ms"
          },
          {
            "label": "Primer token LLM",
            "value": "600 ms"
          },
          {
            "label": "Primera palabra",
            "value": "≈ 900 ms"
          }
        ],
        "flows": [
          "150 ms",
          "600 ms"
        ]
      },
      {
        "title": "Costo: estímalo y luego recórtalo",
        "text": [
          "24,000 preguntas al día × unos 3,000 tokens de prompt son 72 millones de tokens al día. Con un modelo mediano eso es aproximadamente $70 al día, unos $2,100 al mes.",
          "Recortes que puedes ofrecer: cachear las respuestas a preguntas repetidas, enviar las consultas simples a un modelo más pequeño a través del gateway y limitar el contexto a 5 chunks."
        ],
        "metrics": [
          {
            "label": "Tokens / día",
            "value": "72 M"
          },
          {
            "label": "Costo / mes",
            "value": "≈ $2,100"
          }
        ],
        "flows": [
          "3k tok"
        ]
      },
      {
        "title": "Seguridad: filtra antes de que lo vea el modelo",
        "text": [
          "Cada chunk lleva las <b>etiquetas de acceso</b> de su documento fuente. El retriever filtra por el rol del agente <em>antes</em> de rankear, así los runbooks restringidos nunca llegan al prompt. Nunca confíes en que el LLM oculte lo que recibió.",
          "Además: trata el texto de los tickets como no confiable (prompt injection) y enmascara los datos de clientes en los logs."
        ],
        "subs": {
          "idx": "50k docs, chunks con etiquetas de acceso",
          "ret": "filtra por rol, luego rankea"
        },
        "flows": [
          "rol = L1"
        ]
      },
      {
        "title": "Cierra con las evals y los trade-offs",
        "text": [
          "Termina explicando cómo sabrás que funciona: un set de evaluación offline que corre en cada cambio de prompt o de índice, pulgar arriba/abajo de los agentes y trazas de cada respuesta.",
          "Luego resume los trade-offs de un solo aliento: búsqueda híbrida y reranking para la calidad, streaming para la latencia, enrutamiento y cache para el costo, filtrado por rol para la seguridad."
        ],
        "takeaway": "Requisitos → diagrama simple → profundizar en calidad, latencia, costo y seguridad → cómo lo vas a medir.",
        "flows": [
          "traza"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Algunos docs están restringidos a agentes senior. ¿Dónde debería aplicarse eso?",
        "options": [
          "En el system prompt: “no reveles los docs restringidos”",
          "En el retriever, filtrando los chunks por el rol del usuario antes de que lleguen al prompt",
          "En la UI, ocultando las respuestas que citan docs restringidos",
          "Haciendo fine-tuning del modelo para que no los mencione"
        ],
        "why": "Todo lo que está en el prompt se puede filtrar. El control de acceso va en la recuperación, donde el texto restringido nunca llega al modelo."
      },
      {
        "q": "¿Por qué combinar aquí la búsqueda por keywords con la búsqueda vectorial?",
        "options": [
          "La búsqueda vectorial no puede correr a 3 consultas por segundo",
          "La búsqueda por keywords atrapa cadenas exactas como códigos de error y nombres de productos que los embeddings pueden difuminar",
          "Usar ambas permite quitar el reranker y ahorrar latencia",
          "La búsqueda por keywords acorta los prompts y baja el costo en tokens"
        ],
        "why": "Los embeddings capturan el significado pero pueden pasar por alto identificadores exactos. La búsqueda híbrida obtiene ambos."
      }
    ]
  }
});
