// Türkçe: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "Bir LLM nereden gelir",
    "summary": "Bir yığın web metninden bir sohbet asistanına: pretraining, tuning, içindeki transformer ve müşterinin verisini neden bilmediği.",
    "nodes": {
      "corpus": {
        "label": "Web metni",
        "sub": "kitaplar, siteler, kod"
      },
      "pre": {
        "label": "Pretraining",
        "sub": "sonraki token'ı tahmin et"
      },
      "base": {
        "label": "Base model",
        "sub": "her metni sürdürür"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "örnekler + insan puanları"
      },
      "pax": {
        "label": "Yolcu",
        "sub": "\"Denver uçuşum sorunsuz mu?\""
      },
      "chat": {
        "label": "Destek botu",
        "sub": "cevap yazan bir LLM",
        "tag": "sohbet asistanı"
      },
      "priv": {
        "label": "Havayolu verisi",
        "sub": "rezervasyon, ücret kuralları",
        "tag": "özel"
      },
      "tok": {
        "label": "Token'lar",
        "sub": "Your flight to Denver"
      },
      "emb": {
        "label": "Embedding'ler",
        "sub": "token → sayılar"
      },
      "net": {
        "label": "Network",
        "sub": "attention + feed-forward ×~100"
      },
      "odds": {
        "label": "Sonraki token olasılığı",
        "sub": "\"has\" %71 · \"is\" %12 · …"
      }
    },
    "edges": {
      "t-c": "sohbet modeli",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "Modelin içi"
    },
    "steps": [
      {
        "title": "Yazar; sadece etiketlemez",
        "text": [
          "Bir havayolu bir destek botu istiyor. Eski sistemi bir sınıflandırıcıydı: mesajı okuyup bir etiket veriyordu, \"DELAY\". <b>Generative AI</b> ise yeni bir şey üretir: kelime kelime koca bir cevap.",
          "Müşteri bu yeteneğin nereden geldiğini ve modelin aslında ne bildiğini soruyor. Hadi bir tane kuralım."
        ],
        "takeaway": "Generative modeller sadece kategori seçmez, yeni metin üretir.",
        "metrics": [
          {
            "label": "Sınıflandırıcı",
            "value": "\"DELAY\" verir"
          },
          {
            "label": "Generative",
            "value": "cevabı yazar"
          }
        ],
        "flows": [
          "soru",
          "cevap"
        ],
        "callout": "\"Denver uçuşunuz 2 saat rötarlı. Daha geç bir koltuk ister misiniz?\""
      },
      {
        "title": "Pretraining: sonraki token'ı trilyonlarca kez tahmin et",
        "text": [
          "Devasa bir açık metin yığınıyla başla. <b>Pretraining</b> sonraki token'ı gizler ve modelden onu tahmin etmesini ister: \"Your flight to Denver has been ___\". Her yanlış tahmin milyarlarca sayıyı (ağırlıkları) biraz dürter.",
          "Loss denen hata 10.8'den 1.9'a düşer. Bunun için yaklaşık 16,000 GPU 8 hafta çalışır."
        ],
        "subs": {
          "corpus": "15T token",
          "pre": "loss 10.8 → 1.9"
        },
        "metrics": [
          {
            "label": "Metin",
            "value": "15T token"
          },
          {
            "label": "Compute",
            "value": "16k GPU · 8 hafta"
          },
          {
            "label": "Loss",
            "value": "10.8 → 1.9"
          }
        ],
        "flows": [
          "sonraki?"
        ]
      },
      {
        "title": "Sonuç: metni sürdüren bir base model",
        "text": [
          "Ortaya bir <b>base model</b> çıkar. Dilbilgisini ve genel bilgileri sindirmiştir: Denver'ın havalimanı DEN'dir, rötarlar yeniden rezervasyonu tetikler.",
          "Ama sadece metni sürdürür. \"Uçuşum rötarlı mı?\" diye sor, bir SSS sayfasını tamamlıyormuş gibi üç soru daha yazabilir. Bilgi var; yardımsever asistan henüz yok."
        ],
        "flows": [
          "ağırlıklar"
        ],
        "callout": "S: Uçuşum rötarlı mı? S: Köpeğimi getirebilir miyim? S: …"
      },
      {
        "title": "Tuning onu bir asistana çevirir",
        "text": [
          "<b>Instruction tuning</b>, base modeli yaklaşık 100,000 örnek sohbetle eğitir: bir istek, ardından iyi bir cevap. Sonra insanlar cevap çiftlerini puanlar ve model iyisini tercih etmeyi öğrenir (RLHF).",
          "Bu pretraining'den çok daha ucuzdur: aylar değil, günler. Modelin ne bildiğini değil, nasıl davrandığını değiştirir."
        ],
        "takeaway": "Pretraining bilgi verir; tuning görgü.",
        "metrics": [
          {
            "label": "Tuning örnekleri",
            "value": "≈ 100k sohbet"
          },
          {
            "label": "Süre",
            "value": "günler"
          }
        ],
        "flows": [
          "base",
          "asistan"
        ]
      },
      {
        "title": "2017'den önce: her seferinde tek kelime okumak",
        "text": [
          "Eski dil modelleri <b>RNN</b>'lerdi (ve LSTM'ler). Bir cümleyi kelime kelime okur, sonraki kelimeyi almadan önce o ana kadarki her şeyi küçük bir belleğe sıkıştırırlardı.",
          "Bu yavaştır, çünkü 4. adım 3. adımı beklemek zorundadır; ayrıca uzun bir paragrafın sonunda ilk kelimeler silikleşir."
        ],
        "subs": {
          "net": "RNN: bir kelime, sonra diğeri"
        },
        "metrics": [
          {
            "label": "4 kelimeyi okuma adımı",
            "value": "4, sırayla"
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
        "title": "Transformer her şeyi aynı anda okur",
        "text": [
          "Bir <b>transformer</b> tüm token'ları birlikte alır. Her biri bir embedding olur, sonra bir blok yığınından geçer: attention her token'ın diğer her token'a bakmasını sağlar, bir feed-forward katmanı da her birini rafine eder. Sonunda sonraki token'ın olasılıkları çıkar.",
          "GPT tarzı modeller sadece bu sonraki-token-tahmini yığınını tutar ve onu devleştirir: 2018'de 12 blok, bugün büyük modellerde 100 civarı."
        ],
        "takeaway": "Trilyonlarca token'la eğitimi mümkün kılan paralel okumadır.",
        "subs": {
          "net": "attention + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "4 kelimeyi okuma adımı",
            "value": "1, birlikte"
          },
          {
            "label": "Blok",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4'ü birden",
          "paralel",
          "has"
        ]
      },
      {
        "title": "Cutoff'ta donmuş, senin verine kör",
        "text": [
          "Yolcu uçuş değiştirme ücretini soruyor. Model sadece aylar önceki <b>training cutoff</b>'una kadarki açık metni öğrendi. Havayolunun rezervasyonları ve ücret kuralları hiç içinde yoktu, bu yüzden \"$75\" diye tahmin ediyor.",
          "Bunun için yeniden eğitim haftalar sürer. Bunun yerine uygulaman, soru anında havayolu verisini prompt'a koyar."
        ],
        "takeaway": "Bir LLM açık dünyayı bir tarihe kadar bilir; özel ve güncel bilgiler prompt'a girer.",
        "subs": {
          "pax": "\"Uçuş değiştirme ücreti?\"",
          "chat": "web'i cutoff'una kadar bilir",
          "corpus": "açık, cutoff'a kadar"
        },
        "metrics": [
          {
            "label": "Training cutoff",
            "value": "9 ay önce"
          },
          {
            "label": "Eğitimdeki havayolu sayfası",
            "value": "0"
          }
        ],
        "flows": [
          "ücret?",
          "ücret kuralları",
          "24 sa içinde ücretsiz"
        ],
        "callout": "Veri olmadan: \"$75\" (tahmin). Veriyle: \"24 saat içinde ücretsiz.\""
      }
    ],
    "quiz": [
      {
        "q": "Bir hastanenin yeni chatbot'u genel tıbbi soruları iyi cevaplıyor ama hastanenin kendi ziyaret saatlerini yanlış veriyor. Neden?",
        "options": [
          "Temperature'ı çok düşük",
          "Ziyaret saatleri training verisinde hiç yoktu, o yüzden tahmin ediyor",
          "Kibar cevaplar için daha çok instruction tuning gerekiyor",
          "Transformer metnin ortasını unuttu"
        ],
        "why": "Pretraining açık metni bir cutoff'a kadar kapsar. Müşterinin özel bilgileri soru anında verilmelidir, örneğin retrieval ile."
      },
      {
        "q": "Bir base modele (tuning yok) \"Uçuş rötarlarının üç nedenini listele\" gönderiyorsun ve \"Tren rötarlarının dört nedenini listele. Listele…\" geri geliyor. Bunu ne açıklar?",
        "options": [
          "Prompt tokenize edilemeyecek kadar kısaydı",
          "Model bozuk ve yeniden eğitilmeli",
          "Base model metni sürdürür; isteklere uymasını sağlayan instruction tuning'dir"
        ],
        "why": "Pretraining sadece \"metni sürdür\"ü öğretir. Talimatlara uymak, örnek sohbetler ve insan puanlarıyla yapılan tuning'den gelir."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Metin nasıl token'a dönüşür: Byte Pair Encoding",
    "summary": "Bir tokenizer'ın \"delayed\"ı merge merge öğrenişini izle, sonra isimlerin, kodun ve diğer dillerin neden daha çok token tuttuğunu gör.",
    "nodes": {
      "corpus": {
        "label": "Training metni",
        "sub": "milyarlarca kelime, ham byte olarak"
      },
      "counter": {
        "label": "Çift sayacı",
        "sub": "metin bekliyor"
      },
      "merge": {
        "label": "Merge adımı",
        "sub": "henüz merge yok"
      },
      "vocab": {
        "label": "Vocabulary",
        "sub": "256 token, byte başına bir"
      },
      "word": {
        "label": "\"delayed\"",
        "sub": "d · e · l · a · y · e · d = 7 token",
        "tag": "tek kelime"
      },
      "msg": {
        "label": "Girdi metni",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "örnek"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "100k merge'ü tekrar uygular"
      },
      "bill": {
        "label": "Token sayısı",
        "sub": "10 token"
      }
    },
    "edges": {
      "c-w": "tek kelime",
      "c-k": "say",
      "k-m": "en sık çift",
      "m-v": "yeni token",
      "m-w": "uygula",
      "m-c": "yeniden yaz",
      "m-t": "metin",
      "t-b": "token ID'leri"
    },
    "steps": [
      {
        "title": "256 minik parçayla başla",
        "text": [
          "Havayolu destek botun günde binlerce kez \"delayed\" yazacak. Herhangi bir model eğitilmeden önce, biri onun tokenizer'ını devasa bir metin yığınından kurar.",
          "<b>Byte</b>'lardan başlar: her dilde her karakteri yazabilen 256 olası değer. Bu noktada \"delayed\" 7 token'dır, harf başına bir."
        ],
        "metrics": [
          {
            "label": "Vocabulary",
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
        "title": "Her komşu çiftini say",
        "text": [
          "Algoritmanın adı <b>Byte Pair Encoding</b> (BPE). Tüm metni tarar ve yan yana duran her token çiftini sayar.",
          "\"t\" ardından \"h\" 52 milyon kez geçiyor, \"e\" + \"d\" 31 milyon, \"a\" + \"y\" 9 milyon. Kendi token'ını hak eden çiftler sık geçenlerdir."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "En sık çift",
            "value": "t + h"
          },
          {
            "label": "Görülme",
            "value": "52M kez"
          }
        ],
        "flows": [
          "çiftler"
        ]
      },
      {
        "title": "Kazananı yeni bir token'da birleştir",
        "text": [
          "En sık çift yeni bir token olur: <b>merge</b> #1 \"t\" + \"h\" → \"th\", token numarası 256. Birkaç merge sonra \"e\" + \"d\" → \"ed\" de kazanır.",
          "Her merge bir kural olarak yazılır ve vocabulary'ye eklenir. Bunları \"delayed\"a uygula, 7 token'dan 6'ya iner."
        ],
        "takeaway": "Bir token, daha küçük token'lardan oluşan birleşik bir çifttir.",
        "subs": {
          "merge": "kural #12: e + d → ed",
          "vocab": "268 token",
          "word": "d · e · l · a · y · ed = 6 token"
        },
        "metrics": [
          {
            "label": "Vocabulary",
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
        "title": "Vocabulary dolana kadar tekrarla",
        "text": [
          "Metni yeni token'la yeniden yaz, çiftleri tekrar say, tekrar birleştir. \"a\" + \"y\" → \"ay\", sonra \"del\", sonra \"ayed\" ve sonunda \"delayed\" tek token olur.",
          "Döngü seçilen bir <b>vocabulary boyutunda</b> durur; burada 100,000; güncel modeller yaklaşık 100,000 ila 250,000 kullanır. Yaygın kelimeler bütün kalır; nadir olanlar parça parça."
        ],
        "takeaway": "BPE = çiftleri say, en sıkını birleştir, vocabulary dolana kadar tekrarla.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "kural #4,812: del + ayed → delayed",
          "vocab": "100,000 token: dolu",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Merge",
            "value": "99,744"
          },
          {
            "label": "Vocabulary",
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
        "title": "Yaygın İngilizce ucuz, kodlar değil",
        "text": [
          "Şimdi botun gerçek cevabı bitmiş tokenizer'dan geçiyor. 47 karakter 10 token oluyor, her biri yaklaşık 4.7 karakter. İngilizce için maliyet tahmininde pratik kural <b>token başına ≈ 4 karakter</b>.",
          "Nadir string'ler daha kötü durumda: K7Q2LM rezervasyon kodu, bir yolcunun soyadı ya da bir satır JSON birçok küçük parçaya bölünür."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "İngilizce",
            "value": "10 token"
          },
          {
            "label": "Oran",
            "value": "4.7 kar. / token"
          }
        ],
        "flows": [
          "47 karakter",
          "10 ID"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (6 karaktere 5 token)"
      },
      {
        "title": "\"Yunanca faturamız neden daha yüksek?\"",
        "text": [
          "Havayolu botu Atina'da açıyor. Aynı mesaj Yunanca yaklaşık 25 token tutuyor, çünkü training metninde çok daha az Yunanca vardı, yani daha az Yunanca merge öğrenildi.",
          "Kelime başına token sayısına <b>fertility</b> denir. Daha yüksek fertility, tıpatıp aynı sohbet için daha yüksek maliyet, daha yavaş cevaplar ve daha hızlı dolan bir context window demektir."
        ],
        "takeaway": "Bütçeyi dile göre yap: token'ları İngilizce örneklerle değil, gerçek müşteri metniyle ölç.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "1–2 harflik bir sürü parça",
          "bill": "≈ 25 token (İngilizce: 10)"
        },
        "labels": {
          "m-t": "Yunanca metin"
        },
        "metrics": [
          {
            "label": "İngilizce",
            "value": "10 token"
          },
          {
            "label": "Yunanca",
            "value": "≈ 25 token"
          },
          {
            "label": "Maliyet ve latency",
            "value": "≈ 2.5×"
          }
        ],
        "flows": [
          "Yunanca",
          "25 ID"
        ]
      },
      {
        "title": "Modeller neden harf saymakta kötü",
        "text": [
          "\"strawberry'de kaç r var?\" diye sor, model 2 diyebilir. Hiç harf görmedi: 3 <b>token ID</b>'si gördü, \"str\", \"aw\", \"berry\"; her biri sadece bir sayı.",
          "Heceleme, karakter sayma ve string ters çevirme tokenizer'la kavga eder. Bunları kodda yap ya da modele bir tool ver."
        ],
        "takeaway": "Model harfleri değil, birleşik parçaları okur. Maliyet, hız ve tuhaflıklar hep buradan gelir.",
        "subs": {
          "msg": "\"strawberry'de kaç r var?\"",
          "tok": "str · aw · berry",
          "bill": "3 ID, harf yok"
        },
        "labels": {
          "m-t": "metin"
        },
        "metrics": [
          {
            "label": "Harf",
            "value": "10"
          },
          {
            "label": "Modelin gördüğü",
            "value": "3 token"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Model: \"2 tane r\" ✗ (3 tane)"
      }
    ],
    "quiz": [
      {
        "q": "Bir bankanın chatbot'u İngilizce ve Tayca konuşan müşterilere hizmet veriyor. Sohbetler kelime olarak aşağı yukarı aynı uzunlukta, ama her Tayca sohbet yaklaşık iki kat pahalı. Neden?",
        "options": [
          "Taylandlı müşteriler daha çok mesaj gönderiyor",
          "Tokenizer daha az Tayca merge öğrendi, yani aynı metin daha çok token oluyor",
          "Sağlayıcı Taycayı daha büyük bir modele yönlendiriyor",
          "Tayca cevaplar daha yüksek bir temperature kullanıyor"
        ],
        "why": "BPE merge'leri training metnini takip eder. İçinde nadir olan diller kelime başına daha çok token'a bölünür ve sen token başına ödersin."
      },
      {
        "q": "Bir depo asistanı \"XQ-7781-BZ\" gibi ürün kodlarının tam 10 karakter olduğunu kontrol etmeli. Sık sık yanılıyor. Ne yaparsın?",
        "options": [
          "Temperature'ı artır",
          "Daha dikkatli saymasını iste",
          "Daha büyük context window'lu bir model kullan",
          "Uzunluğu kodda kontrol et ve sonucu modele ver"
        ],
        "why": "Model karakterleri değil token'ları görür, bu yüzden harf saymak güvenilir değildir. Kesin string kontrolleri koda ya da bir tool'a aittir."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embedding'ler ve cosine similarity",
    "summary": "Bir havayolu \"uçağım geç kaldı\"yı ortak tek kelime olmadan \"uçuş rötarlı\" ile eşleştirir: metin vektöre dönüşür ve aralarındaki açı anlamı puanlar.",
    "nodes": {
      "m1": {
        "label": "Talep A",
        "sub": "\"Uçuş rötarlı mı?\"",
        "tag": "çözülmüş talep"
      },
      "m2": {
        "label": "Talep B",
        "sub": "\"Uçağım geç kaldı\"",
        "tag": "çözülmüş talep"
      },
      "m3": {
        "label": "Talep C",
        "sub": "\"Bagaj ücretimi iade et\"",
        "tag": "çözülmüş talep"
      },
      "q": {
        "label": "Yeni mesaj",
        "sub": "\"Hâlâ 12. kapıdayız, kalkmadık\"",
        "tag": "müşteri"
      },
      "emb": {
        "label": "Embedding modeli",
        "sub": "metin → 1,024 sayı"
      },
      "v1": {
        "label": "Vektör A",
        "sub": "[0.12, −0.48, 0.91, …]",
        "tag": "vektör"
      },
      "v2": {
        "label": "Vektör B",
        "sub": "[0.10, −0.51, 0.87, …]",
        "tag": "vektör"
      },
      "v3": {
        "label": "Vektör C",
        "sub": "[−0.66, 0.30, 0.05, …]",
        "tag": "vektör"
      },
      "vq": {
        "label": "Sorgu vektörü",
        "sub": "aynı model, aynı uzay",
        "tag": "sorgu"
      },
      "origin": {
        "label": "Orijin",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Arama kuralı",
        "sub": "top-k 2 · min skor 0.75"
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
      "space": "Anlam uzayı · 1,024 boyut, 2'si çizili"
    },
    "steps": [
      {
        "title": "Aynı sorun, sıfır ortak kelime",
        "text": [
          "Bir havayolu her yeni destek mesajının 40,000 çözülmüş talebinden biriyle eşleşmesini istiyor. Talep A \"Uçuş rötarlı mı?\" diyor, talep B \"Uçağım geç kaldı\".",
          "Sorun aynı, ama ikisinin tek ortak kelimesi yok, yani <b>keyword search</b> hiçbir bağ görmez. Anlamı karşılaştırmak için bilgisayarın anlamı sayı olarak görmesi gerekir."
        ],
        "metrics": [
          {
            "label": "Çözülmüş talep",
            "value": "40,000"
          },
          {
            "label": "Ortak kelime, A ve B",
            "value": "0"
          }
        ],
        "flows": [
          "metin",
          "metin"
        ]
      },
      {
        "title": "Metin girer, 1,024 sayı çıkar",
        "text": [
          "Bir <b>embedding modeli</b> mesajın tamamını okur ve sabit uzunlukta bir sayı listesi döndürür: bir vektör, diğer adıyla embedding. Beş kelime de olsa beş paragraf da, her zaman 1,024 sayıdır.",
          "Tek bir sayı \"rötar\" anlamına gelmez. Birlikte, mesajı bir anlam uzayında bir yere yerleştiren koordinatlar gibi çalışırlar."
        ],
        "takeaway": "Bir embedding, uzayda bir noktaya dönüşmüş bir mesajdır.",
        "metrics": [
          {
            "label": "Metin başına sayı",
            "value": "1,024"
          }
        ],
        "flows": [
          "metin",
          "1,024 sayı"
        ]
      },
      {
        "title": "Benzer anlamlar yakına düşer",
        "text": [
          "Diğer iki talebi de embed et. \"Uçağım geç kaldı\", \"Uçuş rötarlı mı?\"nın hemen yanına düşer; \"Bagaj ücretimi iade et\" uzağa düşer. 1,024 yönden 2'sini çiziyoruz.",
          "Model bu konumları milyarlarca cümleden öğrendi, bu yüzden <b>semantic</b> yakınlık (anlamca yakınlık) hiç kelime örtüşmesi olmadan ortaya çıkar."
        ],
        "takeaway": "Benzer anlam, yakın nokta. Ortak kelime gerekmez.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Cosine similarity: açıyı ölç",
        "text": [
          "Her vektörü orijinden çıkan bir ok olarak düşün. <b>Cosine similarity</b> iki ok arasındaki açının kosinüsüdür: 1 aynı yön, 0 ilgisiz, −1 zıt demek.",
          "A ile B 0.91 alır, bir yeniden ifade. A ile C 0.18 alır, farklı bir konu. Gerçek metin çiftleri çoğunlukla 0 ile 1 arasına düşer."
        ],
        "takeaway": "Cosine similarity anlamı −1'den 1'e puanlar; yüksek olan daha yakındır.",
        "subs": {
          "v3": "A'ya göre: cos 0.18"
        },
        "metrics": [
          {
            "label": "A ve B",
            "value": "0.91"
          },
          {
            "label": "A ve C",
            "value": "0.18"
          },
          {
            "label": "Aralık",
            "value": "−1 ile 1"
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
        "title": "Neden uzunluk değil de açı",
        "text": [
          "Talep B, aynı rötar hakkında 80 kelimelik bir sitemle değiştiriliyor. Oku daha uzun çıkabilir, çünkü uzunluk konuyla değil, ifade ve metin boyutuyla oynar. Düz çizgi mesafesi artık onu A'dan uzak sayardı.",
          "Açı uzunluğu yok sayar, bu yüzden cosine 0.90'da kalır. Birçok API <b>normalize</b> edilmiş vektörler (uzunluk 1) döndürür; orada cosine sadece bir dot product'tır."
        ],
        "takeaway": "Anlamı yön taşır; cosine sadece yönü karşılaştırır.",
        "subs": {
          "m2": "\"Uçağım YİNE geç kaldı, kapıda 3 saat…\"",
          "v2": "daha uzun ok, aynı yön"
        },
        "labels": {
          "v1-v2": "cos 0.90"
        },
        "metrics": [
          {
            "label": "Düz çizgi mesafesi",
            "value": "uzak görünür"
          },
          {
            "label": "Cosine",
            "value": "0.90"
          }
        ],
        "flows": [
          "80 kelime",
          "daha uzun ok",
          null
        ]
      },
      {
        "title": "Yeni bir mesaj en yakın komşularını bulur",
        "text": [
          "Bir müşteri yazıyor: \"Hâlâ 12. kapıdayız, kalkmadık\". Onu aynı modelle embed et, saklanan her vektöre karşı puanla, sırala, en iyileri tut.",
          "Mesaj hiç \"geç\" ya da \"rötar\" demese de talep B (0.87) ve A (0.84) kazanır. Semantic search'ün ve RAG'in LLM'e verdiği şey bu <b>en yakın komşular</b>dır."
        ],
        "takeaway": "Semantic search = sorguyu embed et, saklanan vektörleri cosine'e göre sırala.",
        "subs": {
          "m2": "\"Uçağım geç kaldı\"",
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
          "metin",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Top-k'yı ve eşiği sen seçersin",
        "text": [
          "Arama her zaman <em>bir şey</em> döndürür. \"Köpeğimi getirebilir miyim?\" diye sor, en iyi eşleşme 0.31 ile A olur. Bu yüzden <b>top-k</b> (en iyi 2'yi tut) ve bir minimum skor (0.75) belirlersin.",
          "Çizginin altında bot \"iyi bir eşleşme yok\" der ve bir insana devreder. Eşiği gerçek mesajlarla test et: her model kendi ölçeğinde puanlar."
        ],
        "takeaway": "Kelimeyi değil anlamı eşle: embed et, açıya göre sırala, test edilmiş bir eşiğin üstündeki ilk k'yı tut.",
        "subs": {
          "q": "\"Köpeğimi uçağa alabilir miyim?\"",
          "rule": "top-k 2 · min 0.75 → altı insana gider",
          "vq": "her talepten uzak"
        },
        "labels": {
          "vq-v1": "0.31",
          "vq-v2": "0.29",
          "vq-v3": "0.24"
        },
        "metrics": [
          {
            "label": "En iyi skor",
            "value": "0.31"
          },
          {
            "label": "Eşik",
            "value": "0.75"
          },
          {
            "label": "Sonuç",
            "value": "devir"
          }
        ],
        "flows": [
          "köpek?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir perakendeci ürün yorumlarını karşılaştırıyor. İkisi aynı şeyi söylüyor, biri 12 kelimeyle, biri 300. Hangi skor onları benzer saymalı?",
        "options": [
          "Ham vektörler arasındaki düz çizgi mesafesi",
          "Embedding'lerinin cosine similarity'si",
          "Paylaştıkları kelime sayısı",
          "Kelime sayısı farkı"
        ],
        "why": "Cosine sadece yönü karşılaştırır, bu yüzden aynı konudaki uzun ve kısa metin yine yüksek puan alır. Ham mesafe vektör uzunluğuna da tepki verir."
      },
      {
        "q": "Bir sigortacının yardım araması her zaman 3 makale gösteriyor. \"Paris'te hava nasıl?\" için 0.22–0.28 skorlu 3 poliçe makalesi gösteriyor. Neyi değiştirirsin?",
        "options": [
          "Doğru makale de girsin diye top-k'yı 10'a çıkar",
          "Keyword search'e geç",
          "Gerçek sorgularla test edilmiş bir minimum skor ekle ve altında \"eşleşme yok\" göster",
          "4,096 sayılık daha büyük bir embedding modeli kullan"
        ],
        "why": "En yakın komşu araması, hiçbiri yakın olmasa bile her zaman en yakın öğeleri döndürür. Test edilmiş bir eşik, düşük skorları dürüst bir \"eşleşme yok\"a çevirir."
      }
    ]
  },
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
          "Network'ten bir geçiş, kelime dağarcığındaki her token için (güncel modellerde 100,000 ila 250,000 tane) ham bir skor (logit) üretir. Softmax bu skorları toplamı %100 olan olasılıklara çevirir.",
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
          "Seçilen token metne eklenir. Modelden yalnızca bu <em>yeni</em> token geçer; önceki token'lar için yapılan iş cache'te tutulur ve yeniden kullanılır. \"Autoregressive\"in anlamı bu döngüdür.",
          "Çıktı token'ı başına bir forward pass: saniyede 50 token'la 150 token'lık bir cevap 3 sn sürer. <b>Streaming</b> her token'ı üretildiği anda gösterir, böylece metin 0.4 sn sonra görünür."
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
          "+1 token",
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
  "greedy-vs-beam-search": {
    "title": "Greedy decoding ve beam search",
    "summary": "Havayolu botu sonraki kelimelerini iki yolla seçer: greedy en üstteki token'a bağlanır, beam search birkaç cevabı canlı tutar ve daha olası bir cümle bulur.",
    "nodes": {
      "prompt": {
        "label": "Şimdiye kadarki cevap",
        "sub": "\"…to Denver has been delayed\"",
        "tag": "havayolu botu"
      },
      "by": {
        "label": "\"by\"",
        "sub": "%40",
        "tag": "token 1"
      },
      "due": {
        "label": "\"due\"",
        "sub": "%35",
        "tag": "token 1"
      },
      "until": {
        "label": "\"until\"",
        "sub": "%25",
        "tag": "token 1"
      },
      "approx": {
        "label": "\"approximately\"",
        "sub": "%30",
        "tag": "token 2"
      },
      "n45": {
        "label": "\"45\"",
        "sub": "%25",
        "tag": "token 2"
      },
      "to": {
        "label": "\"to\"",
        "sub": "%95",
        "tag": "token 2"
      },
      "gout": {
        "label": "Greedy cevap",
        "sub": "\"by approximately\"",
        "tag": "greedy"
      },
      "bout": {
        "label": "Beam cevap",
        "sub": "\"due to\"",
        "tag": "beam"
      },
      "rule": {
        "label": "Hangi decoder?",
        "sub": "temp 0: extraction, etiket · beam 3–5: eski çeviri · sampling: sohbet"
      }
    },
    "edges": {
      "p-by": "%40",
      "p-due": "%35",
      "p-until": "%25",
      "by-ap": "%30",
      "by-45": "%25",
      "due-to": "%95"
    },
    "steps": [
      {
        "title": "Greedy: hep en üstteki token'ı al",
        "text": [
          "Havayolu botumuz \"Your flight to Denver has been delayed\" yazdı. Sonraki token olasılıkları: \"by\" %40, \"due\" %35, \"until\" %25.",
          "<b>Greedy decoding</b> her seferinde en üstteki token'ı alır, zar atmaz. Aynı girdi, aynı çıktı; temperature 0'ın yaptığı da budur."
        ],
        "takeaway": "Greedy = her adımda en olası tek token.",
        "metrics": [
          {
            "label": "Greedy seçer",
            "value": "\"by\" · %40"
          },
          {
            "label": "Tutulan aday",
            "value": "1"
          }
        ]
      },
      {
        "title": "Güçlü bir ilk kelime, zayıf bir ifade",
        "text": [
          "\"by\"dan sonra model kararsız: listenin başındaki \"approximately\" sadece %30. Greedy yine de onu alır.",
          "Tüm ifadenin olasılığı her adımın çarpımıdır: %40 × %30 = %12. Asıl önemli olan bu <b>dizi olasılığı</b>dır ve greedy onu kontrol etmek için asla geriye bakmaz."
        ],
        "subs": {
          "approx": "%30 · ifade: %12"
        },
        "metrics": [
          {
            "label": "Greedy ifade",
            "value": "%40 × %30 = %12"
          }
        ],
        "flows": [
          "approx…"
        ]
      },
      {
        "title": "Beam search: 1'i değil, en iyi 2'yi tut",
        "text": [
          "Beam search erkenden bağlanmaz. En iyi N yarım cevabı tutar; N <b>beam width</b>'tir. Width 2 ile \"by\" ve \"due\"yu tutar, \"until\"i budar.",
          "Ağaç sığsın diye burada 2 kullanıyoruz; gerçek sistemler genelde 3 ile 5 arası kullanır."
        ],
        "subs": {
          "until": "%25 · budandı"
        },
        "metrics": [
          {
            "label": "Beam width",
            "value": "2"
          },
          {
            "label": "Tutulan",
            "value": "\"by\", \"due\""
          }
        ],
        "flows": [
          "beam 1",
          "beam 2",
          "budandı"
        ]
      },
      {
        "title": "Her beam'i uzat, cevabın tamamını puanla",
        "text": [
          "Tutulan her cevap uzatılır. Birçok küçük olasılığı çarpmak minicik sayılar verir, bu yüzden beam bunun yerine <b>log-probability</b>'leri toplar: 0'a yakın olan daha olasıdır.",
          "\"due to\" −1.05 − 0.05 = −1.10 alır. \"by approximately\" −2.12, \"by 45\" −2.30. Üçünün en zayıfı budanır, yine 2 kalır."
        ],
        "takeaway": "Beam tek token'ları değil, yarım cevapların tamamını karşılaştırır.",
        "subs": {
          "by": "log −0.92",
          "due": "log −1.05",
          "approx": "toplam −2.12 · %12",
          "n45": "toplam −2.30 · budandı",
          "to": "toplam −1.10 · %33"
        },
        "metrics": [
          {
            "label": "Şu ana kadar en iyi",
            "value": "\"due to\" −1.10"
          },
          {
            "label": "Budanan",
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
        "title": "Beam daha olası cümleyi bulur",
        "text": [
          "Aynı model, aynı olasılıklar, iki cevap. Greedy \"delayed by approximately\" (%12) ile biter. Beam \"delayed due to\" (%33) ile biter; modelin kendisinin neredeyse 3 kat daha olası bulduğu bir cevap.",
          "Greedy kaybetti, çünkü ilk kelimede bağlandı ve bir <b>çıkmaz sokağa</b> girdi."
        ],
        "takeaway": "Greedy en iyi cümleyi kaçırabilir; beam birkaç yol ileriye bakar.",
        "subs": {
          "gout": "\"by approximately\" · %12",
          "bout": "\"due to\" · %33"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2.12 · %12"
          },
          {
            "label": "Beam (width 2)",
            "value": "−1.10 · %33"
          }
        ],
        "flows": [
          "%12",
          "%33"
        ]
      },
      {
        "title": "Bedeli: N kat compute",
        "text": [
          "Tutulan her cevap her token'da modelden geçer, yani width 2 yaklaşık <b>2 kat compute</b>, width 5 yaklaşık 5 kat tutar. Ve beam'ler yarışı bitirene kadar hiçbir cevap stream edilemez.",
          "Beam eski çeviri ve özetleme sistemlerinde parladı. Sohbet ise sampling kullanır: beam cevapları yavan ve tekrarlı çıkmaya meyillidir."
        ],
        "subs": {
          "prompt": "2 beam = token başına 2 geçiş"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 geçiş / token"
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
          "geçiş 1",
          "geçiş 2"
        ]
      },
      {
        "title": "\"Her seferinde aynı cevabı alabilir miyiz?\"",
        "text": [
          "Extraction ve sınıflandırma için temperature 0 ayarla: greedy, zar yok. Hosted API'ler çalıştırmalar arasında yine de hafifçe kayabilir (GPU batching), bu yüzden bir <b>model snapshot</b>'ını da sabitle ve denetim için cevapları sakla.",
          "Çoğu sohbet API'si beam search sunmaz; açık uçlu sohbet için sampling'de kal."
        ],
        "takeaway": "Tekrarlanabilir çıktı = temperature 0 + sabitlenmiş model + saklanan cevaplar.",
        "subs": {
          "prompt": "\"…to Denver has been delayed\"",
          "gout": "aynı girdi → aynı cevap"
        },
        "metrics": [
          {
            "label": "Tekrarlanabilir",
            "value": "temp 0 + sabit model"
          },
          {
            "label": "Beam",
            "value": "N× maliyet"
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
        "q": "Bir banka her destek e-postasını 12 kategoriden biriyle etiketliyor ve denetçiler job yeniden çalıştırılırsa aynı etiketi istiyor. Ne ayarlarsın?",
        "options": [
          "Width 5 ile beam search",
          "Top-p 0.9 ile temperature 1",
          "Temperature 0, sabitlenmiş bir model versiyonu ve saklanan sonuçlar",
          "Daha yüksek bir max_tokens"
        ],
        "why": "Sınıflandırma her seferinde en olası tek cevabı ister: greedy decoding. Modeli sabitlemek ve sonuçları saklamak, hosted API'lerin çalıştırmalar arası küçük kaymasını karşılar."
      },
      {
        "q": "Bir ekip beam width 4 ile bir çeviri modelini kendisi host ediyor ve GPU maliyetini düşürmek istiyor. Greedy'ye geçerlerse ne olur?",
        "options": [
          "Decoding compute'u kabaca 4 kat azalır, bazı cümleler biraz daha az akıcı olur",
          "Çıktılar her çalıştırmada rastgele değişir",
          "Kalite aynı, ama çeviriler uzar",
          "Maliyet aynı kalır; sadece latency iyileşir"
        ],
        "why": "Beam width N, token başına N adayı modelden geçirir. Greedy bir tane geçirir ve deterministik kalır, ama zayıf bir ilk kelimeden geri dönemez."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Token streaming ve bir cevabın nasıl bittiği",
    "summary": "Aynı 6 saniyelik cevap stream edilince anında gelmiş gibi hissettirir; üretimin durmasının üç yolu, cevapları kesen yol dahil.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 token/sn"
      },
      "api": {
        "label": "API sunucusu",
        "sub": "cevabın tamamını bekler"
      },
      "app": {
        "label": "Destek sohbeti",
        "sub": "⏳ yükleniyor…",
        "tag": "havayolu uygulaması"
      },
      "rules": {
        "label": "Durdurma kuralları",
        "sub": "end token · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Yolcu",
        "sub": "cevabı okuyor"
      }
    },
    "edges": {
      "r-a": "kontrol eder"
    },
    "steps": [
      {
        "title": "\"Bot 6 saniye boyunca sadece dönüyor\"",
        "text": [
          "Havayolunun destek sohbeti modele rötarlı bir uçuşu soruyor. Cevap 300 token; saniyede 50 token'la bu 6 saniye sürüyor.",
          "Şu an sunucu <b>cevabın tamamını</b> bekliyor, sonra tek parça gönderiyor. Yolcu 6 sn boyunca dönen bir simgeye bakıyor ve \"yenile\"ye basmaya başlıyor."
        ],
        "takeaway": "Streaming olmadan kullanıcı ilkini görmek için son token'ı bekler.",
        "metrics": [
          {
            "label": "Tam cevap",
            "value": "6 sn"
          },
          {
            "label": "Ekrandaki ilk kelime",
            "value": "6 sn"
          }
        ],
        "flows": [
          "tok",
          "300 token"
        ]
      },
      {
        "title": "Her token'ı oluştuğu anda gönder",
        "text": [
          "Model zaten her seferinde bir token üretiyor, yani onları bekletmek için bir sebep yok. <b>Streaming</b> ile sunucu her token'ı üretildiği anda iletir.",
          "\"Your\" 0.4 sn sonra görünür (ilk token'a kadar geçen süre) ve gerisi kendi kendine yazılır. Tam cevap yine 6 sn sürer, ama kimse dönen bir simgeye bakmaz."
        ],
        "takeaway": "Streaming modeli hızlandırmaz. Beklemeyi daha kısa hissettirir.",
        "subs": {
          "api": "her token'ı iletir",
          "app": "Your flight to Denver has been…"
        },
        "metrics": [
          {
            "label": "Tam cevap",
            "value": "6 sn"
          },
          {
            "label": "Ekrandaki ilk kelime",
            "value": "0.4 sn"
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
        "title": "Kabloda ne gidiyor",
        "text": [
          "Bağlantı açık kalır ve sunucu küçük <b>chunk</b>'lar yazar, genelde server-sent events olarak: her parça için bir <code>data:</code> satırı, çoğu zaman 1–3 token.",
          "Uygulaman her chunk'ın metnini ekrandaki cevaba ekler. Son bir event stream'in bittiğini söyler."
        ],
        "subs": {
          "app": "Your flight to Denver has been delayed…"
        },
        "metrics": [
          {
            "label": "Şu ana kadar chunk",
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
        "title": "Bittiğini model söyler",
        "text": [
          "Döngü durması gerektiğini nereden bilir? Model, bir cevap tamamlandığında özel bir <b>end-of-sequence token</b>'ı üretmeyi öğrendi; tıpkı bir cümleyi noktayla bitirmeyi öğrendiği gibi.",
          "Sunucu onu görür, stream'i kapatır ve <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic) bildirir. Token'ın kendisi asla ekrana ulaşmaz."
        ],
        "takeaway": "Normal bitiş: model durmayı seçer.",
        "subs": {
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:40 pm."
        },
        "metrics": [
          {
            "label": "Çıktı",
            "value": "300 token"
          },
          {
            "label": "Durma nedeni",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "end token?",
          "bitti"
        ]
      },
      {
        "title": "Kendi stop sequence'in",
        "text": [
          "Sohbet kaydı tarzı bir prompt'la model bazen devam eder ve yolcunun sonraki satırını kendisi yazar: \"\\nUser: thanks!\".",
          "Bir <b>stop sequence</b>, istekte listelediğin bir metindir, burada <code>\"\\nUser:\"</code>. Model onu ürettiği anda sunucu üretimi bitirir ve o karakterleri atar."
        ],
        "metrics": [
          {
            "label": "Durma nedeni",
            "value": "stop"
          },
          {
            "label": "Sahte kullanıcı satırı",
            "value": "kesildi"
          }
        ],
        "flows": [
          "\\nUser:",
          "eşleşti!"
        ],
        "callout": "…7:40 pm.\\nUser: thanks! ✂"
      },
      {
        "title": "max_tokens: kesin tavan",
        "text": [
          "Bir geliştirici para tasarrufu için <code>max_tokens: 40</code> ayarladı. Cevap 300 gerektiriyor, yani sunucu 40 token'dan sonra cümlenin ortasında öylece durur.",
          "Cevap normal görünür, ama <b>durma nedeni</b> <code>\"length\"</code> der (Anthropic: <code>\"max_tokens\"</code>): cevap bitmedi, kesildi. Bunu her cevapta kontrol et; tavanı yükselt ya da daha kısa cevaplar iste."
        ],
        "takeaway": "\"length\" ya da \"max_tokens\" kesildi demektir. Asla tam bir cevap olarak gösterme.",
        "subs": {
          "rules": "end token · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:4"
        },
        "metrics": [
          {
            "label": "Çıktı",
            "value": "40 token"
          },
          {
            "label": "Durma nedeni",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…at 7:4"
        ]
      },
      {
        "title": "Yarım kalan parçaları yönet",
        "text": [
          "Yolun ortasında bir stream <b>kısmi çıktı</b>dır. JSON istediysen <code>{\"status\": \"dela</code> parse edilmez: parse etmeden önce sonu bekle.",
          "Yolcu 2 sn sonra Durdur'a basarsa stream'i kapat. Çoğu API üretimi durdurur, yani 300 değil yaklaşık 100 token ödersin."
        ],
        "takeaway": "Hız için stream et, durma nedenini kontrol et, sadece bitince parse et ve kullanıcı durunca ödemeyi kes.",
        "subs": {
          "rules": "end token · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Your flight to Denver has been delayed by 45 min… (durduruldu)"
        },
        "metrics": [
          {
            "label": "Faturalanan token",
            "value": "≈ 100 / 300"
          },
          {
            "label": "JSON parse",
            "value": "stream sonunda"
          }
        ],
        "flows": [
          "Durdur",
          "kapat",
          "dur"
        ],
        "callout": "{\"status\": \"dela   ✗ henüz JSON değil"
      }
    ],
    "quiz": [
      {
        "q": "Bir özetleyici JSON döndürüyor. Yaklaşık her 50 cevaptan biri parse edilemiyor ve hep aniden bitiyor. İlk neyi kontrol edersin?",
        "options": [
          "Temperature: JSON kararlı olsun diye 0'a düşür",
          "Durma nedeni: muhtemelen \"length\", max_tokens çok düşük",
          "Context window: daha büyük olan bir modele geç",
          "Streaming: JSON tek parça gelsin diye kapat"
        ],
        "why": "Durma nedeni \"length\" olan ani bitişler (OpenAI'da finish_reason; Anthropic'in stop_reason'ında \"max_tokens\"), çıktıyı max_tokens tavanının kestiği anlamına gelir. Tavanı yükselt ya da çıktıyı kısalt ve bunu hata say."
      },
      {
        "q": "Bir müşteri diyor ki: \"Streaming cevaplarımızı hızlandırdı.\" Doğru cevap ne?",
        "options": [
          "Evet, streaming üretimi hızlandırır",
          "Toplam süre aynı; sadece ilk kelimeler tam cevaptan sonra değil, bir saniyeden kısa sürede geliyor",
          "Streaming modelin daha az token kullanmasını sağlar",
          "Streaming end-of-sequence token'ını atlar"
        ],
        "why": "Model her iki durumda da aynı hızda üretir. Streaming kullanıcının metni ne zaman gördüğünü değiştirir; algılanan hız da buna bağlıdır."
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
          "Modeller uzun bir prompt'un başına ve sonuna en güvenilir şekilde dikkat eder; <b>ortaya gömülü</b> bilgiler daha az kullanılır. Pencerede olmak <em>kullanılmak</em> demek değildir."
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
          "Bir şeyin atılması gerekiyor ve uygulaman <b>sessizce kırpıyorsa</b> tam da önemli olan sayfayı atabilir. Göndermeden önce token'ları say."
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
          "Çözüm daha büyük bir pencere değil, retrieval: en alakalı 8 sayfayı bul (yaklaşık 4,000 token), en üste yakın koy ve soruyu sona koy.",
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
            "value": "4k token"
          },
          {
            "label": "Latency",
            "value": "1.8 sn"
          },
          {
            "label": "Maliyet / soru",
            "value": "≈ 35× daha az"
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
          "Pencere cevabı da sayar, bu yüzden 60. sayfa kesildi",
          "Lost in the middle: bağlamın ortasındaki bilgiler daha az dikkat alır",
          "Temperature 0 iken model daha az olası pasajları atlar",
          "Embedding modeli LLM'den farklı bir metin okur"
        ],
        "why": "Uzun context modelleri prompt'un başını ve sonunu ortasından daha güvenilir kullanır. Bunun yerine ilgili kısmı getir ve yeniden sırala."
      },
      {
        "q": "Uzun prompt'lar neden sadece daha fazla para değil, daha fazla zaman da harcar?",
        "options": [
          "Self-attention her token çiftini karşılaştırır, bu yüzden iş uzunlukla hızla büyür",
          "Model prompt'u çıktısı gibi token token okur",
          "Uzun prompt'lar modele her zaman uzun cevaplar yazdırır",
          "Tokenizer model başlamadan önce her kelimeyi bölmek zorunda"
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
          "Gerçek politika 23 gün artı doğum günü izni. Akıcı, kendinden emin ve yanlış: bir <b>halüsinasyon</b>. Müşteri sana soruyor: \"Neden yalan söyledi?\""
        ],
        "takeaway": "Halüsinasyon: doğru olmayan ve bir kaynağa dayanmayan akıcı metin.",
        "flows": [
          "S"
        ]
      },
      {
        "title": "Tahmin ediyor, bakmıyor",
        "text": [
          "Modelin bir bilgi veritabanı ya da bu şirket hakkında bir bilgisi yok. \"Lisbon staff get\"ten sonra <em>bir</em> token üretmek zorunda ve <b>en makul sonraki token</b> bir sayı.",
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
          "Olasılıklar düz olduğunda devreye giren yerleşik bir \"bilmiyorum\" token'ı yok. Seçilen token'ın <b>log probability</b>'si (yaklaşık %24) şüpheyi ortaya koyardı, ama kullanıcı sadece metni görür."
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
          "Her yeni token, <b>kendi tahmini</b> dahil önceki metinden tahmin edilir. \"25 days\" dedikten sonra en akıcı devam bir gerekçedir: \"in line with Portuguese law\".",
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
          "Olasılıklar tek bir cevapta toplanır: \"23\" %96. <b>Grounding</b>, halüsinasyona karşı tek başına en büyük kaldıraçtır."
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
          "Ölç. 200 gerçek İK sorusunda <b>halüsinasyon oranı</b> %14'ten %2'ye düştü. Müşteriye göstereceğin şey bir söz değil, bu sayıdır."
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
          "Katılıyorum: system prompt'taki net bir kural bunu ortadan kaldırır",
          "Biraz yardımcı olur; asıl çözüm kaynaklara dayandırmak, kontroller ve bir eval",
          "Daha çok keşfetmesi için daha yüksek temperature kullan",
          "Her politikayı ezberlesin diye İK cevaplarıyla fine-tune et"
        ],
        "why": "Halüsinasyon, bilgiler olmadan yapılan sonraki token tahmininden gelir. Talimatlar kenarda yardımcı olur; ağır işi kaynağı sağlamak ve çıktıyı doğrulamak yapar."
      },
      {
        "q": "Hangi sinyal muhtemelen halüsinasyon olan bir sayıyı tespit etmeye yardımcı olabilir?",
        "options": [
          "Cevap kaynak pasajdan daha uzun",
          "Sayı token'ında düşük bir log probability",
          "Cevap sayıyı kendinden emin bir tonla veriyor",
          "Geçen haftanın loglarındaki yüksek bir temperature ayarı"
        ],
        "why": "Düşük logprob'lar modelin birçok benzer seçenek arasından seçim yaptığı anlamına gelir; tahminin klasik bir işareti."
      }
    ]
  }
});
