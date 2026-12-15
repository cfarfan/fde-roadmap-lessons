// Español: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "De dónde sale un LLM",
    "summary": "De un montón de texto de la web a un asistente de chat: pretraining, ajuste, el transformer por dentro, y por qué no conoce los datos de tu cliente.",
    "nodes": {
      "corpus": {
        "label": "Texto web",
        "sub": "libros, sitios, código"
      },
      "pre": {
        "label": "Pretraining",
        "sub": "adivinar el sig. token"
      },
      "base": {
        "label": "Modelo base",
        "sub": "continúa cualquier texto"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "ejemplos + notas humanas"
      },
      "pax": {
        "label": "Pasajero",
        "sub": "\"¿Mi vuelo a Denver bien?\""
      },
      "chat": {
        "label": "Bot de soporte",
        "sub": "un LLM que redacta",
        "tag": "asistente de chat"
      },
      "priv": {
        "label": "Datos aerolínea",
        "sub": "reservas, tarifas",
        "tag": "privado"
      },
      "tok": {
        "label": "Tokens",
        "sub": "Tu vuelo a Denver"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "token → números"
      },
      "net": {
        "label": "Red",
        "sub": "atención + feed-forward ×~100"
      },
      "odds": {
        "label": "Prob. sig. token",
        "sub": "\"ha\" 71% · \"está\" 12% · …"
      }
    },
    "edges": {
      "t-c": "modelo de chat",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "Dentro del modelo"
    },
    "steps": [
      {
        "title": "Escribe; no solo etiqueta",
        "text": [
          "Una aerolínea quiere un bot de soporte. Su sistema anterior era un clasificador: leía un mensaje y devolvía una etiqueta, \"DELAY\". La <b>IA generativa</b>, en cambio, produce algo nuevo: una respuesta completa, palabra por palabra.",
          "El cliente te pregunta de dónde sale esa capacidad y qué sabe realmente el modelo. Construyamos uno."
        ],
        "takeaway": "Los modelos generativos crean texto nuevo, no solo eligen una categoría.",
        "metrics": [
          {
            "label": "Clasificador",
            "value": "devuelve \"DELAY\""
          },
          {
            "label": "Generativo",
            "value": "redacta la respuesta"
          }
        ],
        "flows": [
          "pregunta",
          "respuesta"
        ],
        "callout": "\"Tu vuelo a Denver se retrasó 2 h. ¿Quieres un asiento más tarde?\""
      },
      {
        "title": "Pretraining: adivinar el siguiente token, billones de veces",
        "text": [
          "Empieza con un montón enorme de texto público. El <b>pretraining</b> esconde el siguiente token y le pide al modelo adivinarlo: \"Tu vuelo a Denver ha sido ___\". Cada error ajusta un poco miles de millones de números (los pesos).",
          "El error, llamado loss, baja de 10.8 a 1.9. Hacen falta unas 16,000 GPUs trabajando durante 8 semanas."
        ],
        "subs": {
          "corpus": "15T tokens",
          "pre": "loss 10.8 → 1.9"
        },
        "metrics": [
          {
            "label": "Texto",
            "value": "15T tokens"
          },
          {
            "label": "Cómputo",
            "value": "16k GPUs · 8 semanas"
          },
          {
            "label": "Loss",
            "value": "10.8 → 1.9"
          }
        ],
        "flows": [
          "¿sigue?"
        ]
      },
      {
        "title": "El resultado: un modelo base que continúa texto",
        "text": [
          "Sale un <b>modelo base</b>. Absorbió gramática y datos generales: el aeropuerto de Denver es DEN, los retrasos activan reprogramaciones.",
          "Pero solo continúa texto. Pregúntale \"¿Mi vuelo está retrasado?\" y quizá escriba tres preguntas más, como si completara una página de preguntas frecuentes. Conocimiento, sí; asistente útil, todavía no."
        ],
        "flows": [
          "pesos"
        ],
        "callout": "P: ¿Mi vuelo está retrasado? P: ¿Puedo llevar un perro? P: …"
      },
      {
        "title": "El ajuste lo convierte en asistente",
        "text": [
          "El <b>instruction tuning</b> entrena el modelo base con unos 100,000 chats de ejemplo: una petición y luego una buena respuesta. Después, personas califican pares de respuestas y el modelo aprende a preferir la mejor (RLHF).",
          "Es mucho más barato que el pretraining: días, no meses. Cambia cómo se comporta el modelo, no lo que sabe."
        ],
        "takeaway": "El pretraining da conocimiento; el ajuste da modales.",
        "metrics": [
          {
            "label": "Ejemplos de ajuste",
            "value": "≈ 100k chats"
          },
          {
            "label": "Tiempo",
            "value": "días"
          }
        ],
        "flows": [
          "base",
          "asistente"
        ]
      },
      {
        "title": "Antes de 2017: leer una palabra a la vez",
        "text": [
          "Los modelos de lenguaje anteriores eran <b>RNNs</b> (y LSTMs). Leían una oración palabra por palabra, comprimiendo todo lo leído en una pequeña memoria antes de tomar la siguiente palabra.",
          "Eso es lento, porque el paso 4 debe esperar al paso 3, y las primeras palabras se desvanecen al final de un párrafo largo."
        ],
        "subs": {
          "net": "RNN: una palabra y luego otra"
        },
        "metrics": [
          {
            "label": "Pasos para leer 4 palabras",
            "value": "4, en orden"
          }
        ],
        "flows": [
          "Tu",
          "vuelo",
          "a",
          "Denver"
        ]
      },
      {
        "title": "El transformer lee todo a la vez",
        "text": [
          "Un <b>transformer</b> toma todos los tokens juntos. Cada uno se vuelve un embedding y luego pasa por una pila de bloques: la atención deja que cada token mire a todos los demás, y una capa feed-forward refina cada uno. Al final salen las probabilidades del siguiente token.",
          "Los modelos estilo GPT conservan solo esta pila que predice el siguiente token y la hacen enorme: 12 bloques en 2018, unos 100 en los modelos grandes de hoy."
        ],
        "takeaway": "Leer en paralelo es lo que hizo posible entrenar con billones de tokens.",
        "subs": {
          "net": "atención + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "Pasos para leer 4 palabras",
            "value": "1, juntas"
          },
          {
            "label": "Bloques",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 a la vez",
          "en paralelo",
          "ha"
        ]
      },
      {
        "title": "Congelado en su fecha de corte, ciego a tus datos",
        "text": [
          "El pasajero pregunta por el cargo por cambiar de vuelo. El modelo solo aprendió texto público hasta su <b>fecha de corte</b>, hace meses. Las reservas y tarifas de la aerolínea nunca estuvieron ahí, así que adivina \"$75\".",
          "Reentrenarlo para eso tomaría semanas. En cambio, tu app pone los datos de la aerolínea en el prompt al momento de la pregunta."
        ],
        "takeaway": "Un LLM conoce el mundo público hasta una fecha; los datos privados y recientes van en el prompt.",
        "subs": {
          "pax": "\"¿Cargo por cambiar vuelo?\"",
          "chat": "conoce la web hasta su corte",
          "corpus": "público, hasta el corte"
        },
        "metrics": [
          {
            "label": "Fecha de corte",
            "value": "hace 9 meses"
          },
          {
            "label": "Páginas de la aerolínea",
            "value": "0"
          }
        ],
        "flows": [
          "¿cargo?",
          "tarifas",
          "gratis en 24 h"
        ],
        "callout": "Sin datos: \"$75\" (adivina). Con datos: \"Gratis dentro de 24 h.\""
      }
    ],
    "quiz": [
      {
        "q": "El nuevo chatbot de un hospital responde bien preguntas médicas generales, pero se equivoca con el horario de visitas del propio hospital. ¿Por qué?",
        "options": [
          "Su temperature es demasiado baja",
          "El horario de visitas nunca estuvo en sus datos de entrenamiento, así que adivina",
          "Necesita más instruction tuning con respuestas amables",
          "El transformer olvidó la mitad del texto"
        ],
        "why": "El pretraining cubre texto público hasta una fecha de corte. Los datos privados del cliente deben darse al momento de la pregunta, por ejemplo con retrieval."
      },
      {
        "q": "Le envías \"Enumera tres causas de retrasos de vuelos\" a un modelo base (sin ajuste) y te devuelve \"Enumera cuatro causas de retrasos de trenes. Enumera…\". ¿Qué lo explica?",
        "options": [
          "El prompt era demasiado corto para tokenizarlo",
          "El modelo está roto y hay que reentrenarlo",
          "Un modelo base continúa texto; el instruction tuning es lo que hace que siga peticiones"
        ],
        "why": "El pretraining solo enseña \"continúa el texto\". Seguir instrucciones viene del ajuste con conversaciones de ejemplo y calificaciones humanas."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Cómo el texto se vuelve tokens: Byte Pair Encoding",
    "summary": "Mira a un tokenizador aprender \"delayed\" una fusión a la vez, y luego por qué los nombres, el código y otros idiomas cuestan más tokens.",
    "nodes": {
      "corpus": {
        "label": "Texto de entrenamiento",
        "sub": "miles de millones de palabras, en bytes"
      },
      "counter": {
        "label": "Contador de pares",
        "sub": "esperando texto"
      },
      "merge": {
        "label": "Paso de fusión",
        "sub": "aún sin fusiones"
      },
      "vocab": {
        "label": "Vocabulario",
        "sub": "256 tokens, uno por byte"
      },
      "word": {
        "label": "\"delayed\"",
        "sub": "d · e · l · a · y · e · d = 7 tokens",
        "tag": "una palabra"
      },
      "msg": {
        "label": "Texto de entrada",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "ejemplo"
      },
      "tok": {
        "label": "Tokenizador",
        "sub": "repite las 100k fusiones"
      },
      "bill": {
        "label": "Conteo de tokens",
        "sub": "10 tokens"
      }
    },
    "edges": {
      "c-w": "una palabra",
      "c-k": "contar",
      "k-m": "par top",
      "m-v": "token nuevo",
      "m-w": "aplicar",
      "m-c": "reescribir",
      "m-t": "texto",
      "t-b": "IDs de token"
    },
    "steps": [
      {
        "title": "Empezar con 256 piezas diminutas",
        "text": [
          "Tu bot de soporte de aerolínea escribirá \"delayed\" (retrasado) miles de veces al día. Antes de entrenar cualquier modelo, alguien construye su tokenizador a partir de un montón enorme de texto.",
          "Parte de los <b>bytes</b>: 256 valores posibles que pueden escribir cualquier carácter en cualquier idioma. En este punto \"delayed\" son 7 tokens, uno por letra."
        ],
        "metrics": [
          {
            "label": "Vocabulario",
            "value": "256"
          },
          {
            "label": "\"delayed\"",
            "value": "7 tokens"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Contar cada par de vecinos",
        "text": [
          "El algoritmo se llama <b>Byte Pair Encoding</b> (BPE). Recorre todo el texto y cuenta cada par de tokens que aparecen lado a lado.",
          "\"t\" seguida de \"h\" aparece 52 millones de veces, \"e\" + \"d\" 31 millones, \"a\" + \"y\" 9 millones. Los pares frecuentes son los que merecen un token propio."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "Par top",
            "value": "t + h"
          },
          {
            "label": "Visto",
            "value": "52M veces"
          }
        ],
        "flows": [
          "pares"
        ]
      },
      {
        "title": "Fusionar al ganador en un token nuevo",
        "text": [
          "El par top se vuelve un token nuevo: la <b>fusión</b> #1 es \"t\" + \"h\" → \"th\", el token número 256. Unas fusiones después, también gana \"e\" + \"d\" → \"ed\".",
          "Cada fusión se anota como una regla y se agrega al vocabulario. Aplícalas a \"delayed\" y baja de 7 tokens a 6."
        ],
        "takeaway": "Un token es solo un par fusionado de tokens más pequeños.",
        "subs": {
          "merge": "regla #12: e + d → ed",
          "vocab": "268 tokens",
          "word": "d · e · l · a · y · ed = 6 tokens"
        },
        "metrics": [
          {
            "label": "Vocabulario",
            "value": "268"
          },
          {
            "label": "\"delayed\"",
            "value": "6 tokens"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Repetir hasta llenar el vocabulario",
        "text": [
          "Reescribe el texto con el token nuevo, cuenta pares otra vez, fusiona otra vez. \"a\" + \"y\" → \"ay\", luego \"del\", luego \"ayed\", y al final \"delayed\" se vuelve un solo token.",
          "El loop para en un <b>tamaño de vocabulario</b> elegido, aquí 100,000; los modelos actuales usan entre 100,000 y 250,000. Las palabras comunes quedan enteras; las raras quedan en pedazos."
        ],
        "takeaway": "BPE = contar pares, fusionar el más frecuente, repetir hasta llenar el vocabulario.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "regla #4,812: del + ayed → delayed",
          "vocab": "100,000 tokens: lleno",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Fusiones",
            "value": "99,744"
          },
          {
            "label": "Vocabulario",
            "value": "100k"
          },
          {
            "label": "\"delayed\"",
            "value": "1 token"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "delayed",
          null
        ]
      },
      {
        "title": "El inglés común es barato, los códigos no",
        "text": [
          "Ahora la respuesta real del bot pasa por el tokenizador terminado. 47 caracteres se vuelven 10 tokens, unos 4.7 caracteres cada uno. Para inglés, <b>≈ 4 caracteres por token</b> es la regla práctica para estimar costos.",
          "A las cadenas raras les va peor: el código de reserva K7Q2LM, el apellido de un pasajero o una línea de JSON se parten en muchos pedazos pequeños."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Inglés",
            "value": "10 tokens"
          },
          {
            "label": "Ratio",
            "value": "4.7 caract. / token"
          }
        ],
        "flows": [
          "47 caract.",
          "10 IDs"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 tokens para 6 caract.)"
      },
      {
        "title": "\"¿Por qué nos cuesta más en griego?\"",
        "text": [
          "La aerolínea lanza el bot en Atenas. El mismo mensaje en griego sale en unos 25 tokens, porque el texto de entrenamiento tenía mucho menos griego, así que se aprendieron menos fusiones griegas.",
          "Los tokens por palabra se llaman <b>fertilidad</b>. Más fertilidad significa más costo, respuestas más lentas y una ventana de contexto que se llena antes, para la misma conversación."
        ],
        "takeaway": "Presupuesta por idioma: mide tokens con texto real del cliente, no con muestras en inglés.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "muchos pedazos de 1–2 letras",
          "bill": "≈ 25 tokens (inglés: 10)"
        },
        "labels": {
          "m-t": "texto griego"
        },
        "metrics": [
          {
            "label": "Inglés",
            "value": "10 tokens"
          },
          {
            "label": "Griego",
            "value": "≈ 25 tokens"
          },
          {
            "label": "Costo y latencia",
            "value": "≈ 2.5×"
          }
        ],
        "flows": [
          "griego",
          "25 IDs"
        ]
      },
      {
        "title": "Por qué los modelos cuentan mal las letras",
        "text": [
          "Pregunta \"How many r's in strawberry?\" (¿cuántas r tiene strawberry?) y un modelo puede decir 2. Nunca vio letras: vio 3 <b>IDs de token</b>, \"str\", \"aw\", \"berry\", cada uno solo un número.",
          "Deletrear, contar caracteres e invertir cadenas pelean contra el tokenizador. Hazlo en código, o dale al modelo una herramienta."
        ],
        "takeaway": "El modelo lee pedazos fusionados, no letras. Costo, velocidad y rarezas salen de ahí.",
        "subs": {
          "msg": "\"How many r's in strawberry?\"",
          "tok": "str · aw · berry",
          "bill": "3 IDs, sin letras"
        },
        "labels": {
          "m-t": "texto"
        },
        "metrics": [
          {
            "label": "Letras",
            "value": "10"
          },
          {
            "label": "Lo que ve el modelo",
            "value": "3 tokens"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Modelo: \"2 r\" ✗ (son 3)"
      }
    ],
    "quiz": [
      {
        "q": "El chatbot de un banco atiende clientes en inglés y en tailandés. Las conversaciones tienen más o menos las mismas palabras, pero cada una en tailandés cuesta casi el doble. ¿Por qué?",
        "options": [
          "Los clientes tailandeses mandan más mensajes",
          "El tokenizador aprendió menos fusiones del tailandés, así que el mismo texto da más tokens",
          "El proveedor envía el tailandés a un modelo más grande",
          "Las respuestas en tailandés usan una temperature más alta"
        ],
        "why": "Las fusiones de BPE siguen al texto de entrenamiento. Los idiomas que eran raros ahí se parten en más tokens por palabra, y pagas por token."
      },
      {
        "q": "Un asistente de almacén debe verificar que códigos de producto como \"XQ-7781-BZ\" tengan exactamente 10 caracteres. Suele equivocarse. ¿Qué haces?",
        "options": [
          "Subir la temperature",
          "Pedirle que cuente con más cuidado",
          "Usar un modelo con una ventana de contexto más grande",
          "Verificar el largo en código y pasarle el resultado al modelo"
        ],
        "why": "El modelo ve tokens, no caracteres, así que contar letras no es confiable. Las verificaciones exactas de cadenas van en código o en una herramienta."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embeddings y similitud coseno",
    "summary": "Una aerolínea relaciona \"mi avión va tarde\" con \"vuelo retrasado\" sin palabras en común: el texto se vuelve vectores, y el ángulo entre ellos mide el significado.",
    "nodes": {
      "m1": {
        "label": "Ticket A",
        "sub": "\"¿Vuelo retrasado?\"",
        "tag": "ticket resuelto"
      },
      "m2": {
        "label": "Ticket B",
        "sub": "\"Mi avión va tarde\"",
        "tag": "ticket resuelto"
      },
      "m3": {
        "label": "Ticket C",
        "sub": "\"Devuélvanme lo de la maleta\"",
        "tag": "ticket resuelto"
      },
      "q": {
        "label": "Mensaje nuevo",
        "sub": "\"Seguimos en la puerta 12, no salimos\"",
        "tag": "cliente"
      },
      "emb": {
        "label": "Modelo de embeddings",
        "sub": "texto → 1,024 números"
      },
      "v1": {
        "label": "Vector A",
        "sub": "[0.12, −0.48, 0.91, …]",
        "tag": "vector"
      },
      "v2": {
        "label": "Vector B",
        "sub": "[0.10, −0.51, 0.87, …]",
        "tag": "vector"
      },
      "v3": {
        "label": "Vector C",
        "sub": "[−0.66, 0.30, 0.05, …]",
        "tag": "vector"
      },
      "vq": {
        "label": "Vector consulta",
        "sub": "mismo modelo, mismo espacio",
        "tag": "consulta"
      },
      "origin": {
        "label": "Origen",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Regla de búsqueda",
        "sub": "top-k 2 · mín. 0.75"
      }
    },
    "edges": {
      "v1-v2": "cos 0.91",
      "e-vq": "embeber",
      "vq-v1": "0.84",
      "vq-v2": "0.87",
      "vq-v3": "0.12"
    },
    "groups": {
      "space": "Espacio de significado · 1,024 dims, dibujado en 2"
    },
    "steps": [
      {
        "title": "Mismo problema, cero palabras en común",
        "text": [
          "Una aerolínea quiere relacionar cada mensaje de soporte nuevo con uno de sus 40,000 tickets resueltos. El ticket A dice \"¿Vuelo retrasado?\", el ticket B dice \"Mi avión va tarde\".",
          "Es el mismo problema, pero no comparten ni una palabra, así que la <b>búsqueda por palabras clave</b> no ve ninguna relación. Para comparar significado, una computadora necesita el significado en números."
        ],
        "metrics": [
          {
            "label": "Tickets resueltos",
            "value": "40,000"
          },
          {
            "label": "Palabras comunes, A vs B",
            "value": "0"
          }
        ],
        "flows": [
          "texto",
          "texto"
        ]
      },
      {
        "title": "Entra texto, salen 1,024 números",
        "text": [
          "Un <b>modelo de embeddings</b> lee el mensaje completo y devuelve una lista de números de largo fijo: un vector, también llamado embedding. Cinco palabras o cinco párrafos, siempre son 1,024 números.",
          "Ningún número por sí solo significa \"retraso\". Juntos funcionan como coordenadas que ubican el mensaje en algún lugar de un espacio de significado."
        ],
        "takeaway": "Un embedding es un mensaje convertido en un punto del espacio.",
        "metrics": [
          {
            "label": "Números por texto",
            "value": "1,024"
          }
        ],
        "flows": [
          "texto",
          "1,024 números"
        ]
      },
      {
        "title": "Significados parecidos quedan cerca",
        "text": [
          "Embebe los otros dos tickets. \"Mi avión va tarde\" cae justo al lado de \"¿Vuelo retrasado?\"; \"Devuélvanme lo de la maleta\" cae lejos. Dibujamos 2 de las 1,024 direcciones.",
          "El modelo aprendió estas posiciones de miles de millones de oraciones, así que la cercanía <b>semántica</b> (cercanía de significado) aparece sin que se repita ninguna palabra."
        ],
        "takeaway": "Significado parecido, punto cercano. No hacen falta palabras en común.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Similitud coseno: medir el ángulo",
        "text": [
          "Imagina cada vector como una flecha desde el origen. La <b>similitud coseno</b> es el coseno del ángulo entre dos flechas: 1 significa la misma dirección, 0 sin relación, −1 opuestas.",
          "A vs B da 0.91, una paráfrasis. A vs C da 0.18, otro tema. Los pares de textos reales casi siempre caen entre 0 y 1."
        ],
        "takeaway": "La similitud coseno puntúa el significado de −1 a 1; más alto es más cercano.",
        "subs": {
          "v3": "vs A: cos 0.18"
        },
        "metrics": [
          {
            "label": "A vs B",
            "value": "0.91"
          },
          {
            "label": "A vs C",
            "value": "0.18"
          },
          {
            "label": "Rango",
            "value": "−1 a 1"
          }
        ],
        "flows": [
          "A",
          "B",
          "C",
          null
        ]
      },
      {
        "title": "Por qué el ángulo y no el largo",
        "text": [
          "El ticket B se reemplaza por una queja de 80 palabras sobre el mismo retraso. Su flecha puede salir más larga, porque el largo varía con la redacción y el tamaño del texto, no con el tema. La distancia en línea recta ahora diría que está lejos de A.",
          "El ángulo ignora el largo, así que el coseno sigue en 0.90. Muchas APIs devuelven vectores <b>normalizados</b> (largo 1), donde el coseno es solo un producto punto."
        ],
        "takeaway": "La dirección lleva el significado; el coseno solo compara direcciones.",
        "subs": {
          "m2": "\"Mi avión va tarde OTRA VEZ, 3 horas en la puerta…\"",
          "v2": "flecha más larga, misma dirección"
        },
        "labels": {
          "v1-v2": "cos 0.90"
        },
        "metrics": [
          {
            "label": "Distancia recta",
            "value": "parece lejos"
          },
          {
            "label": "Coseno",
            "value": "0.90"
          }
        ],
        "flows": [
          "80 palabras",
          "flecha larga",
          null
        ]
      },
      {
        "title": "Un mensaje nuevo encuentra sus vecinos más cercanos",
        "text": [
          "Un cliente escribe: \"Seguimos en la puerta 12, no salimos\". Embébelo con el mismo modelo, puntúalo contra cada vector guardado, ordena y quédate con los mejores.",
          "Ganan los tickets B (0.87) y A (0.84), aunque el mensaje nunca dice \"tarde\" ni \"retrasado\". Estos <b>vecinos más cercanos</b> son lo que la búsqueda semántica, y RAG, le pasan al LLM."
        ],
        "takeaway": "Búsqueda semántica = embeber la consulta y ordenar los vectores guardados por coseno.",
        "subs": {
          "m2": "\"Mi avión va tarde\"",
          "v2": "[0.10, −0.51, 0.87, …]",
          "v3": "[−0.66, 0.30, 0.05, …]"
        },
        "metrics": [
          {
            "label": "#1",
            "value": "B · 0.87"
          },
          {
            "label": "#2",
            "value": "A · 0.84"
          },
          {
            "label": "#3",
            "value": "C · 0.12"
          }
        ],
        "flows": [
          "texto",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Tú eliges top-k y un umbral",
        "text": [
          "La búsqueda siempre devuelve <em>algo</em>. Pregunta \"¿Puedo llevar a mi perro?\" y la mejor coincidencia es A con 0.31. Por eso defines <b>top-k</b> (quedarte con los 2 mejores) y un puntaje mínimo (0.75).",
          "Por debajo de esa línea, el bot dice \"sin buena coincidencia\" y pasa el caso a una persona. Prueba el umbral con mensajes reales: cada modelo puntúa en su propia escala."
        ],
        "takeaway": "Compara significado, no palabras: embebe, ordena por ángulo y quédate con los top k sobre un umbral probado.",
        "subs": {
          "q": "\"¿Puedo llevar a mi perro a bordo?\"",
          "rule": "top-k 2 · mín. 0.75 → debajo, a una persona",
          "vq": "lejos de todo ticket"
        },
        "labels": {
          "vq-v1": "0.31",
          "vq-v2": "0.29",
          "vq-v3": "0.24"
        },
        "metrics": [
          {
            "label": "Mejor puntaje",
            "value": "0.31"
          },
          {
            "label": "Umbral",
            "value": "0.75"
          },
          {
            "label": "Resultado",
            "value": "a una persona"
          }
        ],
        "flows": [
          "¿perro?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un retailer compara reseñas de productos. Dos dicen lo mismo, una en 12 palabras y otra en 300. ¿Qué puntaje debería calificarlas como parecidas?",
        "options": [
          "La distancia en línea recta entre los vectores crudos",
          "La similitud coseno de sus embeddings",
          "El número de palabras que comparten",
          "La diferencia en cantidad de palabras"
        ],
        "why": "El coseno solo compara la dirección, así que un texto largo y uno corto sobre lo mismo siguen puntuando alto. La distancia cruda también reacciona al largo del vector."
      },
      {
        "q": "La búsqueda de ayuda de una aseguradora siempre muestra 3 artículos. Para \"¿Qué clima hace en París?\" muestra 3 artículos de pólizas con puntajes de 0.22–0.28. ¿Qué cambias?",
        "options": [
          "Subir top-k a 10 para que aparezca el artículo correcto",
          "Cambiar a búsqueda por palabras clave",
          "Agregar un puntaje mínimo, probado con consultas reales, y mostrar \"sin resultados\" por debajo",
          "Usar un modelo de embeddings más grande con 4,096 números"
        ],
        "why": "La búsqueda de vecinos más cercanos siempre devuelve lo más cercano, aunque nada esté cerca. Un umbral probado convierte los puntajes bajos en un honesto \"sin resultados\"."
      }
    ]
  },
  "next-token-sampling": {
    "title": "Cómo escribe un LLM, un token a la vez",
    "summary": "Tokens, probabilidades del siguiente token, temperature y top-p, y por qué las respuestas largas tardan.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Tu vuelo a Denver ha sido\"",
        "tag": "bot de soporte aerolínea"
      },
      "tok": {
        "label": "Tokenizador",
        "sub": "texto → IDs de token"
      },
      "llm": {
        "label": "LLM",
        "sub": "un forward pass"
      },
      "probs": {
        "label": "Prob. siguiente token",
        "sub": "una probabilidad por token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "elige un token"
      },
      "out": {
        "label": "Respuesta hasta ahora",
        "sub": "…ha sido",
        "tag": "salida"
      }
    },
    "edges": {
      "p-t": "texto",
      "t-l": "IDs",
      "l-p": "softmax",
      "p-s": "elegir",
      "s-o": "agregar",
      "o-l": "realimentar"
    },
    "steps": [
      {
        "title": "El texto se convierte en tokens",
        "text": [
          "El bot de soporte de una aerolínea va a mitad de una respuesta: \"Tu vuelo a Denver ha sido\". El modelo nunca ve letras. Un tokenizador corta el texto en <b>tokens</b>, fragmentos comunes de caracteres, y asigna a cada uno un número de ID.",
          "Aquí son 6 tokens. En inglés un token equivale a unos 4 caracteres o ¾ de palabra, y tanto los precios como los límites se cuentan en tokens."
        ],
        "takeaway": "Los LLMs leen y cobran en tokens, no en palabras.",
        "subs": {
          "tok": "Tu · vuelo · a · Denver · ha · sido"
        },
        "metrics": [
          {
            "label": "Tokens",
            "value": "6"
          },
          {
            "label": "Regla práctica",
            "value": "≈ 4 caract. / token"
          }
        ],
        "flows": [
          "texto",
          "6 IDs"
        ]
      },
      {
        "title": "El modelo puntúa cada posible siguiente token",
        "text": [
          "Una pasada por la red produce un puntaje crudo (un logit) para cada token de su vocabulario, entre 100,000 y 250,000 en los modelos actuales. Softmax convierte esos puntajes en probabilidades que suman 100%.",
          "El modelo no produce una oración. Produce esta única distribución: qué es probable que venga después."
        ],
        "takeaway": "Un LLM es una máquina de probabilidades del siguiente token.",
        "subs": {
          "probs": "retrasado 62% · cancelado 21% · movido 9% · … · morado 0.001%"
        },
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Temperature: qué tan arriesgado ser",
        "text": [
          "El sampler elige un token. Con <b>temperature 0</b> siempre toma la primera opción, \"retrasado\" (greedy decoding). Con <b>temperature 1</b> sortea según las probabilidades, así que cerca de una de cada cinco respuestas diría \"cancelado\".",
          "Para un bot de soporte que informa a la gente sobre su vuelo, eso es un desastre. Temperature baja para datos y extracción; más alta para lluvia de ideas y textos de marketing."
        ],
        "takeaway": "La temperature reforma las probabilidades; más baja es más predecible.",
        "subs": {
          "samp": "temperature 0.2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "siempre \"retrasado\""
          },
          {
            "label": "temp 1.0",
            "value": "21% \"cancelado\""
          }
        ],
        "flows": [
          "retrasado"
        ]
      },
      {
        "title": "Top-p: cortar la cola larga",
        "text": [
          "Incluso con temperature moderada, miles de tokens con probabilidad diminuta suman un riesgo real. <b>Top-p</b> (nucleus sampling) conserva solo el conjunto más pequeño de tokens cuyas probabilidades suman p, y luego sortea entre ellos.",
          "Con top-p 0.9 los candidatos son \"retrasado\", \"cancelado\" y \"movido\" (92% juntos); \"morado\" nunca puede aparecer. Top-k hace lo mismo con una cantidad fija, por ejemplo los 40 primeros."
        ],
        "takeaway": "Top-p elimina candidatos absurdos antes de tirar los dados.",
        "subs": {
          "probs": "quedan: retrasado · cancelado · movido — fuera: cola de 8%",
          "samp": "temp. 0.2 · top-p 0.9"
        },
        "flows": [
          "retrasado"
        ]
      },
      {
        "title": "Agregar y volver a correr",
        "text": [
          "El token elegido se agrega al texto. Solo ese token <em>nuevo</em> pasa por el modelo; el trabajo sobre los tokens anteriores queda en caché y se reutiliza. Ese loop es lo que significa \"autorregresivo\".",
          "Un forward pass por cada token de salida: a 50 tokens por segundo, una respuesta de 150 tokens tarda 3 s. El <b>streaming</b> muestra cada token a medida que se genera, así que el texto aparece a los 0.4 s."
        ],
        "takeaway": "El tiempo de salida crece con su longitud, token por token.",
        "subs": {
          "out": "Tu vuelo a Denver ha sido retrasado"
        },
        "metrics": [
          {
            "label": "Velocidad",
            "value": "50 tokens/s"
          },
          {
            "label": "Resp. 150 tokens",
            "value": "3 s"
          },
          {
            "label": "Primer token",
            "value": "0.4 s"
          }
        ],
        "flows": [
          "retrasado",
          "+1 token",
          null,
          "por"
        ]
      },
      {
        "title": "Parar cuando el modelo lo diga, o cuando tú lo digas",
        "text": [
          "El loop termina cuando el modelo elige un token especial de fin de texto, llega a tu límite de <code>max_tokens</code> o produce una secuencia de parada que definiste.",
          "Si las respuestas se cortan a mitad de oración, revisa <code>max_tokens</code> antes de culpar al modelo."
        ],
        "takeaway": "Generar = predecir, elegir, agregar, repetir, hasta una parada.",
        "subs": {
          "out": "Tu vuelo a Denver ha sido retrasado 45 minutos. [fin]"
        },
        "metrics": [
          {
            "label": "Tokens de salida",
            "value": "11"
          },
          {
            "label": "Parado por",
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
        "q": "Un bot de extracción de reclamos a veces devuelve un número de póliza distinto para el mismo documento. ¿Qué cambias primero?",
        "options": [
          "Subir la temperature a 1.2",
          "Poner la temperature cerca de 0",
          "Aumentar max_tokens",
          "Usar un prompt más largo"
        ],
        "why": "La extracción necesita el token más probable siempre. Una temperature cercana a cero hace que la salida sea repetible."
      },
      {
        "q": "El cliente pregunta por qué un informe de 1,000 palabras tarda mucho más que una respuesta de una línea, con el mismo prompt. ¿Por qué?",
        "options": [
          "El prompt se reprocesa desde cero por cada palabra",
          "El modelo genera un token por forward pass, así que más salida significa más pasadas",
          "Las respuestas largas usan un modelo más grande",
          "La temperature es más alta para respuestas largas"
        ],
        "why": "La generación es secuencial: cada token nuevo necesita su propia pasada. La longitud de la salida determina la latencia."
      }
    ]
  },
  "greedy-vs-beam-search": {
    "title": "Greedy decoding frente a beam search",
    "summary": "El bot de la aerolínea elige sus siguientes palabras de dos formas: greedy se compromete con el token top, beam search mantiene vivas unas cuantas respuestas y encuentra una oración más probable.",
    "nodes": {
      "prompt": {
        "label": "Respuesta hasta ahora",
        "sub": "\"…a Denver ha sido retrasado\"",
        "tag": "bot aerolínea"
      },
      "by": {
        "label": "\"por\"",
        "sub": "40%",
        "tag": "token 1"
      },
      "due": {
        "label": "\"debido\"",
        "sub": "35%",
        "tag": "token 1"
      },
      "until": {
        "label": "\"hasta\"",
        "sub": "25%",
        "tag": "token 1"
      },
      "approx": {
        "label": "\"aproximadamente\"",
        "sub": "30%",
        "tag": "token 2"
      },
      "n45": {
        "label": "\"45\"",
        "sub": "25%",
        "tag": "token 2"
      },
      "to": {
        "label": "\"a\"",
        "sub": "95%",
        "tag": "token 2"
      },
      "gout": {
        "label": "Respuesta greedy",
        "sub": "\"por aproximadamente\"",
        "tag": "greedy"
      },
      "bout": {
        "label": "Respuesta beam",
        "sub": "\"debido a\"",
        "tag": "beam"
      },
      "rule": {
        "label": "¿Qué decoder?",
        "sub": "temp 0: extracción, etiquetas · beam 3–5: traducción antigua · sampling: chat"
      }
    },
    "edges": {
      "p-by": "40%",
      "p-due": "35%",
      "p-until": "25%",
      "by-ap": "30%",
      "by-45": "25%",
      "due-to": "95%"
    },
    "steps": [
      {
        "title": "Greedy: siempre tomar el token top",
        "text": [
          "Nuestro bot de aerolínea escribió \"Tu vuelo a Denver ha sido retrasado\". Las probabilidades del siguiente token: \"por\" 40%, \"debido\" 35%, \"hasta\" 25%.",
          "El <b>greedy decoding</b> toma el token top cada vez, sin tirar dados. Misma entrada, misma salida, y es lo que hace la temperature 0."
        ],
        "takeaway": "Greedy = el token más probable, en cada paso.",
        "metrics": [
          {
            "label": "Greedy elige",
            "value": "\"por\" · 40%"
          },
          {
            "label": "Candidatos",
            "value": "1"
          }
        ]
      },
      {
        "title": "Una primera palabra fuerte, una frase débil",
        "text": [
          "Después de \"por\" el modelo duda: \"aproximadamente\" encabeza la lista con solo 30%. Greedy lo toma igual.",
          "La probabilidad de la frase completa es el producto de cada paso: 40% × 30% = 12%. Esa <b>probabilidad de secuencia</b> es lo que de verdad importa, y greedy nunca mira atrás para revisarla."
        ],
        "subs": {
          "approx": "30% · frase: 12%"
        },
        "metrics": [
          {
            "label": "Frase greedy",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "aprox…"
        ]
      },
      {
        "title": "Beam search: quedarse con las 2 mejores, no solo 1",
        "text": [
          "Beam search no se compromete temprano. Mantiene las N mejores respuestas parciales; N es el <b>ancho del beam</b>. Con ancho 2 se queda con \"por\" y \"debido\" y poda \"hasta\".",
          "Aquí usamos 2 para que el árbol quepa; los sistemas reales suelen usar de 3 a 5."
        ],
        "subs": {
          "until": "25% · podado"
        },
        "metrics": [
          {
            "label": "Ancho del beam",
            "value": "2"
          },
          {
            "label": "Conservados",
            "value": "\"por\", \"debido\""
          }
        ],
        "flows": [
          "beam 1",
          "beam 2",
          "podado"
        ]
      },
      {
        "title": "Extender cada beam, puntuar la respuesta completa",
        "text": [
          "Cada respuesta conservada se extiende. Multiplicar muchas probabilidades pequeñas da números diminutos, así que beam suma <b>log-probabilidades</b>: más cerca de 0 significa más probable.",
          "\"debido a\" da −1.05 − 0.05 = −1.10. \"por aproximadamente\" −2.12, \"por 45\" −2.30. La más débil de las tres se poda, y quedan 2."
        ],
        "takeaway": "Beam compara respuestas parciales completas, no tokens sueltos.",
        "subs": {
          "by": "log −0.92",
          "due": "log −1.05",
          "approx": "suma −2.12 · 12%",
          "n45": "suma −2.30 · podado",
          "to": "suma −1.10 · 33%"
        },
        "metrics": [
          {
            "label": "Mejor hasta ahora",
            "value": "\"debido a\" −1.10"
          },
          {
            "label": "Podado",
            "value": "\"por 45\""
          }
        ],
        "flows": [
          "−2.12",
          "−2.30",
          "−1.10"
        ]
      },
      {
        "title": "Beam encuentra la oración más probable",
        "text": [
          "Mismo modelo, mismas probabilidades, dos respuestas. Greedy termina en \"retrasado por aproximadamente\" (12%). Beam termina en \"retrasado debido a\" (33%), una respuesta que el propio modelo considera casi 3× más probable.",
          "Greedy perdió porque se comprometió con la primera palabra y entró en un <b>callejón sin salida</b>."
        ],
        "takeaway": "Greedy puede perderse la mejor oración; beam mira unos caminos por delante.",
        "subs": {
          "gout": "\"por aproximadamente\" · 12%",
          "bout": "\"debido a\" · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2.12 · 12%"
          },
          {
            "label": "Beam (ancho 2)",
            "value": "−1.10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "El precio: N× el cómputo",
        "text": [
          "Cada respuesta conservada pasa por el modelo en cada token, así que ancho 2 cuesta cerca de <b>2× de cómputo</b>, ancho 5 cerca de 5×. Y ninguna respuesta puede hacer streaming hasta que los beams terminen de competir.",
          "Beam brillaba en sistemas antiguos de traducción y resumen. El chat usa sampling: las respuestas con beam suelen salir sosas y repetitivas."
        ],
        "subs": {
          "prompt": "2 beams = 2 pasadas por token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 pasada / token"
          },
          {
            "label": "Beam 2",
            "value": "2×"
          },
          {
            "label": "Beam 5",
            "value": "5×"
          }
        ],
        "flows": [
          null,
          null,
          "pasada 1",
          "pasada 2"
        ]
      },
      {
        "title": "\"¿Podemos obtener siempre la misma respuesta?\"",
        "text": [
          "Para extracción y clasificación, usa temperature 0: greedy, sin dados. Las APIs alojadas aún pueden variar un poco entre corridas (batching en GPU), así que también fija un <b>snapshot del modelo</b> y guarda las respuestas para auditoría.",
          "La mayoría de las APIs de chat no ofrecen beam search; usa sampling para chat abierto."
        ],
        "takeaway": "Salida repetible = temperature 0 + un modelo fijado + respuestas guardadas.",
        "subs": {
          "prompt": "\"…a Denver ha sido retrasado\"",
          "gout": "misma entrada → misma respuesta"
        },
        "metrics": [
          {
            "label": "Repetible",
            "value": "temp 0 + modelo fijo"
          },
          {
            "label": "Beam",
            "value": "N× costo"
          }
        ],
        "flows": [
          null,
          null,
          "temp 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un banco etiqueta cada correo de soporte con una de 12 categorías, y los auditores quieren la misma etiqueta si el job se vuelve a correr. ¿Qué configuras?",
        "options": [
          "Beam search con ancho 5",
          "Temperature 1 con top-p 0.9",
          "Temperature 0, una versión de modelo fijada y resultados guardados",
          "Un max_tokens más alto"
        ],
        "why": "La clasificación quiere la respuesta más probable cada vez: greedy decoding. Fijar el modelo y guardar resultados cubre la pequeña variación entre corridas de las APIs alojadas."
      },
      {
        "q": "Un equipo aloja un modelo de traducción con beam de ancho 4 y quiere bajar el costo de GPU. ¿Qué pasa si cambian a greedy?",
        "options": [
          "Cerca de 4× menos cómputo de decoding, con algunas oraciones un poco menos fluidas",
          "Las salidas cambian al azar en cada corrida",
          "Misma calidad, pero las traducciones salen más largas",
          "El costo sigue igual; solo mejora la latencia"
        ],
        "why": "Un beam de ancho N pasa N candidatos por el modelo en cada token. Greedy pasa uno y es determinista, pero no puede recuperarse de una primera palabra débil."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Streaming de tokens, y cómo termina una respuesta",
    "summary": "La misma respuesta de 6 segundos se siente instantánea con streaming, y las tres formas en que se detiene la generación, incluida la que corta respuestas a la mitad.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 tokens/s"
      },
      "api": {
        "label": "Servidor API",
        "sub": "espera la respuesta entera"
      },
      "app": {
        "label": "Chat de soporte",
        "sub": "⏳ cargando…",
        "tag": "app aerolínea"
      },
      "rules": {
        "label": "Reglas de parada",
        "sub": "token de fin · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Viajero",
        "sub": "lee la respuesta"
      }
    },
    "edges": {
      "r-a": "revisa"
    },
    "steps": [
      {
        "title": "\"El bot se queda girando 6 segundos\"",
        "text": [
          "El chat de soporte de la aerolínea le pregunta al modelo por un vuelo retrasado. La respuesta tiene 300 tokens; a 50 tokens por segundo eso toma 6 segundos.",
          "Hoy el servidor espera la <b>respuesta completa</b> y luego la manda de una vez. El viajero mira un spinner durante 6 s y empieza a tocar \"actualizar\"."
        ],
        "takeaway": "Sin streaming, el usuario espera el último token para ver el primero.",
        "metrics": [
          {
            "label": "Respuesta completa",
            "value": "6 s"
          },
          {
            "label": "Primera palabra",
            "value": "6 s"
          }
        ],
        "flows": [
          "tok",
          "300 tokens"
        ]
      },
      {
        "title": "Enviar cada token apenas existe",
        "text": [
          "El modelo genera un token a la vez de todos modos, así que no hay razón para retenerlos. Con <b>streaming</b>, el servidor reenvía cada token en el momento en que se genera.",
          "\"Tu\" aparece a los 0.4 s (el tiempo al primer token), y el resto se va escribiendo solo. La respuesta completa sigue tardando 6 s, pero nadie se queda mirando un spinner."
        ],
        "takeaway": "El streaming no hace más rápido al modelo. Hace que la espera se sienta más corta.",
        "subs": {
          "api": "reenvía cada token",
          "app": "Tu vuelo a Denver ha sido…"
        },
        "metrics": [
          {
            "label": "Respuesta completa",
            "value": "6 s"
          },
          {
            "label": "Primera palabra",
            "value": "0.4 s"
          }
        ],
        "flows": [
          "Tu",
          "Tu",
          "vuelo",
          "vuelo",
          "a",
          "a"
        ]
      },
      {
        "title": "Qué viaja por el cable",
        "text": [
          "La conexión queda abierta y el servidor escribe pequeños <b>chunks</b>, normalmente como server-sent events: una línea <code>data:</code> por pedazo, a menudo de 1–3 tokens.",
          "Tu app agrega el texto de cada chunk a la respuesta en pantalla. Un evento final avisa que el stream terminó."
        ],
        "subs": {
          "app": "Tu vuelo a Denver ha sido retrasado…"
        },
        "metrics": [
          {
            "label": "Chunks hasta ahora",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"ha\"",
          "\"sido\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "El modelo dice cuándo terminó",
        "text": [
          "¿Cómo sabe el loop cuándo parar? El modelo aprendió a emitir un <b>token especial de fin de secuencia</b> cuando una respuesta está completa, igual que aprendió a terminar una oración con un punto.",
          "El servidor lo ve, cierra el stream e informa <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). El token en sí nunca llega a la pantalla."
        ],
        "takeaway": "Final normal: el modelo decide parar.",
        "subs": {
          "app": "Tu vuelo a Denver se retrasó 45 minutos. Nueva salida: 7:40 pm."
        },
        "metrics": [
          {
            "label": "Salida",
            "value": "300 tokens"
          },
          {
            "label": "Motivo de parada",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "¿token fin?",
          "listo"
        ]
      },
      {
        "title": "Tu propia stop sequence",
        "text": [
          "Con un prompt estilo registro de chat, a veces el modelo sigue y escribe él mismo la siguiente línea del viajero: \"\\nUser: ¡gracias!\".",
          "Una <b>stop sequence</b> es un texto que pones en la petición, aquí <code>\"\\nUser:\"</code>. En cuanto el modelo lo produce, el servidor termina la generación y descarta esos caracteres."
        ],
        "metrics": [
          {
            "label": "Motivo de parada",
            "value": "stop"
          },
          {
            "label": "Línea falsa",
            "value": "cortada"
          }
        ],
        "flows": [
          "\\nUser:",
          "¡coincide!"
        ],
        "callout": "…7:40 pm.\\nUser: ¡gracias! ✂"
      },
      {
        "title": "max_tokens: el tope duro",
        "text": [
          "Un desarrollador puso <code>max_tokens: 40</code> para ahorrar. La respuesta necesita 300, así que después de 40 tokens el servidor simplemente para, a mitad de la oración.",
          "La respuesta se ve normal, pero el <b>motivo de parada</b> dice <code>\"length\"</code> (Anthropic: <code>\"max_tokens\"</code>): la respuesta se cortó, no terminó. Revísalo en cada respuesta, y sube el tope o pide respuestas más cortas."
        ],
        "takeaway": "\"length\" o \"max_tokens\" significa truncada. Nunca la muestres como respuesta completa.",
        "subs": {
          "rules": "token de fin · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Tu vuelo a Denver se retrasó 45 minutos. Nueva salida: 7:4"
        },
        "metrics": [
          {
            "label": "Salida",
            "value": "40 tokens"
          },
          {
            "label": "Motivo de parada",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…a las 7:4"
        ]
      },
      {
        "title": "Manejar las partes a medio terminar",
        "text": [
          "A mitad de camino, un stream es <b>salida parcial</b>. Si pediste JSON, <code>{\"status\": \"dela</code> no se puede parsear: espera al final antes de parsear.",
          "Si el viajero toca Detener a los 2 s, cierra el stream. La mayoría de las APIs dejan de generar, así que pagas unos 100 tokens, no 300."
        ],
        "takeaway": "Haz streaming por velocidad, revisa el motivo de parada, parsea solo al final y deja de pagar cuando el usuario se detiene.",
        "subs": {
          "rules": "token de fin · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Tu vuelo a Denver se retrasó 45 min… (detenido)"
        },
        "metrics": [
          {
            "label": "Tokens cobrados",
            "value": "≈ 100 de 300"
          },
          {
            "label": "JSON parseado",
            "value": "al final del stream"
          }
        ],
        "flows": [
          "Detener",
          "cerrar",
          "parar"
        ],
        "callout": "{\"status\": \"dela   ✗ aún no es JSON"
      }
    ],
    "quiz": [
      {
        "q": "Un resumidor devuelve JSON. Cerca de 1 de cada 50 respuestas no se puede parsear y siempre termina de golpe. ¿Qué revisas primero?",
        "options": [
          "La temperature: bajarla a 0 para que el JSON sea estable",
          "El motivo de parada: quizá \"length\", y max_tokens es muy bajo",
          "La ventana de contexto: pasar a un modelo con una mayor",
          "El streaming: apagarlo para que el JSON llegue entero"
        ],
        "why": "Los finales abruptos con motivo de parada \"length\" (finish_reason en OpenAI; \"max_tokens\" en el stop_reason de Anthropic) significan que el tope de max_tokens cortó la salida. Sube el tope o acorta la salida, y trátalo como un error."
      },
      {
        "q": "Un cliente dice: \"El streaming hizo más rápidas nuestras respuestas.\" ¿Cuál es la respuesta precisa?",
        "options": [
          "Sí, el streaming acelera la generación",
          "El tiempo total es el mismo; las primeras palabras llegan en menos de un segundo en vez de después de la respuesta completa",
          "El streaming hace que el modelo use menos tokens",
          "El streaming se salta el token de fin de secuencia"
        ],
        "why": "El modelo genera al mismo ritmo en ambos casos. El streaming cambia cuándo el usuario ve texto, y de eso depende la velocidad percibida."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "La ventana de contexto y el medio perdido",
    "summary": "Embeddings, atención, y por qué un contrato de 300 páginas en un prompt aún puede dar la respuesta equivocada.",
    "nodes": {
      "start": {
        "label": "Inicio del prompt",
        "sub": "pp. 1–20 · partes, §3 aviso: 30 días",
        "tag": "texto del prompt"
      },
      "mid": {
        "label": "Medio del prompt",
        "sub": "p. 141 · §14.2 terminación: 90 días",
        "tag": "texto del prompt"
      },
      "end": {
        "label": "Final del prompt",
        "sub": "pp. 280–300 + \"¿Qué aviso termina el contrato?\"",
        "tag": "texto del prompt"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "cada token → 4,096 números"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "cada token mira a todos"
      },
      "ans": {
        "label": "Respuesta",
        "sub": "pendiente"
      }
    },
    "edges": {
      "e-a": "vectores"
    },
    "groups": {
      "win": "Ventana de contexto · 200k tokens"
    },
    "steps": [
      {
        "title": "Todo lo que ve el modelo cabe en una ventana",
        "text": [
          "Un despacho de abogados pega un contrato de proveedor de 300 páginas en el prompt y pregunta: \"¿Qué plazo de aviso termina este contrato?\" Son unos 150,000 tokens.",
          "La <b>ventana de contexto</b> del modelo es de 200,000 tokens: el máximo de texto que puede considerar a la vez, contando el prompt, el historial del chat y su propia respuesta. Cabe, así que el despacho asume que el modelo lo \"leyó\" todo."
        ],
        "takeaway": "La ventana de contexto es toda la memoria de trabajo del modelo para una solicitud.",
        "metrics": [
          {
            "label": "Contrato",
            "value": "150k tokens"
          },
          {
            "label": "Ventana",
            "value": "200k tokens"
          }
        ]
      },
      {
        "title": "Los tokens se convierten en embeddings",
        "text": [
          "Cada token se convierte en un <b>embedding</b>: una larga lista de números que lo ubica en un espacio de significado. \"Terminar\", \"cancelar\" y \"finalizar\" quedan cerca; \"factura\" queda lejos.",
          "La cercanía suele medirse con similitud coseno, el mismo truco que usa la búsqueda vectorial en RAG."
        ],
        "takeaway": "Los embeddings convierten palabras en posiciones; significado similar, posición cercana.",
        "flows": [
          "tokens",
          "tokens",
          "tokens"
        ]
      },
      {
        "title": "La atención conecta tokens en todo el documento",
        "text": [
          "En cada capa, la <b>self-attention</b> permite que cada token pondere a todos los demás. En \"el Proveedor puede terminar si él da aviso\", la atención conecta \"él\" con \"el Proveedor\".",
          "El problema: comparar cada token con todos los demás crece con el cuadrado de la longitud. 150,000 tokens son unos 22 mil millones de pares por capa. Por eso las ventanas tienen límites y los prompts largos son lentos y caros."
        ],
        "takeaway": "Duplica el prompt y el trabajo de atención se multiplica por cuatro, aprox.",
        "metrics": [
          {
            "label": "Pares / capa",
            "value": "≈ 22 mil millones"
          },
          {
            "label": "Tiempo al 1er token",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vectores"
        ]
      },
      {
        "title": "Perdido en el medio",
        "text": [
          "El modelo responde \"30 días\", tomado de la cláusula genérica de aviso de la página 6. La respuesta real, 90 días en la §14.2 de la página 141, estuvo en el prompt todo el tiempo.",
          "Los modelos atienden de forma más confiable al inicio y al final de un prompt largo; los datos <b>enterrados en el medio</b> se usan menos. Estar en la ventana no significa ser <em>usado</em>."
        ],
        "takeaway": "Contexto largo no es memoria perfecta. El medio es el punto más débil.",
        "subs": {
          "ans": "\"30 días\" ✗"
        },
        "flows": [
          "fuerte",
          "fuerte",
          "débil",
          "30"
        ]
      },
      {
        "title": "La ventana es un presupuesto, no una garantía",
        "text": [
          "La semana siguiente el despacho agrega la enmienda de 80 páginas y hace preguntas de seguimiento. Contrato, enmienda, historial y espacio para la respuesta ahora necesitan 230k tokens, más que la ventana.",
          "Algo hay que descartar, y si tu app <b>trunca en silencio</b> puede descartar justo la página que importa. Cuenta los tokens antes de enviar."
        ],
        "subs": {
          "end": "pp. 280–300 + enmienda de 80 pp. + historial"
        },
        "metrics": [
          {
            "label": "Necesario",
            "value": "230k tokens"
          },
          {
            "label": "Ventana",
            "value": "200k tokens"
          }
        ],
        "callout": "Excede por 30k: algo se recorta"
      },
      {
        "title": "Envía menos, y ponlo donde el modelo mira",
        "text": [
          "La solución es el retrieval, no una ventana más grande: encuentra las 8 páginas más relevantes (unos 4,000 tokens), ponlas cerca del inicio y la pregunta al final.",
          "Ahora el modelo responde \"90 días, §14.2\" en menos de 2 segundos, a una fracción del costo. Dile al cliente: una ventana grande es un techo, no una estrategia."
        ],
        "takeaway": "Un contexto corto y relevante le gana a una ventana atiborrada.",
        "subs": {
          "start": "recuperado: §14.2 + 7 págs. afines",
          "mid": "no enviado",
          "ans": "\"90 días, §14.2\" ✓",
          "end": "la pregunta, al final"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "4k tokens"
          },
          {
            "label": "Latencia",
            "value": "1.8 s"
          },
          {
            "label": "Costo / pregunta",
            "value": "≈ 35× menos"
          }
        ],
        "flows": [
          "8 págs.",
          "P",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un documento de 120k tokens cabe en la ventana de 200k, pero el modelo no ve un dato clave en la página 60. ¿Cuál es la causa probable?",
        "options": [
          "La ventana cuenta también la respuesta, y la página 60 se cortó",
          "Lost in the middle: los datos a mitad del contexto reciben menos atención",
          "Con temperature 0 el modelo salta los pasajes menos probables",
          "El modelo de embeddings lee un texto distinto al del LLM"
        ],
        "why": "Los modelos de contexto largo usan el inicio y el final del prompt de forma más confiable que el medio. Mejor recupera y reordena la parte relevante."
      },
      {
        "q": "¿Por qué los prompts más largos cuestan más tiempo, no solo más dinero?",
        "options": [
          "La self-attention compara cada par de tokens, así que el trabajo crece rápido con la longitud",
          "El modelo lee el prompt un token a la vez, igual que su salida",
          "Los prompts largos siempre hacen que el modelo escriba respuestas largas",
          "El tokenizador tiene que partir cada palabra antes de que empiece el modelo"
        ],
        "why": "Cada token atiende a todos los demás, así que el trabajo de procesar el prompt crece aproximadamente con el cuadrado de su longitud."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Por qué alucinan los LLMs",
    "summary": "Una respuesta segura y equivocada explicada token por token, y las tres soluciones que usa un FDE.",
    "nodes": {
      "q": {
        "label": "Empleado",
        "sub": "\"¿Cuántos días de vacaciones en Lisboa?\"",
        "tag": "chatbot de RR. HH."
      },
      "llm": {
        "label": "LLM",
        "sub": "entrenado con la web pública"
      },
      "probs": {
        "label": "Prob. siguiente token",
        "sub": "tras \"En Lisboa tienen\""
      },
      "ans": {
        "label": "Respuesta",
        "sub": "pendiente"
      },
      "src": {
        "label": "Política de RR. HH.",
        "sub": "Lisboa: 23 días + cumpleaños libre",
        "tag": "recuperado"
      },
      "guard": {
        "label": "Verificación",
        "sub": "debe citar una fuente",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "pregunta",
      "l-p": "softmax",
      "p-a": "elegir",
      "s-l": "en el prompt",
      "a-g": "verificar"
    },
    "steps": [
      {
        "title": "Una respuesta fluida, segura y equivocada",
        "text": [
          "Una empresa hace un piloto de un chatbot de RR. HH. Un empleado pregunta cuántos días de vacaciones tiene la oficina de Lisboa. El bot responde al instante: \"En Lisboa tienen 25 días, según la ley portuguesa.\"",
          "La política real es 23 días más el cumpleaños libre. Fluida, segura y falsa: una <b>alucinación</b>. El cliente te pregunta: \"¿Por qué mintió?\""
        ],
        "takeaway": "Alucinación: texto fluido que no es cierto ni está respaldado por una fuente.",
        "flows": [
          "P"
        ]
      },
      {
        "title": "Está prediciendo, no consultando",
        "text": [
          "El modelo no tiene una base de datos de hechos ni conoce esta empresa. Después de \"En Lisboa tienen\", debe producir <em>algún</em> token, y el <b>siguiente token más plausible</b> es un número.",
          "Aprendió de millones de páginas web que mencionan días de vacaciones: el mínimo legal de Portugal, beneficios de otras empresas, posts de blogs. Eso es lo que da forma a sus probabilidades."
        ],
        "takeaway": "Un LLM produce la continuación probable, no la verificada.",
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Probabilidades planas, y elige de todos modos",
        "text": [
          "La distribución es plana: ningún número destaca. El sampler igual tiene que elegir, y esta vez gana \"25\".",
          "No hay un token integrado de \"no sé\" que se active cuando las probabilidades son planas. La <b>log probability</b> del token elegido (cerca de 24%) revelaría la duda, pero el usuario solo ve el texto."
        ],
        "takeaway": "En la salida, los tokens de baja confianza se ven igual que los de alta confianza.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "\"25…\""
        },
        "metrics": [
          {
            "label": "Prob. token top",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Y luego crece como bola de nieve",
        "text": [
          "Cada token nuevo se predice a partir del texto anterior, incluida <b>su propia suposición</b>. Tras decir \"25 días\", la continuación más fluida es una justificación: \"según la ley portuguesa\".",
          "El modelo no puede volver atrás y corregir. Un token dudoso se convierte en un párrafo seguro con una razón inventada."
        ],
        "takeaway": "Las suposiciones tempranas se vuelven \"hechos\" sobre los que se construye el resto.",
        "subs": {
          "ans": "\"25 días, por ley portuguesa\" ✗"
        },
        "flows": [
          "\"según\"",
          "\"ley\""
        ]
      },
      {
        "title": "Solución 1: dale la fuente",
        "text": [
          "Con RAG, el texto de la política de RR. HH. se pone en el prompt antes de la pregunta. Ahora la continuación \"23\" no es una suposición; se copia del contexto.",
          "Las probabilidades se concentran en una respuesta: \"23\" con 96%. El <b>grounding</b> (anclar en fuentes) es la palanca más grande contra la alucinación."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "\"23 días + cumpleaños\" ✓"
        },
        "metrics": [
          {
            "label": "Prob. token top",
            "value": "96%"
          }
        ],
        "flows": [
          "política",
          null,
          "23"
        ]
      },
      {
        "title": "Soluciones 2 y 3: permiso para abstenerse, y una verificación",
        "text": [
          "Indica al modelo que responda solo con las fuentes dadas y que, si no, diga \"No estoy seguro, consulta con RR. HH.\". Mantén la temperature baja. Luego verifica: exige una cita y marca las respuestas cuyos tokens clave tuvieron baja log probability.",
          "Mídelo. En 200 preguntas reales de RR. HH., la <b>tasa de alucinación</b> bajó de 14% a 2%. Ese número, no una promesa, es lo que le muestras al cliente."
        ],
        "takeaway": "Ancla en fuentes, permite el \"no sé\", verifica y mide la tasa.",
        "metrics": [
          {
            "label": "Antes",
            "value": "14% errónea"
          },
          {
            "label": "Después",
            "value": "2% errónea"
          },
          {
            "label": "Set de prueba",
            "value": "200 preguntas"
          }
        ],
        "flows": [
          "¿cita?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El cliente dice: \"Solo pon en el prompt que no alucine.\" ¿Cuál es la mejor respuesta?",
        "options": [
          "De acuerdo: una regla clara en el system prompt lo elimina",
          "Ayuda un poco; la solución real es anclar en fuentes más verificaciones y un eval",
          "Usar una temperature más alta para que explore más",
          "Hacer fine-tuning con respuestas de RR. HH. para que memorice cada política"
        ],
        "why": "La alucinación viene de predecir el siguiente token sin los datos. Las instrucciones ayudan al margen; dar la fuente y verificar la salida hacen el trabajo pesado."
      },
      {
        "q": "¿Qué señal puede ayudar a detectar un número probablemente alucinado?",
        "options": [
          "La respuesta es más larga que el pasaje fuente",
          "Una log probability baja en el token del número",
          "La respuesta da el número con un tono seguro",
          "Una temperature alta en los logs de la semana pasada"
        ],
        "why": "Logprobs bajos significan que el modelo eligió entre muchas opciones similares, una señal clásica de una suposición."
      }
    ]
  }
});
