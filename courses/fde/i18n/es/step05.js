// Español: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Cómo se construye una respuesta RAG",
    "summary": "Sigue una pregunta de soporte a través de la indexación, el retrieval y una respuesta con fuentes.",
    "nodes": {
      "docs": {
        "label": "Centro de ayuda + tickets",
        "sub": "12,000 páginas",
        "tag": "datos del cliente"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "~400 tokens c/u"
      },
      "embed1": {
        "label": "Modelo de embeddings",
        "sub": "texto → 1,024 números"
      },
      "vdb": {
        "label": "Base vectorial",
        "sub": "61,000 vectores",
        "tag": "vector db"
      },
      "user": {
        "label": "Agente de soporte",
        "sub": "\"¿Puedo cancelar tras 30 días?\""
      },
      "app": {
        "label": "Servicio RAG",
        "sub": "tu código"
      },
      "embed2": {
        "label": "Modelo de embeddings",
        "sub": "el mismo modelo"
      },
      "llm": {
        "label": "LLM",
        "sub": "escribe la respuesta"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "pregunta + top 4 chunks"
      }
    },
    "edges": {
      "d-c": "dividir",
      "c-e": "embeber",
      "e-v": "guardar",
      "u-a": "pregunta",
      "a-e": "embeber query",
      "e2-v": "vecinos cercanos",
      "v-ctx": "top 4 chunks",
      "llm-a": "respuesta + fuentes",
      "a-u": "respuesta"
    },
    "groups": {
      "idx": "Indexación · corre por adelantado",
      "query": "Respuesta · corre por pregunta"
    },
    "steps": [
      {
        "title": "El cliente tiene el conocimiento, el modelo no",
        "text": [
          "Una aseguradora quiere un asistente para su equipo de soporte. Las respuestas están en 12,000 páginas del centro de ayuda y tickets antiguos, con los que ningún modelo público fue entrenado.",
          "<b>RAG</b> (retrieval-augmented generation) lo resuelve sin entrenar nada: primero encuentra los pasajes relevantes y luego se los entrega al modelo junto con la pregunta."
        ],
        "takeaway": "RAG = primero busca, luego responde con lo que encontraste."
      },
      {
        "title": "Indexa una vez: dividir, embeber, guardar",
        "text": [
          "Por adelantado, un chunker divide cada página en pasajes de unos cientos de tokens. Un <b>modelo de embeddings</b> convierte cada pasaje en un vector: una lista de números donde los significados similares quedan cerca.",
          "Los vectores van a una base de datos vectorial. Esto corre como un job batch, y otra vez cada vez que cambian los documentos."
        ],
        "metrics": [
          {
            "label": "Páginas",
            "value": "12,000"
          },
          {
            "label": "Chunks",
            "value": "61,000"
          }
        ],
        "flows": [
          "página",
          "chunk",
          "vec"
        ]
      },
      {
        "title": "Llega una pregunta",
        "text": [
          "Un agente de soporte pregunta: \"¿Un cliente puede cancelar después de 30 días?\" La solicitud va a tu <b>servicio RAG</b>, el código que un FDE suele escribir en el sitio del cliente."
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Embebe la pregunta y busca por significado",
        "text": [
          "El servicio embebe la pregunta con el <b>mismo</b> modelo de embeddings usado para los documentos, así ambos viven en el mismo espacio vectorial.",
          "La base vectorial devuelve los chunks cuyos vectores están más cerca del vector de la pregunta. Funciona incluso cuando las palabras difieren (\"cancelar\" vs \"rescindir la póliza\")."
        ],
        "metrics": [
          {
            "label": "Tiempo de búsqueda",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "P",
          "vec"
        ]
      },
      {
        "title": "Arma el prompt con los mejores resultados",
        "text": [
          "Los cuatro chunks que mejor coinciden se pegan en el prompt junto a la pregunta, con una instrucción: <b>responde solo con estos pasajes y cítalos</b>."
        ],
        "flows": [
          "4 chunks"
        ],
        "callout": "Política de cancelación §4.2, FAQ #118, ticket 88213, términos p.3"
      },
      {
        "title": "El LLM responde a partir de los pasajes",
        "text": [
          "El modelo lee la pregunta y los pasajes recuperados y escribe una respuesta que señala sus fuentes. No está recordando datos de entrenamiento; <b>está leyendo lo que le diste</b>."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Generación",
            "value": "1.8 s"
          }
        ],
        "flows": [
          "prompt",
          "respuesta"
        ]
      },
      {
        "title": "Responde con fuentes, y sabe dónde se rompe",
        "text": [
          "El agente recibe una respuesta con enlaces a la política §4.2, para poder verificarla. Cuando una respuesta RAG está mal, suele ser un problema de <em>retrieval</em> (el chunk correcto nunca volvió), no del modelo.",
          "Por eso las próximas lecciones tratan chunking, búsqueda híbrida y reranking, y por eso el paso 8 evalúa el retrieval por separado."
        ],
        "takeaway": "Depura RAG primero por el lado del retrieval: ¿llegó el pasaje correcto al prompt?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El asistente dio una respuesta equivocada sobre cancelaciones. ¿Qué revisas primero?",
        "options": [
          "Cambiar a un LLM más grande",
          "Si el chunk correcto de la política estaba entre los primeros resultados recuperados",
          "Subir la temperature",
          "Hacer fine-tuning del modelo con el centro de ayuda"
        ],
        "why": "La mayoría de las fallas de RAG son fallas de retrieval. Si el pasaje nunca llegó al prompt, ningún modelo puede responder con él."
      }
    ]
  },
  "embedding-models-ann-hnsw": {
    "title": "Modelos de embeddings y búsqueda vectorial rápida (ANN, HNSW)",
    "summary": "Una cadena de reparación de celulares busca en 5 millones de chunks con texto o con una foto: cómo aprendió su espacio el modelo de embeddings, y cómo HNSW encuentra los chunks más cercanos en 5 ms en vez de 400.",
    "nodes": {
      "pairs": {
        "label": "Pares que coinciden",
        "sub": "pregunta ↔ su respuesta",
        "tag": "datos de entrenamiento"
      },
      "q": {
        "label": "Técnico",
        "sub": "\"líneas verdes tras caída\""
      },
      "photo": {
        "label": "Foto del celular",
        "sub": "pantalla rota, sin texto",
        "tag": "query con foto"
      },
      "enc": {
        "label": "Modelo de embeddings",
        "sub": "encoder · 1 vector c/u"
      },
      "vdb": {
        "label": "Base vectorial",
        "sub": "5,000,000 vectores",
        "tag": "vector db"
      },
      "a2": {
        "label": "Punto de entrada",
        "sub": "\"reparar celulares\"",
        "tag": "vector"
      },
      "b2": {
        "label": "Hub de pantallas",
        "sub": "\"fallas de display\"",
        "tag": "vector"
      },
      "b1": {
        "label": "Hub de pantallas",
        "sub": "el mismo vector",
        "tag": "vector"
      },
      "c1": {
        "label": "Fallas OLED",
        "sub": "\"líneas, parpadeo\"",
        "tag": "vector"
      },
      "c0": {
        "label": "Fallas OLED",
        "sub": "enlaces cortos",
        "tag": "vector"
      },
      "d0": {
        "label": "Guía 4471",
        "sub": "cambiar el panel OLED",
        "tag": "más cercano"
      },
      "knobs": {
        "label": "Ajustes del índice",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "salto largo",
      "b-c": "salto",
      "c-d": "paso fino"
    },
    "groups": {
      "l2": "Capa 2 · dispersa, saltos largos",
      "l1": "Capa 1 · más densa",
      "l0": "Capa 0 · completa"
    },
    "steps": [
      {
        "title": "5 millones de chunks, una pregunta",
        "text": [
          "Una cadena de reparación de celulares quiere que sus 600 tiendas busquen en 5 millones de chunks de guías de reparación y tickets viejos. Un técnico escribe \"líneas verdes tras una caída\".",
          "Viste los vectores en el Paso 2. La máquina que los produce es un <b>encoder</b>: un transformer que lee todo el texto y devuelve un vector, 1,024 números, por chunk o query."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5,000,000"
          },
          {
            "label": "Números por vector",
            "value": "1,024"
          }
        ],
        "flows": [
          "texto",
          "1,024 números"
        ]
      },
      {
        "title": "Cómo aprendió: pares que coinciden",
        "text": [
          "Nadie fijó esos números a mano. El encoder se entrenó con millones de pares que coinciden, como una pregunta y el artículo que la responde. Este <b>entrenamiento contrastivo</b> acerca cada par y aleja los que no coinciden.",
          "Por eso queries y chunks deben usar el mismo modelo: otro modelo tiene otro espacio. Cambiar de modelo obliga a volver a embeber los 5 millones de chunks."
        ],
        "takeaway": "Un solo modelo para chunks y queries. Si lo cambias, vuelves a embeber todo.",
        "flows": [
          "coincide → cerca",
          "no coincide → lejos"
        ],
        "callout": "\"líneas en pantalla tras caída\" ↔ \"cambio de panel OLED\""
      },
      {
        "title": "Una foto puede ser la query",
        "text": [
          "Ahora el técnico solo le toma una foto al celular roto. Un modelo de <b>embeddings de imágenes</b>, entrenado con fotos y sus descripciones, pone imágenes y texto en un mismo espacio.",
          "El vector de la foto cae junto al texto de la Guía 4471, \"cambiar el panel OLED\", así que la guía correcta aparece sin escribir una palabra."
        ],
        "metrics": [
          {
            "label": "Query",
            "value": "foto"
          },
          {
            "label": "Primer resultado",
            "value": "Guía 4471"
          }
        ],
        "flows": [
          "foto",
          "vector"
        ],
        "callout": "Primer resultado: Guía 4471, cambiar el panel OLED"
      },
      {
        "title": "La búsqueda exacta lee cada vector",
        "text": [
          "\"Más cercano\" esconde un costo. La <b>búsqueda exacta</b> (fuerza bruta) compara la query con los 5 millones de vectores: unas 5 mil millones de multiplicaciones, en cada query.",
          "El resultado es perfecto y tarda unos 400 ms. Con 600 tiendas buscando a la vez, las solicitudes se acumulan y el asistente se siente lento."
        ],
        "subs": {
          "vdb": "revisa los 5,000,000"
        },
        "metrics": [
          {
            "label": "Vectores revisados",
            "value": "5,000,000"
          },
          {
            "label": "Latencia",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "query"
        ],
        "callout": "5,000,000 × 1,024 ≈ 5 mil millones de multiplicaciones"
      },
      {
        "title": "Aproximada: sáltate casi todo",
        "text": [
          "La búsqueda de <b>vecinos más cercanos aproximada</b> (ANN) construye un índice una vez y luego revisa solo unos pocos miles de vectores prometedores por query.",
          "Puede perderse un vecino real: del top 100 verdadero encuentra unos 98. A cambio, una búsqueda tarda unos 5 ms en vez de 400. Para un asistente de reparación, el trato es fácil."
        ],
        "takeaway": "ANN cede un poco de recall a cambio de mucha velocidad.",
        "subs": {
          "vdb": "índice ANN · revisa ≈ 2,000"
        },
        "metrics": [
          {
            "label": "Vectores revisados",
            "value": "≈ 2,000"
          },
          {
            "label": "Latencia",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "query"
        ]
      },
      {
        "title": "HNSW: acércate capa por capa",
        "text": [
          "El índice ANN más común es <b>HNSW</b>, un grafo en capas. La capa de arriba, dispersa, une pocos vectores con saltos largos; la de abajo tiene los 5 millones con enlaces cortos.",
          "La query empieza en el punto de entrada, salta al vecino que esté más cerca y baja una capa cuando ninguno lo está. Cada capa acota la búsqueda."
        ],
        "takeaway": "Saltos largos arriba, pasos finos abajo.",
        "metrics": [
          {
            "label": "Vectores revisados",
            "value": "≈ 2,000"
          },
          {
            "label": "Latencia",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "query",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Ajústalo con las queries del cliente",
        "text": [
          "Dos perillas fijan el trato: <code>M</code>, enlaces por vector (más memoria, mejores caminos), y <code>ef</code>, candidatos que se guardan al buscar (más lento, más recall).",
          "Mide el <b>recall@k</b>: del top 10 exacto, ¿cuántos devolvió HNSW? Corre 500 queries reales de las dos formas y elige el <code>ef</code> más chico que alcance la meta, aquí 97 %."
        ],
        "takeaway": "Nunca uses los valores por defecto del índice: mide recall@k con queries reales y elige el ajuste.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99.6 % · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un banco conserva sus 2 millones de vectores guardados, pero empieza a embeber las queries con un modelo más nuevo y mejor. ¿Qué pasa con la búsqueda?",
        "options": [
          "Los resultados mejoran, porque el modelo de queries es mejor",
          "Solo cambia la latencia; los resultados siguen iguales",
          "Los resultados se vuelven casi todos irrelevantes: los vectores de queries y chunks ya no comparten espacio",
          "El recall@10 sube porque ANN es aproximado de todos modos"
        ],
        "why": "Cada modelo tiene sus propias coordenadas. Queries y chunks deben salir del mismo modelo, así que cambiar de modelo obliga a volver a embeber toda la colección."
      },
      {
        "q": "La búsqueda HNSW de un retailer responde en 3 ms, pero el recall@10 en 500 queries de prueba es 88 %. La meta es 97 % y la latencia puede subir hasta 20 ms. ¿Qué pruebas primero?",
        "options": [
          "Subir ef y medir de nuevo el recall@10",
          "Pasar a búsqueda exacta sobre todos los vectores",
          "Volver a dividir cada documento en chunks más chicos",
          "Devolver el top 5 en vez del top 10"
        ],
        "why": "ef fija cuántos candidatos guarda la búsqueda. Sobra margen de latencia, así que cambia parte de ese margen por recall y confírmalo con las mismas queries de prueba."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: cómo divides decide qué encuentras",
    "summary": "Arregla un asistente bancario que cita las tarifas de la tarjeta equivocada cambiando cómo se cortan los documentos.",
    "nodes": {
      "doc": {
        "label": "PDFs de tarjetas",
        "sub": "38 productos · 900 páginas",
        "tag": "datos del cliente"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "cada 400 tokens"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "\"...Tarjeta Platinum. 5. Tarifas y cargos. Las tarifas siguientes aplican a...\""
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "\"| Pago tardío | $39 | Pago devuelto | $29 |...\""
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "\"...cargo por transacción extranjera 2.5%. 6. Recompensas...\""
      },
      "q": {
        "label": "Pregunta",
        "sub": "\"¿Cargo por mora de la Platinum?\""
      },
      "ctxw": {
        "label": "Redactor de contexto",
        "sub": "LLM, una llamada por chunk"
      }
    },
    "edges": {
      "d-c": "dividir",
      "q-2": "¿top 1?",
      "ch-w": "chunk + doc",
      "w-3": "+ 1 línea"
    },
    "steps": [
      {
        "title": "Antes de buscar, alguien decide dónde cortar",
        "text": [
          "Un banco minorista quiere que el asistente de su contact center responda preguntas sobre cargos a partir de los términos de sus 38 productos de tarjetas y préstamos, unas 900 páginas de PDFs.",
          "Nada se embebe completo. Un chunker primero corta cada documento en piezas, y cada pieza se busca por separado. El corte decide lo que una búsqueda puede encontrar."
        ],
        "takeaway": "Un chunk es la unidad de retrieval: debe tener sentido por sí solo.",
        "metrics": [
          {
            "label": "Páginas",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Los chunks de tamaño fijo cortan el significado",
        "text": [
          "La primera versión corta cada 400 tokens, donde sea que caiga. El chunk 212 contiene la tabla de cargos, pero las palabras \"Tarjeta Platinum\" quedaron en el chunk 211.",
          "Al preguntar por el cargo por mora de la Platinum, la búsqueda devuelve un chunk con \"$39\" y sin nombre de producto. No queda mejor rankeado que la tabla de la tarjeta Gold, y el asistente cita la equivocada 1 de cada 4 veces."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "61%"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Una tabla de cargos sin nombre de producto"
      },
      {
        "title": "El overlap ayuda a las oraciones, no a la estructura",
        "text": [
          "Un primer arreglo común es el overlap (solapamiento): cada chunk repite los últimos 60 tokens del anterior, así una oración cortada en un borde aparece completa en algún lado.",
          "Eso rescata oraciones partidas, pero el título está 300 tokens por encima de la tabla, todavía fuera de alcance. El overlap es un seguro barato, no una cura."
        ],
        "subs": {
          "chunker": "400 tokens · 60 de overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunks",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Chunking según la estructura",
        "text": [
          "En su lugar, analiza la estructura del documento: divide por títulos y secciones, y nunca dividas una tabla. Cada chunk lleva su ruta de títulos, como \"Tarjeta Platinum › 5. Cargos › Pago tardío\".",
          "Los PDFs escaneados necesitan OCR primero para que el parser vea los títulos y los bordes de las tablas. Suele ser la parte más lenta de un proyecto real."
        ],
        "takeaway": "Corta donde cortó el autor: secciones, ítems de lista, tablas completas.",
        "subs": {
          "chunker": "por sección, tablas enteras",
          "c1": "Tarjeta Platinum › 4. Intereses › Tasa de compras 24.9%...",
          "c2": "Tarjeta Platinum › 5. Cargos › Pago tardío $39, pago devuelto $29",
          "c3": "Tarjeta Platinum › 5. Cargos › Transacciones extranjeras 2.5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "match"
        ]
      },
      {
        "title": "Contextual retrieval: agrega una línea de contexto",
        "text": [
          "Algunos chunks igual pierden sentido fuera de lugar: \"Este cargo se exonera el primer año\" (¿qué cargo? ¿qué tarjeta?). Así que antes de embeber, un LLM lee cada chunk junto con su documento completo y escribe una oración corta que lo sitúa.",
          "Esa oración se guarda con el chunk, tanto en el índice vectorial como en el de palabras clave. Cuesta una llamada barata a un LLM por chunk al indexar, y el prompt caching sobre el documento mantiene ese costo bajo."
        ],
        "subs": {
          "c3": "[Términos Tarjeta Platinum, 2026, sección cargos] Este cargo se exonera el primer año."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Costo de indexar",
            "value": "≈ $18 una vez"
          }
        ],
        "flows": [
          "chunk",
          "+ contexto"
        ]
      },
      {
        "title": "Elige midiendo, no por regla práctica",
        "text": [
          "Los chunks pequeños coinciden con precisión pero llevan poco contexto; los grandes llevan contexto pero difuminan el embedding y llenan el prompt. Entre 300 y 800 tokens es un punto de partida común.",
          "El FDE lo decide con datos: 100 preguntas reales de registros de llamadas, cada una con el pasaje que la responde, y el recall@5 de cada opción de chunking."
        ],
        "takeaway": "Arma primero un pequeño set de preguntas; así el chunking se vuelve una elección medible.",
        "metrics": [
          {
            "label": "Fijo 400",
            "value": "61%"
          },
          {
            "label": "Por sección",
            "value": "78%"
          },
          {
            "label": "+ línea de contexto",
            "value": "89%"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "La búsqueda sigue devolviendo un chunk con una tabla de cargos que no dice a qué producto pertenece. ¿Qué corrige la causa raíz?",
        "options": [
          "Subir el overlap a 200 tokens",
          "Usar un modelo de embeddings más grande",
          "Dividir según la estructura del documento y adjuntar a cada chunk su ruta de títulos (o una línea de contexto)",
          "Devolver los 20 mejores chunks en vez de los 5 mejores"
        ],
        "why": "Al chunk mismo le falta la información que lo identifica. El chunking por estructura y el contextual retrieval devuelven esa información al chunk."
      }
    ]
  },
  "inverted-index-colbert": {
    "title": "Dos formas más de buscar: índice invertido y ColBERT",
    "summary": "Un retailer de autopartes encuentra SKUs exactos en milisegundos con un índice invertido, y preguntas difusas con vectores por token, a cambio de almacenamiento.",
    "nodes": {
      "clerk": {
        "label": "Vendedor",
        "sub": "\"BP-7731 pastillas traseras\""
      },
      "store": {
        "label": "Todos los chunks",
        "sub": "5,000,000 chunks"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 ids: 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "traseras",
        "sub": "410,000 ids",
        "tag": "posting list"
      },
      "t3": {
        "label": "pastillas",
        "sub": "96,000 ids",
        "tag": "posting list"
      },
      "res": {
        "label": "Coincidencias",
        "sub": "chunks 18802, 90233"
      },
      "mech": {
        "label": "Mecánico",
        "sub": "\"pastillas que no chillen\""
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 tokens → 1 vector"
      },
      "qt1": {
        "label": "traseras",
        "sub": "128 números",
        "tag": "token query"
      },
      "qt2": {
        "label": "pastillas",
        "sub": "128 números",
        "tag": "token query"
      },
      "qt3": {
        "label": "chillido",
        "sub": "128 números",
        "tag": "token query"
      },
      "dt1": {
        "label": "traseras",
        "sub": "128 números",
        "tag": "token chunk"
      },
      "dt2": {
        "label": "pastillas",
        "sub": "128 números",
        "tag": "token chunk"
      },
      "dt3": {
        "label": "cerámica",
        "sub": "128 números",
        "tag": "token chunk"
      },
      "dt4": {
        "label": "ruido",
        "sub": "128 números",
        "tag": "token chunk"
      },
      "score": {
        "label": "Score del chunk",
        "sub": "0.97 + 0.95 + 0.81 = 2.73"
      },
      "disk": {
        "label": "Tamaño del índice",
        "sub": "≈ 380 GB sin comprimir"
      }
    },
    "edges": {
      "c-s": "leer cada chunk",
      "c-2": "buscar",
      "2-r": "intersecar",
      "m-v": "coseno 0.62",
      "x1": "0.97",
      "x2": "0.95",
      "x3": "0.81"
    },
    "groups": {
      "qg": "Query · 3 vectores",
      "dg": "Chunk 4021 · 380 vectores"
    },
    "steps": [
      {
        "title": "Leer 5 millones de chunks por pregunta",
        "text": [
          "Un retailer de autopartes indexa 5 millones de chunks de catálogos y guías de compatibilidad. Un vendedor escribe \"BP-7731 pastillas traseras\".",
          "La forma ingenua de encontrar palabras exactas es leer cada chunk y revisarlo. Eso tarda unos 4 segundos por búsqueda, y en el mostrador hay fila. La búsqueda por palabras clave debe hacer algo más listo."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5,000,000"
          },
          {
            "label": "Escaneo total",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "escaneo"
        ]
      },
      {
        "title": "Dale la vuelta: palabra → lista de chunks",
        "text": [
          "Al indexar, construye un <b>índice invertido</b>: un diccionario que va de cada palabra a los ids de los chunks que la contienen. Es el índice al final del libro, no el libro.",
          "Ahora la query hace tres búsquedas en el diccionario, una por palabra, y nunca abre un chunk."
        ],
        "metrics": [
          {
            "label": "Búsquedas",
            "value": "3"
          },
          {
            "label": "Chunks abiertos",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "traseras",
          "pastillas"
        ]
      },
      {
        "title": "Interseca las listas, empezando por la más corta",
        "text": [
          "La lista de ids de cada palabra es su <b>posting list</b>. \"bp-7731\" tiene solo 3 ids, así que revisas solo esos 3 contra las listas de \"traseras\" y \"pastillas\". Sobreviven dos: los chunks 18802 y 90233.",
          "Explícale al cliente: por eso BM25 acierta SKUs, códigos y nombres en unos 3 ms."
        ],
        "takeaway": "IDs exactos, códigos, nombres: un índice invertido los encuentra rápido y nunca se salta una coincidencia.",
        "metrics": [
          {
            "label": "Escaneo total",
            "value": "≈ 4 s"
          },
          {
            "label": "Búsqueda en índice",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 ids",
          null,
          null
        ]
      },
      {
        "title": "\"Que no chillen\": ninguna palabra en común",
        "text": [
          "Un mecánico pide \"pastillas traseras que no chillen\". El chunk correcto dice \"el compuesto cerámico reduce el ruido de frenos en ejes traseros\": no dice \"chillido\" en ningún lado, así que las palabras clave no lo encuentran.",
          "La búsqueda vectorial lo intenta, pero el chunk 4021 está comprimido en un <b>solo vector</b> para sus 380 tokens. El detalle del ruido se diluye entre los temas, y queda en el puesto 23."
        ],
        "metrics": [
          {
            "label": "Puesto del chunk 4021",
            "value": "#23"
          }
        ],
        "flows": [
          "vector query"
        ],
        "callout": "\"...el compuesto cerámico reduce el ruido de frenos en ejes traseros...\""
      },
      {
        "title": "Guarda un vector por token",
        "text": [
          "ColBERT conserva el detalle: guarda un vector chico (128 números) por cada token del chunk, moldeado por las palabras de alrededor. La query también recibe uno por token.",
          "Query y chunk siguen separados hasta el momento de buscar. Eso es <b>late interaction</b>: solo se encuentran al final."
        ],
        "metrics": [
          {
            "label": "Vectores del chunk 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Cada token de la query busca su mejor pareja",
        "text": [
          "Para cada token de la query, toma su mayor similitud con cualquier token del chunk. Eso es <b>MaxSim</b>. \"chillido\" saca 0.81 contra \"ruido\", su mejor pareja, y solo 0.41 contra \"cerámica\".",
          "Suma los tres mejores scores: 2.73. Cada palabra de la pregunta tiene que estar cubierta en algún lado, así que el chunk 4021 sube del #23 al #2."
        ],
        "takeaway": "Late interaction: score = suma, por cada token de la query, del token del chunk que mejor coincide.",
        "metrics": [
          {
            "label": "Score del chunk",
            "value": "2.73"
          },
          {
            "label": "Puesto del chunk 4021",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "La cuenta del almacenamiento",
        "text": [
          "La precisión tiene precio. Un vector por chunk son unos 20 GB para 5M de chunks. Uno por token, con unos 300 tokens por chunk, son unos 380 GB. La <b>compresión</b> de los vectores por token lo baja a unos 60 GB.",
          "Tu consejo: índice invertido para IDs exactos, late interaction donde el matiz vale la pena, un solo vector cuando manda el presupuesto."
        ],
        "takeaway": "Códigos → índice invertido; matices → late interaction; siempre calcula el costo del índice antes de prometerlo.",
        "subs": {
          "disk": "≈ 380 GB sin comprimir · ≈ 60 GB comprimido"
        },
        "metrics": [
          {
            "label": "1 vector / chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 vector / token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Comprimido",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una cadena de farmacias busca en 2 millones de chunks códigos exactos de medicamentos como \"NDC 0093-7146\". Las respuestas suelen traer un código parecido pero equivocado. ¿Qué agregas primero?",
        "options": [
          "ColBERT, porque es más preciso que un solo vector",
          "Un modelo de embeddings más grande",
          "Un índice invertido (búsqueda por palabras clave) sobre los chunks",
          "Más solapamiento entre chunks"
        ],
        "why": "Los identificadores exactos son justo para lo que existe un índice invertido: la posting list de ese código tiene exactamente los chunks que lo contienen, nada parecido."
      },
      {
        "q": "El índice de un solo vector de una aseguradora pesa 40 GB. Piden pasar a late interaction \"para mejor recall\". ¿Qué les dices primero?",
        "options": [
          "El almacenamiento crece unas 10–100×, así que mide la ganancia de recall y calcula el costo del índice primero",
          "Será más chico, porque cada vector por token es más corto",
          "No cambia nada salvo la calidad de búsqueda",
          "Solo funciona con queries de palabras clave"
        ],
        "why": "Los vectores por token multiplican el número de vectores por los tokens de cada chunk. La compresión ayuda, pero sigue siendo un costo real que hay que justificar con ganancias medidas."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Búsqueda híbrida y reranking",
    "summary": "Combina búsqueda por palabras clave y vectorial con reciprocal rank fusion, y deja que un reranker elija los cinco finales.",
    "nodes": {
      "tech": {
        "label": "Técnico de campo",
        "sub": "\"E-4417 en bomba HX-200\""
      },
      "dense": {
        "label": "Búsqueda densa",
        "sub": "significado · vector db",
        "tag": "vectorial"
      },
      "bm25": {
        "label": "Búsqueda BM25",
        "sub": "palabras exactas · índice invertido",
        "tag": "keyword"
      },
      "rrf": {
        "label": "Fusión (RRF)",
        "sub": "une dos rankings"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 es el #1"
      }
    },
    "edges": {
      "t-d": "query",
      "t-b": "query",
      "b-r": "top 50",
      "d-r": "top 50",
      "r-rr": "50 unidos",
      "rr-t": "mejores 5"
    },
    "steps": [
      {
        "title": "Una consulta llena de códigos",
        "text": [
          "Un fabricante de bombas industriales les da a sus 600 técnicos de campo un asistente de búsqueda sobre 8,000 manuales y boletines de servicio. Los técnicos escriben cosas como \"E-4417 en bomba HX-200, la presión cae tras 10 min\".",
          "La respuesta es el boletín de servicio SB-2291, que menciona E-4417 exactamente una vez."
        ],
        "metrics": [
          {
            "label": "Búsquedas / semana",
            "value": "4,000"
          },
          {
            "label": "Documentos",
            "value": "8,000"
          }
        ]
      },
      {
        "title": "La búsqueda densa encuentra el tema, no el código",
        "text": [
          "La búsqueda vectorial compara significados. Devuelve sin problema diez documentos sobre pérdida de presión hidráulica en bombas, pero para un embedding \"E-4417\" es solo un par de tokens raros, así que SB-2291 queda en el puesto 38.",
          "La búsqueda densa es excelente con paráfrasis (\"no levanta presión\" ≈ \"la presión cae\") y débil con identificadores exactos: códigos de error, números de pieza, nombres."
        ],
        "subs": {
          "dense": "SB-2291 en el puesto 38"
        },
        "flows": [
          "P"
        ],
        "callout": "#1 \"Pérdida de presión en bombas centrífugas\" (genérico)"
      },
      {
        "title": "BM25 encuentra las palabras exactas",
        "text": [
          "BM25 es la búsqueda clásica por palabras clave sobre un índice invertido: un mapa de cada palabra a los documentos que la contienen. Puntúa los documentos según cuántas veces aparecen las palabras de la consulta, dando más peso a las palabras raras.",
          "\"E-4417\" aparece en solo 3 de 8,000 documentos, así que pesa mucho, y SB-2291 vuelve en el puesto 1. Pero BM25 no encuentra paráfrasis que no comparten palabras con la consulta."
        ],
        "takeaway": "La búsqueda sparse (palabras clave) y la densa (significado) fallan en consultas distintas.",
        "subs": {
          "bm25": "SB-2291 en el puesto 1"
        },
        "metrics": [
          {
            "label": "Docs con \"E-4417\"",
            "value": "3 de 8,000"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Corre ambas y fusiona con RRF",
        "text": [
          "La búsqueda híbrida corre ambas y une las listas. Los puntajes no son comparables (BM25 puede decir 14.2, el coseno dice 0.81), así que la <b>reciprocal rank fusion</b> ignora los puntajes y usa solo las posiciones: cada documento recibe <code>1/(60 + rank)</code> de cada lista, sumados.",
          "Un documento que queda bien en ambas listas sube al tope; uno que es #1 en una sola lista igual se mantiene cerca del tope."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64% → 81%"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.027"
      },
      {
        "title": "Un reranker lee consulta y documento juntos",
        "text": [
          "Las búsquedas de primera etapa son rápidas porque comparan vectores o listas de palabras precalculados. Un <b>reranker</b> (un cross-encoder) es más lento pero más preciso: lee la consulta y cada candidato juntos y puntúa qué tan bien ese pasaje responde esa consulta.",
          "Demasiado lento para 8,000 documentos, bien para 50: aquí unos 120 ms. SB-2291 pasa del #3 al #1."
        ],
        "metrics": [
          {
            "label": "Tiempo de rerank",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Solo los cinco mejores llegan al prompt",
        "text": [
          "El LLM recibe cinco pasajes, con el boletín primero. Los prompts más cortos son más baratos y dejan menos espacio para que el modelo tome el pasaje equivocado.",
          "El patrón para recordar: primero barato y amplio (recupera 50 con búsqueda híbrida), después caro y preciso (rerank a 5)."
        ],
        "takeaway": "Recupera amplio con búsqueda híbrida, luego haz rerank para acotar.",
        "metrics": [
          {
            "label": "Solo densa",
            "value": "64%"
          },
          {
            "label": "Híbrida",
            "value": "81%"
          },
          {
            "label": "Híbrida + rerank",
            "value": "90%"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Por qué la reciprocal rank fusion usa posiciones en vez de los puntajes crudos de BM25 y de la búsqueda vectorial?",
        "options": [
          "Las posiciones son más rápidas de calcular",
          "Los dos puntajes están en escalas distintas y no se pueden sumar directamente",
          "Las bases vectoriales no devuelven puntajes crudos",
          "RRF necesita enteros para funcionar"
        ],
        "why": "Un puntaje BM25 de 14 y una similitud coseno de 0.8 significan cosas distintas. Las posiciones ponen ambas listas en igualdad de condiciones."
      },
      {
        "q": "¿Por qué no correr el reranker directamente sobre los 8,000 documentos?",
        "options": [
          "Sería demasiado lento: tiene que leer la consulta con cada documento",
          "Los rerankers solo aceptan 50 entradas",
          "Empeoraría el recall",
          "Los rerankers no pueden leer códigos de error"
        ],
        "why": "Los cross-encoders puntúan cada par consulta–documento desde cero, así que se usan sobre una lista corta de candidatos de una búsqueda rápida de primera etapa."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting y agentic RAG",
    "summary": "Cuando una búsqueda no basta: reescribe la pregunta, divídela y deja que un agente busque hasta tener la evidencia.",
    "nodes": {
      "emp": {
        "label": "Empleado",
        "sub": "\"Me mudo a Berlín en marzo. ¿Qué pasa con mi licencia parental y el beneficio de transporte?\""
      },
      "plan": {
        "label": "Servicio RAG",
        "sub": "embebe toda la pregunta"
      },
      "q1": {
        "label": "Subconsulta 1",
        "sub": "licencia parental Alemania"
      },
      "q2": {
        "label": "Subconsulta 2",
        "sub": "licencia parental al cambiar de país"
      },
      "q3": {
        "label": "Subconsulta 3",
        "sub": "beneficio transporte oficina Berlín"
      },
      "wiki": {
        "label": "Wiki de RR. HH.",
        "sub": "2,400 páginas"
      },
      "ben": {
        "label": "Tabla de beneficios",
        "sub": "SQL · por oficina"
      }
    },
    "edges": {
      "e-p": "pregunta",
      "p-w": "una búsqueda",
      "3-b": "SQL",
      "b-3": "solo EE. UU.",
      "3-w2": "reintento",
      "p-e": "respuesta + 4 fuentes"
    },
    "steps": [
      {
        "title": "Una pregunta, una búsqueda, media respuesta",
        "text": [
          "Una empresa de 9,000 personas despliega un asistente de RR. HH. Un empleado envía un mensaje que contiene dos preguntas: qué pasa con la licencia parental tras mudarse a Berlín, y si el beneficio de transporte sigue aplicando.",
          "El pipeline básico embebe todo el mensaje y corre una sola búsqueda. Los cuatro resultados son sobre la logística de la mudanza. La licencia parental y el transporte nunca aparecen."
        ],
        "metrics": [
          {
            "label": "Subpreguntas resueltas",
            "value": "0 de 2"
          }
        ],
        "flows": [
          "P",
          "1 query"
        ],
        "callout": "Top 4: checklist de mudanza, viáticos, FAQ de visas, envío"
      },
      {
        "title": "Reescribe en consultas enfocadas",
        "text": [
          "Agrega un paso de <b>query rewriting</b> (reescritura de consultas): un LLM convierte el mensaje en consultas de búsqueda independientes y específicas. Resuelve \"mi\" y \"allá\" usando lo que sabe (el empleado está en la oficina de Londres), y divide un mensaje en varias consultas.",
          "Esto es <b>multi-query retrieval</b>: corre cada consulta y luego une y deduplica los resultados."
        ],
        "subs": {
          "plan": "el LLM reescribe en 3 queries"
        },
        "metrics": [
          {
            "label": "Subpreguntas resueltas",
            "value": "1 de 2"
          }
        ]
      },
      {
        "title": "HyDE: busca con un borrador de respuesta",
        "text": [
          "Las preguntas y las páginas de políticas se escriben distinto. <b>HyDE</b> le pide al LLM que primero redacte una respuesta plausible y luego busca con el embedding de ese borrador, que se lee como una página de política.",
          "El borrador puede tener detalles inventados. No importa: solo se usa para encontrar documentos reales y nunca se le muestra al empleado."
        ],
        "subs": {
          "q1": "borrador: \"Los empleados trasladados a Alemania conservan su derecho a licencia y...\""
        },
        "flows": [
          "borrador"
        ]
      },
      {
        "title": "Agentic RAG: deja que el modelo dirija la búsqueda",
        "text": [
          "Algunas respuestas no están en la wiki. Los beneficios de transporte viven en una tabla de beneficios por oficina que requiere una consulta SQL, no una búsqueda vectorial.",
          "En <b>agentic RAG</b> el LLM recibe herramientas de búsqueda en vez de un pipeline fijo: <code>search_wiki</code>, <code>query_benefits</code>. Decide qué fuente usar para cada subpregunta."
        ],
        "subs": {
          "plan": "agente: planear → buscar → verificar",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Tools",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Revisa la evidencia, busca otra vez",
        "text": [
          "El agente lee lo que volvió. La fila del beneficio de transporte dice \"solo oficinas de EE. UU.\", así que no se detiene ahí; reescribe la consulta como \"subsidio de movilidad Alemania\" y encuentra el equivalente en Berlín: un pase mensual de transporte de €63.",
          "Se detiene cuando cada subpregunta tiene una fuente, o tras un presupuesto fijo de 6 búsquedas, lo que ocurra primero."
        ],
        "takeaway": "El agentic RAG es un loop: buscar, leer, decidir si buscar de nuevo.",
        "subs": {
          "q3": "reintento: \"subsidio movilidad Alemania\""
        },
        "metrics": [
          {
            "label": "Búsquedas usadas",
            "value": "4 de 6"
          }
        ],
        "flows": [
          "no es",
          "reintento"
        ]
      },
      {
        "title": "Mejores respuestas, a un precio",
        "text": [
          "El empleado recibe ambas respuestas con cuatro fuentes citadas. El costo: 5 llamadas al LLM en vez de 1, y unos 7 segundos en vez de 2.",
          "En la práctica el FDE rutea: las preguntas simples de un solo tema van por el pipeline básico, y solo las complejas van al agente."
        ],
        "takeaway": "Rutea según la dificultad: RAG básico para preguntas simples, agentic RAG para las difíciles.",
        "metrics": [
          {
            "label": "Subpreguntas resueltas",
            "value": "2 de 2"
          },
          {
            "label": "Latencia",
            "value": "2 s → 7 s"
          },
          {
            "label": "Llamadas LLM",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un mensaje de usuario contiene dos preguntas no relacionadas y el retrieval solo encuentra documentos para una. ¿Qué ayuda más?",
        "options": [
          "Subir top-k de 4 a 40",
          "Reescribir el mensaje en consultas separadas y enfocadas, y recuperar para cada una",
          "Usar una ventana de contexto más larga",
          "Bajar el umbral de similitud"
        ],
        "why": "Un solo embedding de un mensaje con dos temas cae entre ambos temas. Las consultas separadas caen cada una en su propio tema."
      },
      {
        "q": "¿Cuál es el principal costo del agentic RAG frente a un pipeline fijo?",
        "options": [
          "No puede citar fuentes",
          "Más llamadas al LLM, así que más latencia y costo por pregunta",
          "Solo funciona con datos SQL",
          "Necesita fine-tuning"
        ],
        "why": "Cada plan, decisión de búsqueda y verificación es otra llamada al modelo; por eso las preguntas simples deben ir por el camino más barato."
      }
    ]
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG y RAG sin vectores",
    "summary": "Preguntas de un fabricante que la búsqueda vectorial top 5 no puede responder: sigue un grafo de conocimiento, o lee el índice del documento.",
    "nodes": {
      "team": {
        "label": "Equipo de ops",
        "sub": "hace las preguntas"
      },
      "vec": {
        "label": "Búsqueda vectorial",
        "sub": "top 5 chunks",
        "tag": "vector db"
      },
      "docs": {
        "label": "Documentos de ops",
        "sub": "4,200 archivos",
        "tag": "datos del cliente"
      },
      "ext": {
        "label": "Extractor LLM",
        "sub": "una pasada por doc"
      },
      "kg": {
        "label": "Grafo de conocimiento",
        "sub": "≈ 50,000 entidades",
        "tag": "grafo"
      },
      "ship": {
        "label": "Envíos atrasados",
        "sub": "12 este mes"
      },
      "po": {
        "label": "Pedidos",
        "sub": "31 vinculados"
      },
      "sup": {
        "label": "Proveedores",
        "sub": "4 encontrados"
      },
      "comm": {
        "label": "Comunidades",
        "sub": "7 clusters, resumidos",
        "tag": "grafo"
      },
      "toc": {
        "label": "Contrato de suministro",
        "sub": "280 páginas",
        "tag": "datos del cliente"
      },
      "sec": {
        "label": "Sección 14",
        "sub": "Entregas"
      },
      "page": {
        "label": "Página 212",
        "sub": "§14.3 multa por atraso",
        "tag": "página"
      }
    },
    "edges": {
      "t-v": "pregunta",
      "d-x": "cada doc",
      "x-k": "hechos",
      "k-s": "empieza aquí",
      "s-p": "lleva",
      "p-u": "pedido a",
      "u-t": "respuesta",
      "k-c": "agrupar",
      "c-t": "resúmenes",
      "t-c": "leer índice",
      "c-s": "elegir §14",
      "s-pg": "abrir p. 212"
    },
    "steps": [
      {
        "title": "\"¿Qué proveedores están detrás de los envíos atrasados?\"",
        "text": [
          "El equipo de operaciones de un fabricante tiene 4,200 documentos: registros de envíos, órdenes de compra, correos de proveedores. Preguntan qué proveedores están ligados a los 12 envíos atrasados de este mes.",
          "La búsqueda vectorial devuelve los 5 chunks que más suenan a \"envío atrasado\": todos registros de envíos. Los nombres de proveedores están en las órdenes de compra, así que solo aparece 1 de 4 proveedores."
        ],
        "metrics": [
          {
            "label": "Proveedores encontrados",
            "value": "1 de 4"
          }
        ],
        "flows": [
          "P"
        ],
        "callout": "Top 5: cinco registros de envíos, un solo proveedor nombrado"
      },
      {
        "title": "Indexa una vez: un LLM anota los hechos",
        "text": [
          "En <b>GraphRAG</b>, un LLM lee cada documento una vez y extrae entidades y cómo se conectan: el envío SH-1042 lleva el pedido PO-77, PO-77 se pidió a Nordbolt. Esos hechos forman un grafo de conocimiento.",
          "Este es el precio: unas 4,200 llamadas al LLM y varias horas, ≈ $300, donde solo embeber cuesta ≈ $5."
        ],
        "takeaway": "GraphRAG paga por adelantado: una pasada del LLM sobre cada documento.",
        "metrics": [
          {
            "label": "Índice de grafo",
            "value": "≈ $300"
          },
          {
            "label": "Solo embeber",
            "value": "≈ $5"
          }
        ],
        "flows": [
          "doc",
          "hechos"
        ],
        "callout": "PO-77 → pedido a → Nordbolt"
      },
      {
        "title": "Sigue las aristas, no la similitud",
        "text": [
          "Ahora la pregunta es un recorrido por el grafo: empieza en los 12 envíos atrasados, sigue \"lleva\" hasta 31 pedidos, sigue \"pedido a\" hasta 4 proveedores.",
          "Es una pregunta <b>multi-hop</b>: la respuesta une hechos de tres tipos de documentos. No hace falta suerte en el ranking; se encuentra cada proveedor que está en un camino."
        ],
        "takeaway": "Las preguntas que conectan hechos entre documentos siguen aristas, no la similitud del top 5.",
        "metrics": [
          {
            "label": "Proveedores encontrados",
            "value": "4 de 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "\"¿Cuáles son nuestros principales riesgos de suministro?\"",
        "text": [
          "El COO hace una pregunta de panorama general. Ningún grupo de 5 chunks tiene esa respuesta. Al indexar, GraphRAG agrupa las entidades muy conectadas en 7 clusters y le pide a un LLM que escriba <b>resúmenes de comunidad</b> para cada uno.",
          "La respuesta se arma con esos 7 resúmenes, así que cubre toda la colección, no una muestra con suerte."
        ],
        "flows": [
          "7",
          "resúmenes"
        ],
        "callout": "\"Acero báltico: 3 proveedores, 9 de los 12 envíos atrasados\""
      },
      {
        "title": "Sin vectores: lee el índice como una persona",
        "text": [
          "Siguiente: \"¿Cuál es la multa por entrega tardía de Nordbolt?\" Está en un contrato de 280 páginas. En el <b>RAG sin vectores</b> no hay embeddings ni base vectorial: el LLM lee el índice, elige la sección 14 y luego abre la página 212.",
          "Tres llamadas chicas al LLM, y la cita es un número de página real."
        ],
        "metrics": [
          {
            "label": "Embeddings",
            "value": "0"
          },
          {
            "label": "Llamadas al LLM",
            "value": "3"
          }
        ],
        "flows": [
          "índice",
          "§14",
          "p. 212"
        ],
        "callout": "§14.3: 0.5 % del valor del pedido por día de atraso, máx. 10 %"
      },
      {
        "title": "Elige el retrieval según la pregunta",
        "text": [
          "Lo que le dices al cliente: los vectores son una herramienta, no un requisito. Búsquedas en texto desordenado: vectores. Vínculos entre muchos documentos: un grafo. Manuales y contratos largos y bien estructurados: navega la estructura. IDs y números exactos: <b>búsqueda por palabras clave o SQL</b>."
        ],
        "takeaway": "Pregúntate \"¿qué tipo de pregunta es esta?\" antes de recurrir a embeddings.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "grafo"
          },
          {
            "label": "Panorama",
            "value": "resúmenes"
          },
          {
            "label": "Un doc largo",
            "value": "índice"
          }
        ],
        "flows": [
          "temas",
          "cláusula"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una inmobiliaria pregunta: \"¿Qué dice la cláusula 9.2 de este contrato de arriendo de 400 páginas sobre el subarriendo?\" ¿Qué retrieval encaja mejor?",
        "options": [
          "Construir un índice GraphRAG sobre todos sus contratos",
          "Dejar que el LLM siga el índice del contrato hasta la cláusula 9.2",
          "Dividir y embeber el contrato, y luego enviar los 5 mejores chunks",
          "Hacer fine-tuning de un modelo con el contrato"
        ],
        "why": "Un documento largo y bien estructurado, y un número de cláusula conocido: seguir su estructura lleva a la sección exacta y la cita, sin construir ningún índice."
      },
      {
        "q": "Una farmacéutica pregunta, sobre 9,000 reportes: \"¿Qué centros de ensayo comparten un investigador con centros que reportaron desviaciones del protocolo?\" ¿Qué ayuda más?",
        "options": [
          "Subir el top-k de 5 a 50",
          "Navegar el índice de cada reporte",
          "Usar un modelo de embeddings más grande",
          "Extraer centros, investigadores y desviaciones a un grafo de conocimiento y seguir los vínculos"
        ],
        "why": "La respuesta es una cadena de vínculos repartida en muchos documentos. Un grafo sigue los vínculos; la búsqueda por similitud solo encuentra pasajes que suenan parecido."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Dos cachés que hacen RAG más barato y rápido",
    "summary": "El bot de soporte de un retailer deja de volver a embeber texto que no cambió y de responder otra vez la misma pregunta, y aprende dónde puede mentir un caché semántico.",
    "nodes": {
      "reindex": {
        "label": "Re-indexado nocturno",
        "sub": "200,000 chunks"
      },
      "ecache": {
        "label": "Caché de embeddings",
        "sub": "hash(texto + modelo) → vector",
        "tag": "caché"
      },
      "embed": {
        "label": "Modelo de embeddings",
        "sub": "embed-v3 · pago por llamada"
      },
      "user": {
        "label": "Comprador",
        "sub": "\"¿Dónde está mi pedido?\"",
        "tag": "cliente"
      },
      "app": {
        "label": "Servicio RAG",
        "sub": "tu código"
      },
      "rag": {
        "label": "Retrieval + LLM",
        "sub": "≈ 2 s · ≈ $0.01 por pregunta"
      },
      "scache": {
        "label": "Caché semántico",
        "sub": "vector query → respuesta",
        "tag": "caché"
      },
      "rules": {
        "label": "Reglas del caché",
        "sub": "umbral ajustado con logs · claves por usuario · TTL 24 h · sin acciones"
      }
    },
    "edges": {
      "r-e": "buscar",
      "e-m": "solo si falla",
      "u-a": "pregunta",
      "a-u": "respuesta",
      "a-r": "RAG completo",
      "a-e": "embeber",
      "a-s": "¿parecida?",
      "s-a": "respuesta guardada"
    },
    "steps": [
      {
        "title": "\"Nuestro bot es lento y la cuenta no para de crecer\"",
        "text": [
          "El bot de soporte de una tienda online responde 40,000 preguntas al día. Cada una se embebe, se busca y la responde el LLM: unos 2 segundos y unos $0.01.",
          "Cada noche, además, un job vuelve a embeber todo el centro de ayuda: 200,000 chunks. Casi todo ese trabajo repite lo que se hizo ayer."
        ],
        "metrics": [
          {
            "label": "Preguntas / día",
            "value": "40,000"
          },
          {
            "label": "Latencia",
            "value": "≈ 2 s"
          },
          {
            "label": "Costo LLM / día",
            "value": "≈ $400"
          }
        ],
        "flows": [
          "P",
          "P",
          null,
          "respuesta"
        ]
      },
      {
        "title": "Re-indexa sin volver a embeber",
        "text": [
          "Agrega un <b>caché de embeddings</b>: antes de llamar al modelo, busca el hash del texto del chunk más el nombre del modelo. Mismo texto, mismo modelo, mismo vector.",
          "Anoche solo se editaron 1,200 chunks. Esos fallan en el caché y se embeben; los otros 198,800 salen directo del caché."
        ],
        "takeaway": "Texto sin cambios + modelo sin cambios = ninguna llamada nueva de embedding.",
        "subs": {
          "reindex": "200,000 chunks · 1,200 editados"
        },
        "metrics": [
          {
            "label": "Llamadas embed / noche",
            "value": "200,000 → 1,200"
          }
        ],
        "flows": [
          "chunk",
          "falla"
        ]
      },
      {
        "title": "Las preguntas repetidas también se saltan el embed",
        "text": [
          "El mismo caché sirve a las queries en vivo. \"¿Dónde está mi pedido?\" llega unas 3,000 veces al día, palabra por palabra. Después de la primera vez, su vector es un <b>cache hit</b>: una búsqueda de 1 ms en vez de una llamada por red.",
          "El paso de embed es chico, pero está en cada solicitud."
        ],
        "metrics": [
          {
            "label": "Misma frase / día",
            "value": "≈ 3,000"
          },
          {
            "label": "Embed con hit",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "P",
          "hash",
          "vector"
        ],
        "callout": "hash(\"¿dónde está mi pedido?\" + embed-v3) → hit"
      },
      {
        "title": "¿Nuevo modelo de embeddings? Empieza de cero",
        "text": [
          "El equipo sube a embed-v4. Sus vectores viven en otro espacio, así que mezclarlos con los viejos de v3 rompería la búsqueda en silencio.",
          "Como el nombre del modelo es parte de la clave, cada búsqueda falla y el índice se reconstruye una vez. Eso es <b>invalidación</b>: el caché se vacía solo, por la razón correcta."
        ],
        "takeaway": "Pon el nombre del modelo en la clave del caché, o los vectores viejos se cuelan en un índice nuevo.",
        "subs": {
          "embed": "embed-v4 · nuevo espacio vectorial"
        },
        "metrics": [
          {
            "label": "Llamadas embed hoy",
            "value": "200,000"
          }
        ],
        "flows": [
          "chunk",
          "falla"
        ]
      },
      {
        "title": "Mismo significado, misma respuesta, sin LLM",
        "text": [
          "Ahora la ganancia grande. Un <b>caché semántico</b> guarda el vector de cada pregunta junto a la respuesta final. \"¿Dónde anda mi paquete?\" saca 0.97 contra el \"¿Dónde está mi pedido?\" guardado.",
          "Eso supera el umbral de 0.95, así que la respuesta guardada vuelve en unos 20 ms, sin retrieval y sin llamar al LLM."
        ],
        "subs": {
          "user": "\"¿Dónde anda mi paquete?\""
        },
        "metrics": [
          {
            "label": "Latencia",
            "value": "2 s → 20 ms"
          },
          {
            "label": "Costo con hit",
            "value": "$0"
          }
        ],
        "flows": [
          "P",
          "vector",
          "0.97 ✓",
          "respuesta"
        ]
      },
      {
        "title": "Parecido no es lo mismo",
        "text": [
          "Un comprador escribe \"No cancelen mi pedido\". Saca 0.96 contra el \"Cancelen mi pedido\" guardado, porque las palabras son casi idénticas. El caché devuelve la respuesta de cancelación. Eso es un <b>falso hit</b>.",
          "Las respuestas personales se filtran igual: el número de rastreo de Ana nunca debe llegarle a Beto."
        ],
        "subs": {
          "user": "\"No cancelen mi pedido\""
        },
        "metrics": [
          {
            "label": "Similitud",
            "value": "0.96"
          }
        ],
        "flows": [
          "P",
          "0.96 ✗",
          "errónea"
        ],
        "callout": "Guardada: \"Tu pedido fue cancelado.\""
      },
      {
        "title": "Vende el ahorro, muestra el riesgo",
        "text": [
          "Fija las reglas antes de activarlo: ajusta el umbral con pares reales de los logs, usa claves por usuario para respuestas personales, sáltate el caché en acciones como cancelar o reembolsar, y dale a cada entrada un <b>TTL</b> (24 horas) para que las respuestas viejas expiren.",
          "Luego muéstrale al cliente ambos números: tasa de hits y dinero ahorrado, junto a la tasa de hits erróneos."
        ],
        "takeaway": "Cachea vectores sin miedo; cachea respuestas con cuidado, y reporta la tasa de hits junto a la de hits erróneos.",
        "subs": {
          "user": "\"¿Dónde está mi pedido?\""
        },
        "metrics": [
          {
            "label": "Tasa de hits",
            "value": "30 %"
          },
          {
            "label": "Ahorro / día",
            "value": "≈ $120"
          },
          {
            "label": "Hits erróneos",
            "value": "≈ 0.2 %"
          }
        ],
        "flows": [
          "vector",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un banco agrega un caché semántico a su bot de FAQ. Un cliente escribe \"Por favor NO cierren mi cuenta\" y recibe \"Se inició el cierre de tu cuenta.\" ¿Cuál es la mejor solución?",
        "options": [
          "Bajar el umbral de 0.95 a 0.85 para que más preguntas den hit",
          "Acortar el TTL de 24 horas a 1 hora",
          "Saltarse el caché en solicitudes de acción y ajustar el umbral con pares reales de preguntas de los logs",
          "Quitar también el caché de embeddings"
        ],
        "why": "Las negaciones casi no mueven un embedding, así que dos frases casi iguales pueden significar lo opuesto. Las acciones deben saltarse el caché, y el umbral debe salir de pares reales, no de una suposición."
      },
      {
        "q": "Un equipo cambia a un nuevo modelo de embeddings, pero la clave de su caché de embeddings es solo el hash del texto del chunk. ¿Qué pasa en el siguiente re-indexado?",
        "options": [
          "Cada chunk se vuelve a embeber con el nuevo modelo",
          "Se reutilizan vectores del modelo viejo junto a vectores de queries del nuevo, y la calidad de búsqueda cae sin ningún error",
          "La base vectorial rechaza los vectores viejos",
          "Nada: los embeddings del mismo texto son idénticos entre modelos"
        ],
        "why": "Cada modelo tiene su propio espacio vectorial. Sin el nombre del modelo en la clave, el caché sigue sirviendo vectores del espacio viejo."
      }
    ]
  }
});
