// Español: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "agent-harness": {
    "title": "El harness: todo lo que rodea al modelo",
    "summary": "Construye el loop, el contexto, las tools, los permisos y las verificaciones que convierten un LLM en un agente confiable.",
    "nodes": {
      "user": {
        "label": "Analista de ops",
        "sub": "\"¿Por qué hay 40 pedidos detenidos en Memphis?\""
      },
      "loop": {
        "label": "Loop del agente",
        "sub": "tu código: llama al modelo, actúa, repite",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "elige la siguiente acción"
      },
      "ctx": {
        "label": "Armado de contexto",
        "sub": "instrucciones, specs de tools, historial"
      },
      "perm": {
        "label": "Control de permisos",
        "sub": "solo lectura por defecto"
      },
      "tools": {
        "label": "Tools",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Verificador",
        "sub": "¿la respuesta cuadra con las filas?"
      }
    },
    "edges": {
      "u-l": "pregunta",
      "l-m": "contexto",
      "m-l": "acción",
      "c-m": "armado",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "ok",
      "t-l": "resultado",
      "l-v": "borrador",
      "v-l": "corrige esto",
      "l-u": "respuesta"
    },
    "steps": [
      {
        "title": "El modelo es una caja, no el producto",
        "text": [
          "Un cliente de logística quiere un agente que explique pedidos detenidos. Un LLM por sí solo solo convierte texto en texto: no puede consultar la base de datos del almacén ni revisar su propio trabajo.",
          "El código que rodea al modelo se llama <b>harness</b>. En su núcleo hay un loop: enviar contexto al modelo, recibir una acción, ejecutarla, repetir. La mayoría de los problemas de calidad de un agente son problemas del harness."
        ],
        "takeaway": "Agente = modelo + harness. Lo que más diseñas es el harness.",
        "flows": [
          "P",
          "ctx",
          "acción"
        ]
      },
      {
        "title": "Contexto: decide qué ve el modelo en cada turno",
        "text": [
          "En cada turno, el harness reconstruye el prompt: instrucciones de sistema, descripciones de tools, la conversación hasta ahora y los resultados anteriores de las tools.",
          "Las investigaciones largas desbordan la ventana, así que el armado de contexto recorta la salida vieja de las tools y mantiene un resumen corto y actualizado. Lo que dejas fuera importa tanto como lo que pones."
        ],
        "metrics": [
          {
            "label": "Presupuesto",
            "value": "30k tokens"
          },
          {
            "label": "Salida cruda",
            "value": "85k tokens"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Tools: deja que el modelo actúe y devuélvele los resultados",
        "text": [
          "El modelo no ejecuta SQL. Responde con un tool call estructurado como <code>sql_query(...)</code>; el harness lo ejecuta y agrega el resultado al siguiente prompt.",
          "Este loop es lo que lo convierte en agente. La pregunta del analista tomó 6 turnos: encontrar los pedidos, buscar sus envíos, detectar una retención del transportista, confirmar la fecha."
        ],
        "metrics": [
          {
            "label": "Turnos",
            "value": "6"
          }
        ],
        "flows": [
          "llamada",
          "SQL",
          "filas"
        ]
      },
      {
        "title": "Permisos: el harness decide qué está permitido",
        "text": [
          "Ahora cada tool call pasa por un control de permisos. Las lecturas corren libres; <code>send_email</code> necesita un clic humano; todo lo que escriba en el sistema de pedidos simplemente no se ofrece.",
          "Cuando el modelo una vez propuso un <code>UPDATE</code> para \"destrabar\" los pedidos, el control lo rechazó. La seguridad vive en código que tú controlas, no en una línea amable en el prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Bloqueado: este agente no tiene permiso de escritura"
      },
      {
        "title": "Verificación: revisa antes de responder",
        "text": [
          "Antes de responder, el borrador va a un verificador: ¿los números de la respuesta coinciden con las filas que devolvieron las consultas? ¿Están contados los 40 pedidos?",
          "El primer borrador decía 38 pedidos. El verificador lo devolvió, el agente volvió a correr una consulta y el segundo borrador pasó. Una verificación barata atrapa errores que el modelo no notará por sí solo."
        ],
        "flows": [
          "borrador",
          "38≠40"
        ]
      },
      {
        "title": "Condiciones de parada, y luego responder",
        "text": [
          "Un loop también necesita una salida: una respuesta final que pase el verificador, o un límite duro (aquí 12 turnos o $0.50 por pregunta), tras el cual se devuelve a una persona.",
          "Cuando los pasos se conocen de antemano (clasificar, luego buscar, luego redactar), frameworks como LangGraph te permiten escribir el loop como un grafo explícito en vez de dejar que el modelo elija cada movimiento."
        ],
        "takeaway": "Un buen harness controla contexto, tools, permisos, verificaciones y cuándo parar.",
        "metrics": [
          {
            "label": "Turnos usados",
            "value": "8 de 12"
          },
          {
            "label": "Costo",
            "value": "$0.11"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El agente a veces intenta modificar pedidos aunque el prompt dice \"nunca escribas en la base de datos\". ¿Cuál es la solución más confiable?",
        "options": [
          "Repetir la instrucción en mayúsculas",
          "Quitar las tools de escritura o bloquearlas en el control de permisos del harness",
          "Cambiar a un modelo más grande",
          "Bajar la temperature a 0"
        ],
        "why": "Los prompts son sugerencias. Una tool que el agente no puede llamar, o un control en código que la rechaza, es una garantía."
      },
      {
        "q": "¿Por qué el harness reconstruye y recorta el contexto en cada turno?",
        "options": [
          "Porque el modelo olvida las definiciones de tools después de cada llamada",
          "Para mantenerse dentro de la ventana de contexto y tener a la vista la información más útil",
          "Porque las APIs cobran solo el primer turno",
          "Para que la respuesta sea más creativa"
        ],
        "why": "Los resultados de las tools se acumulan rápido. El harness decide qué queda a la vista para que el modelo tenga lo que necesita sin desbordar la ventana."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Un agente de código dentro del repo del cliente",
    "summary": "Mira cómo un agente de código explora, planea, edita y prueba hasta llegar a un cambio revisado en un código que no conoce.",
    "nodes": {
      "fde": {
        "label": "Tú (FDE)",
        "sub": "\"Agrega un endpoint de elegibilidad de devolución\""
      },
      "agent": {
        "label": "Agente de código",
        "sub": "loop estilo Claude Code"
      },
      "repo": {
        "label": "Repo del cliente",
        "sub": "180k líneas de Django"
      },
      "plan": {
        "label": "Plan",
        "sub": "3 archivos, 1 migración, 6 tests"
      },
      "edit": {
        "label": "Editar archivos",
        "sub": "reemplazos puntuales"
      },
      "tests": {
        "label": "Test runner",
        "sub": "pytest, 412 tests"
      },
      "diff": {
        "label": "Diff para revisión",
        "sub": "+184 / -12 líneas"
      }
    },
    "edges": {
      "f-a": "tarea",
      "a-r": "buscar, leer",
      "a-p": "propone",
      "p-e": "aplicar",
      "e-t": "correr",
      "t-e": "fallas",
      "t-d": "todo verde",
      "d-f": "revisión"
    },
    "steps": [
      {
        "title": "Día 2 en un cliente nuevo, código desconocido",
        "text": [
          "Un retailer pide una API que le diga al bot de soporte si un pedido todavía se puede devolver. Su código tiene 180,000 líneas que nunca has visto.",
          "Le pasas la tarea a un agente de código que corre en tu terminal. Tiene el mismo tipo de harness que cualquier agente: un modelo en un loop con tools para buscar, leer, editar y ejecutar comandos."
        ],
        "takeaway": "Un agente de código es un agente cuyas tools son tu shell y tus archivos.",
        "flows": [
          "tarea"
        ]
      },
      {
        "title": "Explora antes de tocar nada",
        "text": [
          "El agente primero busca en el repo (<code>grep</code> de \"return\", lista la app <code>orders/</code>) y lee solo los archivos que importan, en vez de cargar todo en el contexto.",
          "También lee el archivo de notas del proyecto que el equipo mantiene para los agentes, que dice cómo correr los tests y qué patrones seguir."
        ],
        "metrics": [
          {
            "label": "Archivos leídos",
            "value": "14 de 2,300"
          }
        ],
        "flows": [
          "grep",
          "archivo"
        ],
        "callout": "Notas: \"corre los tests con make test; la lógica va en services/\""
      },
      {
        "title": "Planea, y deja que la persona lo apruebe",
        "text": [
          "El agente escribe un plan corto: una nueva función de servicio, una vista, una ruta URL, una migración para un campo <code>return_window_days</code> y seis tests.",
          "Lo lees en 30 segundos y corriges una cosa: los artículos de venta final nunca se pueden devolver. Corregir un plan es mucho más barato que corregir 200 líneas de código."
        ],
        "subs": {
          "plan": "3 archivos, 1 migración, 7 tests (+ regla venta final)"
        },
        "flows": [
          "plan"
        ]
      },
      {
        "title": "Edita con cambios pequeños y puntuales",
        "text": [
          "El agente edita reemplazando fragmentos exactos en archivos específicos en vez de reescribir archivos completos. Las ediciones pequeñas son fáciles de revisar y rara vez rompen código no relacionado."
        ],
        "metrics": [
          {
            "label": "Archivos cambiados",
            "value": "5"
          }
        ],
        "flows": [
          "editar"
        ]
      },
      {
        "title": "Corre los tests y lee las fallas",
        "text": [
          "El agente corre la suite de tests él mismo. Fallan dos tests: comparó una fecha con zona horaria con una sin zona horaria.",
          "Lee el traceback, corrige la comparación y vuelve a correr. Este ciclo de editar, probar y corregir es donde los agentes de código se ganan el sueldo: la suite de tests es el verificador."
        ],
        "subs": {
          "tests": "410 pasaron, 2 fallaron"
        },
        "flows": [
          "correr",
          "2 ✗"
        ]
      },
      {
        "title": "Verde en la segunda corrida",
        "text": [
          "Tras la corrección, pasan los 419 tests, incluidos los 7 nuevos. Si el repo no tuviera tests, tu primer trabajo sería pedirle al agente que escriba algunos, porque sin un verificador el loop no tiene con qué orientarse."
        ],
        "subs": {
          "tests": "419 pasaron"
        },
        "metrics": [
          {
            "label": "Corridas de tests",
            "value": "2"
          },
          {
            "label": "Tiempo",
            "value": "11 min"
          }
        ],
        "flows": [
          "correr"
        ]
      },
      {
        "title": "Tú revisas el diff; el cambio es tuyo",
        "text": [
          "El agente te devuelve un diff. Lo lees como el pull request de un compañero, revisas la regla de venta final y lo envías al proceso de revisión del cliente.",
          "Así es como un FDE entrega un prototipo funcional en días: el agente escribe y corre el loop de tests, tú pones el criterio y el contexto del cliente."
        ],
        "takeaway": "Explorar, planear, editar, probar, revisar: la persona aprueba el plan y el diff.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El repo del cliente casi no tiene tests automatizados. ¿Qué debes hacer antes de pedirle al agente un cambio grande?",
        "options": [
          "Nada, el modelo puede revisar su propio código leyéndolo",
          "Pedirle al agente que primero escriba tests del comportamiento actual para que el loop tenga un verificador",
          "Usar una ventana de contexto más grande para que lea todo el repo",
          "Desactivar el paso de plan para ahorrar tiempo"
        ],
        "why": "El loop de editar, probar y corregir solo funciona si algo puede decirle al agente que está equivocado. Los tests son esa señal."
      }
    ]
  }
});
