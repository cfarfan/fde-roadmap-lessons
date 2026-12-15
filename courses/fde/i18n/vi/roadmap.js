// Tiếng Việt: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Những điều phải biết",
      "phase": "Khám phá",
      "intro": [
        "Trước khi đi vào chi tiết, chúng ta cần biết sáu từ xuất hiện trong mọi cuộc trò chuyện về AI Engineering:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agent",
        "• Fine-tuning",
        "• Lượng tử hóa (quantization)",
        "Tìm hiểu cả sáu trong một video: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Là một FDE, sáu từ này sẽ xuất hiện ngay trong buổi gặp khách hàng đầu tiên. Khách hàng sẽ hỏi: \"Chúng tôi nên dùng RAG hay fine-tuning?\", \"Agent có làm việc này thay chúng tôi được không?\", \"Chúng tôi có thể chạy model trên server của mình không?\". Giờ chúng ta đã nắm được bức tranh tổng thể. Trong các bước tiếp theo, chúng ta sẽ học sâu từng khái niệm một, để có thể tự tin trả lời những câu hỏi này."
      ]
    },
    "step-1": {
      "title": "Kiến thức cốt lõi về AI và Machine Learning",
      "phase": "Học bộ công cụ",
      "intro": [
        "Ở bước này, chúng ta sẽ học những kiến thức Machine Learning cơ bản mà mọi FDE cần biết để làm việc với các đội dữ liệu, hiểu dữ liệu của khách hàng và đo xem một model tốt hay tệ. Chúng ta sẽ giữ mọi thứ thực tế và tập trung."
      ]
    },
    "step-2": {
      "title": "LLM hoạt động như thế nào",
      "phase": "Học bộ công cụ",
      "intro": [
        "Ở bước này, chúng ta sẽ học cách một LLM hoạt động từ bên trong, cách nó sinh văn bản và nó hay sai ở đâu. Một FDE phải giải thích được cho khách hàng vì sao model bị hallucination, vì sao nó quên một chi tiết trong tài liệu dài, và vì sao phản hồi lại mất thời gian."
      ]
    },
    "step-3": {
      "title": "Chọn đúng model cho khách hàng",
      "phase": "Học bộ công cụ",
      "intro": [
        "Ở bước này, chúng ta sẽ thấy rằng không có một model tốt nhất duy nhất. Lựa chọn đúng phụ thuộc vào tác vụ, ngân sách, yêu cầu về độ trễ của khách hàng, và nơi dữ liệu của họ được phép đi tới. Chúng ta sẽ học các loại model và cách chọn giữa chúng."
      ]
    },
    "step-4": {
      "title": "Prompt Engineering và Context Engineering",
      "phase": "Làm prototype",
      "intro": [
        "Ở bước này, chúng ta sẽ học cách nhanh và rẻ nhất để cải thiện kết quả cho khách hàng: đưa cho model chỉ dẫn tốt hơn và context tốt hơn. Trong hầu hết các dự án FDE, thắng lợi lớn đầu tiên đến từ đây."
      ]
    },
    "step-5": {
      "title": "RAG trên dữ liệu khách hàng",
      "phase": "Làm prototype",
      "intro": [
        "Ở bước này, chúng ta sẽ học cách để LLM trả lời câu hỏi từ chính tài liệu, ticket, wiki và cơ sở dữ liệu của khách hàng. RAG là thứ FDE xây dựng nhiều nhất, nên chúng ta sẽ đi từ những điều cơ bản của vector search đến retrieval nâng cao.",
        "Nếu bạn muốn xem phần giới thiệu nhanh về RAG trước khi bắt đầu, hãy xem: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "AI Agent và tích hợp công cụ",
      "phase": "Làm prototype",
      "intro": [
        "Ở bước này, chúng ta sẽ học cách một LLM chuyển từ trả lời câu hỏi sang thực sự làm việc bên trong hệ thống của khách hàng: gọi API của họ, đọc công cụ của họ và hoàn thành các tác vụ nhiều bước. Chúng ta sẽ bắt đầu với một agent đơn lẻ rồi chuyển sang những hệ thống có nhiều agent cùng làm việc."
      ]
    },
    "step-7": {
      "title": "Agentic Engineering và xây dựng nhanh với coding agent",
      "phase": "Làm prototype",
      "intro": [
        "Ở bước này, chúng ta sẽ học các thực hành kỹ thuật để xây dựng agent đáng tin cậy, các framework mà chúng ta sẽ gặp ở phía khách hàng, và cách coding agent hoạt động. FDE được kỳ vọng ra được prototype chạy được trong vài ngày, và coding agent là một phần lớn giúp điều đó thành hiện thực."
      ]
    },
    "step-8": {
      "title": "Evaluation và Observability: chứng minh giá trị cho khách hàng",
      "phase": "Chứng minh giá trị",
      "intro": [
        "Ở bước này, chúng ta sẽ học cách đo xem hệ thống có thực sự làm tốt hay không, và cách quan sát những gì nó đang làm trên production. Với một FDE, eval không phải là tùy chọn. Đó là cách chúng ta chứng minh giá trị, bắt các lỗi hồi quy (regression) và có được sự đồng ý của khách hàng để go-live."
      ]
    },
    "step-9": {
      "title": "An toàn, bảo mật và độ tin cậy của AI",
      "phase": "Gia cố",
      "intro": [
        "Ở bước này, chúng ta sẽ học cách giữ một hệ thống AI an toàn bên trong môi trường của khách hàng. Khách hàng doanh nghiệp rất quan tâm đến điều này: model được phép nói gì, được phép làm gì, và kẻ tấn công có thể tìm cách phá nó ra sao."
      ]
    },
    "step-10": {
      "title": "Độ trễ và chi phí trên production",
      "phase": "Gia cố",
      "intro": [
        "Ở bước này, chúng ta sẽ học cách làm cho LLM chạy nhanh hơn và rẻ hơn. Một bản demo mất 10 giây cho mỗi câu trả lời hoặc tốn quá nhiều tiền cho mỗi người dùng sẽ không bao giờ lên được production. Chúng ta sẽ học điều gì xảy ra trong quá trình inference, các kỹ thuật tăng tốc nó, và các serving engine mà khách hàng có thể chạy trên server của chính họ."
      ]
    },
    "step-11": {
      "title": "Fine-tuning và tùy biến model",
      "phase": "Gia cố",
      "intro": [
        "Ở bước này, chúng ta sẽ học phải làm gì khi prompting và RAG là chưa đủ: khi khách hàng cần một văn phong, định dạng hay hành vi theo lĩnh vực cụ thể, hoặc muốn một model nhỏ hơn, rẻ hơn mà vẫn ngang một model lớn. FDE phải biết khi nào fine-tuning là lựa chọn đúng và khi nào thì không."
      ]
    },
    "step-12": {
      "title": "Thiết kế hệ thống AI và hạ tầng",
      "phase": "Triển khai",
      "intro": [
        "Ở bước này, chúng ta sẽ học cách thiết kế một hệ thống AI hoàn chỉnh từ đầu đến cuối và chọn nơi chạy nó. FDE phải có khả năng ngồi cùng các kiến trúc sư của khách hàng, vẽ toàn bộ hệ thống lên bảng trắng và tư vấn nên chạy nó ở đâu: trên cloud, trên GPU của chính họ, hay trên thiết bị.",
        "Học AI System Design từng bước: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Use case khách hàng: Voice AI agent thời gian thực",
      "phase": "Triển khai use case thật",
      "intro": [
        "Ở bước này, chúng ta sẽ thấy mọi thứ kết hợp lại trong một trong những dự án được khách hàng yêu cầu nhiều nhất: một voice AI agent thời gian thực cho chăm sóc khách hàng, bán hàng hoặc đặt lịch. Nó chạm đến model, agent, công cụ, độ trễ, streaming và thiết kế hệ thống cùng lúc, nên đây là dự án FDE end-to-end hoàn hảo."
      ]
    },
    "step-14": {
      "title": "Chuẩn bị phỏng vấn Forward Deployed Engineer",
      "phase": "Có được công việc",
      "intro": [
        "Giờ chúng ta đã học mọi thứ, từ nền tảng AI đến việc đưa một hệ thống production vào vận hành tại khách hàng, đã đến lúc chuẩn bị cho các buổi phỏng vấn.",
        "Phỏng vấn FDE thường kiểm tra ba thứ:",
        "• Lập trình với AI Agent: phát triển thực tế, sát với công việc thật, dùng AI coding agent để xây dựng, debug và ship một tính năng từ đầu đến cuối. Bước 7 nói về quy trình làm việc; hai bài trong bước này luyện hai vòng còn lại, nên hãy luyện vòng này trên một repo thật.",
        "• Thiết kế hệ thống AI: thiết kế một hệ thống RAG, một agent hoặc một voice agent cho một bài toán khách hàng cụ thể, cân nhắc đánh đổi giữa chất lượng, độ trễ, chi phí và bảo mật. Các bước 5 đến 13 và hướng dẫn [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) giúp chúng ta chuẩn bị cho phần này.",
        "• Tình huống khách hàng: được đưa một bài toán kinh doanh mơ hồ, chúng ta phải hỏi đúng câu hỏi, xác định thế nào là thành công, chọn cách tiếp cận và giải thích nó một cách đơn giản. Bước 0 và Bước 8 giúp chúng ta chuẩn bị cho phần này.",
        "Tham gia chương trình [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) tại Outcome School để học tất cả những điều này."
      ]
    }
  }
});
