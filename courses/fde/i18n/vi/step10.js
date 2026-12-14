// Tiếng Việt: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode và thời gian ra token đầu tiên",
    "summary": "Tách một phản hồi chậm thành hai pha và xem đòn bẩy nào tăng tốc từng pha.",
    "nodes": {
      "rep": {
        "label": "Nhân viên tổng đài",
        "sub": "chờ một gợi ý"
      },
      "app": {
        "label": "Dịch vụ hỗ trợ",
        "sub": "dựng prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6,000 token: luật + transcript + tài liệu"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "đọc cả 6,000 token một lượt",
        "tag": "pha 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "key + value mỗi token"
      },
      "decode": {
        "label": "Decode",
        "sub": "mỗi bước một token",
        "tag": "pha 2"
      },
      "draft": {
        "label": "Draft model",
        "sub": "nhỏ, đoán trước 4 token"
      }
    },
    "edges": {
      "r-a": "hết cuộc gọi",
      "p-a": "6k token",
      "a-p": "prompt",
      "p-kv": "lưu",
      "p-d": "token đầu",
      "kv-d": "đọc",
      "d-a": "token",
      "a-r": "stream",
      "dr-d": "đoán"
    },
    "steps": [
      {
        "title": "\"Gợi ý hiện ra sau khi khách đã cúp máy\"",
        "text": [
          "Tổng đài của một ngân hàng dùng một trợ lý gợi ý câu trả lời tiếp theo cho nhân viên. Mỗi request mang một prompt 6,000 token và nhận về khoảng 250 token. Mất 8.4 giây, nên nhân viên bỏ qua nó.",
          "Để sửa, bạn cần biết 8.4 giây đó đi đâu. Mọi phản hồi của LLM đều có hai pha với chi phí rất khác nhau."
        ],
        "takeaway": "Chậm không phải là một vấn đề duy nhất. Hãy tìm xem pha nào chậm.",
        "metrics": [
          {
            "label": "Tổng thời gian",
            "value": "8.4 s"
          }
        ],
        "flows": [
          "đi",
          "6k"
        ]
      },
      {
        "title": "Pha 1, prefill: đọc toàn bộ prompt một lượt",
        "text": [
          "Trong <b>prefill</b>, model xử lý cả 6,000 token đầu vào song song trong một lượt lớn. GPU bận làm toán, nên prefill bị giới hạn bởi <em>tính toán</em> (compute-bound).",
          "Nó kết thúc với token đầu ra đầu tiên. Khoảng thời gian đến lúc đó là <b>time to first token (TTFT)</b>, và nó tăng theo độ dài prompt."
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
        "title": "Prefill cũng lấp đầy KV cache",
        "text": [
          "Trong khi đọc prompt, mỗi lớp tính một key và một value cho mọi token. Chúng được lưu trong <b>KV cache</b> để không bao giờ phải tính lại.",
          "Không có cache, mỗi token đầu ra mới sẽ đồng nghĩa với việc đọc lại cả 6,000 token đầu vào."
        ],
        "metrics": [
          {
            "label": "Kích thước cache",
            "value": "≈ 0.8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Pha 2, decode: từng token một",
        "text": [
          "Trong <b>decode</b>, model tạo ra một token mỗi bước. Mỗi bước đọc toàn bộ trọng số model và KV cache từ bộ nhớ GPU để làm một lượng toán nhỏ, nên decode bị giới hạn bởi <em>băng thông bộ nhớ</em> (memory-bandwidth-bound).",
          "Ở 33 ms mỗi token, 250 token mất khoảng 7.5 giây. Ở đây decode, chứ không phải prefill, chiếm phần lớn thời gian chờ."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 33 ms ≈ 7.5 s"
          }
        ],
        "flows": [
          "đầu",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Sửa mỗi pha bằng đúng đòn bẩy",
        "text": [
          "Decode: yêu cầu 3 gợi ý gạch đầu dòng ngắn thay vì một đoạn văn (250 → 80 token), và <b>stream</b> các token để nhân viên bắt đầu đọc ngay khi token đầu tiên tới.",
          "Prefill: 4,000 token đầu (luật và ví dụ) giống hệt nhau mỗi lần, nên <b>prompt caching</b> tái sử dụng KV cache của chúng và TTFT giảm xuống."
        ],
        "subs": {
          "prompt": "4,000 token cache + 2,000 mới"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.35 s"
          },
          {
            "label": "Tổng",
            "value": "≈ 3 s"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Đi xa hơn: speculative decoding và tách pha",
        "text": [
          "<b>Speculative decoding</b>: một draft model nhỏ đoán 4 token tiếp theo và model lớn kiểm tra cả 4 trong một lượt. Khi đoán đúng, bạn có nhiều token với giá của một bước, mà đầu ra vẫn y hệt.",
          "Ở quy mô lớn hơn, các đội chạy prefill và decode trên các nhóm GPU riêng (<b>disaggregation</b>) để prompt dài không làm nghẽn việc decode của người dùng khác."
        ],
        "takeaway": "Độ dài prompt quyết định TTFT; độ dài đầu ra quyết định tổng thời gian.",
        "metrics": [
          {
            "label": "Tăng tốc decode",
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
        "q": "TTFT ổn (0.4 s) nhưng câu trả lời đầy đủ mất 9 giây. Thay đổi nào giúp nhiều nhất?",
        "options": [
          "Cache thêm nhiều phần prompt",
          "Yêu cầu đầu ra ngắn hơn và stream chúng",
          "Thêm tài liệu vào prompt",
          "Dùng GPU lớn hơn chỉ cho prefill"
        ],
        "why": "Thời gian nằm ở decode, vốn tăng theo số token đầu ra. Ít token hơn, được stream, sửa được cả độ trễ thật lẫn độ trễ cảm nhận."
      },
      {
        "q": "Vì sao decode thường bị giới hạn bởi băng thông bộ nhớ hơn là tính toán?",
        "options": [
          "Mỗi bước làm ít phép tính nhưng phải đọc toàn bộ trọng số và KV cache từ bộ nhớ",
          "Decode chạy trên CPU",
          "Prompt được đọc lại ở mỗi bước",
          "Token được lưu trên đĩa"
        ],
        "why": "Mỗi bước một token nghĩa là rất ít phép tính cho mỗi byte đọc vào, nên tốc độ bộ nhớ quyết định nhịp độ."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Phục vụ nhiều người dùng: bộ nhớ KV cache, paged attention và continuous batching",
    "summary": "Xem vì sao bộ nhớ GPU, chứ không phải tính toán, giới hạn số người dùng một GPU phục vụ được, và cách các server kiểu vLLM nâng giới hạn đó.",
    "nodes": {
      "queue": {
        "label": "Hàng đợi request",
        "sub": "400 nhân viên, chat + tìm kiếm"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "quyết định ai được chạy"
      },
      "weights": {
        "label": "Trọng số model",
        "sub": "8B tham số × 2 byte = 16 GB"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 GB trống"
      },
      "batch": {
        "label": "Batch đang chạy",
        "sub": "request cùng decode"
      },
      "out": {
        "label": "Người dùng",
        "sub": "token được stream"
      }
    },
    "edges": {
      "q-s": "chờ",
      "s-b": "nhận vào",
      "b-kv": "đọc / ghi"
    },
    "groups": {
      "gpu": "Một GPU 80 GB"
    },
    "steps": [
      {
        "title": "Một GPU, 400 người dùng: giới hạn là gì?",
        "text": [
          "Một nhà sản xuất tự host một open model 8B trên một GPU 80 GB cho 400 người dùng nội bộ. Trọng số chiếm 16 GB. ~60 GB còn lại quyết định có bao nhiêu cuộc hội thoại chạy cùng lúc.",
          "Bộ nhớ trống đó chứa KV cache, và nó đầy nhanh hơn nhiều so với hầu hết mọi người nghĩ."
        ],
        "takeaway": "Sau trọng số, KV cache quyết định có bao nhiêu người dùng vừa.",
        "metrics": [
          {
            "label": "Trọng số",
            "value": "16 GB"
          },
          {
            "label": "Trống cho KV",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "Mỗi token đang xử lý đều tốn bộ nhớ",
        "text": [
          "Với model này, mỗi token giữ khoảng 128 KB key và value (32 lớp × 8 head × 128 chiều × 2 × 2 byte). Một cuộc hội thoại 4,000 token chiếm 0.5 GB khi đang chạy.",
          "Vì vậy số người dùng cùng lúc xấp xỉ bằng bộ nhớ trống chia cho số token đang xử lý. Prompt dài trực tiếp làm giảm số người dùng vừa."
        ],
        "subs": {
          "kv": "128 KB mỗi token"
        },
        "metrics": [
          {
            "label": "Chat 4k token",
            "value": "0.5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Cấp phát ngây thơ lãng phí phần lớn",
        "text": [
          "Một server đơn giản đặt trước một khối cho độ dài tối đa (8,192 token = 1 GB) cho mọi request ngay từ đầu. Như vậy được 60 slot.",
          "Nhưng request trung bình chỉ dùng 1,500 token, nên khoảng 80% bộ nhớ đã đặt trước nằm trống trong khi người dùng mới chờ trong hàng đợi."
        ],
        "subs": {
          "kv": "60 slot, ~80% đặt trước nhưng trống",
          "queue": "140 đang chờ"
        },
        "metrics": [
          {
            "label": "Đồng thời",
            "value": "60"
          },
          {
            "label": "Bộ nhớ lãng phí",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged attention: cấp phát theo trang nhỏ",
        "text": [
          "<b>Paged attention</b> chia KV cache thành các khối nhỏ (mỗi khối 16 token) được cấp dần khi request lớn lên, giống các trang bộ nhớ ảo trong hệ điều hành. Các khối không cần nằm cạnh nhau.",
          "Lãng phí giảm xuống vài phần trăm, và cùng 60 GB giờ chứa được khoảng 300 cuộc hội thoại trung bình."
        ],
        "subs": {
          "kv": "trang 16 token, ~300 chat",
          "queue": "0 đang chờ"
        },
        "metrics": [
          {
            "label": "Đồng thời",
            "value": "~300"
          },
          {
            "label": "Bộ nhớ lãng phí",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static batching: mọi người chờ kẻ chậm nhất",
        "text": [
          "GPU hiệu quả khi decode nhiều request trong một batch. Một static batch 32 request bắt đầu cùng nhau và kết thúc cùng nhau.",
          "Nếu một request viết 900 token còn đa số viết 40, các slot đã xong ngồi không cho đến khi request dài kết thúc, và request mới không thể tham gia."
        ],
        "subs": {
          "batch": "29/32 slot rảnh, chờ 1"
        },
        "metrics": [
          {
            "label": "Thông lượng",
            "value": "1,100 tok/s"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching: vào và ra ở mỗi bước",
        "text": [
          "Với <b>continuous batching</b>, scheduler kiểm tra sau mỗi bước decode: request đã xong rời đi, request đang chờ vào ngay. Batch luôn đầy.",
          "Các server như vLLM mặc định kết hợp điều này với paged attention. Trên cùng GPU, thông lượng tăng từ 1,100 lên khoảng 3,900 token mỗi giây."
        ],
        "takeaway": "Paged attention chứa được nhiều người dùng hơn; continuous batching giữ GPU luôn bận phục vụ họ.",
        "subs": {
          "batch": "slot được lấp lại mỗi bước"
        },
        "metrics": [
          {
            "label": "Thông lượng",
            "value": "3,900 tok/s"
          },
          {
            "label": "Thời gian chờ trung vị",
            "value": "< 0.3 s"
          }
        ],
        "flows": [
          "req",
          "vào",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Người dùng báo hàng đợi dài trên một model tự host, nhưng GPU chỉ dùng 30% năng lực tính toán. Giới hạn khả dĩ nhất là gì?",
        "options": [
          "Model quá nhỏ",
          "Bộ nhớ KV cache, bị lãng phí do đặt trước độ dài tối đa cho mỗi request",
          "Card mạng",
          "Tokenizer"
        ],
        "why": "Khi bộ nhớ được đặt trước theo độ dài tối đa cho mỗi request, GPU hết chỗ cho người dùng từ lâu trước khi hết năng lực tính toán."
      },
      {
        "q": "Continuous batching thay đổi điều gì?",
        "options": [
          "Nó làm mỗi token tính nhanh hơn",
          "Request có thể vào hoặc rời batch sau mỗi bước decode",
          "Nó nén trọng số model",
          "Nó cache câu trả lời cho các câu hỏi lặp lại"
        ],
        "why": "Slot được giải phóng bởi request đã xong được lấp lại ngay lập tức, nên GPU không bao giờ phải chờ request chậm nhất trong một batch cố định."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API hay tự host? Quantization và chi phí mỗi request",
    "summary": "Tính chi phí của một request, rồi quyết định khi nào việc lượng tử hóa và tự chạy một open model là đáng giá.",
    "nodes": {
      "app": {
        "label": "App bồi thường",
        "sub": "2M request / tháng"
      },
      "api": {
        "label": "Hosted API",
        "sub": "$3 vào / $15 ra mỗi 1M token"
      },
      "vllm": {
        "label": "Server vLLM",
        "sub": "open model 70B, GPU của bạn"
      },
      "weights": {
        "label": "Trọng số model",
        "sub": "70B × 16-bit = 140 GB"
      },
      "evals": {
        "label": "Tập eval",
        "sub": "baseline 86.0%"
      },
      "laptop": {
        "label": "Ollama trên laptop",
        "sub": "GGUF qua llama.cpp"
      }
    },
    "edges": {
      "a-api": "3,000 vào + 300 ra",
      "a-v": "cùng request",
      "v-w": "nạp",
      "w-e": "kiểm chất lượng",
      "a-l": "demo, dev"
    },
    "steps": [
      {
        "title": "Tính giá một request trước",
        "text": [
          "App bồi thường của một công ty bảo hiểm gửi 2 triệu request mỗi tháng, mỗi request khoảng 3,000 token đầu vào và 300 token đầu ra. Với giá $3 mỗi triệu token đầu vào và $15 mỗi triệu token đầu ra:",
          "3,000 × $3/1M + 300 × $15/1M = $0.009 + $0.0045 = <b>$0.0135 mỗi request</b>, tức khoảng $27,000 mỗi tháng. Con số duy nhất đó chi phối mọi quyết định sau này."
        ],
        "takeaway": "Chi phí mỗi request × khối lượng là con số mà đội tài chính của khách hàng sẽ hỏi.",
        "metrics": [
          {
            "label": "Mỗi request",
            "value": "$0.0135"
          },
          {
            "label": "Mỗi tháng",
            "value": "$27,000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Đòn bẩy rẻ nhất: gửi ít token hơn",
        "text": [
          "Hai phần ba chi phí là đầu vào. Cắt bỏ phần văn bản chính sách trùng lặp giảm prompt từ 3,000 xuống 1,800 token, và prompt caching tính giá chiết khấu cho prefix cố định 1,200 token.",
          "Trước cả khi bàn về GPU, hóa đơn đã giảm khoảng 40% mà chất lượng trên tập eval không đổi."
        ],
        "labels": {
          "a-api": "1,800 vào (1,200 cache) + 300 ra"
        },
        "metrics": [
          {
            "label": "Mỗi request",
            "value": "≈ $0.008"
          },
          {
            "label": "Mỗi tháng",
            "value": "≈ $16,000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Tự host: model phải vừa",
        "text": [
          "Một số hồ sơ bồi thường chứa bệnh án phải nằm trong trung tâm dữ liệu của công ty bảo hiểm, nên bạn cân nhắc chạy một open model 70B trên vLLM.",
          "Ở 16 bit mỗi trọng số, 70B tham số cần 140 GB chỉ để nạp, chưa tính KV cache. Tức là hai GPU 80 GB cho mỗi bản model."
        ],
        "flows": [
          "req",
          "nạp"
        ],
        "callout": "140 GB > một GPU 80 GB"
      },
      {
        "title": "Quantization: ít bit hơn mỗi trọng số",
        "text": [
          "<b>Quantization</b> lưu mỗi trọng số bằng 4 bit thay vì 16, với một hệ số tỷ lệ cho mỗi nhóm trọng số nhỏ. Model co lại còn khoảng 38 GB và vừa trên một GPU, còn dư chỗ cho KV cache. Decode cũng nhanh hơn, vì mỗi token phải đọc ít byte hơn.",
          "Nó không miễn phí: hãy chạy lại tập eval. Ở đây điểm giảm từ 86.0% xuống 84.9%, mức khách hàng chấp nhận cho khối việc này."
        ],
        "subs": {
          "weights": "4-bit: ≈ 38 GB",
          "evals": "86.0% → 84.9%"
        },
        "metrics": [
          {
            "label": "Kích thước",
            "value": "140 → 38 GB"
          },
          {
            "label": "Chất lượng",
            "value": "−1.1 điểm"
          }
        ],
        "flows": [
          "chạy"
        ]
      },
      {
        "title": "So sánh tổng chi phí hằng tháng",
        "text": [
          "Hai GPU (mỗi cái một model, để dự phòng và chịu tải đỉnh) với giá khoảng $2.50 một giờ là khoảng $3,600 mỗi tháng, cộng thêm một phần thời gian của kỹ sư vận hành chúng.",
          "Với khối lượng ổn định này, tự host thắng và giữ dữ liệu tại chỗ. Ở mức 50,000 request mỗi tháng, API chỉ tốn khoảng $400 và GPU phần lớn sẽ ngồi không. Khối lượng và quy định dữ liệu quyết định, không phải sở thích."
        ],
        "subs": {
          "vllm": "2 GPU, ≈ $3,600 / tháng"
        },
        "metrics": [
          {
            "label": "API (đã cắt gọn)",
            "value": "≈ $16,000/th"
          },
          {
            "label": "Tự host",
            "value": "≈ $3,600/th + vận hành"
          }
        ]
      },
      {
        "title": "Chọn engine phù hợp với việc",
        "text": [
          "Với nhiều người dùng đồng thời, hãy dùng một serving engine xây cho thông lượng: vLLM, SGLang hoặc TensorRT-LLM, với paged attention và continuous batching.",
          "Với một bản demo trên laptop trong buổi gặp khách hàng không có internet, Ollama chạy một file GGUF đã lượng tử hóa qua llama.cpp trên CPU hoặc GPU nhỏ. Tuyệt vời cho một người, không phải cho 2 triệu request."
        ],
        "takeaway": "Cắt token trước; tự host khi khối lượng hoặc quy định dữ liệu biện minh cho nó; luôn kiểm tra lại chất lượng.",
        "flows": [
          "prod",
          "demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một request có 2,000 token đầu vào và 500 token đầu ra, giá $3 và $15 mỗi triệu. Nó tốn bao nhiêu?",
        "options": [
          "$0.0060",
          "$0.0135",
          "$0.0315",
          "$0.0075"
        ],
        "why": "2,000 × $3/1M = $0.006 và 500 × $15/1M = $0.0075, nên là $0.0135. Token đầu ra thường là phần đắt hơn."
      },
      {
        "q": "Bạn lượng tử hóa một model từ 16-bit xuống 4-bit. Bạn phải làm gì trước khi đưa nó lên?",
        "options": [
          "Không gì cả, chất lượng y hệt",
          "Chạy lại tập eval và xác nhận mức giảm chất lượng là chấp nhận được",
          "Huấn luyện lại từ đầu",
          "Tăng gấp đôi context window"
        ],
        "why": "Quantization thường làm giảm chất lượng một chút, đôi khi nhiều hơn ở một số tác vụ cụ thể. Chỉ tập eval của bạn mới cho biết điều đó có chấp nhận được hay không."
      }
    ]
  }
});
