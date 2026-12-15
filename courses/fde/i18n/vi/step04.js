// Tiếng Việt: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompt và ví dụ few-shot",
    "summary": "Nâng một bộ phân loại email từ 71% lên 93% độ chính xác mà không cần huấn luyện gì.",
    "nodes": {
      "email": {
        "label": "Email khách hàng",
        "sub": "\"Container MSKU 448 kẹt ở hải quan Rotterdam\""
      },
      "sys": {
        "label": "System prompt",
        "sub": "vai trò · 6 hàng đợi kèm định nghĩa · luật · chỉ JSON"
      },
      "shots": {
        "label": "Ví dụ few-shot",
        "sub": "5 cặp email → nhãn"
      },
      "msg": {
        "label": "User message",
        "sub": "email mới"
      },
      "llm": {
        "label": "LLM",
        "sub": "luôn cùng một model"
      },
      "out": {
        "label": "Đầu ra",
        "sub": "nhãn để điều phối"
      },
      "eval": {
        "label": "Tập eval",
        "sub": "200 email gán nhãn tay"
      }
    },
    "edges": {
      "e-m": "dán vào",
      "l-o": "trả lời",
      "o-e": "chấm điểm"
    },
    "groups": {
      "prompt": "Những gì model nhìn thấy"
    },
    "steps": [
      {
        "title": "Tác vụ: điều phối 1,800 email mỗi ngày",
        "text": [
          "Một công ty giao nhận vận tải nhận 1,800 email khách hàng mỗi ngày. Hiện tại hai người đọc từng email và xếp nó vào một trong sáu hàng đợi: trễ hàng, hư hỏng, thanh toán, hải quan, đặt chỗ, hoặc khác.",
          "Họ nhờ bạn làm một LLM để phân loại. Trước khi ai đó nhắc đến fine-tuning, FDE thử đòn bẩy rẻ nhất trước: prompt."
        ],
        "takeaway": "Prompting là thắng lợi đầu tiên nhanh và rẻ nhất trong hầu hết các dự án.",
        "metrics": [
          {
            "label": "Email / ngày",
            "value": "1,800"
          },
          {
            "label": "Hàng đợi",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-shot: cứ hỏi thẳng",
        "text": [
          "Lần thử đầu, kiểu <b>zero-shot</b>, chỉ gửi email cùng câu \"Email này thuộc hàng đợi nào?\". Model hiểu email, nhưng câu trả lời lệch lạc: khi thì một nhãn, khi thì một đoạn văn, khi thì một tên hàng đợi không tồn tại.",
          "Trên 200 email đội đã gán nhãn bằng tay, nó đúng 71%, và parser của bạn thất bại với 9% câu trả lời."
        ],
        "subs": {
          "out": "\"Có vẻ email này nói về trễ hàng, nhưng...\""
        },
        "metrics": [
          {
            "label": "Độ chính xác",
            "value": "71%"
          },
          {
            "label": "Không parse được",
            "value": "9%"
          }
        ],
        "flows": [
          "email",
          "msg",
          "?"
        ]
      },
      {
        "title": "Thêm system prompt",
        "text": [
          "<b>System prompt</b> là chỉ dẫn cố định được gửi trước mọi tin nhắn. Ở đây nó nói: bạn là trợ lý phân loại cho một công ty giao nhận; đây là sáu hàng đợi và ý nghĩa của từng cái; nếu hai cái cùng khớp, chọn cái cần hành động trước; trả lời bằng <code>{\"queue\": ..., \"shipment_id\": ...}</code> và không gì khác.",
          "Cùng model, cùng email: độ chính xác nhảy lên 84% và mọi câu trả lời đều parse được."
        ],
        "subs": {
          "out": "{\"queue\": \"delay\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Độ chính xác",
            "value": "84%"
          },
          {
            "label": "Không parse được",
            "value": "0%"
          }
        ],
        "flows": [
          "luật",
          "msg",
          "JSON"
        ]
      },
      {
        "title": "Cho xem, đừng chỉ kể: ví dụ few-shot",
        "text": [
          "Các lỗi còn lại là trường hợp biên: một lô hàng bị hải quan giữ dẫn đến trễ nên vào <em>hải quan</em>, vì hải quan là bên gỡ được nút thắt. Luật viết bằng lời bỏ sót điều này; ví dụ thì dạy được nó.",
          "Bạn thêm năm email thật cùng nhãn đúng vào prompt. Model nắm bắt quy luật từ chúng ngay lập tức. Đây là <b>in-context learning</b>: không trọng số nào thay đổi."
        ],
        "subs": {
          "out": "{\"queue\": \"customs\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Độ chính xác",
            "value": "93%"
          },
          {
            "label": "Kích thước prompt",
            "value": "1,900 token"
          }
        ],
        "flows": [
          "5 v.dụ",
          "luật",
          "msg",
          "JSON"
        ]
      },
      {
        "title": "Chọn ví dụ như chọn test case",
        "text": [
          "Chọn ví dụ nào quan trọng hơn chọn bao nhiêu. Hãy lấy từ <b>các trường hợp model làm sai</b>, phủ đủ mọi hàng đợi, và định dạng chúng giống hệt đầu vào thật.",
          "Nếu bốn trên năm ví dụ là \"trễ hàng\", model bắt đầu nghiêng về \"trễ hàng\". Quá 5 đến 10 ví dụ tốt, mỗi ví dụ thêm chủ yếu chỉ làm tăng token và chi phí."
        ],
        "takeaway": "Ví dụ tốt là các ca khó, mỗi ranh giới dễ nhầm một ví dụ.",
        "subs": {
          "shots": "trễ do hải quan → hải quan · hỏng và trễ → hư hỏng · tranh chấp hóa đơn → thanh toán · ..."
        },
        "callout": "Cân bằng, khó, và định dạng như thật"
      },
      {
        "title": "Mọi thay đổi prompt đều được chấm điểm",
        "text": [
          "200 email đã gán nhãn giờ là <b>tập eval</b> của bạn. Mỗi lần sửa prompt là một thay đổi có phiên bản mà bạn chạy lại trên tập đó, nên \"cảm giác tốt hơn\" trở thành \"84% → 93%\".",
          "Con số đó là thứ bạn đưa cho khách hàng xem, và nó cho bạn biết có còn cần fine-tuning hay không. Ở đây thì không."
        ],
        "takeaway": "Đối xử với prompt như code: có phiên bản, kiểm thử trên một tập cố định, so sánh bằng con số.",
        "metrics": [
          {
            "label": "Zero-shot",
            "value": "71%"
          },
          {
            "label": "+ system prompt",
            "value": "84%"
          },
          {
            "label": "+ 5 ví dụ",
            "value": "93%"
          }
        ],
        "flows": [
          "200"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bộ phân loại cứ gửi các email \"hải quan giữ hàng gây trễ\" vào hàng đợi trễ hàng. Cách sửa rẻ nhất nên thử trước là gì?",
        "options": [
          "Fine-tune model trên 5,000 email có nhãn",
          "Thêm vài ví dụ có nhãn của đúng trường hợp đó vào prompt",
          "Chuyển sang model lớn hơn",
          "Hạ temperature xuống 0"
        ],
        "why": "Ví dụ few-shot về trường hợp dễ nhầm dạy được ranh giới ngay trong context, trong vài phút, không cần lượt huấn luyện nào."
      },
      {
        "q": "Điều gì thay đổi bên trong model khi bạn thêm ví dụ few-shot?",
        "options": [
          "Trọng số của nó được cập nhật cho khách hàng này",
          "Không gì cả: các ví dụ chỉ tồn tại trong context của mỗi request",
          "Nó lưu các ví dụ vào bộ nhớ dài hạn",
          "Nó huấn luyện lại qua đêm trên chúng"
        ],
        "why": "In-context learning dùng các ví dụ như một phần đầu vào. Bỏ chúng khỏi prompt thì hành vi đó biến mất."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought và prompt chaining",
    "summary": "Làm cho quyết định bồi thường bảo hiểm đáng tin cậy bằng cách để model suy luận, bỏ phiếu, và làm từng bước nhỏ có kiểm tra.",
    "nodes": {
      "claim": {
        "label": "Hồ sơ bồi thường",
        "sub": "hư hại do nước, 14 trang"
      },
      "llm1": {
        "label": "LLM",
        "sub": "\"Có được bảo hiểm? có / không\""
      },
      "vote": {
        "label": "Bỏ phiếu đa số",
        "sub": "trên 5 mẫu"
      },
      "out": {
        "label": "Quyết định",
        "sub": "được / không được chi trả"
      },
      "ex": {
        "label": "1 · Trích dữ kiện",
        "sub": "ngày, nguyên nhân, số HĐ"
      },
      "gate": {
        "label": "Kiểm tra bằng code",
        "sub": "đủ trường? HĐ còn hiệu lực?"
      },
      "cov": {
        "label": "2 · Xét phạm vi",
        "sub": "dữ kiện + 3 điều khoản"
      },
      "letter": {
        "label": "3 · Soạn thư",
        "sub": "quyết định + điều khoản"
      },
      "adj": {
        "label": "Giám định viên",
        "sub": "xử lý ca bất thường"
      }
    },
    "edges": {
      "c-l": "cả hồ sơ",
      "l-o": "trả lời",
      "l-v": "5 lượt",
      "v-o": "4 trên 5",
      "c-ex": "hồ sơ",
      "le-o": "quyết định + thư",
      "g-a": "thiếu dữ liệu"
    },
    "steps": [
      {
        "title": "Một prompt, một câu trả lời lung lay",
        "text": [
          "Các giám định viên của một công ty bảo hiểm xem xét 340 hồ sơ hư hại do nước mỗi tuần. Prototype đầu tiên gửi cả hồ sơ cho model và hỏi: \"Trường hợp này có được bảo hiểm không? Trả lời có hoặc không.\"",
          "Trên 150 hồ sơ cũ đã biết kết quả, nó đồng ý với giám định viên 78% số lần, và không ai thấy được <em>vì sao</em> nó nói như vậy."
        ],
        "metrics": [
          {
            "label": "Mức đồng thuận",
            "value": "78%"
          },
          {
            "label": "Lời gọi / hồ sơ",
            "value": "1"
          }
        ],
        "flows": [
          "hồ sơ",
          "có"
        ]
      },
      {
        "title": "Chain-of-thought: suy luận trước khi trả lời",
        "text": [
          "Đổi chỉ dẫn: trước tiên liệt kê các dữ kiện (ngày, nguyên nhân, rò rỉ kéo dài bao lâu), sau đó trích điều khoản hợp đồng áp dụng, rồi mới đưa ra quyết định.",
          "Viết ra các bước, gọi là <b>chain-of-thought</b>, giúp model xây dựng trên kết quả trung gian của chính nó thay vì nhảy thẳng đến phán quyết. Mức đồng thuận tăng lên 86%, và giám định viên giờ đọc được lập luận và thấy nó sai ở đâu."
        ],
        "subs": {
          "llm1": "dữ kiện → điều khoản → quyết định"
        },
        "metrics": [
          {
            "label": "Mức đồng thuận",
            "value": "86%"
          }
        ],
        "flows": [
          "hồ sơ",
          "lý do + không"
        ],
        "callout": "Rò rỉ ~3 tuần. Điều 7.3 loại trừ thấm dần. → Không chi trả."
      },
      {
        "title": "Self-consistency: hỏi năm lần, lấy đa số",
        "text": [
          "Với các hồ sơ ranh giới, hãy dùng <b>self-consistency</b>: chạy cùng prompt suy luận năm lần với một chút ngẫu nhiên (temperature 0.7) và giữ quyết định phổ biến nhất. Một đường suy luận xui xẻo sẽ bị áp đảo bởi số đông.",
          "Mỗi hồ sơ tốn gấp năm lần, nên hãy dùng nó ở nơi câu trả lời sai là đắt giá, không phải ở mọi nơi."
        ],
        "takeaway": "Self-consistency mua độ chính xác bằng tiền: dùng nó cho những quyết định quan trọng.",
        "metrics": [
          {
            "label": "Mức đồng thuận",
            "value": "89%"
          },
          {
            "label": "Chi phí / hồ sơ",
            "value": "5×"
          }
        ],
        "flows": [
          "không",
          "không",
          "có",
          "không",
          "không",
          "không"
        ]
      },
      {
        "title": "Prompt chaining: chia nhỏ công việc",
        "text": [
          "Prompt lớn vẫn đang làm ba việc cùng lúc: đọc 14 trang, đánh giá phạm vi bảo hiểm, viết thư cho khách hàng. Khi nó thất bại, bạn không biết phần nào hỏng.",
          "Vì vậy bạn chia nó thành một <b>chuỗi</b> gồm ba lời gọi nhỏ. Mỗi lời gọi có một prompt hẹp và một đầu ra có cấu trúc, trở thành đầu vào cho lời gọi kế tiếp."
        ],
        "metrics": [
          {
            "label": "Lời gọi / hồ sơ",
            "value": "3"
          }
        ],
        "flows": [
          "hồ sơ",
          "dữ kiện",
          "ok",
          "không chi",
          "thư"
        ]
      },
      {
        "title": "Code thông thường giữa các mắt xích",
        "text": [
          "Giữa các bước, bạn có thể chạy <b>code bình thường</b>. Sau bước trích xuất, kiểm tra xem ngày tổn thất và số hợp đồng có tồn tại không, và hợp đồng có hiệu lực vào ngày đó không.",
          "Nếu một bước kiểm tra thất bại, hồ sơ chuyển đến giám định viên thay vì đi tới bước xét phạm vi với đầu vào hỏng. Đây là lợi ích thực tế lớn nhất của chaining: lỗi dừng lại ngay nơi nó xảy ra."
        ],
        "metrics": [
          {
            "label": "Chuyển cho người",
            "value": "6%"
          }
        ],
        "flows": [
          "dữ kiện",
          "thiếu ngày"
        ]
      },
      {
        "title": "Mỗi mắt xích có thể kiểm thử riêng",
        "text": [
          "Giờ bạn có thể đo từng bước riêng: trích xuất đúng 98%, xét phạm vi 95%, và lá thư luôn trích dẫn điều khoản mà quyết định đã dùng. Mức đồng thuận tổng thể đạt 94%.",
          "Có những phương pháp cầu kỳ hơn, như <b>Tree of Thoughts</b>, khám phá nhiều nhánh suy luận và tỉa bớt nhánh yếu. Chúng hữu ích với các bài toán lập kế hoạch, nhưng một chuỗi rõ ràng có kiểm tra đã đủ cho hầu hết quy trình của khách hàng."
        ],
        "takeaway": "Các prompt nhỏ có kiểm tra ở giữa thắng một prompt thông minh làm mọi thứ.",
        "metrics": [
          {
            "label": "Mức đồng thuận",
            "value": "94%"
          },
          {
            "label": "Độ trễ",
            "value": "6.5 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pipeline dạng chuỗi của bạn cho ra một quyết định sai. Vì sao nó dễ debug hơn so với một prompt lớn?",
        "options": [
          "Chuỗi luôn dùng model mạnh hơn",
          "Bạn có thể xem đầu ra của từng mắt xích và thấy bước nào sai",
          "Chuỗi không bao giờ sai ở bước trích xuất",
          "Chuỗi chạy nhanh hơn, nên bạn thử lại được nhiều hơn"
        ],
        "why": "Mỗi mắt xích có đầu vào và đầu ra riêng, nên bạn tìm được bước bị hỏng và sửa hay kiểm thử nó riêng."
      },
      {
        "q": "Khi nào self-consistency (lấy mẫu nhiều lần, bỏ phiếu đa số) là đáng giá?",
        "options": [
          "Cho mọi request, luôn luôn",
          "Cho các quyết định quan trọng, nơi chi phí gấp 5 lần là chấp nhận được",
          "Chỉ khi temperature bằng 0",
          "Chỉ cho các tác vụ viết sáng tạo"
        ],
        "why": "Bỏ phiếu trên nhiều đường suy luận tăng độ chính xác nhưng nhân chi phí và độ trễ; nó đáng giá khi sai lầm đắt đỏ. Ở temperature 0 mọi mẫu sẽ giống hệt nhau."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering: compaction và prompt caching",
    "summary": "Giữ một phiên hỗ trợ dài vẫn sắc bén và rẻ bằng cách chọn những gì lấp đầy context window.",
    "nodes": {
      "user": {
        "label": "Nhân viên hỗ trợ",
        "sub": "viễn thông, ca 2 giờ"
      },
      "sys": {
        "label": "System prompt + tool",
        "sub": "6k token · mọi lượt như nhau"
      },
      "docs": {
        "label": "Tài liệu + kết quả tool",
        "sub": "12k token"
      },
      "hist": {
        "label": "Lịch sử hội thoại",
        "sub": "lượt 3 · 8k token"
      },
      "q": {
        "label": "Câu hỏi mới",
        "sub": "\"Sao hóa đơn này cao hơn €40?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "đọc toàn bộ cửa sổ"
      },
      "cache": {
        "label": "Prompt cache",
        "sub": "khóa theo prefix"
      },
      "summ": {
        "label": "Bộ tóm tắt",
        "sub": "model nhỏ, rẻ"
      }
    },
    "edges": {
      "u-q": "hỏi",
      "h-s": "lượt cũ",
      "s-h": "tóm tắt 3k",
      "s-c": "cùng prefix?"
    },
    "groups": {
      "win": "Context window · 200k token"
    },
    "steps": [
      {
        "title": "Cửa sổ là tất cả những gì model biết",
        "text": [
          "Một công ty viễn thông trang bị cho nhân viên hỗ trợ một copilot mở suốt cả ca. Ở mỗi lượt, model chỉ thấy những gì nằm trong context window: chỉ dẫn, định nghĩa tool, tài liệu truy xuất được, cuộc hội thoại đến giờ, và câu hỏi mới.",
          "<b>Context engineering</b> là quyết định những gì được đưa vào cửa sổ đó ở mỗi lượt, và những gì bị để ngoài."
        ],
        "takeaway": "Chất lượng model bị giới hạn bởi chất lượng context bạn đưa cho nó.",
        "metrics": [
          {
            "label": "Đã dùng",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "Q",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Hai giờ sau, cửa sổ đã đầy",
        "text": [
          "Đến lượt 60, riêng lịch sử đã là 150k token: tài khoản cũ, log được dán vào, các luồng bỏ dở. Mỗi lượt giờ tốn hơn và chậm hơn, và câu trả lời bắt đầu nhầm khách hàng hiện tại với một khách từ một giờ trước.",
          "Model cũng ít chú ý hơn đến những chi tiết bị vùi giữa một context rất dài. <b>Nhiều context hơn không có nghĩa là context tốt hơn.</b>"
        ],
        "subs": {
          "hist": "lượt 60 · 150k token · lẫn 7 khách"
        },
        "metrics": [
          {
            "label": "Đã dùng",
            "value": "170k / 200k"
          },
          {
            "label": "Chi phí / lượt",
            "value": "$0.52"
          },
          {
            "label": "Độ trễ",
            "value": "9 s"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Compaction: tóm tắt các lượt cũ",
        "text": [
          "Khi lịch sử vượt một ngưỡng (giả sử 60k token) thì <b>compaction</b> bắt đầu: một model rẻ hơn viết lại lượt 1–50 thành một bản tóm tắt ngắn: khách hàng nào, đã tìm ra gì, đã hứa gì. 10 lượt gần nhất được giữ nguyên văn.",
          "Cửa sổ giảm về khoảng 30k token, và khách hàng hiện tại lại trở thành trung tâm."
        ],
        "takeaway": "Compaction giữ lại quyết định và dữ kiện, bỏ đi phần nhiễu xung quanh.",
        "subs": {
          "hist": "tóm tắt 3k + 10 lượt cuối 9k"
        },
        "metrics": [
          {
            "label": "Đã dùng",
            "value": "30k / 200k"
          },
          {
            "label": "Chi phí / lượt",
            "value": "$0.09"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Chọn lọc, đừng đổ hết vào",
        "text": [
          "Kỷ luật tương tự áp dụng cho mọi thứ khác trong cửa sổ. API thanh toán trả về 40k token JSON cho mỗi tài khoản; copilot chỉ cần sáu trường trong đó. Hãy <b>cắt gọn kết quả tool</b> trước khi chúng vào context.",
          "Truy xuất 3 tài liệu liên quan nhất, không phải 20. Mỗi token bạn thêm vào đều tranh giành sự chú ý của model."
        ],
        "subs": {
          "docs": "3 tài liệu + 6 trường · 4k token"
        },
        "metrics": [
          {
            "label": "Đã dùng",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt caching: tái sử dụng prefix ổn định",
        "text": [
          "6k token đầu tiên giống hệt nhau ở mọi lượt. Với <b>prompt caching</b>, nhà cung cấp giữ prefix đã xử lý trong vài phút, và các request sau bắt đầu bằng đúng các token đó sẽ tái sử dụng nó.",
          "Token đầu vào đã cache được tính giá chỉ bằng một phần nhỏ giá thường, và thời gian ra token đầu tiên giảm vì phần đó không phải xử lý lại."
        ],
        "subs": {
          "sys": "6k token · cache sau lượt 1"
        },
        "metrics": [
          {
            "label": "Tỷ lệ cache hit",
            "value": "92%"
          },
          {
            "label": "Thời gian ra token đầu",
            "value": "1.9 s → 0.7 s"
          }
        ],
        "flows": [
          "hit"
        ]
      },
      {
        "title": "Sắp xếp cửa sổ từ ổn định đến thay đổi",
        "text": [
          "Cache chỉ khớp với một <b>prefix giống hệt</b>. Nếu bạn đặt timestamp hôm nay hay tên khách hàng ở đầu system prompt, mọi request đều trông như mới và tỷ lệ hit rơi về 0.",
          "Vì vậy FDE sắp xếp context có chủ đích: chỉ dẫn cố định và tool trước, sau đó là những phần thay đổi giữa các lượt, và câu hỏi mới ở cuối cùng."
        ],
        "takeaway": "Nội dung ổn định trước, nội dung hay đổi sau: giúp caching và giữ prompt dễ đọc.",
        "metrics": [
          {
            "label": "Chi phí / lượt",
            "value": "$0.03"
          }
        ],
        "callout": "\"Hôm nay 13/12, 14:02\" ở đầu → 0% cache hit"
      }
    ],
    "quiz": [
      {
        "q": "Một đội thêm thời gian hiện tại vào dòng đầu tiên của system prompt, và tỷ lệ prompt-cache hit rơi xuống gần 0. Vì sao?",
        "options": [
          "Không được phép có timestamp trong prompt",
          "Cache chỉ khớp prefix giống hệt, và dòng đầu giờ thay đổi ở mọi request",
          "Model bị rối vì ngày tháng",
          "Caching chỉ hoạt động với prompt ngắn"
        ],
        "why": "Prompt caching tái sử dụng công việc cho một prefix khớp chính xác. Bất cứ thứ gì thay đổi theo request phải đặt sau phần ổn định."
      },
      {
        "q": "Context compaction đánh đổi điều gì?",
        "options": [
          "Không gì cả; nó không mất mát",
          "Chi tiết nguyên văn của các lượt cũ, đổi lấy một cửa sổ nhỏ hơn và tập trung hơn",
          "System prompt",
          "Khả năng gọi tool"
        ],
        "why": "Bản tóm tắt giữ các dữ kiện và quyết định quan trọng nhưng mất đi câu chữ chính xác. Vì vậy các lượt gần đây được giữ nguyên văn."
      }
    ]
  }
});
