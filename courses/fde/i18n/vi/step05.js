// Tiếng Việt: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Một câu trả lời RAG được tạo ra thế nào",
    "summary": "Theo chân một câu hỏi hỗ trợ qua indexing, retrieval và một câu trả lời có nguồn.",
    "nodes": {
      "docs": {
        "label": "Help center + ticket",
        "sub": "12,000 trang",
        "tag": "dữ liệu khách hàng"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "~400 token mỗi đoạn"
      },
      "embed1": {
        "label": "Embedding model",
        "sub": "văn bản → 1,024 số"
      },
      "vdb": {
        "label": "Vector database",
        "sub": "61,000 vector",
        "tag": "vector db"
      },
      "user": {
        "label": "Nhân viên hỗ trợ",
        "sub": "\"Hủy sau 30 ngày được không?\""
      },
      "app": {
        "label": "Dịch vụ RAG",
        "sub": "code của bạn"
      },
      "embed2": {
        "label": "Embedding model",
        "sub": "cùng model"
      },
      "llm": {
        "label": "LLM",
        "sub": "viết câu trả lời"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "câu hỏi + top 4 chunk"
      }
    },
    "edges": {
      "d-c": "chia",
      "c-e": "embed",
      "e-v": "lưu",
      "u-a": "câu hỏi",
      "a-e": "embed query",
      "e2-v": "láng giềng gần",
      "v-ctx": "top 4 chunk",
      "llm-a": "trả lời + nguồn",
      "a-u": "trả lời"
    },
    "groups": {
      "idx": "Indexing · chạy trước",
      "query": "Trả lời · chạy mỗi câu hỏi"
    },
    "steps": [
      {
        "title": "Khách hàng có kiến thức, model thì không",
        "text": [
          "Một công ty bảo hiểm muốn có trợ lý cho đội hỗ trợ. Câu trả lời nằm trong 12,000 trang help center và các ticket cũ, thứ mà không model công khai nào được huấn luyện trên đó.",
          "<b>RAG</b> (retrieval-augmented generation) giải quyết điều này mà không cần huấn luyện gì: tìm các đoạn liên quan trước, rồi đưa chúng cho model cùng với câu hỏi."
        ],
        "takeaway": "RAG = tra cứu trước, rồi trả lời từ những gì tìm được."
      },
      {
        "title": "Index một lần: chia, embed, lưu",
        "text": [
          "Từ trước, một chunker chia mỗi trang thành các đoạn vài trăm token. Một <b>embedding model</b> biến mỗi đoạn thành một vector: một dãy số mà ở đó các ý nghĩa giống nhau nằm gần nhau.",
          "Các vector được đưa vào một vector database. Việc này chạy như một batch job và chạy lại mỗi khi tài liệu thay đổi."
        ],
        "metrics": [
          {
            "label": "Trang",
            "value": "12,000"
          },
          {
            "label": "Chunk",
            "value": "61,000"
          }
        ],
        "flows": [
          "trang",
          "chunk",
          "vec"
        ]
      },
      {
        "title": "Một câu hỏi đến",
        "text": [
          "Một nhân viên hỗ trợ hỏi: \"Khách hàng có thể hủy sau 30 ngày không?\" Request đi tới <b>dịch vụ RAG</b> của bạn, phần code mà FDE thường viết ngay tại chỗ khách hàng."
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Embed câu hỏi và tìm theo ý nghĩa",
        "text": [
          "Dịch vụ embed câu hỏi bằng <b>cùng</b> embedding model đã dùng cho tài liệu, để cả hai nằm trong cùng một không gian vector.",
          "Vector database trả về các chunk có vector nằm gần vector câu hỏi nhất. Cách này vẫn hiệu quả khi cách diễn đạt khác nhau (\"hủy\" so với \"chấm dứt hợp đồng bảo hiểm\")."
        ],
        "metrics": [
          {
            "label": "Thời gian tìm",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "Q",
          "vec"
        ]
      },
      {
        "title": "Dựng prompt từ các kết quả đầu",
        "text": [
          "Bốn chunk khớp nhất được dán vào prompt cạnh câu hỏi, kèm chỉ dẫn: <b>chỉ trả lời từ các đoạn này và trích dẫn chúng</b>."
        ],
        "flows": [
          "4 chunk"
        ],
        "callout": "Chính sách hủy §4.2, FAQ #118, ticket 88213, điều khoản tr.3"
      },
      {
        "title": "LLM trả lời từ các đoạn văn",
        "text": [
          "Model đọc câu hỏi và các đoạn đã truy xuất rồi viết câu trả lời có chỉ ra nguồn. Nó không nhớ lại dữ liệu huấn luyện; <b>nó đang đọc những gì bạn đưa cho nó</b>."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Sinh văn bản",
            "value": "1.8 s"
          }
        ],
        "flows": [
          "prompt",
          "trả lời"
        ]
      },
      {
        "title": "Trả lời kèm nguồn, và biết chỗ nó hỏng",
        "text": [
          "Nhân viên nhận được câu trả lời cùng đường dẫn tới chính sách §4.2, để họ kiểm tra lại. Khi một câu trả lời RAG sai, thường đó là vấn đề <em>retrieval</em> (chunk đúng không bao giờ được trả về), không phải vấn đề của model.",
          "Đó là lý do các bài tiếp theo nói về chunking, hybrid search và reranking, và vì sao Bước 8 đánh giá retrieval riêng."
        ],
        "takeaway": "Debug RAG từ phía retrieval trước: đoạn văn đúng có tới được prompt không?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trợ lý trả lời sai về việc hủy hợp đồng. Bạn nên kiểm tra gì trước?",
        "options": [
          "Chuyển sang LLM lớn hơn",
          "Chunk chính sách đúng có nằm trong các kết quả truy xuất hàng đầu không",
          "Tăng temperature",
          "Fine-tune model trên help center"
        ],
        "why": "Phần lớn lỗi RAG là lỗi retrieval. Nếu đoạn văn không bao giờ tới được prompt, không model nào trả lời từ nó được."
      }
    ]
  },
  "embedding-models-ann-hnsw": {
    "title": "Embedding model và tìm kiếm vector nhanh (ANN, HNSW)",
    "summary": "Một chuỗi sửa điện thoại tìm trong 5 triệu chunk bằng chữ hoặc ảnh: embedding model đã học không gian của nó thế nào, và HNSW tìm các chunk gần nhất trong 5 ms thay vì 400 ra sao.",
    "nodes": {
      "pairs": {
        "label": "Cặp khớp nhau",
        "sub": "câu hỏi ↔ câu trả lời",
        "tag": "dữ liệu huấn luyện"
      },
      "q": {
        "label": "Kỹ thuật viên",
        "sub": "\"sọc xanh sau khi rơi\""
      },
      "photo": {
        "label": "Ảnh điện thoại",
        "sub": "màn hình vỡ, không chữ",
        "tag": "query bằng ảnh"
      },
      "enc": {
        "label": "Embedding model",
        "sub": "encoder · 1 vector mỗi mục"
      },
      "vdb": {
        "label": "Vector database",
        "sub": "5,000,000 vector",
        "tag": "vector db"
      },
      "a2": {
        "label": "Điểm vào",
        "sub": "\"sửa điện thoại\"",
        "tag": "vector"
      },
      "b2": {
        "label": "Cụm màn hình",
        "sub": "\"lỗi hiển thị\"",
        "tag": "vector"
      },
      "b1": {
        "label": "Cụm màn hình",
        "sub": "cùng vector",
        "tag": "vector"
      },
      "c1": {
        "label": "Lỗi OLED",
        "sub": "\"sọc, nhấp nháy\"",
        "tag": "vector"
      },
      "c0": {
        "label": "Lỗi OLED",
        "sub": "liên kết ngắn",
        "tag": "vector"
      },
      "d0": {
        "label": "Hướng dẫn 4471",
        "sub": "thay tấm OLED",
        "tag": "gần nhất"
      },
      "knobs": {
        "label": "Cài đặt index",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "bước nhảy xa",
      "b-c": "nhảy",
      "c-d": "bước nhỏ"
    },
    "groups": {
      "l2": "Lớp 2 · thưa, nhảy xa",
      "l1": "Lớp 1 · dày hơn",
      "l0": "Lớp 0 · đầy đủ"
    },
    "steps": [
      {
        "title": "5 triệu chunk, một câu hỏi",
        "text": [
          "Một chuỗi sửa điện thoại muốn 600 cửa hàng của mình tìm được trong 5 triệu chunk từ hướng dẫn sửa chữa và ticket cũ. Một kỹ thuật viên gõ \"sọc xanh sau khi rơi\".",
          "Bạn đã gặp vector ở Bước 2. Cỗ máy tạo ra chúng là một <b>encoder</b>: một transformer đọc toàn bộ văn bản và trả ra một vector, 1,024 số, cho mỗi chunk hoặc query."
        ],
        "metrics": [
          {
            "label": "Chunk",
            "value": "5,000,000"
          },
          {
            "label": "Số mỗi vector",
            "value": "1,024"
          }
        ],
        "flows": [
          "văn bản",
          "1,024 số"
        ]
      },
      {
        "title": "Nó học thế nào: các cặp khớp nhau",
        "text": [
          "Không ai đặt các con số đó bằng tay. Encoder được huấn luyện trên hàng triệu cặp khớp nhau, như một câu hỏi và bài viết trả lời nó. <b>Contrastive training</b> này kéo mỗi cặp lại gần và đẩy các cặp không khớp ra xa.",
          "Vì vậy query và chunk phải dùng cùng một model: model khác có không gian khác. Đổi model nghĩa là embed lại toàn bộ 5 triệu chunk."
        ],
        "takeaway": "Một model cho cả chunk và query. Đổi model thì embed lại tất cả.",
        "flows": [
          "khớp → gần",
          "lệch → xa"
        ],
        "callout": "\"sọc màn hình sau khi rơi\" ↔ \"thay tấm OLED\""
      },
      {
        "title": "Một bức ảnh cũng có thể là query",
        "text": [
          "Giờ kỹ thuật viên chỉ cần chụp chiếc điện thoại bị vỡ. Một model <b>image embedding</b>, được huấn luyện trên ảnh đi kèm chú thích, đặt ảnh và chữ vào cùng một không gian.",
          "Vector của bức ảnh nằm ngay cạnh văn bản của Hướng dẫn 4471, \"thay tấm OLED\", nên hướng dẫn đúng hiện ra mà không cần gõ chữ nào."
        ],
        "metrics": [
          {
            "label": "Query",
            "value": "ảnh"
          },
          {
            "label": "Kết quả đầu",
            "value": "HD 4471"
          }
        ],
        "flows": [
          "ảnh",
          "vector"
        ],
        "callout": "Kết quả đầu: Hướng dẫn 4471, thay tấm OLED"
      },
      {
        "title": "Tìm chính xác đọc mọi vector",
        "text": [
          "\"Gần nhất\" che giấu một chi phí. <b>Exact search</b> (brute force) so sánh query với cả 5 triệu vector: khoảng 5 tỷ phép nhân, cho mỗi query.",
          "Kết quả hoàn hảo, nhưng mất khoảng 400 ms. Khi 600 cửa hàng cùng tìm một lúc, request xếp hàng và trợ lý có cảm giác chậm."
        ],
        "subs": {
          "vdb": "kiểm tra cả 5,000,000"
        },
        "metrics": [
          {
            "label": "Vector đã xét",
            "value": "5,000,000"
          },
          {
            "label": "Độ trễ",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "query"
        ],
        "callout": "5,000,000 × 1,024 ≈ 5 tỷ phép nhân"
      },
      {
        "title": "Xấp xỉ: bỏ qua gần như mọi thứ",
        "text": [
          "Tìm kiếm <b>approximate nearest neighbor</b> (ANN) dựng một index một lần, rồi mỗi query chỉ xét vài nghìn vector hứa hẹn.",
          "Nó có thể bỏ sót một láng giềng thật: trong top 100 thật, nó tìm được khoảng 98. Đổi lại, một lần tìm mất khoảng 5 ms thay vì 400. Với trợ lý sửa chữa, đánh đổi này quá dễ."
        ],
        "takeaway": "ANN bỏ một chút recall để lấy rất nhiều tốc độ.",
        "subs": {
          "vdb": "ANN index · xét ≈ 2,000"
        },
        "metrics": [
          {
            "label": "Vector đã xét",
            "value": "≈ 2,000"
          },
          {
            "label": "Độ trễ",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "query"
        ]
      },
      {
        "title": "HNSW: phóng to, từng lớp một",
        "text": [
          "ANN index phổ biến nhất là <b>HNSW</b>, một đồ thị nhiều lớp. Lớp trên cùng thưa, nối ít vector bằng các bước nhảy xa; lớp dưới cùng chứa cả 5 triệu vector với liên kết ngắn.",
          "Query bắt đầu ở điểm vào, nhảy sang láng giềng nào gần hơn, và xuống một lớp khi không còn láng giềng nào gần hơn. Mỗi lớp thu hẹp phạm vi tìm."
        ],
        "takeaway": "Nhảy xa ở trên, bước nhỏ ở dưới.",
        "metrics": [
          {
            "label": "Vector đã xét",
            "value": "≈ 2,000"
          },
          {
            "label": "Độ trễ",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "query",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Tinh chỉnh trên query của khách hàng",
        "text": [
          "Hai núm vặn quyết định đánh đổi: <code>M</code>, số liên kết mỗi vector (tốn bộ nhớ hơn, đường đi tốt hơn), và <code>ef</code>, số ứng viên giữ lại khi tìm (chậm hơn, recall cao hơn).",
          "Đo <b>recall@k</b>: trong top 10 chính xác, HNSW trả về được bao nhiêu? Chạy 500 query thật theo cả hai cách, rồi chọn <code>ef</code> nhỏ nhất đạt mục tiêu, ở đây là 97 %."
        ],
        "takeaway": "Đừng bao giờ ship với cài đặt index mặc định: test recall@k trên query thật rồi chọn cài đặt.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99.6 % · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một ngân hàng giữ nguyên 2 triệu vector đã lưu nhưng bắt đầu embed query bằng một model mới hơn, tốt hơn. Việc tìm kiếm sẽ ra sao?",
        "options": [
          "Kết quả tốt hơn, vì model cho query tốt hơn",
          "Chỉ độ trễ thay đổi; kết quả giữ nguyên",
          "Kết quả phần lớn không liên quan: vector query và chunk không còn chung không gian",
          "Recall@10 tăng vì ANN vốn đã là xấp xỉ"
        ],
        "why": "Mỗi model có hệ tọa độ riêng. Query và chunk phải đến từ cùng một model, nên đổi model nghĩa là embed lại toàn bộ bộ sưu tập."
      },
      {
        "q": "Tìm kiếm HNSW của một nhà bán lẻ trả lời trong 3 ms, nhưng recall@10 trên 500 query test chỉ 88 %. Mục tiêu là 97 % và độ trễ được phép lên tới 20 ms. Bạn thử gì trước?",
        "options": [
          "Tăng ef và đo lại recall@10",
          "Chuyển sang exact search trên mọi vector",
          "Chia lại mọi tài liệu thành chunk nhỏ hơn",
          "Trả về top 5 thay vì top 10"
        ],
        "why": "ef quyết định số ứng viên mà quá trình tìm giữ lại. Còn dư địa độ trễ, nên đổi một phần lấy recall, và xác nhận bằng chính các query test đó."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: cách bạn chia quyết định thứ bạn tìm thấy",
    "summary": "Sửa một trợ lý ngân hàng hay trích nhầm phí của thẻ khác bằng cách thay đổi cách cắt tài liệu.",
    "nodes": {
      "doc": {
        "label": "PDF điều khoản thẻ",
        "sub": "38 sản phẩm · 900 trang",
        "tag": "dữ liệu khách hàng"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "mỗi 400 token"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "\"...Thẻ Platinum. 5. Phí và lệ phí. Các khoản phí dưới đây áp dụng cho...\""
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "\"| Trễ hạn | $39 | Thanh toán bị trả lại | $29 |...\""
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "\"...phí giao dịch nước ngoài 2.5%. 6. Ưu đãi...\""
      },
      "q": {
        "label": "Câu hỏi",
        "sub": "\"Phí trễ hạn thẻ Platinum?\""
      },
      "ctxw": {
        "label": "Context writer",
        "sub": "LLM, mỗi chunk một lời gọi"
      }
    },
    "edges": {
      "d-c": "chia",
      "q-2": "top hit?",
      "ch-w": "chunk + tài liệu",
      "w-3": "+ 1 dòng"
    },
    "steps": [
      {
        "title": "Trước khi tìm kiếm, ai đó quyết định chỗ cắt",
        "text": [
          "Một ngân hàng bán lẻ muốn trợ lý tổng đài trả lời các câu hỏi về phí từ điều khoản của 38 sản phẩm thẻ và khoản vay, khoảng 900 trang PDF.",
          "Không gì được embed nguyên khối. <b>Chunker</b> cắt mỗi tài liệu thành từng mảnh trước, và mỗi mảnh được tìm kiếm riêng. Chỗ cắt quyết định việc tìm kiếm có thể tìm thấy gì."
        ],
        "takeaway": "Chunk là đơn vị của retrieval: nó phải tự có nghĩa khi đứng riêng.",
        "metrics": [
          {
            "label": "Trang",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Chunk kích thước cố định cắt ngang ý nghĩa",
        "text": [
          "Phiên bản đầu <b>cắt mỗi 400 token</b>, rơi vào đâu thì cắt ở đó. Chunk 212 chứa bảng phí, nhưng chữ \"Thẻ Platinum\" lại nằm ở chunk 211.",
          "Khi được hỏi về phí trễ hạn thẻ Platinum, tìm kiếm trả về một chunk có \"$39\" mà không có tên sản phẩm. Nó không được xếp hạng cao hơn bảng phí thẻ Gold, và trợ lý trích nhầm cứ 4 lần thì 1 lần."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "61%"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Một bảng phí không có tên sản phẩm"
      },
      {
        "title": "Overlap giúp câu văn, không giúp cấu trúc",
        "text": [
          "Cách sửa đầu tiên hay gặp là <b>overlap</b>: mỗi chunk lặp lại 60 token cuối của chunk trước, để một câu bị cắt ở ranh giới vẫn xuất hiện nguyên vẹn ở đâu đó.",
          "Cách này cứu được các câu bị cắt, nhưng tiêu đề nằm cách bảng 300 token, vẫn ngoài tầm. Overlap là bảo hiểm rẻ, không phải thuốc chữa."
        ],
        "subs": {
          "chunker": "400 token · 60 overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunk",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Chunking theo cấu trúc",
        "text": [
          "Thay vào đó, hãy <b>phân tích cấu trúc tài liệu</b>: chia theo tiêu đề và mục, và không bao giờ chia cắt một bảng. Mỗi chunk mang theo đường dẫn tiêu đề của nó, như \"Thẻ Platinum › 5. Phí › Trễ hạn\".",
          "PDF dạng scan cần OCR trước để parser nhìn thấy tiêu đề và đường viền bảng. Đây thường là phần chậm nhất của một dự án thực tế."
        ],
        "takeaway": "Cắt ở nơi tác giả đã cắt: mục, mục danh sách, nguyên bảng.",
        "subs": {
          "chunker": "theo mục, giữ nguyên bảng",
          "c1": "Thẻ Platinum › 4. Lãi suất › APR mua hàng 24.9%...",
          "c2": "Thẻ Platinum › 5. Phí › Trễ hạn $39, thanh toán bị trả lại $29",
          "c3": "Thẻ Platinum › 5. Phí › Giao dịch nước ngoài 2.5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "khớp"
        ]
      },
      {
        "title": "Contextual retrieval: thêm một dòng ngữ cảnh",
        "text": [
          "Một số chunk vẫn mất nghĩa khi đứng lạc chỗ: \"Phí này được miễn trong năm đầu tiên\" (phí nào?). Vì vậy trước khi embed, một LLM đọc từng chunk cùng tài liệu của nó và thêm một câu định vị chunk đó: <b>contextual retrieval</b>.",
          "Cả hai index đều lưu câu đó cùng chunk. Chi phí: một lời gọi LLM rẻ cho mỗi chunk lúc indexing, được prompt caching giữ ở mức thấp."
        ],
        "subs": {
          "c3": "[Điều khoản thẻ Platinum, 2026, mục phí] Phí này được miễn trong năm đầu tiên."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Chi phí indexing",
            "value": "≈ $18 một lần"
          }
        ],
        "flows": [
          "chunk",
          "+ ngữ cảnh"
        ]
      },
      {
        "title": "Chọn bằng đo lường, không bằng kinh nghiệm",
        "text": [
          "Chunk nhỏ khớp chính xác nhưng mang ít ngữ cảnh; chunk lớn mang ngữ cảnh nhưng làm nhòe embedding và lấp đầy prompt. Khoảng 300 đến 800 token là điểm khởi đầu phổ biến.",
          "FDE quyết định bằng dữ liệu: 100 câu hỏi thật từ log cuộc gọi, mỗi câu kèm đoạn văn trả lời nó, và <b>recall@5</b> cho từng phương án chunking."
        ],
        "takeaway": "Hãy xây một bộ câu hỏi nhỏ trước; khi đó chunking trở thành một lựa chọn đo lường được.",
        "metrics": [
          {
            "label": "Cố định 400",
            "value": "61%"
          },
          {
            "label": "Theo mục",
            "value": "78%"
          },
          {
            "label": "+ dòng ngữ cảnh",
            "value": "89%"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tìm kiếm cứ trả về một chunk bảng phí không cho biết nó thuộc sản phẩm nào. Điều gì sửa được nguyên nhân gốc?",
        "options": [
          "Tăng overlap lên 200 token",
          "Dùng embedding model lớn hơn",
          "Chia theo cấu trúc tài liệu và gắn đường dẫn tiêu đề (hoặc một dòng ngữ cảnh) vào mỗi chunk",
          "Trả về top 20 chunk thay vì top 5"
        ],
        "why": "Bản thân chunk thiếu thông tin định danh nó. Chunking theo cấu trúc và contextual retrieval đưa thông tin đó trở lại vào chunk."
      }
    ]
  },
  "inverted-index-colbert": {
    "title": "Thêm hai cách khớp: inverted index và ColBERT",
    "summary": "Một nhà bán lẻ phụ tùng ô tô tìm đúng SKU trong vài mili giây bằng inverted index, và câu hỏi mơ hồ bằng vector cho từng token, với cái giá về dung lượng lưu trữ.",
    "nodes": {
      "clerk": {
        "label": "Nhân viên quầy",
        "sub": "\"BP-7731 má phanh sau\""
      },
      "store": {
        "label": "Mọi chunk",
        "sub": "5,000,000 chunk"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 id: 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "sau",
        "sub": "410,000 id",
        "tag": "posting list"
      },
      "t3": {
        "label": "má phanh",
        "sub": "96,000 id",
        "tag": "posting list"
      },
      "res": {
        "label": "Kết quả khớp",
        "sub": "chunk 18802, 90233"
      },
      "mech": {
        "label": "Thợ máy",
        "sub": "\"má phanh sau hết kêu rít\""
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 token → 1 vector"
      },
      "qt1": {
        "label": "sau",
        "sub": "128 số",
        "tag": "token query"
      },
      "qt2": {
        "label": "má phanh",
        "sub": "128 số",
        "tag": "token query"
      },
      "qt3": {
        "label": "kêu rít",
        "sub": "128 số",
        "tag": "token query"
      },
      "dt1": {
        "label": "sau",
        "sub": "128 số",
        "tag": "token chunk"
      },
      "dt2": {
        "label": "má phanh",
        "sub": "128 số",
        "tag": "token chunk"
      },
      "dt3": {
        "label": "gốm",
        "sub": "128 số",
        "tag": "token chunk"
      },
      "dt4": {
        "label": "tiếng ồn",
        "sub": "128 số",
        "tag": "token chunk"
      },
      "score": {
        "label": "Điểm chunk",
        "sub": "0.97 + 0.95 + 0.81 = 2.73"
      },
      "disk": {
        "label": "Kích thước index",
        "sub": "≈ 380 GB thô"
      }
    },
    "edges": {
      "c-s": "đọc mọi chunk",
      "c-2": "tra cứu",
      "2-r": "giao nhau",
      "m-v": "cosine 0.62",
      "x1": "0.97",
      "x2": "0.95",
      "x3": "0.81"
    },
    "groups": {
      "qg": "Query · 3 vector",
      "dg": "Chunk 4021 · 380 vector"
    },
    "steps": [
      {
        "title": "Đọc 5 triệu chunk cho mỗi câu hỏi",
        "text": [
          "Một nhà bán lẻ phụ tùng ô tô index 5 triệu chunk từ catalog và hướng dẫn lắp đặt. Một nhân viên quầy gõ \"BP-7731 má phanh sau\".",
          "Cách ngây thơ để tìm đúng từ là đọc từng chunk và kiểm tra. Mỗi lần tìm mất khoảng 4 giây, trong khi quầy đang có người xếp hàng. Keyword search hẳn phải làm gì đó thông minh hơn."
        ],
        "metrics": [
          {
            "label": "Chunk",
            "value": "5,000,000"
          },
          {
            "label": "Quét toàn bộ",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "quét"
        ]
      },
      {
        "title": "Lật ngược: từ → danh sách chunk",
        "text": [
          "Lúc index, hãy dựng một <b>inverted index</b>: một từ điển nối mỗi từ với id của các chunk chứa nó. Nó là phần mục lục ở cuối sách, không phải cuốn sách.",
          "Giờ query chỉ cần ba lần tra từ điển, mỗi từ một lần, và không bao giờ mở chunk nào."
        ],
        "metrics": [
          {
            "label": "Lần tra",
            "value": "3"
          },
          {
            "label": "Chunk đã mở",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "sau",
          "má phanh"
        ]
      },
      {
        "title": "Giao các danh sách, bắt đầu từ danh sách ngắn nhất",
        "text": [
          "Danh sách id của mỗi từ là <b>posting list</b> của nó. \"bp-7731\" chỉ có 3 id, nên chỉ cần đối chiếu 3 id đó với danh sách \"sau\" và \"má phanh\". Còn lại hai: chunk 18802 và 90233.",
          "Hãy giải thích cho khách hàng: đây là lý do BM25 (cách xếp hạng từ khóa chuẩn) bắt trúng SKU, mã và tên trong khoảng 3 ms."
        ],
        "takeaway": "ID chính xác, mã, tên: inverted index tìm chúng rất nhanh và không bao giờ bỏ sót kết quả khớp.",
        "metrics": [
          {
            "label": "Quét toàn bộ",
            "value": "≈ 4 s"
          },
          {
            "label": "Tra index",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 id",
          null,
          null
        ]
      },
      {
        "title": "\"Hết kêu rít\": không có từ chung",
        "text": [
          "Một thợ máy hỏi \"má phanh sau hết kêu rít\". Chunk đúng lại viết \"hợp chất gốm giảm tiếng ồn phanh ở trục sau\": không có chữ \"kêu rít\" nào, nên keyword bỏ lỡ nó.",
          "Vector search có thử, nhưng chunk 4021 bị nén vào <b>một vector duy nhất</b> cho cả 380 token. Chi tiết về tiếng ồn bị nhòe giữa các chủ đề khác, và nó chỉ đứng hạng 23."
        ],
        "metrics": [
          {
            "label": "Hạng chunk 4021",
            "value": "#23"
          }
        ],
        "flows": [
          "vector query"
        ],
        "callout": "\"...hợp chất gốm giảm tiếng ồn phanh ở trục sau...\""
      },
      {
        "title": "Giữ một vector cho mỗi token",
        "text": [
          "ColBERT giữ lại chi tiết: nó lưu một vector nhỏ (128 số) cho mỗi token của chunk, mỗi vector được định hình bởi các từ xung quanh. Query cũng có một vector cho mỗi token.",
          "Query và chunk tách riêng cho tới lúc tìm. Đó là <b>late interaction</b>: chúng chỉ gặp nhau ở bước cuối cùng."
        ],
        "metrics": [
          {
            "label": "Vector của chunk 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Mỗi token query tìm bạn khớp nhất",
        "text": [
          "Với mỗi token query, lấy độ tương đồng cao nhất của nó với bất kỳ token nào trong chunk. Đó là <b>MaxSim</b>. \"kêu rít\" đạt 0.81 với \"tiếng ồn\", bạn khớp nhất của nó, và chỉ 0.41 với \"gốm\".",
          "Cộng ba điểm cao nhất: 2.73. Mỗi từ trong câu hỏi đều phải được đáp ứng ở đâu đó, nên chunk 4021 leo từ #23 lên #2."
        ],
        "takeaway": "Late interaction: điểm = tổng, trên các token query, của token chunk khớp nhất.",
        "metrics": [
          {
            "label": "Điểm chunk",
            "value": "2.73"
          },
          {
            "label": "Hạng chunk 4021",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "Hóa đơn lưu trữ",
        "text": [
          "Độ chính xác có giá của nó. Một vector mỗi chunk là khoảng 20 GB cho 5 triệu chunk. Một vector mỗi token, với khoảng 300 token mỗi chunk, là khoảng 380 GB. <b>Nén</b> các vector token đưa con số xuống khoảng 60 GB.",
          "Lời khuyên của bạn: inverted index cho ID chính xác, late interaction ở nơi sắc thái đáng tiền, vector đơn khi ngân sách là trên hết."
        ],
        "takeaway": "Mã → inverted index; sắc thái → late interaction; luôn tính giá index trước khi hứa hẹn.",
        "subs": {
          "disk": "≈ 380 GB thô · ≈ 60 GB đã nén"
        },
        "metrics": [
          {
            "label": "1 vector / chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 vector / token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Đã nén",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một chuỗi nhà thuốc tìm trong 2 triệu chunk các mã thuốc chính xác như \"NDC 0093-7146\". Câu trả lời thường ra một mã gần giống nhưng sai. Bạn thêm gì trước?",
        "options": [
          "ColBERT, vì nó chính xác hơn vector đơn",
          "Một embedding model lớn hơn",
          "Một inverted index (keyword search) trên các chunk",
          "Tăng overlap giữa các chunk"
        ],
        "why": "Định danh chính xác là đúng thứ inverted index được xây ra để tìm: posting list của mã đó chứa đúng các chunk có mã ấy, không có gì \"gần giống\"."
      },
      {
        "q": "Index vector đơn của một công ty bảo hiểm nặng 40 GB. Họ muốn chuyển sang late interaction \"để recall tốt hơn\". Bạn nói gì với họ trước?",
        "options": [
          "Dung lượng lưu trữ tăng khoảng 10–100×, nên hãy đo mức tăng recall và tính giá index trước",
          "Nó sẽ nhỏ hơn, vì mỗi vector token ngắn hơn",
          "Không có gì thay đổi ngoài chất lượng tìm kiếm",
          "Nó chỉ chạy với keyword query"
        ],
        "why": "Vector theo token nhân số vector lên bằng số token mỗi chunk. Nén có giúp, nhưng đó vẫn là chi phí thật cần được biện minh bằng mức cải thiện đo được."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Hybrid search và reranking",
    "summary": "Kết hợp tìm kiếm từ khóa và vector bằng reciprocal rank fusion, rồi để reranker chọn ra năm kết quả cuối.",
    "nodes": {
      "tech": {
        "label": "Kỹ thuật viên",
        "sub": "\"E-4417 trên bơm HX-200\""
      },
      "dense": {
        "label": "Dense search",
        "sub": "ý nghĩa · vector db",
        "tag": "vector"
      },
      "bm25": {
        "label": "BM25 search",
        "sub": "từ chính xác · inverted index",
        "tag": "từ khóa"
      },
      "rrf": {
        "label": "Fusion (RRF)",
        "sub": "gộp hai danh sách xếp hạng"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 đứng #1"
      }
    },
    "edges": {
      "t-d": "query",
      "t-b": "query",
      "b-r": "top 50",
      "d-r": "top 50",
      "r-rr": "gộp 50",
      "rr-t": "5 tốt nhất"
    },
    "steps": [
      {
        "title": "Một truy vấn đầy mã số",
        "text": [
          "Một nhà sản xuất bơm công nghiệp trang bị cho 600 kỹ thuật viên hiện trường một trợ lý tìm kiếm trên 8,000 sổ tay và bản tin kỹ thuật. Kỹ thuật viên gõ những thứ như \"E-4417 trên bơm HX-200, áp suất tụt sau 10 phút\".",
          "Đáp án là bản tin kỹ thuật SB-2291, nhắc đến E-4417 đúng một lần."
        ],
        "metrics": [
          {
            "label": "Lượt tìm / tuần",
            "value": "4,000"
          },
          {
            "label": "Tài liệu",
            "value": "8,000"
          }
        ]
      },
      {
        "title": "Dense search tìm ra chủ đề, bỏ lỡ mã số",
        "text": [
          "Vector search so sánh ý nghĩa. Nó vui vẻ trả về mười tài liệu về mất áp suất thủy lực trong bơm, nhưng với embedding, \"E-4417\" chỉ là vài token lạ, nên SB-2291 rơi xuống hạng 38.",
          "Dense search rất giỏi với cách diễn đạt khác (\"không lên áp\" ≈ \"áp suất tụt\") và yếu với định danh chính xác: mã lỗi, mã linh kiện, tên riêng."
        ],
        "subs": {
          "dense": "SB-2291 ở hạng 38"
        },
        "flows": [
          "Q"
        ],
        "callout": "#1 \"Mất áp suất ở bơm ly tâm\" (chung chung)"
      },
      {
        "title": "BM25 tìm ra đúng từ",
        "text": [
          "BM25 là tìm kiếm từ khóa kinh điển trên một inverted index: bảng ánh xạ từ mỗi từ đến các tài liệu chứa nó. Nó chấm điểm tài liệu theo tần suất các từ trong truy vấn xuất hiện, ưu tiên các từ hiếm hơn.",
          "\"E-4417\" chỉ xuất hiện trong 3 trên 8,000 tài liệu, nên nó có trọng lượng lớn, và SB-2291 quay về ở hạng 1. Nhưng BM25 bỏ lỡ các cách diễn đạt khác không chung từ nào với truy vấn."
        ],
        "takeaway": "Tìm kiếm sparse (từ khóa) và dense (ý nghĩa) thất bại ở những truy vấn khác nhau.",
        "subs": {
          "bm25": "SB-2291 ở hạng 1"
        },
        "metrics": [
          {
            "label": "Tài liệu có \"E-4417\"",
            "value": "3 / 8,000"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Chạy cả hai và gộp bằng RRF",
        "text": [
          "Hybrid search chạy cả hai và gộp các danh sách. Điểm số không so sánh được với nhau (BM25 có thể ra 14.2, cosine ra 0.81), nên <b>reciprocal rank fusion</b> bỏ qua điểm số và chỉ dùng thứ hạng: mỗi tài liệu nhận <code>1/(60 + rank)</code> từ mỗi danh sách, rồi cộng lại.",
          "Tài liệu xếp hạng tốt ở cả hai danh sách sẽ vươn lên đầu; tài liệu đứng #1 ở chỉ một danh sách vẫn nằm gần đầu."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64% → 81%"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.027"
      },
      {
        "title": "Reranker đọc truy vấn và tài liệu cùng lúc",
        "text": [
          "Các lượt tìm kiếm giai đoạn đầu nhanh vì chúng so sánh các vector hoặc danh sách từ đã tính sẵn. Một <b>reranker</b> (cross-encoder) chậm hơn nhưng sắc bén hơn: nó đọc truy vấn cùng từng ứng viên và chấm điểm đoạn văn đó trả lời truy vấn tốt đến đâu.",
          "Quá chậm cho 8,000 tài liệu, ổn cho 50: ở đây khoảng 120 ms. SB-2291 nhảy từ #3 lên #1."
        ],
        "metrics": [
          {
            "label": "Thời gian rerank",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Chỉ năm kết quả tốt nhất vào prompt",
        "text": [
          "LLM nhận năm đoạn văn, với bản tin kỹ thuật đứng đầu. Prompt ngắn hơn thì rẻ hơn và ít cơ hội để model chộp nhầm đoạn văn.",
          "Khuôn mẫu cần nhớ: rẻ và rộng trước (truy xuất 50 bằng hybrid search), đắt và chính xác sau (rerank còn 5)."
        ],
        "takeaway": "Truy xuất rộng bằng hybrid search, rồi rerank cho hẹp lại.",
        "metrics": [
          {
            "label": "Chỉ dense",
            "value": "64%"
          },
          {
            "label": "Hybrid",
            "value": "81%"
          },
          {
            "label": "Hybrid + rerank",
            "value": "90%"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vì sao reciprocal rank fusion dùng thứ hạng thay vì điểm thô từ BM25 và vector search?",
        "options": [
          "Thứ hạng tính nhanh hơn",
          "Hai loại điểm nằm trên thang đo khác nhau và không cộng trực tiếp được",
          "Vector database không trả về điểm thô",
          "RRF cần số nguyên để hoạt động"
        ],
        "why": "Điểm BM25 bằng 14 và cosine similarity bằng 0.8 mang ý nghĩa khác nhau. Thứ hạng đặt cả hai danh sách lên cùng một mặt bằng."
      },
      {
        "q": "Vì sao không chạy reranker trực tiếp trên cả 8,000 tài liệu?",
        "options": [
          "Sẽ quá chậm: nó phải đọc truy vấn cùng với từng tài liệu",
          "Reranker chỉ nhận 50 đầu vào",
          "Nó sẽ làm recall tệ hơn",
          "Reranker không đọc được mã lỗi"
        ],
        "why": "Cross-encoder chấm điểm từng cặp truy vấn–tài liệu từ đầu, nên chúng được dùng trên một danh sách ứng viên ngắn từ bước tìm kiếm nhanh giai đoạn đầu."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting và agentic RAG",
    "summary": "Khi một lượt tìm kiếm là không đủ: viết lại câu hỏi, tách nó ra, và để một agent tìm cho đến khi có đủ bằng chứng.",
    "nodes": {
      "emp": {
        "label": "Nhân viên",
        "sub": "\"Tháng 3 tôi chuyển sang Berlin. Nghỉ thai sản và trợ cấp đi lại của tôi thì sao?\""
      },
      "plan": {
        "label": "Dịch vụ RAG",
        "sub": "embed cả câu hỏi"
      },
      "q1": {
        "label": "Sub-query 1",
        "sub": "chính sách nghỉ thai sản Đức"
      },
      "q2": {
        "label": "Sub-query 2",
        "sub": "nghỉ thai sản khi chuyển quốc gia"
      },
      "q3": {
        "label": "Sub-query 3",
        "sub": "trợ cấp đi lại văn phòng Berlin"
      },
      "wiki": {
        "label": "Wiki chính sách HR",
        "sub": "2,400 trang"
      },
      "ben": {
        "label": "Bảng phúc lợi",
        "sub": "SQL · theo văn phòng"
      }
    },
    "edges": {
      "e-p": "câu hỏi",
      "p-w": "một lượt tìm",
      "3-b": "SQL",
      "b-3": "chỉ Mỹ",
      "3-w2": "thử lại",
      "p-e": "trả lời + 4 nguồn"
    },
    "steps": [
      {
        "title": "Một câu hỏi, một lượt tìm, nửa câu trả lời",
        "text": [
          "Một công ty 9,000 nhân viên triển khai trợ lý HR. Một nhân viên gửi một tin nhắn chứa hai câu hỏi: chế độ nghỉ thai sản sẽ ra sao sau khi chuyển sang Berlin, và trợ cấp đi lại có còn áp dụng không.",
          "Pipeline cơ bản embed toàn bộ tin nhắn và chạy một lượt tìm kiếm duy nhất. Cả bốn kết quả đều nói về hậu cần chuyển chỗ ở. Nghỉ thai sản và đi lại không hề xuất hiện."
        ],
        "metrics": [
          {
            "label": "Câu hỏi con đã trả lời",
            "value": "0 / 2"
          }
        ],
        "flows": [
          "Q",
          "1 query"
        ],
        "callout": "Top 4: checklist chuyển chỗ, phụ cấp chuyển nhà, FAQ visa, vận chuyển"
      },
      {
        "title": "Viết lại thành các truy vấn tập trung",
        "text": [
          "Thêm một bước <b>query rewriting</b>: một LLM biến tin nhắn thành các truy vấn tìm kiếm độc lập, cụ thể. Nó giải nghĩa \"của tôi\" và \"ở đó\" bằng những gì nó biết (nhân viên đang ở văn phòng London), và tách một tin nhắn thành nhiều truy vấn.",
          "Đây là <b>multi-query retrieval</b>: chạy từng truy vấn, rồi gộp và loại trùng kết quả."
        ],
        "subs": {
          "plan": "LLM viết lại thành 3 query"
        },
        "metrics": [
          {
            "label": "Câu hỏi con đã trả lời",
            "value": "1 / 2"
          }
        ]
      },
      {
        "title": "HyDE: tìm bằng một bản nháp câu trả lời",
        "text": [
          "Câu hỏi và trang chính sách được viết theo cách khác nhau. <b>HyDE</b> yêu cầu LLM soạn trước một câu trả lời nghe hợp lý, rồi tìm kiếm bằng embedding của bản nháp đó, vốn đọc giống một trang chính sách.",
          "Bản nháp có thể chứa chi tiết bịa đặt. Không sao: nó chỉ được dùng để tìm tài liệu thật và không bao giờ được hiển thị cho nhân viên."
        ],
        "subs": {
          "q1": "nháp: \"Nhân viên chuyển sang Đức được giữ quyền nghỉ phép và...\""
        },
        "flows": [
          "bản nháp"
        ]
      },
      {
        "title": "Agentic RAG: để model cầm lái việc tìm kiếm",
        "text": [
          "Một số câu trả lời hoàn toàn không có trong wiki. Trợ cấp đi lại nằm trong một bảng phúc lợi theo từng văn phòng, cần một truy vấn SQL chứ không phải vector search.",
          "Trong <b>agentic RAG</b>, LLM được trao các tool tìm kiếm thay vì một pipeline cố định: <code>search_wiki</code>, <code>query_benefits</code>. Nó quyết định dùng nguồn nào cho từng câu hỏi con."
        ],
        "subs": {
          "plan": "agent: lập kế hoạch → tìm → kiểm tra",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Tool",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Kiểm tra bằng chứng, tìm lại",
        "text": [
          "Agent đọc những gì trả về. Dòng trợ cấp đi lại ghi \"chỉ văn phòng ở Mỹ\", nên nó không dừng ở đó; nó viết lại truy vấn thành \"trợ cấp di chuyển Đức\" và tìm ra phương án tương đương ở Berlin: vé giao thông công cộng €63 mỗi tháng.",
          "Nó dừng khi mọi câu hỏi con đều có nguồn, hoặc sau một ngân sách cố định 6 lượt tìm, tùy điều nào đến trước."
        ],
        "takeaway": "Agentic RAG là một vòng lặp: tìm, đọc, quyết định có tìm tiếp hay không.",
        "subs": {
          "q3": "thử lại: \"trợ cấp di chuyển Đức\""
        },
        "metrics": [
          {
            "label": "Lượt tìm đã dùng",
            "value": "4 / 6"
          }
        ],
        "flows": [
          "không phải",
          "thử lại"
        ]
      },
      {
        "title": "Câu trả lời tốt hơn, với một cái giá",
        "text": [
          "Nhân viên nhận được cả hai câu trả lời với bốn nguồn trích dẫn. Cái giá: 5 lời gọi LLM thay vì 1, và khoảng 7 giây thay vì 2.",
          "Trong thực tế, FDE dùng routing: câu hỏi đơn giản một chủ đề đi qua pipeline thường, và chỉ câu hỏi phức tạp mới đi tới agent."
        ],
        "takeaway": "Route theo độ khó câu hỏi: RAG thường cho câu đơn giản, agentic RAG cho câu khó.",
        "metrics": [
          {
            "label": "Câu hỏi con đã trả lời",
            "value": "2 / 2"
          },
          {
            "label": "Độ trễ",
            "value": "2 s → 7 s"
          },
          {
            "label": "Lời gọi LLM",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một tin nhắn người dùng chứa hai câu hỏi không liên quan và retrieval chỉ tìm thấy tài liệu cho một câu. Điều gì giúp ích nhất?",
        "options": [
          "Tăng top-k từ 4 lên 40",
          "Viết lại tin nhắn thành các truy vấn tập trung riêng và truy xuất cho từng cái",
          "Dùng context window dài hơn",
          "Hạ ngưỡng similarity"
        ],
        "why": "Một embedding duy nhất cho tin nhắn hai chủ đề sẽ rơi vào khoảng giữa cả hai. Các truy vấn riêng biệt thì mỗi cái rơi đúng vào chủ đề của nó."
      },
      {
        "q": "Chi phí chính của agentic RAG so với một pipeline cố định là gì?",
        "options": [
          "Nó không trích dẫn được nguồn",
          "Nhiều lời gọi LLM hơn, nên độ trễ và chi phí mỗi câu hỏi cao hơn",
          "Nó chỉ hoạt động với dữ liệu SQL",
          "Nó cần fine-tuning"
        ],
        "why": "Mỗi lần lập kế hoạch, quyết định tìm kiếm và kiểm tra là thêm một lời gọi model, đó là lý do câu hỏi đơn giản nên đi đường rẻ hơn."
      }
    ]
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG và vectorless RAG",
    "summary": "Những câu hỏi của một nhà sản xuất mà vector search top 5 không trả lời được: đi theo một knowledge graph, hoặc đọc trang mục lục.",
    "nodes": {
      "team": {
        "label": "Đội vận hành",
        "sub": "người đặt câu hỏi"
      },
      "vec": {
        "label": "Vector search",
        "sub": "top 5 chunk",
        "tag": "vector db"
      },
      "docs": {
        "label": "Tài liệu vận hành",
        "sub": "4,200 file",
        "tag": "dữ liệu khách hàng"
      },
      "ext": {
        "label": "LLM trích xuất",
        "sub": "một lượt mỗi tài liệu"
      },
      "kg": {
        "label": "Knowledge graph",
        "sub": "≈ 50,000 thực thể",
        "tag": "graph"
      },
      "ship": {
        "label": "Lô hàng trễ",
        "sub": "12 trong tháng"
      },
      "po": {
        "label": "Đơn hàng",
        "sub": "31 liên kết"
      },
      "sup": {
        "label": "Nhà cung cấp",
        "sub": "tìm được 4"
      },
      "comm": {
        "label": "Cộng đồng",
        "sub": "7 cụm, đã tóm tắt",
        "tag": "graph"
      },
      "toc": {
        "label": "Hợp đồng cung ứng",
        "sub": "280 trang",
        "tag": "dữ liệu khách hàng"
      },
      "sec": {
        "label": "Mục 14",
        "sub": "Giao hàng"
      },
      "page": {
        "label": "Trang 212",
        "sub": "§14.3 phạt trễ",
        "tag": "trang"
      }
    },
    "edges": {
      "t-v": "câu hỏi",
      "d-x": "mọi tài liệu",
      "x-k": "dữ kiện",
      "k-s": "bắt đầu ở đây",
      "s-p": "chở",
      "p-u": "đặt từ",
      "u-t": "trả lời",
      "k-c": "gom cụm",
      "c-t": "tóm tắt",
      "t-c": "đọc mục lục",
      "c-s": "chọn §14",
      "s-pg": "mở tr. 212"
    },
    "steps": [
      {
        "title": "\"Nhà cung cấp nào đứng sau các lô hàng trễ?\"",
        "text": [
          "Đội vận hành của một nhà sản xuất có 4,200 tài liệu: nhật ký vận chuyển, đơn đặt hàng, email nhà cung cấp. Họ hỏi những nhà cung cấp nào liên quan tới 12 lô hàng trễ trong tháng này.",
          "Vector search trả về 5 chunk nghe giống \"lô hàng trễ\" nhất: toàn là nhật ký vận chuyển. Tên nhà cung cấp nằm trong đơn đặt hàng, nên chỉ 1 trên 4 nhà cung cấp xuất hiện."
        ],
        "metrics": [
          {
            "label": "NCC tìm được",
            "value": "1 / 4"
          }
        ],
        "flows": [
          "Q"
        ],
        "callout": "Top 5: năm nhật ký vận chuyển, một nhà cung cấp được nêu tên"
      },
      {
        "title": "Index một lần: một LLM ghi lại các dữ kiện",
        "text": [
          "Trong <b>GraphRAG</b>, một LLM đọc mỗi tài liệu một lần và trích xuất các thực thể cùng cách chúng liên kết: lô SH-1042 chở đơn PO-77, PO-77 được đặt từ Nordbolt. Các dữ kiện đó tạo thành một knowledge graph.",
          "Đây là cái giá: khoảng 4,200 lần gọi LLM và vài giờ, ≈ $300, trong khi chỉ embedding thì tốn ≈ $5."
        ],
        "takeaway": "GraphRAG trả giá từ đầu: một lượt LLM trên mọi tài liệu.",
        "metrics": [
          {
            "label": "Graph index",
            "value": "≈ $300"
          },
          {
            "label": "Chỉ embed",
            "value": "≈ $5"
          }
        ],
        "flows": [
          "tài liệu",
          "dữ kiện"
        ],
        "callout": "PO-77 → đặt từ → Nordbolt"
      },
      {
        "title": "Đi theo cạnh, không theo độ tương đồng",
        "text": [
          "Giờ câu hỏi là một cuộc dạo qua graph: bắt đầu ở 12 lô hàng trễ, theo cạnh \"chở\" tới 31 đơn hàng, theo cạnh \"đặt từ\" tới 4 nhà cung cấp.",
          "Đây là câu hỏi <b>multi-hop</b>: câu trả lời ghép dữ kiện từ ba loại tài liệu. Không cần may mắn trong xếp hạng; mọi nhà cung cấp nằm trên một đường đi đều được tìm thấy."
        ],
        "takeaway": "Câu hỏi nối dữ kiện qua nhiều tài liệu thì đi theo cạnh, không theo độ tương đồng top 5.",
        "metrics": [
          {
            "label": "NCC tìm được",
            "value": "4 / 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "\"Rủi ro cung ứng chính của chúng ta là gì?\"",
        "text": [
          "COO hỏi một câu hỏi tổng quan. Không có 5 chunk nào chứa câu trả lời đó. Lúc index, GraphRAG gom các thực thể liên kết chặt thành 7 cụm và nhờ một LLM viết <b>community summary</b> cho từng cụm.",
          "Câu trả lời được dựng từ 7 bản tóm tắt đó, nên nó bao quát cả bộ tài liệu, không phải một mẫu may mắn."
        ],
        "flows": [
          "7",
          "tóm tắt"
        ],
        "callout": "\"Thép Baltic: 3 nhà cung cấp, 9 trong 12 lô hàng trễ\""
      },
      {
        "title": "Vectorless: đọc trang mục lục như một con người",
        "text": [
          "Tiếp theo: \"Mức phạt giao trễ của Nordbolt là bao nhiêu?\" Nó nằm trong một hợp đồng 280 trang. Trong <b>vectorless RAG</b> không có embedding và không có vector database: LLM đọc mục lục, chọn mục 14, rồi mở trang 212.",
          "Ba lần gọi LLM nhỏ, và trích dẫn là một số trang thật."
        ],
        "metrics": [
          {
            "label": "Embedding",
            "value": "0"
          },
          {
            "label": "Lần gọi LLM",
            "value": "3"
          }
        ],
        "flows": [
          "mục lục",
          "§14",
          "tr. 212"
        ],
        "callout": "§14.3: 0.5 % giá trị đơn mỗi ngày trễ, tối đa 10 %"
      },
      {
        "title": "Chọn cách retrieval theo câu hỏi",
        "text": [
          "Điều bạn nói với khách hàng: vector là một công cụ, không phải yêu cầu bắt buộc. Tra cứu trong văn bản lộn xộn: vector. Liên kết qua nhiều tài liệu: graph. Sổ tay và hợp đồng dài, có cấu trúc tốt: đi theo cấu trúc. ID và con số chính xác: <b>keyword search hoặc SQL</b>."
        ],
        "takeaway": "Hãy hỏi \"đây là loại câu hỏi gì?\" trước khi với tới embedding.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "graph"
          },
          {
            "label": "Tổng quan",
            "value": "tóm tắt"
          },
          {
            "label": "Một tài liệu dài",
            "value": "mục lục"
          }
        ],
        "flows": [
          "chủ đề",
          "điều khoản"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một công ty bất động sản hỏi: \"Điều 9.2 của hợp đồng thuê 400 trang này nói gì về cho thuê lại?\" Cách retrieval nào phù hợp nhất?",
        "options": [
          "Dựng một GraphRAG index trên mọi hợp đồng thuê của họ",
          "Để LLM đi theo mục lục của hợp đồng tới điều 9.2",
          "Chunk và embed hợp đồng, rồi gửi top 5 chunk",
          "Fine-tune một model trên hợp đồng"
        ],
        "why": "Một tài liệu dài, có cấu trúc tốt và số điều khoản đã biết: đi theo cấu trúc sẽ tới đúng mục và trích dẫn nó, không cần dựng index nào."
      },
      {
        "q": "Một công ty dược hỏi: \"Những điểm thử nghiệm nào có chung nghiên cứu viên với các điểm đã báo cáo sai lệch đề cương?\" trên 9,000 báo cáo. Điều gì giúp nhiều nhất?",
        "options": [
          "Tăng top-k từ 5 lên 50",
          "Đi theo mục lục của từng báo cáo",
          "Dùng embedding model lớn hơn",
          "Trích xuất điểm thử nghiệm, nghiên cứu viên và sai lệch vào một knowledge graph rồi đi theo các liên kết"
        ],
        "why": "Câu trả lời là một chuỗi liên kết trải trên nhiều tài liệu. Graph đi theo liên kết; tìm theo độ tương đồng chỉ tìm được các đoạn nghe giống nhau."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Hai lớp cache giúp RAG rẻ hơn và nhanh hơn",
    "summary": "Bot hỗ trợ của một nhà bán lẻ thôi embed lại văn bản không đổi và thôi trả lời lại cùng một câu hỏi, và học được chỗ semantic cache có thể nói sai.",
    "nodes": {
      "reindex": {
        "label": "Re-index hằng đêm",
        "sub": "200,000 chunk"
      },
      "ecache": {
        "label": "Embedding cache",
        "sub": "hash(văn bản + model) → vector",
        "tag": "cache"
      },
      "embed": {
        "label": "Embedding model",
        "sub": "embed-v3 · trả tiền mỗi lần gọi"
      },
      "user": {
        "label": "Người mua",
        "sub": "\"Đơn của tôi đâu rồi?\"",
        "tag": "khách hàng"
      },
      "app": {
        "label": "Dịch vụ RAG",
        "sub": "code của bạn"
      },
      "rag": {
        "label": "Retrieve + LLM",
        "sub": "≈ 2 s · ≈ $0.01 mỗi câu"
      },
      "scache": {
        "label": "Semantic cache",
        "sub": "vector query → câu trả lời",
        "tag": "cache"
      },
      "rules": {
        "label": "Luật cache",
        "sub": "ngưỡng chỉnh theo log · key theo user · TTL 24 h · bỏ qua hành động"
      }
    },
    "edges": {
      "r-e": "tra cứu",
      "e-m": "chỉ khi miss",
      "u-a": "câu hỏi",
      "a-u": "trả lời",
      "a-r": "RAG đầy đủ",
      "a-e": "embed",
      "a-s": "tương tự?",
      "s-a": "câu trả lời đã lưu"
    },
    "steps": [
      {
        "title": "\"Bot của chúng tôi chậm và hóa đơn cứ tăng\"",
        "text": [
          "Bot hỗ trợ của một nhà bán lẻ online trả lời 40,000 câu hỏi mỗi ngày. Mỗi câu được embed, tìm kiếm và được LLM trả lời: khoảng 2 giây và khoảng $0.01.",
          "Mỗi đêm, một job còn embed lại toàn bộ help center: 200,000 chunk. Phần lớn công việc đó lặp lại những gì đã làm hôm qua."
        ],
        "metrics": [
          {
            "label": "Câu hỏi / ngày",
            "value": "40,000"
          },
          {
            "label": "Độ trễ",
            "value": "≈ 2 s"
          },
          {
            "label": "Chi phí LLM / ngày",
            "value": "≈ $400"
          }
        ],
        "flows": [
          "Q",
          "Q",
          null,
          "trả lời"
        ]
      },
      {
        "title": "Re-index mà không embed lại",
        "text": [
          "Thêm một <b>embedding cache</b>: trước khi gọi model, tra hash của văn bản chunk cộng với tên model. Cùng văn bản, cùng model, cùng vector.",
          "Đêm qua chỉ có 1,200 chunk được sửa. Chúng bị miss và được embed; 198,800 chunk còn lại lấy thẳng từ cache."
        ],
        "takeaway": "Văn bản không đổi + model không đổi = không cần gọi embed mới.",
        "subs": {
          "reindex": "200,000 chunk · 1,200 đã sửa"
        },
        "metrics": [
          {
            "label": "Lần embed / đêm",
            "value": "200,000 → 1,200"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Câu hỏi lặp lại cũng bỏ qua lần gọi embed",
        "text": [
          "Cùng cache đó phục vụ cả query trực tiếp. \"Đơn của tôi đâu rồi?\" đến khoảng 3,000 lần mỗi ngày, giống hệt từng chữ. Sau lần đầu, vector của nó là một <b>cache hit</b>: một lần tra khoảng 1 ms thay vì một lần gọi qua mạng.",
          "Bước embed nhỏ, nhưng nó nằm trên mọi request."
        ],
        "metrics": [
          {
            "label": "Cùng câu chữ / ngày",
            "value": "≈ 3,000"
          },
          {
            "label": "Embed khi hit",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "Q",
          "hash",
          "vector"
        ],
        "callout": "hash(\"đơn của tôi đâu rồi?\" + embed-v3) → hit"
      },
      {
        "title": "Embedding model mới? Làm lại từ đầu",
        "text": [
          "Đội nâng cấp lên embed-v4. Vector của nó nằm trong một không gian khác, nên trộn chúng với vector v3 cũ sẽ âm thầm làm hỏng việc tìm kiếm.",
          "Vì tên model là một phần của key, mọi lần tra đều miss và index được dựng lại một lần. Đó là <b>invalidation</b>: cache tự làm trống vì đúng lý do."
        ],
        "takeaway": "Đưa tên model vào cache key, nếu không vector cũ sẽ lọt vào index mới.",
        "subs": {
          "embed": "embed-v4 · không gian vector mới"
        },
        "metrics": [
          {
            "label": "Lần embed đêm nay",
            "value": "200,000"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Cùng ý nghĩa, cùng câu trả lời, không cần LLM",
        "text": [
          "Giờ đến phần lợi lớn hơn. Một <b>semantic cache</b> lưu vector của mỗi câu hỏi cạnh câu trả lời cuối cùng. \"Kiện hàng của tôi đâu?\" đạt 0.97 so với câu đã cache \"Đơn của tôi đâu rồi?\".",
          "Mức đó cao hơn ngưỡng 0.95, nên câu trả lời đã lưu được trả về trong khoảng 20 ms, không cần retrieval và không gọi LLM."
        ],
        "subs": {
          "user": "\"Kiện hàng của tôi đâu?\""
        },
        "metrics": [
          {
            "label": "Độ trễ",
            "value": "2 s → 20 ms"
          },
          {
            "label": "Chi phí khi hit",
            "value": "$0"
          }
        ],
        "flows": [
          "Q",
          "vector",
          "0.97 ✓",
          "trả lời"
        ]
      },
      {
        "title": "Giống nhau không có nghĩa là như nhau",
        "text": [
          "Một người mua viết \"Đừng hủy đơn của tôi\". Câu này đạt 0.96 so với câu đã cache \"Hủy đơn của tôi\", vì câu chữ gần như y hệt. Cache trả về câu trả lời hủy đơn. Đó là một <b>false hit</b>.",
          "Câu trả lời cá nhân cũng rò rỉ theo cách đó: mã vận đơn của Anna không bao giờ được trả cho Ben."
        ],
        "subs": {
          "user": "\"Đừng hủy đơn của tôi\""
        },
        "metrics": [
          {
            "label": "Độ tương đồng",
            "value": "0.96"
          }
        ],
        "flows": [
          "Q",
          "0.96 ✗",
          "sai"
        ],
        "callout": "Đã cache: \"Đơn hàng của bạn đã bị hủy.\""
      },
      {
        "title": "Bán khoản tiết kiệm, nói rõ rủi ro",
        "text": [
          "Đặt luật trước khi bật: chỉnh ngưỡng trên các cặp câu thật trong log, dùng key theo user cho câu trả lời cá nhân, bỏ qua cache với các hành động như hủy hay hoàn tiền, và cho mỗi mục một <b>TTL</b> (24 giờ) để câu trả lời cũ hết hạn.",
          "Rồi cho khách hàng xem cả hai con số: hit rate và tiền tiết kiệm được, bên cạnh tỷ lệ hit sai."
        ],
        "takeaway": "Cache vector thoải mái; cache câu trả lời thì cẩn thận, và báo hit rate cạnh tỷ lệ hit sai.",
        "subs": {
          "user": "\"Đơn của tôi đâu rồi?\""
        },
        "metrics": [
          {
            "label": "Hit rate",
            "value": "30 %"
          },
          {
            "label": "Tiết kiệm / ngày",
            "value": "≈ $120"
          },
          {
            "label": "Hit sai",
            "value": "≈ 0.2 %"
          }
        ],
        "flows": [
          "vector",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một ngân hàng thêm semantic cache vào bot FAQ. Một khách hàng gõ \"Xin ĐỪNG đóng tài khoản của tôi\" và nhận được \"Việc đóng tài khoản của bạn đã bắt đầu.\" Cách sửa tốt nhất là gì?",
        "options": [
          "Hạ ngưỡng từ 0.95 xuống 0.85 để nhiều câu hỏi hit hơn",
          "Rút TTL từ 24 giờ xuống 1 giờ",
          "Bỏ qua cache với các yêu cầu hành động và chỉnh ngưỡng trên các cặp câu hỏi thật trong log",
          "Bỏ luôn cả embedding cache"
        ],
        "why": "Phủ định hầu như không làm embedding dịch chuyển, nên các câu gần giống có thể mang nghĩa ngược lại. Hành động nên đi vòng qua cache, và ngưỡng nên đặt từ các cặp thật, không phải đoán."
      },
      {
        "q": "Một đội chuyển sang embedding model mới nhưng cache key chỉ là hash của văn bản chunk. Điều gì xảy ra ở lần re-index tiếp theo?",
        "options": [
          "Mọi chunk được embed lại bằng model mới",
          "Vector của model cũ được dùng lại cạnh vector query của model mới, và chất lượng tìm kiếm giảm mà không có lỗi nào",
          "Vector database từ chối các vector cũ",
          "Không gì cả: embedding của cùng văn bản giống hệt nhau giữa các model"
        ],
        "why": "Mỗi model có không gian vector riêng. Không có tên model trong key, cache cứ tiếp tục trả vector từ không gian cũ."
      }
    ]
  }
});
