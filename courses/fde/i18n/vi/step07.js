// Tiếng Việt: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "chains-and-graphs": {
    "title": "Chain hay graph: nối dây cho một ứng dụng LLM",
    "summary": "Pipeline xử lý email bồi thường của một công ty bảo hiểm bắt đầu là một chain cố định, rồi thành một graph có vòng thử lại, một nhánh rẽ và một điểm dừng chờ người duyệt.",
    "nodes": {
      "email": {
        "label": "Email bồi thường",
        "sub": "1,200 mỗi ngày"
      },
      "tpl": {
        "label": "Prompt template",
        "sub": "điền vào {email}"
      },
      "llm": {
        "label": "LLM",
        "sub": "đọc, trích xuất"
      },
      "parser": {
        "label": "Output parser",
        "sub": "văn bản → trường JSON"
      },
      "claims": {
        "label": "Hệ thống bồi thường",
        "sub": "hồ sơ mới đã lập"
      },
      "retr": {
        "label": "Retriever",
        "sub": "điều khoản hợp đồng"
      },
      "check": {
        "label": "Kiểm tra",
        "sub": "đủ trường chưa?"
      },
      "state": {
        "label": "Shared state",
        "sub": "claim_id · amount · fields · tries"
      },
      "adj": {
        "label": "Giám định viên",
        "sub": "duyệt hồ sơ lớn"
      }
    },
    "edges": {
      "e-t": "email",
      "t-m": "prompt",
      "m-p": "văn bản",
      "p-cl": "các trường",
      "r-t": "điều khoản",
      "p-c": "các trường",
      "c-m": "thử lại",
      "c-cl": "≤ €10k",
      "c-a": "> €10k",
      "a-cl": "đã duyệt"
    },
    "steps": [
      {
        "title": "Một công ty bảo hiểm muốn phân loại email bồi thường",
        "text": [
          "Một công ty bảo hiểm nhà ở nhận khoảng 1,200 email bồi thường mỗi ngày và muốn mỗi email thành một hồ sơ đã lập. Mảnh đầu tiên là một <b>prompt template</b>: chỉ dẫn cố định với một ô trống để thả từng email vào.",
          "Prompt đã điền được gửi tới model. Các framework như LangChain cho bạn sẵn khối này."
        ],
        "metrics": [
          {
            "label": "Email / ngày",
            "value": "≈ 1,200"
          }
        ],
        "flows": [
          "email",
          "prompt"
        ]
      },
      {
        "title": "Parse câu trả lời, chuyền tiếp",
        "text": [
          "Model trả lời bằng văn bản. Một <b>output parser</b> biến văn bản đó thành các trường mà bước sau dùng được: loại, ngày, số tiền. Các trường đó dùng để lập hồ sơ.",
          "Template, model, parser, bước tiếp theo, luôn theo đúng thứ tự đó. Đường cố định ấy là một chain: output của mảnh này là input của mảnh sau."
        ],
        "takeaway": "Chain là một dãy bước cố định: output của bước này, input của bước sau.",
        "flows": [
          "văn bản",
          "JSON"
        ],
        "callout": "{\"type\": \"water damage\", \"amount\": 4200}"
      },
      {
        "title": "Lắp thêm các mảnh dùng lại được",
        "text": [
          "Model cần hợp đồng bảo hiểm của khách để đánh giá phạm vi bảo hiểm, nên bạn gắn một <b>retriever</b> trước template: nó tìm 3 điều khoản liên quan nhất và thêm vào prompt.",
          "Tool và memory hội thoại là những mảnh có sẵn khác. Bạn thay chúng vào mà không phải viết lại cả dãy."
        ],
        "metrics": [
          {
            "label": "Bước trong chain",
            "value": "5, cố định"
          }
        ],
        "flows": [
          "3 điều khoản",
          "prompt"
        ]
      },
      {
        "title": "\"5% trả về bị hỏng. Cho nó thử lại được không?\"",
        "text": [
          "Khoảng 5% câu trả lời thiếu số tiền, mà chain thì chỉ đi tới được. Vì vậy bạn nối lại thành một <b>graph</b>: mỗi bước là một node, mỗi chuyển tiếp là một cạnh, và một cạnh có thể trỏ ngược lại.",
          "Giờ một node kiểm tra gửi câu trả lời hỏng về lại model, tối đa 2 lần thử lại, cho tới khi đủ mọi trường."
        ],
        "takeaway": "Cần vòng lặp? Chain không làm được; graph thì được.",
        "metrics": [
          {
            "label": "Câu trả lời hỏng",
            "value": "≈ 5% → 0.3%"
          },
          {
            "label": "Thử lại tối đa",
            "value": "2"
          }
        ],
        "flows": [
          "thiếu tiền",
          "thử lại",
          "văn bản"
        ]
      },
      {
        "title": "Rẽ nhánh: hồ sơ lớn chuyển cho người",
        "text": [
          "Mỗi node đọc và ghi cùng một <b>shared state</b>: mã hồ sơ, số tiền, các trường, số lần thử lại. Node kiểm tra đọc số tiền và chọn một cạnh.",
          "Tới €10,000, hồ sơ được lập ngay. Trên mức đó, khoảng 8% hồ sơ, nó được chuyển cho giám định viên."
        ],
        "subs": {
          "state": "hồ sơ #4471 · €18,500 · thử 1"
        },
        "metrics": [
          {
            "label": "Tự động lập",
            "value": "≈ 92%"
          },
          {
            "label": "Cho giám định",
            "value": "≈ 8%"
          }
        ],
        "flows": [
          "€4,200",
          "€18,500"
        ]
      },
      {
        "title": "Dừng qua đêm, chạy tiếp vào buổi sáng",
        "text": [
          "Giám định viên đã về nhà. Graph lưu một <b>checkpoint</b>, một bản chụp của state, và lần chạy đơn giản là dừng lại. Không có process nào chờ suốt đêm.",
          "Lúc 09:10 cô ấy duyệt hồ sơ #4471. Lần chạy tải checkpoint và tiếp tục ở cạnh kế tiếp, lập hồ sơ mà không phải tính lại gì."
        ],
        "subs": {
          "state": "lưu 17:40 · tiếp tục 09:10"
        },
        "flows": [
          "đã duyệt"
        ],
        "callout": "Checkpoint: hồ sơ #4471, €18,500, chờ từ 17:40"
      },
      {
        "title": "Chain, graph, hay 100 dòng code?",
        "text": [
          "Một đường thẳng, không thử lại, không dừng: chain là đủ. Có vòng lặp, rẽ nhánh hay người duyệt: dùng graph.",
          "Một <b>framework</b> cho bạn checkpoint, tracing và các mảnh có sẵn, nhưng thêm một dependency và nhiều lớp phải debug. Với một luồng cỡ này, khoảng 100 dòng code thường với một dòng database làm state có thể dễ bảo trì hơn cho đội của khách hàng."
        ],
        "takeaway": "Chọn hình dạng mà luồng cần, rồi chọn framework hay code thường theo người sẽ bảo trì nó.",
        "metrics": [
          {
            "label": "Chain",
            "value": "dãy cố định"
          },
          {
            "label": "Graph",
            "value": "lặp · rẽ · dừng"
          }
        ],
        "flows": [
          "lặp",
          "tiếp tục"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pipeline của một ngân hàng tóm tắt từng ticket hỗ trợ, rồi dịch bản tóm tắt sang tiếng Tây Ban Nha. Không thử lại, không phê duyệt. Bạn nối nó thế nào?",
        "options": [
          "Một graph có checkpoint, phòng khi cần dừng",
          "Một chain đơn giản, hoặc vài lần gọi function thường",
          "Một agent tự chủ tự quyết định các bước",
          "Hai graph riêng, mỗi bước một graph"
        ],
        "why": "Một chuỗi cố định, chỉ đi tới là đúng việc của chain. Bộ máy graph chỉ đáng giá khi bạn cần vòng lặp, rẽ nhánh hoặc điểm dừng."
      },
      {
        "q": "Luồng duyệt hợp đồng của một đội pháp lý phải chờ luật sư ký duyệt, đôi khi tới hai ngày, trước khi gửi bản redline. Điều gì làm việc này khả thi mà không cần giữ một process chạy?",
        "options": [
          "Timeout dài hơn cho lần gọi model",
          "Context window lớn hơn",
          "Một vòng thử lại ở node kiểm tra",
          "Một checkpoint lưu state để lần chạy tiếp tục sau khi được duyệt"
        ],
        "why": "Checkpoint lưu state của lần chạy tại điểm dừng. Khi có phê duyệt, lần chạy tải lại nó và tiếp tục từ cạnh kế tiếp."
      }
    ]
  },
  "agent-harness": {
    "title": "Harness: mọi thứ xung quanh model",
    "summary": "Dựng dần vòng lặp, context, tool, phân quyền và kiểm tra để biến một LLM thành một agent đáng tin cậy.",
    "nodes": {
      "user": {
        "label": "Analyst vận hành",
        "sub": "\"Sao 40 đơn bị kẹt ở Memphis?\""
      },
      "loop": {
        "label": "Agent loop",
        "sub": "code của bạn: gọi model, làm, lặp",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "chọn hành động tiếp"
      },
      "ctx": {
        "label": "Context builder",
        "sub": "chỉ dẫn, spec tool, lịch sử"
      },
      "perm": {
        "label": "Cổng phân quyền",
        "sub": "mặc định chỉ đọc"
      },
      "tools": {
        "label": "Tool",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Verifier",
        "sub": "câu trả lời khớp các dòng query?"
      }
    },
    "edges": {
      "u-l": "câu hỏi",
      "l-m": "context",
      "m-l": "hành động",
      "c-m": "đã ghép",
      "l-t": "gọi tool",
      "l-p": "gọi tool",
      "p-t": "ok",
      "t-l": "kết quả",
      "l-v": "bản nháp",
      "v-l": "sửa chỗ này",
      "l-u": "trả lời"
    },
    "steps": [
      {
        "title": "Model là một ô, không phải sản phẩm",
        "text": [
          "Một khách hàng logistics muốn một agent giải thích các đơn hàng bị kẹt. Bản thân LLM chỉ biến văn bản thành văn bản: nó không truy vấn được cơ sở dữ liệu kho và không tự kiểm tra được việc của mình.",
          "Phần code bao quanh model được gọi là <b>harness</b>. Cốt lõi của nó là một vòng lặp: gửi context cho model, nhận về một hành động, thực hiện nó, lặp lại. Phần lớn vấn đề chất lượng agent là vấn đề của harness."
        ],
        "takeaway": "Agent = model + harness. Phần lớn bạn sẽ thiết kế harness.",
        "flows": [
          "Q",
          "ctx",
          "act"
        ]
      },
      {
        "title": "Context: quyết định model thấy gì ở mỗi lượt",
        "text": [
          "Mỗi lượt, harness dựng lại prompt: chỉ dẫn hệ thống, mô tả tool, cuộc hội thoại đến giờ và các kết quả tool trước đó.",
          "Các cuộc điều tra dài làm tràn cửa sổ, nên context builder cắt bớt đầu ra tool cũ và giữ một bản tóm tắt ngắn được cập nhật liên tục. Thứ bạn bỏ ra quan trọng ngang thứ bạn đưa vào."
        ],
        "metrics": [
          {
            "label": "Ngân sách context",
            "value": "30k token"
          },
          {
            "label": "Đầu ra tool thô",
            "value": "85k token"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Tool: để model hành động, rồi đưa kết quả trở lại",
        "text": [
          "Model không chạy SQL. Nó trả lời bằng một lời gọi tool có cấu trúc như <code>sql_query(...)</code>; harness thực thi và nối kết quả vào prompt tiếp theo.",
          "Đây chính là vòng lặp biến nó thành agent. Câu hỏi của analyst mất 6 lượt: tìm đơn hàng, tra cứu lô vận chuyển, phát hiện hãng vận chuyển giữ hàng, xác nhận ngày."
        ],
        "metrics": [
          {
            "label": "Lượt",
            "value": "6"
          }
        ],
        "flows": [
          "gọi",
          "SQL",
          "dòng"
        ]
      },
      {
        "title": "Phân quyền: harness quyết định điều gì được phép",
        "text": [
          "Giờ mọi lời gọi tool đều đi qua một cổng phân quyền. Thao tác đọc chạy tự do; <code>send_email</code> cần một cú click của con người; bất cứ thứ gì ghi vào hệ thống đơn hàng đơn giản là không được cung cấp.",
          "Có lần model đề xuất một lệnh <code>UPDATE</code> để \"gỡ kẹt\" các đơn hàng, và cổng đã từ chối. An toàn nằm trong code bạn kiểm soát, không nằm trong một dòng lịch sự ở prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Bị chặn: agent này không có quyền ghi"
      },
      {
        "title": "Xác minh: kiểm tra trước khi trả lời",
        "text": [
          "Trước khi trả lời, bản nháp đi qua một verifier: các con số trong câu trả lời có khớp với các dòng mà truy vấn trả về không? Đã tính đủ cả 40 đơn chưa?",
          "Bản nháp đầu nói 38 đơn. Verifier gửi trả lại, agent chạy lại một truy vấn, và bản nháp thứ hai vượt qua. Một bước kiểm tra rẻ bắt được những lỗi mà model tự nó sẽ không nhận ra."
        ],
        "flows": [
          "nháp",
          "38≠40"
        ]
      },
      {
        "title": "Điều kiện dừng, rồi trả lời",
        "text": [
          "Vòng lặp cũng cần lối ra: một câu trả lời cuối vượt qua verifier, hoặc một giới hạn cứng (ở đây là 12 lượt hoặc $0.50 mỗi câu hỏi), sau đó nó chuyển lại cho con người.",
          "Khi các bước đã biết trước (phân loại, rồi tra cứu, rồi soạn thảo), các framework như LangGraph cho phép bạn viết vòng lặp thành một graph tường minh thay vì để model chọn mọi nước đi."
        ],
        "takeaway": "Một harness tốt kiểm soát context, tool, phân quyền, kiểm tra, và khi nào dừng.",
        "metrics": [
          {
            "label": "Lượt đã dùng",
            "value": "8 / 12"
          },
          {
            "label": "Chi phí",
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
        "q": "Agent đôi khi cố sửa đơn hàng dù prompt ghi \"không bao giờ ghi vào cơ sở dữ liệu\". Cách sửa đáng tin cậy nhất là gì?",
        "options": [
          "Lặp lại chỉ dẫn bằng chữ in hoa",
          "Bỏ tool ghi hoặc chặn chúng ở cổng phân quyền của harness",
          "Chuyển sang model lớn hơn",
          "Hạ temperature xuống 0"
        ],
        "why": "Prompt chỉ là gợi ý. Một tool mà agent không thể gọi, hoặc một cổng trong code từ chối nó, mới là bảo đảm."
      },
      {
        "q": "Vì sao harness dựng lại và cắt gọn context ở mỗi lượt?",
        "options": [
          "Vì model quên định nghĩa tool sau mỗi lời gọi",
          "Để nằm trong context window và giữ thông tin hữu ích nhất trong tầm nhìn",
          "Vì API chỉ tính tiền lượt đầu tiên",
          "Để câu trả lời sáng tạo hơn"
        ],
        "why": "Kết quả tool chồng chất rất nhanh. Harness quyết định thứ gì ở lại trong tầm nhìn để model có đủ những gì nó cần mà không tràn cửa sổ."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Một coding agent bên trong repo của khách hàng",
    "summary": "Xem một coding agent khám phá, lập kế hoạch, sửa và test để đi đến một thay đổi được review trong một codebase lạ.",
    "nodes": {
      "fde": {
        "label": "Bạn (FDE)",
        "sub": "\"Thêm endpoint kiểm tra đổi trả\""
      },
      "agent": {
        "label": "Coding agent",
        "sub": "vòng lặp kiểu Claude Code"
      },
      "repo": {
        "label": "Repo khách hàng",
        "sub": "180k dòng Django"
      },
      "plan": {
        "label": "Kế hoạch",
        "sub": "3 file, 1 migration, 6 test"
      },
      "edit": {
        "label": "Sửa file",
        "sub": "thay thế có chủ đích"
      },
      "tests": {
        "label": "Test runner",
        "sub": "pytest, 412 test"
      },
      "diff": {
        "label": "Diff để review",
        "sub": "+184 / -12 dòng"
      }
    },
    "edges": {
      "f-a": "tác vụ",
      "a-r": "tìm, đọc",
      "a-p": "đề xuất",
      "p-e": "áp dụng",
      "e-t": "chạy",
      "t-e": "lỗi",
      "t-d": "xanh hết",
      "d-f": "review"
    },
    "steps": [
      {
        "title": "Ngày thứ 2 ở khách hàng mới, code xa lạ",
        "text": [
          "Một nhà bán lẻ yêu cầu một API cho bot hỗ trợ biết đơn hàng còn đổi trả được hay không. Codebase của họ có 180,000 dòng mà bạn chưa từng thấy.",
          "Bạn giao tác vụ cho một coding agent chạy trong terminal. Nó có cùng loại harness như mọi agent: một model trong vòng lặp với các tool để tìm kiếm, đọc, sửa và chạy lệnh."
        ],
        "takeaway": "Coding agent là một agent có tool là shell và file của bạn.",
        "flows": [
          "tác vụ"
        ]
      },
      {
        "title": "Khám phá trước khi động vào bất cứ thứ gì",
        "text": [
          "Agent trước tiên tìm kiếm trong repo (<code>grep</code> từ \"return\", liệt kê app <code>orders/</code>) và chỉ đọc những file quan trọng, thay vì nạp mọi thứ vào context.",
          "Nó cũng đọc file ghi chú dự án mà đội duy trì cho agent, nói cách chạy test và các khuôn mẫu cần theo."
        ],
        "metrics": [
          {
            "label": "File đã đọc",
            "value": "14 / 2,300"
          }
        ],
        "flows": [
          "grep",
          "file"
        ],
        "callout": "File ghi chú: \"chạy test bằng make test; logic đặt trong services/\""
      },
      {
        "title": "Lập kế hoạch, và để con người duyệt",
        "text": [
          "Agent viết một kế hoạch ngắn: một hàm service mới, một view, một URL route, một migration cho trường <code>return_window_days</code>, và sáu test.",
          "Bạn đọc nó trong 30 giây và sửa một điểm: hàng final-sale không bao giờ được đổi trả. Sửa một kế hoạch rẻ hơn nhiều so với sửa 200 dòng code."
        ],
        "subs": {
          "plan": "3 file, 1 migration, 7 test (+ luật final-sale)"
        },
        "flows": [
          "kế hoạch"
        ]
      },
      {
        "title": "Sửa bằng những thay đổi nhỏ, có chủ đích",
        "text": [
          "Agent sửa bằng cách thay thế chính xác từng đoạn code trong các file cụ thể thay vì viết lại cả file. Các chỉnh sửa nhỏ dễ review và hiếm khi làm hỏng code không liên quan."
        ],
        "metrics": [
          {
            "label": "File đã đổi",
            "value": "5"
          }
        ],
        "flows": [
          "sửa"
        ]
      },
      {
        "title": "Chạy test và đọc lỗi",
        "text": [
          "Agent tự chạy bộ test. Hai test thất bại: nó so sánh một ngày có múi giờ với một ngày không có múi giờ.",
          "Nó đọc traceback, sửa phép so sánh, và chạy lại. Chu trình sửa, test, sửa tiếp này là nơi coding agent chứng tỏ giá trị: bộ test chính là verifier."
        ],
        "subs": {
          "tests": "410 đạt, 2 lỗi"
        },
        "flows": [
          "chạy",
          "2 ✗"
        ]
      },
      {
        "title": "Xanh ở lần chạy thứ hai",
        "text": [
          "Sau khi sửa, cả 419 test đều đạt, kể cả 7 test mới. Nếu repo không có test, việc đầu tiên của bạn là bảo agent viết vài test, vì không có verifier thì vòng lặp không có gì để định hướng."
        ],
        "subs": {
          "tests": "419 đạt"
        },
        "metrics": [
          {
            "label": "Lượt chạy test",
            "value": "2"
          },
          {
            "label": "Thời gian",
            "value": "11 phút"
          }
        ],
        "flows": [
          "chạy"
        ]
      },
      {
        "title": "Bạn review diff; bạn chịu trách nhiệm thay đổi",
        "text": [
          "Agent trả lại một diff. Bạn đọc nó như pull request của một đồng nghiệp, kiểm tra luật final-sale, và đẩy nó vào quy trình review của khách hàng.",
          "Đây là cách FDE ra được prototype chạy được trong vài ngày: agent lo phần gõ code và vòng lặp test, bạn cung cấp óc phán đoán và bối cảnh của khách hàng."
        ],
        "takeaway": "Khám phá, lập kế hoạch, sửa, test, review: con người duyệt kế hoạch và diff.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Repo của khách hàng gần như không có test tự động. Bạn nên làm gì trước khi giao cho agent một thay đổi lớn?",
        "options": [
          "Không cần gì, model có thể tự kiểm tra code bằng cách đọc nó",
          "Cho agent viết test cho hành vi hiện tại trước để vòng lặp có verifier",
          "Dùng context window lớn hơn để nó đọc được cả repo",
          "Tắt bước lập kế hoạch để tiết kiệm thời gian"
        ],
        "why": "Vòng lặp sửa-test-sửa chỉ hoạt động nếu có thứ gì đó báo cho agent biết nó sai. Test chính là tín hiệu đó."
      }
    ]
  }
});
