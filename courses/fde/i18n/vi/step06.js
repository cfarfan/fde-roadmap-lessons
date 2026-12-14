// Tiếng Việt: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling: một vòng khứ hồi",
    "summary": "Theo chân một câu hỏi đổi chuyến bay khi model nhờ code của bạn gọi API đặt chỗ.",
    "nodes": {
      "user": {
        "label": "Hành khách",
        "sub": "\"Đổi chuyến sang thứ Sáu được không?\""
      },
      "defs": {
        "label": "Định nghĩa tool",
        "sub": "get_booking · search_flights · change_booking, mỗi cái có JSON schema"
      },
      "app": {
        "label": "Backend chat",
        "sub": "người dùng đăng nhập K7Q2LM",
        "tag": "code của bạn"
      },
      "llm": {
        "label": "LLM",
        "sub": "quyết định: trả lời hay gọi tool"
      },
      "api": {
        "label": "API đặt chỗ",
        "sub": "hệ thống sẵn có của hãng bay"
      }
    },
    "edges": {
      "u-a": "tin nhắn",
      "d-a": "mọi request",
      "a-l": "tin nhắn + tool",
      "l-a": "gọi tool",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "trả lời"
    },
    "steps": [
      {
        "title": "Model nhận câu hỏi và một thực đơn tool",
        "text": [
          "Một hãng hàng không muốn trợ lý chat xử lý việc đổi vé. Model không nhìn thấy đặt chỗ nào, nên backend của bạn gửi cho nó hai thứ: cuộc hội thoại, và một danh sách <b>định nghĩa tool</b>.",
          "Mỗi định nghĩa có tên, một mô tả bằng ngôn ngữ thường về khi nào nên dùng, và một JSON schema cho các tham số. Phần mô tả rất quan trọng: đó là cách model quyết định tool nào phù hợp."
        ],
        "metrics": [
          {
            "label": "Tool được cung cấp",
            "value": "3"
          }
        ],
        "flows": [
          "Q",
          "msg + 3 tool"
        ]
      },
      {
        "title": "Model trả lời bằng một lời gọi tool, không phải văn bản",
        "text": [
          "Thay vì trả lời, model trả về một yêu cầu có cấu trúc: gọi <code>get_booking</code> với <code>{\"pnr\": \"K7Q2LM\"}</code>. Nó đã chọn tool và điền tham số từ cuộc hội thoại.",
          "Các nhà cung cấp dùng <b>constrained decoding</b> ở đây: trong khi sinh, các token làm hỏng JSON schema bị chặn, nên tham số luôn parse được."
        ],
        "takeaway": "Model không bao giờ chạy gì cả. Nó chỉ yêu cầu; code của bạn quyết định và thực thi.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Code của bạn thực hiện lời gọi",
        "text": [
          "Backend nhận yêu cầu và làm công việc thật. Nó kiểm tra tham số, xác nhận đặt chỗ K7Q2LM thuộc về hành khách đang đăng nhập, và gọi API đặt chỗ của hãng bằng thông tin xác thực của chính backend.",
          "Đây là nơi FDE đặt phân quyền, timeout và logging. Model không bao giờ giữ API key."
        ],
        "metrics": [
          {
            "label": "Độ trễ API",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "Kết quả quay lại dưới dạng tool result",
        "text": [
          "API trả về đặt chỗ: chuyến AB123 vào thứ Tư, hạng vé Economy Light, phí đổi €75. Backend thêm nó vào cuộc hội thoại dưới dạng tin nhắn <em>tool result</em> và gọi model lần nữa.",
          "Hãy cắt gọn trước: phản hồi thô từ API là 3 KB các trường mà model không cần."
        ],
        "labels": {
          "a-l": "lịch sử + kết quả"
        },
        "flows": [
          "JSON",
          "tool result"
        ],
        "callout": "AB123 · T4 12/3 · Economy Light · change_fee: 75"
      },
      {
        "title": "Giờ model trả lời bằng lời",
        "text": [
          "Với đặt chỗ đã nằm trong context, model viết câu trả lời: chuyến 14:05 thứ Sáu còn chỗ và phí đổi là €75. Có muốn tiến hành không?",
          "Trong thực tế, trước đó nó sẽ gọi <code>search_flights</code> cho thứ Sáu theo cùng cách. Một model gọi tool hết lần này đến lần khác cho đến khi xong chính là vòng lặp agent trong bài tiếp theo."
        ],
        "labels": {
          "l-a": "trả lời"
        },
        "metrics": [
          {
            "label": "Lời gọi model",
            "value": "2"
          },
          {
            "label": "Tổng thời gian",
            "value": "1.9 s"
          }
        ],
        "flows": [
          "văn bản",
          "trả lời"
        ],
        "callout": "Chuyến 14:05 thứ Sáu còn chỗ. Phí đổi là €75. Bạn muốn tôi đặt không?"
      },
      {
        "title": "Thao tác ghi cần con người đồng ý",
        "text": [
          "Đọc một đặt chỗ thì vô hại; <code>change_booking</code> thì trừ tiền thẻ. Backend chỉ chạy tool ghi sau khi hành khách xác nhận rõ ràng, và kiểm tra lại phí trước khi trừ tiền.",
          "Một danh sách ngắn các tool được mô tả rõ, mặc định chỉ đọc, có xác nhận cho mọi thứ làm thay đổi tiền hoặc dữ liệu: đó là thiết kế khởi đầu an toàn."
        ],
        "takeaway": "Tool đọc chạy tự do; tool ghi cần con người đồng ý.",
        "subs": {
          "defs": "get_booking (đọc) · search_flights (đọc) · change_booking (ghi: cần xác nhận)"
        }
      }
    ],
    "quiz": [
      {
        "q": "Trong function calling, ai thực sự gọi API đặt chỗ?",
        "options": [
          "LLM, dùng API key trong prompt",
          "Code ứng dụng của bạn, sau khi model trả về một lời gọi tool",
          "Server của nhà cung cấp LLM",
          "Trình duyệt của người dùng"
        ],
        "why": "Model chỉ tạo ra một yêu cầu có cấu trúc. Code của bạn xác thực nó, áp dụng phân quyền và thực hiện lời gọi thật."
      },
      {
        "q": "Model cứ chọn search_flights trong khi lẽ ra phải gọi get_booking. Bạn sửa gì trước?",
        "options": [
          "Tên và mô tả của tool",
          "Temperature",
          "Kích thước context window",
          "JSON parser"
        ],
        "why": "Model chọn tool dựa trên tên và mô tả. Mô tả rõ ràng, phân biệt được là đòn bẩy đầu tiên."
      }
    ]
  },
  "agent-loop-react": {
    "title": "Vòng lặp agent: nghĩ, làm, quan sát, dừng",
    "summary": "Một agent IT helpdesk sửa lỗi VPN trong ba lời gọi tool, và biết khi nào dừng.",
    "nodes": {
      "user": {
        "label": "Nhân viên",
        "sub": "\"VPN ngừng hoạt động từ sáng nay\""
      },
      "llm": {
        "label": "Nghĩ",
        "sub": "LLM chọn bước tiếp theo"
      },
      "act": {
        "label": "Làm",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Quan sát",
        "sub": "kết quả tool thêm vào context"
      },
      "guard": {
        "label": "Luật dừng",
        "sub": "tối đa 8 bước · $0.50 · 60 s · lặp lời gọi → người"
      }
    },
    "edges": {
      "u-l": "yêu cầu",
      "l-a": "hành động",
      "a-o": "kết quả",
      "o-l": "lượt tiếp",
      "l-u": "trả lời cuối"
    },
    "steps": [
      {
        "title": "Từ một lời gọi đến một vòng lặp",
        "text": [
          "Một công ty 3,000 người đặt một agent vào IT helpdesk. Một nhân viên viết: \"VPN của tôi ngừng hoạt động từ sáng nay.\"",
          "Một chatbot sẽ trả lời một lần. Một <b>agent</b> chạy một vòng lặp: model chọn một bước, code của bạn chạy nó, kết quả quay về model, và nó chọn tiếp, cho đến khi xong việc."
        ],
        "takeaway": "Agent = model + tool + vòng lặp + lý do để dừng.",
        "metrics": [
          {
            "label": "Tool",
            "value": "4"
          }
        ],
        "flows": [
          "ticket"
        ]
      },
      {
        "title": "Vòng 1: tìm hiểu ai và cái gì",
        "text": [
          "Suy nghĩ: \"Mình cần biết đây là laptop nào.\" Hành động: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Quan sát: laptop LT-2231, Windows 11, profile VPN EU. Kết quả đó được nối vào context cho lượt tiếp theo."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "laptop LT-2231 · profile EU"
        },
        "metrics": [
          {
            "label": "Vòng lặp",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "kết quả",
          "LT-2231"
        ],
        "callout": "Suy nghĩ: laptop và profile VPN nào?"
      },
      {
        "title": "Vòng 2: chẩn đoán",
        "text": [
          "Khi đã biết laptop, suy nghĩ tiếp theo là kiểm tra VPN gateway. Hành động: <code>check_vpn(\"LT-2231\")</code>.",
          "Quan sát: xác thực thất bại từ 06:00, chứng chỉ thiết bị đã hết hạn. Model không lên kế hoạch cho bước này từ trước; quan sát trước đó đã dẫn đến nó."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "chứng chỉ hết hạn lúc 06:00"
        },
        "metrics": [
          {
            "label": "Vòng lặp",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "kết quả",
          "hết hạn"
        ],
        "callout": "Suy nghĩ: gateway có từ chối thiết bị này không?"
      },
      {
        "title": "Vòng 3: sửa lỗi",
        "text": [
          "Suy nghĩ: cần gia hạn chứng chỉ. Hành động: <code>reset_cert(\"LT-2231\")</code>. Quan sát: đã cấp chứng chỉ mới, hiệu lực 365 ngày.",
          "Xen kẽ một suy nghĩ được viết ra với mỗi hành động, và để mỗi quan sát định hình suy nghĩ tiếp theo, chính là khuôn mẫu <b>ReAct</b> (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "chứng chỉ mới, 365 ngày"
        },
        "metrics": [
          {
            "label": "Vòng lặp",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "kết quả",
          "đã gia hạn"
        ],
        "callout": "Suy nghĩ: gia hạn chứng chỉ, rồi xác nhận."
      },
      {
        "title": "Vòng lặp nào cũng cần lối ra",
        "text": [
          "Lối ra bình thường: model trả lời bằng văn bản và không gọi tool. Điều đó nghĩa là \"xong\".",
          "Nhưng model có thể lặp mãi: thử lại một lời gọi đang lỗi, hoặc đi lạc. Vì vậy code của bạn cũng áp đặt giới hạn cứng: số bước tối đa, ngân sách chi phí, giới hạn thời gian, và luật rằng lặp lại cùng một lời gọi sẽ chuyển ticket cho người qua <code>open_ticket</code>."
        ],
        "takeaway": "Điều kiện dừng là code bạn viết, không phải điều bạn hy vọng model sẽ làm.",
        "subs": {
          "llm": "lần này không gọi tool → xong"
        },
        "metrics": [
          {
            "label": "Bước đã dùng",
            "value": "3 / 8"
          },
          {
            "label": "Chi phí đến giờ",
            "value": "$0.03"
          }
        ]
      },
      {
        "title": "Trả lời, và biết các biến thể",
        "text": [
          "Nhân viên nhận được: \"Chứng chỉ VPN của bạn hết hạn lúc 06:00. Tôi đã gia hạn; hãy kết nối lại và nó sẽ hoạt động.\" Giải quyết trong 9 giây, không cần người can thiệp.",
          "Các biến thể thay đổi hình dạng vòng lặp: <b>plan-and-execute</b> viết toàn bộ kế hoạch trước rồi mới chạy; một agent <b>reflection</b> tự phê bình kết quả của mình trước khi trả lời. Hãy bắt đầu với ReAct đơn giản và chỉ thêm cấu trúc khi trace cho thấy bạn cần."
        ],
        "metrics": [
          {
            "label": "Lời gọi tool",
            "value": "3"
          },
          {
            "label": "Lời gọi LLM",
            "value": "4"
          },
          {
            "label": "Thời gian",
            "value": "9 s"
          }
        ],
        "flows": [
          "đã sửa"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một agent cứ gọi check_vpn với cùng tham số và không bao giờ xong. Biện pháp bảo vệ đúng là gì?",
        "options": [
          "Một system prompt tốt hơn yêu cầu nó dừng",
          "Giới hạn cứng trong code vòng lặp: số bước tối đa, ngân sách, và phát hiện lời gọi lặp lại để chuyển cho người",
          "Context window lớn hơn",
          "Bỏ tool check_vpn"
        ],
        "why": "Prompt có giúp, nhưng chỉ giới hạn bằng code mới bảo đảm vòng lặp kết thúc. Các lời gọi giống hệt lặp lại là tín hiệu rõ ràng để dừng và chuyển lên."
      },
      {
        "q": "Trong ReAct, agent quyết định hành động thứ hai của nó như thế nào?",
        "options": [
          "Nó đã được cố định trong kế hoạch trước lời gọi đầu tiên",
          "Từ quan sát của hành động đầu tiên, đã được thêm vào context",
          "Ngẫu nhiên giữa các tool",
          "Người dùng chọn"
        ],
        "why": "Trong ReAct, mỗi quan sát nuôi bước suy luận tiếp theo, nên đường đi thích ứng với những gì tool trả về."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: một agent, nhiều hệ thống khách hàng",
    "summary": "Bọc mỗi hệ thống một lần thành MCP server, và mọi agent hay ứng dụng chat đều có thể khám phá và dùng tool của nó.",
    "nodes": {
      "user": {
        "label": "Trưởng vận hành",
        "sub": "nhà bán lẻ"
      },
      "agent": {
        "label": "Ops agent",
        "sub": "MCP client"
      },
      "sCrm": {
        "label": "CRM server",
        "sub": "3 tool",
        "tag": "MCP server"
      },
      "sTix": {
        "label": "Tickets server",
        "sub": "4 tool",
        "tag": "MCP server"
      },
      "sOrd": {
        "label": "Orders server",
        "sub": "4 tool",
        "tag": "MCP server"
      },
      "sDoc": {
        "label": "Docs server",
        "sub": "3 tool",
        "tag": "MCP server"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "tài khoản"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "ticket hỗ trợ"
      },
      "ord": {
        "label": "DB đơn hàng",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "SOP, hợp đồng"
      },
      "desk": {
        "label": "App chat desktop",
        "sub": "dùng bởi analyst"
      }
    },
    "edges": {
      "u-a": "hỏi",
      "g2": "code nối riêng",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Bốn hệ thống, bốn bộ code nối",
        "text": [
          "Đội vận hành của một nhà bán lẻ trực tuyến muốn một agent trả lời được câu \"chuyện gì đã xảy ra với đơn hàng này?\" Dữ kiện nằm rải rác ở Salesforce, Zendesk, một cơ sở dữ liệu đơn hàng Postgres và SharePoint.",
          "Không có chuẩn chung, FDE phải viết code tích hợp riêng cho từng hệ thống, bên trong đúng một agent này. Một ứng dụng thứ hai cần cùng dữ liệu nghĩa là phải viết lại tất cả."
        ],
        "metrics": [
          {
            "label": "Tích hợp",
            "value": "4 hệ thống × 3 app = 12"
          }
        ]
      },
      {
        "title": "Bọc mỗi hệ thống một lần thành MCP server",
        "text": [
          "<b>Model Context Protocol</b> (MCP) là một chuẩn mở để kết nối ứng dụng AI với tool và dữ liệu. Mỗi hệ thống có một MCP server nhỏ cung cấp các thao tác của nó dưới dạng tool, theo một định dạng chung.",
          "Agent trở thành một MCP client. Nó nói chuyện với mọi server theo cùng một cách, ở local hoặc qua HTTP."
        ],
        "takeaway": "MCP biến N app × M hệ thống thành N + M.",
        "metrics": [
          {
            "label": "Tích hợp",
            "value": "4 server, viết một lần"
          }
        ]
      },
      {
        "title": "Discovery: client hỏi có những gì",
        "text": [
          "Khi agent kết nối, nó hỏi mỗi server danh sách tool. Mỗi tool trả về kèm tên, mô tả và input schema, sẵn sàng đưa cho model, giống hệt bài function calling.",
          "Server cũng có thể cung cấp <em>resource</em> (dữ liệu đọc được, như một file hợp đồng) và <em>prompt</em> (template dùng lại được)."
        ],
        "subs": {
          "agent": "MCP client · tìm thấy 14 tool"
        },
        "flows": [
          "tool",
          "tool",
          "tool",
          "tool"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Gọi tool xuyên hệ thống",
        "text": [
          "Trưởng vận hành hỏi: \"Vì sao đơn 58213 của Acme giao trễ, và đã có ai báo cho họ chưa?\" Model gọi <code>get_order</code> trên orders server, rồi <code>search_tickets</code> trên tickets server.",
          "Trả lời: đơn hàng phải đợi 3 ngày vì một linh kiện hết hàng, và ticket #9921 đã báo cho khách vào thứ Ba."
        ],
        "metrics": [
          {
            "label": "Lời gọi tool",
            "value": "2"
          },
          {
            "label": "Thời gian",
            "value": "3.4 s"
          }
        ],
        "flows": [
          "Q",
          "get_order",
          "SQL",
          "search",
          "API"
        ]
      },
      {
        "title": "Server là nơi đặt guardrail",
        "text": [
          "Mỗi MCP server là code do FDE kiểm soát, nên nó là chỗ tự nhiên cho bảo mật. Orders server dùng một database role chỉ đọc và trả về tối đa 200 dòng; tickets server hành động với chính quyền hạn của người dùng đang đăng nhập; mọi lời gọi đều được log.",
          "Model chỉ làm được những gì server cung cấp. Nếu không có tool <code>delete_order</code>, thì không có cách nào xóa đơn hàng."
        ],
        "takeaway": "Cung cấp tập tool nhỏ nhất đủ làm việc, với quyền hạn hẹp nhất.",
        "subs": {
          "sOrd": "role chỉ đọc · tối đa 200 dòng",
          "sTix": "hành động như người dùng"
        }
      },
      {
        "title": "Tái sử dụng: ứng dụng thứ hai cắm vào miễn phí",
        "text": [
          "Vài tháng sau, các analyst muốn cùng dữ liệu đó trong ứng dụng chat desktop của họ. Nó cũng là một MCP client, nên nó kết nối với cùng bốn server mà không cần dòng code tích hợp mới nào.",
          "Các đội thường kết hợp điều này với <b>agent skill</b>: chỉ dẫn được đóng gói (kèm script) dạy agent <em>cách</em> dùng các tool đó cho một tác vụ lặp lại, như \"điều tra một đơn hàng trễ\"."
        ],
        "metrics": [
          {
            "label": "Code tích hợp mới",
            "value": "0 dòng"
          }
        ],
        "flows": [
          "cùng tool"
        ]
      }
    ],
    "quiz": [
      {
        "q": "MCP client biết được gì khi kết nối tới một MCP server?",
        "options": [
          "Mật khẩu cơ sở dữ liệu",
          "Danh sách tool server cung cấp, kèm mô tả và input schema",
          "Trọng số của model",
          "Toàn bộ nội dung của hệ thống bên dưới"
        ],
        "why": "Discovery trả về tên tool, mô tả và schema. Thông tin xác thực nằm yên bên trong server."
      },
      {
        "q": "Giới hạn chỉ đọc trên cơ sở dữ liệu đơn hàng nên nằm ở đâu?",
        "options": [
          "Trong system prompt (\"không bao giờ sửa đơn hàng\")",
          "Trong MCP server: một DB role chỉ đọc và chỉ cung cấp tool đọc",
          "Trong câu hỏi của người dùng",
          "Trong thiết lập của nhà cung cấp LLM"
        ],
        "why": "Prompt có thể bị phớt lờ hoặc vượt qua. Server quyết định điều gì là khả thi ngay từ đầu, nên việc thực thi thuộc về nó."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagent, điều phối và phê duyệt của con người",
    "summary": "Chia việc thẩm định nhà cung cấp của một ngân hàng cho các subagent chuyên biệt, gộp kết quả, và dừng lại chờ người duyệt trước khi phê duyệt bất cứ điều gì.",
    "nodes": {
      "req": {
        "label": "Mua hàng",
        "sub": "NCC mới: CloudPay Ltd"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "một agent, 22 tool"
      },
      "sanc": {
        "label": "Trừng phạt",
        "sub": "2 danh sách theo dõi",
        "tag": "subagent"
      },
      "fin": {
        "label": "Tài chính",
        "sub": "3 báo cáo thường niên",
        "tag": "subagent"
      },
      "sec": {
        "label": "Bảo mật",
        "sub": "SOC 2 + bảng hỏi",
        "tag": "subagent"
      },
      "con": {
        "label": "Hợp đồng",
        "sub": "MSA, 42 trang",
        "tag": "subagent"
      },
      "memo": {
        "label": "Bản ghi rủi ro",
        "sub": "2 trang, có nguồn"
      },
      "off": {
        "label": "Cán bộ tuân thủ",
        "sub": "duyệt hoặc từ chối"
      },
      "reg": {
        "label": "Sổ đăng ký NCC",
        "sub": "hệ thống gốc"
      }
    },
    "edges": {
      "r-o": "thẩm định",
      "o-m": "gộp",
      "m-o": "duyệt?",
      "o-r": "đã duyệt"
    },
    "steps": [
      {
        "title": "Một việc, quá nhiều cho một context",
        "text": [
          "Các analyst của một ngân hàng dành 6 giờ cho mỗi lần thẩm định nhà cung cấp mới: sàng lọc danh sách trừng phạt, sức khỏe tài chính, tình trạng bảo mật, điều khoản hợp đồng. Mỗi tháng có 40 nhà cung cấp.",
          "Prototype đầu tiên là một agent với cả 22 tool và mọi tài liệu. Đến khi đọc xong 300 trang, context của nó đầy các bảng báo cáo thường niên và nó quên mất kết quả sàng lọc trừng phạt tìm được một giờ trước."
        ],
        "metrics": [
          {
            "label": "Thời gian analyst",
            "value": "6 h / NCC"
          },
          {
            "label": "Context đã dùng",
            "value": "180k token"
          }
        ],
        "flows": [
          "NCC"
        ]
      },
      {
        "title": "Orchestrator lập kế hoạch và giao việc",
        "text": [
          "Hãy tái cấu trúc. Một agent <b>orchestrator</b> không tự làm các bước kiểm tra; nó chia việc thẩm định thành bốn tác vụ độc lập và giao mỗi tác vụ cho một <b>subagent</b>.",
          "Mỗi subagent nhận một bản giao việc ngắn, cụ thể (\"sàng lọc CloudPay Ltd và 3 giám đốc của nó với hai danh sách này\") và chỉ 3–5 tool mà tác vụ đó cần."
        ],
        "takeaway": "Giao cho mỗi subagent một việc, một context sạch, và chỉ những tool nó cần.",
        "subs": {
          "orch": "lập kế hoạch, giao việc, gộp"
        },
        "flows": [
          "giao việc",
          "giao việc",
          "giao việc",
          "giao việc"
        ]
      },
      {
        "title": "Subagent làm song song và báo cáo ngắn gọn",
        "text": [
          "Bốn subagent chạy cùng lúc, mỗi cái trong context window riêng. Subagent tài chính đọc 180 trang báo cáo; orchestrator không bao giờ thấy chúng, chỉ thấy bản tóm tắt 400 từ kèm số trang tham chiếu.",
          "Đây là lý do chính để dùng subagent: chúng giữ khối việc lớn, lộn xộn ra khỏi context của bên điều phối."
        ],
        "subs": {
          "orch": "giữ 4 bản tóm tắt · 9k token"
        },
        "metrics": [
          {
            "label": "Thời gian thực",
            "value": "9 phút (so với 30 nếu tuần tự)"
          }
        ],
        "flows": [
          "sạch",
          "ổn định",
          "tóm tắt",
          "tóm tắt"
        ]
      },
      {
        "title": "Gộp lại, và làm nổi bật mâu thuẫn",
        "text": [
          "Orchestrator gộp bốn báo cáo thành một bản ghi rủi ro hai trang. Nó cũng đối chiếu chúng với nhau: subagent bảo mật phát hiện báo cáo SOC 2 đã hết hạn vào tháng 8, trong khi hợp đồng khẳng định chứng nhận vẫn còn hiệu lực.",
          "Gắn cờ sự không khớp đó hữu ích hơn bất kỳ bước kiểm tra đơn lẻ nào, và đó chính là điều một analyst mệt mỏi có thể bỏ sót."
        ],
        "flows": [
          "bản ghi"
        ],
        "callout": "Mâu thuẫn: SOC 2 hết hạn T8, nhưng HĐ §9 nói còn hiệu lực"
      },
      {
        "title": "Human in the loop: agent dừng lại và chờ",
        "text": [
          "Agent có thể nghiên cứu và soạn thảo, nhưng không được phép phê duyệt nhà cung cấp. Phê duyệt là một bước riêng, tạm dừng workflow cho đến khi cán bộ tuân thủ hành động.",
          "Cán bộ xem bản ghi, các đường dẫn bằng chứng và mâu thuẫn được gắn cờ, và có thể phê duyệt, từ chối, hoặc gửi câu hỏi tiếp theo về cho các agent."
        ],
        "takeaway": "Agent chuẩn bị quyết định; con người đưa ra những quyết định có hậu quả thật.",
        "subs": {
          "orch": "tạm dừng · chờ phê duyệt"
        },
        "metrics": [
          {
            "label": "Trạng thái",
            "value": "chờ con người"
          }
        ],
        "flows": [
          "xem xét"
        ]
      },
      {
        "title": "Duyệt có điều kiện, và được ghi lại",
        "text": [
          "Cán bộ phê duyệt với điều kiện phải có báo cáo SOC 2 gia hạn trong vòng 60 ngày. Chỉ đến lúc này quyết định mới được ghi vào sổ đăng ký nhà cung cấp, kèm người đã duyệt và bản ghi đính kèm làm dấu vết kiểm toán.",
          "Thời gian của analyst giảm từ 6 giờ xuống khoảng 50 phút xem xét. Khi agent từ các công ty khác nhau cần làm việc cùng nhau, các giao thức như A2A cho phép chúng trao đổi tác vụ, giống cách MCP kết nối tool."
        ],
        "subs": {
          "orch": "xong · đã ghi quyết định"
        },
        "metrics": [
          {
            "label": "Thời gian analyst",
            "value": "6 h → 50 phút"
          },
          {
            "label": "NCC / tháng",
            "value": "40"
          }
        ],
        "flows": [
          "đã duyệt"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Lợi ích chính của việc để subagent trả về bản tóm tắt ngắn thay vì toàn bộ transcript là gì?",
        "options": [
          "Làm mỗi subagent chạy rẻ hơn",
          "Context của orchestrator luôn nhỏ và tập trung vào quyết định",
          "Bản tóm tắt luôn chính xác hơn",
          "Không cần đến tool"
        ],
        "why": "Phần đọc nặng nhọc diễn ra trong context riêng của các subagent. Orchestrator chỉ giữ những gì nó cần để điều phối và quyết định."
      },
      {
        "q": "Bước phê duyệt của con người nên nằm ở đâu trong workflow này?",
        "options": [
          "Trước khi các subagent bắt đầu nghiên cứu",
          "Trước khi quyết định được ghi vào sổ đăng ký nhà cung cấp",
          "Chỉ khi agent không chắc chắn",
          "Sau khi nhà cung cấp đã được onboard"
        ],
        "why": "Nghiên cứu thì tự động hóa an toàn; hành động có hậu quả, khó đảo ngược là ghi nhận phê duyệt, nên điểm dừng đặt ngay trước nó."
      }
    ]
  }
});
