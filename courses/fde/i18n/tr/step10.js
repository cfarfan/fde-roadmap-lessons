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
          "Token başına 30 ms'de 250 token yaklaşık 7.5 saniye sürer. Burada beklemenin çoğu prefill değil, decode."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 sn"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7.5 sn"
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
          "Decode düşük hassasiyetli hesap kullanır ve GPU bunu prefill'den yavaş çalıştırır",
          "Prompt her adımda yeniden okunur",
          "KV cache CPU belleğinde durur ve her adımda GPU'ya kopyalanır"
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
          "Bu model için her token yaklaşık 128 KB key ve value tutar (32 katman × 8 KV head × 128 boyut × 2 × 2 bayt). 4,000 token'lık bir sohbet çalışırken 0.5 GB tutar.",
          "Yani aynı anda kullanıcı sayısı kabaca boş bellek bölü <b>işlemdeki token</b>'dır. Uzun prompt'lar sığan kullanıcı sayısını doğrudan azaltır."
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
          "Basit bir sunucu her istek için önceden <b>maksimum uzunlukta</b> (8,192 token = 1 GB) bir blok ayırır. Bu 60 slot verir.",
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
          "GPU'lar birçok isteği tek bir batch'te decode ettiğinde verimlidir. 32'lik <b>static bir batch</b> birlikte başlar ve birlikte biter.",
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
          "80 GB'ın çoğunu kaplayan model ağırlıkları",
          "İstek başına maksimum uzunluk ayırarak boşa harcanan KV cache belleği",
          "Kullanıcılarla GPU sunucusu arasındaki ağ bant genişliği",
          "Her istekten önce CPU'da çalışan tokenizer"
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
  "inference-optimization-tricks": {
    "title": "Daha hızlı, daha ucuz inference için dört kaldıraç",
    "summary": "Bir seyahat acentesinin self-host modeli yavaş ve pahalı; dört kaldıracı tek tek çek ve her birinin hangi ibreyi oynattığını izle.",
    "nodes": {
      "app": {
        "label": "Destek uygulaması",
        "sub": "8k girdi, 300 çıktı"
      },
      "model": {
        "label": "70B model",
        "sub": "2 GPU'da 16-bit"
      },
      "lat": {
        "label": "Latency",
        "sub": "TTFT 1.5 sn, toplam 10.5 sn"
      },
      "cost": {
        "label": "Maliyet",
        "sub": "2 GPU ≈ $3,600/ay"
      },
      "quant": {
        "label": "Quantization",
        "sub": "16 → 4 bit",
        "tag": "kaldıraç 1"
      },
      "spec": {
        "label": "Taslak model",
        "sub": "speculative decoding",
        "tag": "kaldıraç 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "çip içi bellekte tile'lar",
        "tag": "kaldıraç 3"
      },
      "prefix": {
        "label": "Prefix cache",
        "sub": "3,000 token'lık prompt tekrar",
        "tag": "kaldıraç 4"
      }
    },
    "edges": {
      "a-m": "istek",
      "m-l": "hız",
      "m-c": "fatura",
      "q-m": "4-bit ağırlıklar",
      "s-m": "tahminler",
      "f-m": "tile'lı attention",
      "p-m": "tekrar KV"
    },
    "steps": [
      {
        "title": "\"Çok yavaş ve çok pahalı\"",
        "text": [
          "Bir seyahat acentesi açık bir 70B modeli kendi iki GPU'sunda çalıştırıyor. Her istek 8,000 token'lık bir prompt gönderiyor ve 300 token'lık bir cevap alıyor. Temsilciler 10.5 saniye bekliyor; finans ayda $3,600 görüyor.",
          "Dört <b>kaldıracın</b> var ve her biri farklı bir ibreyi oynatıyor. Önce hangi sayının can yaktığını sor."
        ],
        "takeaway": "Can yakan sayıyı adlandır: ilk token, toplam süre ya da maliyet.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 sn"
          },
          {
            "label": "Toplam",
            "value": "10.5 sn"
          },
          {
            "label": "Maliyet",
            "value": "$3,600/ay"
          }
        ],
        "flows": [
          "istek",
          "10.5 sn",
          "$"
        ]
      },
      {
        "title": "Kaldıraç 1: quantization faturayı küçültür",
        "text": [
          "<b>Quantization</b>'ı 0. adımda gördün: 16-bit ağırlıklar 4-bit olur, böylece 140 GB yaklaşık 40 GB'a iner ve modeli tek GPU taşır. Fatura yarıya düşer.",
          "Decode da hızlanır (token başına 30 → 20 ms), çünkü her token daha az byte okur. Eval'leri yeniden çalıştır: kalite biraz düşer."
        ],
        "subs": {
          "model": "1 GPU'da 4-bit",
          "cost": "1 GPU ≈ $1,800/ay",
          "lat": "TTFT 1.5 sn, toplam 7.5 sn"
        },
        "metrics": [
          {
            "label": "Ağırlıklar",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Toplam",
            "value": "7.5 sn"
          },
          {
            "label": "Maliyet",
            "value": "$1,800/ay"
          }
        ],
        "flows": [
          "4-bit",
          "$"
        ]
      },
      {
        "title": "Kaldıraç 2: küçük model tahmin eder, büyük olan kontrol eder",
        "text": [
          "<b>Speculative decoding</b>'de küçük bir taslak model sonraki 4 token'ı tahmin eder. 70B model dördünü tek geçişte kontrol eder ve doğru ön kısmı tutar, ilk hatayı kendisi düzeltir.",
          "Burada 4 tahminin yaklaşık 3'ü tutuyor, bu yüzden decode ≈ 2× hızlı çalışır. Metin, büyük modelin tek başına yazacağıyla birebir aynı."
        ],
        "subs": {
          "lat": "TTFT 1.5 sn, toplam 4.5 sn"
        },
        "metrics": [
          {
            "label": "Token başına",
            "value": "20 → 10 ms"
          },
          {
            "label": "Toplam",
            "value": "4.5 sn"
          }
        ],
        "flows": [
          "4 tahmin",
          "3 tut + 1"
        ],
        "callout": "\"Lizbon'a uçuşunuz\" ✓✓✓ ✗ → 3'ü tut, 1'i düzelt"
      },
      {
        "title": "Kaldıraç 3: FlashAttention attention'ı çipte tutar",
        "text": [
          "Attention her prompt token'ını diğer hepsiyle karşılaştırır: 8,000 token, head başına 64 milyon skor demek. Düz kod hepsini GPU belleğine yazar ve geri okur.",
          "<b>FlashAttention</b> onları hızlı çip içi bellekte küçük tile'lar halinde hesaplar ve tam tabloyu hiç saklamaz. Aynı matematik, çok daha az bellek trafiği, bu yüzden prefill hızlanır."
        ],
        "subs": {
          "lat": "TTFT 1.0 sn, toplam 4.0 sn"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 → 1.0 sn"
          },
          {
            "label": "Toplam",
            "value": "4.0 sn"
          }
        ],
        "flows": [
          "tile",
          "1.0 sn"
        ]
      },
      {
        "title": "Kaldıraç 4: ortak prompt'u asla yeniden okuma",
        "text": [
          "Her prompt'un ilk 3,000 token'ı aynı rezervasyon politikaları. <b>Prefix caching</b> ile sunucu ilk istekten sonra onların KV cache'ini tutar ve sonraki istekler sadece 5,000 yeni token'ı işler.",
          "Kendi sunucunda tek bir cache kopyası bütün gün her temsilciye hizmet eder."
        ],
        "takeaway": "Her istekte aynı prefix mi var? Bir kez cache'le.",
        "subs": {
          "lat": "TTFT 0.6 sn, toplam 3.6 sn"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.6 sn"
          },
          {
            "label": "Toplam",
            "value": "3.6 sn"
          }
        ],
        "flows": [
          "istek",
          "KV 3k"
        ]
      },
      {
        "title": "Hangi şikâyete hangi kaldıraç",
        "text": [
          "\"Fatura çok yüksek\" ya da \"sığmıyor\": quantization. \"Cevaplar yavaş yazılıyor\": speculative decoding. \"Uzun dokümanlar yavaş\": FlashAttention. Ortak bir prompt varken \"ilk kelime çok uzun sürüyor\": prefix caching.",
          "vLLM gibi engine'ler dördünü de sunar. Senin işin: <b>önce ölç</b>, sonra doğru olanı çek."
        ],
        "takeaway": "TTFT'yi, toplam süreyi ve maliyeti ölç, sonra can yakan sayıyı oynatan kaldıracı çek.",
        "metrics": [
          {
            "label": "Toplam",
            "value": "10.5 → 3.6 sn"
          },
          {
            "label": "TTFT",
            "value": "1.5 → 0.6 sn"
          },
          {
            "label": "Maliyet",
            "value": "$3,600 → $1,800/ay"
          }
        ],
        "flows": [
          "4-bit",
          "4 tahmin",
          "tile",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir hukuk bürosunun self-host modeli ilk kelimeyi 0.3 sn'de gösteriyor ama 600 token'lık sözleşme özetlerinin bitmesi 15 sn sürüyor. GPU bütçesi sorun değil. İlk hangi kaldıraç?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "GPU'da daha büyük batch'ler"
        ],
        "why": "Süre decode'da, geçiş başına bir token. Speculative decoding büyük modelin her geçişinde birkaç token alır, çıktı da aynı kalır."
      },
      {
        "q": "Bir bankanın 50 dahili botunun hepsi aynı 5,000 token'lık compliance prompt'uyla başlıyor ve ilk token 2 sn sürüyor. En çok ne yardımcı olur?",
        "options": [
          "Prefix caching",
          "4-bit'e quantize etmek",
          "Speculative decoding",
          "Daha kısa cevaplar istemek"
        ],
        "why": "Yavaş ilk token artı birebir aynı uzun prefix, tekrarlanan prefill işi demek. Prefix'in KV'sini cache'lemek bunu her istekte atlar."
      }
    ]
  },
  "inference-engines": {
    "title": "Inference engine'i çalışacağı yere göre seç",
    "summary": "Bir elektrik şirketi tek bir 8B modeli üç şekilde sunuyor: offline bir laptop'ta llama.cpp, bir prompt'u paylaşan agent'lar için SGLang, fırtına gecesi trafiği için TensorRT-LLM.",
    "nodes": {
      "rule": {
        "label": "Önce sor",
        "sub": "Donanım? Trafik? Ekip becerisi?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "fine-tune · 16-bit'te 16 GB"
      },
      "build": {
        "label": "Engine build",
        "sub": "kernel'ları birleştirir, FP8",
        "tag": "derleme adımı"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "4-bit GGUF · 4.9 GB",
        "tag": "engine"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "RadixAttention ile prefix cache",
        "tag": "engine"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "H100 için build · FP8",
        "tag": "engine"
      },
      "tech": {
        "label": "Saha teknisyeni",
        "sub": "laptop, internet yok",
        "tag": "offline"
      },
      "agents": {
        "label": "Agent platformu",
        "sub": "40 agent, aynı 3k prompt",
        "tag": "dahili"
      },
      "pub": {
        "label": "Kesinti chat'i",
        "sub": "fırtına zirvesi: 2,000 kişi",
        "tag": "herkese açık"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "çok agent",
      "d-pub": "zirveler",
      "m-l": "GGUF, 4.9 GB",
      "m-s": "ağırlıklar",
      "b-t": "engine"
    },
    "steps": [
      {
        "title": "Tek model, çalışacağı üç yer",
        "text": [
          "Bir elektrik şirketi bir 8B modeli kendi tamir kılavuzlarıyla fine-tune etti. Onu üç yerde istiyor: sinyal olmayan trafo merkezlerindeki teknisyen laptop'larında, 40 dahili agent'ta ve fırtınalarda patlayan herkese açık bir kesinti chat'inde.",
          "<b>Inference engine</b>, ağırlıkları yükleyip token sunan yazılımdır. Üçüne birden uyan tek bir engine yok."
        ],
        "takeaway": "Aynı ağırlıklar, farklı engine'ler: çalışacağı yere göre seç.",
        "metrics": [
          {
            "label": "Model",
            "value": "8B · 16 GB"
          },
          {
            "label": "Kurulum",
            "value": "3"
          }
        ],
        "flows": [
          "?",
          "?",
          "?"
        ]
      },
      {
        "title": "Laptop, internet yok: llama.cpp",
        "text": [
          "Trafo merkezinde cloud yok. llama.cpp, laptop'un CPU'sunda ya da Apple silicon'unda tek bir <b>GGUF</b> dosyasından çalışır: 4 bit'e quantize edilmiş ağırlıklar, 16 GB'tan yaklaşık 4.9 GB'a.",
          "Bir teknisyen tamamen offline olarak saniyede yaklaşık 25 token alır. Tek kullanıcı için mükemmel, yüzlerce kişi için yapılmamış."
        ],
        "subs": {
          "tech": "≈ 25 tok/sn · 1 kişi"
        },
        "metrics": [
          {
            "label": "Hız",
            "value": "≈ 25 tok/sn"
          },
          {
            "label": "Kullanıcı",
            "value": "1"
          },
          {
            "label": "Ağ",
            "value": "gerekmez"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "\"Burada sinyal yok, yine de cevap veriyor.\""
      },
      {
        "title": "40 agent, tek ortak prompt: SGLang",
        "text": [
          "Her agent çağrısı aynı 3,000 token'lık kurallar ve tool şemalarıyla başlıyor, artı yaklaşık 200 yeni token. SGLang'in <b>RadixAttention</b>'ı prefix'leri bir KV cache ağacında tutar, böylece her çağrı ortak 3,000'i yeniden kullanır ve sadece kendi 200'ünü prefill eder.",
          "Hızlı constrained decoding'i de agent'ların JSON'unu geçerli tutar."
        ],
        "takeaway": "Ortak prefix'li çok sayıda çağrı mı? Onu yeniden kullanan bir engine seç.",
        "subs": {
          "agents": "≈ 4,000 tok/sn · 40 agent"
        },
        "metrics": [
          {
            "label": "Çağrı başı prefill",
            "value": "3,200 → 200 tok"
          },
          {
            "label": "Throughput",
            "value": "≈ 4,000 tok/sn"
          }
        ],
        "flows": [
          "istek",
          "JSON"
        ],
        "callout": "3,200 token'ın 3,000'i zaten cache'te"
      },
      {
        "title": "Fırtına gecesi: TensorRT-LLM ile derle",
        "text": [
          "Fırtına vurduğunda herkese açık chat, 4 H100 GPU'luk sabit bir filoda 2,000 kullanıcıya fırlıyor. NVIDIA'nın derleyicisi TensorRT-LLM, tam o GPU için bir <b>engine build</b> çalıştırır.",
          "Birçok küçük GPU işlemini daha az kernel'da birleştirir ve ağırlıkları FP8'de saklayarak yarıya, yaklaşık 8 GB'a indirir."
        ],
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × H100"
          },
          {
            "label": "Ağırlıklar",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "ağırlıklar",
          "H100 engine"
        ]
      },
      {
        "title": "En yüksek throughput, daha çok ops işi",
        "text": [
          "Derlenmiş engine 2,000 kullanıcıya saniyede yaklaşık 24,000 token stream eder; aynı kartlarda varsayılan bir kurulumdan kabaca 30% fazla.",
          "Bedeli: yeni bir fine-tune, yeni bir GPU tipi ya da bir engine güncellemesi her seferinde bir <b>rebuild</b> ve yeniden test demek. Müşteriye NVIDIA araçlarında rahat bir ekibe ihtiyaçları olduğunu söyle."
        ],
        "subs": {
          "pub": "≈ 24,000 tok/sn · 2,000 kişi"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "≈ 24,000 tok/sn"
          },
          {
            "label": "Ops eforu",
            "value": "yüksek"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Yeni ağırlık ya da yeni GPU = rebuild"
      },
      {
        "title": "Donanıma, trafiğe ve ekibe göre seç",
        "text": [
          "Aynı 8B model, üç engine. Birini söylemeden önce müşteriye <b>donanımı, trafiği ve ekibi</b> sor: neyin üzerinde çalışacak, kaç kullanıcı ve ne kadar ortak prompt var, kim işletecek.",
          "Hiçbir şey özel bir yere işaret etmiyorsa yaygın varsayılan vLLM. Sonra onların kendi prompt'larıyla benchmark yap."
        ],
        "takeaway": "Engine'i donanıma, trafiğe ve onu işletecek ekibe göre seç.",
        "metrics": [
          {
            "label": "Laptop",
            "value": "25 tok/sn · 1"
          },
          {
            "label": "Agent'lar",
            "value": "4k tok/sn · 40"
          },
          {
            "label": "Herkese açık",
            "value": "24k tok/sn · 2,000"
          }
        ],
        "flows": [
          "25",
          "4k",
          "24k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir maden şirketi 8B modelini, ağ olmayan bir madenin derinliklerinde, laptop başına bir müfettişle dayanıklı laptop'larda istiyor. Hangi engine uygun?",
        "options": [
          "Bir H100 filosunda TensorRT-LLM",
          "Prefix yeniden kullanımı için SGLang",
          "4-bit GGUF dosyasıyla llama.cpp",
          "Stream ettiği sürece herhangi bir engine"
        ],
        "why": "Offline, tek kullanıcı, mütevazı donanım: llama.cpp quantize edilmiş bir GGUF modelini CPU ya da Apple silicon üzerinde yerel olarak çalıştırır. Sunucu engine'leri bir GPU makinesi ve çok kullanıcı varsayar."
      },
      {
        "q": "Bir hukuk bürosu, hepsi aynı 5,000 token'lık talimatlarla başlayan 200 inceleme agent'ını, tipi birkaç ayda bir değişen kiralık GPU'larda çalıştırıyor. En iyi ilk seçim?",
        "options": [
          "Ortak 5,000 token'lık prefix yeniden kullanılsın diye SGLang",
          "En yüksek throughput için TensorRT-LLM",
          "Her avukatın laptop'unda llama.cpp"
        ],
        "why": "Asıl kazanç ortak prefix ve SGLang onu GPU başına build olmadan yeniden kullanır. GPU tipinin sık değişmesi sık TensorRT-LLM rebuild'leri demek olurdu."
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
          "Maliyetin üçte ikisi girdi. <b>Tekrarlanan politika metnini kırpmak</b> prompt'u 3,000'den 1,800 token'a indirir ve prompt caching sabit 1,200 token'lık prefix'i indirimli faturalar.",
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
          "<b>Quantization</b> her ağırlığı 16 yerine 4 bit'te, küçük ağırlık grupları başına bir ölçek faktörüyle saklar. Model yaklaşık 40 GB'a küçülür, KV cache'e yer kalacak şekilde tek bir GPU'ya sığar ve decode hızlanır.",
          "Eval set'i yeniden çalıştır: skor %86.0'dan %84.9'a düşüyor ve müşteri bunu kabul ediyor."
        ],
        "subs": {
          "weights": "4-bit: ≈ 40 GB",
          "evals": "%86.0 → %84.9"
        },
        "metrics": [
          {
            "label": "Boyut",
            "value": "140 → 40 GB"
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
          "Bu sabit hacimde kendi sunucunda barındırmak kazanır ve veriyi yerinde tutar. Ayda 50,000 istekte API yaklaşık $400 tutar ve GPU'lar çoğunlukla boşta durur. Kararı zevk değil, <b>hacim ve veri kuralları</b> verir."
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
          "Çok sayıda eşzamanlı kullanıcı için önceki dersteki throughput engine'lerinden birini, örneğin vLLM'i kullan.",
          "İnternetin olmadığı bir müşteri toplantısında laptop demosu için <b>Ollama</b>, quantize edilmiş bir GGUF dosyasını llama.cpp üzerinden bir CPU'da ya da küçük bir GPU'da çalıştırır. Tek bir kişi için harika, 2 milyon istek için değil."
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
        "q": "Bir isteğin 1,000 girdi ve 600 çıktı token'ı var; fiyatı milyon başına $3 ve $15. Maliyeti ne?",
        "options": [
          "$0.0030",
          "$0.0120",
          "$0.0168",
          "$0.0090"
        ],
        "why": "1,000 × $3/1M = $0.003 ve 600 × $15/1M = $0.009, yani $0.012. Çıktı token'ları çoğu zaman daha pahalı kısımdır."
      },
      {
        "q": "Bir modeli 16-bit'ten 4-bit'e quantize ediyorsun. Yayına almadan önce ne yapmalısın?",
        "options": [
          "Hiçbir şey, çünkü 4-bit kaliteyi gürültü sınırında tutar",
          "Eval set'i yeniden çalıştır ve kalite düşüşünün kabul edilebilir olduğunu doğrula",
          "Kaybedilen kaliteyi geri kazanmak için 4-bit'te fine-tune et",
          "Tek GPU'ya sığdığını kontrol et, çünkü tek risk boyut"
        ],
        "why": "Quantization genelde biraz kaliteye mal olur, bazen belirli görevlerde daha fazlasına. Kabul edilebilir olup olmadığını sadece eval set'in söyler."
      }
    ]
  }
});
