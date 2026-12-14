// Türkçe: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
          "Bir sigorta şirketi sana 100,000 eski hasar dosyası veriyor; her biri müfettişler tarafından \"fraud\" ya da \"temiz\" olarak etiketlenmiş. Yeni fraud'ları işaretleyen bir model istiyorlar ve canlıya çıkmadan <em>önce</em> ne kadar iyi olacağını bilmek istiyorlar.",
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
          "%2 fraud oranını her dilimde aynı tut (stratified split); yoksa test setine bir şey söyleyemeyecek kadar az fraud vakası düşebilir."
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
          "Model kendini training hasarlarına uyacak şekilde ayarlar. Onlarda %99 accuracy'ye ulaşır; kulağa harika gelir ama çok az şey ifade eder.",
          "Bir model fraud'un neye benzediğini öğrenmek yerine training verisinin tuhaflıklarını ezberleyebilir (bir eksperin yazım alışkanlıkları, bir hasar ID kalıbı). Buna <b>overfitting</b> ya da yüksek variance denir."
        ],
        "takeaway": "Yüksek training skorları beklenir. Henüz hiçbir şey kanıtlamazlar.",
        "subs": {
          "model": "training accuracy %99"
        },
        "metrics": [
          {
            "label": "Train accuracy",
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
          "Üç versiyon deniyorsun: basit bir tane, derin bir tane ve ikisinin arası. Her biri training set üzerinde eğitilir ve validation set üzerinde puanlanır.",
          "Derin olan validation'da %99'dan %88'e düşer (overfit oldu). Basit olan %90 alır (fazla basit, yüksek bias). Ortadaki %94 alır ve kazanır. Seçimleri validation'da yaparsın."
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
          "Ancak şimdi test setinin kilidini açar ve seçilen modeli bir kez puanlarsın. %93 alır, validation'ın biraz altında; bu normal: validation üzerinde ayar yaptın, o yüzden biraz iyimser.",
          "Bu %93, müşterinin sunumuna koyacağın sayıdır. Onu gördükten sonra geri dönüp ince ayar yaparsan test set ikinci bir validation set'e dönüşür ve değerini kaybeder."
        ],
        "takeaway": "Test set bir kez, en sonda kullanılır.",
        "subs": {
          "score": "görülmemiş hasarlarda %93"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Leakage'a dikkat et, zamana göre böl",
        "text": [
          "Lansmandan altı ay sonra gerçek accuracy %81. Sebep: aynı hak sahibi hem training'de hem test'te vardı ve bazı özellikler soruşturmadan <em>sonra</em> doldurulmuştu. Test set sızdırdı.",
          "Geleceği tahmin eden her şey için tarihe göre böl: 2023–2024 hasarlarıyla eğit, 2025 hasarlarıyla test et. Lansmandan sonra sürpriz yerine lansmandan önce daha düşük ama dürüst bir sayı verir."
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
  }
});
