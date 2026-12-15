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
          "A 30 ms por token, 250 tokens toman unos 7.5 segundos. Aquí la mayor parte de la espera es el decode, no el prefill."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7.5 s"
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
          "El decode usa matemática de baja precisión, que la GPU corre más lento que el prefill",
          "El prompt se vuelve a leer en cada paso",
          "La KV cache vive en la memoria de la CPU y se copia a la GPU en cada paso"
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
          "Para este modelo, cada token guarda unos 128 KB de keys y values (32 capas × 8 KV heads × 128 dims × 2 × 2 bytes). Una conversación de 4,000 tokens ocupa 0.5 GB mientras corre.",
          "Así que la cantidad de usuarios simultáneos es aproximadamente la memoria libre dividida entre los <b>tokens en curso</b>. Los prompts largos reducen directamente cuántos usuarios caben."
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
          "Un servidor simple reserva de entrada un bloque del <b>largo máximo</b> (8,192 tokens = 1 GB) para cada solicitud. Eso da 60 lugares.",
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
          "Las GPU son eficientes cuando hacen decode de muchas solicitudes en un mismo batch. Un <b>batch estático</b> de 32 empieza junto y termina junto.",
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
          "Los pesos del modelo, que ocupan casi todos los 80 GB",
          "La memoria de la KV cache, desperdiciada al reservar el largo máximo por solicitud",
          "El ancho de banda de red entre los usuarios y el servidor de GPU",
          "El tokenizer, que corre en la CPU antes de cada solicitud"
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
  "inference-optimization-tricks": {
    "title": "Cuatro palancas para una inferencia más rápida y barata",
    "summary": "El modelo self-hosted de una agencia de viajes es lento y caro; tira de cuatro palancas, una a la vez, y mira qué aguja mueve cada una.",
    "nodes": {
      "app": {
        "label": "App de soporte",
        "sub": "8k entran, 300 salen"
      },
      "model": {
        "label": "Modelo 70B",
        "sub": "16 bits en 2 GPUs"
      },
      "lat": {
        "label": "Latencia",
        "sub": "TTFT 1.5 s, total 10.5 s"
      },
      "cost": {
        "label": "Costo",
        "sub": "2 GPUs ≈ $3,600/mes"
      },
      "quant": {
        "label": "Cuantización",
        "sub": "16 → 4 bits",
        "tag": "palanca 1"
      },
      "spec": {
        "label": "Modelo borrador",
        "sub": "speculative decoding",
        "tag": "palanca 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "tiles en memoria del chip",
        "tag": "palanca 3"
      },
      "prefix": {
        "label": "Caché de prefijo",
        "sub": "prompt de 3,000 reutilizado",
        "tag": "palanca 4"
      }
    },
    "edges": {
      "a-m": "solicitud",
      "m-l": "velocidad",
      "m-c": "factura",
      "q-m": "pesos 4 bits",
      "s-m": "adivina",
      "f-m": "atención en tiles",
      "p-m": "KV reutilizado"
    },
    "steps": [
      {
        "title": "\"Muy lento, y muy caro\"",
        "text": [
          "Una agencia de viajes corre un modelo abierto de 70B en dos GPUs propias. Cada solicitud envía un prompt de 8,000 tokens y recibe una respuesta de 300 tokens. Los agentes esperan 10.5 segundos; finanzas ve $3,600 al mes.",
          "Tienes cuatro <b>palancas</b>, y cada una mueve una aguja distinta. Primero pregunta qué número duele."
        ],
        "takeaway": "Nombra el número que duele: primer token, tiempo total o costo.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 s"
          },
          {
            "label": "Total",
            "value": "10.5 s"
          },
          {
            "label": "Costo",
            "value": "$3,600/mes"
          }
        ],
        "flows": [
          "req",
          "10.5 s",
          "$"
        ]
      },
      {
        "title": "Palanca 1: la cuantización achica la factura",
        "text": [
          "Viste la <b>cuantización</b> en el paso 0: los pesos de 16 bits pasan a 4 bits, así 140 GB bajan a unos 40 GB y una sola GPU aloja el modelo. La factura baja a la mitad.",
          "El decode también se acelera (30 → 20 ms por token), porque cada token lee menos bytes. Vuelve a correr las evals: la calidad baja un poco."
        ],
        "subs": {
          "model": "4 bits en 1 GPU",
          "cost": "1 GPU ≈ $1,800/mes",
          "lat": "TTFT 1.5 s, total 7.5 s"
        },
        "metrics": [
          {
            "label": "Pesos",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Total",
            "value": "7.5 s"
          },
          {
            "label": "Costo",
            "value": "$1,800/mes"
          }
        ],
        "flows": [
          "4 bits",
          "$"
        ]
      },
      {
        "title": "Palanca 2: un modelo chico adivina, el grande revisa",
        "text": [
          "En el <b>speculative decoding</b>, un modelo borrador chico adivina los siguientes 4 tokens. El modelo de 70B revisa los 4 en una sola pasada y conserva el prefijo correcto, corrigiendo él mismo el primer error.",
          "Aquí aciertan unas 3 de 4 adivinanzas, así que el decode corre ≈ 2× más rápido. El texto es idéntico al que escribiría el modelo grande solo."
        ],
        "subs": {
          "lat": "TTFT 1.5 s, total 4.5 s"
        },
        "metrics": [
          {
            "label": "Por token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Total",
            "value": "4.5 s"
          }
        ],
        "flows": [
          "4 intentos",
          "quedan 3 + 1"
        ],
        "callout": "\"tu vuelo a Lisboa\" ✓✓✓ ✗ → quedan 3, se corrige 1"
      },
      {
        "title": "Palanca 3: FlashAttention mantiene la atención en el chip",
        "text": [
          "La atención compara cada token del prompt con todos los demás: 8,000 tokens significan 64 millones de scores por head. El código simple los escribe todos en la memoria de la GPU y los vuelve a leer.",
          "<b>FlashAttention</b> los calcula en tiles chicos dentro de la memoria rápida del chip y nunca guarda la tabla completa. La misma matemática, mucho menos tráfico de memoria, así que el prefill se acelera."
        ],
        "subs": {
          "lat": "TTFT 1.0 s, total 4.0 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 → 1.0 s"
          },
          {
            "label": "Total",
            "value": "4.0 s"
          }
        ],
        "flows": [
          "tile",
          "1.0 s"
        ]
      },
      {
        "title": "Palanca 4: nunca vuelvas a leer el prompt compartido",
        "text": [
          "Los primeros 3,000 tokens de cada prompt son las mismas políticas de reserva. Con <b>prefix caching</b>, el servidor guarda su KV cache después de la primera solicitud, y las siguientes solo procesan los 5,000 tokens nuevos.",
          "En tu propio servidor, una sola copia en caché atiende a todos los agentes, todo el día."
        ],
        "takeaway": "¿El mismo prefijo en cada solicitud? Guárdalo en caché una vez.",
        "subs": {
          "lat": "TTFT 0.6 s, total 3.6 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.6 s"
          },
          {
            "label": "Total",
            "value": "3.6 s"
          }
        ],
        "flows": [
          "req",
          "KV 3k"
        ]
      },
      {
        "title": "Qué palanca para qué queja",
        "text": [
          "\"La factura es muy alta\" o \"no cabe\": cuantización. \"Las respuestas se escriben lento\": speculative decoding. \"Los documentos largos van lento\": FlashAttention. \"La primera palabra tarda una eternidad\" con un prompt compartido: prefix caching.",
          "Motores como vLLM ofrecen las cuatro. Tu trabajo: <b>mide primero</b>, y luego tira de la palanca correcta."
        ],
        "takeaway": "Mide TTFT, tiempo total y costo, y luego tira de la palanca que mueve el número que duele.",
        "metrics": [
          {
            "label": "Total",
            "value": "10.5 → 3.6 s"
          },
          {
            "label": "TTFT",
            "value": "1.5 → 0.6 s"
          },
          {
            "label": "Costo",
            "value": "$3,600 → $1,800/mes"
          }
        ],
        "flows": [
          "4 bits",
          "4 intentos",
          "tile",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El modelo self-hosted de un estudio jurídico muestra la primera palabra en 0.3 s, pero los resúmenes de contratos de 600 tokens tardan 15 s en terminar. El presupuesto de GPU está bien. ¿Qué palanca primero?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "Batches más grandes en la GPU"
        ],
        "why": "El tiempo está en el decode, un token por pasada. El speculative decoding saca varios tokens por pasada del modelo grande, con la misma salida."
      },
      {
        "q": "Los 50 bots internos de un banco empiezan con el mismo prompt de cumplimiento de 5,000 tokens, y el primer token tarda 2 s. ¿Qué ayuda más?",
        "options": [
          "Prefix caching",
          "Cuantizar a 4 bits",
          "Speculative decoding",
          "Pedir respuestas más cortas"
        ],
        "why": "Un primer token lento más un prefijo largo idéntico significan trabajo de prefill repetido. Guardar en caché el KV del prefijo lo evita en cada solicitud."
      }
    ]
  },
  "inference-engines": {
    "title": "Elige el motor de inferencia según dónde corre",
    "summary": "Una empresa eléctrica sirve un mismo modelo 8B de tres formas: llama.cpp en un laptop sin conexión, SGLang para agentes que comparten un prompt, TensorRT-LLM para el tráfico de noches de tormenta.",
    "nodes": {
      "rule": {
        "label": "Pregunta primero",
        "sub": "¿Hardware? ¿Tráfico? ¿Equipo?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "fine-tuned · 16 GB en 16 bits"
      },
      "build": {
        "label": "Build del motor",
        "sub": "fusiona kernels, FP8",
        "tag": "compilación"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "GGUF 4 bits · 4.9 GB",
        "tag": "motor"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "caché de prefijos RadixAttention",
        "tag": "motor"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "hecho para H100 · FP8",
        "tag": "motor"
      },
      "tech": {
        "label": "Técnico de campo",
        "sub": "laptop, sin internet",
        "tag": "offline"
      },
      "agents": {
        "label": "Plataforma de agentes",
        "sub": "40 agentes, mismo prompt de 3k",
        "tag": "interno"
      },
      "pub": {
        "label": "Chat de cortes",
        "sub": "picos de tormenta: 2,000",
        "tag": "público"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "muchos agentes",
      "d-pub": "picos",
      "m-l": "GGUF, 4.9 GB",
      "m-s": "pesos",
      "b-t": "motor"
    },
    "steps": [
      {
        "title": "Un modelo, tres lugares donde correrlo",
        "text": [
          "Una empresa eléctrica hizo fine-tuning de un modelo 8B con sus manuales de reparación. Lo quiere en tres lugares: los laptops de los técnicos en subestaciones sin señal, 40 agentes internos y un chat público de cortes que se dispara durante las tormentas.",
          "El <b>motor de inferencia</b> es el software que carga los pesos y sirve los tokens. Ningún motor sirve para los tres."
        ],
        "takeaway": "Mismos pesos, distintos motores: elige según dónde corre.",
        "metrics": [
          {
            "label": "Modelo",
            "value": "8B · 16 GB"
          },
          {
            "label": "Despliegues",
            "value": "3"
          }
        ],
        "flows": [
          "?",
          "?",
          "?"
        ]
      },
      {
        "title": "Laptop sin internet: llama.cpp",
        "text": [
          "En la subestación no hay nube. llama.cpp corre en la CPU del laptop o en Apple silicon a partir de un archivo <b>GGUF</b>: los pesos cuantizados a 4 bits, de 16 GB a unos 4.9 GB.",
          "Un técnico obtiene unos 25 tokens por segundo, totalmente offline. Perfecto para un usuario, no está hecho para cientos."
        ],
        "subs": {
          "tech": "≈ 25 tok/s · 1 usuario"
        },
        "metrics": [
          {
            "label": "Velocidad",
            "value": "≈ 25 tok/s"
          },
          {
            "label": "Usuarios",
            "value": "1"
          },
          {
            "label": "Red",
            "value": "no hace falta"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "\"Aquí no hay señal, y aun así responde.\""
      },
      {
        "title": "40 agentes, un prompt compartido: SGLang",
        "text": [
          "Cada llamada de un agente empieza con los mismos 3,000 tokens de reglas y esquemas de tools, más unos 200 nuevos. <b>RadixAttention</b> de SGLang guarda los prefijos en un árbol de KV cache, así cada llamada reutiliza los 3,000 compartidos y solo hace prefill de sus 200.",
          "Su decodificación restringida rápida además mantiene válido el JSON de los agentes."
        ],
        "takeaway": "¿Muchas llamadas con un prefijo compartido? Usa un motor que lo reutilice.",
        "subs": {
          "agents": "≈ 4,000 tok/s · 40 agentes"
        },
        "metrics": [
          {
            "label": "Prefill por llamada",
            "value": "3,200 → 200 tok"
          },
          {
            "label": "Throughput",
            "value": "≈ 4,000 tok/s"
          }
        ],
        "flows": [
          "req",
          "JSON"
        ],
        "callout": "3,000 de 3,200 tokens ya en caché"
      },
      {
        "title": "Noche de tormenta: compila con TensorRT-LLM",
        "text": [
          "Cuando llega una tormenta, el chat público salta a 2,000 usuarios en una flota fija de 4 GPUs H100. TensorRT-LLM, el compilador de NVIDIA, hace un <b>build del motor</b> para esa GPU exacta.",
          "Fusiona muchas operaciones chicas de GPU en menos kernels y guarda los pesos en FP8, reduciéndolos a la mitad, unos 8 GB."
        ],
        "metrics": [
          {
            "label": "GPUs",
            "value": "4 × H100"
          },
          {
            "label": "Pesos",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "pesos",
          "motor H100"
        ]
      },
      {
        "title": "Máximo throughput, más trabajo de ops",
        "text": [
          "El motor compilado envía unos 24,000 tokens por segundo a 2,000 usuarios, cerca de un 30% más que una configuración por defecto en las mismas tarjetas.",
          "El precio: un nuevo fine-tune, un nuevo tipo de GPU o una actualización del motor implican un <b>rebuild</b> y volver a probar. Dile al cliente que necesita un equipo cómodo con las herramientas de NVIDIA."
        ],
        "subs": {
          "pub": "≈ 24,000 tok/s · 2,000 usuarios"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "≈ 24,000 tok/s"
          },
          {
            "label": "Esfuerzo de ops",
            "value": "alto"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Pesos nuevos o GPU nueva = rebuild"
      },
      {
        "title": "Elige por hardware, tráfico y equipo",
        "text": [
          "El mismo modelo 8B, tres motores. Antes de nombrar uno, pregúntale al cliente por el <b>hardware, el tráfico y el equipo</b>: en qué corre, cuántos usuarios y cuánto prompt compartido hay, y quién lo va a operar.",
          "Si nada apunta a algo especial, vLLM es la opción común por defecto. Luego haz benchmarks con sus propios prompts."
        ],
        "takeaway": "Elige el motor según el hardware, el tráfico y el equipo que lo va a operar.",
        "metrics": [
          {
            "label": "Laptop",
            "value": "25 tok/s · 1"
          },
          {
            "label": "Agentes",
            "value": "4k tok/s · 40"
          },
          {
            "label": "Público",
            "value": "24k tok/s · 2,000"
          }
        ],
        "flows": [
          "25",
          "4k",
          "24k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una minera quiere su modelo 8B en laptops resistentes en lo profundo de una mina sin red, un inspector por laptop. ¿Qué motor encaja?",
        "options": [
          "TensorRT-LLM en una flota de H100",
          "SGLang, para reutilizar prefijos",
          "llama.cpp con un archivo GGUF de 4 bits",
          "Cualquier motor, mientras haga streaming"
        ],
        "why": "Offline, un usuario, hardware modesto: llama.cpp corre localmente un modelo GGUF cuantizado en una CPU o en Apple silicon. Los motores de servidor suponen una máquina con GPU y muchos usuarios."
      },
      {
        "q": "Un estudio jurídico corre 200 agentes de revisión que empiezan con las mismas instrucciones de 5,000 tokens, en GPUs arrendadas cuyo tipo cambia cada pocos meses. ¿Mejor primera opción?",
        "options": [
          "SGLang, para reutilizar el prefijo compartido de 5,000 tokens",
          "TensorRT-LLM, para el máximo throughput",
          "llama.cpp en el laptop de cada abogado"
        ],
        "why": "El prefijo compartido es la gran ganancia, y SGLang lo reutiliza sin un build por GPU. Cambiar seguido de tipo de GPU obligaría a hacer rebuilds frecuentes de TensorRT-LLM."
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
          "Dos tercios del costo son entrada. <b>Quitar texto de pólizas duplicado</b> reduce el prompt de 3,000 a 1,800 tokens, y el prompt caching cobra con descuento el prefijo fijo de 1,200 tokens.",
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
          "La <b>cuantización</b> guarda cada peso en 4 bits en lugar de 16, con un factor de escala por cada grupo pequeño de pesos. El modelo se reduce a unos 40 GB, cabe en una GPU con espacio para la KV cache y el decode se acelera.",
          "Vuelve a correr el set de evaluación: el puntaje baja de 86.0% a 84.9%, y el cliente lo acepta."
        ],
        "subs": {
          "weights": "4 bits: ≈ 40 GB",
          "evals": "86.0% → 84.9%"
        },
        "metrics": [
          {
            "label": "Tamaño",
            "value": "140 → 40 GB"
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
          "Con este volumen constante, el self-hosting gana y mantiene los datos en sitio. Con 50,000 solicitudes al mes, la API costaría unos $400 y las GPU estarían casi siempre ociosas. <b>Deciden el volumen y las reglas de datos</b>, no el gusto."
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
          "Para muchos usuarios simultáneos, usa uno de los motores de throughput de la lección anterior, como vLLM.",
          "Para un demo en una laptop en una reunión con el cliente sin internet, <b>Ollama</b> corre un archivo GGUF cuantizado mediante llama.cpp en una CPU o una GPU pequeña. Ideal para una persona, no para 2 millones de solicitudes."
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
        "q": "Una solicitud tiene 1,000 tokens de entrada y 600 de salida, a $3 y $15 por millón. ¿Cuánto cuesta?",
        "options": [
          "$0.0030",
          "$0.0120",
          "$0.0168",
          "$0.0090"
        ],
        "why": "1,000 × $3/1M = $0.003 y 600 × $15/1M = $0.009, así que $0.012. Los tokens de salida suelen ser la parte más cara."
      },
      {
        "q": "Cuantizas un modelo de 16 bits a 4 bits. ¿Qué debes hacer antes de lanzarlo?",
        "options": [
          "Nada, porque 4 bits mantiene la calidad dentro del ruido",
          "Volver a correr el set de evaluación y confirmar que la caída de calidad es aceptable",
          "Hacerle fine-tuning en 4 bits para recuperar la calidad perdida",
          "Verificar que cabe en una GPU, porque el tamaño es el único riesgo"
        ],
        "why": "La cuantización suele costar un poco de calidad, a veces más en tareas específicas. Solo tu set de evaluación te dice si es aceptable."
      }
    ]
  }
});
