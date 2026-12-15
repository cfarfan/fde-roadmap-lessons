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
          "<b>Routing theo tác vụ</b> thường là khoản tiết kiệm chi phí lớn nhất của cả hệ thống."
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
          "Sau 5 lần lỗi trong một phút, một <b>circuit breaker</b> ngừng gửi lưu lượng tới A trong 60 giây, rồi thử lại."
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
          "Giờ mỗi ứng dụng có giới hạn riêng (300 mỗi phút cho batch job) và <b>ngân sách hằng tháng</b>. Request batch thừa chờ trong hàng đợi; lưu lượng chat không bao giờ bị bỏ đói."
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
          "Vì mọi lời gọi đều đi qua nó, gateway có thể log ứng dụng, model, token, độ trễ và chi phí ở một nơi, với dữ liệu khách hàng được che. Bộ phận tài chính có hóa đơn theo từng đội; bộ phận bảo mật có <b>dấu vết kiểm toán</b>.",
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
          "Đó là model rẻ nhất cho các kiểm tra ID ngắn",
          "Log của nó dễ kiểm toán hơn log của nhà cung cấp"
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
          "Một mạng lưới bệnh viện muốn có AI biến mỗi bản ghi âm buổi khám thành một ghi chú lâm sàng. 3,000 bác sĩ, 40,000 ghi chú mỗi ngày, 25,000 trong số đó trong khoảng 9 đến 11 giờ sáng. Dữ liệu là thông tin sức khỏe của bệnh nhân.",
          "Các kiến trúc sư hỏi FDE: nên chạy cái này trên cloud, trên phần cứng của chúng tôi, hay trên laptop của bác sĩ?"
        ],
        "metrics": [
          {
            "label": "Ghi chú / ngày",
            "value": "40,000"
          },
          {
            "label": "Cao điểm",
            "value": "≈ 3.5 / s"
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
          "Chất lượng model tốt nhất, không cần phần cứng, mở rộng cho mọi đỉnh tải. Nhà cung cấp chạy nó trên GPU (tính toán song song đa năng), TPU (chip ma trận của Google) hoặc LPU (chip được xây để sinh token rất nhanh).",
          "Cái giá: dữ liệu bệnh nhân rời khỏi tòa nhà theo một thỏa thuận dữ liệu đã ký, và bạn <b>trả tiền theo token</b>: 3,000 token vào và 500 token ra mỗi ghi chú là ≈ $20k mỗi tháng."
        ],
        "metrics": [
          {
            "label": "Chất lượng",
            "value": "tốt nhất"
          },
          {
            "label": "Chi phí",
            "value": "≈ $20k / tháng"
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
          "Một <b>open-weight</b> model 70B, đã lượng tử hóa, trên bốn GPU trong data center của bệnh viện. Dữ liệu bệnh nhân không bao giờ rời đi, và chi phí chủ yếu là phần cứng cố định.",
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
          "Laptop mới có <b>NPU</b>, một chip tiết kiệm điện dành cho mạng neural. Một model 3B có thể chạy ở đó: hoạt động offline, hoàn toàn riêng tư, không tốn chi phí cho mỗi ghi chú.",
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
          "Model server biến GPU thành thông lượng. Nó nạp trọng số vào bộ nhớ GPU một lần, rồi dùng <b>continuous batching</b>: request mới vào batch ở mọi bước, nên GPU xử lý nhiều ghi chú cùng lúc.",
          "Nó giữ trạng thái attention của mỗi request trong <b>KV cache</b> để token trước không phải tính lại, và các CUDA kernel làm phép toán ma trận trên hàng nghìn lõi GPU."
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
          "Độ chính xác của mỗi ghi chú, nhờ so sánh câu trả lời trong một batch",
          "Mức sử dụng GPU và tổng thông lượng, nhờ xử lý nhiều request cùng lúc",
          "Quyền riêng tư dữ liệu, vì request không bao giờ rời server GPU",
          "Tốc độ của một request chạy một mình trên GPU"
        ],
        "why": "Batching giữ GPU bận với nhiều request cùng lúc thay vì từng cái một, nhân thông lượng lên trên cùng phần cứng."
      },
      {
        "q": "Lý do mạnh nhất để chọn triển khai trên thiết bị là gì?",
        "options": [
          "Cho chất lượng ghi chú tốt nhất với bản ghi dài",
          "Nó phải chạy offline và giữ dữ liệu trên thiết bị, và một model nhỏ là đủ tốt",
          "IT có thể đẩy bản cập nhật model tới mọi laptop cùng lúc",
          "Khỏi phải vận hành model server cho đỉnh tải lúc 9 giờ sáng"
        ],
        "why": "Trên thiết bị thắng về quyền riêng tư, dùng offline và không tốn chi phí mỗi lời gọi, nhưng thua về kích thước model và quản lý số lượng lớn thiết bị."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU: vì sao cùng một model lại chạy ở tốc độ khác nhau",
    "summary": "Voice agent của một công ty bảo hiểm có cảm giác chậm ở nhà cung cấp này và nhanh nhạy ở nhà cung cấp khác, với cùng model 70B. Các con chip giải thích lý do.",
    "nodes": {
      "cust": {
        "label": "Voice agent bồi thường",
        "sub": "người gọi chờ mỗi câu trả lời"
      },
      "w": {
        "label": "Cùng model 70B",
        "sub": "70 GB trọng số (8-bit)"
      },
      "ask": {
        "label": "Hỏi trước khi mua chip",
        "sub": "token đầu hay tokens/s? · trực tiếp hay batch? · bao nhiêu người gọi?"
      },
      "gpu": {
        "label": "Bộ nhớ GPU",
        "sub": "80 GB, ≈ 3.35 TB/s",
        "tag": "nhà cung cấp A"
      },
      "cores": {
        "label": "CUDA core",
        "sub": "≈ 17,000 core nhỏ",
        "tag": "GPU"
      },
      "tpu": {
        "label": "TPU pod",
        "sub": "chip ma trận của Google",
        "tag": "nhà cung cấp B"
      },
      "sys": {
        "label": "Systolic array",
        "sub": "128 × 128 bộ nhân",
        "tag": "TPU"
      },
      "lpu": {
        "label": "Chip LPU",
        "sub": "≈ 230 MB SRAM mỗi chip",
        "tag": "nhà cung cấp C"
      },
      "pipe": {
        "label": "Pipeline đã biên dịch",
        "sub": "mọi chu kỳ được lên lịch trước",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "nạp",
      "w-t": "nạp",
      "w-l": "chia"
    },
    "steps": [
      {
        "title": "\"Chúng tôi cần nhanh hơn\"",
        "text": [
          "Đường dây nóng bồi thường của một công ty bảo hiểm dùng một voice agent. Mỗi câu trả lời khoảng 120 token, và hiện nó stream ở khoảng 40 token mỗi giây: mỗi lượt có một khoảng lặng 3 giây. Người gọi cúp máy.",
          "Một nhà cung cấp khác phục vụ <b>cùng model mở 70B</b> ở khoảng 250 token mỗi giây. Cùng trọng số, vậy sao lại chênh lệch? Câu trả lời nằm ở những con chip bên dưới."
        ],
        "metrics": [
          {
            "label": "Hiện nay",
            "value": "≈ 40 tok/s"
          },
          {
            "label": "Lặng mỗi câu",
            "value": "≈ 3 s"
          },
          {
            "label": "Mục tiêu",
            "value": "< 1 s"
          }
        ],
        "flows": [
          "120 token"
        ]
      },
      {
        "title": "GPU: hàng nghìn công nhân tí hon",
        "text": [
          "Nhà cung cấp A nạp trọng số vào bộ nhớ GPU. Một GPU có khoảng 17,000 core nhỏ chạy hàng nghìn thread cùng lúc.",
          "Một <b>CUDA kernel</b> là hàm được khởi chạy trên chúng: một phép nhân ma trận lớn được cắt thành các tile, và mỗi khối thread tính một tile song song."
        ],
        "subs": {
          "cores": "1 matmul → 64 tile cùng lúc"
        },
        "metrics": [
          {
            "label": "Core",
            "value": "≈ 17,000"
          },
          {
            "label": "Tile song song",
            "value": "64"
          }
        ],
        "flows": [
          "70 GB",
          "tile"
        ]
      },
      {
        "title": "Nút thắt thật sự: di chuyển trọng số",
        "text": [
          "Để viết một token, GPU phải đọc cả 70 GB trọng số từ bộ nhớ. Ở khoảng 3.35 TB/s việc đó mất ≈ 21 ms, nên một người gọi không bao giờ có được quá ≈ 48 token/s.",
          "Các core làm xong phép toán rất nhanh rồi ngồi chờ. Giới hạn là <b>memory bandwidth</b>, không phải sức tính toán."
        ],
        "takeaway": "Với một người dùng, tốc độ token do tốc độ di chuyển trọng số quyết định, không phải tốc độ nhân của chip.",
        "subs": {
          "cores": "phần lớn rảnh, chờ dữ liệu"
        },
        "metrics": [
          {
            "label": "Mỗi token",
            "value": "≈ 21 ms"
          },
          {
            "label": "Trần",
            "value": "≈ 48 tok/s"
          },
          {
            "label": "Core bận",
            "value": "thấp"
          }
        ],
        "flows": [
          "70 GB / token"
        ]
      },
      {
        "title": "TPU: dữ liệu đập nhịp qua một lưới",
        "text": [
          "Nhà cung cấp B dùng TPU của Google. Lõi của chúng là một <b>systolic array</b>: một lưới 128 × 128 bộ nhân. Trọng số nằm yên trong lưới; input đập nhịp qua nó từ ô này sang ô khác, như nhịp tim.",
          "Mỗi trọng số nạp một lần được nhiều request cùng dùng lại. Rất hợp với batch lớn và chi phí mỗi token thấp; một người gọi đơn lẻ vẫn phải chờ bộ nhớ."
        ],
        "subs": {
          "sys": "trọng số dùng lại 64× mỗi lần nạp"
        },
        "metrics": [
          {
            "label": "Chi phí mỗi token",
            "value": "thấp"
          },
          {
            "label": "Tốc độ mỗi người",
            "value": "như GPU"
          }
        ],
        "flows": [
          "70 GB",
          "batch 64"
        ]
      },
      {
        "title": "LPU: giữ mọi trọng số trên chip",
        "text": [
          "Nhà cung cấp C dùng LPU (kiểu Groq). Mỗi chip chỉ chứa ≈ 230 MB trong <b>SRAM</b> on-chip, nên model 70 GB được chia trên khoảng 300 chip. Không phải đi ra bộ nhớ ngoài.",
          "Một trình biên dịch lên lịch trước mọi chu kỳ, nên token chảy qua như một dây chuyền lắp ráp: ≈ 250 token/s cho mỗi người gọi. Cái giá: hàng trăm chip cho một model."
        ],
        "takeaway": "LPU mua tốc độ cho từng người dùng bằng rất nhiều chip. Đó là lý do giá mỗi token của nó khác.",
        "subs": {
          "lpu": "≈ 300 chip cho 70 GB"
        },
        "metrics": [
          {
            "label": "Mỗi người gọi",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Lặng mỗi câu",
            "value": "≈ 0.5 s"
          },
          {
            "label": "Chip",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 phần",
          "token"
        ]
      },
      {
        "title": "Điều FDE hỏi trước tiên",
        "text": [
          "\"Nhanh hơn\" có ba nghĩa. <b>Time to first token</b> (đọc một prompt dài, giới hạn bởi tính toán), số token mỗi giây cho một người gọi (giới hạn bởi bộ nhớ), hoặc nhiều người gọi hơn cùng lúc (batching).",
          "Với đường dây nóng này, tốc độ cho từng người gọi là quan trọng nhất: một nhà cung cấp kiểu LPU cho cuộc gọi trực tiếp, batch GPU hoặc TPU giá rẻ cho việc tóm tắt hồ sơ qua đêm."
        ],
        "takeaway": "Cùng model, khác chip: hỏi khách hàng muốn \"nhanh\" theo nghĩa nào trước khi chọn nhà cung cấp.",
        "metrics": [
          {
            "label": "Cuộc gọi trực tiếp",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Việc batch",
            "value": "chi phí thấp nhất"
          }
        ],
        "flows": [
          "trực tiếp",
          "cuộc gọi",
          "batch đêm",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một startup chạy model 13B ở 16-bit (26 GB trọng số) cho một người dùng trên GPU có memory bandwidth 2 TB/s. Họ có thể kỳ vọng tối đa khoảng bao nhiêu tokens/s?",
        "options": [
          "Khoảng 2,000 tokens/s, mỗi GB/s một token",
          "Khoảng 7 tokens/s",
          "Khoảng 75 tokens/s",
          "Chỉ phụ thuộc vào số core của GPU"
        ],
        "why": "Mỗi token đọc toàn bộ trọng số một lần: 26 GB ÷ 2 TB/s ≈ 13 ms, nên tối đa khoảng 75 tokens/s. Memory bandwidth đặt ra trần, không phải số core."
      },
      {
        "q": "Một công ty luật muốn tóm tắt 2 triệu hợp đồng lưu trữ trong một cuối tuần với chi phí thấp nhất. Không ai xem output trực tiếp. Bạn nên đề xuất gì trước?",
        "options": [
          "Một nhà cung cấp kiểu LPU để có tokens/s cao nhất mỗi request",
          "Batch lớn trên GPU hoặc TPU, nơi mỗi lần nạp trọng số phục vụ nhiều tài liệu",
          "Một model lớn hơn để mỗi bản tóm tắt cần ít token hơn",
          "Chạy trên laptop của luật sư để tránh chi phí cloud"
        ],
        "why": "Job batch quan tâm tới tổng thông lượng và giá, không phải tốc độ cho từng người dùng. Batching dùng lại mỗi lần nạp trọng số cho nhiều request, đúng điều GPU và TPU làm với giá rẻ."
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
          "Trong hai tuần, 240,000 cặp câu trả lời được so sánh bằng một LLM judge cộng với <b>kiểm tra theo luật</b> (số tiền hoàn, tên gói cước). v2 bằng hoặc tốt hơn ở 96% trong số đó.",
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
          "<b>Rollback</b> là tự động: nếu tỷ lệ chuyển cho người tăng hơn 2 điểm, router đưa mọi người về v1 trong vòng một phút."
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
          "Trong một tuần, tỷ lệ tăng lên 25%, 50%, 100%. v1 vẫn được triển khai thêm hai tuần làm <b>dự phòng</b>, nên rollback chỉ là một thiết lập trên router, không phải triển khai lại."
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
          "MLOps kinh điển quản lý phiên bản model, feature và dữ liệu huấn luyện. <b>LLMOps</b> thêm nhiều bộ phận chuyển động hơn: prompt, retrieval index, định nghĩa tool, guardrail và eval dựa trên judge.",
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
