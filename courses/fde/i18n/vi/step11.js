// Tiếng Việt: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt, RAG hay fine-tune?",
    "summary": "Leo từng bậc trên thang tùy biến và học khi nào fine-tuning là lựa chọn đúng.",
    "nodes": {
      "cust": {
        "label": "Trưởng bồi thường",
        "sub": "\"Fine-tune model trên 40k thư của chúng tôi\""
      },
      "r1": {
        "label": "Bậc 1: Prompting",
        "sub": "chỉ dẫn + 5 thư mẫu",
        "tag": "vài giờ"
      },
      "r2": {
        "label": "Bậc 2: RAG",
        "sub": "lấy điều khoản hiện hành",
        "tag": "vài ngày"
      },
      "r3": {
        "label": "Bậc 3: Fine-tune",
        "sub": "dạy văn phong công ty",
        "tag": "vài tuần"
      },
      "out": {
        "label": "Nháp thư từ chối",
        "sub": "đúng định dạng 78%",
        "tag": "đầu ra"
      },
      "data": {
        "label": "Cặp huấn luyện",
        "sub": "3,000 chọn lọc, giữ lại 300"
      },
      "evals": {
        "label": "Eval hồi quy",
        "sub": "thư + tác vụ chung"
      }
    },
    "edges": {
      "c-r1": "bắt đầu ở đây",
      "r1-r2": "sai dữ kiện?",
      "r2-r3": "sai hành vi?",
      "d-r3": "huấn luyện",
      "r3-ev": "kiểm thử"
    },
    "steps": [
      {
        "title": "Khách hàng yêu cầu fine-tuning",
        "text": [
          "Một công ty bảo hiểm y tế soạn thư từ chối bồi thường bằng tay. Trưởng bộ phận bồi thường nói: \"Chúng tôi có 40,000 lá thư cũ. Hãy fine-tune một model trên chúng.\"",
          "Fine-tuning thường là thứ đầu tiên khách hàng yêu cầu và là thứ cuối cùng bạn nên dùng đến. Việc của bạn là tìm ra họ thực sự đang gặp vấn đề gì."
        ],
        "takeaway": "Hãy coi \"fine-tune nó đi\" là một triệu chứng cần chẩn đoán, không phải một spec.",
        "metrics": [
          {
            "label": "Thư lưu trữ",
            "value": "40,000"
          },
          {
            "label": "Cập nhật chính sách",
            "value": "hằng tháng"
          }
        ]
      },
      {
        "title": "Bậc 1: một prompt tốt kèm ví dụ",
        "text": [
          "Bắt đầu với bậc rẻ nhất: chỉ dẫn rõ ràng cộng năm lá thư mẫu trong prompt (<b>few-shot</b>). Mất một buổi chiều và không phải huấn luyện gì.",
          "Trên 200 hồ sơ test, 78% bản nháp có đúng các mục và mã. Không tệ, nhưng prompt dài 1,800 token và các ca sai tốn công sửa tay."
        ],
        "metrics": [
          {
            "label": "Đúng định dạng",
            "value": "78%"
          },
          {
            "label": "Kích thước prompt",
            "value": "1,800 tok"
          }
        ],
        "flows": [
          "hồ sơ",
          "nháp"
        ]
      },
      {
        "title": "Bậc 2: sai dữ kiện là vấn đề của RAG",
        "text": [
          "Phân loại các lỗi. Một số lá thư trích một điều khoản chính sách đã thay đổi tháng trước. Đó là thiếu <em>kiến thức</em>, và fine-tuning là cách sửa kém: dữ kiện nướng vào trọng số <b>sẽ lỗi thời</b> ở lần cập nhật chính sách tiếp theo.",
          "Thay vào đó, hãy truy xuất các điều khoản hiện hành lúc nhận request. Giờ dữ kiện đã đúng, nhưng văn phong công ty vẫn lúc trúng lúc trật."
        ],
        "subs": {
          "out": "dữ kiện đúng, định dạng 81%"
        },
        "metrics": [
          {
            "label": "Trích sai điều khoản",
            "value": "9% → 1%"
          },
          {
            "label": "Đúng định dạng",
            "value": "81%"
          }
        ],
        "flows": [
          "?",
          "điều khoản"
        ]
      },
      {
        "title": "Bậc 3: fine-tune cho hành vi",
        "text": [
          "Các lỗi còn lại là về <em>hành vi</em>: giọng văn, thứ tự các mục, chính xác các mã từ chối. Đó là thứ fine-tuning làm tốt, vì nó <b>thay đổi cách model viết</b>, chứ không phải những gì nó biết.",
          "Sau khi fine-tune, model tuân theo định dạng mà không cần prompt dài, điều này cũng cắt giảm chi phí và độ trễ ở mọi request."
        ],
        "subs": {
          "out": "dữ kiện + định dạng đúng 97%"
        },
        "metrics": [
          {
            "label": "Đúng định dạng",
            "value": "97%"
          },
          {
            "label": "Kích thước prompt",
            "value": "250 tok"
          }
        ],
        "flows": [
          "?",
          "nháp"
        ]
      },
      {
        "title": "Dữ liệu quyết định kết quả",
        "text": [
          "Fine-tuning ở đây là <b>instruction tuning</b>: các cặp gồm <em>đầu vào</em> (dữ kiện hồ sơ + điều khoản đã truy xuất) và <em>lá thư lý tưởng</em>. Trong 40,000 lá thư cũ, nhiều thư đã lỗi thời hoặc không nhất quán, nên đội chọn lọc ra 3,000 thư tốt.",
          "300 cặp được giữ lại và không bao giờ dùng để huấn luyện. Chúng là cách bạn chứng minh model đã tốt hơn."
        ],
        "flows": [
          "cặp"
        ],
        "callout": "3,000 ví dụ sạch thắng 40,000 ví dụ lộn xộn"
      },
      {
        "title": "Kiểm tra xem model đã quên gì",
        "text": [
          "Huấn luyện trên một tác vụ hẹp có thể làm xói mòn các khả năng khác. Đây là <b>catastrophic forgetting</b>: model đã tinh chỉnh giờ viết thư tiếng Tây Ban Nha kém và phớt lờ các chỉ dẫn bất thường.",
          "Chạy eval chung song song với eval tác vụ, trộn khoảng 10% ví dụ chung vào dữ liệu huấn luyện, và kiểm tra lại mỗi lần huấn luyện lại. Continual learning là một quy trình, không phải việc làm một lần."
        ],
        "metrics": [
          {
            "label": "Eval tác vụ",
            "value": "97%"
          },
          {
            "label": "Thư tiếng TBN",
            "value": "88% → 71%"
          }
        ],
        "flows": [
          "chạy"
        ]
      },
      {
        "title": "Hình hài cuối cùng: RAG + model đã tinh chỉnh",
        "text": [
          "Hệ thống được đưa lên dùng cả hai: RAG cung cấp dữ kiện hiện hành, model đã fine-tune cung cấp hành vi. Mỗi bậc giải quyết một vấn đề khác nhau.",
          "Hãy fine-tune khi bạn cần văn phong hay định dạng nhất quán, một prompt ngắn hơn ở khối lượng lớn, hoặc một model nhỏ ngang tầm model lớn. Đừng fine-tune để thêm dữ kiện hay thay đổi."
        ],
        "takeaway": "Dữ kiện → RAG. Hành vi → fine-tuning. Luôn thử prompt trước.",
        "flows": [
          "dữ kiện",
          "văn phong"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một nhà bán lẻ nói: \"Giá thay đổi hằng tuần. Hãy fine-tune model để nó biết giá của chúng tôi.\" Bạn đề xuất gì?",
        "options": [
          "Fine-tune hằng tuần trên bảng giá mới",
          "Truy xuất giá từ catalog lúc nhận request (RAG hoặc một lời gọi tool)",
          "Fine-tune một lần với learning rate lớn hơn",
          "Dùng model lớn hơn, nó sẽ biết giá"
        ],
        "why": "Giá là dữ kiện hay thay đổi. Hãy lấy chúng khi cần; trọng số huấn luyện tuần trước đã lỗi thời."
      },
      {
        "q": "Tình huống nào khiến fine-tuning đáng giá nhất?",
        "options": [
          "Model thiếu các thay đổi chính sách tháng trước, ảnh hưởng đến một phần ba câu trả lời",
          "Người dùng muốn mọi câu trả lời trích dẫn tài liệu nguồn của nó",
          "Một định dạng đầu ra nghiêm ngặt chỉ đạt 80% với prompt 2,000 token, ở mức 50,000 request mỗi ngày, và có hàng nghìn ví dụ tốt",
          "Khách hàng có 40,000 tài liệu và muốn model biết hết"
        ],
        "why": "Hành vi nhất quán ở khối lượng lớn, với sẵn ví dụ tốt, là trường hợp kinh điển. Các phương án khác là vấn đề kiến thức hoặc trích dẫn."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA và QLoRA: fine-tuning trên một GPU",
    "summary": "Đóng băng model lớn, huấn luyện hai ma trận mỏng, và nhét một lần fine-tune model 8B vào 24 GB.",
    "nodes": {
      "x": {
        "label": "Đầu vào lớp x",
        "sub": "4,096 số mỗi token"
      },
      "W": {
        "label": "Trọng số gốc W",
        "sub": "4,096 × 4,096, huấn luyện được"
      },
      "A": {
        "label": "A: ép nhỏ",
        "sub": "4,096 → 16",
        "tag": "adapter"
      },
      "B": {
        "label": "B: mở rộng",
        "sub": "16 → 4,096",
        "tag": "adapter"
      },
      "sum": {
        "label": "Đầu ra lớp",
        "sub": "W·x"
      },
      "gpu": {
        "label": "Một GPU",
        "sub": "bộ nhớ 24 GB"
      },
      "files": {
        "label": "File adapter",
        "sub": "NDA · thuê · M&A, ~80 MB mỗi file"
      }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rank 16",
      "B-s": "+ B·A·x",
      "f-B": "thay vào"
    },
    "steps": [
      {
        "title": "Dữ liệu không được rời đi, và chỉ có một GPU",
        "text": [
          "Một công ty luật muốn tinh chỉnh một open model 8 tỷ tham số để trích xuất điều khoản từ hợp đồng. Hợp đồng không được rời khỏi mạng nội bộ của họ, và máy ML của họ có một GPU 24 GB.",
          "<b>Fine-tune toàn phần</b> cập nhật mọi trọng số và giữ optimizer state cho từng cái: khoảng 16 byte mỗi tham số, tức khoảng 128 GB. Không vừa."
        ],
        "subs": {
          "gpu": "cần ~128 GB, có 24"
        },
        "metrics": [
          {
            "label": "Tham số huấn luyện",
            "value": "8 B"
          },
          {
            "label": "Bộ nhớ cần",
            "value": "≈ 128 GB"
          }
        ]
      },
      {
        "title": "Đóng băng model gốc",
        "text": [
          "Ý tưởng đằng sau <b>LoRA (Low-Rank Adaptation)</b>: thay đổi mà một tác vụ cần là nhỏ so với mọi thứ model đã biết. Vì vậy hãy giữ nguyên các trọng số gốc.",
          "Trọng số đóng băng không cần gradient và không cần optimizer state, vốn là nơi phần lớn bộ nhớ bị tiêu tốn."
        ],
        "subs": {
          "W": "4,096 × 4,096, đóng băng"
        },
        "flows": [
          "x",
          "W·x"
        ]
      },
      {
        "title": "Học thay đổi bằng hai ma trận mỏng",
        "text": [
          "Cạnh mỗi lớp đóng băng, thêm hai ma trận nhỏ: <b>A</b> ép đầu vào xuống còn 16 số, <b>B</b> mở rộng nó trở lại. Tích B·A là phần hiệu chỉnh học được, cộng vào đầu ra bình thường.",
          "Với lớp này, đó là 131,000 số huấn luyện được thay vì 16.7 triệu, dưới 1%. Trên toàn model, khoảng 40 triệu thay vì 8 tỷ."
        ],
        "subs": {
          "sum": "W·x + B·A·x"
        },
        "metrics": [
          {
            "label": "Tham số huấn luyện",
            "value": "≈ 40 M (0.5%)"
          }
        ],
        "flows": [
          "x",
          "16",
          "Δ"
        ]
      },
      {
        "title": "Chỉ LoRA thì vẫn còn chật",
        "text": [
          "Model gốc đóng băng vẫn phải nằm trong bộ nhớ GPU. Ở độ chính xác 16-bit, 8 tỷ trọng số chiếm 16 GB, và <b>activation</b> cho các hợp đồng dài thêm vài GB nữa.",
          "Nó chạy ở khoảng 22 GB, với batch ngắn và không còn chỗ cho tài liệu dài hơn. Dùng được, nhưng chỉ cách một hợp đồng dài là sập vì hết bộ nhớ."
        ],
        "subs": {
          "gpu": "≈ 22 / 24 GB đã dùng"
        },
        "metrics": [
          {
            "label": "Trọng số gốc",
            "value": "16 GB"
          },
          {
            "label": "Tổng",
            "value": "≈ 22 GB"
          }
        ]
      },
      {
        "title": "QLoRA: lưu model gốc ở 4 bit",
        "text": [
          "<b>QLoRA</b> giữ model gốc đóng băng ở dạng 4-bit, khoảng 5 GB, và chỉ giải nén từng lớp lên 16-bit khi tính toán với nó. Adapter vẫn huấn luyện ở 16-bit, nên chất lượng vẫn gần với LoRA thường.",
          "Giờ việc huấn luyện dùng khoảng 10 GB, còn dư chỗ cho hợp đồng 8k token. Toàn bộ lần fine-tune chạy qua đêm trên chính GPU của công ty luật."
        ],
        "subs": {
          "W": "4-bit, đóng băng (≈ 5 GB)",
          "gpu": "≈ 10 / 24 GB đã dùng"
        },
        "metrics": [
          {
            "label": "Trọng số gốc",
            "value": "≈ 5 GB"
          },
          {
            "label": "Tổng",
            "value": "≈ 10 GB"
          }
        ],
        "flows": [
          "huấn luyện"
        ]
      },
      {
        "title": "Adapter là các file nhỏ, hoán đổi được",
        "text": [
          "Kết quả huấn luyện chỉ là A và B cho mỗi lớp: một file 80 MB. Công ty luật huấn luyện một cái cho NDA, một cho hợp đồng thuê, một cho M&A, và phục vụ tất cả trên một bản duy nhất của model gốc.",
          "<b>Prefix tuning</b> là một người họ hàng nhẹ hơn: nó huấn luyện vài token ảo đặt trước đầu vào. Rẻ hơn nữa, nhưng thường kém chính xác hơn LoRA ở các tác vụ khó."
        ],
        "takeaway": "LoRA huấn luyện một phần gắn thêm rất nhỏ; QLoRA thu nhỏ model gốc đóng băng để tất cả vừa trên một GPU.",
        "flows": [
          "thuê",
          "Δ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vì sao LoRA cần ít bộ nhớ GPU hơn nhiều so với fine-tune toàn phần?",
        "options": [
          "Nó lưu mọi trọng số ở 4-bit, nên bộ nhớ giảm bốn lần",
          "Trọng số gốc bị đóng băng, nên chỉ các adapter nhỏ cần gradient và optimizer state",
          "Nó huấn luyện trên ít ví dụ hơn và ngắn hơn, nên activation nhỏ",
          "Nó chuyển optimizer state sang bộ nhớ CPU khi huấn luyện"
        ],
        "why": "Phần lớn bộ nhớ của fine-tune toàn phần là gradient và optimizer state cho mọi trọng số. LoRA chỉ giữ chúng cho các ma trận A và B nhỏ xíu."
      },
      {
        "q": "Chữ Q trong QLoRA thay đổi điều gì?",
        "options": [
          "Adapter được huấn luyện ở 4-bit",
          "Model gốc đóng băng được lưu ở 4-bit, trong khi adapter huấn luyện ở độ chính xác cao hơn",
          "Gradient được lưu ở 4-bit để tiết kiệm bộ nhớ optimizer",
          "Rank của adapter giảm còn một phần tư"
        ],
        "why": "Lượng tử hóa model gốc đóng băng tiết kiệm phần lớn bộ nhớ; các adapter huấn luyện được giữ ở độ chính xác cao hơn để giữ chất lượng."
      }
    ]
  },
  "distill-and-align": {
    "title": "Distillation, RLHF và DPO trong một bức tranh",
    "summary": "Cho một model nhỏ sao chép một model lớn, rồi tinh chỉnh nó theo những gì con người thực sự ưa thích.",
    "nodes": {
      "prompts": {
        "label": "Email khách hàng thật",
        "sub": "50,000 từ quý trước"
      },
      "teacher": {
        "label": "Teacher model",
        "sub": "lớn, ~$0.02 mỗi trả lời"
      },
      "set": {
        "label": "Trả lời của teacher",
        "sub": "50,000 trả lời mẫu"
      },
      "student": {
        "label": "Student model",
        "sub": "8B, ~$0.001 mỗi trả lời"
      },
      "agents": {
        "label": "Nhân viên hỗ trợ",
        "sub": "chọn trả lời tốt hơn"
      },
      "pairs": {
        "label": "Cặp ưa thích",
        "sub": "5,000 chọn vs bị loại"
      },
      "rm": {
        "label": "Reward model",
        "sub": "chấm mọi trả lời"
      }
    },
    "edges": {
      "p-t": "hỏi",
      "t-s": "ghi lại",
      "s-st": "bắt chước",
      "a-p": "gán nhãn",
      "p-rm": "huấn luyện",
      "rm-st": "reward (RL)",
      "p-st": "DPO: trực tiếp"
    },
    "groups": {
      "g-dist": "Distillation · sao chép teacher",
      "g-pref": "Preference tuning · học điều người ta thích"
    },
    "steps": [
      {
        "title": "Model lớn chạy tốt nhưng quá đắt",
        "text": [
          "Một nhà bán lẻ trực tuyến soạn trả lời email khách hàng bằng một frontier model lớn. Chất lượng tuyệt vời. Nhưng với 2 triệu email mỗi tháng, hóa đơn khoảng $40,000 và mỗi trả lời mất 2.5 giây.",
          "Tác vụ hẹp: đơn hàng, đổi trả, giao hàng. Một model nhỏ có thể làm được, nếu nó học từ model lớn."
        ],
        "metrics": [
          {
            "label": "Chi phí tháng",
            "value": "$40,000"
          },
          {
            "label": "Độ trễ",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "email"
        ]
      },
      {
        "title": "Teacher viết sách giáo khoa",
        "text": [
          "Chạy 50,000 email thật qua <b>teacher</b> lớn và lưu mọi câu trả lời. Nếu API cung cấp xác suất token, hãy giữ cả chúng: chúng cho thấy teacher tự tin đến đâu với từng phương án, dạy được nhiều hơn chỉ văn bản cuối cùng."
        ],
        "metrics": [
          {
            "label": "Chi phí gán nhãn một lần",
            "value": "≈ $1,000"
          }
        ],
        "flows": [
          "email",
          "trả lời"
        ]
      },
      {
        "title": "Student học cách bắt chước",
        "text": [
          "Fine-tune một open model 8B (<b>student</b>) trên các câu trả lời đó, dùng LoRA từ bài trước. Đây là knowledge distillation: student sao chép hành vi của teacher trên <em>tác vụ này</em>, không phải kiến thức tổng quát của nó.",
          "Trên 500 email giữ lại, student đạt 94% chất lượng của teacher với chi phí bằng một phần hai mươi."
        ],
        "metrics": [
          {
            "label": "Chất lượng so teacher",
            "value": "94%"
          },
          {
            "label": "Chi phí tháng",
            "value": "≈ $2,000"
          }
        ],
        "flows": [
          "học"
        ]
      },
      {
        "title": "Bắt chước không giống với được ưa thích",
        "text": [
          "Các nhân viên gửi bản nháp vẫn phải sửa chúng: xin lỗi quá nhiều, quá dài, đề nghị hoàn tiền quá sớm. Teacher cũng có những thói quen đó, nên student đã sao chép chúng.",
          "Hãy <b>thu thập sự ưa thích</b>: cho nhân viên xem hai bản nháp cho cùng một email và hỏi cái nào tốt hơn. 5,000 cặp <em>được chọn vs bị loại</em> như vậy nắm bắt được gu của họ."
        ],
        "metrics": [
          {
            "label": "Nháp bị sửa",
            "value": "41%"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RLHF: một reward model làm giám khảo",
        "text": [
          "<b>RLHF</b> kinh điển huấn luyện một reward model riêng trên các cặp, để nó chấm được mọi câu trả lời. Sau đó reinforcement learning đẩy student tạo ra những câu trả lời mà reward model chấm cao.",
          "Nó hiệu quả, và nó đã định hình các chat model ngày nay, nhưng nó nặng nề: nhiều model nằm trong bộ nhớ cùng lúc, và quá trình huấn luyện có thể trôi sang việc lách reward."
        ],
        "flows": [
          "cặp",
          "điểm"
        ]
      },
      {
        "title": "DPO: học thẳng từ các cặp",
        "text": [
          "<b>DPO</b> (Direct Preference Optimization) bỏ qua reward model. Nó huấn luyện student trực tiếp để tăng khả năng của câu trả lời được chọn và giảm khả năng của câu bị loại, so với một bản sao đóng băng của chính nó để không trôi quá xa.",
          "Một vòng lặp huấn luyện bình thường, một GPU, không RL. Với một dự án khách hàng, đây thường là lựa chọn thực tế."
        ],
        "flows": [
          "chọn ↑ loại ↓"
        ]
      },
      {
        "title": "Sao chép vì chi phí, căn chỉnh vì gu",
        "text": [
          "Sau DPO, nhân viên chỉ sửa 12% bản nháp thay vì 41%, và hệ thống tốn một phần hai mươi so với trước. Hãy giữ teacher lại: nó hữu ích để gán nhãn dữ liệu mới và làm judge cho eval."
        ],
        "takeaway": "Distillation sao chép những gì model lớn làm được; RLHF và DPO lái nó theo điều con người ưa thích.",
        "metrics": [
          {
            "label": "Nháp bị sửa",
            "value": "41% → 12%"
          },
          {
            "label": "Chi phí tháng",
            "value": "$40k → $2k"
          },
          {
            "label": "Độ trễ",
            "value": "0.6 s"
          }
        ],
        "flows": [
          "kỹ năng",
          "gu"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Lợi thế thực tế chính của DPO so với RLHF kinh điển là gì?",
        "options": [
          "Nó không cần dữ liệu ưa thích của con người",
          "Nó bỏ qua reward model riêng và vòng lặp RL, huấn luyện trực tiếp trên các cặp được chọn vs bị loại",
          "Nó huấn luyện reward model tốt hơn từ ít cặp ưa thích hơn",
          "Nó cho model khám phá câu trả lời mới trực tuyến khi huấn luyện"
        ],
        "why": "DPO vẫn dùng các cặp ưa thích, nhưng biến chúng thành một mục tiêu huấn luyện đơn giản, nên không phải quản lý reward model hay reinforcement learning."
      },
      {
        "q": "Student sau distillation đã sao chép thói quen xin lỗi quá mức của teacher. Vì sao?",
        "options": [
          "Student quá nhỏ để học",
          "Distillation bắt chước đầu ra của teacher, kể cả các khuyết điểm",
          "Adapter LoRA quá nhỏ để bỏ được phong cách của base model",
          "50,000 email phần lớn là khiếu nại cần lời xin lỗi"
        ],
        "why": "Student học từ câu trả lời của teacher. Để vượt qua thói quen của teacher, bạn cần một tín hiệu khác, như sự ưa thích của con người."
      }
    ]
  }
});
