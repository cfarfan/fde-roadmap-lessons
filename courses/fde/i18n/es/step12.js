// Español: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Un LLM gateway delante de todos los proveedores",
    "summary": "Una sola puerta de entrada para todas las llamadas a modelos: enrutamiento, fallbacks, rate limits y un único log.",
    "nodes": {
      "a1": {
        "label": "Asistente de chat",
        "sub": "personal de sucursal, en vivo"
      },
      "a2": {
        "label": "Resumidor de docs",
        "sub": "batch nocturno"
      },
      "a3": {
        "label": "Verificador KYC",
        "sub": "lee documentos de identidad"
      },
      "gw": {
        "label": "LLM gateway",
        "sub": "una API, las keys viven aquí",
        "tag": "gateway"
      },
      "pa": {
        "label": "Proveedor A",
        "sub": "modelo de frontera, $$$"
      },
      "pb": {
        "label": "Proveedor B",
        "sub": "modelo mediano rápido, $"
      },
      "ps": {
        "label": "Modelo self-hosted",
        "sub": "dentro de la VPC del banco"
      },
      "logs": {
        "label": "Logs + registro de costos",
        "sub": "cada llamada, cada equipo"
      }
    },
    "edges": {
      "d1": "API key propia",
      "d2": "API key propia",
      "d3": "cliente propio",
      "gw-l": "log"
    },
    "steps": [
      {
        "title": "Cada app habla con los modelos por su cuenta",
        "text": [
          "Un banco tiene seis apps de IA; aquí se muestran tres. Cada una llama directamente a su proveedor de modelos, con su propia API key pegada en la configuración y su propio código de reintentos.",
          "Nadie puede responder preguntas simples: ¿cuánto gastamos el mes pasado?, ¿qué equipo lo gastó? y ¿qué pasa cuando se cae el Proveedor A?"
        ],
        "metrics": [
          {
            "label": "API keys en configs",
            "value": "14"
          },
          {
            "label": "Visibilidad del gasto",
            "value": "ninguna"
          }
        ],
        "flows": [
          "llamada",
          "llamada",
          "llamada"
        ]
      },
      {
        "title": "Pon una sola puerta de entrada en medio",
        "text": [
          "Un <b>LLM gateway</b> es un proxy al que llaman todas las apps en lugar de llamar a los proveedores. Todas las apps usan un mismo formato de solicitud, y las keys de los proveedores viven solo en el gateway.",
          "Cambiar una app del Proveedor A al Proveedor B pasa a ser un cambio de configuración en el gateway, no un cambio de código en la app."
        ],
        "metrics": [
          {
            "label": "API keys en configs",
            "value": "0"
          }
        ],
        "flows": [
          "req",
          "req",
          "req"
        ]
      },
      {
        "title": "Enruta cada solicitud al modelo correcto",
        "text": [
          "El gateway lee quién llama y qué pide, y luego aplica reglas. El razonamiento difícil va al modelo de frontera, los resúmenes masivos al rápido y barato, y todo lo que tenga datos de identidad de clientes se queda en el modelo self-hosted.",
          "<b>Enrutar por tarea</b> suele ser el mayor ahorro de costos de todo el sistema."
        ],
        "labels": {
          "gw-pa": "razonamiento difícil",
          "gw-pb": "resúmenes",
          "gw-ps": "contiene PII"
        },
        "metrics": [
          {
            "label": "Costo prom. por llamada",
            "value": "$0.011 → $0.004"
          }
        ],
        "flows": [
          "difícil",
          "masivo",
          "PII"
        ]
      },
      {
        "title": "Usa un respaldo cuando falla un proveedor",
        "text": [
          "A las 10:40 el Proveedor A empieza a dar timeouts. El gateway le da a cada llamada 3 segundos y luego la reintenta en el Proveedor B. El personal de sucursal ve una respuesta un poco más simple en lugar de un error.",
          "Tras 5 fallas en un minuto, un <b>circuit breaker</b> deja de mandar tráfico a A durante 60 segundos y luego vuelve a probarlo."
        ],
        "subs": {
          "pa": "timeouts desde las 10:40"
        },
        "metrics": [
          {
            "label": "Errores de chat visibles",
            "value": "0.2%"
          }
        ],
        "flows": [
          "req",
          "✕",
          "reintento"
        ]
      },
      {
        "title": "Rate limits y presupuestos por equipo",
        "text": [
          "Una vez, el resumidor nocturno disparó 900 solicitudes por minuto y agotó la cuota del banco con el proveedor, así que el asistente de chat en vivo también falló.",
          "Ahora cada app tiene su propio límite (300 por minuto para el job batch) y un <b>presupuesto mensual</b>. Las solicitudes batch extra esperan en una cola; al tráfico de chat nunca le faltan recursos."
        ],
        "subs": {
          "a2": "límite de 300 / min",
          "pa": "modelo de frontera, $$$"
        },
        "metrics": [
          {
            "label": "Límite batch",
            "value": "300 / min"
          },
          {
            "label": "Disponibilidad del chat",
            "value": "99.9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Un solo log para costo, latencia y auditoría",
        "text": [
          "Como todas las llamadas pasan por él, el gateway puede registrar app, modelo, tokens, latencia y costo en un solo lugar, con los datos de clientes enmascarados. Finanzas recibe una factura por equipo; seguridad recibe una <b>pista de auditoría</b>.",
          "También puede cachear prompts repetidos: el 12% de las llamadas del verificador KYC son repeticiones exactas y ahora no cuestan nada."
        ],
        "takeaway": "Un gateway convierte muchas llamadas frágiles punto a punto en un solo lugar para enrutamiento, failover, límites y logs.",
        "metrics": [
          {
            "label": "Chat",
            "value": "$3.1k / mes"
          },
          {
            "label": "Resumidor",
            "value": "$1.4k / mes"
          },
          {
            "label": "Aciertos de cache",
            "value": "12%"
          }
        ],
        "flows": [
          "registro"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un job batch sigue agotando la cuota compartida del proveedor y rompiendo la app de chat en vivo. ¿Qué función del gateway lo arregla?",
        "options": [
          "Cache de respuestas",
          "Rate limits y colas por app",
          "Enrutar a un modelo más grande",
          "Registrar la cantidad de tokens"
        ],
        "why": "Los límites por app evitan que un cliente ruidoso deje sin recursos a los demás; las solicitudes batch en cola simplemente esperan su turno."
      },
      {
        "q": "¿Por qué enrutar al modelo self-hosted las solicitudes que contienen datos de identidad de clientes?",
        "options": [
          "Siempre es el más preciso",
          "Mantiene los datos sensibles dentro de la red del banco",
          "Es el modelo más barato para chequeos de ID cortos",
          "Sus logs son más fáciles de auditar que los de un proveedor"
        ],
        "why": "Enrutar según la sensibilidad de los datos es una regla común en un gateway: los datos regulados nunca salen del entorno del cliente."
      }
    ]
  },
  "where-models-run": {
    "title": "¿Nube, GPUs del cliente o en el dispositivo?",
    "summary": "Compara los tres lugares donde puede correr un modelo, y mira qué hace un servidor de modelos en la GPU.",
    "nodes": {
      "app": {
        "label": "App de notas clínicas",
        "sub": "3,000 médicos, 40,000 notas al día"
      },
      "cloud": {
        "label": "API en la nube",
        "sub": "modelo de frontera hospedado",
        "tag": "opción 1"
      },
      "onprem": {
        "label": "GPUs del hospital",
        "sub": "4 GPUs en su data center",
        "tag": "opción 2"
      },
      "device": {
        "label": "En el dispositivo",
        "sub": "modelo pequeño de 3B en laptops",
        "tag": "opción 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "aceleradores del proveedor",
        "tag": "hardware"
      },
      "srv": {
        "label": "Servidor de modelos",
        "sub": "tú lo operas y parchas"
      },
      "npu": {
        "label": "NPU",
        "sub": "chip de IA de bajo consumo en la laptop",
        "tag": "hardware"
      }
    },
    "edges": {
      "c-h": "corre en",
      "o-s": "corre",
      "d-n": "corre en"
    },
    "steps": [
      {
        "title": "¿Dónde debería vivir el modelo?",
        "text": [
          "Una red de hospitales quiere una IA que convierta la transcripción de cada consulta en una nota clínica. 3,000 médicos, 40,000 notas al día, 25,000 de ellas entre las 9 y las 11 de la mañana. Los datos son información de salud de pacientes.",
          "Los arquitectos le preguntan al FDE: ¿esto debe correr en la nube, en nuestro propio hardware o en las laptops de los médicos?"
        ],
        "metrics": [
          {
            "label": "Notas / día",
            "value": "40,000"
          },
          {
            "label": "Pico",
            "value": "≈ 3.5 / s"
          },
          {
            "label": "Objetivo",
            "value": "< 5 s"
          }
        ]
      },
      {
        "title": "Opción 1: una API en la nube",
        "text": [
          "La mejor calidad de modelo, sin hardware, escala a cualquier pico. El proveedor la corre en GPUs (cálculo paralelo general), TPUs (los chips matriciales de Google) o LPUs (chips hechos para generar tokens muy rápido).",
          "El costo: los datos de pacientes salen del edificio con un acuerdo de datos firmado, y <b>pagas por token</b>: 3,000 tokens de entrada y 500 de salida por nota suman ≈ $20k al mes."
        ],
        "metrics": [
          {
            "label": "Calidad",
            "value": "la mejor"
          },
          {
            "label": "Costo",
            "value": "≈ $20k / mes"
          },
          {
            "label": "Datos salen",
            "value": "sí"
          }
        ],
        "flows": [
          "nota",
          "corre"
        ]
      },
      {
        "title": "Opción 2: las GPUs del propio cliente",
        "text": [
          "Un modelo <b>open-weight</b> de 70B, cuantizado, en cuatro GPUs del data center del hospital. Los datos de pacientes nunca salen, y el costo es sobre todo hardware fijo.",
          "Pero ahora el hospital es dueño de un sistema de serving: alguien tiene que dimensionarlo para el pico de las 9 am, parcharlo, actualizar modelos y estar de guardia."
        ],
        "metrics": [
          {
            "label": "Calidad",
            "value": "buena"
          },
          {
            "label": "Hardware",
            "value": "≈ $45k único"
          },
          {
            "label": "Datos salen",
            "value": "no"
          }
        ],
        "flows": [
          "nota",
          "corre"
        ]
      },
      {
        "title": "Opción 3: en el dispositivo",
        "text": [
          "Las laptops nuevas incluyen una <b>NPU</b>, un chip de bajo consumo para redes neuronales. Ahí puede correr un modelo de 3B: funciona sin conexión, es totalmente privado y no cuesta nada por nota.",
          "Pero un modelo pequeño escribe notas más flojas, gasta batería con transcripciones largas, y el equipo de TI tiene que distribuir actualizaciones del modelo a 3,000 equipos."
        ],
        "metrics": [
          {
            "label": "Calidad",
            "value": "regular"
          },
          {
            "label": "Costo por nota",
            "value": "$0"
          },
          {
            "label": "Sin conexión",
            "value": "sí"
          }
        ],
        "flows": [
          "nota",
          "corre"
        ]
      },
      {
        "title": "Dentro del servidor de modelos",
        "text": [
          "El servidor de modelos convierte las GPUs en throughput. Carga los pesos en la memoria de la GPU una sola vez y luego usa <b>continuous batching</b>: las solicitudes nuevas se suman al batch en cada paso, así la GPU procesa muchas notas a la vez.",
          "Guarda el estado de atención de cada solicitud en una <b>KV cache</b> para no recalcular los tokens anteriores, y kernels de CUDA hacen el cálculo matricial en miles de núcleos de la GPU."
        ],
        "subs": {
          "srv": "continuous batching + KV cache"
        },
        "metrics": [
          {
            "label": "Notas en curso",
            "value": "1 → 32"
          },
          {
            "label": "GPU ocupada",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "batch de 32"
        ]
      },
      {
        "title": "La recomendación: combinar según datos y tarea",
        "text": [
          "El FDE propone: la redacción de notas con datos de pacientes en las GPUs del hospital; la analítica con datos anonimizados en una API en la nube, donde la calidad importa más; en el dispositivo solo la limpieza de dictados sin conexión en clínicas rurales.",
          "Decide según la sensibilidad de los datos, la calidad necesaria, el volumen y quién lo va a operar, no según qué opción suena más moderna."
        ],
        "takeaway": "Dónde corre un modelo es un balance entre control de datos, calidad, costo y quién está de guardia.",
        "flows": [
          "PHI",
          "anónimo",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Qué mejora más el continuous batching en un servidor de modelos?",
        "options": [
          "La precisión de cada nota, al comparar respuestas dentro de un batch",
          "El uso de la GPU y el throughput total, al procesar muchas solicitudes juntas",
          "La privacidad de datos, ya que las solicitudes nunca salen del servidor de GPU",
          "La velocidad de una solicitud que corre sola en la GPU"
        ],
        "why": "El batching mantiene la GPU ocupada con muchas solicitudes a la vez en lugar de una por una, lo que multiplica el throughput con el mismo hardware."
      },
      {
        "q": "¿Cuál es la razón más fuerte para elegir un despliegue en el dispositivo?",
        "options": [
          "Da la mejor calidad de nota en transcripciones largas",
          "Debe funcionar sin conexión y mantener los datos en el dispositivo, y un modelo pequeño basta",
          "TI puede enviar actualizaciones del modelo a todas las laptops a la vez",
          "Evita operar un servidor de modelos para el pico de las 9 am"
        ],
        "why": "El dispositivo gana en privacidad, uso sin conexión y cero costo por llamada, y pierde en tamaño de modelo y gestión de la flota."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU: por qué el mismo modelo corre a distintas velocidades",
    "summary": "El agente de voz de una aseguradora se siente lento con un proveedor y ágil con otro, con el mismo modelo de 70B. Los chips explican por qué.",
    "nodes": {
      "cust": {
        "label": "Agente de voz de siniestros",
        "sub": "quien llama espera cada respuesta"
      },
      "w": {
        "label": "Mismo modelo 70B",
        "sub": "70 GB de pesos (8 bits)"
      },
      "ask": {
        "label": "Pregunta antes de comprar chips",
        "sub": "¿primer token o tokens/s? · ¿en vivo o batch? · ¿cuántas llamadas?"
      },
      "gpu": {
        "label": "Memoria de GPU",
        "sub": "80 GB, ≈ 3.35 TB/s",
        "tag": "proveedor A"
      },
      "cores": {
        "label": "Núcleos CUDA",
        "sub": "≈ 17,000 núcleos chicos",
        "tag": "GPU"
      },
      "tpu": {
        "label": "Pod de TPU",
        "sub": "chips de matrices de Google",
        "tag": "proveedor B"
      },
      "sys": {
        "label": "Systolic array",
        "sub": "128 × 128 multiplicadores",
        "tag": "TPU"
      },
      "lpu": {
        "label": "Chips LPU",
        "sub": "≈ 230 MB de SRAM c/u",
        "tag": "proveedor C"
      },
      "pipe": {
        "label": "Pipeline compilado",
        "sub": "cada ciclo planeado antes",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "cargar",
      "w-t": "cargar",
      "w-l": "repartir"
    },
    "steps": [
      {
        "title": "\"Necesitamos que sea más rápido\"",
        "text": [
          "La línea de siniestros de una aseguradora usa un agente de voz. Cada respuesta tiene unos 120 tokens, y hoy sale a unos 40 tokens por segundo: una pausa de 3 segundos en cada turno. La gente cuelga.",
          "Un proveedor rival sirve el <b>mismo modelo abierto de 70B</b> a unos 250 tokens por segundo. Mismos pesos, ¿entonces por qué la diferencia? La respuesta está en los chips de abajo."
        ],
        "metrics": [
          {
            "label": "Hoy",
            "value": "≈ 40 tok/s"
          },
          {
            "label": "Pausa por respuesta",
            "value": "≈ 3 s"
          },
          {
            "label": "Meta",
            "value": "< 1 s"
          }
        ],
        "flows": [
          "120 tokens"
        ]
      },
      {
        "title": "Una GPU: miles de trabajadores diminutos",
        "text": [
          "El proveedor A carga los pesos en la memoria de la GPU. Una GPU tiene unos 17,000 núcleos chicos que corren miles de hilos a la vez.",
          "Un <b>kernel CUDA</b> es la función que se lanza sobre ellos: una gran multiplicación de matrices se corta en tiles, y cada bloque de hilos calcula un tile en paralelo."
        ],
        "subs": {
          "cores": "1 matmul → 64 tiles a la vez"
        },
        "metrics": [
          {
            "label": "Núcleos",
            "value": "≈ 17,000"
          },
          {
            "label": "Tiles en paralelo",
            "value": "64"
          }
        ],
        "flows": [
          "70 GB",
          "tiles"
        ]
      },
      {
        "title": "El verdadero cuello de botella: mover pesos",
        "text": [
          "Para escribir un token, la GPU debe leer los 70 GB de pesos desde la memoria. A unos 3.35 TB/s eso toma ≈ 21 ms, así que una llamada nunca puede pasar de ≈ 48 tokens/s.",
          "Los núcleos terminan rápido las cuentas y luego esperan. El límite es el <b>ancho de banda de memoria</b>, no el cómputo."
        ],
        "takeaway": "Para un usuario, la velocidad de tokens la fija qué tan rápido se mueven los pesos, no qué tan rápido multiplican los chips.",
        "subs": {
          "cores": "casi ociosos, esperando datos"
        },
        "metrics": [
          {
            "label": "Por token",
            "value": "≈ 21 ms"
          },
          {
            "label": "Techo",
            "value": "≈ 48 tok/s"
          },
          {
            "label": "Núcleos ocupados",
            "value": "pocos"
          }
        ],
        "flows": [
          "70 GB / token"
        ]
      },
      {
        "title": "Una TPU: los datos laten a través de una grilla",
        "text": [
          "El proveedor B usa TPUs de Google. Su núcleo es un <b>systolic array</b>: una grilla de 128 × 128 multiplicadores. Los pesos quedan en la grilla; las entradas laten a través de ella celda a celda, como un pulso.",
          "Cada peso cargado una vez se reutiliza en muchas solicitudes a la vez. Ideal para batches grandes y bajo costo por token; una sola llamada igual espera a la memoria."
        ],
        "subs": {
          "sys": "pesos reutilizados 64× por carga"
        },
        "metrics": [
          {
            "label": "Costo por token",
            "value": "bajo"
          },
          {
            "label": "Velocidad por llamada",
            "value": "como GPU"
          }
        ],
        "flows": [
          "70 GB",
          "batch de 64"
        ]
      },
      {
        "title": "Una LPU: todos los pesos en el chip",
        "text": [
          "El proveedor C usa LPUs (estilo Groq). Cada chip tiene solo ≈ 230 MB de <b>SRAM</b> interna, así que el modelo de 70 GB se reparte en unos 300 chips. Sin viajes a memoria externa.",
          "Un compilador planea cada ciclo de antemano, así los tokens fluyen como en una línea de ensamblaje: ≈ 250 tokens/s por llamada. El precio: cientos de chips para un modelo."
        ],
        "takeaway": "Una LPU compra velocidad por usuario con muchos chips. Por eso su precio por token es distinto.",
        "subs": {
          "lpu": "≈ 300 chips para 70 GB"
        },
        "metrics": [
          {
            "label": "Por llamada",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Pausa por respuesta",
            "value": "≈ 0.5 s"
          },
          {
            "label": "Chips",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 partes",
          "token"
        ]
      },
      {
        "title": "Lo que el FDE pregunta primero",
        "text": [
          "\"Más rápido\" tiene tres significados. <b>Tiempo al primer token</b> (leer un prompt largo, limitado por cómputo), tokens por segundo para una llamada (limitado por memoria), o más llamadas a la vez (batching).",
          "Para esta línea, gana la velocidad por llamada: un proveedor tipo LPU para las llamadas en vivo, y batches baratos en GPU o TPU para los resúmenes nocturnos de siniestros."
        ],
        "takeaway": "Mismo modelo, distintos chips: pregunta a qué \"rápido\" se refiere el cliente antes de elegir proveedor.",
        "metrics": [
          {
            "label": "Llamadas en vivo",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Trabajo batch",
            "value": "menor costo"
          }
        ],
        "flows": [
          "en vivo",
          "llamadas",
          "batch nocturno",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una startup corre un modelo de 13B en 16 bits (26 GB de pesos) para un solo usuario en una GPU con 2 TB/s de ancho de banda de memoria. ¿Cuántos tokens/s, como mucho, puede esperar más o menos?",
        "options": [
          "Unos 2,000 tokens/s, uno por GB/s",
          "Unos 7 tokens/s",
          "Unos 75 tokens/s",
          "Depende solo de cuántos núcleos tiene la GPU"
        ],
        "why": "Cada token lee todos los pesos una vez: 26 GB ÷ 2 TB/s ≈ 13 ms, así que unos 75 tokens/s como máximo. El techo lo pone el ancho de banda de memoria, no la cantidad de núcleos."
      },
      {
        "q": "Un estudio jurídico quiere resumir 2 millones de contratos archivados durante un fin de semana, al menor costo. Nadie mira la salida en vivo. ¿Qué deberías recomendar primero?",
        "options": [
          "Un proveedor tipo LPU para el máximo de tokens/s por solicitud",
          "Batches grandes en GPUs o TPUs, donde cada carga de pesos sirve a muchos documentos",
          "Un modelo más grande para que cada resumen necesite menos tokens",
          "Correrlo en los laptops de los abogados para evitar costos de nube"
        ],
        "why": "A los jobs batch les importa el throughput total y el precio, no la velocidad por usuario. El batching reutiliza cada carga de pesos en muchas solicitudes, y eso es lo que GPUs y TPUs hacen barato."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Lanzar un modelo nuevo: shadow, canary, LLMOps",
    "summary": "Prueba un modelo más barato con tráfico real sin que ningún cliente lo vea, y luego despliégalo de forma segura.",
    "nodes": {
      "users": {
        "label": "Clientes",
        "sub": "120k chats por semana"
      },
      "router": {
        "label": "Router de tráfico",
        "sub": "decide quién responde"
      },
      "v1": {
        "label": "Modelo v1",
        "sub": "en vivo · 100%",
        "tag": "actual"
      },
      "v2": {
        "label": "Modelo v2",
        "sub": "con fine-tuning, 60% más barato",
        "tag": "candidato"
      },
      "cmp": {
        "label": "Comparar",
        "sub": "juez + reglas"
      },
      "bundle": {
        "label": "Paquete de release",
        "sub": "prompt · modelo · índice · tools"
      }
    },
    "edges": {
      "u-r": "chat",
      "r-v1": "en vivo",
      "r-v2s": "copia shadow",
      "r-v2": "5% en vivo",
      "b-v2": "desplegar"
    },
    "steps": [
      {
        "title": "Hay un modelo más barato listo. ¿Y ahora qué?",
        "text": [
          "El bot de soporte de una telco atiende 120,000 chats por semana con el modelo v1. El equipo tiene un v2 con fine-tuning que es 60% más barato y obtiene el mismo puntaje en el set de evaluación offline.",
          "El set offline tiene 400 preguntas. Los clientes reales preguntan cosas que nadie anotó. Cambiar el switch sería una apuesta, no un release."
        ],
        "metrics": [
          {
            "label": "Costo v1",
            "value": "$9.2k / sem"
          },
          {
            "label": "Eval offline",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "chat",
          "chat"
        ]
      },
      {
        "title": "Shadow: v2 responde, nadie lo ve",
        "text": [
          "En un <b>shadow deployment</b>, el router copia también cada solicitud real a v2. La respuesta de v1 va al cliente como siempre; la respuesta de v2 solo se guarda.",
          "Los clientes nunca ven a v2, y aun así v2 se prueba con el 100% del tráfico real. El único costo es la inferencia extra."
        ],
        "subs": {
          "v2": "shadow · respuestas guardadas"
        },
        "flows": [
          "chat",
          "copia"
        ]
      },
      {
        "title": "Compara los pares, encuentra la brecha",
        "text": [
          "Durante dos semanas, un LLM juez más <b>chequeos de reglas</b> (montos de reembolso, nombres de planes) comparan 240,000 pares de respuestas. v2 es igual o mejor en el 96% de ellos.",
          "Pero en disputas de facturación cita montos de reembolso equivocados el 23% de las veces. El equipo agrega 800 ejemplos de facturación, reentrena y vuelve a hacer shadow. Ningún cliente se vio afectado."
        ],
        "metrics": [
          {
            "label": "Igual o mejor",
            "value": "96%"
          },
          {
            "label": "Disputas de facturación",
            "value": "23% mal"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: 5% de clientes reales",
        "text": [
          "Con la facturación corregida, v2 ahora responde de verdad al 5% de los clientes. El equipo vigila los números que importan: calificación del cliente, escalamientos a humanos, latencia, costo.",
          "El <b>rollback</b> es automático: si los escalamientos suben más de 2 puntos, el router devuelve a todos a v1 en menos de un minuto."
        ],
        "subs": {
          "v2": "canary · 5% en vivo",
          "v1": "en vivo · 95%"
        },
        "metrics": [
          {
            "label": "Escalamientos",
            "value": "11.8% vs 12.1%"
          },
          {
            "label": "Rollback auto",
            "value": "+2 pts"
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Sube gradualmente, mantén el anterior listo",
        "text": [
          "A lo largo de una semana la proporción pasa a 25%, 50%, 100%. v1 sigue desplegado dos semanas más como <b>respaldo</b>, así que un rollback es un ajuste del router, no un nuevo despliegue."
        ],
        "subs": {
          "v2": "en vivo · 100%",
          "v1": "respaldo · 0%"
        },
        "labels": {
          "r-v2": "100% en vivo",
          "r-v1": "respaldo"
        },
        "metrics": [
          {
            "label": "Costo semanal",
            "value": "$9.2k → $3.7k"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps: todo es un release",
        "text": [
          "El MLOps clásico versiona el modelo, sus features y sus datos de entrenamiento. <b>LLMOps</b> agrega más piezas móviles: el prompt, el índice de recuperación, las definiciones de herramientas, los guardrails y las evals basadas en jueces.",
          "Cambiar cualquiera de ellas puede cambiar las respuestas, así que se lanzan juntas como un solo paquete versionado por el mismo camino shadow → canary → aumento gradual. Incluso una edición de una línea en el prompt."
        ],
        "takeaway": "Prueba los modelos nuevos primero en shadow con tráfico real; trata también los prompts y los índices como releases.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Cuál es la propiedad clave de un shadow deployment?",
        "options": [
          "Una pequeña parte de los clientes ve el modelo nuevo",
          "El modelo nuevo recibe una copia del tráfico real, pero sus respuestas nunca se muestran a los clientes",
          "El modelo nuevo corre solo sobre el set de evaluación offline",
          "Ambos modelos responden y el cliente elige uno"
        ],
        "why": "Shadow significa entradas reales con cero exposición a clientes. Mostrarlo a una pequeña parte de los usuarios es un canary, la etapa siguiente."
      },
      {
        "q": "¿Cuál de estas es una preocupación de LLMOps que el MLOps clásico normalmente no tiene?",
        "options": [
          "Versionar los pesos del modelo",
          "Monitorear la latencia",
          "Versionar los prompts y el índice de recuperación como parte de un release",
          "Hacer rollback de un despliegue malo"
        ],
        "why": "Los prompts, los índices de recuperación y las definiciones de herramientas cambian el comportamiento del modelo sin tocar los pesos, así que LLMOps debe versionarlos y probarlos como código."
      }
    ]
  }
});
