// Tiếng Việt: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Model nhỏ, frontier hay reasoning?",
    "summary": "Một nhà bán lẻ, ba khối việc, ba đáp án đúng khác nhau về chi phí, tốc độ và chất lượng.",
    "nodes": {
      "tag": {
        "label": "Gắn nhãn đánh giá",
        "sub": "2M đánh giá/ngày · cảm xúc + chủ đề",
        "tag": "khối việc"
      },
      "chat": {
        "label": "Trợ lý mua sắm",
        "sub": "40k cuộc chat mở/ngày",
        "tag": "khối việc"
      },
      "con": {
        "label": "Rà soát rủi ro HĐ",
        "sub": "300 hợp đồng NCC/tháng",
        "tag": "khối việc"
      },
      "slm": {
        "label": "Model nhỏ (SLM)",
        "sub": "8B tham số · chạy trên 2 GPU"
      },
      "fr": {
        "label": "Frontier model",
        "sub": "model đa năng lớn nhất · qua API"
      },
      "rs": {
        "label": "Reasoning model",
        "sub": "suy nghĩ từng bước rồi mới trả lời"
      }
    },
    "edges": {
      "tag-slm": "SLM đã fine-tune",
      "con-rs": "phân tích sâu"
    },
    "steps": [
      {
        "title": "Ba việc, hình dạng rất khác nhau",
        "text": [
          "Một nhà bán lẻ trực tuyến muốn dùng AI ở ba chỗ: gắn nhãn mọi đánh giá sản phẩm, chạy một trợ lý mua sắm, và gắn cờ các điều khoản rủi ro trong hợp đồng nhà cung cấp.",
          "Hãy nhìn hình dạng của từng việc trước khi nhìn model: bao nhiêu lượt gọi, mở đến đâu, sai thì tốn kém thế nào, và câu trả lời cần nhanh đến mức nào."
        ],
        "takeaway": "Chọn model theo từng khối việc, không phải theo công ty.",
        "metrics": [
          {
            "label": "Đánh giá",
            "value": "2M / ngày"
          },
          {
            "label": "Chat",
            "value": "40k / ngày"
          },
          {
            "label": "Hợp đồng",
            "value": "300 / tháng"
          }
        ]
      },
      {
        "title": "Mặc định: một frontier model cho mọi thứ",
        "text": [
          "Cách bắt đầu dễ nhất là dùng một <b>model frontier</b>, model đa năng lớn nhất, cho cả ba. Nó chạy tốt trong bản demo.",
          "Rồi bạn làm phép tính. 2 triệu đánh giá × 300 token là 600 triệu token mỗi ngày. Với giá $3 mỗi triệu token, riêng phần đánh giá đã tốn khoảng $54,000 mỗi tháng, cho một tác vụ với nhãn cố định."
        ],
        "metrics": [
          {
            "label": "Hóa đơn tháng",
            "value": "≈ $65k"
          },
          {
            "label": "Riêng đánh giá",
            "value": "$54k"
          }
        ],
        "flows": [
          "2M",
          "40k",
          "300"
        ]
      },
      {
        "title": "Khối lượng lớn, tác vụ hẹp: model nhỏ",
        "text": [
          "Gắn nhãn đánh giá là việc hẹp và lặp lại: đọc vài câu, chọn từ các nhãn cố định. Một <b>small language model</b> (vài tỷ tham số), fine-tune trên 5,000 đánh giá có nhãn, đạt 94% trên tập eval so với 95% của frontier model.",
          "Nó chạy trên hai GPU của chính nhà bán lẻ, 30 ms mỗi đánh giá, và dữ liệu không bao giờ rời khỏi cloud của họ."
        ],
        "takeaway": "Tác vụ hẹp, khối lượng lớn là nơi model nhỏ tỏa sáng.",
        "subs": {
          "slm": "8B tham số · 94% eval · 30 ms"
        },
        "metrics": [
          {
            "label": "Chi phí đánh giá",
            "value": "$54k → $3k / tháng"
          },
          {
            "label": "Độ chính xác",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "đánh giá"
        ]
      },
      {
        "title": "Hội thoại mở: frontier",
        "text": [
          "Trợ lý mua sắm nhận mọi câu hỏi mà người mua có thể nghĩ ra, dùng tool để kiểm tra tồn kho, và phải nói đúng giọng thương hiệu. Việc đó cần kiến thức rộng và khả năng làm theo chỉ dẫn tốt: lãnh địa của frontier.",
          "Với 40k cuộc chat mỗi ngày, chi phí khoảng $11,000 mỗi tháng, và trả lời trong 1.5 s là ổn với chat."
        ],
        "takeaway": "Đầu vào khó đoán biện minh cho một model lớn hơn, đa năng hơn.",
        "subs": {
          "fr": "kỹ năng rộng · tool · 1.5 s"
        },
        "metrics": [
          {
            "label": "Chi phí chat",
            "value": "≈ $11k / tháng"
          },
          {
            "label": "Độ trễ",
            "value": "1.5 s"
          }
        ],
        "flows": [
          "chat"
        ]
      },
      {
        "title": "Hiếm, khó, sai thì đắt: reasoning model",
        "text": [
          "Một điều khoản hợp đồng có thể vô hại khi đứng riêng nhưng rủi ro khi kết hợp với một điều khoản bồi hoàn ở 40 trang sau. Một <b>reasoning model</b> dành hàng nghìn token \"suy nghĩ\" ẩn để lập kế hoạch và kiểm tra trước khi trả lời.",
          "Mỗi lượt rà soát mất khoảng một phút và tốn gấp 5 lần, nhưng chỉ có 300 lượt mỗi tháng. Trên 12 hợp đồng đã biết là rủi ro, nó bắt được 11; frontier model chỉ bắt được 7."
        ],
        "takeaway": "Chỉ trả tiền cho việc suy nghĩ ở nơi lỗi suy luận đắt giá.",
        "subs": {
          "rs": "nghĩ trước · ~60 s · bắt 11/12"
        },
        "metrics": [
          {
            "label": "Chi phí hợp đồng",
            "value": "≈ $250 / tháng"
          },
          {
            "label": "Độ trễ",
            "value": "≈ 60 s"
          },
          {
            "label": "Rủi ro bắt được",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "hợp đồng"
        ]
      },
      {
        "title": "Khuôn mẫu mang theo đến mọi khách hàng",
        "text": [
          "Cùng một nhà bán lẻ, ba model, và hóa đơn giảm từ khoảng $65k xuống $14k mỗi tháng trong khi chất lượng rà soát hợp đồng tăng lên.",
          "Quy tắc: bắt đầu với <b>model nhỏ nhất vượt qua bài đánh giá của bạn</b> cho tác vụ đó, và chỉ nâng lên khi eval bảo vậy. Model thay đổi vài tháng một lần; tập eval là thứ cho phép bạn chuyển đổi an toàn."
        ],
        "takeaway": "Model nhỏ nhất vượt qua eval, cho từng khối việc.",
        "metrics": [
          {
            "label": "Hóa đơn tháng",
            "value": "$65k → $14k"
          },
          {
            "label": "Rủi ro HĐ bắt được",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một ngân hàng cần phân loại 5 triệu giao dịch mỗi ngày vào 20 danh mục, trên server của chính họ. Ứng viên đầu tiên tốt nhất?",
        "options": [
          "Một reasoning model",
          "Frontier model lớn nhất qua API",
          "Một small language model đã fine-tune",
          "Một vision-language model"
        ],
        "why": "Hẹp, khối lượng lớn, on-premises: SLM rẻ, nhanh và có thể host tại chỗ. Hãy kiểm tra nó với một tập eval trước."
      },
      {
        "q": "Khi nào độ trễ và chi phí cao hơn của reasoning model là xứng đáng?",
        "options": [
          "Lời chào trong live chat",
          "Phân tích nhiều bước, nơi sai lầm tốn kém và khối lượng thấp",
          "Gắn nhãn hàng triệu đoạn văn ngắn",
          "Tự động hoàn thành khi gõ"
        ],
        "why": "Reasoning model đánh đổi tốc độ và token để có câu trả lời nhiều bước tốt hơn. Điều đó hợp với tác vụ hiếm, rủi ro cao, không hợp với tác vụ khối lượng lớn hay thời gian thực."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: model lớn, hóa đơn nhỏ",
    "summary": "Vì sao một model MoE 400B tham số có thể chạy mỗi token như model 17B, và việc host nó vẫn tốn những gì.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"invoice\"",
        "tag": "đầu vào"
      },
      "router": {
        "label": "Router",
        "sub": "chấm điểm cả 64 expert",
        "tag": "gate"
      },
      "dense": {
        "label": "Lớp dense",
        "sub": "mọi trọng số, mọi token"
      },
      "e1": {
        "label": "Expert 1",
        "sub": "rảnh"
      },
      "e2": {
        "label": "Expert 2",
        "sub": "rảnh"
      },
      "e3": {
        "label": "Expert 3",
        "sub": "rảnh"
      },
      "e4": {
        "label": "Expert 64",
        "sub": "rảnh"
      },
      "mix": {
        "label": "Tổng có trọng số",
        "sub": "sang lớp tiếp theo"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Câu đố của khách hàng",
        "text": [
          "Một công ty logistics so sánh các open model để tự host. Một model được ghi là \"400B tổng, 17B active\", và giá mỗi token ngang một model cỡ vừa. CTO hỏi: \"Sao một model 400B lại rẻ thế được?\"",
          "Hãy bắt đầu với một model <b>dense</b> thông thường: mọi token đi qua mọi trọng số ở mọi lớp. Một model dense 70B thực hiện khoảng 70B phép nhân-cộng cho mỗi token."
        ],
        "takeaway": "Trong model dense, tính toán mỗi token = toàn bộ tham số.",
        "metrics": [
          {
            "label": "Dense 70B",
            "value": "dùng 70B / token"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Chia lớp thành các expert",
        "text": [
          "Một model <b>Mixture of Experts</b> (MoE) thay khối feed-forward lớn ở mỗi lớp bằng nhiều khối nhỏ hơn gọi là expert, cộng với một <b>router</b> nhỏ. Bài này dùng một thiết kế minh họa với 64 expert mỗi lớp; model thực tế thì khác nhau.",
          "Các expert giữ phần lớn trọng số, nên tổng tăng lên 400B. Câu hỏi là mỗi token thực sự dùng bao nhiêu trong số đó."
        ],
        "metrics": [
          {
            "label": "Expert / lớp",
            "value": "64"
          },
          {
            "label": "Tổng tham số",
            "value": "400B"
          }
        ]
      },
      {
        "title": "Router chọn hai",
        "text": [
          "Với token \"invoice\", router chấm điểm cả 64 expert và chỉ giữ 2 cao nhất: Expert 2 (trọng số 0.7) và Expert 3 (trọng số 0.3). 62 expert còn lại không làm gì cho token này.",
          "Đây gọi là <b>kích hoạt thưa</b> (sparse activation). Mỗi token dùng các lớp chung (≈ 5B) cộng 2 trong 64 expert (≈ 12B), tức khoảng 17B trong 400B."
        ],
        "takeaway": "Top-k routing: mỗi token chỉ ghé qua vài expert.",
        "subs": {
          "e2": "active · 0.7",
          "e3": "active · 0.3"
        },
        "metrics": [
          {
            "label": "Tham số active",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "invoice",
          "0.7",
          "0.3"
        ]
      },
      {
        "title": "Trộn đầu ra, đi tiếp",
        "text": [
          "Đầu ra của hai expert được trộn theo trọng số router, 0.7 và 0.3, rồi chuyển sang lớp tiếp theo. Mỗi lớp có router và expert riêng, nên một token đi theo đường khác nhau ở mỗi độ sâu."
        ],
        "flows": [
          "×0.7",
          "×0.3"
        ]
      },
      {
        "title": "Token khác, expert khác",
        "text": [
          "Token tiếp theo trong một phiếu giao hàng tiếng Đức, \"Rechnung\", được chuyển đến Expert 1 và Expert 64. Các expert có xu hướng chuyên về những mẫu mà model tự phát hiện trong quá trình huấn luyện (một ngôn ngữ, cú pháp code, con số), chứ không phải chủ đề do bạn gán.",
          "Trong quá trình huấn luyện, một <b>quy tắc cân bằng</b> ngăn router dồn mọi thứ vào vài expert ưa thích."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "active · 0.6",
          "e2": "rảnh",
          "e3": "rảnh",
          "e4": "active · 0.4"
        },
        "flows": [
          "Rechnung",
          "0.6",
          "0.4"
        ]
      },
      {
        "title": "Ý nghĩa với khách hàng",
        "text": [
          "Tốc độ và giá mỗi token đi theo số tham số <em>active</em>, nên model sinh nhanh xấp xỉ một model dense 17B trong khi biết nhiều hơn hẳn.",
          "Nhưng bộ nhớ đi theo <em>tổng</em>: toàn bộ 400B trọng số phải được nạp, khoảng 400 GB ở 8-bit, nghĩa là cần một server nhiều GPU. Qua API thì đó là chuyện của nhà cung cấp; on-premises thì đó là chuyện của khách hàng."
        ],
        "takeaway": "MoE: trả tính toán cho expert active, trả bộ nhớ cho tất cả.",
        "subs": {
          "e1": "trong bộ nhớ GPU",
          "e2": "trong bộ nhớ GPU",
          "e3": "trong bộ nhớ GPU",
          "e4": "trong bộ nhớ GPU"
        },
        "metrics": [
          {
            "label": "Tính toán",
            "value": "≈ model 17B"
          },
          {
            "label": "Bộ nhớ",
            "value": "≈ 400 GB"
          },
          {
            "label": "Phần cứng",
            "value": "8 × GPU 80 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Khách hàng muốn tự host một model MoE \"400B tổng / 17B active\" trên một GPU 48 GB vì \"nó chỉ dùng 17B\". Bạn nói gì?",
        "options": [
          "Được, 17B vừa trong 48 GB",
          "Toàn bộ 400B trọng số phải nằm trong bộ nhớ, nên cần nhiều bộ nhớ GPU hơn hẳn",
          "Model MoE không thể tự host",
          "Chỉ router cần GPU"
        ],
        "why": "Expert nào cũng có thể được chọn cho token tiếp theo, nên tất cả phải luôn được nạp. Tham số active quyết định tính toán, tổng tham số quyết định bộ nhớ."
      }
    ]
  },
  "llm-routing": {
    "title": "LLM routing: gửi mỗi câu hỏi đến đúng model",
    "summary": "Một công ty viễn thông cắt khoảng một phần ba hóa đơn model hằng ngày bằng cách chuyển câu hỏi dễ sang một model nhỏ.",
    "nodes": {
      "users": {
        "label": "Khách hàng",
        "sub": "100k câu hỏi/ngày"
      },
      "router": {
        "label": "Router",
        "sub": "classifier · 20 ms"
      },
      "small": {
        "label": "Model nhỏ",
        "sub": "$0.20 / M token · 0.4 s"
      },
      "front": {
        "label": "Frontier model",
        "sub": "$3 / M token · 2.5 s"
      },
      "reason": {
        "label": "Reasoning model",
        "sub": "$8 / M token · 20 s"
      },
      "check": {
        "label": "Kiểm tra độ tin cậy",
        "sub": "đúng định dạng? đủ chắc?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "mọi thứ",
      "u-r": "câu hỏi",
      "r-s": "đơn giản",
      "r-f": "vừa",
      "r-x": "phức tạp",
      "c-f": "chuyển lên"
    },
    "steps": [
      {
        "title": "Mọi câu hỏi đều đi tới model lớn",
        "text": [
          "Trợ lý hỗ trợ của một công ty viễn thông gửi cả 100,000 câu hỏi mỗi ngày tới một frontier model. Câu trả lời tốt, nhưng hóa đơn là $450 mỗi ngày và một câu trả lời thường mất 2.5 giây.",
          "\"Gói Unlimited giá bao nhiêu?\" nhận cùng sự đối xử đắt đỏ như một tranh chấp hóa đơn ba tháng."
        ],
        "metrics": [
          {
            "label": "Chi phí",
            "value": "$450 / ngày"
          },
          {
            "label": "Độ trễ thường gặp",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Nhìn vào lưu lượng trước",
        "text": [
          "Bạn gán nhãn <b>một mẫu gồm 1,000 câu hỏi thật</b>. 70% là đơn giản (giá gói cước, đặt lại PIN), 25% là vừa (so sánh gói, xử lý sự cố router), 5% là phức tạp (tranh chấp qua nhiều hóa đơn).",
          "Một model không thể vừa rẻ nhất vừa thông minh nhất. Các câu hỏi khác nhau xứng đáng với các model khác nhau."
        ],
        "takeaway": "Routing bắt đầu bằng một mẫu lưu lượng thật đã gán nhãn.",
        "subs": {
          "small": "hợp 70% · $0.20 / M · 0.4 s",
          "front": "hợp 25% · $3 / M · 2.5 s",
          "reason": "hợp 5% · $8 / M · 20 s"
        },
        "metrics": [
          {
            "label": "Đơn giản",
            "value": "70%"
          },
          {
            "label": "Vừa",
            "value": "25%"
          },
          {
            "label": "Phức tạp",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Đặt một router phía trước",
        "text": [
          "Một <b>router</b> quyết định, cho từng câu hỏi, model nào nên trả lời. Nó có thể là một classifier nhỏ huấn luyện trên 1,000 nhãn của bạn, một phép so khớp độ tương đồng embedding với các câu hỏi mẫu, hoặc một lời gọi LLM rẻ tiền.",
          "Nó phải nhanh và rẻ, nếu không nó sẽ ăn hết phần tiết kiệm: ở đây là 20 ms và một phần nhỏ của một cent."
        ],
        "metrics": [
          {
            "label": "Thời gian router",
            "value": "20 ms"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Câu hỏi đơn giản đi tới model nhỏ",
        "text": [
          "\"Gói Unlimited giá bao nhiêu?\" đi tới model nhỏ, trả lời trong 0.4 s với một phần rất nhỏ của chi phí.",
          "Trên tập eval gồm các câu hỏi đơn giản, nó đạt 96% so với 97% của frontier model. Khoảng cách một điểm đó đáng để đổi lấy chi phí thấp hơn 15 lần ở đây; bạn sẽ không chấp nhận nó với tranh chấp hóa đơn."
        ],
        "metrics": [
          {
            "label": "Tỷ phần",
            "value": "70k / ngày"
          },
          {
            "label": "Eval (đơn giản)",
            "value": "96% vs 97%"
          }
        ],
        "flows": [
          "đơn giản"
        ]
      },
      {
        "title": "Vừa đến frontier, phức tạp đến reasoning",
        "text": [
          "Xử lý sự cố đi tới frontier model như trước. Tranh chấp hóa đơn đi tới một reasoning model, xem xét nhiều hóa đơn từng bước một; nó chậm và đắt, nhưng chỉ 5,000 câu hỏi mỗi ngày cần đến nó.",
          "Chất lượng ở câu hỏi khó thực ra còn <em>tăng</em>, vì giờ chúng được xử lý bởi một model mạnh hơn trước."
        ],
        "flows": [
          "vừa",
          "phức tạp"
        ]
      },
      {
        "title": "Lưới an toàn: chuyển lên khi không chắc",
        "text": [
          "Router cũng có lúc sai. Sau khi model nhỏ trả lời, <b>một bước kiểm tra nhanh</b> tìm dấu hiệu cảnh báo: độ tin cậy thấp, định dạng không hợp lệ, hoặc một chủ đề model nhỏ không nên xử lý. Nếu không đạt, câu hỏi được chuyển tới frontier model.",
          "Khoảng 4% câu hỏi đơn giản bị chuyển lên. Người dùng đợi lâu hơn một chút, nhưng không bao giờ nhận câu trả lời kém."
        ],
        "takeaway": "Route rẻ trước, chuyển lên khi nghi ngờ.",
        "metrics": [
          {
            "label": "Chuyển lên",
            "value": "4% câu đơn giản"
          }
        ],
        "flows": [
          "trả lời",
          "thử lại"
        ]
      },
      {
        "title": "Kết quả, đã đo lường",
        "text": [
          "Cùng trợ lý, cùng tập eval. Hóa đơn hằng ngày giảm từ $450 xuống khoảng $310, độ trễ thường gặp từ 2.5 s xuống 0.6 s, và chất lượng tổng thể từ 92% lên 93%.",
          "Lưu lượng thay đổi theo thời gian (ra mắt điện thoại mới, thay đổi giá), nên hãy kiểm tra lại quyết định của router với eval mỗi tháng."
        ],
        "takeaway": "Routing mua được chi phí và tốc độ; eval chứng minh bạn không trả giá bằng chất lượng.",
        "metrics": [
          {
            "label": "Chi phí",
            "value": "$450 → $310 / ngày"
          },
          {
            "label": "Độ trễ thường gặp",
            "value": "2.5 → 0.6 s"
          },
          {
            "label": "Chất lượng",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "Q",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bản thân router là một lời gọi frontier model mất 2 giây. Vấn đề là gì?",
        "options": [
          "Không sao, độ chính xác quan trọng nhất",
          "Nó thêm độ trễ và chi phí vào mọi request, ăn mất phần tiết kiệm",
          "Router phải dựa trên luật",
          "Nó sẽ gửi mọi thứ tới reasoning model"
        ],
        "why": "Router chạy trên mọi request, nên nó phải rẻ hơn và nhanh hơn nhiều so với các model mà nó chọn giữa."
      },
      {
        "q": "Sau khi routing, chất lượng câu hỏi đơn giản giảm từ 97% xuống 89%. Cách sửa tốt nhất là gì?",
        "options": [
          "Bỏ hẳn model nhỏ",
          "Thêm bước kiểm tra độ tin cậy để chuyển lên các câu trả lời đáng ngờ, và huấn luyện lại router trên các ví dụ bị route sai",
          "Tăng temperature của model nhỏ",
          "Route theo độ dài tin nhắn"
        ],
        "why": "Giữ phần tiết kiệm ở nơi model nhỏ làm tốt, bắt các trường hợp đáng ngờ bằng fallback, và sửa router bằng những câu hỏi nó đã route sai."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Model đọc một bức ảnh thế nào: vision-language model",
    "summary": "Một công ty bảo hiểm muốn AI xem ảnh xe hư hỏng và hóa đơn scan: theo chân một bức ảnh từ pixel đến token, tính chi phí, và biết khi nào OCR thường là lựa chọn tốt hơn.",
    "nodes": {
      "photo": {
        "label": "Ảnh hồ sơ",
        "sub": "xe bị móp · 448×448 px",
        "tag": "hình ảnh"
      },
      "prompt": {
        "label": "Câu hỏi giám định",
        "sub": "\"Hư hỏng gì?\" · 15 token",
        "tag": "văn bản"
      },
      "patches": {
        "label": "Patch",
        "sub": "lưới 28 × 28 ô 16×16 px"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "mỗi patch → 1,024 số"
      },
      "proj": {
        "label": "Projector",
        "sub": "1,024 → 4,096 số"
      },
      "llm": {
        "label": "Language model",
        "sub": "chỉ đọc token văn bản"
      },
      "ans": {
        "label": "Câu trả lời",
        "sub": "đang chờ",
        "tag": "văn bản ra"
      },
      "inv": {
        "label": "Hóa đơn scan",
        "sub": "hóa đơn sửa xe · 1 trang",
        "tag": "tài liệu"
      },
      "ocr": {
        "label": "OCR",
        "sub": "ảnh → văn bản · ≈ 400 token"
      },
      "rule": {
        "label": "Chọn theo tài liệu",
        "sub": "chữ đánh máy: OCR · ảnh, bảng, chữ viết tay: VLM"
      }
    },
    "edges": {
      "p-l": "pixel?",
      "q-l": "token văn bản",
      "j-l": "token ảnh",
      "o-l": "văn bản"
    },
    "steps": [
      {
        "title": "\"AI có xem được ảnh không?\"",
        "text": [
          "Một công ty bảo hiểm xe nhận 8,000 hồ sơ mỗi ngày, mỗi hồ sơ có khoảng 6 ảnh hư hỏng. Giám định viên muốn có một lượt đọc đầu tiên: cái gì bị hỏng, và có khớp với lời kể không?",
          "Một model chỉ đọc văn bản hoàn toàn không nhận được ảnh. Nó chỉ đọc <b>token văn bản</b>, nên các pixel chẳng có chỗ nào để đi."
        ],
        "metrics": [
          {
            "label": "Hồ sơ",
            "value": "8,000 / ngày"
          },
          {
            "label": "Ảnh",
            "value": "≈ 6 mỗi hồ sơ"
          }
        ],
        "flows": [
          "câu hỏi",
          "ảnh"
        ],
        "callout": "Không hỗ trợ đầu vào: image"
      },
      {
        "title": "Bước 1: cắt ảnh thành patch",
        "text": [
          "Một vision-language model (VLM) thêm một phần đầu vào cho hình ảnh. Trước tiên nó đổi kích thước ảnh, ở đây là 448×448 pixel, và cắt thành lưới các ô vuông nhỏ gọi là <b>patch</b>, mỗi ô 16×16 pixel.",
          "448 ÷ 16 = 28, nên bức ảnh thành 28 × 28 = 784 patch."
        ],
        "metrics": [
          {
            "label": "Lưới",
            "value": "28 × 28"
          },
          {
            "label": "Patch",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Bước 2: biến mỗi patch thành số",
        "text": [
          "<b>Vision encoder</b> là một transformer được train trên hàng triệu ảnh có chú thích. Nó biến mỗi patch thành một vector khoảng 1,024 số.",
          "Vì các patch nhìn lẫn nhau, vector của một patch kim loại bị móp \"biết\" nó nằm cạnh đèn pha. Cạnh, màu và hình dạng trở thành ý nghĩa."
        ],
        "subs": {
          "enc": "784 vector × 1,024 số"
        },
        "metrics": [
          {
            "label": "Vector",
            "value": "784"
          },
          {
            "label": "Kích thước",
            "value": "≈ 1,024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Bước 3: dịch sang ngôn ngữ của model",
        "text": [
          "Các vector đó ở trong \"ngôn ngữ\" của encoder, không phải của LLM. Một <b>projector</b> nhỏ ánh xạ mỗi vector vào cùng không gian với word embedding của LLM, ở đây là 4,096 số.",
          "Giờ mỗi patch trông như thêm một token đối với LLM: một token ảnh."
        ],
        "takeaway": "Với LLM, một bức ảnh chỉ là một dãy dài token bổ sung.",
        "subs": {
          "llm": "đọc token ảnh + văn bản"
        },
        "flows": [
          "vector",
          "784 token"
        ]
      },
      {
        "title": "Bước 4: đọc cả hai, trả lời bằng văn bản",
        "text": [
          "LLM đọc 784 token ảnh và 15 token câu hỏi như một chuỗi, với cùng cơ chế attention nó dùng cho chữ. Rồi nó viết câu trả lời như văn bản bình thường.",
          "Cả chồng đó là một <b>vision-language model</b>. Không có loại model mới nào ở cuối: phần \"vision\" chỉ là phần đầu vào bạn vừa xây."
        ],
        "takeaway": "Ảnh → patch → encoder → projector → LLM → văn bản.",
        "subs": {
          "ans": "cản trước nứt, đèn pha trái vỡ"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "câu hỏi",
          null
        ],
        "callout": "Hư hỏng khớp với va chạm đuôi ở tốc độ thấp."
      },
      {
        "title": "Ảnh là phần đắt nhất của prompt",
        "text": [
          "<b>Token ảnh</b> được tính tiền như token văn bản. Một ảnh ≈ 784 token; 6 ảnh ≈ 4,700 mỗi hồ sơ, so với 15 cho câu hỏi. Ảnh lớn hơn hoặc chế độ chi tiết cao có thể đẩy một ảnh vượt 1,500.",
          "8,000 hồ sơ × 4,700 ≈ 38M token mỗi ngày. Hãy nói với khách hàng: đổi kích thước hoặc cắt ảnh vừa đủ cho tác vụ."
        ],
        "takeaway": "Token ảnh chiếm phần lớn hóa đơn: chọn kích thước ảnh có chủ đích.",
        "subs": {
          "photo": "6 ảnh mỗi hồ sơ"
        },
        "labels": {
          "j-l": "≈ 4,700 token"
        },
        "metrics": [
          {
            "label": "Mỗi ảnh",
            "value": "≈ 784 token"
          },
          {
            "label": "Mỗi hồ sơ",
            "value": "≈ 4,700"
          },
          {
            "label": "Mỗi ngày",
            "value": "≈ 38M token"
          }
        ],
        "flows": [
          null,
          "câu hỏi"
        ]
      },
      {
        "title": "Hóa đơn: VLM hay OCR + LLM văn bản?",
        "text": [
          "Với hóa đơn sửa xe đánh máy, <b>OCR</b> thường trích ra văn bản, ≈ 400 token thay vì ≈ 1,500 cho cả trang dạng ảnh, và một LLM văn bản đọc nó vừa rẻ vừa tốt.",
          "Nhưng OCR làm xáo trộn cột trong bảng và đọc sai ghi chú viết tay; VLM thấy được bố cục. Hãy thử cả hai trên 100 tài liệu thật và chọn theo từng loại tài liệu."
        ],
        "takeaway": "OCR cho chữ đánh máy sạch; VLM cho ảnh, bảng phức tạp và chữ viết tay. Để tập kiểm thử quyết định.",
        "subs": {
          "llm": "LLM văn bản là đủ",
          "ans": "phụ tùng €1,240 · công €380"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 token"
          },
          {
            "label": "VLM",
            "value": "≈ 1,500 token"
          }
        ],
        "flows": [
          "trang",
          "400 token",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một công ty logistics muốn đọc 50,000 nhãn vận chuyển đánh máy rõ ràng mỗi ngày và lấy ra mã vận đơn. Cách tiếp cận đầu tiên tốt nhất?",
        "options": [
          "Gửi ảnh từng nhãn cho VLM lớn nhất",
          "OCR nhãn, rồi dùng một model văn bản nhỏ hoặc regex",
          "Train một vision encoder mới",
          "Một reasoning model kèm ảnh"
        ],
        "why": "Chữ đánh máy rõ ràng là thứ OCR làm tốt và rẻ. Chỉ trả tiền cho token ảnh khi bố cục, ảnh chụp hay chữ viết tay cần hiểu hình ảnh thật sự."
      },
      {
        "q": "Một lời gọi VLM với 10 ảnh độ phân giải cao vừa chậm vừa tốn. Cách sửa trực tiếp nhất là gì?",
        "options": [
          "Rút ngắn prompt văn bản",
          "Giảm temperature",
          "Chuyển sang model chỉ đọc văn bản",
          "Đổi kích thước hoặc cắt ảnh để mỗi ảnh thành ít patch và token hơn"
        ],
        "why": "Token ảnh tăng theo số patch, nên ảnh nhỏ hơn hoặc đã cắt sẽ giảm token, chi phí và độ trễ. Prompt văn bản chỉ chiếm phần rất nhỏ."
      }
    ]
  }
});
