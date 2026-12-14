// Tiếng Việt: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Machine learning và ba cách máy học",
    "summary": "Một công ty bảo hiểm thay quy tắc gian lận viết tay bằng quy tắc học từ ví dụ, rồi làm quen với supervised, unsupervised và reinforcement learning.",
    "nodes": {
      "claims": {
        "label": "Hồ sơ bồi thường mới",
        "sub": "một hồ sơ $14,200"
      },
      "rule": {
        "label": "Quy tắc viết tay",
        "sub": "amount > $10,000",
        "tag": "code của bạn"
      },
      "labeled": {
        "label": "Hồ sơ có nhãn",
        "sub": "100,000 hồ sơ cũ",
        "tag": "ví dụ"
      },
      "model": {
        "label": "Model gian lận",
        "sub": "tự tìm ra quy tắc"
      },
      "queue": {
        "label": "Hàng đợi kiểm tra",
        "sub": "hồ sơ cần điều tra"
      },
      "unlabeled": {
        "label": "Hồ sơ không nhãn",
        "sub": "2 triệu, không đáp án"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "gom hồ sơ giống nhau",
        "tag": "unsupervised"
      },
      "groups": {
        "label": "Nhóm tìm được",
        "sub": "4 nhóm"
      },
      "bot": {
        "label": "Chatbot bồi thường",
        "sub": "viết 2 câu trả lời",
        "tag": "reinforcement"
      },
      "raters": {
        "label": "Người chấm",
        "sub": "chọn câu tốt hơn"
      },
      "ask": {
        "label": "Có nhãn không?",
        "sub": "có → supervised · không → unsupervised · điểm → reinforcement"
      }
    },
    "edges": {
      "c-r": "kiểm tra",
      "r-q": "gắn cờ",
      "l-m": "học",
      "m-q": "gắn cờ",
      "u-c": "không nhãn",
      "c-g": "nhóm",
      "b-h": "trả lời",
      "h-b": "thưởng"
    },
    "steps": [
      {
        "title": "Cách cũ: bạn tự viết quy tắc",
        "text": [
          "Đội chống gian lận của một công ty bảo hiểm viết một <b>quy tắc viết tay</b>: gắn cờ mọi hồ sơ trên $10,000. Hãy xem một hồ sơ đi qua nó.",
          "Quy tắc này dễ giải thích, nhưng kẻ gian học được cách dừng ở $9,800. Nó chỉ bắt được khoảng 35% gian lận, và mỗi chiêu mới lại cần ai đó viết thêm một quy tắc."
        ],
        "metrics": [
          {
            "label": "Bắt được",
            "value": "≈35%"
          }
        ],
        "flows": [
          "$14,200",
          "gắn cờ"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "Cách ML: đưa ví dụ, nhận quy tắc",
        "text": [
          "Giờ hãy đưa cho model 100,000 hồ sơ cũ, mỗi hồ sơ được điều tra viên đánh dấu là gian lận hay hợp lệ. Không ai viết quy tắc: model tự rút ra từ các ví dụ. Đó là <b>machine learning</b>.",
          "Nó nhận ra những mẫu không ai nghĩ tới để code, như hợp đồng mới cộng tai nạn cuối tuần cộng cùng một tiệm sửa xe. Giờ nó bắt được khoảng 70%."
        ],
        "takeaway": "Quy tắc đến từ con người; ML học quy tắc từ ví dụ.",
        "metrics": [
          {
            "label": "Quy tắc",
            "value": "≈35%"
          },
          {
            "label": "Học được",
            "value": "≈70%"
          }
        ],
        "flows": [
          "ví dụ",
          "gắn cờ"
        ]
      },
      {
        "title": "Cách 1: supervised, ví dụ nào cũng có đáp án",
        "text": [
          "Mỗi hồ sơ đó đều kèm đáp án đúng: gian lận hay hợp lệ. Học từ các ví dụ có đáp án gọi là <b>supervised learning</b> (học có giám sát).",
          "Đây là loại bạn sẽ triển khai nhiều nhất: chuyển ticket hỗ trợ đến đúng đội, chấm điểm khoản vay, lọc spam. Cái giá: ai đó phải tạo ra các đáp án đó trước."
        ],
        "takeaway": "Supervised = đưa vào ví dụ có nhãn, nhận về một bộ dự đoán.",
        "subs": {
          "model": "supervised · gian lận hay hợp lệ"
        },
        "flows": [
          "hồ sơ + đáp án"
        ],
        "callout": "hồ sơ #8812 → \"gian lận\""
      },
      {
        "title": "Cách 2: unsupervised, tìm nhóm khi không có đáp án",
        "text": [
          "Công ty còn có 2 triệu hồ sơ chưa ai xem. Không có nhãn thì không có gì để dự đoán. <b>Unsupervised learning</b> (học không giám sát) đi tìm cấu trúc: nó gom các hồ sơ giống nhau lại.",
          "Nó tìm ra 4 nhóm. Một nhóm nhỏ 300 hồ sơ dùng chung một số điện thoại và một tiệm sửa xe. Model không thể nói \"gian lận\", nhưng điều tra viên giờ đã biết phải nhìn vào đâu."
        ],
        "subs": {
          "groups": "4 nhóm · 1 lạ: 300 hồ sơ"
        },
        "metrics": [
          {
            "label": "Nhãn",
            "value": "không có"
          },
          {
            "label": "Nhóm lạ",
            "value": "300 hồ sơ"
          }
        ],
        "flows": [
          "2 triệu",
          "4 nhóm"
        ]
      },
      {
        "title": "Cách 3: reinforcement, hành động, nhận thưởng, tiến bộ",
        "text": [
          "Chatbot của công ty viết hai câu trả lời cho câu hỏi của khách. Một người chấm chọn câu tốt hơn, và lựa chọn đó trở thành phần thưởng đẩy bot đi đúng hướng. Vòng lặp đó là <b>reinforcement learning</b> (học tăng cường).",
          "Chatbot được tinh chỉnh theo cách này (RLHF), robot và máy chơi game cũng vậy: không ai đưa ra nước đi đúng, chỉ có điểm cho những gì chúng đã làm."
        ],
        "takeaway": "Reinforcement = thử, nhận điểm, làm nhiều hơn điều được điểm cao.",
        "subs": {
          "bot": "học từ phần thưởng"
        },
        "flows": [
          "A · B",
          "+1 cho B"
        ]
      },
      {
        "title": "Câu hỏi đầu tiên của bạn: \"Có nhãn không?\"",
        "text": [
          "Dữ liệu của khách hàng quyết định phương pháp, và yếu tố then chốt là <b>nhãn</b>. Ticket cũ đã được gắn đội xử lý? Supervised. Hàng đống bản ghi chưa ai gắn nhãn? Bắt đầu bằng unsupervised để tìm các nhóm đáng gắn nhãn. Một agent hành động và có thể chấm điểm? Reinforcement.",
          "Hãy hỏi điều này ngay buổi gặp đầu tiên: nó quyết định kế hoạch và chi phí."
        ],
        "takeaway": "Xem dữ liệu trước khi chọn thuật toán: có nhãn, không nhãn, hay phần thưởng.",
        "metrics": [
          {
            "label": "Có nhãn",
            "value": "supervised"
          },
          {
            "label": "Không nhãn",
            "value": "unsupervised"
          },
          {
            "label": "Thưởng",
            "value": "reinforcement"
          }
        ],
        "flows": [
          "nhãn",
          "hồ sơ thô",
          "thưởng"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một công ty logistics có 50,000 ticket hỗ trợ cũ, mỗi ticket được gắn tên đội đã giải quyết nó. Họ muốn ticket mới được tự động chuyển đúng đội. Cách nào phù hợp?",
        "options": [
          "Unsupervised learning, để gom nhóm các ticket",
          "Reinforcement learning, thưởng khi chuyển đúng",
          "Supervised learning trên các ticket đã gắn nhãn",
          "Một quy tắc từ khóa viết tay cho mỗi đội"
        ],
        "why": "Các thẻ cũ chính là nhãn: ví dụ kèm đáp án đúng. Đó đúng là thứ supervised learning cần."
      },
      {
        "q": "Một nhà bán lẻ có 3 triệu giao dịch và không có ghi chép nào về giao dịch gian lận. Bước đầu hợp lý là gì?",
        "options": [
          "Huấn luyện model gian lận supervised trên cả 3 triệu",
          "Phân cụm giao dịch và để chuyên viên xem các nhóm lạ",
          "Dùng reinforcement learning, thưởng model mỗi lần tìm ra gian lận",
          "Chờ đến khi gian lận được gắn nhãn rồi mới làm gì đó"
        ],
        "why": "Không có nhãn thì chưa có gì để dự đoán. Phân nhóm unsupervised tìm ra các điểm đáng ngờ, và những nhóm đã được xem xét sẽ thành nhãn cho một model supervised sau này."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Feature: biến một hồ sơ bồi thường thành số",
    "summary": "Hồ sơ thô của một công ty bảo hiểm trở thành những con số mà model gian lận dùng được, và các nhóm phân loại trở thành cột 0/1 mà không tạo ra thứ tự giả.",
    "nodes": {
      "claim": {
        "label": "Hồ sơ thô",
        "sub": "T7 02:47 · $4,800 · web · ghi chú",
        "tag": "dữ liệu khách hàng"
      },
      "time": {
        "label": "Feature thời gian",
        "sub": "giờ 2 · cuối tuần 1",
        "tag": "feature"
      },
      "amt": {
        "label": "Tỷ lệ số tiền",
        "sub": "hồ sơ ÷ TB = 6.0",
        "tag": "feature"
      },
      "note": {
        "label": "Độ dài ghi chú",
        "sub": "212 ký tự",
        "tag": "feature"
      },
      "chan": {
        "label": "Kênh",
        "sub": "web = 1 · app = 2 · phone = 3",
        "tag": "category"
      },
      "model": {
        "label": "Model gian lận",
        "sub": "chỉ đọc số"
      },
      "zip": {
        "label": "Mã bưu chính",
        "sub": "10,000 giá trị → 10,000 cột",
        "tag": "category"
      }
    },
    "edges": {
      "c-m": "cột thô"
    },
    "steps": [
      {
        "title": "Model chỉ đọc được số",
        "text": [
          "Công ty bảo hiểm muốn một model gian lận trên 100,000 hồ sơ cũ. Nhưng một hồ sơ gồm thời điểm, số tiền, kênh gửi và một ghi chú tự do, còn model chỉ tính toán được trên số.",
          "Mỗi con số bạn đưa vào là một <b>feature</b>. Với các cột thô, nó chỉ thật sự dùng được số tiền, và bắt được khoảng 38% gian lận."
        ],
        "takeaway": "Model không bao giờ thấy \"một hồ sơ\". Nó thấy những con số bạn chọn cho nó.",
        "metrics": [
          {
            "label": "Hồ sơ",
            "value": "100,000"
          },
          {
            "label": "Bắt được",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "$4,800"
        ]
      },
      {
        "title": "Thời điểm → giờ và cuối tuần",
        "text": [
          "\"2025-03-08 02:47\" dưới dạng chuỗi chẳng có nghĩa gì. Hãy tách nó thành thứ điều tra viên quan tâm: giờ trong ngày (2) và cờ cuối tuần (1). Hồ sơ gửi lúc 2 giờ sáng thứ Bảy hiếm hơn và rủi ro hơn.",
          "Biến các trường thô thành những con số hữu ích gọi là <b>feature engineering</b>. Tỷ lệ bắt gian lận tăng lên khoảng 52%."
        ],
        "metrics": [
          {
            "label": "Feature",
            "value": "3"
          },
          {
            "label": "Bắt được",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "02:47 T7",
          "2 · 1"
        ]
      },
      {
        "title": "Số tiền → tỷ lệ, ghi chú → độ dài",
        "text": [
          "$4,800 là bình thường với khách này nhưng bất thường với khách khác. Hãy chia cho số tiền trung bình của chính khách đó ($800): <b>tỷ lệ</b> 6.0 nói rằng \"bất thường với họ\".",
          "Ghi chú tự do trở thành độ dài của nó, 212 ký tự. Những câu chuyện dài, giải thích quá kỹ hóa ra là một tín hiệu gian lận. Bắt được: khoảng 66%."
        ],
        "takeaway": "Feature tốt mã hóa những gì chuyên gia đã biết.",
        "metrics": [
          {
            "label": "Feature",
            "value": "5"
          },
          {
            "label": "Bắt được",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "$4,800",
          "ghi chú",
          "6.0",
          "212"
        ]
      },
      {
        "title": "\"Có nên mua model xịn hơn không?\"",
        "text": [
          "Khách hàng hỏi về một deep neural network. Bạn thử nó trên các cột thô: bắt được khoảng 44%. Model đơn giản với 5 feature của bạn đạt 66%.",
          "Model chỉ tìm được những mẫu có trong đầu vào. Một <b>tín hiệu</b> tốt trong dữ liệu gần như luôn thắng thêm nhiều layer, và dễ giải thích hơn."
        ],
        "takeaway": "Feature tốt hơn thường thắng model xịn hơn.",
        "subs": {
          "model": "model đơn giản · 5 feature"
        },
        "metrics": [
          {
            "label": "Model sâu, thô",
            "value": "≈ 44%"
          },
          {
            "label": "Đơn giản, 5 feature",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Kênh: web = 1, app = 2, phone = 3?",
        "text": [
          "Kênh là một <b>category</b> (nhóm phân loại): web, app hoặc phone. Cách làm nhanh là đánh số 1, 2, 3.",
          "Giờ model tin rằng phone \"gấp ba lần web\" và app nằm đúng giữa hai cái. Thứ tự đó là giả: bạn bịa ra nó, và model sẽ vui vẻ học theo."
        ],
        "flows": [
          "phone",
          "3"
        ],
        "callout": "Học được: phone (3) = 3 × web (1), app ở giữa"
      },
      {
        "title": "One-hot: mỗi giá trị một cột 0/1",
        "text": [
          "Thay vào đó, cho mỗi kênh một cột riêng và đặt đúng một cột bằng 1. Hồ sơ qua phone thành web 0, app 0, phone 1. Đó là <b>one-hot encoding</b>.",
          "Không giá trị nào \"lớn hơn\" giá trị nào, nên model học một tác động riêng cho mỗi kênh. Bắt được: khoảng 69%."
        ],
        "takeaway": "Category không có thứ tự tự nhiên thì dùng cột one-hot, không dùng số.",
        "subs": {
          "chan": "web 0 · app 0 · phone 1",
          "model": "model đơn giản · 8 feature"
        },
        "metrics": [
          {
            "label": "Feature",
            "value": "8"
          },
          {
            "label": "Bắt được",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "phone",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "Cái bẫy: 10,000 mã bưu chính",
        "text": [
          "One-hot mã bưu chính là bạn thêm 10,000 cột, gần như toàn số 0. Với 100,000 hồ sơ, mỗi mã chỉ có khoảng 10 ví dụ, quá ít để học. Đó là <b>high cardinality</b>.",
          "Hãy nói cho khách cách sửa: giữ 100 mã phổ biến nhất cộng \"khác\", hoặc dùng vùng lớn hơn."
        ],
        "takeaway": "One-hot hợp với vài giá trị; với hàng nghìn category thì hãy gom nhóm hoặc thay thế.",
        "subs": {
          "zip": "top 100 + \"khác\" = 101 cột"
        },
        "metrics": [
          {
            "label": "One-hot mã",
            "value": "10,000 cột"
          },
          {
            "label": "Hồ sơ mỗi mã",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + khác",
            "value": "101 cột"
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model dự đoán khách rời bỏ của một ngân hàng có cột \"phương thức thanh toán\": thẻ, chuyển khoản, PayPal hoặc hóa đơn. Nên đưa nó vào model thế nào?",
        "options": [
          "Là 1, 2, 3, 4 theo thứ tự chữ cái",
          "Là bốn cột 0/1, mỗi phương thức một cột",
          "Là 1, 2, 3, 4 theo mức độ phổ biến",
          "Bỏ đi: model không dùng được văn bản"
        ],
        "why": "Các phương thức thanh toán không có thứ tự tự nhiên, nên đánh số kiểu gì cũng là bịa ra thứ tự. One-hot cho mỗi phương thức một cột và một tác động riêng."
      },
      {
        "q": "Một nhà bán lẻ có 200,000 đơn hàng và cột mã sản phẩm với 40,000 sản phẩm khác nhau. Một đồng nghiệp muốn one-hot nó. Bạn nói gì?",
        "options": [
          "Ý hay: nhiều cột hơn là nhiều thông tin hơn",
          "Đánh số sản phẩm từ 1 đến 40,000",
          "Dùng model lớn hơn để xử lý 40,000 cột",
          "Gom nhóm: one-hot danh mục sản phẩm, hoặc top sản phẩm cộng \"khác\""
        ],
        "why": "Với khoảng 5 đơn mỗi sản phẩm, hầu hết các cột gần như trống và model không học được gì. Hãy giảm cardinality trước."
      }
    ]
  },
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
  },
  "epochs-batches-iterations": {
    "title": "Epoch, batch và iteration",
    "summary": "Một đội hỗ trợ fine-tune bộ phân loại ticket: xem 10,000 ticket đi qua theo từng batch, bộ đếm tăng dần và loss giảm, rồi học khi nào nên dừng.",
    "nodes": {
      "cfg": {
        "label": "Cấu hình job",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Ticket",
        "sub": "10,000 có nhãn · 5 hàng đợi"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 ticket"
      },
      "model": {
        "label": "Classifier",
        "sub": "chưa cập nhật lần nào"
      },
      "log": {
        "label": "Training log",
        "sub": "epoch 0 · step 0"
      },
      "gpu": {
        "label": "Bộ nhớ GPU",
        "sub": "24 GB"
      },
      "val": {
        "label": "Validation set",
        "sub": "1,500 ticket giữ riêng"
      }
    },
    "edges": {
      "b-m": "1 cập nhật",
      "m-l": "loss",
      "g-b": "phải vừa",
      "v-l": "val loss"
    },
    "steps": [
      {
        "title": "\"Hai con số này nghĩa là gì?\"",
        "text": [
          "Một đội hỗ trợ đưa bạn 10,000 ticket, mỗi ticket được gắn đúng hàng đợi (thanh toán, lỗi, hoàn tiền…), và muốn một classifier được fine-tune trên đó. Cấu hình job đòi hai thiết lập trước khi chạy.",
          "Những thiết lập do bạn chọn chứ không phải model học được gọi là <b>hyperparameter</b>. Hai cái này quyết định cách dữ liệu được đưa vào vòng lặp gradient descent bạn vừa xem."
        ],
        "takeaway": "Hai núm vặn điều khiển cách dữ liệu đến với model.",
        "metrics": [
          {
            "label": "Ticket",
            "value": "10,000"
          },
          {
            "label": "Batch size",
            "value": "100"
          },
          {
            "label": "Epoch",
            "value": "6"
          }
        ]
      },
      {
        "title": "Cắt dữ liệu thành batch",
        "text": [
          "Các ticket được xáo trộn và cắt thành từng phần 100. <b>Batch size</b> là số ví dụ model xem trước khi thay đổi trọng số.",
          "10,000 ÷ 100 = 100 batch. Model không bao giờ thấy cả 10,000 cùng lúc."
        ],
        "subs": {
          "data": "10,000 → 100 batch",
          "batch": "ticket 1–100"
        },
        "metrics": [
          {
            "label": "Batch",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Một batch, một lần cập nhật",
        "text": [
          "Batch đầu tiên đi qua: 100 dự đoán, loss trung bình, một gradient, một lần chỉnh trọng số. Lần cập nhật đó là một <b>iteration</b> (log thường gọi là \"step\").",
          "Log ghi dòng đầu tiên. Đoán bừa giữa 5 hàng đợi bắt đầu ở loss khoảng 1.61."
        ],
        "takeaway": "Iteration = một batch vào, một lần cập nhật trọng số ra.",
        "subs": {
          "model": "đã cập nhật 1 lần",
          "log": "epoch 1 · step 1/100"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1.61"
          }
        ],
        "flows": [
          "batch 1",
          "1.61"
        ]
      },
      {
        "title": "Xem bộ đếm tăng dần",
        "text": [
          "Batch 2, batch 3… batch 100. Giờ mọi ticket đã được dùng đúng một lần: lượt đi trọn vẹn đó là một <b>epoch</b>. Loss đã giảm từ 1.61 xuống 0.62.",
          "Sang epoch tiếp theo, ticket được xáo lại và cắt lại. Hầu hết log vẫn đếm tiếp step (101, 102…), nên 6 epoch kết thúc ở step 600."
        ],
        "takeaway": "Epoch = mọi ví dụ được xem một lần. Số iteration mỗi epoch = số ví dụ ÷ batch size.",
        "subs": {
          "batch": "ticket 9,901–10,000",
          "model": "đã cập nhật 100 lần",
          "log": "xong epoch 1 · loss 0.62"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "100 / 100"
          },
          {
            "label": "Epoch",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1.61 → 0.62"
          }
        ]
      },
      {
        "title": "Batch lớn hơn hay nhỏ hơn?",
        "text": [
          "Cả batch phải nằm vừa trong <b>bộ nhớ GPU</b> cùng lúc. Batch 1,000: chỉ 10 lần cập nhật mượt mỗi epoch, nhưng có thể không vừa. Batch 10: vừa dễ dàng, 1,000 lần cập nhật mỗi epoch, nhưng mỗi lần chỉ dựa trên 10 ticket, nên loss đi zigzag.",
          "Ở đây 100 là điểm cân bằng."
        ],
        "takeaway": "Batch lớn hơn: mượt hơn, ít cập nhật hơn, tốn bộ nhớ hơn.",
        "subs": {
          "gpu": "24 GB · batch 100 vừa"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1,000 step nhiễu"
          },
          {
            "label": "Batch 100",
            "value": "100 step"
          },
          {
            "label": "Batch 1,000",
            "value": "hết bộ nhớ"
          }
        ]
      },
      {
        "title": "Nhiều epoch hơn chưa chắc đã tốt hơn",
        "text": [
          "Sau mỗi epoch, model còn chấm điểm 1,500 ticket giữ riêng, chính là validation set từ bài chia dữ liệu. Training loss tiếp tục giảm xuống 0.09 ở epoch 6. Validation loss chạm đáy 0.52 ở epoch 3, rồi tăng lên 0.68.",
          "Từ epoch 4 trở đi, model đang học thuộc lòng ticket: <b>overfitting</b>."
        ],
        "takeaway": "Train loss giảm, validation loss tăng: bạn đã train quá lâu.",
        "subs": {
          "model": "600 cập nhật · epoch 6",
          "log": "val tốt nhất: epoch 3"
        },
        "metrics": [
          {
            "label": "Train loss",
            "value": "0.62 → 0.09"
          },
          {
            "label": "Val loss",
            "value": "0.52 → 0.68"
          },
          {
            "label": "Epoch tốt nhất",
            "value": "3"
          }
        ],
        "flows": [
          "train 0.09",
          "val 0.68"
        ]
      },
      {
        "title": "Đọc log cho khách hàng",
        "text": [
          "Khách hàng rất phấn khích với \"loss 0.09\". Bạn chỉ vào cột validation và đặt <code>n_epochs: 3</code>: 300 iteration thay vì 600, một nửa tiền GPU, và một model tổng quát hóa tốt hơn.",
          "Hoặc giữ 6 epoch và lưu một <b>checkpoint</b> sau mỗi epoch, rồi đưa epoch 3 lên production."
        ],
        "takeaway": "Trong training log, hãy đọc validation loss theo từng epoch, không phải training loss cuối cùng.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 cập nhật · epoch 3",
          "log": "epoch 3 · train 0.30 · val 0.52"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "600 → 300"
          },
          {
            "label": "Val loss",
            "value": "0.52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Một job fine-tuning có 24,000 ví dụ, batch size 32 và 3 epoch. Log hiện \"step 1500\". Quá trình train đang ở đâu?",
        "options": [
          "Gần cuối epoch 3",
          "Vừa xong epoch 2",
          "Epoch 1 chưa xong",
          "Đã xong rồi"
        ],
        "why": "24,000 ÷ 32 = 750 iteration mỗi epoch, nên step 1,500 là cuối epoch 2. Tổng cộng là 2,250 step."
      },
      {
        "q": "Một job bị lỗi \"CUDA out of memory\" ngay step đầu tiên. Cách sửa đầu tiên rẻ nhất là gì?",
        "options": [
          "Giảm số epoch",
          "Thêm dữ liệu train",
          "Tăng learning rate",
          "Giảm batch size"
        ],
        "why": "Bộ nhớ dùng tăng theo số ví dụ được xử lý cùng lúc. Epoch thay đổi thời gian train, không thay đổi lượng dữ liệu phải vừa trong bộ nhớ."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Activation function và softmax",
    "summary": "Vì sao mỗi neuron cần một chỗ uốn cong (sigmoid, tanh, ReLU), và cách softmax biến điểm thô thành xác suất có tổng 100%.",
    "nodes": {
      "msg": {
        "label": "Chat hỗ trợ",
        "sub": "\"Hóa đơn tháng này gấp đôi\""
      },
      "neuron": {
        "label": "Một neuron",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoid",
        "sub": "ép về 0…1"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "ép về −1…1"
      },
      "relu": {
        "label": "ReLU",
        "sub": "số âm → 0"
      },
      "logits": {
        "label": "Output layer",
        "sub": "3 điểm thô (logit)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "điểm → xác suất"
      }
    },
    "edges": {
      "m-n": "feature",
      "r-l": "hidden layer",
      "l-s": "logit"
    },
    "steps": [
      {
        "title": "Chồng các đường thẳng vẫn chỉ là đường thẳng",
        "text": [
          "Công ty viễn thông giờ muốn chuyển các cuộc chat hỗ trợ đến thanh toán, hủy dịch vụ hoặc kỹ thuật. Mỗi neuron nhân đầu vào với trọng số rồi cộng lại: một <b>tổng có trọng số</b>, ở đây z = −1.5.",
          "Chồng ba layer chỉ làm vậy thì chúng gộp lại làm một: ×2, rồi ×3, rồi ×0.5 chỉ là ×3. Độ sâu chẳng mang lại gì."
        ],
        "takeaway": "Không có chỗ uốn, 50 layer cũng chỉ làm việc của một.",
        "subs": {
          "neuron": "z = w·x + b = −1.5"
        },
        "metrics": [
          {
            "label": "Tổng z",
            "value": "−1.5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, rồi ×3, rồi ×0.5 = chỉ là ×3"
      },
      {
        "title": "Sigmoid: uốn cong về 0…1",
        "text": [
          "Vì vậy mỗi neuron đưa z qua một <b>activation function</b>, một đường cong thay vì đường thẳng. Chỗ uốn đó giúp các layer xây nên những mẫu cong như ngoài đời thật.",
          "Bạn đã gặp sigmoid ở đầu ra của model dự đoán rời bỏ: nó ép mọi số về 0…1. Ở đây −1.5 thành 0.18."
        ],
        "subs": {
          "sig": "−1.5 → 0.18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoid",
            "value": "0.18"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Tanh: cùng hình chữ S, tâm ở số 0",
        "text": [
          "<b>Tanh</b> có cùng hình chữ S nhưng trải từ −1 đến 1, nên đầu vào âm vẫn rõ ràng là âm: −1.5 thành −0.91.",
          "Cả hai đường đều phẳng ra ở hai đầu. Đưa vào số lớn thì chỉnh trọng số gần như không đổi đầu ra, nên gradient mờ dần và việc học trong mạng sâu chậm lại."
        ],
        "subs": {
          "tanh": "−1.5 → −0.91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoid",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "ReLU: số âm thành 0",
        "text": [
          "<b>ReLU</b> là chỗ uốn đơn giản nhất: giữ số dương, biến số âm thành 0. −1.5 của chúng ta thành 0; +2.0 thì vẫn là 2.0.",
          "Nó rẻ để tính và không bị phẳng với giá trị dương, nên là mặc định trong các hidden layer. Sigmoid và tanh giờ chủ yếu xuất hiện ở đầu ra và vài chỗ đặc biệt."
        ],
        "takeaway": "Hidden layer: mặc định dùng ReLU.",
        "subs": {
          "relu": "−1.5 → 0 · +2.0 → 2.0"
        },
        "metrics": [
          {
            "label": "sigmoid",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Output layer cho ra ba điểm thô",
        "text": [
          "Sau các hidden layer dùng ReLU, <b>output layer</b> cho một điểm thô cho mỗi hướng chuyển. Bạn đã gặp các logit này ở model rời bỏ: lớn nhỏ tùy ý, âm dương tùy ý, chưa phải xác suất.",
          "Với cuộc chat này: thanh toán 2.0, hủy 1.0, kỹ thuật 0.1. Thanh toán thắng, nhưng thắng bao nhiêu?"
        ],
        "subs": {
          "logits": "thanh toán 2.0 · hủy 1.0 · kỹ thuật 0.1"
        },
        "metrics": [
          {
            "label": "thanh toán",
            "value": "2.0"
          },
          {
            "label": "hủy",
            "value": "1.0"
          },
          {
            "label": "kỹ thuật",
            "value": "0.1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: điểm thành xác suất có tổng 100%",
        "text": [
          "<b>Softmax</b> lấy e mũ từng điểm rồi chia cho tổng: 7.4, 2.7 và 1.1 trên 11.2. Kết quả: thanh toán 66%, hủy 24%, kỹ thuật 10%, luôn cộng lại bằng 100%.",
          "Một LLM làm đúng điều này trên ~100,000 token để có xác suất token tiếp theo, như bạn sẽ thấy ở bước 2."
        ],
        "takeaway": "Softmax: điểm bất kỳ vào, xác suất tổng 100% ra.",
        "subs": {
          "soft": "thanh toán 66% · hủy 24% · kỹ thuật 10%"
        },
        "metrics": [
          {
            "label": "thanh toán",
            "value": "66%"
          },
          {
            "label": "hủy",
            "value": "24%"
          },
          {
            "label": "kỹ thuật",
            "value": "10%"
          }
        ],
        "flows": [
          "2.0 · 1.0 · 0.1"
        ]
      },
      {
        "title": "\"Độ tin cậy 0.97\" là softmax, không phải lời hứa",
        "text": [
          "Khi model của khách hàng báo \"confidence 0.97\", con số đó là đầu ra softmax. Nó cộng lại rất đẹp, nhưng chưa ai đối chiếu nó với thực tế. Nhiều model tự tin thái quá.",
          "Trước khi ai đó đặt ngưỡng dựa trên nó, hãy đo <b>calibration</b>: trong các cuộc chat được chấm ≈ 0.97, bao nhiêu cái thật sự đúng? Nếu là 85%, hãy nói rõ."
        ],
        "takeaway": "Softmax cho hình dạng của xác suất, không phải sự thật đã hiệu chỉnh. Hãy đo nó.",
        "subs": {
          "soft": "thanh toán 0.97 · đã kiểm: ≈ 85% đúng"
        },
        "metrics": [
          {
            "label": "Model nói",
            "value": "0.97"
          },
          {
            "label": "Đúng thật",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0.97"
        ],
        "callout": "Nói chắc 97%. Đúng ≈ 85% số lần."
      }
    ],
    "quiz": [
      {
        "q": "Để chạy nhanh hơn, một đồng nghiệp bỏ hết activation function khỏi mạng 10 layer. Chuyện gì xảy ra?",
        "options": [
          "Nó gộp lại thành một công thức tuyến tính và không học được mẫu cong nữa",
          "Nó train nhanh hơn và vẫn tốt như cũ",
          "Đầu ra của nó trở thành xác suất có tổng bằng 1",
          "Nó cần nhiều epoch hơn nhưng đạt cùng độ chính xác"
        ],
        "why": "Chồng các layer tuyến tính vẫn chỉ là một layer tuyến tính. Những chỗ uốn giữa chúng mới làm cho độ sâu có ích."
      },
      {
        "q": "Classifier tài liệu của một công ty bảo hiểm gắn nhãn một trang là \"hồ sơ y tế, confidence 0.99\" và sai. Khách hỏi sao 0.99 mà vẫn sai. Bạn nói gì?",
        "options": [
          "Đầu ra softmax có tổng bằng 1, nên 0.99 nghĩa là model chắc chắn",
          "Nâng ngưỡng lên 0.999 là hết lỗi",
          "0.99 là softmax trên điểm thô, không phải xác suất đã kiểm chứng; hãy đo calibration trên các trang có nhãn trước",
          "Model bị hỏng và phải train lại từ đầu"
        ],
        "why": "Softmax luôn tạo ra những con số trông giống xác suất. 0.99 có nghĩa là \"đúng 99% số lần\" hay không là câu hỏi thực nghiệm, cần trả lời bằng dữ liệu có nhãn."
      }
    ]
  }
});
