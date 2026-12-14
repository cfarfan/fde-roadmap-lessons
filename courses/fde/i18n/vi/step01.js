// Tiếng Việt: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "train-validation-test-split": {
    "title": "Vì sao chia dữ liệu làm ba phần",
    "summary": "Tập train, validation và test: cách có được một con số mà khách hàng tin tưởng.",
    "nodes": {
      "data": {
        "label": "Hồ sơ đã gán nhãn",
        "sub": "100,000 hồ sơ cũ, 2% gian lận",
        "tag": "dữ liệu khách hàng"
      },
      "train": {
        "label": "Tập train",
        "sub": "70,000 hồ sơ"
      },
      "val": {
        "label": "Tập validation",
        "sub": "15,000 hồ sơ"
      },
      "test": {
        "label": "Tập test",
        "sub": "15,000 hồ sơ · khóa lại"
      },
      "model": {
        "label": "Model gian lận",
        "sub": "đang học…"
      },
      "score": {
        "label": "Điểm báo cáo",
        "sub": "con số khách hàng nghe"
      }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "học",
      "va-m": "so sánh",
      "m-s": "model cuối",
      "te-s": "lần đầu xem"
    },
    "steps": [
      {
        "title": "Khách hàng có dữ liệu lịch sử và muốn một con số",
        "text": [
          "Một công ty bảo hiểm giao cho bạn 100,000 hồ sơ bồi thường cũ, mỗi hồ sơ được điều tra viên gán nhãn \"gian lận\" hoặc \"hợp lệ\". Họ muốn một model gắn cờ gian lận mới, và muốn biết nó sẽ tốt đến đâu <em>trước khi</em> đưa vào vận hành.",
          "Cái bẫy: nếu bạn đo model trên chính các hồ sơ nó đã học, bạn đang chấm điểm học sinh bằng đúng đề thi mà em đó đã ôn."
        ],
        "takeaway": "Một con số chỉ có ý nghĩa trên dữ liệu model chưa từng thấy.",
        "metrics": [
          {
            "label": "Hồ sơ",
            "value": "100,000"
          },
          {
            "label": "Tỷ lệ gian lận",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Chia dữ liệu trước khi làm bất cứ việc gì",
        "text": [
          "Trước khi huấn luyện, hãy chia dữ liệu: khoảng 70% để học, 15% để ra quyết định, 15% giữ lại cho một lần kiểm tra cuối cùng.",
          "Giữ tỷ lệ gian lận 2% như nhau ở mỗi phần (stratified split), nếu không tập test có thể có quá ít ca gian lận để kết luận được gì."
        ],
        "takeaway": "Chia trước, để không quyết định nào chạm vào tập test.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Train: model học từ 70,000 hồ sơ",
        "text": [
          "Model tự điều chỉnh để khớp với các hồ sơ train. Trên tập đó nó đạt độ chính xác 99%, nghe rất ấn tượng nhưng gần như chẳng nói lên gì.",
          "Model có thể học thuộc các đặc điểm riêng của dữ liệu train (thói quen gõ phím của một nhân viên giám định, một mẫu ID hồ sơ) thay vì học xem gian lận trông như thế nào. Đó là <b>overfitting</b>, hay variance cao."
        ],
        "takeaway": "Điểm train cao là chuyện bình thường. Nó chưa chứng minh được gì.",
        "subs": {
          "model": "độ chính xác train 99%"
        },
        "metrics": [
          {
            "label": "Độ chính xác train",
            "value": "99%"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Validate: chọn giữa các phiên bản",
        "text": [
          "Bạn thử ba phiên bản: một bản đơn giản, một bản sâu và một bản ở giữa. Mỗi bản được huấn luyện trên tập train và chấm điểm trên tập validation.",
          "Bản sâu tụt từ 99% xuống 88% trên validation (nó bị overfit). Bản đơn giản đạt 90% (quá đơn giản, bias cao). Bản ở giữa đạt 94% và thắng. Validation là nơi bạn đưa ra lựa chọn."
        ],
        "takeaway": "Dữ liệu validation dùng để chọn model và các thiết lập của nó.",
        "subs": {
          "model": "chọn bản B · val 94%"
        },
        "metrics": [
          {
            "label": "A đơn giản",
            "value": "90%"
          },
          {
            "label": "B vừa",
            "value": "94%"
          },
          {
            "label": "C sâu",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Test một lần, báo cáo con số đó",
        "text": [
          "Chỉ đến lúc này bạn mới mở khóa tập test và chấm điểm model đã chọn, đúng một lần. Nó đạt 93%, thấp hơn validation một chút, điều này là bình thường: bạn đã tinh chỉnh trên validation nên con số đó hơi lạc quan.",
          "93% này là con số bạn đưa vào slide cho khách hàng. Nếu bạn quay lại chỉnh sửa sau khi đã thấy nó, tập test trở thành tập validation thứ hai và mất giá trị."
        ],
        "takeaway": "Tập test chỉ dùng một lần, ở cuối cùng.",
        "subs": {
          "score": "93% trên hồ sơ chưa thấy"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Cẩn thận rò rỉ dữ liệu, chia theo thời gian",
        "text": [
          "Sáu tháng sau khi ra mắt, độ chính xác thực tế là 81%. Nguyên nhân: cùng một người yêu cầu bồi thường xuất hiện ở cả train lẫn test, và một số feature được điền <em>sau khi</em> điều tra. Tập test đã bị rò rỉ (leakage).",
          "Với bất cứ thứ gì dự đoán tương lai, hãy chia theo ngày: train trên hồ sơ 2023–2024, test trên hồ sơ 2025. Bạn nhận được một con số thấp hơn nhưng trung thực trước khi ra mắt, thay vì một bất ngờ sau đó."
        ],
        "takeaway": "Nếu tập test nhìn trộm được tương lai, con số đó là dối trá.",
        "subs": {
          "train": "hồ sơ 2023–2024",
          "test": "chỉ hồ sơ 2025",
          "score": "89% · trung thực"
        },
        "metrics": [
          {
            "label": "Test bị rò rỉ",
            "value": "93%"
          },
          {
            "label": "Thực tế",
            "value": "81%"
          },
          {
            "label": "Chia theo thời gian",
            "value": "89%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bạn thử 12 thiết lập và chọn cái có điểm cao nhất trên tập test. Có gì sai?",
        "options": [
          "Không sai gì, tập test dùng để làm vậy",
          "Tập test đã trở thành tập validation, nên điểm của nó giờ bị lạc quan",
          "Lẽ ra bạn nên dùng tập train",
          "Mười hai thiết lập là quá ít để so sánh"
        ],
        "why": "Mọi quyết định đưa ra bằng tập test đều làm rò rỉ nó. Chọn trên validation, rồi test một lần."
      },
      {
        "q": "Một model churn sẽ dự đoán các ca hủy dịch vụ trong quý tới. Bạn nên chia dữ liệu thế nào?",
        "options": [
          "Xáo trộn ngẫu nhiên 70/15/15",
          "Theo tên khách hàng, thứ tự bảng chữ cái",
          "Theo thời gian: train trên các tháng cũ, test trên giai đoạn gần nhất",
          "Dùng toàn bộ dữ liệu để train và test trên một mẫu trong đó"
        ],
        "why": "Khi model dự đoán tương lai, test trên giai đoạn gần nhất mô phỏng đúng cách nó sẽ được dùng và tránh rò rỉ thông tin tương lai."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precision, recall và confusion matrix",
    "summary": "Vì sao độ chính xác 98% có thể là một model gian lận vô dụng, và cách nói về sự đánh đổi.",
    "nodes": {
      "claims": {
        "label": "Hồ sơ tháng này",
        "sub": "10,000 · 200 là gian lận"
      },
      "model": {
        "label": "Model gian lận",
        "sub": "gắn cờ hồ sơ đáng ngờ"
      },
      "tp": {
        "label": "Bắt được gian lận",
        "sub": "true positive",
        "tag": "gian lận · gắn cờ"
      },
      "fn": {
        "label": "Bỏ sót gian lận",
        "sub": "false negative",
        "tag": "gian lận · không cờ"
      },
      "fp": {
        "label": "Báo động nhầm",
        "sub": "false positive",
        "tag": "hợp lệ · gắn cờ"
      },
      "tn": {
        "label": "Duyệt đúng",
        "sub": "true negative",
        "tag": "hợp lệ · không cờ"
      }
    },
    "edges": {
      "c-m": "chấm điểm",
      "m-tp": "gắn cờ",
      "m-fp": "gắn cờ"
    },
    "groups": {
      "cm": "Confusion matrix · 10,000 hồ sơ"
    },
    "steps": [
      {
        "title": "Công ty bảo hiểm hỏi: \"Nó có chính xác không?\"",
        "text": [
          "Model gian lận chấm điểm mọi hồ sơ. Trong 10,000 hồ sơ tháng này, 200 hồ sơ thực sự là gian lận. Điều tra viên có thể xem xét vài trăm hồ sơ mỗi tháng.",
          "Khách hàng muốn một con số. Độ chính xác (accuracy) là con số hiển nhiên nhất, và ở đây nó là con số sai."
        ],
        "metrics": [
          {
            "label": "Hồ sơ",
            "value": "10,000"
          },
          {
            "label": "Gian lận",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "hồ sơ"
        ]
      },
      {
        "title": "Model 98% không bắt được gì",
        "text": [
          "Hãy tưởng tượng một model lười biếng nói \"hợp lệ\" với mọi hồ sơ. Nó đúng với cả 9,800 hồ sơ hợp lệ và sai với 200 hồ sơ gian lận: độ chính xác 98%, không bắt được ca gian lận nào.",
          "Bốn ô này là <b>confusion matrix</b>: mỗi hồ sơ rơi vào đúng một ô, dựa trên bản chất thật của nó và điều model đã nói. Accuracy che giấu việc lỗi rơi vào ô nào."
        ],
        "takeaway": "Với sự kiện hiếm, accuracy thưởng cho việc không làm gì.",
        "subs": {
          "model": "lười: không gắn cờ gì",
          "tp": "0",
          "fp": "0",
          "fn": "200 bị bỏ sót",
          "tn": "9,800"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "98%"
          },
          {
            "label": "Bắt được gian lận",
            "value": "0 / 200"
          }
        ]
      },
      {
        "title": "Model thật gắn cờ 300 hồ sơ",
        "text": [
          "Model đã huấn luyện gắn cờ 300 hồ sơ. Điều tra viên kiểm tra: 150 là gian lận thật (true positive) và 150 là khách hàng trung thực (false positive). Nó bỏ sót 50 hồ sơ gian lận (false negative).",
          "9,650 hồ sơ còn lại được duyệt đúng. Accuracy vẫn là 98%, nhưng giờ các ô kể một câu chuyện rất khác."
        ],
        "subs": {
          "model": "ngưỡng 0.5",
          "tp": "150 · true positive",
          "fp": "150 · false positive",
          "fn": "50 · false negative",
          "tn": "9,650 · true negative"
        },
        "metrics": [
          {
            "label": "Gắn cờ",
            "value": "300"
          },
          {
            "label": "Accuracy",
            "value": "98%"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Precision: trong số đã gắn cờ, bao nhiêu là gian lận?",
        "text": [
          "<b>Precision</b> = bắt được ÷ đã gắn cờ = 150 ÷ 300 = 50%. Một nửa thời gian của mỗi điều tra viên dành cho khách hàng trung thực, và những khách hàng đó bị chậm nhận tiền bồi thường.",
          "Hãy nói với khách hàng bằng ngôn ngữ của họ: \"Cứ hai cảnh báo thì một cái là thật.\""
        ],
        "takeaway": "Precision đo cái giá của báo động nhầm.",
        "metrics": [
          {
            "label": "Precision",
            "value": "50%"
          }
        ]
      },
      {
        "title": "Recall: trong toàn bộ gian lận, ta bắt được bao nhiêu?",
        "text": [
          "<b>Recall</b> = bắt được ÷ toàn bộ gian lận thật = 150 ÷ 200 = 75%. Một phần tư số ca gian lận vẫn được chi trả.",
          "Bằng ngôn ngữ của khách hàng: \"Chúng ta bắt được ba trên bốn hồ sơ gian lận.\" Nếu trung bình mỗi hồ sơ gian lận là $8,000, 50 ca bỏ sót tốn $400,000 mỗi tháng."
        ],
        "takeaway": "Recall đo cái giá của việc bỏ sót.",
        "metrics": [
          {
            "label": "Recall",
            "value": "75%"
          },
          {
            "label": "Gian lận bỏ sót",
            "value": "$400k / tháng"
          }
        ]
      },
      {
        "title": "Dịch ngưỡng, đánh đổi cái này lấy cái kia",
        "text": [
          "Hạ ngưỡng của model từ 0.5 xuống 0.3 và nó gắn cờ 600 hồ sơ: bắt được 185 ca gian lận (recall 92%), nhưng có 415 báo động nhầm (precision 31%). Nâng ngưỡng lên thì điều ngược lại xảy ra.",
          "Không có bữa trưa miễn phí. Điểm phù hợp là một quyết định kinh doanh: bỏ sót một ca gian lận tốn $8,000, một lần xem xét tốn khoảng $40 thời gian điều tra viên. Đặt cả hai con số trước mặt khách hàng và để họ chọn."
        ],
        "takeaway": "Chọn ngưỡng dựa trên cái giá của bỏ sót so với cái giá của báo động nhầm.",
        "subs": {
          "model": "ngưỡng 0.3",
          "tp": "185 · true positive",
          "fp": "415 · false positive",
          "fn": "15 · false negative",
          "tn": "9,385 · true negative"
        },
        "metrics": [
          {
            "label": "Recall",
            "value": "92%"
          },
          {
            "label": "Precision",
            "value": "31%"
          },
          {
            "label": "Lượt xem xét",
            "value": "600 / tháng"
          }
        ],
        "flows": [
          "185",
          "415"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một công cụ sàng lọc ung thư không được bỏ sót bệnh nhân; xét nghiệm tiếp theo thì rẻ. Bạn ưu tiên chỉ số nào?",
        "options": [
          "Precision",
          "Recall",
          "Accuracy",
          "Training loss"
        ],
        "why": "Bỏ sót là lỗi đắt giá, nên bạn muốn recall cao và chấp nhận nhiều báo động nhầm hơn, vốn sẽ được xét nghiệm rẻ tiền phía sau loại trừ."
      },
      {
        "q": "Một bộ lọc spam gắn cờ 1,000 email; 950 email là spam. Precision của nó là bao nhiêu?",
        "options": [
          "95%",
          "5%",
          "Không thể biết nếu không có số email spam bị bỏ sót",
          "50%"
        ],
        "why": "Precision chỉ cần các email đã gắn cờ: 950 ÷ 1,000 = 95%. Recall mới là thứ cần số spam bị bỏ sót."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Mạng neural học như thế nào",
    "summary": "Forward pass, loss, gradient, cập nhật: vòng lặp đằng sau mọi model được huấn luyện, kể cả LLM.",
    "nodes": {
      "x": {
        "label": "Feature khách hàng",
        "sub": "18 tháng · hóa đơn $72 · 4 cuộc gọi hỗ trợ"
      },
      "net": {
        "label": "Mạng neural",
        "sub": "3 lớp · 12,000 trọng số"
      },
      "out": {
        "label": "Dự đoán",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Nhãn thật",
        "sub": "khách đã rời đi (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "ta sai đến mức nào?"
      },
      "gd": {
        "label": "Gradient descent",
        "sub": "bước nhảy (learning rate) 0.01",
        "tag": "optimizer"
      }
    },
    "edges": {
      "x-n": "đầu vào",
      "n-o": "sigmoid",
      "o-l": "so sánh",
      "l-g": "gradient",
      "g-n": "chỉnh trọng số"
    },
    "steps": [
      {
        "title": "Forward pass: feature vào, dự đoán ra",
        "text": [
          "Một công ty viễn thông muốn dự đoán khách hàng nào sẽ hủy dịch vụ. Với một khách hàng, mạng nhận vào các feature (thời gian sử dụng, hóa đơn, số cuộc gọi hỗ trợ), nhân chúng với trọng số qua từng lớp, và cuối cùng cho ra một điểm thô, gọi là <b>logit</b>.",
          "Hàm sigmoid nén logit thành một xác suất. Với trọng số khởi tạo ngẫu nhiên, dự đoán là 0.31: \"có lẽ sẽ ở lại\"."
        ],
        "takeaway": "Mạng neural là trọng số nhân đầu vào, chồng qua nhiều lớp.",
        "subs": {
          "out": "P(churn) = 0.31"
        },
        "flows": [
          "x",
          "0.31"
        ]
      },
      {
        "title": "Loss: gán một con số cho sai lầm",
        "text": [
          "Khách hàng này thực sự đã hủy, nên đáp án đúng là 1. Hàm <b>loss</b> biến khoảng chênh thành một con số. Với bài toán có/không, log loss rất phổ biến: −log(0.31) ≈ 1.17.",
          "Một dự đoán hoàn hảo, tự tin có điểm gần 0. Một dự đoán sai mà tự tin bị phạt rất nặng."
        ],
        "takeaway": "Huấn luyện nghĩa là làm cho con số này nhỏ đi.",
        "subs": {
          "loss": "−log(0.31) = 1.17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17"
          }
        ],
        "flows": [
          "0.31",
          "1"
        ]
      },
      {
        "title": "Gradient: hướng nào là xuống dốc?",
        "text": [
          "Với mỗi trọng số trong 12,000 trọng số, giải tích (backpropagation) trả lời một câu hỏi: nếu tăng trọng số này lên một chút, loss tăng hay giảm, và nhanh đến đâu? Danh sách các độ dốc đó chính là <b>gradient</b>.",
          "Hãy hình dung bạn đứng trên sườn đồi đầy sương mù: bạn không thấy thung lũng, nhưng cảm nhận được mặt đất dốc về phía nào dưới chân."
        ],
        "takeaway": "Gradient chỉ lên dốc; ta bước theo hướng ngược lại.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Cập nhật: bước một bước nhỏ",
        "text": [
          "Mỗi trọng số dịch một chút ngược với độ dốc của nó: <code>w = w − 0.01 × gradient</code>. Số 0.01 là <b>learning rate</b>.",
          "Quá lớn thì model vượt quá đích và loss nhảy loạn; quá nhỏ thì huấn luyện mất mãi mới xong. Chạy lại cùng khách hàng đó và dự đoán tăng lên 0.38."
        ],
        "subs": {
          "net": "đã cập nhật trọng số",
          "out": "P(churn) = 0.38",
          "loss": "−log(0.38) = 0.97"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17 → 0.97"
          }
        ],
        "flows": [
          "Δw",
          "0.38"
        ]
      },
      {
        "title": "Lặp lại: batch, iteration, epoch",
        "text": [
          "Bạn không cập nhật sau từng khách hàng một. Bạn lấy trung bình gradient trên một <b>batch</b> 500 khách hàng rồi mới cập nhật: đó là một <b>iteration</b>. Với 50,000 khách hàng, 100 iteration tạo thành một <b>epoch</b>, tức một lượt đi qua toàn bộ dữ liệu.",
          "Sau 20 epoch (2,000 lần cập nhật), loss trung bình giảm từ 0.69 xuống 0.31."
        ],
        "takeaway": "Học = forward, loss, gradient, cập nhật, lặp hàng triệu lần.",
        "subs": {
          "x": "50,000 khách · batch 500",
          "net": "epoch 20 / 20",
          "out": "P(churn) cho từng khách",
          "loss": "TB 0.31"
        },
        "metrics": [
          {
            "label": "Batch size",
            "value": "500"
          },
          {
            "label": "Iteration / epoch",
            "value": "100"
          },
          {
            "label": "Loss TB",
            "value": "0.69 → 0.31"
          }
        ],
        "flows": [
          "batch",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Biết khi nào dừng lại",
        "text": [
          "Training loss tiếp tục giảm, nhưng sau epoch 14, loss trên tập <em>validation</em> bắt đầu tăng: mạng đang học thuộc khách hàng thay vì học quy luật. Hãy giữ trọng số của epoch 14.",
          "LLM được huấn luyện bằng đúng vòng lặp này, chỉ khác là loss của nó là \"mình bất ngờ đến mức nào trước token tiếp theo?\" và nó chạy trên hàng nghìn tỷ token."
        ],
        "takeaway": "Dừng khi validation loss bắt đầu tăng, không phải khi training loss ngừng giảm.",
        "subs": {
          "net": "giữ trọng số epoch 14",
          "loss": "val loss tăng sau epoch 14"
        },
        "metrics": [
          {
            "label": "Epoch tốt nhất",
            "value": "14"
          },
          {
            "label": "Val loss",
            "value": "0.34 → 0.39"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Training loss nhảy lên xuống dữ dội và không bao giờ ổn định. Nguyên nhân khả dĩ nhất là gì?",
        "options": [
          "Quá ít epoch",
          "Learning rate quá cao",
          "Batch size quá lớn",
          "Tập test quá nhỏ"
        ],
        "why": "Bước nhảy quá lớn sẽ vượt qua đáy thung lũng ở mỗi lần cập nhật, nên loss nảy lên xuống thay vì giảm dần."
      },
      {
        "q": "80,000 ví dụ, batch size 400, 5 epoch. Có bao nhiêu lần cập nhật trọng số?",
        "options": [
          "400",
          "200",
          "1,000",
          "80,000"
        ],
        "why": "80,000 ÷ 400 = 200 iteration mỗi epoch, nhân 5 epoch = 1,000 lần cập nhật."
      }
    ]
  }
});
