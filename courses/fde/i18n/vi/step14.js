// Tiếng Việt: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Trả lời một tình huống khách hàng mơ hồ",
    "summary": "Biến \"đội hỗ trợ của chúng tôi đang quá tải\" thành câu hỏi, chỉ số thành công, cách tiếp cận và kế hoạch.",
    "nodes": {
      "prompt": {
        "label": "Đề phỏng vấn",
        "sub": "\"Đội hỗ trợ của một công ty logistics đang quá tải. Bạn sẽ làm gì?\"",
        "tag": "người phỏng vấn"
      },
      "clarify": {
        "label": "Làm rõ",
        "sub": "hỏi trước khi xây",
        "tag": "bước 1"
      },
      "success": {
        "label": "Định nghĩa thành công",
        "sub": "con số, không phải cảm giác",
        "tag": "bước 2"
      },
      "approach": {
        "label": "Chọn cách tiếp cận",
        "sub": "\"Tôi sẽ xây chatbot RAG trên mọi thứ\"",
        "tag": "bước 3"
      },
      "trade": {
        "label": "Giải thích đánh đổi",
        "sub": "chất lượng · độ trễ · chi phí · rủi ro",
        "tag": "bước 4"
      },
      "plan": {
        "label": "Kế hoạch + chốt",
        "sub": "pilot, đo, mở rộng",
        "tag": "bước 5"
      }
    },
    "edges": {
      "jump": "nhảy thẳng tới giải pháp"
    },
    "steps": [
      {
        "title": "Cái bẫy: trả lời quá nhanh",
        "text": [
          "Người phỏng vấn nói: \"Một công ty logistics cho bạn biết đội hỗ trợ của họ đang quá tải. Bạn sẽ làm gì?\" Đề bài mơ hồ là có chủ ý.",
          "Lỗi phổ biến nhất là nhảy thẳng tới \"Tôi sẽ xây một chatbot RAG.\" Làm vậy là bỏ qua đúng phần mà buổi phỏng vấn thực sự kiểm tra: cách bạn tìm ra vấn đề thật."
        ],
        "takeaway": "Đề bài mơ hồ là bài kiểm tra câu hỏi của bạn, không phải kiến trúc yêu thích của bạn.",
        "flows": [
          "RAG!"
        ]
      },
      {
        "title": "Bước 1: làm rõ bằng vài câu hỏi sắc bén",
        "text": [
          "Đặt <b>câu hỏi làm rõ</b> về khối lượng, cơ cấu yêu cầu, kênh, hệ thống và ràng buộc: \"Bao nhiêu ticket mỗi tuần? Ba lý do hàng đầu khiến người ta liên hệ là gì? Email, chat hay điện thoại? Hiện nay câu trả lời nằm ở đâu?\"",
          "Ở đây người phỏng vấn trả lời: 12,000 ticket mỗi tuần, 62% là \"bưu kiện của tôi đâu?\", câu trả lời đến từ một hệ thống theo dõi có API. Nếu họ nói \"bạn tự quyết\", hãy nói to giả định của bạn."
        ],
        "subs": {
          "clarify": "12k ticket/tuần · 62% \"bưu kiện đâu?\"",
          "approach": "chưa vội"
        },
        "flows": [
          "?"
        ]
      },
      {
        "title": "Bước 2: định nghĩa thành công nghĩa là gì",
        "text": [
          "Biến \"quá tải\" thành <b>những con số đo được</b>. Hiện nay phản hồi đầu tiên mất trung bình 9 giờ.",
          "Mục tiêu đề xuất: trả lời câu hỏi trạng thái bưu kiện dưới 1 phút, giải quyết 40% trong số đó không cần người, giữ mức hài lòng bằng hoặc cao hơn mức 4.2/5 hiện nay, và báo sai ngày giao hàng dưới 1% số lần."
        ],
        "subs": {
          "success": "< 1 phút · giải quyết 40% · CSAT ≥ 4.2"
        },
        "metrics": [
          {
            "label": "Phản hồi đầu hiện nay",
            "value": "9 h"
          },
          {
            "label": "Mục tiêu",
            "value": "< 1 phút"
          }
        ],
        "flows": [
          "dữ kiện"
        ]
      },
      {
        "title": "Bước 3: cách tiếp cận đơn giản nhất đạt mục tiêu",
        "text": [
          "Phần lớn khối lượng là một câu hỏi có câu trả lời nằm trong một hệ thống gốc. Vì vậy hãy đề xuất một agent với <b>một tool</b>, API theo dõi, cho câu hỏi trạng thái bưu kiện, và chuyển giao gọn gàng cho người với mọi thứ khác.",
          "Một trợ lý RAG trên các chính sách có thể làm sau. Bắt đầu hẹp nghĩa là có pilot trong vài tuần, không phải vài tháng."
        ],
        "subs": {
          "approach": "agent + tool API theo dõi, còn lại cho người"
        },
        "flows": [
          "mục tiêu"
        ]
      },
      {
        "title": "Bước 4: nói ra đánh đổi trước khi bị hỏi",
        "text": [
          "Chất lượng: câu trả lời đến từ dữ liệu có cấu trúc, nên một model nhỏ, rẻ là đủ, khoảng $0.002 mỗi ticket. Rủi ro: không bao giờ để model bịa ngày, chỉ lặp lại những gì API trả về.",
          "Bảo mật: xác minh mã đơn hàng và email trước khi tiết lộ địa chỉ. Điều bạn sẽ <em>không</em> làm: fine-tune, vì ở đây không có gì cần đến nó."
        ],
        "metrics": [
          {
            "label": "Chi phí / ticket",
            "value": "≈ $0.002"
          },
          {
            "label": "Ngày bịa đặt",
            "value": "bị chặn"
          }
        ],
        "flows": [
          "vì sao"
        ]
      },
      {
        "title": "Bước 5: một kế hoạch, rồi một câu tóm tắt gọn",
        "text": [
          "Pilot trên 10% ticket email trong hai tuần. Xây một tập eval từ 500 ticket bưu kiện cũ trước khi ra mắt. Rà soát lỗi hằng tuần, rồi mở rộng sang chat.",
          "Chốt lại bằng một <b>câu tóm tắt</b> mà một lãnh đạo không chuyên kỹ thuật có thể nhắc lại: \"Chúng tôi trả lời ngay 62% ticket về trạng thái bưu kiện từ hệ thống theo dõi của bạn, và chuyển mọi thứ khác cho đội của bạn.\""
        ],
        "takeaway": "Làm rõ → định nghĩa thành công → cách đơn giản nhất → đánh đổi → kế hoạch. Nói to, đúng thứ tự đó.",
        "flows": [
          "kế hoạch"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Người phỏng vấn đưa ra một bài toán kinh doanh mơ hồ. Bước đi đầu tiên của bạn nên là gì?",
        "options": [
          "Phác thảo kiến trúc bạn rành nhất",
          "Hỏi vài câu về khối lượng, loại yêu cầu, hệ thống và ràng buộc",
          "Đề xuất fine-tune một model trên dữ liệu của họ",
          "Hỏi họ có ngân sách bao nhiêu cho GPU"
        ],
        "why": "Vòng tình huống kiểm tra khả năng khám phá. Một câu trả lời tốt bắt đầu bằng việc tìm ra vấn đề thực sự là gì."
      },
      {
        "q": "Định nghĩa thành công nào tốt nhất cho tình huống này?",
        "options": [
          "Khách hàng chấm điểm hỗ trợ cao hơn và chờ ít hơn hiện nay",
          "Mỗi ticket nhận được một câu trả lời do AI soạn trong vòng một giờ",
          "Câu hỏi trạng thái bưu kiện được trả lời dưới 1 phút, 40% giải quyết không cần người, CSAT bằng hoặc trên 4.2",
          "Một chatbot bao quát mọi loại yêu cầu, chạy thật vào quý sau"
        ],
        "why": "Tiêu chí thành công tốt thì đo được, gắn với bài toán kinh doanh, và có một chỉ số guardrail để chất lượng không bị giảm."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "Phỏng vấn system design: một trợ lý hỗ trợ dùng RAG",
    "summary": "Đi qua một câu hỏi thiết kế hệ thống AI từ yêu cầu đến các đánh đổi về chất lượng, độ trễ, chi phí và bảo mật.",
    "nodes": {
      "user": {
        "label": "Nhân viên hỗ trợ",
        "sub": "200 người"
      },
      "api": {
        "label": "API + auth",
        "sub": "SSO, vai trò người dùng"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "dựng prompt"
      },
      "ret": {
        "label": "Retriever",
        "sub": "từ khóa + vector + rerank"
      },
      "idx": {
        "label": "Search index",
        "sub": "50k tài liệu, đã chunk"
      },
      "ingest": {
        "label": "Ingestion",
        "sub": "đồng bộ đêm, chunk, embed"
      },
      "llm": {
        "label": "LLM qua gateway",
        "sub": "model cỡ vừa, streaming"
      },
      "obs": {
        "label": "Eval + trace",
        "sub": "tập offline + phản hồi thật"
      }
    },
    "edges": {
      "o-r": "tìm",
      "r-i": "query",
      "in-i": "cập nhật",
      "o-l": "prompt",
      "l-ob": "log"
    },
    "steps": [
      {
        "title": "Bắt đầu bằng yêu cầu và con số",
        "text": [
          "Đề bài: \"Thiết kế một trợ lý giúp 200 nhân viên hỗ trợ của một công ty SaaS trả lời ticket từ 50,000 tài liệu nội bộ.\" Trước khi vẽ, hãy <b>chốt các con số</b>.",
          "200 nhân viên × khoảng 15 câu hỏi mỗi giờ ≈ 1 câu hỏi mỗi giây, đỉnh 3. Những từ đầu tiên trong vòng 1 giây, câu trả lời đầy đủ dưới 4 giây. Một số tài liệu là runbook nội bộ không phải nhân viên nào cũng được xem."
        ],
        "takeaway": "Con số trước: chúng biện minh cho mọi ô bạn vẽ tiếp theo.",
        "metrics": [
          {
            "label": "Tải",
            "value": "≈ 1 q/s, đỉnh 3"
          },
          {
            "label": "Token đầu",
            "value": "< 1 s"
          },
          {
            "label": "Tài liệu",
            "value": "50,000"
          }
        ]
      },
      {
        "title": "Vẽ phiên bản đơn giản trước",
        "text": [
          "Phác thảo <b>đường đi của request</b> từ đầu đến cuối: nhân viên gọi một API kiểm tra danh tính, một orchestrator dựng prompt, và LLM được gọi qua một gateway (routing, fallback, logging).",
          "Hãy nói to rằng tiếp theo bạn sẽ đi sâu vào retrieval, độ trễ, chi phí và bảo mật. Người phỏng vấn thích một bản đồ rõ ràng trước khi vào chi tiết."
        ],
        "flows": [
          "Q",
          "Q",
          "prompt"
        ]
      },
      {
        "title": "Đi sâu: retrieval quyết định chất lượng",
        "text": [
          "Một job ingestion đồng bộ tài liệu mỗi đêm, chia chúng thành chunk và embed. Lúc truy vấn, retriever kết hợp <b>tìm kiếm từ khóa</b> (bắt được mã lỗi chính xác như <code>ERR_4032</code>) với vector search, rồi rerank top 50 xuống còn 5.",
          "Hãy đo: trên 200 câu hỏi đã gán nhãn, chunk đúng có trong top 5 không? Mục tiêu 90%."
        ],
        "metrics": [
          {
            "label": "Chunk đúng trong top 5",
            "value": "mục tiêu 90%"
          }
        ],
        "flows": [
          "chunk",
          "Q",
          "query"
        ]
      },
      {
        "title": "Độ trễ: phân bổ ngân sách cho từng chặng",
        "text": [
          "<b>Đi qua ngân sách</b>: auth 20 ms, retrieval 150 ms, rerank 120 ms, token đầu của LLM khoảng 600 ms. Khoảng 900 ms đến từ đầu tiên, phần còn lại được stream.",
          "Nếu vỡ ngân sách, reranker và kích thước model là các đòn bẩy, và bạn nói mình sẽ kéo cái nào trước."
        ],
        "metrics": [
          {
            "label": "Retrieval + rerank",
            "value": "270 ms"
          },
          {
            "label": "Token đầu LLM",
            "value": "600 ms"
          },
          {
            "label": "Từ đầu tiên",
            "value": "≈ 900 ms"
          }
        ],
        "flows": [
          "150 ms",
          "600 ms"
        ]
      },
      {
        "title": "Chi phí: ước tính, rồi cắt giảm",
        "text": [
          "24,000 câu hỏi mỗi ngày × khoảng 3,000 token prompt là 72 triệu token mỗi ngày. Với một model cỡ vừa, đó là khoảng $70 mỗi ngày, khoảng $2,100 mỗi tháng.",
          "Những khoản cắt giảm bạn có thể đề xuất: cache câu trả lời cho câu hỏi lặp lại, gửi các tra cứu đơn giản tới model nhỏ hơn qua gateway, và giới hạn context ở 5 chunk."
        ],
        "metrics": [
          {
            "label": "Token / ngày",
            "value": "72 M"
          },
          {
            "label": "Chi phí / tháng",
            "value": "≈ $2,100"
          }
        ],
        "flows": [
          "3k tok"
        ]
      },
      {
        "title": "Bảo mật: lọc trước khi model nhìn thấy",
        "text": [
          "Mỗi chunk mang theo <b>tag phân quyền</b> của tài liệu nguồn. Retriever lọc theo vai trò của nhân viên <em>trước khi</em> xếp hạng, nên runbook bị hạn chế không bao giờ tới được prompt. Đừng bao giờ dựa vào LLM để giấu những gì nó đã được đưa.",
          "Ngoài ra: coi nội dung ticket là không đáng tin (prompt injection), và che dữ liệu khách hàng trong log."
        ],
        "subs": {
          "idx": "50k tài liệu, chunk gắn tag quyền",
          "ret": "lọc theo vai trò, rồi xếp hạng"
        },
        "flows": [
          "vai trò = L1"
        ]
      },
      {
        "title": "Chốt lại bằng eval và các đánh đổi",
        "text": [
          "Kết thúc bằng cách bạn sẽ biết nó hoạt động: một tập eval offline chạy với mọi thay đổi prompt hay index, like/dislike từ nhân viên, và trace cho mỗi câu trả lời.",
          "Rồi tóm tắt các đánh đổi trong một hơi: hybrid search và reranking cho chất lượng, streaming cho độ trễ, routing và caching cho chi phí, lọc theo vai trò cho bảo mật."
        ],
        "takeaway": "Yêu cầu → sơ đồ đơn giản → đi sâu vào chất lượng, độ trễ, chi phí, bảo mật → cách bạn sẽ đo lường.",
        "flows": [
          "trace"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một số tài liệu chỉ dành cho nhân viên cấp cao. Điều đó nên được thực thi ở đâu?",
        "options": [
          "Trong system prompt: \"không tiết lộ tài liệu bị hạn chế\"",
          "Trong retriever, lọc chunk theo vai trò người dùng trước khi chúng tới prompt",
          "Trong UI, bằng cách ẩn câu trả lời có trích tài liệu bị hạn chế",
          "Bằng cách fine-tune model để không nhắc đến chúng"
        ],
        "why": "Mọi thứ trong prompt đều có thể bị rò rỉ. Kiểm soát truy cập thuộc về retrieval, nơi văn bản bị hạn chế không bao giờ tới được model."
      },
      {
        "q": "Vì sao ở đây nên kết hợp tìm kiếm từ khóa với vector search?",
        "options": [
          "Vector search không chạy được ở 3 truy vấn mỗi giây",
          "Tìm kiếm từ khóa bắt được chuỗi chính xác như mã lỗi và tên sản phẩm mà embedding có thể làm nhòe",
          "Dùng cả hai giúp bỏ được reranker và tiết kiệm độ trễ",
          "Tìm kiếm từ khóa giúp prompt ngắn hơn và giảm chi phí token"
        ],
        "why": "Embedding nắm bắt ý nghĩa nhưng có thể bỏ lỡ định danh chính xác. Hybrid search có được cả hai."
      }
    ]
  }
});
