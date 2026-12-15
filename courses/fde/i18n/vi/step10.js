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
          "Ở 30 ms mỗi token, 250 token mất khoảng 7.5 giây. Ở đây decode, chứ không phải prefill, chiếm phần lớn thời gian chờ."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7.5 s"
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
          "Decode dùng phép tính độ chính xác thấp, mà GPU chạy chậm hơn prefill",
          "Prompt được đọc lại ở mỗi bước",
          "KV cache nằm trong bộ nhớ CPU và được chép sang GPU ở mỗi bước"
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
          "Với model này, mỗi token giữ khoảng 128 KB key và value (32 lớp × 8 KV head × 128 chiều × 2 × 2 byte). Một cuộc hội thoại 4,000 token chiếm 0.5 GB khi đang chạy.",
          "Vì vậy số người dùng cùng lúc xấp xỉ bằng bộ nhớ trống chia cho <b>số token đang xử lý</b>. Prompt dài trực tiếp làm giảm số người dùng vừa."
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
          "Một server đơn giản đặt trước một khối cho <b>độ dài tối đa</b> (8,192 token = 1 GB) cho mọi request ngay từ đầu. Như vậy được 60 slot.",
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
          "GPU hiệu quả khi decode nhiều request trong một batch. Một <b>static batch</b> 32 request bắt đầu cùng nhau và kết thúc cùng nhau.",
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
          "Trọng số model, chiếm phần lớn 80 GB",
          "Bộ nhớ KV cache, bị lãng phí do đặt trước độ dài tối đa cho mỗi request",
          "Băng thông mạng giữa người dùng và server GPU",
          "Tokenizer, chạy trên CPU trước mỗi request"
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
  "inference-optimization-tricks": {
    "title": "Bốn đòn bẩy cho inference nhanh hơn, rẻ hơn",
    "summary": "Model tự host của một công ty du lịch vừa chậm vừa đắt; kéo từng đòn bẩy một và xem mỗi đòn bẩy làm kim nào dịch chuyển.",
    "nodes": {
      "app": {
        "label": "App hỗ trợ",
        "sub": "8k vào, 300 ra"
      },
      "model": {
        "label": "Model 70B",
        "sub": "16-bit trên 2 GPU"
      },
      "lat": {
        "label": "Độ trễ",
        "sub": "TTFT 1.5 s, tổng 10.5 s"
      },
      "cost": {
        "label": "Chi phí",
        "sub": "2 GPU ≈ $3,600/tháng"
      },
      "quant": {
        "label": "Quantization",
        "sub": "16 → 4 bit",
        "tag": "đòn bẩy 1"
      },
      "spec": {
        "label": "Draft model",
        "sub": "speculative decoding",
        "tag": "đòn bẩy 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "tile trong bộ nhớ on-chip",
        "tag": "đòn bẩy 3"
      },
      "prefix": {
        "label": "Prefix cache",
        "sub": "dùng lại prompt 3,000 token",
        "tag": "đòn bẩy 4"
      }
    },
    "edges": {
      "a-m": "request",
      "m-l": "tốc độ",
      "m-c": "hóa đơn",
      "q-m": "trọng số 4-bit",
      "s-m": "đoán",
      "f-m": "attention theo tile",
      "p-m": "KV dùng lại"
    },
    "steps": [
      {
        "title": "\"Quá chậm, và quá đắt\"",
        "text": [
          "Một công ty du lịch chạy một model mở 70B trên hai GPU của riêng họ. Mỗi request gửi một prompt 8,000 token và nhận câu trả lời 300 token. Nhân viên phải chờ 10.5 giây; phòng tài chính thấy $3,600 mỗi tháng.",
          "Bạn có bốn <b>đòn bẩy</b>, và mỗi cái làm dịch một kim khác nhau. Trước hết hãy hỏi con số nào đang gây đau."
        ],
        "takeaway": "Gọi tên con số đang gây đau: token đầu tiên, tổng thời gian, hay chi phí.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 s"
          },
          {
            "label": "Tổng",
            "value": "10.5 s"
          },
          {
            "label": "Chi phí",
            "value": "$3,600/tháng"
          }
        ],
        "flows": [
          "req",
          "10.5 s",
          "$"
        ]
      },
      {
        "title": "Đòn bẩy 1: quantization thu nhỏ hóa đơn",
        "text": [
          "Bạn đã gặp <b>quantization</b> ở bước 0: trọng số 16-bit thành 4-bit, nên 140 GB co lại còn khoảng 40 GB và một GPU chứa được model. Hóa đơn giảm một nửa.",
          "Decode cũng nhanh hơn (30 → 20 ms mỗi token), vì mỗi token đọc ít byte hơn. Chạy lại eval: chất lượng giảm nhẹ."
        ],
        "subs": {
          "model": "4-bit trên 1 GPU",
          "cost": "1 GPU ≈ $1,800/tháng",
          "lat": "TTFT 1.5 s, tổng 7.5 s"
        },
        "metrics": [
          {
            "label": "Trọng số",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Tổng",
            "value": "7.5 s"
          },
          {
            "label": "Chi phí",
            "value": "$1,800/tháng"
          }
        ],
        "flows": [
          "4-bit",
          "$"
        ]
      },
      {
        "title": "Đòn bẩy 2: model nhỏ đoán, model lớn kiểm tra",
        "text": [
          "Trong <b>speculative decoding</b>, một draft model nhỏ đoán 4 token tiếp theo. Model 70B kiểm tra cả 4 trong một lượt và giữ phần đầu đúng, tự sửa chỗ sai đầu tiên.",
          "Ở đây khoảng 3 trên 4 lần đoán trúng, nên decode chạy nhanh ≈ 2×. Văn bản giống hệt những gì model lớn tự viết."
        ],
        "subs": {
          "lat": "TTFT 1.5 s, tổng 4.5 s"
        },
        "metrics": [
          {
            "label": "Mỗi token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Tổng",
            "value": "4.5 s"
          }
        ],
        "flows": [
          "đoán 4",
          "giữ 3 + 1"
        ],
        "callout": "\"chuyến bay của bạn tới Lisbon\" ✓✓✓ ✗ → giữ 3, sửa 1"
      },
      {
        "title": "Đòn bẩy 3: FlashAttention giữ attention trên chip",
        "text": [
          "Attention so sánh mỗi token prompt với mọi token khác: 8,000 token nghĩa là 64 triệu điểm số mỗi head. Code thông thường ghi tất cả vào bộ nhớ GPU rồi đọc lại.",
          "<b>FlashAttention</b> tính chúng theo từng tile nhỏ trong bộ nhớ on-chip nhanh và không bao giờ lưu cả bảng. Cùng phép toán, ít lưu lượng bộ nhớ hơn nhiều, nên prefill nhanh hơn."
        ],
        "subs": {
          "lat": "TTFT 1.0 s, tổng 4.0 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 → 1.0 s"
          },
          {
            "label": "Tổng",
            "value": "4.0 s"
          }
        ],
        "flows": [
          "tile",
          "1.0 s"
        ]
      },
      {
        "title": "Đòn bẩy 4: đừng bao giờ đọc lại prompt chung",
        "text": [
          "3,000 token đầu của mọi prompt là cùng một bộ chính sách đặt vé. Với <b>prefix caching</b>, server giữ KV cache của chúng sau request đầu tiên, và các request sau chỉ xử lý 5,000 token mới.",
          "Trên server của bạn, một bản cache phục vụ mọi nhân viên, suốt cả ngày."
        ],
        "takeaway": "Mọi request có chung phần đầu? Cache nó một lần.",
        "subs": {
          "lat": "TTFT 0.6 s, tổng 3.6 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.6 s"
          },
          {
            "label": "Tổng",
            "value": "3.6 s"
          }
        ],
        "flows": [
          "req",
          "KV 3k"
        ]
      },
      {
        "title": "Đòn bẩy nào cho lời phàn nàn nào",
        "text": [
          "\"Hóa đơn quá cao\" hoặc \"không vừa GPU\": quantization. \"Câu trả lời hiện ra chậm\": speculative decoding. \"Tài liệu dài thì chậm\": FlashAttention. \"Chữ đầu tiên lâu quá\" với một prompt chung: prefix caching.",
          "Các engine như vLLM có đủ cả bốn. Việc của bạn: <b>đo trước</b>, rồi kéo đúng đòn bẩy."
        ],
        "takeaway": "Đo TTFT, tổng thời gian và chi phí, rồi kéo đòn bẩy làm dịch con số đang gây đau.",
        "metrics": [
          {
            "label": "Tổng",
            "value": "10.5 → 3.6 s"
          },
          {
            "label": "TTFT",
            "value": "1.5 → 0.6 s"
          },
          {
            "label": "Chi phí",
            "value": "$3,600 → $1,800/tháng"
          }
        ],
        "flows": [
          "4-bit",
          "đoán 4",
          "tile",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model tự host của một công ty luật hiện chữ đầu tiên trong 0.3 s, nhưng bản tóm tắt hợp đồng 600 token mất 15 s mới xong. Ngân sách GPU ổn. Đòn bẩy nào trước?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "Batch lớn hơn trên GPU"
        ],
        "why": "Thời gian nằm ở decode, mỗi lượt một token. Speculative decoding lấy được nhiều token cho mỗi lượt của model lớn, với cùng output."
      },
      {
        "q": "50 bot nội bộ của một ngân hàng đều bắt đầu bằng cùng một prompt tuân thủ 5,000 token, và token đầu tiên mất 2 s. Điều gì giúp nhiều nhất?",
        "options": [
          "Prefix caching",
          "Quantize xuống 4-bit",
          "Speculative decoding",
          "Yêu cầu câu trả lời ngắn hơn"
        ],
        "why": "Token đầu chậm cộng một phần đầu dài giống hệt nghĩa là việc prefill bị lặp lại. Cache KV của phần đầu đó sẽ bỏ qua nó ở mọi request."
      }
    ]
  },
  "inference-engines": {
    "title": "Chọn inference engine theo nơi nó chạy",
    "summary": "Một công ty điện lực phục vụ một model 8B theo ba cách: llama.cpp trên laptop offline, SGLang cho các agent dùng chung prompt, TensorRT-LLM cho lưu lượng những đêm bão.",
    "nodes": {
      "rule": {
        "label": "Hỏi trước",
        "sub": "Phần cứng? Lưu lượng? Kỹ năng đội?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "đã fine-tune · 16 GB ở 16-bit"
      },
      "build": {
        "label": "Engine build",
        "sub": "gộp kernel, FP8",
        "tag": "bước biên dịch"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "GGUF 4-bit · 4.9 GB",
        "tag": "engine"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "prefix cache RadixAttention",
        "tag": "engine"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "build cho H100 · FP8",
        "tag": "engine"
      },
      "tech": {
        "label": "Kỹ thuật viên",
        "sub": "laptop, không internet",
        "tag": "offline"
      },
      "agents": {
        "label": "Nền tảng agent",
        "sub": "40 agent, chung prompt 3k",
        "tag": "nội bộ"
      },
      "pub": {
        "label": "Chat sự cố mất điện",
        "sub": "đỉnh bão: 2,000 user",
        "tag": "công khai"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "nhiều agent",
      "d-pub": "đỉnh tải",
      "m-l": "GGUF, 4.9 GB",
      "m-s": "trọng số",
      "b-t": "engine"
    },
    "steps": [
      {
        "title": "Một model, ba nơi để chạy",
        "text": [
          "Một công ty điện lực đã fine-tune một model 8B trên sổ tay sửa chữa của họ. Họ muốn dùng nó ở ba nơi: laptop của kỹ thuật viên tại các trạm biến áp không có sóng, 40 agent nội bộ, và một chat công khai về sự cố mất điện tăng vọt khi có bão.",
          "<b>Inference engine</b> là phần mềm nạp trọng số và phục vụ token. Không engine nào hợp cả ba."
        ],
        "takeaway": "Cùng trọng số, khác engine: chọn theo nơi nó chạy.",
        "metrics": [
          {
            "label": "Model",
            "value": "8B · 16 GB"
          },
          {
            "label": "Triển khai",
            "value": "3"
          }
        ],
        "flows": [
          "?",
          "?",
          "?"
        ]
      },
      {
        "title": "Laptop, không internet: llama.cpp",
        "text": [
          "Ở trạm biến áp không có cloud. llama.cpp chạy trên CPU hoặc Apple silicon của laptop từ một file <b>GGUF</b>: trọng số đã quantize xuống 4 bit, từ 16 GB còn khoảng 4.9 GB.",
          "Một kỹ thuật viên có khoảng 25 token mỗi giây, hoàn toàn offline. Hoàn hảo cho một người dùng, không dành cho hàng trăm người."
        ],
        "subs": {
          "tech": "≈ 25 tok/s · 1 user"
        },
        "metrics": [
          {
            "label": "Tốc độ",
            "value": "≈ 25 tok/s"
          },
          {
            "label": "Người dùng",
            "value": "1"
          },
          {
            "label": "Mạng",
            "value": "không cần"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "\"Ở đây không có sóng, mà nó vẫn trả lời.\""
      },
      {
        "title": "40 agent, một prompt chung: SGLang",
        "text": [
          "Mọi lần gọi agent đều bắt đầu bằng cùng 3,000 token luật lệ và tool schema, cộng khoảng 200 token mới. <b>RadixAttention</b> của SGLang giữ các prefix trong một cây KV cache, nên mỗi lần gọi dùng lại 3,000 token chung và chỉ prefill 200 token của nó.",
          "Constrained decoding nhanh của nó cũng giữ cho JSON của các agent luôn hợp lệ."
        ],
        "takeaway": "Nhiều lần gọi có chung prefix? Dùng engine biết tái sử dụng nó.",
        "subs": {
          "agents": "≈ 4,000 tok/s · 40 agent"
        },
        "metrics": [
          {
            "label": "Prefill mỗi lần gọi",
            "value": "3,200 → 200 tok"
          },
          {
            "label": "Thông lượng",
            "value": "≈ 4,000 tok/s"
          }
        ],
        "flows": [
          "req",
          "JSON"
        ],
        "callout": "3,000 / 3,200 token đã có trong cache"
      },
      {
        "title": "Đêm bão: biên dịch bằng TensorRT-LLM",
        "text": [
          "Khi bão tới, chat công khai tăng vọt lên 2,000 người dùng trên một cụm cố định 4 GPU H100. TensorRT-LLM, trình biên dịch của NVIDIA, chạy một <b>engine build</b> cho đúng loại GPU đó.",
          "Nó gộp nhiều phép toán GPU nhỏ thành ít kernel hơn và lưu trọng số ở FP8, giảm một nửa còn khoảng 8 GB."
        ],
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × H100"
          },
          {
            "label": "Trọng số",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "trọng số",
          "engine H100"
        ]
      },
      {
        "title": "Thông lượng cao nhất, việc vận hành nhiều hơn",
        "text": [
          "Engine đã biên dịch stream khoảng 24,000 token mỗi giây tới 2,000 người dùng, nhiều hơn chừng 30% so với cấu hình mặc định trên cùng card.",
          "Cái giá: mỗi lần fine-tune mới, đổi loại GPU hay nâng cấp engine đều nghĩa là một lần <b>build lại</b> và test lại. Hãy nói với khách hàng rằng họ cần một đội quen với công cụ của NVIDIA."
        ],
        "subs": {
          "pub": "≈ 24,000 tok/s · 2,000 user"
        },
        "metrics": [
          {
            "label": "Thông lượng",
            "value": "≈ 24,000 tok/s"
          },
          {
            "label": "Công vận hành",
            "value": "cao"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Trọng số mới hoặc GPU mới = build lại"
      },
      {
        "title": "Chọn theo phần cứng, lưu lượng và đội ngũ",
        "text": [
          "Cùng model 8B, ba engine. Trước khi chọn một cái, hãy hỏi khách hàng về <b>phần cứng, lưu lượng và đội ngũ</b>: chạy trên gì, bao nhiêu người dùng và bao nhiêu prompt dùng chung, và ai sẽ vận hành nó.",
          "Nếu không có gì đặc biệt, vLLM là lựa chọn mặc định phổ biến. Rồi benchmark trên chính prompt của họ."
        ],
        "takeaway": "Chọn engine theo phần cứng, lưu lượng và đội sẽ vận hành nó.",
        "metrics": [
          {
            "label": "Laptop",
            "value": "25 tok/s · 1"
          },
          {
            "label": "Agent",
            "value": "4k tok/s · 40"
          },
          {
            "label": "Công khai",
            "value": "24k tok/s · 2,000"
          }
        ],
        "flows": [
          "25",
          "4k",
          "24k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một công ty khai khoáng muốn chạy model 8B trên laptop chống sốc sâu trong mỏ không có mạng, mỗi laptop một thanh tra viên. Engine nào phù hợp?",
        "options": [
          "TensorRT-LLM trên cụm H100",
          "SGLang, để tái sử dụng prefix",
          "llama.cpp với một file GGUF 4-bit",
          "Engine nào cũng được, miễn là stream"
        ],
        "why": "Offline, một người dùng, phần cứng khiêm tốn: llama.cpp chạy model GGUF đã quantize ngay trên CPU hoặc Apple silicon. Các engine server giả định có máy GPU và nhiều người dùng."
      },
      {
        "q": "Một công ty luật chạy 200 agent rà soát đều bắt đầu bằng cùng 5,000 token chỉ dẫn, trên GPU thuê mà loại GPU đổi vài tháng một lần. Lựa chọn đầu tiên tốt nhất?",
        "options": [
          "SGLang, để prefix 5,000 token dùng chung được tái sử dụng",
          "TensorRT-LLM, để có thông lượng cao nhất",
          "llama.cpp trên laptop của từng luật sư"
        ],
        "why": "Prefix dùng chung là lợi ích lớn nhất, và SGLang tái sử dụng nó mà không cần build theo từng GPU. Đổi loại GPU thường xuyên sẽ nghĩa là phải build lại TensorRT-LLM liên tục."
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
          "Hai phần ba chi phí là đầu vào. <b>Cắt bỏ phần văn bản chính sách trùng lặp</b> giảm prompt từ 3,000 xuống 1,800 token, và prompt caching tính giá chiết khấu cho prefix cố định 1,200 token.",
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
          "<b>Quantization</b> lưu mỗi trọng số bằng 4 bit thay vì 16, với một hệ số tỷ lệ cho mỗi nhóm trọng số nhỏ. Model co lại còn khoảng 40 GB, vừa trên một GPU với chỗ dư cho KV cache, và decode nhanh hơn.",
          "Hãy chạy lại tập eval: điểm giảm từ 86.0% xuống 84.9%, và khách hàng chấp nhận."
        ],
        "subs": {
          "weights": "4-bit: ≈ 40 GB",
          "evals": "86.0% → 84.9%"
        },
        "metrics": [
          {
            "label": "Kích thước",
            "value": "140 → 40 GB"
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
          "Với khối lượng ổn định này, tự host thắng và giữ dữ liệu tại chỗ. Ở mức 50,000 request mỗi tháng, API chỉ tốn khoảng $400 và GPU phần lớn sẽ ngồi không. <b>Khối lượng và quy định dữ liệu quyết định</b>, không phải sở thích."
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
          "Với nhiều người dùng đồng thời, hãy dùng một trong các engine thông lượng cao ở bài trước, như vLLM.",
          "Với một bản demo trên laptop trong buổi gặp khách hàng không có internet, <b>Ollama</b> chạy một file GGUF đã lượng tử hóa qua llama.cpp trên CPU hoặc GPU nhỏ. Tuyệt vời cho một người, không phải cho 2 triệu request."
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
        "q": "Một request có 1,000 token đầu vào và 600 token đầu ra, giá $3 và $15 mỗi triệu. Nó tốn bao nhiêu?",
        "options": [
          "$0.0030",
          "$0.0120",
          "$0.0168",
          "$0.0090"
        ],
        "why": "1,000 × $3/1M = $0.003 và 600 × $15/1M = $0.009, nên là $0.012. Token đầu ra thường là phần đắt hơn."
      },
      {
        "q": "Bạn lượng tử hóa một model từ 16-bit xuống 4-bit. Bạn phải làm gì trước khi đưa nó lên?",
        "options": [
          "Không gì cả, vì 4-bit giữ chất lượng trong mức nhiễu",
          "Chạy lại tập eval và xác nhận mức giảm chất lượng là chấp nhận được",
          "Fine-tune ở 4-bit để lấy lại chất lượng đã mất",
          "Kiểm tra nó vừa một GPU, vì kích thước là rủi ro duy nhất"
        ],
        "why": "Quantization thường làm giảm chất lượng một chút, đôi khi nhiều hơn ở một số tác vụ cụ thể. Chỉ tập eval của bạn mới cho biết điều đó có chấp nhận được hay không."
      }
    ]
  }
});
