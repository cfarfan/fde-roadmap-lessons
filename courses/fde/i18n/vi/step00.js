// Tiếng Việt: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "Sáu từ trong buổi gặp khách hàng đầu tiên",
    "summary": "LLM, RAG, Fine-tuning, MCP, Agent, Quantization: các câu hỏi của một ngân hàng, một hệ thống lớn dần.",
    "nodes": {
      "user": {
        "label": "Cán bộ tín dụng",
        "sub": "ở một ngân hàng vừa"
      },
      "app": {
        "label": "Trợ lý tín dụng",
        "sub": "ứng dụng bạn xây",
        "tag": "code của bạn"
      },
      "llm": {
        "label": "LLM",
        "sub": "đọc và viết văn bản"
      },
      "rag": {
        "label": "Thư viện chính sách",
        "sub": "3,000 PDF, tìm theo câu hỏi",
        "tag": "RAG"
      },
      "ft": {
        "label": "Lượt huấn luyện",
        "sub": "800 tờ trình đã duyệt",
        "tag": "fine-tuning"
      },
      "mcp": {
        "label": "MCP server",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "Core banking",
        "sub": "hệ thống sẵn có"
      },
      "quant": {
        "label": "Bản lượng tử hóa",
        "sub": "trọng số 16-bit → 4-bit",
        "tag": "quantization"
      }
    },
    "edges": {
      "u-a": "hỏi",
      "a-l": "prompt",
      "l-a": "trả lời",
      "r-a": "đoạn liên quan",
      "f-l": "thói quen mới",
      "a-m": "gọi tool",
      "m-c": "API",
      "q-l": "cùng model, nhỏ hơn"
    },
    "steps": [
      {
        "title": "LLM: \"AI có đọc được hồ sơ vay của chúng tôi không?\"",
        "text": [
          "Bạn bước vào một ngân hàng. Trưởng bộ phận tín dụng hỏi: \"AI có tóm tắt được một hồ sơ vay 40 trang trong một phút không?\" Đó là việc của một <b>LLM</b>, mô hình ngôn ngữ lớn được huấn luyện trên lượng văn bản khổng lồ để dự đoán từ tiếp theo.",
          "Ứng dụng của bạn gửi hồ sơ kèm một chỉ dẫn dưới dạng prompt; model viết lại một bản tóm tắt. Mọi thứ khác trên màn hình này đều được xây quanh lời gọi đó."
        ],
        "takeaway": "LLM biến prompt thành văn bản. Nó chỉ biết những gì nó được huấn luyện cộng với những gì bạn gửi cho nó.",
        "metrics": [
          {
            "label": "Hồ sơ vay",
            "value": "40 trang"
          },
          {
            "label": "Tóm tắt",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "hồ sơ",
          "prompt",
          "tóm tắt"
        ]
      },
      {
        "title": "RAG: \"Nó có trả lời theo chính sách CỦA chúng tôi không?\"",
        "text": [
          "Câu hỏi tiếp theo: \"Nó có tuân theo chính sách tín dụng của chúng tôi không?\" Model chưa bao giờ thấy 3,000 file PDF nội bộ của ngân hàng. <b>RAG</b> (retrieval-augmented generation) giải quyết điều đó: tìm trong thư viện trước, dán vài đoạn liên quan vào prompt, rồi mới hỏi.",
          "Không cần huấn luyện lại. Cập nhật một file PDF hôm nay thì câu trả lời thay đổi ngay hôm nay."
        ],
        "takeaway": "RAG cung cấp cho model kiến thức mà nó chưa từng được huấn luyện, ngay tại thời điểm hỏi.",
        "flows": [
          "4 đoạn",
          "prompt"
        ],
        "callout": "Prompt giờ có thêm: chính sách tín dụng §7.3, tỷ lệ nợ/thu nhập tối đa 43%"
      },
      {
        "title": "Fine-tuning: \"Hay là huấn luyện nó trên dữ liệu của chúng tôi?\"",
        "text": [
          "Luôn có người hỏi câu này. <b>Fine-tuning</b> tiếp tục huấn luyện model trên các ví dụ của bạn, ở đây là 800 tờ trình tín dụng do các cán bộ kỳ cựu viết, để nó học được định dạng và giọng văn của họ.",
          "Nó thay đổi <em>cách</em> model viết, chứ không đáng tin trong việc thay đổi <em>những dữ kiện</em> nó biết. Với dữ kiện hay thay đổi, RAG thắng; với văn phong nhất quán hay một tác vụ hẹp, fine-tuning có thể giúp ích."
        ],
        "takeaway": "RAG cho kiến thức, fine-tuning cho hành vi.",
        "subs": {
          "llm": "giờ viết theo mẫu tờ trình"
        },
        "metrics": [
          {
            "label": "Ví dụ huấn luyện",
            "value": "800"
          },
          {
            "label": "Dữ kiện học được",
            "value": "không đáng tin"
          }
        ],
        "flows": [
          "trọng số"
        ]
      },
      {
        "title": "MCP: \"Nó có tra được tài khoản khách hàng không?\"",
        "text": [
          "Cán bộ tín dụng muốn số liệu trực tiếp: số dư hiện tại, các khoản vay đang mở. Những số liệu đó nằm trong hệ thống core banking, không nằm trong tài liệu.",
          "<b>MCP</b> (Model Context Protocol) là cách chuẩn để cung cấp tool cho một ứng dụng AI. Bạn viết một MCP server với các tool như <code>get_account</code>, và bất kỳ ứng dụng nào hỗ trợ MCP đều gọi được chúng."
        ],
        "takeaway": "MCP là phích cắm nối ứng dụng của model với hệ thống của khách hàng.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Số dư $18,240 · 2 khoản vay đang mở"
      },
      {
        "title": "Agent: \"Nó có tự làm cả quy trình thẩm định không?\"",
        "text": [
          "Giờ ngân hàng muốn nhiều hơn câu trả lời: \"Kiểm tra tài khoản, đối chiếu với chính sách, rồi soạn tờ trình quyết định.\" Một <b>agent</b> là một LLM chạy trong vòng lặp: chọn hành động tiếp theo, gọi tool, đọc kết quả, rồi lặp lại cho đến khi xong việc.",
          "Vẫn là những thành phần như trước; khác biệt là model tự quyết định thứ tự các bước. Một người vẫn duyệt tờ trình cuối cùng."
        ],
        "takeaway": "Agent = LLM + tool + vòng lặp. Mạnh mẽ, nhưng khó kiểm thử hơn.",
        "subs": {
          "app": "vòng lặp: lập kế hoạch → làm → kiểm tra"
        },
        "flows": [
          "lập kế hoạch",
          "làm",
          "kiểm tra",
          "tiếp"
        ],
        "callout": "Kế hoạch: 1 get_account · 2 đọc §7.3 · 3 tính DTI 39% · 4 soạn tờ trình"
      },
      {
        "title": "Quantization: \"Chúng tôi có chạy nó trên server riêng được không?\"",
        "text": [
          "Bộ phận compliance nói dữ liệu khách hàng không được rời khỏi ngân hàng. Vì vậy bạn host một open model on-premises. Ở độ chính xác 16-bit, một model 70B tham số cần khoảng 140 GB bộ nhớ GPU.",
          "<b>Quantization</b> (lượng tử hóa) lưu mỗi trọng số bằng ít bit hơn. Ở 4-bit, nó cần khoảng 40 GB và vừa trên một GPU, với mức giảm chất lượng nhỏ mà bạn phải đo, chứ không được giả định."
        ],
        "takeaway": "Quantization đánh đổi một chút độ chính xác để giảm mạnh bộ nhớ và chi phí.",
        "metrics": [
          {
            "label": "16-bit",
            "value": "≈ 140 GB"
          },
          {
            "label": "4-bit",
            "value": "≈ 40 GB"
          },
          {
            "label": "Chất lượng",
            "value": "−1 đến 2 điểm"
          }
        ],
        "flows": [
          "4-bit"
        ]
      },
      {
        "title": "Sáu từ, một hệ thống",
        "text": [
          "Mọi buổi gặp đầu tiên đều khớp với bức tranh này. LLM là động cơ; RAG cung cấp kiến thức; fine-tuning định hình thói quen; MCP kết nối nó với các hệ thống; agent cho nó hành động; quantization giúp nó vừa với phần cứng.",
          "Việc của bạn với vai trò FDE là nghe câu hỏi của khách hàng và biết nó thực sự nói về ô nào. Phần còn lại của roadmap sẽ đi sâu vào từng ô."
        ],
        "takeaway": "Nghe câu hỏi, chỉ đúng ô."
      }
    ],
    "quiz": [
      {
        "q": "Ngân hàng nói: \"Model không biết biểu phí mới năm 2026 của chúng tôi, vốn thay đổi mỗi quý.\" Bạn đề xuất gì trước tiên?",
        "options": [
          "Fine-tune model trên biểu phí",
          "RAG trên các tài liệu phí hiện hành",
          "Lượng tử hóa model",
          "Chuyển sang dùng agent"
        ],
        "why": "Dữ kiện hay thay đổi thuộc về retrieval. Cập nhật tài liệu có hiệu lực ngay; huấn luyện lại mỗi quý thì chậm và không lưu dữ kiện một cách đáng tin."
      },
      {
        "q": "Compliance yêu cầu model phải chạy trên một server GPU duy nhất của chính ngân hàng. Từ nào quan trọng nhất?",
        "options": [
          "MCP",
          "RAG",
          "Quantization",
          "Fine-tuning"
        ],
        "why": "Quantization thu nhỏ bộ nhớ model cần, nhờ đó một open model lớn có thể chạy vừa trên phần cứng khách hàng đã có."
      }
    ]
  }
});
