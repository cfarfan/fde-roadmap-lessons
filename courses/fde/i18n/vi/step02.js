// Tiếng Việt: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "LLM đến từ đâu",
    "summary": "Từ một đống văn bản trên web đến trợ lý chat: pretraining, tuning, transformer bên trong, và vì sao nó không biết dữ liệu của khách hàng bạn.",
    "nodes": {
      "corpus": {
        "label": "Văn bản web",
        "sub": "sách, trang web, code"
      },
      "pre": {
        "label": "Pretraining",
        "sub": "đoán token tiếp theo"
      },
      "base": {
        "label": "Base model",
        "sub": "viết tiếp mọi văn bản"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "ví dụ + đánh giá người"
      },
      "pax": {
        "label": "Hành khách",
        "sub": "\"Chuyến đi Denver ổn chứ?\""
      },
      "chat": {
        "label": "Bot hỗ trợ",
        "sub": "một LLM viết câu trả lời",
        "tag": "trợ lý chat"
      },
      "priv": {
        "label": "Dữ liệu hãng bay",
        "sub": "đặt chỗ, quy định phí",
        "tag": "riêng tư"
      },
      "tok": {
        "label": "Token",
        "sub": "Your flight to Denver"
      },
      "emb": {
        "label": "Embedding",
        "sub": "token → số"
      },
      "net": {
        "label": "Mạng",
        "sub": "attention + feed-forward ×~100"
      },
      "odds": {
        "label": "Xác suất token kế",
        "sub": "\"has\" 71% · \"is\" 12% · …"
      }
    },
    "edges": {
      "t-c": "chat model",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "Bên trong model"
    },
    "steps": [
      {
        "title": "Nó viết, chứ không chỉ gắn nhãn",
        "text": [
          "Một hãng hàng không muốn có bot hỗ trợ. Hệ thống cũ của họ là một classifier: đọc tin nhắn và trả ra nhãn \"DELAY\". <b>Generative AI</b> thì tạo ra thứ mới: cả một câu trả lời, từng chữ một.",
          "Khách hàng hỏi bạn khả năng đó đến từ đâu, và model thật sự biết những gì. Hãy cùng xây một cái."
        ],
        "takeaway": "Model generative tạo văn bản mới, không chỉ chọn một nhóm.",
        "metrics": [
          {
            "label": "Classifier",
            "value": "ra \"DELAY\""
          },
          {
            "label": "Generative",
            "value": "viết câu trả lời"
          }
        ],
        "flows": [
          "câu hỏi",
          "trả lời"
        ],
        "callout": "\"Chuyến bay đi Denver bị trễ 2 giờ. Bạn muốn đổi chuyến muộn hơn không?\""
      },
      {
        "title": "Pretraining: đoán token tiếp theo, hàng nghìn tỷ lần",
        "text": [
          "Bắt đầu với một đống văn bản công khai khổng lồ. <b>Pretraining</b> giấu token tiếp theo và bắt model đoán: \"Your flight to Denver has been ___\". Mỗi lần đoán sai lại chỉnh nhẹ hàng tỷ con số (trọng số).",
          "Sai số, gọi là loss, giảm từ 10.8 xuống 1.9. Cần khoảng 16,000 GPU chạy trong 8 tuần."
        ],
        "subs": {
          "corpus": "15T token",
          "pre": "loss 10.8 → 1.9"
        },
        "metrics": [
          {
            "label": "Văn bản",
            "value": "15T token"
          },
          {
            "label": "Tính toán",
            "value": "16k GPU · 8 tuần"
          },
          {
            "label": "Loss",
            "value": "10.8 → 1.9"
          }
        ],
        "flows": [
          "tiếp?"
        ]
      },
      {
        "title": "Kết quả: một base model biết viết tiếp",
        "text": [
          "Thứ nhận được là một <b>base model</b>. Nó đã thấm ngữ pháp và kiến thức chung: sân bay Denver là DEN, chuyến trễ thì được đổi vé.",
          "Nhưng nó chỉ biết viết tiếp văn bản. Hỏi \"Chuyến bay của tôi có trễ không?\" và nó có thể viết thêm ba câu hỏi nữa, như đang hoàn thành một trang FAQ. Có kiến thức, nhưng chưa phải trợ lý hữu ích."
        ],
        "flows": [
          "trọng số"
        ],
        "callout": "H: Chuyến của tôi có trễ không? H: Mang chó theo được không? H: …"
      },
      {
        "title": "Tuning biến nó thành trợ lý",
        "text": [
          "<b>Instruction tuning</b> train base model trên khoảng 100,000 đoạn chat mẫu: một yêu cầu, rồi một câu trả lời tốt. Sau đó con người chấm từng cặp câu trả lời và model học cách ưu tiên câu tốt hơn (RLHF).",
          "Việc này rẻ hơn pretraining rất nhiều: vài ngày, không phải vài tháng. Nó thay đổi cách model cư xử, không thay đổi những gì nó biết."
        ],
        "takeaway": "Pretraining cho kiến thức; tuning cho cách cư xử.",
        "metrics": [
          {
            "label": "Ví dụ tuning",
            "value": "≈ 100k chat"
          },
          {
            "label": "Thời gian",
            "value": "vài ngày"
          }
        ],
        "flows": [
          "base",
          "trợ lý"
        ]
      },
      {
        "title": "Trước 2017: đọc từng chữ một",
        "text": [
          "Các language model cũ là <b>RNN</b> (và LSTM). Chúng đọc câu từng chữ một, nén mọi thứ đã đọc vào một bộ nhớ nhỏ trước khi đọc chữ tiếp theo.",
          "Cách đó chậm, vì bước 4 phải chờ bước 3, và những chữ đầu mờ dần khi tới cuối một đoạn dài."
        ],
        "subs": {
          "net": "RNN: chữ này, rồi chữ kế"
        },
        "metrics": [
          {
            "label": "Bước để đọc 4 chữ",
            "value": "4, theo thứ tự"
          }
        ],
        "flows": [
          "Your",
          "flight",
          "to",
          "Denver"
        ]
      },
      {
        "title": "Transformer đọc tất cả cùng lúc",
        "text": [
          "Một <b>transformer</b> nhận tất cả token cùng nhau. Mỗi token thành một embedding, rồi đi qua một chồng block: attention cho mỗi token nhìn vào mọi token khác, một layer feed-forward tinh chỉnh từng token. Đầu ra là xác suất cho token tiếp theo.",
          "Các model kiểu GPT chỉ giữ chồng dự-đoán-token-tiếp-theo này và làm nó thật lớn: 12 block năm 2018, khoảng 100 ở các model lớn ngày nay."
        ],
        "takeaway": "Đọc song song là điều làm cho việc train trên hàng nghìn tỷ token trở nên khả thi.",
        "subs": {
          "net": "attention + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "Bước để đọc 4 chữ",
            "value": "1, cùng lúc"
          },
          {
            "label": "Block",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 cùng lúc",
          "song song",
          "has"
        ]
      },
      {
        "title": "Đóng băng ở mốc cutoff, mù với dữ liệu của bạn",
        "text": [
          "Hành khách hỏi về phí đổi chuyến bay. Model chỉ học văn bản công khai đến <b>training cutoff</b> của nó, từ vài tháng trước. Dữ liệu đặt chỗ và quy định phí của hãng chưa bao giờ có trong đó, nên nó đoán \"$75\".",
          "Train lại cho việc đó tốn vài tuần. Thay vào đó, ứng dụng của bạn đưa dữ liệu của hãng vào prompt lúc có câu hỏi."
        ],
        "takeaway": "LLM biết thế giới công khai đến một ngày nhất định; dữ kiện riêng tư và mới nhất phải đưa vào prompt.",
        "subs": {
          "pax": "\"Phí đổi chuyến là bao nhiêu?\"",
          "chat": "biết web đến mốc cutoff",
          "corpus": "công khai, đến cutoff"
        },
        "metrics": [
          {
            "label": "Training cutoff",
            "value": "9 tháng trước"
          },
          {
            "label": "Trang của hãng khi train",
            "value": "0"
          }
        ],
        "flows": [
          "phí?",
          "quy định phí",
          "miễn phí 24 h"
        ],
        "callout": "Không có dữ liệu: \"$75\" (đoán). Có dữ liệu: \"Miễn phí trong 24 h.\""
      }
    ],
    "quiz": [
      {
        "q": "Chatbot mới của một bệnh viện trả lời tốt các câu hỏi y khoa chung nhưng nói sai giờ thăm bệnh của chính bệnh viện. Vì sao?",
        "options": [
          "Temperature của nó quá thấp",
          "Giờ thăm bệnh chưa bao giờ có trong dữ liệu train, nên nó đoán",
          "Nó cần thêm instruction tuning để trả lời lịch sự",
          "Transformer quên mất phần giữa văn bản"
        ],
        "why": "Pretraining chỉ gồm văn bản công khai đến một mốc cutoff. Dữ kiện riêng của khách hàng phải được cung cấp lúc hỏi, ví dụ bằng retrieval."
      },
      {
        "q": "Bạn gửi \"List three causes of flight delays\" cho một base model (chưa tuning) và nhận lại \"List four causes of train delays. List…\". Điều gì giải thích chuyện này?",
        "options": [
          "Prompt quá ngắn để tokenize",
          "Model bị hỏng và phải train lại",
          "Base model chỉ viết tiếp văn bản; instruction tuning mới làm nó làm theo yêu cầu"
        ],
        "why": "Pretraining chỉ dạy \"viết tiếp văn bản\". Khả năng làm theo chỉ dẫn đến từ tuning trên các đoạn hội thoại mẫu và đánh giá của con người."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Văn bản trở thành token thế nào: Byte Pair Encoding",
    "summary": "Xem một tokenizer học chữ \"delayed\" qua từng lần gộp, rồi hiểu vì sao tên riêng, code và ngôn ngữ khác tốn nhiều token hơn.",
    "nodes": {
      "corpus": {
        "label": "Văn bản train",
        "sub": "hàng tỷ chữ, đọc dạng byte thô"
      },
      "counter": {
        "label": "Bộ đếm cặp",
        "sub": "đang chờ văn bản"
      },
      "merge": {
        "label": "Bước gộp",
        "sub": "chưa gộp lần nào"
      },
      "vocab": {
        "label": "Bộ từ vựng",
        "sub": "256 token, mỗi byte một"
      },
      "word": {
        "label": "\"delayed\"",
        "sub": "d · e · l · a · y · e · d = 7 token",
        "tag": "một từ"
      },
      "msg": {
        "label": "Văn bản đầu vào",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "ví dụ"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "chạy lại 100k lần gộp"
      },
      "bill": {
        "label": "Số token",
        "sub": "10 token"
      }
    },
    "edges": {
      "c-w": "một từ",
      "c-k": "đếm",
      "k-m": "cặp top",
      "m-v": "token mới",
      "m-w": "áp dụng",
      "m-c": "viết lại",
      "m-t": "văn bản",
      "t-b": "token ID"
    },
    "steps": [
      {
        "title": "Bắt đầu với 256 mảnh nhỏ",
        "text": [
          "Bot hỗ trợ của hãng bay sẽ viết \"delayed\" hàng nghìn lần mỗi ngày. Trước khi train bất kỳ model nào, ai đó phải xây tokenizer của nó từ một đống văn bản khổng lồ.",
          "Nó bắt đầu từ <b>byte</b>: 256 giá trị có thể ghép thành mọi ký tự trong mọi ngôn ngữ. Lúc này \"delayed\" là 7 token, mỗi chữ cái một token."
        ],
        "metrics": [
          {
            "label": "Bộ từ vựng",
            "value": "256"
          },
          {
            "label": "\"delayed\"",
            "value": "7 token"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Đếm mọi cặp đứng cạnh nhau",
        "text": [
          "Thuật toán này tên là <b>Byte Pair Encoding</b> (BPE). Nó quét toàn bộ văn bản và đếm mọi cặp token đứng cạnh nhau.",
          "\"t\" theo sau là \"h\" xuất hiện 52 triệu lần, \"e\" + \"d\" 31 triệu, \"a\" + \"y\" 9 triệu. Những cặp hay gặp đáng có một token riêng."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "Cặp top",
            "value": "t + h"
          },
          {
            "label": "Gặp",
            "value": "52M lần"
          }
        ],
        "flows": [
          "cặp"
        ]
      },
      {
        "title": "Gộp cặp thắng thành token mới",
        "text": [
          "Cặp đứng đầu trở thành một token mới: <b>merge</b> #1 là \"t\" + \"h\" → \"th\", token số 256. Vài lần gộp sau, \"e\" + \"d\" → \"ed\" cũng thắng.",
          "Mỗi lần gộp được ghi lại thành một quy tắc và thêm vào bộ từ vựng. Áp dụng chúng cho \"delayed\" và nó co lại từ 7 token còn 6."
        ],
        "takeaway": "Một token chỉ là một cặp token nhỏ hơn đã được gộp lại.",
        "subs": {
          "merge": "quy tắc #12: e + d → ed",
          "vocab": "268 token",
          "word": "d · e · l · a · y · ed = 6 token"
        },
        "metrics": [
          {
            "label": "Bộ từ vựng",
            "value": "268"
          },
          {
            "label": "\"delayed\"",
            "value": "6 token"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Lặp lại đến khi bộ từ vựng đầy",
        "text": [
          "Viết lại văn bản với token mới, đếm cặp lần nữa, gộp lần nữa. \"a\" + \"y\" → \"ay\", rồi \"del\", rồi \"ayed\", và cuối cùng \"delayed\" thành một token.",
          "Vòng lặp dừng ở một <b>kích thước bộ từ vựng</b> định trước, ở đây là 100,000; các model hiện nay dùng khoảng 100,000 đến 250,000. Từ phổ biến được giữ nguyên; từ hiếm vẫn bị cắt thành mảnh."
        ],
        "takeaway": "BPE = đếm cặp, gộp cặp đứng đầu, lặp lại đến khi bộ từ vựng đầy.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "quy tắc #4,812: del + ayed → delayed",
          "vocab": "100,000 token: đầy",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Lần gộp",
            "value": "99,744"
          },
          {
            "label": "Bộ từ vựng",
            "value": "100k"
          },
          {
            "label": "\"delayed\"",
            "value": "1 token"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "delayed",
          null
        ]
      },
      {
        "title": "Tiếng Anh thông dụng rẻ, mã code thì không",
        "text": [
          "Giờ câu trả lời thật của bot đi qua tokenizer đã hoàn chỉnh. 47 ký tự thành 10 token, khoảng 4.7 ký tự mỗi token. Với tiếng Anh, <b>≈ 4 ký tự mỗi token</b> là quy tắc nhanh để ước tính chi phí.",
          "Chuỗi hiếm thì tệ hơn: mã đặt chỗ K7Q2LM, họ của hành khách hay một dòng JSON bị cắt thành nhiều mảnh nhỏ."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Tiếng Anh",
            "value": "10 token"
          },
          {
            "label": "Tỷ lệ",
            "value": "4.7 ký tự / token"
          }
        ],
        "flows": [
          "47 ký tự",
          "10 ID"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 token cho 6 ký tự)"
      },
      {
        "title": "\"Sao hóa đơn tiếng Hy Lạp lại cao hơn?\"",
        "text": [
          "Hãng bay ra mắt bot ở Athens. Cùng tin nhắn đó bằng tiếng Hy Lạp ra khoảng 25 token, vì văn bản train có ít tiếng Hy Lạp hơn nhiều, nên học được ít lần gộp tiếng Hy Lạp hơn.",
          "Số token mỗi từ gọi là <b>fertility</b>. Fertility cao hơn nghĩa là chi phí cao hơn, trả lời chậm hơn và context window đầy nhanh hơn, cho cùng một cuộc hội thoại."
        ],
        "takeaway": "Lập ngân sách theo ngôn ngữ: đo token trên văn bản thật của khách, không phải mẫu tiếng Anh.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "nhiều mảnh 1–2 chữ cái",
          "bill": "≈ 25 token (Anh: 10)"
        },
        "labels": {
          "m-t": "tiếng Hy Lạp"
        },
        "metrics": [
          {
            "label": "Tiếng Anh",
            "value": "10 token"
          },
          {
            "label": "Tiếng Hy Lạp",
            "value": "≈ 25 token"
          },
          {
            "label": "Chi phí & độ trễ",
            "value": "≈ 2.5×"
          }
        ],
        "flows": [
          "Hy Lạp",
          "25 ID"
        ]
      },
      {
        "title": "Vì sao model đếm chữ cái kém",
        "text": [
          "Hỏi \"How many r's in strawberry?\" và model có thể trả lời 2. Nó chưa bao giờ thấy chữ cái: nó thấy 3 <b>token ID</b>, \"str\", \"aw\", \"berry\", mỗi cái chỉ là một con số.",
          "Đánh vần, đếm ký tự và đảo ngược chuỗi đều đi ngược với tokenizer. Hãy làm chúng bằng code, hoặc cho model một công cụ."
        ],
        "takeaway": "Model đọc các khối đã gộp, không đọc chữ cái. Chi phí, tốc độ và các điểm lạ đều bắt nguồn từ đó.",
        "subs": {
          "msg": "\"How many r's in strawberry?\"",
          "tok": "str · aw · berry",
          "bill": "3 ID, không có chữ cái"
        },
        "labels": {
          "m-t": "văn bản"
        },
        "metrics": [
          {
            "label": "Chữ cái",
            "value": "10"
          },
          {
            "label": "Model thấy",
            "value": "3 token"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Model: \"2 chữ r\" ✗ (đúng là 3)"
      }
    ],
    "quiz": [
      {
        "q": "Chatbot của một ngân hàng phục vụ khách nói tiếng Anh và tiếng Thái. Các cuộc hội thoại dài gần bằng nhau tính theo số từ, nhưng mỗi cuộc tiếng Thái tốn gần gấp đôi. Vì sao?",
        "options": [
          "Khách Thái gửi nhiều tin nhắn hơn",
          "Tokenizer học được ít lần gộp tiếng Thái hơn, nên cùng văn bản thành nhiều token hơn",
          "Nhà cung cấp chuyển tiếng Thái sang model lớn hơn",
          "Câu trả lời tiếng Thái dùng temperature cao hơn"
        ],
        "why": "Các lần gộp BPE đi theo văn bản train. Ngôn ngữ hiếm trong đó bị cắt thành nhiều token hơn mỗi từ, và bạn trả tiền theo token."
      },
      {
        "q": "Một trợ lý kho hàng phải kiểm tra mã sản phẩm như \"XQ-7781-BZ\" có đúng 10 ký tự không. Nó thường sai. Bạn làm gì?",
        "options": [
          "Tăng temperature",
          "Bảo nó đếm cẩn thận hơn",
          "Dùng model có context window lớn hơn",
          "Kiểm tra độ dài bằng code và đưa kết quả cho model"
        ],
        "why": "Model thấy token, không thấy ký tự, nên đếm chữ cái không đáng tin. Kiểm tra chuỗi chính xác thuộc về code hoặc một công cụ."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embedding và cosine similarity",
    "summary": "Một hãng bay ghép \"máy bay tôi tới muộn\" với \"chuyến bị hoãn\" dù không chung chữ nào: văn bản thành vector, và góc giữa chúng chấm điểm ý nghĩa.",
    "nodes": {
      "m1": {
        "label": "Ticket A",
        "sub": "\"Chuyến bị hoãn?\"",
        "tag": "ticket đã xử lý"
      },
      "m2": {
        "label": "Ticket B",
        "sub": "\"Máy bay tôi tới muộn\"",
        "tag": "ticket đã xử lý"
      },
      "m3": {
        "label": "Ticket C",
        "sub": "\"Hoàn phí hành lý\"",
        "tag": "ticket đã xử lý"
      },
      "q": {
        "label": "Tin nhắn mới",
        "sub": "\"Vẫn ở cổng 12, chưa cất cánh\"",
        "tag": "khách hàng"
      },
      "emb": {
        "label": "Embedding model",
        "sub": "văn bản → 1,024 số"
      },
      "v1": {
        "label": "Vector A",
        "sub": "[0.12, −0.48, 0.91, …]",
        "tag": "vector"
      },
      "v2": {
        "label": "Vector B",
        "sub": "[0.10, −0.51, 0.87, …]",
        "tag": "vector"
      },
      "v3": {
        "label": "Vector C",
        "sub": "[−0.66, 0.30, 0.05, …]",
        "tag": "vector"
      },
      "vq": {
        "label": "Query vector",
        "sub": "cùng model, cùng không gian",
        "tag": "query"
      },
      "origin": {
        "label": "Gốc tọa độ",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Quy tắc tìm",
        "sub": "top-k 2 · điểm tối thiểu 0.75"
      }
    },
    "edges": {
      "v1-v2": "cos 0.91",
      "e-vq": "embed",
      "vq-v1": "0.84",
      "vq-v2": "0.87",
      "vq-v3": "0.12"
    },
    "groups": {
      "space": "Không gian ý nghĩa · 1,024 chiều, vẽ 2"
    },
    "steps": [
      {
        "title": "Cùng vấn đề, không chung chữ nào",
        "text": [
          "Một hãng bay muốn ghép mỗi tin nhắn hỗ trợ mới với một trong 40,000 ticket đã xử lý. Ticket A viết \"Chuyến bị hoãn?\", ticket B viết \"Máy bay tôi tới muộn\".",
          "Cùng một vấn đề, nhưng hai câu không chung chữ nào, nên <b>keyword search</b> chẳng thấy liên hệ gì. Để so sánh ý nghĩa, máy tính cần ý nghĩa dưới dạng số."
        ],
        "metrics": [
          {
            "label": "Ticket đã xử lý",
            "value": "40,000"
          },
          {
            "label": "Chữ chung, A và B",
            "value": "0"
          }
        ],
        "flows": [
          "văn bản",
          "văn bản"
        ]
      },
      {
        "title": "Văn bản vào, 1,024 số ra",
        "text": [
          "Một <b>embedding model</b> đọc cả tin nhắn và trả về một dãy số có độ dài cố định: một vector, còn gọi là embedding. Năm chữ hay năm đoạn văn, nó luôn là 1,024 số.",
          "Không con số riêng lẻ nào nghĩa là \"hoãn\". Gộp lại, chúng như tọa độ đặt tin nhắn vào một vị trí trong không gian ý nghĩa."
        ],
        "takeaway": "Embedding là tin nhắn được biến thành một điểm trong không gian.",
        "metrics": [
          {
            "label": "Số mỗi văn bản",
            "value": "1,024"
          }
        ],
        "flows": [
          "văn bản",
          "1,024 số"
        ]
      },
      {
        "title": "Ý nghĩa giống nhau nằm gần nhau",
        "text": [
          "Embed hai ticket còn lại. \"Máy bay tôi tới muộn\" nằm ngay cạnh \"Chuyến bị hoãn?\"; \"Hoàn phí hành lý\" nằm xa hẳn. Ta vẽ 2 trong 1,024 chiều.",
          "Model đã học các vị trí này từ hàng tỷ câu, nên độ gần <b>semantic</b> (gần về ý nghĩa) hiện ra mà không cần chung chữ nào."
        ],
        "takeaway": "Ý nghĩa giống nhau, điểm nằm gần nhau. Không cần chung chữ.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Cosine similarity: đo góc",
        "text": [
          "Hãy hình dung mỗi vector là một mũi tên từ gốc tọa độ. <b>Cosine similarity</b> là cosin của góc giữa hai mũi tên: 1 là cùng hướng, 0 là không liên quan, −1 là ngược hướng.",
          "A và B được 0.91, một câu diễn đạt lại. A và C được 0.18, một chủ đề khác. Các cặp văn bản thật phần lớn nằm giữa 0 và 1."
        ],
        "takeaway": "Cosine similarity chấm ý nghĩa từ −1 đến 1; càng cao càng gần.",
        "subs": {
          "v3": "so với A: cos 0.18"
        },
        "metrics": [
          {
            "label": "A và B",
            "value": "0.91"
          },
          {
            "label": "A và C",
            "value": "0.18"
          },
          {
            "label": "Khoảng",
            "value": "−1 đến 1"
          }
        ],
        "flows": [
          "A",
          "B",
          "C",
          null
        ]
      },
      {
        "title": "Vì sao đo góc, không đo độ dài",
        "text": [
          "Ticket B được thay bằng một tràng phàn nàn 80 chữ về cùng lần hoãn đó. Mũi tên của nó có thể dài hơn, vì độ dài thay đổi theo cách viết và độ dài văn bản, không theo chủ đề. Khoảng cách đường thẳng giờ sẽ coi nó ở xa A.",
          "Góc bỏ qua độ dài, nên cosine vẫn là 0.90. Nhiều API trả về vector đã <b>normalize</b> (độ dài 1), khi đó cosine chỉ là một phép dot product."
        ],
        "takeaway": "Hướng mang ý nghĩa; cosine chỉ so sánh hướng.",
        "subs": {
          "m2": "\"Máy bay LẠI muộn, 3 tiếng ở cổng…\"",
          "v2": "mũi tên dài hơn, cùng hướng"
        },
        "labels": {
          "v1-v2": "cos 0.90"
        },
        "metrics": [
          {
            "label": "Khoảng cách thẳng",
            "value": "trông xa"
          },
          {
            "label": "Cosine",
            "value": "0.90"
          }
        ],
        "flows": [
          "80 chữ",
          "mũi tên dài hơn",
          null
        ]
      },
      {
        "title": "Tin nhắn mới tìm láng giềng gần nhất",
        "text": [
          "Một khách hàng viết: \"Vẫn ở cổng 12, chưa cất cánh\". Embed nó bằng cùng model, chấm điểm với mọi vector đã lưu, sắp xếp, giữ những cái tốt nhất.",
          "Ticket B (0.87) và A (0.84) thắng, dù tin nhắn không hề nói \"muộn\" hay \"hoãn\". Những <b>láng giềng gần nhất</b> này là thứ semantic search, và RAG, đưa cho LLM."
        ],
        "takeaway": "Semantic search = embed câu hỏi, xếp hạng các vector đã lưu theo cosine.",
        "subs": {
          "m2": "\"Máy bay tôi tới muộn\"",
          "v2": "[0.10, −0.51, 0.87, …]",
          "v3": "[−0.66, 0.30, 0.05, …]"
        },
        "metrics": [
          {
            "label": "#1",
            "value": "B · 0.87"
          },
          {
            "label": "#2",
            "value": "A · 0.84"
          },
          {
            "label": "#3",
            "value": "C · 0.12"
          }
        ],
        "flows": [
          "văn bản",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Bạn chọn top-k và một ngưỡng",
        "text": [
          "Tìm kiếm luôn trả về <em>một thứ gì đó</em>. Hỏi \"Mang chó theo được không?\" và kết quả tốt nhất là A với 0.31. Vì vậy bạn đặt <b>top-k</b> (giữ 2 kết quả tốt nhất) và một điểm tối thiểu (0.75).",
          "Dưới ngưỡng, bot nói \"không tìm thấy kết quả phù hợp\" và chuyển cho người thật. Hãy thử ngưỡng trên tin nhắn thật: mỗi model chấm theo thang riêng."
        ],
        "takeaway": "So khớp ý nghĩa, không phải chữ: embed, xếp theo góc, giữ top k trên một ngưỡng đã kiểm thử.",
        "subs": {
          "q": "\"Mang chó lên máy bay được không?\"",
          "rule": "top-k 2 · tối thiểu 0.75 → dưới đó, chuyển người thật",
          "vq": "xa mọi ticket"
        },
        "labels": {
          "vq-v1": "0.31",
          "vq-v2": "0.29",
          "vq-v3": "0.24"
        },
        "metrics": [
          {
            "label": "Điểm cao nhất",
            "value": "0.31"
          },
          {
            "label": "Ngưỡng",
            "value": "0.75"
          },
          {
            "label": "Kết quả",
            "value": "chuyển người"
          }
        ],
        "flows": [
          "chó?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một nhà bán lẻ so sánh đánh giá sản phẩm. Hai đánh giá nói cùng một điều, một cái 12 chữ, một cái 300 chữ. Điểm nào nên coi chúng là giống nhau?",
        "options": [
          "Khoảng cách đường thẳng giữa các vector thô",
          "Cosine similarity của các embedding",
          "Số chữ chung giữa chúng",
          "Chênh lệch số chữ"
        ],
        "why": "Cosine chỉ so sánh hướng, nên văn bản dài và ngắn về cùng một chuyện vẫn được điểm cao. Khoảng cách thô còn bị ảnh hưởng bởi độ dài vector."
      },
      {
        "q": "Trang tìm kiếm trợ giúp của một công ty bảo hiểm luôn hiện 3 bài viết. Với \"Thời tiết ở Paris thế nào?\" nó hiện 3 bài về hợp đồng với điểm 0.22–0.28. Bạn thay đổi gì?",
        "options": [
          "Tăng top-k lên 10 để có bài đúng",
          "Chuyển sang keyword search",
          "Thêm điểm tối thiểu, đã kiểm thử trên câu hỏi thật, và hiện \"không có kết quả\" khi dưới ngưỡng",
          "Dùng embedding model lớn hơn với 4,096 số"
        ],
        "why": "Tìm láng giềng gần nhất luôn trả về những mục gần nhất, kể cả khi chẳng mục nào gần. Một ngưỡng đã kiểm thử biến điểm thấp thành câu \"không có kết quả\" trung thực."
      }
    ]
  },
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
          "Một lượt đi qua mạng tạo ra một điểm thô (logit) cho mọi token trong bộ từ vựng, từ 100,000 đến 250,000 token ở các model hiện nay. Softmax biến các điểm đó thành xác suất có tổng bằng 100%.",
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
          "Token được chọn được nối vào văn bản. Chỉ token <em>mới</em> đó đi qua model; phần tính toán cho các token trước được cache và dùng lại. Vòng lặp này chính là ý nghĩa của \"autoregressive\".",
          "Mỗi token đầu ra cần một forward pass: ở tốc độ 50 token mỗi giây, câu trả lời 150 token mất 3 s. <b>Streaming</b> hiển thị từng token ngay khi được tạo, nên chữ xuất hiện sau 0.4 s."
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
          "+1 token",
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
  "greedy-vs-beam-search": {
    "title": "Greedy decoding và beam search",
    "summary": "Bot hãng bay chọn các chữ tiếp theo theo hai cách: greedy chốt ngay token cao nhất, beam search giữ vài câu trả lời song song và tìm ra câu có xác suất cao hơn.",
    "nodes": {
      "prompt": {
        "label": "Câu trả lời hiện tại",
        "sub": "\"…to Denver has been delayed\"",
        "tag": "bot hãng bay"
      },
      "by": {
        "label": "\"by\"",
        "sub": "40%",
        "tag": "token 1"
      },
      "due": {
        "label": "\"due\"",
        "sub": "35%",
        "tag": "token 1"
      },
      "until": {
        "label": "\"until\"",
        "sub": "25%",
        "tag": "token 1"
      },
      "approx": {
        "label": "\"approximately\"",
        "sub": "30%",
        "tag": "token 2"
      },
      "n45": {
        "label": "\"45\"",
        "sub": "25%",
        "tag": "token 2"
      },
      "to": {
        "label": "\"to\"",
        "sub": "95%",
        "tag": "token 2"
      },
      "gout": {
        "label": "Kết quả greedy",
        "sub": "\"by approximately\"",
        "tag": "greedy"
      },
      "bout": {
        "label": "Kết quả beam",
        "sub": "\"due to\"",
        "tag": "beam"
      },
      "rule": {
        "label": "Decoder nào?",
        "sub": "temp 0: trích xuất, gắn nhãn · beam 3–5: dịch kiểu cũ · sampling: chat"
      }
    },
    "edges": {
      "p-by": "40%",
      "p-due": "35%",
      "p-until": "25%",
      "by-ap": "30%",
      "by-45": "25%",
      "due-to": "95%"
    },
    "steps": [
      {
        "title": "Greedy: luôn lấy token cao nhất",
        "text": [
          "Bot hãng bay đã viết \"Your flight to Denver has been delayed\". Xác suất token tiếp theo: \"by\" 40%, \"due\" 35%, \"until\" 25%.",
          "<b>Greedy decoding</b> luôn lấy token cao nhất, không tung xúc xắc. Cùng đầu vào, cùng đầu ra, và đó là điều temperature 0 làm."
        ],
        "takeaway": "Greedy = token có khả năng cao nhất, ở mọi bước.",
        "metrics": [
          {
            "label": "Greedy chọn",
            "value": "\"by\" · 40%"
          },
          {
            "label": "Ứng viên giữ lại",
            "value": "1"
          }
        ]
      },
      {
        "title": "Chữ đầu mạnh, cụm từ yếu",
        "text": [
          "Sau \"by\", model không chắc chắn: \"approximately\" đứng đầu chỉ với 30%. Greedy vẫn lấy nó.",
          "Xác suất của cả cụm là tích của từng bước: 40% × 30% = 12%. <b>Xác suất chuỗi</b> đó mới là thứ quan trọng, và greedy không bao giờ nhìn lại để kiểm tra."
        ],
        "subs": {
          "approx": "30% · cụm: 12%"
        },
        "metrics": [
          {
            "label": "Cụm greedy",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "approx…"
        ]
      },
      {
        "title": "Beam search: giữ 2 cái tốt nhất, không chỉ 1",
        "text": [
          "Beam search không chốt sớm. Nó giữ N câu trả lời dở dang tốt nhất; N là <b>beam width</b>. Với width 2, nó giữ \"by\" và \"due\" và cắt bỏ \"until\".",
          "Ở đây ta dùng 2 để cây vừa màn hình; hệ thống thật thường dùng 3 đến 5."
        ],
        "subs": {
          "until": "25% · bị cắt"
        },
        "metrics": [
          {
            "label": "Beam width",
            "value": "2"
          },
          {
            "label": "Giữ lại",
            "value": "\"by\", \"due\""
          }
        ],
        "flows": [
          "beam 1",
          "beam 2",
          "bị cắt"
        ]
      },
      {
        "title": "Mở rộng mọi beam, chấm điểm cả câu",
        "text": [
          "Mỗi câu được giữ lại được viết tiếp. Nhân nhiều xác suất nhỏ cho ra những số rất nhỏ, nên beam cộng <b>log-probability</b> thay vào đó: càng gần 0 càng có khả năng cao.",
          "\"due to\" được −1.05 − 0.05 = −1.10. \"by approximately\" −2.12, \"by 45\" −2.30. Cái yếu nhất trong ba bị cắt, quay về 2."
        ],
        "takeaway": "Beam so sánh cả câu dở dang, không chỉ từng token.",
        "subs": {
          "by": "log −0.92",
          "due": "log −1.05",
          "approx": "tổng −2.12 · 12%",
          "n45": "tổng −2.30 · bị cắt",
          "to": "tổng −1.10 · 33%"
        },
        "metrics": [
          {
            "label": "Tốt nhất",
            "value": "\"due to\" −1.10"
          },
          {
            "label": "Bị cắt",
            "value": "\"by 45\""
          }
        ],
        "flows": [
          "−2.12",
          "−2.30",
          "−1.10"
        ]
      },
      {
        "title": "Beam tìm ra câu có khả năng cao hơn",
        "text": [
          "Cùng model, cùng xác suất, hai đáp án. Greedy kết thúc ở \"delayed by approximately\" (12%). Beam kết thúc ở \"delayed due to\" (33%), câu mà chính model đánh giá có khả năng cao gần gấp 3.",
          "Greedy thua vì nó chốt ngay ở chữ đầu tiên và đi vào <b>ngõ cụt</b>."
        ],
        "takeaway": "Greedy có thể bỏ lỡ câu tốt nhất; beam nhìn trước vài nhánh.",
        "subs": {
          "gout": "\"by approximately\" · 12%",
          "bout": "\"due to\" · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2.12 · 12%"
          },
          {
            "label": "Beam (width 2)",
            "value": "−1.10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "Cái giá: gấp N lần tính toán",
        "text": [
          "Mỗi câu được giữ lại chạy qua model ở mỗi token, nên width 2 tốn khoảng <b>2× tính toán</b>, width 5 khoảng 5×. Và không câu nào stream được cho đến khi các beam cạnh tranh xong.",
          "Beam từng tỏa sáng trong các hệ thống dịch và tóm tắt kiểu cũ. Chat thì dùng sampling: câu trả lời từ beam thường nhạt và lặp lại."
        ],
        "subs": {
          "prompt": "2 beam = 2 lượt mỗi token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 lượt / token"
          },
          {
            "label": "Beam 2",
            "value": "2×"
          },
          {
            "label": "Beam 5",
            "value": "5×"
          }
        ],
        "flows": [
          null,
          null,
          "lượt 1",
          "lượt 2"
        ]
      },
      {
        "title": "\"Có thể lần nào cũng ra cùng đáp án không?\"",
        "text": [
          "Với trích xuất và phân loại, đặt temperature 0: greedy, không xúc xắc. API được host vẫn có thể lệch nhẹ giữa các lần chạy (do GPU batching), nên hãy cố định một <b>model snapshot</b> và lưu đáp án để kiểm toán.",
          "Hầu hết API chat không có beam search; giữ sampling cho chat mở."
        ],
        "takeaway": "Đầu ra lặp lại được = temperature 0 + model cố định + lưu đáp án.",
        "subs": {
          "prompt": "\"…to Denver has been delayed\"",
          "gout": "cùng đầu vào → cùng đáp án"
        },
        "metrics": [
          {
            "label": "Lặp lại được",
            "value": "temp 0 + model cố định"
          },
          {
            "label": "Beam",
            "value": "chi phí N×"
          }
        ],
        "flows": [
          null,
          null,
          "temp 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một ngân hàng gắn cho mỗi email hỗ trợ một trong 12 nhóm, và kiểm toán viên muốn nhận cùng nhãn nếu chạy lại job. Bạn đặt gì?",
        "options": [
          "Beam search với width 5",
          "Temperature 1 với top-p 0.9",
          "Temperature 0, phiên bản model cố định, và lưu kết quả",
          "max_tokens cao hơn"
        ],
        "why": "Phân loại cần đáp án có khả năng cao nhất mọi lần: greedy decoding. Cố định model và lưu kết quả xử lý được độ lệch nhỏ giữa các lần chạy của API được host."
      },
      {
        "q": "Một đội tự host model dịch với beam width 4 và muốn cắt giảm chi phí GPU. Chuyện gì xảy ra nếu chuyển sang greedy?",
        "options": [
          "Tính toán khi decode giảm khoảng 4×, một số câu kém trôi chảy hơn chút",
          "Đầu ra thay đổi ngẫu nhiên mỗi lần chạy",
          "Chất lượng như cũ, nhưng bản dịch dài hơn",
          "Chi phí như cũ; chỉ độ trễ cải thiện"
        ],
        "why": "Beam width N đưa N ứng viên qua model mỗi token. Greedy chỉ đưa một và vẫn tất định, nhưng không thể gỡ lại khi chữ đầu tiên yếu."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Stream token, và cách một câu trả lời kết thúc",
    "summary": "Cùng một câu trả lời 6 giây nhưng có cảm giác tức thì khi được stream, và ba cách việc sinh văn bản dừng lại, gồm cả cách cắt cụt câu trả lời.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 token/s"
      },
      "api": {
        "label": "API server",
        "sub": "chờ đủ câu trả lời"
      },
      "app": {
        "label": "Chat hỗ trợ",
        "sub": "⏳ đang tải…",
        "tag": "app hãng bay"
      },
      "rules": {
        "label": "Quy tắc dừng",
        "sub": "end token · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Hành khách",
        "sub": "đang đọc câu trả lời"
      }
    },
    "edges": {
      "r-a": "kiểm tra"
    },
    "steps": [
      {
        "title": "\"Bot cứ quay vòng 6 giây\"",
        "text": [
          "Chat hỗ trợ của hãng bay hỏi model về một chuyến bay bị trễ. Câu trả lời dài 300 token; ở tốc độ 50 token mỗi giây, mất 6 giây.",
          "Hiện tại server chờ <b>đủ cả câu trả lời</b>, rồi gửi một lần. Hành khách nhìn biểu tượng chờ suốt 6 s và bắt đầu bấm \"tải lại\"."
        ],
        "takeaway": "Không có streaming, người dùng phải chờ token cuối cùng mới thấy token đầu tiên.",
        "metrics": [
          {
            "label": "Cả câu trả lời",
            "value": "6 s"
          },
          {
            "label": "Chữ đầu trên màn hình",
            "value": "6 s"
          }
        ],
        "flows": [
          "tok",
          "300 token"
        ]
      },
      {
        "title": "Gửi mỗi token ngay khi nó có",
        "text": [
          "Dù sao model cũng tạo từng token một, nên chẳng có lý do gì để giữ lại. Với <b>streaming</b>, server chuyển tiếp mỗi token ngay khi nó được tạo.",
          "\"Your\" xuất hiện sau 0.4 s (time to first token), và phần còn lại tự gõ ra. Cả câu vẫn mất 6 s, nhưng không ai phải nhìn biểu tượng chờ."
        ],
        "takeaway": "Streaming không làm model nhanh hơn. Nó làm việc chờ có cảm giác ngắn hơn.",
        "subs": {
          "api": "chuyển tiếp từng token",
          "app": "Your flight to Denver has been…"
        },
        "metrics": [
          {
            "label": "Cả câu trả lời",
            "value": "6 s"
          },
          {
            "label": "Chữ đầu trên màn hình",
            "value": "0.4 s"
          }
        ],
        "flows": [
          "Your",
          "Your",
          "flight",
          "flight",
          "to",
          "to"
        ]
      },
      {
        "title": "Thứ gì đi trên đường truyền",
        "text": [
          "Kết nối được giữ mở và server ghi từng <b>chunk</b> nhỏ, thường dưới dạng server-sent events: mỗi mẩu một dòng <code>data:</code>, thường 1–3 token.",
          "App của bạn nối văn bản của mỗi chunk vào câu trả lời trên màn hình. Một sự kiện cuối báo stream đã xong."
        ],
        "subs": {
          "app": "Your flight to Denver has been delayed…"
        },
        "metrics": [
          {
            "label": "Chunk đến giờ",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"has\"",
          "\"been\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "Model tự báo khi xong",
        "text": [
          "Làm sao vòng lặp biết khi nào dừng? Model đã học cách sinh ra một <b>end-of-sequence token</b> đặc biệt khi câu trả lời hoàn chỉnh, giống như nó học kết thúc câu bằng dấu chấm.",
          "Server thấy token đó, đóng stream và báo <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). Bản thân token đó không bao giờ hiện lên màn hình."
        ],
        "takeaway": "Kết thúc bình thường: model tự chọn dừng.",
        "subs": {
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:40 pm."
        },
        "metrics": [
          {
            "label": "Đầu ra",
            "value": "300 token"
          },
          {
            "label": "Lý do dừng",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "end token?",
          "xong"
        ]
      },
      {
        "title": "Stop sequence của riêng bạn",
        "text": [
          "Với prompt kiểu nhật ký chat, đôi khi model viết tiếp luôn dòng kế của hành khách: \"\\nUser: thanks!\".",
          "<b>Stop sequence</b> là đoạn văn bản bạn liệt kê trong request, ở đây là <code>\"\\nUser:\"</code>. Ngay khi model tạo ra nó, server dừng sinh và bỏ các ký tự đó."
        ],
        "metrics": [
          {
            "label": "Lý do dừng",
            "value": "stop"
          },
          {
            "label": "Dòng user giả",
            "value": "bị cắt"
          }
        ],
        "flows": [
          "\\nUser:",
          "khớp!"
        ],
        "callout": "…7:40 pm.\\nUser: thanks! ✂"
      },
      {
        "title": "max_tokens: giới hạn cứng",
        "text": [
          "Một developer đặt <code>max_tokens: 40</code> để tiết kiệm. Câu trả lời cần 300, nên sau 40 token server cứ thế dừng, giữa chừng câu.",
          "Response trông bình thường, nhưng <b>lý do dừng</b> ghi <code>\"length\"</code> (Anthropic: <code>\"max_tokens\"</code>): câu trả lời bị cắt, chưa xong. Hãy kiểm tra nó ở mọi response, và nâng giới hạn hoặc yêu cầu câu trả lời ngắn hơn."
        ],
        "takeaway": "\"length\" hay \"max_tokens\" nghĩa là bị cắt cụt. Đừng bao giờ hiển thị nó như câu trả lời hoàn chỉnh.",
        "subs": {
          "rules": "end token · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:4"
        },
        "metrics": [
          {
            "label": "Đầu ra",
            "value": "40 token"
          },
          {
            "label": "Lý do dừng",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…lúc 7:4"
        ]
      },
      {
        "title": "Xử lý phần dở dang",
        "text": [
          "Giữa chừng, stream là <b>đầu ra dở dang</b>. Nếu bạn yêu cầu JSON, <code>{\"status\": \"dela</code> sẽ không parse được: hãy chờ đến cuối rồi mới parse.",
          "Nếu hành khách bấm Dừng sau 2 s, hãy đóng stream. Hầu hết API sẽ ngừng sinh, nên bạn trả cho khoảng 100 token, không phải 300."
        ],
        "takeaway": "Stream để nhanh, kiểm tra lý do dừng, chỉ parse khi xong, và ngừng trả tiền khi người dùng dừng.",
        "subs": {
          "rules": "end token · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Your flight to Denver has been delayed by 45 min… (đã dừng)"
        },
        "metrics": [
          {
            "label": "Token tính tiền",
            "value": "≈ 100 trên 300"
          },
          {
            "label": "Parse JSON",
            "value": "khi stream xong"
          }
        ],
        "flows": [
          "Dừng",
          "đóng",
          "ngừng"
        ],
        "callout": "{\"status\": \"dela   ✗ chưa phải JSON"
      }
    ],
    "quiz": [
      {
        "q": "Một bộ tóm tắt trả về JSON. Khoảng 1 trên 50 response không parse được, và luôn kết thúc đột ngột. Bạn kiểm tra gì trước?",
        "options": [
          "Temperature: giảm về 0 để JSON ổn định",
          "Lý do dừng: có lẽ là \"length\", max_tokens quá thấp",
          "Context window: chuyển sang model có cửa sổ lớn hơn",
          "Streaming: tắt đi để JSON đến nguyên khối"
        ],
        "why": "Kết thúc đột ngột với lý do dừng \"length\" (finish_reason ở OpenAI; \"max_tokens\" trong stop_reason của Anthropic) nghĩa là giới hạn max_tokens đã cắt đầu ra. Hãy nâng giới hạn hoặc rút ngắn đầu ra, và coi đó là lỗi."
      },
      {
        "q": "Một khách hàng nói: \"Streaming làm câu trả lời của chúng tôi nhanh hơn.\" Câu trả lời chính xác là gì?",
        "options": [
          "Đúng, streaming tăng tốc việc sinh văn bản",
          "Tổng thời gian như cũ; chỉ là những chữ đầu đến trong chưa tới một giây thay vì sau cả câu trả lời",
          "Streaming làm model dùng ít token hơn",
          "Streaming bỏ qua end-of-sequence token"
        ],
        "why": "Model sinh với cùng tốc độ dù có stream hay không. Streaming thay đổi thời điểm người dùng thấy chữ, và đó là thứ quyết định tốc độ cảm nhận."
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
          "Model chú ý đáng tin cậy nhất vào phần đầu và phần cuối của prompt dài; dữ kiện <b>bị vùi ở giữa</b> ít được dùng hơn. Nằm trong cửa sổ không có nghĩa là <em>được dùng</em>."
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
          "Phải bỏ bớt thứ gì đó, và nếu ứng dụng của bạn <b>cắt bớt một cách im lặng</b>, nó có thể bỏ đúng trang quan trọng. Hãy đếm token trước khi gửi."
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
          "Cách sửa là retrieval, không phải cửa sổ lớn hơn: tìm 8 trang liên quan nhất (khoảng 4,000 token), đặt chúng gần đầu, và câu hỏi ở cuối.",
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
            "value": "4k token"
          },
          {
            "label": "Độ trễ",
            "value": "1.8 s"
          },
          {
            "label": "Chi phí / câu hỏi",
            "value": "≈ ít hơn 35×"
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
          "Cửa sổ tính cả câu trả lời, nên trang 60 bị cắt",
          "Lost in the middle: dữ kiện ở giữa ngữ cảnh nhận ít sự chú ý hơn",
          "Với temperature 0, model bỏ qua các đoạn ít khả năng hơn",
          "Model embedding đọc một văn bản khác với LLM"
        ],
        "why": "Model context dài dùng phần đầu và phần cuối prompt đáng tin hơn phần giữa. Hãy truy xuất và sắp xếp lại phần liên quan."
      },
      {
        "q": "Vì sao prompt dài hơn tốn nhiều thời gian hơn, chứ không chỉ tốn nhiều tiền hơn?",
        "options": [
          "Self-attention so sánh từng cặp token, nên khối lượng việc tăng nhanh theo độ dài",
          "Model đọc prompt từng token một, giống như khi viết đầu ra",
          "Prompt dài luôn khiến model viết câu trả lời dài",
          "Tokenizer phải tách từng từ trước khi model bắt đầu"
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
          "Chính sách thật là 23 ngày cộng một ngày nghỉ sinh nhật. Trôi chảy, tự tin và sai: một <b>hallucination</b>. Khách hàng hỏi bạn: \"Vì sao nó nói dối?\""
        ],
        "takeaway": "Hallucination: văn bản trôi chảy nhưng không đúng và không dựa trên nguồn nào.",
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Nó đang dự đoán, không phải tra cứu",
        "text": [
          "Model không có cơ sở dữ liệu dữ kiện và không biết gì về công ty này. Sau \"Nhân viên Lisbon có\", nó phải xuất ra <em>một</em> token nào đó, và <b>token tiếp theo hợp lý nhất</b> là một con số.",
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
          "Không có sẵn token \"tôi không biết\" nào bật lên khi xác suất phẳng. <b>Log probability</b> của token được chọn (khoảng 24%) có thể cho thấy sự nghi ngờ, nhưng người dùng chỉ thấy văn bản."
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
          "Mỗi token mới được dự đoán từ văn bản phía trước, kể cả <b>phỏng đoán của chính nó</b>. Đã nói \"25 ngày\", phần tiếp theo trôi chảy nhất là một lời biện minh: \"theo luật Bồ Đào Nha\".",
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
          "Xác suất dồn hết về một đáp án: \"23\" ở mức 96%. <b>Grounding</b> là đòn bẩy lớn nhất để chống hallucination."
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
          "Hãy đo lường. Trên 200 câu hỏi HR thật, <b>tỷ lệ hallucination</b> giảm từ 14% xuống 2%. Con số đó, chứ không phải lời hứa, là thứ bạn đưa cho khách hàng xem."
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
          "Đồng ý: một quy tắc rõ ràng trong system prompt sẽ loại bỏ nó",
          "Nó giúp một chút; cách sửa thật là grounding vào nguồn cộng với kiểm tra và eval",
          "Dùng temperature cao hơn để nó khám phá nhiều hơn",
          "Fine-tune trên câu trả lời HR để nó thuộc lòng mọi chính sách"
        ],
        "why": "Hallucination đến từ việc dự đoán token tiếp theo khi không có dữ kiện. Chỉ dẫn giúp được phần nào; cung cấp nguồn và xác minh đầu ra mới là phần việc chính."
      },
      {
        "q": "Tín hiệu nào giúp phát hiện một con số có khả năng bị hallucinate?",
        "options": [
          "Câu trả lời dài hơn đoạn nguồn",
          "Log probability thấp ở token con số",
          "Câu trả lời nêu con số với giọng chắc chắn",
          "Thiết lập temperature cao trong log tuần trước"
        ],
        "why": "Logprob thấp nghĩa là model đang chọn giữa nhiều lựa chọn tương tự nhau, dấu hiệu kinh điển của một phỏng đoán."
      }
    ]
  }
});
