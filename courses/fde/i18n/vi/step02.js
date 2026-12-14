// Tiếng Việt: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "next-token-sampling": {
    "title": "LLM viết như thế nào, từng token một",
    "summary": "Token, xác suất token tiếp theo, temperature và top-p, và vì sao câu trả lời dài lại tốn thời gian.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Your flight to Denver has been\"",
        "tag": "bot hỗ trợ hãng bay"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "văn bản → token ID"
      },
      "llm": {
        "label": "LLM",
        "sub": "một forward pass"
      },
      "probs": {
        "label": "Xác suất token kế",
        "sub": "một xác suất cho mọi token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "chọn một token"
      },
      "out": {
        "label": "Câu trả lời hiện tại",
        "sub": "…has been",
        "tag": "đầu ra"
      }
    },
    "edges": {
      "p-t": "văn bản",
      "t-l": "ID",
      "l-p": "softmax",
      "p-s": "chọn",
      "s-o": "nối thêm",
      "o-l": "đưa lại vào"
    },
    "steps": [
      {
        "title": "Văn bản trở thành token",
        "text": [
          "Bot hỗ trợ của một hãng hàng không đang viết dở câu trả lời: \"Your flight to Denver has been\". Model không bao giờ nhìn thấy chữ cái. Tokenizer cắt văn bản thành các <b>token</b>, tức những cụm ký tự phổ biến, và ánh xạ mỗi cụm thành một số ID.",
          "Ở đây là 6 token. Trong tiếng Anh, một token khoảng 4 ký tự hay ¾ một từ, và cả giá tiền lẫn giới hạn đều được tính bằng token."
        ],
        "takeaway": "LLM đọc và tính tiền theo token, không phải theo từ.",
        "subs": {
          "tok": "Your · flight · to · Denver · has · been"
        },
        "metrics": [
          {
            "label": "Token",
            "value": "6"
          },
          {
            "label": "Quy tắc nhanh",
            "value": "≈ 4 ký tự / token"
          }
        ],
        "flows": [
          "văn bản",
          "6 ID"
        ]
      },
      {
        "title": "Model chấm điểm mọi token có thể đứng kế tiếp",
        "text": [
          "Một lượt đi qua mạng tạo ra một điểm thô (logit) cho mọi token trong bộ từ vựng, khoảng 100,000 token. Softmax biến các điểm đó thành xác suất có tổng bằng 100%.",
          "Model không tạo ra một câu. Nó tạo ra đúng một phân phối này: thứ gì có khả năng đứng tiếp theo."
        ],
        "takeaway": "LLM là một cỗ máy tính xác suất token tiếp theo.",
        "subs": {
          "probs": "delayed 62% · cancelled 21% · moved 9% · … · purple 0.001%"
        },
        "flows": [
          "logit"
        ]
      },
      {
        "title": "Temperature: mạo hiểm đến đâu",
        "text": [
          "Sampler chọn một token. Ở <b>temperature 0</b> nó luôn lấy lựa chọn cao nhất, \"delayed\" (greedy decoding). Ở <b>temperature 1</b> nó bốc ngẫu nhiên theo xác suất, nên cứ khoảng năm câu trả lời thì có một câu nói \"cancelled\".",
          "Với một bot hỗ trợ đang báo tin về chuyến bay cho khách, đó là thảm họa. Temperature thấp cho dữ kiện và trích xuất; cao hơn cho brainstorm và nội dung marketing."
        ],
        "takeaway": "Temperature định hình lại xác suất; càng thấp càng dễ đoán.",
        "subs": {
          "samp": "temperature 0.2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "luôn \"delayed\""
          },
          {
            "label": "temp 1.0",
            "value": "21% \"cancelled\""
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Top-p: cắt bỏ phần đuôi dài",
        "text": [
          "Ngay cả ở temperature vừa phải, hàng nghìn token có xác suất rất nhỏ cộng lại thành một rủi ro thật. <b>Top-p</b> (nucleus sampling) chỉ giữ tập token nhỏ nhất có tổng xác suất bằng p, rồi lấy mẫu trong đó.",
          "Với top-p 0.9, các ứng viên là \"delayed\", \"cancelled\" và \"moved\" (tổng 92%); \"purple\" không bao giờ xuất hiện được. Top-k làm điều tương tự với một số lượng cố định, ví dụ 40 token đầu."
        ],
        "takeaway": "Top-p loại bỏ các ứng viên vô nghĩa trước khi tung xúc xắc.",
        "subs": {
          "probs": "giữ: delayed · cancelled · moved — bỏ: 8% đuôi dài",
          "samp": "temperature 0.2 · top-p 0.9"
        },
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Nối thêm và chạy lại",
        "text": [
          "Token được chọn được nối vào văn bản, và <em>toàn bộ</em> chuỗi đi qua model lần nữa để dự đoán token tiếp theo. Đó là ý nghĩa của \"autoregressive\".",
          "Mỗi token đầu ra cần một forward pass, đó là lý do câu trả lời dài mất nhiều thời gian hơn. Ở tốc độ 50 token mỗi giây, một câu trả lời 150 token cần 3 giây; <b>streaming</b> hiển thị từng token ngay khi được tạo, nên người dùng thấy chữ sau 0.4 s."
        ],
        "takeaway": "Thời gian sinh tăng theo độ dài đầu ra, từng token một.",
        "subs": {
          "out": "Your flight to Denver has been delayed"
        },
        "metrics": [
          {
            "label": "Tốc độ",
            "value": "50 token/s"
          },
          {
            "label": "Trả lời 150 token",
            "value": "3 s"
          },
          {
            "label": "Token đầu tiên",
            "value": "0.4 s"
          }
        ],
        "flows": [
          "delayed",
          "7 token",
          null,
          "by"
        ]
      },
      {
        "title": "Dừng khi model bảo dừng, hoặc khi bạn bảo",
        "text": [
          "Vòng lặp kết thúc khi model chọn một token đặc biệt báo hết văn bản, hoặc chạm giới hạn <code>max_tokens</code> của bạn, hoặc tạo ra một stop sequence bạn đã định nghĩa.",
          "Nếu câu trả lời bị cắt giữa chừng, hãy kiểm tra <code>max_tokens</code> trước khi đổ lỗi cho model."
        ],
        "takeaway": "Sinh văn bản = dự đoán, chọn, nối thêm, lặp lại, cho đến khi dừng.",
        "subs": {
          "out": "Your flight to Denver has been delayed by 45 minutes. [end]"
        },
        "metrics": [
          {
            "label": "Token đầu ra",
            "value": "11"
          },
          {
            "label": "Dừng bởi",
            "value": "token kết thúc"
          }
        ],
        "flows": [
          "END"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một bot trích xuất hồ sơ bồi thường đôi khi trả về số hợp đồng khác nhau cho cùng một tài liệu. Bạn thay đổi gì trước?",
        "options": [
          "Tăng temperature lên 1.2",
          "Đặt temperature gần 0",
          "Tăng max_tokens",
          "Dùng prompt dài hơn"
        ],
        "why": "Trích xuất cần token có khả năng cao nhất mỗi lần. Temperature gần 0 giúp đầu ra lặp lại được."
      },
      {
        "q": "Khách hàng hỏi vì sao một báo cáo 1,000 từ mất lâu hơn nhiều so với câu trả lời một dòng, dù cùng prompt. Vì sao?",
        "options": [
          "Prompt được xử lý lại từ đầu cho mỗi từ",
          "Model sinh một token mỗi forward pass, nên đầu ra càng nhiều thì càng nhiều lượt",
          "Câu trả lời dài dùng model lớn hơn",
          "Temperature cao hơn với câu trả lời dài"
        ],
        "why": "Việc sinh văn bản là tuần tự: mỗi token mới cần một lượt riêng. Độ dài đầu ra quyết định độ trễ."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "Context window và phần giữa bị lãng quên",
    "summary": "Embedding, attention, và vì sao nhét hợp đồng 300 trang vào một prompt vẫn có thể cho đáp án sai.",
    "nodes": {
      "start": {
        "label": "Đầu prompt",
        "sub": "tr. 1–20 · các bên, §3 báo trước: 30 ngày",
        "tag": "văn bản prompt"
      },
      "mid": {
        "label": "Giữa prompt",
        "sub": "tr. 141 · §14.2 chấm dứt: 90 ngày",
        "tag": "văn bản prompt"
      },
      "end": {
        "label": "Cuối prompt",
        "sub": "tr. 280–300 + \"Báo trước bao lâu để chấm dứt?\"",
        "tag": "văn bản prompt"
      },
      "emb": {
        "label": "Embedding",
        "sub": "mỗi token → 4,096 số"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "mỗi token nhìn mọi token khác"
      },
      "ans": {
        "label": "Câu trả lời",
        "sub": "đang chờ"
      }
    },
    "edges": {
      "e-a": "vector"
    },
    "groups": {
      "win": "Context window · 200k token"
    },
    "steps": [
      {
        "title": "Mọi thứ model thấy đều nằm trong một cửa sổ",
        "text": [
          "Một công ty luật dán bản hợp đồng nhà cung cấp 300 trang vào prompt và hỏi: \"Thời hạn báo trước nào chấm dứt hợp đồng này?\" Khoảng 150,000 token.",
          "<b>Context window</b> của model là 200,000 token: lượng văn bản tối đa nó có thể xem xét cùng lúc, tính cả prompt, lịch sử chat và câu trả lời của chính nó. Vừa đủ, nên công ty luật cho rằng model đã \"đọc\" hết."
        ],
        "takeaway": "Context window là toàn bộ bộ nhớ làm việc của model cho một request.",
        "metrics": [
          {
            "label": "Hợp đồng",
            "value": "150k token"
          },
          {
            "label": "Cửa sổ",
            "value": "200k token"
          }
        ]
      },
      {
        "title": "Token trở thành embedding",
        "text": [
          "Mỗi token được biến thành một <b>embedding</b>: một dãy số dài đặt nó vào một không gian ý nghĩa. \"Terminate\", \"cancel\" và \"end\" nằm gần nhau; \"invoice\" nằm rất xa.",
          "Độ gần thường được đo bằng cosine similarity, đúng thủ thuật mà vector search dùng trong RAG."
        ],
        "takeaway": "Embedding biến từ thành vị trí; nghĩa giống nhau, vị trí gần nhau.",
        "flows": [
          "token",
          "token",
          "token"
        ]
      },
      {
        "title": "Attention nối các token xuyên suốt tài liệu",
        "text": [
          "Ở mỗi lớp, <b>self-attention</b> cho phép mỗi token cân nhắc mọi token khác. Trong câu \"the Supplier may terminate if it gives notice\", attention nối \"it\" ngược về \"the Supplier\".",
          "Vấn đề: so sánh mọi token với mọi token khác tăng theo bình phương độ dài. 150,000 token nghĩa là khoảng 22 tỷ cặp mỗi lớp. Đó là lý do cửa sổ có giới hạn, và prompt dài thì chậm và tốn kém."
        ],
        "takeaway": "Prompt dài gấp đôi, khối lượng attention tăng khoảng gấp bốn.",
        "metrics": [
          {
            "label": "Cặp token / lớp",
            "value": "≈ 22 tỷ"
          },
          {
            "label": "Thời gian ra token đầu",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vector"
        ]
      },
      {
        "title": "Lạc mất ở phần giữa",
        "text": [
          "Model trả lời \"30 ngày\", lấy từ điều khoản báo trước chung ở trang 6. Đáp án thật, 90 ngày tại §14.2 trang 141, nằm trong prompt suốt từ đầu.",
          "Model chú ý đáng tin cậy nhất vào phần đầu và phần cuối của prompt dài; dữ kiện bị vùi ở giữa ít được dùng hơn. Nằm trong cửa sổ không có nghĩa là <em>được dùng</em>."
        ],
        "takeaway": "Context dài không có nghĩa là nhớ hoàn hảo. Phần giữa là điểm yếu nhất.",
        "subs": {
          "ans": "\"30 ngày\" ✗"
        },
        "flows": [
          "mạnh",
          "mạnh",
          "yếu",
          "30"
        ]
      },
      {
        "title": "Cửa sổ là ngân sách, không phải lời bảo đảm",
        "text": [
          "Tuần sau, công ty luật thêm bản phụ lục 80 trang và hỏi tiếp. Hợp đồng, phụ lục, lịch sử chat và chỗ cho câu trả lời giờ cần 230k token, vượt quá cửa sổ.",
          "Phải bỏ bớt thứ gì đó, và nếu ứng dụng của bạn cắt bớt một cách im lặng, nó có thể bỏ đúng trang quan trọng. Hãy đếm token trước khi gửi."
        ],
        "subs": {
          "end": "tr. 280–300 + phụ lục 80 trang + lịch sử chat"
        },
        "metrics": [
          {
            "label": "Cần",
            "value": "230k token"
          },
          {
            "label": "Cửa sổ",
            "value": "200k token"
          }
        ],
        "callout": "Vượt ngân sách 30k: sẽ có phần bị cắt"
      },
      {
        "title": "Gửi ít hơn, và đặt nó ở nơi model nhìn",
        "text": [
          "Cách sửa là retrieval, không phải cửa sổ lớn hơn: tìm 8 trang liên quan nhất (khoảng 6,000 token), đặt chúng gần đầu, và câu hỏi ở cuối.",
          "Giờ model trả lời \"90 ngày, §14.2\" trong chưa đầy 2 giây, với chi phí chỉ bằng một phần nhỏ. Hãy nói với khách hàng: cửa sổ lớn là trần, không phải chiến lược."
        ],
        "takeaway": "Context ngắn và liên quan thắng một cửa sổ nhồi đầy.",
        "subs": {
          "start": "đã truy xuất: §14.2 + 7 trang liên quan",
          "mid": "không gửi",
          "ans": "\"90 ngày, §14.2\" ✓",
          "end": "câu hỏi, đặt ở cuối"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "6k token"
          },
          {
            "label": "Độ trễ",
            "value": "1.8 s"
          },
          {
            "label": "Chi phí / câu hỏi",
            "value": "≈ ít hơn 25×"
          }
        ],
        "flows": [
          "8 trang",
          "Q",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một tài liệu 120k token vừa với cửa sổ 200k, nhưng model bỏ sót một dữ kiện quan trọng ở trang 60. Nguyên nhân khả dĩ là gì?",
        "options": [
          "Tài liệu quá ngắn",
          "Lạc mất ở phần giữa: dữ kiện giữa context được chú ý ít hơn",
          "Temperature bằng 0",
          "Model embedding khác với LLM"
        ],
        "why": "Model context dài dùng phần đầu và phần cuối prompt đáng tin hơn phần giữa. Hãy truy xuất và sắp xếp lại phần liên quan."
      },
      {
        "q": "Vì sao prompt dài hơn tốn nhiều thời gian hơn, chứ không chỉ tốn nhiều tiền hơn?",
        "options": [
          "Self-attention so sánh các token theo từng cặp, nên khối lượng việc tăng nhanh theo độ dài",
          "Model đọc prompt mỗi giây một từ",
          "Prompt dài luôn tạo ra câu trả lời dài",
          "Tokenizer chạy chậm"
        ],
        "why": "Mọi token đều chú ý đến mọi token khác, nên khối lượng xử lý prompt tăng xấp xỉ theo bình phương độ dài."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Vì sao LLM bị hallucination",
    "summary": "Một câu trả lời sai mà tự tin, giải thích từng token, và ba cách sửa mà FDE hay dùng.",
    "nodes": {
      "q": {
        "label": "Nhân viên",
        "sub": "\"Văn phòng Lisbon có bao nhiêu ngày phép?\"",
        "tag": "chatbot HR"
      },
      "llm": {
        "label": "LLM",
        "sub": "học từ web công khai"
      },
      "probs": {
        "label": "Xác suất token kế",
        "sub": "sau \"Nhân viên Lisbon có\""
      },
      "ans": {
        "label": "Câu trả lời",
        "sub": "đang chờ"
      },
      "src": {
        "label": "Chính sách HR",
        "sub": "Lisbon: 23 ngày + nghỉ sinh nhật",
        "tag": "đã truy xuất"
      },
      "guard": {
        "label": "Kiểm tra trả lời",
        "sub": "phải trích nguồn",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "câu hỏi",
      "l-p": "softmax",
      "p-a": "chọn",
      "s-l": "trong prompt",
      "a-g": "xác minh"
    },
    "steps": [
      {
        "title": "Một câu trả lời trôi chảy, tự tin, và sai",
        "text": [
          "Một công ty thử nghiệm chatbot HR. Một nhân viên hỏi văn phòng Lisbon có bao nhiêu ngày phép. Bot trả lời ngay lập tức: \"Nhân viên Lisbon có 25 ngày, theo luật Bồ Đào Nha.\"",
          "Chính sách thật là 23 ngày cộng một ngày nghỉ sinh nhật. Không có gì trong câu trả lời cho thấy sự nghi ngờ. Khách hàng hỏi bạn: \"Vì sao nó nói dối?\""
        ],
        "takeaway": "Hallucination: văn bản trôi chảy nhưng không đúng và không dựa trên nguồn nào.",
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Nó đang dự đoán, không phải tra cứu",
        "text": [
          "Model không có cơ sở dữ liệu dữ kiện và không biết gì về công ty này. Sau \"Nhân viên Lisbon có\", nó phải xuất ra <em>một</em> token nào đó, và token tiếp theo hợp lý nhất là một con số.",
          "Nó học từ hàng triệu trang web nhắc đến ngày phép: mức tối thiểu theo luật Bồ Đào Nha, phúc lợi của các công ty khác, bài blog. Đó là những gì định hình xác suất của nó."
        ],
        "takeaway": "LLM tạo ra phần tiếp theo có khả năng nhất, không phải phần đã được kiểm chứng.",
        "flows": [
          "logit"
        ]
      },
      {
        "title": "Xác suất phẳng, nhưng vẫn phải chọn",
        "text": [
          "Phân phối phẳng: không con số nào nổi bật. Sampler vẫn phải chọn, và lần này \"25\" thắng.",
          "Không có sẵn token \"tôi không biết\" nào bật lên khi xác suất phẳng. Log probability của token được chọn (khoảng 24%) có thể cho thấy sự nghi ngờ, nhưng người dùng chỉ thấy văn bản."
        ],
        "takeaway": "Token độ tin cậy thấp trông y hệt token độ tin cậy cao trong đầu ra.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "\"25…\""
        },
        "metrics": [
          {
            "label": "Xác suất token cao nhất",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Rồi nó lăn thành quả cầu tuyết",
        "text": [
          "Mỗi token mới được dự đoán từ văn bản phía trước, kể cả phỏng đoán của chính nó. Đã nói \"25 ngày\", phần tiếp theo trôi chảy nhất là một lời biện minh: \"theo luật Bồ Đào Nha\".",
          "Model không thể quay lại sửa. Một token lung lay biến thành cả đoạn văn tự tin với một lý do bịa đặt."
        ],
        "takeaway": "Phỏng đoán ban đầu trở thành \"dữ kiện\" mà phần còn lại của câu trả lời dựa vào.",
        "subs": {
          "ans": "\"25 ngày, theo luật BĐN\" ✗"
        },
        "flows": [
          "\"theo\"",
          "\"luật\""
        ]
      },
      {
        "title": "Cách 1: đưa cho nó nguồn",
        "text": [
          "Với RAG, văn bản chính sách HR được đặt vào prompt trước câu hỏi. Giờ phần tiếp theo \"23\" không phải phỏng đoán; nó được chép từ context.",
          "Xác suất dồn hết về một đáp án: \"23\" ở mức 96%. Grounding là đòn bẩy lớn nhất để chống hallucination."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "\"23 ngày + sinh nhật\" ✓"
        },
        "metrics": [
          {
            "label": "Xác suất token cao nhất",
            "value": "96%"
          }
        ],
        "flows": [
          "chính sách",
          null,
          "23"
        ]
      },
      {
        "title": "Cách 2 và 3: cho phép từ chối, và kiểm tra",
        "text": [
          "Yêu cầu model chỉ trả lời từ các nguồn được cung cấp và nói \"Tôi không chắc, hãy hỏi HR\" trong trường hợp khác. Giữ temperature thấp. Sau đó xác minh: bắt buộc trích dẫn và gắn cờ những câu trả lời có token then chốt với log probability thấp.",
          "Hãy đo lường. Trên 200 câu hỏi HR thật, tỷ lệ hallucination giảm từ 14% xuống 2%. Con số đó, chứ không phải lời hứa, là thứ bạn đưa cho khách hàng xem."
        ],
        "takeaway": "Grounding, cho phép nói \"tôi không biết\", xác minh, và đo tỷ lệ.",
        "metrics": [
          {
            "label": "Trước",
            "value": "14% sai"
          },
          {
            "label": "Sau",
            "value": "2% sai"
          },
          {
            "label": "Tập test",
            "value": "200 câu hỏi"
          }
        ],
        "flows": [
          "có nguồn?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Khách hàng nói: \"Cứ ghi trong prompt là đừng hallucinate.\" Câu trả lời tốt nhất là gì?",
        "options": [
          "Như vậy là giải quyết triệt để",
          "Nó giúp một chút; cách sửa thật là grounding vào nguồn cộng với kiểm tra và eval",
          "Dùng temperature cao hơn để nó khám phá nhiều hơn",
          "Fine-tune nó trên từ \"sự thật\""
        ],
        "why": "Hallucination đến từ việc dự đoán token tiếp theo khi không có dữ kiện. Chỉ dẫn giúp được phần nào; cung cấp nguồn và xác minh đầu ra mới là phần việc chính."
      },
      {
        "q": "Tín hiệu nào giúp phát hiện một con số có khả năng bị hallucinate?",
        "options": [
          "Câu trả lời dài",
          "Log probability thấp ở token con số",
          "Câu trả lời dùng ngôn ngữ trang trọng",
          "Thiết lập temperature cao trong log tuần trước"
        ],
        "why": "Logprob thấp nghĩa là model đang chọn giữa nhiều lựa chọn tương tự nhau, dấu hiệu kinh điển của một phỏng đoán."
      }
    ]
  }
});
