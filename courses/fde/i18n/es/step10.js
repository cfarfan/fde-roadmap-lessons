// Español: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode y tiempo al primer token",
    "summary": "Divide una respuesta lenta en sus dos fases y mira qué palanca acelera cada una.",
    "nodes": {
      "rep": {
        "label": "Agente de call center",
        "sub": "espera una sugerencia"
      },
      "app": {
        "label": "Servicio de asistencia",
        "sub": "arma el prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6,000 tokens: reglas + transcripción + docs"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "lee los 6,000 tokens a la vez",
        "tag": "fase 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "keys + values por token"
      },
      "decode": {
        "label": "Decode",
        "sub": "un token por paso",
        "tag": "fase 2"
      },
      "draft": {
        "label": "Modelo borrador",
        "sub": "pequeño, adivina 4 tokens"
      }
    },
    "edges": {
      "r-a": "fin de llamada",
      "p-a": "6k tokens",
      "a-p": "prompt",
      "p-kv": "guardar",
      "p-d": "primer token",
      "kv-d": "leer",
      "d-a": "tokens",
      "a-r": "stream",
      "dr-d": "intentos"
    },
    "steps": [
      {
        "title": "“La sugerencia aparece después de que el cliente cuelga”",
        "text": [
          "El call center de un banco usa un asistente que le sugiere al agente la siguiente respuesta. Cada solicitud lleva un prompt de 6,000 tokens y recibe unos 250 tokens. Tarda 8.4 segundos, así que los agentes lo ignoran.",
          "Para arreglarlo necesitas saber en qué se van los 8.4 segundos. Toda respuesta de un LLM tiene dos fases con costos muy distintos."
        ],
        "takeaway": "Lento no es un solo problema. Encuentra qué fase es lenta.",
        "metrics": [
          {
            "label": "Tiempo total",
            "value": "8.4 s"
          }
        ],
        "flows": [
          "va",
          "6k"
        ]
      },
      {
        "title": "Fase 1, prefill: leer todo el prompt de una vez",
        "text": [
          "En el <b>prefill</b>, el modelo procesa los 6,000 tokens de entrada en paralelo, en una sola pasada grande. La GPU está ocupada haciendo cálculos, así que el prefill está <em>limitado por cómputo</em>.",
          "Termina con el primer token de salida. El tiempo hasta ese momento es el <b>tiempo al primer token (TTFT)</b>, y crece con el largo del prompt."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 s"
          }
        ],
        "flows": [
          "6k"
        ]
      },
      {
        "title": "El prefill también llena la KV cache",
        "text": [
          "Al leer el prompt, cada capa calcula una key y un value para cada token. Se guardan en la <b>KV cache</b> para no tener que calcularlos nunca de nuevo.",
          "Sin la cache, cada token de salida nuevo implicaría volver a leer los 6,000 tokens de entrada."
        ],
        "metrics": [
          {
            "label": "Tamaño de cache",
            "value": "≈ 0.8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Fase 2, decode: un token a la vez",
        "text": [
          "En el <b>decode</b>, el modelo produce un token por paso. Cada paso lee todos los pesos del modelo y la KV cache desde la memoria de la GPU para hacer pocos cálculos, así que el decode está <em>limitado por el ancho de banda de memoria</em>.",
          "A 33 ms por token, 250 tokens toman unos 7.5 segundos. Aquí la mayor parte de la espera es el decode, no el prefill."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 33 ms ≈ 7.5 s"
          }
        ],
        "flows": [
          "1.º",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Arregla cada fase con la palanca correcta",
        "text": [
          "Decode: pide 3 sugerencias cortas en viñetas en lugar de un párrafo (250 → 80 tokens), y haz <b>streaming</b> de los tokens para que el agente empiece a leer en cuanto llegue el primero.",
          "Prefill: los primeros 4,000 tokens (reglas y ejemplos) son idénticos cada vez, así que el <b>prompt caching</b> reutiliza su KV cache y el TTFT baja."
        ],
        "subs": {
          "prompt": "4,000 en cache + 2,000 tokens nuevos"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.35 s"
          },
          {
            "label": "Total",
            "value": "≈ 3 s"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Ir más allá: speculative decoding y separar fases",
        "text": [
          "<b>Speculative decoding</b>: un modelo borrador pequeño adivina los siguientes 4 tokens y el modelo grande verifica los 4 en una sola pasada. Cuando acierta, obtienes varios tokens por el costo de un paso, con la misma salida.",
          "A mayor escala, los equipos corren el prefill y el decode en pools de GPU separados (<b>desagregación</b>) para que los prompts largos no frenen el decode de otros usuarios."
        ],
        "takeaway": "El largo del prompt define el TTFT; el largo de la salida define el tiempo total.",
        "metrics": [
          {
            "label": "Aceleración decode",
            "value": "≈ 2×"
          }
        ],
        "flows": [
          "4 tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El TTFT está bien (0.4 s), pero las respuestas completas tardan 9 segundos. ¿Qué cambio ayuda más?",
        "options": [
          "Poner más del prompt en cache",
          "Pedir salidas más cortas y hacer streaming",
          "Agregar más documentos al prompt",
          "Usar una GPU más grande solo para el prefill"
        ],
        "why": "El tiempo está en el decode, que escala con la cantidad de tokens de salida. Menos tokens, con streaming, arregla tanto la latencia real como la percibida."
      },
      {
        "q": "¿Por qué el decode suele estar limitado por el ancho de banda de memoria y no por el cómputo?",
        "options": [
          "Cada paso hace pocos cálculos pero debe leer todos los pesos y la KV cache desde memoria",
          "El decode corre en la CPU",
          "El prompt se vuelve a leer en cada paso",
          "Los tokens se guardan en disco"
        ],
        "why": "Un token por paso significa muy pocos cálculos por byte leído, así que la velocidad de la memoria marca el ritmo."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Servir a muchos usuarios: memoria de KV cache, paged attention y continuous batching",
    "summary": "Mira por qué la memoria de la GPU, y no el cómputo, limita cuántos usuarios atiende una GPU, y cómo los servidores tipo vLLM suben ese límite.",
    "nodes": {
      "queue": {
        "label": "Cola de solicitudes",
        "sub": "400 empleados, chat + búsqueda"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "decide quién corre"
      },
      "weights": {
        "label": "Pesos del modelo",
        "sub": "8B params × 2 bytes = 16 GB"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 GB libres"
      },
      "batch": {
        "label": "Batch en curso",
        "sub": "solicitudes en decode juntas"
      },
      "out": {
        "label": "Usuarios",
        "sub": "tokens en streaming"
      }
    },
    "edges": {
      "q-s": "en espera",
      "s-b": "admitir",
      "b-kv": "leer / escribir"
    },
    "groups": {
      "gpu": "Una GPU de 80 GB"
    },
    "steps": [
      {
        "title": "Una GPU, 400 usuarios: ¿cuál es el límite?",
        "text": [
          "Un fabricante aloja por su cuenta un modelo abierto de 8B en una GPU de 80 GB para 400 usuarios internos. Los pesos ocupan 16 GB. Los ~60 GB restantes deciden cuántas conversaciones pueden correr a la vez.",
          "Esa memoria libre guarda la KV cache, y se llena mucho más rápido de lo que la mayoría espera."
        ],
        "takeaway": "Después de los pesos, la KV cache decide cuántos usuarios caben.",
        "metrics": [
          {
            "label": "Pesos",
            "value": "16 GB"
          },
          {
            "label": "Libre para KV",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "Cada token en curso cuesta memoria",
        "text": [
          "Para este modelo, cada token guarda unos 128 KB de keys y values (32 capas × 8 heads × 128 dims × 2 × 2 bytes). Una conversación de 4,000 tokens ocupa 0.5 GB mientras corre.",
          "Así que la cantidad de usuarios simultáneos es aproximadamente la memoria libre dividida entre los tokens en curso. Los prompts largos reducen directamente cuántos usuarios caben."
        ],
        "subs": {
          "kv": "128 KB por token"
        },
        "metrics": [
          {
            "label": "Chat de 4k tokens",
            "value": "0.5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "La asignación ingenua desperdicia casi todo",
        "text": [
          "Un servidor simple reserva de entrada un bloque del largo máximo (8,192 tokens = 1 GB) para cada solicitud. Eso da 60 lugares.",
          "Pero la solicitud promedio usa solo 1,500 tokens, así que cerca del 80% de la memoria reservada queda vacía mientras los usuarios nuevos esperan en la cola."
        ],
        "subs": {
          "kv": "60 lugares, ~80% reservado pero vacío",
          "queue": "140 en espera"
        },
        "metrics": [
          {
            "label": "Simultáneos",
            "value": "60"
          },
          {
            "label": "Memoria perdida",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged attention: asignar en páginas pequeñas",
        "text": [
          "<b>Paged attention</b> divide la KV cache en bloques pequeños (16 tokens cada uno) que se entregan a medida que crece la solicitud, como las páginas de memoria virtual de un sistema operativo. Los bloques no necesitan estar contiguos.",
          "El desperdicio baja a unos pocos puntos porcentuales, y los mismos 60 GB ahora caben unas 300 conversaciones promedio."
        ],
        "subs": {
          "kv": "páginas de 16 tokens, ~300 chats",
          "queue": "0 en espera"
        },
        "metrics": [
          {
            "label": "Simultáneos",
            "value": "~300"
          },
          {
            "label": "Memoria perdida",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static batching: todos esperan al más lento",
        "text": [
          "Las GPU son eficientes cuando hacen decode de muchas solicitudes en un mismo batch. Un batch estático de 32 empieza junto y termina junto.",
          "Si una solicitud escribe 900 tokens y la mayoría escribe 40, los lugares terminados quedan ociosos hasta que acaba la larga, y no pueden entrar solicitudes nuevas."
        ],
        "subs": {
          "batch": "29 de 32 ociosos, esperando a 1"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "1,100 tok/s"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching: entrar y salir en cada paso",
        "text": [
          "Con <b>continuous batching</b>, el scheduler revisa después de cada paso de decode: las solicitudes terminadas salen y las que esperan entran de inmediato. El batch se mantiene lleno.",
          "Servidores como vLLM combinan esto con paged attention por defecto. En la misma GPU, el throughput pasó de 1,100 a unos 3,900 tokens por segundo."
        ],
        "takeaway": "Paged attention hace caber más usuarios; continuous batching mantiene la GPU ocupada con ellos.",
        "subs": {
          "batch": "lugares rellenados en cada paso"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "3,900 tok/s"
          },
          {
            "label": "Espera mediana",
            "value": "< 0.3 s"
          }
        ],
        "flows": [
          "req",
          "entra",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Los usuarios reportan colas largas en un modelo self-hosted, pero el cómputo de la GPU está usado solo al 30%. ¿Cuál es el límite más probable?",
        "options": [
          "El modelo es demasiado pequeño",
          "La memoria de la KV cache, desperdiciada al reservar el largo máximo por solicitud",
          "La tarjeta de red",
          "El tokenizer"
        ],
        "why": "Cuando la memoria se reserva por solicitud al largo máximo, la GPU se queda sin espacio para usuarios mucho antes de quedarse sin cómputo."
      },
      {
        "q": "¿Qué cambia el continuous batching?",
        "options": [
          "Hace que cada token se calcule más rápido",
          "Las solicitudes pueden entrar o salir del batch después de cada paso de decode",
          "Comprime los pesos del modelo",
          "Guarda en cache las respuestas a preguntas repetidas"
        ],
        "why": "Los lugares que liberan las solicitudes terminadas se rellenan de inmediato, así que la GPU nunca espera a la solicitud más lenta de un batch fijo."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "¿API o self-hosted? Cuantización y costo por solicitud",
    "summary": "Calcula el costo de una solicitud y luego decide cuándo vale la pena cuantizar y correr tú mismo un modelo abierto.",
    "nodes": {
      "app": {
        "label": "App de siniestros",
        "sub": "2M solicitudes / mes"
      },
      "api": {
        "label": "API hospedada",
        "sub": "$3 in / $15 out por 1M tokens"
      },
      "vllm": {
        "label": "Servidor vLLM",
        "sub": "modelo abierto 70B, tus GPU"
      },
      "weights": {
        "label": "Pesos del modelo",
        "sub": "70B × 16 bits = 140 GB"
      },
      "evals": {
        "label": "Set de evaluación",
        "sub": "línea base 86.0%"
      },
      "laptop": {
        "label": "Ollama en una laptop",
        "sub": "GGUF vía llama.cpp"
      }
    },
    "edges": {
      "a-api": "3,000 in + 300 out",
      "a-v": "misma solicitud",
      "v-w": "carga",
      "w-e": "revisar calidad",
      "a-l": "demos, dev"
    },
    "steps": [
      {
        "title": "Primero ponle precio a una solicitud",
        "text": [
          "La app de siniestros de una aseguradora envía 2 millones de solicitudes al mes, cada una con unos 3,000 tokens de entrada y 300 de salida. A $3 por millón de tokens de entrada y $15 por millón de tokens de salida:",
          "3,000 × $3/1M + 300 × $15/1M = $0.009 + $0.0045 = <b>$0.0135 por solicitud</b>, o unos $27,000 al mes. Ese único número guía todas las decisiones siguientes."
        ],
        "takeaway": "Costo por solicitud × volumen es el número que pedirá el equipo de finanzas del cliente.",
        "metrics": [
          {
            "label": "Por solicitud",
            "value": "$0.0135"
          },
          {
            "label": "Por mes",
            "value": "$27,000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "La palanca más barata: enviar menos tokens",
        "text": [
          "Dos tercios del costo son entrada. Quitar texto de pólizas duplicado reduce el prompt de 3,000 a 1,800 tokens, y el prompt caching cobra con descuento el prefijo fijo de 1,200 tokens.",
          "Antes de hablar de GPU, la factura baja alrededor de 40% sin cambio de calidad en el set de evaluación."
        ],
        "labels": {
          "a-api": "1,800 in (1,200 en cache) + 300 out"
        },
        "metrics": [
          {
            "label": "Por solicitud",
            "value": "≈ $0.008"
          },
          {
            "label": "Por mes",
            "value": "≈ $16,000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Self-hosting: el modelo tiene que caber",
        "text": [
          "Algunos siniestros contienen expedientes médicos que deben quedarse en el data center de la aseguradora, así que consideras correr un modelo abierto de 70B en vLLM.",
          "A 16 bits por peso, 70B parámetros necesitan 140 GB solo para cargar, antes de cualquier KV cache. Eso son dos GPU de 80 GB por cada copia del modelo."
        ],
        "flows": [
          "req",
          "carga"
        ],
        "callout": "140 GB > una GPU de 80 GB"
      },
      {
        "title": "Cuantización: menos bits por peso",
        "text": [
          "La <b>cuantización</b> guarda cada peso en 4 bits en lugar de 16, con un factor de escala por cada grupo pequeño de pesos. El modelo se reduce a unos 38 GB y cabe en una GPU con espacio para la KV cache. El decode también se acelera, porque se leen menos bytes por token.",
          "No es gratis: vuelve a correr el set de evaluación. Aquí el puntaje baja de 86.0% a 84.9%, lo cual el cliente acepta para esta carga de trabajo."
        ],
        "subs": {
          "weights": "4 bits: ≈ 38 GB",
          "evals": "86.0% → 84.9%"
        },
        "metrics": [
          {
            "label": "Tamaño",
            "value": "140 → 38 GB"
          },
          {
            "label": "Calidad",
            "value": "−1.1 pts"
          }
        ],
        "flows": [
          "corre"
        ]
      },
      {
        "title": "Compara el costo mensual completo",
        "text": [
          "Dos GPU (un modelo cada una, por redundancia y picos) a unos $2.50 la hora son aproximadamente $3,600 al mes, más parte del tiempo de un ingeniero para operarlas.",
          "Con este volumen constante, el self-hosting gana y mantiene los datos en sitio. Con 50,000 solicitudes al mes, la API costaría unos $400 y las GPU estarían casi siempre ociosas. Deciden el volumen y las reglas de datos, no el gusto."
        ],
        "subs": {
          "vllm": "2 GPU, ≈ $3,600 / mes"
        },
        "metrics": [
          {
            "label": "API (recortada)",
            "value": "≈ $16,000/mes"
          },
          {
            "label": "Self-host",
            "value": "≈ $3,600/mes + ops"
          }
        ]
      },
      {
        "title": "Elige el motor según el trabajo",
        "text": [
          "Para muchos usuarios simultáneos, usa un motor de serving hecho para throughput: vLLM, SGLang o TensorRT-LLM, con paged attention y continuous batching.",
          "Para un demo en una laptop en una reunión con el cliente sin internet, Ollama corre un archivo GGUF cuantizado mediante llama.cpp en una CPU o una GPU pequeña. Ideal para una persona, no para 2 millones de solicitudes."
        ],
        "takeaway": "Primero recorta tokens; haz self-hosting cuando el volumen o las reglas de datos lo justifiquen; siempre vuelve a verificar la calidad.",
        "flows": [
          "prod",
          "demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una solicitud tiene 2,000 tokens de entrada y 500 de salida, a $3 y $15 por millón. ¿Cuánto cuesta?",
        "options": [
          "$0.0060",
          "$0.0135",
          "$0.0315",
          "$0.0075"
        ],
        "why": "2,000 × $3/1M = $0.006 y 500 × $15/1M = $0.0075, así que $0.0135. Los tokens de salida suelen ser la parte más cara."
      },
      {
        "q": "Cuantizas un modelo de 16 bits a 4 bits. ¿Qué debes hacer antes de lanzarlo?",
        "options": [
          "Nada, la calidad es idéntica",
          "Volver a correr el set de evaluación y confirmar que la caída de calidad es aceptable",
          "Reentrenarlo desde cero",
          "Duplicar la ventana de contexto"
        ],
        "why": "La cuantización suele costar un poco de calidad, a veces más en tareas específicas. Solo tu set de evaluación te dice si es aceptable."
      }
    ]
  }
});
