// Türkçe: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode ve ilk token süresi",
    "summary": "Yavaş bir cevabı iki aşamasına ayır ve her birini hangi kaldıracın hızlandırdığını gör.",
    "nodes": {
      "rep": {
        "label": "Çağrı merkezi temsilcisi",
        "sub": "bir öneri bekliyor"
      },
      "app": {
        "label": "Asistan servisi",
        "sub": "prompt'u kurar"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6,000 token: kurallar + transkript + dokümanlar"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "6,000 token'ı tek seferde okur",
        "tag": "aşama 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "token başına key + value"
      },
      "decode": {
        "label": "Decode",
        "sub": "adım başına bir token",
        "tag": "aşama 2"
      },
      "draft": {
        "label": "Draft model",
        "sub": "küçük, 4 token tahmin eder"
      }
    },
    "edges": {
      "r-a": "çağrı biter",
      "p-a": "6k token",
      "a-p": "prompt",
      "p-kv": "sakla",
      "p-d": "ilk token",
      "kv-d": "oku",
      "d-a": "token'lar",
      "a-r": "stream",
      "dr-d": "tahminler"
    },
    "steps": [
      {
        "title": "\"Öneri, arayan kapattıktan sonra çıkıyor\"",
        "text": [
          "Bir bankanın çağrı merkezi, temsilciye bir sonraki cevabı öneren bir asistan kullanıyor. Her istek 6,000 token'lık bir prompt taşıyor ve yaklaşık 250 token geri alıyor. 8.4 saniye sürüyor, bu yüzden temsilciler onu görmezden geliyor.",
          "Düzeltmek için 8.4 saniyenin nereye gittiğini bilmen gerekiyor. Her LLM cevabının maliyetleri çok farklı iki aşaması vardır."
        ],
        "takeaway": "Yavaşlık tek bir sorun değildir. Hangi aşamanın yavaş olduğunu bul.",
        "metrics": [
          {
            "label": "Toplam süre",
            "value": "8.4 sn"
          }
        ],
        "flows": [
          "başla",
          "6k"
        ]
      },
      {
        "title": "Aşama 1, prefill: tüm prompt'u tek seferde oku",
        "text": [
          "<b>Prefill</b>'de model 6,000 girdi token'ının hepsini tek büyük bir geçişte paralel olarak işler. GPU matematikle meşgul olduğu için prefill <em>compute-bound</em>'dur.",
          "İlk çıktı token'ıyla biter. O ana kadar geçen süre <b>time to first token (TTFT)</b>'dir ve prompt uzunluğuyla artar."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 sn"
          }
        ],
        "flows": [
          "6k"
        ]
      },
      {
        "title": "Prefill KV cache'i de doldurur",
        "text": [
          "Prompt'u okurken her katman her token için bir key ve bir value hesaplar. Bunlar bir daha hesaplanmasına gerek kalmasın diye <b>KV cache</b>'e kaydedilir.",
          "Cache olmadan her yeni çıktı token'ı 6,000 girdi token'ının hepsini yeniden okumak demek olurdu."
        ],
        "metrics": [
          {
            "label": "Cache boyutu",
            "value": "≈ 0.8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Aşama 2, decode: her seferinde bir token",
        "text": [
          "<b>Decode</b>'da model adım başına bir token üretir. Her adım az miktarda matematik yapmak için tüm model ağırlıklarını ve KV cache'i GPU belleğinden okur, bu yüzden decode <em>memory-bandwidth-bound</em>'dur.",
          "Token başına 33 ms'de 250 token yaklaşık 7.5 saniye sürer. Burada beklemenin çoğu prefill değil, decode."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 sn"
          },
          {
            "label": "Decode",
            "value": "250 × 33 ms ≈ 7.5 sn"
          }
        ],
        "flows": [
          "1.",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Her aşamayı doğru kaldıraçla düzelt",
        "text": [
          "Decode: bir paragraf yerine 3 kısa madde öneri iste (250 → 80 token) ve token'ları <b>stream</b> et, böylece temsilci ilki gelir gelmez okumaya başlasın.",
          "Prefill: ilk 4,000 token (kurallar ve örnekler) her seferinde aynı, bu yüzden <b>prompt caching</b> onların KV cache'ini yeniden kullanır ve TTFT düşer."
        ],
        "subs": {
          "prompt": "4,000 cache'li + 2,000 yeni token"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.35 sn"
          },
          {
            "label": "Toplam",
            "value": "≈ 3 sn"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Daha ileri: speculative decoding ve aşamaları ayırmak",
        "text": [
          "<b>Speculative decoding</b>: küçük bir draft model sonraki 4 token'ı tahmin eder ve büyük model 4'ünü de tek geçişte kontrol eder. Tahminler doğruysa, aynı çıktıyla tek adımın fiyatına birkaç token alırsın.",
          "Daha büyük ölçekte ekipler prefill ve decode'u ayrı GPU havuzlarında çalıştırır (<b>disaggregation</b>), böylece uzun prompt'lar diğer kullanıcıların decode'unu durdurmaz."
        ],
        "takeaway": "Prompt uzunluğu TTFT'yi, çıktı uzunluğu toplam süreyi belirler.",
        "metrics": [
          {
            "label": "Decode hızlanması",
            "value": "≈ 2×"
          }
        ],
        "flows": [
          "4 tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "TTFT iyi (0.4 sn) ama tam cevaplar 9 saniye sürüyor. En çok hangi değişiklik yardımcı olur?",
        "options": [
          "Prompt'un daha fazlasını cache'le",
          "Daha kısa çıktılar iste ve stream et",
          "Prompt'a daha fazla doküman ekle",
          "Sadece prefill için daha büyük bir GPU kullan"
        ],
        "why": "Süre, çıktı token sayısıyla ölçeklenen decode'da. Daha az token, stream edilerek, hem gerçek hem algılanan latency'yi düzeltir."
      },
      {
        "q": "Decode neden genelde compute yerine memory bandwidth ile sınırlıdır?",
        "options": [
          "Her adım az matematik yapar ama tüm ağırlıkları ve KV cache'i bellekten okumak zorundadır",
          "Decode CPU'da çalışır",
          "Prompt her adımda yeniden okunur",
          "Token'lar diskte saklanır"
        ],
        "why": "Adım başına bir token, okunan bayt başına çok az matematik demek; bu yüzden hızı bellek belirler."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Çok kullanıcıya hizmet: KV cache belleği, paged attention ve continuous batching",
    "summary": "Bir GPU'nun kaç kullanıcıya hizmet verebileceğini neden compute değil GPU belleğinin sınırladığını ve vLLM tarzı sunucuların bu sınırı nasıl yükselttiğini gör.",
    "nodes": {
      "queue": {
        "label": "İstek kuyruğu",
        "sub": "400 personel, chat + arama"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "kimin çalışacağına karar verir"
      },
      "weights": {
        "label": "Model ağırlıkları",
        "sub": "8B parametre × 2 bayt = 16 GB"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 GB boş"
      },
      "batch": {
        "label": "Çalışan batch",
        "sub": "birlikte decode edilen istekler"
      },
      "out": {
        "label": "Kullanıcılar",
        "sub": "stream edilen token'lar"
      }
    },
    "edges": {
      "q-s": "bekliyor",
      "s-b": "kabul et",
      "b-kv": "oku / yaz"
    },
    "groups": {
      "gpu": "Tek bir 80 GB GPU"
    },
    "steps": [
      {
        "title": "Tek GPU, 400 kullanıcı: sınır ne?",
        "text": [
          "Bir üretici 400 iç kullanıcı için 8B'lik açık bir modeli tek bir 80 GB GPU'da kendisi barındırıyor. Ağırlıklar 16 GB yer kaplıyor. Kalan ~60 GB, aynı anda kaç sohbetin çalışabileceğine karar veriyor.",
          "Bu boş bellek KV cache'i tutar ve çoğu insanın beklediğinden çok daha hızlı dolar."
        ],
        "takeaway": "Ağırlıklardan sonra kaç kullanıcının sığacağına KV cache karar verir.",
        "metrics": [
          {
            "label": "Ağırlıklar",
            "value": "16 GB"
          },
          {
            "label": "KV için boş",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "İşlemdeki her token bellek tüketir",
        "text": [
          "Bu model için her token yaklaşık 128 KB key ve value tutar (32 katman × 8 head × 128 boyut × 2 × 2 bayt). 4,000 token'lık bir sohbet çalışırken 0.5 GB tutar.",
          "Yani aynı anda kullanıcı sayısı kabaca boş bellek bölü işlemdeki token'dır. Uzun prompt'lar sığan kullanıcı sayısını doğrudan azaltır."
        ],
        "subs": {
          "kv": "token başına 128 KB"
        },
        "metrics": [
          {
            "label": "4k token'lık sohbet",
            "value": "0.5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Naif ayırma çoğunu boşa harcar",
        "text": [
          "Basit bir sunucu her istek için önceden maksimum uzunlukta (8,192 token = 1 GB) bir blok ayırır. Bu 60 slot verir.",
          "Ama ortalama istek sadece 1,500 token kullanır, bu yüzden ayrılan belleğin yaklaşık %80'i boş dururken yeni kullanıcılar kuyrukta bekler."
        ],
        "subs": {
          "kv": "60 slot, ~%80 ayrılmış ama boş",
          "queue": "140 bekliyor"
        },
        "metrics": [
          {
            "label": "Eşzamanlı",
            "value": "60"
          },
          {
            "label": "Boşa giden bellek",
            "value": "~%80"
          }
        ]
      },
      {
        "title": "Paged attention: küçük sayfalarla ayır",
        "text": [
          "<b>Paged attention</b>, KV cache'i bir istek büyüdükçe dağıtılan küçük bloklara (her biri 16 token) böler; tıpkı bir işletim sistemindeki sanal bellek sayfaları gibi. Blokların yan yana durması gerekmez.",
          "İsraf yüzde birkaça düşer ve aynı 60 GB artık yaklaşık 300 ortalama sohbet tutar."
        ],
        "subs": {
          "kv": "16 token'lık sayfalar, ~300 sohbet",
          "queue": "0 bekliyor"
        },
        "metrics": [
          {
            "label": "Eşzamanlı",
            "value": "~300"
          },
          {
            "label": "Boşa giden bellek",
            "value": "< %4"
          }
        ]
      },
      {
        "title": "Static batching: herkes en yavaşı bekler",
        "text": [
          "GPU'lar birçok isteği tek bir batch'te decode ettiğinde verimlidir. 32'lik static bir batch birlikte başlar ve birlikte biter.",
          "Bir istek 900 token, çoğu 40 token yazıyorsa, biten slotlar uzun olan bitene kadar boşta durur ve yeni istekler katılamaz."
        ],
        "subs": {
          "batch": "32 slotun 29'u boşta, 1'ini bekliyor"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "1,100 tok/sn"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching: her adımda katıl ve ayrıl",
        "text": [
          "<b>Continuous batching</b>'de scheduler her decode adımından sonra kontrol eder: biten istekler ayrılır, bekleyenler hemen katılır. Batch dolu kalır.",
          "vLLM gibi sunucular bunu varsayılan olarak paged attention ile birleştirir. Aynı GPU'da throughput saniyede 1,100'den yaklaşık 3,900 token'a çıktı."
        ],
        "takeaway": "Paged attention daha çok kullanıcı sığdırır; continuous batching GPU'yu onlarla meşgul tutar.",
        "subs": {
          "batch": "slotlar her adımda dolar"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "3,900 tok/sn"
          },
          {
            "label": "Medyan bekleme",
            "value": "< 0.3 sn"
          }
        ],
        "flows": [
          "istek",
          "katıl",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kullanıcılar kendi barındırılan bir modelde uzun kuyruklar bildiriyor, ama GPU compute sadece %30 kullanılıyor. En olası sınır ne?",
        "options": [
          "Model çok küçük",
          "İstek başına maksimum uzunluk ayırarak boşa harcanan KV cache belleği",
          "Ağ kartı",
          "Tokenizer"
        ],
        "why": "Bellek istek başına maksimum uzunlukta ayrıldığında GPU, compute'u bitmeden çok önce kullanıcılar için yer bulamaz hale gelir."
      },
      {
        "q": "Continuous batching neyi değiştirir?",
        "options": [
          "Her token'ı hesaplamayı hızlandırır",
          "İstekler her decode adımından sonra batch'e katılabilir ya da ayrılabilir",
          "Model ağırlıklarını sıkıştırır",
          "Tekrarlanan soruların cevaplarını cache'ler"
        ],
        "why": "Biten isteklerin boşalttığı slotlar hemen doldurulur, böylece GPU sabit bir batch'teki en yavaş isteği asla beklemez."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API mi, kendi sunucun mu? Quantization ve istek başına maliyet",
    "summary": "Tek bir isteğin maliyetini hesapla, sonra quantize edip açık bir modeli kendin çalıştırmanın ne zaman değdiğine karar ver.",
    "nodes": {
      "app": {
        "label": "Hasar uygulaması",
        "sub": "2M istek / ay"
      },
      "api": {
        "label": "Hosted API",
        "sub": "1M token başına $3 girdi / $15 çıktı"
      },
      "vllm": {
        "label": "vLLM sunucusu",
        "sub": "açık 70B model, senin GPU'ların"
      },
      "weights": {
        "label": "Model ağırlıkları",
        "sub": "70B × 16-bit = 140 GB"
      },
      "evals": {
        "label": "Eval set",
        "sub": "baseline %86.0"
      },
      "laptop": {
        "label": "Laptop'ta Ollama",
        "sub": "llama.cpp ile GGUF"
      }
    },
    "edges": {
      "a-api": "3,000 girdi + 300 çıktı",
      "a-v": "aynı istek",
      "v-w": "yükler",
      "w-e": "kaliteyi kontrol et",
      "a-l": "demo, geliştirme"
    },
    "steps": [
      {
        "title": "Önce tek bir isteği fiyatla",
        "text": [
          "Bir sigortacının hasar uygulaması ayda 2 milyon istek gönderiyor; her biri yaklaşık 3,000 girdi ve 300 çıktı token'ı. Milyon girdi token'ı başına $3 ve milyon çıktı token'ı başına $15'dan:",
          "3,000 × $3/1M + 300 × $15/1M = $0.009 + $0.0045 = <b>istek başına $0.0135</b>, yani ayda yaklaşık $27,000. Sonraki her kararı bu tek sayı yönlendirir."
        ],
        "takeaway": "İstek başına maliyet × hacim, müşterinin finans ekibinin soracağı sayıdır.",
        "metrics": [
          {
            "label": "İstek başına",
            "value": "$0.0135"
          },
          {
            "label": "Ay başına",
            "value": "$27,000"
          }
        ],
        "flows": [
          "istek"
        ]
      },
      {
        "title": "En ucuz kaldıraç: daha az token gönder",
        "text": [
          "Maliyetin üçte ikisi girdi. Tekrarlanan politika metnini kırpmak prompt'u 3,000'den 1,800 token'a indirir ve prompt caching sabit 1,200 token'lık prefix'i indirimli faturalar.",
          "GPU'lardan bahsetmeden önce, eval set'te kalite değişmeden fatura kabaca %40 düşer."
        ],
        "labels": {
          "a-api": "1,800 girdi (1,200 cache'li) + 300 çıktı"
        },
        "metrics": [
          {
            "label": "İstek başına",
            "value": "≈ $0.008"
          },
          {
            "label": "Ay başına",
            "value": "≈ $16,000"
          }
        ],
        "flows": [
          "istek"
        ]
      },
      {
        "title": "Kendi sunucunda barındırmak: model sığmalı",
        "text": [
          "Bazı hasarlar sigortacının veri merkezinde kalması gereken tıbbi kayıtlar içeriyor, bu yüzden açık bir 70B modelini vLLM üzerinde çalıştırmayı düşünüyorsun.",
          "Ağırlık başına 16 bit'te 70B parametre, daha hiç KV cache olmadan, sadece yüklemek için 140 GB ister. Bu, modelin her kopyası için iki 80 GB GPU demek."
        ],
        "flows": [
          "istek",
          "yükle"
        ],
        "callout": "140 GB > tek bir 80 GB GPU"
      },
      {
        "title": "Quantization: ağırlık başına daha az bit",
        "text": [
          "<b>Quantization</b> her ağırlığı 16 yerine 4 bit'te, küçük ağırlık grupları başına bir ölçek faktörüyle saklar. Model yaklaşık 38 GB'a küçülür ve KV cache'e yer kalacak şekilde tek bir GPU'ya sığar. Token başına daha az bayt okunduğu için decode da hızlanır.",
          "Bedava değil: eval set'i yeniden çalıştır. Burada skor %86.0'dan %84.9'a düşüyor; müşteri bu iş yükü için bunu kabul ediyor."
        ],
        "subs": {
          "weights": "4-bit: ≈ 38 GB",
          "evals": "%86.0 → %84.9"
        },
        "metrics": [
          {
            "label": "Boyut",
            "value": "140 → 38 GB"
          },
          {
            "label": "Kalite",
            "value": "−1.1 puan"
          }
        ],
        "flows": [
          "çalıştır"
        ]
      },
      {
        "title": "Tam aylık maliyeti karşılaştır",
        "text": [
          "İki GPU (yedeklilik ve zirveler için her birinde bir model) saati yaklaşık $2.50'dan ayda kabaca $3,600 eder, artı onları çalıştıracak bir mühendisin zamanının bir kısmı.",
          "Bu sabit hacimde kendi sunucunda barındırmak kazanır ve veriyi yerinde tutar. Ayda 50,000 istekte API yaklaşık $400 tutar ve GPU'lar çoğunlukla boşta durur. Kararı zevk değil, hacim ve veri kuralları verir."
        ],
        "subs": {
          "vllm": "2 GPU, ≈ $3,600 / ay"
        },
        "metrics": [
          {
            "label": "API (kırpılmış)",
            "value": "≈ $16,000/ay"
          },
          {
            "label": "Kendi sunucun",
            "value": "≈ $3,600/ay + ops"
          }
        ]
      },
      {
        "title": "İşe uygun engine'i seç",
        "text": [
          "Çok sayıda eşzamanlı kullanıcı için throughput'a göre yapılmış bir serving engine kullan: paged attention ve continuous batching'li vLLM, SGLang ya da TensorRT-LLM.",
          "İnternetin olmadığı bir müşteri toplantısında laptop demosu için Ollama, quantize edilmiş bir GGUF dosyasını llama.cpp üzerinden bir CPU'da ya da küçük bir GPU'da çalıştırır. Tek bir kişi için harika, 2 milyon istek için değil."
        ],
        "takeaway": "Önce token'ları kırp; hacim ya da veri kuralları gerektirdiğinde kendin barındır; kaliteyi her zaman yeniden kontrol et.",
        "flows": [
          "prod",
          "demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir isteğin 2,000 girdi ve 500 çıktı token'ı var; fiyatı milyon başına $3 ve $15. Maliyeti ne?",
        "options": [
          "$0.0060",
          "$0.0135",
          "$0.0315",
          "$0.0075"
        ],
        "why": "2,000 × $3/1M = $0.006 ve 500 × $15/1M = $0.0075, yani $0.0135. Çıktı token'ları çoğu zaman daha pahalı kısımdır."
      },
      {
        "q": "Bir modeli 16-bit'ten 4-bit'e quantize ediyorsun. Yayına almadan önce ne yapmalısın?",
        "options": [
          "Hiçbir şey, kalite aynı",
          "Eval set'i yeniden çalıştır ve kalite düşüşünün kabul edilebilir olduğunu doğrula",
          "Sıfırdan yeniden eğit",
          "Context window'u ikiye katla"
        ],
        "why": "Quantization genelde biraz kaliteye mal olur, bazen belirli görevlerde daha fazlasına. Kabul edilebilir olup olmadığını sadece eval set'in söyler."
      }
    ]
  }
});
