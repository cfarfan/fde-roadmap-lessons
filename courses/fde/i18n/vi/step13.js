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
          "Phòng khám này cần thao tác lịch hẹn đáng tin cậy, câu chữ chính xác cho các chính sách, và bản ghi để rà soát tuân thủ. FDE chọn <b>cascade</b>, và lên kế hoạch giành lại 200 ms còn thiếu bằng các mẹo streaming (hai bài nữa)."
          ,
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
          "Đường dây tái kê thuốc của một chuỗi nhà thuốc. Phiên bản đầu đợi toàn bộ câu trả lời của LLM (1.6 s), rồi biến tất cả thành giọng nói (0.6 s). Người gọi không nghe thấy gì trong 2.4 giây sau khi họ ngừng nói.",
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
            "value": "2.4 s → 0.55 s"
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
          "Nó tiết kiệm thêm khoảng 200 ms, đổi lại một ít token lãng phí. Cùng nhau, các mẹo này đưa cascade xuống dưới mục tiêu 800 ms."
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
  }
});
