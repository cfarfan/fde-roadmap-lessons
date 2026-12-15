// Tiếng Việt: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Xây tập eval trước khi thay đổi bất cứ điều gì",
    "summary": "Biến \"làm bot tốt hơn\" thành một tập test cố định, một điểm baseline, và một cải thiện đo được mà khách hàng ký duyệt.",
    "nodes": {
      "tickets": {
        "label": "Ticket thật",
        "sub": "3 tháng, 48,000",
        "tag": "dữ liệu khách hàng"
      },
      "golden": {
        "label": "Tập eval",
        "sub": "150 câu hỏi + đáp án mong đợi"
      },
      "lead": {
        "label": "Trưởng nhóm hỗ trợ",
        "sub": "viết đáp án mong đợi"
      },
      "v1": {
        "label": "Bot v1",
        "sub": "bản đang chạy"
      },
      "scorer": {
        "label": "Scorer",
        "sub": "dữ kiện chính, không sai chính sách, có nguồn"
      },
      "v2": {
        "label": "Bot v2",
        "sub": "+ reranker, prompt mới"
      },
      "board": {
        "label": "Bảng điểm",
        "sub": "v1: 62%"
      }
    },
    "edges": {
      "t-g": "lấy mẫu 150",
      "l-g": "đáp án mong đợi",
      "g-v1": "câu hỏi",
      "v1-s": "câu trả lời",
      "g-v2": "cùng 150",
      "v2-s": "câu trả lời",
      "s-b": "điểm"
    },
    "steps": [
      {
        "title": "\"Làm nó tốt hơn\" không phải là mục tiêu",
        "text": [
          "Bot hỗ trợ của một công ty viễn thông đang chạy thật, và khách hàng nói nó \"cảm giác hay sai\". Bạn có thể bắt đầu chỉnh prompt, nhưng khi đó không ai biết được một thay đổi đã giúp ích hay gây hại.",
          "Thứ đầu tiên FDE xây không phải là một tính năng. Đó là một cách để đo lường."
        ],
        "takeaway": "Không có baseline, không có bằng chứng. Hãy đo trước khi thay đổi bất cứ điều gì."
      },
      {
        "title": "Lấy mẫu câu hỏi thật, gán nhãn đáp án đúng",
        "text": [
          "Lấy 150 câu hỏi từ ticket thật, với tỷ lệ giống production: 40% thanh toán, 35% gói cước, 25% sự cố mạng, trong đó có 20 ca khó đã biết.",
          "Trưởng nhóm hỗ trợ của khách hàng viết ra một câu trả lời đúng phải chứa những gì. Tên họ trên <b>bộ đáp án</b> là thứ khiến con số cuối cùng đáng tin với khách hàng."
        ],
        "metrics": [
          {
            "label": "Thanh toán",
            "value": "60"
          },
          {
            "label": "Gói cước",
            "value": "52"
          },
          {
            "label": "Sự cố",
            "value": "38"
          }
        ],
        "flows": [
          "Q",
          "A"
        ]
      },
      {
        "title": "Quyết định \"đúng\" nghĩa là gì, bằng văn bản",
        "text": [
          "Scorer kiểm tra từng câu trả lời với bộ đáp án: có đủ các dữ kiện bắt buộc không, có nêu chính sách sai nào không, có trích nguồn không?",
          "Các kiểm tra đơn giản (câu trả lời có nhắc đúng giá gói cước không?) chạy bằng code. Các kiểm tra mơ hồ hơn dùng một <b>rubric</b>, mà bài tiếp theo sẽ chấm bằng một LLM judge."
        ]
      },
      {
        "title": "Chạy bot hiện tại: baseline",
        "text": [
          "Chạy bot hiện tại trên cả 150 câu hỏi và chấm điểm. Nó đúng 93 câu: <b>62%</b>. Câu hỏi về sự cố tệ nhất với 39%, vì trạng thái sự cố thay đổi hằng giờ mà bot chỉ thấy bản xuất dữ liệu hằng tuần.",
          "Giờ bạn có một con số mà khách hàng đồng ý là đúng, và bạn biết phải nhắm vào đâu."
        ],
        "metrics": [
          {
            "label": "Tổng thể",
            "value": "62%"
          },
          {
            "label": "Sự cố",
            "value": "39%"
          }
        ],
        "flows": [
          "150",
          "trả lời",
          "62%"
        ]
      },
      {
        "title": "Thay đổi, chạy lại trên cùng tập",
        "text": [
          "v2 thêm một tool trạng thái sự cố trực tiếp và một reranker. Chạy nó trên <b>cùng</b> 150 câu hỏi với cùng scorer: 81% tổng thể, sự cố tăng lên 79%.",
          "Hãy xem theo từng danh mục, không chỉ tổng. Gói cước tụt từ 73% xuống 71%: prompt mới làm câu trả lời ngắn hơn và bỏ mất điều khoản hợp đồng. Bạn bắt được điều đó ngay bây giờ, chứ không phải sau khi ra mắt."
        ],
        "subs": {
          "board": "v1: 62% → v2: 81%"
        },
        "metrics": [
          {
            "label": "Tổng thể",
            "value": "81%"
          },
          {
            "label": "Sự cố",
            "value": "79%"
          },
          {
            "label": "Gói cước",
            "value": "73→71%"
          }
        ],
        "flows": [
          "150",
          "trả lời",
          "81%"
        ]
      },
      {
        "title": "Thống nhất ngưỡng từ đầu, rồi chạy nó liên tục",
        "text": [
          "Trước tất cả những việc này, bạn và khách hàng đã thống nhất một <b>ngưỡng go-live</b>: ít nhất 80% tổng thể và không danh mục nào dưới 75%. v3 sửa prompt gói cước và vượt ngưỡng với 84%.",
          "Sau đó tập eval chạy với mọi thay đổi, như unit test. Mỗi lỗi mới trên production trở thành một test case mới, nên tập eval lớn lên cùng sản phẩm."
        ],
        "takeaway": "Một tập eval cố định biến ý kiến thành con số mà khách hàng có thể ký duyệt.",
        "subs": {
          "board": "v3: 84%, mọi mục ≥ 75%",
          "golden": "150 → 190 ca, chạy trong CI"
        },
        "metrics": [
          {
            "label": "Ngưỡng go-live",
            "value": "80% / 75%"
          },
          {
            "label": "v3",
            "value": "84%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "v2 đạt 81% so với v1 đạt 62%, nhưng trên một bộ 150 câu hỏi khác. Bạn kết luận được gì?",
        "options": [
          "v2 rõ ràng tốt hơn",
          "Rất ít, vì các điểm số không so sánh được với nhau",
          "v1 tốt hơn, vì bộ câu hỏi của nó khó hơn",
          "v2 tốt hơn chỉ khi cả hai bộ đều có 150 câu hỏi"
        ],
        "why": "So sánh trước/sau chỉ có ý nghĩa nếu cả hai phiên bản được chạy trên cùng câu hỏi với cùng scorer."
      },
      {
        "q": "Ai nên viết đáp án mong đợi trong tập eval?",
        "options": [
          "LLM, dựa trên tài liệu hỗ trợ",
          "Riêng FDE, vì họ xây hệ thống",
          "Một chuyên gia nghiệp vụ phía khách hàng",
          "Một công ty gán nhãn bên ngoài, trả tiền theo câu"
        ],
        "why": "Chính các chuyên gia của khách hàng biết \"đúng\" nghĩa là gì với công việc của họ, và sự ký duyệt của họ làm điểm số đáng tin."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge và chấm RAG thành hai nửa",
    "summary": "Chấm retrieval và generation riêng biệt, và dùng một LLM judge đã hiệu chỉnh để chấm hàng trăm câu trả lời mỗi lượt chạy.",
    "nodes": {
      "q": {
        "label": "Câu hỏi test",
        "sub": "1 trong 300"
      },
      "retr": {
        "label": "Retriever",
        "sub": "top 5 chunk"
      },
      "gen": {
        "label": "LLM sinh",
        "sub": "viết câu trả lời"
      },
      "ans": {
        "label": "Câu trả lời",
        "sub": "\"Thời hạn báo trước là 30 ngày\""
      },
      "rcheck": {
        "label": "Kiểm tra retrieval",
        "sub": "điều khoản đúng có trong top 5?"
      },
      "judge": {
        "label": "LLM judge",
        "sub": "trung thực? liên quan?",
        "tag": "judge"
      },
      "human": {
        "label": "Nhãn của luật sư",
        "sub": "50 câu chấm bằng tay"
      },
      "card": {
        "label": "Bảng điểm",
        "sub": "retrieval vs. generation"
      }
    },
    "edges": {
      "q-r": "query",
      "r-g": "5 chunk",
      "g-a": "văn bản",
      "r-rc": "id chunk",
      "a-j": "trả lời",
      "r-j": "chunk",
      "h-j": "hiệu chỉnh",
      "rc-c": "recall@5",
      "j-c": "faithfulness"
    },
    "steps": [
      {
        "title": "300 câu hỏi, không ai có thời gian chấm",
        "text": [
          "Trợ lý hợp đồng của một công ty luật trả lời câu hỏi từ 40,000 hợp đồng. Tập eval có 300 câu hỏi, và chấm tay một lượt chạy tốn hai ngày công của luật sư.",
          "Bạn muốn chạy lại sau mỗi thay đổi. Điều đó cần một cách chấm tự động mà bạn tin được."
        ],
        "metrics": [
          {
            "label": "Chấm tay",
            "value": "2 ngày / lượt"
          }
        ],
        "flows": [
          "Q",
          "ctx",
          "A"
        ]
      },
      {
        "title": "Một câu trả lời sai có hai nguyên nhân khả dĩ",
        "text": [
          "Câu trả lời nói thời hạn báo trước là 30 ngày; hợp đồng ghi 60. Hoặc retriever không bao giờ tìm thấy điều khoản báo trước, hoặc nó tìm thấy nhưng generator đọc sai.",
          "Hai trường hợp cần cách sửa khác nhau, nên một con số \"độ chính xác\" duy nhất là không đủ. Hãy chấm hai nửa riêng biệt."
        ],
        "callout": "Hợp đồng §12.3 ghi 60 ngày"
      },
      {
        "title": "Retrieval: so sánh id, không cần LLM",
        "text": [
          "Với mỗi câu hỏi test, các luật sư đã đánh dấu điều khoản nào chứa câu trả lời. Phép kiểm tra rất đơn giản: id của điều khoản đó có xuất hiện trong top 5 kết quả không? Tỷ lệ đó là <b>recall@5</b>.",
          "Nó rẻ, chính xác và nhanh. Ở đây nó chỉ đạt 71%: với 87 trên 300 câu hỏi, generator không bao giờ thấy được đoạn văn đúng."
        ],
        "subs": {
          "rcheck": "recall@5 = 71%"
        },
        "flows": [
          "id"
        ]
      },
      {
        "title": "Generation: để một LLM thứ hai chấm",
        "text": [
          "Một LLM judge nhận câu hỏi, các chunk đã truy xuất và câu trả lời, kèm một rubric nghiêm ngặt: mọi khẳng định có được các chunk hỗ trợ không (<b>faithfulness</b>)? Nó có trả lời đúng điều được hỏi không (<b>relevance</b>)?",
          "Yêu cầu một lý do ngắn trước phán quyết đạt/không đạt, và dùng một model khác với generator để nó không thiên vị phong cách của chính mình."
        ],
        "metrics": [
          {
            "label": "Chi phí judge",
            "value": "$1.80 / lượt"
          },
          {
            "label": "Thời gian",
            "value": "4 phút"
          }
        ],
        "flows": [
          "A",
          "ctx"
        ]
      },
      {
        "title": "Chỉ tin judge sau khi đã kiểm tra nó",
        "text": [
          "Luật sư chấm tay 50 câu trả lời, và bạn so sánh. Rubric đầu tiên đồng ý 78% số lần: judge thích các câu trả lời dài, tự tin. Một rubric chặt hơn kèm ví dụ đạt 92%.",
          "Lặp lại phép <b>kiểm tra ngẫu nhiên</b> này vài tuần một lần. Judge cũng là một model và có thể bị lệch khi bạn đổi prompt hay phiên bản của nó."
        ],
        "subs": {
          "judge": "khớp với luật sư 92%"
        },
        "metrics": [
          {
            "label": "Mức khớp v1",
            "value": "78%"
          },
          {
            "label": "Mức khớp v2",
            "value": "92%"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Bảng điểm cho bạn biết cần làm ở đâu",
        "text": [
          "Đặt hai nửa cạnh nhau. Khi điều khoản đúng được truy xuất, câu trả lời trung thực 94% số lần. Phần lớn lỗi đến từ retrieval.",
          "Vì vậy sprint tiếp theo dành cho chunking và reranking, không phải một generator lớn hơn. Đó là cuộc trao đổi cần có với khách hàng, có con số làm chỗ dựa."
        ],
        "takeaway": "Chấm retrieval và generation riêng biệt, và hiệu chỉnh judge so với con người.",
        "subs": {
          "card": "sửa retrieval trước"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "71%"
          },
          {
            "label": "Faithfulness",
            "value": "94%"
          }
        ],
        "flows": [
          "71%",
          "94%"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Recall@5 là 71% và faithfulness là 94%. Thay đổi nào có khả năng tăng độ chính xác end-to-end nhất?",
        "options": [
          "Thay bằng một generator model lớn hơn",
          "Cải thiện chunking và thêm reranker",
          "Làm rubric của judge chặt hơn",
          "Tăng temperature của generator"
        ],
        "why": "Generator đã trung thực khi nhận được đoạn văn đúng. Nút thắt là đoạn văn đúng thường không bao giờ tới được nó."
      },
      {
        "q": "Vì sao phải so sánh LLM judge với nhãn của con người trước khi dựa vào nó?",
        "options": [
          "Để chứng minh judge không bao giờ sai, để luật sư thôi chấm hẳn",
          "Để đo xem phán quyết của nó có khớp với chuyên gia không, và sửa rubric nếu không",
          "Vì judge phải được fine-tune trên nhãn của luật sư trước khi chấm",
          "Để huấn luyện generator trên nhãn của luật sư, để không cần judge nữa"
        ],
        "why": "Một judge chưa hiệu chỉnh có thể thiên lệch một cách tự tin (ví dụ ưu ái câu trả lời dài). Mức khớp với chuyên gia là thứ giúp nó có được sự tin tưởng."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Nhìn vào bên trong một agent đang chạy: trace, span và drift",
    "summary": "Dùng trace để tìm nơi một câu trả lời chậm và sai bị hỏng, rồi theo dõi đầu vào và quy định thay đổi theo thời gian.",
    "nodes": {
      "user": {
        "label": "Chủ thẻ",
        "sub": "\"Khiếu nại khoản $640\""
      },
      "root": {
        "label": "agent.run",
        "sub": "6.9 s · 9.4k token · $0.04",
        "tag": "root span"
      },
      "plan": {
        "label": "llm.plan",
        "sub": "0.9 s",
        "tag": "span"
      },
      "tool": {
        "label": "tool.get_transactions",
        "sub": "4.2 s",
        "tag": "span"
      },
      "answer": {
        "label": "llm.answer",
        "sub": "1.6 s",
        "tag": "span"
      },
      "inputs": {
        "label": "Câu hỏi thực tế",
        "sub": "tỷ lệ chủ đề mỗi tuần"
      },
      "monitor": {
        "label": "Drift monitor",
        "sub": "so với tuần ra mắt"
      },
      "oncall": {
        "label": "FDE trực",
        "sub": "nhận cảnh báo"
      },
      "evals": {
        "label": "Tập eval",
        "sub": "220 ca"
      }
    },
    "edges": {
      "i-m": "chủ đề",
      "m-o": "cảnh báo",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · một request",
      "weeks": "Production · qua nhiều tuần"
    },
    "steps": [
      {
        "title": "\"Hôm qua nó vừa chậm vừa sai\"",
        "text": [
          "Agent khiếu nại giao dịch của một ngân hàng đã chạy thật được một tháng. Một quản lý chi nhánh báo rằng một khách hàng phải đợi bảy giây rồi nhận một câu trả lời sai.",
          "Nếu bạn chỉ log câu trả lời cuối cùng, bạn chỉ có thể đoán. <b>Observability</b> nghĩa là ghi lại những gì đã xảy ra bên trong mỗi request."
        ],
        "takeaway": "Bạn không thể sửa thứ bạn không nhìn thấy bên trong."
      },
      {
        "title": "Trace là một request; span là các bước của nó",
        "text": [
          "Mỗi request tạo ra một <b>trace</b>. Mỗi bước bên trong (một lời gọi model, một lời gọi tool, một lần retrieval) là một <b>span</b> có thời điểm bắt đầu, thời lượng và các thuộc tính như tên model, token và chi phí.",
          "Span lồng nhau: root span bao toàn bộ lượt chạy, và các span con cho thấy thứ tự và độ dài của từng bước, như một dòng thời gian."
        ],
        "metrics": [
          {
            "label": "Tổng",
            "value": "6.9 s"
          },
          {
            "label": "Chi phí",
            "value": "$0.04"
          }
        ],
        "flows": [
          "req",
          null,
          null
        ]
      },
      {
        "title": "Thời gian đã đi đâu?",
        "text": [
          "Một span chiếm 4.2 trong 6.9 giây: lời gọi tới API giao dịch của core banking. Các lời gọi model đều ổn.",
          "Vậy cách sửa không phải là một model nhanh hơn. Bạn đề nghị đội API của ngân hàng làm một truy vấn có index và cache 90 ngày gần nhất của mỗi thẻ trong phiên."
        ],
        "metrics": [
          {
            "label": "Phần của tool",
            "value": "61%"
          },
          {
            "label": "Phần của LLM",
            "value": "36%"
          }
        ]
      },
      {
        "title": "Vì sao nó sai?",
        "text": [
          "Mở span <code>llm.answer</code> và đọc đầu vào của nó. Tool chỉ trả về giao dịch 30 ngày gần nhất, trong khi khoản bị khiếu nại đã 45 ngày. Model nói \"không tìm thấy khoản này\".",
          "Model hành xử hợp lý với đầu vào tệ. Trace chỉ thẳng vào khoảng thời gian mặc định của tool."
        ],
        "flows": [
          "30 ngày"
        ],
        "callout": "đầu vào: 112 giao dịch, không cái nào quá 30 ngày"
      },
      {
        "title": "Data drift: câu hỏi thay đổi",
        "text": [
          "Các trace cộng lại cũng thành xu hướng. Một drift monitor theo dõi tỷ lệ chủ đề của câu hỏi thực tế so với tuần ra mắt.",
          "Sau khi ngân hàng ra mắt thẻ \"Flex Pay\", câu hỏi về Flex Pay tăng từ 3% lên 22% lưu lượng. Agent chưa bao giờ được test với chúng. Đó là <b>data drift</b>: đầu vào đã dịch chuyển khỏi những gì bạn đã đánh giá."
        ],
        "subs": {
          "monitor": "Flex Pay: 3% → 22%"
        },
        "flows": [
          "tỷ lệ"
        ]
      },
      {
        "title": "Concept drift: đáp án đúng thay đổi",
        "text": [
          "Rồi ngân hàng nới thời hạn khiếu nại từ 60 lên 120 ngày. Câu hỏi trông vẫn như cũ, nhưng đáp án đúng giờ đã khác. Đó là <b>concept drift</b>, và các ca eval cũ trở nên sai.",
          "Loại drift nào cũng cảnh báo FDE trực, người cập nhật tài liệu và thêm 40 ca mới vào tập eval."
        ],
        "takeaway": "Trace giải thích từng lỗi riêng lẻ; drift monitoring bắt được thay đổi chậm trên tất cả.",
        "subs": {
          "evals": "260 ca, luật 120 ngày mới"
        },
        "flows": [
          "!",
          "+40"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một trace cho thấy 4.2 s ở một tool span và 1.6 s ở span LLM cuối. Bạn nên tối ưu cái gì trước?",
        "options": [
          "Chuyển sang LLM nhỏ hơn",
          "Lời gọi tool chậm",
          "Rút ngắn system prompt",
          "Cache các câu trả lời của LLM"
        ],
        "why": "Tool span chiếm phần lớn độ trễ. Tăng tốc model chỉ tiết kiệm được tối đa một phần của 1.6 s."
      },
      {
        "q": "Thời hạn khiếu nại đổi từ 60 thành 120 ngày, và các câu trả lời cũ giờ sai. Đây là loại drift nào?",
        "options": [
          "Data drift",
          "Concept drift",
          "Latency drift",
          "Không phải drift, mà là lỗi của model"
        ],
        "why": "Đầu vào trông vẫn như cũ nhưng đầu ra đúng đã thay đổi. Đó là concept drift."
      }
    ]
  }
});
