// Tiếng Việt: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascade so với speech-to-speech, trong một ngân sách độ trễ",
    "summary": "Dựng một voice agent từ ASR, LLM và TTS, cộng dồn từng mili giây, và so sánh với một model speech-to-speech duy nhất.",
    "nodes": {
      "caller": {
        "label": "Bệnh nhân gọi",
        "sub": "\"Dời lịch cạo vôi sang thứ Sáu được không?\""
      },
      "asr": {
        "label": "ASR",
        "sub": "giọng nói → văn bản, streaming",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "quyết định, gọi lịch hẹn"
      },
      "tts": {
        "label": "TTS",
        "sub": "văn bản → giọng nói, streaming",
        "tag": "text to speech"
      },
      "s2s": {
        "label": "Model speech-to-speech",
        "sub": "âm thanh vào, âm thanh ra"
      }
    },
    "edges": {
      "c-a": "âm thanh",
      "a-l": "văn bản",
      "l-t": "văn bản",
      "t-c": "âm thanh về",
      "c-s": "âm thanh",
      "s-c": "âm thanh"
    },
    "steps": [
      {
        "title": "Một cuộc gọi điện thoại có đồng hồ",
        "text": [
          "Một chuỗi 60 phòng khám nha khoa nhận 9,000 cuộc gọi mỗi tuần để đặt và dời lịch hẹn. Họ muốn một AI agent trả lời các cuộc gọi đó.",
          "Trong hội thoại, con người đáp lời trong khoảng nửa giây. Quá khoảng 1.2 giây im lặng, người gọi bắt đầu nói \"A lô?\". Vì vậy FDE đặt mục tiêu: âm thanh đầu tiên phát lại trong vòng <b>800 ms</b> sau khi người gọi nói xong."
        ],
        "metrics": [
          {
            "label": "Cuộc gọi / tuần",
            "value": "9,000"
          },
          {
            "label": "Mục tiêu",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Cascade, phần 1: giọng nói thành văn bản",
        "text": [
          "Thiết kế kinh điển là một <b>cascade</b> gồm ba model. Đầu tiên, ASR streaming biến âm thanh thành văn bản trong khi bệnh nhân vẫn đang nói, cập nhật phỏng đoán khoảng mỗi 100 ms.",
          "Khi bệnh nhân ngừng nói, hệ thống đợi khoảng 300 ms im lặng để chắc chắn lượt nói đã xong (endpointing), rồi ASR chốt văn bản."
        ],
        "metrics": [
          {
            "label": "Chờ endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR chốt",
            "value": "100 ms"
          }
        ],
        "flows": [
          "âm thanh"
        ]
      },
      {
        "title": "Cascade, phần 2: LLM quyết định",
        "text": [
          "Bản ghi được gửi tới LLM cùng cuộc hội thoại đến giờ. Nó quyết định làm gì, gọi lịch hẹn của phòng khám nếu cần, và bắt đầu viết câu trả lời.",
          "Chỉ những token <em>đầu tiên</em> mới quan trọng với ngân sách, vì mọi thứ sau đó đều được stream. Thời gian ra token đầu tiên ở đây khoảng 350 ms."
        ],
        "metrics": [
          {
            "label": "Chờ endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR chốt",
            "value": "100 ms"
          },
          {
            "label": "Token đầu LLM",
            "value": "350 ms"
          }
        ],
        "flows": [
          "văn bản"
        ]
      },
      {
        "title": "Cascade, phần 3: nói, rồi cộng tổng",
        "text": [
          "TTS streaming biến những từ đầu tiên thành âm thanh trong khoảng 150 ms, và mạng thêm khoảng 100 ms. WebRTC (xây cho âm thanh thời gian thực) giữ con số này thấp hơn so với một WebSocket thường khi kết nối kém.",
          "Tổng: khoảng 1,000 ms. Vượt ngân sách, nhưng mọi giai đoạn đều nhìn thấy được và có thể tinh chỉnh riêng."
        ],
        "metrics": [
          {
            "label": "Endpoint + ASR",
            "value": "400 ms"
          },
          {
            "label": "LLM",
            "value": "350 ms"
          },
          {
            "label": "TTS + mạng",
            "value": "250 ms"
          },
          {
            "label": "Tổng",
            "value": "≈ 1,000 ms"
          }
        ],
        "flows": [
          "văn bản",
          "âm thanh"
        ],
        "callout": "Âm thanh đầu tiên ở ≈ 1.0 s"
      },
      {
        "title": "Phương án thay thế: một model speech-to-speech",
        "text": [
          "Một model speech-to-speech nghe âm thanh và trả lời trực tiếp bằng âm thanh. Không có bước chuyển giao giữa các model, nên câu trả lời có thể bắt đầu trong 400–600 ms, và nó nghe được giọng điệu: một bệnh nhân lo lắng nghe có vẻ lo lắng.",
          "Điểm trừ: không có văn bản ở giữa để kiểm tra hay log, câu chữ chính xác và lời gọi tool khó kiểm soát hơn, và có ít model để chọn hơn với giá mỗi phút cao hơn."
        ],
        "metrics": [
          {
            "label": "Âm thanh đầu",
            "value": "≈ 500 ms"
          },
          {
            "label": "Kiểm soát + audit",
            "value": "khó hơn"
          }
        ],
        "flows": [
          "âm thanh",
          "âm thanh"
        ]
      },
      {
        "title": "Chọn theo use case",
        "text": [
          "Phòng khám này cần thao tác lịch hẹn đáng tin cậy, câu chữ chính xác cho các chính sách, và bản ghi để rà soát tuân thủ. FDE chọn <b>cascade</b>, và lên kế hoạch giành lại 200 ms còn thiếu bằng các mẹo streaming (ở phần sau của bước này).",
          "Với hội thoại mở, nhiều cảm xúc và ít tool, speech-to-speech có thể là lựa chọn tốt hơn."
        ],
        "takeaway": "Cascade = kiểm soát và khả năng quan sát; speech-to-speech = tốc độ và giọng điệu tự nhiên. Dù cách nào cũng phải tính từng mili giây.",
        "flows": [
          "âm thanh",
          "văn bản",
          "văn bản",
          "âm thanh"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trong một cascade streaming, con số nào của LLM được đưa vào ngân sách độ trễ giọng nói?",
        "options": [
          "Tổng thời gian sinh toàn bộ câu trả lời",
          "Thời gian ra token đầu tiên",
          "Token mỗi giây tính trung bình trong ngày",
          "Kích thước model tính bằng tham số"
        ],
        "why": "Câu trả lời được stream vào TTS, nên người gọi nghe thấy âm thanh ngay khi những token đầu tiên tới. Phần còn lại chồng lên thời gian nói."
      },
      {
        "q": "Vì sao một khách hàng trong ngành bị quản lý chặt có thể thích cascade hơn speech-to-speech?",
        "options": [
          "Nó luôn nhanh hơn",
          "Nó tạo ra văn bản ở mỗi giai đoạn để có thể kiểm tra, log và kiểm soát",
          "Nó không cần ASR",
          "Nó xử lý cảm xúc tốt hơn"
        ],
        "why": "Văn bản ở giữa cung cấp dấu vết kiểm toán và một chỗ để áp dụng luật và câu chữ chính xác. Tốc độ và giọng điệu nghiêng về speech-to-speech."
      }
    ]
  },
  "voice-duplex-turn-detection": {
    "title": "Nghe full-duplex và thời gian chờ lượt biết thích ứng",
    "summary": "Agent của chuỗi nha khoa học cách nghe bệnh nhân ngay trong lúc nó đang nói, và quyết định \"xong\" dựa trên từ ngữ, giọng điệu, nhịp nói của người gọi và câu nó vừa hỏi.",
    "nodes": {
      "caller": {
        "label": "Bệnh nhân",
        "sub": "\"Cho tôi đặt lịch cạo vôi?\""
      },
      "mic": {
        "label": "Luồng nghe",
        "sub": "mic → ASR"
      },
      "spk": {
        "label": "Luồng nói",
        "sub": "TTS → đường dây"
      },
      "turn": {
        "label": "Turn detector",
        "sub": "im ≥ 300 ms = xong"
      },
      "llm": {
        "label": "Agent đặt lịch",
        "sub": "LLM + lịch phòng khám"
      }
    },
    "edges": {
      "c-m": "giọng",
      "m-l": "bản ghi",
      "m-t": "âm thanh + từ",
      "l-t": "câu tôi hỏi",
      "l-s": "trả lời",
      "s-c": "giọng",
      "s-m": "đã khử vọng"
    },
    "steps": [
      {
        "title": "Half-duplex: bộ đàm trên điện thoại",
        "text": [
          "60 phòng khám nha khoa đã có cascade chạy được. Phiên bản đầu là <b>half-duplex</b>: agent hoặc nghe, hoặc nói, không bao giờ cả hai. Trong lúc nó đọc các khung giờ trống, mic của nó tắt.",
          "Đọc được nửa chừng, bệnh nhân nói \"Không, thứ Năm cơ!\". Không ai nghe thấy, và agent vẫn đọc hết sáu khung giờ thứ Ba."
        ],
        "subs": {
          "mic": "TẮT khi đang nói"
        },
        "metrics": [
          {
            "label": "Mic khi đang nói",
            "value": "tắt"
          },
          {
            "label": "Khung giờ đã đọc",
            "value": "6 / 6"
          }
        ],
        "flows": [
          "giờ thứ Ba",
          "giờ 1…6",
          "\"Không, thứ Năm!\""
        ]
      },
      {
        "title": "Full-duplex: vừa nói vừa nghe",
        "text": [
          "<b>Full-duplex</b> chạy cả hai luồng cùng lúc. Luồng nói đọc các khung giờ trong khi luồng nghe vẫn nghe bệnh nhân, nên \"Không, thứ Năm cơ!\" tới sau khung giờ thứ 2 và agent có thể đổi ngày.",
          "Một điểm cần lưu ý: mic cũng thu luôn giọng của chính agent. Khử tiếng vọng (echo cancellation) trừ phần đó đi, nếu không agent sẽ tự ngắt lời mình."
        ],
        "takeaway": "Cuộc gọi điện thoại là full-duplex, nên agent của bạn cũng phải vậy.",
        "subs": {
          "mic": "luôn bật"
        },
        "metrics": [
          {
            "label": "Mic khi đang nói",
            "value": "bật"
          },
          {
            "label": "Khung giờ đã đọc",
            "value": "2 / 6"
          }
        ],
        "flows": [
          "giờ 2",
          "\"Không, thứ Năm!\"",
          "thứ Năm",
          "tiếng vọng"
        ]
      },
      {
        "title": "Bệnh nhân nói xong chưa? Đếm khoảng im lặng",
        "text": [
          "Giờ agent phải quyết định khi nào một lượt nói kết thúc. Cách đơn giản là <b>dựa vào im lặng</b>: 300 ms yên tĩnh nghĩa là xong, như trong ngân sách độ trễ. Bệnh nhân dừng một giây để tìm thẻ sẽ bị cắt lời; kéo lên một giây thì câu trả lời nào cũng bắt đầu trễ.",
          "Hãy nói thẳng với phòng khám: một bộ đếm giờ cố định thì hoặc bất lịch sự, hoặc chậm."
        ],
        "subs": {
          "caller": "\"Số tôi là 555…\" (tìm thẻ)"
        },
        "metrics": [
          {
            "label": "Chờ trước mỗi câu",
            "value": "300 ms"
          },
          {
            "label": "Cuộc gọi bị cắt lời",
            "value": "9%"
          }
        ],
        "flows": [
          "\"số tôi là 555…\"",
          "300 ms im",
          "xong?"
        ]
      },
      {
        "title": "Nghe cả từ ngữ lẫn ngữ điệu",
        "text": [
          "Phát hiện lượt nói <b>bằng model</b>: một model nhỏ đọc từ ngữ và ngữ điệu (prosody), tức cao độ và nhịp nói. \"Số tôi là 555…\" với giọng đều đều là chưa xong, nên nó tiếp tục nghe.",
          "\"Thứ Năm được.\" với giọng hạ xuống rõ ràng là đã xong, nên agent trả lời sau khoảng 200 ms thay vì 300."
        ],
        "subs": {
          "turn": "từ + cao độ → P(xong)",
          "caller": "\"Thứ Năm được.\""
        },
        "labels": {
          "m-t": "từ + cao độ"
        },
        "metrics": [
          {
            "label": "Chờ khi rõ là xong",
            "value": "300 → 200 ms"
          },
          {
            "label": "Cuộc gọi bị cắt lời",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "\"Thứ Năm được.\" ↘",
          "xong 94%"
        ],
        "callout": "\"555…\" đều giọng → 12% xong: nghe tiếp"
      },
      {
        "title": "Dynamic endpointing: hợp với từng người nói",
        "text": [
          "Model vẫn cần một giới hạn im lặng dự phòng. <b>Dynamic endpointing</b> đặt giới hạn đó cho từng người gọi, dựa trên chính những lần ngập ngừng của họ.",
          "Một bệnh nhân 82 tuổi hay dừng khoảng một giây giữa câu được giới hạn 1.4 s; người nói nhanh, trả lời từng tràng ngắn được 450 ms. Không ai bị cắt lời, không ai phải chờ vô ích."
        ],
        "subs": {
          "caller": "nói chậm · dừng ≈ 1 s",
          "turn": "giới hạn: 1,400 ms"
        },
        "metrics": [
          {
            "label": "Giới hạn, người này",
            "value": "1.4 s"
          },
          {
            "label": "Giới hạn, người nhanh",
            "value": "450 ms"
          }
        ],
        "flows": [
          "dừng ≈ 1 s",
          "nhịp nói"
        ]
      },
      {
        "title": "Hợp với câu vừa hỏi",
        "text": [
          "Agent biết nó vừa hỏi gì, nên nó báo cho detector. Sau câu \"Địa chỉ nhà anh chị là gì?\" người ta hay dừng giữa tên đường, thành phố và mã bưu chính: cộng thêm khoảng 800 ms. Sau câu \"3 giờ chiều được không?\" một tiếng \"được\" là trọn vẹn ngay: giảm xuống 200 ms.",
          "<b>Ngữ cảnh câu hỏi</b> đó đưa tỉ lệ cắt lời xuống khoảng 1%."
        ],
        "takeaway": "Vừa nói vừa nghe, đánh giá \"xong\" bằng từ ngữ và giọng điệu, và để thời gian chờ hợp với từng người và từng câu hỏi.",
        "subs": {
          "turn": "\"địa chỉ?\" → +800 ms",
          "caller": "\"14 Elm St… Springfield…\""
        },
        "metrics": [
          {
            "label": "Sau \"địa chỉ?\"",
            "value": "+800 ms"
          },
          {
            "label": "Sau \"3 giờ?\"",
            "value": "200 ms"
          },
          {
            "label": "Cuộc gọi bị cắt lời",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "đã hỏi: địa chỉ",
          "\"14 Elm St… Springfield…\"",
          "xong"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent kích hoạt thẻ của một ngân hàng hỏi số thẻ 16 chữ số. Người gọi đọc từng nhóm bốn số, mỗi nhóm cách nhau khoảng một giây, và agent chen vào ngay sau nhóm đầu tiên. Bạn thay đổi gì?",
        "options": [
          "Chuyển agent sang half-duplex để không ai ngắt lời được",
          "Hạ giới hạn im lặng xuống 200 ms cho mọi câu hỏi",
          "Cho câu hỏi đó thời gian chờ dài hơn, và để một turn model thấy 4 trên 16 chữ số là chưa xong",
          "Đổi sang LLM nhanh hơn"
        ],
        "why": "Câu hỏi cho bạn biết sắp tới là một câu trả lời dài, nhiều chỗ ngập ngừng. Chỉ kéo dài thời gian chờ cho câu hỏi đó, và để từ ngữ quyết định khi nào thật sự xong."
      },
      {
        "q": "Lễ tân giọng nói của một khách sạn liệt kê tám nhà hàng. Khách nói \"khoan, cái thứ hai!\" nhưng nó vẫn đọc tới hết. Thiếu gì?",
        "options": [
          "Âm thanh full-duplex: mic phải mở trong lúc agent nói",
          "Ngưỡng im lặng dài hơn",
          "Một language model lớn hơn",
          "Tên nhà hàng ngắn hơn"
        ],
        "why": "Agent half-duplex bị điếc trong lúc nói. Full-duplex (có khử tiếng vọng) giúp nó nghe và phản ứng ngay giữa câu."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Luân phiên lượt nói: endpointing, barge-in, backchannel",
    "summary": "Quyết định khi nào người gọi đã nói xong, dừng ngay khi họ ngắt lời, và bỏ qua tiếng \"ừm\".",
    "nodes": {
      "caller": {
        "label": "Người gọi",
        "sub": "\"Số tài khoản của tôi là 4471…\""
      },
      "vad": {
        "label": "Voice activity detector",
        "sub": "có tiếng hay im lặng?"
      },
      "turn": {
        "label": "Turn detector",
        "sub": "ý đã trọn chưa?"
      },
      "llm": {
        "label": "LLM",
        "sub": "viết câu trả lời"
      },
      "tts": {
        "label": "Phát TTS",
        "sub": "đang nói với người gọi"
      },
      "mem": {
        "label": "Bộ nhớ hội thoại",
        "sub": "những gì thực sự đã nói"
      }
    },
    "edges": {
      "c-v": "âm thanh",
      "v-l": "500 ms im = xong",
      "t-l": "hết lượt",
      "l-tts": "trả lời",
      "tts-c": "âm thanh",
      "v-tts": "dừng!",
      "tts-m": "phần đã nghe"
    },
    "steps": [
      {
        "title": "Hai người, một đường dây",
        "text": [
          "Đường dây thanh toán của một công ty điện nước nhận 5,000 cuộc gọi mỗi ngày. Cuộc gọi điện thoại là <b>full duplex</b>: cả hai bên có thể nói cùng lúc. Một agent kiểu bộ đàm (half-duplex), bị điếc trong lúc đang nói, sẽ có cảm giác như robot.",
          "Vì vậy agent phải liên tục trả lời hai câu hỏi: người gọi đã nói xong chưa? Và họ có đang ngắt lời mình không?"
        ],
        "metrics": [
          {
            "label": "Cuộc gọi / ngày",
            "value": "5,000"
          }
        ],
        "flows": [
          "giọng",
          "giọng"
        ]
      },
      {
        "title": "Chỉ dựa vào im lặng thì sẽ cắt lời người khác",
        "text": [
          "Luật đơn giản: một voice activity detector đợi 500 ms im lặng, rồi tuyên bố hết lượt. Nó nhanh, nhưng người ta hay ngập ngừng giữa chừng.",
          "Người gọi nói \"Số tài khoản của tôi là 4471…\" rồi nhìn hóa đơn. Agent chen vào: \"Xin lỗi, số đó quá ngắn.\" 14% cuộc gọi bị cắt lời kiểu này."
        ],
        "metrics": [
          {
            "label": "Cuộc gọi bị cắt lời",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "xong?"
        ],
        "callout": "…9026 (quá muộn, agent đã đang nói)"
      },
      {
        "title": "Nghe nội dung, không chỉ nghe im lặng",
        "text": [
          "Một model <b>turn detector</b> nhìn vào những từ đã nói. \"Số tài khoản của tôi là 4471\" rõ ràng chưa xong, nên nó đợi tới 2 giây. \"Vâng, đúng rồi.\" là trọn vẹn, nên agent trả lời chỉ sau 200 ms.",
          "Thời gian chờ cũng có thể thích ứng theo người nói: người nói nhanh có timeout ngắn hơn, người chậm rãi, cân nhắc có timeout dài hơn."
        ],
        "subs": {
          "caller": "\"…4471… 9026.\""
        },
        "metrics": [
          {
            "label": "Cuộc gọi bị cắt lời",
            "value": "14% → 2%"
          },
          {
            "label": "Khoảng trả lời khi rõ ràng",
            "value": "200 ms"
          }
        ],
        "flows": [
          "ngập ngừng",
          "xong"
        ]
      },
      {
        "title": "Barge-in: ngừng nói ngay lập tức",
        "text": [
          "Agent đang đọc ba phương án thanh toán. Mới được nửa phương án đầu, người gọi nói \"cái ghi nợ tự động\". Đó là một <b>barge-in</b>.",
          "Detector nghe thấy tiếng nói trong lúc agent đang nói và gửi lệnh dừng: việc phát dừng lại trong khoảng 150 ms, câu trả lời dở dang của LLM bị hủy, và âm thanh đang xếp hàng bị bỏ đi."
        ],
        "subs": {
          "caller": "\"Cái ghi nợ tự động.\"",
          "tts": "dừng giữa câu"
        },
        "metrics": [
          {
            "label": "Thời gian dừng",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "tiếng nói",
          "dừng"
        ]
      },
      {
        "title": "Không phải âm thanh nào cũng là ngắt lời",
        "text": [
          "Một tiếng ho, tiếng TV, hay một tiếng \"ừm\" lịch sự không nên làm agent dừng lại. Những âm thanh nhỏ kiểu \"tôi đang nghe\" đó là <b>backchannel</b>.",
          "Hãy yêu cầu có từ ngữ thật và ít nhất khoảng 300 ms tiếng nói trước khi dừng. Nếu agent đã dừng mà người gọi sau đó không nói gì, hãy coi đó là ngắt lời nhầm và nói tiếp câu đang dở."
        ],
        "subs": {
          "caller": "\"ừm\"",
          "tts": "tiếp tục nói"
        },
        "flows": [
          "ừm"
        ],
        "callout": "ngắn + không có từ thật → bỏ qua"
      },
      {
        "title": "Chỉ nhớ những gì người gọi đã nghe",
        "text": [
          "Sau barge-in, LLM đã viết cả ba phương án, nhưng người gọi chỉ nghe được nửa phương án đầu. Nếu bộ nhớ giữ toàn bộ văn bản, về sau agent sẽ nói \"như tôi đã nói, phương án ba…\", điều người gọi chưa bao giờ nghe.",
          "Thành phần phát âm thanh báo chính xác nó đã dừng ở đâu, và bộ nhớ được cắt tại đó."
        ],
        "takeaway": "Luân phiên lượt nói tốt = đợi ý trọn vẹn, dừng ngay khi bị ngắt lời thật, bỏ qua phần còn lại.",
        "subs": {
          "mem": "cắt còn phần đã nghe"
        },
        "flows": [
          "cắt"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Người gọi liên tục bị cắt lời khi đọc những dãy số dài. Cách sửa tốt nhất là gì?",
        "options": [
          "Rút timeout im lặng xuống 200 ms",
          "Dùng một turn detector nhận ra câu chưa xong và đợi lâu hơn",
          "Tắt barge-in",
          "Dùng LLM nhanh hơn"
        ],
        "why": "Chỉ dựa vào im lặng thì không phân biệt được ngập ngừng với kết thúc. Nhìn vào nội dung giúp agent chỉ đợi lâu hơn khi ý còn dang dở."
      },
      {
        "q": "Trong lúc agent đang nói, người gọi nói \"ừm\". Điều gì nên xảy ra?",
        "options": [
          "Dừng ngay và hỏi họ muốn nói gì",
          "Tiếp tục nói: đó là backchannel, không phải ngắt lời",
          "Kết thúc cuộc gọi",
          "Nói lại câu từ đầu"
        ],
        "why": "Backchannel báo hiệu \"tôi đang nghe\". Dừng lại vì chúng khiến agent có vẻ giật cục."
      }
    ]
  },
  "voice-pauses-unfinished-input": {
    "title": "Ngập ngừng và câu chưa xong: đừng cắt lời người gọi",
    "summary": "Người gọi dừng lại để nghĩ hoặc đọc một dãy số thành từng đoạn; học cách phân biệt khi nào im lặng nghĩa là \"xong\" và khi nào là \"vẫn đang nói\".",
    "nodes": {
      "s1": {
        "label": "Đoạn 1",
        "sub": "\"Ờ… để tôi tìm…\"",
        "tag": "người gọi nói"
      },
      "s2": {
        "label": "Đoạn 2",
        "sub": "\"…Rồi, là—\" (bị nói chồng)",
        "tag": "người gọi nói"
      },
      "s3": {
        "label": "Đoạn 3",
        "sub": "\"0142.\"",
        "tag": "người gọi nói"
      },
      "d1": {
        "label": "Khoảng 1: trả lời?",
        "sub": "> 2 s im → trả lời",
        "tag": "quyết định"
      },
      "d2": {
        "label": "Khoảng 2: trả lời?",
        "sub": "6 / 10 số → chờ",
        "tag": "quyết định"
      },
      "agent": {
        "label": "Giọng agent",
        "sub": "\"Xin lỗi, tôi nghe chưa rõ.\""
      },
      "noise": {
        "label": "Tiếng ồn đường phố",
        "sub": "loa ngoài cạnh đường"
      },
      "rule": {
        "label": "Luật endpointing",
        "sub": "cuối câu là từ đệm → không trả lời ở 2 s"
      }
    },
    "edges": {
      "g1": "3.5 s im",
      "g2": "2.2 s im",
      "s1-d1": "im lặng",
      "s2-d2": "im lặng",
      "d1-a": "trả lời",
      "s3-a": "trọn vẹn"
    },
    "steps": [
      {
        "title": "Vì sao agent vẫn chen ngang",
        "text": [
          "Quay lại đường dây thanh toán của công ty điện nước: turn detector đã đưa tỉ lệ cắt lời xuống 2%, khoảng 100 cuộc gọi mỗi ngày. Bạn nghe 40 cuộc trong số đó. Phần lớn là người gọi cập nhật số điện thoại hoặc email.",
          "Mỗi lần chờ vẫn kết thúc ở một <b>ngưỡng im lặng</b> cố định: tối đa 2 s yên tĩnh, rồi agent nói. \"Ờ… để tôi tìm…\" cộng 3.5 s lục tìm là mất lượt."
        ],
        "metrics": [
          {
            "label": "Cuộc gọi bị cắt lời",
            "value": "2% ≈ 100 / ngày"
          }
        ],
        "flows": [
          "2 s im",
          "trả lời"
        ]
      },
      {
        "title": "Đường dây ồn làm mọi thứ tệ hơn",
        "text": [
          "Một số người gọi dùng loa ngoài cạnh con đường đông xe. Để tiếng xe cộ không bị tính là tiếng nói, <b>độ nhạy</b> của bộ phát hiện giọng nói đã bị hạ xuống.",
          "Giờ một tiếng \"hmm…\" nhỏ lọt dưới ngưỡng và bị tính là im lặng, nên đồng hồ 2 s bắt đầu sớm. Ở những cuộc gọi này, cắt lời xảy ra thường gấp khoảng ba lần."
        ],
        "subs": {
          "s1": "\"Ờ… hmm… để tôi tìm…\"",
          "d1": "\"hmm\" nhỏ bị coi là im"
        },
        "metrics": [
          {
            "label": "Cắt lời khi ồn",
            "value": "≈ 3× khi yên"
          }
        ],
        "flows": [
          "xe cộ",
          "\"hmm\" = im"
        ]
      },
      {
        "title": "\"Ờ\" nghĩa là \"tôi vẫn đang nói\"",
        "text": [
          "\"Ờ\", \"để tôi xem\", \"chờ chút\" là <b>từ đệm</b>: người gọi đang giữ lượt, không trao lượt. Khi bản ghi kết thúc bằng một từ đệm, luật 2 s không áp dụng: agent tiếp tục nghe.",
          "Hãy kiểm tra speech-to-text của bạn có giữ từ đệm không; một số model mặc định bỏ chúng đi, và khi đó luật này không bao giờ kích hoạt."
        ],
        "takeaway": "Từ đệm ở cuối câu là \"chờ đã\", không phải \"tới lượt bạn\".",
        "subs": {
          "s1": "\"Ờ… để tôi tìm…\"",
          "s2": "\"…Rồi, đây rồi.\"",
          "d1": "từ đệm → nghe tiếp",
          "agent": "(im lặng, đang nghe)"
        },
        "metrics": [
          {
            "label": "Trả lời sau từ đệm",
            "value": "2 s → chưa"
          }
        ],
        "flows": [
          "ờ…",
          "vẫn đang nói"
        ]
      },
      {
        "title": "Im lặng lâu thì nhắc nhẹ, không giành lượt",
        "text": [
          "Có khi việc lục tìm mất 7 giây. Ở giây thứ 6 im lặng, agent phát một <b>lời nhắc nhẹ</b>: \"Anh chị cứ từ từ, tôi vẫn ở đây.\" Nó không hỏi gì mới và không đổi chủ đề, nên người gọi cứ thế nói tiếp.",
          "Chỉ sau một khoảng im lặng thứ hai, dài hơn, nó mới hỏi \"Anh chị còn đó không?\""
        ],
        "subs": {
          "s2": "\"Thấy rồi! Là…\"",
          "d1": "6 s im → nhắc nhẹ",
          "agent": "\"Cứ từ từ, tôi vẫn ở đây.\"",
          "rule": "từ đệm → nghe tiếp · 6 s im → nhắc nhẹ"
        },
        "labels": {
          "g1": "7 s im",
          "d1-a": "nhắc nhẹ"
        },
        "metrics": [
          {
            "label": "Nhắc sau",
            "value": "6 s"
          }
        ],
        "flows": [
          "6 s im",
          "nhắc"
        ]
      },
      {
        "title": "Số điện thoại đến từng đoạn",
        "text": [
          "Người gọi đọc số mới trên màn hình: \"415…\" (2.5 s) \"555…\" (2.2 s) \"0142.\" Mỗi đoạn nghe riêng thì có vẻ đã xong.",
          "Nhưng agent đã hỏi một số điện thoại Mỹ, nên nó biết <b>định dạng mong đợi</b>: 10 chữ số. Có 3 hay 6 số thì nó nghe tiếp; đủ 10 thì nó trả lời."
        ],
        "subs": {
          "s1": "\"Là 415…\"",
          "s2": "\"555…\"",
          "d1": "3 / 10 số → chờ",
          "agent": "\"415-555-0142, đúng không?\"",
          "rule": "từ đệm → nghe tiếp · 6 s im → nhắc nhẹ · chưa đủ định dạng → chờ"
        },
        "labels": {
          "g1": "2.5 s im",
          "g2": "2.2 s im"
        },
        "metrics": [
          {
            "label": "Số đã nghe",
            "value": "10 / 10"
          }
        ],
        "flows": [
          "415",
          "555",
          "10 / 10"
        ]
      },
      {
        "title": "Email đánh vần: chờ đủ hình dạng",
        "text": [
          "Email cũng vậy. \"j, o, n… a còng…\" chưa có tên miền, và \"gmail… chấm…\" chưa có phần đuôi. Agent chờ qua mọi khoảng ngập ngừng cho tới khi có đủ tên, @ và phần đuôi.",
          "Rồi nó <b>đọc lại</b>: đánh vần địa chỉ để người gọi sửa một chữ sai trước khi lưu."
        ],
        "takeaway": "Im lặng là gợi ý, không phải phán quyết: từ đệm giữ lượt, định dạng mong đợi cho biết khi nào nhập xong, khoảng lặng dài thì được nhắc nhẹ.",
        "subs": {
          "s1": "\"j, o, n… a còng…\"",
          "s2": "\"gmail… chấm…\"",
          "s3": "\"com.\"",
          "d1": "chưa có tên miền → chờ",
          "d2": "chưa có đuôi → chờ",
          "agent": "\"j-o-n a còng gmail.com?\""
        },
        "labels": {
          "g1": "2.4 s im",
          "g2": "3 s im"
        },
        "metrics": [
          {
            "label": "Cuộc gọi bị cắt lời",
            "value": "2% → ≈ 0.5%"
          }
        ],
        "flows": [
          "chờ",
          "chờ",
          "đọc lại"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent của một nhà thuốc hỏi mã đơn thuốc 7 chữ số. Người gọi nói \"48… 21…\" rồi im 2.5 s trong lúc đọc nhãn. Agent nên làm gì?",
        "options": [
          "Trả lời \"Xin lỗi, số đó quá ngắn\"",
          "Hạ ngưỡng im lặng để nó phản ứng nhanh hơn",
          "Nghe tiếp: mới có 4 trên 7 chữ số, nên dữ liệu nhập chưa xong",
          "Yêu cầu người gọi đọc lại từ đầu, chậm hơn"
        ],
        "why": "Khi bạn biết định dạng mong đợi, một giá trị chưa đủ nghĩa là người gọi chưa xong, dù khoảng dừng dài bao nhiêu."
      },
      {
        "q": "Người gọi nói \"Hmm, để tôi lấy thẻ…\" rồi im lặng 8 giây. Ở khoảng giây thứ 6, agent nên làm gì?",
        "options": [
          "Im lặng bao lâu cũng được",
          "Nói \"Anh chị cứ từ từ, tôi vẫn ở đây\" và nghe tiếp",
          "Cúp máy: chắc đường dây đã rớt",
          "Hỏi câu tiếp theo để cuộc gọi tiếp tục"
        ],
        "why": "Lời nhắc nhẹ trấn an người gọi rằng đường dây vẫn còn, mà không giành lượt nói của họ."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Xử lý ngắt lời: phát hiện, dừng, cắt, phục hồi",
    "summary": "Agent thanh toán bị ngắt lời giữa lúc nói về khoản hoàn tiền: phân biệt tiếng nói thật với tiếng ho, im lặng thật nhanh, chỉ nhớ những gì đã được nghe, và nói tiếp sau một báo động nhầm.",
    "nodes": {
      "caller": {
        "label": "Người gọi",
        "sub": "đường dây thanh toán, loa ngoài"
      },
      "gate": {
        "label": "Cổng ngắt lời",
        "sub": "tiếng nói thật hay tiếng ồn?"
      },
      "llm": {
        "label": "LLM",
        "sub": "đã viết 3 câu"
      },
      "tts": {
        "label": "Phát TTS",
        "sub": "đang nói câu 1 / 3"
      },
      "mem": {
        "label": "Bộ nhớ",
        "sub": "lịch sử hội thoại"
      }
    },
    "edges": {
      "l-t": "văn bản trả lời",
      "t-c": "âm thanh",
      "c-g": "âm thanh mic",
      "g-t": "dừng + xả",
      "g-l": "hủy stream",
      "l-m": "cả câu trả lời",
      "t-m": "phần đã nghe"
    },
    "steps": [
      {
        "title": "Văn bản đi trước giọng nói rất xa",
        "text": [
          "Quay lại đường dây thanh toán của công ty điện nước. Agent giải thích một khoản hoàn tiền trong 3 câu: \"Chúng tôi thấy tài khoản của anh chị bị trả dư. Để khắc phục, chúng tôi sẽ hoàn $84.20 vào thẻ của anh chị. Tiền sẽ về trong vòng 5 ngày làm việc.\"",
          "LLM viết xong tất cả trong 0.6 s, nhưng nói ra thì mất khoảng 7.5 s. <b>Đã sinh ra không có nghĩa là đã được nghe</b>, và khoảng chênh đó rất quan trọng."
        ],
        "metrics": [
          {
            "label": "Viết",
            "value": "0.6 s"
          },
          {
            "label": "Nói",
            "value": "≈ 7.5 s"
          }
        ],
        "flows": [
          "câu",
          "âm thanh"
        ]
      },
      {
        "title": "Phát hiện: tiếng ho không phải một lượt nói",
        "text": [
          "Mic của người gọi vẫn mở trong lúc agent nói. Đầu tiên là một tiếng ho: 120 ms, không có từ nào. <b>Cổng ngắt lời</b> bỏ qua nó, như bỏ qua một tiếng \"ừ hử\".",
          "Rồi đến \"Khoan, thẻ nào?\": khoảng 450 ms tiếng nói và 3 từ từ ASR. Cả hai luật đều đạt (ít nhất ≈ 300 ms tiếng nói, cộng với từ ngữ thật), nên đây là ngắt lời thật."
        ],
        "subs": {
          "caller": "\"Khoan, thẻ nào?\""
        },
        "metrics": [
          {
            "label": "Tiếng ho",
            "value": "120 ms · bỏ qua"
          },
          {
            "label": "Tiếng nói",
            "value": "450 ms · 3 từ"
          }
        ],
        "flows": [
          "tiếng ho",
          "\"thẻ nào?\""
        ]
      },
      {
        "title": "Dừng: im lặng trong chưa tới 200 ms",
        "text": [
          "Tạm dừng tổng hợp giọng là chưa đủ: bộ phát đã giữ sẵn khoảng 2 s âm thanh. Cổng bảo nó dừng và <b>xả</b> bộ đệm đó, đồng thời hủy stream của LLM để không tốn thêm token.",
          "Người gọi nghe agent im lặng trong khoảng 180 ms, cảm giác như một người lịch sự dừng lời."
        ],
        "subs": {
          "tts": "dừng ở giây 3.4"
        },
        "metrics": [
          {
            "label": "Thời gian tới im lặng",
            "value": "≈ 180 ms"
          },
          {
            "label": "Âm thanh bị bỏ",
            "value": "≈ 2 s"
          }
        ],
        "flows": [
          "dừng",
          "hủy"
        ]
      },
      {
        "title": "Cái bẫy: bộ nhớ giữ cả 3 câu",
        "text": [
          "Mặc định, toàn bộ câu trả lời của LLM được lưu vào <b>lịch sử hội thoại</b>. Nhưng người gọi chỉ nghe được 1.5 câu, và số tiền nằm ở nửa họ đã bỏ lỡ.",
          "Lượt sau, agent trả lời \"thẻ có đuôi 1142, cho khoản $84.20 tôi đã nói\". Người gọi chưa hề nghe tới $84.20, và giờ họ mất lòng tin vào cuộc gọi."
        ],
        "subs": {
          "mem": "có cả 3 câu"
        },
        "metrics": [
          {
            "label": "Đã lưu",
            "value": "3 câu"
          },
          {
            "label": "Đã nghe",
            "value": "1.5"
          }
        ],
        "flows": [
          "cả 3 câu"
        ],
        "callout": "\"…hoàn $84.20 vào thẻ\" (chưa từng được nghe)"
      },
      {
        "title": "Cắt: chỉ lưu những gì đã phát",
        "text": [
          "Bộ phát báo <b>vị trí phát</b> của nó: dừng ở giây 3.4. Timestamp của từng từ cho biết đó là \"Để khắc phục, chúng tôi sẽ hoàn—\". Bộ nhớ giữ câu 1 cộng với đoạn dở đó, đánh dấu là bị ngắt lời.",
          "Giờ LLM biết số tiền chưa từng được nói ra, và trả lời kèm số tiền: \"Thẻ Visa đuôi 1142 của anh chị. Số tiền hoàn là $84.20.\""
        ],
        "takeaway": "Bộ nhớ giữ những gì người gọi đã nghe, không phải những gì model đã viết.",
        "subs": {
          "mem": "đã cắt ở giây 3.4"
        },
        "metrics": [
          {
            "label": "Đã lưu",
            "value": "1.5 câu"
          },
          {
            "label": "Đã nghe",
            "value": "1.5"
          }
        ],
        "flows": [
          "1.5 câu"
        ],
        "callout": "\"…chúng tôi sẽ hoàn—\" [ngắt ở giây 3.4]"
      },
      {
        "title": "Phục hồi: chỉ là tiếng ho thôi",
        "text": [
          "Một cuộc gọi khác: tiếng hắng giọng kèm một tiếng \"ờ\" lọt qua cổng và agent dừng lại. Sau đó là 1 s im lặng và không có từ mới nào. Đó là một <b>ngắt lời nhầm</b>.",
          "Đừng chờ trong im lặng hay nói lại toàn bộ câu trả lời. Hãy nói tiếp từ câu bị cắt: \"Xin lỗi, như tôi đang nói, chúng tôi sẽ hoàn $84.20 vào thẻ của anh chị.\""
        ],
        "takeaway": "Phát hiện cẩn thận, dừng ngay lập tức, chỉ nhớ những gì đã được nghe, và nói tiếp sau báo động nhầm.",
        "subs": {
          "caller": "\"ờ—\", rồi im lặng",
          "tts": "nói tiếp"
        },
        "metrics": [
          {
            "label": "Im lặng sau khi dừng",
            "value": "1 s"
          },
          {
            "label": "Nói tiếp",
            "value": "câu 2"
          }
        ],
        "flows": [
          "\"ờ—\"",
          "như tôi đang nói…",
          "nói tiếp"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent của một ngân hàng đang nói \"Số dư của anh chị là $2,310. Khoản thanh toán tiếp theo $95 đến hạn ngày 3.\" Người gọi chen vào sau phần số dư. Sau đó agent nói \"như tôi đã nói, $95 đến hạn ngày 3\". Lỗi ở đâu?",
        "options": [
          "Cổng ngắt lời quá khắt khe",
          "ASR nghe nhầm người gọi",
          "Bộ nhớ lưu toàn bộ câu trả lời đã sinh thay vì phần đã được phát",
          "Giọng TTS quá chậm"
        ],
        "why": "Sau barge-in, lịch sử phải được cắt tại vị trí phát. Nếu không, agent tin rằng nó đã nói những điều người gọi chưa từng nghe."
      },
      {
        "q": "Agent dừng lại vì một tiếng đóng cửa kèm tiếng \"ồ\" ngắn. Sau đó 1.5 s trôi qua mà người gọi không nói từ nào. Nó nên làm gì?",
        "options": [
          "Im lặng cho tới khi người gọi nói",
          "Nói lại toàn bộ câu trả lời từ câu đầu tiên",
          "Cúp máy: chắc đường dây bị ồn",
          "Nói tiếp từ câu bị cắt, ví dụ \"Như tôi đang nói…\""
        ],
        "why": "Không có lượt nói thật nào theo sau, nên đó là ngắt lời nhầm. Nói tiếp từ câu bị cắt là cách quay lại ít gây xáo trộn nhất."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Giấu độ trễ: chia câu, streaming TTS, câu đệm",
    "summary": "Làm agent nghe có vẻ nhanh bằng cách bắt đầu nói sớm và không bao giờ để khoảng lặng chết.",
    "nodes": {
      "caller": {
        "label": "Người gọi",
        "sub": "\"Thuốc tái kê của tôi có chưa?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "viết câu trả lời"
      },
      "chunk": {
        "label": "Bộ chia câu",
        "sub": "gửi đi từng câu"
      },
      "tts": {
        "label": "TTS",
        "sub": "cả câu trả lời một lúc"
      },
      "api": {
        "label": "Hệ thống nhà thuốc",
        "sub": "tra tái kê ≈ 2.5 s"
      },
      "filler": {
        "label": "Âm thanh đệm",
        "sub": "\"Để tôi kiểm tra…\""
      }
    },
    "edges": {
      "c-l": "bản ghi",
      "l-t": "cả câu trả lời",
      "l-ch": "token",
      "ch-t": "câu",
      "t-c": "âm thanh",
      "l-api": "check_refill()",
      "f-c": "phát ngay"
    },
    "steps": [
      {
        "title": "Chờ toàn bộ câu trả lời thì chậm",
        "text": [
          "Đường dây tái kê thuốc của một chuỗi nhà thuốc. Phiên bản đầu đợi toàn bộ câu trả lời của LLM (1.6 s), rồi biến tất cả thành giọng nói (0.8 s). Người gọi không nghe thấy gì trong 2.4 giây sau khi họ ngừng nói.",
          "Người gọi đánh giá tốc độ bằng <b>thời gian ra âm thanh đầu tiên</b>, không phải lúc từ cuối cùng kết thúc."
        ],
        "metrics": [
          {
            "label": "Âm thanh đầu tiên",
            "value": "2.4 s"
          }
        ],
        "flows": [
          "cả văn bản",
          "âm thanh"
        ]
      },
      {
        "title": "Gửi câu đầu tiên ngay khi nó có",
        "text": [
          "Một <b>bộ chia câu</b> đứng giữa LLM và TTS. Nó gom token và chuyển tiếp mỗi câu ngay khi câu đó kết thúc, ở dấu chấm hay dấu hỏi, hoặc ở dấu phẩy sau khoảng chục từ.",
          "Nó không được cắt \"Dr. Patel\" hay \"$12.50\" ở giữa. Câu đầu tiên sẵn sàng sau khoảng 350 ms."
        ],
        "subs": {
          "tts": "mỗi lần một câu"
        },
        "metrics": [
          {
            "label": "Câu đầu sẵn sàng",
            "value": "350 ms"
          }
        ],
        "flows": [
          "token",
          "câu 1"
        ]
      },
      {
        "title": "Streaming TTS vừa tổng hợp vừa nói",
        "text": [
          "Một model TTS streaming bắt đầu gửi âm thanh từ những từ đầu tiên của câu, theo từng frame nhỏ, thay vì dựng xong cả câu trước. Âm thanh bắt đầu khoảng 120 ms sau khi văn bản tới.",
          "Giờ câu trả lời bắt đầu sau khoảng nửa giây, trong khi phần còn lại vẫn đang được viết."
        ],
        "subs": {
          "tts": "stream frame âm thanh",
          "caller": "nghe câu trả lời bắt đầu"
        },
        "metrics": [
          {
            "label": "Âm thanh đầu tiên",
            "value": "2.4 s → ≈ 0.5 s"
          }
        ],
        "flows": [
          "văn bản",
          "âm thanh"
        ]
      },
      {
        "title": "Một lời gọi tool chậm nghĩa là khoảng lặng chết",
        "text": [
          "\"Thuốc tái kê của tôi có chưa?\" cần tra cứu trong hệ thống nhà thuốc, mất khoảng 2.5 giây. LLM không thể trả lời cho đến khi kết quả về.",
          "Trên điện thoại, 2.5 giây im lặng nghe như cuộc gọi bị rớt. Người gọi nói \"A lô?\", điều này lại làm turn detector bối rối."
        ],
        "subs": {
          "caller": "\"…A lô?\""
        },
        "metrics": [
          {
            "label": "Im lặng",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "tra cứu",
          "kết quả"
        ]
      },
      {
        "title": "Lấp khoảng trống bằng một câu tự nhiên",
        "text": [
          "Khi một lời gọi tool bắt đầu và dự kiến mất hơn khoảng một giây, hãy phát một câu ngắn được ghi sẵn: \"Để tôi kiểm tra giúp bạn.\" Nó không tốn thời gian LLM và lấp khoảng chờ một cách trung thực.",
          "Xoay vòng vài câu để không nghe như đọc kịch bản, và nếu tra cứu kéo dài, thêm một câu báo tiến độ như \"Tôi vẫn đang tìm thông tin đó.\""
        ],
        "subs": {
          "caller": "nghe \"Để tôi kiểm tra…\""
        },
        "metrics": [
          {
            "label": "Khoảng lặng chết",
            "value": "2.5 s → 0.3 s"
          }
        ],
        "flows": [
          "câu đệm",
          "tra cứu"
        ]
      },
      {
        "title": "Bắt đầu nghĩ trước khi người gọi nói xong",
        "text": [
          "<b>Speculative generation</b> cho LLM chạy trên bản ghi chưa hoàn chỉnh trong khi endpointing vẫn đang quyết định người gọi đã xong chưa. Nếu họ tiếp tục nói, bản nháp bị bỏ đi.",
          "Nó tiết kiệm thêm 200–300 ms, đổi lại một ít token lãng phí; một bài sau sẽ chỉ khi nào nên giữ hay bỏ bản nháp. Cùng nhau, các mẹo này đưa cascade xuống dưới mục tiêu 800 ms."
        ],
        "takeaway": "Không phải lúc nào bạn cũng làm hệ thống nhanh hơn được, nhưng luôn có thể làm nó bắt đầu nói sớm hơn.",
        "metrics": [
          {
            "label": "Giọng tới giọng",
            "value": "≈ 750 ms"
          },
          {
            "label": "Token thêm",
            "value": "+8%"
          }
        ],
        "flows": [
          "dở dang",
          "nháp",
          "đi"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một voice agent trả lời đúng, nhưng người gọi phàn nàn nó có vẻ chậm. Sinh toàn bộ câu trả lời mất 3 giây. Điều gì giúp ích nhất?",
        "options": [
          "Một model lớn hơn",
          "Chia câu trả lời theo câu và stream vào một TTS streaming",
          "Giảm chất lượng âm thanh",
          "Đợi toàn bộ câu trả lời, rồi nói nhanh hơn"
        ],
        "why": "Tốc độ cảm nhận là thời gian ra âm thanh đầu tiên. Stream câu đầu tiên giúp agent bắt đầu nói sau khoảng nửa giây."
      },
      {
        "q": "Khi nào dùng câu đệm là đúng?",
        "options": [
          "Trước mọi câu trả lời",
          "Khi một lời gọi tool dự kiến mất hơn khoảng một giây",
          "Chỉ khi người gọi tức giận",
          "Thay cho việc trả lời câu hỏi"
        ],
        "why": "Câu đệm che giấu những khoảng chờ thật. Dùng ở mọi lượt thì nghe như robot và còn thêm độ trễ."
      }
    ]
  },
  "voice-latency-speculative-tools": {
    "title": "Đo voice-to-voice, rồi cho các khoảng chờ chạy chồng lên nhau",
    "summary": "Agent của một nhà mạng internet có cảm giác chậm: bấm giờ từ từ cuối cùng của người gọi, khởi động LLM sớm, và đưa các tra cứu chậm ra khỏi đồng hồ.",
    "nodes": {
      "caller": {
        "label": "Người gọi",
        "sub": "\"Mạng nhà tôi bị mất…\""
      },
      "asr": {
        "label": "ASR",
        "sub": "giọng nói → văn bản",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "viết câu trả lời"
      },
      "draft": {
        "label": "Bản nháp",
        "sub": "giữ lại, chưa nói"
      },
      "tts": {
        "label": "TTS",
        "sub": "văn bản → giọng nói",
        "tag": "text to speech"
      },
      "clock": {
        "label": "Voice-to-voice",
        "sub": "từ cuối vào → âm đầu ra"
      },
      "crm": {
        "label": "CRM",
        "sub": "tài khoản + sự cố, ≈ 3 s"
      }
    },
    "edges": {
      "a-l": "văn bản",
      "l-t": "văn bản",
      "l-d": "nháp",
      "d-t": "chốt",
      "l-t2": "văn bản",
      "t-c": "âm thanh",
      "l-crm": "gọi tool",
      "c-crm": "số người gọi"
    },
    "steps": [
      {
        "title": "\"Dashboard ghi 350 ms mà\"",
        "text": [
          "Tổng đài hỗ trợ của một nhà mạng internet nhận 6,000 cuộc gọi mỗi ngày. Dashboard của LLM hiện 350 ms, vậy mà người gọi vẫn liên tục nói \"A lô?\".",
          "Dashboard chỉ đo một giai đoạn. Người gọi cảm nhận <b>độ trễ voice-to-voice</b>: từ âm thanh cuối cùng của người gọi tới âm thanh đầu tiên của agent. Hãy đo nó trên bản ghi âm cuộc gọi, cả hai kênh, không phải bên trong LLM."
        ],
        "subs": {
          "clock": "đo được: ≈ 1,050 ms",
          "llm": "dashboard: 350 ms"
        },
        "metrics": [
          {
            "label": "Dashboard LLM",
            "value": "350 ms"
          },
          {
            "label": "Người gọi chờ",
            "value": "≈ 1,050 ms"
          }
        ],
        "flows": [
          "từ cuối",
          "âm đầu"
        ]
      },
      {
        "title": "Cộng dồn ngân sách, từng giai đoạn",
        "text": [
          "Viết ra một <b>ngân sách độ trễ</b>: endpointing chờ 300 ms im lặng, ASR chốt trong 150, token đầu của LLM mất 350, âm thanh đầu của TTS 150, mạng 100.",
          "Tổng khoảng 1,050 ms so với mục tiêu 800 ms. Để ý phần lớn nhất: 450 ms trôi qua trước khi LLM kịp bắt đầu."
        ],
        "takeaway": "Lập ngân sách cho mọi giai đoạn từ từ cuối tới âm đầu; các phần nhỏ cộng lại thành lớn.",
        "subs": {
          "asr": "endpoint 300 + chốt 150",
          "llm": "token đầu 350 ms",
          "tts": "âm đầu 150 + mạng 100"
        },
        "metrics": [
          {
            "label": "Trước LLM",
            "value": "450 ms"
          },
          {
            "label": "Tổng",
            "value": "≈ 1,050 ms"
          },
          {
            "label": "Mục tiêu",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "âm thanh",
          "văn bản",
          "token",
          "âm thanh"
        ]
      },
      {
        "title": "Khởi động LLM trên bản ghi tạm",
        "text": [
          "Người gọi nói \"Mạng nhà tôi bị mất từ sáng tới giờ.\" ASR đã có những từ đó trong khi endpointing vẫn đang chờ hết 300 ms.",
          "Vậy hãy gửi ngay <b>bản ghi tạm</b> (partial transcript) cho LLM. Nó bắt đầu viết một bản nháp, nhưng chưa nói gì cả: lượt nói chưa được xác nhận."
        ],
        "subs": {
          "caller": "\"…từ sáng tới giờ.\""
        },
        "flows": [
          "bản tạm",
          "nháp"
        ],
        "callout": "nháp: \"Rất tiếc về sự cố. Để tôi kiểm tra đường dây.\""
      },
      {
        "title": "Bản cuối khớp: chốt bản nháp",
        "text": [
          "Lượt nói kết thúc và bản ghi cuối giống hệt bản tạm từng chữ. Bản nháp đã chờ sẵn, nên nó đi thẳng tới TTS: bạn <b>chốt</b> nó.",
          "Công việc của LLM đã chạy chồng lên thời gian chờ endpointing, tiết kiệm khoảng 300 ms cho lượt này."
        ],
        "takeaway": "Đoán trước trong lúc chờ; chỉ nói khi lượt nói đã được xác nhận.",
        "subs": {
          "draft": "cuối = tạm → đã gửi",
          "clock": "đo được: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Voice-to-voice",
            "value": "1,050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "cuối ✓",
          "nháp ✓"
        ]
      },
      {
        "title": "Bản cuối khác: bỏ đi",
        "text": [
          "Cuộc gọi sau: bản tạm là \"Mạng nhà tôi bị mất\", rồi người gọi nói thêm \"…cả đầu thu TV nữa\". Bản cuối không còn khớp, nên bạn <b>bỏ</b> bản nháp và chạy lại LLM trên toàn bộ văn bản.",
          "Lượt đó tốn 1,050 ms như cũ, nhưng không bao giờ trả lời sai. Ở đây khoảng 4 trên 5 lượt khớp, đổi lại tốn thêm khoảng 15% token LLM."
        ],
        "subs": {
          "caller": "\"…cả đầu thu TV nữa.\"",
          "draft": "đã bỏ, chạy lại",
          "clock": "lượt chạy lại: 1,050 ms"
        },
        "metrics": [
          {
            "label": "Nháp được dùng",
            "value": "≈ 80%"
          },
          {
            "label": "Token thêm",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "cuối ✕",
          "chạy lại"
        ]
      },
      {
        "title": "Tra cứu 3 giây, chạy song song",
        "text": [
          "\"Khu tôi có đang bị sự cố không?\" cần tới CRM, mất khoảng 3 s. Chờ nó xong rồi mới nói nghĩa là 3 s im lặng.",
          "Hãy chạy <b>song song</b>: LLM phát ra cùng lúc một câu xác nhận ngắn và lời gọi tool. TTS nói \"Để tôi kiểm tra khu vực của anh chị\" trong lúc CRM làm việc; câu trả lời theo sau khi kết quả về."
        ],
        "subs": {
          "caller": "\"Có sự cố không?\"",
          "clock": "âm đầu ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Im lặng",
            "value": "3 s → ≈ 0.75 s"
          },
          {
            "label": "Có câu trả lời",
            "value": "≈ 3.5 s"
          }
        ],
        "flows": [
          "tra cứu",
          "xác nhận",
          "\"Để tôi kiểm tra…\""
        ]
      },
      {
        "title": "Lấy dữ liệu trước khi họ hỏi",
        "text": [
          "Tốt hơn nữa: cuộc gọi đến kèm số người gọi. Ngay khi cuộc gọi bắt đầu, tra tài khoản và mọi sự cố liên quan, trong lúc agent chào hỏi. Đó là <b>prefetch</b>.",
          "Khi người gọi hỏi, dữ liệu đã nằm sẵn trong context của LLM, nên việc tra cứu tốn 0 s. Hãy nói với khách hàng: bạn chỉ sửa được những gì bạn đo từ tai người gọi."
        ],
        "takeaway": "Đo từ từ cuối của người gọi, rồi chạy chồng: nháp sớm, nói trong lúc tool chạy, lấy dữ liệu trước khi được hỏi.",
        "subs": {
          "crm": "prefetch lúc bắt đầu gọi",
          "clock": "trả lời: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Tra cứu khi được hỏi",
            "value": "3 s → 0 s"
          },
          {
            "label": "Voice-to-voice",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "bắt đầu gọi",
          "tài khoản"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Đội voice agent của một ngân hàng nói độ trễ ổn: nhà cung cấp LLM báo 300 ms. Người gọi vẫn phàn nàn. Bạn đo gì trước tiên?",
        "options": [
          "Số token mỗi giây của LLM",
          "Tổng thời gian sinh toàn bộ câu trả lời",
          "Thời gian từ âm thanh cuối của người gọi tới âm thanh đầu của agent, trên bản ghi âm cuộc gọi",
          "Tỉ lệ lỗi từ (word error rate) của ASR"
        ],
        "why": "Người gọi cảm nhận cả chuỗi (endpointing, ASR, LLM, TTS, mạng). Chỉ độ trễ voice-to-voice mới cho thấy giai đoạn nào ăn hết ngân sách."
      },
      {
        "q": "Với speculative generation, bản tạm là \"Hủy đơn hàng của tôi\" và bản cuối là \"Hủy đơn hàng của tôi và hoàn phí vận chuyển\". Điều gì nên xảy ra?",
        "options": [
          "Nói bản nháp: ý định đã đủ gần",
          "Bỏ bản nháp và chạy lại LLM trên bản ghi cuối",
          "Nói bản nháp, rồi nói thêm câu trả lời thứ hai",
          "Bỏ qua phần từ thêm và giữ bản nháp"
        ],
        "why": "Bản nháp chỉ được dùng khi bản ghi cuối khớp. Khi không khớp, bạn chịu độ trễ bình thường một lần, thay vì trả lời sai câu hỏi."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Viết cho tai nghe: prompt giọng nói và lời gọi tool",
    "summary": "Viết lại một prompt kiểu chat cho đường dây điện thoại, rồi để agent kiểm tra và đặt lịch thật mà không có lượt nói dài, khó nghe hay rủi ro.",
    "nodes": {
      "prompt": {
        "label": "System prompt giọng nói",
        "sub": "viết cho chat",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "viết câu trả lời"
      },
      "cal": {
        "label": "Lịch phòng khám",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Bệnh nhân gọi",
        "sub": "\"Dời lịch cạo vôi sang thứ Sáu được không?\""
      },
      "tts": {
        "label": "TTS",
        "sub": "đọc từng ký tự",
        "tag": "text to speech"
      }
    },
    "edges": {
      "c-l": "bản ghi",
      "l-t": "văn bản trả lời",
      "t-c": "âm thanh"
    },
    "steps": [
      {
        "title": "Câu trả lời kiểu chat, đọc to lên",
        "text": [
          "Quay lại chuỗi nha khoa. Agent của họ vẫn dùng prompt viết cho chat. Khi được hỏi \"Dời lịch cạo vôi sang thứ Sáu được không?\", nó viết 120 từ: một danh sách gạch đầu dòng các khung giờ, một link đặt lịch và \"xem bảng bên dưới\".",
          "Đọc thành tiếng, đó là khoảng 50 giây \"dấu sao, h-t-t-p-s…\". Cuộc gọi điện thoại cần <b>viết cho tai nghe</b>."
        ],
        "metrics": [
          {
            "label": "Câu trả lời",
            "value": "120 từ"
          },
          {
            "label": "Đọc ra",
            "value": "≈ 50 s"
          }
        ],
        "flows": [
          "markdown",
          "âm thanh"
        ],
        "callout": "\"Dấu sao. Thứ Sáu, hai chấm, chín giờ mười lăm. Xem bảng bên dưới…\""
      },
      {
        "title": "Viết lại prompt cho tai nghe",
        "text": [
          "Một <b>system prompt giọng nói</b> đặt ra luật cho lời nói: mỗi lượt một hoặc hai câu ngắn, không danh sách, không markdown hay link, con số viết theo cách người ta nói, và mỗi lần chỉ hỏi một câu.",
          "Cùng câu hỏi, câu trả lời mới: \"Tôi có thứ Sáu lúc chín giờ mười lăm hoặc hai giờ rưỡi chiều. Giờ nào tiện hơn ạ?\" Ngắn gọn, chừng 5 giây."
        ],
        "takeaway": "Cái gì trông đẹp trên màn hình thì nhiều khả năng nghe dở trong cuộc gọi.",
        "subs": {
          "prompt": "ngắn · không list · một câu hỏi",
          "tts": "câu nói đơn giản"
        },
        "metrics": [
          {
            "label": "Câu trả lời",
            "value": "120 → 12 từ"
          },
          {
            "label": "Đọc ra",
            "value": "50 s → 5 s"
          }
        ],
        "flows": [
          "luật",
          "2 câu",
          "âm thanh"
        ],
        "callout": "\"Thứ Sáu lúc chín giờ mười lăm hoặc hai giờ rưỡi. Giờ nào tiện hơn?\""
      },
      {
        "title": "\"Tôi đang nói chuyện với robot à?\"",
        "text": [
          "Người gọi sẽ hỏi. Hãy cho agent một <b>persona</b> trong prompt: một cái tên, giọng ấm áp và ngắn gọn, và một câu trả lời trung thực cho câu hỏi này: \"Tôi là Nova, trợ lý ảo của phòng khám. Tôi có thể đặt lịch giúp anh chị, hoặc nối máy tới quầy lễ tân.\"",
          "Đừng bao giờ để nó tự nhận là người thật. Người gọi phát hiện ra sẽ thấy bị lừa, và một số nơi bắt buộc phải công khai."
        ],
        "subs": {
          "prompt": "+ persona Nova, thật thà khi được hỏi",
          "caller": "\"Tôi đang nói với robot à?\""
        },
        "flows": [
          "robot?",
          "persona"
        ],
        "callout": "\"Tôi là Nova, trợ lý ảo của phòng khám…\""
      },
      {
        "title": "Model gọi tool giữa cuộc gọi",
        "text": [
          "Để tìm khung giờ thật, LLM dùng <b>function calling</b>: thay vì nói, nó phát ra find_slots(date: Friday), và code của bạn chạy nó trên lịch của phòng khám.",
          "Việc tra cứu mất khoảng 1.5 s, nên prompt thêm luật: trước một tool chậm, hãy nói một câu ngắn. Người gọi nghe \"Để tôi xem thứ Sáu.\" thay vì im lặng."
        ],
        "subs": {
          "caller": "nghe \"Để tôi xem thứ Sáu.\""
        },
        "metrics": [
          {
            "label": "Tra cứu",
            "value": "≈ 1.5 s"
          },
          {
            "label": "Khoảng lặng chết",
            "value": "0 s"
          }
        ],
        "flows": [
          "find_slots()",
          "Để tôi xem…",
          "âm thanh"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Giữ kết quả tool thật ngắn",
        "text": [
          "API lịch trả về cả tuần: 40 khung giờ kèm phòng và mã nhân viên, khoảng 3,000 token. LLM đọc hết trước khi nói từ đầu tiên, nên thời gian ra token đầu tăng từ 350 ms lên khoảng 900 ms.",
          "Hãy cắt gọn trong code thành một <b>kết quả tool gọn</b>: 2 khung giờ trống thứ Sáu, khoảng 40 token."
        ],
        "subs": {
          "cal": "trả về 2 giờ trống"
        },
        "metrics": [
          {
            "label": "Kết quả tool",
            "value": "3,000 → 40 token"
          },
          {
            "label": "Token đầu",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3,000 token",
          "40 token"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Đọc kết quả theo cách người ta nói",
        "text": [
          "Tool trả về \"09:15\". Đọc nguyên văn, TTS có thể nói \"không chín hai chấm mười lăm\". Prompt yêu cầu <b>dạng nói</b>: \"chín giờ mười lăm sáng\".",
          "Tương tự với ngày (\"thứ Sáu ngày mười tám\"), giá tiền (\"bốn mươi lăm đô la\") và số điện thoại, đọc lại theo từng nhóm số nhỏ."
        ],
        "subs": {
          "tts": "nói như người thật",
          "caller": "nghe \"chín giờ mười lăm sáng\""
        },
        "flows": [
          "09:15",
          "chín giờ mười lăm",
          "âm thanh"
        ],
        "callout": "\"09:15\" → \"chín giờ mười lăm sáng\""
      },
      {
        "title": "Xác nhận trước khi thay đổi bất cứ gì",
        "text": [
          "Tra khung giờ thì vô hại; đặt lịch thì dời một cuộc hẹn thật. Với các tool có <b>tác dụng phụ</b> (side effects), prompt nói: đọc lại chi tiết và chờ một tiếng \"có\". \"Vậy là thứ Sáu lúc chín giờ mười lăm với bác sĩ Patel. Tôi đặt nhé?\"",
          "Chỉ sau khi nghe \"Có\" thì LLM mới gọi book_slot(). Một chữ \"năm giờ mười lăm\" bị nghe nhầm sẽ được phát hiện trước khi thành một lịch hẹn bị bỏ lỡ."
        ],
        "takeaway": "Nói ngắn, đơn giản và mỗi lần một câu hỏi; lên tiếng trước tool chậm, cắt gọn kết quả, xác nhận trước khi hành động.",
        "subs": {
          "caller": "\"Có, đặt đi.\"",
          "cal": "đã đặt: T6 9:15"
        },
        "metrics": [
          {
            "label": "Đặt lịch khi chưa có \"có\"",
            "value": "0"
          }
        ],
        "flows": [
          "đọc lại",
          "âm thanh",
          "có",
          "book_slot()"
        ],
        "callout": "\"Thứ Sáu lúc chín giờ mười lăm với bác sĩ Patel. Tôi đặt nhé?\""
      }
    ],
    "quiz": [
      {
        "q": "Voice agent của một khách sạn liệt kê cả 6 loại phòng kèm giá trong một lượt, và nhiều người gọi cúp máy giữa chừng. FDE nên thay đổi gì trước tiên?",
        "options": [
          "Dùng giọng TTS nhanh hơn để danh sách kết thúc sớm hơn",
          "Định dạng các loại phòng thành bảng markdown",
          "Prompt cho nó đưa ra hai lựa chọn trong một hai câu, rồi hỏi một câu",
          "Gửi link qua tin nhắn và kết thúc cuộc gọi"
        ],
        "why": "Người nghe không thể lướt hay cuộn. Lượt nói ngắn với vài lựa chọn và một câu hỏi giữ người gọi ở lại trong cuộc trò chuyện."
      },
      {
        "q": "Agent của một nhà thuốc có tool cancel_prescription(). Người gọi nói \"hủy cái thuốc huyết áp\". Điều gì nên xảy ra tiếp theo?",
        "options": [
          "Gọi tool ngay để giữ độ trễ thấp",
          "Đọc lại đơn thuốc nó hiểu là cái nào và chờ một tiếng \"có\", rồi mới gọi tool",
          "Đưa toàn bộ lịch sử đơn thuốc cho model để nó chắc chắn",
          "Yêu cầu người gọi đánh vần tên thuốc từng chữ"
        ],
        "why": "Hành động có tác dụng phụ cần được đọc lại bằng lời và có một tiếng \"có\" rõ ràng; từ nghe nhầm được phát hiện trước khi chúng thay đổi bất cứ thứ gì."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Nhận đúng số, ngày và email qua giọng nói",
    "summary": "Agent của một công ty bảo hiểm đặt lịch kiểm tra nhà qua điện thoại: chuẩn hóa những gì nó nghe, kiểm tra hợp lệ, đọc lại theo từng đoạn, và chỉ sửa đúng phần bị sai.",
    "nodes": {
      "caller": {
        "label": "Chủ nhà",
        "sub": "\"…năm mươi Maple Street\""
      },
      "asr": {
        "label": "ASR",
        "sub": "nghe từ, không nghe giá trị",
        "tag": "speech to text"
      },
      "norm": {
        "label": "Bộ chuẩn hóa",
        "sub": "từ → một định dạng chuẩn"
      },
      "valid": {
        "label": "Bộ kiểm tra",
        "sub": "9 số + số kiểm tra"
      },
      "form": {
        "label": "Form đặt lịch",
        "sub": "hợp đồng · ngày · SĐT · email · địa chỉ"
      },
      "read": {
        "label": "Đọc lại",
        "sub": "agent nhắc lại giá trị"
      },
      "nato": {
        "label": "Bảng chữ cái đánh vần",
        "sub": "B trong Bravo, D trong Delta"
      }
    },
    "edges": {
      "c-a": "giọng nói",
      "a-f": "từ thô",
      "a-n": "từ",
      "n-f": "giá trị",
      "n-v": "giá trị",
      "v-f": "đã kiểm",
      "f-r": "cần xác nhận",
      "r-c": "đọc lại"
    },
    "steps": [
      {
        "title": "Từ thì dễ, giá trị thì khó",
        "text": [
          "Một công ty bảo hiểm nhà đặt khoảng 1,200 lịch kiểm tra hư hại do nước mỗi tuần qua điện thoại. Mỗi lịch cần năm <b>dữ liệu có cấu trúc</b>: số hợp đồng, ngày, số điện thoại, email, địa chỉ.",
          "Phiên bản đầu ghi thẳng các từ ASR nghe được vào form. \"Năm mươi\" thành \"mười lăm\", \"D\" thành \"B\", và khoảng 9% lịch có một trường sai: nhân viên giám định tới nhầm nhà."
        ],
        "metrics": [
          {
            "label": "Lịch kiểm tra / tuần",
            "value": "1,200"
          },
          {
            "label": "Lịch có trường sai",
            "value": "9%"
          }
        ],
        "flows": [
          "năm mươi",
          "mười lăm?"
        ],
        "callout": "\"mười lăm\" hay \"năm mươi\"? \"B\" hay \"D\"?"
      },
      {
        "title": "Biến lời nói thành một định dạng",
        "text": [
          "Một <b>bộ chuẩn hóa</b> biến từ ngữ nói ra thành một giá trị chuẩn. \"Năm linh hai\" thành 502, \"mùng hai\" thành 2, và \"thứ Ba tuần sau\" thành 2026-12-22, theo múi giờ của người gọi, không phải của server.",
          "Cẩn thận: cuộc gọi diễn ra vào thứ Hai ngày 14, nên \"thứ Ba tuần sau\" cũng có thể nghĩa là ngày mai. Cái đó được đưa vào danh sách cần xác nhận."
        ],
        "subs": {
          "form": "ngày: 2026-12-22 (cần xác nhận)"
        },
        "flows": [
          "thứ Ba tuần sau",
          "2026-12-22"
        ],
        "callout": "\"thứ Ba tuần sau\" → 2026-12-22, giờ Chicago"
      },
      {
        "title": "Kiểm tra luật trước khi hỏi người gọi",
        "text": [
          "Một <b>bộ kiểm tra</b> (validator) biết một giá trị thật trông như thế nào. Số hợp đồng có 9 chữ số và số cuối là số kiểm tra, tính từ các số còn lại.",
          "ASR nghe được 502 315 008. Đủ chín chữ số, nhưng số kiểm tra sai, nên agent hỏi lại riêng số hợp đồng, trước khi đặt bất cứ lịch nào."
        ],
        "takeaway": "Để luật bắt những gì chúng bắt được, để người gọi chỉ phải sửa những gì luật không bắt được.",
        "subs": {
          "form": "hợp đồng: hỏi lại"
        },
        "metrics": [
          {
            "label": "Số hợp đồng",
            "value": "số kiểm tra ✕"
          }
        ],
        "flows": [
          "502315008",
          "bị từ chối"
        ],
        "callout": "502 315 008: 9 số ✓ · số kiểm tra ✕"
      },
      {
        "title": "Đọc lại theo từng đoạn",
        "text": [
          "Có những lỗi qua được mọi luật: 415-555-0129 và 415-555-0192 đều là số điện thoại hợp lệ. Vì vậy agent đọc lại giá trị theo cách người ta đọc số, theo <b>từng đoạn</b>: \"Là 4-1-5, 5-5-5, 0-1-9-2, đúng không ạ?\"",
          "Ba nhóm ngắn thì dễ kiểm tra. Mười chữ số trong một hơi thì không."
        ],
        "takeaway": "Đọc lại theo nhóm mà người ta quen dùng, rồi hỏi một câu có/không.",
        "subs": {
          "form": "SĐT: 415-555-0192 ✓",
          "caller": "\"Đúng rồi.\""
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "\"4-1-5, 5-5-5, 0-1-9-2, đúng không?\""
      },
      {
        "title": "Đánh vần để các chữ cái không bị lẫn",
        "text": [
          "Qua điện thoại, B, D, P và T nghe gần như giống nhau. Với email, agent dùng một <b>bảng chữ cái đánh vần</b>: \"D trong Delta, rồi O-K-A-F-O-R, a còng gmail chấm com phải không ạ?\"",
          "Giờ một chữ sai thì dễ nghe ra và dễ chỉ ra. Dùng nó cho email, mã bưu chính và mã tham chiếu, không phải cho mọi từ."
        ],
        "subs": {
          "form": "email: dokafor@gmail.com ✓",
          "caller": "\"Đúng, D trong Delta.\""
        },
        "metrics": [
          {
            "label": "Chữ trong email",
            "value": "\"B\" → \"D\" đã sửa"
          }
        ],
        "flows": [
          "D trong Delta"
        ]
      },
      {
        "title": "\"Không, năm mươi\": chỉ sửa phần đó",
        "text": [
          "Agent đọc lại \"15 Maple Street\". Người gọi nói \"Không, năm mươi.\" Một <b>chỉnh sửa có mục tiêu</b> chỉ thay số nhà và giữ nguyên phần còn lại: \"Vâng, 50 Maple Street.\"",
          "Bắt đầu lại cả địa chỉ, hay cả form, khiến người gọi phải nhắc lại những thứ vốn đã đúng, và người gọi bực mình thì càng dễ nói sai."
        ],
        "subs": {
          "form": "địa chỉ: 15 → 50 Maple St",
          "caller": "\"Không, năm mươi.\""
        },
        "flows": [
          "không, năm mươi",
          "năm mươi",
          "50",
          "50"
        ],
        "callout": "số nhà 15 → 50, giữ tên đường"
      },
      {
        "title": "Xác nhận thứ quan trọng, không phải mọi từ",
        "text": [
          "Mỗi lần đọc lại tốn khoảng 4 giây. Agent chỉ xác nhận những trường mà một lỗi sẽ khiến nhân viên giám định tới sai nơi hoặc sai ngày: hợp đồng, ngày, số điện thoại, email, địa chỉ. \"Trần bếp đang nhỏ nước\" thì chỉ cần ghi lại.",
          "Đó là <b>chính sách xác nhận</b> của bạn, và bạn thống nhất nó với khách hàng ngay từ đầu."
        ],
        "takeaway": "Chuẩn hóa, kiểm tra hợp lệ, đọc lại thứ quan trọng theo từng đoạn, và chỉ sửa đúng phần bị sai.",
        "subs": {
          "form": "5 / 5 trường đã xác nhận",
          "caller": "\"Đúng hết rồi.\""
        },
        "metrics": [
          {
            "label": "Lịch có trường sai",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Đọc lại mỗi cuộc gọi",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "đã kiểm",
          "5 trường",
          "đã xác nhận"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent giao pizza đọc lại \"22 Oak Lane\". Người gọi nói \"Không, Oak Lane East.\" Agent nên làm gì tiếp theo?",
        "options": [
          "Hỏi lại toàn bộ địa chỉ từ đầu",
          "Chỉ đổi tên đường thành \"Oak Lane East\" và đọc lại \"22 Oak Lane East, đúng không ạ?\"",
          "Chuyển cuộc gọi cho người thật",
          "Giữ \"22 Oak Lane\", vì ASR đã nghe rõ"
        ],
        "why": "Chỉ sửa phần người gọi đã đính chính và xác nhận lại. Bắt đầu lại khiến họ phải nhắc lại những gì vốn đã đúng."
      },
      {
        "q": "Agent của một phòng khám lấy số điện thoại gọi lại 10 chữ số. Cách xác nhận tốt nhất là gì?",
        "options": [
          "Bỏ qua, ASR chính xác 95% rồi",
          "Yêu cầu người gọi nói hai lần rồi so sánh",
          "Đọc lại theo nhóm 3-3-4 và hỏi \"đúng không?\"",
          "Đọc nhanh cả mười chữ số trong một hơi"
        ],
        "why": "Nhóm ngắn khớp với cách người ta nói và nhớ số, nên một chữ số sai sẽ nổi bật. Một số điện thoại sai vẫn qua được mọi kiểm tra định dạng."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Cuộc gọi dài: trạng thái, chuyển giao và kết thúc cuộc gọi",
    "summary": "Giữ cuộc gọi 20 phút vẫn nhanh nhờ một state object nhỏ, chuyển state đó qua mỗi lần chuyển giao, và kết thúc cuộc gọi đúng lúc.",
    "nodes": {
      "caller": {
        "label": "Người gọi",
        "sub": "\"Khách sạn ở Lisbon hủy phòng của tôi\""
      },
      "triage": {
        "label": "Agent phân loại",
        "sub": "tìm ra nhu cầu"
      },
      "hist": {
        "label": "Bản ghi",
        "sub": "lượt 1–3 · 3,500 token"
      },
      "state": {
        "label": "Trạng thái cuộc gọi",
        "sub": "đã xác minh ✓ · mã TQ8K2P · khách sạn hủy · đã xem chính sách"
      },
      "billing": {
        "label": "Agent thanh toán",
        "sub": "khoản phí, hóa đơn"
      },
      "refunds": {
        "label": "Agent hoàn tiền",
        "sub": "chính sách hoàn tiền + tool"
      },
      "human": {
        "label": "Nhân viên thật",
        "sub": "ca ngoài chính sách"
      },
      "end": {
        "label": "Kết thúc cuộc gọi",
        "sub": "chào, rồi cúp máy"
      }
    },
    "edges": {
      "c-t": "giọng nói",
      "h-t": "toàn bộ lịch sử",
      "t-s": "cập nhật",
      "t-r": "chuyển giao + state",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Hai mươi phút, tám mươi lượt",
        "text": [
          "Voice agent của một trang đặt phòng du lịch nhận 3,000 cuộc gọi mỗi ngày. Phần lớn kéo dài 3 phút, nhưng một khách sạn bị hủy có thể mất 20 phút: khoảng 80 <b>lượt nói</b>, và mỗi lượt là một lần gọi LLM mới.",
          "Phiên bản đầu gửi toàn bộ bản ghi kèm mỗi lượt. Ở phút đầu tiên, với 3,500 token chỉ dẫn và hội thoại, như vậy vẫn ổn."
        ],
        "metrics": [
          {
            "label": "Cuộc gọi dài",
            "value": "≈ 20 phút"
          },
          {
            "label": "Prompt",
            "value": "3,500 token"
          }
        ],
        "flows": [
          "lượt 3",
          "lịch sử"
        ]
      },
      {
        "title": "Phút 18: chậm, đắt, hay quên",
        "text": [
          "Tới lượt 70, prompt mang theo mọi lời nói và mọi kết quả tool: khoảng 12,000 token. Thời gian ra token đầu tụt từ 350 xuống khoảng 700 ms, và mỗi lượt tốn gấp hơn ba lần.",
          "Tệ hơn, các dữ kiện quan trọng bị chôn ở giữa. Agent hỏi mã đặt phòng lần thứ hai. Đó là <b>context bloat</b> (phình context)."
        ],
        "subs": {
          "hist": "lượt 1–70 · 12,000 token"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 token"
          },
          {
            "label": "Token đầu",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k token"
        ],
        "callout": "\"Cho tôi xin mã đặt phòng được không?\" (lần nữa)"
      },
      {
        "title": "Giữ dữ kiện trong một state object",
        "text": [
          "Cho cuộc gọi một <b>state object</b>: một bản ghi nhỏ có cấu trúc mà agent cập nhật qua một tool mỗi khi một dữ kiện được chốt. Nó nằm ở đầu mỗi prompt, đầy đủ, khoảng 150 token.",
          "Đã xác minh hay chưa, mã đặt phòng, vấn đề, các bước đã làm: không còn dữ kiện quan trọng nào chỉ nằm trong bản ghi nữa."
        ],
        "metrics": [
          {
            "label": "Kích thước state",
            "value": "≈ 150 token"
          }
        ],
        "flows": [
          "mã TQ8K2P"
        ]
      },
      {
        "title": "Tóm tắt các lượt cũ",
        "text": [
          "Giờ gộp các lượt cũ thành một <b>bản tóm tắt cuốn chiếu</b> (rolling summary) vài câu và chỉ giữ nguyên văn 6 lượt gần nhất. State đã giữ các dữ kiện, nên mất rất ít.",
          "Prompt ngừng tăng ở khoảng 4,000 token. Ở phút 18, token đầu vẫn ra trong khoảng 380 ms, và lượt nào cũng tốn như nhau."
        ],
        "takeaway": "Trong một cuộc gọi dài, prompt nên giữ phẳng, không phình ra theo từng lượt.",
        "subs": {
          "hist": "tóm tắt + 6 lượt cuối"
        },
        "labels": {
          "h-t": "tóm tắt + 6 lượt"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 → 4,000"
          },
          {
            "label": "Token đầu",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "tóm tắt"
        ]
      },
      {
        "title": "Chuyển giao mà không bắt đầu lại",
        "text": [
          "Agent phân loại chỉ định tuyến: câu hỏi thanh toán sang agent thanh toán, hoàn tiền sang agent hoàn tiền, ca ngoài chính sách sang người thật. Đây là hoàn tiền, nên nó thực hiện <b>chuyển giao</b> (handoff) và chuyển kèm state.",
          "Agent hoàn tiền mở đầu bằng chính các dữ kiện của người gọi. Không ai phải nhắc lại gì. Một nhân viên thật cũng sẽ nhận cùng state đó, như bản tóm tắt khi chuyển máy có giới thiệu (warm transfer)."
        ],
        "takeaway": "Chuyển giao mang theo state, để người gọi không bao giờ phải nói một điều hai lần.",
        "subs": {
          "refunds": "biết mã TQ8K2P"
        },
        "metrics": [
          {
            "label": "Câu hỏi lặp lại",
            "value": "0"
          }
        ],
        "flows": [
          "state"
        ],
        "callout": "\"Tôi thấy khách sạn ở Lisbon đã hủy phòng. Mình hoàn €412 nhé.\""
      },
      {
        "title": "\"Còn gì nữa không ạ?\" \"Không, cảm ơn.\"",
        "text": [
          "Khoản hoàn €412 đã được xác nhận. Agent hỏi \"Còn gì nữa không ạ?\", người gọi nói \"Không, cảm ơn.\" Mục tiêu đã xong và không còn gì dang dở: <b>phát hiện kết thúc cuộc gọi</b> nói lời chào, rồi gọi end_call.",
          "Cũng cúp máy sau hai lần hỏi \"Anh chị còn đó không?\" mà không ai trả lời, hoặc sau một lời cảnh báo về hành vi lăng mạ. Không bao giờ cúp giữa chừng một tác vụ, như khi khoản hoàn tiền vẫn đang được gửi đi."
        ],
        "takeaway": "Cuộc gọi dài vẫn nhanh nhờ state nhỏ và bản tóm tắt, mỗi lần chuyển giao mang theo state, và cuộc gọi chỉ kết thúc khi việc đã xong.",
        "subs": {
          "state": "mã TQ8K2P · hoàn €412 ✓ · không còn gì",
          "caller": "\"Không, cảm ơn. Chào nhé!\""
        },
        "metrics": [
          {
            "label": "Độ dài cuộc gọi",
            "value": "19 phút"
          },
          {
            "label": "Hoàn tiền",
            "value": "€412 ✓"
          }
        ],
        "flows": [
          "lời chào"
        ],
        "callout": "\"Hôm nay tôi còn giúp được gì nữa không ạ?\""
      }
    ],
    "quiz": [
      {
        "q": "Voice agent của một ngân hàng xử lý các cuộc gọi vay mua nhà dài 25 phút. Tới phút 20, nó trả lời chậm và hỏi lại ngày sinh mà nó đã kiểm tra rồi. Cách sửa tốt nhất là gì?",
        "options": [
          "Đổi sang model có context window lớn hơn",
          "Giữ các dữ kiện đã chốt trong một state object và tóm tắt các lượt cũ",
          "Rút ngắn lời chào",
          "Yêu cầu người gọi giữ cuộc gọi dưới 10 phút"
        ],
        "why": "Window lớn hơn vẫn để prompt phình ra và dữ kiện bị lạc ở giữa. State nhỏ cộng bản tóm tắt cuốn chiếu giữ prompt phẳng và dữ kiện luôn ở trên cùng."
      },
      {
        "q": "Một người gọi nhà thuốc nói \"Không, vậy thôi\" trong khi agent vẫn đang gửi đơn tái kê thuốc của họ. Agent nên làm gì?",
        "options": [
          "Cúp máy ngay: người gọi đã nói xong rồi",
          "Chuyển cuộc gọi cho người thật",
          "Gửi xong đơn, xác nhận đã thành công, rồi chào và kết thúc cuộc gọi",
          "Cứ hỏi \"còn gì nữa không?\" cho tới khi hết thời gian im lặng thì cuộc gọi tự kết thúc"
        ],
        "why": "Chỉ kết thúc cuộc gọi khi mục tiêu đã xong và người gọi không còn gì khác. Không bao giờ cúp máy giữa chừng một tác vụ."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Tinh chỉnh tai và miệng cho thế giới của khách hàng",
    "summary": "Đường dây tái kê thuốc của một nhà thuốc nghe nhầm tên thuốc, đọc sai tên, gặp khó trong xe hơi và với người gọi nói tiếng Tây Ban Nha; năm cách sửa có mục tiêu, mỗi cách đều được đo.",
    "nodes": {
      "noise": {
        "label": "Lọc tiếng ồn",
        "sub": "cắt tiếng máy + đường phố"
      },
      "caller": {
        "label": "Người gọi",
        "sub": "\"Refill my Xeljanz\""
      },
      "asr": {
        "label": "ASR",
        "sub": "nghe: \"sell jeans\"",
        "tag": "speech to text"
      },
      "boost": {
        "label": "Danh sách boost",
        "sub": "2,400 tên thuốc"
      },
      "llm": {
        "label": "LLM",
        "sub": "tìm đơn tái kê"
      },
      "lang": {
        "label": "Nhận dạng ngôn ngữ",
        "sub": "ngôn ngữ nào?"
      },
      "tts": {
        "label": "TTS",
        "sub": "giọng tiếng Anh",
        "tag": "text to speech"
      },
      "lex": {
        "label": "Từ điển phát âm",
        "sub": "180 mục"
      },
      "tests": {
        "label": "Bộ test cuộc gọi thật",
        "sub": "300 cuộc, kiểm tay"
      }
    },
    "edges": {
      "c-a": "âm thanh",
      "c-n": "âm thanh thô",
      "n-a": "đã lọc",
      "a-l": "văn bản",
      "l-t": "trả lời",
      "t-c": "giọng nói",
      "s-a": "test WER"
    },
    "steps": [
      {
        "title": "\"Refill my sell jeans\"",
        "text": [
          "Đường dây tái kê thuốc của một chuỗi nhà thuốc nhận 3,000 cuộc gọi mỗi ngày. Một người gọi nói \"Refill my Xeljanz\"; ASR ghi thành \"refill my sell jeans\", và LLM không tìm thấy thuốc nào như vậy.",
          "<b>Word error rate</b> (WER) đếm các từ sai, thiếu và thừa. Tính chung là 6%, trông có vẻ ổn. Chỉ riêng tên thuốc thì là 32%."
        ],
        "takeaway": "Đo WER trên những từ quan trọng, không chỉ tính chung.",
        "metrics": [
          {
            "label": "WER, mọi từ",
            "value": "6%"
          },
          {
            "label": "WER, tên thuốc",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Boost chính từ ngữ của khách hàng",
        "text": [
          "<b>Keyword boosting</b> đưa cho ASR một danh sách từ nên ưu tiên khi âm thanh gần giống: ở đây là 2,400 tên thuốc trong danh mục của chuỗi. Hãy xin khách hàng danh sách đó ngay tuần đầu.",
          "WER trên tên thuốc giảm từ 32% xuống 7%. Đừng boost quá mạnh: \"Nexium\" bắt đầu xuất hiện khi người gọi nói \"next one\"."
        ],
        "subs": {
          "asr": "nghe: \"Xeljanz\""
        },
        "metrics": [
          {
            "label": "WER, tên thuốc",
            "value": "32% → 7%"
          },
          {
            "label": "\"Nexium\" nhận nhầm",
            "value": "theo dõi"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Giờ tới lượt cái miệng nói sai",
        "text": [
          "Agent trả lời \"Your Xeljanz is ready\" và đọc thành \"ex-EL-jans\". Người gọi biết loại thuốc này sẽ mất lòng tin.",
          "Một <b>từ điển phát âm</b> chỉ cho TTS cách đọc những từ khó, bằng cách viết lại cách đọc hoặc bằng âm vị: \"Xeljanz\" → \"ZEL-jans\", họ \"Nguyen\" → \"win\", \"Rx\" → \"prescription\"."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "đọc \"ZEL-jans\""
        },
        "metrics": [
          {
            "label": "Tên đọc đúng",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "viết lại",
          "ZEL-jans"
        ]
      },
      {
        "title": "Người gọi từ trong xe hơi",
        "text": [
          "Khoảng 1 trên 4 cuộc gọi đến từ xe hơi hoặc đường phố đông đúc. Ở những cuộc gọi đó, WER vọt lên 18%: tiếng máy xe và xe cộ lấn mất các phụ âm.",
          "<b>Khử tiếng ồn</b> trước ASR loại bỏ tiếng nền đều đều và giữ lại giọng nói. Trong xe, WER giảm còn 10%. Bộ lọc quá mạnh sẽ xén mất những từ nói nhỏ, nên hãy kiểm tra trên cuộc gọi thật."
        ],
        "subs": {
          "caller": "\"Refill my Nexium\" (đang lái xe)"
        },
        "metrics": [
          {
            "label": "Gọi từ xe hơi",
            "value": "≈ 25%"
          },
          {
            "label": "WER trong xe",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "giọng + máy xe",
          "giọng"
        ]
      },
      {
        "title": "Chọn ASR dựa trên người gọi của khách hàng",
        "text": [
          "Benchmark công khai phần lớn là giọng nói chuẩn, sạch. Hãy dựng một <b>bộ test cuộc gọi thật</b>: 300 cuộc gọi đã có sự đồng ý từ chính những người gọi thật, có giọng Tây Ban Nha, Việt và Caribbean, có xe hơi và tiếng ồn đường phố, được chép lại bằng tay.",
          "Model A đứng đầu bảng xếp hạng công khai nhưng ở đây đạt 14%. Model B đạt 9%. Bạn chọn B."
        ],
        "takeaway": "Chọn model theo WER trên người gọi của khách hàng, không theo bảng xếp hạng.",
        "subs": {
          "asr": "model B · 9% WER"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "14% WER"
          },
          {
            "label": "Model B",
            "value": "9% WER"
          }
        ],
        "flows": [
          "A: 14%",
          "B: 9%"
        ]
      },
      {
        "title": "\"¿Hablas español?\"",
        "text": [
          "Giữa cuộc gọi, một người hỏi \"¿Hablas español?\". <b>Nhận dạng ngôn ngữ</b> (language identification) nhận ra tiếng Tây Ban Nha trong một hai giây, ở đầu cuộc gọi hoặc ở lúc chuyển ngôn ngữ như thế này.",
          "Nó chuyển cả ba cùng lúc: ASR tiếng Tây Ban Nha, một chỉ dẫn cho LLM trả lời bằng tiếng Tây Ban Nha, một giọng TTS tiếng Tây Ban Nha. Chỉ chuyển ASR thôi thì agent hiểu tiếng Tây Ban Nha nhưng lại trả lời bằng tiếng Anh."
        ],
        "subs": {
          "caller": "\"¿Hablas español?\"",
          "asr": "model tiếng TBN",
          "llm": "trả lời tiếng TBN",
          "tts": "giọng tiếng TBN"
        },
        "metrics": [
          {
            "label": "Nhận + chuyển",
            "value": "≈ 1.5 s"
          }
        ],
        "flows": [
          "¿español?",
          "es",
          "es",
          "es"
        ]
      },
      {
        "title": "Đã tinh chỉnh cho khách hàng này",
        "text": [
          "Giờ cùng cuộc gọi đó chạy trơn tru từ đầu tới cuối: nghe đúng, đọc đúng, trong xe hơi, bằng tiếng Tây Ban Nha. Mọi cách sửa đều đến từ dữ liệu chỉ khách hàng có: danh mục của họ, tên của họ, giọng của những người gọi cho họ.",
          "Hãy nói với họ điều đó ngay từ đầu, và xin danh sách từ cùng các cuộc gọi mẫu trong tuần đầu tiên."
        ],
        "takeaway": "Tai và miệng chung chung sẽ hỏng ở tên riêng. Tinh chỉnh chúng bằng từ ngữ, giọng nói và tiếng ồn của khách hàng, và đo từng cách sửa.",
        "subs": {
          "caller": "\"Refill my Xeljanz\"",
          "asr": "model B + danh sách boost",
          "llm": "tìm đơn tái kê",
          "tts": "đúng tên, đúng ngôn ngữ",
          "lang": "Anh hoặc Tây Ban Nha"
        },
        "metrics": [
          {
            "label": "WER, tên thuốc",
            "value": "7%"
          },
          {
            "label": "WER, cuộc gọi thật",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "văn bản",
          "trả lời",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent của một tập đoàn khách sạn có WER chung 5%, nhưng cứ nghe tên resort \"Casa Lumbre\" thành \"cause a lumber\". Bạn thử gì trước?",
        "options": [
          "Đổi sang LLM lớn hơn",
          "Boost tên các cơ sở trong ASR và đo WER trên chính những tên đó",
          "Thêm \"Casa Lumbre\" vào từ điển phát âm của TTS",
          "Tăng mức khử tiếng ồn"
        ],
        "why": "Nghe nhầm là vấn đề của ASR: boost các từ chuyên ngành, rồi đo WER trên đúng những từ đó. Từ điển phát âm chỉ sửa cách agent nói."
      },
      {
        "q": "Agent của một phòng khám hiểu hoàn hảo người gọi nói tiếng Tây Ban Nha, nhưng trả lời họ bằng tiếng Anh với giọng tiếng Anh. Sai ở đâu?",
        "options": [
          "Nhận dạng ngôn ngữ không phát hiện được tiếng Tây Ban Nha",
          "Từ điển phát âm không có từ tiếng Tây Ban Nha",
          "Chỉ ASR được chuyển; chỉ dẫn cho LLM và giọng TTS cũng phải chuyển theo",
          "Danh sách boost cần tên thuốc tiếng Tây Ban Nha"
        ],
        "why": "Chuyển ngôn ngữ là một quyết định áp dụng cho cả ASR, LLM và TTS cùng lúc. Agent hiểu được, nghĩa là việc phát hiện đã chạy; phần còn lại của chuỗi chưa được chuyển."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Từ đường dây điện thoại đến production: SIP, chuyển giao, eval",
    "summary": "Kết nối agent với cuộc gọi điện thoại thật, chuyển cho người kèm bối cảnh, và đo lường nó trên production.",
    "nodes": {
      "caller": {
        "label": "Tài xế sau va chạm",
        "sub": "gọi đường dây bồi thường"
      },
      "carrier": {
        "label": "Nhà mạng",
        "sub": "SIP trunk"
      },
      "media": {
        "label": "Media gateway",
        "sub": "âm thanh ĐT ↔ stream agent"
      },
      "agent": {
        "label": "Voice agent",
        "sub": "ASR · LLM · TTS + tool"
      },
      "human": {
        "label": "Giám định viên",
        "sub": "nhận cuộc gọi + tóm tắt"
      },
      "sim": {
        "label": "Người gọi giả lập",
        "sub": "500 persona test"
      },
      "evals": {
        "label": "Eval + chỉ số",
        "sub": "mọi cuộc gọi đều chấm"
      },
      "trace": {
        "label": "Trace cuộc gọi",
        "sub": "âm thanh + văn bản + thời gian"
      }
    },
    "edges": {
      "c-ca": "gọi",
      "ca-m": "SIP + RTP",
      "m-a": "âm thanh",
      "a-h": "warm transfer",
      "s-ca": "gọi test",
      "a-e": "bản ghi",
      "e-t": "đi sâu"
    },
    "steps": [
      {
        "title": "Một cuộc gọi đến agent của bạn như thế nào",
        "text": [
          "Một công ty bảo hiểm xe muốn có agent trên đường dây nóng bồi thường: 4,000 cuộc gọi mỗi ngày, nhiều cuộc từ bên lề đường. Cuộc gọi đi từ mạng điện thoại tới một nhà mạng, nơi chuyển tiếp nó tới hệ thống của bạn qua <b>SIP</b>.",
          "SIP là phần báo hiệu: ai đang gọi, dùng định dạng âm thanh nào, cúp máy. Bản thân âm thanh đi riêng dưới dạng các gói <b>RTP</b>, mỗi gói mang 20 ms âm thanh."
        ],
        "metrics": [
          {
            "label": "Cuộc gọi / ngày",
            "value": "4,000"
          },
          {
            "label": "Âm thanh ĐT",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "đổ chuông",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Bắc cầu âm thanh điện thoại tới agent",
        "text": [
          "Media gateway biến âm thanh điện thoại băng hẹp thành luồng mà ASR của bạn cần, và biến âm thanh TTS ngược lại thành RTP. Nó cũng chuyển các phím bấm (DTMF) thành sự kiện sạch.",
          "Với số hợp đồng 12 chữ số, \"vui lòng bấm trên bàn phím\" thắng nhận dạng giọng nói bên lề đường lộng gió."
        ],
        "flows": [
          "âm thanh",
          "âm thanh"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Chuyển cho người, kèm bối cảnh",
        "text": [
          "Tài xế nhắc rằng một hành khách bị thương. Chính sách nói thương tích phải chuyển cho người. Agent gọi tool chuyển máy và thực hiện <b>warm transfer</b>: nó đưa giám định viên vào cuộc gọi và gửi bản tóm tắt lên màn hình của họ trước.",
          "Tên, hợp đồng, vị trí, phương tiện, thương tích được báo, những gì đã thu thập. Tài xế không bao giờ phải kể lại câu chuyện."
        ],
        "metrics": [
          {
            "label": "Chuyển máy có tóm tắt",
            "value": "100%"
          }
        ],
        "flows": [
          "gọi + tóm tắt"
        ],
        "callout": "HĐ 40-17… · I-95 lối ra 12 · 1 hành khách bị thương"
      },
      {
        "title": "Kiểm thử bằng người gọi giả lập trước khi ra mắt",
        "text": [
          "Trước go-live, 500 người gọi giả lập gọi vào qua đường điện thoại thật: một tài xế tức giận, một giọng địa phương nặng, tiếng ồn xa lộ, một người đọc sai số hợp đồng.",
          "Một LLM judge chấm từng bản ghi so với kết quả mong đợi. Lượt chạy đầu đạt 87%, và các ca thất bại trở thành danh sách cần sửa."
        ],
        "metrics": [
          {
            "label": "Tỷ lệ đạt giả lập",
            "value": "87%"
          }
        ],
        "flows": [
          "gọi",
          "chấm"
        ]
      },
      {
        "title": "Đo những gì quan trọng trên production",
        "text": [
          "Khi chạy thật, đội theo dõi vài con số mỗi ngày: tỷ lệ hoàn thành tác vụ (mở hồ sơ bồi thường đúng), tỷ lệ chuyển máy, độ trễ giọng tới giọng ở p50 và p95, số lần ngắt lời mỗi cuộc gọi, và chi phí mỗi phút.",
          "p95 quan trọng hơn trung bình: 1 cuộc gọi chậm nhất trong 20 cuộc là nơi người gọi cúp máy."
        ],
        "metrics": [
          {
            "label": "Hoàn thành tác vụ",
            "value": "91%"
          },
          {
            "label": "Tỷ lệ chuyển máy",
            "value": "18%"
          },
          {
            "label": "Độ trễ p95",
            "value": "1.1 s"
          },
          {
            "label": "Chi phí / phút",
            "value": "$0.09"
          }
        ],
        "flows": [
          "gọi"
        ]
      },
      {
        "title": "Debug một cuộc gọi tệ từ trace của nó",
        "text": [
          "Một hồ sơ bồi thường được mở cho xe \"Kia Nero\". Trace của cuộc gọi đó cho thấy, từng lượt, âm thanh, ASR đã nghe gì, LLM đã thấy gì và làm gì, và mỗi bước mất bao lâu.",
          "Nguyên nhân: ASR không biết tên dòng xe. Cách sửa: tăng trọng số tên xe trong từ vựng ASR và xác nhận lại các dữ kiện then chốt (\"một chiếc Kia Niro 2021, đúng không ạ?\")."
        ],
        "takeaway": "Voice agent là một hệ thống điện thoại cộng một AI: hãy lên kế hoạch cho telephony, chuyển giao cho người và eval ngay từ ngày đầu.",
        "flows": [
          "cuộc 7731"
        ],
        "callout": "lượt 6 · ASR: \"Kia Nero\" ✕"
      }
    ],
    "quiz": [
      {
        "q": "Trong một cuộc gọi tới voice agent, SIP và RTP mỗi cái mang gì?",
        "options": [
          "SIP mang âm thanh, RTP mang bản ghi",
          "SIP thiết lập và kết thúc cuộc gọi; RTP mang các gói âm thanh",
          "Cả hai đều mang âm thanh ở các codec khác nhau",
          "SIP dành cho di động, RTP dành cho điện thoại bàn"
        ],
        "why": "SIP là báo hiệu (ai, như thế nào, cúp máy). RTP mang âm thanh thật trong các gói nhỏ có định thời."
      },
      {
        "q": "Điều gì khiến việc chuyển cho người là \"warm\" thay vì \"cold\"?",
        "options": [
          "Nó diễn ra nhanh hơn",
          "Người nhận có bối cảnh (một bản tóm tắt) trước hoặc ngay khi người gọi tham gia, nên người gọi không phải lặp lại",
          "Agent ở lại trên đường dây mãi mãi",
          "Người gọi bị cho chờ máy trước"
        ],
        "why": "Giá trị của warm transfer là việc chuyển giao bối cảnh. Cold transfer chỉ đơn giản là chuyển cuộc gọi."
      }
    ]
  },
  "voice-telephony-features": {
    "title": "Tính năng riêng của điện thoại: bàn phím, gọi ra, hộp thư thoại",
    "summary": "Agent của chuỗi nha khoa trả lời các số điện thoại thật, nhận số thẻ qua bàn phím, gọi nhắc lịch cho bệnh nhân đúng quy định, và phân biệt người thật với hộp thư thoại.",
    "nodes": {
      "patient": {
        "label": "Bệnh nhân",
        "sub": "trên điện thoại di động"
      },
      "number": {
        "label": "Số phòng khám",
        "sub": "trên mọi quảng cáo",
        "tag": "số điện thoại"
      },
      "provider": {
        "label": "Nhà cung cấp thoại",
        "sub": "sở hữu số",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Voice agent",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Dịch vụ thanh toán",
        "sub": "chứng nhận PCI"
      },
      "rules": {
        "label": "Luật quay số",
        "sub": "đồng ý · DNC · giờ"
      },
      "list": {
        "label": "Danh sách nhắc lịch",
        "sub": "1,500 lịch ngày mai"
      },
      "amd": {
        "label": "Bộ nhận máy",
        "sub": "nghe ≈ 3 s đầu tiên",
        "tag": "AMD"
      },
      "vm": {
        "label": "Hộp thư thoại",
        "sub": "lời chào + tiếng bíp"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "media stream",
      "p-pay": "số thẻ",
      "pay-a": "kết quả",
      "l-r": "bệnh nhân",
      "r-a": "được gọi",
      "c-amd": "lời đầu",
      "amd-p": "kết luận",
      "vm-amd": "lời chào"
    },
    "steps": [
      {
        "title": "Một bệnh nhân gọi tới phòng khám",
        "text": [
          "Chuỗi nha khoa muốn agent của họ trực trên các số điện thoại thật của phòng khám. Một bệnh nhân gọi tới. Số điện thoại nằm ở một nhà cung cấp dịch vụ thoại, bên đó trả lời cuộc gọi và mở một <b>media stream</b> qua WebSocket tới agent của bạn.",
          "Thứ đến tay bạn: âm thanh điện thoại 8 kHz chia thành từng đoạn 20 ms, theo cả hai chiều. Phần ống nước SIP và RTP nằm bên phía nhà cung cấp."
        ],
        "metrics": [
          {
            "label": "Cuộc gọi / tuần",
            "value": "9,000"
          },
          {
            "label": "Âm thanh",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "đổ chuông",
          "cuộc gọi",
          "âm thanh",
          "trả lời"
        ]
      },
      {
        "title": "\"Bấm phím 2 để thanh toán hóa đơn\"",
        "text": [
          "Agent đưa ra một lối tắt: \"Anh chị cứ nói điều mình cần, hoặc bấm phím 2 để thanh toán hóa đơn.\" Bệnh nhân bấm 2. Âm bấm phím đó không được gửi tới ASR: nhà cung cấp nhận ra nó và gửi một <b>sự kiện DTMF</b> trên stream.",
          "Agent nhận được chữ số dưới dạng dữ liệu, không phải một phỏng đoán. Không nhầm \"hai\" với \"hay\", không có tiếng ồn từ bếp."
        ],
        "metrics": [
          {
            "label": "Phím bấm",
            "value": "chính xác"
          },
          {
            "label": "Cần ASR",
            "value": "không"
          }
        ],
        "flows": [
          "phím 2",
          "phím 2",
          "sự kiện"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Số thẻ đi vòng qua AI",
        "text": [
          "Hóa đơn là $85. Agent nói \"Anh chị bấm số thẻ, rồi bấm #.\" Trong mấy giây đó, nhà cung cấp gửi thẳng các âm bấm phím tới một dịch vụ thanh toán: <b>thu thập bảo mật</b> (secure capture).",
          "LLM, bản ghi và file ghi âm chỉ thấy \"••••\". Agent nhận lại \"đã thanh toán, thẻ đuôi 4242\". Hãy nói với khách hàng: AI nằm ngoài phạm vi audit dữ liệu thẻ."
        ],
        "takeaway": "Bí mật đi qua bàn phím, và số bấm phím có thể đi vòng qua model.",
        "subs": {
          "agent": "thấy: thẻ đuôi 4242"
        },
        "metrics": [
          {
            "label": "Hóa đơn",
            "value": "$85"
          },
          {
            "label": "Số thẻ trong bản ghi",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "đã trả ✓"
        ]
      },
      {
        "title": "Gọi ra, đúng quy định",
        "text": [
          "Tiếp theo, các phòng khám muốn gọi nhắc lịch trước một ngày: 1,500 cuộc mỗi ngày. Trước mỗi <b>cuộc gọi ra</b> có một bước kiểm tra luật: bệnh nhân đã đồng ý nhận cuộc gọi, không nằm trong danh sách không-gọi (do-not-call), và đang là 9 giờ sáng–8 giờ tối theo giờ của họ.",
          "Hôm nay có 120 số bị loại. Luật mỗi nước một khác, nên đội pháp lý của khách hàng phải duyệt các luật này."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1,500 · 120 bị chặn"
        },
        "metrics": [
          {
            "label": "Cần gọi",
            "value": "1,500"
          },
          {
            "label": "Bị chặn",
            "value": "120"
          },
          {
            "label": "Đã quay số",
            "value": "1,380"
          }
        ],
        "flows": [
          "1,500",
          "1,380 OK"
        ]
      },
      {
        "title": "Người hay máy? Quyết định trong 3 giây",
        "text": [
          "Agent quay số và có ai đó nhấc máy. <b>Phát hiện máy trả lời tự động</b> (AMD) nghe khoảng 3 s đầu tiên. Người thật nói một tiếng \"A lô?\" ngắn rồi chờ. Bản ghi âm thì nói liền 10 s trở lên không ngừng, rồi kêu bíp.",
          "Ở đây: \"A lô?\", rồi im lặng. Là người thật, nên agent nói ngay; dừng lâu là người ta cúp máy."
        ],
        "subs": {
          "amd": "\"A lô?\" ngắn + dừng"
        },
        "metrics": [
          {
            "label": "Quyết định",
            "value": "≈ 3 s"
          },
          {
            "label": "Kết luận",
            "value": "người thật"
          }
        ],
        "flows": [
          "quay số",
          null,
          null,
          "\"A lô?\"",
          "người thật"
        ]
      },
      {
        "title": "Là máy: chờ tiếng bíp, nói ngắn gọn",
        "text": [
          "Khoảng 1 trên 3 cuộc gọi rơi vào hộp thư thoại. Nói đè lên lời chào sẽ làm tin nhắn bị cắt, nên bộ nhận dạng chờ <b>tiếng bíp</b>, rồi agent để lại một tin nhắn 15 giây.",
          "Ai trong nhà cũng có thể nghe được: chỉ nói giờ hẹn và số gọi lại, không bao giờ nói về việc điều trị."
        ],
        "subs": {
          "amd": "lời chào 12 s + bíp",
          "vm": "\"Hẹn mai 10:30, gọi lại nhé\""
        },
        "metrics": [
          {
            "label": "Hộp thư thoại",
            "value": "≈ 1 / 3"
          },
          {
            "label": "Tin nhắn",
            "value": "15 s"
          }
        ],
        "flows": [
          "lời chào",
          "máy",
          "tin nhắn"
        ]
      },
      {
        "title": "Một agent, mọi tính năng điện thoại",
        "text": [
          "Tổng hợp lại: cuộc gọi đến đi vào dưới dạng media stream, bàn phím lo menu và số thẻ, cuộc gọi nhắc lịch tôn trọng sự đồng ý và khung giờ, và hộp thư thoại nhận một tin nhắn ngắn, kín đáo.",
          "Sau một tháng, các phòng khám thấy tỉ lệ bỏ hẹn giảm từ khoảng 14% xuống 9%. Con số đó, chứ không phải AI, mới là thứ bạn báo cáo cho khách hàng."
        ],
        "takeaway": "Điện thoại có bộ công cụ riêng: media stream để nhận, DTMF cho bí mật, luật trước khi quay số, AMD trước khi nói.",
        "metrics": [
          {
            "label": "Bỏ hẹn",
            "value": "14% → 9%"
          },
          {
            "label": "Cuộc nhắc lịch / ngày",
            "value": "1,380"
          }
        ],
        "flows": [
          "âm thanh",
          "đã trả ✓",
          "quay số",
          "tin nhắn"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent của một công ty điện nước phải kiểm tra mã PIN tài khoản 6 chữ số của người gọi. FDE nên đề xuất gì?",
        "options": [
          "Bảo người gọi đọc to lên; ASR hiện đại đủ chính xác rồi",
          "Cho người gọi bấm trên bàn phím và gửi các chữ số tới dịch vụ xác minh, nằm ngoài bản ghi",
          "Bảo người gọi đọc hai lần rồi so sánh",
          "Cho LLM đọc lại mã PIN để xác nhận"
        ],
        "why": "Số bấm phím đến chính xác, và có thể được định tuyến vòng qua model để bí mật không bao giờ nằm trong bản ghi, file ghi âm hay prompt."
      },
      {
        "q": "Agent của một phòng gym gọi cho 800 hội viên về việc gia hạn. Ở nhiều cuộc gọi, lời chào mời bắt đầu đè lên lời chào của hộp thư thoại và tin nhắn được lưu bị cắt mất. Cách sửa là gì?",
        "options": [
          "Luôn chờ 10 s trước khi nói, ở mọi cuộc gọi",
          "Rút lời chào mời xuống 5 giây",
          "Phân biệt người hay máy trong vài giây đầu; nếu là máy, chờ tiếng bíp rồi mới nói",
          "Chỉ gọi những hội viên không có hộp thư thoại"
        ],
        "why": "Phát hiện máy trả lời tự động giúp agent nói ngay với người thật và để lại tin nhắn trọn vẹn sau tiếng bíp với máy. Chờ cố định thật lâu sẽ khiến người thật cúp máy."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Chứng minh voice agent chạy tốt, rồi sửa cuộc gọi hỏng",
    "summary": "Agent của chuỗi nha khoa được chấm điểm trên 500 cuộc gọi mô phỏng và các mẫu thật, và một cuộc gọi bị cắt lời được truy vết tới từng mili giây rồi biến thành một bài test.",
    "nodes": {
      "sim": {
        "label": "Người gọi mô phỏng",
        "sub": "persona LLM · 500 kịch bản"
      },
      "agent": {
        "label": "Agent đặt lịch",
        "sub": "60 phòng khám nha khoa"
      },
      "score": {
        "label": "Bảng điểm",
        "sub": "hoàn thành việc 88%"
      },
      "review": {
        "label": "Người chấm",
        "sub": "50 cuộc gọi thật mỗi tuần"
      },
      "trace": {
        "label": "Trace cuộc gọi",
        "sub": "mọi sự kiện, một dòng thời gian"
      },
      "rec": {
        "label": "Bản ghi âm",
        "sub": "stereo · cùng đồng hồ"
      },
      "test": {
        "label": "Regression test",
        "sub": "phát lại cuộc 4127"
      }
    },
    "edges": {
      "s-a": "cuộc gọi test",
      "a-s": "kết quả",
      "a-r": "cuộc gọi thật",
      "r-s": "điểm",
      "r-t": "đánh dấu",
      "a-t": "sự kiện",
      "rec-t": "khớp giờ",
      "t-x": "cắt đoạn",
      "x-s": "vào bộ test"
    },
    "steps": [
      {
        "title": "\"Làm sao biết nó chạy tốt?\"",
        "text": [
          "Agent của 60 phòng khám nha khoa đã sẵn sàng, và các chủ phòng khám hỏi đúng câu đó. Trước khi bệnh nhân thật gọi tới, bạn chạy 500 kịch bản có sẵn với nó.",
          "Một LLM đóng vai bệnh nhân, mỗi lần với một <b>persona</b>: bực bội vì hóa đơn, nói nhanh, giọng địa phương nặng, gọi từ một chiếc xe buýt ồn ào. 88% cuộc gọi kết thúc với lịch hẹn đúng."
        ],
        "metrics": [
          {
            "label": "Kịch bản",
            "value": "500"
          },
          {
            "label": "Hoàn thành việc",
            "value": "88%"
          }
        ],
        "flows": [
          "nói nhanh",
          "xe buýt ồn",
          "đặt được?"
        ]
      },
      {
        "title": "Tách điểm theo persona",
        "text": [
          "Một con số trung bình giấu đi chỗ hỏng. Bảng điểm còn theo dõi độ trễ ở p50 và p95, số lần ngắt lời được xử lý, tỉ lệ chuyển máy, và <b>WER</b> (word error rate: tỉ lệ từ mà ASR nghe sai).",
          "Tách theo persona, người nói nhanh chỉ thành công 71%. WER của họ vẫn ổn, nghĩa là các từ đã được nghe đúng. Có thứ khác bị hỏng."
        ],
        "takeaway": "Báo cáo điểm theo từng persona, không chỉ con số trung bình.",
        "subs": {
          "score": "nói nhanh: 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Mọi persona",
            "value": "88%"
          },
          {
            "label": "Người nói nhanh",
            "value": "71%"
          },
          {
            "label": "WER người nói nhanh",
            "value": "5%"
          }
        ],
        "flows": [
          "nói nhanh ✕",
          "giọng địa phương ✓"
        ],
        "callout": "p50 640 ms · p95 1.3 s · chuyển máy 9%"
      },
      {
        "title": "Bệnh nhân thật không phải kịch bản",
        "text": [
          "Sau khi ra mắt, một người nghe 50 cuộc gọi thật mỗi tuần và chấm theo cùng một bộ tiêu chí (rubric). Việc <b>người chấm</b> này bắt được những gì kịch bản chưa bao giờ thử, và kiểm tra xem LLM judge có đồng ý với con người không (đồng ý ở khoảng 92% cuộc gọi).",
          "Tuần này người chấm đánh dấu cuộc gọi 4127: một bệnh nhân bị cắt lời khi đang đọc số bảo hiểm."
        ],
        "metrics": [
          {
            "label": "Cuộc gọi thật đã chấm",
            "value": "50 / tuần"
          },
          {
            "label": "Judge đồng ý",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "cuộc 4127",
          "trượt"
        ],
        "callout": "\"Tôi chưa nói xong mà!\" · cuộc 4127"
      },
      {
        "title": "Mở trace của cuộc gọi 4127",
        "text": [
          "Mỗi cuộc gọi ghi lại một <b>trace</b>: bản ghi tạm và bản chốt của ASR, các quyết định lượt nói, những gì LLM nhận và nói, lời gọi tool, lúc TTS bắt đầu và dừng, các lần barge-in, mỗi thứ kèm một timestamp.",
          "Nó dùng chung đồng hồ với bản ghi âm, nên bạn có thể kéo dòng thời gian và nghe đúng giây mình đang xem."
        ],
        "subs": {
          "trace": "214 sự kiện · 3 phút 10 s"
        },
        "metrics": [
          {
            "label": "Sự kiện trong trace",
            "value": "214"
          },
          {
            "label": "Độ dài cuộc gọi",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "sự kiện",
          "âm thanh"
        ]
      },
      {
        "title": "Tìm khoảnh khắc nó hỏng",
        "text": [
          "Ở giây 41.2, bản ghi tạm của ASR là \"mã thành viên 4471 82\". Bệnh nhân dừng lại để đọc thẻ, và 450 ms sau turn detector nói \"xong\": giới hạn dành cho người nói nhanh từ dynamic endpointing.",
          "LLM nhận được 6 chữ số và trả lời \"Mã đó có vẻ quá ngắn\". Trong âm thanh, phần còn lại của dãy số bắt đầu chỉ 120 ms sau đó. Đó mới là <b>nguyên nhân gốc</b>, không phải LLM."
        ],
        "takeaway": "Tìm sự kiện sai đầu tiên trên dòng thời gian; mọi thứ sau đó chỉ là triệu chứng.",
        "subs": {
          "trace": "41.65 s: hết lượt ✕",
          "rec": "\"…0935\" ở 41.77 s"
        },
        "metrics": [
          {
            "label": "Im lặng trước khi cắt",
            "value": "450 ms"
          },
          {
            "label": "Số đã nghe",
            "value": "6 / 10"
          }
        ],
        "callout": "41.20 s ASR: \"4471 82\" · 41.65 s hết lượt sau 450 ms im"
      },
      {
        "title": "Biến cuộc gọi hỏng thành một bài test",
        "text": [
          "Cắt đoạn âm thanh của lượt đó và lưu nó thành một <b>regression test</b>: phát lại, và kiểm tra rằng lượt nói không kết thúc trước khi đủ 10 chữ số. Hôm nay nó trượt.",
          "Cách sửa: báo cho turn detector rằng đang chờ một mã 10 chữ số. Bài test đạt, được thêm vào bộ test thành kịch bản 501, và chạy ở mỗi lần thay đổi. Tỉ lệ thành công của người nói nhanh tăng lên 90%."
        ],
        "takeaway": "Mỗi cuộc gọi hỏng bạn sửa đều thành một bài test, để cùng một lỗi không thể quay lại mà không ai hay.",
        "subs": {
          "trace": "cuộc 4127 → test",
          "sim": "persona LLM · 501 kịch bản",
          "test": "10 số trước khi \"xong\" ✓",
          "score": "nói nhanh: 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Bộ test",
            "value": "501 kịch bản"
          },
          {
            "label": "Người nói nhanh",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "đoạn 41–45 s",
          "kịch bản 501",
          "phát lại"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent của một khách sạn đạt 93% cuộc gọi mô phỏng, vậy mà khách phàn nàn nó cắt lời khi họ đang đánh vần họ của mình. Bước tiếp theo tốt nhất là gì?",
        "options": [
          "Thêm nhiều persona bực bội vào bộ mô phỏng",
          "Mở trace và bản ghi âm của một cuộc gọi bị phàn nàn, tìm lúc lượt nói kết thúc, và lưu lượt đó thành regression test",
          "Đổi sang LLM lớn hơn",
          "Nói với khách sạn rằng 93% là đủ tốt"
        ],
        "why": "Lời phàn nàn chỉ ra những lỗi thật mà kịch bản bỏ sót. Trace cho thấy sự kiện sai đầu tiên, và đoạn cắt giữ cho lỗi đó không quay lại."
      },
      {
        "q": "Agent của một ngân hàng thành công ở 90% cuộc gọi mô phỏng tính chung, nhưng chỉ 64% với persona \"đường phố ồn ào\". Bạn sẽ kiểm tra chỉ số nào trước cho những cuộc gọi đó?",
        "options": [
          "Tỉ lệ chuyển máy",
          "Độ trễ p50",
          "Word error rate",
          "Chi phí mỗi phút"
        ],
        "why": "Tiếng ồn chủ yếu làm hại những gì ASR nghe được. WER cao ở persona đó cho bạn biết agent đang hành động dựa trên những từ sai."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Cuộc gọi trực tiếp ở quy mô lớn: guardrail, công suất, chi phí mỗi phút",
    "summary": "Đưa agent bồi thường của công ty bảo hiểm từ thí điểm lên 2,000 cuộc gọi cùng lúc: kiểm soát từng câu nói ra, che dữ liệu trước khi lưu, tính công suất theo giờ cao điểm và định giá từng phút.",
    "nodes": {
      "caller": {
        "label": "Người gọi",
        "sub": "60,000 cuộc gọi mỗi ngày"
      },
      "asr": {
        "label": "ASR",
        "sub": "giọng nói → văn bản",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "viết câu trả lời"
      },
      "guard": {
        "label": "Output guard",
        "sub": "kiểm từng câu",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "văn bản → giọng nói",
        "tag": "text to speech"
      },
      "human": {
        "label": "Nhân viên giám định",
        "sub": "nhận cuộc ngoài phạm vi"
      },
      "store": {
        "label": "Bản ghi âm",
        "sub": "âm thanh + bản ghi, lưu nhiều năm"
      },
      "cost": {
        "label": "Chi phí mỗi phút",
        "sub": "≈ $0.09 · người ≈ $1"
      }
    },
    "edges": {
      "c-a": "âm thanh",
      "a-l": "văn bản",
      "l-t": "trả lời",
      "g-t": "đã kiểm",
      "t-c": "giọng nói",
      "g-h": "ngoài phạm vi"
    },
    "groups": {
      "session": "một session cho mỗi cuộc gọi (×2,000 lúc cao điểm)"
    },
    "steps": [
      {
        "title": "Từ thí điểm tới mọi đường dây bồi thường",
        "text": [
          "Agent bồi thường của công ty bảo hiểm ô tô đã qua giai đoạn thí điểm. Giờ nó chạy thật trên mọi đường dây: khoảng 60,000 cuộc gọi mỗi ngày, và sau một trận mưa đá có thể lên tới 2,000 <b>cuộc gọi đồng thời</b>.",
          "Trước khi ra mắt, luật sư và giám đốc tài chính của công ty bảo hiểm hỏi ba điều. Nó có an toàn không? Nó có trụ được lúc cao điểm không? Một phút tốn bao nhiêu?"
        ],
        "metrics": [
          {
            "label": "Cuộc gọi / ngày",
            "value": "60,000"
          },
          {
            "label": "Cao điểm cùng lúc",
            "value": "2,000"
          }
        ],
        "flows": [
          "cuộc gọi",
          "văn bản",
          "trả lời",
          "giọng nói"
        ]
      },
      {
        "title": "Lời đã nói ra thì không rút lại được",
        "text": [
          "Một ứng dụng chat có thể xóa câu trả lời tệ. Voice agent thì không: một khi TTS đã nói, người gọi đã nghe. Vì vậy một <b>output guard</b> đứng giữa LLM và TTS và kiểm tra từng câu khi nó được stream ra.",
          "Nó phải nhanh: luật cộng một classifier nhỏ, khoảng 40 ms mỗi câu. Một LLM lớn thứ hai sẽ phá vỡ ngân sách độ trễ."
        ],
        "takeaway": "Kiểm tra trước khi nói: trong cuộc gọi không có nút hoàn tác.",
        "subs": {
          "guard": "≈ 40 ms mỗi câu"
        },
        "metrics": [
          {
            "label": "Kiểm tra guard",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "câu 1",
          "ok"
        ]
      },
      {
        "title": "\"Tôi có cần đi bác sĩ không?\"",
        "text": [
          "Một tài xế hỏi: \"Cổ tôi đau, tôi có cần đi bác sĩ không?\" LLM bắt đầu: \"Chắc chỉ là bị chấn thương cổ do giật thôi…\". Guard thực thi <b>giới hạn phạm vi</b>: không tư vấn y tế hay pháp lý. Nó bỏ câu đó đi.",
          "Thay vào đó TTS nói: \"Tôi không đánh giá được chấn thương. Nếu khẩn cấp, hãy gọi 911. Tôi đang nối máy anh chị tới nhân viên giám định ngay,\" và luồng chuyển máy có giới thiệu (warm transfer) bạn đã dựng sẽ tiếp quản."
        ],
        "metrics": [
          {
            "label": "Câu không an toàn đã nói",
            "value": "0"
          }
        ],
        "flows": [
          "chấn thương…",
          "câu an toàn",
          "chuyển máy"
        ],
        "callout": "✕ \"chắc chỉ là chấn thương cổ\" (y tế)"
      },
      {
        "title": "Che dữ liệu trước khi lưu",
        "text": [
          "Người gọi đọc số thẻ, ngày sinh và biển số xe. Công ty bảo hiểm giữ bản ghi âm và bản ghi chữ nhiều năm để giải quyết tranh chấp, nên để nguyên thì đó là một vụ rò rỉ chực chờ xảy ra.",
          "<b>Redaction</b> (che dữ liệu) che các đoạn đó trong bản ghi chữ và bíp đè lên chúng trong âm thanh trước khi lưu bất cứ thứ gì. Chỉ hệ thống bồi thường mới nhận giá trị thật, qua API riêng của nó."
        ],
        "subs": {
          "store": "PII đã che trước khi lưu"
        },
        "metrics": [
          {
            "label": "PII thô được lưu",
            "value": "0"
          }
        ],
        "flows": [
          "thẻ 4111…"
        ],
        "callout": "thẻ [REDACTED] · ngày sinh [REDACTED]"
      },
      {
        "title": "2,000 cuộc gọi cùng lúc",
        "text": [
          "Mỗi cuộc gọi trực tiếp giữ một <b>session</b> suốt thời gian gọi: một luồng âm thanh mở cùng các stream ASR, LLM và TTS. Các worker tự co giãn (autoscale) theo số session đang chạy, ở hai region gần người gọi.",
          "Cái bẫy: tài khoản TTS chỉ cho phép 1,000 stream. Trong cơn bão, một nửa số người gọi sẽ chỉ nghe im lặng. Hãy nâng quota của mọi nhà cung cấp lên trên mức cao điểm trước khi ra mắt."
        ],
        "takeaway": "Tính công suất theo cao điểm, không theo trung bình, và kiểm tra giới hạn của mọi nhà cung cấp.",
        "subs": {
          "caller": "2,000 đang trên máy",
          "tts": "quota 1,000 → 2,500"
        },
        "metrics": [
          {
            "label": "Session đang chạy",
            "value": "2,000"
          },
          {
            "label": "Quota TTS",
            "value": "1,000 → 2,500"
          }
        ],
        "flows": [
          "cuộc gọi",
          "giọng nói"
        ]
      },
      {
        "title": "Định giá một phút",
        "text": [
          "Cộng dồn <b>chi phí mỗi phút</b>: đường dây điện thoại ≈ $0.01, ASR ≈ $0.01, LLM ≈ $0.02, TTS ≈ $0.03, server ≈ $0.02. Khoảng $0.09, so với khoảng $1 cho một nhân viên thật.",
          "Mỗi cuộc gọi kéo dài khoảng 4 phút, vậy là 240,000 phút mỗi ngày. Mỗi cent trên một phút là $2,400 mỗi ngày."
        ],
        "subs": {
          "caller": "đường dây $0.01/phút",
          "asr": "$0.01/phút",
          "llm": "$0.02/phút",
          "tts": "$0.03/phút (lớn nhất)"
        },
        "metrics": [
          {
            "label": "Mỗi phút",
            "value": "≈ $0.09"
          },
          {
            "label": "Phút / ngày",
            "value": "240,000"
          }
        ],
        "flows": [
          "$0.01",
          "$0.01",
          "$0.02",
          "$0.03"
        ]
      },
      {
        "title": "Kéo các đòn bẩy chi phí",
        "text": [
          "Bắt đầu từ dòng lớn nhất. Một giọng rẻ hơn, câu trả lời 2 câu thay vì 4, và âm thanh cache sẵn cho lời chào và câu đệm đưa TTS từ $0.03 xuống $0.01. Một model nhỏ cho các lượt dễ (\"có\", một ngày tháng) giảm một nửa chi phí LLM.",
          "Những <b>đòn bẩy chi phí</b> này đưa một phút xuống khoảng $0.06: tiết kiệm khoảng $7,200 mỗi ngày."
        ],
        "takeaway": "Kiểm tra trước khi nói, che dữ liệu trước khi lưu, tính công suất theo cao điểm, và định giá từng phút.",
        "subs": {
          "llm": "model nhỏ cho lượt dễ · $0.01",
          "tts": "rẻ hơn, ngắn hơn · $0.01",
          "cost": "$0.09 → ≈ $0.06"
        },
        "metrics": [
          {
            "label": "Mỗi phút",
            "value": "≈ $0.06"
          },
          {
            "label": "Tiết kiệm / ngày",
            "value": "≈ $7,200"
          }
        ],
        "flows": [
          "$0.01",
          "lượt dễ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent của một ngân hàng gửi từng câu trả lời hoàn chỉnh tới một LLM reviewer lớn trước khi TTS nói ra. Giờ người gọi phải chờ 1.8 s cho mỗi câu trả lời. Bạn nên thay đổi gì?",
        "options": [
          "Bỏ bước kiểm tra; LLM chính đã được align rồi",
          "Thay vào đó, rà soát bản ghi sau khi cuộc gọi kết thúc",
          "Kiểm tra từng câu khi nó được stream ra, bằng luật nhanh và một classifier nhỏ, trước TTS",
          "Cho TTS nói ngay và xin lỗi nếu sau đó reviewer phát hiện vấn đề"
        ],
        "why": "Lời đã nói ra thì không rút lại được, nên việc kiểm tra phải diễn ra trước TTS, nhưng phải đủ rẻ cho từng câu để giữ ngân sách độ trễ."
      },
      {
        "q": "Agent đặt phòng của một khách sạn tốn $0.12 mỗi phút: điện thoại $0.01, ASR $0.01, LLM $0.02, TTS $0.06, server $0.02. Bạn nên thử thay đổi nào trước?",
        "options": [
          "Đổi sang ASR rẻ hơn",
          "Chuyển sang nhà mạng điện thoại khác",
          "Dùng LLM nhỏ hơn cho mọi lượt",
          "Câu trả lời ngắn hơn, giọng rẻ hơn và cache các câu thường dùng"
        ],
        "why": "Tấn công dòng lớn nhất trước. Ở đây TTS chiếm một nửa chi phí, và nó tăng theo số từ agent nói."
      }
    ]
  }
});
