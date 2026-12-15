// Türkçe: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Machine learning ve makinelerin öğrendiği üç yol",
    "summary": "Bir sigortacı elle yazılmış bir fraud kuralını örneklerden öğrenilen bir kuralla değiştirir, sonra supervised, unsupervised ve reinforcement learning ile tanışır.",
    "nodes": {
      "claims": {
        "label": "Yeni hasarlar",
        "sub": "biri $14,200"
      },
      "rule": {
        "label": "Elle yazılan kural",
        "sub": "tutar > $10,000",
        "tag": "senin kodun"
      },
      "labeled": {
        "label": "Etiketli hasarlar",
        "sub": "100,000 eski hasar",
        "tag": "örnekler"
      },
      "model": {
        "label": "Fraud modeli",
        "sub": "kuralı kendi bulur"
      },
      "queue": {
        "label": "İnceleme kuyruğu",
        "sub": "incelenecek hasarlar"
      },
      "unlabeled": {
        "label": "Etiketsiz hasarlar",
        "sub": "2 milyon, cevap yok"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "benzer hasarları gruplar",
        "tag": "unsupervised"
      },
      "groups": {
        "label": "Bulunan gruplar",
        "sub": "4 grup"
      },
      "bot": {
        "label": "Hasar chatbot'u",
        "sub": "2 cevap yazar",
        "tag": "reinforcement"
      },
      "raters": {
        "label": "İnsan puanlayıcılar",
        "sub": "iyisini seçer"
      },
      "ask": {
        "label": "Etiket var mı?",
        "sub": "var → supervised · yok → unsupervised · skor → reinforcement"
      }
    },
    "edges": {
      "c-r": "kontrol",
      "r-q": "işaretle",
      "l-m": "öğren",
      "m-q": "işaretle",
      "u-c": "etiket yok",
      "c-g": "gruplar",
      "b-h": "cevaplar",
      "h-b": "ödül"
    },
    "steps": [
      {
        "title": "Eski yol: kuralı sen yazarsın",
        "text": [
          "Bir sigortacının fraud ekibi <b>elle yazılmış bir kural</b> koydu: $10,000'ın üstündeki her hasarı işaretle. Bir hasarın bu kuraldan geçişini izle.",
          "Açıklaması kolay, ama dolandırıcılar $9,800'de kalmayı öğrendi. Kural fraud'un yaklaşık %35'ini yakalıyor ve her yeni numara için birinin yeni bir kural yazması gerekiyor."
        ],
        "metrics": [
          {
            "label": "Yakalanan fraud",
            "value": "≈%35"
          }
        ],
        "flows": [
          "$14,200",
          "işaretle"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "ML yolu: örnek göster, kuralı al",
        "text": [
          "Şimdi bir modele, her biri müfettişlerce fraud ya da temiz diye işaretlenmiş 100,000 eski hasar ver. Kuralı kimse yazmaz: model onu örneklerden çıkarır. İşte bu <b>machine learning</b>.",
          "Kimsenin kodlamayı düşünmediği kalıpları yakalar: yeni poliçe, hafta sonu kazası ve hep aynı oto tamirci gibi. Artık yaklaşık %70'ini yakalıyor."
        ],
        "takeaway": "Kuralları insanlar yazar; ML kuralı örneklerden öğrenir.",
        "metrics": [
          {
            "label": "Kural",
            "value": "≈%35"
          },
          {
            "label": "Öğrenilen",
            "value": "≈%70"
          }
        ],
        "flows": [
          "örnekler",
          "işaretle"
        ]
      },
      {
        "title": "Yol 1: supervised, her örneğin cevabı var",
        "text": [
          "Bu hasarların her biri doğru cevabıyla geldi: fraud ya da temiz. Cevabı taşıyan örneklerden öğrenmeye <b>supervised learning</b> denir.",
          "Canlıya en sık çıkaracağın tür bu: destek taleplerini doğru ekibe yönlendirmek, kredi puanlamak, spam yakalamak. Tek şart: birinin o cevapları önce üretmiş olması."
        ],
        "takeaway": "Supervised = etiketli örnekler girer, bir tahminci çıkar.",
        "subs": {
          "model": "supervised · fraud ya da temiz"
        },
        "flows": [
          "hasar + cevap"
        ],
        "callout": "hasar #8812 → \"fraud\""
      },
      {
        "title": "Yol 2: unsupervised, cevapsız grup bul",
        "text": [
          "Sigortacının ayrıca kimsenin incelemediği 2 milyon hasarı var. Etiket yok, yani tahmin edilecek bir şey de yok. <b>Unsupervised learning</b> bunun yerine yapı arar: benzer hasarları bir araya koyar.",
          "4 grup bulur. 300 hasarlık küçük bir grup aynı telefon numarasını ve aynı tamirciyi paylaşıyor. Model \"fraud\" diyemez, ama müfettişler artık nereye bakacaklarını biliyor."
        ],
        "subs": {
          "groups": "4 grup · 1 tuhaf: 300 hasar"
        },
        "metrics": [
          {
            "label": "Etiket",
            "value": "yok"
          },
          {
            "label": "Tuhaf grup",
            "value": "300 hasar"
          }
        ],
        "flows": [
          "2M hasar",
          "4 grup"
        ]
      },
      {
        "title": "Yol 3: reinforcement, dene, ödül al, geliş",
        "text": [
          "Sigortacının chatbot'u bir müşteri sorusuna iki cevap yazar. Bir insan puanlayıcı iyisini seçer ve bu seçim botu dürten bir ödüle dönüşür. Bu döngü <b>reinforcement learning</b>'dir.",
          "Chatbot'lar böyle ayarlanır (RLHF), robotlar ve oyun oynayan modeller de: kimse doğru hamleyi vermez, sadece yaptıklarına bir skor verilir."
        ],
        "takeaway": "Reinforcement = dene, skor al, iyi skor getireni daha çok yap.",
        "subs": {
          "bot": "ödüllerden öğrenir"
        },
        "flows": [
          "A · B",
          "B'ye +1"
        ]
      },
      {
        "title": "İlk sorun: \"Etiketiniz var mı?\"",
        "text": [
          "Yöntemi müşterinin verisi seçer ve belirleyici olan <b>etiketler</b>dir. Ekibe göre etiketlenmiş eski talepler mi var? Supervised. Kimsenin etiketlemediği yığınla kayıt mı? Etiketlemeye değer grupları bulmak için unsupervised ile başla. Hareket eden ve puanlanabilen bir agent mı? Reinforcement.",
          "Bunu ilk toplantıda sor: planı da maliyeti de bu belirler."
        ],
        "takeaway": "Algoritmadan önce veriye bak: etiket var mı, yok mu, ödül mü?",
        "metrics": [
          {
            "label": "Etiket",
            "value": "supervised"
          },
          {
            "label": "Etiket yok",
            "value": "unsupervised"
          },
          {
            "label": "Ödül",
            "value": "reinforcement"
          }
        ],
        "flows": [
          "etiketler",
          "ham hasarlar",
          "ödül"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir lojistik şirketinin, her biri çözen ekiple etiketlenmiş 50,000 eski destek talebi var. Yeni taleplerin otomatik yönlendirilmesini istiyorlar. Hangisi uyar?",
        "options": [
          "Talepleri gruplamak için unsupervised learning",
          "Doğru yönlendirmeyi ödüllendiren reinforcement learning",
          "Etiketli talepler üzerinde supervised learning",
          "Her ekip için elle yazılmış bir anahtar kelime kuralı"
        ],
        "why": "Eski etiketler label'dır: doğru cevabı taşıyan örnekler. Supervised learning'in ihtiyacı tam olarak bu."
      },
      {
        "q": "Bir perakendecinin 3 milyon işlemi var ve hangilerinin fraud olduğuna dair hiç kayıt yok. Mantıklı ilk adım ne?",
        "options": [
          "3 milyonun hepsiyle supervised bir fraud modeli eğit",
          "İşlemleri cluster'la ve analistler tuhaf grupları incelesin",
          "Bulduğu her fraud için modeli ödüllendiren reinforcement learning kullan",
          "Fraud etiketlenene kadar hiçbir şey yapma"
        ],
        "why": "Etiket yoksa henüz tahmin edilecek bir şey yok. Unsupervised gruplama şüpheli cepleri bulur; incelenenler sonra supervised bir model için etikete dönüşür."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Feature'lar: bir hasarı sayılara çevirmek",
    "summary": "Bir sigortacının ham hasarları bir fraud modelinin kullanabileceği sayılara dönüşür; kategoriler sahte bir sıra uydurmadan 0/1 sütunlara çevrilir.",
    "nodes": {
      "claim": {
        "label": "Ham hasar",
        "sub": "Cmt 02:47 · $4,800 · web · not",
        "tag": "müşteri verisi"
      },
      "time": {
        "label": "Zaman feature'ları",
        "sub": "saat 2 · hafta sonu 1",
        "tag": "feature"
      },
      "amt": {
        "label": "Tutar oranı",
        "sub": "hasar ÷ ort = 6.0",
        "tag": "feature"
      },
      "note": {
        "label": "Not uzunluğu",
        "sub": "212 karakter",
        "tag": "feature"
      },
      "chan": {
        "label": "Kanal",
        "sub": "web = 1 · app = 2 · telefon = 3",
        "tag": "kategori"
      },
      "model": {
        "label": "Fraud modeli",
        "sub": "sadece sayı okur"
      },
      "zip": {
        "label": "Posta kodu",
        "sub": "10,000 değer → 10,000 sütun",
        "tag": "kategori"
      }
    },
    "edges": {
      "c-m": "ham sütunlar"
    },
    "steps": [
      {
        "title": "Model sadece sayı okur",
        "text": [
          "Sigortacı 100,000 eski hasar üzerinde bir fraud modeli istiyor. Ama bir hasar; bir zaman damgası, bir dolar tutarı, bir kanal ve serbest metin bir nottan oluşur ve model sadece sayılarla hesap yapabilir.",
          "Ona verdiğin her sayı bir <b>feature</b>'dır. Ham sütunlarla beslenirse gerçekten kullanabildiği tek şey tutardır ve fraud'un yaklaşık %38'ini yakalar."
        ],
        "takeaway": "Model asla \"bir hasar\" görmez. Onun için seçtiğin sayıları görür.",
        "metrics": [
          {
            "label": "Hasar",
            "value": "100,000"
          },
          {
            "label": "Yakalanan fraud",
            "value": "≈ %38"
          }
        ],
        "flows": [
          "$4,800"
        ]
      },
      {
        "title": "Zaman damgası → saat ve hafta sonu",
        "text": [
          "\"2025-03-08 02:47\" bir string olarak hiçbir şey ifade etmez. Onu bir müfettişin önemsediği şeylere böl: günün saati (2) ve bir hafta sonu bayrağı (1). Cumartesi gece 2'de açılan hasarlar daha nadir ve daha risklidir.",
          "Ham alanları işe yarar sayılara çevirmeye <b>feature engineering</b> denir. Yakalanan fraud yaklaşık %52'ye çıkar."
        ],
        "metrics": [
          {
            "label": "Feature",
            "value": "3"
          },
          {
            "label": "Yakalanan fraud",
            "value": "≈ %52"
          }
        ],
        "flows": [
          "02:47 Cmt",
          "2 · 1"
        ]
      },
      {
        "title": "Tutar → oran, not → uzunluk",
        "text": [
          "$4,800 bir müşteri için normal, bir başkası için çılgınca. Bu müşterinin ortalama hasarına ($800) böl: 6.0'lık bir <b>oran</b> \"onun için alışılmadık\" der.",
          "Serbest metin not, uzunluğuna dönüşür: 212 karakter. Uzun, fazla açıklanmış hikâyeler bir fraud sinyali çıkıyor. Yakalanan fraud: yaklaşık %66."
        ],
        "takeaway": "İyi feature'lar bir uzmanın zaten bildiğini kodlar.",
        "metrics": [
          {
            "label": "Feature",
            "value": "5"
          },
          {
            "label": "Yakalanan fraud",
            "value": "≈ %66"
          }
        ],
        "flows": [
          "$4,800",
          "not",
          "6.0",
          "212"
        ]
      },
      {
        "title": "\"Daha havalı bir model mi alsak?\"",
        "text": [
          "Müşteri derin bir neural network'ü soruyor. Ham sütunlarla deniyorsun: yaklaşık %44 yakalıyor. Senin 5 feature'ınla basit model %66 alıyor.",
          "Model sadece girdilerinde olan kalıpları bulabilir. Verideki iyi bir <b>sinyal</b> neredeyse her zaman ekstra katmanları yener, üstelik açıklaması daha ucuzdur."
        ],
        "takeaway": "Daha iyi feature'lar genelde daha havalı bir modeli yener.",
        "subs": {
          "model": "basit model · 5 feature"
        },
        "metrics": [
          {
            "label": "Derin model, ham",
            "value": "≈ %44"
          },
          {
            "label": "Basit, 5 feature",
            "value": "≈ %66"
          }
        ]
      },
      {
        "title": "Kanal: web = 1, app = 2, telefon = 3?",
        "text": [
          "Kanal bir <b>kategori</b>dir: web, app ya da telefon. Hızlı çözüm onları 1, 2, 3 diye numaralamak.",
          "Artık model telefonun \"web'in üç katı\" olduğuna ve app'in tam ortalarında durduğuna inanıyor. Bu sıra sahte: sen uydurdun ve model ondan seve seve öğrenecek."
        ],
        "flows": [
          "telefon",
          "3"
        ],
        "callout": "Öğrenilen: telefon (3) = 3 × web (1), app tam ortada"
      },
      {
        "title": "One-hot: her değere bir 0/1 sütun",
        "text": [
          "Bunun yerine her kanala kendi sütununu ver ve tam olarak birini 1 yap. Telefonla gelen bir hasar web 0, app 0, telefon 1 olur. Buna <b>one-hot encoding</b> denir.",
          "Hiçbir değer diğerinden \"büyük\" değil, böylece model her kanal için ayrı bir etki öğrenir. Yakalanan fraud: yaklaşık %69."
        ],
        "takeaway": "Doğal sırası olmayan kategoriler sayı değil, one-hot sütun alır.",
        "subs": {
          "chan": "web 0 · app 0 · telefon 1",
          "model": "basit model · 8 feature"
        },
        "metrics": [
          {
            "label": "Feature",
            "value": "8"
          },
          {
            "label": "Yakalanan fraud",
            "value": "≈ %69"
          }
        ],
        "flows": [
          "telefon",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "Tuzak: 10,000 posta kodu",
        "text": [
          "Posta kodunu one-hot yaparsan neredeyse hepsi 0 olan 10,000 sütun eklersin. 100,000 hasarla her posta kodunun yaklaşık 10 örneği olur; öğrenmek için çok az. Buna <b>high cardinality</b> denir.",
          "Müşteriye çözümü söyle: en sık 100 posta kodunu artı \"diğer\"i tut ya da daha kaba bir bölge kullan."
        ],
        "takeaway": "One-hot bir avuç değer için iş görür; binlerce değerli kategorileri grupla ya da değiştir.",
        "subs": {
          "zip": "ilk 100 + \"diğer\" = 101 sütun"
        },
        "metrics": [
          {
            "label": "One-hot posta kodu",
            "value": "10,000 sütun"
          },
          {
            "label": "Kod başına hasar",
            "value": "≈ 10"
          },
          {
            "label": "İlk 100 + diğer",
            "value": "101 sütun"
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir bankanın churn modelinde bir \"ödeme yöntemi\" sütunu var: kart, havale, PayPal ya da fatura. Modele nasıl girmeli?",
        "options": [
          "Alfabetik sırayla 1, 2, 3, 4 olarak",
          "Her yönteme bir tane, dört 0/1 sütun olarak",
          "Popülerliğe göre sıralı 1, 2, 3, 4 olarak",
          "At gitsin: modeller metin kullanamaz"
        ],
        "why": "Ödeme yöntemlerinin doğal bir sırası yok, yani her numaralama bir sıra uydurur. One-hot her yönteme kendi sütununu ve kendi etkisini verir."
      },
      {
        "q": "Bir perakendecinin 200,000 siparişi ve 40,000 farklı ürünlü bir ürün ID sütunu var. Bir takım arkadaşı onu one-hot yapmak istiyor. Ne dersin?",
        "options": [
          "İyi fikir: daha çok sütun daha çok bilgi demek",
          "Bunun yerine ürünleri 1'den 40,000'e numarala",
          "40,000 sütunu kaldırabilsin diye daha büyük bir model kullan",
          "Grupla: ürün kategorisini ya da en çok satanlar artı \"diğer\"i one-hot yap"
        ],
        "why": "Ürün başına yaklaşık 5 siparişle çoğu sütun neredeyse boş kalır ve model onlardan öğrenemez. Önce cardinality'yi düşür."
      }
    ]
  },
  "train-validation-test-split": {
    "title": "Veriyi neden üçe böleriz",
    "summary": "Train, validation ve test setleri: müşterinin güvenebileceği bir skor nasıl elde edilir.",
    "nodes": {
      "data": {
        "label": "Etiketli hasarlar",
        "sub": "100,000 eski hasar, %2 fraud",
        "tag": "müşteri verisi"
      },
      "train": {
        "label": "Training set",
        "sub": "70,000 hasar"
      },
      "val": {
        "label": "Validation set",
        "sub": "15,000 hasar"
      },
      "test": {
        "label": "Test set",
        "sub": "15,000 hasar · kilitli"
      },
      "model": {
        "label": "Fraud modeli",
        "sub": "öğreniyor…"
      },
      "score": {
        "label": "Raporlanan skor",
        "sub": "müşterinin duyduğu"
      }
    },
    "edges": {
      "d-tr": "%70",
      "d-va": "%15",
      "d-te": "%15",
      "tr-m": "öğren",
      "va-m": "karşılaştır",
      "m-s": "nihai model",
      "te-s": "ilk bakış"
    },
    "steps": [
      {
        "title": "Müşterinin geçmiş verisi var ve bir sayı istiyor",
        "text": [
          "Bir sigorta şirketi sana 100,000 eski hasar dosyası veriyor; her biri müfettişler tarafından \"fraud\" ya da \"temiz\" olarak etiketlenmiş. Yeni fraud'ları işaretleyen bir model istiyorlar ve canlıya çıkmadan <em>önce</em> fraud'un ne kadarını yakalayacağını bilmek istiyorlar.",
          "Tuzak şu: modeli öğrendiği hasarların aynısıyla ölçersen, öğrenciyi çalıştığı sınavın birebir aynısıyla değerlendirmiş olursun."
        ],
        "takeaway": "Bir skor ancak modelin hiç görmediği veride anlamlıdır.",
        "metrics": [
          {
            "label": "Hasar",
            "value": "100,000"
          },
          {
            "label": "Fraud oranı",
            "value": "%2"
          }
        ]
      },
      {
        "title": "Her şeyden önce böl",
        "text": [
          "Eğitimden önce veriyi böl: yaklaşık %70 öğrenmek için, %15 karar vermek için, %15 tek bir son kontrol için kenarda.",
          "%2 fraud oranını her dilimde aynı tut (<b>stratified split</b>); yoksa test setine bir şey söyleyemeyecek kadar az fraud vakası düşebilir."
        ],
        "takeaway": "Önce böl, böylece hiçbir karar test setine dokunmaz.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Train: model 70,000 hasardan öğrenir",
        "text": [
          "Model kendini training hasarlarına uyacak şekilde ayarlar. Onlarda fraud'un %99'unu yakalar; kulağa harika gelir ama çok az şey ifade eder.",
          "Bir model fraud'un neye benzediğini öğrenmek yerine training verisinin tuhaflıklarını ezberleyebilir (bir eksperin yazım alışkanlıkları, bir hasar ID kalıbı). Buna <b>overfitting</b> ya da yüksek variance denir."
        ],
        "takeaway": "Yüksek training skorları beklenir. Henüz hiçbir şey kanıtlamazlar.",
        "subs": {
          "model": "training fraud'unun %99'unu yakalar"
        },
        "metrics": [
          {
            "label": "Yakalanan fraud (train)",
            "value": "%99"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Validate: versiyonlar arasında seç",
        "text": [
          "Üç versiyon deniyorsun: basit bir tane, derin bir tane ve ikisinin arası. Her biri training set üzerinde eğitilir ve <b>validation set</b> üzerinde puanlanır.",
          "Derin olan training fraud'unun %99'unu yakalar ama validation'da yalnızca %88'ini (overfit oldu). Basit olan %90 yakalar (fazla basit, yüksek bias). Ortadaki %94 yakalar ve kazanır."
        ],
        "takeaway": "Validation verisi modeli ve ayarlarını seçer.",
        "subs": {
          "model": "B versiyonu seçildi · val %94"
        },
        "metrics": [
          {
            "label": "A basit",
            "value": "%90"
          },
          {
            "label": "B orta",
            "value": "%94"
          },
          {
            "label": "C derin",
            "value": "%88"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Bir kez test et, o sayıyı raporla",
        "text": [
          "Ancak şimdi <b>test set</b>'in kilidini açar ve seçilen modeli bir kez puanlarsın. Fraud'un %93'ünü yakalar, validation'ın biraz altında; bu normal: validation üzerinde ayar yaptın, o yüzden biraz iyimser.",
          "Bu %93 müşterinin sunumuna girer. Onu gördükten sonra ince ayar yaparsan test set ikinci bir validation set'e dönüşür ve değerini kaybeder."
        ],
        "takeaway": "Test set bir kez, en sonda kullanılır.",
        "subs": {
          "score": "görülmemiş hasarlarda %93 yakalanır"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Leakage'a dikkat et, zamana göre böl",
        "text": [
          "Lansmandan altı ay sonra model fraud'un yalnızca %81'ini yakalıyor. Aynı hak sahibi hem training'de hem test'te vardı ve bazı özellikler soruşturmadan <em>sonra</em> doldurulmuştu. Buna <b>leakage</b> denir.",
          "Geleceği tahmin ederken tarihe göre böl: 2023–2024 hasarlarıyla eğit, 2025 hasarlarıyla test et. Lansmandan sonra sürpriz yerine lansmandan önce daha düşük ama dürüst bir sayı alırsın."
        ],
        "takeaway": "Test set geleceğe göz atabiliyorsa, skor yalandır.",
        "subs": {
          "train": "2023–2024 hasarları",
          "test": "sadece 2025 hasarları",
          "score": "%89 · dürüst"
        },
        "metrics": [
          {
            "label": "Sızan test",
            "value": "%93"
          },
          {
            "label": "Canlı",
            "value": "%81"
          },
          {
            "label": "Zaman bölme",
            "value": "%89"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "12 ayar denedin ve test set üzerinde en iyi skoru alanı seçtin. Sorun ne?",
        "options": [
          "Hiçbir şey, test set bunun için var",
          "Test set bir validation set'e dönüştü, bu yüzden skoru artık iyimser",
          "Onun yerine training set'i kullanmalıydın",
          "On iki ayar karşılaştırmak için çok az"
        ],
        "why": "Test set ile verilen her karar onu sızdırır. Validation'da seç, sonra bir kez test et."
      },
      {
        "q": "Bir churn modeli gelecek çeyreğin iptallerini tahmin edecek. Veriyi nasıl bölmelisin?",
        "options": [
          "Rastgele 70/15/15 karıştırma",
          "Müşteri adına göre, alfabetik",
          "Zamana göre: eski aylarla eğit, en yenisiyle test et",
          "Tüm veriyi eğitimde kullan, bir örneklemiyle test et"
        ],
        "why": "Model geleceği tahmin ettiğinde, en yeni dönemde test etmek nasıl kullanılacağını taklit eder ve gelecek bilgisinin sızmasını önler."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precision, recall ve confusion matrix",
    "summary": "%98 accuracy neden işe yaramaz bir fraud modeli anlamına gelebilir ve trade-off nasıl anlatılır.",
    "nodes": {
      "claims": {
        "label": "Bu ayın hasarları",
        "sub": "10,000 · 200'ü fraud"
      },
      "model": {
        "label": "Fraud modeli",
        "sub": "şüpheli hasarları işaretler"
      },
      "tp": {
        "label": "Yakalanan fraud",
        "sub": "true positive",
        "tag": "fraud · işaretli"
      },
      "fn": {
        "label": "Kaçan fraud",
        "sub": "false negative",
        "tag": "fraud · işaretsiz"
      },
      "fp": {
        "label": "Yanlış alarm",
        "sub": "false positive",
        "tag": "temiz · işaretli"
      },
      "tn": {
        "label": "Doğru temizlenen",
        "sub": "true negative",
        "tag": "temiz · işaretsiz"
      }
    },
    "edges": {
      "c-m": "puanla",
      "m-tp": "işaretli",
      "m-fp": "işaretli"
    },
    "groups": {
      "cm": "Confusion matrix · 10,000 hasar"
    },
    "steps": [
      {
        "title": "Sigortacı soruyor: \"Doğru mu?\"",
        "text": [
          "Fraud modeli her hasarı puanlar. Bu ayki 10,000 hasarın 200'ü gerçekten fraud. Müfettişler ayda birkaç yüz hasarı inceleyebiliyor.",
          "Müşteri tek bir sayı istiyor. Accuracy akla ilk gelen ve burada yanlış olan sayı."
        ],
        "metrics": [
          {
            "label": "Hasar",
            "value": "10,000"
          },
          {
            "label": "Fraud",
            "value": "200 (%2)"
          }
        ],
        "flows": [
          "hasar"
        ]
      },
      {
        "title": "Hiçbir şey yakalamayan %98'lik model",
        "text": [
          "Her hasara \"temiz\" diyen tembel bir model düşün. 9,800 temiz hasarın hepsinde haklı, 200 fraud'da yanılıyor: %98 accuracy, sıfır fraud yakalandı.",
          "Dört kutu <b>confusion matrix</b>'tir: her hasar, gerçekte ne olduğuna ve modelin ne dediğine göre tam olarak birine düşer. Accuracy, hataların hangi kutuya düştüğünü gizler."
        ],
        "takeaway": "Nadir olaylarda accuracy hiçbir şey yapmamayı ödüllendirir.",
        "subs": {
          "model": "tembel: hiçbirini işaretlemez",
          "tp": "0",
          "fp": "0",
          "fn": "200 kaçtı",
          "tn": "9,800"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "%98"
          },
          {
            "label": "Yakalanan",
            "value": "200'de 0"
          }
        ]
      },
      {
        "title": "Gerçek model 300 hasarı işaretliyor",
        "text": [
          "Eğitilmiş model 300 hasarı işaretliyor. Müfettişler kontrol ediyor: 150'si gerçek fraud (true positive), 150'si dürüst müşteri (false positive). 50 fraud hasarını kaçırıyor (false negative).",
          "Kalan 9,650 doğru şekilde temizleniyor. Accuracy hâlâ %98, ama kutular artık çok farklı bir hikâye anlatıyor."
        ],
        "subs": {
          "model": "threshold 0.5",
          "tp": "150 · true positive",
          "fp": "150 · false positive",
          "fn": "50 · false negative",
          "tn": "9,650 · true negative"
        },
        "metrics": [
          {
            "label": "İşaretli",
            "value": "300"
          },
          {
            "label": "Accuracy",
            "value": "%98"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Precision: işaretlediklerimizin ne kadarı fraud?",
        "text": [
          "<b>Precision</b> = yakalanan ÷ işaretlenen = 150 ÷ 300 = %50. Her müfettişin gününün yarısı dürüst müşterilere harcanıyor ve o müşterilerin ödemesi gecikiyor.",
          "Müşteriye onun diliyle söyle: \"İki alarmdan biri gerçek.\""
        ],
        "takeaway": "Precision yanlış alarmların maliyetini ölçer.",
        "metrics": [
          {
            "label": "Precision",
            "value": "%50"
          }
        ]
      },
      {
        "title": "Recall: tüm fraud'un ne kadarını yakaladık?",
        "text": [
          "<b>Recall</b> = yakalanan ÷ tüm gerçek fraud = 150 ÷ 200 = %75. Fraud'un dörtte biri hâlâ ödeniyor.",
          "Müşterinin diliyle: \"Dört sahte hasardan üçünü yakalıyoruz.\" Fraud hasar başına ortalama $8,000 ise, kaçan 50 hasar ayda $400,000'a mal oluyor."
        ],
        "takeaway": "Recall kaçırmaların maliyetini ölçer.",
        "metrics": [
          {
            "label": "Recall",
            "value": "%75"
          },
          {
            "label": "Kaçan fraud",
            "value": "$400k / ay"
          }
        ]
      },
      {
        "title": "Threshold'u kaydır, birini diğerine tercih et",
        "text": [
          "Modelin threshold'unu 0.5'ten 0.3'e indir, 600 hasar işaretlesin: 185 fraud yakalanır (recall %92), ama 415 yanlış alarm olur (precision %31). Yükseltirsen tersi olur.",
          "Bedava öğle yemeği yok. Doğru nokta bir iş kararıdır: kaçan bir fraud $8,000'a, bir inceleme yaklaşık $40'lık müfettiş zamanına mal olur. İki sayıyı da müşterinin önüne koy ve seçmesine izin ver."
        ],
        "takeaway": "Threshold'u kaçırmanın maliyeti ile yanlış alarmın maliyetine göre seç.",
        "subs": {
          "model": "threshold 0.3",
          "tp": "185 · true positive",
          "fp": "415 · false positive",
          "fn": "15 · false negative",
          "tn": "9,385 · true negative"
        },
        "metrics": [
          {
            "label": "Recall",
            "value": "%92"
          },
          {
            "label": "Precision",
            "value": "%31"
          },
          {
            "label": "İnceleme",
            "value": "600 / ay"
          }
        ],
        "flows": [
          "185",
          "415"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir kanser tarama aracı hasta kişileri kaçırmamalı; takip testi ucuz. Hangi metriğe öncelik verirsin?",
        "options": [
          "Precision",
          "Recall",
          "Accuracy",
          "Training loss"
        ],
        "why": "Pahalı hata kaçırmaktır; bu yüzden yüksek recall istersin ve ucuz takip testinin ayıklayacağı daha fazla yanlış alarmı kabul edersin."
      },
      {
        "q": "Bir spam filtresi 1,000 e-postayı işaretliyor; 950'si spam. Precision'ı nedir?",
        "options": [
          "%95",
          "%5",
          "Kaçan spam sayısı olmadan söylenemez",
          "%50"
        ],
        "why": "Precision için sadece işaretlenen e-postalar yeter: 950 ÷ 1,000 = %95. Kaçan spam sayısına ihtiyaç duyan recall'dur."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Bir neural network nasıl öğrenir",
    "summary": "Forward pass, loss, gradient, update: LLM'ler dahil eğitilen her modelin ardındaki döngü.",
    "nodes": {
      "x": {
        "label": "Müşteri özellikleri",
        "sub": "18 ay · $72 fatura · 4 destek araması"
      },
      "net": {
        "label": "Neural network",
        "sub": "3 katman · 12,000 ağırlık"
      },
      "out": {
        "label": "Tahmin",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Gerçek etiket",
        "sub": "müşteri ayrıldı (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "ne kadar yanıldık?"
      },
      "gd": {
        "label": "Gradient descent",
        "sub": "adım boyu (learning rate) 0.01",
        "tag": "optimizer"
      }
    },
    "edges": {
      "x-n": "girdiler",
      "n-o": "sigmoid",
      "o-l": "karşılaştır",
      "l-g": "gradient'ler",
      "g-n": "ağırlıkları it"
    },
    "steps": [
      {
        "title": "Forward pass: özellikler girer, tahmin çıkar",
        "text": [
          "Bir telekom şirketi hangi müşterilerin ayrılacağını tahmin etmek istiyor. Network bir müşteri için özellikleri (süre, fatura, destek aramaları) alır, katman katman ağırlıklarıyla çarpar ve tek bir ham skorla, bir <b>logit</b> ile biter.",
          "Sigmoid logit'i bir olasılığa sıkıştırır. Rastgele başlangıç ağırlıklarıyla tahmin 0.31: \"büyük ihtimalle kalır\"."
        ],
        "takeaway": "Bir neural network, katmanlar boyunca ağırlık çarpı girdidir.",
        "subs": {
          "out": "P(churn) = 0.31"
        },
        "flows": [
          "x",
          "0.31"
        ]
      },
      {
        "title": "Loss: hataya bir sayı koy",
        "text": [
          "Bu müşteri gerçekten ayrıldı, yani doğru cevap 1'di. <b>Loss</b> fonksiyonu aradaki farkı tek bir sayıya çevirir. Evet/hayır problemleri için log loss yaygındır: −log(0.31) ≈ 1.17.",
          "Mükemmel ve kendinden emin bir tahmin 0'a yakın skor alır. Kendinden emin ama yanlış bir tahmin ağır cezalandırılır."
        ],
        "takeaway": "Eğitim, bu sayıyı küçültmek demektir.",
        "subs": {
          "loss": "−log(0.31) = 1.17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17"
          }
        ],
        "flows": [
          "0.31",
          "1"
        ]
      },
      {
        "title": "Gradient: yokuş aşağı hangi yön?",
        "text": [
          "12,000 ağırlığın her biri için kalkülüs (backpropagation) tek bir soruyu cevaplar: bu ağırlığı biraz artırırsam loss artar mı azalır mı, ve ne kadar hızlı? Bu eğimler listesi <b>gradient</b>'tir.",
          "Sisli bir yamaçta durduğunu düşün: vadiyi göremezsin, ama ayaklarının altındaki zeminin hangi yöne eğimli olduğunu hissedebilirsin."
        ],
        "takeaway": "Gradient yokuş yukarıyı gösterir; biz ters yöne adım atarız.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Update: küçük bir adım at",
        "text": [
          "Her ağırlık eğiminin tersine biraz hareket eder: <code>w = w − 0.01 × gradient</code>. 0.01 <b>learning rate</b>'tir.",
          "Çok büyükse model hedefi aşar ve loss zıplayıp durur; çok küçükse eğitim sonsuza kadar sürer. Aynı müşteriyi tekrar çalıştır, tahmin 0.38'e çıkar."
        ],
        "subs": {
          "net": "ağırlıklar güncellendi",
          "out": "P(churn) = 0.38",
          "loss": "−log(0.38) = 0.97"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17 → 0.97"
          }
        ],
        "flows": [
          "Δw",
          "0.38"
        ]
      },
      {
        "title": "Tekrarla: batch, iteration, epoch",
        "text": [
          "Her bir müşteriden sonra güncelleme yapmazsın. Gradient'in ortalamasını 500 müşterilik bir <b>batch</b> üzerinden alır, sonra güncellersin: bu bir <b>iteration</b>'dır. 50,000 müşteriyle 100 iteration bir <b>epoch</b> eder, yani veri üzerinden tam bir geçiş.",
          "20 epoch'tan (2,000 güncelleme) sonra ortalama loss 0.69'dan 0.31'e düşer."
        ],
        "takeaway": "Öğrenme = forward, loss, gradient, update; milyonlarca kez.",
        "subs": {
          "x": "50,000 müşteri · 500'lük batch'ler",
          "net": "epoch 20 / 20",
          "out": "her müşteri için P(churn)",
          "loss": "ort. 0.31"
        },
        "metrics": [
          {
            "label": "Batch boyutu",
            "value": "500"
          },
          {
            "label": "Iteration / epoch",
            "value": "100"
          },
          {
            "label": "Ort. loss",
            "value": "0.69 → 0.31"
          }
        ],
        "flows": [
          "batch",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Ne zaman duracağını bil",
        "text": [
          "Training loss düşmeye devam ediyor, ama 14. epoch'tan sonra <em>validation</em> set üzerindeki loss yükselmeye başlıyor: network kalıpları öğrenmek yerine müşterileri ezberliyor. 14. epoch ağırlıklarını sakla.",
          "Bir LLM de aynı döngüyle eğitilir; sadece loss'u \"bir sonraki token beni ne kadar şaşırttı?\" sorusudur ve trilyonlarca token üzerinde çalışır."
        ],
        "takeaway": "Training loss düşmeyi bıraktığında değil, validation loss yukarı döndüğünde dur.",
        "subs": {
          "net": "epoch 14 ağırlıklarını sakla",
          "loss": "val loss 14. epoch'tan sonra artıyor"
        },
        "metrics": [
          {
            "label": "En iyi epoch",
            "value": "14"
          },
          {
            "label": "Val loss",
            "value": "0.34 → 0.39"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Training loss çılgınca inip çıkıyor ve hiç oturmuyor. En olası sebep ne?",
        "options": [
          "Çok az epoch",
          "Learning rate çok yüksek",
          "Batch boyutu çok büyük",
          "Test set çok küçük"
        ],
        "why": "Çok büyük bir adım boyu her güncellemede vadiyi aşar; bu yüzden loss inmek yerine zıplar."
      },
      {
        "q": "80,000 örnek, batch boyutu 400, 5 epoch. Kaç ağırlık güncellemesi olur?",
        "options": [
          "400",
          "200",
          "1,000",
          "80,000"
        ],
        "why": "80,000 ÷ 400 = epoch başına 200 iteration, çarpı 5 epoch = 1,000 güncelleme."
      }
    ]
  },
  "epochs-batches-iterations": {
    "title": "Epoch, batch ve iteration",
    "summary": "Bir destek ekibi bir talep sınıflandırıcısını fine-tune ediyor: 10,000 talebin batch'ler hâlinde geçişini, sayaçların ilerleyişini ve loss'un düşüşünü izle, sonra ne zaman duracağını öğren.",
    "nodes": {
      "cfg": {
        "label": "Job ayarları",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Talepler",
        "sub": "10,000 etiketli · 5 kuyruk"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 talep"
      },
      "model": {
        "label": "Sınıflandırıcı",
        "sub": "henüz 0 güncelleme"
      },
      "log": {
        "label": "Training log'u",
        "sub": "epoch 0 · step 0"
      },
      "gpu": {
        "label": "GPU belleği",
        "sub": "24 GB"
      },
      "val": {
        "label": "Validation set",
        "sub": "1,500 ayrılmış talep"
      }
    },
    "edges": {
      "b-m": "1 güncelleme",
      "m-l": "loss",
      "g-b": "sığmalı",
      "v-l": "val loss"
    },
    "steps": [
      {
        "title": "\"Bu iki sayı ne anlama geliyor?\"",
        "text": [
          "Bir destek ekibi sana her biri doğru kuyrukla (fatura, bug, iade…) etiketlenmiş 10,000 talep veriyor ve bunlarla fine-tune edilmiş bir sınıflandırıcı istiyor. Job ayarları, hiçbir şey çalışmadan önce iki değer soruyor.",
          "Modelin öğrenmediği, senin seçtiğin ayarlara <b>hyperparameter</b> denir. Bu ikisi, verinin az önce gördüğün gradient descent döngüsüne nasıl verileceğini belirler."
        ],
        "takeaway": "İki ayar, verinin modele nasıl ulaşacağını belirler.",
        "metrics": [
          {
            "label": "Talep",
            "value": "10,000"
          },
          {
            "label": "Batch size",
            "value": "100"
          },
          {
            "label": "Epoch",
            "value": "6"
          }
        ]
      },
      {
        "title": "Veriyi batch'lere böl",
        "text": [
          "Talepler karıştırılır ve 100'lük parçalara kesilir. <b>Batch size</b>, modelin ağırlıklarını değiştirmeden önce kaç örneğe baktığıdır.",
          "10,000 ÷ 100 = 100 batch. Model 10,000'in hepsini asla aynı anda görmez."
        ],
        "subs": {
          "data": "10,000 → 100 batch",
          "batch": "talep 1–100"
        },
        "metrics": [
          {
            "label": "Batch",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Bir batch, bir güncelleme",
        "text": [
          "İlk batch geçer: 100 tahmin, ortalama loss, bir gradient, ağırlıklara bir dürtme. Bu tek güncellemeye <b>iteration</b> denir (log'lar genelde \"step\" der).",
          "Log ilk satırını yazar. 5 kuyruk arasında bir tahmin, yaklaşık 1.61'lik bir loss ile başlar."
        ],
        "takeaway": "Iteration = bir batch girer, bir ağırlık güncellemesi çıkar.",
        "subs": {
          "model": "şimdiye kadar 1 güncelleme",
          "log": "epoch 1 · step 1/100"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1.61"
          }
        ],
        "flows": [
          "batch 1",
          "1.61"
        ]
      },
      {
        "title": "Sayaçların ilerleyişini izle",
        "text": [
          "Batch 2, batch 3… batch 100. Artık her talep tam bir kez kullanıldı: bu tam geçiş bir <b>epoch</b>'tur. Loss 1.61'den 0.62'ye düştü.",
          "Sonraki epoch'ta talepler yeniden karıştırılır ve yeniden bölünür. Çoğu log step saymaya devam eder (101, 102…), yani 6 epoch step 600'de biter."
        ],
        "takeaway": "Epoch = her örnek bir kez görüldü. Epoch başına iteration = örnek ÷ batch size.",
        "subs": {
          "batch": "talep 9,901–10,000",
          "model": "şimdiye kadar 100 güncelleme",
          "log": "epoch 1 bitti · loss 0.62"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "100 / 100"
          },
          {
            "label": "Epoch",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1.61 → 0.62"
          }
        ]
      },
      {
        "title": "Büyük batch mi, küçük batch mi?",
        "text": [
          "Batch'in tamamı aynı anda <b>GPU belleğinde</b> durmalı. Batch 1,000: epoch başına sadece 10 düzgün güncelleme, ama sığmayabilir. Batch 10: rahatça sığar, epoch başına 1,000 güncelleme, ama her biri sadece 10 talebe dayanır, bu yüzden loss zikzak çizer.",
          "Burada orta yol 100."
        ],
        "takeaway": "Büyük batch: daha düzgün, daha az güncelleme, daha çok bellek.",
        "subs": {
          "gpu": "24 GB · batch 100 sığar"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1,000 gürültülü step"
          },
          {
            "label": "Batch 100",
            "value": "100 step"
          },
          {
            "label": "Batch 1,000",
            "value": "bellek yetmez"
          }
        ]
      },
      {
        "title": "Daha çok epoch her zaman daha iyi değil",
        "text": [
          "Her epoch'tan sonra model ayrıca 1,500 ayrılmış talebi, yani veri bölme dersindeki validation set'i puanlar. Training loss 6. epoch'ta 0.09'a kadar düşmeye devam eder. Validation loss 3. epoch'ta 0.52 ile dibe vurur, sonra 0.68'e tırmanır.",
          "4. epoch'tan itibaren model talepleri ezberliyor: <b>overfitting</b>."
        ],
        "takeaway": "Train loss düşüyor, validation loss artıyorsa: fazla uzun eğittin.",
        "subs": {
          "model": "600 güncelleme · epoch 6",
          "log": "en iyi val: epoch 3"
        },
        "metrics": [
          {
            "label": "Train loss",
            "value": "0.62 → 0.09"
          },
          {
            "label": "Val loss",
            "value": "0.52 → 0.68"
          },
          {
            "label": "En iyi epoch",
            "value": "3"
          }
        ],
        "flows": [
          "train 0.09",
          "val 0.68"
        ]
      },
      {
        "title": "Log'u müşteri için okumak",
        "text": [
          "Müşteri \"loss 0.09\"u görünce çok heyecanlanıyor. Sen bunun yerine validation sütununu gösterip <code>n_epochs: 3</code> ayarlıyorsun: 600 yerine 300 iteration, GPU faturasının yarısı ve daha iyi genelleyen bir model.",
          "Ya da 6 epoch'u koru, her birinden sonra bir <b>checkpoint</b> kaydet ve 3. epoch'u canlıya çıkar."
        ],
        "takeaway": "Bir training log'unda son training loss'u değil, epoch başına validation loss'u oku.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 güncelleme · epoch 3",
          "log": "epoch 3 · train 0.30 · val 0.52"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "600 → 300"
          },
          {
            "label": "Val loss",
            "value": "0.52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Bir fine-tuning job'ında 24,000 örnek, batch size 32 ve 3 epoch var. Log \"step 1500\" gösteriyor. Training nerede?",
        "options": [
          "3. epoch'un sonuna yakın",
          "2. epoch yeni bitti",
          "1. epoch henüz bitmedi",
          "Çoktan bitti"
        ],
        "why": "24,000 ÷ 32 = epoch başına 750 iteration, yani step 1,500 2. epoch'un sonu. Toplam 2,250 step."
      },
      {
        "q": "Bir job ilk step'te \"CUDA out of memory\" ile çöküyor. En ucuz ilk çözüm ne?",
        "options": [
          "Epoch sayısını düşür",
          "Daha fazla training verisi ekle",
          "Learning rate'i artır",
          "Batch size'ı düşür"
        ],
        "why": "Bellek kullanımı aynı anda işlenen örnek sayısıyla artar. Epoch'lar training'in ne kadar süreceğini değiştirir, belleğe ne kadarının sığması gerektiğini değil."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Activation function'lar ve softmax",
    "summary": "Her nöronun neden bir kıvrıma ihtiyacı var (sigmoid, tanh, ReLU) ve softmax ham skorları toplamı %100 olan olasılıklara nasıl çevirir.",
    "nodes": {
      "msg": {
        "label": "Destek sohbeti",
        "sub": "\"Faturam bu ay ikiye katlandı\""
      },
      "neuron": {
        "label": "Tek nöron",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoid",
        "sub": "0…1'e sıkıştır"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "−1…1'e sıkıştır"
      },
      "relu": {
        "label": "ReLU",
        "sub": "negatifler → 0"
      },
      "logits": {
        "label": "Çıktı katmanı",
        "sub": "3 ham skor (logit)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "skor → olasılık"
      }
    },
    "edges": {
      "m-n": "feature'lar",
      "r-l": "gizli katmanlar",
      "l-s": "logit'ler"
    },
    "steps": [
      {
        "title": "Üst üste düz çizgiler yine düz bir çizgidir",
        "text": [
          "Telekom şirketi artık destek sohbetlerini faturaya, iptale ya da teknik ekibe yönlendirmek istiyor. Her nöron girdileri ağırlıklarla çarpar ve toplar: bir <b>ağırlıklı toplam</b>, burada z = −1.5.",
          "Sadece bundan oluşan üç katmanı üst üste koyarsan tek katmana çökerler: ×2, sonra ×3, sonra ×0.5 aslında sadece ×3. Derinlik sana hiçbir şey kazandırmaz."
        ],
        "takeaway": "Kıvrım olmadan 50 katman tek katmanın işini yapar.",
        "subs": {
          "neuron": "z = w·x + b = −1.5"
        },
        "metrics": [
          {
            "label": "Ağırlıklı toplam z",
            "value": "−1.5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, sonra ×3, sonra ×0.5 = sadece ×3"
      },
      {
        "title": "Sigmoid: 0…1 arasına bük",
        "text": [
          "Bu yüzden her nöron z'yi bir <b>activation function</b>'dan, düz çizgi yerine bir eğriden geçirir. Katmanların eğri, gerçek dünya kalıpları kurabilmesini sağlayan bu kıvrımdır.",
          "Sigmoid'i churn modelinin çıktısında gördün: her sayıyı 0…1 arasına sıkıştırır. Burada −1.5, 0.18 olur."
        ],
        "subs": {
          "sig": "−1.5 → 0.18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoid",
            "value": "0.18"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Tanh: aynı S, sıfırda ortalanmış",
        "text": [
          "<b>Tanh</b> aynı S şekline sahip ama −1…1 arasını kapsar, böylece negatif girdiler açıkça negatif kalır: −1.5, −0.91 olur.",
          "İki eğri de uçlarda düzleşir. Onlara büyük bir sayı verirsen ağırlığa yapılan bir dürtme çıktıyı neredeyse değiştirmez; gradient söner ve derin yığınlarda öğrenme yavaşlar."
        ],
        "subs": {
          "tanh": "−1.5 → −0.91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoid",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "ReLU: negatifler 0 olur",
        "text": [
          "<b>ReLU</b> en basit kıvrımdır: pozitifleri tut, negatifleri 0 yap. Bizim −1.5'imiz 0 olur; +2.0 ise 2.0 kalırdı.",
          "Hesaplaması ucuzdur ve pozitif değerlerde düzleşmez, bu yüzden gizli katmanlarda varsayılandır. Sigmoid ve tanh artık çoğunlukla çıktılarda ve özel yerlerde görünür."
        ],
        "takeaway": "Gizli katmanlar: varsayılan olarak ReLU.",
        "subs": {
          "relu": "−1.5 → 0 · +2.0 → 2.0"
        },
        "metrics": [
          {
            "label": "sigmoid",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Çıktı katmanı üç ham skor verir",
        "text": [
          "ReLU'lu gizli katmanlardan sonra <b>çıktı katmanı</b> her yönlendirme için bir ham skor verir. Bu logit'leri churn modelinde gördün: her boyutta, her işarette olabilirler, henüz olasılık değiller.",
          "Bu sohbet için: fatura 2.0, iptal 1.0, teknik 0.1. Fatura kazanıyor, ama ne kadar farkla?"
        ],
        "subs": {
          "logits": "fatura 2.0 · iptal 1.0 · teknik 0.1"
        },
        "metrics": [
          {
            "label": "fatura",
            "value": "2.0"
          },
          {
            "label": "iptal",
            "value": "1.0"
          },
          {
            "label": "teknik",
            "value": "0.1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: skorlar toplamı %100 olan olasılıklara dönüşür",
        "text": [
          "<b>Softmax</b> e'yi her skorun kuvvetine yükseltir ve toplama böler: 11.2 içinden 7.4, 2.7 ve 1.1. Sonuç: fatura %66, iptal %24, teknik %10; toplam her zaman %100.",
          "Bir LLM, sonraki token olasılıklarını bulmak için ~100,000 token üzerinde tam olarak bunu yapar; 2. adımda göreceksin."
        ],
        "takeaway": "Softmax: her skor girer, toplamı %100 olan olasılıklar çıkar.",
        "subs": {
          "soft": "fatura %66 · iptal %24 · teknik %10"
        },
        "metrics": [
          {
            "label": "fatura",
            "value": "%66"
          },
          {
            "label": "iptal",
            "value": "%24"
          },
          {
            "label": "teknik",
            "value": "%10"
          }
        ],
        "flows": [
          "2.0 · 1.0 · 0.1"
        ]
      },
      {
        "title": "\"Confidence 0.97\" bir softmax'tir, söz değil",
        "text": [
          "Bir müşterinin modeli \"confidence 0.97\" dediğinde, bu sayı bir softmax çıktısıdır. Toplamı güzel tutar, ama kimse onu gerçekle karşılaştırmadı. Birçok model aşırı özgüvenlidir.",
          "Biri ona bir eşik koymadan önce <b>calibration</b>'ı ölç: ≈ 0.97 alan sohbetlerin kaçı gerçekten doğruydu? %85 ise bunu söyle."
        ],
        "takeaway": "Softmax bir olasılık şekli verir, kalibre edilmiş bir doğru değil. Ölç.",
        "subs": {
          "soft": "fatura 0.97 · ölçülen: ≈ %85 doğru"
        },
        "metrics": [
          {
            "label": "Model diyor",
            "value": "0.97"
          },
          {
            "label": "Gerçekte doğru",
            "value": "≈ %85"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0.97"
        ],
        "callout": "%97 emin diyor. ≈ %85 oranında doğru."
      }
    ],
    "quiz": [
      {
        "q": "Hızlandırmak için bir takım arkadaşı 10 katmanlı bir network'ten tüm activation function'ları kaldırıyor. Ne olur?",
        "options": [
          "Tek bir lineer formüle çöker ve artık eğri kalıpları öğrenemez",
          "Daha hızlı eğitilir ve aynı derecede iyi çalışır",
          "Çıktıları toplamı 1 olan olasılıklara dönüşür",
          "Daha çok epoch gerekir ama aynı accuracy'ye ulaşır"
        ],
        "why": "Üst üste lineer katmanlar yine tek bir lineer katmandır. Derinliği işe yarar kılan, aralarındaki kıvrımlardır."
      },
      {
        "q": "Bir sigortacının doküman sınıflandırıcısı bir sayfaya \"sağlık hasarı, confidence 0.99\" diyor ve yanılıyor. Müşteri 0.99'un nasıl yanlış olabileceğini soruyor. Ne dersin?",
        "options": [
          "Softmax çıktılarının toplamı 1'dir, yani 0.99 modelin emin olduğu anlamına gelir",
          "Eşiği 0.999'a çıkar, hatalar kaybolur",
          "0.99 ham skorlar üzerinde bir softmax'tir, doğrulanmış bir olasılık değil; önce etiketli sayfalarda calibration'ı ölç",
          "Model bozuk ve sıfırdan yeniden eğitilmeli"
        ],
        "why": "Softmax her zaman olasılığa benzeyen sayılar üretir. 0.99'un \"%99 oranında doğru\" anlamına gelip gelmediği, etiketli veride cevaplanan deneysel bir sorudur."
      }
    ]
  }
});
