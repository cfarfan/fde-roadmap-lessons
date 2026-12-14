// Türkçe: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "next-token-sampling": {
    "title": "Bir LLM nasıl yazar: her seferinde bir token",
    "summary": "Token'lar, sonraki token olasılıkları, temperature ve top-p, ve uzun cevapların neden zaman aldığı.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Your flight to Denver has been\"",
        "tag": "havayolu destek botu"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "metin → token ID'leri"
      },
      "llm": {
        "label": "LLM",
        "sub": "tek forward pass"
      },
      "probs": {
        "label": "Sonraki token olasılığı",
        "sub": "her token için bir olasılık"
      },
      "samp": {
        "label": "Sampler",
        "sub": "bir token seçer"
      },
      "out": {
        "label": "Şimdiye kadarki cevap",
        "sub": "…has been",
        "tag": "çıktı"
      }
    },
    "edges": {
      "p-t": "metin",
      "t-l": "ID'ler",
      "l-p": "softmax",
      "p-s": "seç",
      "s-o": "ekle",
      "o-l": "geri besle"
    },
    "steps": [
      {
        "title": "Metin token'a dönüşür",
        "text": [
          "Bir havayolunun destek botu bir cevabın yarısında: \"Your flight to Denver has been\". Model asla harfleri görmez. Bir tokenizer metni <b>token</b>'lara, yani sık geçen karakter parçalarına böler ve her birini bir ID numarasına eşler.",
          "Burada bu 6 token ediyor. İngilizcede bir token kabaca 4 karakter ya da bir kelimenin ¾'ü kadardır; hem fiyatlandırma hem limitler token cinsinden sayılır."
        ],
        "takeaway": "LLM'ler kelimeyle değil, token'la okur ve faturalar.",
        "subs": {
          "tok": "Your · flight · to · Denver · has · been"
        },
        "metrics": [
          {
            "label": "Token",
            "value": "6"
          },
          {
            "label": "Pratik kural",
            "value": "≈ 4 karakter / token"
          }
        ],
        "flows": [
          "metin",
          "6 ID"
        ]
      },
      {
        "title": "Model olası her sonraki token'ı puanlar",
        "text": [
          "Network'ten bir geçiş, kelime dağarcığındaki her token için (yaklaşık 100,000 tane) ham bir skor (logit) üretir. Softmax bu skorları toplamı %100 olan olasılıklara çevirir.",
          "Model bir cümle üretmez. Sadece bu tek dağılımı üretir: sırada ne gelmesi muhtemel."
        ],
        "takeaway": "Bir LLM, sonraki token olasılığı makinesidir.",
        "subs": {
          "probs": "delayed %62 · cancelled %21 · moved %9 · … · purple %0.001"
        },
        "flows": [
          "logit'ler"
        ]
      },
      {
        "title": "Temperature: ne kadar maceracı olsun",
        "text": [
          "Sampler bir token seçer. <b>Temperature 0</b>'da her zaman en üstteki seçeneği, \"delayed\"ı alır (greedy decoding). <b>Temperature 1</b>'de olasılıklara göre rastgele çeker; yani yaklaşık her beş cevaptan biri \"cancelled\" der.",
          "İnsanlara uçuşları hakkında bilgi veren bir destek botu için bu bir felaket. Bilgi ve extraction için düşük temperature; beyin fırtınası ve pazarlama metni için daha yüksek."
        ],
        "takeaway": "Temperature olasılıkları yeniden şekillendirir; düşük daha öngörülebilir demek.",
        "subs": {
          "samp": "temperature 0.2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "her zaman \"delayed\""
          },
          {
            "label": "temp 1.0",
            "value": "%21 \"cancelled\""
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Top-p: uzun kuyruğu kes",
        "text": [
          "Orta bir temperature'da bile binlerce küçük olasılıklı token toplanınca gerçek bir risk oluşturur. <b>Top-p</b> (nucleus sampling), olasılıklarının toplamı p'ye ulaşan en küçük token kümesini tutar ve sadece onların arasından seçer.",
          "Top-p 0.9 ile adaylar \"delayed\", \"cancelled\" ve \"moved\" (toplam %92); \"purple\" asla çıkamaz. Top-k aynısını sabit bir sayıyla yapar, örneğin ilk 40."
        ],
        "takeaway": "Top-p, zar atılmadan önce saçma adayları eler.",
        "subs": {
          "probs": "tutulan: delayed · cancelled · moved — atılan: %8 uzun kuyruk",
          "samp": "temperature 0.2 · top-p 0.9"
        },
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Ekle ve tekrar çalıştır",
        "text": [
          "Seçilen token metne eklenir ve <em>tüm</em> dizi bir sonrakini tahmin etmek için modelden tekrar geçer. \"Autoregressive\"in anlamı budur.",
          "Çıktı token'ı başına bir forward pass olması, uzun cevapların neden daha uzun sürdüğünü açıklar. Saniyede 50 token'la 150 token'lık bir cevap 3 saniye ister; <b>streaming</b> her token'ı üretildiği anda gösterir, böylece kullanıcı metni 0.4 sn sonra görür."
        ],
        "takeaway": "Çıktı süresi, çıktı uzunluğuyla token token artar.",
        "subs": {
          "out": "Your flight to Denver has been delayed"
        },
        "metrics": [
          {
            "label": "Hız",
            "value": "50 token/sn"
          },
          {
            "label": "150 token'lık cevap",
            "value": "3 sn"
          },
          {
            "label": "İlk token",
            "value": "0.4 sn"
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
        "title": "Model dediğinde ya da sen dediğinde dur",
        "text": [
          "Döngü, model özel bir metin sonu token'ı seçtiğinde, <code>max_tokens</code> limitine ulaştığında ya da senin tanımladığın bir stop sequence ürettiğinde biter.",
          "Cevaplar cümlenin ortasında kesiliyorsa, modeli suçlamadan önce <code>max_tokens</code>'ı kontrol et."
        ],
        "takeaway": "Üretim = tahmin et, seç, ekle, tekrarla; bir stop'a kadar.",
        "subs": {
          "out": "Your flight to Denver has been delayed by 45 minutes. [end]"
        },
        "metrics": [
          {
            "label": "Çıktı token'ı",
            "value": "11"
          },
          {
            "label": "Durduran",
            "value": "end token"
          }
        ],
        "flows": [
          "END"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir hasar extraction botu aynı doküman için bazen farklı bir poliçe numarası döndürüyor. İlk neyi değiştirirsin?",
        "options": [
          "Temperature'ı 1.2'ye çıkar",
          "Temperature'ı 0'a yakın ayarla",
          "max_tokens'ı artır",
          "Daha uzun bir prompt kullan"
        ],
        "why": "Extraction her seferinde en olası token'ı ister. Sıfıra yakın temperature çıktıyı tekrarlanabilir yapar."
      },
      {
        "q": "Müşteri, aynı prompt'la 1,000 kelimelik bir raporun neden tek satırlık bir cevaptan çok daha uzun sürdüğünü soruyor. Neden?",
        "options": [
          "Prompt her kelime için sıfırdan yeniden işleniyor",
          "Model forward pass başına bir token üretir, yani daha fazla çıktı daha fazla geçiş demek",
          "Uzun cevaplar daha büyük bir model kullanır",
          "Uzun cevaplarda temperature daha yüksektir"
        ],
        "why": "Üretim sıralıdır: her yeni token kendi geçişine ihtiyaç duyar. Latency'yi çıktı uzunluğu belirler."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "Context window ve kaybolan orta",
    "summary": "Embedding'ler, attention ve 300 sayfalık bir sözleşmenin tek prompt'ta neden hâlâ yanlış cevap verebildiği.",
    "nodes": {
      "start": {
        "label": "Prompt başı",
        "sub": "s. 1–20 · taraflar, §3 bildirim: 30 gün",
        "tag": "prompt metni"
      },
      "mid": {
        "label": "Prompt ortası",
        "sub": "s. 141 · §14.2 fesih: 90 gün",
        "tag": "prompt metni"
      },
      "end": {
        "label": "Prompt sonu",
        "sub": "s. 280–300 + \"Sözleşmeyi hangi bildirim bitirir?\"",
        "tag": "prompt metni"
      },
      "emb": {
        "label": "Embedding'ler",
        "sub": "her token → 4,096 sayı"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "her token diğer hepsine bakar"
      },
      "ans": {
        "label": "Cevap",
        "sub": "bekliyor"
      }
    },
    "edges": {
      "e-a": "vektörler"
    },
    "groups": {
      "win": "Context window · 200k token"
    },
    "steps": [
      {
        "title": "Modelin gördüğü her şey tek bir pencereye sığar",
        "text": [
          "Bir hukuk bürosu 300 sayfalık bir tedarikçi sözleşmesini prompt'a yapıştırıp soruyor: \"Bu sözleşmeyi hangi bildirim süresi sona erdirir?\" Bu yaklaşık 150,000 token.",
          "Modelin <b>context window</b>'u 200,000 token: prompt, sohbet geçmişi ve kendi cevabı dahil, aynı anda dikkate alabileceği en fazla metin. Sığıyor, o yüzden büro modelin hepsini \"okuduğunu\" varsayıyor."
        ],
        "takeaway": "Context window, modelin tek bir istek için tüm çalışma belleğidir.",
        "metrics": [
          {
            "label": "Sözleşme",
            "value": "150k token"
          },
          {
            "label": "Pencere",
            "value": "200k token"
          }
        ]
      },
      {
        "title": "Token'lar embedding'e dönüşür",
        "text": [
          "Her token bir <b>embedding</b>'e çevrilir: onu bir anlam uzayına yerleştiren uzun bir sayı listesi. \"Terminate\", \"cancel\" ve \"end\" birbirine yakın durur; \"invoice\" uzakta durur.",
          "Yakınlık genelde cosine similarity ile ölçülür; RAG'deki vector search'ün kullandığı numaranın aynısı."
        ],
        "takeaway": "Embedding'ler kelimeleri konuma çevirir; benzer anlam, yakın konum.",
        "flows": [
          "token'lar",
          "token'lar",
          "token'lar"
        ]
      },
      {
        "title": "Attention doküman boyunca token'ları bağlar",
        "text": [
          "Her katmanda <b>self-attention</b> her token'ın diğer tüm token'ları tartmasını sağlar. \"the Supplier may terminate if it gives notice\" cümlesinde attention \"it\"i \"the Supplier\"a bağlar.",
          "Sorun şu: her token'ı diğer her token'la karşılaştırmak uzunluğun karesiyle büyür. 150,000 token katman başına yaklaşık 22 milyar çift demek. Pencerelerin limiti olmasının ve uzun prompt'ların yavaş ve pahalı olmasının sebebi bu."
        ],
        "takeaway": "Prompt'u ikiye katla, attention işi kabaca dörde katlanır.",
        "metrics": [
          {
            "label": "Token çifti / katman",
            "value": "≈ 22 milyar"
          },
          {
            "label": "İlk token süresi",
            "value": "≈ 20 sn"
          }
        ],
        "flows": [
          "vektörler"
        ]
      },
      {
        "title": "Ortada kaybolmak",
        "text": [
          "Model 6. sayfadaki genel bildirim maddesine dayanarak \"30 gün\" cevabını veriyor. Gerçek cevap, 141. sayfada §14.2'deki 90 gün, baştan beri prompt'taydı.",
          "Modeller uzun bir prompt'un başına ve sonuna en güvenilir şekilde dikkat eder; ortaya gömülü bilgiler daha az kullanılır. Pencerede olmak <em>kullanılmak</em> demek değildir."
        ],
        "takeaway": "Uzun context mükemmel hatırlama değildir. Orta en zayıf noktadır.",
        "subs": {
          "ans": "\"30 gün\" ✗"
        },
        "flows": [
          "güçlü",
          "güçlü",
          "zayıf",
          "30"
        ]
      },
      {
        "title": "Pencere bir bütçedir, garanti değil",
        "text": [
          "Ertesi hafta büro 80 sayfalık ek protokolü ekliyor ve takip soruları soruyor. Sözleşme, ek, sohbet geçmişi ve cevap için yer artık 230k token istiyor; pencereden fazla.",
          "Bir şeyin atılması gerekiyor ve uygulaman sessizce kırpıyorsa tam da önemli olan sayfayı atabilir. Göndermeden önce token'ları say."
        ],
        "subs": {
          "end": "s. 280–300 + 80 sayfalık ek + sohbet geçmişi"
        },
        "metrics": [
          {
            "label": "Gereken",
            "value": "230k token"
          },
          {
            "label": "Pencere",
            "value": "200k token"
          }
        ],
        "callout": "Bütçe 30k aşıldı: bir şey kesilecek"
      },
      {
        "title": "Daha az gönder ve modelin baktığı yere koy",
        "text": [
          "Çözüm daha büyük bir pencere değil, retrieval: en alakalı 8 sayfayı bul (yaklaşık 6,000 token), en üste yakın koy ve soruyu sona koy.",
          "Model artık 2 saniyenin altında, maliyetin küçük bir kısmıyla \"90 gün, §14.2\" cevabını veriyor. Müşteriye söyle: büyük bir pencere bir tavan, strateji değil."
        ],
        "takeaway": "Kısa ve alakalı context, tıka basa dolu bir pencereyi yener.",
        "subs": {
          "start": "getirilen: §14.2 + 7 ilgili sayfa",
          "mid": "gönderilmedi",
          "ans": "\"90 gün, §14.2\" ✓",
          "end": "soru, en sona konmuş"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "6k token"
          },
          {
            "label": "Latency",
            "value": "1.8 sn"
          },
          {
            "label": "Maliyet / soru",
            "value": "≈ 25× daha az"
          }
        ],
        "flows": [
          "8 sayfa",
          "S",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "120k token'lık bir doküman 200k'lık pencereye sığıyor, ama model 60. sayfadaki kilit bir bilgiyi kaçırıyor. Olası sebep ne?",
        "options": [
          "Doküman çok kısaydı",
          "Ortada kaybolmak: context ortasındaki bilgiler daha az attention alır",
          "Temperature 0'dı",
          "Embedding modeli LLM'den farklı"
        ],
        "why": "Uzun context modelleri prompt'un başını ve sonunu ortasından daha güvenilir kullanır. Bunun yerine ilgili kısmı getir ve yeniden sırala."
      },
      {
        "q": "Uzun prompt'lar neden sadece daha fazla para değil, daha fazla zaman da harcar?",
        "options": [
          "Self-attention token'ları ikişer ikişer karşılaştırır, iş uzunlukla hızla büyür",
          "Model prompt'u saniyede bir kelime okur",
          "Uzun prompt'lar her zaman uzun cevaplar üretir",
          "Tokenizer yavaştır"
        ],
        "why": "Her token diğer her token'a attention uygular; bu yüzden prompt işleme yükü kabaca uzunluğunun karesiyle büyür."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "LLM'ler neden halüsinasyon görür",
    "summary": "Kendinden emin yanlış bir cevabın token token açıklaması ve bir FDE'nin başvurduğu üç çözüm.",
    "nodes": {
      "q": {
        "label": "Çalışan",
        "sub": "\"Lizbon ofisinde kaç gün izin var?\"",
        "tag": "İK chatbot'u"
      },
      "llm": {
        "label": "LLM",
        "sub": "açık web ile eğitildi"
      },
      "probs": {
        "label": "Sonraki token olasılığı",
        "sub": "\"Lisbon staff get\" sonrası"
      },
      "ans": {
        "label": "Cevap",
        "sub": "bekliyor"
      },
      "src": {
        "label": "İK politikası",
        "sub": "Lizbon: 23 gün + doğum günü izni",
        "tag": "getirilen"
      },
      "guard": {
        "label": "Cevap kontrolü",
        "sub": "kaynak göstermeli",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "soru",
      "l-p": "softmax",
      "p-a": "seç",
      "s-l": "prompt içinde",
      "a-g": "doğrula"
    },
    "steps": [
      {
        "title": "Akıcı, kendinden emin, yanlış bir cevap",
        "text": [
          "Bir şirket bir İK chatbot'unu pilot olarak deniyor. Bir çalışan Lizbon ofisinin kaç gün izni olduğunu soruyor. Bot anında cevap veriyor: \"Lisbon staff get 25 days, in line with Portuguese law.\"",
          "Gerçek politika 23 gün artı doğum günü izni. Cevapta hiçbir şüphe işareti yok. Müşteri sana soruyor: \"Neden yalan söyledi?\""
        ],
        "takeaway": "Halüsinasyon: doğru olmayan ve bir kaynağa dayanmayan akıcı metin.",
        "flows": [
          "S"
        ]
      },
      {
        "title": "Tahmin ediyor, bakmıyor",
        "text": [
          "Modelin bir bilgi veritabanı ya da bu şirket hakkında bir bilgisi yok. \"Lisbon staff get\"ten sonra <em>bir</em> token üretmek zorunda ve en makul sonraki token bir sayı.",
          "İzin günlerinden bahseden milyonlarca web sayfasından öğrendi: Portekiz'in yasal asgarisi, diğer şirketlerin yan hakları, blog yazıları. Olasılıklarını şekillendiren bunlar."
        ],
        "takeaway": "Bir LLM doğrulanmış devamı değil, olası devamı üretir.",
        "flows": [
          "logit'ler"
        ]
      },
      {
        "title": "Düz olasılıklar ve yine de bir seçim",
        "text": [
          "Dağılım düz: hiçbir sayı öne çıkmıyor. Sampler yine de seçmek zorunda ve bu sefer \"25\" kazanıyor.",
          "Olasılıklar düz olduğunda devreye giren yerleşik bir \"bilmiyorum\" token'ı yok. Seçilen token'ın log probability'si (yaklaşık %24) şüpheyi ortaya koyardı, ama kullanıcı sadece metni görür."
        ],
        "takeaway": "Çıktıda düşük güvenli token'lar yüksek güvenli olanlarla tıpatıp aynı görünür.",
        "subs": {
          "probs": "25: %24 · 22: %22 · 30: %15 · 23: %9 · …",
          "ans": "\"25…\""
        },
        "metrics": [
          {
            "label": "En iyi token olasılığı",
            "value": "%24"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Sonra çığ gibi büyür",
        "text": [
          "Her yeni token, kendi tahmini dahil önceki metinden tahmin edilir. \"25 days\" dedikten sonra en akıcı devam bir gerekçedir: \"in line with Portuguese law\".",
          "Model geri dönüp düzeltemez. Tek bir sallantılı token, uydurma bir gerekçeyle kendinden emin bir paragrafa dönüşür."
        ],
        "takeaway": "Erken tahminler, cevabın geri kalanının üzerine kurulduğu \"gerçeklere\" dönüşür.",
        "subs": {
          "ans": "\"25 days, per Portuguese law\" ✗"
        },
        "flows": [
          "\"in line\"",
          "\"law\""
        ]
      },
      {
        "title": "Çözüm 1: kaynağı ver",
        "text": [
          "RAG ile İK politikası metni sorudan önce prompt'a konur. Artık \"23\" devamı bir tahmin değil; context'ten kopyalanıyor.",
          "Olasılıklar tek bir cevapta toplanır: \"23\" %96. Grounding, halüsinasyona karşı tek başına en büyük kaldıraçtır."
        ],
        "subs": {
          "probs": "23: %96 · 25: %2 · 22: %1",
          "ans": "\"23 gün + doğum günü\" ✓"
        },
        "metrics": [
          {
            "label": "En iyi token olasılığı",
            "value": "%96"
          }
        ],
        "flows": [
          "politika",
          null,
          "23"
        ]
      },
      {
        "title": "Çözüm 2 ve 3: çekimser kalma izni ve bir kontrol",
        "text": [
          "Modele sadece verilen kaynaklardan cevap vermesini, aksi halde \"Emin değilim, lütfen İK'ya sor\" demesini söyle. Temperature'ı düşük tut. Sonra doğrula: kaynak göstermeyi zorunlu kıl ve kilit token'ları düşük log probability'ye sahip cevapları işaretle.",
          "Ölç. 200 gerçek İK sorusunda halüsinasyon oranı %14'ten %2'ye düştü. Müşteriye göstereceğin şey bir söz değil, bu sayıdır."
        ],
        "takeaway": "Kaynağa dayandır, \"bilmiyorum\"a izin ver, doğrula ve oranı ölç.",
        "metrics": [
          {
            "label": "Önce",
            "value": "%14 yanlış"
          },
          {
            "label": "Sonra",
            "value": "%2 yanlış"
          },
          {
            "label": "Test set",
            "value": "200 soru"
          }
        ],
        "flows": [
          "kaynak?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Müşteri diyor ki: \"Prompt'ta modele halüsinasyon görmemesini söyleyin, yeter.\" En iyi cevap ne?",
        "options": [
          "Bu sorunu tamamen çözer",
          "Biraz yardımcı olur; asıl çözüm kaynaklara dayandırmak, kontroller ve bir eval",
          "Daha çok keşfetmesi için daha yüksek temperature kullan",
          "\"Doğruluk\" kelimesiyle fine-tune et"
        ],
        "why": "Halüsinasyon, bilgiler olmadan yapılan sonraki token tahmininden gelir. Talimatlar kenarda yardımcı olur; ağır işi kaynağı sağlamak ve çıktıyı doğrulamak yapar."
      },
      {
        "q": "Hangi sinyal muhtemelen halüsinasyon olan bir sayıyı tespit etmeye yardımcı olabilir?",
        "options": [
          "Cevabın uzun olması",
          "Sayı token'ında düşük bir log probability",
          "Cevabın resmi bir dil kullanması",
          "Geçen haftanın loglarındaki yüksek bir temperature ayarı"
        ],
        "why": "Düşük logprob'lar modelin birçok benzer seçenek arasından seçim yaptığı anlamına gelir; tahminin klasik bir işareti."
      }
    ]
  }
});
