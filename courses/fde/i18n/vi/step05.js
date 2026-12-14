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
          "RAG (retrieval-augmented generation) giải quyết điều này mà không cần huấn luyện gì: tìm các đoạn liên quan trước, rồi đưa chúng cho model cùng với câu hỏi."
        ],
        "takeaway": "RAG = tra cứu trước, rồi trả lời từ những gì tìm được."
      },
      {
        "title": "Index một lần: chia, embed, lưu",
        "text": [
          "Từ trước, một chunker chia mỗi trang thành các đoạn vài trăm token. Một embedding model biến mỗi đoạn thành một vector: một dãy số mà ở đó các ý nghĩa giống nhau nằm gần nhau.",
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
          "Một nhân viên hỗ trợ hỏi: \"Khách hàng có thể hủy sau 30 ngày không?\" Request đi tới dịch vụ RAG của bạn, phần code mà FDE thường viết ngay tại chỗ khách hàng."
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
          "Bốn chunk khớp nhất được dán vào prompt cạnh câu hỏi, kèm chỉ dẫn: chỉ trả lời từ các đoạn này và trích dẫn chúng."
        ],
        "flows": [
          "4 chunk"
        ],
        "callout": "Chính sách hủy §4.2, FAQ #118, ticket 88213, điều khoản tr.3"
      },
      {
        "title": "LLM trả lời từ các đoạn văn",
        "text": [
          "Model đọc câu hỏi và các đoạn đã truy xuất rồi viết câu trả lời có chỉ ra nguồn. Nó không nhớ lại dữ liệu huấn luyện; nó đang đọc những gì bạn đưa cho nó."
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
          "Không gì được embed nguyên khối. Chunker cắt mỗi tài liệu thành từng mảnh trước, và mỗi mảnh được tìm kiếm riêng. Chỗ cắt quyết định việc tìm kiếm có thể tìm thấy gì."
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
          "Phiên bản đầu cắt mỗi 400 token, rơi vào đâu thì cắt ở đó. Chunk 212 chứa bảng phí, nhưng chữ \"Thẻ Platinum\" lại nằm ở chunk 211.",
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
          "Cách sửa đầu tiên hay gặp là overlap: mỗi chunk lặp lại 60 token cuối của chunk trước, để một câu bị cắt ở ranh giới vẫn xuất hiện nguyên vẹn ở đâu đó.",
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
          "Thay vào đó, hãy phân tích cấu trúc tài liệu: chia theo tiêu đề và mục, và không bao giờ chia cắt một bảng. Mỗi chunk mang theo đường dẫn tiêu đề của nó, như \"Thẻ Platinum › 5. Phí › Trễ hạn\".",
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
          "Một số chunk vẫn mất nghĩa khi đứng lạc chỗ: \"Phí này được miễn trong năm đầu tiên\" (phí nào? thẻ nào?). Vì vậy trước khi embed, một LLM đọc từng chunk cùng toàn bộ tài liệu của nó và viết một câu ngắn định vị chunk đó.",
          "Câu đó được lưu cùng chunk, trong cả vector index lẫn keyword index. Nó tốn một lời gọi LLM rẻ cho mỗi chunk lúc indexing, và prompt caching trên tài liệu giữ chi phí đó ở mức thấp."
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
          "FDE quyết định bằng dữ liệu: 100 câu hỏi thật từ log cuộc gọi, mỗi câu kèm đoạn văn trả lời nó, và recall@5 cho từng phương án chunking."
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
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.026"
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
          "Agent đọc những gì trả về. Dòng trợ cấp đi lại ghi \"chỉ văn phòng ở Mỹ\", nên nó không dừng ở đó; nó viết lại truy vấn thành \"trợ cấp di chuyển Đức\" và tìm ra phương án tương đương ở Berlin: vé giao thông công cộng €49 mỗi tháng.",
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
  }
});
