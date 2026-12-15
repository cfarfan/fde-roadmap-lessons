// Türkçe: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Belirsiz bir müşteri senaryosunu cevaplamak",
    "summary": "\"Destek ekibimiz boğuluyor\" cümlesini sorulara, bir başarı metriğine, bir yaklaşıma ve bir plana dönüştür.",
    "nodes": {
      "prompt": {
        "label": "Mülakat sorusu",
        "sub": "\"Bir lojistik şirketinin destek ekibi bunalmış. Ne yaparsın?\"",
        "tag": "mülakatçı"
      },
      "clarify": {
        "label": "Netleştir",
        "sub": "inşa etmeden önce sor",
        "tag": "adım 1"
      },
      "success": {
        "label": "Başarıyı tanımla",
        "sub": "his değil, sayılar",
        "tag": "adım 2"
      },
      "approach": {
        "label": "Yaklaşım seç",
        "sub": "\"Her şeyin üzerine bir RAG chatbot kurardım\"",
        "tag": "adım 3"
      },
      "trade": {
        "label": "Trade-off'ları açıkla",
        "sub": "kalite · latency · maliyet · risk",
        "tag": "adım 4"
      },
      "plan": {
        "label": "Plan + kapanış",
        "sub": "pilot, ölç, genişlet",
        "tag": "adım 5"
      }
    },
    "edges": {
      "jump": "doğrudan çözüme atla"
    },
    "steps": [
      {
        "title": "Tuzak: çok hızlı cevap vermek",
        "text": [
          "Mülakatçı diyor ki: \"Bir lojistik şirketi destek ekibinin bunaldığını söylüyor. Ne yapardın?\" Bilerek belirsiz bırakılmış.",
          "En yaygın hata doğrudan \"Bir RAG chatbot kurardım\" demektir. Bu, mülakatın aslında test ettiği kısmı atlar: gerçek sorunu nasıl bulduğunu."
        ],
        "takeaway": "Belirsiz sorular en sevdiğin mimarinin değil, sorularının testidir.",
        "flows": [
          "RAG!"
        ]
      },
      {
        "title": "Adım 1: birkaç keskin soruyla netleştir",
        "text": [
          "Hacim, taleplerin dağılımı, kanallar, sistemler ve kısıtlar hakkında <b>netleştirici sorular</b> sor: \"Haftada kaç ticket? İnsanların yazmasının ilk üç sebebi ne? E-posta, chat mi, telefon mu? Cevap bugün nerede duruyor?\"",
          "Burada mülakatçı cevap veriyor: haftada 12,000 ticket, %62'si \"kargom nerede?\", cevaplar API'si olan bir takip sisteminden geliyor. \"Sen karar ver\" derlerse varsayımını yüksek sesle söyle."
        ],
        "subs": {
          "clarify": "12k ticket/hf · %62 \"kargom nerede?\"",
          "approach": "henüz değil"
        },
        "flows": [
          "?"
        ]
      },
      {
        "title": "Adım 2: başarının ne demek olduğunu tanımla",
        "text": [
          "\"Bunalmış\" kelimesini <b>ölçebileceğin sayılara</b> çevir. Bugün ilk cevap ortalama 9 saat sürüyor.",
          "Önerilen hedefler: kargo durumu sorularını 1 dakikanın altında cevaplamak, %40'ını insan olmadan çözmek, memnuniyeti bugünkü 5 üzerinden 4.2'de ya da üstünde tutmak ve zamanın %1'inden azında yanlış teslim tarihi söylemek."
        ],
        "subs": {
          "success": "< 1 dk cevap · %40 çözüm · CSAT ≥ 4.2"
        },
        "metrics": [
          {
            "label": "Bugün ilk cevap",
            "value": "9 sa"
          },
          {
            "label": "Hedef",
            "value": "< 1 dk"
          }
        ],
        "flows": [
          "bilgiler"
        ]
      },
      {
        "title": "Adım 3: hedefi tutturan en basit yaklaşım",
        "text": [
          "Hacmin çoğu, cevabı bir system of record'da duran tek bir soru. Bu yüzden kargo durumu soruları için <b>tek tool'lu</b> (takip API'si) bir agent ve geri kalan her şey için insanlara temiz bir devir öner.",
          "Politikalar üzerinde bir RAG asistanı sonra gelebilir. Dar başlamak aylar değil, haftalar içinde bir pilot demektir."
        ],
        "subs": {
          "approach": "agent + takip API tool'u, gerisi insanlara"
        },
        "flows": [
          "hedef"
        ]
      },
      {
        "title": "Adım 4: trade-off'ları sormadan söyle",
        "text": [
          "Kalite: cevap yapılandırılmış veriden geliyor, bu yüzden küçük, ucuz bir model yeterli, ticket başına yaklaşık $0.002. Risk: modelin asla bir tarih uydurmasına izin verme, sadece API'nin döndürdüğünü tekrarlasın.",
          "Güvenlik: bir adresi açıklamadan önce sipariş numarasını ve e-postayı doğrula. <em>Yapmayacağın</em> şey: fine-tune, çünkü burada hiçbir şey onu gerektirmiyor."
        ],
        "metrics": [
          {
            "label": "Maliyet / ticket",
            "value": "≈ $0.002"
          },
          {
            "label": "Uydurma tarih",
            "value": "engelli"
          }
        ],
        "flows": [
          "neden"
        ]
      },
      {
        "title": "Adım 5: bir plan, sonra tek nefeslik bir özet",
        "text": [
          "İki hafta boyunca e-posta ticket'larının %10'unda pilot. Lansmandan önce 500 eski kargo ticket'ından bir eval set kur. Hataları haftalık incele, sonra chat'e genişlet.",
          "Teknik olmayan bir yöneticinin tekrarlayabileceği bir <b>özetle</b> kapat: \"Kargo durumuyla ilgili ticket'ların %62'sini takip sisteminizden anında cevaplıyoruz ve geri kalan her şeyi ekibinize devrediyoruz.\""
        ],
        "takeaway": "Netleştir → başarıyı tanımla → en basit yaklaşım → trade-off'lar → plan. Yüksek sesle, bu sırayla.",
        "flows": [
          "plan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mülakatçı belirsiz bir iş problemi veriyor. İlk hamlen ne olmalı?",
        "options": [
          "En iyi bildiğin mimariyi çiz",
          "Hacim, talep türleri, sistemler ve kısıtlar hakkında birkaç soru sor",
          "Verileriyle bir model fine-tune etmeyi öner",
          "GPU'lar için ne kadar bütçeleri olduğunu sor"
        ],
        "why": "Senaryo turu keşfi test eder. İyi bir cevap sorunun aslında ne olduğunu bulmakla başlar."
      },
      {
        "q": "Bu senaryo için en iyi başarı tanımı hangisi?",
        "options": [
          "Müşteriler desteği daha yüksek puanlıyor ve bugünkünden az bekliyor",
          "Her ticket bir saat içinde AI tarafından yazılmış bir cevap alıyor",
          "Kargo durumu soruları 1 dakikanın altında cevaplanıyor, %40'ı insansız çözülüyor, CSAT 4.2'de ya da üstünde",
          "Tüm talep türlerini kapsayan bir chatbot, gelecek çeyrekte canlıda"
        ],
        "why": "İyi başarı kriterleri ölçülebilir, iş problemine bağlıdır ve kalitenin düşmemesi için bir guardrail metriği içerir."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "Sistem tasarımı mülakatı: bir RAG destek asistanı",
    "summary": "Bir AI sistem tasarımı sorusunu gereksinimlerden kalite, latency, maliyet ve güvenlik trade-off'larına kadar yürüt.",
    "nodes": {
      "user": {
        "label": "Destek temsilcileri",
        "sub": "200 kişi"
      },
      "api": {
        "label": "API + auth",
        "sub": "SSO, kullanıcı rolleri"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "prompt'u kurar"
      },
      "ret": {
        "label": "Retriever",
        "sub": "keyword + vektör + rerank"
      },
      "idx": {
        "label": "Arama index'i",
        "sub": "50k doküman, chunk'lanmış"
      },
      "ingest": {
        "label": "Ingestion",
        "sub": "gece senk., chunk, embed"
      },
      "llm": {
        "label": "Gateway ile LLM",
        "sub": "orta boy model, streaming"
      },
      "obs": {
        "label": "Eval'ler + trace'ler",
        "sub": "offline set + canlı geri bildirim"
      }
    },
    "edges": {
      "o-r": "ara",
      "r-i": "sorgu",
      "in-i": "güncelle",
      "o-l": "prompt",
      "l-ob": "log"
    },
    "steps": [
      {
        "title": "Gereksinimler ve sayılarla başla",
        "text": [
          "Soru: \"Bir SaaS şirketinin 200 destek temsilcisinin 50,000 iç dokümandan ticket'ları cevaplamasına yardım eden bir asistan tasarla.\" Çizmeden önce <b>sayıları netleştir</b>.",
          "200 temsilci × saatte yaklaşık 15 soru ≈ saniyede 1 soru, zirvede 3. İlk kelimeler 1 saniye içinde, tam cevap 4'ün altında. Bazı dokümanlar her temsilcinin göremeyeceği iç runbook'lar."
        ],
        "takeaway": "Önce sayılar: sonra çizeceğin her kutuyu onlar gerekçelendirir.",
        "metrics": [
          {
            "label": "Yük",
            "value": "≈ 1 soru/sn, zirve 3"
          },
          {
            "label": "İlk token",
            "value": "< 1 sn"
          },
          {
            "label": "Doküman",
            "value": "50,000"
          }
        ]
      },
      {
        "title": "Önce basit versiyonu çiz",
        "text": [
          "<b>İstek yolunu</b> uçtan uca çiz: temsilciler kim olduklarını kontrol eden bir API'yi çağırır, bir orchestrator prompt'u kurar ve LLM'e bir gateway (routing, fallback'ler, loglama) üzerinden ulaşılır.",
          "Sonra retrieval, latency, maliyet ve güvenliğe daha derin gireceğini yüksek sesle söyle. Mülakatçılar detaylardan önce net bir harita sever."
        ],
        "flows": [
          "S",
          "S",
          "prompt"
        ]
      },
      {
        "title": "Derinlemesine: kaliteye retrieval karar verir",
        "text": [
          "Bir ingestion job dokümanları her gece senkronize eder, chunk'lara böler ve embed eder. Sorgu anında retriever <b>keyword aramasını</b> (<code>ERR_4032</code> gibi tam hata kodlarını yakalar) vektör aramasıyla birleştirir, sonra ilk 50'yi 5'e rerank eder.",
          "Ölç: 200 etiketli soruda doğru chunk ilk 5'te mi? Hedef %90."
        ],
        "metrics": [
          {
            "label": "Doğru chunk ilk 5'te",
            "value": "%90 hedef"
          }
        ],
        "flows": [
          "chunk'lar",
          "S",
          "sorgu"
        ]
      },
      {
        "title": "Latency: her adımı bütçele",
        "text": [
          "<b>Bütçeyi yürüt</b>: auth 20 ms, retrieval 150 ms, rerank 120 ms, LLM ilk token yaklaşık 600 ms. İlk kelimeye kadar kabaca 900 ms ve gerisi stream edilir.",
          "Bütçe aşılırsa kaldıraçlar reranker ve model boyutudur; hangisini önce çekeceğini söylersin."
        ],
        "metrics": [
          {
            "label": "Retrieval + rerank",
            "value": "270 ms"
          },
          {
            "label": "LLM ilk token",
            "value": "600 ms"
          },
          {
            "label": "İlk kelime",
            "value": "≈ 900 ms"
          }
        ],
        "flows": [
          "150 ms",
          "600 ms"
        ]
      },
      {
        "title": "Maliyet: tahmin et, sonra kes",
        "text": [
          "Günde 24,000 soru × yaklaşık 3,000 prompt token'ı günde 72 milyon token eder. Orta boy bir modelde bu kabaca günde $70, ayda yaklaşık $2,100.",
          "Önerebileceğin kesintiler: tekrarlanan soruların cevaplarını cache'le, basit sorguları gateway üzerinden daha küçük bir modele gönder ve context'i 5 chunk ile sınırla."
        ],
        "metrics": [
          {
            "label": "Token / gün",
            "value": "72 M"
          },
          {
            "label": "Maliyet / ay",
            "value": "≈ $2,100"
          }
        ],
        "flows": [
          "3k tok"
        ]
      },
      {
        "title": "Güvenlik: model görmeden önce filtrele",
        "text": [
          "Her chunk kaynak dokümanının <b>erişim etiketlerini</b> taşır. Retriever sıralamadan <em>önce</em> temsilcinin rolüne göre filtreler, böylece kısıtlı runbook'lar prompt'a asla ulaşmaz. Kendisine verileni saklaması için asla LLM'e güvenme.",
          "Ayrıca: ticket metnini güvenilmez say (prompt injection) ve loglarda müşteri verisini maskele."
        ],
        "subs": {
          "idx": "50k doküman, erişim etiketli chunk'lar",
          "ret": "role göre filtreler, sonra sıralar"
        },
        "flows": [
          "rol = L1"
        ]
      },
      {
        "title": "Eval'ler ve trade-off'larla kapat",
        "text": [
          "Çalıştığını nasıl anlayacağınla bitir: her prompt ya da index değişikliğinde çalışan bir offline eval set, temsilcilerden beğen/beğenme ve her cevap için trace'ler.",
          "Sonra trade-off'ları tek nefeste özetle: kalite için hybrid search ve reranking, latency için streaming, maliyet için routing ve caching, güvenlik için rol filtreleme."
        ],
        "takeaway": "Gereksinimler → basit diyagram → kalite, latency, maliyet, güvenlik üzerine derinlemesine → nasıl ölçeceğin.",
        "flows": [
          "trace"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bazı dokümanlar kıdemli temsilcilerle sınırlı. Bu nerede uygulanmalı?",
        "options": [
          "System prompt'ta: \"kısıtlı dokümanları açıklama\"",
          "Retriever'da, chunk'ları prompt'a ulaşmadan önce kullanıcının rolüne göre filtreleyerek",
          "UI'da, kısıtlı dokümanlara atıf yapan cevapları gizleyerek",
          "Modeli onlardan bahsetmeyecek şekilde fine-tune ederek"
        ],
        "why": "Prompt'taki her şey sızabilir. Erişim kontrolü, kısıtlı metnin modele asla ulaşmadığı retrieval'a aittir."
      },
      {
        "q": "Burada neden keyword aramasını vektör aramasıyla birleştiriyoruz?",
        "options": [
          "Vektör araması saniyede 3 sorguda çalışamaz",
          "Keyword araması, embedding'lerin bulanıklaştırabileceği hata kodları ve ürün adları gibi tam ifadeleri yakalar",
          "İkisini birlikte kullanmak reranker'ı kaldırıp latency kazandırır",
          "Keyword araması prompt'ları kısaltır ve token maliyetini düşürür"
        ],
        "why": "Embedding'ler anlamı yakalar ama tam tanımlayıcıları kaçırabilir. Hybrid search ikisini de alır."
      }
    ]
  }
});
