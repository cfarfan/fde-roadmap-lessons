// Tiếng Việt: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Một LLM gateway đứng trước mọi nhà cung cấp",
    "summary": "Một cửa chính cho mọi lời gọi model: routing, fallback, rate limit và một nơi log duy nhất.",
    "nodes": {
      "a1": {
        "label": "Trợ lý chat",
        "sub": "nhân viên chi nhánh, trực tiếp"
      },
      "a2": {
        "label": "Bộ tóm tắt tài liệu",
        "sub": "batch hằng đêm"
      },
      "a3": {
        "label": "Kiểm tra KYC",
        "sub": "đọc giấy tờ tùy thân"
      },
      "gw": {
        "label": "LLM gateway",
        "sub": "một API, giữ key ở đây",
        "tag": "gateway"
      },
      "pa": {
        "label": "Nhà cung cấp A",
        "sub": "frontier model, $$$"
      },
      "pb": {
        "label": "Nhà cung cấp B",
        "sub": "model vừa, nhanh, $"
      },
      "ps": {
        "label": "Model tự host",
        "sub": "trong VPC ngân hàng"
      },
      "logs": {
        "label": "Log + sổ chi phí",
        "sub": "mọi lời gọi, mọi đội"
      }
    },
    "edges": {
      "d1": "API key riêng",
      "d2": "API key riêng",
      "d3": "code client riêng",
      "gw-l": "log"
    },
    "steps": [
      {
        "title": "Mỗi ứng dụng tự nói chuyện với model",
        "text": [
          "Một ngân hàng có sáu ứng dụng AI; ba cái được thể hiện ở đây. Mỗi cái gọi trực tiếp nhà cung cấp model của mình, với API key riêng dán vào config và code retry riêng.",
          "Không ai trả lời được những câu hỏi đơn giản: tháng trước chúng ta đã chi bao nhiêu, đội nào chi, và điều gì xảy ra khi Nhà cung cấp A bị sập?"
        ],
        "metrics": [
          {
            "label": "API key trong config app",
            "value": "14"
          },
          {
            "label": "Theo dõi chi tiêu",
            "value": "không có"
          }
        ],
        "flows": [
          "gọi",
          "gọi",
          "gọi"
        ]
      },
      {
        "title": "Đặt một cửa chính ở giữa",
        "text": [
          "Một <b>LLM gateway</b> là một proxy mà mọi ứng dụng gọi thay vì gọi nhà cung cấp. Mọi ứng dụng dùng một định dạng request chung, và key của nhà cung cấp chỉ nằm trong gateway.",
          "Chuyển một ứng dụng từ Nhà cung cấp A sang B trở thành một thay đổi config trong gateway, không phải thay đổi code trong ứng dụng."
        ],
        "metrics": [
          {
            "label": "API key trong config app",
            "value": "0"
          }
        ],
        "flows": [
          "req",
          "req",
          "req"
        ]
      },
      {
        "title": "Route mỗi request tới đúng model",
        "text": [
          "Gateway đọc xem ai đang gọi và họ yêu cầu gì, rồi áp dụng luật. Suy luận khó đi tới frontier model, tóm tắt hàng loạt đi tới model rẻ và nhanh, và mọi thứ có dữ liệu định danh khách hàng ở lại trên model tự host.",
          "Routing theo tác vụ thường là khoản tiết kiệm chi phí lớn nhất của cả hệ thống."
        ],
        "labels": {
          "gw-pa": "suy luận khó",
          "gw-pb": "tóm tắt",
          "gw-ps": "có PII"
        },
        "metrics": [
          {
            "label": "Chi phí TB mỗi lời gọi",
            "value": "$0.011 → $0.004"
          }
        ],
        "flows": [
          "khó",
          "hàng loạt",
          "PII"
        ]
      },
      {
        "title": "Fallback khi một nhà cung cấp lỗi",
        "text": [
          "Lúc 10:40, Nhà cung cấp A bắt đầu bị timeout. Gateway cho mỗi lời gọi 3 giây, rồi thử lại trên Nhà cung cấp B. Nhân viên chi nhánh thấy một câu trả lời đơn giản hơn một chút thay vì một lỗi.",
          "Sau 5 lần lỗi trong một phút, một circuit breaker ngừng gửi lưu lượng tới A trong 60 giây, rồi thử lại."
        ],
        "subs": {
          "pa": "timeout từ 10:40"
        },
        "metrics": [
          {
            "label": "Lỗi chat nhân viên thấy",
            "value": "0.2%"
          }
        ],
        "flows": [
          "req",
          "✕",
          "thử lại"
        ]
      },
      {
        "title": "Rate limit và ngân sách cho từng đội",
        "text": [
          "Bộ tóm tắt chạy đêm từng bắn 900 request mỗi phút và dùng hết quota nhà cung cấp của ngân hàng, khiến trợ lý chat trực tiếp cũng hỏng theo.",
          "Giờ mỗi ứng dụng có giới hạn riêng (300 mỗi phút cho batch job) và ngân sách hằng tháng. Request batch thừa chờ trong hàng đợi; lưu lượng chat không bao giờ bị bỏ đói."
        ],
        "subs": {
          "a2": "giới hạn 300 / phút",
          "pa": "frontier model, $$$"
        },
        "metrics": [
          {
            "label": "Giới hạn batch",
            "value": "300 / phút"
          },
          {
            "label": "Độ sẵn sàng chat",
            "value": "99.9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Một log cho chi phí, độ trễ và kiểm toán",
        "text": [
          "Vì mọi lời gọi đều đi qua nó, gateway có thể log ứng dụng, model, token, độ trễ và chi phí ở một nơi, với dữ liệu khách hàng được che. Bộ phận tài chính có hóa đơn theo từng đội; bộ phận bảo mật có dấu vết kiểm toán.",
          "Nó cũng có thể cache các prompt lặp lại: 12% lời gọi của bộ kiểm tra KYC là lặp lại y hệt và giờ không tốn đồng nào."
        ],
        "takeaway": "Gateway biến nhiều lời gọi điểm-tới-điểm mong manh thành một nơi cho routing, failover, giới hạn và log.",
        "metrics": [
          {
            "label": "Chat",
            "value": "$3.1k / tháng"
          },
          {
            "label": "Tóm tắt",
            "value": "$1.4k / tháng"
          },
          {
            "label": "Cache hit",
            "value": "12%"
          }
        ],
        "flows": [
          "ghi lại"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một batch job cứ dùng cạn quota nhà cung cấp dùng chung và làm hỏng ứng dụng chat trực tiếp. Tính năng gateway nào sửa được điều này?",
        "options": [
          "Cache câu trả lời",
          "Rate limit và hàng đợi cho từng ứng dụng",
          "Route tới model lớn hơn",
          "Log số token"
        ],
        "why": "Giới hạn theo ứng dụng ngăn một client ồn ào bỏ đói các client khác; request batch trong hàng đợi chỉ đơn giản chờ đến lượt."
      },
      {
        "q": "Vì sao route các request chứa dữ liệu định danh khách hàng tới model tự host?",
        "options": [
          "Nó luôn chính xác nhất",
          "Nó giữ dữ liệu nhạy cảm bên trong mạng của ngân hàng",
          "Nó không có rate limit",
          "Nó giúp cache được"
        ],
        "why": "Routing theo độ nhạy cảm của dữ liệu là một luật gateway phổ biến: dữ liệu bị quản lý chặt không bao giờ rời môi trường của khách hàng."
      }
    ]
  },
  "where-models-run": {
    "title": "Cloud, GPU của khách hàng, hay trên thiết bị?",
    "summary": "Cân nhắc ba nơi một model có thể chạy, và xem một model server làm gì trên GPU.",
    "nodes": {
      "app": {
        "label": "App ghi chú khám",
        "sub": "3,000 bác sĩ, 40,000 ghi chú/ngày"
      },
      "cloud": {
        "label": "Cloud API",
        "sub": "frontier model được host",
        "tag": "phương án 1"
      },
      "onprem": {
        "label": "GPU bệnh viện",
        "sub": "4 GPU trong data center",
        "tag": "phương án 2"
      },
      "device": {
        "label": "Trên thiết bị",
        "sub": "model 3B nhỏ trên laptop",
        "tag": "phương án 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "chip tăng tốc của nhà CC",
        "tag": "phần cứng"
      },
      "srv": {
        "label": "Model server",
        "sub": "bạn chạy và vá nó"
      },
      "npu": {
        "label": "NPU",
        "sub": "chip AI tiết kiệm điện",
        "tag": "phần cứng"
      }
    },
    "edges": {
      "c-h": "chạy trên",
      "o-s": "chạy",
      "d-n": "chạy trên"
    },
    "steps": [
      {
        "title": "Model nên sống ở đâu?",
        "text": [
          "Một mạng lưới bệnh viện muốn có AI biến mỗi bản ghi âm buổi khám thành một ghi chú lâm sàng. 3,000 bác sĩ, 40,000 ghi chú mỗi ngày, phần lớn trong khoảng 9 đến 11 giờ sáng. Dữ liệu là thông tin sức khỏe của bệnh nhân.",
          "Các kiến trúc sư hỏi FDE: nên chạy cái này trên cloud, trên phần cứng của chúng tôi, hay trên laptop của bác sĩ?"
        ],
        "metrics": [
          {
            "label": "Ghi chú / ngày",
            "value": "40,000"
          },
          {
            "label": "Cao điểm",
            "value": "≈ 8 / s"
          },
          {
            "label": "Mục tiêu",
            "value": "< 5 s"
          }
        ]
      },
      {
        "title": "Phương án 1: một cloud API",
        "text": [
          "Chất lượng model tốt nhất, không cần phần cứng, mở rộng cho mọi đỉnh tải, chạy được trong một tuần. Nhà cung cấp chạy nó trên GPU (tính toán song song đa năng), TPU (chip ma trận của Google) hoặc LPU (chip được xây để sinh token rất nhanh).",
          "Cái giá: dữ liệu bệnh nhân rời khỏi tòa nhà, cần một thỏa thuận dữ liệu đã ký và một region được phê duyệt, và bạn trả tiền theo token mãi mãi."
        ],
        "metrics": [
          {
            "label": "Chất lượng",
            "value": "tốt nhất"
          },
          {
            "label": "Chi phí",
            "value": "≈ $6k / tháng"
          },
          {
            "label": "Dữ liệu rời đi",
            "value": "có"
          }
        ],
        "flows": [
          "ghi chú",
          "chạy"
        ]
      },
      {
        "title": "Phương án 2: GPU của chính khách hàng",
        "text": [
          "Một open-weight model 70B, đã lượng tử hóa, trên bốn GPU trong data center của bệnh viện. Dữ liệu bệnh nhân không bao giờ rời đi, và chi phí chủ yếu là phần cứng cố định.",
          "Nhưng giờ bệnh viện sở hữu một hệ thống serving: ai đó phải định cỡ cho đỉnh tải 9 giờ sáng, vá lỗi, nâng cấp model và trực sự cố."
        ],
        "metrics": [
          {
            "label": "Chất lượng",
            "value": "tốt"
          },
          {
            "label": "Phần cứng",
            "value": "≈ $45k một lần"
          },
          {
            "label": "Dữ liệu rời đi",
            "value": "không"
          }
        ],
        "flows": [
          "ghi chú",
          "chạy"
        ]
      },
      {
        "title": "Phương án 3: trên thiết bị",
        "text": [
          "Laptop mới có NPU, một chip tiết kiệm điện dành cho mạng neural. Một model 3B có thể chạy ở đó: hoạt động offline, hoàn toàn riêng tư, không tốn chi phí cho mỗi ghi chú.",
          "Nhưng model nhỏ viết ghi chú kém hơn, tốn pin với các bản ghi dài, và đội IT phải đẩy bản cập nhật model tới 3,000 máy."
        ],
        "metrics": [
          {
            "label": "Chất lượng",
            "value": "khá"
          },
          {
            "label": "Chi phí / ghi chú",
            "value": "$0"
          },
          {
            "label": "Chạy offline",
            "value": "có"
          }
        ],
        "flows": [
          "ghi chú",
          "chạy"
        ]
      },
      {
        "title": "Bên trong model server",
        "text": [
          "Nếu họ tự host, model server là thứ biến GPU thành thông lượng. Nó nạp trọng số vào bộ nhớ GPU một lần, rồi dùng <b>continuous batching</b>: request mới vào batch ở mọi bước, nên GPU xử lý nhiều ghi chú cùng lúc.",
          "Nó giữ trạng thái attention của mỗi request trong <b>KV cache</b> để token trước không phải tính lại, và stream token về. Bên dưới, các CUDA kernel làm phép toán ma trận thật trên hàng nghìn lõi GPU."
        ],
        "subs": {
          "srv": "continuous batching + KV cache"
        },
        "metrics": [
          {
            "label": "Ghi chú đang xử lý",
            "value": "1 → 32"
          },
          {
            "label": "GPU bận",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "batch 32"
        ]
      },
      {
        "title": "Khuyến nghị: kết hợp theo dữ liệu và tác vụ",
        "text": [
          "FDE đề xuất: viết ghi chú có dữ liệu bệnh nhân trên GPU của bệnh viện; phân tích dữ liệu đã ẩn danh trên một cloud API nơi chất lượng quan trọng nhất; trên thiết bị chỉ để làm sạch bản đọc chính tả offline ở các phòng khám vùng xa.",
          "Quyết định dựa trên độ nhạy cảm dữ liệu, chất lượng cần thiết, khối lượng và ai sẽ vận hành, không phải phương án nào nghe hiện đại nhất."
        ],
        "takeaway": "Nơi model chạy là sự đánh đổi giữa kiểm soát dữ liệu, chất lượng, chi phí và ai là người trực sự cố.",
        "flows": [
          "PHI",
          "ẩn danh",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Continuous batching trong model server cải thiện điều gì nhiều nhất?",
        "options": [
          "Độ chính xác của mỗi câu trả lời",
          "Mức sử dụng GPU và tổng thông lượng, nhờ xử lý nhiều request cùng lúc",
          "Quyền riêng tư dữ liệu",
          "Kích thước context window"
        ],
        "why": "Batching giữ GPU bận với nhiều request cùng lúc thay vì từng cái một, nhân thông lượng lên trên cùng phần cứng."
      },
      {
        "q": "Lý do mạnh nhất để chọn triển khai trên thiết bị là gì?",
        "options": [
          "Nó cho chất lượng trả lời tốt nhất",
          "Nó phải chạy offline và giữ dữ liệu trên thiết bị, và một model nhỏ là đủ tốt",
          "Nó dễ cập nhật nhất",
          "Khách hàng có một cụm GPU lớn"
        ],
        "why": "Trên thiết bị thắng về quyền riêng tư, dùng offline và không tốn chi phí mỗi lời gọi, nhưng thua về kích thước model và quản lý số lượng lớn thiết bị."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Đưa một model mới lên: shadow, canary, LLMOps",
    "summary": "Kiểm thử một model rẻ hơn trên lưu lượng thật mà không khách hàng nào thấy, rồi triển khai nó một cách an toàn.",
    "nodes": {
      "users": {
        "label": "Khách hàng",
        "sub": "120k chat mỗi tuần"
      },
      "router": {
        "label": "Traffic router",
        "sub": "quyết định ai trả lời"
      },
      "v1": {
        "label": "Model v1",
        "sub": "live · 100%",
        "tag": "hiện tại"
      },
      "v2": {
        "label": "Model v2",
        "sub": "fine-tune, rẻ hơn 60%",
        "tag": "ứng viên"
      },
      "cmp": {
        "label": "So sánh",
        "sub": "judge + kiểm tra luật"
      },
      "bundle": {
        "label": "Gói phát hành",
        "sub": "prompt · model · index · tool"
      }
    },
    "edges": {
      "u-r": "chat",
      "r-v1": "live",
      "r-v2s": "bản shadow",
      "r-v2": "5% live",
      "b-v2": "triển khai"
    },
    "steps": [
      {
        "title": "Một model rẻ hơn đã sẵn sàng. Giờ sao?",
        "text": [
          "Bot hỗ trợ của một công ty viễn thông xử lý 120,000 cuộc chat mỗi tuần trên model v1. Đội có một bản v2 đã fine-tune rẻ hơn 60% và đạt điểm ngang bằng trên tập eval offline.",
          "Tập offline có 400 câu hỏi. Khách hàng thật hỏi những thứ chưa ai viết ra. Bật công tắc lúc này sẽ là một canh bạc, không phải một lần phát hành."
        ],
        "metrics": [
          {
            "label": "Chi phí v1",
            "value": "$9.2k / tuần"
          },
          {
            "label": "Eval offline",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "chat",
          "chat"
        ]
      },
      {
        "title": "Shadow: v2 trả lời, không ai thấy",
        "text": [
          "Trong một <b>shadow deployment</b>, router cũng sao chép mọi request thật tới v2. Câu trả lời của v1 đến khách hàng như thường lệ; câu trả lời của v2 chỉ được lưu lại.",
          "Khách hàng không bao giờ tiếp xúc với v2, vậy mà v2 được kiểm thử trên 100% lưu lượng thật. Chi phí duy nhất là phần inference thêm."
        ],
        "subs": {
          "v2": "shadow · lưu câu trả lời"
        },
        "flows": [
          "chat",
          "bản sao"
        ]
      },
      {
        "title": "So sánh các cặp, tìm ra khoảng cách",
        "text": [
          "Trong hai tuần, 180,000 cặp câu trả lời được so sánh bằng một LLM judge cộng với kiểm tra theo luật (số tiền hoàn, tên gói cước). v2 bằng hoặc tốt hơn ở 96% trong số đó.",
          "Nhưng với tranh chấp hóa đơn, nó báo sai số tiền hoàn 23% số lần. Đội thêm 800 ví dụ về thanh toán, huấn luyện lại và chạy shadow lần nữa. Không khách hàng nào bị ảnh hưởng."
        ],
        "metrics": [
          {
            "label": "Bằng hoặc tốt hơn",
            "value": "96%"
          },
          {
            "label": "Tranh chấp hóa đơn",
            "value": "23% sai"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: 5% khách hàng thật",
        "text": [
          "Khi phần thanh toán đã được sửa, v2 giờ trả lời thật cho 5% khách hàng. Đội theo dõi những con số quan trọng: đánh giá của khách hàng, số lần chuyển cho người, độ trễ, chi phí.",
          "Rollback là tự động: nếu tỷ lệ chuyển cho người tăng hơn 2 điểm, router đưa mọi người về v1 trong vòng một phút."
        ],
        "subs": {
          "v2": "canary · 5% live",
          "v1": "live · 95%"
        },
        "metrics": [
          {
            "label": "Chuyển cho người",
            "value": "11.8% vs 12.1%"
          },
          {
            "label": "Tự rollback",
            "value": "+2 điểm"
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Tăng dần, giữ bản cũ sẵn sàng",
        "text": [
          "Trong một tuần, tỷ lệ tăng lên 25%, 50%, 100%. v1 vẫn được triển khai thêm hai tuần làm dự phòng, nên rollback chỉ là một thiết lập trên router, không phải triển khai lại."
        ],
        "subs": {
          "v2": "live · 100%",
          "v1": "dự phòng · 0%"
        },
        "labels": {
          "r-v2": "100% live",
          "r-v1": "dự phòng"
        },
        "metrics": [
          {
            "label": "Chi phí tuần",
            "value": "$9.2k → $3.7k"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps: mọi thứ đều là một lần phát hành",
        "text": [
          "MLOps kinh điển quản lý phiên bản model, feature và dữ liệu huấn luyện. LLMOps thêm nhiều bộ phận chuyển động hơn: prompt, retrieval index, định nghĩa tool, guardrail và eval dựa trên judge.",
          "Thay đổi bất kỳ cái nào trong số đó cũng có thể thay đổi câu trả lời, nên chúng được phát hành cùng nhau như một gói có phiên bản qua cùng con đường shadow → canary → tăng dần. Kể cả khi chỉ sửa một dòng prompt."
        ],
        "takeaway": "Kiểm thử model mới trên lưu lượng thật trong bóng tối trước; coi cả prompt và index là các lần phát hành.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Thuộc tính then chốt của một shadow deployment là gì?",
        "options": [
          "Một phần nhỏ khách hàng thấy model mới",
          "Model mới nhận bản sao lưu lượng thật nhưng câu trả lời của nó không bao giờ được hiển thị cho khách hàng",
          "Model mới chỉ chạy trên tập eval offline",
          "Cả hai model đều trả lời và khách hàng chọn một"
        ],
        "why": "Shadow nghĩa là đầu vào thật với mức tiếp xúc khách hàng bằng 0. Hiển thị cho một phần nhỏ người dùng là canary, giai đoạn tiếp theo."
      },
      {
        "q": "Đâu là mối quan tâm của LLMOps mà MLOps kinh điển thường không có?",
        "options": [
          "Quản lý phiên bản trọng số model",
          "Giám sát độ trễ",
          "Quản lý phiên bản prompt và retrieval index như một phần của lần phát hành",
          "Rollback một lần triển khai tệ"
        ],
        "why": "Prompt, retrieval index và định nghĩa tool thay đổi hành vi model mà không chạm vào trọng số, nên LLMOps phải quản lý phiên bản và kiểm thử chúng như code."
      }
    ]
  }
});
