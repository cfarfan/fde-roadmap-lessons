// Español: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling: un viaje de ida y vuelta",
    "summary": "Sigue una pregunta de cambio de vuelo mientras el modelo le pide a tu código que llame a la API de reservas.",
    "nodes": {
      "user": {
        "label": "Viajero",
        "sub": "\"¿Puedo pasar mi vuelo al viernes?\""
      },
      "defs": {
        "label": "Definiciones de tools",
        "sub": "get_booking · search_flights · change_booking, cada una con un JSON schema"
      },
      "app": {
        "label": "Backend del chat",
        "sub": "usuario conectado K7Q2LM",
        "tag": "tu código"
      },
      "llm": {
        "label": "LLM",
        "sub": "decide: responder o usar tool"
      },
      "api": {
        "label": "API de reservas",
        "sub": "sistema existente de la aerolínea"
      }
    },
    "edges": {
      "u-a": "mensaje",
      "d-a": "cada solicitud",
      "a-l": "mensajes + tools",
      "l-a": "tool call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "respuesta"
    },
    "steps": [
      {
        "title": "El modelo recibe la pregunta y un menú de herramientas",
        "text": [
          "Una aerolínea quiere que su asistente de chat gestione cambios de vuelo. El modelo no puede ver ninguna reserva, así que tu backend le envía dos cosas: la conversación y una lista de <b>definiciones de tools</b>.",
          "Cada definición tiene un nombre, una descripción en lenguaje simple de cuándo usarla y un JSON schema para sus argumentos. La descripción importa: es como el modelo decide qué herramienta encaja."
        ],
        "metrics": [
          {
            "label": "Tools ofrecidas",
            "value": "3"
          }
        ],
        "flows": [
          "P",
          "msg + 3 tools"
        ]
      },
      {
        "title": "El modelo responde con un tool call, no con texto",
        "text": [
          "En vez de responder, el modelo devuelve una solicitud estructurada: llama a <code>get_booking</code> con <code>{\"pnr\": \"K7Q2LM\"}</code>. Eligió la herramienta y llenó los argumentos a partir de la conversación.",
          "Aquí los proveedores usan <b>constrained decoding</b> (decodificación restringida): mientras genera, se bloquean los tokens que romperían el JSON schema, así que los argumentos siempre se pueden parsear."
        ],
        "takeaway": "El modelo nunca ejecuta nada. Solo pide; tu código decide y ejecuta.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Tu código ejecuta la llamada",
        "text": [
          "El backend recibe la solicitud y hace el trabajo real. Valida los argumentos, confirma que la reserva K7Q2LM pertenece al viajero conectado y llama a la API de reservas de la aerolínea con las credenciales propias del backend.",
          "Aquí es donde el FDE pone permisos, timeouts y logging. El modelo nunca tiene una API key."
        ],
        "metrics": [
          {
            "label": "Latencia API",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "El resultado vuelve como tool result",
        "text": [
          "La API devuelve la reserva: vuelo AB123 el miércoles, tarifa Economy Light, cargo por cambio €75. El backend la agrega a la conversación como un mensaje de <em>tool result</em> y vuelve a llamar al modelo.",
          "Recórtala antes: la respuesta cruda de la API son 3 KB de campos que el modelo no necesita."
        ],
        "labels": {
          "a-l": "historial + resultado"
        },
        "flows": [
          "JSON",
          "tool result"
        ],
        "callout": "AB123 · mié 12 mar · Economy Light · change_fee: 75"
      },
      {
        "title": "Ahora el modelo responde con palabras",
        "text": [
          "Con la reserva en el contexto, el modelo escribe la respuesta: el vuelo del viernes a las 14:05 tiene asientos y el cambio cuesta €75. ¿Procede?",
          "En la práctica, primero llamaría a <code>search_flights</code> para el viernes de la misma forma. Un modelo que llama herramientas una y otra vez hasta terminar es exactamente el loop de agente de la siguiente lección."
        ],
        "labels": {
          "l-a": "respuesta"
        },
        "metrics": [
          {
            "label": "Llamadas al modelo",
            "value": "2"
          },
          {
            "label": "Tiempo total",
            "value": "1.9 s"
          }
        ],
        "flows": [
          "texto",
          "respuesta"
        ],
        "callout": "El viernes 14:05 hay asientos. El cambio cuesta €75. ¿Lo reservo?"
      },
      {
        "title": "Las escrituras necesitan un sí de la persona",
        "text": [
          "Leer una reserva es inofensivo; <code>change_booking</code> cobra a una tarjeta. El backend solo ejecuta herramientas de escritura después de que el viajero confirma explícitamente, y vuelve a verificar el cargo antes de cobrar.",
          "Una lista corta de herramientas bien descritas, de solo lectura por defecto, con confirmación para todo lo que cambie dinero o datos: ese es el diseño inicial seguro."
        ],
        "takeaway": "Las tools de lectura corren libres; las de escritura necesitan un sí humano.",
        "subs": {
          "defs": "get_booking (lectura) · search_flights (lectura) · change_booking (escritura: requiere confirmación)"
        }
      }
    ],
    "quiz": [
      {
        "q": "En function calling, ¿quién llama realmente a la API de reservas?",
        "options": [
          "El LLM, usando la API key del prompt",
          "El código de tu aplicación, después de que el modelo devuelve un tool call",
          "Los servidores del proveedor del LLM",
          "El navegador del usuario"
        ],
        "why": "El modelo solo produce una solicitud estructurada. Tu código la valida, aplica permisos y hace la llamada real."
      },
      {
        "q": "El modelo sigue eligiendo search_flights cuando debería llamar a get_booking. ¿Qué corriges primero?",
        "options": [
          "Los nombres y descripciones de las tools",
          "La temperature",
          "El tamaño de la ventana de contexto",
          "El parser de JSON"
        ],
        "why": "El modelo elige herramientas por sus nombres y descripciones. Descripciones claras y distintas son la primera palanca."
      }
    ]
  },
  "agent-loop-react": {
    "title": "El loop del agente: pensar, actuar, observar, parar",
    "summary": "Un agente de mesa de ayuda de TI resuelve un problema de VPN en tres tool calls, y sabe cuándo parar.",
    "nodes": {
      "user": {
        "label": "Empleada",
        "sub": "\"La VPN dejó de funcionar esta mañana\""
      },
      "llm": {
        "label": "Pensar",
        "sub": "el LLM elige el siguiente paso"
      },
      "act": {
        "label": "Actuar",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Observar",
        "sub": "resultado agregado al contexto"
      },
      "guard": {
        "label": "Reglas de parada",
        "sub": "máx. 8 pasos · $0.50 · 60 s · misma llamada 2 veces → humano"
      }
    },
    "edges": {
      "u-l": "solicitud",
      "l-a": "acción",
      "a-o": "resultado",
      "o-l": "siguiente turno",
      "l-u": "respuesta final"
    },
    "steps": [
      {
        "title": "De una llamada a un loop",
        "text": [
          "Una empresa de 3,000 personas pone un agente en su mesa de ayuda de TI. Una empleada escribe: \"Mi VPN dejó de funcionar esta mañana.\"",
          "Un chatbot respondería una vez. Un <b>agente</b> corre un loop: el modelo elige un paso, tu código lo ejecuta, el resultado vuelve al modelo y vuelve a elegir, hasta terminar la tarea."
        ],
        "takeaway": "Agente = modelo + tools + un loop + una razón para parar.",
        "metrics": [
          {
            "label": "Tools",
            "value": "4"
          }
        ],
        "flows": [
          "ticket"
        ]
      },
      {
        "title": "Loop 1: averiguar quién y qué",
        "text": [
          "Pensamiento: \"Necesito saber qué laptop es.\" Acción: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Observación: laptop LT-2231, Windows 11, perfil VPN de la UE. Ese resultado se agrega al contexto para el siguiente turno."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "laptop LT-2231 · perfil UE"
        },
        "metrics": [
          {
            "label": "Iteración",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "resultado",
          "LT-2231"
        ],
        "callout": "Pensamiento: ¿qué laptop y perfil VPN?"
      },
      {
        "title": "Loop 2: diagnosticar",
        "text": [
          "Con la laptop identificada, el siguiente pensamiento es revisar el gateway VPN. Acción: <code>check_vpn(\"LT-2231\")</code>.",
          "Observación: la autenticación falla desde las 06:00, el certificado del dispositivo expiró. El modelo no planeó este paso por adelantado; la observación anterior lo llevó ahí."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "cert. expiró a las 06:00"
        },
        "metrics": [
          {
            "label": "Iteración",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "resultado",
          "expirado"
        ],
        "callout": "Pensamiento: ¿el gateway rechaza este equipo?"
      },
      {
        "title": "Loop 3: arreglarlo",
        "text": [
          "Pensamiento: hay que renovar el certificado. Acción: <code>reset_cert(\"LT-2231\")</code>. Observación: nuevo certificado emitido, válido por 365 días.",
          "Intercalar un pensamiento escrito con cada acción, y dejar que cada observación dé forma al siguiente pensamiento, es el patrón <b>ReAct</b> (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "cert. nuevo, válido 365 días"
        },
        "metrics": [
          {
            "label": "Iteración",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "resultado",
          "renovado"
        ],
        "callout": "Pensamiento: renovar el certificado y confirmar."
      },
      {
        "title": "Todo loop necesita una salida",
        "text": [
          "La salida normal: el modelo responde con texto y sin tool call. Eso significa \"terminado\".",
          "Pero los modelos pueden quedarse en loop: reintentando una llamada que falla, o divagando. Así que tu código también impone límites duros: un máximo de pasos, un presupuesto de costo, un límite de tiempo y una regla que, si se repite la misma llamada, pasa el ticket a una persona vía <code>open_ticket</code>."
        ],
        "takeaway": "La condición de parada es código que tú escribes, no algo que esperas que haga el modelo.",
        "subs": {
          "llm": "sin tool call esta vez → listo"
        },
        "metrics": [
          {
            "label": "Pasos usados",
            "value": "3 de 8"
          },
          {
            "label": "Costo hasta ahora",
            "value": "$0.03"
          }
        ]
      },
      {
        "title": "Responder, y conocer las variantes",
        "text": [
          "La empleada recibe: \"Tu certificado VPN expiró a las 06:00. Lo renové; vuelve a conectarte y debería funcionar.\" Resuelto en 9 segundos, sin intervención humana.",
          "Las variantes cambian la forma del loop: <b>plan-and-execute</b> escribe el plan completo primero y luego lo ejecuta; un agente de <b>reflection</b> critica su propio resultado antes de responder. Empieza con ReAct simple y agrega estructura solo cuando las trazas muestren que la necesitas."
        ],
        "metrics": [
          {
            "label": "Tool calls",
            "value": "3"
          },
          {
            "label": "Llamadas LLM",
            "value": "4"
          },
          {
            "label": "Tiempo",
            "value": "9 s"
          }
        ],
        "flows": [
          "resuelto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agente sigue llamando a check_vpn con los mismos argumentos y nunca termina. ¿Cuál es la protección correcta?",
        "options": [
          "Un mejor system prompt que le pida parar",
          "Límites duros en el código del loop: máximo de pasos, presupuesto y detección de llamadas repetidas que escale a una persona",
          "Una ventana de contexto más grande",
          "Quitar la herramienta check_vpn"
        ],
        "why": "Los prompts ayudan, pero solo los límites en código garantizan que el loop termine. Las llamadas idénticas repetidas son una señal clara para parar y escalar."
      },
      {
        "q": "¿Cómo decide el agente su segunda acción en ReAct?",
        "options": [
          "Quedó fija en un plan antes de la primera llamada",
          "A partir de la observación de la primera acción, agregada a su contexto",
          "Al azar entre las tools",
          "La elige el usuario"
        ],
        "why": "En ReAct cada observación alimenta el siguiente paso de razonamiento, así que el camino se adapta a lo que devuelven las herramientas."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: un agente, muchos sistemas del cliente",
    "summary": "Envuelve cada sistema una vez como servidor MCP, y cualquier agente o app de chat puede descubrir y usar sus tools.",
    "nodes": {
      "user": {
        "label": "Líder de ops",
        "sub": "retailer"
      },
      "agent": {
        "label": "Agente de ops",
        "sub": "cliente MCP"
      },
      "sCrm": {
        "label": "Servidor CRM",
        "sub": "3 tools",
        "tag": "servidor MCP"
      },
      "sTix": {
        "label": "Servidor tickets",
        "sub": "4 tools",
        "tag": "servidor MCP"
      },
      "sOrd": {
        "label": "Servidor pedidos",
        "sub": "4 tools",
        "tag": "servidor MCP"
      },
      "sDoc": {
        "label": "Servidor docs",
        "sub": "3 tools",
        "tag": "servidor MCP"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "cuentas"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "tickets de soporte"
      },
      "ord": {
        "label": "BD de pedidos",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "SOPs, contratos"
      },
      "desk": {
        "label": "App de chat de escritorio",
        "sub": "la usan los analistas"
      }
    },
    "edges": {
      "u-a": "pregunta",
      "g2": "código ad hoc",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Cuatro sistemas, cuatro integraciones a medida",
        "text": [
          "El equipo de operaciones de un retailer en línea quiere un agente que responda \"¿qué pasó con este pedido?\". Los datos están repartidos entre Salesforce, Zendesk, una base de datos de pedidos en Postgres y SharePoint.",
          "Sin un estándar, el FDE escribe código de integración a medida para cada sistema, dentro de este único agente. Una segunda app que necesite los mismos datos implica escribirlo todo de nuevo."
        ],
        "metrics": [
          {
            "label": "Integraciones",
            "value": "4 sistemas × 3 apps = 12"
          }
        ]
      },
      {
        "title": "Envuelve cada sistema una vez como servidor MCP",
        "text": [
          "El <b>Model Context Protocol</b> (MCP) es un estándar abierto para conectar apps de IA con herramientas y datos. Cada sistema recibe un pequeño servidor MCP que expone sus operaciones como tools, en un formato común.",
          "El agente se vuelve un cliente MCP. Habla con todos los servidores de la misma forma, localmente o por HTTP."
        ],
        "takeaway": "MCP convierte N apps × M sistemas en N + M.",
        "metrics": [
          {
            "label": "Integraciones",
            "value": "4 servidores, escritos una vez"
          }
        ]
      },
      {
        "title": "Descubrimiento: el cliente pregunta qué hay disponible",
        "text": [
          "Cuando el agente se conecta, le pide a cada servidor su lista de tools. Cada tool vuelve con un nombre, una descripción y un input schema, lista para dársela al modelo, igual que en la lección de function calling.",
          "Los servidores también pueden ofrecer <em>resources</em> (datos legibles, como un archivo de contrato) y <em>prompts</em> (plantillas reutilizables)."
        ],
        "subs": {
          "agent": "cliente MCP · 14 tools encontradas"
        },
        "flows": [
          "tools",
          "tools",
          "tools",
          "tools"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Llamar tools en varios sistemas",
        "text": [
          "La líder de ops pregunta: \"¿Por qué el pedido 58213 de Acme se envió tarde, y alguien les avisó?\" El modelo llama a <code>get_order</code> en el servidor de pedidos y luego a <code>search_tickets</code> en el servidor de tickets.",
          "Respuesta: el pedido esperó 3 días por una pieza sin stock, y el ticket #9921 le avisó al cliente el martes."
        ],
        "metrics": [
          {
            "label": "Tool calls",
            "value": "2"
          },
          {
            "label": "Tiempo",
            "value": "3.4 s"
          }
        ],
        "flows": [
          "P",
          "get_order",
          "SQL",
          "buscar",
          "API"
        ]
      },
      {
        "title": "El servidor es donde pones los guardrails",
        "text": [
          "Cada servidor MCP es código que controla el FDE, así que es el lugar natural para la seguridad. El servidor de pedidos usa un rol de base de datos de solo lectura y devuelve máximo 200 filas; el servidor de tickets actúa con los permisos del propio usuario conectado; cada llamada queda registrada.",
          "El modelo solo puede hacer lo que el servidor expone. Si no hay una tool <code>delete_order</code>, no hay forma de borrar un pedido."
        ],
        "takeaway": "Expón el conjunto mínimo de tools que hace el trabajo, con los permisos más acotados.",
        "subs": {
          "sOrd": "solo lectura · máx. 200 filas",
          "sTix": "permisos del usuario"
        }
      },
      {
        "title": "Reutilización: una segunda app se conecta gratis",
        "text": [
          "Meses después, los analistas quieren los mismos datos en su app de chat de escritorio. También es un cliente MCP, así que se conecta a los mismos cuatro servidores sin nada de código de integración nuevo.",
          "Los equipos suelen combinar esto con <b>agent skills</b>: instrucciones empaquetadas (y scripts) que le enseñan a un agente <em>cómo</em> usar esas tools para una tarea recurrente, como \"investigar un pedido atrasado\"."
        ],
        "metrics": [
          {
            "label": "Código de integración nuevo",
            "value": "0 líneas"
          }
        ],
        "flows": [
          "mismas tools"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Qué aprende un cliente MCP cuando se conecta a un servidor MCP?",
        "options": [
          "La contraseña de la base de datos",
          "La lista de tools que ofrece el servidor, con descripciones e input schemas",
          "Los pesos del modelo",
          "Todo el contenido del sistema subyacente"
        ],
        "why": "El descubrimiento devuelve nombres de tools, descripciones y schemas. Las credenciales se quedan dentro del servidor."
      },
      {
        "q": "¿Dónde debe vivir una restricción de solo lectura sobre la base de datos de pedidos?",
        "options": [
          "En el system prompt (\"nunca modifiques pedidos\")",
          "En el servidor MCP: un rol de BD de solo lectura y solo tools de lectura expuestas",
          "En la pregunta del usuario",
          "En la configuración del proveedor del LLM"
        ],
        "why": "Los prompts se pueden ignorar o evadir. El servidor decide qué es posible en absoluto, así que ahí va el control."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagentes, orquestación y aprobación humana",
    "summary": "Reparte la revisión de proveedores de un banco entre subagentes enfocados, une sus hallazgos y pausa para que una persona apruebe.",
    "nodes": {
      "req": {
        "label": "Compras",
        "sub": "nuevo proveedor: CloudPay Ltd"
      },
      "orch": {
        "label": "Orquestador",
        "sub": "un agente, 22 tools"
      },
      "sanc": {
        "label": "Sanciones",
        "sub": "2 listas de vigilancia",
        "tag": "subagente"
      },
      "fin": {
        "label": "Finanzas",
        "sub": "3 informes anuales",
        "tag": "subagente"
      },
      "sec": {
        "label": "Seguridad",
        "sub": "SOC 2 + cuestionario",
        "tag": "subagente"
      },
      "con": {
        "label": "Contrato",
        "sub": "MSA, 42 páginas",
        "tag": "subagente"
      },
      "memo": {
        "label": "Memo de riesgo",
        "sub": "2 páginas, con fuentes"
      },
      "off": {
        "label": "Oficial de cumplimiento",
        "sub": "aprueba o rechaza"
      },
      "reg": {
        "label": "Registro de proveedores",
        "sub": "sistema de registro"
      }
    },
    "edges": {
      "r-o": "revisión",
      "o-m": "unir",
      "m-o": "¿aprobar?",
      "o-r": "aprobado"
    },
    "steps": [
      {
        "title": "Un trabajo, demasiado para un solo contexto",
        "text": [
          "Los analistas de un banco dedican 6 horas a cada revisión de un proveedor nuevo: screening de sanciones, salud financiera, postura de seguridad, términos del contrato. Son 40 proveedores al mes.",
          "El primer prototipo es un solo agente con las 22 tools y todos los documentos. Para cuando ha leído 300 páginas, su contexto está lleno de tablas de informes anuales y olvida el resultado de sanciones que encontró hace una hora."
        ],
        "metrics": [
          {
            "label": "Tiempo analista",
            "value": "6 h / proveedor"
          },
          {
            "label": "Contexto usado",
            "value": "180k tokens"
          }
        ],
        "flows": [
          "proveedor"
        ]
      },
      {
        "title": "El orquestador planea y delega",
        "text": [
          "Reestructúralo. Un agente <b>orquestador</b> no hace las verificaciones él mismo; divide la revisión en cuatro tareas independientes y entrega cada una a un <b>subagente</b>.",
          "Cada subagente recibe un encargo corto y específico (\"revisa CloudPay Ltd y sus 3 directores contra estas dos listas\") y solo las 3–5 tools que esa tarea necesita."
        ],
        "takeaway": "Dale a cada subagente un trabajo, un contexto limpio y solo las tools que necesita.",
        "subs": {
          "orch": "planea, delega, une"
        },
        "flows": [
          "encargo",
          "encargo",
          "encargo",
          "encargo"
        ]
      },
      {
        "title": "Los subagentes trabajan en paralelo y reportan breve",
        "text": [
          "Los cuatro corren al mismo tiempo, cada uno en su propia ventana de contexto. El subagente de finanzas lee 180 páginas de informes; el orquestador nunca las ve, solo su resumen de 400 palabras con referencias de página.",
          "Esta es la razón principal para usar subagentes: mantienen el trabajo grande y desordenado fuera del contexto del coordinador."
        ],
        "subs": {
          "orch": "guarda 4 resúmenes · 9k tokens"
        },
        "metrics": [
          {
            "label": "Tiempo real",
            "value": "9 min (vs 30 en serie)"
          }
        ],
        "flows": [
          "limpio",
          "estable",
          "resumen",
          "resumen"
        ]
      },
      {
        "title": "Unir, y sacar a la luz los conflictos",
        "text": [
          "El orquestador une los cuatro informes en un memo de riesgo de dos páginas. También los contrasta entre sí: el subagente de seguridad encontró que el informe SOC 2 expiró en agosto, mientras que el contrato afirma una certificación vigente.",
          "Señalar esa discrepancia es más útil que cualquier verificación por separado, y es justo lo que un analista cansado podría pasar por alto."
        ],
        "flows": [
          "memo"
        ],
        "callout": "Conflicto: SOC 2 expiró en ago, pero el §9 del contrato dice que está vigente"
      },
      {
        "title": "Human in the loop: el agente se detiene y espera",
        "text": [
          "El agente puede investigar y redactar, pero no puede aprobar un proveedor. La aprobación es un paso aparte que pausa el flujo hasta que actúa un oficial de cumplimiento.",
          "El oficial ve el memo, los enlaces a la evidencia y el conflicto señalado, y puede aprobar, rechazar o devolver una pregunta de seguimiento a los agentes."
        ],
        "takeaway": "Los agentes preparan decisiones; las personas toman las que tienen consecuencias reales.",
        "subs": {
          "orch": "en pausa · esperando aprobación"
        },
        "metrics": [
          {
            "label": "Estado",
            "value": "esperando a humano"
          }
        ],
        "flows": [
          "revisión"
        ]
      },
      {
        "title": "Aprobado con una condición, y registrado",
        "text": [
          "El oficial aprueba con la condición de que llegue un informe SOC 2 renovado en 60 días. Solo ahora se escribe la decisión en el registro de proveedores, con quién la aprobó y el memo adjunto como pista de auditoría.",
          "El tiempo del analista baja de 6 horas a unos 50 minutos de revisión. Cuando agentes de distintas empresas necesitan trabajar juntos, protocolos como A2A les permiten intercambiar tareas, como MCP conecta herramientas."
        ],
        "subs": {
          "orch": "listo · decisión registrada"
        },
        "metrics": [
          {
            "label": "Tiempo analista",
            "value": "6 h → 50 min"
          },
          {
            "label": "Proveedores / mes",
            "value": "40"
          }
        ],
        "flows": [
          "aprobado"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Cuál es el principal beneficio de que los subagentes devuelvan resúmenes cortos en vez de transcripciones completas?",
        "options": [
          "Hace más barato correr cada subagente",
          "El contexto del orquestador se mantiene pequeño y enfocado en la decisión",
          "Los resúmenes siempre son más precisos",
          "Evita la necesidad de tools"
        ],
        "why": "La lectura pesada ocurre en los contextos propios de los subagentes. El orquestador solo guarda lo que necesita para coordinar y decidir."
      },
      {
        "q": "¿Dónde debe ir el paso de aprobación humana en este flujo?",
        "options": [
          "Antes de que los subagentes empiecen a investigar",
          "Antes de que la decisión se escriba en el registro de proveedores",
          "Solo cuando el agente no está seguro",
          "Después de dar de alta al proveedor"
        ],
        "why": "Investigar es seguro de automatizar; la acción con consecuencias y difícil de deshacer es registrar la aprobación, así que la pausa va justo antes."
      }
    ]
  }
});
