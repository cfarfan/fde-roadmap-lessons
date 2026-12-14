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
          "RAG (retrieval-augmented generation) lo resuelve sin entrenar nada: primero encuentra los pasajes relevantes y luego se los entrega al modelo junto con la pregunta."
        ],
        "takeaway": "RAG = primero busca, luego responde con lo que encontraste."
      },
      {
        "title": "Indexa una vez: dividir, embeber, guardar",
        "text": [
          "Por adelantado, un chunker divide cada página en pasajes de unos cientos de tokens. Un modelo de embeddings convierte cada pasaje en un vector: una lista de números donde los significados similares quedan cerca.",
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
          "Un agente de soporte pregunta: \"¿Un cliente puede cancelar después de 30 días?\" La solicitud va a tu servicio RAG, el código que un FDE suele escribir en el sitio del cliente."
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
          "Los cuatro chunks que mejor coinciden se pegan en el prompt junto a la pregunta, con una instrucción: responde solo con estos pasajes y cítalos."
        ],
        "flows": [
          "4 chunks"
        ],
        "callout": "Política de cancelación §4.2, FAQ #118, ticket 88213, términos p.3"
      },
      {
        "title": "El LLM responde a partir de los pasajes",
        "text": [
          "El modelo lee la pregunta y los pasajes recuperados y escribe una respuesta que señala sus fuentes. No está recordando datos de entrenamiento; está leyendo lo que le diste."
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
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.026"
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
          "El agente lee lo que volvió. La fila del beneficio de transporte dice \"solo oficinas de EE. UU.\", así que no se detiene ahí; reescribe la consulta como \"subsidio de movilidad Alemania\" y encuentra el equivalente en Berlín: un pase mensual de transporte de €49.",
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
  }
});
